/**
 * CampoBits · campo 8×6 de bits del hero original (sin forma de personaje):
 * 0 vacío · 1 tinta (bits de entrada) · 2 lima (el bit de salida, uno solo).
 * Se enciende con la entrada del hero (.hx-anim/.hx-go) en un orden fijo
 * (semilla), con el lima al final. Clases y estilos: .hx-grid / .hx-cell (Hero).
 *
 * paso (opcional): en cada paso, una cadena de bits de entrada se apaga y se
 * vuelve a encender, uno tras otro y acercándose al lima (entra un dato);
 * al final de la cadena parpadea el lima (sale la decisión).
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

const TINTA = [];
let LIMA = { x: 0, y: 0 };
CAMPO.forEach((r, y) => r.forEach((v, x) => { if (v === 1) TINTA.push({ x, y }); if (v === 2) LIMA = { x, y }; }));

export const ESLABON_MS = 90; // separación entre bits de la cadena
export const LARGO = 6; // bits de entrada por cadena
export const LIMA_DELAY_MS = LARGO * ESLABON_MS + 80;

// Cadena determinista por paso: 6 bits de entrada, del más lejano al lima al más cercano.
const cadena = (paso) => {
  const rnd = seeded(1000 + paso);
  const pool = [...TINTA];
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const d = (c) => Math.hypot(c.x - LIMA.x, c.y - LIMA.y);
  const sel = pool.slice(0, LARGO).sort((a, b) => d(b) - d(a));
  const m = {};
  sel.forEach((c, i) => { m[c.y * 8 + c.x] = i; });
  return m;
};

const CampoBits = ({ rows = 6, className, paso = 0 }) => {
  const ch = paso > 0 ? cadena(paso) : {};
  const ab = paso % 2 ? 'a' : 'b'; // alterna el nombre para reiniciar la animación
  return (
    <div className={className} aria-hidden="true">
      {CAMPO.slice(0, rows).flatMap((r, y) => r.map((v, x) => {
        const id = y * 8 + x;
        const style = v ? { transitionDelay: `${300 + ORDEN[id] * 15}ms` } : undefined;
        let anim;
        if (paso > 0 && v === 1 && ch[id] !== undefined) anim = `hx-c${ab} 240ms steps(1,end) ${ch[id] * ESLABON_MS}ms`;
        if (paso > 0 && v === 2) anim = `hx-p${ab} 640ms steps(1,end) ${LIMA_DELAY_MS}ms`;
        return <span key={`${y}-${x}`} className="hx-cell" data-v={v} style={anim ? { ...style, animation: anim } : style} />;
      }))}
    </div>
  );
};

export default CampoBits;
