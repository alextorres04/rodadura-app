import React from "react";
import "./ControlPanel.css";

function Slider({ label, value, min, max, step, unit, onChange, accentVar }) {
  return (
    <label className="slider-row">
      <div className="slider-row__top">
        <span className="slider-row__label">{label}</span>
        <span className="slider-row__value mono" style={{ color: `var(${accentVar})` }}>
          {value.toFixed(step < 1 ? (step < 0.01 ? 4 : 2) : 0)} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ accentColor: `var(${accentVar})` }}
      />
    </label>
  );
}

export default function ControlPanel({ params, onChange }) {
  const set = (key) => (val) => onChange({ ...params, [key]: val });

  return (
    <div className="control-panel">
      <div className="control-panel__section">
        <h3 style={{ color: "var(--esfera)" }}>Esfera solida</h3>
        <Slider
          label="Masa"
          value={params.mass_esfera}
          min={0.005}
          max={0.5}
          step={0.001}
          unit="kg"
          accentVar="--esfera"
          onChange={set("mass_esfera")}
        />
        <Slider
          label="Radio"
          value={params.radius_esfera}
          min={0.005}
          max={0.08}
          step={0.001}
          unit="m"
          accentVar="--esfera"
          onChange={set("radius_esfera")}
        />
      </div>

      <div className="control-panel__section">
        <h3 style={{ color: "var(--cilindro)" }}>Cilindro solido</h3>
        <Slider
          label="Masa"
          value={params.mass_cilindro}
          min={0.005}
          max={0.5}
          step={0.001}
          unit="kg"
          accentVar="--cilindro"
          onChange={set("mass_cilindro")}
        />
        <Slider
          label="Radio"
          value={params.radius_cilindro}
          min={0.005}
          max={0.08}
          step={0.001}
          unit="m"
          accentVar="--cilindro"
          onChange={set("radius_cilindro")}
        />
      </div>

      <div className="control-panel__section">
        <h3>Plano inclinado</h3>
        <Slider
          label="Altura de caida"
          value={params.height}
          min={0.05}
          max={1.5}
          step={0.01}
          unit="m"
          accentVar="--ink"
          onChange={set("height")}
        />
        <Slider
          label="Distancia recorrida"
          value={params.distance}
          min={0.1}
          max={2}
          step={0.01}
          unit="m"
          accentVar="--ink"
          onChange={set("distance")}
        />
        <Slider
          label="Gravedad"
          value={params.gravity}
          min={1.6}
          max={24.8}
          step={0.1}
          unit="m/s^2"
          accentVar="--ink"
          onChange={set("gravity")}
        />
      </div>

      <div className="control-panel__presets">
        <span>Gravedad:</span>
        <button onClick={() => set("gravity")(1.6)}>Luna</button>
        <button onClick={() => set("gravity")(3.7)}>Marte</button>
        <button onClick={() => set("gravity")(9.8)}>Tierra</button>
      </div>
    </div>
  );
}
