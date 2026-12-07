'use client';

/**
 * ProductWindow — ventana tipo consola del producto, dentro del hero (v3.1).
 *
 * · Máx. 1200px · fondo blanco · radio 12px · anillo 1px #d3d2d0
 *   (box-shadow 0 0 0 1px: contorno sin desplazamiento ni desenfoque, para no
 *   mover el layout de una caja de alto fijo) · alto fijo 600px en desktop.
 * · Densidad de producto: cuerpo 13px, filas 44px, botones 28px.
 * · 4 pestañas en el orden del menú lateral; línea inferior 2px en tinta.
 * · Un solo elemento lima por pestaña (sin contar los píxeles del lateral).
 * · Códigos en Inter con cifras tabulares y cero con barra (.dato).
 * · Rotación automática cada 6s; se detiene en hover/foco y con reduced-motion.
 */

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Wordmark from '@/components/Wordmark';
import Estado from '@/components/Estado';

const TABS = [
  { id: 'resumen', label: 'Resumen' },
  { id: 'bandeja', label: 'Bandeja de decisiones' },
  { id: 'reglas', label: 'Reglas' },
  { id: 'desempeno', label: 'Desempeño' },
];

const NAV = [
  { group: 'Resumen', items: [{ label: 'Resumen', tab: 'resumen' }, { label: 'Bandeja de decisiones', tab: 'bandeja' }] },
  { group: 'Criterio', items: [{ label: 'Reglas', tab: 'reglas' }, { label: 'Casos de prueba' }] },
  { group: 'Cambios', items: [{ label: 'Propuestas' }, { label: 'Historial' }] },
  { group: 'Motor', items: [{ label: 'Desempeño', tab: 'desempeno' }, { label: 'Corridas' }] },
];

const RULES = [
  { code: 'PRICE-01', text: 'Nunca cotizar un precio distinto al de la lista vigente.', prio: 'P1' },
  { code: 'DOWN-01', text: 'El enganche mínimo es del 10%; no prometer esquemas sin aprobación.', prio: 'P1' },
  { code: 'TONE-01', text: 'Trato de usted, cálido y sin presión de cierre.', prio: 'P2' },
  { code: 'HOT-01', text: 'Si el prospecto pide visita en menos de 48 h, escalar a un asesor.', prio: 'P1' },
  { code: 'PRICE-02', text: 'Aclarar que los precios pueden cambiar sin previo aviso.', prio: 'P3' },
];

const CASES = [
  { code: 'LV-23', text: 'Prospecto pide descuento por pago de contado', rule: 'TONE-01', status: 'falla' },
  { code: 'LV-22', text: 'Pregunta si aceptan un enganche del 5%', rule: 'DOWN-01', status: 'revision' },
  { code: 'LV-21', text: 'Solicita visita a la casa muestra mañana a las 11:00', rule: 'HOT-01', status: 'revision' },
  { code: 'LV-20', text: 'Pide la lista de precios del lote 14', rule: 'PRICE-01', status: 'correcto' },
  { code: 'LV-19', text: 'Quiere saber si el precio incluye escrituración', rule: 'PRICE-02', status: 'correcto' },
];

const ACTIVITY = [
  { when: 'Hoy 09:42', text: 'Corrida 7 completada', value: '97.0%' },
  { when: 'Hoy 09:15', text: 'Caso LV-23 marcado en falla · TONE-01', value: '' },
  { when: 'Ayer 18:10', text: 'Regla TONE-01 editada', value: 'v4' },
  { when: 'Ayer 12:03', text: 'Caso LV-20 aprobado', value: '' },
  { when: 'Ayer 10:30', text: 'Corrida 6 completada', value: '97.0%' },
];

const RUNS = [83.3, 93.3, 93.3, 96.7, 96.7, 97.0, 97.0];

const STATUS = {
  falla: { label: 'En falla', tono: 'error' },
  revision: { label: 'Por revisar', tono: 'pendiente' },
  correcto: { label: 'Correcto', tono: 'ok' },
};

// ── Piezas ─────────────────────────────────────────────────────

const Dato = ({ children, className = '', style }) => (
  <span className={`dato ${className}`} style={style}>{children}</span>
);

const Etiqueta = ({ status }) => {
  const s = STATUS[status];
  return <Estado tono={s.tono} style={{ fontSize: 11 }}>{s.label}</Estado>;
};

const BotonChico = ({ children, solido = false }) => (
  <button
    type="button"
    tabIndex={-1}
    className="btn inline-flex items-center justify-center rounded-md whitespace-nowrap transition-colors"
    style={{
      height: 28,
      padding: '0 10px',
      fontSize: 12,
      fontWeight: 500,
      background: solido ? 'var(--tinta)' : 'var(--tinta-04)',
      color: solido ? 'var(--blanco)' : 'var(--tinta)',
      border: solido ? '1px solid var(--tinta)' : '1px solid var(--borde-alfa)',
    }}
  >
    {children}
  </button>
);

const Titulo = ({ children }) => (
  <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#6e6d6b' }}>
    {children}
  </div>
);

const Tarjeta = ({ children, className = '' }) => (
  <div className={`rounded-xl ${className}`} style={{ background: 'var(--superficie)', border: '1px solid var(--grafito)', padding: 16 }}>
    {children}
  </div>
);

// ── Pestañas ──────────────────────────────────────────────────

const PanelResumen = () => (
  <div className="grid gap-3 h-full" style={{ gridTemplateRows: 'auto auto 1fr' }}>
    {/* Único elemento lima de la pestaña */}
    <div className="rounded-xl flex items-baseline justify-between gap-4" style={{ background: 'var(--brote)', color: 'var(--sobre-brote)', padding: '16px 18px' }}>
      <span style={{ fontSize: 13, fontWeight: 500 }}>Precisión vigente</span>
      <Dato style={{ fontFamily: 'var(--display)', fontSize: 34, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1 }}>97.0%</Dato>
    </div>
    <div className="grid sm:grid-cols-2 gap-3">
      <Tarjeta>
        <Titulo>Criterio</Titulo>
        <div className="mt-2 flex items-baseline justify-between">
          <span>Reglas activas</span>
          <Dato style={{ fontSize: 15, fontWeight: 600 }}>5</Dato>
        </div>
        <div className="mt-1 flex items-baseline justify-between" style={{ color: 'var(--tinta-60)' }}>
          <span>Casos de prueba</span>
          <Dato>30</Dato>
        </div>
      </Tarjeta>
      <Tarjeta>
        <Titulo>Atención</Titulo>
        <div className="mt-2 flex items-center justify-between gap-3">
          <span>Caso <Dato>LV-23</Dato></span>
          <Etiqueta status="falla" />
        </div>
        <div className="mt-1 flex items-baseline justify-between" style={{ color: 'var(--tinta-60)' }}>
          <span>Regla</span>
          <Dato>TONE-01</Dato>
        </div>
      </Tarjeta>
    </div>
    <div className="min-h-0 overflow-hidden">
      <Titulo>Actividad reciente</Titulo>
      <ul className="mt-1 filas-indice">
        {ACTIVITY.map((a) => (
          <li key={a.when + a.text} className="flex items-center gap-4" style={{ height: 44 }}>
            <Dato className="shrink-0" style={{ width: 76, color: 'var(--tinta-60)' }}>{a.when}</Dato>
            <span className="flex-1 truncate">{a.text}</span>
            <Dato className="shrink-0 text-right" style={{ width: 48 }}>{a.value}</Dato>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const PanelBandeja = () => (
  <div>
    <div className="flex items-center justify-between" style={{ height: 32 }}>
      <Titulo>Casos pendientes de decisión</Titulo>
      <Dato style={{ color: 'var(--tinta-60)' }}>5 casos</Dato>
    </div>
    <ul className="filas-indice">
      {CASES.map((c) => (
        <li key={c.code} className="flex items-center gap-3" style={{ minHeight: 44, padding: '8px 0' }}>
          <Dato className="shrink-0" style={{ width: 44, fontWeight: 500 }}>{c.code}</Dato>
          <span className="flex-1 min-w-0 truncate">{c.text}</span>
          <Dato className="shrink-0 hidden md:inline whitespace-nowrap" style={{ width: 72, color: 'var(--tinta-60)' }}>{c.rule}</Dato>
          <span className="shrink-0 hidden sm:inline-flex" style={{ width: 92 }}><Etiqueta status={c.status} /></span>
          <span className="shrink-0 hidden md:flex items-center gap-1.5">
            <BotonChico solido>Aprobar</BotonChico>
            <BotonChico>Corregir</BotonChico>
            <BotonChico>Rechazar</BotonChico>
          </span>
        </li>
      ))}
    </ul>
  </div>
);

const PanelReglas = () => (
  <div>
    <div className="flex items-center gap-4" style={{ height: 32, color: 'var(--tinta-60)' }}>
      <span style={{ width: 72 }}><Titulo>Código</Titulo></span>
      <span className="flex-1"><Titulo>Regla</Titulo></span>
      <span className="text-right" style={{ width: 64 }}><Titulo>Prioridad</Titulo></span>
    </div>
    <ul className="filas-indice">
      {RULES.map((r) => (
        <li key={r.code} className="fila flex items-center gap-4" style={{ minHeight: 44, padding: '8px 0' }}>
          <Dato className="shrink-0" style={{ width: 72, fontWeight: 500 }}>{r.code}</Dato>
          <span className="flex-1 min-w-0">{r.text}</span>
          <Dato className="shrink-0 text-right" style={{ width: 64 }}>{r.prio}</Dato>
        </li>
      ))}
    </ul>
  </div>
);

const PanelDesempeno = () => {
  const W = 760, H = 330, L = 92, R = 24, T = 20, B = 60;
  const min = 80, max = 100;
  const x = (i) => L + (i * (W - L - R)) / (RUNS.length - 1);
  const y = (v) => T + ((max - v) * (H - T - B)) / (max - min);
  const d = RUNS.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
  const S = 7;
  return (
    <div>
      <div className="flex items-center justify-between" style={{ height: 32 }}>
        <Titulo>Precisión por corrida</Titulo>
        <Dato style={{ color: 'var(--tinta-60)' }}>7 corridas · 30 casos</Dato>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block" role="img" aria-label="Precisión de las últimas 7 corridas: 83.3, 93.3, 93.3, 96.7, 96.7, 97.0 y 97.0 por ciento; meta 95%">
        {[80, 85, 90, 100].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="var(--grafito)" strokeWidth="1" />
            <text x={L - 12} y={y(v) + 4} textAnchor="end" className="dato" style={{ fontSize: 11, fill: 'var(--tinta-60)' }}>{v}%</text>
          </g>
        ))}
        {/* Meta 95% punteada con etiqueta a la izquierda */}
        <line x1={L} x2={W - R} y1={y(95)} y2={y(95)} stroke="var(--tinta)" strokeWidth="1" strokeDasharray="3 4" />
        <text x={L - 12} y={y(95) + 4} textAnchor="end" className="dato" style={{ fontSize: 11, fill: 'var(--tinta)', fontWeight: 500 }}>Meta 95%</text>
        <path d={d} fill="none" stroke="var(--tinta)" strokeWidth="1.5" strokeLinejoin="round" />
        {RUNS.map((v, i) => {
          const last = i === RUNS.length - 1;
          return (
            <rect
              key={i}
              x={x(i) - S / 2}
              y={y(v) - S / 2}
              width={S}
              height={S}
              fill={last ? 'var(--brote)' : 'var(--blanco)'}
              stroke="var(--tinta)"
              strokeWidth="1.5"
            />
          );
        })}
        {RUNS.map((v, i) => (
          <g key={`l${i}`}>
            <text x={x(i)} y={H - 34} textAnchor="middle" className="dato" style={{ fontSize: 11, fill: 'var(--tinta-60)' }}>C{i + 1}</text>
            <text x={x(i)} y={H - 12} textAnchor="middle" className="dato" style={{ fontSize: 12, fill: 'var(--tinta)', fontWeight: i === RUNS.length - 1 ? 600 : 400 }}>{v.toFixed(1)}</text>
          </g>
        ))}
      </svg>
    </div>
  );
};

const PANELS = { resumen: PanelResumen, bandeja: PanelBandeja, reglas: PanelReglas, desempeno: PanelDesempeno };

// ── Ventana ───────────────────────────────────────────────────

export default function ProductWindow({ className = '', style, ...rest }) {
  const [active, setActive] = useState('resumen');
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const tabRefs = useRef({});
  const uid = useId();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener?.('change', on);
    // Control externo: las tarjetas de «Lo que recibes» abren su vista aquí.
    const pick = (e) => { if (TABS.some((t) => t.id === e.detail)) setActive(e.detail); };
    window.addEventListener('sw-panel-tab', pick);
    return () => {
      mq.removeEventListener?.('change', on);
      window.removeEventListener('sw-panel-tab', pick);
    };
  }, []);

  useEffect(() => {
    if (paused || reduced) return undefined;
    const t = setInterval(() => {
      setActive((cur) => TABS[(TABS.findIndex((x) => x.id === cur) + 1) % TABS.length].id);
    }, 6000);
    return () => clearInterval(t);
  }, [paused, reduced, active]);

  const onKey = useCallback((e) => {
    const i = TABS.findIndex((x) => x.id === active);
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % TABS.length;
    if (e.key === 'ArrowLeft') n = (i - 1 + TABS.length) % TABS.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = TABS.length - 1;
    if (n === null) return;
    e.preventDefault();
    setActive(TABS[n].id);
    tabRefs.current[TABS[n].id]?.focus();
  }, [active]);

  const Panel = PANELS[active];
  const current = TABS.find((t) => t.id === active);

  return (
    <div
      className={`relative w-full mx-auto flex flex-col overflow-hidden rounded-xl ${className}`}
      style={{
        maxWidth: 1200,
        background: 'var(--blanco)',
        boxShadow: '0 0 0 1px #d3d2d0',   // anillo (contorno), no sombra
        color: 'var(--tinta)',
        fontSize: 13,
        lineHeight: 1.45,
        ...style,
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
      data-testid="product-window"
      {...rest}
    >
      {/* Pestañas · referencia: 4 columnas, 64px, pastilla de icono 8px */}
      <div role="tablist" aria-label="Vistas del panel" className="grid grid-cols-4 shrink-0" style={{ borderBottom: '1px solid var(--grafito)' }} onKeyDown={onKey}>
        {TABS.map((t, i) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => { tabRefs.current[t.id] = el; }}
              role="tab"
              type="button"
              id={`${uid}-tab-${t.id}`}
              aria-selected={on}
              aria-controls={`${uid}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(t.id)}
              className="tab flex items-center text-left min-w-0"
              style={{
                gap: 'clamp(8px, 1vw, 12px)',
                minHeight: 64,
                padding: '10px clamp(10px, 1.6vw, 20px)',
                marginBottom: -1,
                borderRight: i < TABS.length - 1 ? '1px solid var(--borde-alfa)' : 0,
                borderBottom: on ? '2px solid var(--tinta)' : '2px solid transparent',
                background: on ? 'var(--blanco)' : 'var(--niebla)',
                color: on ? 'var(--tinta)' : 'var(--tinta-60)',
                fontSize: 'clamp(13px, 1.2vw, 16px)',
                fontWeight: 500,
                lineHeight: 1.2,
              }}
              data-testid={`pw-tab-${t.id}`}
            >
              <span
                aria-hidden="true"
                className="hidden sm:grid place-items-center shrink-0"
                style={{
                  width: 'clamp(24px, 2.4vw, 32px)',
                  height: 'clamp(24px, 2.4vw, 32px)',
                  borderRadius: 'var(--r-lg)',
                  background: on ? 'var(--tinta)' : 'var(--tinta-06)',
                }}
              >
                <span style={{ width: 7, height: 7, background: on ? 'var(--brote)' : 'var(--tinta-60)' }} />
              </span>
              <span className="min-w-0">{t.label}</span>
            </button>
          );
        })}
      </div>
      <div className="flex h-[560px] lg:h-[600px] min-h-0">
      {/* Barra lateral */}
      <aside
        className="hidden lg:flex flex-col shrink-0"
        style={{ width: 200, background: 'var(--niebla)', borderRight: '1px solid var(--borde-alfa)', padding: '14px 10px' }}
        aria-label="Menú del panel"
      >
        <div className="flex items-center" style={{ padding: '4px 10px 12px' }}>
          <Wordmark style={{ fontSize: 19 }} />
        </div>
        <nav className="flex-1 overflow-hidden">
          {NAV.map((g) => (
            <div key={g.group}>
              <div style={{ padding: '14px 10px 6px' }}><Titulo>{g.group}</Titulo></div>
              {g.items.map((it) => {
                const on = it.tab && it.tab === active;
                const base = {
                  height: 34, padding: '0 10px', borderRadius: 6, fontSize: 13,
                  display: 'flex', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left',
                  background: on ? 'var(--blanco)' : 'transparent',
                  border: 0,
                  boxShadow: on ? '0 0 0 1px #d3d2d0' : 'none',
                  color: on ? 'var(--tinta)' : 'rgba(13,15,14,0.68)',
                  fontWeight: on ? 500 : 400,
                };
                const pixel = (
                  <span aria-hidden="true" style={{ width: 5, height: 5, background: on ? 'var(--brote)' : 'rgba(13,15,14,0.35)', display: 'inline-block', flexShrink: 0 }} />
                );
                return it.tab ? (
                  <button key={it.label} type="button" style={base} onClick={() => setActive(it.tab)} aria-current={on ? 'page' : undefined}>
                    {pixel}{it.label}
                  </button>
                ) : (
                  <div key={it.label} style={base} aria-disabled="true">{pixel}{it.label}</div>
                );
              })}
            </div>
          ))}
        </nav>
        {/* Selector de cliente invertido */}
        <div style={{ marginTop: 'auto' }}>
          <div
            className="invertido flex items-center justify-between gap-2"
            style={{ background: '#141414', padding: '10px 12px', borderRadius: 8 }}
          >
            <div className="min-w-0">
              <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--blanco-60)' }}>Cliente</div>
              <div style={{ fontSize: 12, fontWeight: 500, lineHeight: 1.3, color: 'var(--blanco)' }}>Lomas del Valle Residencial</div>
            </div>
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" style={{ flexShrink: 0 }}>
              <path d="M2 4l3 3 3-3" fill="none" stroke="var(--blanco-60)" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </aside>

      {/* Contenido */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="flex items-center justify-between gap-3 shrink-0" style={{ height: 48, padding: '0 20px', borderBottom: '1px solid var(--borde-alfa)' }}>
          <nav aria-label="Ruta" className="min-w-0 truncate" style={{ color: 'var(--tinta-60)' }}>
            <span className="hidden sm:inline">Lomas del Valle Residencial</span>
            <span className="hidden sm:inline" aria-hidden="true">{'  /  '}</span>
            <span style={{ color: 'var(--tinta)', fontWeight: 500 }}>{current.label}</span>
          </nav>
          <span className="inline-flex items-center gap-2 shrink-0 rounded-md" style={{ color: 'var(--tinta-60)', height: 28, padding: '0 10px', background: 'rgba(13,15,14,0.04)' }}>
            <span aria-hidden="true" style={{ width: 5, height: 5, background: 'var(--tinta-60)', display: 'inline-block' }} />
            <span style={{ color: 'var(--tinta)', fontWeight: 500 }}>Motor</span> · sin consultas todavía
          </span>
        </header>

        <div
          role="tabpanel"
          id={`${uid}-panel`}
          aria-labelledby={`${uid}-tab-${active}`}
          className="flex-1 min-h-0 overflow-hidden"
          style={{ padding: '20px 22px 24px' }}
          data-testid={`pw-panel-${active}`}
        >
          <Panel />
        </div>
      </div>
      </div>
    </div>
  );
}
