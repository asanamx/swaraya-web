/**
 * <Sello iniciales="VB" texto="firmado" />
 * Cuadro de 28px con borde de 1.5px girado -4°, iniciales en mono; el texto
 * acompaña a la derecha. Color: var(--mark) (lima en noche, óxido en día).
 */
const Sello = ({ iniciales = 'VB', texto, style, className, ...rest }) => (
  <span className={`inline-flex items-center ${className || ''}`} style={{ gap: 8, color: 'var(--mark)', ...style }} {...rest}>
    <span
      style={{
        width: 28, height: 28, boxSizing: 'border-box', border: '1.5px solid currentColor',
        transform: 'rotate(-4deg)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--f-mono)', fontSize: 10.5, fontWeight: 500, letterSpacing: '.04em', lineHeight: 1,
      }}
    >
      {iniciales}
    </span>
    {texto ? (
      <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10.5, letterSpacing: '.06em', textTransform: 'lowercase' }}>{texto}</span>
    ) : null}
  </span>
);

export default Sello;
