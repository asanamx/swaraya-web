'use client';

/**
 * AgentConsole — al elegir un agente, su conversación se escribe sola.
 *
 * · Un mensaje cada 1.3s, con indicador de escritura de 3 píxeles.
 * · Entrante: blanco con anillo 1px · Saliente: tinta · Evento: píxel 8px.
 * · El último evento se enciende en lima (único lima del bloque).
 * · aria-live="polite" en el registro. Reduced-motion: todo de golpe.
 * · Arranca al entrar en pantalla. Escala de producto: 13px, filas 44px.
 */

import { useEffect, useRef, useState } from 'react';
import { conversaciones } from '@/data/conversaciones';

const PASO = 1300;

const Typing = () => (
  <div className="flex items-center gap-1.5" style={{ height: 32, paddingLeft: 2 }} aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <span key={i} className="pixel-typing" style={{ width: 6, height: 6, background: 'var(--tinta)', animationDelay: `${i * 180}ms` }} />
    ))}
  </div>
);

const Mensaje = ({ m, encendido }) => {
  if (m.tipo === 'evento') {
    return (
      <div className="flex items-center gap-2.5" style={{ minHeight: 32, fontSize: 12, color: encendido ? 'var(--tinta)' : 'var(--tinta-60)', fontWeight: encendido ? 500 : 400 }}>
        <span aria-hidden="true" style={{ width: 8, height: 8, flexShrink: 0, background: encendido ? 'var(--tinta)' : 'var(--tinta-60)' }} />
        <span className="dato">{m.texto}</span>
      </div>
    );
  }
  const out = m.tipo === 'out';
  return (
    <div className={`flex ${out ? 'justify-end' : 'justify-start'}`}>
      <p
        className="m-0 rounded-xl"
        style={{
          maxWidth: '78%',
          padding: '10px 14px',
          fontSize: 13,
          lineHeight: 1.5,
          background: out ? 'var(--tinta)' : 'var(--blanco)',
          color: out ? 'var(--blanco)' : 'var(--tinta)',
          border: out ? '1px solid var(--tinta)' : '1px solid var(--grafito)',
        }}
      >
        <span className="sr-only">{out ? 'Agente: ' : 'Persona: '}</span>
        {m.texto}
      </p>
    </div>
  );
};

export default function AgentConsole({ agents = [] }) {
  const [activo, setActivo] = useState(agents[0]?.id);
  const [n, setN] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef(null);
  const logRef = useRef(null);

  const conv = conversaciones[activo] ?? [];
  const ultimoEvento = conv.reduce((acc, m, i) => (m.tipo === 'evento' ? i : acc), -1);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Reinicia al cambiar de agente
  useEffect(() => { setN(reduced ? conv.length : 0); }, [activo, reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (reduced || !visible || n >= conv.length) return undefined;
    const t = setTimeout(() => setN((x) => x + 1), PASO);
    return () => clearTimeout(t);
  }, [n, visible, reduced, conv.length]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [n]);

  const agente = agents.find((a) => a.id === activo);
  const escribiendo = !reduced && n < conv.length;

  return (
    <div
      ref={rootRef}
      className="mt-10 md:mt-12 grid lg:grid-cols-[280px_1fr] rounded-xl overflow-hidden"
      style={{ background: 'var(--blanco)', border: '1px solid var(--grafito)', fontSize: 13 }}
      data-testid="agent-console"
    >
      {/* Selector de agente */}
      <div role="tablist" aria-label="Elige un agente" aria-orientation="vertical" className="flex lg:flex-col overflow-x-auto" style={{ background: 'var(--niebla)', borderRight: '1px solid var(--grafito)' }}>
        {agents.map((a) => {
          const on = a.id === activo;
          return (
            <button
              key={a.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActivo(a.id)}
              className="tab relative text-left shrink-0 transition-colors"
              style={{
                minHeight: 44,
                padding: '10px 16px 10px 18px',
                background: on ? 'var(--blanco)' : 'transparent',
                color: on ? 'var(--tinta)' : 'var(--tinta-60)',
                fontWeight: on ? 500 : 400,
                borderBottom: '1px solid var(--borde-alfa)',
              }}
              data-testid={`agent-console-tab-${a.id}`}
            >
              {on && <span aria-hidden="true" className="absolute left-0 top-0 bottom-0" style={{ width: 2, background: 'var(--tinta)' }} />}
              <span className="block whitespace-nowrap lg:whitespace-normal">{a.disciplina}</span>
            </button>
          );
        })}
      </div>

      {/* Registro */}
      <div className="flex flex-col min-w-0">
        <div className="flex items-center justify-between gap-3" style={{ height: 44, padding: '0 20px', borderBottom: '1px solid var(--borde-alfa)' }}>
          <span className="truncate" style={{ fontWeight: 500 }}>{agente?.titulo}</span>
          <span className="dato shrink-0" style={{ color: 'var(--tinta-60)', fontSize: 12 }}>
            {Math.min(n, conv.length)}/{conv.length}
          </span>
        </div>
        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          className="flex flex-col gap-2.5 overflow-y-auto"
          style={{ height: 400, padding: '16px 20px' }}
          data-testid="agent-console-log"
        >
          {conv.slice(0, n).map((m, i) => (
            <Mensaje key={`${activo}-${i}`} m={m} encendido={i === ultimoEvento && n > ultimoEvento} />
          ))}
          {escribiendo && <Typing />}
        </div>
      </div>
    </div>
  );
}
