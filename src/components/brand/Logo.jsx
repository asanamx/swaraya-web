import { WORDMARK, MONOGRAMA } from './logoPaths';

/**
 * <Logo /> · wordmark swaraya inline (hereda currentColor).
 * El cuadro superior de la «s» usa var(--bit): lima en noche, carbón en día.
 * NUNCA recrear el logo con texto ni ponerlo en mayúsculas.
 *   height   alto en px (el ancho sale del viewBox)
 *   variant  'wordmark' (por defecto) | 'monograma'
 *   snap     (solo wordmark) ajusta los dos cuadros a píxeles enteros de
 *            pantalla para que se vean nítidos en monitores 1x (nav). Las
 *            letras no cambian. Requiere que el SVG caiga en px enteros.
 */
const ENTRADA_EXT = 'M121.0,614.0L121.0,570.0L165.0,570.0L209.0,570.0L209.0,614.0L209.0,658.0L165.0,658.0L121.0,658.0L121.0,614.0Z';
const ENTRADA_INT = 'M184.0,614.0L184.0,595.0L165.0,595.0L146.0,595.0L146.0,614.0L146.0,633.0L165.0,633.0L184.0,633.0L184.0,614.0Z';

const Logo = ({ height = 28, variant = 'wordmark', title = 'swaraya', snap = false, className, style, ...rest }) => {
  const g = variant === 'monograma' ? MONOGRAMA : WORDMARK;
  const [, , vw, vh] = g.viewBox.split(' ').map(Number);
  let d = g.d;
  let bit = g.bit;
  let entrada = null;
  if (snap && variant !== 'monograma' && d.includes(ENTRADA_EXT)) {
    const k = vh / height; // unidades por píxel
    const px = (v) => Math.round(v / k) * k;
    const lado = Math.max(1, Math.round(g.bit.w / k));
    bit = { x: px(g.bit.x), y: px(g.bit.y), w: lado * k, h: lado * k };
    // Bit de entrada: mismo lado, borde de 1 px y hueco centrado.
    const ext = Math.max(3, lado);
    const hueco = Math.max(1, ext - 2);
    const ex = px(121), ey = px(570);
    entrada = `M${ex} ${ey}h${ext * k}v${ext * k}h${-ext * k}z M${ex + k} ${ey + k}v${hueco * k}h${hueco * k}v${-hueco * k}z`;
    d = d.replace(ENTRADA_EXT, '').replace(ENTRADA_INT, '');
  }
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
      <path fill="currentColor" fillRule="evenodd" d={d} />
      {entrada && <path fill="currentColor" fillRule="evenodd" d={entrada} shapeRendering="crispEdges" />}
      <rect className="bit" x={bit.x} y={bit.y} width={bit.w} height={bit.h} fill="var(--bit, #C8E824)" shapeRendering={snap ? 'crispEdges' : undefined} />
    </svg>
  );
};

export default Logo;
