import { createContext, useContext, type ReactNode } from "react";
import { CALCULATOR } from "../i18n/routes";

/**
 * Que documento se esta pintando: la landing o la pagina suelta de la calculadora
 * de costes (21/12/2026). Lo leen los componentes compartidos (pie, conmutador de
 * idioma) para que sus enlaces apunten a la pagina correcta.
 */
export type PageKind = "home" | "calculator";

export function pageFromPath(pathname: string): PageKind {
  const clean = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return clean === CALCULATOR.es || clean === CALCULATOR.en ? "calculator" : "home";
}

const PageContext = createContext<PageKind>("home");

export function PageProvider({ page, children }: { page: PageKind; children: ReactNode }) {
  return <PageContext.Provider value={page}>{children}</PageContext.Provider>;
}

export function usePage(): PageKind {
  return useContext(PageContext);
}
