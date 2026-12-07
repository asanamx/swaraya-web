'use client';

/**
 * PersonajeRotator · un personaje de agente a la vez (nueve de los doce de
 * swaraya-personajes-v7.json), en el lugar donde antes rotaba el glifo.
 * El que está en turno rebota (dos cuadros, personajes.css) y enciende su
 * piloto lima; luego cede el turno con un fundido. Un solo bit lima a la vez.
 * Con prefers-reduced-motion queda fijo el primero, quieto y encendido.
 */
import { useEffect, useState } from 'react';
import { AgentCharacter, LISTA } from '@/components/personajes/personajes';

// En la portada se omiten Salud, Alimentos y Bit (el JSON no se toca).
const OMITIDOS = ['medicina', 'cocina', 'bit'];
const ROTA = LISTA.filter((p) => !OMITIDOS.includes(p.id));

const TURNO_MS = 2600;
const FUNDIDO_MS = 450;

export default function PersonajeRotator({ size = 4, align = 'right' }) {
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
      t = setTimeout(() => { setI((n) => (n + 1) % ROTA.length); setSaliendo(false); }, FUNDIDO_MS);
    }, TURNO_MS);
    return () => { clearInterval(id); clearTimeout(t); };
  }, [quieto]);

  const p = ROTA[i];
  const fade = { opacity: saliendo ? 0 : 1, transition: `opacity ${FUNDIDO_MS}ms cubic-bezier(.2,.7,.2,1)` };

  return (
    <div aria-live="off" style={{ display: 'flex', flexDirection: 'column', alignItems: align === 'right' ? 'flex-end' : 'flex-start', gap: 14 }}>
      <div key={p.id} style={fade}>
        <AgentCharacter id={p.id} size={size} tema="noche" animado={!quieto} estado="produccion" title={p.nombre} />
      </div>
      <p className="nota" style={{ margin: 0, textAlign: align, ...fade }}>
        <b>{p.nombre}</b><br />{p.cubre.toLowerCase()}
      </p>
    </div>
  );
}
