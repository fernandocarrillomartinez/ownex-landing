/**
 * Curva de crecimiento del hero - WEB NUEVA, 10/12/2026.
 *
 * Una linea que se dibuja de izquierda a derecha y sube cada vez mas deprisa,
 * con puntos que se van sumando a lo largo de ella: cada punto es alguien de la
 * comunidad que entra como socio, y los puntos crecen a medida que la curva
 * sube. Un destello recorre la curva en bucle, despacio, para que la portada
 * siga viva sin pedir atencion.
 *
 * Todo es SVG y CSS (ver "CURVA DE CRECIMIENTO" en `index.css`): sin
 * JavaScript, sin dependencias y prerenderizado con el resto del hero. Con
 * `prefers-reduced-motion` se pinta directamente el estado final.
 *
 * ARREGLO 13/12/2026: en escritorio la banda era mas apaisada que el dibujo y
 * `slice` recortaba la cima de la curva. Desde `sm` la banda toma la misma
 * proporcion que el viewBox, asi que no se recorta nada; en movil se recorta solo
 * por la izquierda.
 *
 * Es una banda a todo el ancho entre la primera fila del hero y las tarjetas.
 * En movil se recorta por la izquierda (`xMaxYMid slice`) y queda el tramo que
 * mas sube. Sin eventos de puntero, para no tapar la reticula. Los puntos estan calculados sobre la propia curva bezier.
 */

const PATH = "M0,166 C500,164 850,148 1060,110 S1340,30 1440,10";

const NODES: [number, number][] = [
  [410, 160],
  [639, 152],
  [797, 141],
  [917, 130],
  [1007, 119],
  [1194, 81],
  [1291, 53],
  [1359, 31],
  [1411, 17],
];

export function GrowthCurve() {
  return (
    /*
      La banda va en un hueco de ancho normal y el dibujo, en absoluto, a todo el
      ancho de la ventana: un hijo de 100vw dentro de la reticula ensanchaba la
      columna y provocaba scroll horizontal en movil.
    */
    <div aria-hidden="true" className="pointer-events-none relative h-[120px] sm:h-[calc(100vw*220/1440)] lg:col-span-2 lg:-mb-32 lg:-mt-16">
      <div className="growth-curve absolute inset-y-0 left-1/2 w-screen -translate-x-1/2">
      <svg viewBox="0 -36 1440 220" preserveAspectRatio="xMaxYMid slice" className="h-full w-full">
        <defs>
          <linearGradient id="gc-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(var(--c-accent))" stopOpacity="0.16" />
            <stop offset="100%" stopColor="rgb(var(--c-accent))" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gc-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgb(var(--c-accent))" stopOpacity="0.05" />
            <stop offset="55%" stopColor="rgb(var(--c-accent))" stopOpacity="0.45" />
            <stop offset="100%" stopColor="rgb(var(--c-accent))" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="gc-glow">
            <stop offset="0%" stopColor="rgb(var(--c-accent))" stopOpacity="0.55" />
            <stop offset="100%" stopColor="rgb(var(--c-accent))" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path className="gc-area" d={`${PATH} L1440,180 L0,180 Z`} fill="url(#gc-area)" />
        <path
          className="gc-line"
          d={PATH}
          fill="none"
          stroke="url(#gc-line)"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
        />

        {NODES.map(([x, y], i) => {
          const r = 3 + i * 0.75;
          return (
            <g key={x} className="gc-node" style={{ "--i": i } as React.CSSProperties}>
              <circle cx={x} cy={y} r={r * 2.6} fill="rgb(var(--c-accent))" opacity="0.08" />
              <circle cx={x} cy={y} r={r} fill="rgb(var(--c-background))" stroke="rgb(var(--c-accent))" strokeWidth="2" />
            </g>
          );
        })}

        <g className="gc-spark">
          <circle r="22" fill="url(#gc-glow)" />
          <circle r="4" fill="rgb(var(--c-accent))" />
          <animateMotion dur="7s" begin="2.6s" repeatCount="indefinite" path={PATH} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.2 1" />
        </g>
      </svg>
      </div>
    </div>
  );
}
