/**
 * CampoBits · campo 8×6 de bits del hero original (sin forma de personaje):
 * 0 vacío · 1 tinta (bits de entrada) · 2 lima (el bit de salida, uno solo).
 * Se enciende con la entrada del hero (.hx-anim/.hx-go) en un orden fijo
 * (semilla), con el lima al final. Clases y estilos: .hx-grid / .hx-cell (Hero).
 */
import { seeded } from '@/components/brand/seed';

const CAMPO = [
  [0, 0, 1, 0, 0, 1, 0, 0],
  [0, 1, 1, 0, 0, 1, 1, 0],
  [0, 1, 1, 0, 0, 2, 1, 0],
  [0, 1, 1, 0, 0, 1, 1, 0],
  [0, 1, 1, 0, 0, 1, 1, 0],
  [0, 1, 0, 0, 0, 1, 0, 0],
];

const ORDEN = (() => {
  const on = [];
  CAMPO.forEach((r, y) => r.forEach((v, x) => { if (v === 1) on.push(y * 8 + x); }));
  const rnd = seeded(41);
  for (let i = on.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [on[i], on[j]] = [on[j], on[i]]; }
  const rank = {};
  on.forEach((id, k) => { rank[id] = k; });
  CAMPO.forEach((r, y) => r.forEach((v, x) => { if (v === 2) rank[y * 8 + x] = on.length; }));
  return rank;
})();

const CampoBits = ({ rows = 6, className }) => (
  <div className={className} aria-hidden="true">
    {CAMPO.slice(0, rows).flatMap((r, y) => r.map((v, x) => (
      <span key={`${y}-${x}`} className="hx-cell" data-v={v} style={v ? { transitionDelay: `${300 + ORDEN[y * 8 + x] * 15}ms` } : undefined} />
    )))}
  </div>
);

export default CampoBits;
