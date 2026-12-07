import { seeded, r2 } from './seed';

/**
 * <PenMark width height seed /> · óvalo dibujado a mano.
 * 30 puntos sobre una elipse con radio variado ±3% (generador con semilla
 * (s*9301+49297)%233280). Arranca en -2.6 rad, recorre 2.08π (se pasa del
 * inicio) y baja 3px al final. Trazo var(--mark) 1.8px, puntas redondas.
 * Determinista: idéntico en servidor y cliente.
 */
const N = 30;

export const penPath = (width, height, seed = 1) => {
  const rnd = seeded(seed);
  const pad = 3;
  const cx = width / 2;
  const cy = (height - 3) / 2;
  const rx = width / 2 - pad;
  const ry = (height - 3) / 2 - pad;
  const pts = [];
  for (let i = 0; i < N; i++) {
    const k = i / (N - 1);
    const t = -2.6 + k * 2.08 * Math.PI;
    const f = 1 + (rnd() * 2 - 1) * 0.03;
    pts.push([cx + Math.cos(t) * rx * f, cy + Math.sin(t) * ry * f + 3 * k * k * k]);
  }
  // Curva suave: cuadráticas con punto medio (trazo continuo de pluma).
  let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 1; i < N - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q${r2(pts[i][0])} ${r2(pts[i][1])} ${r2(mx)} ${r2(my)}`;
  }
  d += ` L${r2(pts[N - 1][0])} ${r2(pts[N - 1][1])}`;
  return d;
};

const PenMark = ({ width = 160, height = 56, seed = 1, style, className, pathClassName, pathStyle }) => (
  <svg
    width={width}
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    fill="none"
    aria-hidden="true"
    className={className}
    style={{ overflow: 'visible', display: 'block', ...style }}
  >
    <path d={penPath(width, height, seed)} pathLength={1} className={pathClassName} style={pathStyle} stroke="var(--mark)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

export default PenMark;
