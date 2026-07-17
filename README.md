# Rodadura sobre plano inclinado — Simulador (React + FastAPI)

Simulador interactivo que compara la rodadura de una **esfera solida** y un
**cilindro solido** sobre un plano inclinado, calculando en vivo la velocidad
final, el momento de inercia y el tiempo de recorrido a partir del modelo de
conservacion de energia mecanica:

```
m g h = 1/2 m v^2 + 1/2 I w^2      (w = v / R, rodadura sin deslizamiento)
```

Incluye una animacion donde ambos cuerpos **giran fisicamente** segun su
radio (a menor radio, mas vueltas por metro recorrido) y una grafica de
posicion/velocidad con un punto sincronizado a la animacion.

## Estructura

```
rodadura-app/
├── backend/          FastAPI (Python)
│   ├── main.py        endpoints /api/simulate y /api/compare
│   ├── physics.py      modelo fisico
│   └── requirements.txt
└── frontend/         React + Vite
    └── src/
        ├── App.jsx
        ├── api.js               cliente HTTP hacia el backend
        ├── components/
        │   ├── ControlPanel.jsx  sliders de masa, radio, altura, distancia, g
        │   ├── TrackAnimation.jsx animacion de la carrera (rotacion fisica)
        │   ├── Charts.jsx        graficas posicion/velocidad (recharts)
        │   ├── ReadoutBar.jsx    barra de resultados numericos
        │   └── TitleBlock.jsx
        ├── hooks/usePlayback.js  control de la animacion (requestAnimationFrame)
        └── utils/interp.js       interpolacion compartida
```

## Como correrlo (dos terminales)

### 1. Backend (FastAPI)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # En Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Verifica que responda en http://localhost:8000/api/health

### 2. Frontend (React)

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abre http://localhost:5173 — el frontend ya esta configurado para hablar
con el backend en `http://localhost:8000` (ver `src/api.js`). Si usas otro
puerto o despliegas el backend en otro lugar, crea un archivo `.env` en
`frontend/` con:

```
VITE_API_URL=http://localhost:8000
```

## Uso en la exposicion

1. Mueve los sliders de masa/radio/altura y observa como cambian **al
   instante** el momento de inercia, la velocidad final y el tiempo total
   (los calculos corren en el backend con FastAPI, no estan hardcodeados).
2. Pulsa **"Reproducir carrera"** para ver a la esfera y al cilindro rodar
   y girar sobre el plano; el punto en las graficas de abajo se mueve en
   sincronia con la animacion.
3. Los valores por defecto (m, R, h) son los que usaste en el laboratorio
   real (esfera: 0.014 kg / 0.009 m; cilindro: 0.010 kg / 0.011 m; h=0.37 m),
   asi que al abrir la app ya replica tus resultados teoricos originales
   (V esfera = 2.28 m/s, V cilindro = 2.20 m/s).

## Notas para preguntas del profesor

- La curva Y(t) se genera asumiendo aceleracion constante a lo largo del
  plano: como `v^2 = 2 a d` (parte del reposo), se despeja
  `a = v^2 / (2d)` con la `v` obtenida de la conservacion de energia, y
  luego `Y(t) = 1/2 a t^2`. Esto es fisicamente equivalente al ajuste
  cuadratico que se obtuvo antes con Tracker.
- El angulo de rotacion visual de cada cuerpo se calcula como
  `theta = distancia_recorrida / radio` (arco = radio x angulo), por eso
  el cuerpo de menor radio gira mas rapido en la animacion — es real, no
  decorativo.
- CORS esta abierto (`allow_origins=["*"]`) porque es una demo local; en
  produccion se restringiria al dominio del frontend.
