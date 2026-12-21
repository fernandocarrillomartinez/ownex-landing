import { Quote } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { useCopy } from "../i18n/locale";

/**
 * Mensaje del fundador (21/12/2026). Mini-seccion discreta antes de "Hablemos":
 * una frase, la foto y el cargo de Jaime. Aporta la parte humana sin convertirse
 * en una seccion de equipo.
 *
 * PHOTO: ruta en /public. Mientras sea null se muestran las iniciales.
 */
const PHOTO: string | null = null;

const COPY = {
  es: {
    eyebrow: "Mensaje del fundador",
    quote: "En Ownex trabajamos para ayudar a las empresas a financiar su crecimiento con su comunidad.",
    name: "Jaime Fernández Elegido",
    role: "CEO de Ownex",
    alt: "Jaime Fernández Elegido, CEO de Ownex",
  },
  en: {
    eyebrow: "A word from the founder",
    quote: "At Ownex, we work to help companies fund their growth with their community.",
    name: "Jaime Fernández Elegido",
    role: "CEO, Ownex",
    alt: "Jaime Fernández Elegido, CEO of Ownex",
  },
};

export function FounderNote() {
  const t = useCopy(COPY);
  return (
    <section aria-label={t.eyebrow} className="founder-note theme-light-alt bg-background py-16 sm:py-20">
      <div className="shell">
        <Reveal as="figure" className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <Quote aria-hidden="true" size={28} strokeWidth={1.5} className="mb-6 text-accent-ink" />
          <p className="label-caps mb-5">{t.eyebrow}</p>
          <blockquote className="text-balance text-[24px] font-medium leading-snug tracking-tight text-foreground sm:text-[30px]">
            {t.quote}
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4 text-left">
            {PHOTO ? (
              <img
                src={PHOTO}
                alt={t.alt}
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-white shadow-md"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex h-14 w-14 items-center justify-center rounded-full text-[17px] font-semibold text-white ring-2 ring-white shadow-md"
                style={{ background: "linear-gradient(135deg, #047857, #064E3B)" }}
              >
                JF
              </span>
            )}
            <span className="flex flex-col">
              <span className="text-label font-semibold text-foreground">{t.name}</span>
              <span className="text-caption text-text-tertiary">{t.role}</span>
            </span>
          </figcaption>
        </Reveal>
      </div>
    </section>
  );
}
