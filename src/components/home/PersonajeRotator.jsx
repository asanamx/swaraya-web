'use client';

/**
 * PersonajeRotator · un personaje de agente a la vez (nueve de los doce de
 * swaraya-personajes-v7.json), en el lugar donde antes rotaba el glifo.
 *
 * Escenario fijo con piso (línea de 1 px, como las cotas): cada turno el
 * personaje entra caminando por la izquierda, se detiene en el extremo
 * derecho y trabaja (rebota y enciende su piloto lima), y sale por el borde
 * derecho del escenario, que coincide con el borde del contenido. Sin
 * desvanecidos: el borde del escenario lo recorta (pixel art). El paso va a
 * saltos de dos bits y el rebote se acelera mientras camina.
 * El texto tiene caja fija (no cambia de ancho entre personajes).
 * Un solo bit lima a la vez. Con prefers-reduced-motion queda fijo el primero.
 */
import { useEffect, useState } from 'react';
import { AgentCharacter, LISTA } from '@/components/personajes/personajes';

// En la portada se omiten Salud, Alimentos y Bit (el JSON no se toca).
const OMITIDOS = ['medicina', 'cocina', 'bit'];
const ROTA = LISTA.filter((p) => !OMITIDOS.includes(p.id));

const TRABAJA_MS = 2400;
const MS_POR_PASO = 60;

const CSS = `
.pr-stage{position:relative;overflow:hidden;border-bottom:1px solid var(--text-3)}
.pr-fig{position:absolute;right:0;bottom:0;line-height:0}
@keyframes pr-in{from{transform:translateX(var(--from))}to{transform:none}}
@keyframes pr-out{from{transform:none}to{transform:translateX(var(--to))}}
.pr-fig.pr-in{animation:pr-in var(--in-ms) steps(var(--in-steps),end) both}
.pr-fig.pr-out{animation:pr-out var(--out-ms) steps(var(--out-steps),end) both}
.pr-fig.pr-in .sw-animado .sw-a,.pr-fig.pr-out .sw-animado .sw-a,
.pr-fig.pr-in .sw-animado .sw-b,.pr-fig.pr-out .sw-animado .sw-b{animation-duration:.24s}
@media (prefers-reduced-motion:reduce){.pr-fig{animation:none !important}}
`;

export default function PersonajeRotator({ size = 5, stage = 240, label = 260, lines = 2, align = 'right' }) {
  const [quieto, setQuieto] = useState(false);
  const [i, setI] = useState(0);
  const [fase, setFase] = useState('work'); // in | work | out

  // Tamaño del personaje (igual que AgentCharacter: n*p - gap).
  const gap = Math.max(1, Math.round(size * 0.28));
  const S = 20 * size - gap;
  const paso = 2 * size; // cada paso avanza dos bits
  const inSteps = Math.max(1, Math.round((stage) / paso));
  const outSteps = Math.max(1, Math.round((S + 1) / paso));
  const inMs = inSteps * MS_POR_PASO;
  const outMs = outSteps * MS_POR_PASO;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fn = () => setQuieto(mq.matches);
    fn();
    mq.addEventListener?.('change', fn);
    return () => mq.removeEventListener?.('change', fn);
  }, []);

  useEffect(() => {
    if (quieto) { setI(0); setFase('work'); return undefined; }
    const ms = fase === 'work' ? TRABAJA_MS : fase === 'in' ? inMs : outMs;
    const t = setTimeout(() => {
      if (fase === 'work') setFase('out');
      else if (fase === 'out') { setI((n) => (n + 1) % ROTA.length); setFase('in'); }
      else setFase('work');
    }, ms);
    return () => clearTimeout(t);
  }, [fase, quieto, inMs, outMs]);

  const p = ROTA[i % ROTA.length];
  const trabaja = quieto || fase === 'work';

  return (
    <div aria-live="off" style={{ display: 'flex', flexDirection: 'column', alignItems: align === 'right' ? 'flex-end' : 'flex-start', gap: 14 }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="pr-stage" style={{ width: stage, height: S }}>
        <div
          key={`${p.id}-${fase === 'work' ? 'in' : fase}`}
          className={`pr-fig${fase === 'in' ? ' pr-in' : fase === 'out' ? ' pr-out' : ''}`}
          style={{
            '--from': `${-stage}px`, '--to': `${S + 1}px`,
            '--in-ms': `${inMs}ms`, '--out-ms': `${outMs}ms`,
            '--in-steps': inSteps, '--out-steps': outSteps,
          }}
        >
          <AgentCharacter id={p.id} size={size} tema="noche" animado={!quieto} estado={trabaja ? 'produccion' : null} title={p.nombre} />
        </div>
      </div>
      <p
        className="nota"
        style={{ margin: 0, width: label, maxWidth: '100%', minHeight: `${lines * 1.5}em`, textAlign: align, visibility: trabaja ? 'visible' : 'hidden' }}
      >
        <b>{p.nombre}</b><br />{p.cubre.toLowerCase()}
      </p>
    </div>
  );
}
