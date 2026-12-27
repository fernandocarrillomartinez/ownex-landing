import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  CalendarClock,
  Coins,
  Building2,
  Check,
  Info,
  Landmark,
  MapPin,
  Plus,
  MessageSquare,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { LanguageSwitch } from "./LanguageSwitch";
import { OwnexMark } from "./OwnexMark";
import { OwnexLogo } from "./OwnexLogo";
import { useCopy } from "../i18n/locale";
import { HOME } from "../i18n/routes";
import { track } from "../lib/analytics";

/**
 * Ownex Institutional (24/12/2026, tercera version). Linea de negocio de Ownex
 * para empresas con activos reales. Estructura fijada por Fernando:
 *
 *   1. Portada, con una emision de ejemplo sobre activos inmobiliarios.
 *   2. Marco regulatorio: Ramon y Cajal, ESI y ERIR, ley española. Lo primero que
 *      se ve tras la portada es que todo el proceso esta regulado.
 *   3. Sectores: propuesta de valor, cuatro sectores con foto y un ejemplo
 *      detallado (centro logistico, deuda a tipo variable, calendario de pagos).
 *   4. Proceso interactivo, con el papel de Ownex (coordinacion y acompañamiento).
 *   5. Planes y nota del CEO; 6. Contacto; 7. Volver a Ownex (en App.tsx).
 *
 * Sin menciones a bancos. Sin "garantia". Cifras y proyectos ILUSTRATIVOS.
 * Ownex no capta inversores: el emisor presenta la emision en su nombre.
 * Fotos de Unsplash (licencia libre). Textos legales pendientes del despacho.
 */

const ph = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
const PHOTO = {
  residential: ph("1731611537659-93d113df0ac0"),
  crane: ph("1794818068635-565d5e66d24e"),
  industry: ph("1783196720583-6dd73808acda"),
  solar: ph("1592263904934-b00851dc93eb"),
  hotel: ph("1793455047451-a76361a76da2"),
  warehouse: ph("1684695749267-233af13276d0", 1600),
};

/* Ejemplo del centro logistico: diez mil euros invertidos, cupon semestral al siete
   por ciento anual (Euribor 12 meses al dos mas cinco puntos), un año de carencia
   y amortizacion lineal en ocho semestres. Intereses: tres y medio por ciento del
   capital vivo de cada semestre. */
const SCHEDULE = (() => {
  const rows: { interest: number; capital: number }[] = [];
  let live = 10_000;
  for (let s = 1; s <= 10; s++) {
    const interest = Math.round(live * 0.035);
    const capital = s <= 2 ? 0 : 1_250;
    rows.push({ interest, capital });
    live -= capital;
  }
  return rows;
})();
const TOTAL_INTEREST = SCHEDULE.reduce((a, r) => a + r.interest, 0);

const COPY = {
  es: {
    header: { back: "Volver a Ownex", contact: "Contactar", home: "Ownex, inicio" },
    hero: {
      eyebrow: "Ownex Institutional",
      title: "Financiación tokenizada",
      titleAccent: "para grandes proyectos.",
      lede: "Emite **acciones, deuda o instrumentos híbridos** conforme a la ley española (**Ley 6/2023**) para levantar capital de **miles de inversores**. Ownex aporta la estructura, **coordina a las entidades reguladas** y gestiona la emisión **de principio a fin**.",
      disclaimer: "Ownex no presta servicios financieros ni servicios de inversión.",
      primary: "Contactar",
      secondary: "Ver el marco regulatorio",
      stats: [
        { value: "De 1 a 12\u00a0M€", label: "Importe por emisión" },
        { value: "Desde 5.000\u00a0€", label: "Inversión mínima orientativa" },
        { value: "De 8 a 12 semanas", label: "Hasta el lanzamiento" },
      ],
    },
    panel: {
      tag: "Activos inmobiliarios",
      issuer: "Edificio residencial en alquiler",
      place: "Comunidad Valenciana",
      instrument: "Bonos a 36 meses · Cupón trimestral",
      status: "Suscripción abierta",
      raisedLabel: "Importe suscrito",
      raised: "4.680.000\u00a0€",
      of: "78\u00a0% de 6.000.000\u00a0€",
      share: 78,
      rows: [
        { label: "Interés", value: "7\u00a0% anual" },
        { label: "Inversores", value: "585" },
        { label: "Ticket medio", value: "8.000\u00a0€" },
      ],
      note: "Emisión ilustrativa. Rentabilidad no garantizada; invertir conlleva riesgo de pérdida del capital.",
    },
    legal: {
      eyebrow: "Marco regulatorio",
      title: "Todo el proceso, regulado.",
      titleMuted: "Conforme a la ley española.",
      pillars: [
        {
          kind: "firm",
          tag: "Asesoramiento jurídico",
          title: "Ramón y Cajal Abogados",
          body: "Revisa la estructura y la documentación de cada emisión antes de su lanzamiento.",
        },
        {
          kind: "esi",
          tag: "ESI",
          title: "Empresa de servicios de inversión",
          body: "Entidad autorizada que coloca la emisión, identifica a cada inversor y evalúa la conveniencia de la inversión.",
        },
        {
          kind: "erir",
          tag: "ERIR",
          title: "Entidad de registro",
          body: "Anota la titularidad de cada valor en un registro distribuido, conforme al artículo 6 de la Ley 6/2023.",
        },
      ],
      flow: [
        { icon: Building2, title: "Tu empresa", body: "Emite los valores" },
        { icon: ShieldCheck, title: "ESI", body: "Coloca la emisión" },
        { icon: Landmark, title: "ERIR", body: "Registra cada titularidad" },
        { icon: Users, title: "Inversores", body: "Suscriben y cobran" },
      ],
      coord: "Ownex coordina a todas las partes",
      lawsLabel: "Normativa aplicable:",
      laws: [
        "Ley 6/2023",
        "Reglamento (UE) 2017/1129",
        "Ley 10/2010",
        "Reglamento (UE) 2016/679",
      ],
      custody: "Ownex no custodia fondos ni guarda la titularidad de los valores.",
      partnerAlt: "Ramón y Cajal Abogados",
    },
    sectors: {
      eyebrow: "Sectores",
      title: "Capta fondos del público de forma regulada,",
      titleMuted: "con instrumentos ligados a los flujos de caja de activos reales.",
      items: [
        { photo: PHOTO.crane, title: "Promociones y real estate", body: "Promoción residencial, rehabilitación y activos en alquiler, cada uno en su propia sociedad vehículo." },
        { photo: PHOTO.industry, title: "Grupos empresariales", body: "Plantas, naves y expansiones financiadas con una emisión propia ligada al proyecto." },
        { photo: PHOTO.solar, title: "Project finance", body: "Fotovoltaica, eólica, biometano o almacenamiento, con deuda ligada a los ingresos del proyecto." },
        { photo: PHOTO.hotel, title: "Otros activos", body: "Hoteles, residencias, agroalimentario y cualquier activo con flujos de caja estables." },
      ],
    },
    example: {
      eyebrow: "Ejemplo de emisión",
      name: "Centro logístico",
      place: "Aragón",
      instrument: "Bonos a tipo variable",
      summary: "Deuda emitida por la sociedad vehículo propietaria de un centro logístico arrendado. Los intereses y el capital se pagan con las rentas del arrendamiento.",
      facts: [
        { label: "Importe", value: "6.000.000\u00a0€" },
        { label: "Interés", value: "Euríbor 12 meses + 5\u00a0%" },
        { label: "Rentabilidad estimada", value: "7\u00a0% anual" },
        { label: "Plazo", value: "5 años" },
        { label: "Cupón", value: "Semestral" },
        { label: "Amortización", value: "Lineal, tras 1 año de carencia" },
        { label: "Vehículo", value: "Sociedad propietaria del activo" },
        { label: "Repago", value: "Rentas de un contrato a 10 años" },
      ],
      chartTitle: "Calendario de pagos por cada 10.000\u00a0€ invertidos",
      interest: "Intereses",
      capital: "Capital",
      year: "Año",
      totalLabel: "Total a cobrar",
      totalInterestLabel: "Intereses",
      assumption: "Con el Euríbor a 12 meses al 2\u00a0%. El tipo se revisa cada año. Emisión ilustrativa: cifras de ejemplo.",
      risk: "Rentabilidad estimada, no garantizada. Invertir conlleva riesgo de pérdida del capital invertido.",
    },
    how: {
      eyebrow: "Proceso",
      title: "Ownex te acompaña",
      titleMuted: "desde la primera reunión al último pago.",
      weeksLabel: "Semanas",
      stepLabel: "Paso",
      ofLabel: "de",
      ownexLabel: "Lo que hace Ownex",
      partiesLabel: "Intervienen",
      steps: [
        {
          title: "Análisis",
          when: "Semanas 1 y 2",
          range: [1, 2],
          body: "Estudiamos el activo, sus flujos de caja y el importe, y te proponemos el instrumento.",
          highlight: "",
          ownex: ["Revisión del activo y de la sociedad", "Propuesta de instrumento, plazo y calendario", "Estimación de costes de la emisión"],
          parties: ["Ownex"],
        },
        {
          title: "Estructuración",
          when: "Semanas 3 a 6",
          range: [3, 6],
          body: "Coordinamos a todas las partes para preparar la emisión.",
          highlight: "",
          ownex: ["Constitución de la sociedad vehículo, si procede", "Documentación de la emisión con el despacho", "Alta en la ESI y en la ERIR"],
          parties: ["Ramón y Cajal", "ESI", "ERIR", "Notaría"],
        },
        {
          title: "Emisión",
          when: "Semanas 7 a 12",
          range: [7, 12],
          body: "Tu empresa presenta la emisión en su nombre y capta la inversión de sus inversores. La ESI verifica y admite a cada uno.",
          highlight: "Preparamos contigo un plan de lanzamiento completo para que tu empresa capte la inversión: estrategia, calendario, mensajes y materiales.",
          ownex: ["Plan de lanzamiento a medida, de la preventa al cierre", "Página de la emisión y materiales, revisados por la ESI", "Acompañamiento durante todo el periodo de suscripción", "Seguimiento de las suscripciones en tiempo real"],
          parties: ["ESI", "ERIR"],
        },
        {
          title: "Gestión",
          when: "Hasta el vencimiento",
          range: [13, 13],
          body: "Tu empresa gestiona a sus inversores desde la plataforma de Ownex durante toda la vida de la emisión.",
          highlight: "Un canal propio con tus inversores: tú decides qué comunicar y Ownex pone la plataforma.",
          ownex: ["Portal del emisor: titulares, documentación y comunicaciones", "Portal del inversor: posición, documentos y avisos de cada pago", "Canal directo para comunicarte con tus inversores"],
          parties: ["ERIR", "Entidad de pago"],
        },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Cuánto cuesta una emisión en total?",
          a: "Una cuota fija de Ownex según el importe de la emisión, más los gastos de terceros (ESI, ERIR, notaría, registro y, si procede, la sociedad vehículo), que se pagan directamente a cada entidad. No cobramos porcentajes sobre lo suscrito. La calculadora de los planes estima el coste total de tu emisión.",
        },
        {
          q: "¿Hace falta folleto?",
          a: "No, para emisiones de hasta 12\u00a0M€. Desde el 5 de junio de 2026, las ofertas al público de menos de 12\u00a0M€ en doce meses están exentas de folleto, conforme al Reglamento (UE) 2017/1129, modificado por el Reglamento (UE) 2024/2809. Por encima de ese importe, la emisión requiere un folleto aprobado por la CNMV. El despacho revisa cada caso antes de estructurar.",
        },
        {
          q: "¿Qué pasa si no se suscribe todo el importe?",
          a: "Lo fija la documentación de la emisión. Puede establecerse un importe mínimo: si no se alcanza, la emisión se cancela y se devuelven los fondos a los inversores. O puede admitirse la suscripción incompleta y emitirse solo lo suscrito.",
        },
        {
          q: "¿Quién responde ante los inversores?",
          a: "La sociedad emisora, normalmente la sociedad vehículo del proyecto, es quien se obliga a pagar los intereses y a devolver el capital. Ownex no es parte de la emisión ni garantiza su resultado. La ESI y la ERIR responden de los servicios que cada una presta.",
        },
        {
          q: "¿Cómo tributa el inversor?",
          a: "Para un particular residente en España, los intereses son rendimientos del capital mobiliario y tributan en la base del ahorro del IRPF, entre el 19\u00a0% y el 30\u00a0% según el importe. El emisor practica una retención del 19\u00a0% al pagar cada cupón. Cada inversor debe consultar su caso con su asesor fiscal.",
        },
        {
          q: "¿Se pueden transmitir los valores?",
          a: "Sí. Son valores negociables y cada transmisión se anota en el registro de la ERIR, en las condiciones que fije la emisión. Todavía no existe un mercado secundario para estos valores, por lo que hoy la liquidez es limitada. Ownex está preparando un mercado secundario, a través de entidades autorizadas, en el que los inversores podrán comprar y vender sus valores.",
        },
      ],
      note: "Información general. No constituye asesoramiento jurídico, fiscal ni de inversión.",
    },
  },
  en: {
    header: { back: "Back to Ownex", contact: "Contact", home: "Ownex, home" },
    hero: {
      eyebrow: "Ownex Institutional",
      title: "Tokenised financing",
      titleAccent: "for large projects.",
      lede: "Issue **shares, debt or hybrid instruments** under Spanish law (**Law 6/2023**) to raise capital from **thousands of investors**. Ownex provides the structure, **coordinates the regulated entities** and runs the issuance **from start to finish**.",
      disclaimer: "Ownex does not provide financial services or investment services.",
      primary: "Contact",
      secondary: "See the regulatory framework",
      stats: [
        { value: "€1M to €12M", label: "Amount per issuance" },
        { value: "From €5,000", label: "Indicative minimum investment" },
        { value: "8 to 12 weeks", label: "To launch" },
      ],
    },
    panel: {
      tag: "Real estate assets",
      issuer: "Residential rental building",
      place: "Valencia region",
      instrument: "36-month bonds · Quarterly coupon",
      status: "Subscription open",
      raisedLabel: "Amount subscribed",
      raised: "€4,680,000",
      of: "78\u00a0% of €6,000,000",
      share: 78,
      rows: [
        { label: "Interest", value: "7\u00a0% a year" },
        { label: "Investors", value: "585" },
        { label: "Average ticket", value: "€8,000" },
      ],
      note: "Illustrative issuance. Return not guaranteed; investing involves the risk of capital loss.",
    },
    legal: {
      eyebrow: "Regulatory framework",
      title: "The whole process, regulated.",
      titleMuted: "Under Spanish law.",
      pillars: [
        {
          kind: "firm",
          tag: "Legal counsel",
          title: "Ramón y Cajal Abogados",
          body: "Reviews the structure and documents of every issuance before launch.",
        },
        {
          kind: "esi",
          tag: "ESI",
          title: "Investment firm",
          body: "An authorised entity that places the issuance, identifies each investor and assesses appropriateness.",
        },
        {
          kind: "erir",
          tag: "ERIR",
          title: "Registry entity",
          body: "Records ownership of each security on a distributed ledger, under article 6 of Law 6/2023.",
        },
      ],
      flow: [
        { icon: Building2, title: "Your company", body: "Issues the securities" },
        { icon: ShieldCheck, title: "ESI", body: "Places the issuance" },
        { icon: Landmark, title: "ERIR", body: "Records each holding" },
        { icon: Users, title: "Investors", body: "Subscribe and get paid" },
      ],
      coord: "Ownex coordinates every party",
      lawsLabel: "Applicable law:",
      laws: [
        "Law 6/2023",
        "Regulation (EU) 2017/1129",
        "Law 10/2010",
        "Regulation (EU) 2016/679",
      ],
      custody: "Ownex does not hold funds or record ownership of the securities.",
      partnerAlt: "Ramón y Cajal Abogados",
    },
    sectors: {
      eyebrow: "Sectors",
      title: "Raise funds from the public under regulation,",
      titleMuted: "with instruments linked to the cash flows of real assets.",
      items: [
        { photo: PHOTO.crane, title: "Development and real estate", body: "Residential development, refurbishment and rental assets, each in its own special purpose vehicle." },
        { photo: PHOTO.industry, title: "Business groups", body: "Plants, warehouses and expansions funded with your own issuance linked to the project." },
        { photo: PHOTO.solar, title: "Project finance", body: "Solar, wind, biomethane or storage, with debt linked to the project's revenue." },
        { photo: PHOTO.hotel, title: "Other assets", body: "Hotels, care homes, agrifood and any asset with stable cash flows." },
      ],
    },
    example: {
      eyebrow: "Sample issuance",
      name: "Logistics centre",
      place: "Aragón",
      instrument: "Floating-rate bonds",
      summary: "Debt issued by the special purpose vehicle that owns a leased logistics centre. Interest and principal are paid from the lease income.",
      facts: [
        { label: "Amount", value: "€6,000,000" },
        { label: "Interest", value: "12-month Euribor + 5\u00a0%" },
        { label: "Estimated return", value: "7\u00a0% a year" },
        { label: "Term", value: "5 years" },
        { label: "Coupon", value: "Half-yearly" },
        { label: "Repayment", value: "Straight-line, after a 1-year grace period" },
        { label: "Vehicle", value: "Company that owns the asset" },
        { label: "Source of payment", value: "Rent from a 10-year lease" },
      ],
      chartTitle: "Payment schedule per €10,000 invested",
      interest: "Interest",
      capital: "Principal",
      year: "Year",
      totalLabel: "Total to receive",
      totalInterestLabel: "Interest",
      assumption: "Assumes 12-month Euribor at 2\u00a0%. The rate resets every year. Illustrative issuance: sample figures.",
      risk: "Estimated return, not guaranteed. Investing involves the risk of losing the capital invested.",
    },
    how: {
      eyebrow: "Process",
      title: "Ownex supports you",
      titleMuted: "from the first meeting to the last payment.",
      weeksLabel: "Weeks",
      stepLabel: "Step",
      ofLabel: "of",
      ownexLabel: "What Ownex does",
      partiesLabel: "Involved",
      steps: [
        {
          title: "Analysis",
          when: "Weeks 1 and 2",
          range: [1, 2],
          body: "We review the asset, its cash flows and the amount, and propose the instrument.",
          highlight: "",
          ownex: ["Review of the asset and the company", "Proposed instrument, term and schedule", "Estimate of issuance costs"],
          parties: ["Ownex"],
        },
        {
          title: "Structuring",
          when: "Weeks 3 to 6",
          range: [3, 6],
          body: "We coordinate every party to prepare the issuance.",
          highlight: "",
          ownex: ["Special purpose vehicle, where applicable", "Issuance documents with the law firm", "Onboarding with the ESI and the ERIR"],
          parties: ["Ramón y Cajal", "ESI", "ERIR", "Notary"],
        },
        {
          title: "Issuance",
          when: "Weeks 7 to 12",
          range: [7, 12],
          body: "Your company presents the issuance in its own name and raises the investment from its investors. The ESI verifies and admits each one.",
          highlight: "We prepare a complete launch plan with you so your company can raise the investment: strategy, timeline, messaging and materials.",
          ownex: ["Tailored launch plan, from pre-launch to close", "Issuance page and materials, reviewed by the ESI", "Support throughout the subscription period", "Real-time tracking of subscriptions"],
          parties: ["ESI", "ERIR"],
        },
        {
          title: "Management",
          when: "Until maturity",
          range: [13, 13],
          body: "Your company manages its investors from the Ownex platform for the whole life of the issuance.",
          highlight: "Your own channel with your investors: you decide what to say and Ownex provides the platform.",
          ownex: ["Issuer portal: holders, documents and communications", "Investor portal: holdings, documents and notice of each payment", "A direct channel to communicate with your investors"],
          parties: ["ERIR", "Payment institution"],
        },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "What does an issuance cost in total?",
          a: "A fixed Ownex fee based on the size of the issuance, plus third-party costs (ESI, ERIR, notary, registry and, where applicable, the special purpose vehicle), paid directly to each entity. We charge no percentage of the amount subscribed. The calculator in the plans estimates the total cost of your issuance.",
        },
        {
          q: "Is a prospectus required?",
          a: "No, for issuances of up to €12M. Since 5 June 2026, public offers of less than €12M over twelve months are exempt from the prospectus requirement under Regulation (EU) 2017/1129, as amended by Regulation (EU) 2024/2809. Above that amount, the issuance requires a prospectus approved by the CNMV. The law firm reviews each case before structuring.",
        },
        {
          q: "What happens if the full amount is not subscribed?",
          a: "The issuance documents set this out. A minimum amount can be set: if it is not reached, the issuance is cancelled and the funds are returned to investors. Alternatively, partial subscription can be allowed and only the amount subscribed is issued.",
        },
        {
          q: "Who is liable to investors?",
          a: "The issuing company, usually the project's special purpose vehicle, is the party obliged to pay interest and repay principal. Ownex is not a party to the issuance and does not guarantee its outcome. The ESI and the ERIR are each responsible for the services they provide.",
        },
        {
          q: "How are investors taxed?",
          a: "For an individual resident in Spain, interest is income from movable capital and is taxed in the savings base of personal income tax, at between 19\u00a0% and 30\u00a0% depending on the amount. The issuer withholds 19\u00a0% when paying each coupon. Each investor should check their case with a tax adviser.",
        },
        {
          q: "Can the securities be transferred?",
          a: "Yes. They are transferable securities and each transfer is recorded in the ERIR register, under the terms of the issuance. There is not yet a secondary market for these securities, so liquidity is limited for now. Ownex is preparing a secondary market, through authorised entities, where investors will be able to buy and sell their securities.",
        },
      ],
      note: "General information. It does not constitute legal, tax or investment advice.",
    },
  },
};

type Copy = (typeof COPY)["es"];

const NAVY = "#0B1F3A";
const ACCENT = "#3A6EA5";
const BAR = "linear-gradient(90deg,#9BB8D8,#3A6EA5)";

/* Miles con punto (es) o coma (en), tambien en cifras de cuatro digitos. */
const group = (n: number, sep: string) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
const euro = (n: number, en: boolean) => (en ? `€${group(n, ",")}` : `${group(n, ".")}\u00a0€`);

/* Texto con **negritas**: los tramos entre dobles asteriscos se destacan en azul tinta. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-[#0B1F3A]">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/* Foto con respaldo: si no carga, se oculta y queda el color de fondo. */
function Photo({ src, eager = false }: { src: string; eager?: boolean }) {
  return (
    <img
      src={src}
      alt=""
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={(e) => (e.currentTarget.style.display = "none")}
      className="inst-photo absolute inset-0 h-full w-full object-cover"
    />
  );
}

function Heading({ eyebrow, title, muted, dark = false }: { eyebrow: string; title: string; muted: string; dark?: boolean }) {
  return (
    <div className="mb-10 max-w-[820px] sm:mb-12">
      <Reveal as="p" className={`inst-eyebrow mb-4 ${dark ? "inst-eyebrow-dark" : ""}`}>
        {eyebrow}
      </Reveal>
      <Reveal as="h2" delay={60} className={`text-[30px] font-medium leading-[1.08] tracking-tight sm:text-[42px] ${dark ? "text-white" : "text-[#0B1F3A]"}`}>
        {title} <span className={dark ? "text-white/45" : "text-[#7D8794]"}>{muted}</span>
      </Reveal>
    </div>
  );
}

/* Logotipo de Institutional en movil: "INSTITUTIONAL" bajo la palabra "Ownex",
   con su mismo ancho exacto (alineado a izquierda y derecha con la palabra; el
   isotipo queda a la izquierda, centrado en el conjunto). */
function MobileLockup() {
  const h = 22; // alto del logo
  const w = (h * 9211.2) / 1584.2; // ancho total del logo
  const wordX = (w * (2533.5 - 149.4)) / 9211.2; // donde empieza "Ownex"
  const wordW = w - wordX - 1;
  return (
    <span className="relative block sm:hidden" style={{ width: w, height: h + 13 }}>
      <OwnexLogo height={h} ink={NAVY} slice={ACCENT} className="absolute left-0 top-[2px]" />
      <svg aria-hidden="true" width={wordW} height={9} className="absolute" style={{ left: wordX, top: h + 4 }}>
        <text x={0} y={8} textLength={wordW} lengthAdjust="spacing" fontSize={8.5} fontWeight={600} fill="#2C5784" style={{ fontFamily: "inherit" }}>
          INSTITUTIONAL
        </text>
      </svg>
    </span>
  );
}

function InstitutionalHeader({ t }: { t: Copy["header"] }) {
  const home = useCopy(HOME);
  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E7EE] bg-[#F8FAFC]/90 backdrop-blur">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href={home} aria-label={t.home} className="inline-flex min-h-touch shrink-0 items-center gap-[10px] text-[#0B1F3A]">
          <MobileLockup />
          <span className="hidden items-center gap-[10px] sm:inline-flex">
            <OwnexLogo height={22} ink={NAVY} slice={ACCENT} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2C5784]">Institutional</span>
          </span>
        </a>
        <div className="flex items-center gap-2 sm:gap-4">
          <a href={home} className="hidden min-h-touch items-center gap-2 px-2 text-caption text-[#5F6B7A] hover:text-[#0B1F3A] md:inline-flex">
            <ArrowLeft aria-hidden="true" size={14} />
            {t.back}
          </a>
          <LanguageSwitch />
          <a
            href="#contact"
            onClick={() => track("cta_click", { location: "institutional_header", label: t.contact })}
            className="inst-btn inst-btn-solid h-10 shrink-0 px-4 text-[14px]"
          >
            {t.contact}
          </a>
        </div>
      </div>
    </header>
  );
}

/* Portada: ficha de una emision sobre un edificio residencial, con foto. */
function IssuancePanel({ t }: { t: Copy["panel"] }) {
  return (
    <div className="inst-panel overflow-hidden rounded-2xl bg-white">
      <div className="relative aspect-[16/8] overflow-hidden bg-[#26364D]">
        <Photo src={PHOTO.residential} eager />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-[#0B1F3A]/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[12px] font-medium text-[#0B1F3A] backdrop-blur">{t.tag}</span>
        <span className="absolute right-4 top-4 hidden items-center gap-2 rounded-full bg-[#0B1F3A]/70 px-3 py-1 text-[12px] font-medium text-white backdrop-blur sm:inline-flex">
          <span className="how-live h-[6px] w-[6px] rounded-full bg-[#9BB8D8]" />
          {t.status}
        </span>
        <div className="absolute bottom-4 left-4 right-4 text-white sm:left-5">
          <p className="text-[19px] font-medium tracking-tight sm:text-[21px]">{t.issuer}</p>
          <p className="mt-1 flex items-center gap-[6px] text-[13px] text-white/80">
            <MapPin aria-hidden="true" size={13} />
            {t.place} · {t.instrument}
          </p>
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#7D8794]">{t.raisedLabel}</p>
            <p className="mt-1 text-[28px] font-medium tracking-tight text-[#0B1F3A] tabular sm:text-[32px]">{t.raised}</p>
          </div>
          <p className="pb-[6px] text-[13px] text-[#5F6B7A] tabular">{t.of}</p>
        </div>
        <div className="mt-3 h-[6px] overflow-hidden rounded-full bg-[#E9EDF2]">
          <span className="inst-bar block h-full rounded-full" style={{ width: `${t.share}%`, background: BAR }} />
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-3">
          {t.rows.map((r) => (
            <div key={r.label} className="rounded-lg bg-[#F2F4F7] px-3 py-3">
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#7D8794]">{r.label}</dt>
              <dd className="mt-1 text-[15px] font-semibold text-[#0B1F3A] tabular">{r.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-[11px] leading-snug text-[#7D8794]">{t.note}</p>
      </div>
    </div>
  );
}

/* Marco regulatorio: los tres pilares, el circuito y las normas. */
function LegalSection({ t }: { t: Copy["legal"] }) {
  return (
    <section id="inst-legal" className="bg-[#F2F4F7] py-16 sm:py-20">
      <div className="shell">
        <Heading eyebrow={t.eyebrow} title={t.title} muted={t.titleMuted} />

        <ul className="grid gap-4 md:grid-cols-3">
          {t.pillars.map((p, i) => (
            <Reveal as="li" key={p.tag} delay={i * 70} className="inst-card flex flex-col rounded-2xl bg-white p-6 sm:p-7">
              <div className="flex h-16 items-center">
                {p.kind === "firm" ? (
                  <img src="/partners/ramon-y-cajal.png" alt={t.partnerAlt} width={720} height={600} loading="lazy" className="h-16 w-auto mix-blend-multiply" />
                ) : (
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B1F3A] text-white">
                    {p.kind === "esi" ? <ShieldCheck aria-hidden="true" size={24} strokeWidth={1.75} /> : <Landmark aria-hidden="true" size={24} strokeWidth={1.75} />}
                  </span>
                )}
              </div>
              <p className="mt-5 inline-flex self-start rounded-full bg-[#E7EDF4] px-3 py-1 text-[12px] font-semibold text-[#2C5784]">{p.tag}</p>
              <h3 className="mt-3 text-[18px] font-semibold text-[#0B1F3A]">{p.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#5F6B7A]">{p.body}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="inst-card mt-4 rounded-3xl bg-white p-5 sm:p-8">
          <ol className="grid grid-cols-2 gap-y-6 md:grid-cols-4">
            {t.flow.map((f, i) => {
              const Icon = f.icon;
              return (
                <li key={f.title} className="relative flex flex-col items-center px-2 text-center">
                  {i > 0 && <span aria-hidden="true" className="inst-flow-line absolute left-0 top-7 hidden h-[2px] w-1/2 md:block" />}
                  {i < t.flow.length - 1 && <span aria-hidden="true" className="inst-flow-line absolute right-0 top-7 hidden h-[2px] w-1/2 md:block" />}
                  <span className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl ${i === 0 ? "bg-[#0B1F3A] text-white" : "bg-[#E7EDF4] text-[#2C5784]"}`}>
                    <Icon aria-hidden="true" size={22} strokeWidth={1.75} />
                  </span>
                  <p className="mt-3 text-[15px] font-semibold text-[#0B1F3A]">{f.title}</p>
                  <p className="text-[13px] text-[#7D8794]">{f.body}</p>
                </li>
              );
            })}
          </ol>
          <div className="mt-6 flex items-center justify-center gap-3 rounded-xl bg-[#F2F4F7] px-4 py-3 text-[14px] text-[#0B1F3A]">
            <OwnexMark size={18} ink={NAVY} slice={ACCENT} />
            <span className="font-medium">{t.coord}</span>
          </div>
        </Reveal>

        <Reveal className="mt-4 flex flex-col gap-2 px-1 text-[12px] leading-relaxed text-[#7D8794] md:flex-row md:items-center md:justify-between md:gap-6">
          <p>
            <span className="font-medium text-[#5F6B7A]">{t.lawsLabel}</span> {t.laws.join(" · ")}
          </p>
          <p className="flex shrink-0 items-center gap-2 font-medium text-[#2C5784]">
            <ShieldCheck aria-hidden="true" size={14} strokeWidth={2} />
            {t.custody}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* Ejemplo detallado: centro logistico con deuda a tipo variable. */
function ExampleIssuance({ t, en }: { t: Copy["example"]; en: boolean }) {
  const max = Math.max(...SCHEDULE.map((r) => r.interest + r.capital));
  return (
    <Reveal className="inst-card mt-12 overflow-hidden rounded-3xl bg-white sm:mt-14">
      <div className="grid lg:grid-cols-[1fr_1.15fr]">
        <div className="relative min-h-[300px] overflow-hidden bg-[#26364D] lg:min-h-full">
          <Photo src={PHOTO.warehouse} />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent" />
          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0B1F3A] backdrop-blur">
            {t.eyebrow}
          </span>
          <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-7 sm:left-7">
            <p className="text-[26px] font-medium tracking-tight sm:text-[32px]">{t.name}</p>
            <p className="mt-1 flex items-center gap-[6px] text-[14px] text-white/80">
              <MapPin aria-hidden="true" size={14} />
              {t.place} · {t.instrument}
            </p>
            <p className="mt-4 max-w-[440px] text-[14px] leading-relaxed text-white/75">{t.summary}</p>
          </div>
        </div>

        <div className="p-5 sm:p-8">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
            {t.facts.map((f) => (
              <div key={f.label} className="border-b border-[#E9EDF2] pb-3">
                <dt className="text-[11px] uppercase tracking-[0.1em] text-[#7D8794]">{f.label}</dt>
                <dd className="mt-1 text-[15px] font-semibold leading-snug text-[#0B1F3A]">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[14px] font-semibold text-[#0B1F3A]">{t.chartTitle}</p>
              <p className="flex items-center gap-4 text-[12px] text-[#5F6B7A]">
                <span className="flex items-center gap-2">
                  <span className="h-[10px] w-[10px] rounded-sm bg-[#9BB8D8]" />
                  {t.interest}
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-[10px] w-[10px] rounded-sm bg-[#0B1F3A]" />
                  {t.capital}
                </span>
              </p>
            </div>
            <div className="mt-4 grid h-[150px] grid-cols-10 items-end gap-[6px] sm:gap-2" aria-hidden="true">
              {SCHEDULE.map((r, i) => (
                <div key={i} className="group relative flex h-full flex-col justify-end">
                  <span className="pointer-events-none absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-[#0B1F3A] px-2 py-[2px] text-[11px] text-white group-hover:block">
                    {euro(r.interest + r.capital, en)}
                  </span>
                  <span className="block rounded-t-[3px] bg-[#9BB8D8]" style={{ height: `${(r.interest / max) * 100}%` }} />
                  {r.capital > 0 && <span className="block bg-[#0B1F3A]" style={{ height: `${(r.capital / max) * 100}%` }} />}
                </div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-5 border-t border-[#E9EDF2] pt-2 text-center text-[11px] text-[#7D8794]">
              {[1, 2, 3, 4, 5].map((y) => (
                <span key={y}>
                  {t.year} {y}
                </span>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-[#F2F4F7] px-4 py-3">
                <p className="text-[11px] uppercase tracking-[0.1em] text-[#7D8794]">{t.totalInterestLabel}</p>
                <p className="mt-1 text-[17px] font-semibold text-[#0B1F3A] tabular">{euro(TOTAL_INTEREST, en)}</p>
              </div>
              <div className="rounded-lg bg-[#0B1F3A] px-4 py-3 text-white">
                <p className="text-[11px] uppercase tracking-[0.1em] text-white/60">{t.totalLabel}</p>
                <p className="mt-1 text-[17px] font-semibold tabular">{euro(10_000 + TOTAL_INTEREST, en)}</p>
              </div>
            </div>
            <p className="mt-3 flex items-start gap-2 rounded-lg bg-[#FFF7E6] px-3 py-2 text-[12px] font-medium leading-relaxed text-[#7A4B00]">
              <AlertTriangle aria-hidden="true" size={14} strokeWidth={2} className="mt-[2px] shrink-0" />
              {t.risk}
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-[#7D8794]">{t.assumption}</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* Proceso: avanza con el desplazamiento. El bloque queda fijo (sticky) mientras se
   recorre un contenedor alto; cada tramo de scroll activa un paso. Al pulsar un paso
   se desplaza la pagina hasta su tramo. */
function HowSteps({ t }: { t: Copy["how"] }) {
  const n = t.steps.length;
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = wrap.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setProgress(p);
      setActive(Math.min(n - 1, Math.floor(p * n)));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [n]);
  const go = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (total * (i + 0.5)) / n, behavior: "smooth" });
  };
  const step = t.steps[active];
  return (
    <div ref={wrap} style={{ height: `${n * 70 + 30}vh` }}>
      <div className="sticky top-[76px] sm:top-[96px] lg:top-[max(96px,calc(50vh-290px))]">
        <div className="grid gap-3 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
          {/* Movil: barra de cuatro tramos, sin circulos ni tarjetas. */}
          <div className="lg:hidden">
            <div className="flex items-baseline justify-between text-[13px]">
              <span className="font-semibold text-[#0B1F3A]">
                {t.stepLabel} {active + 1} {t.ofLabel} {n}
              </span>
              <span className="text-[#7D8794]">{step.when}</span>
            </div>
            <div className="mt-1 grid grid-cols-4 gap-[6px]">
              {t.steps.map((s, i) => {
                const fill = i < active ? 100 : i === active ? Math.min(100, Math.max(8, (progress * n - active) * 100)) : 0;
                return (
                  <button key={s.title} type="button" onClick={() => go(i)} aria-label={s.title} className="py-3">
                    <span className="block h-[4px] overflow-hidden rounded-full bg-[#DCE3EC]">
                      <span className="block h-full rounded-full bg-[#3A6EA5] transition-[width] duration-150" style={{ width: `${fill}%` }} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden content-start gap-2 lg:grid" role="tablist" aria-label={t.eyebrow}>
            {t.steps.map((s, i) => {
              const on = i === active;
              const done = i < active;
              return (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => go(i)}
                  className={`flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left transition-colors duration-300 ${on ? "bg-[#0B1F3A] text-white" : "bg-white text-[#0B1F3A] shadow-[inset_0_0_0_1px_#E2E7EE] hover:bg-[#F2F4F7]"}`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold tabular transition-colors duration-300 ${on ? "bg-[#3A6EA5] text-white" : done ? "bg-[#9BB8D8] text-[#0B1F3A]" : "bg-[#E7EDF4] text-[#2C5784]"}`}
                  >
                    {done ? <Check aria-hidden="true" size={14} strokeWidth={2.5} /> : String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block text-[16px] font-semibold">{s.title}</span>
                    <span className={`block text-[13px] ${on ? "text-white/65" : "text-[#7D8794]"}`}>{s.when}</span>
                  </span>
                </button>
              );
            })}
            <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-[#E2E7EE]" aria-hidden="true">
              <span className="block h-full rounded-full bg-[#3A6EA5] transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
            </div>
          </div>

          <div className="inst-card relative overflow-hidden rounded-2xl bg-white p-5 sm:p-8" role="tabpanel">
            <div key={active} className="inst-fade">
              <p className="hidden text-[13px] font-semibold text-[#3A6EA5] tabular lg:block">
                {String(active + 1).padStart(2, "0")} · {step.when}
              </p>
              <h3 className="text-[24px] lg:mt-2 font-medium tracking-tight text-[#0B1F3A] sm:text-[30px]">{step.title}</h3>
              <p className="mt-3 max-w-[480px] text-[15px] leading-relaxed text-[#5F6B7A]">{step.body}</p>
              {step.highlight && (
                <p className="mt-4 rounded-xl bg-[#0B1F3A] px-4 py-3 text-[14px] font-medium leading-relaxed text-white sm:text-[15px]">{step.highlight}</p>
              )}
              <p className="mt-5 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#2C5784] sm:mt-6">
                <OwnexMark size={14} ink={NAVY} slice={ACCENT} />
                {t.ownexLabel}
              </p>
              <ul className="mt-3 grid gap-3">
                {step.ownex.map((d) => (
                  <li key={d} className="flex items-center gap-3 text-[14px] text-[#0B1F3A] sm:text-[15px]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E7EDF4] text-[#2C5784]">
                      <Check aria-hidden="true" size={14} strokeWidth={2.5} />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6">
                <span className="text-[12px] text-[#7D8794]">{t.partiesLabel}:</span>
                {step.parties.map((p) => (
                  <span key={p} className="rounded-full bg-[#F2F4F7] px-3 py-1 text-[12px] font-medium text-[#0B1F3A]">
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 hidden border-t border-[#E9EDF2] pt-4 sm:mt-8 sm:block sm:pt-5 [@media(max-height:800px)]:hidden" aria-hidden="true">
              <p className="mb-3 text-[11px] uppercase tracking-[0.12em] text-[#7D8794]">{t.weeksLabel}</p>
              <div className="grid grid-cols-12 gap-1">
                {Array.from({ length: 12 }, (_, w) => {
                  const k = w + 1;
                  const inStep = k >= step.range[0] && k <= step.range[1];
                  const past = k < step.range[0];
                  return (
                    <span key={k} className="flex flex-col items-center gap-[6px]">
                      <span className="h-2 w-full rounded-full transition-colors duration-500" style={{ background: inStep ? ACCENT : past ? "#9BB8D8" : "#E9EDF2" }} />
                      <span className={`text-[10px] tabular ${inStep ? "font-semibold text-[#0B1F3A]" : "text-[#9AA3AF]"}`}>{k}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Preguntas frecuentes: acordeon nativo (details), accesible sin JavaScript. */
function Faq({ t }: { t: Copy["faq"] }) {
  return (
    <div className="mx-auto max-w-[860px]">
      <ul className="grid gap-3">
        {t.items.map((it) => (
          <li key={it.q}>
            <details className="inst-faq group rounded-2xl bg-white shadow-[inset_0_0_0_1px_#E2E7EE] open:shadow-[inset_0_0_0_1px_#C9D6E5]">
              <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[16px] font-semibold text-[#0B1F3A] sm:px-6 sm:py-5 sm:text-[17px] [&::-webkit-details-marker]:hidden">
                {it.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E7EDF4] text-[#2C5784] transition-transform duration-200 group-open:rotate-45">
                  <Plus aria-hidden="true" size={16} strokeWidth={2.25} />
                </span>
              </summary>
              <p className="px-5 pb-5 text-[15px] leading-relaxed text-[#5F6B7A] sm:px-6 sm:pb-6">{it.a}</p>
            </details>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-[12px] text-[#7D8794]">{t.note}</p>
    </div>
  );
}

/* Boton de contacto flotante: siempre a mano. */
function FloatingContact({ label }: { label: string }) {
  return (
    <a
      href="#contact"
      onClick={() => track("cta_click", { location: "institutional_float", label })}
      className="inst-float inst-btn inst-btn-solid h-12 px-5 text-[15px]"
    >
      <MessageSquare aria-hidden="true" size={17} />
      {label}
    </a>
  );
}

export function InstitutionalHeaderBar() {
  const t = useCopy(COPY);
  return <InstitutionalHeader t={t.header} />;
}

export function InstitutionalPage() {
  const t = useCopy(COPY);
  const en = t === COPY.en;
  return (
    <div className="inst">
      <FloatingContact label={t.header.contact} />

      {/* 1. Portada */}
      <section id="hero" className="inst-hero relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-20">
        <div className="shell">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            {/* En movil: titulo, boton y, enseguida, la emision de ejemplo; despues el texto y las cifras. */}
            <div className="flex flex-col">
              <Reveal as="h1" delay={60} className="order-2 text-[34px] font-medium leading-[1.04] tracking-tight text-[#0B1F3A] sm:text-[60px]">
                {t.hero.title} <span className="inst-accent-text">{t.hero.titleAccent}</span>
              </Reveal>
              <Reveal as="p" delay={120} className="order-6 mt-8 max-w-[560px] text-[16px] lg:order-3 lg:mt-6 lg:text-[18px] leading-relaxed text-[#475263] sm:text-[18px]">
                <Rich text={t.hero.lede} />
              </Reveal>
              <Reveal delay={180} className="order-3 mt-6 flex flex-wrap gap-3 lg:order-4 lg:mt-8">
                <a
                  href="#contact"
                  onClick={() => track("cta_click", { location: "institutional_hero", label: t.hero.primary })}
                  className="inst-btn inst-btn-solid h-12 px-6 text-[15px]"
                >
                  {t.hero.primary}
                  <ArrowRight aria-hidden="true" size={16} />
                </a>
                <a href="#inst-legal" className="inst-btn inst-btn-outline !hidden h-12 px-6 text-[15px] sm:!inline-flex">
                  {t.hero.secondary}
                </a>
              </Reveal>
              {/* Aviso con el mismo formato que la portada de Ownex: en escritorio bajo los botones; en movil, al final de la portada. */}
              <Reveal as="p" delay={200} className="order-8 mt-6 flex max-w-md items-start gap-2 border-t border-[#E2E7EE] pt-4 text-[13px] text-[#5F6B7A] lg:order-5 lg:mt-5">
                <Info aria-hidden="true" size={14} className="mt-[3px] shrink-0" />
                <span>{t.hero.disclaimer}</span>
              </Reveal>
              <Reveal as="dl" delay={240} className="order-7 mt-8 grid grid-cols-3 gap-2 sm:gap-3 lg:order-6 lg:mt-10">
                {t.hero.stats.map((s, i) => {
                  const Icon = [Banknote, Coins, CalendarClock][i];
                  return (
                    <div key={s.label} className="flex flex-col rounded-2xl bg-white p-3 shadow-[inset_0_0_0_1px_#E2E7EE,0_8px_24px_-18px_rgba(11,31,58,0.35)] sm:p-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E7EDF4] text-[#2C5784] sm:h-9 sm:w-9">
                        <Icon aria-hidden="true" size={16} strokeWidth={1.9} />
                      </span>
                      <dd className="mt-3 text-[14px] font-semibold leading-tight tracking-tight text-[#0B1F3A] tabular sm:text-[18px]">{s.value}</dd>
                      <dt className="mt-1 text-[11px] leading-snug text-[#7D8794] sm:text-[12px]">{s.label}</dt>
                    </div>
                  );
                })}
              </Reveal>
              <Reveal delay={200} className="order-5 mt-8 lg:hidden">
                <IssuancePanel t={t.panel} />
              </Reveal>
            </div>
            <Reveal delay={120} className="hidden lg:block">
              <IssuancePanel t={t.panel} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Marco regulatorio */}
      <LegalSection t={t.legal} />

      {/* 3. Sectores, con un ejemplo detallado */}
      <section id="inst-sectors" className="py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.sectors.eyebrow} title={t.sectors.title} muted={t.sectors.titleMuted} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.sectors.items.map((it, i) => (
              <Reveal as="li" key={it.title} delay={i * 60} className="inst-card flex flex-col overflow-hidden rounded-2xl bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#26364D]">
                  <Photo src={it.photo} />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/70 via-transparent to-transparent" />
                  <h3 className="absolute bottom-4 left-4 right-4 text-[18px] font-semibold leading-tight text-white">{it.title}</h3>
                </div>
                <p className="p-5 text-[14px] leading-relaxed text-[#5F6B7A]">{it.body}</p>
              </Reveal>
            ))}
          </ul>
          <ExampleIssuance t={t.example} en={en} />
        </div>
      </section>

      {/* 4. Proceso */}
      <section id="inst-how" className="bg-[#F2F4F7] py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.how.eyebrow} title={t.how.title} muted={t.how.titleMuted} />
          <HowSteps t={t.how} />
        </div>
      </section>
    </div>
  );
}

/* Preguntas frecuentes: va despues de los planes (App.tsx). */
export function InstitutionalFaq() {
  const t = useCopy(COPY).faq;
  return (
    <section id="inst-faq" className="bg-[#F8FAFC] py-16 sm:py-20">
      <div className="shell">
        <div className="mx-auto mb-8 max-w-[860px] sm:mb-10">
          <Reveal as="h2" className="text-[30px] font-medium leading-[1.08] tracking-tight text-[#0B1F3A] sm:text-[42px]">
            {t.title}
          </Reveal>
        </div>
        <Faq t={t} />
      </div>
    </section>
  );
}

/* 7. Volver a Ownex: para marcas con comunidad. */
const BACK = {
  es: { title: "¿Tu marca tiene una comunidad de clientes?", body: "Ownex ayuda a las marcas a financiarse con sus propios clientes.", button: "Conocer Ownex" },
  en: { title: "Does your brand have a customer community?", body: "Ownex helps brands raise funds from their own customers.", button: "Discover Ownex" },
};

export function InstitutionalBackToOwnex() {
  const t = useCopy(BACK);
  const home = useCopy(HOME);
  return (
    <section className="border-t border-[#E2E7EE] bg-white py-12 sm:py-14">
      <div className="shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-start gap-4">
          <OwnexMark size={36} ink="#0E0F0C" slice="#10B981" className="mt-1 shrink-0" />
          <div>
            <p className="text-[20px] font-medium tracking-tight text-[#0E0F0C] sm:text-[22px]">{t.title}</p>
            <p className="mt-1 text-[15px] text-[#5F6B7A]">{t.body}</p>
          </div>
        </div>
        <a
          href={home}
          onClick={() => track("cta_click", { location: "institutional_back", label: t.button })}
          className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#0E0F0C] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#10B981]"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          {t.button}
        </a>
      </div>
    </section>
  );
}
