import Bit from './Bit';

/** <Kicker>texto</Kicker> · bit «on» de 8px + etiqueta mono en --text-3. */
const Kicker = ({ children, bit = 'on', className = '', style, ...rest }) => (
  <div className={`inline-flex items-center ${className}`} style={{ gap: 10, ...style }} {...rest}>
    <Bit state={bit} size={8} />
    <span className="mono-label" style={{ color: 'var(--text-3)' }}>{children}</span>
  </div>
);

export default Kicker;
