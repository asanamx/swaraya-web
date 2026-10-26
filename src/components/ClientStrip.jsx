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
      const cols = Math.floor((w + STEP - CELL) / STEP);
      const rows = Math.floor((STRIP_H + STEP - CELL) / STEP);
      const ox = Math.floor((w - (cols * STEP - (STEP - CELL))) / 2);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const h = hash2(i + 11, j + 101);
          const x = ox + i * STEP, y = j * STEP;
          if (h > 0.988) {
            ctx.fillStyle = h > 0.996 ? '#c8e824' : 'rgba(200,232,36,.55)'; // chispa lima ocasional
          } else {
            const a = 0.025 + hash2(i * 3 + 7, j * 5 + 13) * 0.07;       // tinta 2.5% – 9.5%
            ctx.fillStyle = `rgba(13,15,14,${a.toFixed(3)})`;
          }
          ctx.fillRect(x, y, CELL, CELL);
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
          marginRight: 28,
          fontFamily: 'var(--display)',
          fontWeight: 500,
          fontSize: 20,
          lineHeight: 1.2,
          letterSpacing: '-0.01em',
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
        backgroundImage: 'radial-gradient(rgba(13,15,14,.13) 1px, transparent 1px)',
        backgroundSize: '10px 10px',
      }}
    >
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 px-5 md:px-8 pt-7 pb-5">
        <p
          className="shrink-0 m-0 md:max-w-[250px]"
          style={{ fontFamily: 'var(--ui)', fontSize: 15, lineHeight: 1.45, color: 'rgba(13,15,14,.68)' }}
        >
          Equipos que ya deciden con su propio criterio.
        </p>
        <div
          className="relative flex-1 min-w-0 overflow-hidden"
          style={{
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)',
            maskImage: 'linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)',
          }}
          data-testid="client-marquee"
        >
          <div className="franja-loop flex w-max">
            <Nombres />
            <Nombres hidden />
          </div>
        </div>
      </div>
      <div className="px-5 md:px-8 pb-5">
        <div className="w-full overflow-hidden">
          <PixelStrip />
        </div>
      </div>
    </div>
  </section>
);

export default ClientStrip;
