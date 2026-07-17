from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal

from physics import calcular, SHAPE_FACTORS, SHAPE_LABELS

app = FastAPI(
    title="Simulador de Rodadura en Plano Inclinado",
    description="API para calcular y comparar la rodadura de una esfera y un cilindro solidos.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # demo local: abierto. Restringir en produccion.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SimulationRequest(BaseModel):
    shape: Literal["esfera", "cilindro"] = Field(..., description="Forma del cuerpo")
    mass: float = Field(..., gt=0, description="Masa en kg")
    radius: float = Field(..., gt=0, description="Radio en metros")
    height: float = Field(..., gt=0, description="Altura vertical de caida en metros")
    distance: float = Field(..., gt=0, description="Distancia recorrida sobre el plano en metros")
    gravity: float = Field(9.8, gt=0, description="Aceleracion de la gravedad m/s^2")


class CompareRequest(BaseModel):
    mass_esfera: float = Field(..., gt=0)
    radius_esfera: float = Field(..., gt=0)
    mass_cilindro: float = Field(..., gt=0)
    radius_cilindro: float = Field(..., gt=0)
    height: float = Field(..., gt=0)
    distance: float = Field(..., gt=0)
    gravity: float = Field(9.8, gt=0)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/shapes")
def shapes():
    return {
        shape: {"label": SHAPE_LABELS[shape], "k_factor": k}
        for shape, k in SHAPE_FACTORS.items()
    }


@app.post("/api/simulate")
def simulate(req: SimulationRequest):
    try:
        resultado = calcular(
            shape=req.shape,
            mass=req.mass,
            radius=req.radius,
            height=req.height,
            distance=req.distance,
            gravity=req.gravity,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    return resultado


@app.post("/api/compare")
def compare(req: CompareRequest):
    try:
        esfera = calcular(
            shape="esfera",
            mass=req.mass_esfera,
            radius=req.radius_esfera,
            height=req.height,
            distance=req.distance,
            gravity=req.gravity,
        )
        cilindro = calcular(
            shape="cilindro",
            mass=req.mass_cilindro,
            radius=req.radius_cilindro,
            height=req.height,
            distance=req.distance,
            gravity=req.gravity,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    ganador = "esfera" if esfera.tiempo_total < cilindro.tiempo_total else "cilindro"
    return {"esfera": esfera, "cilindro": cilindro, "ganador": ganador}
