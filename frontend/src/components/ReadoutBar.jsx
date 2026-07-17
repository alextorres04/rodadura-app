import React from "react";
import "./ReadoutBar.css";

function Readout({ label, value, unit, accentVar }) {
  return (
    <div className="readout">
      <span className="readout__label">{label}</span>
      <span className="readout__value mono" style={{ color: accentVar ? `var(${accentVar})` : undefined }}>
        {value}
        {unit ? <span className="readout__unit"> {unit}</span> : null}
      </span>
    </div>
  );
}

export default function ReadoutBar({ resultados, ganador }) {
  if (!resultados) return null;
  const { esfera, cilindro } = resultados;

  return (
    <div className="readout-bar">
      <div className="readout-bar__group">
        <span className="readout-bar__tag" style={{ color: "var(--esfera)" }}>ESFERA</span>
        <Readout label="I" value={esfera.momento_inercia.toExponential(3)} unit="kg·m²" />
        <Readout label="V final" value={esfera.velocidad_final.toFixed(3)} unit="m/s" accentVar="--esfera" />
        <Readout label="t total" value={esfera.tiempo_total.toFixed(3)} unit="s" />
      </div>

      <div className="readout-bar__winner">
        {ganador === "esfera" && <span style={{ color: "var(--esfera)" }}>◀ Esfera llega primero</span>}
        {ganador === "cilindro" && <span style={{ color: "var(--cilindro)" }}>Cilindro llega primero ▶</span>}
      </div>

      <div className="readout-bar__group readout-bar__group--right">
        <span className="readout-bar__tag" style={{ color: "var(--cilindro)" }}>CILINDRO</span>
        <Readout label="I" value={cilindro.momento_inercia.toExponential(3)} unit="kg·m²" />
        <Readout label="V final" value={cilindro.velocidad_final.toFixed(3)} unit="m/s" accentVar="--cilindro" />
        <Readout label="t total" value={cilindro.tiempo_total.toFixed(3)} unit="s" />
      </div>
    </div>
  );
}
