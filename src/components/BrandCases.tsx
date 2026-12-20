import { ArrowRight, BedDouble, Building2, Dumbbell, Gift, Lock, Shirt, UtensilsCrossed, Wine, type LucideIcon } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { ButtonLink } from "./ui/Button";
import { track } from "../lib/analytics";
import { useCopy } from "../i18n/locale";

/**
 * CASOS CON MARCAS INVENTADAS - WEB NUEVA, 20/12/2026.
 *
 * Sustituye al personalizador del portal (`PortalBuilder`) y a "En la practica"
 * (`ExamplesSection`), que contaban lo mismo por separado. Peticion de Fernando:
 * mas corto, con ejemplos de negocios distintos que usan Ownex para financiar
 * proyectos distintos y, sobre todo, para dar ventajas a su comunidad. Las
 * marcas, cifras y ventajas son FICTICIAS y asi se dice bajo las tarjetas.
 *
 * Cada marca lleva su propio "branding" minimo (color, monograma y estilo del
 * nombre) para que se lea como portales distintos sobre la misma plataforma.
 */

type BrandStyle = { color: string; ink: string; icon: LucideIcon; font: React.CSSProperties };

const BRANDS: BrandStyle[] = [
  { color: "#1F1B16", ink: "#F5EFE6", icon: Shirt, font: { fontWeight: 300, letterSpacing: "0.22em", textTransform: "uppercase" } },
  { color: "#6B1E2E", ink: "#F7E7D9", icon: Wine, font: { fontWeight: 500, letterSpacing: "0.02em", fontStyle: "italic" } },
  { color: "#1D4ED8", ink: "#FFFFFF", icon: Dumbbell, font: { fontWeight: 700, letterSpacing: "-0.03em" } },
  { color: "#C2410C", ink: "#FFF7ED", icon: UtensilsCrossed, font: { fontWeight: 600, letterSpacing: "0.04em" } },
  { color: "#0F5257", ink: "#E6F4F1", icon: BedDouble, font: { fontWeight: 400, letterSpacing: "0.12em", textTransform: "uppercase" } },
  { color: "#3F4A3C", ink: "#EEF2E8", icon: Building2, font: { fontWeight: 500, letterSpacing: "-0.01em" } },
];

type Case = {
  brand: string;
  slug: string;
  sector: string;
  funds: string;
  amount: string;
  investors: string;
  instrument: string;
  perks: string[];
};

const COPY = {
  es: {
    eyebrow: "Casos",
    title: "Negocios distintos. Una misma plataforma.",
    titleMuted: "Financiación y ventajas para su comunidad.",
    lede: "Ownex permite que las empresas levanten financiación de su comunidad, concediendo además beneficios y privilegios a sus socios desde una única plataforma.",
    funds: "Financia",
    round: "Ronda",
    perks: "Ventajas para sus socios",
    note: "Marcas, cifras y ventajas ficticias, con fines ilustrativos. Las ventajas las define y asume cada emisor; no son derechos económicos de los valores.",
    cta: "Hablar de mi caso",
    cases: [
      {
        brand: "Atelier Nube",
        slug: "ateliernube",
        sector: "Moda",
        funds: "Dos tiendas propias en Madrid y Lisboa",
        amount: "800.000\u00a0€",
        investors: "6.000 clientes",
        instrument: "Acciones",
        perks: ["Colecciones 48 h antes", "15\u00a0% de descuento permanente"],
      },
      {
        brand: "Bodega Vallecruz",
        slug: "vallecruz",
        sector: "Vino",
        funds: "Una nueva nave de crianza",
        amount: "1,5\u00a0M€",
        investors: "2.400 clientes",
        instrument: "Acciones",
        perks: ["Botella numerada de cada añada", "Visita y cata privada"],
      },
      {
        brand: "Punto Pádel",
        slug: "puntopadel",
        sector: "Deporte",
        funds: "Tres centros nuevos",
        amount: "4\u00a0M€",
        investors: "1.300 socios",
        instrument: "Híbrido",
        perks: ["Reserva de pista prioritaria", "Torneo anual de socios"],
      },
      {
        brand: "Casa Brasa",
        slug: "casabrasa",
        sector: "Restauración",
        funds: "Dos locales propios",
        amount: "3\u00a0M€",
        investors: "1.000 clientes",
        instrument: "Acciones",
        perks: ["Mesa reservada para socios", "Menú de socio cada temporada"],
      },
      {
        brand: "Faro Azul Hoteles",
        slug: "faroazul",
        sector: "Hoteles",
        funds: "La reforma de su hotel de costa",
        amount: "6\u00a0M€",
        investors: "1.500 huéspedes",
        instrument: "Deuda",
        perks: ["Mejor habitación disponible", "Salida tardía en cada estancia"],
      },
      {
        brand: "Olivar Living",
        slug: "olivarliving",
        sector: "Inmobiliario",
        funds: "Una promoción de 40 viviendas",
        amount: "4\u00a0M€",
        investors: "150 inversores",
        instrument: "Deuda",
        perks: ["Prioridad en la siguiente promoción", "Informe mensual de obra"],
      },
    ] as Case[],
  },
  en: {
    eyebrow: "Cases",
    title: "Different businesses. One platform.",
    titleMuted: "Funding and perks for their community.",
    lede: "Ownex enables companies to raise finance from their community while granting benefits and privileges to their shareholders, all from a single platform.",
    funds: "Funds",
    round: "Round",
    perks: "Perks for its shareholders",
    note: "Fictitious brands, figures and perks, for illustration only. Each issuer defines and bears its perks; they are not economic rights attached to the securities.",
    cta: "Talk about my case",
    cases: [
      {
        brand: "Atelier Nube",
        slug: "ateliernube",
        sector: "Fashion",
        funds: "Two own stores in Madrid and Lisbon",
        amount: "€800,000",
        investors: "6,000 customers",
        instrument: "Shares",
        perks: ["Collections 48 h early", "15% permanent discount"],
      },
      {
        brand: "Bodega Vallecruz",
        slug: "vallecruz",
        sector: "Wine",
        funds: "A new ageing cellar",
        amount: "€1.5M",
        investors: "2,400 customers",
        instrument: "Shares",
        perks: ["A numbered bottle of every vintage", "Private visit and tasting"],
      },
      {
        brand: "Punto Pádel",
        slug: "puntopadel",
        sector: "Sport",
        funds: "Three new centres",
        amount: "€4M",
        investors: "1,300 members",
        instrument: "Hybrid",
        perks: ["Priority court booking", "Annual members' tournament"],
      },
      {
        brand: "Casa Brasa",
        slug: "casabrasa",
        sector: "Restaurants",
        funds: "Two company-owned venues",
        amount: "€3M",
        investors: "1,000 customers",
        instrument: "Shares",
        perks: ["A table kept for members", "Seasonal members' menu"],
      },
      {
        brand: "Faro Azul Hoteles",
        slug: "faroazul",
        sector: "Hotels",
        funds: "The refurbishment of its seaside hotel",
        amount: "€6M",
        investors: "1,500 guests",
        instrument: "Debt",
        perks: ["Best available room", "Late check-out on every stay"],
      },
      {
        brand: "Olivar Living",
        slug: "olivarliving",
        sector: "Real estate",
        funds: "A 40-home development",
        amount: "€4M",
        investors: "150 investors",
        instrument: "Debt",
        perks: ["Priority on the next development", "Monthly construction report"],
      },
    ] as Case[],
  },
};

export function BrandCases() {
  const t = useCopy(COPY);
  return (
    <section id="portal" aria-labelledby="portal-title" className="section-padding bg-background theme-light-alt">
      <div className="shell">
        <div className="mb-8 max-w-[760px] sm:mb-12">
          <Reveal as="p" className="rule-grow label-caps mb-4 sm:mb-5">
            {t.eyebrow}
          </Reveal>
          <Reveal
            as="h2"
            id="portal-title"
            delay={60}
            className="text-rise display-section mb-5 text-[32px] text-foreground sm:text-display md:text-display-lg"
          >
            {t.title} <span className="text-text-tertiary">{t.titleMuted}</span>
          </Reveal>
          <Reveal as="p" delay={120} className="max-w-reading text-body-lg text-text-secondary">
            {t.lede}
          </Reveal>
        </div>

        <ul className="stagger-children -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {t.cases.map((c, i) => {
            const b = BRANDS[i];
            const Icon = b.icon;
            return (
              <Reveal
                as="li"
                key={c.slug}
                delay={i * 60}
                className="glass-card flex w-[82%] shrink-0 snap-start flex-col overflow-hidden sm:w-auto"
              >
                {/* Cabecera con la marca: su portal en Ownex */}
                <div className="p-5" style={{ backgroundColor: b.color, color: b.ink }}>
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2 py-[3px] text-[11px]"
                      style={{ backgroundColor: "#FFFFFF24" }}
                    >
                      <Lock aria-hidden="true" className="h-3 w-3" />
                      {c.slug}.ownex.co
                    </span>
                    <span className="text-micro uppercase opacity-80">{c.sector}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md"
                      style={{ backgroundColor: b.ink, color: b.color }}
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-[22px] leading-tight" style={b.font}>
                      {c.brand}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-4 p-5">
                  <div>
                    <p className="label-caps mb-1">{t.funds}</p>
                    <p className="text-body text-foreground">{c.funds}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-caption">
                    <span className="rounded-md bg-card-hover px-2 py-1 font-medium text-foreground tabular">{c.amount}</span>
                    <span className="rounded-md bg-card-hover px-2 py-1 text-text-secondary">{c.investors}</span>
                    <span className="rounded-md border border-border px-2 py-1 text-text-secondary">{c.instrument}</span>
                  </div>
                  <div className="mt-auto border-t border-border pt-4">
                    <p className="label-caps mb-2">{t.perks}</p>
                    <ul className="flex flex-col gap-2">
                      {c.perks.map((perk) => (
                        <li key={perk} className="flex items-center gap-2 text-body text-text-secondary">
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                            style={{ backgroundColor: b.color, color: b.ink }}
                          >
                            <Gift aria-hidden="true" className="h-3 w-3" />
                          </span>
                          {perk}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[720px] text-caption text-text-tertiary">{t.note}</p>
          <ButtonLink
            href="#contact"
            className="self-start sm:self-auto"
            onClick={() => track("cta_click", { location: "cases", label: "Hablar de mi caso" })}
          >
            {t.cta}
            <ArrowRight aria-hidden="true" size={16} />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
