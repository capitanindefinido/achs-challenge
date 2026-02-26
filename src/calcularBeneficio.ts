/**
 * Motor de cálculo de beneficios económicos ACHS por incapacidad permanente.
 * Funciones puras; toda la lógica determinística según grado y SBM.
 */

import type { OpcionesBeneficio, ResultadoBeneficio } from './types';
import {
  LIMITE_MINIMO_GRADO,
  LIMITE_MAX_INDEMNIZACION,
  LIMITE_MIN_PENSION_TOTAL,
  PORCENTAJE_PENSION_PARCIAL,
  PORCENTAJE_PENSION_TOTAL,
  SUPLEMENTO_GRAN_INVALIDEZ_PORCENTAJE,
  redondearMonto,
} from './constantes';
import { obtenerFactorIndemnizacion } from './factores';

/**
 * Calcula el suplemento por gran invalidez (30% del SBM).
 */
function suplementoGranInvalidez(sbm: number): number {
  return (sbm * SUPLEMENTO_GRAN_INVALIDEZ_PORCENTAJE) / 100;
}

/**
 * Calcula el beneficio económico según grado de incapacidad y SBM.
 *
 * @param sbm Sueldo base mensual del trabajador.
 * @param grado Porcentaje de incapacidad permanente (0–100).
 * @param opciones Opcional: { granInvalidez: true } para sumar 30% SBM al monto.
 * @returns Objeto con tipoBeneficio, monto y periodicidad.
 */
export function calcularBeneficio(
  sbm: number,
  grado: number,
  opciones?: OpcionesBeneficio
): ResultadoBeneficio {
  const granInvalidez = opciones?.granInvalidez === true;

  if (grado < LIMITE_MINIMO_GRADO) {
    return {
      tipoBeneficio: 'NINGUNO',
      monto: 0,
      periodicidad: null,
    };
  }

  if (grado < LIMITE_MAX_INDEMNIZACION) {
    const factor = obtenerFactorIndemnizacion(grado);
    if (factor === null) {
      return {
        tipoBeneficio: 'NINGUNO',
        monto: 0,
        periodicidad: null,
      };
    }
    let monto = sbm * factor;
    if (granInvalidez) {
      monto += suplementoGranInvalidez(sbm);
    }
    return {
      tipoBeneficio: 'INDEMNIZACION',
      monto: redondearMonto(monto),
      periodicidad: 'UNICO',
    };
  }

  if (grado < LIMITE_MIN_PENSION_TOTAL) {
    let monto = (sbm * PORCENTAJE_PENSION_PARCIAL) / 100;
    if (granInvalidez) {
      monto += suplementoGranInvalidez(sbm);
    }
    return {
      tipoBeneficio: 'PENSION_PARCIAL',
      monto: redondearMonto(monto),
      periodicidad: 'MENSUAL',
    };
  }

  let monto = (sbm * PORCENTAJE_PENSION_TOTAL) / 100;
  if (granInvalidez) {
    monto += suplementoGranInvalidez(sbm);
  }
  return {
    tipoBeneficio: 'PENSION_TOTAL',
    monto: redondearMonto(monto),
    periodicidad: 'MENSUAL',
  };
}
