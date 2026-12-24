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
    quote: "En Ownex, nuestra misión es ayudar a las empresas a financiar su crecimiento con su comunidad.",
    name: "Jaime Fernández Elegido",
    role: "CEO de Ownex",
    alt: "Jaime Fernández Elegido, CEO de Ownex",
  },
  en: {
    eyebrow: "A word from the founder",
    open: "\u201C",
    close: "\u201D",
    quote: "At Ownex, our mission is to help companies fund their growth with their community.",
    name: "Jaime Fernández Elegido",
    role: "CEO, Ownex",
    alt: "Jaime Fernández Elegido, CEO of Ownex",
  },
};

/* Ownex Institutional (24/12/2026): misma nota, con la frase de financiacion de proyectos.
   Frase dictada por Fernando el 24/12/2026. */
const INST_QUOTE = {
  es: "En Ownex Institutional, ayudamos a empresas a financiar sus proyectos con cientos o miles de inversores dentro de un marco regulado.",
  en: "At Ownex Institutional, we help companies fund their projects with hundreds or thousands of investors within a regulated framework.",
};

export function FounderNote({ institutional = false }: { institutional?: boolean } = {}) {
  const base = useCopy(COPY);
  const instQuote = useCopy(INST_QUOTE);
  const t = institutional ? { ...base, quote: instQuote } : base;
  /* Sin clase theme-*: la regla de secciones claras seguidas quitaria el padding. */
  return (
    <section aria-label={t.eyebrow} className="founder-note bg-background pb-14 sm:pb-20">
      <div className="shell">
        {/* Frase arriba; debajo, la foto con el nombre y el cargo al lado. */}
        <Reveal
          as="figure"
          className="mx-auto flex max-w-[640px] flex-col items-center border-t border-border pt-10 text-center sm:pt-12"
        >
          <blockquote className="text-balance text-[18px] leading-relaxed text-foreground sm:text-[20px]">
            {t.open}{t.quote}{t.close}
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-4 text-left">
            {PHOTO ? (
              <img
                src={PHOTO}
                alt={t.alt}
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
                className="h-20 w-20 shrink-0 rounded-full object-cover shadow-lg ring-4 ring-white sm:h-24 sm:w-24"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-[20px] font-semibold text-white sm:h-24 sm:w-24"
                style={{ background: "linear-gradient(135deg, #047857, #064E3B)" }}
              >
                JF
              </span>
            )}
            <span className="flex flex-col">
              <span className="text-body font-semibold text-foreground">{t.name}</span>
              <span className="text-caption text-text-tertiary">{t.role}</span>
            </span>
          </figcaption>
        </Reveal>
      </div>
    </section>
  );
}
