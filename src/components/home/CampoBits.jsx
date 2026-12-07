/**
 * CampoBits · campo 8×6 de bits del hero original (sin forma de personaje):
 * 0 vacío · 1 tinta (bits de entrada) · 2 lima (el bit de salida, uno solo).
 * Se enciende con la entrada del hero (.hx-anim/.hx-go) en un orden fijo
 * (semilla), con el lima al final. Clases y estilos: .hx-grid / .hx-cell (Hero).
 *
 * paso (opcional): en cada paso el lima se apaga en su lugar (contorno) y un
 * lima viajero entra por la izquierda, cruza el campo cuadro por cuadro y
 * llega a su lugar sin ir en línea recta, donde parpadea (sale la decisión).
 * chispa (opcional): 1 o 2 bits de entrada se apagan un momento (ambiente).
 * Siempre un solo lima.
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

let LIMA = { x: 0, y: 0 };
CAMPO.forEach((r, y) => r.forEach((v, x) => { if (v === 2) LIMA = { x, y }; }));

export const PASO_MS = 100; // un salto del lima viajero

const FILAS = [0, 4, 1, 5, 2, 3]; // cada paso entra por una fila distinta
const rng = (n) => { const r = seeded(n * 7919 + 17); r(); r(); return r; };

// Recorrido determinista por paso, no en línea recta: entra por la columna 0
// y deambula hacia la derecha (a veces sube o baja) sin repetir cuadros,
// hasta llegar al lima.
export const recorrido = (paso) => {
  const rnd = rng(paso);
  let x = 0;
  let y = FILAS[paso % FILAS.length];
  const path = [{ x, y }];
  const visto = new Set([`${x},${y}`]);
  let guard = 0;
  while ((x !== LIMA.x || y !== LIMA.y) && guard < 40) {
    guard += 1;
    let nx = x; let ny = y;
    if (x < LIMA.x && (rnd() < 0.55 || y === LIMA.y)) nx = x + 1;
    else if (x < LIMA.x) ny = y + (rnd() < 0.5 ? -1 : 1);
    else ny = y + Math.sign(LIMA.y - y);
    if (ny < 0 || ny >= CAMPO.length || visto.has(`${nx},${ny}`)) { nx = x + (x < LIMA.x ? 1 : 0); ny = nx === x ? y + Math.sign(LIMA.y - y) : y; }
    x = nx; y = ny;
    visto.add(`${x},${y}`);
    path.push({ x, y });
  }
  return path; // el último es el lima
};
export const llegada = (paso) => (recorrido(paso).length - 1) * PASO_MS;

// Parpadeo ambiental: en cada chispa, 1 o 2 bits de entrada se apagan un momento.
const TINTA = [];
CAMPO.forEach((r, y) => r.forEach((v, x) => { if (v === 1) TINTA.push(y * 8 + x); }));
const apagados = (chispa) => {
  if (!chispa) return {};
  const rnd = rng(5000 + chispa);
  const n = rnd() < 0.5 ? 1 : 2;
  const m = {};
  for (let i = 0; i < n; i += 1) m[TINTA[Math.floor(rnd() * TINTA.length)]] = i * 160;
  return m;
};

const CampoBits = ({ rows = 6, className, paso = 0, chispa = 0 }) => {
  const ab = paso % 2 ? 'a' : 'b'; // alterna el nombre para reiniciar la animación
  const cd = chispa % 2 ? 'a' : 'b';
  const off = apagados(chispa);
  const orden = {};
  let arrive = 0;
  if (paso > 0) {
    const p = recorrido(paso);
    p.forEach((c, i) => { orden[c.y * 8 + c.x] = i; });
    arrive = (p.length - 1) * PASO_MS;
  }
  return (
    <div className={className} aria-hidden="true">
      {CAMPO.slice(0, rows).flatMap((r, y) => r.map((v, x) => {
        const id = y * 8 + x;
        const style = v ? { transitionDelay: `${300 + ORDEN[id] * 15}ms` } : undefined;
        let anim;
        if (paso > 0 && v !== 2 && orden[id] !== undefined) anim = `hx-v${ab} ${PASO_MS}ms steps(1,end) ${orden[id] * PASO_MS}ms`;
        if (!anim && v === 1 && off[id] !== undefined) anim = `hx-o${cd} 420ms steps(1,end) ${off[id]}ms`;
        if (paso > 0 && v === 2) anim = `hx-o${ab} ${arrive}ms steps(1,end) 0ms, hx-p${ab} 640ms steps(1,end) ${arrive}ms`;
        return <span key={`${y}-${x}`} className="hx-cell" data-v={v} style={anim ? { ...style, animation: anim } : style} />;
      }))}
    </div>
  );
};

export default CampoBits;
