import type { LucideIcon } from "lucide-react";
import { ShieldCheck } from "lucide-react";
import { Reveal } from "./ui/Reveal";

/**
 * Apertura de capitulo - WEB NUEVA, 10/12/2026.
 *
 * La pagina se ordena en tres capitulos, cada uno con su ancla en la barra:
 *
 *   01  Propuesta de valor   (#value)  lo abre el propio hero
 *   02  El modelo Ownex      (#model)  lo abre esta pieza
 *   03  Marco legal          (#legal)  lo abre esta pieza
 *
 * Es un corte oscuro a pantalla casi completa, al estilo de una keynote: numero,
 * titular grande, una entradilla y, si hace falta, los pilares del capitulo. El
 * oscuro solo aparece en estas aperturas y en el cierre, asi que funciona como
 * separador de capitulo y no como tema de la pagina (ver `index.css`, "Temas").
 *
 * `trust` es la linea de confianza del capitulo: la seguridad no vive solo en el
 * capitulo 03, se dice tambien en cada apertura.
 */

export type Pillar = { icon: LucideIcon; title: string; body: string; points?: string[] };

export function ChapterIntro({
  id,
  number,
  eyebrow,
  title,
  lede,
  pillars,
  trust,
  tags,
}: {
  id: string;
  number?: string;
  eyebrow: string;
  title: string;
  lede: string;
  pillars?: Pillar[];
  trust?: string;
  tags?: { label: string; items: string[] };
}) {
  return (
    <section
      id={`${id}-intro`}
      aria-labelledby={`${id}-intro-title`}
      className="chapter-intro section-padding spotlight relative overflow-hidden bg-background theme-dark"
    >
      <div aria-hidden="true" className="chapter-glow" />
      <div className="shell relative">
        <Reveal as="p" className="mb-6 flex items-center gap-4 text-micro uppercase text-text-tertiary sm:mb-10">
          {number && (
            <>
              <span className="chapter-number">{number}</span>
              <span className="h-px w-10 bg-border" />
            </>
          )}
          <span className="text-eyebrow">{eyebrow}</span>
        </Reveal>

        <Reveal
          as="h2"
          id={`${id}-intro-title`}
          delay={60}
          className="text-rise display-section mb-6 max-w-[16ch] text-[40px] leading-[1.02] text-foreground sm:mb-8 sm:text-display-lg lg:text-display-xl"
        >
          {title}
        </Reveal>

        <Reveal as="p" delay={120} className="max-w-2xl text-body-lg text-text-secondary">
          {lede}
        </Reveal>

        {tags && (
          <Reveal delay={160}>
            <ul aria-label={tags.label} className="mt-8 flex flex-wrap gap-2">
              {tags.items.map((item) => (
                <li
                  key={item}
                  className="inline-flex rounded-full border border-border px-3 py-1 text-micro uppercase text-text-secondary"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {pillars && (
          <ul className="stagger-children mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 md:gap-6">
            {pillars.map(({ icon: Icon, title: pTitle, body, points }, index) => (
              <Reveal
                as="li"
                key={pTitle}
                delay={160 + index * 80}
                className="glass-card glass-card-hover flex flex-col p-6 sm:p-8"
              >
                <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-md bg-accent-soft">
                  <Icon aria-hidden="true" size={20} className="text-accent-ink" />
                </span>
                <h3 className="mb-3 text-headline text-foreground">{pTitle}</h3>
                <p className="text-body text-text-secondary">{body}</p>
                {points && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {points.map((p) => (
                      <li
                        key={p}
                        className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-caption text-on-accent-soft"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </ul>
        )}

        {trust && (
          <Reveal
            as="p"
            delay={300}
            className="mt-10 flex max-w-3xl items-start gap-3 border-t border-border pt-6 text-body text-text-secondary sm:mt-12"
          >
            <ShieldCheck aria-hidden="true" size={18} className="mt-[3px] shrink-0 text-accent-ink" />
            <span>{trust}</span>
          </Reveal>
        )}
      </div>
    </section>
  );
}
