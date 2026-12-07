import { WORDMARK, MONOGRAMA } from './logoPaths';

/**
 * <Logo /> · wordmark swaraya inline (hereda currentColor).
 * El cuadro superior de la «s» usa var(--bit): lima en noche, carbón en día.
 * NUNCA recrear el logo con texto ni ponerlo en mayúsculas.
 *   height   alto en px (el ancho sale del viewBox)
 *   variant  'wordmark' (por defecto) | 'monograma'
 */
const Logo = ({ height = 28, variant = 'wordmark', title = 'swaraya', className, style, ...rest }) => {
  const g = variant === 'monograma' ? MONOGRAMA : WORDMARK;
  const [, , vw, vh] = g.viewBox.split(' ').map(Number);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={g.viewBox}
      height={height}
      width={Math.round((height * vw) / vh * 100) / 100}
      role="img"
      aria-label={title}
      className={className}
      style={{ display: 'block', ...style }}
      {...rest}
    >
      <path fill="currentColor" fillRule="evenodd" d={g.d} />
      <rect className="bit" x={g.bit.x} y={g.bit.y} width={g.bit.w} height={g.bit.h} fill="var(--bit, #C8E824)" />
    </svg>
  );
};

export default Logo;
