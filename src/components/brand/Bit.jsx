/**
 * <Bit state="on|ink|off|err" size={10} />
 *   on   lleno · var(--bit)        (lima en noche, carbón en día)
 *   ink  lleno · var(--text)
 *   off  vacío · contorno interior del 30% del tamaño en var(--bit-line)
 *   err  lleno · var(--error)
 */
const FILL = { on: 'var(--bit)', ink: 'var(--text)', err: 'var(--error)' };

const Bit = ({ state = 'on', size = 10, style, className, title, ...rest }) => {
  const base = { display: 'inline-block', flex: '0 0 auto', width: size, height: size, boxSizing: 'border-box', verticalAlign: 'middle' };
  const look = state === 'off'
    ? { background: 'transparent', border: `${Math.round(size * 0.3 * 100) / 100}px solid var(--bit-line)` }
    : { background: FILL[state] ?? FILL.on };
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
