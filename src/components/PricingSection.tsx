import { useMemo, useState, type ReactNode } from "react";
import { ArrowRight, Check, ChevronDown, Minus } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { ButtonLink } from "./ui/Button";
import { AnimatedNumber } from "./ui/AnimatedNumber";
import { cn } from "../lib/cn";
import { FORMATS } from "../lib/formatNumber";
import { track } from "../lib/analytics";
import { useCopy, useLocale } from "../i18n/locale";

/**
 * PLANES - WEB NUEVA, ACTUALIZADO EL 20/12/2026 CON EL MODELO DE NEGOCIO CERRADO
 * (Notion "Modelo de negocio").
 *
 * Dos momentos de cobro:
 *
 *   1. EMISION. Cuota fija por tramo de IMPORTE MAXIMO de la emision (no por lo
 *      captado: Ownex no cobra un porcentaje de lo que se levanta), con un numero
 *      de inversores incluido y un precio por inversor adicional. Cuatro tramos
 *      con nombre: S (Start), M (Move), L (Launch) y XL (eXpLore, con la X y la L
 *      resaltadas porque son la talla).
 *   2. DESPUES DE LA EMISION. Tres planes de suscripcion: Essential, Plus y Elite.
 *      Plus es el recomendado. Permanencia minima de 12 meses; un 10 por ciento de descuento
 *      si se paga el plan entero por adelantado.
 *
 * LO QUE VA APARTE (y debe verse claro): ESI, ERIR, notaria y Registro Mercantil
 * (en su caso) y gastos de constitucion de SPVs (en su caso). Los paga el emisor
 * directamente a cada entidad. Ownex incluye todo lo demas.
 *
 * Cambiar precios aqui: TIERS, EXTRA y PLANS. Los importes de la ESI y la ERIR
 * no se publican en este repositorio (es publico, ver normas del proyecto).
 *
 * La calculadora dice lo que CUESTA emitir. Nunca "cuanto podrias captar": eso
 * sonaria a que Ownex promete capital, y Ownex no trae inversores.
 *
 * El inversor adicional cuesta 3,5 euros: `EXTRA` es decimal y por eso el
 * formateador de euros (que redondea) solo se usa con totales.
 */

type TierId = "S" | "M" | "L" | "XL";

const TIERS = [
  { id: "S", max: 500_000, fee: 19_000, included: 2_000 },
  { id: "M", max: 2_000_000, fee: 48_000, included: 5_000 },
  { id: "L", max: 5_000_000, fee: 95_000, included: 9_000 },
  { id: "XL", max: 12_000_000, fee: 170_000, included: 15_000 },
] as const;

const EXTRA = 3.5;

/*
  ESTIMACION DE TERCEROS - 20/12/2026. Lo que el emisor paga aparte, directamente
  a cada entidad: ESI, ERIR, notaria y Registro Mercantil y, en su caso, la
  constitucion de una SPV. Se publica solo el agregado (horquilla), nunca el
  importe de cada proveedor. La parte variable es la de la ERIR, que escala con
  el importe a partir de cierto tamano (1/400 del importe, con un minimo).
  Redondeo a 500 euros: es una estimacion y debe parecerlo.
*/
const THIRD_LOW_BASE = 5_000;
const THIRD_HIGH_BASE = 8_000;
const THIRD_VARIABLE_MIN = 3_000;

function thirdParty(amount: number) {
  const variable = Math.max(THIRD_VARIABLE_MIN, amount / 400);
  const low = Math.floor((THIRD_LOW_BASE + variable) / 500) * 500;
  const high = Math.ceil((THIRD_HIGH_BASE + variable) / 500) * 500;
  return { low, high };
}

const PLANS = [
  { id: "essential", month: 290 },
  { id: "plus", month: 550 },
  { id: "elite", month: 1_100 },
] as const;


/** Filas de la comparativa: que plan incluye cada servicio (Essential, Plus, Elite). */
const MATRIX: { key: string; has: readonly [boolean, boolean, boolean] }[] = [
  { key: "brand", has: [true, true, true] },
  { key: "investor", has: [true, true, true] },
  { key: "relations", has: [true, true, true] },
  { key: "partners", has: [false, true, true] },
  { key: "spv", has: [false, true, true] },
  { key: "loyalty", has: [false, true, true] },
  { key: "reporting", has: [false, true, true] },
  { key: "clv", has: [false, false, true] },
  { key: "secondary", has: [false, false, true] },
  { key: "listing", has: [false, false, true] },
];

/* Pasos del deslizador de importe: caen justo en el techo de cada tramo. */
const AMOUNTS = [
  100_000, 200_000, 300_000, 400_000, 500_000, 750_000, 1_000_000, 1_250_000, 1_500_000, 2_000_000, 2_500_000,
  3_000_000, 4_000_000, 5_000_000, 6_000_000, 8_000_000, 10_000_000, 12_000_000,
];
const INVESTORS = [
  250, 500, 1_000, 1_500, 2_000, 2_500, 3_000, 4_000, 5_000, 6_000, 8_000, 9_000, 10_000, 12_000, 15_000, 18_000, 20_000,
];

/** Nombre de cada tramo, con las letras de la talla resaltadas dentro de la palabra. */
const TIER_NAME_PLAIN: Record<TierId, string> = { S: "Start", M: "Move", L: "Launch", XL: "eXpLore" };

function TierName({ id }: { id: TierId }): ReactNode {
  const b = (c: string) => <span className="font-bold text-foreground">{c}</span>;
  switch (id) {
    case "S":
      return (
        <>
          {b("S")}tart
        </>
      );
    case "M":
      return (
        <>
          {b("M")}ove
        </>
      );
    case "L":
      return (
        <>
          {b("L")}aunch
        </>
      );
    default:
      return (
        <>
          e{b("X")}p{b("L")}ore
        </>
      );
  }
}

const COPY = {
  es: {
    eyebrow: "Planes",
    title: "Un precio cerrado para emitir.",
    titleMuted: "Una suscripción para lo que viene después.",
    lede: "Ownex cobra por dos conceptos y nunca un porcentaje de lo que captas: una cuota única para lanzar tu emisión y una suscripción mensual para gestionar a tus inversores y sacarles partido.",
    stepOne: "01",
    stepTwo: "02",
    emissionTitle: "La emisión",
    emissionSub: "Pago único según el importe máximo de tu emisión. Todo incluido salvo las entidades reguladas y la notaría.",
    upTo: "Hasta",
    includes: "inversores incluidos",
    extra: "Inversor adicional",
    extraPrice: "3,50\u00a0€",
    extraNote: "si superas los inversores incluidos en tu tramo",
    sizeLabel: "Talla",
    includedTitle: "Qué incluye tu emisión",
    includedSub: "Todo lo que necesitas para emitir, en una sola cuota y con un único interlocutor.",
    includedList: [
      "Plataforma tecnológica a medida para tu emisión",
      "Coordinación de todas las partes: despacho, entidad autorizada, registro y notaría",
      "Identificación (KYC) y alta de tus inversores",
      "Iniciador de pagos y firma de contratos",
      "Cartera digital para cada inversor, sujeta a la protección de la entidad de registro",
      "Emisión de los tokens que representan tus instrumentos financieros, bajo la Ley 6/2023",
      "Asesoramiento de un despacho de abogados especializado",
      "Plan de lanzamiento y asesoramiento en contenido para captar inversión",
    ],
    milestones: "Pago fraccionable por hitos: firma del contrato, admisión del folleto por la ESI e inicio de la ronda.",
    apartTitle: "Va aparte",
    apartSub: "Estas partidas no están incluidas en la cuota. Las abonas directamente a cada entidad.",
    apartList: [
      { name: "ESI", desc: "Entidad autorizada que valida la información al inversor" },
      { name: "ERIR", desc: "Entidad responsable de la administración de la inscripción y registro de los valores" },
      { name: "Notaría y Registro Mercantil", desc: "En su caso" },
      { name: "Constitución de SPVs", desc: "Gastos, en su caso" },
    ],
    afterTitle: "Después de la emisión",
    afterSub: "Suscripción mensual: mantiene el portal de tu marca, gestiona la relación con tus inversores y convierte tu comunidad en valor para el negocio.",
    perMonth: "/mes",
    perYearLine: "al año",
    commitment: "Permanencia mínima de 12 meses. 10\u00a0% de descuento si pagas el año por adelantado.",
    recommended: "Recomendado",
    allOf: "Todo lo de",
    plans: {
      essential: {
        name: "Essential",
        pitch: "Lo esencial para tener a tus inversores atendidos.",
        features: [
          "Portal de tu marca y plataforma del emisor",
          "Portal del inversor: recuperación de acceso y operativa básica",
          "Relación con inversores: comunicaciones, informe anual, convocatorias y trámites legales",
        ],
      },
      plus: {
        name: "Plus",
        pitch: "Tu comunidad de inversores, trabajando para tu marca.",
        features: [
          "Programa de socios: canal de fidelización con ventajas no económicas",
          "Gestión de la SPV a través de gestoría: juntas anuales e impuestos",
          "Asesoramiento en fidelización y engagement",
          "Reporting periódico a inversores",
        ],
      },
      elite: {
        name: "Elite",
        pitch: "Todo lo que ofrece Ownex, incluido lo que viene.",
        features: [
          "Métricas CLV: conecta tus socios con el CRM de tu marca",
          "Portal de mercado secundario (a futuro)",
          "Listado en Ownex (en una primera fase, solo informativo)",
        ],
      },
    },
    compareOpen: "Comparar los tres planes",
    compareService: "Servicio",
    yes: "Incluido",
    no: "No incluido",
    matrix: {
      brand: "Portal de tu marca y plataforma del emisor",
      investor: "Portal del inversor: recuperación de acceso y operativa básica",
      relations: "Relación con inversores: comunicaciones, informe anual, convocatorias y trámites legales",
      partners: "Programa de socios (ventajas no económicas)",
      spv: "Gestión de la SPV a través de gestoría",
      loyalty: "Asesoramiento en fidelización y engagement",
      reporting: "Reporting periódico a inversores",
      clv: "Métricas CLV",
      secondary: "Portal de mercado secundario (a futuro)",
      listing: "Listado en Ownex (primera fase, informativo)",
    },
    calcTitle: "Calcula el coste de tu emisión",
    calcSub: "Mueve los valores y verás, de un vistazo, lo que te costaría salir.",
    amount: "Importe máximo de la emisión",
    investors: "Inversores previstos",
    emissionFee: "Honorarios de Ownex",
    emissionNote: "Todo incluido: plataforma, coordinación, despacho de abogados, KYC, firma, pagos y plan de lanzamiento.",
    extraLine: "inversores adicionales",
    thirdFee: "Entidades reguladas y notaría",
    thirdNote: "Estimación. ESI, ERIR, notaría y registro y, en su caso, SPV. Se pagan aparte, a cada entidad.",
    totalLabel: "Coste estimado de tu emisión",
    between: "Entre",
    to: "a",
    and: "y",
    over: "Más de 12\u00a0M€: lo diseñamos a medida.",
    note: "Precios sin IVA. La parte de terceros es orientativa: cada entidad fija sus importes y te los factura directamente.",
    thenPlan: "Después, tu suscripción desde",
    cta: "Pedir presupuesto cerrado",
    legalTitle: "Información importante",
    legal: [
      "Precios sin IVA y orientativos. Te enviamos un presupuesto cerrado.",
      "No incluidos en el precio, y a abonar aparte: ESI, ERIR, notaría y Registro Mercantil (en su caso) y gastos de constitución de SPVs (en su caso). Cada entidad fija sus propios importes.",
      "Ownex no presta servicios de inversión ni garantiza el capital que se levante. Las emisiones se ejecutan con intervención de entidad autorizada (art. 36, Ley 6/2023).",
      "Las ventajas del programa de socios las define y asume cada emisor. Ownex aporta el canal. No son derechos formales de los inversores.",
      "Los servicios indicados «a futuro» o «solo informativo» no están disponibles todavía en su alcance completo.",
    ],
  },
  en: {
    eyebrow: "Plans",
    title: "A fixed price to issue.",
    titleMuted: "A subscription for what comes after.",
    lede: "Ownex charges for two things and never a percentage of what you raise: a one-off fee to launch your issuance and a monthly subscription to manage your investors and make the most of them.",
    stepOne: "01",
    stepTwo: "02",
    emissionTitle: "The issuance",
    emissionSub: "One-off payment based on your issuance's maximum amount. Everything included except the regulated entities and the notary.",
    upTo: "Up to",
    includes: "investors included",
    extra: "Additional investor",
    extraPrice: "€3.50",
    extraNote: "if you exceed the investors included in your tier",
    sizeLabel: "Size",
    includedTitle: "What your issuance includes",
    includedSub: "Everything you need to issue, in a single fee and with a single point of contact.",
    includedList: [
      "Custom technology platform for your issuance",
      "Coordination of every party: law firm, authorised firm, registry and notary",
      "Identity checks (KYC) and onboarding of your investors",
      "Payment initiation and contract signing",
      "Digital portfolio for each investor, protected by the registry entity",
      "Issuance of the tokens that represent your financial instruments, under Law 6/2023",
      "Advice from a specialised law firm",
      "Launch plan and advice on content to attract investment",
    ],
    milestones: "Payable in milestones: contract signing, admission of the prospectus by the ESI and start of the round.",
    apartTitle: "Paid separately",
    apartSub: "These items are not included in the fee. You pay each entity directly.",
    apartList: [
      { name: "ESI", desc: "Authorised firm that validates the information given to investors" },
      { name: "ERIR", desc: "Entity responsible for administering the registration of the securities" },
      { name: "Notary and Commercial Registry", desc: "Where applicable" },
      { name: "SPV incorporation", desc: "Costs, where applicable" },
    ],
    afterTitle: "After the issuance",
    afterSub: "Monthly subscription: it runs your brand's portal, manages your investor relations and turns your community into value for the business.",
    perMonth: "/month",
    perYearLine: "per year",
    commitment: "Minimum commitment of 12 months. 10% off if you pay the year upfront.",
    recommended: "Recommended",
    allOf: "Everything in",
    plans: {
      essential: {
        name: "Essential",
        pitch: "The essentials to keep your investors looked after.",
        features: [
          "Your brand's portal and the issuer platform",
          "Investor portal: access recovery and basic operations",
          "Investor relations: communications, annual report, meetings and legal formalities",
        ],
      },
      plus: {
        name: "Plus",
        pitch: "Your investor community, working for your brand.",
        features: [
          "Shareholder programme: a loyalty channel with non-financial perks",
          "SPV management through an administrative firm: annual meetings and taxes",
          "Advice on loyalty and engagement",
          "Periodic investor reporting",
        ],
      },
      elite: {
        name: "Elite",
        pitch: "Everything Ownex offers, including what is coming.",
        features: [
          "CLV metrics: connect your shareholders to your brand's CRM",
          "Secondary market portal (in the future)",
          "Listing on Ownex (informational only at first)",
        ],
      },
    },
    compareOpen: "Compare the three plans",
    compareService: "Service",
    yes: "Included",
    no: "Not included",
    matrix: {
      brand: "Your brand's portal and the issuer platform",
      investor: "Investor portal: access recovery and basic operations",
      relations: "Investor relations: communications, annual report, meetings and legal formalities",
      partners: "Shareholder programme (non-financial perks)",
      spv: "SPV management through an administrative firm",
      loyalty: "Advice on loyalty and engagement",
      reporting: "Periodic investor reporting",
      clv: "CLV metrics",
      secondary: "Secondary market portal (in the future)",
      listing: "Listing on Ownex (first phase, informational)",
    },
    calcTitle: "Work out what your issuance costs",
    calcSub: "Move the values and see, at a glance, what it would cost to go out.",
    amount: "Maximum issuance amount",
    investors: "Expected investors",
    emissionFee: "Ownex fees",
    emissionNote: "All included: platform, coordination, law firm, KYC, signing, payments and launch plan.",
    extraLine: "additional investors",
    thirdFee: "Regulated entities and notary",
    thirdNote: "Estimate. ESI, ERIR, notary and registry and, where applicable, SPV. Paid separately, to each entity.",
    totalLabel: "Estimated cost of your issuance",
    between: "Between",
    to: "to",
    and: "and",
    over: "Over €12M: we design it to measure.",
    note: "Prices exclude VAT. The third-party part is indicative: each entity sets its own amounts and invoices you directly.",
    thenPlan: "Then, your subscription from",
    cta: "Request a fixed quote",
    legalTitle: "Important information",
    legal: [
      "Prices exclude VAT and are indicative. We send you a fixed quote.",
      "Not included in the price and payable separately: ESI, ERIR, notary and Commercial Registry (where applicable) and SPV incorporation costs (where applicable). Each entity sets its own amounts.",
      "Ownex does not provide investment services and does not guarantee the capital raised. Issuances are carried out with the involvement of an authorised firm (art. 36, Law 6/2023).",
      "The perks of the shareholder programme are defined and borne by each issuer. Ownex provides the channel. They are not formal investor rights.",
      "Services marked \u201cin the future\u201d or \u201cinformational only\u201d are not yet available in their full scope.",
    ],
  },
};

export function PricingSection() {
  const t = useCopy(COPY);
  const f = FORMATS[useLocale()];
  const [amountIdx, setAmountIdx] = useState(6);
  const [invIdx, setInvIdx] = useState(2);

  const amount = AMOUNTS[amountIdx];
  const investors = INVESTORS[invIdx];
  const calc = useMemo(() => {
    const tier = TIERS.find((x) => amount <= x.max) ?? TIERS[TIERS.length - 1];
    const extra = Math.max(0, investors - tier.included);
    const emission = tier.fee + Math.round(extra * EXTRA);
    const third = thirdParty(amount);
    const low = emission + third.low;
    const high = emission + third.high;
    const mid = Math.round((low + high) / 1_000) * 500;
    return { tier, extra, emission, third, low, high, mid };
  }, [amount, investors]);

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

        {/* ── 1. Emision: cuatro tramos con nombre ── */}
        <Reveal className="mb-5 max-w-[720px]">
          <h3 className="flex items-baseline gap-3 text-headline text-foreground">
            <span className="text-label font-semibold text-accent-ink tabular">{t.stepOne}</span>
            {t.emissionTitle}
          </h3>
          <p className="mt-2 text-body text-text-secondary">{t.emissionSub}</p>
        </Reveal>
        <ul className="stagger-children grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {TIERS.map((tier, i) => {
            const on = tier === calc.tier;
            return (
              <Reveal
                as="li"
                key={tier.id}
                delay={i * 60}
                className="glass-card relative flex flex-col p-4 sm:p-6"
              >
                {/*
                  El realce del tramo activo va en un elemento propio y NO en la clase
                  del <li>: `Reveal` anade `is-visible` directamente en el DOM, y si
                  React reescribe la clase al cambiar de tramo la borra y la tarjeta
                  se queda invisible (fallo visto el 20/12/2026 en S y M).
                */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 rounded-[inherit] ring-2 ring-emerald-400 transition-opacity duration-300",
                    on ? "opacity-100" : "opacity-0",
                  )}
                />
                <div className="flex items-center justify-between gap-2">
                  <span
                    aria-label={`${t.sizeLabel} ${tier.id}`}
                    className="inline-flex h-7 min-w-[28px] items-center justify-center rounded-md bg-card-hover px-2 text-label font-semibold text-foreground"
                  >
                    {tier.id}
                  </span>
                  <p className="text-body font-normal text-text-secondary" aria-label={TIER_NAME_PLAIN[tier.id]}>
                    <TierName id={tier.id} />
                  </p>
                </div>
                <p className="mt-4 text-micro uppercase text-text-tertiary sm:mt-5">
                  {t.upTo} {f.compactEuros(tier.max)}
                </p>
                <p className="mt-2 text-[26px] font-medium leading-none tracking-[-0.03em] text-foreground tabular sm:text-[34px]">
                  {f.euros(tier.fee)}
                </p>
                <p className="mt-2 text-caption text-text-secondary sm:mt-3">
                  {f.int(tier.included)} {t.includes}
                </p>
              </Reveal>
            );
          })}
        </ul>
        <Reveal className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-1">
          <p className="text-body text-foreground">
            {t.extra}: <span className="font-medium tabular">{t.extraPrice}</span>{" "}
            <span className="text-text-tertiary">{t.extraNote}</span>
          </p>
        </Reveal>

        {/* ── Calculadora: lo que cuesta salir, todo junto ── */}
        <Reveal className="mt-6 grid overflow-hidden rounded-xl border border-border lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
          <div className="flex flex-col gap-8 p-6 sm:p-10">
            <div>
              <h4 className="text-headline text-foreground">{t.calcTitle}</h4>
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
                onPointerUp={() => track("pricing_calc", { amount, investors })}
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
                onPointerUp={() => track("pricing_calc", { amount, investors })}
                className="pricing-range"
              />
            </label>

            <p className="text-caption text-text-tertiary">
              {calc.tier.id} · {TIER_NAME_PLAIN[calc.tier.id]} · {t.upTo} {f.compactEuros(calc.tier.max)}
              {calc.extra > 0 && ` · ${f.int(calc.extra)} ${t.extraLine}`}
            </p>
          </div>

          <div className="theme-dark flex flex-col gap-5 bg-background p-6 text-foreground sm:p-10" aria-live="polite">
            <dl className="flex flex-col gap-5">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-body text-foreground">{t.emissionFee}</dt>
                  <dd className="text-title font-medium tabular">
                    <AnimatedNumber value={calc.emission} format={f.euros} animateOnMount={false} />
                  </dd>
                </div>
                <p className="mt-1 text-caption text-text-tertiary">{t.emissionNote}</p>
              </div>
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-body text-foreground">
                    <span className="mr-1 text-text-tertiary">+</span>
                    {t.thirdFee}
                  </dt>
                  <dd className="whitespace-nowrap text-title font-medium text-text-secondary tabular">
                    {f.int(calc.third.low)} {t.to} {f.euros(calc.third.high)}
                  </dd>
                </div>
                <p className="mt-1 text-caption text-text-tertiary">{t.thirdNote}</p>
              </div>
            </dl>
            <div className="border-t border-border pt-5">
              <p className="label-caps">{t.totalLabel}</p>
              <p className="mt-2 text-[44px] font-medium leading-none tracking-[-0.035em] text-foreground tabular sm:text-[56px]">
                ≈ <AnimatedNumber value={calc.mid} format={f.euros} animateOnMount={false} />
              </p>
              <p className="mt-2 text-caption text-text-secondary">
                {t.between} {f.euros(calc.low)} {t.and} {f.euros(calc.high)}
              </p>
            </div>
            <p className="text-caption text-text-tertiary">{amountIdx === AMOUNTS.length - 1 ? t.over : t.note}</p>
            <p className="text-caption text-text-secondary">
              {t.thenPlan} <span className="font-medium text-foreground">{f.euros(PLANS[0].month)}{t.perMonth}</span>
            </p>
            <ButtonLink
              href="#contact"
              className="mt-auto self-start"
              onClick={() => track("cta_click", { location: "pricing", label: "Pedir presupuesto cerrado" })}
            >
              {t.cta}
              <ArrowRight aria-hidden="true" size={16} />
            </ButtonLink>
          </div>
        </Reveal>

        {/* ── Que incluye y que va aparte ── */}
        <div className="mt-6 grid gap-3 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <Reveal className="rounded-lg border border-border p-5 sm:p-6">
            <h4 className="text-title text-foreground">{t.includedTitle}</h4>
            <p className="mt-1 text-body text-text-secondary">{t.includedSub}</p>
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {t.includedList.map((item) => (
                <li key={item} className="flex items-start gap-2 text-body text-text-secondary">
                  <Check aria-hidden="true" size={16} className="mt-[4px] shrink-0 text-accent-ink" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-border pt-4 text-caption text-text-tertiary">{t.milestones}</p>
          </Reveal>

          <Reveal delay={60} className="rounded-lg border border-dashed border-border bg-card-hover/40 p-5 sm:p-6">
            <h4 className="text-title text-foreground">{t.apartTitle}</h4>
            <p className="mt-1 text-body text-text-secondary">{t.apartSub}</p>
            <ul className="mt-5 flex flex-col gap-3">
              {t.apartList.map((item) => (
                <li key={item.name} className="flex items-start gap-2 text-body">
                  <Minus aria-hidden="true" size={16} className="mt-[4px] shrink-0 text-text-tertiary" />
                  <span>
                    <span className="font-medium text-foreground">{item.name}</span>
                    <span className="block text-caption text-text-tertiary">{item.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ── 2. Despues de la emision: tres planes ── */}
        <Reveal className="mb-5 mt-12 max-w-[720px] border-t border-border pt-10 sm:mt-20 sm:pt-16">
          <h3 className="flex items-baseline gap-3 text-headline text-foreground">
            <span className="text-label font-semibold text-accent-ink tabular">{t.stepTwo}</span>
            {t.afterTitle}
          </h3>
          <p className="mt-2 text-body text-text-secondary">{t.afterSub}</p>
        </Reveal>
        <ul className="stagger-children -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
          {PLANS.map((p, i) => {
            const c = t.plans[p.id];
            const star = p.id === "plus";
            const prev = i > 0 ? t.plans[PLANS[i - 1].id].name : null;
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
                  {f.euros(p.month)}
                  <span className="text-body font-normal text-text-tertiary">{t.perMonth}</span>
                </p>
                <p className="mt-2 text-caption text-text-tertiary">
                  {f.euros(p.month * 12)} {t.perYearLine}
                </p>
                <ul className="mt-6 flex flex-col gap-2 border-t border-border pt-6">
                  {prev && (
                    <li className="flex items-start gap-2 text-body font-medium text-foreground">
                      <Check aria-hidden="true" size={16} className="mt-[4px] shrink-0 text-accent-ink" />
                      {t.allOf} {prev}
                    </li>
                  )}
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
        <Reveal className="mt-3 px-1">
          <p className="text-caption text-text-tertiary">{t.commitment}</p>
        </Reveal>

        {/* Comparativa completa, plegada para que la pagina siga siendo corta */}
        <Reveal className="mt-4">
          <details className="group rounded-lg border border-border">
            <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-label text-foreground [&::-webkit-details-marker]:hidden">
              {t.compareOpen}
              <ChevronDown aria-hidden="true" size={16} className="shrink-0 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="overflow-x-auto border-t border-border">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead>
                  <tr className="text-micro uppercase text-text-tertiary">
                    <th scope="col" className="px-5 py-3 font-normal">
                      {t.compareService}
                    </th>
                    {PLANS.map((p) => (
                      <th key={p.id} scope="col" className="w-[84px] px-2 py-3 text-center font-medium text-foreground">
                        {t.plans[p.id].name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MATRIX.map((row) => (
                    <tr key={row.key} className="border-t border-border">
                      <th scope="row" className="px-5 py-3 text-body font-normal text-text-secondary">
                        {t.matrix[row.key as keyof typeof t.matrix]}
                      </th>
                      {row.has.map((on, i) => (
                        <td key={PLANS[i].id} className="px-2 py-3 text-center">
                          {on ? (
                            <Check aria-label={t.yes} size={16} className="mx-auto text-accent-ink" />
                          ) : (
                            <Minus aria-label={t.no} size={16} className="mx-auto text-text-tertiary" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </Reveal>

        {/* ── Aviso legal ── */}
        <Reveal className="mt-6 rounded-lg border border-border p-5 sm:p-6">
          <p className="label-caps mb-3">{t.legalTitle}</p>
          <ul className="flex flex-col gap-2">
            {t.legal.map((line) => (
              <li key={line} className="text-caption text-text-tertiary">
                {line}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
