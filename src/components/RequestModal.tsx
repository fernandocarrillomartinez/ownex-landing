import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { LeadForm } from "./LeadForm";
import { track } from "../lib/analytics";
import { useCopy } from "../i18n/locale";

/**
 * SOLICITUD SIEMPRE A MANO - WEB NUEVA, 13/12/2026.
 *
 * El formulario de contacto, en una ventana que se abre desde cualquier punto de
 * la pagina. Dos entradas:
 *
 *   1. Un boton fijo abajo a la derecha (desde md; en movil ya esta la barra
 *      inferior), que aparece al salir de la portada.
 *   2. CUALQUIER enlace a `#contact` de la pagina (barra, portada, planes,
 *      casos, barra movil): se intercepta y abre la ventana en lugar de bajar
 *      hasta el pie. El bloque de contacto del pie sigue existiendo para quien
 *      llega hasta el final o entra con /#contact.
 *
 * NUNCA se abre sola: una ventana que salta sin pedirla molesta y, en movil,
 * Google la penaliza. Usa <dialog> nativo: trae el foco atrapado, Escape y la
 * capa de fondo sin codigo propio.
 */

const COPY = {
  es: {
    button: "Solicitar información",
    title: "Cuéntanos tu proyecto.",
    body: "Te respondemos en 24 horas laborables. Sin compromiso y sin coste.",
    close: "Cerrar",
  },
  en: {
    button: "Request information",
    title: "Tell us about your project.",
    body: "We reply within one business day. No commitment, no cost.",
    close: "Close",
  },
};

export function RequestModal() {
  const t = useCopy(COPY);
  const ref = useRef<HTMLDialogElement>(null);
  const [showFab, setShowFab] = useState(false);

  const open = (source: string) => {
    const dialog = ref.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    track("request_open", { source });
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href="#contact"]');
      if (!link || ref.current?.contains(link)) return;
      event.preventDefault();
      open(link.getAttribute("data-source") ?? "link");
    };
    document.addEventListener("click", onClick);

    const onScroll = () => {
      const contact = document.getElementById("contact");
      const pastHero = window.scrollY > (window.innerHeight * 60) / 100;
      const atContact = contact ? contact.getBoundingClientRect().top < (window.innerHeight * 85) / 100 : false;
      setShowFab(pastHero && !atContact);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => open("fab")}
        tabIndex={showFab ? undefined : -1}
        aria-hidden={!showFab}
        className={`request-fab js-only fixed bottom-6 right-6 z-40 hidden min-h-touch items-center gap-2 rounded-full bg-emerald-400 px-6 text-label font-medium text-on-accent shadow-[0_10px_30px_-10px_rgba(4,120,87,0.6)] transition-all duration-300 hover:-translate-y-0.5 motion-reduce:transition-none md:inline-flex ${
          showFab ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        {t.button}
        <ArrowRight aria-hidden="true" size={16} />
      </button>

      <dialog
        ref={ref}
        aria-labelledby="request-title"
        className="request-dialog theme-light w-[min(640px,calc(100vw-24px))] rounded-xl bg-background p-0 text-foreground"
        onClick={(event) => {
          if (event.target === ref.current) ref.current?.close();
        }}
      >
        <div className="max-h-[calc(100dvh-48px)] overflow-y-auto p-6 sm:p-10">
          <div className="mb-6 flex items-start justify-between gap-6">
            <div>
              <h2 id="request-title" className="display-section text-[28px] text-foreground sm:text-[34px]">
                {t.title}
              </h2>
              <p className="mt-2 text-body text-text-secondary">{t.body}</p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label={t.close}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-card-hover text-text-secondary hover:text-foreground"
            >
              <X aria-hidden="true" size={18} />
            </button>
          </div>
          <LeadForm />
        </div>
      </dialog>
    </>
  );
}
