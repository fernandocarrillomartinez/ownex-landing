import { useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { ButtonLink } from "./ui/Button";
import { AnimatedNumber } from "./ui/AnimatedNumber";
import { cn } from "../lib/cn";
import { FORMATS } from "../lib/formatNumber";
import { track } from "../lib/analytics";
import { useCopy, useLocale } from "../i18n/locale";

/**
 * PLANES - WEB NUEVA, 13/12/2026.
 *
 * Dos momentos de cobro, como acordaron los socios:
 *
 *   1. EMISION. Cuota fija por tramo de IMPORTE MAXIMO de la emision (no por lo
 *      captado: Ownex no cobra un porcentaje de lo que se levanta), con un numero
 *      de inversores incluido y un precio por inversor adicional.
 *   2. DESPUES DE LA EMISION. Tres planes de suscripcion anual. El intermedio es
 *      el recomendado; el basico hace de ancla.
 *
 * PRECIOS PROVISIONALES (13/12/2026; los dos primeros tramos e inversores
 * incluidos, fijados por Fernando). Cambiarlos aqui: TIERS, EXTRA y PLANS. Solo
 * los honorarios de la ESI y la ERIR se repercuten a coste; sus importes no se
 * publican en este repositorio (es publico, ver normas del proyecto).
 *
 * La calculadora dice lo que CUESTA emitir. Nunca "cuanto podrias captar": eso
 * sonaria a que Ownex promete capital, y Ownex no trae inversores.
 */

const TIERS = [
  { max: 300_000, fee: 19_500, included: 1_000 },
  { max: 2_000_000, fee: 28_500, included: 2_000 },
  { max: 5_000_000, fee: 44_500, included: 4_000 },
  { max: 12_000_000, fee: 74_500, included: 8_000 },
] as const;

const EXTRA = 4;

const PLANS = [
  { id: "esencial", year: 2_400 },
  { id: "profesional", year: 6_000 },
  { id: "integral", year: 12_000 },
] as const;

/* Pasos del deslizador de importe: mas finos abajo, donde estan la mayoria de emisiones. */
const AMOUNTS = [
  100_000, 150_000, 200_000, 250_000, 300_000, 400_000, 500_000, 750_000, 1_000_000, 1_250_000, 1_500_000,
  2_000_000, 2_500_000, 3_000_000, 4_000_000, 5_000_000, 6_000_000, 8_000_000, 10_000_000, 12_000_000,
];
const INVESTORS = [
  50, 100, 250, 500, 750, 1_000, 1_250, 1_500, 2_000, 2_500, 3_000, 4_000, 5_000, 6_000, 8_000, 10_000, 12_000, 15_000,
];

const COPY = {
  es: {
    eyebrow: "Planes",
    title: "Un precio cerrado para emitir.",
    titleMuted: "Un plan para todo lo que viene después.",
    lede: "Sin porcentajes sobre lo que captas: pagas una cuota fija según el tamaño de tu emisión.",
    emissionTitle: "Emisión",
    emissionSub: "Pago único, según el importe máximo de tu emisión.",
    upTo: "Hasta",
    includes: "inversores incluidos",
    extra: "Inversor adicional",
    emissionIncludes: "Incluye en todos los tramos",
    emissionList: [
      "Plataforma y portal del inversor con tu marca",
      "Coordinación del despacho, la entidad autorizada, el registro y la notaría",
      "Identificación, firma y pagos de tus inversores",
      "Acompañamiento en todo el proceso legal",
    ],
    thirdParty: "Los honorarios de la ESI y la ERIR, como entidades reguladas, se repercuten a coste.",
    afterTitle: "Después de la emisión",
    afterSub: "Suscripción anual. Elige cuánto quieres delegar.",
    perYear: "/año",
    perMonth: "/mes",
    billedYearly: "facturado anualmente",
    recommended: "Recomendado",
    plans: {
      esencial: {
        name: "Esencial",
        pitch: "Lo necesario para tener a tus socios al día.",
        features: ["Portal del inversor con tu marca", "Registro de socios siempre actualizado", "Comunicaciones a tus socios", "Soporte por correo"],
      },
      profesional: {
        name: "Profesional",
        pitch: "Tu comunidad de socios, trabajando para tu marca.",
        features: [
          "Todo lo de Esencial",
          "Programa de ventajas para socios",
          "Junta anual y reparto de rendimientos coordinados",
          "Informe trimestral de tu comunidad",
          "Consultoría y asesoramiento continuos",
        ],
      },
      integral: {
        name: "Integral",
        pitch: "Nos ocupamos de todo; tú, de tu negocio.",
        features: [
          "Todo lo de Profesional",
          "Gestión completa del vehículo de inversión",
          "Analítica de socios frente a clientes",
          "Siguiente emisión con un 30 % de descuento",
          "Gestor dedicado",
        ],
      },
    },
    calcTitle: "Calcula tu emisión",
    calcSub: "Mueve los valores y mira lo que te costaría.",
    amount: "Importe máximo de la emisión",
    investors: "Inversores previstos",
    plan: "Plan después de la emisión",
    emissionFee: "Cuota de emisión",
    extraLine: "inversores adicionales",
    annual: "Plan anual",
    firstYear: "Total primer año",
    over: "Más de 12 M€: lo diseñamos a medida.",
    note: "Precios sin IVA. Tarifas orientativas; te enviamos un presupuesto cerrado.",
    cta: "Pedir mi presupuesto",
  },
  en: {
    eyebrow: "Plans",
    title: "A fixed price to issue.",
    titleMuted: "A plan for everything that comes after.",
    lede: "No percentage of what you raise: you pay a fixed fee based on the size of your issuance.",
    emissionTitle: "Issuance",
    emissionSub: "One-off payment, based on your issuance's maximum amount.",
    upTo: "Up to",
    includes: "investors included",
    extra: "Additional investor",
    emissionIncludes: "Included in every tier",
    emissionList: [
      "Platform and investor portal under your brand",
      "Coordination of the law firm, authorised firm, registry and notary",
      "Identity checks, signatures and payments for your investors",
      "Support throughout the legal process",
    ],
    thirdParty: "The fees of the ESI and the ERIR, as regulated entities, are passed on at cost.",
    afterTitle: "After the issuance",
    afterSub: "Annual subscription. Choose how much you want to delegate.",
    perYear: "/year",
    perMonth: "/month",
    billedYearly: "billed annually",
    recommended: "Recommended",
    plans: {
      esencial: {
        name: "Essential",
        pitch: "What you need to keep your shareholders up to date.",
        features: ["Investor portal under your brand", "Always up-to-date shareholder register", "Shareholder communications", "Email support"],
      },
      profesional: {
        name: "Professional",
        pitch: "Your shareholder community, working for your brand.",
        features: [
          "Everything in Essential",
          "Shareholder perks programme",
          "Coordinated annual meeting and distributions",
          "Quarterly community report",
          "Ongoing consulting and advice",
        ],
      },
      integral: {
        name: "Complete",
        pitch: "We take care of everything; you take care of your business.",
        features: [
          "Everything in Professional",
          "Full management of the investment vehicle",
          "Shareholder vs customer analytics",
          "Your next issuance 30% off",
          "Dedicated manager",
        ],
      },
    },
    calcTitle: "Price your issuance",
    calcSub: "Move the values and see what it would cost.",
    amount: "Maximum issuance amount",
    investors: "Expected investors",
    plan: "Plan after the issuance",
    emissionFee: "Issuance fee",
    extraLine: "additional investors",
    annual: "Annual plan",
    firstYear: "First-year total",
    over: "Over €12M: we design it to measure.",
    note: "Prices exclude VAT. Indicative rates; we send you a fixed quote.",
    cta: "Request my quote",
  },
};

export function PricingSection() {
  const t = useCopy(COPY);
  const f = FORMATS[useLocale()];
  const [amountIdx, setAmountIdx] = useState(8);
  const [invIdx, setInvIdx] = useState(5);
  const [plan, setPlan] = useState<(typeof PLANS)[number]["id"]>("profesional");

  const amount = AMOUNTS[amountIdx];
  const investors = INVESTORS[invIdx];
  const calc = useMemo(() => {
    const tier = TIERS.find((x) => amount <= x.max) ?? TIERS[TIERS.length - 1];
    const extra = Math.max(0, investors - tier.included);
    const emission = tier.fee + extra * EXTRA;
    const annual = PLANS.find((p) => p.id === plan)!.year;
    return { tier, extra, emission, annual, total: emission + annual };
  }, [amount, investors, plan]);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section-padding bg-background theme-light">
      <div className="shell">
        <div className="mb-8 max-w-[820px] sm:mb-12">
          <Reveal as="p" className="rule-grow label-caps mb-4 sm:mb-5">
            {t.eyebrow}
          </Reveal>
          <Reveal
            as="h2"
            id="pricing-title"
            delay={60}
            className="text-rise display-section mb-5 text-[32px] text-foreground sm:text-display md:text-display-lg"
          >
            {t.title} <span className="text-text-tertiary">{t.titleMuted}</span>
          </Reveal>
          <Reveal as="p" delay={120} className="max-w-reading text-body-lg text-text-secondary">
            {t.lede}
          </Reveal>
        </div>

        {/* ── 1. Emision: cuatro tramos ── */}
        <Reveal className="mb-4 flex items-baseline justify-between gap-4">
          <h3 className="text-headline text-foreground">{t.emissionTitle}</h3>
          <p className="hidden text-body text-text-secondary sm:block">{t.emissionSub}</p>
        </Reveal>
        <ul className="stagger-children grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {TIERS.map((tier, i) => {
            const on = tier === calc.tier;
            return (
              <Reveal
                as="li"
                key={tier.max}
                delay={i * 60}
                className={cn(
                  "glass-card flex flex-col p-4 transition-shadow duration-300 sm:p-6",
                  on && "ring-2 ring-emerald-400",
                )}
              >
                <p className="text-micro uppercase text-text-tertiary">
                  {t.upTo} {f.compactEuros(tier.max)}
                </p>
                <p className="mt-2 text-[26px] font-medium leading-none tracking-[-0.03em] text-foreground tabular sm:mt-3 sm:text-[34px]">
                  {f.euros(tier.fee)}
                </p>
                <p className="mt-2 text-caption text-text-secondary sm:mt-3">
                  {f.int(tier.included)} {t.includes}
                </p>
              </Reveal>
            );
          })}
        </ul>
        <Reveal className="mt-3 grid gap-5 rounded-lg border border-border p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)]">
          <div>
            <p className="label-caps mb-3">{t.emissionIncludes}</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {t.emissionList.map((item) => (
                <li key={item} className="flex items-start gap-2 text-body text-text-secondary">
                  <Check aria-hidden="true" size={16} className="mt-[4px] shrink-0 text-accent-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-3 border-t border-border pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <p className="text-body text-foreground">
              {t.extra}: <span className="font-medium tabular">{f.euros(EXTRA)}</span>
            </p>
            <p className="text-caption text-text-tertiary">{t.thirdParty}</p>
          </div>
        </Reveal>

        {/* ── 2. Despues de la emision: tres planes ── */}
        <Reveal className="mb-4 mt-10 flex items-baseline justify-between gap-4 sm:mt-16">
          <h3 className="text-headline text-foreground">{t.afterTitle}</h3>
          <p className="hidden text-body text-text-secondary sm:block">{t.afterSub}</p>
        </Reveal>
        <ul className="stagger-children -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
          {PLANS.map((p, i) => {
            const c = t.plans[p.id];
            const star = p.id === "profesional";
            return (
              <Reveal
                as="li"
                key={p.id}
                delay={i * 80}
                className={cn(
                  "relative flex w-[84%] shrink-0 snap-start flex-col rounded-lg p-6 sm:w-[60%] sm:p-8 lg:w-auto lg:shrink",
                  star ? "theme-dark bg-background text-foreground" : "glass-card",
                )}
              >
                {star && (
                  <span className="absolute right-6 top-6 rounded-full bg-accent-soft px-3 py-1 text-micro uppercase text-on-accent-soft">
                    {t.recommended}
                  </span>
                )}
                <p className="text-title text-foreground">{c.name}</p>
                <p className="mt-2 text-body text-text-secondary lg:min-h-[48px]">{c.pitch}</p>
                <p className="mt-6 text-[40px] font-medium leading-none tracking-[-0.03em] text-foreground tabular">
                  {f.euros(Math.round(p.year / 12))}
                  <span className="text-body font-normal text-text-tertiary">{t.perMonth}</span>
                </p>
                <p className="mt-2 text-caption text-text-tertiary">
                  {f.euros(p.year)}
                  {t.perYear}, {t.billedYearly}
                </p>
                <ul className="mt-6 flex flex-col gap-2 border-t border-border pt-6">
                  {c.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-body text-text-secondary">
                      <Check aria-hidden="true" size={16} className="mt-[4px] shrink-0 text-accent-ink" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </ul>

        {/* ── 3. Calculadora ── */}
        <Reveal className="mt-10 grid overflow-hidden rounded-xl border border-border sm:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
          <div className="flex flex-col gap-8 p-6 sm:p-10">
            <div>
              <h3 className="text-headline text-foreground">{t.calcTitle}</h3>
              <p className="mt-2 text-body text-text-secondary">{t.calcSub}</p>
            </div>

            <label className="flex flex-col gap-3">
              <span className="flex items-baseline justify-between gap-4">
                <span className="label-caps">{t.amount}</span>
                <span className="text-title font-medium text-foreground tabular">{f.euros(amount)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={AMOUNTS.length - 1}
                step={1}
                value={amountIdx}
                aria-valuetext={f.euros(amount)}
                onChange={(e) => setAmountIdx(Number(e.target.value))}
                onPointerUp={() => track("pricing_calc", { amount, investors, plan })}
                className="pricing-range"
              />
            </label>

            <label className="flex flex-col gap-3">
              <span className="flex items-baseline justify-between gap-4">
                <span className="label-caps">{t.investors}</span>
                <span className="text-title font-medium text-foreground tabular">{f.int(investors)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={INVESTORS.length - 1}
                step={1}
                value={invIdx}
                aria-valuetext={f.int(investors)}
                onChange={(e) => setInvIdx(Number(e.target.value))}
                className="pricing-range"
              />
            </label>

            <fieldset className="flex flex-col gap-3">
              <legend className="label-caps mb-3">{t.plan}</legend>
              <div className="grid grid-cols-3 gap-2">
                {PLANS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={plan === p.id}
                    onClick={() => setPlan(p.id)}
                    className={cn(
                      "min-h-touch rounded-md px-3 text-label transition-colors duration-200",
                      plan === p.id ? "bg-foreground text-background" : "bg-card-hover text-text-secondary hover:text-foreground",
                    )}
                  >
                    {t.plans[p.id].name}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="theme-dark flex flex-col gap-5 bg-background p-6 text-foreground sm:p-10" aria-live="polite">
            <dl className="flex flex-col gap-4">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-body text-text-secondary">
                  {t.emissionFee}
                  <span className="block text-caption text-text-tertiary">
                    {t.upTo} {f.compactEuros(calc.tier.max)}
                    {calc.extra > 0 && ` · ${f.int(calc.extra)} ${t.extraLine}`}
                  </span>
                </dt>
                <dd className="text-title font-medium tabular">
                  <AnimatedNumber value={calc.emission} format={f.euros} animateOnMount={false} />
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-body text-text-secondary">
                  {t.annual}
                  <span className="block text-caption text-text-tertiary">{t.plans[plan].name}</span>
                </dt>
                <dd className="text-title font-medium tabular">
                  <AnimatedNumber value={calc.annual} format={f.euros} animateOnMount={false} />
                </dd>
              </div>
            </dl>
            <div className="border-t border-border pt-5">
              <p className="label-caps">{t.firstYear}</p>
              <p className="mt-2 text-[48px] font-medium leading-none tracking-[-0.035em] text-foreground tabular sm:text-[56px]">
                <AnimatedNumber value={calc.total} format={f.euros} animateOnMount={false} />
              </p>
            </div>
            <p className="text-caption text-text-tertiary">{amountIdx === AMOUNTS.length - 1 ? t.over : t.note}</p>
            <ButtonLink
              href="#contact"
              className="mt-auto self-start"
              onClick={() => track("cta_click", { location: "pricing", label: "Pedir mi presupuesto" })}
            >
              {t.cta}
              <ArrowRight aria-hidden="true" size={16} />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
