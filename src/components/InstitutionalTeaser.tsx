import { ArrowRight } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { useCopy } from "../i18n/locale";
import { INSTITUTIONAL } from "../i18n/routes";
import { track } from "../lib/analytics";

/**
 * Franja de la portada que lleva a Ownex Institutional (23/12/2026). Va entre
 * "Casos" y "Planes", en la paleta neutra de la vertical para que se lea como una
 * linea de negocio distinta sin romper el recorrido principal.
 */
const COPY = {
  es: {
    eyebrow: "Ownex Institutional",
    title: "¿Tu empresa no tiene comunidad?",
    body: "Financiación tokenizada para SOCIMIs, patrimoniales y promotoras. Acciones, deuda o híbridos, sin programa de ventajas.",
    cta: "Conocer Ownex Institutional",
  },
  en: {
    eyebrow: "Ownex Institutional",
    title: "No community behind your company?",
    body: "Tokenised financing for REITs, holding companies and developers. Shares, debt or hybrids, with no perks programme.",
    cta: "Discover Ownex Institutional",
  },
};

export function InstitutionalTeaser() {
  const t = useCopy(COPY);
  const href = useCopy(INSTITUTIONAL);
  return (
    <section aria-label={t.eyebrow} className="inst-teaser bg-[#0F1114] py-14 sm:py-16">
      <div className="shell">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[640px]">
            <p className="inst-eyebrow mb-3 text-[#A9B6C6]">{t.eyebrow}</p>
            <h2 className="text-[26px] font-medium leading-tight tracking-tight text-white sm:text-[32px]">{t.title}</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-white/60">{t.body}</p>
          </div>
          <a
            href={href}
            onClick={() => track("cta_click", { location: "institutional_teaser", label: t.cta })}
            className="inst-btn inst-btn-light h-12 shrink-0 self-start px-6 text-[15px] md:self-auto"
          >
            {t.cta}
            <ArrowRight aria-hidden="true" size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
