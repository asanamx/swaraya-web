'use client';

/**
 * PersonajeRotator · un personaje de agente a la vez (nueve de los doce de
 * swaraya-personajes-v7.json), en el lugar donde antes rotaba el glifo.
 *
 * Versión sobria: el personaje trabaja en su lugar, sobre el piso (línea de
 * 1 px, como las cotas), rebota y enciende su piloto lima; al terminar su
 * turno se cambia por el siguiente con un corte seco (sin caminar ni
 * desvanecer). Caminar queda reservado al Bit que llega a Contacto, para que
 * el movimiento cuente una sola historia. El texto tiene caja fija.
 * Un solo bit lima a la vez. Con prefers-reduced-motion queda fijo el primero.
 */
import { useEffect, useState } from 'react';
import { AgentCharacter, LISTA } from '@/components/personajes/personajes';

// En la portada se omiten Salud, Alimentos y Bit (el JSON no se toca).
const OMITIDOS = ['medicina', 'cocina', 'bit'];
const ROTA = LISTA.filter((p) => !OMITIDOS.includes(p.id));

const TURNO_MS = 3200;

export default function PersonajeRotator({ size = 5, stage = 240, label = 260, lines = 2, align = 'right' }) {
  const [quieto, setQuieto] = useState(false);
  const [i, setI] = useState(0);

  const gap = Math.max(1, Math.round(size * 0.28));
  const S = 20 * size - gap;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fn = () => setQuieto(mq.matches);
    fn();
    mq.addEventListener?.('change', fn);
    return () => mq.removeEventListener?.('change', fn);
  }, []);

  useEffect(() => {
    if (quieto) { setI(0); return undefined; }
    const id = setInterval(() => setI((n) => (n + 1) % ROTA.length), TURNO_MS);
    return () => clearInterval(id);
  }, [quieto]);

  const p = ROTA[i % ROTA.length];

  return (
    <div aria-live="off" style={{ display: 'flex', flexDirection: 'column', alignItems: align === 'right' ? 'flex-end' : 'flex-start', gap: 14 }}>
      <div style={{ position: 'relative', width: stage, height: S, borderBottom: '1px solid var(--text-3)' }}>
        <div key={p.id} style={{ position: 'absolute', right: 0, bottom: 0, lineHeight: 0 }}>
          <AgentCharacter id={p.id} size={size} tema="noche" animado={!quieto} estado="produccion" title={p.nombre} />
        </div>
      </div>
      <p className="nota" style={{ margin: 0, width: label, maxWidth: '100%', minHeight: `${lines * 1.5}em`, textAlign: align }}>
        <b>{p.nombre}</b><br />{p.cubre.toLowerCase()}
      </p>
    </div>
  );
}
