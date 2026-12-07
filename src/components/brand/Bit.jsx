/**
 * <Bit state="on|ink|off|err|pend" size={10} />  · gramática del bit v10
 *   off   vacío / en prueba · contorno en var(--bit-line) (3 px en 10 px; 30%, mín. 1.5 px)
 *   ink   conocido          · relleno var(--text)
 *   on    aplicado (ahora)  · relleno var(--bit) + línea suave inset var(--bit-borde)
 *                             (transparente en noche; nunca negra)
 *   err   por revisar       · relleno var(--error)
 *   pend  pendiente         · contorno en var(--pending)
 * Dentro de un bloque lima: usar state="ink" (carbón, sin línea).
 * Tamaños: base 10; variantes 6, 7, 8.
 */
const Bit = ({ state = 'on', size = 10, style, className, title, ...rest }) => {
  const base = { display: 'inline-block', flex: '0 0 auto', width: size, height: size, boxSizing: 'border-box', verticalAlign: 'middle' };
  const stroke = Math.max(1.5, Math.round(size * 0.3 * 100) / 100);
  let look;
  if (state === 'off') look = { background: 'transparent', border: `${stroke}px solid var(--bit-line)` };
  else if (state === 'pend') look = { background: 'transparent', border: `${stroke}px solid var(--pending)` };
  else if (state === 'ink') look = { background: 'var(--text)' };
  else if (state === 'err') look = { background: 'var(--error)' };
  else look = { background: 'var(--bit)', boxShadow: 'inset 0 0 0 1px var(--bit-borde)' };
  return (
    <span
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      data-bit={state}
      style={{ ...base, ...look, ...style }}
      {...rest}
    />
  );
};

export default Bit;
