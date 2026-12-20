import { ArrowRight, BadgeCheck, Landmark, Scale, ScrollText, type LucideIcon } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { useCopy } from "../i18n/locale";

/**
 * FRANJA LEGAL BAJO LA PORTADA - WEB NUEVA, 13/12/2026.
 *
 * Lo segundo que ve el visitante, a peticion de Fernando: que esto es legal, que
 * esta regulado y que Ownex le acompana en todo el proceso legal. Que nadie
 * piense "esto es nuevo y no se puede hacer".
 *
 * Reglas:
 * - Lo regulado es la EMISION (Ley 6/2023), no Ownex. Ownex no presta servicios
 *   de inversion; el aviso sigue en la portada.
 * - La ESI y la ERIR se describen por su funcion, SIN nombre ni logo: los socios
 *   no quieren revelarlas de primeras. El unico logo es el de Ramon y Cajal
 *   Abogados, que ha dado su permiso.
 */

const ICONS: LucideIcon[] = [Landmark, BadgeCheck, ScrollText, Scale];

const COPY = {
  es: {
    eyebrow: "Infraestructura regulada",
    title: "Un marco legal consolidado.",
    titleMuted: "Un proceso coordinado de principio a fin.",
    lede: "Desde 2023, la ley española permite realizar emisiones en tecnología de registros distribuidos para alcanzar a miles de inversores con plena validez legal.",
    items: [
      { title: "Ley\u00a06/2023 (LMVSI)", body: "Permite representar valores negociables, como acciones u obligaciones, mediante sistemas basados en tecnología de registros distribuidos (art.\u00a06)." },
      { title: "Entidad autorizada", body: "Una empresa de servicios de inversión autorizada y supervisada por la CNMV interviene en cada emisión." },
      { title: "Registro en la ERIR", body: "La entidad responsable de la administración de la inscripción y registro (ERIR), designada en el documento de la emisión, inscribe los valores a nombre de cada titular (arts.\u00a08 y\u00a010)." },
      { title: "Validación jurídica", body: "Un despacho especializado revisa cada emisión antes de su lanzamiento." },
    ],
    partner: "Partner jurídico",
    partnerAlt: "Ramón y Cajal Abogados",
    link: "Cómo funciona la estructura jurídica",
  },
  en: {
    eyebrow: "Regulated infrastructure",
    title: "An established legal framework.",
    titleMuted: "A process coordinated from start to finish.",
    lede: "Since 2023, Spanish law has allowed issuances on distributed ledger technology that reach thousands of investors with full legal validity.",
    items: [
      { title: "Law\u00a06/2023 (LMVSI)", body: "It allows transferable securities, such as shares or bonds, to be represented through systems based on distributed ledger technology (art.\u00a06)." },
      { title: "Authorised firm", body: "An investment firm authorised and supervised by the CNMV takes part in every issuance." },
      { title: "Registration with the ERIR", body: "The entity responsible for administering the registration of the securities (ERIR), appointed in the issuance document, records them in each holder's name (arts.\u00a08 and\u00a010)." },
      { title: "Legal review", body: "A specialist law firm reviews every issuance before it launches." },
    ],
    partner: "Legal partner",
    partnerAlt: "Ramón y Cajal Abogados",
    link: "How the legal structure works",
  },
};

export function LegalStrip() {
  const t = useCopy(COPY);
  return (
    <section id="legal-strip" aria-labelledby="legal-strip-title" className="section-padding bg-background theme-light-alt">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="flex flex-col">
            <Reveal as="p" className="rule-grow label-caps mb-4 sm:mb-5">
              {t.eyebrow}
            </Reveal>
            <Reveal
              as="h2"
              id="legal-strip-title"
              delay={60}
              className="text-rise display-section mb-5 text-[32px] text-foreground sm:text-display"
            >
              {t.title} <span className="text-text-tertiary">{t.titleMuted}</span>
            </Reveal>
            <Reveal as="p" delay={120} className="max-w-reading text-body-lg text-text-secondary">
              {t.lede}
            </Reveal>

            <Reveal delay={180} className="mt-8 flex items-center gap-5 border-t border-border pt-6 lg:mt-auto">
              <span className="label-caps shrink-0">{t.partner}</span>
              <img
                src="/partners/ramon-y-cajal.png"
                alt={t.partnerAlt}
                width={720}
                height={600}
                loading="lazy"
                className="h-20 w-auto opacity-90 sm:h-24"
              />
            </Reveal>
          </div>

          <div className="flex flex-col">
            <ul className="stagger-children grid grid-cols-2 gap-2 sm:gap-3">
              {t.items.map((item, i) => {
                const Icon = ICONS[i];
                return (
                  <Reveal as="li" key={item.title} delay={100 + i * 70} className="glass-card glass-card-hover flex flex-col p-4 sm:p-6">
                    <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-md bg-accent-soft sm:mb-5 sm:h-10 sm:w-10">
                      <Icon aria-hidden="true" size={19} className="text-on-accent-soft" />
                    </span>
                    <h3 className="mb-1 text-label text-foreground sm:mb-2 sm:text-title">{item.title}</h3>
                    <p className="text-caption text-text-secondary sm:text-body">{item.body}</p>
                  </Reveal>
                );
              })}
            </ul>
            <Reveal delay={400} className="mt-5">
              <a
                href="#legal"
                className="group inline-flex min-h-touch items-center gap-2 text-label text-accent-ink"
              >
                {t.link}
                <ArrowRight aria-hidden="true" size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
