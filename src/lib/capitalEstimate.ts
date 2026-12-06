/**
 * Lógica de la calculadora de la landing, modalidad de equity.
 *
 * CÓMO SE CALCULA (desde el 03/12/2026)
 *
 * El coste de una emisión tiene dos partes que se pagan en momentos distintos:
 *
 *  1. GASTOS DE EMISIÓN, una sola vez, al emitir:
 *     - Costes de terceros: despacho (`TERCEROS_ABOGADOS`) y validación de la entidad
 *       autorizada (`TERCEROS_VALIDACION`). Son los mismos en equity y en deuda.
 *     - Pago desde el banco del inversor: un porcentaje de lo captado (`PAGO_RATE`).
 *     - La comisión de éxito de Ownex, por tramos marginales sobre lo captado
 *       (`TRAMOS_COMISION`), con un mínimo igual al alta (`ALTA`).
 *
 *  2. COSTE ANUAL, mientras la emisión vive:
 *     - Cuota de la plataforma (`CUOTA_MENSUAL` × 12), con permanencia mínima
 *       (`PERMANENCIA_MINIMA_ANIOS`).
 *     - Mantenimiento del registro: un porcentaje de la emisión con un mínimo anual.
 *     - Titulares por encima de los incluidos en la cuota, a una tarifa por titular.
 *
 * El registro (porcentaje con mínimo anual) va en el coste anual y no en los gastos de
 * emisión, porque se paga cada año desde el primero.
 *
 * Los precios de este archivo son los de la ESTIMACIÓN PÚBLICA. La página estima el
 * coste al alza, nunca a la baja: nadie debe llegar a una llamada con una cifra mejor
 * de la que le van a dar.
 *
 * La comisión por tramos hace que el coste sea lineal A TROZOS en el capital. El
 * gráfico traza la banda con los vértices justos, así que necesita saber dónde cambia
 * la pendiente: `quiebrosDeEmision()`.
 *
 * La dilución se calcula post-money, `bruto / (pre-money + bruto)`.
 */

/** Costes de terceros de una emisión, en euros. Se pagan al emitir. */
export const TERCEROS_ABOGADOS = 8000;
export const TERCEROS_VALIDACION = 4000;
export const TERCEROS = TERCEROS_ABOGADOS + TERCEROS_VALIDACION;

/** Pago desde el banco del inversor: porcentaje de lo captado, al emitir. */
export const PAGO_RATE = 0.004;

/** Gastos de emisión que no son de Ownex: terceros fijos más el pago. */
export function tercerosDeEmision(gross: number): number {
  return TERCEROS + Math.max(0, gross) * PAGO_RATE;
}

/** Comisión de éxito: tramos marginales sobre lo captado. `hasta` en euros. */
export const TRAMOS_COMISION: ReadonlyArray<{ hasta: number; tipo: number }> = [
  { hasta: 1_000_000, tipo: 0.03 },
  { hasta: 2_500_000, tipo: 0.024 },
  { hasta: 5_000_000, tipo: 0.012 },
  { hasta: Infinity, tipo: 0.006 },
];

/** Alta a la firma. Se descuenta de la comisión, así que actúa como su mínimo. */
export const ALTA = 5000;

/** Cuota de la plataforma por emisión viva, en euros al mes. */
export const CUOTA_MENSUAL = 900;
export const CUOTA_ANUAL = CUOTA_MENSUAL * 12;
export const PERMANENCIA_MINIMA_ANIOS = 3;

/** Titulares incluidos en la cuota y tarifa anual por cada uno de más. */
export const TITULARES_INCLUIDOS = 1500;
export const TARIFA_TITULAR_EXTRA = 3.6;

/** Registro digital: porcentaje anual de la emisión con un mínimo en euros. */
export const ERIR_ANUAL_RATE = 0.002;
export const ERIR_ANUAL_MINIMO = 3000;

/** Redondeo al millar, para toda cifra de coste que se muestre en pantalla. */
export function roundToThousand(value: number): number {
  return Math.round(value / 1000) * 1000;
}

/** Comisión de éxito de Ownex para un capital captado, alta incluida como mínimo. */
export function comisionExito(gross: number): number {
  const g = Math.max(0, gross);
  let desde = 0;
  let total = 0;
  for (const { hasta, tipo } of TRAMOS_COMISION) {
    if (g <= desde) break;
    total += (Math.min(g, hasta) - desde) * tipo;
    desde = hasta;
  }
  return Math.max(ALTA, total);
}

/** Mantenimiento anual del registro, en euros. */
export function registroAnual(gross: number): number {
  return Math.max(Math.max(0, gross) * ERIR_ANUAL_RATE, ERIR_ANUAL_MINIMO);
}

/** Coste anual mientras la emisión vive: cuota, registro y titulares extra. */
export function costeAnual(gross: number, investors: number): number {
  const extra = Math.max(0, Math.round(investors) - TITULARES_INCLUIDOS);
  return CUOTA_ANUAL + registroAnual(gross) + extra * TARIFA_TITULAR_EXTRA;
}

/**
 * Valores del capital donde cambia la pendiente de los gastos de emisión: donde la
 * comisión supera el alta y donde empieza cada tramo.
 */
export function quiebrosDeEmision(): number[] {
  const primerTipo = TRAMOS_COMISION[0].tipo;
  const finAlta = ALTA / primerTipo;
  return [finAlta, ...TRAMOS_COMISION.map((t) => t.hasta).filter(Number.isFinite)];
}

/**
 * Margen del extremo alto sobre el bajo en los gastos de emisión de equity.
 * Desde el 06/12/2026, a petición de Jaime: el coste se enseña como rango y no
 * como una cifra fija. El extremo bajo es el cálculo de este archivo; el alto,
 * un veinte por ciento más. Multiplicar por una constante mantiene la función lineal a trozos
 * con los mismos quiebros, que es lo que necesita el gráfico.
 */
export const MARGEN_RANGO_EQUITY = 0.2;

/** Los dos extremos de los gastos de emisión en equity para un capital dado. */
export function costRangeForGross(gross: number): { low: number; high: number } {
  const low = tercerosDeEmision(gross) + comisionExito(gross);
  return { low, high: low * (1 + MARGEN_RANGO_EQUITY) };
}

export type CapitalEstimateInput = {
  investors: number;
  avgTicket: number;
  preMoney: number;
};

export type CapitalEstimateResult = {
  /** Capital que se puede captar en este escenario: inversores × ticket medio. */
  gross: number;
  /** Extremos de los gastos de emisión, que se pagan una vez. */
  costLow: number;
  costHigh: number;
  /** Coste anual mientras la emisión vive. */
  annualCost: number;
  /** Dilución post-money de los socios actuales, en tanto por ciento. */
  dilution: number;
};

export function estimateCapital({
  investors,
  avgTicket,
  preMoney,
}: CapitalEstimateInput): CapitalEstimateResult {
  const gross = investors * avgTicket;
  const { low: costLow, high: costHigh } = costRangeForGross(gross);
  const dilution = preMoney > 0 ? (gross / (preMoney + gross)) * 100 : 0;

  return { gross, costLow, costHigh, annualCost: costeAnual(gross, investors), dilution };
}
