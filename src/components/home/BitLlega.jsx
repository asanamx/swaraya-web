'use client';

/**
 * BitLlega · el Bit (personaje de swaraya-personajes-v7.json) llega a Contacto.
 * Una sola vez, al entrar la sección en pantalla: entra caminando desde el
 * borde izquierdo de la ventana sobre el borde inferior del lima (su piso) y
 * se detiene alineado al inicio del contenido, bajo hola@swaraya.ai. Ahí se
 * queda quieto. Tinta sobre lima (tema día), sin piloto lima.
 * Paso a saltos de dos bits. Con prefers-reduced-motion aparece ya en su lugar.
 */
import { useEffect, useRef, useState } from 'react';
import { AgentCharacter } from '@/components/personajes/personajes';
import useReveal from '@/hooks/useReveal';

const MS_POR_PASO = 60;

const CSS = `
.bl{position:absolute;left:0;right:0;bottom:0;pointer-events:none;z-index:1}
.bl-fig{display:inline-block;line-height:0;visibility:hidden}
.bl-fig.bl-on{visibility:visible}
@keyframes bl-in{from{transform:translateX(var(--from))}to{transform:none}}
.bl-fig.bl-walk{animation:bl-in var(--ms) steps(var(--steps),end) both}
.bl-fig.bl-walk .sw-animado .sw-a,.bl-fig.bl-walk .sw-animado .sw-b{animation-duration:.24s}
@media (prefers-reduced-motion:reduce){.bl-fig{animation:none !important}}
`;

export default function BitLlega({ size = 4 }) {
  const [ref, shown] = useReveal({ threshold: 0.35 });
  const fig = useRef(null);
  const [fase, setFase] = useState('fuera'); // fuera | camina | quieto
  const [walk, setWalk] = useState({ from: 0, steps: 1, ms: 0 });

  const gap = Math.max(1, Math.round(size * 0.28));
  const S = 20 * size - gap;

  useEffect(() => {
    if (!shown || fase !== 'fuera') return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setFase('quieto'); return undefined; }
    const left = fig.current?.getBoundingClientRect().left ?? 0;
    const dist = left + S;
    const steps = Math.max(1, Math.round(dist / (2 * size)));
    const ms = steps * MS_POR_PASO;
    setWalk({ from: -dist, steps, ms });
    setFase('camina');
    const t = setTimeout(() => setFase('quieto'), ms);
    return () => clearTimeout(t);
  }, [shown, fase, S, size]);

  return (
    <div ref={ref} className="bl" aria-hidden="true" data-testid="bit-llega">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="sx-in">
        <div
          ref={fig}
          className={`bl-fig${fase !== 'fuera' ? ' bl-on' : ''}${fase === 'camina' ? ' bl-walk' : ''}`}
          style={{ '--from': `${walk.from}px`, '--steps': walk.steps, '--ms': `${walk.ms}ms` }}
        >
          <AgentCharacter id="bit" size={size} tema="dia" animado={fase === 'camina'} title="Bit" />
        </div>
      </div>
    </div>
  );
}
