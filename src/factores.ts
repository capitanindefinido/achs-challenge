/**
 * Tabla de factores para indemnización global por grado de incapacidad.
 * Rangos [min, max) en porcentaje de incapacidad.
 */

export interface RangoFactor {
  min: number;
  max: number;
  factor: number;
}

/** Tabla normativa: grado [min, max) → factor por el que se multiplica el SBM. */
export const RANGOS_FACTOR_INDEMNIZACION: RangoFactor[] = [
  { min: 15, max: 17.5, factor: 1.5 },
  { min: 17.5, max: 20, factor: 3.0 },
  { min: 20, max: 22.5, factor: 4.5 },
  { min: 22.5, max: 25, factor: 6.5 },
  { min: 25, max: 27.5, factor: 7.5 },
  { min: 27.5, max: 30, factor: 9.0 },
  { min: 30, max: 32.5, factor: 10.5 },
  { min: 32.5, max: 35, factor: 12.0 },
  { min: 35, max: 37.5, factor: 13.5 },
  { min: 37.5, max: 40, factor: 15.0 },
];

/**
 * Obtiene el factor de indemnización para un grado dado.
 * Función pura: mismo grado → mismo resultado, sin efectos secundarios.
 *
 * @param grado Porcentaje de incapacidad (ej. 15, 25.5).
 * @returns El factor a multiplicar por el SBM, o null si el grado está fuera del rango de indemnización.
 */
export function obtenerFactorIndemnizacion(grado: number): number | null {
  for (const rango of RANGOS_FACTOR_INDEMNIZACION) {
    if (grado >= rango.min && grado < rango.max) {
      return rango.factor;
    }
  }
  return null;
}
