import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Building2,
  Factory,
  FileText,
  Landmark,
  MapPin,
  MessageSquare,
  Scale,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { LanguageSwitch } from "./LanguageSwitch";
import { OwnexMark } from "./OwnexMark";
import { OwnexLogo } from "./OwnexLogo";
import { useCopy } from "../i18n/locale";
import { HOME } from "../i18n/routes";
import { track } from "../lib/analytics";

/**
 * Ownex Institutional (24/12/2026, version corta). Linea de negocio de Ownex para
 * empresas con activos reales y sin comunidad: promotoras, patrimoniales, family
 * offices, energia e infraestructuras y grupos empresariales.
 *
 * Enfoque acordado con Fernando:
 * - Financiacion alternativa a la bancaria, sobre todo deuda e hibridos sobre un
 *   activo concreto, en sociedad vehiculo. Importes de 1 a 12 M€: hasta 8 M€ con
 *   la exencion de folleto; por encima, con folleto aprobado por la CNMV.
 * - Ownex NO capta inversores ni se anuncia: el emisor presenta la emision en su
 *   nombre; Ownex disena con el los materiales y la entidad autorizada coloca.
 * - Pocas secciones: portada, para quien, comparativa, proyectos tipo, como
 *   funciona y garantias. Despues van los planes y el formulario (App.tsx).
 *
 * Marca: opcion B "Banca privada" (azul tinta #0B1F3A, azul acero #3A6EA5).
 * Proyectos ILUSTRATIVOS (lo dice el aviso). Fotos de Unsplash.
 * Textos legales pendientes de revision por el despacho.
 */

const ph = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=70`;
const PHOTO = {
  residential: ph("1731611537659-93d113df0ac0"),
  solar: ph("1592263904934-b00851dc93eb"),
  warehouse: ph("1684695749267-233af13276d0"),
};

const COPY = {
  es: {
    header: { back: "Volver a Ownex", contact: "Contactar", home: "Ownex, inicio" },
    hero: {
      eyebrow: "Ownex Institutional",
      title: "Financiación para proyectos",
      titleAccent: "con activos reales.",
      lede: "Emite deuda o instrumentos híbridos sobre un activo concreto y financia tu proyecto con inversores particulares, como alternativa a la financiación bancaria. Ownex estructura la emisión y coordina a las entidades autorizadas, conforme a la Ley 6/2023.",
      primary: "Hablemos de tu proyecto",
      secondary: "Cómo funciona",
      stats: [
        { value: "De 1 a 12\u00a0M€", label: "Importe por emisión" },
        { value: "Desde 5.000\u00a0€", label: "Inversión mínima orientativa" },
        { value: "De 8 a 12 semanas", label: "Hasta el lanzamiento" },
      ],
    },
    panel: {
      url: "emision.tuempresa.com",
      issuer: "Promoción residencial",
      instrument: "Bonos a 36 meses · Cupón trimestral",
      status: "Suscripción abierta",
      raisedLabel: "Importe suscrito",
      raised: "4.680.000\u00a0€",
      of: "78\u00a0% de 6.000.000\u00a0€",
      share: 78,
      rows: [
        { label: "Inversores", value: "390" },
        { label: "Ticket medio", value: "12.000\u00a0€" },
        { label: "Garantía", value: "Hipotecaria" },
      ],
    },
    who: {
      eyebrow: "Para quién",
      title: "Empresas con activos",
      titleMuted: "que buscan financiación más allá del banco.",
      items: [
        { icon: Building2, title: "Promotoras", body: "Financia cada promoción en su propia sociedad vehículo, sin comprometer el balance del grupo." },
        { icon: Landmark, title: "Patrimoniales y family offices", body: "Da entrada a inversores en un activo concreto sin ceder el control de la sociedad." },
        { icon: Zap, title: "Energía e infraestructuras", body: "Deuda ligada a los flujos del propio proyecto: fotovoltaica, eólica, biometano o almacenamiento." },
        { icon: Factory, title: "Grupos empresariales", body: "Financia una planta, una nave o una expansión con una emisión propia." },
      ],
    },
    compare: {
      eyebrow: "Por qué una emisión",
      title: "Una tercera vía",
      titleMuted: "entre el banco y el fondo.",
      cols: ["Préstamo bancario", "Fondo de deuda privada", "Emisión con Ownex"],
      rows: [
        { label: "Condiciones", values: ["Las fija el banco", "Las negocia el fondo", "Las define tu empresa en la estructuración"] },
        { label: "Financiadores", values: ["Uno", "Uno", "Cientos de inversores, sin un acreedor dominante"] },
        { label: "Importe", values: ["Limitado por el riesgo que asume el banco", "Tickets mínimos elevados", "De 1 a 12\u00a0M€ por emisión"] },
        { label: "Plazo", values: ["Variable", "Varios meses de análisis", "De 8 a 12 semanas hasta el lanzamiento"] },
        { label: "Visibilidad", values: ["Ninguna", "Ninguna", "Tu proyecto se da a conocer entre inversores"] },
      ],
      note: "El cupón depende del proyecto y del mercado. Lo definimos contigo durante la estructuración.",
    },
    projects: {
      eyebrow: "Proyectos tipo",
      title: "Así se ve una emisión",
      titleMuted: "sobre un activo real.",
      raisedLabel: "Suscrito",
      targetLabel: "Objetivo",
      note: "Proyectos ilustrativos: cifras e imágenes de ejemplo.",
      items: [
        {
          photo: PHOTO.residential,
          name: "Viviendas en alquiler",
          place: "Comunidad Valenciana",
          instrument: "Bonos",
          raised: "4.680.000\u00a0€",
          target: "6.000.000\u00a0€",
          share: 78,
          facts: [
            { label: "Inversores", value: "390" },
            { label: "Cupón", value: "Trimestral" },
            { label: "Plazo", value: "36 meses" },
          ],
        },
        {
          photo: PHOTO.solar,
          name: "Planta fotovoltaica",
          place: "Castilla-La Mancha",
          instrument: "Híbrido",
          raised: "3.150.000\u00a0€",
          target: "4.500.000\u00a0€",
          share: 70,
          facts: [
            { label: "Inversores", value: "290" },
            { label: "Retorno", value: "Venta de energía" },
            { label: "Plazo", value: "7 años" },
          ],
        },
        {
          photo: PHOTO.warehouse,
          name: "Centro logístico",
          place: "Aragón",
          instrument: "Bonos",
          raised: "4.080.000\u00a0€",
          target: "6.000.000\u00a0€",
          share: 68,
          facts: [
            { label: "Inversores", value: "335" },
            { label: "Cupón", value: "Semestral" },
            { label: "Plazo", value: "48 meses" },
          ],
        },
      ],
    },
    how: {
      eyebrow: "Cómo funciona",
      title: "De la primera reunión",
      titleMuted: "al primer cupón.",
      steps: [
        { when: "Semanas 1 y 2", title: "Análisis", body: "Estudiamos el activo, el importe y el instrumento que mejor encaja." },
        { when: "Semanas 3 a 6", title: "Estructuración", body: "Sociedad vehículo, documentación de la emisión y revisión jurídica." },
        { when: "Semanas 7 a 12", title: "Emisión", body: "Tu empresa presenta la emisión. La entidad autorizada verifica y admite a cada inversor." },
        { when: "Hasta el vencimiento", title: "Gestión", body: "Registro de titulares, pagos de cupones e información periódica desde la plataforma." },
      ],
      note: "Tu empresa presenta la emisión en su nombre. Ownex diseña contigo los materiales; la entidad autorizada los revisa antes de su publicación.",
    },
    legal: {
      eyebrow: "Garantías",
      title: "Una emisión regulada,",
      titleMuted: "con cada parte en su sitio.",
      flow: [
        { icon: Building2, title: "Tu empresa", body: "Emite los valores" },
        { icon: ShieldCheck, title: "Entidad autorizada", body: "Coloca la emisión" },
        { icon: Landmark, title: "Registro (ERIR)", body: "Anota cada titularidad" },
        { icon: Users, title: "Inversores", body: "Suscriben y cobran" },
      ],
      coord: "Ownex coordina a todas las partes",
      items: [
        { icon: Scale, ref: "Ley 6/2023, art. 6", body: "Valores representados mediante tecnología de registro distribuido, conforme a la Ley de los Mercados de Valores y de los Servicios de Inversión." },
        { icon: FileText, ref: "Reglamento (UE) 2017/1129", body: "Cada emisión se estructura dentro de las exenciones de folleto aplicables o, cuando procede, con folleto aprobado por la CNMV." },
        { icon: ShieldCheck, ref: "Ley 10/2010", body: "La entidad autorizada identifica a cada inversor, evalúa la conveniencia y controla el origen de los fondos." },
        { icon: Banknote, ref: "Fondos separados", body: "Ownex no custodia fondos ni guarda la titularidad. El dinero pasa por una entidad de pago autorizada." },
      ],
      partnerLabel: "Asesoramiento jurídico",
      partnerNote: "Revisa cada emisión antes de su lanzamiento.",
      partnerAlt: "Ramón y Cajal Abogados",
    },
  },
  en: {
    header: { back: "Back to Ownex", contact: "Contact", home: "Ownex, home" },
    hero: {
      eyebrow: "Ownex Institutional",
      title: "Financing for projects",
      titleAccent: "backed by real assets.",
      lede: "Issue debt or hybrid instruments over a specific asset and fund your project with private investors, as an alternative to bank financing. Ownex structures the issuance and coordinates the authorised entities, under Spanish Law 6/2023.",
      primary: "Talk to us about your project",
      secondary: "How it works",
      stats: [
        { value: "€1M to €12M", label: "Amount per issuance" },
        { value: "From €5,000", label: "Indicative minimum investment" },
        { value: "8 to 12 weeks", label: "To launch" },
      ],
    },
    panel: {
      url: "issuance.yourcompany.com",
      issuer: "Residential development",
      instrument: "36-month bonds · Quarterly coupon",
      status: "Subscription open",
      raisedLabel: "Amount subscribed",
      raised: "€4,680,000",
      of: "78\u00a0% of €6,000,000",
      share: 78,
      rows: [
        { label: "Investors", value: "390" },
        { label: "Average ticket", value: "€12,000" },
        { label: "Security", value: "Mortgage" },
      ],
    },
    who: {
      eyebrow: "Who it is for",
      title: "Companies with assets",
      titleMuted: "looking for financing beyond the bank.",
      items: [
        { icon: Building2, title: "Developers", body: "Finance each development in its own special purpose vehicle, without committing the group balance sheet." },
        { icon: Landmark, title: "Holding companies and family offices", body: "Bring investors into a specific asset without giving up control of the company." },
        { icon: Zap, title: "Energy and infrastructure", body: "Debt linked to the project's own cash flows: solar, wind, biomethane or storage." },
        { icon: Factory, title: "Business groups", body: "Fund a plant, a warehouse or an expansion with your own issuance." },
      ],
    },
    compare: {
      eyebrow: "Why an issuance",
      title: "A third way",
      titleMuted: "between the bank and the fund.",
      cols: ["Bank loan", "Private debt fund", "Issuance with Ownex"],
      rows: [
        { label: "Terms", values: ["Set by the bank", "Negotiated by the fund", "Defined by your company during structuring"] },
        { label: "Lenders", values: ["One", "One", "Hundreds of investors, no dominant creditor"] },
        { label: "Amount", values: ["Limited by the bank's risk appetite", "High minimum tickets", "€1M to €12M per issuance"] },
        { label: "Timing", values: ["Variable", "Several months of review", "8 to 12 weeks to launch"] },
        { label: "Visibility", values: ["None", "None", "Your project becomes known among investors"] },
      ],
      note: "The coupon depends on the project and the market. We set it with you during structuring.",
    },
    projects: {
      eyebrow: "Typical projects",
      title: "What an issuance looks like",
      titleMuted: "over a real asset.",
      raisedLabel: "Subscribed",
      targetLabel: "Target",
      note: "Illustrative projects: sample figures and images.",
      items: [
        {
          photo: PHOTO.residential,
          name: "Rental housing",
          place: "Valencia region",
          instrument: "Bonds",
          raised: "€4,680,000",
          target: "€6,000,000",
          share: 78,
          facts: [
            { label: "Investors", value: "390" },
            { label: "Coupon", value: "Quarterly" },
            { label: "Term", value: "36 months" },
          ],
        },
        {
          photo: PHOTO.solar,
          name: "Solar plant",
          place: "Castilla-La Mancha",
          instrument: "Hybrid",
          raised: "€3,150,000",
          target: "€4,500,000",
          share: 70,
          facts: [
            { label: "Investors", value: "290" },
            { label: "Return", value: "Energy sales" },
            { label: "Term", value: "7 years" },
          ],
        },
        {
          photo: PHOTO.warehouse,
          name: "Logistics centre",
          place: "Aragón",
          instrument: "Bonds",
          raised: "€4,080,000",
          target: "€6,000,000",
          share: 68,
          facts: [
            { label: "Investors", value: "335" },
            { label: "Coupon", value: "Half-yearly" },
            { label: "Term", value: "48 months" },
          ],
        },
      ],
    },
    how: {
      eyebrow: "How it works",
      title: "From the first meeting",
      titleMuted: "to the first coupon.",
      steps: [
        { when: "Weeks 1 and 2", title: "Analysis", body: "We review the asset, the amount and the instrument that fits best." },
        { when: "Weeks 3 to 6", title: "Structuring", body: "Special purpose vehicle, issuance documents and legal review." },
        { when: "Weeks 7 to 12", title: "Issuance", body: "Your company presents the issuance. The authorised entity verifies and admits each investor." },
        { when: "Until maturity", title: "Management", body: "Register of holders, coupon payments and periodic reporting from the platform." },
      ],
      note: "Your company presents the issuance in its own name. Ownex designs the materials with you; the authorised entity reviews them before publication.",
    },
    legal: {
      eyebrow: "Safeguards",
      title: "A regulated issuance,",
      titleMuted: "with every party in its place.",
      flow: [
        { icon: Building2, title: "Your company", body: "Issues the securities" },
        { icon: ShieldCheck, title: "Authorised entity", body: "Places the issuance" },
        { icon: Landmark, title: "Register (ERIR)", body: "Records each holding" },
        { icon: Users, title: "Investors", body: "Subscribe and get paid" },
      ],
      coord: "Ownex coordinates every party",
      items: [
        { icon: Scale, ref: "Law 6/2023, art. 6", body: "Securities represented through distributed ledger technology, under the Spanish Securities Markets and Investment Services Law." },
        { icon: FileText, ref: "Regulation (EU) 2017/1129", body: "Each issuance is structured within the applicable prospectus exemptions or, where required, with a prospectus approved by the CNMV." },
        { icon: ShieldCheck, ref: "Law 10/2010", body: "The authorised entity identifies each investor, assesses appropriateness and checks the source of funds." },
        { icon: Banknote, ref: "Segregated funds", body: "Ownex does not hold funds or record ownership. Money flows through an authorised payment institution." },
      ],
      partnerLabel: "Legal counsel",
      partnerNote: "Reviews every issuance before launch.",
      partnerAlt: "Ramón y Cajal Abogados",
    },
  },
};

type Copy = (typeof COPY)["es"];
type Project = Copy["projects"]["items"][number];

const NAVY = "#0B1F3A";
const ACCENT = "#3A6EA5";
const BAR = "linear-gradient(90deg,#9BB8D8,#3A6EA5)";

/* Foto con respaldo: si no carga, se oculta y queda el color de fondo. */
function Photo({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      onError={(e) => (e.currentTarget.style.display = "none")}
      className="inst-photo absolute inset-0 h-full w-full object-cover"
    />
  );
}

function Heading({ eyebrow, title, muted, dark = false }: { eyebrow: string; title: string; muted: string; dark?: boolean }) {
  return (
    <div className="mb-10 max-w-[760px] sm:mb-12">
      <Reveal as="p" className={`inst-eyebrow mb-4 ${dark ? "inst-eyebrow-dark" : ""}`}>
        {eyebrow}
      </Reveal>
      <Reveal as="h2" delay={60} className={`text-[30px] font-medium leading-[1.08] tracking-tight sm:text-[42px] ${dark ? "text-white" : "text-[#0B1F3A]"}`}>
        {title} <span className={dark ? "text-white/45" : "text-[#7D8794]"}>{muted}</span>
      </Reveal>
    </div>
  );
}

function InstitutionalHeader({ t }: { t: Copy["header"] }) {
  const home = useCopy(HOME);
  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E7EE] bg-[#F8FAFC]/90 backdrop-blur">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href={home} aria-label={t.home} className="inline-flex min-h-touch items-center gap-[10px] text-[#0B1F3A]">
          <OwnexLogo height={22} ink={NAVY} slice={ACCENT} />
          <span className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2C5784] sm:inline">Institutional</span>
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

function IssuancePanel({ t }: { t: Copy["panel"] }) {
  return (
    <div className="inst-panel overflow-hidden rounded-2xl bg-white">
      <div className="flex items-center gap-3 border-b border-[#E9EDF2] px-5 py-3">
        <span className="flex gap-[6px]" aria-hidden="true">
          <span className="h-[10px] w-[10px] rounded-full bg-[#E2E7EE]" />
          <span className="h-[10px] w-[10px] rounded-full bg-[#E2E7EE]" />
          <span className="h-[10px] w-[10px] rounded-full bg-[#E2E7EE]" />
        </span>
        <span className="truncate rounded-md bg-[#F2F4F7] px-3 py-1 text-[12px] text-[#5F6B7A]">{t.url}</span>
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-white">
              <Building2 aria-hidden="true" size={18} />
            </span>
            <div>
              <p className="text-[15px] font-semibold text-[#0B1F3A]">{t.issuer}</p>
              <p className="text-[13px] text-[#5F6B7A]">{t.instrument}</p>
            </div>
          </div>
          <span className="hidden shrink-0 items-center gap-2 rounded-full bg-[#E7EDF4] px-3 py-1 text-[12px] font-medium text-[#2C5784] sm:inline-flex">
            <span className="how-live h-[6px] w-[6px] rounded-full bg-[#3A6EA5]" />
            {t.status}
          </span>
        </div>
        <div className="inst-navy mt-5 rounded-xl p-5 text-white sm:p-6">
          <p className="text-[12px] uppercase tracking-[0.14em] text-white/55">{t.raisedLabel}</p>
          <p className="mt-2 text-[30px] font-medium tracking-tight tabular sm:text-[36px]">{t.raised}</p>
          <div className="mt-5 h-[6px] overflow-hidden rounded-full bg-white/10">
            <span className="inst-bar block h-full rounded-full" style={{ width: `${t.share}%`, background: BAR }} />
          </div>
          <p className="mt-3 text-[13px] text-white/60 tabular">{t.of}</p>
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-3">
          {t.rows.map((r) => (
            <div key={r.label} className="rounded-lg bg-[#F2F4F7] px-3 py-3">
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#7D8794]">{r.label}</dt>
              <dd className="mt-1 text-[15px] font-semibold text-[#0B1F3A] tabular">{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function ProjectCard({ p, t, delay }: { p: Project; t: Copy["projects"]; delay: number }) {
  return (
    <Reveal as="li" delay={delay} className="inst-card flex flex-col overflow-hidden rounded-2xl bg-white">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#26364D]">
        <Photo src={p.photo} />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/15 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[12px] font-medium text-[#0B1F3A] backdrop-blur">
          {p.instrument}
        </span>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <p className="text-[20px] font-medium tracking-tight">{p.name}</p>
          <p className="mt-1 flex items-center gap-[6px] text-[13px] text-white/80">
            <MapPin aria-hidden="true" size={13} />
            {p.place}
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#7D8794]">{t.raisedLabel}</p>
            <p className="mt-1 text-[20px] font-medium tracking-tight text-[#0B1F3A] tabular">{p.raised}</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#7D8794]">{t.targetLabel}</p>
            <p className="mt-1 text-[14px] font-medium text-[#3B4656] tabular">{p.target}</p>
          </div>
        </div>
        <div className="mt-3 h-[6px] overflow-hidden rounded-full bg-[#E9EDF2]">
          <span className="inst-bar block h-full rounded-full" style={{ width: `${p.share}%`, background: BAR }} />
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-[#E9EDF2] pt-4">
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#7D8794]">{f.label}</dt>
              <dd className="mt-1 text-[14px] font-semibold text-[#0B1F3A]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

/* Comparativa: tabla en escritorio, fichas por fila en movil (Ownex destacado). */
function Compare({ t }: { t: Copy["compare"] }) {
  return (
    <Reveal className="inst-card overflow-hidden rounded-3xl bg-white">
      <div className="hidden grid-cols-[0.8fr_1fr_1fr_1.25fr] border-b border-[#E9EDF2] md:grid">
        <span />
        {t.cols.map((c, i) => (
          <p key={c} className={i === 2 ? "bg-[#0B1F3A] px-6 py-5 text-[15px] font-semibold text-white" : "px-6 py-5 text-[14px] font-medium text-[#5F6B7A]"}>
            {i === 2 ? (
              <span className="inline-flex items-center gap-2">
                <OwnexMark size={16} ink="#FFFFFF" slice="#9BB8D8" />
                {c}
              </span>
            ) : (
              c
            )}
          </p>
        ))}
      </div>
      <ul>
        {t.rows.map((r) => (
          <li key={r.label} className="grid gap-2 border-b border-[#E9EDF2] px-5 py-5 last:border-b-0 md:grid-cols-[0.8fr_1fr_1fr_1.25fr] md:gap-0 md:p-0">
            <p className="order-first text-[12px] font-semibold uppercase tracking-[0.12em] text-[#2C5784] md:order-none md:px-6 md:py-5 md:text-[13px]">{r.label}</p>
            {r.values.map((v, i) => (
              <p
                key={v + i}
                className={
                  i === 2
                    ? "order-first rounded-lg bg-[#E7EDF4] px-3 py-2 text-[15px] font-semibold text-[#0B1F3A] md:order-none md:rounded-none md:bg-[#F2F5F9] md:px-6 md:py-5"
                    : "text-[14px] text-[#5F6B7A] md:px-6 md:py-5"
                }
              >
                <span className="text-[#7D8794] md:hidden">{i === 2 ? "" : `${t.cols[i]}: `}</span>
                {v}
              </p>
            ))}
          </li>
        ))}
      </ul>
    </Reveal>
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
  return (
    <div className="inst">
      <FloatingContact label={t.header.contact} />

      {/* Portada */}
      <section id="hero" className="inst-hero relative overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-20">
        <div className="shell">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            <div>
              <Reveal as="p" className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-[6px] text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0B1F3A] shadow-[inset_0_0_0_1px_#E2E7EE]">
                <OwnexMark size={16} ink={NAVY} slice={ACCENT} />
                {t.hero.eyebrow}
              </Reveal>
              <Reveal as="h1" delay={60} className="mt-6 text-[40px] font-medium leading-[1.04] tracking-tight text-[#0B1F3A] sm:text-[60px]">
                {t.hero.title} <span className="inst-accent-text">{t.hero.titleAccent}</span>
              </Reveal>
              <Reveal as="p" delay={120} className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-[#475263] sm:text-[18px]">
                {t.hero.lede}
              </Reveal>
              <Reveal delay={180} className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  onClick={() => track("cta_click", { location: "institutional_hero", label: t.hero.primary })}
                  className="inst-btn inst-btn-solid h-12 px-6 text-[15px]"
                >
                  {t.hero.primary}
                  <ArrowRight aria-hidden="true" size={16} />
                </a>
                <a href="#inst-how" className="inst-btn inst-btn-outline h-12 px-6 text-[15px]">
                  {t.hero.secondary}
                </a>
              </Reveal>
              <Reveal as="dl" delay={240} className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E2E7EE] pt-6">
                {t.hero.stats.map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <dt className="order-2 mt-1 text-[12px] leading-snug text-[#7D8794] sm:text-[13px]">{s.label}</dt>
                    <dd className="order-1 text-[16px] font-semibold tracking-tight text-[#0B1F3A] tabular sm:text-[19px]">{s.value}</dd>
                  </div>
                ))}
              </Reveal>
            </div>
            <Reveal delay={120}>
              <IssuancePanel t={t.panel} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Para quien */}
      <section className="py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.who.eyebrow} title={t.who.title} muted={t.who.titleMuted} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.who.items.map((it, i) => {
              const Icon = it.icon;
              return (
                <Reveal as="li" key={it.title} delay={i * 60} className="inst-card rounded-2xl bg-white p-5 sm:p-6">
                  <div className="flex gap-4 sm:block">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E7EDF4] text-[#2C5784]">
                      <Icon aria-hidden="true" size={20} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="text-[17px] font-semibold text-[#0B1F3A] sm:mt-5">{it.title}</h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-[#5F6B7A] sm:mt-2">{it.body}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Comparativa frente al banco y al fondo */}
      <section className="bg-[#F2F4F7] py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.compare.eyebrow} title={t.compare.title} muted={t.compare.titleMuted} />
          <Compare t={t.compare} />
          <Reveal as="p" className="mt-5 text-[14px] text-[#5F6B7A]">
            {t.compare.note}
          </Reveal>
        </div>
      </section>

      {/* Proyectos tipo */}
      <section className="inst-navy py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.projects.eyebrow} title={t.projects.title} muted={t.projects.titleMuted} dark />
          <ul className="grid gap-4 md:grid-cols-3">
            {t.projects.items.map((p, i) => (
              <ProjectCard key={p.name} p={p} t={t.projects} delay={i * 80} />
            ))}
          </ul>
          <p className="mt-5 text-[13px] text-white/45">{t.projects.note}</p>
        </div>
      </section>

      {/* Como funciona */}
      <section id="inst-how" className="py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.how.eyebrow} title={t.how.title} muted={t.how.titleMuted} />
          <ol className="grid gap-4 md:grid-cols-4">
            {t.how.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 70} className="inst-card relative rounded-2xl bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F3A] text-[14px] font-semibold text-white tabular">{i + 1}</span>
                  <span className="text-[12px] font-medium text-[#2C5784]">{s.when}</span>
                </div>
                <h3 className="mt-5 text-[17px] font-semibold text-[#0B1F3A]">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5F6B7A]">{s.body}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-4 flex items-start gap-3 rounded-2xl bg-[#E7EDF4] px-5 py-4 text-[14px] leading-relaxed text-[#0B1F3A]">
            <OwnexMark size={18} ink={NAVY} slice={ACCENT} className="mt-[2px] shrink-0" />
            <span>{t.how.note}</span>
          </Reveal>
        </div>
      </section>

      {/* Garantias: circuito regulado, normas y despacho */}
      <section className="bg-[#F2F4F7] py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.legal.eyebrow} title={t.legal.title} muted={t.legal.titleMuted} />
          <Reveal className="inst-card rounded-3xl bg-white p-5 sm:p-8">
            <ol className="grid grid-cols-2 gap-y-6 md:grid-cols-4">
              {t.legal.flow.map((f, i) => {
                const Icon = f.icon;
                return (
                  <li key={f.title} className="relative flex flex-col items-center px-2 text-center">
                    {i > 0 && <span aria-hidden="true" className="inst-flow-line absolute left-0 top-7 hidden h-[2px] w-1/2 md:block" />}
                    {i < t.legal.flow.length - 1 && <span aria-hidden="true" className="inst-flow-line absolute right-0 top-7 hidden h-[2px] w-1/2 md:block" />}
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
              <span className="font-medium">{t.legal.coord}</span>
            </div>
          </Reveal>

          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.legal.items.map((it, i) => {
              const Icon = it.icon;
              return (
                <Reveal as="li" key={it.ref} delay={i * 60} className="inst-card rounded-2xl bg-white p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1F3A] text-white">
                    <Icon aria-hidden="true" size={18} strokeWidth={1.75} />
                  </span>
                  <p className="mt-4 inline-flex rounded-full bg-[#E7EDF4] px-3 py-1 text-[12px] font-semibold text-[#2C5784]">{it.ref}</p>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#475263]">{it.body}</p>
                </Reveal>
              );
            })}
          </ul>

          <Reveal className="mt-4 flex flex-col items-center gap-4 rounded-2xl bg-white px-6 py-5 sm:flex-row sm:justify-between">
            <div className="text-center sm:text-left">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2C5784]">{t.legal.partnerLabel}</p>
              <p className="mt-1 text-[14px] text-[#475263]">{t.legal.partnerNote}</p>
            </div>
            <img src="/partners/ramon-y-cajal.png" alt={t.legal.partnerAlt} width={720} height={600} loading="lazy" className="h-16 w-auto opacity-90 mix-blend-multiply" />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
