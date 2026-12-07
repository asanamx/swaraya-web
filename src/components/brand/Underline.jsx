import { seeded, r2 } from './seed';

/**
 * <Underline width seed /> · subrayado ondulado a mano.
 * Cuadráticas cada 12px, amplitud 2–5px (alternando arriba/abajo), trazo
 * var(--mark) 2px. Semilla fija: idéntico en servidor y cliente.
 */
const H = 12;

export const underPath = (width, seed = 1) => {
  const rnd = seeded(seed);
  const mid = H / 2;
  let d = `M0 ${mid}`;
  let dir = -1;
  for (let x = 0; x < width; x += 12) {
    const seg = Math.min(12, width - x);
    const amp = 2 + rnd() * 3;
    d += ` Q${r2(x + seg / 2)} ${r2(mid + dir * amp)} ${r2(x + seg)} ${mid}`;
    dir = -dir;
  }
  return d;
};

// fluid: el SVG se estira al 100% del contenedor (la palabra) sin engrosar el trazo.
const Underline = ({ width = 200, seed = 1, fluid = false, style, className, pathClassName, pathStyle }) => (
  <svg
    width={fluid ? '100%' : width}
    height={H}
    preserveAspectRatio={fluid ? 'none' : undefined}
    viewBox={`0 0 ${width} ${H}`}
    fill="none"
    aria-hidden="true"
    className={className}
    style={{ overflow: 'visible', display: 'block', ...style }}
  >
    <path d={underPath(width, seed)} pathLength={1} className={pathClassName} style={pathStyle} stroke="var(--mark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" vectorEffect={fluid ? 'non-scaling-stroke' : undefined} />
  </svg>
);

export default Underline;
