import React from "react";
import "./TitleBlock.css";

export default function TitleBlock() {
  const fecha = new Date().toLocaleDateString("es-PE", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  return (
    <header className="title-block">
      <div className="title-block__main">
        <h1>Rodadura sobre plano inclinado</h1>
        <p>Simulador comparativo — esfera solida vs cilindro solido</p>
      </div>
      <div className="title-block__stamp">
        <div className="title-block__stamp-row">
          <span>FIG.</span>
          <strong>01</strong>
        </div>
        <div className="title-block__stamp-row">
          <span>FECHA</span>
          <strong>{fecha}</strong>
        </div>
        <div className="title-block__stamp-row">
          <span>MODELO</span>
          <strong>ENERGIA MECANICA</strong>
        </div>
      </div>
    </header>
  );
}
