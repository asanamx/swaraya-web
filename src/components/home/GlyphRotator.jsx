'use client';

/**
 * GlyphRotator · un solo glifo de agente a la vez (Conversa → Produce → Vigila).
 * Cada glifo ejecuta su gesto (de abajo hacia arriba), enciende su bit central
 * en lima, lo sostiene y cede el turno con un fundido. Bits pequeños (size = px por bit).
 * Con prefers-reduced-motion queda fijo el primer glifo, ya encendido.
 */
import { useEffect, useState } from 'react';
import { AnimatedGlyph } from '@/components/GlyphHero';

const FAMILIAS = [
  { id: 'conversa', nombre: 'Conversa', linea: 'habla con personas', pasos: 5 },
  { id: 'produce', nombre: 'Produce', linea: 'entrega piezas y documentos', pasos: 4 },
  { id: 'vigila', nombre: 'Vigila', linea: 'avisa cuando algo sale de rango', pasos: 4 },
];
const PASO_MS = 360;
const PAUSA = 6; // cuadros encendido antes de ceder el turno
const FUNDIDO = 2; // cuadros de salida

export default function GlyphRotator({ size = 12, align = 'right', className }) {
  const [quieto, setQuieto] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setQuieto(mq.matches);
    if (mq.matches) return undefined;
    const id = setInterval(() => setTick((n) => n + 1), PASO_MS);
    return () => clearInterval(id);
  }, []);

  const dur = FAMILIAS.map((f) => f.pasos + PAUSA + FUNDIDO);
  const ciclo = dur.reduce((a, b) => a + b, 0);
  let resto = tick % ciclo;
  let i = 0;
  while (resto >= dur[i]) { resto -= dur[i]; i++; }
  const f = FAMILIAS[quieto ? 0 : i];
  const saliendo = !quieto && resto >= f.pasos + PAUSA;
  const paso = quieto ? f.pasos : Math.min(resto, f.pasos);

  return (
    <div
      className={className}
      aria-live="off"
      style={{ display: 'flex', flexDirection: 'column', alignItems: align === 'right' ? 'flex-end' : 'flex-start', gap: 14 }}
    >
      <div
        key={f.id}
        style={{ opacity: saliendo ? 0 : 1, transform: saliendo ? 'translateY(-4px)' : 'none', transition: 'opacity .5s cubic-bezier(.2,.7,.2,1), transform .5s cubic-bezier(.2,.7,.2,1)' }}
      >
        <AnimatedGlyph familia={f.id} paso={paso} size={size} tema="noche" />
      </div>
      <p className="nota" style={{ margin: 0, textAlign: align, opacity: saliendo ? 0 : 1, transition: 'opacity .5s' }}>
        <b>{f.nombre}</b><br />{f.linea}
      </p>
    </div>
  );
}
