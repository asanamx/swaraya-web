/**
 * <Folio n="04" total="11" label="Destilación" />
 * Mono 10px en --text-3, alineado a la derecha, absoluto: top 36 · right 80.
 * La sección contenedora debe tener position: relative.
 */
const Folio = ({ n, total, label, style, className, ...rest }) => (
  <div
    className={className}
    style={{
      position: 'absolute', top: 36, right: 80, textAlign: 'right',
      fontFamily: 'var(--f-mono)', fontSize: 10, lineHeight: 1.4, letterSpacing: '.06em',
      color: 'var(--text-3)', ...style,
    }}
    {...rest}
  >
    {n} / {total}{label ? <> · {label}</> : null}
  </div>
);

export default Folio;
