/**
 * Constantes de negocio para el cálculo de beneficios ACHS.
 * Evita magic numbers y centraliza cambios de normativa.
 */

/** Grado mínimo (%) para que exista algún beneficio. Por debajo no hay pago. */
export const LIMITE_MINIMO_GRADO = 15;

/** Límite superior del rango de indemnización. [15, 40) → indemnización. */
export const LIMITE_MAX_INDEMNIZACION = 40;

/** Grado mínimo (%) para pensión total. [70, 100] → pensión total. */
export const LIMITE_MIN_PENSION_TOTAL = 70;

/** Porcentaje del SBM para pensión de invalidez parcial (40% ≤ grado < 70%). */
export const PORCENTAJE_PENSION_PARCIAL = 30;

/** Porcentaje del SBM para pensión de invalidez total (grado ≥ 70%). */
export const PORCENTAJE_PENSION_TOTAL = 70;

/** Suplemento por gran invalidez: se suma este % del SBM al monto base. */
export const SUPLEMENTO_GRAN_INVALIDEZ_PORCENTAJE = 30;

/** Cantidad de decimales para redondeo de montos. */
export const DECIMALES_MONTO = 2;

/**
 * Redondea un monto al número de decimales definido para el dominio.
 */
export function redondearMonto(value: number): number {
  const factor = Math.pow(10, DECIMALES_MONTO);
  return Math.round(value * factor) / factor;
}
