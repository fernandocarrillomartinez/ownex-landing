import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Building2,
  Clock,
  FileText,
  Landmark,
  LineChart,
  MapPin,
  PieChart,
  Repeat,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { LanguageSwitch } from "./LanguageSwitch";
import { OwnexMark } from "./OwnexMark";
import { useCopy } from "../i18n/locale";
import { HOME } from "../i18n/routes";
import { track } from "../lib/analytics";
import { OwnexLogo } from "./OwnexLogo";

/**
 * Ownex Institutional (23/12/2026). Vertical de financiacion pura para empresas
 * sin comunidad: SOCIMIs, patrimoniales, promotoras y grupos empresariales. Sin
 * ventajas ni fans: solo la estructura de emision.
 *
 * Marca propia (23/12/2026): opcion B "Banca privada", azul tinta #0B1F3A y
 * azul acero #3A6EA5 de acento (ver `.inst` en index.css). El isotipo lleva la
 * porcion en azul en lugar de verde.
 * 23/12/2026 (tarde): pagina mas compacta y comercial, "hermano pequeno" de la
 * principal, con los instrumentos arriba como en la portada de Ownex.
 *
 * Los proyectos son ILUSTRATIVOS (no hay operaciones reales en esta vertical): el
 * aviso bajo las tarjetas lo dice. Fotos de Unsplash (licencia libre).
 *
 * Textos legales pendientes de revision por el despacho antes de publicar en el
 * dominio principal.
 */

const ph = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`;
const PHOTO_RESIDENTIAL = ph("1731611537659-93d113df0ac0");
const PHOTO_OFFICE = ph("1662469557941-31285198947b");

type Project = {
  photo: string;
  name: string;
  place: string;
  type: string;
  instrument: string;
  target: string;
  raised: string;
  share: number;
  facts: { label: string; value: string }[];
};

const COPY = {
  es: {
    header: { back: "Volver a Ownex", contact: "Contactar", home: "Ownex, inicio" },
    hero: {
      eyebrow: "Ownex Institutional",
      title: "Financiación tokenizada",
      titleMuted: "para grandes proyectos.",
      lede: "Emite acciones, deuda o instrumentos híbridos conforme a la ley española (Ley 6/2023) para levantar capital de miles de inversores. Ownex aporta la estructura, coordina a las entidades reguladas y gestiona la emisión de principio a fin.",
      primary: "Hablemos de tu operación",
      secondary: "Ver proyectos",
      stats: [
        { value: "De 1 a 12\u00a0M€", label: "Importe orientativo por emisión" },
        { value: "De 10.000 a 50.000\u00a0€", label: "Ticket orientativo por inversor" },
        { value: "De 8 a 12 semanas", label: "Hasta el lanzamiento" },
      ],
    },
    panel: {
      url: "institutional.ownex.co/emision",
      issuer: "Residencial Turia, S.L.",
      status: "Suscripción abierta",
      instrument: "Bonos garantizados · Cupón fijo anual",
      raisedLabel: "Importe suscrito",
      raised: "6.240.000\u00a0€",
      of: "78\u00a0% de 8.000.000\u00a0€",
      rows: [
        { label: "Inversores", value: "186" },
        { label: "Ticket medio", value: "33.548\u00a0€" },
        { label: "Plazo", value: "36 meses" },
      ],
      last: "Nueva suscripción · 25.000\u00a0€",
      now: "ahora",
    },
    who: {
      eyebrow: "Para quién",
      title: "Empresas con activos",
      titleMuted: "buscando financiación de inversores.",
      items: [
        { icon: Landmark, title: "Patrimoniales y family offices", body: "Da entrada a inversores en activos concretos, manteniendo el control de la sociedad." },
        { icon: Building2, title: "Promotoras y SOCIMIs", body: "Financia cada proyecto o activo en su propia sociedad vehículo, sin una ampliación en el mercado." },
        { icon: LineChart, title: "Grupos empresariales", body: "Emite deuda directamente a inversores para financiar expansión o activos." },
        { icon: Zap, title: "Project finance", body: "Financia energía, infraestructuras o grandes proyectos con deuda ligada a los flujos del propio proyecto." },
      ],
    },
    why: {
      eyebrow: "La plataforma",
      title: "Toda la emisión,",
      titleMuted: "en un solo sistema.",
      items: [
        { icon: ShieldCheck, title: "Registro en tiempo real", body: "Cada titularidad queda anotada en registro distribuido a través de una entidad autorizada." },
        { icon: Banknote, title: "Pagos sin conciliaciones", body: "Cupones, intereses y dividendos calculados para cada titular y abonados a través de una entidad de pago." },
        { icon: Users, title: "Cientos de inversores, un panel", body: "Altas, suscripciones y comunicaciones de toda la emisión desde un único lugar." },
        { icon: FileText, title: "Documentación centralizada", body: "Documentación de la emisión, informes periódicos y avisos a los titulares, siempre disponibles." },
        { icon: Repeat, title: "Transmisiones trazables", body: "Las transmisiones entre inversores quedan registradas con trazabilidad completa." },
        { icon: Landmark, title: "Un único interlocutor", body: "Despacho, entidad autorizada, registro y notaría: coordinamos a todas las partes." },
      ],
    },
    instruments: {
      eyebrow: "Instrumentos",
      title: "Acciones, deuda o híbridos.",
      titleMuted: "Según el activo y el plazo.",
      ref: "Ley 6/2023",
      items: [
        { icon: PieChart, title: "Acciones", body: "Participación en el capital de la sociedad o del vehículo titular del activo." },
        { icon: FileText, title: "Deuda", body: "Bonos u obligaciones con cupón fijo o variable, con o sin garantía sobre los activos." },
        { icon: LineChart, title: "Híbridos", body: "Remuneración ligada a la evolución del activo: rentas, resultado o desinversión." },
      ],
    },
    projects: {
      eyebrow: "Proyectos",
      title: "Así se ve una emisión",
      titleMuted: "con Ownex Institutional.",
      raisedLabel: "Suscrito",
      targetLabel: "Objetivo",
      note: "Proyectos ilustrativos: nombres, cifras e imágenes de ejemplo.",
      items: [
        {
          photo: PHOTO_RESIDENTIAL,
          name: "Residencial Turia",
          place: "Valencia",
          type: "Residencial en alquiler · 64 viviendas",
          instrument: "Bonos garantizados",
          target: "8.000.000\u00a0€",
          raised: "6.240.000\u00a0€",
          share: 78,
          facts: [
            { label: "Inversores", value: "186" },
            { label: "Ticket mínimo", value: "10.000\u00a0€" },
            { label: "Plazo", value: "36 meses" },
          ],
        },
        {
          photo: PHOTO_OFFICE,
          name: "Edificio Castellana",
          place: "Madrid",
          type: "Oficinas · Rehabilitación integral",
          instrument: "Acciones de la sociedad vehículo",
          target: "5.500.000\u00a0€",
          raised: "2.970.000\u00a0€",
          share: 54,
          facts: [
            { label: "Inversores", value: "74" },
            { label: "Ticket mínimo", value: "25.000\u00a0€" },
            { label: "Horizonte", value: "5 años" },
          ],
        },
      ] as Project[],
    },
    how: {
      eyebrow: "Cómo funciona",
      title: "Cuatro pasos.",
      titleMuted: "Ownex se encarga de todo.",
      pill: "De principio a fin, entre 8 y 12 semanas",
      steps: [
        { title: "Análisis", body: "Estudiamos el activo, el importe y el perfil de tus inversores, y proponemos el instrumento." },
        { title: "Estructuración", body: "Coordinamos al despacho, la entidad autorizada, el registro y la notaría." },
        { title: "Emisión", body: "Tus inversores suscriben desde la plataforma y cada titularidad queda registrada." },
        { title: "Gestión", body: "Pagos, informes y comunicaciones durante toda la vida de la emisión." },
      ],
    },
    legal: {
      eyebrow: "Marco legal",
      title: "Una emisión regulada,",
      titleMuted: "de principio a fin.",
      items: [
        { ref: "Ley 6/2023, art. 6", body: "Los valores se representan mediante sistemas basados en tecnología de registro distribuido, conforme a la Ley de los Mercados de Valores y de los Servicios de Inversión." },
        { ref: "Reglamento (UE) 2017/1129", body: "Cada emisión se estructura dentro de las exenciones de folleto aplicables o, cuando procede, con folleto aprobado por la CNMV." },
        { ref: "Entidades autorizadas", body: "La colocación y el registro los realizan entidades autorizadas. Ownex no presta servicios de inversión ni custodia fondos." },
      ],
    },
    cta: {
      title: "Hablemos de tu operación.",
      body: "Cuéntanos el activo y el importe. Te responderemos con una propuesta de estructura.",
      button: "Contactar",
    },
  },
  en: {
    header: { back: "Back to Ownex", contact: "Contact us", home: "Ownex, home" },
    hero: {
      eyebrow: "Ownex Institutional",
      title: "Tokenised financing",
      titleMuted: "for large projects.",
      lede: "Issue shares, debt or hybrid instruments under Spanish law (Law 6/2023) to raise capital from thousands of investors. Ownex provides the structure, coordinates the regulated entities and runs the issuance end to end.",
      primary: "Discuss your transaction",
      secondary: "See projects",
      stats: [
        { value: "€1M to €12M", label: "Indicative size per issuance" },
        { value: "€10,000 to €50,000", label: "Indicative ticket per investor" },
        { value: "8 to 12 weeks", label: "To launch" },
      ],
    },
    panel: {
      url: "institutional.ownex.co/issuance",
      issuer: "Residencial Turia, S.L.",
      status: "Subscription open",
      instrument: "Secured bonds · Fixed annual coupon",
      raisedLabel: "Amount subscribed",
      raised: "€6,240,000",
      of: "78 per cent of €8,000,000",
      rows: [
        { label: "Investors", value: "186" },
        { label: "Average ticket", value: "€33,548" },
        { label: "Term", value: "36 months" },
      ],
      last: "New subscription · €25,000",
      now: "now",
    },
    who: {
      eyebrow: "Who it is for",
      title: "Asset-backed companies",
      titleMuted: "seeking investor financing.",
      items: [
        { icon: Landmark, title: "Holding companies and family offices", body: "Bring investors into specific assets while keeping control of the company." },
        { icon: Building2, title: "Developers and REITs (SOCIMIs)", body: "Fund each project or asset in its own special purpose vehicle, without a capital increase on the market." },
        { icon: LineChart, title: "Corporate groups", body: "Issue debt directly to investors to fund growth or assets." },
        { icon: Zap, title: "Project finance", body: "Fund energy, infrastructure or large projects with debt tied to the project's own cash flows." },
      ],
    },
    why: {
      eyebrow: "The platform",
      title: "The whole issuance,",
      titleMuted: "in one system.",
      items: [
        { icon: ShieldCheck, title: "Real-time register", body: "Every holding is recorded on a distributed ledger through an authorised entity." },
        { icon: Banknote, title: "Payments without reconciliation", body: "Coupons, interest and dividends calculated per holder and paid through a payment institution." },
        { icon: Users, title: "Hundreds of investors, one panel", body: "Onboarding, subscriptions and communications for the whole issuance in one place." },
        { icon: FileText, title: "Centralised documentation", body: "Issuance documents, periodic reports and holder notices, always available." },
        { icon: Repeat, title: "Traceable transfers", body: "Transfers between investors are recorded with full traceability." },
        { icon: Landmark, title: "A single point of contact", body: "Law firm, authorised entity, registrar and notary: we coordinate every party." },
      ],
    },
    instruments: {
      eyebrow: "Instruments",
      title: "Shares, debt or hybrids.",
      titleMuted: "Depending on the asset and term.",
      ref: "Law 6/2023",
      items: [
        { icon: PieChart, title: "Shares", body: "Equity in the company or in the vehicle that holds the asset." },
        { icon: FileText, title: "Debt", body: "Bonds or notes with a fixed or floating coupon, secured or unsecured." },
        { icon: LineChart, title: "Hybrids", body: "Returns linked to the asset's performance: rents, profit or exit." },
      ],
    },
    projects: {
      eyebrow: "Projects",
      title: "What an issuance looks like",
      titleMuted: "with Ownex Institutional.",
      raisedLabel: "Subscribed",
      targetLabel: "Target",
      note: "Illustrative projects: names, figures and images are examples.",
      items: [
        {
          photo: PHOTO_RESIDENTIAL,
          name: "Residencial Turia",
          place: "Valencia",
          type: "Build-to-rent · 64 homes",
          instrument: "Secured bonds",
          target: "€8,000,000",
          raised: "€6,240,000",
          share: 78,
          facts: [
            { label: "Investors", value: "186" },
            { label: "Minimum ticket", value: "€10,000" },
            { label: "Term", value: "36 months" },
          ],
        },
        {
          photo: PHOTO_OFFICE,
          name: "Edificio Castellana",
          place: "Madrid",
          type: "Offices · Full refurbishment",
          instrument: "Shares in the vehicle",
          target: "€5,500,000",
          raised: "€2,970,000",
          share: 54,
          facts: [
            { label: "Investors", value: "74" },
            { label: "Minimum ticket", value: "€25,000" },
            { label: "Horizon", value: "5 years" },
          ],
        },
      ] as Project[],
    },
    how: {
      eyebrow: "How it works",
      title: "Four steps.",
      titleMuted: "Ownex handles the rest.",
      pill: "End to end, 8 to 12 weeks",
      steps: [
        { title: "Analysis", body: "We review the asset, the amount and your investor base, and propose the instrument." },
        { title: "Structuring", body: "We coordinate the law firm, the authorised entity, the registrar and the notary." },
        { title: "Issuance", body: "Your investors subscribe on the platform and every holding is recorded." },
        { title: "Management", body: "Payments, reports and communications for the life of the issuance." },
      ],
    },
    legal: {
      eyebrow: "Legal framework",
      title: "A regulated issuance,",
      titleMuted: "from start to finish.",
      items: [
        { ref: "Law 6/2023, art. 6", body: "Securities are represented through distributed ledger systems, under the Spanish Securities Markets and Investment Services Law." },
        { ref: "Regulation (EU) 2017/1129", body: "Each issuance is structured within the applicable prospectus exemptions or, where required, with a prospectus approved by the CNMV." },
        { ref: "Authorised entities", body: "Placement and registration are carried out by authorised entities. Ownex does not provide investment services or hold client funds." },
      ],
    },
    cta: {
      title: "Let's discuss your transaction.",
      body: "Tell us about the asset and the amount. We will come back with a proposed structure.",
      button: "Contact us",
    },
  },
};


type Copy = (typeof COPY)["es"];

/* Paleta de la vertical: azul marino y azul institucional. */
const NAVY = "#0B1F3A";
const ACCENT = "#3A6EA5";

/* Titulo de seccion: misma jerarquia que la web principal. */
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

/* Panel de la portada: la ficha de una emision. */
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
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-white">
              <Building2 aria-hidden="true" size={18} />
            </span>
            <div>
              <p className="text-[15px] font-semibold text-[#0B1F3A]">{t.issuer}</p>
              <p className="text-[13px] text-[#5F6B7A]">{t.instrument}</p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E7EDF4] px-3 py-1 text-[12px] font-medium text-[#2C5784]">
            <span className="how-live h-[6px] w-[6px] rounded-full bg-[#3A6EA5]" />
            {t.status}
          </span>
        </div>
        <div className="inst-navy mt-5 rounded-xl p-5 text-white sm:p-6">
          <p className="text-[12px] uppercase tracking-[0.14em] text-white/55">{t.raisedLabel}</p>
          <p className="mt-2 text-[30px] font-medium tracking-tight tabular sm:text-[36px]">{t.raised}</p>
          <div className="mt-5 h-[6px] overflow-hidden rounded-full bg-white/10">
            <span className="inst-bar block h-full rounded-full" style={{ width: "78%", background: "linear-gradient(90deg,#9BB8D8,#3A6EA5)" }} />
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
        <div className="mt-3 flex items-center justify-between rounded-lg border border-[#E9EDF2] px-4 py-3 text-[13px]">
          <span className="flex items-center gap-2 text-[#0B1F3A]">
            <span className="h-[6px] w-[6px] rounded-full bg-[#3A6EA5]" />
            {t.last}
          </span>
          <span className="text-[#7D8794]">{t.now}</span>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ p, t, delay }: { p: Project; t: Copy["projects"]; delay: number }) {
  return (
    <Reveal as="li" delay={delay} className="inst-card group flex flex-col overflow-hidden rounded-2xl bg-white">
      <div className="relative aspect-[16/9] overflow-hidden bg-[#2A3647]">
        <img
          src={p.photo}
          alt=""
          loading="lazy"
          decoding="async"
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="inst-photo absolute inset-0 h-full w-full object-cover"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-[#0B1F3A]/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[12px] font-medium text-[#0B1F3A] backdrop-blur sm:left-5 sm:top-5">
          {p.instrument}
        </span>
        <div className="absolute bottom-4 left-4 right-4 text-white sm:bottom-5 sm:left-6">
          <p className="text-[22px] font-medium tracking-tight sm:text-[26px]">{p.name}</p>
          <p className="mt-1 flex items-center gap-[6px] text-[13px] text-white/80">
            <MapPin aria-hidden="true" size={13} />
            {p.place} · {p.type}
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#7D8794]">{t.raisedLabel}</p>
            <p className="mt-1 text-[26px] font-medium tracking-tight text-[#0B1F3A] tabular">{p.raised}</p>
          </div>
          <div className="text-right">
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#7D8794]">{t.targetLabel}</p>
            <p className="mt-1 text-[15px] font-medium text-[#3B4656] tabular">{p.target}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-[6px] flex-1 overflow-hidden rounded-full bg-[#E9EDF2]">
            <span className="inst-bar block h-full rounded-full" style={{ width: `${p.share}%`, background: "linear-gradient(90deg,#9BB8D8,#3A6EA5)" }} />
          </div>
          <span className="text-[13px] font-semibold text-[#0B1F3A] tabular">{p.share}{"\u00a0"}%</span>
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-[#E9EDF2] pt-4">
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#7D8794]">{f.label}</dt>
              <dd className="mt-1 text-[15px] font-semibold text-[#0B1F3A] tabular">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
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
      {/* Portada, con los instrumentos debajo como en la web principal */}
      <section id="hero" className="inst-hero relative overflow-hidden pb-14 pt-12 sm:pb-20 sm:pt-20">
        <div className="shell">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            <div>
              <Reveal as="p" className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-[6px] text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0B1F3A] shadow-[inset_0_0_0_1px_#E2E7EE]">
                <OwnexMark size={16} ink={NAVY} slice={ACCENT} />
                {t.hero.eyebrow}
              </Reveal>
              <Reveal as="h1" delay={60} className="mt-6 text-[42px] font-medium leading-[1.02] tracking-tight text-[#0B1F3A] sm:text-[64px]">
                {t.hero.title} <span className="inst-accent-text">{t.hero.titleMuted}</span>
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
                <a href="#inst-projects" className="inst-btn inst-btn-outline h-12 px-6 text-[15px]">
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

          {/* Instrumentos: lo primero que se entiende, como en la portada de Ownex */}
          <ul className="mt-14 grid gap-3 sm:mt-16 md:grid-cols-3">
            {t.instruments.items.map((it, i) => {
              const Icon = it.icon;
              return (
                <Reveal as="li" key={it.title} delay={i * 80} className="inst-card flex gap-4 rounded-2xl bg-white p-5 sm:p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E7EDF4] text-[#2C5784]">
                    <Icon aria-hidden="true" size={20} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h2 className="text-[17px] font-semibold text-[#0B1F3A]">{it.title}</h2>
                    <p className="mt-1 text-[14px] leading-relaxed text-[#5F6B7A]">{it.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Para quien */}
      <section className="py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.who.eyebrow} title={t.who.title} muted={t.who.titleMuted} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.who.items.map((it, i) => {
              const Icon = it.icon;
              return (
                <Reveal as="li" key={it.title} delay={i * 60} className="inst-card rounded-2xl bg-white p-5 sm:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#9BB8D8]">
                    <Icon aria-hidden="true" size={18} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-[16px] font-semibold text-[#0B1F3A]">{it.title}</h3>
                  <p className="mt-[6px] text-[14px] leading-relaxed text-[#5F6B7A]">{it.body}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Proyectos ilustrativos */}
      <section id="inst-projects" className="inst-navy py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.projects.eyebrow} title={t.projects.title} muted={t.projects.titleMuted} dark />
          <ul className="grid gap-5 lg:grid-cols-2">
            {t.projects.items.map((p, i) => (
              <ProjectCard key={p.name} p={p} t={t.projects} delay={i * 100} />
            ))}
          </ul>
          <p className="mt-5 text-[13px] text-white/45">{t.projects.note}</p>
        </div>
      </section>

      {/* Como funciona + la plataforma, en una sola seccion */}
      <section className="py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.how.eyebrow} title={t.how.title} muted={t.how.titleMuted} />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.how.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 60} className="inst-card relative rounded-2xl bg-white p-5 sm:p-6">
                <span className="inst-step flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-semibold text-white tabular">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-[#0B1F3A]">{s.title}</h3>
                <p className="mt-[6px] text-[14px] leading-relaxed text-[#5F6B7A]">{s.body}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal as="p" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E7EDF4] px-4 py-2 text-[14px] text-[#2C5784]">
            <Clock aria-hidden="true" size={15} />
            {t.how.pill}
          </Reveal>

          <div className="mt-14 rounded-3xl bg-[#F2F4F7] p-6 sm:p-10">
            <Reveal as="p" className="inst-eyebrow mb-3">
              {t.why.eyebrow}
            </Reveal>
            <Reveal as="h3" delay={60} className="mb-8 text-[24px] font-medium tracking-tight text-[#0B1F3A] sm:text-[30px]">
              {t.why.title} <span className="text-[#7D8794]">{t.why.titleMuted}</span>
            </Reveal>
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {t.why.items.map((it, i) => {
                const Icon = it.icon;
                return (
                  <Reveal as="li" key={it.title} delay={(i % 3) * 60} className="flex gap-3">
                    <Icon aria-hidden="true" size={19} strokeWidth={1.75} className="mt-[2px] shrink-0 text-[#3A6EA5]" />
                    <div>
                      <p className="text-[15px] font-semibold text-[#0B1F3A]">{it.title}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-[#5F6B7A]">{it.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Marco legal, en franja compacta */}
      <section className="border-y border-[#E2E7EE] bg-[#F8FAFC] py-12 sm:py-14">
        <div className="shell">
          <Reveal as="p" className="inst-eyebrow mb-6">
            {t.legal.eyebrow}
          </Reveal>
          <ul className="grid gap-6 md:grid-cols-3 md:gap-10">
            {t.legal.items.map((it, i) => (
              <Reveal as="li" key={it.ref} delay={i * 60} className="border-l-2 border-[#3A6EA5] pl-4">
                <p className="text-[13px] font-semibold text-[#0B1F3A]">{it.ref}</p>
                <p className="mt-[6px] text-[14px] leading-relaxed text-[#5F6B7A]">{it.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Cierre */}
      <section className="inst-navy relative overflow-hidden py-16 sm:py-20">
        <OwnexMark size={360} ink="rgba(255,255,255,0.04)" slice="rgba(58,110,165,0.22)" className="pointer-events-none absolute -right-16 -top-10 hidden md:block" />
        <div className="shell relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-[640px]">
            <Reveal as="h2" className="text-[32px] font-medium leading-[1.08] tracking-tight text-white sm:text-[46px]">
              {t.cta.title}
            </Reveal>
            <Reveal as="p" delay={60} className="mt-4 text-[17px] leading-relaxed text-white/65">
              {t.cta.body}
            </Reveal>
          </div>
          <Reveal delay={120}>
            <a
              href="#contact"
              onClick={() => track("cta_click", { location: "institutional_footer", label: t.cta.button })}
              className="inst-btn inst-btn-accent h-12 px-7 text-[15px]"
            >
              {t.cta.button}
              <ArrowRight aria-hidden="true" size={16} />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
