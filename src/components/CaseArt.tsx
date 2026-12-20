/**
 * ILUSTRACIONES DE LOS CASOS - 20/12/2026.
 *
 * Peticion de Fernando: que cada marca de "Casos" tenga una imagen detras que
 * haga real el proyecto. No usamos fotos de bancos (no hay licencia ni acceso
 * desde el repo): son escenas de linea propias, una por sector, dibujadas con
 * el color de tinta de cada marca para que se integren en su cabecera.
 *
 * Todas comparten caja (240x140), trazo 1,5 y extremos redondeados, como los
 * iconos de la marca. Son decorativas: `aria-hidden`.
 */

type Props = { index: number; color: string; className?: string };

const STROKE = { fill: "none", strokeWidth: 3 / 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Fashion({ c }: { c: string }) {
  // Perchero con prendas colgadas y una caja de tienda.
  return (
    <g stroke={c} {...STROKE}>
      <path d="M40 30 H200 M50 30 V130 M190 30 V130 M42 130 H58 M182 130 H198" />
      {[70, 100, 130, 160].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 30 v6 a4 4 0 1 1 4 4 l-12 10 h24 l-12 -10`} />
          <path d={i % 2 ? `M${x - 12} 50 l-6 46 h36 l-6 -46` : `M${x - 12} 50 v52 h24 v-52`} />
          <path d={`M${x - 8} 64 h16`} opacity={3 / 5} />
        </g>
      ))}
    </g>
  );
}

function Wine({ c }: { c: string }) {
  // Colinas con hileras de vina y dos barricas.
  return (
    <g stroke={c} {...STROKE}>
      <path d="M0 70 C40 50 80 50 120 64 S200 80 240 58" />
      <path d="M0 92 C50 76 100 78 150 88 S220 96 240 84" opacity={7 / 10} />
      {[20, 44, 68, 92, 116].map((x) => (
        <path key={x} d={`M${x} ${70 - (x % 3)} v10 M${x - 5} 74 h10`} opacity={3 / 5} />
      ))}
      <ellipse cx="160" cy="118" rx="22" ry="16" />
      <path d="M144 106 v24 M176 106 v24 M150 103 c4 10 4 20 0 30 M170 103 c-4 10 -4 20 0 30" />
      <ellipse cx="206" cy="118" rx="22" ry="16" />
      <path d="M190 106 v24 M222 106 v24" />
      <circle cx="196" cy="30" r="10" opacity={7 / 10} />
    </g>
  );
}

function Padel({ c }: { c: string }) {
  // Pista de padel en perspectiva: muros, red, lineas y una pala con bola.
  return (
    <g stroke={c} {...STROKE}>
      <path d="M40 130 L80 34 H200 L232 130 Z" />
      <path d="M60 82 H216" strokeWidth={2.5} />
      <path d="M140 34 V130 M70 106 H222 M74 58 H206" opacity={7 / 10} />
      <path d="M40 130 V108 L80 20 V34 M232 130 V108 L200 20 V34" opacity={1 / 2} />
      <ellipse cx="34" cy="64" rx="14" ry="18" transform="rotate(-25 34 64)" />
      <path d="M40 80 l10 18" strokeWidth={3} />
      <circle cx="108" cy="70" r="4" />
    </g>
  );
}

function Restaurant({ c }: { c: string }) {
  // Lamparas colgantes sobre una mesa con platos y copas.
  return (
    <g stroke={c} {...STROKE}>
      {[70, 130, 190].map((x) => (
        <g key={x}>
          <path d={`M${x} 0 V30`} />
          <path d={`M${x - 16} 46 Q${x} 22 ${x + 16} 46 Z`} />
          <path d={`M${x - 10} 54 l-4 6 M${x} 56 v8 M${x + 10} 54 l4 6`} opacity={3 / 5} />
        </g>
      ))}
      <path d="M20 110 H232 M40 110 V140 M212 110 V140" />
      <ellipse cx="90" cy="104" rx="22" ry="5" />
      <ellipse cx="160" cy="104" rx="22" ry="5" />
      <path d="M124 80 q6 10 0 18 h0 M124 98 v8 M118 106 h12" />
      <path d="M196 78 q6 10 0 18 M196 96 v8 M190 104 h12" />
    </g>
  );
}

function Hotel({ c }: { c: string }) {
  // Hotel de costa: fachada con balcones, sol, palmera y olas.
  return (
    <g stroke={c} {...STROKE}>
      <circle cx="56" cy="34" r="14" />
      <path d="M110 120 V30 H210 V120" />
      {[44, 62, 80, 98].map((y) => (
        <path key={y} d={`M118 ${y} h18 M146 ${y} h18 M174 ${y} h18 M118 ${y + 8} h82`} opacity={7 / 10} />
      ))}
      <path d="M70 120 C74 96 76 82 80 66" />
      <path d="M80 66 c-12 -6 -22 -2 -28 6 M80 66 c10 -10 22 -10 30 -2 M80 66 c-2 -12 4 -20 14 -24" />
      <path d="M0 124 c20 -8 40 8 60 0 s40 8 60 0 s40 8 60 0 s40 8 60 0" />
      <path d="M0 136 c20 -8 40 8 60 0 s40 8 60 0 s40 8 60 0 s40 8 60 0" opacity={3 / 5} />
    </g>
  );
}

function Homes({ c }: { c: string }) {
  // Bloques de viviendas en construccion y una grua.
  return (
    <g stroke={c} {...STROKE}>
      <path d="M30 136 V70 H90 V136 M100 136 V50 H160 V136 M170 136 V86 H226 V136 M20 136 H236" />
      {[80, 96, 112].map((y) => (
        <path key={y} d={`M40 ${y} h10 M70 ${y} h10 M180 ${y + 6} h10 M206 ${y + 6} h10`} opacity={7 / 10} />
      ))}
      {[62, 78, 94, 110].map((y) => (
        <path key={y} d={`M110 ${y} h10 M140 ${y} h10`} opacity={7 / 10} />
      ))}
      <path d="M196 86 V10 M150 18 H236 M196 10 L150 18 M196 10 L236 18 M222 18 V40" />
      <path d="M216 40 h12 v8 h-12 z" />
    </g>
  );
}

const SCENES = [Fashion, Wine, Padel, Restaurant, Hotel, Homes];

export function CaseArt({ index, color, className }: Props) {
  const Scene = SCENES[index % SCENES.length];
  return (
    <svg aria-hidden="true" viewBox="0 0 240 140" preserveAspectRatio="xMaxYMax meet" className={className}>
      <Scene c={color} />
    </svg>
  );
}
