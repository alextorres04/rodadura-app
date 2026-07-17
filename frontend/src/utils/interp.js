// Interpola linealmente un campo (y, v) de una curva {t, y, v}[] en un tiempo t dado.
export function interpolarValor(curva, t, campo) {
  if (!curva || curva.length === 0) return 0;
  if (t <= curva[0].t) return curva[0][campo];
  const last = curva[curva.length - 1];
  if (t >= last.t) return last[campo];
  for (let i = 1; i < curva.length; i++) {
    if (curva[i].t >= t) {
      const a = curva[i - 1];
      const b = curva[i];
      const frac = (t - a.t) / (b.t - a.t || 1);
      return a[campo] + frac * (b[campo] - a[campo]);
    }
  }
  return last[campo];
}
