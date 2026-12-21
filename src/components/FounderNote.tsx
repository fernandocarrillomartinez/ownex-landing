import { Reveal } from "./ui/Reveal";
import { useCopy } from "../i18n/locale";

/**
 * Mensaje del fundador (21/12/2026). Mini-seccion discreta antes de "Hablemos":
 * una frase, la foto y el cargo de Jaime. Aporta la parte humana sin convertirse
 * en una seccion de equipo.
 *
 * PHOTO: ruta en /public. Mientras sea null se muestran las iniciales.
 */
const PHOTO: string | null = "/team/jaime-fernandez.jpg";

const COPY = {
  es: {
    eyebrow: "Mensaje del fundador",
    open: "«",
    close: "»",
    quote: "En Ownex trabajamos para ayudar a las empresas a financiar su crecimiento con su comunidad.",
    name: "Jaime Fernández Elegido",
    role: "CEO de Ownex",
    alt: "Jaime Fernández Elegido, CEO de Ownex",
  },
  en: {
    eyebrow: "A word from the founder",
    open: "\u201C",
    close: "\u201D",
    quote: "At Ownex, we work to help companies fund their growth with their community.",
    name: "Jaime Fernández Elegido",
    role: "CEO, Ownex",
    alt: "Jaime Fernández Elegido, CEO of Ownex",
  },
};

export function FounderNote() {
  const t = useCopy(COPY);
  /* Sin clase theme-*: la regla de secciones claras seguidas quitaria el padding. */
  return (
    <section aria-label={t.eyebrow} className="founder-note bg-background pb-14 sm:pb-20">
      <div className="shell">
        <Reveal
          as="figure"
          className="mx-auto flex max-w-[640px] flex-col items-center gap-6 border-t border-border pt-10 text-center sm:flex-row sm:items-center sm:gap-8 sm:pt-12 sm:text-left"
        >
          {PHOTO ? (
            <img
              src={PHOTO}
              alt={t.alt}
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
              className="h-24 w-24 shrink-0 rounded-full object-cover shadow-lg ring-4 ring-white sm:h-28 sm:w-28"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full text-[22px] font-semibold text-white sm:h-28 sm:w-28"
              style={{ background: "linear-gradient(135deg, #047857, #064E3B)" }}
            >
              JF
            </span>
          )}
          <div>
            <blockquote className="text-balance text-[18px] leading-relaxed text-foreground sm:text-[20px]">
              {t.open}{t.quote}{t.close}
            </blockquote>
            <figcaption className="mt-3 text-caption text-text-tertiary">
              <span className="font-semibold text-foreground">{t.name}</span> · {t.role}
            </figcaption>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
