import React, { useEffect, useState, useCallback, useMemo } from "react";
import TitleBlock from "./components/TitleBlock.jsx";
import ControlPanel from "./components/ControlPanel.jsx";
import TrackAnimation from "./components/TrackAnimation.jsx";
import { PositionChart, VelocityChart } from "./components/Charts.jsx";
import ReadoutBar from "./components/ReadoutBar.jsx";
import { compararRodadura } from "./api.js";
import usePlayback from "./hooks/usePlayback.js";
import "./App.css";

const DEFAULT_PARAMS = {
  mass_esfera: 0.014,
  radius_esfera: 0.009,
  mass_cilindro: 0.01,
  radius_cilindro: 0.011,
  height: 0.37,
  distance: 0.53,
  gravity: 9.8,
};

export default function App() {
  const [params, setParams] = useState(DEFAULT_PARAMS);
  const [resultados, setResultados] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const recalcular = useCallback((p) => {
    setCargando(true);
    compararRodadura(p)
      .then((data) => {
        setResultados(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  // Debounce: espera 250ms tras el ultimo cambio de slider antes de llamar al backend
  useEffect(() => {
    const id = setTimeout(() => recalcular(params), 250);
    return () => clearTimeout(id);
  }, [params, recalcular]);

  const { progreso, jugando, jugar } = usePlayback(2800);

  const tMax = useMemo(() => {
    if (!resultados) return 0;
    return Math.max(resultados.esfera.tiempo_total, resultados.cilindro.tiempo_total, 1e-6);
  }, [resultados]);

  const tVisual = progreso * tMax;

  return (
    <div className="app">
      <div className="app__container">
        <TitleBlock />

        {error && (
          <div className="app__error">
            No se pudo conectar con el backend ({error}). Verifica que
            FastAPI este corriendo en <code>http://localhost:8000</code>.
          </div>
        )}

        <div className="app__grid">
          <aside className="app__aside">
            <ControlPanel params={params} onChange={setParams} />
          </aside>

          <main className="app__main">
            {resultados ? (
              <>
                <TrackAnimation
                  tVisual={tVisual}
                  jugando={jugando}
                  onPlay={jugar}
                  tiempoEsfera={resultados.esfera.tiempo_total}
                  tiempoCilindro={resultados.cilindro.tiempo_total}
                  curvaEsfera={resultados.esfera.curva}
                  curvaCilindro={resultados.cilindro.curva}
                  radiusEsfera={params.radius_esfera}
                  radiusCilindro={params.radius_cilindro}
                  distance={params.distance}
                  ganador={resultados.ganador}
                />
                <div className="app__charts">
                  <PositionChart
                    curvaEsfera={resultados.esfera.curva}
                    curvaCilindro={resultados.cilindro.curva}
                    tVisual={jugando || progreso > 0 ? tVisual : null}
                  />
                  <VelocityChart
                    curvaEsfera={resultados.esfera.curva}
                    curvaCilindro={resultados.cilindro.curva}
                    tVisual={jugando || progreso > 0 ? tVisual : null}
                  />
                </div>
              </>
            ) : (
              <div className="app__loading">Calculando...</div>
            )}
          </main>
        </div>

        <div className={`app__readout-wrap ${cargando ? "app__readout-wrap--busy" : ""}`}>
          <ReadoutBar resultados={resultados} ganador={resultados?.ganador} />
        </div>

        <footer className="app__footer">
          mgh = ½mv² + ½Iω² &nbsp;·&nbsp; I(esfera) = 2/5 mR² &nbsp;·&nbsp; I(cilindro) = 1/2 mR²
        </footer>
      </div>
    </div>
  );
}
