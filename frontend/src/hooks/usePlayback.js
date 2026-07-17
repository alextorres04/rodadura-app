import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Controla una reproduccion de 0 a 1 (progreso) durante `duracionMs`,
 * independiente del tiempo fisico real de la simulacion.
 */
export default function usePlayback(duracionMs = 2800) {
  const [progreso, setProgreso] = useState(0);
  const [jugando, setJugando] = useState(false);
  const rafRef = useRef(null);
  const startRef = useRef(null);

  const jugar = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setJugando(true);
    setProgreso(0);
    startRef.current = null;

    const step = (ts) => {
      if (startRef.current === null) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const frac = Math.min(elapsed / duracionMs, 1);
      setProgreso(frac);
      if (frac < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setJugando(false);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }, [duracionMs]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return { progreso, jugando, jugar };
}
