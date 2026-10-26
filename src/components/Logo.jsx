'use client';

/**
 * SWARAYA · <Logo /> — Wordmark oficial (Quiet Confidence).
 *
 * Estructura invariante:
 *  - Wordmark: <span>swaraya<span class="dot">.</span></span>
 *  - El PUNTO es el único elemento con color; la letra usa tinta.
 *  - Tipografía: Cabinet Grotesk 500, tracking -0.035em, minúsculas.
 *
 * Icon: `s` Cabinet Grotesk 700 centrada en un contenedor con
 * border-radius ≈ 25% del lado.
 *
 * Tonos disponibles:
 *   positive     — texto ink · punto accent · fondo cream
 *   negative     — texto cream · punto accent-bright · fondo dark
 *   indigo       — texto accent · punto accent · fondo cream
 *   mono-ink     — todo ink (1 color) sobre claro
 *   mono-cream   — todo cream (1 color) sobre oscuro
 *   on-indigo    — texto cream · punto cream · fondo accent
 *   auto         — resuelve por prop `surface`
 *
 * Ver Design docs: docs/logo.md (o este JSDoc como fuente).
 */

import Link from 'next/link';

const TONES = {
  positive:   { text: 'var(--tinta)', dot: 'var(--brote)' },   /* fondo claro · punto brote */
  negative:   { text: 'var(--blanco)', dot: 'var(--brote)' },   /* fondo oscuro · punto brote (≈11:1) */
  indigo:     { text: 'var(--tinta)', dot: 'var(--brote)' },   /* alias legacy → tinta + brote */
  'mono-ink': { text: 'var(--tinta)', dot: 'var(--tinta)' },   /* 1-color · sin acento */
  'mono-cream': { text: 'var(--blanco)', dot: 'var(--blanco)' }, /* 1-color · sobre oscuro */
  'on-indigo': { text: 'var(--tinta)', dot: 'var(--tinta)' },  /* sobre brote pleno · tinta */
};

const ICON_BG = {
  positive:  { bg: 'var(--tinta)', fg: 'var(--niebla)' },
  negative:  { bg: 'var(--tinta)', fg: 'var(--niebla)' },
  indigo:    { bg: 'var(--tinta)', fg: 'var(--niebla)' },
  'mono-ink':   { bg: 'var(--tinta)', fg: 'var(--niebla)' },
  'mono-cream': { bg: 'var(--blanco)', fg: 'var(--tinta)' },
  'on-indigo':  { bg: 'var(--brote)', fg: 'var(--tinta)' },
};

const resolveTone = (tone, surface) => {
  if (tone && tone !== 'auto') return tone;
  return surface === 'dark' ? 'negative' : 'positive';
};

// ─────────────────────────────────────────────────────────────
// WORDMARK
// ─────────────────────────────────────────────────────────────
export function LogoWordmark({ tone, size = 22, className = '', style }) {
  const palette = TONES[tone] || TONES.positive;
  return (
    <span
      className={`inline-flex items-baseline ${className}`}
      style={{
        fontFamily: "'Cabinet Grotesk', -apple-system, system-ui, sans-serif",
        fontWeight: 500,
        fontSize: size,
        lineHeight: 1,
        letterSpacing: '-0.035em',
        color: palette.text,
        textTransform: 'lowercase',
        ...style,
      }}
    >
      swaraya
      {/* v3.1: píxel cuadrado lima, nunca el carácter "." */}
      <span
        aria-hidden="true"
        style={{ display: 'inline-block', width: '0.22em', height: '0.22em', marginLeft: '0.05em', background: 'var(--brote)' }}
      />
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// ICON — `s` Cabinet Grotesk 500 en contenedor
// ─────────────────────────────────────────────────────────────
export function LogoIcon({ tone, size = 32, className = '', style }) {
  const palette = ICON_BG[tone] || ICON_BG.positive;
  const radius = 'var(--r-lg)'; // v3.1: pastilla de icono = 8px
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center ${className}`}
      style={{
        width: size,
        height: size,
        background: palette.bg,
        color: palette.fg,
        borderRadius: radius,
        fontFamily: "'Cabinet Grotesk', -apple-system, system-ui, sans-serif",
        fontWeight: 500,
        fontSize: Math.round(size * 0.62),
        lineHeight: 1,
        letterSpacing: '-0.04em',
        flexShrink: 0,
        ...style,
      }}
    >
      s
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// LOGO — API principal
// ─────────────────────────────────────────────────────────────
export default function Logo({
  variant = 'wordmark',
  tone,
  surface,
  size,
  href = '/',
  className = '',
  wrap = true,
  style,
}) {
  const resolvedTone = resolveTone(tone, surface);

  // Cambia a icon si el tamaño solicitado es demasiado pequeño (< 96px)
  // para wordmark, aplicamos regla de tamaño mínimo del sistema.
  const effectiveVariant =
    variant === 'wordmark' && size && size < 96 ? 'icon' : variant;

  const content =
    effectiveVariant === 'icon' ? (
      <LogoIcon tone={resolvedTone} size={size ?? 32} style={style} />
    ) : (
      <LogoWordmark tone={resolvedTone} size={size ?? 22} style={style} />
    );

  if (!wrap) return content;

  return (
    <Link
      href={href}
      aria-label="swaraya"
      className={`wordmark-link inline-flex items-center gap-2 ${className}`}
      data-testid="logo"
    >
      {content}
    </Link>
  );
}
