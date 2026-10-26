'use client';

/**
 * SWARAYA · <Surface /> — Contenedor unificado para tarjetas/paneles.
 *
 * Reemplaza las variantes previas (editorial / glass / hero) con dos props:
 *
 *   elevation:
 *     - 'flat'   → sin sombra, borde suave (default)
 *     - 'raised' → igual que flat (v3.1: sin sombras)
 *     - 'hero'   → igual que flat (v3.1: sin sombras)
 *
 *   tone:
 *     - 'light' → surface-raised sobre cream (default)
 *     - 'dark'  → surface-dark sobre ink
 *     - 'glass' → alias de 'light' (v3.1)
 *
 * Los `bento` (patrones de grid con gap-px) son LAYOUT, no cards — no
 * usar Surface para eso; usar simplemente `grid gap-px` en el contenedor.
 *
 * Nota: TODAS las tarjetas del sistema usan `--r-xl` (12px).
 */

import { forwardRef } from 'react';

const bgFor = (tone) => {
  switch (tone) {
    case 'dark':  return { bg: 'var(--blanco-05)',  color: 'var(--blanco)', border: '1px solid var(--blanco-14)' };
    case 'glass': // v3.1: sin translúcidos con blur — mismo trato que 'light'
    case 'light':
    default:      return { bg: 'var(--tinta-04)',   color: 'var(--tinta)',  border: '1px solid var(--grafito)' };
  }
};

// v3.1: sin sombras. Elevación = superficie 4% + borde 1px. Radio 12px.
const elevationStyle = () => ({ borderRadius: 'var(--r-xl)' });

const Surface = forwardRef(function Surface(
  {
    children,
    elevation = 'flat',
    tone = 'light',
    interactive = false,
    as: Comp = 'div',
    className = '',
    style,
    ...rest
  },
  ref,
) {
  const base = bgFor(tone);
  const elev = elevationStyle(elevation, tone);

  return (
    <Comp
      ref={ref}
      className={`relative overflow-hidden transition-all duration-400 ${className}`}
      style={{
        ...base,
        ...elev,
        ...(interactive ? { cursor: 'pointer' } : null),
        ...style,
      }}
      onMouseEnter={(e) => {
        if (interactive) {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.background = tone === 'dark' ? 'var(--blanco-14)' : 'var(--tinta-06)';
        }
        rest.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        if (interactive) {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.background = base.bg;
        }
        rest.onMouseLeave?.(e);
      }}
      {...rest}
    >
      {children}
    </Comp>
  );
});

export default Surface;
