'use client';

/**
 * PersonajeRotator · un personaje de agente a la vez (nueve de los doce de
 * swaraya-personajes-v7.json), en el lugar donde antes rotaba el glifo.
 *
 * Versión sobria: sin piso y sin caminar. El personaje está quieto; lo único
 * que se mueve es su piloto lima, que parpadea. Al terminar su turno se
 * desvanece y aparece el siguiente (fade out / fade in). Caminar queda
 * reservado al Bit que llega a Contacto. El texto tiene caja fija.
 * Un solo bit lima a la vez. Con prefers-reduced-motion queda fijo el primero,
 * con el piloto encendido y sin parpadeo.
 */
import { useEffect, useState } from 'react';
import { AgentCharacter, LISTA } from '@/components/personajes/personajes';

// En la portada se omiten Salud, Alimentos y Bit (el JSON no se toca).
const OMITIDOS = ['medicina', 'cocina', 'bit'];
const ROTA = LISTA.filter((p) => !OMITIDOS.includes(p.id));

// Textos más cortos solo para la portada (el JSON no se toca).
const CUBRE = { ventas: 'Prospección y seguimiento' };

const TURNO_MS = 3200;
const FADE_MS = 450;

// Parpadeo del piloto (mismo ritmo que sw-parpadeo de personajes.css).
const CSS = `
@keyframes pr-blink{0%,49.9%{opacity:1}50%,100%{opacity:.2}}
.pr-fig .sw-personaje>svg:last-child rect{animation:pr-blink 1s linear infinite}
@media (prefers-reduced-motion:reduce){.pr-fig .sw-personaje>svg:last-child rect{animation:none}}
`;

export default function PersonajeRotator({ size = 5, label = 260, lines = 2, align = 'right' }) {
  const [quieto, setQuieto] = useState(false);
  const [i, setI] = useState(0);
  const [saliendo, setSaliendo] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fn = () => setQuieto(mq.matches);
    fn();
    mq.addEventListener?.('change', fn);
    return () => mq.removeEventListener?.('change', fn);
  }, []);

  useEffect(() => {
    if (quieto) { setI(0); setSaliendo(false); return undefined; }
    let t;
    const id = setInterval(() => {
      setSaliendo(true);
      t = setTimeout(() => { setI((n) => (n + 1) % ROTA.length); setSaliendo(false); }, FADE_MS);
    }, TURNO_MS);
    return () => { clearInterval(id); clearTimeout(t); };
  }, [quieto]);

  const p = ROTA[i % ROTA.length];
  const fade = { opacity: saliendo ? 0 : 1, transition: `opacity ${FADE_MS}ms cubic-bezier(.2,.7,.2,1)` };

  return (
    <div aria-live="off" style={{ display: 'flex', flexDirection: 'column', alignItems: align === 'right' ? 'flex-end' : 'flex-start', gap: 14 }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="pr-fig" style={{ lineHeight: 0, ...fade }}>
        <AgentCharacter key={p.id} id={p.id} size={size} tema="noche" estado="produccion" title={p.nombre} />
      </div>
      <p className="nota" style={{ margin: 0, width: label, maxWidth: '100%', minHeight: `${lines * 1.5}em`, textAlign: align, ...fade }}>
        <b>{p.nombre}</b><br />{(CUBRE[p.id] ?? p.cubre).toLowerCase()}
      </p>
    </div>
  );
}
