/**
 * Estado — etiqueta de estado v3.1: una palabra + un píxel de color.
 *
 *   ok        → jade sobre jade-tenue
 *   pendiente → pizarra sobre pizarra-tenue
 *   error     → cinabrio sobre cinabrio-tenue
 *
 * Radio 4px (etiqueta). Píxel cuadrado sin radio.
 */

const TONOS = {
  ok: { fg: 'var(--jade)', bg: 'var(--jade-tenue)' },
  pendiente: { fg: 'var(--pizarra)', bg: 'var(--pizarra-tenue)' },
  error: { fg: 'var(--cinabrio)', bg: 'var(--cinabrio-tenue)' },
  neutro: { fg: 'var(--tinta)', bg: 'rgba(13,15,14,0.06)' },
};

const Estado = ({ tono = 'pendiente', children, mayus = false, className = '', style, ...rest }) => {
  const t = TONOS[tono] ?? TONOS.pendiente;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm whitespace-nowrap ${className}`}
      style={{
        background: t.bg,
        color: t.fg,
        fontFamily: 'var(--ui)',
        fontWeight: 500,
        fontSize: mayus ? 11 : 12,
        letterSpacing: mayus ? '0.08em' : 0,
        textTransform: mayus ? 'uppercase' : 'none',
        padding: mayus ? '4px 10px' : '0 8px',
        height: mayus ? undefined : 22,
        borderRadius: 4,
        lineHeight: 1.2,
        ...style,
      }}
      {...rest}
    >
      <span aria-hidden="true" style={{ width: 5, height: 5, background: 'currentColor', display: 'inline-block', flexShrink: 0 }} />
      {children}
    </span>
  );
};

export default Estado;
