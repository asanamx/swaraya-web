'use client';

/**
 * SWARAYA · <Wordmark /> — marca tipográfica canónica.
 *
 * Sistema v3.0: sólo tipografía. Sin logotipo gráfico, sin monograma.
 * El punto SIEMPRE es `--brote` (único acento del sistema).
 * El resto (swaraya) hereda color del contexto: por defecto `currentColor`,
 * lo que permite que el mismo componente funcione en fondo claro (tinta)
 * y en fondo `.invertido` (blanco) sin duplicar componentes.
 *
 * Uso:
 *   <Wordmark />                          // heredado — 24px (default)
 *   <Wordmark size="sm" />                // 16px
 *   <Wordmark size="lg" as="span" />      // 32px
 *   <Wordmark size="display" />           // 64px+ (para hero/footer)
 *   <Wordmark ariaLabel="swaraya inicio"/>// override accesible
 */

import { forwardRef } from 'react';
import Logo from '@/components/brand/Logo';

/**
 * Wordmark v3.1 — "swaraya" + PÍXEL cuadrado lima (no el carácter ".").
 *
 *   <span class="wordmark">swaraya<span class="pixel" aria-hidden="true"></span></span>
 *
 * Tamaño único para header y footer (26px desktop · 22px móvil), definido
 * en `.wordmark` de globals.css. El píxel siempre es --brote (#c8e824),
 * sobre fondo blanco o negro; "swaraya" hereda el color del contexto.
 * `size` se conserva solo por compatibilidad: no altera el tamaño.
 */
const Wordmark = forwardRef(function Wordmark(
  {
    size, // eslint-disable-line no-unused-vars
    as: Comp = 'span',
    className = '',
    style,
    ...rest
  },
  ref,
) {
  return (
    <Comp ref={ref} className={`wordmark ${className}`} style={{ display: 'inline-flex', alignItems: 'center', ...style }} {...rest}>
      {/* v10 · Paso 9: el logo es siempre el SVG, nunca texto. */}
      <Logo height={24} />
    </Comp>
  );
});

export default Wordmark;
