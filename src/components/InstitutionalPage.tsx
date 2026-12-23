import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Download,
  History,
  Lock,
  FileText,
  Landmark,
  LineChart,
  MapPin,
  MessageSquare,
  PieChart,
  Repeat,
  Scale,
  ShieldCheck,
  UserCheck,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { LanguageSwitch } from "./LanguageSwitch";
import { OwnexMark } from "./OwnexMark";
import { OwnexLogo } from "./OwnexLogo";
import { useCopy } from "../i18n/locale";
import { HOME } from "../i18n/routes";
import { track } from "../lib/analytics";

/**
 * Ownex Institutional (23/12/2026). Vertical de financiacion pura para empresas
 * sin comunidad: patrimoniales, promotoras, SOCIMIs, grupos empresariales y
 * project finance. Sin ventajas ni fans: solo la estructura de emision.
 *
 * Marca: opcion B "Banca privada", azul tinta #0B1F3A y azul acero #3A6EA5 (ver
 * `.inst` en index.css). El isotipo lleva la porcion en azul acero.
 *
 * 23/12/2026 (noche), a peticion de Fernando:
 * - Nada de "garantizados" ni "S.L.": bonos a secas y nombres genericos, para
 *   que nadie busque una sociedad que no existe.
 * - Proyectos sin nombres propios ni ubicaciones concretas (solo region), y
 *   cuatro en lugar de dos.
 * - Fotos en "Para quien"; "Como funciona", "La plataforma" y "Marco legal"
 *   visuales e interactivos, como la web principal.
 *
 * Los proyectos son ILUSTRATIVOS: el aviso bajo las tarjetas lo dice. Fotos de
 * Unsplash (licencia libre). Textos legales pendientes de revision por el
 * despacho antes de publicar en el dominio principal.
 */

const ph = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=70`;
const PHOTO = {
  residential: ph("1731611537659-93d113df0ac0"),
  office: ph("1746021535490-cd4d7fe7ab2a"),
  scaffold: ph("1696866871761-b48179486c42"),
  solar: ph("1592263904934-b00851dc93eb"),
  wind: ph("1636618732941-aec3e8062f64"),
  warehouse: ph("1684695749267-233af13276d0"),
  street: ph("1673322662968-f4b870e6ca6a"),
  crane: ph("1678740386174-5b267bbf258b"),
};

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
        { value: "De 5.000 a 50.000\u00a0€", label: "Ticket orientativo por inversor" },
        { value: "De 8 a 12 semanas", label: "Hasta el lanzamiento" },
      ],
    },
    panel: {
      url: "institutional.ownex.co/emision",
      issuer: "Edificio de viviendas en alquiler",
      status: "Suscripción abierta",
      instrument: "Bonos · Cupón trimestral",
      raisedLabel: "Importe suscrito",
      raised: "6.240.000\u00a0€",
      of: "78\u00a0% de 8.000.000\u00a0€",
      rows: [
        { label: "Inversores", value: "520" },
        { label: "Ticket medio", value: "12.000\u00a0€" },
        { label: "Plazo", value: "36 meses" },
      ],
      last: "Nueva suscripción · 10.000\u00a0€",
      now: "ahora",
    },
    instruments: [
      { icon: PieChart, title: "Acciones", body: "Participación en el capital de la sociedad o del vehículo titular del activo." },
      { icon: FileText, title: "Deuda", body: "Bonos u obligaciones con cupón fijo o variable y calendario de amortización." },
      { icon: LineChart, title: "Híbridos", body: "Remuneración ligada a la evolución del activo: rentas, resultado o desinversión." },
    ],
    who: {
      eyebrow: "Para quién",
      title: "Empresas con activos",
      titleMuted: "buscando financiación de inversores.",
      items: [
        { icon: Landmark, photo: PHOTO.street, title: "Patrimoniales y family offices", body: "Da entrada a inversores en activos concretos, manteniendo el control de la sociedad." },
        { icon: Building2, photo: PHOTO.crane, title: "Promotoras y SOCIMIs", body: "Financia cada proyecto o activo en su propia sociedad vehículo, sin una ampliación en el mercado." },
        { icon: LineChart, photo: PHOTO.office, title: "Grupos empresariales", body: "Emite deuda directamente a inversores para financiar expansión o activos." },
        { icon: Zap, photo: PHOTO.wind, title: "Project finance", body: "Financia energía, infraestructuras o grandes proyectos con deuda ligada a los flujos del propio proyecto." },
      ],
    },
    projects: {
      eyebrow: "Proyectos",
      title: "Así se ve una emisión",
      titleMuted: "con Ownex Institutional.",
      raisedLabel: "Suscrito",
      targetLabel: "Objetivo",
      note: "Proyectos ilustrativos: cifras e imágenes de ejemplo.",
      items: [
        {
          photo: PHOTO.residential,
          name: "Viviendas en alquiler",
          place: "Comunidad Valenciana",
          type: "Residencial",
          instrument: "Bonos",
          target: "8.000.000\u00a0€",
          raised: "6.240.000\u00a0€",
          share: 78,
          facts: [
            { label: "Inversores", value: "520" },
            { label: "Ticket mínimo", value: "5.000\u00a0€" },
            { label: "Plazo", value: "36 meses" },
          ],
        },
        {
          photo: PHOTO.solar,
          name: "Planta fotovoltaica",
          place: "Castilla-La Mancha",
          type: "Energía",
          instrument: "Híbrido · Venta de energía",
          target: "4.500.000\u00a0€",
          raised: "3.150.000\u00a0€",
          share: 70,
          facts: [
            { label: "Inversores", value: "290" },
            { label: "Ticket mínimo", value: "5.000\u00a0€" },
            { label: "Plazo", value: "7 años" },
          ],
        },
        {
          photo: PHOTO.warehouse,
          name: "Centro logístico",
          place: "Aragón",
          type: "Logística",
          instrument: "Bonos",
          target: "6.000.000\u00a0€",
          raised: "4.080.000\u00a0€",
          share: 68,
          facts: [
            { label: "Inversores", value: "335" },
            { label: "Ticket mínimo", value: "5.000\u00a0€" },
            { label: "Plazo", value: "48 meses" },
          ],
        },
        {
          photo: PHOTO.scaffold,
          name: "Rehabilitación de oficinas",
          place: "Madrid",
          type: "Oficinas",
          instrument: "Acciones del vehículo",
          target: "5.500.000\u00a0€",
          raised: "2.970.000\u00a0€",
          share: 54,
          facts: [
            { label: "Inversores", value: "240" },
            { label: "Ticket mínimo", value: "10.000\u00a0€" },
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
      weeksLabel: "Semanas",
      steps: [
        {
          title: "Análisis",
          when: "Semanas 1 y 2",
          range: [1, 2],
          body: "Estudiamos el activo, el importe y el perfil de tus inversores, y proponemos el instrumento.",
          deliverables: ["Revisión del activo y de la sociedad", "Propuesta de instrumento y calendario", "Estimación de costes de la emisión"],
        },
        {
          title: "Estructuración",
          when: "Semanas 3 a 6",
          range: [3, 6],
          body: "Coordinamos al despacho, la entidad autorizada, el registro y la notaría.",
          deliverables: ["Documentación legal de la emisión", "Alta en la entidad autorizada y el registro", "Vehículo constituido, si procede"],
        },
        {
          title: "Emisión",
          when: "Semanas 7 a 12",
          range: [7, 12],
          body: "Tus inversores suscriben desde la plataforma y cada titularidad queda registrada.",
          deliverables: ["Plataforma de suscripción con tu marca", "Verificación de identidad de cada inversor", "Registro de titulares en tiempo real"],
        },
        {
          title: "Gestión",
          when: "Toda la vida de la emisión",
          range: [13, 13],
          body: "Pagos, informes y comunicaciones durante toda la vida de la emisión.",
          deliverables: ["Cálculo y abono de cupones y dividendos", "Informes periódicos a los titulares", "Transmisiones registradas"],
        },
      ],
    },
    platform: {
      eyebrow: "La plataforma",
      title: "Toda la emisión,",
      titleMuted: "en un solo sistema.",
      url: "institutional.ownex.co/panel",
      tabs: [
        { key: "register", icon: ShieldCheck, title: "Registro de titulares", body: "Cada titularidad, anotada en registro distribuido a través de una entidad autorizada." },
        { key: "payments", icon: Banknote, title: "Pagos sin conciliaciones", body: "Cupones y dividendos calculados por titular y abonados a través de una entidad de pago." },
        { key: "docs", icon: FileText, title: "Documentación centralizada", body: "Documentación de la emisión e informes periódicos, siempre disponibles." },
        { key: "comms", icon: MessageSquare, title: "Comunicaciones", body: "Avisos a todos los titulares desde un único panel, aprobados por el emisor." },
      ],
      extra: [
        { icon: Repeat, label: "Transmisiones trazables" },
        { icon: Users, label: "Cientos de inversores, un panel" },
        { icon: Landmark, label: "Un único interlocutor" },
      ],
      register: {
        cols: ["Titular", "Valores", "Importe", "Alta"],
        rows: [
          ["Inversor 0518", "20", "20.000\u00a0€", "18/12"],
          ["Inversor 0517", "5", "5.000\u00a0€", "18/12"],
          ["Inversor 0516", "12", "12.000\u00a0€", "17/12"],
          ["Inversor 0515", "50", "50.000\u00a0€", "17/12"],
          ["Inversor 0514", "8", "8.000\u00a0€", "16/12"],
        ],
        foot: "520 titulares · 6.240 valores",
      },
      payments: {
        nextLabel: "Próximo cupón",
        next: "15/03/2027",
        amount: "93.600\u00a0€",
        holders: "520 titulares",
        history: [
          ["Cupón 3", "15/12/2026", "93.600\u00a0€"],
          ["Cupón 2", "15/09/2026", "93.600\u00a0€"],
          ["Cupón 1", "15/06/2026", "93.600\u00a0€"],
        ],
        paid: "Pagado",
      },
      docs: {
        items: ["Documento informativo de la emisión", "Informe trimestral · T4 2026", "Certificado de titularidad", "Calendario de pagos"],
      },
      comms: {
        subject: "Pago del cupón 3",
        body: "El 15 de diciembre se ha abonado el tercer cupón de la emisión. Puedes consultar el detalle en tu área de inversor.",
        sent: "Enviado a 520 titulares",
        approved: "Aprobado por el emisor",
      },
    },
    legal: {
      eyebrow: "Marco legal",
      title: "Una emisión regulada,",
      titleMuted: "de principio a fin.",
      flow: [
        { icon: Building2, title: "Tu empresa", body: "Emite los valores" },
        { icon: ShieldCheck, title: "Entidad autorizada", body: "Coloca la emisión" },
        { icon: Landmark, title: "Registro (ERIR)", body: "Anota cada titularidad" },
        { icon: Users, title: "Inversores", body: "Suscriben y cobran" },
      ],
      coord: "Ownex coordina a todas las partes",
      items: [
        { icon: Scale, ref: "Ley 6/2023, art. 6", body: "Los valores se representan mediante sistemas basados en tecnología de registro distribuido, conforme a la Ley de los Mercados de Valores y de los Servicios de Inversión." },
        { icon: FileText, ref: "Reglamento (UE) 2017/1129", body: "Cada emisión se estructura dentro de las exenciones de folleto aplicables o, cuando procede, con folleto aprobado por la CNMV." },
        { icon: ShieldCheck, ref: "Entidades autorizadas", body: "La colocación y el registro los realizan entidades autorizadas. Ownex no presta servicios de inversión ni custodia fondos." },
      ],
      partnerLabel: "Asesoramiento jurídico",
      partnerNote: "Revisa cada emisión antes de su lanzamiento.",
      partnerAlt: "Ramón y Cajal Abogados",
    },
    security: {
      eyebrow: "Seguridad y cumplimiento",
      title: "Lo que exige tu consejo,",
      titleMuted: "resuelto desde el primer día.",
      badge: "Ownex no custodia fondos ni guarda la titularidad de los valores.",
      badgeSub: "El dinero y el registro pasan siempre por entidades autorizadas.",
      items: [
        { icon: UserCheck, ref: "KYC", title: "Identificación de cada inversor", body: "Verificación de identidad y evaluación de conveniencia antes de suscribir, a través de la entidad autorizada." },
        { icon: ShieldCheck, ref: "Ley 10/2010", title: "Prevención del blanqueo", body: "Control del origen de los fondos de cada inversor, conforme a la ley de prevención del blanqueo de capitales." },
        { icon: Lock, ref: "RGPD y LOPDGDD", title: "Protección de datos", body: "Tratamiento de los datos de los inversores conforme al Reglamento (UE) 2016/679 y la Ley Orgánica 3/2018." },
        { icon: Banknote, ref: "Entidad de pago", title: "Fondos separados", body: "Las suscripciones y los pagos se canalizan por una entidad de pago autorizada, nunca por cuentas de Ownex." },
        { icon: Landmark, ref: "ERIR", title: "Registro independiente", body: "La titularidad queda anotada en una entidad de registro autorizada, no en Ownex." },
        { icon: History, ref: "Trazabilidad", title: "Historial completo", body: "Cada suscripción, pago y transmisión queda registrada con fecha y hora, lista para auditoría." },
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
        { value: "€5,000 to €50,000", label: "Indicative ticket per investor" },
        { value: "8 to 12 weeks", label: "To launch" },
      ],
    },
    panel: {
      url: "institutional.ownex.co/issuance",
      issuer: "Build-to-rent residential building",
      status: "Subscription open",
      instrument: "Bonds · Quarterly coupon",
      raisedLabel: "Amount subscribed",
      raised: "€6,240,000",
      of: "78 per cent of €8,000,000",
      rows: [
        { label: "Investors", value: "520" },
        { label: "Average ticket", value: "€12,000" },
        { label: "Term", value: "36 months" },
      ],
      last: "New subscription · €10,000",
      now: "now",
    },
    instruments: [
      { icon: PieChart, title: "Shares", body: "Equity in the company or in the vehicle that holds the asset." },
      { icon: FileText, title: "Debt", body: "Bonds or notes with a fixed or floating coupon and a repayment schedule." },
      { icon: LineChart, title: "Hybrids", body: "Returns linked to the asset's performance: rents, profit or exit." },
    ],
    who: {
      eyebrow: "Who it is for",
      title: "Asset-backed companies",
      titleMuted: "seeking investor financing.",
      items: [
        { icon: Landmark, photo: PHOTO.street, title: "Holding companies and family offices", body: "Bring investors into specific assets while keeping control of the company." },
        { icon: Building2, photo: PHOTO.crane, title: "Developers and REITs (SOCIMIs)", body: "Fund each project or asset in its own special purpose vehicle, without a capital increase on the market." },
        { icon: LineChart, photo: PHOTO.office, title: "Corporate groups", body: "Issue debt directly to investors to fund growth or assets." },
        { icon: Zap, photo: PHOTO.wind, title: "Project finance", body: "Fund energy, infrastructure or large projects with debt tied to the project's own cash flows." },
      ],
    },
    projects: {
      eyebrow: "Projects",
      title: "What an issuance looks like",
      titleMuted: "with Ownex Institutional.",
      raisedLabel: "Subscribed",
      targetLabel: "Target",
      note: "Illustrative projects: figures and images are examples.",
      items: [
        {
          photo: PHOTO.residential,
          name: "Build-to-rent homes",
          place: "Valencia region",
          type: "Residential",
          instrument: "Bonds",
          target: "€8,000,000",
          raised: "€6,240,000",
          share: 78,
          facts: [
            { label: "Investors", value: "520" },
            { label: "Minimum ticket", value: "€5,000" },
            { label: "Term", value: "36 months" },
          ],
        },
        {
          photo: PHOTO.solar,
          name: "Solar plant",
          place: "Castilla-La Mancha",
          type: "Energy",
          instrument: "Hybrid · Energy sales",
          target: "€4,500,000",
          raised: "€3,150,000",
          share: 70,
          facts: [
            { label: "Investors", value: "290" },
            { label: "Minimum ticket", value: "€5,000" },
            { label: "Term", value: "7 years" },
          ],
        },
        {
          photo: PHOTO.warehouse,
          name: "Logistics centre",
          place: "Aragón",
          type: "Logistics",
          instrument: "Bonds",
          target: "€6,000,000",
          raised: "€4,080,000",
          share: 68,
          facts: [
            { label: "Investors", value: "335" },
            { label: "Minimum ticket", value: "€5,000" },
            { label: "Term", value: "48 months" },
          ],
        },
        {
          photo: PHOTO.scaffold,
          name: "Office refurbishment",
          place: "Madrid",
          type: "Offices",
          instrument: "Shares in the vehicle",
          target: "€5,500,000",
          raised: "€2,970,000",
          share: 54,
          facts: [
            { label: "Investors", value: "240" },
            { label: "Minimum ticket", value: "€10,000" },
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
      weeksLabel: "Weeks",
      steps: [
        {
          title: "Analysis",
          when: "Weeks 1 and 2",
          range: [1, 2],
          body: "We review the asset, the amount and your investor base, and propose the instrument.",
          deliverables: ["Asset and company review", "Proposed instrument and timeline", "Estimated issuance costs"],
        },
        {
          title: "Structuring",
          when: "Weeks 3 to 6",
          range: [3, 6],
          body: "We coordinate the law firm, the authorised entity, the registrar and the notary.",
          deliverables: ["Legal documentation for the issuance", "Onboarding with the authorised entity and registrar", "Vehicle set up, where needed"],
        },
        {
          title: "Issuance",
          when: "Weeks 7 to 12",
          range: [7, 12],
          body: "Your investors subscribe on the platform and every holding is recorded.",
          deliverables: ["Subscription platform under your brand", "Identity checks for every investor", "Real-time register of holders"],
        },
        {
          title: "Management",
          when: "For the life of the issuance",
          range: [13, 13],
          body: "Payments, reports and communications for the life of the issuance.",
          deliverables: ["Coupon and dividend calculation and payment", "Periodic reports to holders", "Recorded transfers"],
        },
      ],
    },
    platform: {
      eyebrow: "The platform",
      title: "The whole issuance,",
      titleMuted: "in one system.",
      url: "institutional.ownex.co/panel",
      tabs: [
        { key: "register", icon: ShieldCheck, title: "Register of holders", body: "Every holding recorded on a distributed ledger through an authorised entity." },
        { key: "payments", icon: Banknote, title: "Payments without reconciliation", body: "Coupons and dividends calculated per holder and paid through a payment institution." },
        { key: "docs", icon: FileText, title: "Centralised documentation", body: "Issuance documents and periodic reports, always available." },
        { key: "comms", icon: MessageSquare, title: "Communications", body: "Notices to every holder from one panel, approved by the issuer." },
      ],
      extra: [
        { icon: Repeat, label: "Traceable transfers" },
        { icon: Users, label: "Hundreds of investors, one panel" },
        { icon: Landmark, label: "A single point of contact" },
      ],
      register: {
        cols: ["Holder", "Securities", "Amount", "Joined"],
        rows: [
          ["Investor 0518", "20", "€20,000", "18/12"],
          ["Investor 0517", "5", "€5,000", "18/12"],
          ["Investor 0516", "12", "€12,000", "17/12"],
          ["Investor 0515", "50", "€50,000", "17/12"],
          ["Investor 0514", "8", "€8,000", "16/12"],
        ],
        foot: "520 holders · 6,240 securities",
      },
      payments: {
        nextLabel: "Next coupon",
        next: "15/03/2027",
        amount: "€93,600",
        holders: "520 holders",
        history: [
          ["Coupon 3", "15/12/2026", "€93,600"],
          ["Coupon 2", "15/09/2026", "€93,600"],
          ["Coupon 1", "15/06/2026", "€93,600"],
        ],
        paid: "Paid",
      },
      docs: {
        items: ["Issuance information document", "Quarterly report · Q4 2026", "Certificate of holding", "Payment schedule"],
      },
      comms: {
        subject: "Coupon 3 payment",
        body: "The third coupon of the issuance was paid on 15 December. You can see the details in your investor area.",
        sent: "Sent to 520 holders",
        approved: "Approved by the issuer",
      },
    },
    legal: {
      eyebrow: "Legal framework",
      title: "A regulated issuance,",
      titleMuted: "from start to finish.",
      flow: [
        { icon: Building2, title: "Your company", body: "Issues the securities" },
        { icon: ShieldCheck, title: "Authorised entity", body: "Places the issuance" },
        { icon: Landmark, title: "Registrar (ERIR)", body: "Records every holding" },
        { icon: Users, title: "Investors", body: "Subscribe and get paid" },
      ],
      coord: "Ownex coordinates every party",
      items: [
        { icon: Scale, ref: "Law 6/2023, art. 6", body: "Securities are represented through distributed ledger systems, under the Spanish Securities Markets and Investment Services Law." },
        { icon: FileText, ref: "Regulation (EU) 2017/1129", body: "Each issuance is structured within the applicable prospectus exemptions or, where required, with a prospectus approved by the CNMV." },
        { icon: ShieldCheck, ref: "Authorised entities", body: "Placement and registration are carried out by authorised entities. Ownex does not provide investment services or hold client funds." },
      ],
      partnerLabel: "Legal counsel",
      partnerNote: "Reviews every issuance before launch.",
      partnerAlt: "Ramón y Cajal Abogados",
    },
    security: {
      eyebrow: "Security and compliance",
      title: "What your board requires,",
      titleMuted: "covered from day one.",
      badge: "Ownex never holds client funds or keeps the register of holders.",
      badgeSub: "Money and registration always go through authorised entities.",
      items: [
        { icon: UserCheck, ref: "KYC", title: "Every investor identified", body: "Identity and appropriateness checks before subscribing, through the authorised entity." },
        { icon: ShieldCheck, ref: "Law 10/2010", title: "Anti-money laundering", body: "Source-of-funds checks for every investor, under the Spanish anti-money laundering law." },
        { icon: Lock, ref: "GDPR", title: "Data protection", body: "Investor data processed under Regulation (EU) 2016/679 and Spanish Organic Law 3/2018." },
        { icon: Banknote, ref: "Payment institution", title: "Segregated funds", body: "Subscriptions and payments go through an authorised payment institution, never through Ownex accounts." },
        { icon: Landmark, ref: "ERIR", title: "Independent register", body: "Holdings are recorded with an authorised registration entity, not with Ownex." },
        { icon: History, ref: "Traceability", title: "Full audit trail", body: "Every subscription, payment and transfer is recorded with date and time, ready for audit." },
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

/* Paleta de la vertical: azul tinta y azul acero. */
const NAVY = "#0B1F3A";
const ACCENT = "#3A6EA5";
const BAR = "linear-gradient(90deg,#9BB8D8,#3A6EA5)";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return reduced;
}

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

function WindowBar({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-[#E9EDF2] px-5 py-3">
      <span className="flex gap-[6px]" aria-hidden="true">
        <span className="h-[10px] w-[10px] rounded-full bg-[#E2E7EE]" />
        <span className="h-[10px] w-[10px] rounded-full bg-[#E2E7EE]" />
        <span className="h-[10px] w-[10px] rounded-full bg-[#E2E7EE]" />
      </span>
      <span className="truncate rounded-md bg-[#F2F4F7] px-3 py-1 text-[12px] text-[#5F6B7A]">{url}</span>
    </div>
  );
}

function IssuancePanel({ t }: { t: Copy["panel"] }) {
  return (
    <div className="inst-panel overflow-hidden rounded-2xl bg-white">
      <WindowBar url={t.url} />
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
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E7EDF4] px-3 py-1 text-[12px] font-medium text-[#2C5784]">
            <span className="how-live h-[6px] w-[6px] rounded-full bg-[#3A6EA5]" />
            {t.status}
          </span>
        </div>
        <div className="inst-navy mt-5 rounded-xl p-5 text-white sm:p-6">
          <p className="text-[12px] uppercase tracking-[0.14em] text-white/55">{t.raisedLabel}</p>
          <p className="mt-2 text-[30px] font-medium tracking-tight tabular sm:text-[36px]">{t.raised}</p>
          <div className="mt-5 h-[6px] overflow-hidden rounded-full bg-white/10">
            <span className="inst-bar block h-full rounded-full" style={{ width: "78%", background: BAR }} />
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
      <div className="relative aspect-[16/9] overflow-hidden bg-[#26364D]">
        <Photo src={p.photo} />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/15 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[12px] font-medium text-[#0B1F3A] backdrop-blur">
          {p.instrument}
        </span>
        <div className="absolute bottom-4 left-4 right-4 text-white sm:left-5">
          <p className="text-[20px] font-medium tracking-tight sm:text-[22px]">{p.name}</p>
          <p className="mt-1 flex items-center gap-[6px] text-[13px] text-white/80">
            <MapPin aria-hidden="true" size={13} />
            {p.place} · {p.type}
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#7D8794]">{t.raisedLabel}</p>
            <p className="mt-1 text-[22px] font-medium tracking-tight text-[#0B1F3A] tabular">{p.raised}</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#7D8794]">{t.targetLabel}</p>
            <p className="mt-1 text-[14px] font-medium text-[#3B4656] tabular">{p.target}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div className="h-[6px] flex-1 overflow-hidden rounded-full bg-[#E9EDF2]">
            <span className="inst-bar block h-full rounded-full" style={{ width: `${p.share}%`, background: BAR }} />
          </div>
          <span className="text-[13px] font-semibold text-[#0B1F3A] tabular">{p.share}{"\u00a0"}%</span>
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-[#E9EDF2] pt-4">
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#7D8794]">{f.label}</dt>
              <dd className="mt-1 text-[14px] font-semibold text-[#0B1F3A] tabular">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

/* ── Como funciona: pasos interactivos con una linea de tiempo de 12 semanas ── */
function HowSteps({ t }: { t: Copy["how"] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (!auto || reduced) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % t.steps.length), 4500);
    return () => window.clearInterval(id);
  }, [auto, reduced, t.steps.length]);
  const step = t.steps[active];
  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  return (
    <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
      <div className="grid content-start gap-2" role="tablist" aria-label={t.eyebrow}>
        {t.steps.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => pick(i)}
              className={`flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left transition-colors ${on ? "bg-[#0B1F3A] text-white" : "bg-white text-[#0B1F3A] shadow-[inset_0_0_0_1px_#E2E7EE] hover:bg-[#F2F4F7]"}`}
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold tabular ${on ? "bg-[#3A6EA5] text-white" : "bg-[#E7EDF4] text-[#2C5784]"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1">
                <span className="block text-[16px] font-semibold">{s.title}</span>
                <span className={`block text-[13px] ${on ? "text-white/65" : "text-[#7D8794]"}`}>{s.when}</span>
              </span>
              {on && auto && !reduced && (
                <span aria-hidden="true" className="relative h-[3px] w-12 overflow-hidden rounded-full bg-white/15">
                  <span key={active} className="inst-step-timer absolute inset-y-0 left-0 rounded-full bg-[#9BB8D8]" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="inst-card relative overflow-hidden rounded-2xl bg-white p-6 sm:p-8" role="tabpanel">
        <div key={active} className="inst-fade">
          <p className="text-[13px] font-semibold text-[#3A6EA5] tabular">
            {String(active + 1).padStart(2, "0")} · {step.when}
          </p>
          <h3 className="mt-2 text-[26px] font-medium tracking-tight text-[#0B1F3A] sm:text-[30px]">{step.title}</h3>
          <p className="mt-3 max-w-[480px] text-[15px] leading-relaxed text-[#5F6B7A]">{step.body}</p>
          <ul className="mt-6 grid gap-3">
            {step.deliverables.map((d) => (
              <li key={d} className="flex items-center gap-3 text-[15px] text-[#0B1F3A]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E7EDF4] text-[#2C5784]">
                  <Check aria-hidden="true" size={14} strokeWidth={2.5} />
                </span>
                {d}
              </li>
            ))}
          </ul>
        </div>
        {/* Linea de tiempo: 12 semanas, con el tramo del paso activo resaltado */}
        <div className="mt-8 border-t border-[#E9EDF2] pt-5" aria-hidden="true">
          <p className="mb-3 text-[11px] uppercase tracking-[0.12em] text-[#7D8794]">{t.weeksLabel}</p>
          <div className="grid grid-cols-12 gap-1">
            {Array.from({ length: 12 }, (_, w) => {
              const n = w + 1;
              const inStep = n >= step.range[0] && n <= step.range[1];
              const done = n < step.range[0];
              return (
                <span key={n} className="flex flex-col items-center gap-[6px]">
                  <span className="h-2 w-full rounded-full transition-colors duration-500" style={{ background: inStep ? ACCENT : done ? "#9BB8D8" : "#E9EDF2" }} />
                  <span className={`text-[10px] tabular ${inStep ? "font-semibold text-[#0B1F3A]" : "text-[#9AA3AF]"}`}>{n}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── La plataforma: pestañas con una vista del panel del emisor ── */
function PlatformDemo({ t }: { t: Copy["platform"] }) {
  const [tab, setTab] = useState(t.tabs[0].key);
  return (
    <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-6">
      <div className="grid content-start gap-2" role="tablist" aria-label={t.eyebrow}>
        {t.tabs.map((it) => {
          const Icon = it.icon;
          const on = it.key === tab;
          return (
            <button
              key={it.key}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(it.key)}
              className={`flex w-full gap-4 rounded-2xl px-5 py-4 text-left transition-all ${on ? "bg-white shadow-[inset_0_0_0_1.5px_#3A6EA5,0_12px_30px_-18px_rgb(11_31_58_/_35%)]" : "hover:bg-white/70"}`}
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${on ? "bg-[#0B1F3A] text-white" : "bg-[#E7EDF4] text-[#2C5784]"}`}>
                <Icon aria-hidden="true" size={18} strokeWidth={1.75} />
              </span>
              <span>
                <span className="block text-[15px] font-semibold text-[#0B1F3A]">{it.title}</span>
                <span className="mt-[2px] block text-[14px] leading-relaxed text-[#5F6B7A]">{it.body}</span>
              </span>
            </button>
          );
        })}
        <ul className="mt-3 flex flex-wrap gap-2 px-1">
          {t.extra.map((e) => {
            const Icon = e.icon;
            return (
              <li key={e.label} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-[6px] text-[13px] text-[#2C5784] shadow-[inset_0_0_0_1px_#E2E7EE]">
                <Icon aria-hidden="true" size={14} />
                {e.label}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="inst-panel overflow-hidden rounded-2xl bg-white" role="tabpanel">
        <WindowBar url={t.url} />
        <div key={tab} className="inst-fade min-h-[340px] p-5 sm:p-6">
          {tab === "register" && (
            <div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-left text-[13px]">
                  <thead>
                    <tr className="text-[11px] uppercase tracking-[0.1em] text-[#7D8794]">
                      {t.register.cols.map((c, i) => (
                        <th key={c} className={`pb-3 font-medium ${i > 0 ? "text-right" : ""}`}>
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.register.rows.map((r) => (
                      <tr key={r[0]} className="border-t border-[#E9EDF2]">
                        <td className="py-3">
                          <span className="flex items-center gap-2 font-medium text-[#0B1F3A]">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E7EDF4] text-[11px] font-semibold text-[#2C5784]">{r[0].slice(-2)}</span>
                            {r[0]}
                          </span>
                        </td>
                        <td className="py-3 text-right tabular text-[#3B4656]">{r[1]}</td>
                        <td className="py-3 text-right font-medium tabular text-[#0B1F3A]">{r[2]}</td>
                        <td className="py-3 text-right tabular text-[#7D8794]">{r[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 flex items-center gap-2 rounded-lg bg-[#F2F4F7] px-4 py-3 text-[13px] text-[#2C5784]">
                <ShieldCheck aria-hidden="true" size={15} />
                {t.register.foot}
              </p>
            </div>
          )}
          {tab === "payments" && (
            <div>
              <div className="inst-navy rounded-xl p-5 text-white">
                <p className="text-[12px] uppercase tracking-[0.14em] text-white/55">{t.payments.nextLabel}</p>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <p className="text-[28px] font-medium tracking-tight tabular">{t.payments.amount}</p>
                  <p className="text-right text-[13px] text-white/70 tabular">
                    {t.payments.next}
                    <br />
                    {t.payments.holders}
                  </p>
                </div>
              </div>
              <ul className="mt-4 grid gap-2">
                {t.payments.history.map((h) => (
                  <li key={h[0]} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 rounded-lg border border-[#E9EDF2] px-4 py-3 text-[13px] sm:grid-cols-[1fr_1fr_auto_auto]">
                    <span className="font-medium text-[#0B1F3A]">{h[0]}</span>
                    <span className="hidden tabular text-[#7D8794] sm:inline">{h[1]}</span>
                    <span className="tabular font-medium text-[#0B1F3A]">{h[2]}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E7EDF4] px-2 py-[2px] text-[12px] font-medium text-[#2C5784]">
                      <CheckCircle2 aria-hidden="true" size={12} />
                      {t.payments.paid}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {tab === "docs" && (
            <ul className="grid gap-2">
              {t.docs.items.map((d) => (
                <li key={d} className="flex items-center gap-3 rounded-lg border border-[#E9EDF2] px-4 py-4 text-[14px]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E7EDF4] text-[#2C5784]">
                    <FileText aria-hidden="true" size={17} />
                  </span>
                  <span className="flex-1 font-medium text-[#0B1F3A]">{d}</span>
                  <span className="text-[12px] text-[#7D8794]">PDF</span>
                  <Download aria-hidden="true" size={16} className="text-[#3A6EA5]" />
                </li>
              ))}
            </ul>
          )}
          {tab === "comms" && (
            <div className="rounded-xl border border-[#E9EDF2]">
              <div className="border-b border-[#E9EDF2] px-5 py-4">
                <p className="text-[15px] font-semibold text-[#0B1F3A]">{t.comms.subject}</p>
              </div>
              <p className="px-5 py-5 text-[14px] leading-relaxed text-[#3B4656]">{t.comms.body}</p>
              <div className="flex flex-wrap items-center gap-2 border-t border-[#E9EDF2] px-5 py-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E7EDF4] px-3 py-1 text-[12px] font-medium text-[#2C5784]">
                  <Users aria-hidden="true" size={13} />
                  {t.comms.sent}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F4F7] px-3 py-1 text-[12px] font-medium text-[#3B4656]">
                  <CheckCircle2 aria-hidden="true" size={13} />
                  {t.comms.approved}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function WhoCard({ it, delay }: { it: Copy["who"]["items"][number]; delay: number }) {
  const Icon = it.icon as LucideIcon;
  return (
    <Reveal as="li" delay={delay} className="inst-card group flex flex-col overflow-hidden rounded-2xl bg-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#26364D]">
        <Photo src={it.photo} />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/55 to-transparent" />
        <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0B1F3A] shadow-md">
          <Icon aria-hidden="true" size={18} strokeWidth={1.75} />
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-[16px] font-semibold text-[#0B1F3A]">{it.title}</h3>
        <p className="mt-[6px] text-[14px] leading-relaxed text-[#5F6B7A]">{it.body}</p>
      </div>
    </Reveal>
  );
}

/* Boton de contacto flotante: siempre a mano, abre la ventana de contacto. */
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

          <ul className="mt-14 grid gap-3 sm:mt-16 md:grid-cols-3">
            {t.instruments.map((it, i) => {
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

      {/* Para quien, con foto */}
      <section className="py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.who.eyebrow} title={t.who.title} muted={t.who.titleMuted} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.who.items.map((it, i) => (
              <WhoCard key={it.title} it={it} delay={i * 60} />
            ))}
          </ul>
        </div>
      </section>

      {/* Proyectos ilustrativos */}
      <section id="inst-projects" className="inst-navy py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.projects.eyebrow} title={t.projects.title} muted={t.projects.titleMuted} dark />
          <ul className="grid gap-4 md:grid-cols-2">
            {t.projects.items.map((p, i) => (
              <ProjectCard key={p.name} p={p} t={t.projects} delay={(i % 2) * 100} />
            ))}
          </ul>
          <p className="mt-5 text-[13px] text-white/45">{t.projects.note}</p>
        </div>
      </section>

      {/* Como funciona, interactivo */}
      <section className="py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.how.eyebrow} title={t.how.title} muted={t.how.titleMuted} />
          <Reveal>
            <HowSteps t={t.how} />
          </Reveal>
          <Reveal as="p" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E7EDF4] px-4 py-2 text-[14px] text-[#2C5784]">
            <Clock aria-hidden="true" size={15} />
            {t.how.pill}
          </Reveal>
        </div>
      </section>

      {/* La plataforma, con vista del panel */}
      <section className="inst-stone py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.platform.eyebrow} title={t.platform.title} muted={t.platform.titleMuted} />
          <Reveal>
            <PlatformDemo t={t.platform} />
          </Reveal>
        </div>
      </section>

      {/* Marco legal: el circuito regulado, las normas y el despacho */}
      <section className="py-16 sm:py-20">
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

          <ul className="mt-4 grid gap-4 md:grid-cols-3">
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

          <Reveal className="mt-4 flex flex-col items-center gap-4 rounded-2xl bg-[#F2F4F7] px-6 py-5 sm:flex-row sm:justify-between">
            <div className="text-center sm:text-left">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2C5784]">{t.legal.partnerLabel}</p>
              <p className="mt-1 text-[14px] text-[#475263]">{t.legal.partnerNote}</p>
            </div>
            <img src="/partners/ramon-y-cajal.png" alt={t.legal.partnerAlt} width={720} height={600} loading="lazy" className="h-16 w-auto opacity-90 mix-blend-multiply" />
          </Reveal>
        </div>
      </section>

      {/* Seguridad y cumplimiento (23/12/2026) */}
      <section className="inst-stone py-16 sm:py-20">
        <div className="shell">
          <Heading eyebrow={t.security.eyebrow} title={t.security.title} muted={t.security.titleMuted} />
          <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-6">
            <Reveal className="inst-navy relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 text-white sm:p-9">
              <div aria-hidden="true" className="relative mx-auto my-4 flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
                <span className="inst-ring absolute inset-0 rounded-full border border-white/10" />
                <span className="inst-ring absolute inset-5 rounded-full border border-white/15 [animation-delay:0.6s]" />
                <span className="inst-ring absolute inset-10 rounded-full border border-[#9BB8D8]/40 [animation-delay:1.2s]" />
                <span className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-[#0B1F3A] shadow-xl">
                  <ShieldCheck size={36} strokeWidth={1.6} />
                </span>
              </div>
              <div>
                <p className="text-[20px] font-medium leading-snug tracking-tight sm:text-[22px]">{t.security.badge}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/65">{t.security.badgeSub}</p>
              </div>
            </Reveal>
            <ul className="grid gap-3 sm:grid-cols-2">
              {t.security.items.map((it, i) => {
                const Icon = it.icon;
                return (
                  <Reveal as="li" key={it.title} delay={(i % 2) * 60} className="inst-card rounded-2xl bg-white p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7EDF4] text-[#2C5784]">
                        <Icon aria-hidden="true" size={18} strokeWidth={1.75} />
                      </span>
                      <span className="rounded-full bg-[#F2F4F7] px-3 py-1 text-[11px] font-semibold text-[#2C5784]">{it.ref}</span>
                    </div>
                    <h3 className="mt-4 text-[16px] font-semibold text-[#0B1F3A]">{it.title}</h3>
                    <p className="mt-[6px] text-[14px] leading-relaxed text-[#5F6B7A]">{it.body}</p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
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
