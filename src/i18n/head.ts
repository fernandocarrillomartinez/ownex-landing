import type { Localized } from "./locale";

/**
 * Los metadatos del `<head>` de la landing, por idioma.
 *
 * `index.html` sigue llevando los espanoles escritos a mano, porque es lo que sirve
 * `vite dev`. En el build, `scripts/prerender.mjs` reescribe cada etiqueta con los
 * valores de aqui para las DOS paginas (`/` y `/en/`), asi que en produccion la
 * fuente de verdad es este fichero. Si se cambia un titular, se cambia aqui; el
 * `index.html` solo hace falta tocarlo para que el servidor de desarrollo lo refleje.
 *
 * El prerenderizado falla si alguna etiqueta que tiene que reescribir no aparece en la
 * plantilla: un `<head>` a medio traducir es peor que un build roto, porque no avisa.
 */

export type HeadMeta = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageAlt: string;
};

export const HEAD: Localized<HeadMeta> = {
  es: {
    title: "Ownex | Convierte a tu comunidad en accionistas",
    description:
      "Plataforma B2B de co-propiedad para negocios de consumo. Estructura legal, emisión de equity o deuda dirigida a tu comunidad y gestión continua de inversores.",
    ogTitle: "Convierte a tu comunidad en accionistas | Ownex",
    ogDescription:
      "Tu comunidad ya hace crecer tu negocio. Permítele invertir en él, con marco regulatorio y sin complicar tu cap table.",
    ogImage: "/og-image.png",
    ogImageAlt: "Ownex. Convierte a tu comunidad en accionistas.",
  },
  en: {
    title: "Ownex | Turn your community into shareholders",
    description:
      "B2B co-ownership platform for consumer businesses. Legal structure, equity or debt issuance aimed at your community and ongoing investor management.",
    ogTitle: "Turn your community into shareholders | Ownex",
    ogDescription:
      "Your community already grows your business. Let them invest in it, within a proper regulatory framework and without complicating your cap table.",
    ogImage: "/og-image-en.png",
    ogImageAlt: "Ownex. Turn your community into shareholders.",
  },
};

/** Pagina suelta de la calculadora de costes de emision (21/12/2026). */
export const CALC_HEAD: Localized<HeadMeta> = {
  es: {
    title: "Calculadora de costes de emisión | Ownex",
    description:
      "Calcula cuánto cuesta lanzar tu emisión con Ownex: la cuota según el importe objetivo y una estimación de los gastos de terceros.",
    ogTitle: "Calculadora de costes de emisión | Ownex",
    ogDescription: "Calcula cuánto cuesta lanzar tu emisión con Ownex, con la cuota y los gastos de terceros estimados.",
    ogImage: HEAD.es.ogImage,
    ogImageAlt: HEAD.es.ogImageAlt,
  },
  en: {
    title: "Issuance cost calculator | Ownex",
    description:
      "Work out what it costs to launch your issuance with Ownex: the fee for your target amount and an estimate of third-party costs.",
    ogTitle: "Issuance cost calculator | Ownex",
    ogDescription: "Work out what it costs to launch your issuance with Ownex, with the fee and estimated third-party costs.",
    ogImage: HEAD.en.ogImage,
    ogImageAlt: HEAD.en.ogImageAlt,
  },
};

/** Ownex Institutional (23/12/2026). */
export const INST_HEAD: Localized<HeadMeta> = {
  es: {
    title: "Ownex Institutional | Financiación tokenizada para grandes patrimonios",
    description:
      "Emite acciones, deuda o instrumentos híbridos en registro distribuido, conforme a la Ley 6/2023. Para patrimoniales, promotoras, SOCIMIs y project finance.",
    ogTitle: "Ownex Institutional",
    ogDescription: "Financiación tokenizada para patrimoniales, promotoras, SOCIMIs y project finance, conforme a la Ley 6/2023.",
    ogImage: HEAD.es.ogImage,
    ogImageAlt: HEAD.es.ogImageAlt,
  },
  en: {
    title: "Ownex Institutional | Tokenised financing for large asset holders",
    description:
      "Issue shares, debt or hybrid instruments on a distributed ledger under Spanish Law 6/2023. For holding companies, developers, REITs and project finance.",
    ogTitle: "Ownex Institutional",
    ogDescription: "Tokenised financing for holding companies, developers, REITs and project finance, under Spanish Law 6/2023.",
    ogImage: HEAD.en.ogImage,
    ogImageAlt: HEAD.en.ogImageAlt,
  },
};
