import { describe, it, expect } from 'vitest';
import { calcularBeneficio } from './calcularBeneficio';
import { obtenerFactorIndemnizacion } from './factores';

const SBM = 1_000_000;

describe('calcularBeneficio', () => {
  describe('Sin beneficio (grado < 15)', () => {
    it('retorna NINGUNO para grado 0', () => {
      const r = calcularBeneficio(SBM, 0);
      expect(r).toEqual({
        tipoBeneficio: 'NINGUNO',
        monto: 0,
        periodicidad: null,
      });
    });

    it('retorna NINGUNO para grado 10', () => {
      const r = calcularBeneficio(SBM, 10);
      expect(r.tipoBeneficio).toBe('NINGUNO');
      expect(r.monto).toBe(0);
      expect(r.periodicidad).toBeNull();
    });

    it('retorna NINGUNO para grado 14.99', () => {
      const r = calcularBeneficio(SBM, 14.99);
      expect(r.tipoBeneficio).toBe('NINGUNO');
      expect(r.monto).toBe(0);
      expect(r.periodicidad).toBeNull();
    });
  });

  describe('Edge exactos: 15, 40, 70', () => {
    it('grado 15 → INDEMNIZACION con factor 1.5 (monto = SBM * 1.5)', () => {
      const r = calcularBeneficio(SBM, 15);
      expect(r.tipoBeneficio).toBe('INDEMNIZACION');
      expect(r.monto).toBe(1_500_000);
      expect(r.periodicidad).toBe('UNICO');
    });

    it('grado 40 → PENSION_PARCIAL 30% SBM, MENSUAL', () => {
      const r = calcularBeneficio(SBM, 40);
      expect(r.tipoBeneficio).toBe('PENSION_PARCIAL');
      expect(r.monto).toBe(300_000);
      expect(r.periodicidad).toBe('MENSUAL');
    });

    it('grado 70 → PENSION_TOTAL 70% SBM, MENSUAL', () => {
      const r = calcularBeneficio(SBM, 70);
      expect(r.tipoBeneficio).toBe('PENSION_TOTAL');
      expect(r.monto).toBe(700_000);
      expect(r.periodicidad).toBe('MENSUAL');
    });
  });

  describe('Indemnización: rangos de factores', () => {
    it('15 ≤ grado < 17.5 → factor 1.5', () => {
      const r = calcularBeneficio(SBM, 16);
      expect(r.tipoBeneficio).toBe('INDEMNIZACION');
      expect(r.monto).toBe(1_500_000);
      expect(r.periodicidad).toBe('UNICO');
    });

    it('17.5 ≤ grado < 20 → factor 3.0', () => {
      const r = calcularBeneficio(SBM, 18);
      expect(r.tipoBeneficio).toBe('INDEMNIZACION');
      expect(r.monto).toBe(3_000_000);
    });

    it('20 ≤ grado < 22.5 → factor 4.5', () => {
      const r = calcularBeneficio(SBM, 21);
      expect(r.monto).toBe(4_500_000);
    });

    it('22.5 ≤ grado < 25 → factor 6.5', () => {
      const r = calcularBeneficio(SBM, 23);
      expect(r.monto).toBe(6_500_000);
    });

    it('25 ≤ grado < 27.5 → factor 7.5', () => {
      const r = calcularBeneficio(SBM, 26);
      expect(r.monto).toBe(7_500_000);
    });

    it('27.5 ≤ grado < 30 → factor 9.0', () => {
      const r = calcularBeneficio(SBM, 28);
      expect(r.monto).toBe(9_000_000);
    });

    it('30 ≤ grado < 32.5 → factor 10.5', () => {
      const r = calcularBeneficio(SBM, 31);
      expect(r.monto).toBe(10_500_000);
    });

    it('32.5 ≤ grado < 35 → factor 12.0', () => {
      const r = calcularBeneficio(SBM, 33);
      expect(r.monto).toBe(12_000_000);
    });

    it('35 ≤ grado < 37.5 → factor 13.5', () => {
      const r = calcularBeneficio(SBM, 36);
      expect(r.monto).toBe(13_500_000);
    });

    it('37.5 ≤ grado < 40 → factor 15.0', () => {
      const r = calcularBeneficio(SBM, 39);
      expect(r.tipoBeneficio).toBe('INDEMNIZACION');
      expect(r.monto).toBe(15_000_000);
      expect(r.periodicidad).toBe('UNICO');
    });
  });

  describe('Límites entre rangos de indemnización', () => {
    it('grado 17.5 usa factor 3.0 (siguiente rango)', () => {
      const r = calcularBeneficio(SBM, 17.5);
      expect(r.monto).toBe(3_000_000);
    });

    it('grado 20 usa factor 4.5', () => {
      const r = calcularBeneficio(SBM, 20);
      expect(r.monto).toBe(4_500_000);
    });

    it('grado 22.5 usa factor 6.5', () => {
      const r = calcularBeneficio(SBM, 22.5);
      expect(r.monto).toBe(6_500_000);
    });

    it('grado 25 usa factor 7.5', () => {
      const r = calcularBeneficio(SBM, 25);
      expect(r.monto).toBe(7_500_000);
    });

    it('grado 27.5 usa factor 9.0', () => {
      const r = calcularBeneficio(SBM, 27.5);
      expect(r.monto).toBe(9_000_000);
    });

    it('grado 30 usa factor 10.5', () => {
      const r = calcularBeneficio(SBM, 30);
      expect(r.monto).toBe(10_500_000);
    });

    it('grado 32.5 usa factor 12.0', () => {
      const r = calcularBeneficio(SBM, 32.5);
      expect(r.monto).toBe(12_000_000);
    });

    it('grado 35 usa factor 13.5', () => {
      const r = calcularBeneficio(SBM, 35);
      expect(r.monto).toBe(13_500_000);
    });

    it('grado 37.5 usa factor 15.0', () => {
      const r = calcularBeneficio(SBM, 37.5);
      expect(r.monto).toBe(15_000_000);
    });
  });

  describe('Pensión parcial (40 ≤ grado < 70)', () => {
    it('grado 50 → 30% SBM mensual', () => {
      const r = calcularBeneficio(SBM, 50);
      expect(r.tipoBeneficio).toBe('PENSION_PARCIAL');
      expect(r.monto).toBe(300_000);
      expect(r.periodicidad).toBe('MENSUAL');
    });

    it('grado 69.99 → 30% SBM mensual', () => {
      const r = calcularBeneficio(SBM, 69.99);
      expect(r.tipoBeneficio).toBe('PENSION_PARCIAL');
      expect(r.monto).toBe(300_000);
      expect(r.periodicidad).toBe('MENSUAL');
    });
  });

  describe('Pensión total (grado ≥ 70)', () => {
    it('grado 80 → 70% SBM mensual', () => {
      const r = calcularBeneficio(SBM, 80);
      expect(r.tipoBeneficio).toBe('PENSION_TOTAL');
      expect(r.monto).toBe(700_000);
      expect(r.periodicidad).toBe('MENSUAL');
    });

    it('grado 100 → 70% SBM mensual', () => {
      const r = calcularBeneficio(SBM, 100);
      expect(r.tipoBeneficio).toBe('PENSION_TOTAL');
      expect(r.monto).toBe(700_000);
      expect(r.periodicidad).toBe('MENSUAL');
    });
  });

  describe('Gran invalidez', () => {
    it('en pensión parcial suma 30% SBM al monto base', () => {
      const r = calcularBeneficio(SBM, 50, { granInvalidez: true });
      expect(r.tipoBeneficio).toBe('PENSION_PARCIAL');
      expect(r.monto).toBe(600_000); // 30% + 30% = 60% SBM
      expect(r.periodicidad).toBe('MENSUAL');
    });

    it('en pensión total suma 30% SBM al monto base', () => {
      const r = calcularBeneficio(SBM, 70, { granInvalidez: true });
      expect(r.tipoBeneficio).toBe('PENSION_TOTAL');
      expect(r.monto).toBe(1_000_000); // 70% + 30% = 100% SBM
      expect(r.periodicidad).toBe('MENSUAL');
    });

    it('en indemnización suma 30% SBM al monto', () => {
      const r = calcularBeneficio(SBM, 15, { granInvalidez: true });
      expect(r.tipoBeneficio).toBe('INDEMNIZACION');
      expect(r.monto).toBe(1_800_000); // 1.5 * SBM + 0.3 * SBM = 1.8M
      expect(r.periodicidad).toBe('UNICO');
    });
  });

  describe('Opciones opcionales', () => {
    it('opciones undefined no rompe y no aplica gran invalidez', () => {
      const r = calcularBeneficio(SBM, 70);
      expect(r.monto).toBe(700_000);
    });

    it('opciones {} no aplica gran invalidez', () => {
      const r = calcularBeneficio(SBM, 70, {});
      expect(r.monto).toBe(700_000);
    });

    it('opciones { granInvalidez: false } no aplica suplemento', () => {
      const r = calcularBeneficio(SBM, 70, { granInvalidez: false });
      expect(r.monto).toBe(700_000);
    });
  });

  describe('Redondeo de montos', () => {
    it('redondea a 2 decimales cuando hay fracción', () => {
      const r = calcularBeneficio(100_000, 40); // 30% = 30000 exacto
      expect(r.monto).toBe(30_000);
      const r2 = calcularBeneficio(100_001, 40); // 30000.3
      expect(r2.monto).toBe(30_000.3);
    });
  });
});

describe('obtenerFactorIndemnizacion', () => {
  it('retorna null para grado < 15', () => {
    expect(obtenerFactorIndemnizacion(0)).toBeNull();
    expect(obtenerFactorIndemnizacion(14.99)).toBeNull();
  });

  it('retorna null para grado >= 40', () => {
    expect(obtenerFactorIndemnizacion(40)).toBeNull();
    expect(obtenerFactorIndemnizacion(100)).toBeNull();
  });

  it('retorna el factor correcto para cada rango', () => {
    expect(obtenerFactorIndemnizacion(15)).toBe(1.5);
    expect(obtenerFactorIndemnizacion(17.5)).toBe(3.0);
    expect(obtenerFactorIndemnizacion(20)).toBe(4.5);
    expect(obtenerFactorIndemnizacion(25)).toBe(7.5);
    expect(obtenerFactorIndemnizacion(37.5)).toBe(15.0);
    expect(obtenerFactorIndemnizacion(39.99)).toBe(15.0);
  });
});
