import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Building2,
  Clock,
  FileText,
  Landmark,
  Layers,
  LineChart,
  MapPin,
  PieChart,
  Repeat,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { LanguageSwitch } from "./LanguageSwitch";
import { useCopy } from "../i18n/locale";
import { HOME } from "../i18n/routes";
import { track } from "../lib/analytics";

/**
 * Ownex Institutional (23/12/2026). Vertical de financiacion pura para empresas
 * sin comunidad: SOCIMIs, patrimoniales, promotoras y grupos empresariales. Sin
 * ventajas ni fans: solo la estructura de emision.
 *
 * Marca propia, neutra: grafito, blanco roto, gris piedra y acento pizarra (ver
 * `.inst` en index.css). Se mantiene el punto verde del logotipo como unico hilo
 * con la marca madre.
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
      titleMuted: "para grandes patrimonios.",
      lede: "Emite acciones, deuda o instrumentos híbridos representados mediante tecnología de registro distribuido, conforme a la Ley 6/2023. Tú aportas a tus inversores; Ownex pone la estructura, coordina a las entidades reguladas y gestiona la emisión de principio a fin.",
      primary: "Hablemos de tu operación",
      secondary: "Ver cómo funciona",
      stats: [
        { value: "De 5 a 10\u00a0M€", label: "Importe orientativo por emisión" },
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
      title: "Empresas con activos,",
      titleMuted: "no con comunidad.",
      items: [
        { icon: Building2, title: "SOCIMIs", body: "Capta financiación para nuevos activos o reformas sin recurrir a una ampliación en el mercado." },
        { icon: Landmark, title: "Patrimoniales y family offices", body: "Da entrada a inversores en activos concretos, manteniendo el control de la sociedad." },
        { icon: Layers, title: "Promotoras", body: "Financia cada proyecto en su propia sociedad vehículo, con su calendario de devolución." },
        { icon: LineChart, title: "Grupos empresariales", body: "Emite deuda directamente a tus inversores para financiar expansión o activos." },
      ],
    },
    why: {
      eyebrow: "La plataforma",
      title: "La operativa de una gran emisión,",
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
      eyebrow: "Proceso",
      title: "Cuatro pasos.",
      titleMuted: "Un solo interlocutor.",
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
      titleMuted: "for large asset holders.",
      lede: "Issue shares, debt or hybrid instruments in book-entry form on distributed ledger technology, under Spanish Law 6/2023. You bring your investors; Ownex provides the structure, coordinates the regulated entities and runs the issuance end to end.",
      primary: "Discuss your transaction",
      secondary: "See how it works",
      stats: [
        { value: "€5M to €10M", label: "Indicative size per issuance" },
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
      title: "Companies with assets,",
      titleMuted: "not a community.",
      items: [
        { icon: Building2, title: "REITs (SOCIMIs)", body: "Raise funding for new assets or refurbishments without a capital increase on the market." },
        { icon: Landmark, title: "Holding companies and family offices", body: "Bring investors into specific assets while keeping control of the company." },
        { icon: Layers, title: "Developers", body: "Fund each project in its own special purpose vehicle, with its own repayment schedule." },
        { icon: LineChart, title: "Corporate groups", body: "Issue debt directly to your investors to fund growth or assets." },
      ],
    },
    why: {
      eyebrow: "The platform",
      title: "Everything a large issuance needs,",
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
      eyebrow: "Process",
      title: "Four steps.",
      titleMuted: "One point of contact.",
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

/* Titulo de seccion: misma jerarquia que la web principal, en la paleta neutra. */
function Heading({ eyebrow, title, muted, dark = false }: { eyebrow: string; title: string; muted: string; dark?: boolean }) {
  return (
    <div className="mb-12 max-w-[760px] sm:mb-16">
      <Reveal as="p" className={`inst-eyebrow mb-4 ${dark ? "text-[#A9B6C6]" : ""}`}>
        {eyebrow}
      </Reveal>
      <Reveal as="h2" delay={60} className={`text-[32px] font-medium leading-[1.08] tracking-tight sm:text-[44px] ${dark ? "text-white" : "text-[#0F1114]"}`}>
        {title} <span className={dark ? "text-white/45" : "text-[#8A8F98]"}>{muted}</span>
      </Reveal>
    </div>
  );
}

function InstitutionalHeader({ t }: { t: Copy["header"] }) {
  const home = useCopy(HOME);
  return (
    <header className="sticky top-0 z-50 border-b border-[#E3E1DC] bg-[#FBFAF8]/90 backdrop-blur">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href={home} aria-label={t.home} className="inline-flex min-h-touch items-baseline gap-2 text-[#0F1114]">
          <span className="text-[18px] font-medium tracking-tight">
            Ownex<span className="text-accent-ink">.</span>
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#4E5D70]">Institutional</span>
        </a>
        <div className="flex items-center gap-2 sm:gap-4">
          <a href={home} className="hidden min-h-touch items-center gap-2 px-2 text-caption text-[#5C616B] hover:text-[#0F1114] sm:inline-flex">
            <ArrowLeft aria-hidden="true" size={14} />
            {t.back}
          </a>
          <LanguageSwitch />
          <a
            href="#contact"
            onClick={() => track("cta_click", { location: "institutional_header", label: t.contact })}
            className="inst-btn inst-btn-outline h-10 px-4 text-[14px]"
          >
            {t.contact}
          </a>
        </div>
      </div>
    </header>
  );
}

/* Panel de la portada: la ficha de una emision, en la paleta neutra. */
function IssuancePanel({ t }: { t: Copy["panel"] }) {
  return (
    <div className="inst-panel overflow-hidden rounded-2xl bg-white">
      <div className="flex items-center gap-3 border-b border-[#ECEAE5] px-5 py-3">
        <span className="flex gap-[6px]" aria-hidden="true">
          <span className="h-[10px] w-[10px] rounded-full bg-[#E3E1DC]" />
          <span className="h-[10px] w-[10px] rounded-full bg-[#E3E1DC]" />
          <span className="h-[10px] w-[10px] rounded-full bg-[#E3E1DC]" />
        </span>
        <span className="truncate rounded-md bg-[#F5F4F1] px-3 py-1 text-[12px] text-[#5C616B]">{t.url}</span>
      </div>
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[15px] font-semibold text-[#0F1114]">{t.issuer}</p>
            <p className="mt-1 text-[13px] text-[#5C616B]">{t.instrument}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#EEF1F5] px-3 py-1 text-[12px] font-medium text-[#33404F]">
            <span className="how-live h-[6px] w-[6px] rounded-full bg-[#4E5D70]" />
            {t.status}
          </span>
        </div>
        <div className="mt-6 rounded-xl bg-[#0F1114] p-5 text-white sm:p-6">
          <p className="text-[12px] uppercase tracking-[0.14em] text-white/55">{t.raisedLabel}</p>
          <p className="mt-2 text-[30px] font-medium tracking-tight tabular sm:text-[36px]">{t.raised}</p>
          <div className="mt-5 h-[6px] overflow-hidden rounded-full bg-white/10">
            <span className="inst-bar block h-full rounded-full bg-[#A9B6C6]" style={{ width: "78%" }} />
          </div>
          <p className="mt-3 text-[13px] text-white/60 tabular">{t.of}</p>
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-3">
          {t.rows.map((r) => (
            <div key={r.label} className="rounded-lg bg-[#F5F4F1] px-3 py-3">
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8A8F98]">{r.label}</dt>
              <dd className="mt-1 text-[15px] font-semibold text-[#0F1114] tabular">{r.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex items-center justify-between rounded-lg border border-[#ECEAE5] px-4 py-3 text-[13px]">
          <span className="flex items-center gap-2 text-[#0F1114]">
            <span className="h-[6px] w-[6px] rounded-full bg-[#4E5D70]" />
            {t.last}
          </span>
          <span className="text-[#8A8F98]">{t.now}</span>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ p, t, delay }: { p: Project; t: Copy["projects"]; delay: number }) {
  return (
    <Reveal as="li" delay={delay} className="inst-card group flex flex-col overflow-hidden rounded-2xl bg-white">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#E3E1DC]">
        <img
          src={p.photo}
          alt=""
          loading="lazy"
          decoding="async"
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="inst-photo absolute inset-0 h-full w-full object-cover"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[12px] font-medium text-[#0F1114] backdrop-blur sm:left-5 sm:top-5">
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
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#8A8F98]">{t.raisedLabel}</p>
            <p className="mt-1 text-[26px] font-medium tracking-tight text-[#0F1114] tabular">{p.raised}</p>
          </div>
          <div className="text-right">
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#8A8F98]">{t.targetLabel}</p>
            <p className="mt-1 text-[15px] font-medium text-[#33404F] tabular">{p.target}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-[6px] flex-1 overflow-hidden rounded-full bg-[#ECEAE5]">
            <span className="inst-bar block h-full rounded-full bg-[#33404F]" style={{ width: `${p.share}%` }} />
          </div>
          <span className="text-[13px] font-semibold text-[#0F1114] tabular">{p.share}{"\u00a0"}%</span>
        </div>
        <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-[#ECEAE5] pt-5">
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8A8F98]">{f.label}</dt>
              <dd className="mt-1 text-[15px] font-semibold text-[#0F1114] tabular">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

function IconCard({ icon: Icon, title, body, delay }: { icon: LucideIcon; title: string; body: string; delay: number }) {
  return (
    <Reveal as="li" delay={delay} className="inst-card rounded-2xl bg-white p-6 sm:p-7">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F0F1F3] text-[#33404F]">
        <Icon aria-hidden="true" size={19} strokeWidth={1.75} />
      </span>
      <h3 className="mt-5 text-[17px] font-semibold text-[#0F1114]">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-[#5C616B]">{body}</p>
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
      {/* Portada */}
      <section id="hero" className="inst-hero relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
        <div className="shell grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <Reveal as="p" className="inst-eyebrow mb-6">
              {t.hero.eyebrow}
            </Reveal>
            <Reveal as="h1" delay={60} className="text-[40px] font-medium leading-[1.04] tracking-tight text-[#0F1114] sm:text-[60px]">
              {t.hero.title} <span className="text-[#8A8F98]">{t.hero.titleMuted}</span>
            </Reveal>
            <Reveal as="p" delay={120} className="mt-7 max-w-[560px] text-[17px] leading-relaxed text-[#4A4F58] sm:text-[18px]">
              {t.hero.lede}
            </Reveal>
            <Reveal delay={180} className="mt-9 flex flex-wrap gap-3">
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
            <Reveal as="dl" delay={240} className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E3E1DC] pt-8 sm:grid-cols-3">
              {t.hero.stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-[13px] text-[#8A8F98]">{s.label}</dt>
                  <dd className="order-1 text-[20px] font-medium tracking-tight text-[#0F1114] tabular">{s.value}</dd>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal delay={120}>
            <IssuancePanel t={t.panel} />
          </Reveal>
        </div>
      </section>

      {/* Para quien */}
      <section className="py-20 sm:py-28">
        <div className="shell">
          <Heading eyebrow={t.who.eyebrow} title={t.who.title} muted={t.who.titleMuted} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.who.items.map((it, i) => (
              <IconCard key={it.title} icon={it.icon} title={it.title} body={it.body} delay={i * 60} />
            ))}
          </ul>
        </div>
      </section>

      {/* Proyectos ilustrativos */}
      <section className="inst-dark py-20 sm:py-28">
        <div className="shell">
          <Heading eyebrow={t.projects.eyebrow} title={t.projects.title} muted={t.projects.titleMuted} dark />
          <ul className="grid gap-5 lg:grid-cols-2">
            {t.projects.items.map((p, i) => (
              <ProjectCard key={p.name} p={p} t={t.projects} delay={i * 100} />
            ))}
          </ul>
          <p className="mt-6 text-[13px] text-white/45">{t.projects.note}</p>
        </div>
      </section>

      {/* La plataforma */}
      <section className="py-20 sm:py-28">
        <div className="shell">
          <Heading eyebrow={t.why.eyebrow} title={t.why.title} muted={t.why.titleMuted} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.why.items.map((it, i) => (
              <IconCard key={it.title} icon={it.icon} title={it.title} body={it.body} delay={(i % 3) * 60} />
            ))}
          </ul>
        </div>
      </section>

      {/* Instrumentos */}
      <section className="inst-stone py-20 sm:py-28">
        <div className="shell">
          <Heading eyebrow={t.instruments.eyebrow} title={t.instruments.title} muted={t.instruments.titleMuted} />
          <ul className="grid gap-4 md:grid-cols-3">
            {t.instruments.items.map((it, i) => (
              <IconCard key={it.title} icon={it.icon} title={it.title} body={it.body} delay={i * 60} />
            ))}
          </ul>
        </div>
      </section>

      {/* Proceso */}
      <section id="inst-how" className="py-20 sm:py-28">
        <div className="shell">
          <Heading eyebrow={t.how.eyebrow} title={t.how.title} muted={t.how.titleMuted} />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.how.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 60} className="relative border-t-2 border-[#0F1114] pt-6">
                <span className="text-[13px] font-semibold text-[#4E5D70] tabular">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-[19px] font-semibold text-[#0F1114]">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5C616B]">{s.body}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal as="p" className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#F0F1F3] px-4 py-2 text-[14px] text-[#33404F]">
            <Clock aria-hidden="true" size={15} />
            {t.how.pill}
          </Reveal>
        </div>
      </section>

      {/* Marco legal */}
      <section className="inst-stone py-20 sm:py-28">
        <div className="shell">
          <Heading eyebrow={t.legal.eyebrow} title={t.legal.title} muted={t.legal.titleMuted} />
          <ul className="grid gap-4 md:grid-cols-3">
            {t.legal.items.map((it, i) => (
              <Reveal as="li" key={it.ref} delay={i * 60} className="inst-card rounded-2xl bg-white p-6 sm:p-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#4E5D70]">{it.ref}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#33373D]">{it.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Cierre */}
      <section className="inst-dark py-20 sm:py-28">
        <div className="shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-[640px]">
            <Reveal as="h2" className="text-[34px] font-medium leading-[1.08] tracking-tight text-white sm:text-[48px]">
              {t.cta.title}
            </Reveal>
            <Reveal as="p" delay={60} className="mt-5 text-[17px] leading-relaxed text-white/65">
              {t.cta.body}
            </Reveal>
          </div>
          <Reveal delay={120}>
            <a
              href="#contact"
              onClick={() => track("cta_click", { location: "institutional_footer", label: t.cta.button })}
              className="inst-btn inst-btn-light h-12 px-7 text-[15px]"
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
