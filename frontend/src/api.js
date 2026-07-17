const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function compararRodadura(params) {
  const res = await fetch(`${API_BASE}/api/compare`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    throw new Error(detail.detail || `Error ${res.status} al calcular`);
  }

  return res.json();
}
