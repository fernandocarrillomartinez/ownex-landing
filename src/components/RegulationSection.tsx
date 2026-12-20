import { BadgeCheck, BookOpenCheck, Landmark, ShieldCheck, type LucideIcon } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { SwipeRow, SWIPE_ITEM } from "./ui/SwipeRow";
import { useCopy, type Localized } from "../i18n/locale";

/**
 * Marco regulatorio: cuatro garantias, cada una con su como.
 *
 * TERCER ENFOQUE DEL 14/11/2026, y el que queda (decidido con Jaime).
 *
 *   Normas      el original. Tres fichas de leyes: decia bajo que norma se opera, pero
 *               no que gana el fundador con ello.
 *   Diagrama    cinco actores en fila. Exacto, pero contaba el proceso desde dentro y
 *               repetia las fases de "Que es Ownex". A un fundador le transmitia
 *               tramite, no tranquilidad.
 *   Garantias   este. Quien lee es el fundador, el CEO, el director financiero o el
 *               de marketing, y lo que quiere saber es si puede hacerlo sin riesgo
 *               para su negocio y para sus clientes. Cada ficha AFIRMA una garantia
 *               y debajo cuenta COMO se cumple: quien lo hace y bajo que norma. Las
 *               normas y los actores son la prueba, no el titular.
 *
 * DE DONDE SALE CADA "COMO". Del proceso canonico del producto (`src/lib/process.ts`
 * en el repo de la plataforma, verificado contra el BOE el 10/07/2026):
 *
 *   Sin licencia     el emisor emite al amparo de la Ley 6/2023 y designa a la ERIR.
 *                    Las funciones reguladas las prestan entidades autorizadas.
 *   Informacion      la entidad autorizada (ESI o EAF) valida la informacion a
 *                    entregar a los inversores y supervisa la comercializacion
 *                    (art. 36, apartado 1, Ley 6/2023).
 *   Registro         la ERIR, cuya designacion consta en la CNMV, lleva el registro,
 *                    inscribe a cada titular y expide los certificados de
 *                    legitimacion (arts. 8 y 14 Ley 6/2023; RD 814/2023).
 *   Dinero           el inversor se identifica (Ley 10/2010) y paga a la cuenta del
 *                    emisor. Ownex no custodia fondos (DECISIONES, 13/09 y 09/10/2026).
 *
 * Los articulos van sin apartado ("art. 36" y no el apartado primero) porque el
 * guardian de copy trata el punto como un decimal.
 *
 * No se habla de mercado secundario ni de liquidez: sigue abierto con el despacho.
 *
 * En telefono las fichas son una fila deslizable (`SwipeRow`).
 */

const ICONS: LucideIcon[] = [ShieldCheck, BadgeCheck, BookOpenCheck, Landmark];

type Guarantee = { title: string; how: string; ref: string };

const guaranteesCopy: Localized<Guarantee[]> = {
  es: [
    {
      title: "Un marco legal específico",
      how: "La sociedad emite sus valores al amparo de la Ley 6/2023. Cada función regulada la presta una entidad autorizada, y Ownex las coordina.",
      ref: "Ley 6/2023 (LMVSI)",
    },
    {
      title: "Información validada para el inversor",
      how: "Una entidad autorizada, ESI o EAF, valida el Documento de Oferta antes de abrir la ronda y supervisa cómo se comercializa.",
      ref: "Ley 6/2023, art. 36",
    },
    {
      title: "La propiedad de cada inversor consta en un registro",
      how: "La entidad responsable de la administración de la inscripción y registro (ERIR), designada en el documento de la emisión, inscribe los valores a nombre de cada titular y puede expedir su certificado de legitimación.",
      ref: "Ley 6/2023, arts. 8, 10 y 14",
    },
    {
      title: "Los fondos van directos a la emisión",
      how: "Cada inversor verifica su identidad y paga a la cuenta de tu emisión. Ownex no custodia fondos en ningún momento.",
      ref: "Ley 10/2010",
    },
  ],
  en: [
    {
      title: "A dedicated legal framework",
      how: "The company issues its securities under Law 6/2023. Every regulated function is carried out by an authorised entity, and Ownex coordinates them.",
      ref: "Law 6/2023 (LMVSI)",
    },
    {
      title: "Validated information for investors",
      how: "An authorised firm, an ESI or an EAF, validates the Offering Document before the round opens and supervises how it is marketed.",
      ref: "Law 6/2023, art. 36",
    },
    {
      title: "Each investor's ownership is on a register",
      how: "The entity responsible for administering the registration of the securities (ERIR), appointed in the issuance document, records them in each holder's name and can issue their legitimation certificate.",
      ref: "Law 6/2023, arts. 8, 10 and 14",
    },
    {
      title: "Funds go straight to the issuance",
      how: "Each investor verifies their identity and pays into your issuance account. Ownex never holds funds.",
      ref: "Law 10/2010",
    },
  ],
};

const COPY = {
  es: {
    eyebrow: "Estructura jurídica",
    title: "Cada emisión cumple con la normativa española de valores.",
    body: "Quién interviene en cada emisión y bajo qué norma.",
    listLabel: "Garantías de una emisión con Ownex",
    normsLabel: "Normas aplicables",
    norms: ["Ley 6/2023 (LMVSI)", "Real Decreto 814/2023", "Ley 10/2010"],
    receiveEyebrow: "Qué recibe el inversor",
    receiveTitle: "Participaciones reales de tu empresa.",
    receiveBody: "Con los mismos derechos económicos que cualquier socio, inscritas a su nombre en el registro de la ERIR, con su certificado de legitimación. Es una sociedad de las de siempre, con la propiedad digitalizada.",
    receivePoints: ["Derechos económicos plenos", "Inscripción a nombre del titular", "Certificado de legitimación"],
    partner: "Partner jurídico",
    partnerBody: "Valida cada emisión antes de su lanzamiento.",
  },
  en: {
    eyebrow: "Legal structure",
    title: "Every issuance complies with Spanish securities regulation.",
    body: "Who takes part in each issuance, and under which rule.",
    listLabel: "Guarantees of an issuance with Ownex",
    normsLabel: "Applicable rules",
    norms: ["Law 6/2023 (LMVSI)", "Royal Decree 814/2023", "Law 10/2010"],
    receiveEyebrow: "What the investor gets",
    receiveTitle: "Real shares in your company.",
    receiveBody: "With the same economic rights as any other shareholder, recorded in their name in the ERIR's register, with their legitimation certificate. It is a company like any other, with digitised ownership.",
    receivePoints: ["Full economic rights", "Recorded in the holder's name", "Legitimation certificate"],
    partner: "Legal partner",
    partnerBody: "Validates every issuance before it launches.",
  },
};

export function RegulationSection() {
  const t = useCopy(COPY);
  const guarantees = useCopy(guaranteesCopy);

  return (
    <section
      id="regulation"
      aria-labelledby="regulation-title"
      className="section-padding spotlight bg-background theme-light-alt"
    >
      <div className="shell">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <Reveal as="p" className="rule-grow label-caps mb-4 sm:mb-5">
              {t.eyebrow}
            </Reveal>
            <Reveal
              as="h2"
              id="regulation-title"
              delay={60}
              className="text-rise display-section mb-4 text-[32px] sm:mb-8 sm:text-display text-foreground lg:text-[52px]"
            >
              {t.title}
            </Reveal>
            <Reveal as="p" delay={120} className="text-body text-text-secondary sm:text-body-lg">
              {t.body}
            </Reveal>
            <Reveal delay={180}>
              <ul aria-label={t.normsLabel} className="mt-6 flex flex-wrap gap-2">
                {t.norms.map((norm) => (
                  <li
                    key={norm}
                    className="inline-flex rounded-full bg-card px-3 py-1 text-micro uppercase text-text-secondary"
                  >
                    {norm}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={100} className="min-w-0">
            <SwipeRow
              label={t.listLabel}
              count={guarantees.length}
              className="stagger-children md:grid md:grid-cols-2 md:gap-4"
            >
              {guarantees.map(({ title, how, ref }, index) => {
                const Icon = ICONS[index];
                return (
                  <li key={title} className={`glass-card glass-card-ambient flex flex-col p-5 sm:p-6 ${SWIPE_ITEM}`}>
                    <span className="icon-badge mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-soft">
                      <Icon aria-hidden="true" size={18} className="text-accent-ink" />
                    </span>
                    <h3 className="mb-2 text-title leading-tight text-foreground">{title}</h3>
                    <p className="text-body text-text-secondary">{how}</p>
                    <p className="mt-auto pt-4 text-micro uppercase text-text-tertiary">{ref}</p>
                  </li>
                );
              })}
            </SwipeRow>
          </Reveal>
        </div>

        {/*
          WEB NUEVA 13/12/2026. Lo que recibe el inversor (desmonta el "esto es
          raro" sin nombrar tecnologia) y el partner juridico, el unico logo que
          se publica: la ESI y la ERIR se describen por su funcion, sin nombre.
        */}
        <div className="mt-10 sm:mt-14">
          <Reveal className="theme-dark flex flex-col rounded-lg bg-background p-6 text-foreground sm:p-10">
            <p className="label-caps mb-4">{t.receiveEyebrow}</p>
            <h3 className="display-section mb-4 text-[28px] text-foreground sm:text-[36px]">{t.receiveTitle}</h3>
            <p className="max-w-reading text-body text-text-secondary">{t.receiveBody}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {t.receivePoints.map((point) => (
                <li key={point} className="inline-flex rounded-full border border-border px-3 py-1 text-caption text-text-secondary">
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
