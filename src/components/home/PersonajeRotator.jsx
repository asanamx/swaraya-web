'use client';

/**
 * PersonajeRotator · un personaje de agente a la vez (nueve de los doce de
 * swaraya-personajes-v7.json), en el lugar donde antes rotaba el glifo.
 * Cada turno: entra caminando desde la izquierda, se detiene y trabaja
 * (rebota y enciende su piloto lima), y sale caminando hacia la derecha;
 * entonces entra el siguiente. El paso va a saltos de bit (steps), con el
 * rebote de dos cuadros más rápido mientras camina. Un solo bit lima a la vez.
 * Con prefers-reduced-motion queda fijo el primero, quieto y encendido.
 */
import { useEffect, useState } from 'react';
import { AgentCharacter, LISTA } from '@/components/personajes/personajes';

// En la portada se omiten Salud, Alimentos y Bit (el JSON no se toca).
const OMITIDOS = ['medicina', 'cocina', 'bit'];
const ROTA = LISTA.filter((p) => !OMITIDOS.includes(p.id));

const CAMINA_MS = 900;
const TRABAJA_MS = 2200;
const PASOS = 9;

const CSS = `
@keyframes pr-in{from{transform:translateX(calc(var(--d) * -1));opacity:0}25%{opacity:1}to{transform:none;opacity:1}}
@keyframes pr-out{from{transform:none;opacity:1}75%{opacity:1}to{transform:translateX(var(--d));opacity:0}}
.pr-fig.pr-in{animation:pr-in ${CAMINA_MS}ms steps(${PASOS},end) both}
.pr-fig.pr-out{animation:pr-out ${CAMINA_MS}ms steps(${PASOS},end) both}
.pr-fig.pr-in .sw-animado .sw-a,.pr-fig.pr-out .sw-animado .sw-a{animation-duration:.36s}
.pr-fig.pr-in .sw-animado .sw-b,.pr-fig.pr-out .sw-animado .sw-b{animation-duration:.36s}
.pr-txt{transition:opacity .3s cubic-bezier(.2,.7,.2,1)}
@media (prefers-reduced-motion:reduce){.pr-fig{animation:none !important}}
`;

export default function PersonajeRotator({ size = 4, align = 'right' }) {
  const [quieto, setQuieto] = useState(false);
  const [i, setI] = useState(0);
  const [fase, setFase] = useState('work'); // in | work | out

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fn = () => setQuieto(mq.matches);
    fn();
    mq.addEventListener?.('change', fn);
    return () => mq.removeEventListener?.('change', fn);
  }, []);

  useEffect(() => {
    if (quieto) { setI(0); setFase('work'); return undefined; }
    const ms = fase === 'work' ? TRABAJA_MS : CAMINA_MS;
    const t = setTimeout(() => {
      if (fase === 'work') setFase('out');
      else if (fase === 'out') { setI((n) => (n + 1) % ROTA.length); setFase('in'); }
      else setFase('work');
    }, ms);
    return () => clearTimeout(t);
  }, [fase, quieto]);

  const p = ROTA[i % ROTA.length];
  const trabaja = quieto || fase === 'work';

  return (
    <div aria-live="off" style={{ display: 'flex', flexDirection: 'column', alignItems: align === 'right' ? 'flex-end' : 'flex-start', gap: 14 }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div
        key={`${p.id}-${fase === 'work' ? 'in' : fase}`}
        className={`pr-fig${fase === 'in' ? ' pr-in' : fase === 'out' ? ' pr-out' : ''}`}
        style={{ '--d': `${size * 14}px` }}
      >
        <AgentCharacter id={p.id} size={size} tema="noche" animado={!quieto} estado={trabaja ? 'produccion' : null} title={p.nombre} />
      </div>
      <p className="nota pr-txt" style={{ margin: 0, textAlign: align, opacity: trabaja ? 1 : 0 }}>
        <b>{p.nombre}</b><br />{p.cubre.toLowerCase()}
      </p>
    </div>
  );
}
