import { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useCopy, useLocale } from "../i18n/locale";
import { FORMATS } from "../lib/formatNumber";

/**
 * CAP TABLE ANIMADO DEL HERO - WEB NUEVA, 20/12/2026.
 *
 * Sustituye a la curva de crecimiento (`GrowthCurve`). Peticion de Fernando:
 * una "tarta" con el reparto del capital de una empresa (fundadores, un fondo,
 * un business angel) en la que, de repente, entra una porcion nueva: la
 * comunidad, miles de inversores a traves de Ownex. Tiene que quedar claro el
 * fin de Ownex: convertir a la comunidad en accionistas.
 *
 * Guion (unos 11 s, en bucle mientras se ve):
 *   1. Se dibuja el reparto con cuatro socios. Centro: "4 accionistas".
 *   2. La comunidad (puntos grises, a la izquierda en escritorio y arriba en
 *      movil) se enciende punto a punto y cada punto vuela hasta la tarta.
 *   3. Se abre la porcion "Comunidad - via Ownex" (20 por ciento) y el resto se diluye
 *      en proporcion. El contador sube a 3.504 accionistas.
 *   4. Mensaje: "Tu comunidad, ahora accionista de tu empresa."
 *
 * Interaccion: pasar por una porcion o por su fila de la leyenda la resalta y
 * el centro muestra su porcentaje; "Repetir" reinicia. Arranca al entrar en
 * pantalla y se para fuera de ella. Con movimiento reducido se pinta el final.
 *
 * Todo se dibuja en un SVG con dos geometrias (horizontal desde `lg`, vertical
 * en movil). El bucle de animacion escribe en el DOM por referencias, sin
 * re-renderizar React en cada fotograma.
 */

const EM = "#047857";
const EM_LIGHT = "#10B981";
const HOLDERS = [
  { key: "founderA", v: 40, c: "#1F2420" },
  { key: "founderB", v: 30, c: "#4B544E" },
  { key: "vc", v: 20, c: "#7C877F" },
  { key: "angel", v: 10, c: "#AEB8B1" },
] as const;
const COMMUNITY = 20; // porcentaje final de la comunidad
const NEW_HOLDERS = 3_500;

const COPY = {
  es: {
    names: { founderA: "Fundadora", founderB: "Fundador", vc: "Fondo de capital riesgo", angel: "Business angel", community: "Comunidad" },
    vcShort: "Fondo VC",
    via: "vía Ownex",
    crowd: "Tu comunidad",
    crowdSub: "Clientes, fans y seguidores",
    shareholders: "accionistas",
    before: "Hoy, el capital está en pocas manos.",
    during: "Ownex abre el capital a tu comunidad…",
    after: "Tu comunidad, ahora accionista de tu empresa.",
    replay: "Repetir",
    aria: "Animación: el capital de una empresa repartido entre fundadores, un fondo y un business angel; la comunidad entra a través de Ownex con un 20\u00a0% y los accionistas pasan de 4 a más de 3.500.",
  },
  en: {
    names: { founderA: "Founder", founderB: "Co-founder", vc: "Venture capital fund", angel: "Business angel", community: "Community" },
    vcShort: "VC fund",
    via: "via Ownex",
    crowd: "Your community",
    crowdSub: "Customers, fans and followers",
    shareholders: "shareholders",
    before: "Today, the capital is in a few hands.",
    during: "Ownex opens the capital to your community…",
    after: "Your community, now a shareholder in your company.",
    replay: "Replay",
    aria: "Animation: a company's capital split between founders, a fund and a business angel; the community joins through Ownex with 20% and shareholders grow from 4 to over 3,500.",
  },
};

type Geo = {
  w: number;
  h: number;
  cx: number;
  cy: number;
  R: number;
  r: number;
  crowd: { x: number; y: number; cols: number; rows: number; gap: number };
  crowdLabel: { x: number; y: number; anchor: "start" | "middle" };
  legend: { x: number; y: number; w: number; row: number };
  caption: { x: number; y: number; anchor: "start" | "middle" };
};

const DESKTOP: Geo = {
  w: 1000,
  h: 336,
  cx: 500,
  cy: 150,
  R: 122,
  r: 78,
  crowd: { x: 30, y: 82, cols: 10, rows: 5, gap: 24 },
  crowdLabel: { x: 30, y: 52, anchor: "start" },
  legend: { x: 690, y: 64, w: 290, row: 32 },
  caption: { x: 500, y: 326, anchor: "middle" },
};

const MOBILE: Geo = {
  w: 360,
  h: 506,
  cx: 180,
  cy: 272,
  R: 104,
  r: 66,
  crowd: { x: 42, y: 68, cols: 13, rows: 3, gap: 23 },
  crowdLabel: { x: 180, y: 18, anchor: "middle" },
  legend: { x: 24, y: 410, w: 312, row: 24 },
  caption: { x: 180, y: 498, anchor: "middle" },
};

const TAU = Math.PI * 2;
const START = -Math.PI / 2;
const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
const clamp = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);

function arcPath(g: Geo, a0: number, a1: number, ox = 0, oy = 0) {
  if (a1 - a0 < 1e-4) return "";
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const p = (a: number, rad: number) => `${g.cx + ox + rad * Math.cos(a)} ${g.cy + oy + rad * Math.sin(a)}`;
  return `M${p(a0, g.R)}A${g.R} ${g.R} 0 ${large} 1 ${p(a1, g.R)}L${p(a1, g.r)}A${g.r} ${g.r} 0 ${large} 0 ${p(a0, g.r)}Z`;
}

function useIsDesktop() {
  const [desk, setDesk] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesk(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return desk;
}

export function CapTableAnimation() {
  const t = useCopy(COPY);
  const f = FORMATS[useLocale()];
  const desk = useIsDesktop();
  const g = desk ? DESKTOP : MOBILE;

  const wrapRef = useRef<HTMLDivElement>(null);
  const sliceRefs = useRef<(SVGPathElement | null)[]>([]);
  const pctRefs = useRef<(SVGTextElement | null)[]>([]);
  const crowdRefs = useRef<(SVGCircleElement | null)[]>([]);
  const flyRefs = useRef<(SVGCircleElement | null)[]>([]);
  const countRef = useRef<SVGTextElement>(null);
  const comRowRef = useRef<SVGGElement>(null);
  const captionRef = useRef<SVGTextElement>(null);
  const centerLabelRef = useRef<SVGTextElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const hoverRef = useRef<number | null>(null);
  hoverRef.current = hover;
  const [runId, setRunId] = useState(0);
  const stateRef = useRef({ grow: 0, sweep: 0 });

  const crowd = useMemo(() => {
    const pts: { x: number; y: number; at: number; tx: number; ty: number }[] = [];
    const { x, y, cols, rows, gap } = g.crowd;
    const a0 = START + TAU * (1 - COMMUNITY / 100);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col;
        // Orden de encendido: de la columna mas cercana a la tarta hacia fuera.
        const near = desk ? cols - 1 - col : Math.abs(col - (cols - 1) / 2);
        const seed = (Math.sin(i * 91) + 1) / 2;
        const ang = a0 + (TAU * COMMUNITY) / 100 * (0.1 + seed * 0.8);
        const rad = g.r + (g.R - g.r) * (0.25 + ((Math.cos(i * 37) + 1) / 2) * 0.5);
        pts.push({
          x: x + col * gap,
          y: y + row * gap,
          at: 2.2 + near * 0.16 + seed * 0.5,
          tx: g.cx + rad * Math.cos(ang),
          ty: g.cy + rad * Math.sin(ang),
        });
      }
    }
    return pts;
  }, [g, desk]);

  // Dibuja un fotograma con el estado dado.
  const paint = (sweep: number, grow: number, time: number) => {
    stateRef.current = { sweep, grow };
    const k = 1 - (grow * COMMUNITY) / 100;
    const vals = [...HOLDERS.map((h) => h.v * k), COMMUNITY * grow];
    let a = START;
    const total = TAU * sweep;
    vals.forEach((v, i) => {
      const span = (total * v) / 100;
      let ox = 0;
      let oy = 0;
      if (i === 4 || i === hoverRef.current) {
        const mid = a + span / 2;
        const push = i === 4 ? 10 * grow : 6;
        ox = Math.cos(mid) * push;
        oy = Math.sin(mid) * push;
      }
      sliceRefs.current[i]?.setAttribute("d", arcPath(g, a, a + span, ox, oy));
      const pct = pctRefs.current[i];
      if (pct) pct.textContent = `${Math.round(v * sweep)}\u00a0%`;
      a += span;
    });
    if (comRowRef.current) comRowRef.current.style.opacity = String(grow > 0.02 ? 1 : 0);
    const holders = 4 + Math.round(NEW_HOLDERS * grow);
    if (countRef.current && hoverRef.current === null) countRef.current.textContent = f.int(holders);
    if (centerLabelRef.current && hoverRef.current === null) centerLabelRef.current.textContent = t.shareholders;
    if (captionRef.current) {
      captionRef.current.textContent = grow > 0.9 ? t.after : time > 2 ? t.during : t.before;
      captionRef.current.style.fill = grow > 0.9 ? EM : "";
    }
    crowd.forEach((p, i) => {
      const lit = clamp((time - p.at) / 0.25);
      const dot = crowdRefs.current[i];
      if (dot) {
        dot.style.fill = lit > 0 ? EM_LIGHT : "";
        dot.style.opacity = String(1 - lit * 0.55);
      }
      const fly = flyRefs.current[i];
      if (fly) {
        const ft = ease((time - p.at) / 0.9);
        if (time < p.at || ft >= 1) {
          fly.style.opacity = "0";
        } else {
          // Trayectoria en arco: sube un poco antes de caer en la tarta.
          const lift = Math.sin(ft * Math.PI) * (desk ? 40 : 30);
          fly.setAttribute("cx", String(p.x + (p.tx - p.x) * ft));
          fly.setAttribute("cy", String(p.y + (p.ty - p.y) * ft - lift));
          fly.style.opacity = String(1 - ft * 0.4);
        }
      }
    });
  };

  // Bucle de animacion: arranca al entrar en pantalla.
  useEffect(() => {
    const reduce =
      document.documentElement.hasAttribute("data-reduce-motion") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      paint(1, 1, 99);
      return;
    }
    let raf = 0;
    let start: number | null = null;
    let visible = false;
    const LOOP = 11;
    const frame = (ts: number) => {
      if (start === null) start = ts;
      let time = (ts - start) / 1000;
      if (time > LOOP) {
        start = ts;
        time = 0;
      }
      const sweep = ease(time / 1.2);
      const grow = ease((time - 3.2) / 1.6);
      paint(sweep, grow, time);
      if (visible) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    if (wrapRef.current) io.observe(wrapRef.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g, runId]);

  // Resaltado al pasar por una porcion o fila: repinta con el estado actual.
  useEffect(() => {
    const { sweep, grow } = stateRef.current;
    paint(sweep, grow, grow > 0.9 ? 99 : 0);
    if (hover !== null && countRef.current && centerLabelRef.current) {
      const k = 1 - (stateRef.current.grow * COMMUNITY) / 100;
      const v = hover === 4 ? COMMUNITY * stateRef.current.grow : HOLDERS[hover].v * k;
      countRef.current.textContent = `${Math.round(v)}\u00a0%`;
      centerLabelRef.current.textContent = hover === 4 ? t.names.community : t.names[HOLDERS[hover].key];
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hover]);

  const names = [...HOLDERS.map((h) => (!desk && h.key === "vc" ? t.vcShort : t.names[h.key])), t.names.community];
  const colors = [...HOLDERS.map((h) => h.c), EM];
  const dim = (i: number) => (hover !== null && hover !== i ? 0.35 : 1);

  return (
    <div ref={wrapRef} className="cap-table relative">
      <svg viewBox={`0 0 ${g.w} ${g.h}`} className="h-auto w-full" role="img" aria-label={t.aria}>
        {/* Comunidad */}
        <text x={g.crowdLabel.x} y={g.crowdLabel.y} textAnchor={g.crowdLabel.anchor} className="fill-current text-foreground" style={{ fontSize: 15, fontWeight: 500 }}>
          {t.crowd}
          {desk && (
            <tspan className="fill-current text-text-tertiary" style={{ fontWeight: 400 }} dx={8}>
              {t.crowdSub}
            </tspan>
          )}
        </text>
        {!desk && (
          <text x={g.crowdLabel.x} y={g.crowdLabel.y + 18} textAnchor="middle" className="fill-current text-text-tertiary" style={{ fontSize: 13 }}>
            {t.crowdSub}
          </text>
        )}
        {crowd.map((p, i) => (
          <circle
            key={`c${i}`}
            ref={(el) => (crowdRefs.current[i] = el)}
            cx={p.x}
            cy={p.y}
            r={desk ? 6 : 5}
            className="fill-current text-border transition-[fill] duration-300"
          />
        ))}

        {/* Tarta */}
        <g>
          {colors.map((c, i) => (
            <path
              key={`s${i}`}
              ref={(el) => (sliceRefs.current[i] = el)}
              fill={c}
              stroke="var(--color-background, #fff)"
              strokeWidth={2}
              style={{ opacity: dim(i), transition: "opacity 250ms" }}
              className="cursor-pointer"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            />
          ))}
          <text ref={countRef} x={g.cx} y={g.cy + 4} textAnchor="middle" className="fill-current text-foreground" style={{ fontSize: desk ? 34 : 28, fontWeight: 500, letterSpacing: "-0.03em" }}>
            4
          </text>
          <text ref={centerLabelRef} x={g.cx} y={g.cy + 26} textAnchor="middle" className="fill-current text-text-tertiary" style={{ fontSize: 13 }}>
            {t.shareholders}
          </text>
        </g>

        {/* Leyenda */}
        <g>
          {names.map((n, i) => {
            const col = desk ? 0 : i % 2;
            const row = desk ? i : Math.floor(i / 2);
            const w = desk ? g.legend.w : g.legend.w / 2 - 8;
            const x = g.legend.x + col * (w + 16);
            const y = g.legend.y + row * g.legend.row;
            const isCom = i === 4;
            return (
              <g
                key={`l${i}`}
                ref={isCom ? comRowRef : undefined}
                style={{ opacity: isCom ? 0 : dim(i), transition: "opacity 300ms" }}
                className="cursor-pointer"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                <rect x={x} y={y - 11} width={w} height={22} fill="transparent" />
                <rect x={x} y={y - 6} width={12} height={12} rx={3} fill={colors[i]} />
                <text x={x + 20} y={y + 5} className={isCom ? "fill-current text-accent-ink" : "fill-current text-text-secondary"} style={{ fontSize: desk ? 14 : 12, fontWeight: isCom ? 600 : 400 }}>
                  {n}
                  {isCom && desk && (
                    <tspan className="fill-current text-text-tertiary" style={{ fontWeight: 400 }} dx={6}>
                      · {t.via}
                    </tspan>
                  )}
                </text>
                <text
                  ref={(el) => (pctRefs.current[i] = el)}
                  x={x + w}
                  y={y + 5}
                  textAnchor="end"
                  className={isCom ? "fill-current text-accent-ink" : "fill-current text-foreground"}
                  style={{ fontSize: desk ? 14 : 12, fontWeight: 500 }}
                >
                  {"0\u00a0%"}
                </text>
              </g>
            );
          })}
        </g>

        {/* Puntos que vuelan de la comunidad a la tarta (encima de todo) */}
        {crowd.map((p, i) => (
          <circle key={`f${i}`} ref={(el) => (flyRefs.current[i] = el)} cx={p.x} cy={p.y} r={desk ? 5 : 4} fill={EM_LIGHT} style={{ opacity: 0 }} className="pointer-events-none" />
        ))}

        <text ref={captionRef} x={g.caption.x} y={g.caption.y} textAnchor={g.caption.anchor} className="fill-current text-text-secondary" style={{ fontSize: desk ? 17 : 14, fontWeight: 500 }}>
          {t.before}
        </text>
      </svg>

      <button
        type="button"
        onClick={() => setRunId((n) => n + 1)}
        className="ml-auto mt-1 flex items-center gap-1 rounded-full px-2 py-1 text-caption text-text-tertiary hover:text-foreground lg:absolute lg:bottom-0 lg:right-0 lg:mt-0"
      >
        <RotateCcw aria-hidden="true" size={12} />
        {t.replay}
      </button>
    </div>
  );
}
