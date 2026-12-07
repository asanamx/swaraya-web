/**
 * <Cota label="2 semanas" width={240} openRight />
 * Línea de dimensión: remates verticales de 1px (14px de alto) a izquierda y
 * derecha, línea horizontal al centro y la lectura en mono 10px centrada,
 * con fondo var(--bg) y padding 0 8px. openRight quita el remate derecho
 * (algo que no termina). width: número (px) o cualquier valor CSS; por
 * defecto ocupa el ancho disponible.
 */
const Cota = ({ label, width = '100%', openRight = false, style, className, ...rest }) => (
  <div
    className={className}
    style={{
      position: 'relative', height: 14, width, color: 'var(--text-3)',
      borderLeft: '1px solid currentColor', borderRight: openRight ? 0 : '1px solid currentColor',
      boxSizing: 'border-box', ...style,
    }}
    {...rest}
  >
    <span aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, marginTop: -0.5, background: 'currentColor' }} />
    {label ? (
      <span
        style={{
          position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
          padding: '0 8px', background: 'var(--bg)', whiteSpace: 'nowrap',
          fontFamily: 'var(--f-mono)', fontSize: 10, lineHeight: 1, letterSpacing: '.06em',
        }}
      >
        {label}
      </span>
    ) : null}
  </div>
);

export default Cota;
