'use client';

/**
 * ClientStrip — franja de clientes bajo el hero.
 *
 * · Líneas superior e inferior de 1px rgba(13,15,14,.10); contenedor de
 *   1200px con bordes laterales de 1px; fondo de puntos de 10px.
 * · Carrusel infinito: lista duplicada, translateX 0 → -50%, 38s lineal.
 *   Cada nombre lleva su separación como margen derecho (28px), así las dos
 *   mitades miden exactamente lo mismo y el loop no salta.
 * · Tira estática de píxeles grises (celdas 7px, paso 9px, tinta 2.5%–9.5%)
 *   con alguna chispa lima, dibujada una vez con un hash fijo por celda.
 *
 * NOTA: nombres TEMPORALES — reemplazar por clientes reales con su permiso.
 */

import { useEffect, useRef } from 'react';

// TEMPORALES — a reemplazar por clientes reales con su permiso.
const CLIENTES = [
  'Quru Desarrollos',
  'Clínica Valtierra',
  'Ruiz & Asociados',
  'Logística Brío',
  'Hotel Casa Ocre',
  'Grupo Alimentario Sierra',
  'Colegio Atlas',
  'Seguros Vértice',
  'Ferretería La Industrial',
  'Café Nativo',
];

const CELL = 7;
const STEP = 9;
const STRIP_H = 36;

const hash2 = (x, y) => {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};

const PixelStrip = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const draw = () => {
      const w = Math.ceil(canvas.parentElement.getBoundingClientRect().width);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr; canvas.height = STRIP_H * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${STRIP_H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, STRIP_H);
      // Referencia: rejilla desde el origen (+1px), 0.6% de chispas lima al 70%.
      const cols = Math.ceil(w / STEP);
      const rows = Math.ceil(STRIP_H / STEP);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          if (hash2(i + 11, j + 101) < 0.006) {
            ctx.fillStyle = 'rgba(200,232,36,0.7)';
          } else {
            const a = 0.025 + hash2(i * 3 + 7, j * 5 + 13) * 0.07;       // tinta 2.5% – 9.5%
            ctx.fillStyle = `rgba(13,15,14,${a.toFixed(3)})`;
          }
          ctx.fillRect(i * STEP + 1, j * STEP + 1, CELL, CELL);
        }
      }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas.parentElement);
    return () => ro.disconnect();
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="block" style={{ height: STRIP_H }} />;
};

const Nombres = ({ hidden = false }) => (
  <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
    {CLIENTES.map((n) => (
      <li
        key={n}
        className="whitespace-nowrap"
        style={{
          flex: '0 0 auto',
          padding: '0 28px',
          fontFamily: 'var(--display)',
          fontWeight: 500,
          fontSize: 20,
          lineHeight: 1.2,
          letterSpacing: '-0.02em',
          color: 'rgba(13,15,14,.72)',
        }}
      >
        {n}
      </li>
    ))}
  </ul>
);

const ClientStrip = () => (
  <section
    aria-label="Clientes"
    data-testid="client-strip"
    style={{ borderTop: '1px solid rgba(13,15,14,.10)', borderBottom: '1px solid rgba(13,15,14,.10)', background: 'var(--blanco)' }}
  >
    <div
      className="mx-auto"
      style={{
        maxWidth: 1200,
        borderLeft: '1px solid rgba(13,15,14,.10)',
        borderRight: '1px solid rgba(13,15,14,.10)',
      }}
    >
      <div style={{ padding: '18px 0 20px', overflow: 'hidden', backgroundImage: 'radial-gradient(rgba(13,15,14,.13) 1px, transparent 1px)', backgroundSize: '10px 10px' }}>
        <p
          style={{ fontFamily: 'var(--ui)', fontSize: 15, lineHeight: 1.4, color: 'rgba(13,15,14,.68)', margin: '0 24px 14px', maxWidth: 590 }}
        >
          Equipos que ya deciden con su propio criterio.
        </p>
        <div
          className="relative overflow-hidden"
          style={{
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
            maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
          }}
          data-testid="client-marquee"
        >
          <div className="franja-loop flex w-max items-center">
            <Nombres />
            <Nombres hidden />
          </div>
        </div>
      </div>
      <div className="w-full overflow-hidden" style={{ borderTop: '1px solid rgba(13,15,14,.10)' }}>
        <PixelStrip />
      </div>
    </div>
  </section>
);

export default ClientStrip;
