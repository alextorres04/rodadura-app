# 🎯 Rodadura sobre plano inclinado

Simulador interactivo que compara la rodadura de una **esfera sólida** y un **cilindro sólido** sobre un plano inclinado, calculando en vivo la velocidad final, el momento de inercia y el tiempo de recorrido a partir del modelo de conservación de energía mecánica.

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

🔗 **Demo en vivo:** _(agregar aquí el link una vez desplegado, ej. https://rodadura-app.vercel.app)_

---

## 📑 Índice

- [Demo](#-demo)
- [Qué hace](#-qué-hace)
- [Modelo físico](#-modelo-físico)
- [Stack técnico](#-stack-técnico)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Instalación y uso local](#-instalación-y-uso-local)
- [Despliegue](#-despliegue)

---

## 🎬 Demo

<table>
  <tr>
    <th>Estado inicial</th>
    <th>Carrera en curso</th>
    <th>Resultado final</th>
  </tr>
  <tr>
    <td><img src="docs/images/screenshot-inicial.png" width="260"></td>
    <td><img src="docs/images/screenshot-animando.png" width="260"></td>
    <td><img src="docs/images/screenshot-final.png" width="260"></td>
  </tr>
</table>

---

## ⚙️ Qué hace

Calcula en tiempo real, a partir de masa, radio, altura y gravedad:

- **Momento de inercia** `I`
- **Velocidad final** `V`
- **Tiempo total de recorrido** `T`

Además:

- Anima ambos cuerpos rodando y girando físicamente sobre el plano — el ángulo de rotación no es decorativo, sale directo de `θ = distancia / radio`.
- Sincroniza un punto en las gráficas de posición y velocidad con la animación.
- Permite cambiar la gravedad (Tierra / Luna / Marte) para comparar escenarios.

---

## 🧮 Modelo físico

Conservación de energía mecánica, con rodadura sin deslizamiento (`v = ωR`):

```
m g h = ½ m v² + ½ I ω²

v = √( 2 g h / (1 + I / (m R²)) )
```

El momento de inercia depende de la geometría:

| Cuerpo | Momento de inercia |
|---|---|
| Esfera sólida | `I = 2/5 m R²` |
| Cilindro sólido | `I = 1/2 m R²` |

Para la curva de posición `Y(t)` se asume aceleración constante a lo largo del plano (válido porque la componente del peso sobre el plano es constante):

```
v² = 2 a d   →   a = v² / (2d)
Y(t) = ½ a t²
```

El mismo criterio se usó para el ángulo de rotación visual de cada cuerpo: `θ = Y(t) / R` (arco recorrido entre radio) — por eso el cuerpo de menor radio gira visiblemente más rápido, es físicamente correcto.

---

## 🛠️ Stack técnico

**Backend**

- [FastAPI](https://fastapi.tiangolo.com/) — API REST que expone los cálculos
- [Pydantic](https://docs.pydantic.dev/) — validación de los parámetros de entrada
- [Uvicorn](https://www.uvicorn.org/) — servidor ASGI

**Frontend**

- React 18 + Vite
- [Recharts](https://recharts.org/) — gráficas de posición y velocidad
- CSS con variables (sin framework), estilo "plano técnico de laboratorio"

---

## 📂 Estructura del proyecto

```
rodadura-app/
├── backend/
│   ├── main.py            # endpoints /api/simulate y /api/compare
│   ├── physics.py         # modelo físico (I, v, curva de posición)
│   └── requirements.txt
│
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── api.js                 # cliente HTTP hacia el backend
│       ├── components/
│       │   ├── ControlPanel.jsx   # sliders de masa, radio, altura, g
│       │   ├── TrackAnimation.jsx # animación con rotación física
│       │   ├── Charts.jsx         # gráficas posición/velocidad
│       │   ├── ReadoutBar.jsx     # barra de resultados numéricos
│       │   └── TitleBlock.jsx
│       ├── hooks/usePlayback.js   # control de animación (requestAnimationFrame)
│       └── utils/interp.js        # interpolación compartida
│
└── docs/                  # capturas usadas en este README
```

---

## 🚀 Instalación y uso local

### Requisitos

- Python 3.10+
- Node.js 18+

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Verifica en [http://localhost:8000/api/health](http://localhost:8000/api/health) → debe responder `{"status":"ok"}`.

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173).

> Si el backend corre en otra URL, crea un archivo `.env` en `frontend/` con `VITE_API_URL=http://localhost:8000` apuntando a donde corresponda.

---

## ☁️ Despliegue

| Parte | Servicio sugerido |
|---|---|
| Backend (FastAPI) | [Render](https://render.com) — free tier, detecta `requirements.txt` |
| Frontend (React/Vite) | [Vercel](https://vercel.com) o [Netlify](https://netlify.com) |

**Pasos generales:**

1. Desplegar `backend/` en Render (build: `pip install -r requirements.txt`, start: `uvicorn main:app --host 0.0.0.0 --port $PORT`).
2. Copiar la URL pública que da Render.
3. Desplegar `frontend/` en Vercel, configurando la variable de entorno `VITE_API_URL` con la URL del backend en Render.
4. Actualizar `allow_origins` en `backend/main.py` con el dominio real del frontend en vez de `"*"`.
