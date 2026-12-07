/**
 * CampoBits · campo 8×6 de bits del hero original (sin forma de personaje):
 * 0 vacío · 1 tinta (bits de entrada) · 2 lima (el bit de salida, uno solo).
 * Se enciende con la entrada del hero (.hx-anim/.hx-go) en un orden fijo
 * (semilla), con el lima al final. Clases y estilos: .hx-grid / .hx-cell (Hero).
 *
 * paso (opcional): en cada paso el lima se apaga en su lugar (contorno) y un
 * lima viajero entra por la izquierda, cruza el campo cuadro por cuadro y
 * llega a su lugar, donde parpadea (sale la decisión). Siempre un solo lima.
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

export const PASO_MS = 85; // un salto del lima viajero

// Recorrido determinista por paso: entra por una fila distinta en la columna 0,
// avanza a la derecha hasta la columna del lima y sube o baja hasta él.
export const recorrido = (paso) => {
  const FILAS = [0, 4, 1, 5, 2, 3]; // cada paso entra por una fila distinta
  const r0 = FILAS[paso % FILAS.length];
  const path = [];
  for (let x = 0; x <= LIMA.x; x += 1) path.push({ x, y: r0 });
  const dir = Math.sign(LIMA.y - r0);
  for (let y = r0 + dir; dir !== 0 && y !== LIMA.y + dir; y += dir) path.push({ x: LIMA.x, y });
  return path; // el último es el lima
};
export const llegada = (paso) => (recorrido(paso).length - 1) * PASO_MS;

const CampoBits = ({ rows = 6, className, paso = 0 }) => {
  const ab = paso % 2 ? 'a' : 'b'; // alterna el nombre para reiniciar la animación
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
        if (paso > 0 && v === 2) anim = `hx-o${ab} ${arrive}ms steps(1,end) 0ms, hx-p${ab} 640ms steps(1,end) ${arrive}ms`;
        return <span key={`${y}-${x}`} className="hx-cell" data-v={v} style={anim ? { ...style, animation: anim } : style} />;
      }))}
    </div>
  );
};

export default CampoBits;
