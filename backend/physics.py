"""
Modelo fisico: rodadura sin deslizamiento sobre un plano inclinado.

Conservacion de energia mecanica:
    m g h = 1/2 m v^2 + 1/2 I w^2      (con w = v / R)

=>  v = sqrt( (2 g h) / (1 + I / (m R^2)) )

El momento de inercia I depende de la geometria del cuerpo:
    Esfera solida   -> I = 2/5 m R^2
    Cilindro solido  -> I = 1/2 m R^2

Para generar la curva de posicion Y(t) se asume aceleracion constante
a lo largo de la distancia recorrida "d" sobre el plano (valido porque
la componente del peso a lo largo del plano es constante):
    v^2 = 2 a d   =>   a = v^2 / (2 d)
    Y(t) = 1/2 a t^2 ,  0 <= t <= T ,  T = v / a
"""

from dataclasses import dataclass, field
from typing import Literal

Shape = Literal["esfera", "cilindro"]

# Factor k tal que I = k * m * R^2
SHAPE_FACTORS: dict[str, float] = {
    "esfera": 2 / 5,
    "cilindro": 1 / 2,
}

SHAPE_LABELS = {
    "esfera": "Esfera solida",
    "cilindro": "Cilindro solido",
}


@dataclass
class SimulationResult:
    shape: str
    label: str
    mass: float
    radius: float
    height: float
    distance: float
    gravity: float
    k_factor: float
    momento_inercia: float
    velocidad_final: float
    aceleracion: float
    tiempo_total: float
    curva: list[dict] = field(default_factory=list)


def calcular(
    shape: Shape,
    mass: float,
    radius: float,
    height: float,
    distance: float,
    gravity: float = 9.8,
    n_puntos: int = 60,
) -> SimulationResult:
    if shape not in SHAPE_FACTORS:
        raise ValueError(f"Forma no soportada: {shape}")
    if mass <= 0 or radius <= 0 or height <= 0 or distance <= 0:
        raise ValueError("Masa, radio, altura y distancia deben ser positivos")

    k = SHAPE_FACTORS[shape]
    I = k * mass * radius**2

    v_final = (2 * gravity * height / (1 + k)) ** 0.5
    a = v_final**2 / (2 * distance)
    t_total = v_final / a if a > 0 else 0.0

    curva = []
    if t_total > 0:
        for i in range(n_puntos + 1):
            t = t_total * i / n_puntos
            y = 0.5 * a * t**2
            v = a * t
            curva.append({"t": round(t, 5), "y": round(y, 5), "v": round(v, 5)})

    return SimulationResult(
        shape=shape,
        label=SHAPE_LABELS[shape],
        mass=mass,
        radius=radius,
        height=height,
        distance=distance,
        gravity=gravity,
        k_factor=k,
        momento_inercia=I,
        velocidad_final=v_final,
        aceleracion=a,
        tiempo_total=t_total,
        curva=curva,
    )
