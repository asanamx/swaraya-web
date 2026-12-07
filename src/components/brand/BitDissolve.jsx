'use client';

/**
 * <BitDissolve /> · borde que se disuelve en bits.
 * Franja de cuadritos lima (var(--signal)) que continúa el bloque lima de
 * Contacto dentro del footer negro y se va apagando hacia abajo: muy densa
 * arriba, casi vacía abajo. Semilla fija (idéntica en servidor y cliente).
 * Se arma una sola vez al entrar en pantalla (useReveal); con
 * prefers-reduced-motion aparece directo en su estado final.
 */
import useReveal from '@/hooks/useReveal';
import { seeded } from './seed';

const CELL = 12;
const COLS = 160; // 2560 px: cubre pantallas anchas; el resto se recorta
const DENS = [0.9, 0.62, 0.36, 0.16, 0.05];

const CELLS = (() => {
  const rnd = seeded(41);
  const out = [];
  DENS.forEach((p, r) => {
    for (let c = 0; c < COLS; c += 1) {
      const on = rnd() < p;
      const jitter = rnd();
      if (on) out.push({ x: c * CELL, y: r * CELL, d: Math.round(r * 90 + jitter * 260) });
    }
  });
  return out;
})();

const CSS = `
.bd{position:absolute;left:0;right:0;top:0;height:${DENS.length * CELL}px;overflow:hidden;pointer-events:none;z-index:0}
.bd svg{display:block;height:100%;width:${COLS * CELL}px;position:absolute;left:50%;transform:translateX(-50%)}
.bd rect{fill:var(--signal,#C8E824);opacity:0;transform:scale(.4);transform-box:fill-box;transform-origin:center}
.bd[data-on="1"] rect{opacity:1;transform:none;transition:opacity .3s var(--ease-in,ease-out),transform .3s var(--ease-in,ease-out);transition-delay:var(--d)}
@media (prefers-reduced-motion:reduce){.bd rect{opacity:1;transform:none;transition:none !important}}
@media (max-width:640px){.bd{height:${DENS.length * 10}px}.bd svg{width:${COLS * 10}px}}
`;

const BitDissolve = () => {
  const [ref, shown] = useReveal({ threshold: 0.1 });
  return (
    <div ref={ref} className="bd" data-on={shown ? '1' : '0'} aria-hidden="true" data-testid="bit-dissolve">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <svg viewBox={`0 0 ${COLS * CELL} ${DENS.length * CELL}`} preserveAspectRatio="xMidYMin meet">
        {CELLS.map((k) => (
          <rect key={`${k.x}-${k.y}`} x={k.x} y={k.y} width={CELL} height={CELL} style={{ '--d': `${k.d}ms` }} />
        ))}
      </svg>
    </div>
  );
};

export default BitDissolve;
