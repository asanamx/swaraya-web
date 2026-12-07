/**
 * <BitTexture /> · textura de bits sobre el lima, solo en zonas.
 * Cada cúmulo nace de un punto de anclaje (esquina o borde) y se dispersa:
 * denso junto al ancla, vacío hacia fuera. La mayoría de los cuadritos son
 * tinta muy transparente; unos pocos más marcados y, rara vez, uno sólido
 * (el bit). Estático, semilla fija (idéntico en servidor y cliente).
 *
 *   w, h     tamaño del cúmulo en px
 *   ax, ay   ancla dentro del cúmulo, 0–1 (0,1 = esquina inferior izquierda)
 *   reach    radio de dispersión en px
 */
import { seeded } from './seed';

const CELL = 12;
const SQ = 10;

const cluster = (w, h, ax, ay, reach, seed) => {
  const rnd = seeded(seed);
  const out = [];
  const cols = Math.floor(w / CELL);
  const rows = Math.floor(h / CELL);
  const axp = ax * w;
  const ayp = ay * h;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = c * CELL;
      const y = r * CELL;
      const d = Math.hypot(x + SQ / 2 - axp, y + SQ / 2 - ayp) / reach;
      const p = d >= 1 ? 0 : 0.82 * (1 - d) ** 1.7;
      const a = rnd();
      const t = rnd();
      if (a < p) out.push({ x, y, o: t < 0.04 ? 1 : t < 0.3 ? 0.24 : 0.1 });
    }
  }
  return out;
};

const BitTexture = ({ w = 480, h = 300, ax = 0, ay = 1, reach = 380, seed = 1, className, style }) => {
  const cells = cluster(w, h, ax, ay, reach, seed);
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden="true"
      className={className}
      style={{ position: 'absolute', pointerEvents: 'none', ...style }}
    >
      {cells.map((k) => (
        <rect key={`${k.x}-${k.y}`} x={k.x} y={k.y} width={SQ} height={SQ} fill="#101010" fillOpacity={k.o} />
      ))}
    </svg>
  );
};

export default BitTexture;
