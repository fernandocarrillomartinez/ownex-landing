import { createContext, useContext, type ReactNode } from "react";
import { CALCULATOR, HOME, INSTITUTIONAL } from "../i18n/routes";
import type { Localized } from "../i18n/locale";

/**
 * Que documento se esta pintando: la landing o la pagina suelta de la calculadora
 * de costes (21/12/2026). Lo leen los componentes compartidos (pie, conmutador de
 * idioma) para que sus enlaces apunten a la pagina correcta.
 */
export type PageKind = "home" | "calculator" | "institutional";

/** Ruta de cada pagina en cada idioma (conmutador de idioma, prerenderizado). */
export const PAGE_ROUTES: Record<PageKind, Localized<string>> = {
  home: HOME,
  calculator: CALCULATOR,
  institutional: INSTITUTIONAL,
};

export function pageFromPath(pathname: string): PageKind {
  const clean = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (clean === CALCULATOR.es || clean === CALCULATOR.en) return "calculator";
  if (clean === INSTITUTIONAL.es || clean === INSTITUTIONAL.en) return "institutional";
  return "home";
}

const PageContext = createContext<PageKind>("home");

export function PageProvider({ page, children }: { page: PageKind; children: ReactNode }) {
  return <PageContext.Provider value={page}>{children}</PageContext.Provider>;
}

export function usePage(): PageKind {
  return useContext(PageContext);
}
