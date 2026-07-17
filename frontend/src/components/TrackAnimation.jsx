import React from "react";
import { interpolarValor } from "../utils/interp.js";
import "./TrackAnimation.css";

const TRACK_W = 560;
const TRACK_H = 220;
const TOP = { x: 40, y: 30 };
const BOTTOM = { x: 520, y: 190 };

const dx = BOTTOM.x - TOP.x;
const dy = BOTTOM.y - TOP.y;
const LEN = Math.hypot(dx, dy);
const DIR = { x: dx / LEN, y: dy / LEN };
// normal "hacia arriba" del plano, para apoyar los cuerpos sobre la linea
const NORMAL = { x: dy / LEN, y: -dx / LEN };

function puntoSobrePlano(frac, visRadius) {
  const base = { x: TOP.x + dx * frac, y: TOP.y + dy * frac };
  return {
    x: base.x + NORMAL.x * visRadius,
    y: base.y + NORMAL.y * visRadius,
  };
}

function visRadiusDe(radioMetros) {
  const escala = radioMetros / 0.01; // 0.01 m como referencia visual
  const clamped = Math.min(Math.max(escala, 0.6), 1.8);
  return 8 * clamped;
}

function Cuerpo({ frac, radioMetros, distancia, yRecorrida, color, tipo }) {
  const visR = visRadiusDe(radioMetros);
  const { x, y } = puntoSobrePlano(frac, visR);
  const anguloDeg = radioMetros > 0 ? (yRecorrida / radioMetros) * (180 / Math.PI) : 0;

  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={visR} fill={color} />
      <g transform={`rotate(${anguloDeg})`}>
        {tipo === "cilindro" ? (
          <>
            <line x1={-visR} y1={0} x2={visR} y2={0} stroke="rgba(255,255,255,0.75)" strokeWidth="1.4" />
            <line x1={0} y1={-visR} x2={0} y2={visR} stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
          </>
        ) : (
          <>
            <circle cx={visR * 0.55} cy={0} r={1.6} fill="rgba(255,255,255,0.9)" />
            <line x1={-visR} y1={0} x2={visR} y2={0} stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
          </>
        )}
      </g>
    </g>
  );
}

export default function TrackAnimation({
  tVisual,
  jugando,
  onPlay,
  tiempoEsfera,
  tiempoCilindro,
  curvaEsfera,
  curvaCilindro,
  radiusEsfera,
  radiusCilindro,
  distance,
  ganador,
}) {
  const yEsfera = Math.min(interpolarValor(curvaEsfera, tVisual, "y"), distance);
  const yCilindro = Math.min(interpolarValor(curvaCilindro, tVisual, "y"), distance);
  const fracEsfera = distance > 0 ? Math.min(yEsfera / distance, 1) : 0;
  const fracCilindro = distance > 0 ? Math.min(yCilindro / distance, 1) : 0;

  const terminado = tVisual > 0 && !jugando;

  return (
    <div className="track">
      <div className="track__header">
        <h3>Carrera</h3>
        <button className="track__play" onClick={onPlay} disabled={jugando}>
          {jugando ? "En marcha..." : "Reproducir carrera"}
        </button>
      </div>

      <svg viewBox={`0 0 ${TRACK_W} ${TRACK_H}`} className="track__svg">
        <line x1={TOP.x} y1={TOP.y} x2={BOTTOM.x} y2={BOTTOM.y} stroke="var(--ink)" strokeWidth="2" />
        <line
          x1={BOTTOM.x} y1={BOTTOM.y} x2={TOP.x} y2={BOTTOM.y}
          stroke="var(--hairline)" strokeWidth="1.5" strokeDasharray="4 3"
        />
        <line
          x1={TOP.x} y1={TOP.y} x2={TOP.x} y2={BOTTOM.y}
          stroke="var(--hairline)" strokeWidth="1.5" strokeDasharray="4 3"
        />
        <line
          x1={BOTTOM.x} y1={BOTTOM.y - 16} x2={BOTTOM.x} y2={BOTTOM.y + 6}
          stroke="var(--ink-faint)" strokeWidth="1.5"
        />

        <Cuerpo frac={fracCilindro} radioMetros={radiusCilindro} distancia={distance}
          yRecorrida={yCilindro} color="var(--cilindro)" tipo="cilindro" />
        <Cuerpo frac={fracEsfera} radioMetros={radiusEsfera} distancia={distance}
          yRecorrida={yEsfera} color="var(--esfera)" tipo="esfera" />

        <text x={TOP.x - 4} y={TOP.y - 10} className="track__label" textAnchor="start">h</text>
        <text x={BOTTOM.x + 6} y={BOTTOM.y + 4} className="track__label" textAnchor="start">META</text>
      </svg>

      <div className="track__footer">
        {!terminado ? (
          <span className="track__hint">Pulsa reproducir para ver quien llega primero</span>
        ) : (
          <span>
            <strong style={{ color: "var(--esfera)" }}>Esfera</strong> {tiempoEsfera.toFixed(3)} s
            &nbsp;·&nbsp;
            <strong style={{ color: "var(--cilindro)" }}>Cilindro</strong> {tiempoCilindro.toFixed(3)} s
            &nbsp;·&nbsp;
            {ganador === "esfera" ? (
              <span style={{ color: "var(--esfera)" }}>gana la esfera</span>
            ) : (
              <span style={{ color: "var(--cilindro)" }}>gana el cilindro</span>
            )}
          </span>
        )}
      </div>
    </div>
  );
}
