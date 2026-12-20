import { useEffect, useState } from "react";

/**
 * PALABRA QUE ROTA EN EL TITULAR - 20/12/2026.
 *
 * "Convierte a tu comunidad en accionistas / inversores / socios." La primera
 * palabra es la que se prerenderiza (la que ven los buscadores y quien no tiene
 * JavaScript). `aria-live="off"` evita que un lector de pantalla anuncie cada
 * cambio.
 *
 * Con movimiento reducido no rota: se queda en la primera palabra.
 */
export function RotatingWord({ words, interval = 2600, className }: { words: string[]; interval?: number; className?: string }) {
  const [tick, setTick] = useState(0);
  const index = tick % words.length;

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((t) => t + 1), interval);
    return () => window.clearInterval(id);
  }, [words, interval]);

  return (
    <span className={className}>
      <span aria-live="off" className="word-rotate-wrap">
        <span key={tick} className={tick === 0 ? "word-rotate-static" : "word-rotate-in"}>
          {words[index]}
        </span>
      </span>
    </span>
  );
}
