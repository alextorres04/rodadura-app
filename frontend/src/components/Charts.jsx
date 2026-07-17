import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceDot,
} from "recharts";
import { interpolarValor } from "../utils/interp.js";
import "./Charts.css";

// Combina las dos curvas (esfera, cilindro) en un solo dataset por tiempo
// interpolando sobre una malla comun de tiempo para que recharts las dibuje juntas.
function combinarCurvas(curvaEsfera, curvaCilindro, campo) {
  const tMax = Math.max(
    curvaEsfera[curvaEsfera.length - 1]?.t || 0,
    curvaCilindro[curvaCilindro.length - 1]?.t || 0
  );
  const N = 60;
  const interp = (curva, t) => interpolarValor(curva, t, campo);

  const out = [];
  for (let i = 0; i <= N; i++) {
    const t = (tMax * i) / N;
    out.push({
      t: Number(t.toFixed(4)),
      esfera: t <= curvaEsfera[curvaEsfera.length - 1].t ? Number(interp(curvaEsfera, t).toFixed(5)) : null,
      cilindro: t <= curvaCilindro[curvaCilindro.length - 1].t ? Number(interp(curvaCilindro, t).toFixed(5)) : null,
    });
  }
  return out;
}

function GraficaBase({ titulo, data, campoUnidad, puntoActual }) {
  return (
    <div className="chart-card">
      <h3>{titulo}</h3>
      <ResponsiveContainer width="100%" height={230}>
        <LineChart data={data} margin={{ top: 6, right: 18, left: -8, bottom: 0 }}>
          <CartesianGrid stroke="var(--grid-line)" />
          <XAxis
            dataKey="t"
            type="number"
            domain={["dataMin", "dataMax"]}
            tick={{ fontFamily: "IBM Plex Mono", fontSize: 11, fill: "var(--ink-soft)" }}
            label={{ value: "t (s)", position: "insideBottomRight", offset: -2, fontSize: 11, fill: "var(--ink-soft)" }}
            stroke="var(--hairline)"
          />
          <YAxis
            tick={{ fontFamily: "IBM Plex Mono", fontSize: 11, fill: "var(--ink-soft)" }}
            label={{ value: campoUnidad, angle: -90, position: "insideLeft", fontSize: 11, fill: "var(--ink-soft)" }}
            stroke="var(--hairline)"
          />
          <Tooltip
            contentStyle={{
              fontFamily: "IBM Plex Mono",
              fontSize: 12,
              border: "1px solid var(--hairline)",
              borderRadius: 0,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line
            type="monotone"
            dataKey="esfera"
            name="Esfera"
            stroke="var(--esfera)"
            dot={false}
            strokeWidth={2}
            connectNulls={false}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="cilindro"
            name="Cilindro"
            stroke="var(--cilindro)"
            dot={false}
            strokeWidth={2}
            connectNulls={false}
            isAnimationActive={false}
          />
          {puntoActual?.esfera != null && (
            <ReferenceDot
              x={puntoActual.t}
              y={puntoActual.esfera}
              r={5}
              fill="var(--esfera)"
              stroke="var(--paper-panel)"
              strokeWidth={1.5}
              isFront
            />
          )}
          {puntoActual?.cilindro != null && (
            <ReferenceDot
              x={puntoActual.t}
              y={puntoActual.cilindro}
              r={5}
              fill="var(--cilindro)"
              stroke="var(--paper-panel)"
              strokeWidth={1.5}
              isFront
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PositionChart({ curvaEsfera, curvaCilindro, tVisual }) {
  const data = useMemo(() => combinarCurvas(curvaEsfera, curvaCilindro, "y"), [curvaEsfera, curvaCilindro]);
  const puntoActual = useMemo(() => {
    if (tVisual == null) return null;
    return {
      t: Number(tVisual.toFixed(4)),
      esfera: tVisual <= curvaEsfera[curvaEsfera.length - 1].t ? interpolarValor(curvaEsfera, tVisual, "y") : null,
      cilindro: tVisual <= curvaCilindro[curvaCilindro.length - 1].t ? interpolarValor(curvaCilindro, tVisual, "y") : null,
    };
  }, [tVisual, curvaEsfera, curvaCilindro]);
  return <GraficaBase titulo="Posicion vs tiempo" data={data} campoUnidad="Y (m)" puntoActual={puntoActual} />;
}

export function VelocityChart({ curvaEsfera, curvaCilindro, tVisual }) {
  const data = useMemo(() => combinarCurvas(curvaEsfera, curvaCilindro, "v"), [curvaEsfera, curvaCilindro]);
  const puntoActual = useMemo(() => {
    if (tVisual == null) return null;
    return {
      t: Number(tVisual.toFixed(4)),
      esfera: tVisual <= curvaEsfera[curvaEsfera.length - 1].t ? interpolarValor(curvaEsfera, tVisual, "v") : null,
      cilindro: tVisual <= curvaCilindro[curvaCilindro.length - 1].t ? interpolarValor(curvaCilindro, tVisual, "v") : null,
    };
  }, [tVisual, curvaEsfera, curvaCilindro]);
  return <GraficaBase titulo="Velocidad vs tiempo" data={data} campoUnidad="V (m/s)" puntoActual={puntoActual} />;
}
