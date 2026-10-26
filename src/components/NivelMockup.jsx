'use client';

/**
 * NivelMockup — interfaz real a escala para los tres niveles de criterio.
 * Tarjeta #f4f4f3 (mín. 400px) con un panel de producto dentro.
 * Escala de producto: 13px, filas de 44px. Cifras tabulares (.dato).
 */

import Estado from './Estado';

const Panel = ({ titulo, extra, children }) => (
  <div className="overflow-hidden" style={{ background: 'var(--blanco)', border: '1px solid var(--grafito)', borderRadius: 8 }}>
    <div className="flex items-center justify-between gap-3" style={{ padding: '12px 14px' }}>
      <span className="truncate" style={{ fontWeight: 500 }}>{titulo}</span>
      {extra}
    </div>
    {children}
  </div>
);

const Fila = ({ children, className = '', style }) => (
  <div className={`flex items-center gap-3 ${className}`} style={{ minHeight: 42, padding: '0 14px', borderTop: '1px solid var(--borde-alfa)', ...style }}>
    {children}
  </div>
);

const Encabezado = ({ children, className = '', style }) => (
  <span className={className} style={{ fontSize: 12, fontWeight: 500, color: 'var(--texto-apoyo)', ...style }}>
    {children}
  </span>
);

// ── Sabe: catálogo ─────────────────────────────────────────────
const UNIDADES = [
  ['A-101', 'Casa 2 rec.', '118', '$3,450,000', 'Disponible'],
  ['A-102', 'Casa 2 rec.', '118', '$3,450,000', 'Apartado'],
  ['A-104', 'Casa 3 rec.', '142', '$4,180,000', 'Disponible'],
  ['B-201', 'Casa 3 rec.', '156', '$4,620,000', 'Apartado'],
  ['B-203', 'Casa 4 rec.', '188', '$5,390,000', 'Disponible'],
];

const Sabe = () => (
  <Panel titulo="Catálogo · Lomas del Valle" extra={<span className="dato shrink-0" style={{ color: 'var(--texto-apoyo)', fontSize: 12 }}>5 de 48 unidades</span>}>
    <Fila style={{ minHeight: 30 }}>
      <Encabezado style={{ width: 52 }}>Unidad</Encabezado>
      <Encabezado className="hidden sm:block flex-1">Tipo</Encabezado>
      <Encabezado className="hidden sm:block text-right" style={{ width: 36 }}>m²</Encabezado>
      <Encabezado className="text-right flex-1 sm:flex-none" style={{ minWidth: 92 }}>Precio</Encabezado>
      <Encabezado className="text-right" style={{ width: 96 }}>Estado</Encabezado>
    </Fila>
    {UNIDADES.map(([u, t, m, p, e]) => (
      <Fila key={u}>
        <span className="dato" style={{ width: 52, fontWeight: 500 }}>{u}</span>
        <span className="hidden sm:block flex-1 truncate">{t}</span>
        <span className="hidden sm:block dato text-right" style={{ width: 36 }}>{m}</span>
        <span className="dato text-right flex-1 sm:flex-none" style={{ minWidth: 92 }}>{p}</span>
        <span className="flex justify-end" style={{ width: 96 }}>
          <Estado tono={e === 'Disponible' ? 'ok' : 'pendiente'}>{e}</Estado>
        </span>
      </Fila>
    ))}
  </Panel>
);

// ── Decide: regla de descuento con 3 rangos ────────────────────
const RANGOS = [
  { rango: 'Hasta $2,000,000', valor: '3%' },
  { rango: '$2,000,001 – $4,000,000', valor: '5%', elegido: true },
  { rango: 'Más de $4,000,000', valor: '6% · con aprobación' },
];

const Decide = () => (
  <Panel titulo={<><span className="dato">DESC-01</span> · Descuento por pago de contado</>} extra={<Estado tono="ok">Activa</Estado>}>
    <Fila>
      <Encabezado style={{ width: 64 }}>Caso</Encabezado>
      <span className="flex-1">Pago de contado · unidad <span className="dato">A-101</span></span>
      <span className="dato">$3,450,000</span>
    </Fila>
    <Fila style={{ minHeight: 30 }}>
      <Encabezado className="flex-1">Rango de precio</Encabezado>
      <Encabezado className="text-right">Descuento</Encabezado>
    </Fila>
    {RANGOS.map((r) => (
      <Fila
        key={r.rango}
        className="relative"
        style={{ background: r.elegido ? 'rgba(13,15,14,0.04)' : 'transparent', fontWeight: r.elegido ? 500 : 400, color: r.elegido ? 'var(--tinta)' : 'var(--texto-apoyo)' }}
      >
        {r.elegido && <span aria-hidden="true" className="absolute left-0 top-0 bottom-0" style={{ width: 2, background: 'var(--tinta)' }} />}
        <span aria-hidden="true" style={{ width: 6, height: 6, flexShrink: 0, background: r.elegido ? 'var(--brote)' : 'transparent' }} />
        <span className="dato flex-1">{r.rango}</span>
        <span className="dato text-right">{r.valor}</span>
        {r.elegido && <span className="sr-only">(rango elegido)</span>}
      </Fila>
    ))}
    <Fila>
      <Encabezado style={{ width: 64 }}>Escala</Encabezado>
      <span className="flex-1" style={{ color: 'var(--texto-apoyo)' }}>A gerencia comercial si supera el 6%</span>
    </Fila>
  </Panel>
);

// ── Habla: respuesta + tono, formato y calibración ─────────────
const Habla = () => (
  <div className="flex flex-col gap-3">
    <div className="flex justify-end">
      <p className="m-0" style={{ maxWidth: '88%', padding: '14px 16px', borderRadius: 12, background: 'var(--tinta)', color: 'var(--blanco)' }}>
        Con gusto. Por pago de contado, la casa <span className="dato">A-101</span> queda en <span className="dato">$3,277,500</span> con el 5% de descuento. ¿Le preparo la cotización por escrito?
      </p>
    </div>
    <Panel titulo="Voz de la casa" extra={<Estado tono="ok">Calibrada</Estado>}>
      <Fila>
        <Encabezado style={{ width: 92 }}>Tono</Encabezado>
        <span className="flex-1">De usted, cálido y sin presión de cierre</span>
      </Fila>
      <Fila>
        <Encabezado style={{ width: 92 }}>Formato</Encabezado>
        <span className="flex-1">Máximo 3 párrafos · precio con cifra completa</span>
      </Fila>
      <Fila>
        <Encabezado style={{ width: 92 }}>Calibración</Encabezado>
        <span className="flex-1"><span className="dato">42</span> respuestas aprobadas por tu equipo</span>
      </Fila>
    </Panel>
  </div>
);

const MOCKUPS = [Sabe, Decide, Habla];

// Retícula 3×3 de píxeles de 5px (referencia): filas llenas hasta el nivel
// activo; el último píxel de la fila activa en lima.
export const Reticula = ({ nivel }) => (
  <span aria-hidden="true" className="inline-grid" style={{ gridTemplateColumns: 'repeat(3, 5px)', gap: 2 }}>
    {Array.from({ length: 9 }).map((_, i) => {
      const fila = Math.floor(i / 3) + 1;
      const c = fila <= nivel ? (i === nivel * 3 - 1 ? 'var(--brote)' : 'var(--tinta)') : 'rgba(13,15,14,0.15)';
      return <span key={i} style={{ width: 5, height: 5, background: c }} />;
    })}
  </span>
);

// Panel de la referencia: #f4f4f3, hairline #d3d2d0, radio 12, padding 20,
// mínimo 400px, separación 14px, 14px / 1.45.
export const NivelPanel = ({ nivel }) => {
  const Mock = MOCKUPS[nivel - 1];
  return (
    <div
      className="flex flex-col"
      style={{ background: 'var(--niebla)', border: '1px solid var(--grafito)', borderRadius: 12, minHeight: 400, padding: 20, gap: 14, fontSize: 14, lineHeight: 1.45, color: 'var(--tinta)' }}
      data-testid={`nivel-mockup-${nivel}`}
      aria-live="polite"
    >
      <div className="flex items-center justify-end">
        <span className="sr-only">Nivel {nivel} de 3</span>
        <Reticula nivel={nivel} />
      </div>
      <Mock />
    </div>
  );
};

const NivelMockup = ({ nivel }) => {
  const Mock = MOCKUPS[nivel - 1];
  return (
    <div className="mt-6">
      <div className="mb-3 flex items-center gap-3">
        <Reticula nivel={nivel} />
        <span className="sr-only">Nivel {nivel} de 3</span>
      </div>
      <div
        className="rounded-xl"
        style={{ background: 'var(--niebla)', border: '1px solid var(--grafito)', minHeight: 400, padding: 'clamp(12px, 3vw, 20px)', fontSize: 13, lineHeight: 1.45, color: 'var(--tinta)' }}
        data-testid={`nivel-mockup-${nivel}`}
      >
        <Mock />
      </div>
    </div>
  );
};

export default NivelMockup;
