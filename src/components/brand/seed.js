/**
 * Generador pseudoaleatorio con semilla fija (LCG clásico):
 *   s = (s * 9301 + 49297) % 233280  →  s / 233280 ∈ [0, 1)
 * Mismo resultado en servidor y cliente: nada de Math.random.
 */
export const seeded = (seed = 1) => {
  let s = Math.abs(Math.floor(seed)) % 233280;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

// Redondeo estable para atributos SVG (evita diferencias de coma flotante).
export const r2 = (n) => Math.round(n * 100) / 100;
