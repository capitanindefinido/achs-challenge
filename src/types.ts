/**
 * Tipos del dominio de cálculo de beneficios ACHS.
 * Sin uso de `any`; tipado fuerte en todo el módulo.
 */

export type TipoBeneficio =
  | 'INDEMNIZACION'
  | 'PENSION_PARCIAL'
  | 'PENSION_TOTAL'
  | 'NINGUNO';

export type Periodicidad = 'UNICO' | 'MENSUAL' | null;

export interface OpcionesBeneficio {
  granInvalidez?: boolean;
}

export interface ResultadoBeneficio {
  tipoBeneficio: TipoBeneficio;
  monto: number;
  periodicidad: Periodicidad;
}
