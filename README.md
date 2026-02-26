# Motor de Cálculo de Prestaciones Económicas ACHS

Solución en **TypeScript** para el cálculo de beneficios económicos por incapacidad permanente (accidentes o enfermedades profesionales), según reglas de negocio de la ACHS.

## Contexto de negocio

La ACHS paga beneficios según el **grado de incapacidad** (%) y el **Sueldo Base Mensual (SBM)** del trabajador:

| Condición | Tipo de beneficio | Monto | Periodicidad |
|-----------|-------------------|--------|--------------|
| Grado < 15% | Sin beneficio | 0 | — |
| 15% ≤ grado < 40% | Indemnización global | SBM × factor (tabla) | Pago único |
| 40% ≤ grado < 70% | Pensión invalidez parcial | 30% del SBM | Mensual |
| Grado ≥ 70% | Pensión invalidez total | 70% del SBM | Mensual |

**Suplemento gran invalidez:** si el trabajador requiere auxilio de terceros (`granInvalidez: true`), se suma un 30% del SBM al monto base en todos los tipos de beneficio.

## Requisitos

- **Node.js** 18+ (o 20+ recomendado)
- **npm** o **yarn**

## Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Compilar TypeScript
npm run build

# Verificar tipos (sin generar archivos)
npm run typecheck
```

## Cómo correr los tests

```bash
npm test
```

Para modo watch (re-ejecutar al cambiar archivos):

```bash
npm run test:watch
```

### Qué cubren los tests

- **Sin beneficio:** grado 0, 10, 14.99 → `NINGUNO`, monto 0.
- **Límites exactos:** grado 15 (indemnización 1.5×), 40 (pensión parcial 30%), 70 (pensión total 70%).
- **Indemnización:** los 10 rangos de la tabla de factores (15–17.5, 17.5–20, … 37.5–40).
- **Límites entre rangos:** 17.5, 20, 22.5, … 37.5 con el factor correcto.
- **Pensión parcial y total:** grados 40, 50, 69.99 y 70, 80, 100.
- **Gran invalidez:** suplemento en indemnización, pensión parcial y pensión total.
- **Opciones:** `opciones` undefined o `{}` no rompen; `granInvalidez: false` no aplica suplemento.
- **Factores:** `obtenerFactorIndemnizacion` para grados dentro y fuera del rango.

## Estructura del proyecto

```
src/
├── types.ts              # TipoBeneficio, Periodicidad, OpcionesBeneficio, ResultadoBeneficio
├── constantes.ts         # Límites (15, 40, 70), porcentajes (30%, 70%), redondearMonto
├── factores.ts           # Tabla de rangos [min, max) → factor y obtenerFactorIndemnizacion
├── calcularBeneficio.ts  # Función principal calcularBeneficio(sbm, grado, opciones?)
└── calcularBeneficio.test.ts
```

## Uso de la API

```ts
import { calcularBeneficio } from './src/calcularBeneficio';

const resultado = calcularBeneficio(1_000_000, 25);
// { tipoBeneficio: 'INDEMNIZACION', monto: 7500000, periodicidad: 'UNICO' }

const conGranInvalidez = calcularBeneficio(1_000_000, 70, { granInvalidez: true });
// { tipoBeneficio: 'PENSION_TOTAL', monto: 1000000, periodicidad: 'MENSUAL' }
```

## Decisiones de diseño

1. **Tabla de factores en lugar de condicionales:** la normativa de indemnización se modela como un array de rangos `{ min, max, factor }`. Añadir o cambiar un rango no requiere tocar la lógica de `calcularBeneficio`, solo la tabla en `factores.ts`.
2. **Constantes nombradas:** todos los números de negocio (15, 40, 70, 30%, 70%, 30% suplemento) viven en `constantes.ts` para facilitar cambios de normativa y evitar “magic numbers”.
3. **Funciones puras:** `calcularBeneficio` y `obtenerFactorIndemnizacion` no tienen efectos secundarios ni dependen de estado externo; mismo input → mismo output. Esto simplifica tests y razonamiento.
4. **Separación por archivos:** tipos, constantes, factores y lógica principal están en módulos distintos para responsabilidad única y mantenibilidad.
5. **Redondeo consistente:** los montos se redondean a 2 decimales mediante `redondearMonto` en `constantes.ts`.

## Tabla de factores (indemnización)

| Grado (min – max) | Factor |
|-------------------|--------|
| 15.0% – 17.5%     | 1.5    |
| 17.5% – 20.0%     | 3.0    |
| 20.0% – 22.5%     | 4.5    |
| 22.5% – 25.0%     | 6.5    |
| 25.0% – 27.5%     | 7.5    |
| 27.5% – 30.0%     | 9.0    |
| 30.0% – 32.5%     | 10.5   |
| 32.5% – 35.0%     | 12.0   |
| 35.0% – 37.5%     | 13.5   |
| 37.5% – &lt;40%   | 15.0   |

## Licencia

MIT.
