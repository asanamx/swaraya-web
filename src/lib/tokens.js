/**
 * SWARAYA — Tokens v3.1 exportados para JSX.
 *
 * Paridad 1:1 con `src/styles/tokens-v3.1.css`. Todos los valores apuntan a
 * variables CSS: no hay hex propios aquí (salvo los que el propio sistema
 * define como roles). Se conservan los nombres de exportación anteriores
 * para no romper componentes, pero todos resuelven al sistema v3.1.
 *
 *  · Texto: una sola tinta al 100% y al 60%. No hay gris sólido para texto.
 *  · Sobre negro: blanco al 100% y al 60%.
 *  · Elevación: superficie rgba(13,15,14,.04) + borde 1px #d3d2d0.
 *  · Sin sombras.
 */

export const colors = {
  // ── SUPERFICIES ──────────────────────────────────────────
  bg: 'var(--blanco)',                 // fondo de página
  surface: 'var(--superficie)',        // elevación translúcida
  surfaceRaised: 'var(--niebla)',      // superficie elevada sólida
  surfaceMuted: 'var(--niebla)',
  ink: 'var(--tinta)',

  // Superficies oscuras
  bgDark: 'var(--carbon)',
  bgDeep: 'var(--carbon)',
  surfaceDark: 'var(--carbon)',
  surfaceDark2: 'var(--superficie-solida)',
  surfaceDark3: 'var(--superficie-solida)',

  // ── TEXTO SOBRE CLARO ────────────────────────────────────
  text: {
    primary: 'var(--tinta)',
    secondary: 'var(--tinta-60)',
    tertiary: 'var(--tinta-60)',
    placeholder: 'var(--tinta-60)',
  },

  // ── TEXTO SOBRE OSCURO ───────────────────────────────────
  inkInverse: 'var(--blanco)',
  textOnDark: {
    primary: 'var(--blanco)',
    secondary: 'var(--blanco-60)',
    tertiary: 'var(--blanco-60)',
  },

  // ── ACENTO ───────────────────────────────────────────────
  accent: 'var(--tinta)',
  accentHover: 'var(--tinta)',
  accentBright: 'var(--brote)',
  accentBrightHover: 'var(--brote-alto)',
  accentBrightText: 'var(--brote)',

  // ── FOCO (un solo foco: outline 2px currentColor) ────────
  ring: 'var(--texto)',
  ringOnDark: 'var(--texto)',

  // ── ESTADOS ──────────────────────────────────────────────
  destructive: 'var(--cinabrio)',
  destructiveText: 'var(--cinabrio)',

  // @deprecated · alias hacia el sistema v3.1
  cream: {
    base: 'var(--blanco)',
    soft: 'var(--niebla)',
    deep: 'var(--niebla)',
    hairline: 'var(--grafito)',
  },
  dark: {
    base: 'var(--carbon)',
    soft: 'var(--superficie-solida)',
    deep: 'var(--superficie-solida)',
  },
  indigo: {
    onCream: 'var(--tinta)',
    onCreamHover: 'var(--tinta)',
    onDark: 'var(--brote)',
    onDarkHover: 'var(--brote-alto)',
  },
};

/** Acento correcto según el fondo. */
export const indigoFor = (surface, state = 'base') => {
  const isDark = surface === 'dark';
  if (state === 'hover') return isDark ? colors.accentBrightHover : colors.accentHover;
  return isDark ? colors.accentBright : colors.accent;
};

/** Bordes por contexto (v3.1: grafito sobre claro, blanco .14 sobre oscuro) */
export const borders = {
  onCream: {
    soft: 'var(--borde-alfa)',
    base: 'var(--borde-alfa)',
    strong: 'var(--grafito)',
    solid: 'var(--grafito)',
  },
  onDark: {
    soft: 'var(--blanco-14)',
    base: 'var(--blanco-14)',
    strong: 'var(--blanco-14)',
  },
};

/** Radios v3.1 · 4 chips · 6 botones/inputs · 8 iconos/popovers · 12 tarjetas */
export const radii = {
  sm: 'var(--r-sm)',
  md: 'var(--r-md)',
  lg: 'var(--r-lg)',
  xl: 'var(--r-xl)',
  full: 'var(--r-full)', // solo avatares y barras de progreso
};

/** Tipografía (las familias no cambian) */
export const fonts = {
  display: 'var(--display)',
  body: 'var(--ui)',
  wordmark: 'var(--display)',
  serif: 'var(--serif)',
};

/** Escala tipográfica — display siempre 500 */
export const typeScale = {
  display:  { size: '76px', weight: 500, lineHeight: 0.98, letterSpacing: '-0.035em' },
  h1:       { size: '48px', weight: 500, lineHeight: 1.0,  letterSpacing: '-0.03em'  },
  h2:       { size: '30px', weight: 500, lineHeight: 1.05, letterSpacing: '-0.02em'  },
  h3:       { size: '20px', weight: 500, lineHeight: 1.4,  letterSpacing: '-0.01em'  },
  body:     { size: '16px', weight: 400, lineHeight: 1.55, letterSpacing: 'normal'    },
  small:    { size: '14px', weight: 400, lineHeight: 1.5,  letterSpacing: 'normal'    },
  caption:  { size: '12px', weight: 500, lineHeight: 1.5,  letterSpacing: '0.02em'    },
  micro:    { size: '11px', weight: 500, lineHeight: 1.5,  letterSpacing: '0.18em'    },
};

/** Tap target mínimo (WCAG 2.5.5) */
export const tapTarget = { min: 44 };
