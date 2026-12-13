import { useEffect, useId, useMemo, useState, type ChangeEvent } from "react";
import { CalendarDays, Check, FileText, Gift, Mail, Percent, RotateCcw, Ticket, Upload, Zap, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { ButtonLink } from "./ui/Button";
import { BrowserFrame } from "./ProductMockups";
import { useCopy } from "../i18n/locale";

/**
 * "Diseña tu portal" - BORRADOR 09/12/2026 (rama `borrador`).
 *
 * La demo interactiva: el visitante escribe el nombre de su marca, elige un color,
 * sube su logo y marca las ventajas que daria a sus socios, y ve al momento el
 * portal del inversor con su branding.
 *
 * Por que esta seccion: comunica la propuesta de valor (infraestructura con TU
 * marca) sin una sola cifra de captacion. El portal enseña acciones, nivel,
 * ventajas, documentos y la junta; nunca euros recaudados ni rentabilidades.
 *
 * El logo NO sale del navegador: se lee con `URL.createObjectURL` y se libera al
 * cambiarlo o al desmontar. No hay subida, ni analitica con el nombre escrito.
 */

type BenefitId = "discount" | "early" | "shipping" | "event" | "product";

const BENEFIT_ICONS: Record<BenefitId, LucideIcon> = {
  discount: Percent,
  early: Zap,
  shipping: Truck,
  event: Ticket,
  product: Gift,
};

const SWATCHES = ["#0E0F0C", "#1D4ED8", "#047857", "#B4232A", "#C2410C", "#6D28D9"];

const COPY = {
  es: {
    eyebrow: "Tu portal",
    title: "Tu marca. Tus socios. Tu portal.",
    body: "Así verían tus inversores su portal. Escribe tu marca, elige tu color y prueba.",
    nameLabel: "Nombre de tu marca",
    namePlaceholder: "Tu marca",
    defaultName: "Tu marca",
    colorLabel: "Color de marca",
    customColor: "Otro color",
    logoLabel: "Logo",
    logoButton: "Subir logo",
    logoChange: "Cambiar logo",
    logoNote: "Tu logo no sale de tu navegador.",
    benefitsLabel: "Ventajas para tus socios",
    benefits: {
      discount: "Descuento permanente",
      early: "Acceso anticipado",
      shipping: "Envío prioritario",
      event: "Evento anual de socios",
      product: "Edición exclusiva",
    } as Record<BenefitId, string>,
    benefitsDetail: {
      discount: "15\u00A0% en todas tus compras",
      early: "48 h antes que nadie",
      shipping: "Tus pedidos, los primeros",
      event: "Invitación personal",
      product: "Solo para socios",
    } as Record<BenefitId, string>,
    reset: "Restablecer",
    cta: "Quiero mi portal",
    ctaNote: "Un portal a medida, con la imagen de tu marca, alojado en la plataforma de Ownex.",
    // Contenido del portal de ejemplo.
    navHome: "Inicio",
    navBenefits: "Ventajas",
    navDocs: "Documentos",
    greeting: "Hola, Daniel",
    memberOf: (brand: string) => `Eres socio de ${brand}.`,
    tier: "Socio",
    myShares: "Mis acciones",
    sharesValue: "40",
    sharesNote: "Registradas a tu nombre",
    meeting: "Próxima junta",
    meetingValue: "Convocatoria disponible",
    meetingNote: "Vota desde aquí",
    yourBenefits: "Tus ventajas",
    noBenefits: "Elige al menos una ventaja.",
    message: (brand: string) => `Nuevo mensaje del equipo de ${brand}`,
    docs: "Informe anual y certificado de titularidad",
    previewLabel: "Vista previa del portal de socio",
  },
  en: {
    eyebrow: "Your portal",
    title: "Your brand. Your members. Your portal.",
    body: "This is how your investors would see their portal. Type your brand, pick your colour and try it.",
    nameLabel: "Your brand name",
    namePlaceholder: "Your brand",
    defaultName: "Your brand",
    colorLabel: "Brand colour",
    customColor: "Another colour",
    logoLabel: "Logo",
    logoButton: "Upload logo",
    logoChange: "Change logo",
    logoNote: "Your logo never leaves your browser.",
    benefitsLabel: "Benefits for your members",
    benefits: {
      discount: "Permanent discount",
      early: "Early access",
      shipping: "Priority shipping",
      event: "Annual members' event",
      product: "Exclusive edition",
    } as Record<BenefitId, string>,
    benefitsDetail: {
      discount: "15% on every purchase",
      early: "48 h before anyone else",
      shipping: "Your orders go first",
      event: "Personal invitation",
      product: "Members only",
    } as Record<BenefitId, string>,
    reset: "Reset",
    cta: "I want my portal",
    ctaNote: "A bespoke portal, with your brand's look and feel, hosted on the Ownex platform.",
    navHome: "Home",
    navBenefits: "Benefits",
    navDocs: "Documents",
    greeting: "Hi, Daniel",
    memberOf: (brand: string) => `You are a member of ${brand}.`,
    tier: "Shareholder",
    myShares: "My shares",
    sharesValue: "40",
    sharesNote: "Recorded in your name",
    meeting: "Next meeting",
    meetingValue: "Notice available",
    meetingNote: "Vote from here",
    yourBenefits: "Your benefits",
    noBenefits: "Pick at least one benefit.",
    message: (brand: string) => `New message from the ${brand} team`,
    docs: "Annual report and certificate of ownership",
    previewLabel: "Member portal preview",
  },
};

const BENEFIT_ORDER: BenefitId[] = ["discount", "early", "shipping", "event", "product"];
const DEFAULT_COLOR = "#047857";
const DEFAULT_BENEFITS: BenefitId[] = ["discount", "early", "shipping"];

/** Tinta legible sobre el color elegido: blanco o casi negro segun su luminancia. */
function inkOn(hex: string): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return "#FFFFFF";
  const n = parseInt(m[1], 16);
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const lum = 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
  // Umbral en el punto donde blanco y negro dan el mismo contraste.
  return lum > 0.179 ? "#0E0F0C" : "#FFFFFF";
}

function slugOf(name: string, fallback: string): string {
  const slug = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
  return slug || fallback;
}

export function PortalBuilder() {
  const t = useCopy(COPY);
  const ids = useId();
  const [name, setName] = useState("");
  const [color, setColor] = useState(DEFAULT_COLOR);
  const [logo, setLogo] = useState<string | null>(null);
  const [benefits, setBenefits] = useState<BenefitId[]>(DEFAULT_BENEFITS);

  // Libera la URL del logo anterior al cambiarlo y al salir.
  useEffect(() => {
    return () => {
      if (logo) URL.revokeObjectURL(logo);
    };
  }, [logo]);

  const brand = name.trim() || t.defaultName;
  const ink = useMemo(() => inkOn(color), [color]);
  const domain = `${slugOf(name, slugOf(t.defaultName, "marca"))}.ownex.co`;

  const onLogo = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    setLogo(URL.createObjectURL(file));
    event.target.value = "";
  };

  const toggleBenefit = (id: BenefitId) =>
    setBenefits((current) =>
      current.includes(id) ? current.filter((b) => b !== id) : BENEFIT_ORDER.filter((b) => b === id || current.includes(b)),
    );

  const reset = () => {
    setName("");
    setColor(DEFAULT_COLOR);
    setLogo(null);
    setBenefits(DEFAULT_BENEFITS);
  };

  const isCustom = !SWATCHES.includes(color.toUpperCase()) && color.toUpperCase() !== DEFAULT_COLOR;

  return (
    <section id="portal" aria-labelledby="portal-title" className="section-padding bg-background theme-light">
      <div className="shell">
        <div className="mx-auto mb-10 max-w-[760px] text-center sm:mb-14">
          <Reveal as="p" className="label-caps mb-4 sm:mb-5">
            {t.eyebrow}
          </Reveal>
          <Reveal
            as="h2"
            id="portal-title"
            delay={60}
            className="display-section mb-4 text-[32px] text-foreground sm:mb-6 sm:text-display md:text-display-lg"
          >
            {t.title}
          </Reveal>
          <Reveal as="p" delay={120} className="mx-auto max-w-reading text-body text-text-secondary sm:text-body-lg">
            {t.body}
          </Reveal>
        </div>

        <Reveal className="grid items-start gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-12">
          {/* ── Controles ─────────────────────────────────────────── */}
          <form
            className="glass-card order-2 flex flex-col gap-6 p-5 sm:p-6 lg:order-none"
            onSubmit={(e) => e.preventDefault()}
            aria-describedby={`${ids}-note`}
          >
            <div>
              <label htmlFor={`${ids}-name`} className="mb-2 block text-label text-foreground">
                {t.nameLabel}
              </label>
              <input
                id={`${ids}-name`}
                type="text"
                value={name}
                maxLength={24}
                autoComplete="organization"
                placeholder={t.namePlaceholder}
                onChange={(e) => setName(e.target.value)}
                className="min-h-touch w-full rounded-md border border-border bg-background px-4 text-body text-foreground outline-none transition-colors placeholder:text-text-tertiary focus-visible:border-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-400/30"
              />
            </div>

            <fieldset>
              <legend className="mb-2 text-label text-foreground">{t.colorLabel}</legend>
              <div className="flex flex-wrap items-center gap-2">
                {[DEFAULT_COLOR, ...SWATCHES.filter((s) => s !== DEFAULT_COLOR)].map((swatch) => {
                  const selected = color.toUpperCase() === swatch;
                  return (
                    <button
                      key={swatch}
                      type="button"
                      aria-label={swatch}
                      aria-pressed={selected}
                      onClick={() => setColor(swatch)}
                      className={`flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 motion-reduce:transition-none ${
                        selected ? "ring-2 ring-foreground ring-offset-2 ring-offset-card" : ""
                      }`}
                      style={{ backgroundColor: swatch }}
                    >
                      {selected && <Check aria-hidden="true" className="h-4 w-4" style={{ color: inkOn(swatch) }} />}
                    </button>
                  );
                })}
                <label
                  className={`relative flex h-11 cursor-pointer items-center gap-2 rounded-full border border-border px-4 text-label text-text-secondary hover:text-foreground ${
                    isCustom ? "ring-2 ring-foreground ring-offset-2 ring-offset-card" : ""
                  }`}
                >
                  <span aria-hidden="true" className="h-4 w-4 rounded-full border border-border" style={{ backgroundColor: color }} />
                  {t.customColor}
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value.toUpperCase())}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </label>
              </div>
            </fieldset>

            <div>
              <p className="mb-2 text-label text-foreground">{t.logoLabel}</p>
              <label className="inline-flex min-h-touch cursor-pointer items-center gap-2 rounded-md border border-border px-4 text-label text-foreground transition-colors hover:border-emerald-400/40 focus-within:ring-2 focus-within:ring-emerald-400/30">
                <Upload aria-hidden="true" className="h-4 w-4" />
                {logo ? t.logoChange : t.logoButton}
                <input type="file" accept="image/*" onChange={onLogo} className="sr-only" />
              </label>
              <p id={`${ids}-note`} className="mt-2 text-caption text-text-tertiary">
                {t.logoNote}
              </p>
            </div>

            <fieldset>
              <legend className="mb-2 text-label text-foreground">{t.benefitsLabel}</legend>
              <div className="flex flex-wrap gap-2">
                {BENEFIT_ORDER.map((id) => {
                  const on = benefits.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleBenefit(id)}
                      className={`inline-flex min-h-touch items-center gap-2 rounded-full border px-4 text-label transition-colors ${
                        on
                          ? "border-foreground bg-foreground text-background"
                          : "border-border text-text-secondary hover:text-foreground"
                      }`}
                    >
                      {on && <Check aria-hidden="true" className="h-[14px] w-[14px]" />}
                      {t.benefits[id]}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-touch items-center gap-2 text-label text-text-secondary hover:text-foreground"
              >
                <RotateCcw aria-hidden="true" className="h-4 w-4" />
                {t.reset}
              </button>
              <ButtonLink href="#contact" size="md">
                {t.cta}
              </ButtonLink>
            </div>
          </form>

          {/* ── Vista previa (en movil va primero: se ve el resultado antes de tocar nada) ── */}
          <div className="order-1 lg:order-none">
            <p className="sr-only" aria-live="polite">
              {t.previewLabel}: {brand}
            </p>
            <BrowserFrame flush label={domain}>
              <div className="flex items-center justify-between gap-3 border-b border-mockup-line pb-3">
                <div className="flex min-w-0 items-center gap-2">
                  {logo ? (
                    <img src={logo} alt="" className="h-7 w-auto max-w-[96px] shrink-0 object-contain" />
                  ) : (
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] text-[12px] font-semibold transition-colors duration-300"
                      style={{ backgroundColor: color, color: ink }}
                    >
                      {brand.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span className="truncate text-mk-label text-mockup-ink">{brand}</span>
                </div>
                <nav className="hidden items-center gap-4 text-mk-caption text-mockup-muted sm:flex">
                  <span className="font-medium text-mockup-ink">{t.navHome}</span>
                  <span>{t.navBenefits}</span>
                  <span>{t.navDocs}</span>
                </nav>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mockup-raised text-[11px] font-semibold text-mockup-ink">
                  L
                </span>
              </div>

              {/* Bienvenida con el color de la marca */}
              <div
                className="mt-4 flex flex-wrap items-end justify-between gap-3 rounded-md p-5 transition-colors duration-300 sm:p-6"
                style={{ backgroundColor: color, color: ink }}
              >
                <div className="min-w-0">
                  <p className="text-[22px] font-semibold leading-tight tracking-[-0.02em] sm:text-[26px]">{t.greeting}</p>
                  <p className="mt-1 truncate text-[13px] opacity-85">{t.memberOf(brand)}</p>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{ backgroundColor: ink === "#FFFFFF" ? "rgba(255,255,255,0.18)" : "rgba(14,15,12,0.10)" }}
                >
                  {t.tier}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-sm bg-mockup-raised p-3 lg:p-4">
                  <p className="text-mk-micro text-mockup-muted">{t.myShares}</p>
                  <p className="mt-1 text-mk-title tabular text-mockup-ink">{t.sharesValue}</p>
                  <p className="mt-1 text-mk-micro text-mockup-muted">{t.sharesNote}</p>
                </div>
                <div className="rounded-sm bg-mockup-raised p-3 lg:p-4">
                  <p className="flex items-center gap-1 text-mk-micro text-mockup-muted">
                    <CalendarDays aria-hidden="true" className="h-3 w-3" />
                    {t.meeting}
                  </p>
                  <p className="mt-1 text-mk-label text-mockup-ink">{t.meetingValue}</p>
                  <p className="mt-1 text-mk-micro font-semibold" style={{ color: ink === "#FFFFFF" ? color : "#0E0F0C" }}>
                    {t.meetingNote} →
                  </p>
                </div>
              </div>

              <p className="mb-2 mt-4 text-mk-label text-mockup-ink">{t.yourBenefits}</p>
              {benefits.length === 0 ? (
                <p className="rounded-sm border border-dashed border-mockup-line p-4 text-mk-caption text-mockup-muted">
                  {t.noBenefits}
                </p>
              ) : (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {benefits.map((id) => {
                    const Icon = BENEFIT_ICONS[id];
                    return (
                      <li key={id} className="portal-benefit flex items-center gap-3 rounded-sm border border-mockup-line p-3">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300"
                          style={{ backgroundColor: `${color}1F`, color: ink === "#FFFFFF" ? color : "#0E0F0C" }}
                        >
                          <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-mk-label text-mockup-ink">{t.benefits[id]}</span>
                          <span className="block truncate text-mk-micro text-mockup-muted">{t.benefitsDetail[id]}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}

              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3 rounded-sm bg-mockup-raised p-3">
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-mockup-muted" />
                  <span className="truncate text-mk-caption text-mockup-ink">{t.message(brand)}</span>
                  <span className="ml-auto h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: color }} />
                </div>
                <div className="flex items-center gap-3 rounded-sm bg-mockup-raised p-3">
                  <FileText aria-hidden="true" className="h-4 w-4 shrink-0 text-mockup-muted" />
                  <span className="truncate text-mk-caption text-mockup-ink">{t.docs}</span>
                </div>
              </div>
            </BrowserFrame>
            <p className="mt-4 text-center text-caption text-text-tertiary">{t.ctaNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
