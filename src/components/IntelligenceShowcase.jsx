'use client';

/**
 * IntelligenceShowcase — Sección «Agentes».
 * Alineado a «Swaraya Home Bits v3»: pestañas de los 4 agentes, ficha a la
 * izquierda (título, Problema / Qué hace, estado) y la conversación del
 * agente a la derecha, que se escribe sola (un mensaje cada 1.3 s, en bucle).
 * Debajo, la tarjeta-CTA «Tu disciplina» a todo el ancho.
 */

import { useEffect, useRef, useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { agents } from '@/data/agents';
import { conversaciones } from '@/data/conversaciones';
import Estado from './Estado';

const STATUS = {
  produccion: { label: 'En producción', tono: 'ok' },
  desarrollo: { label: 'En desarrollo', tono: 'pendiente' },
  disponible: { label: 'Disponible', tono: 'neutro' },
  proximo: { label: 'Próximamente', tono: 'pendiente' },
};

const PASO = 1300;

const Chat = ({ agentId }) => {
  const conv = conversaciones[agentId] ?? [];
  const [chat, setChat] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => { setChat(0); }, [agentId]);

  useEffect(() => {
    if (reduce || !visible) return undefined;
    const t = setInterval(() => setChat((c) => (c >= conv.length + 2 ? 0 : c + 1)), PASO);
    return () => clearInterval(t);
  }, [reduce, visible, conv.length]);

  const shown = reduce ? conv.length : Math.min(chat, conv.length);
  const typing = !reduce && shown < conv.length;

  return (
    <div
      ref={ref}
      aria-live="polite"
      className="flex flex-col"
      style={{ background: 'var(--niebla)', border: '1px solid var(--grafito)', borderRadius: 12, minHeight: 380, padding: 20, gap: 10, fontSize: 14, lineHeight: 1.45 }}
      data-testid="agent-console"
    >
      <div className="flex items-center justify-end" style={{ marginBottom: 4 }}>
        <span aria-hidden="true" style={{ display: 'grid', gridTemplateColumns: `repeat(${conv.length}, 5px)`, gap: 2 }}>
          {conv.map((_, k) => (
            <span key={k} style={{ width: 5, height: 5, background: k < shown ? 'var(--tinta)' : 'rgba(13,15,14,0.15)' }} />
          ))}
        </span>
      </div>
      {conv.slice(0, shown).map((m, i) => {
        const isIn = m.tipo === 'in';
        const isOut = m.tipo === 'out';
        const sys = m.tipo === 'evento';
        const last = i === shown - 1;
        return (
          <div
            key={`${agentId}-${i}`}
            className="flex items-center"
            style={{
              alignSelf: isOut ? 'flex-end' : 'flex-start',
              maxWidth: sys ? '100%' : '86%',
              background: isIn ? 'var(--blanco)' : isOut ? 'var(--tinta)' : 'transparent',
              color: isOut ? 'var(--blanco)' : 'var(--tinta)',
              border: isIn ? '1px solid var(--grafito)' : 'none',
              borderRadius: sys ? 0 : 12,
              padding: sys ? '2px 0' : '12px 14px',
              fontSize: sys ? 13 : 14,
              fontWeight: sys ? 500 : 400,
              gap: 8,
            }}
          >
            {sys && (
              <span aria-hidden="true" style={{ flex: '0 0 auto', width: 6, height: 6, background: last && shown === conv.length ? 'var(--brote)' : 'var(--tinta)' }} />
            )}
            {!sys && <span className="sr-only">{isOut ? 'Agente: ' : 'Persona: '}</span>}
            <span>{m.texto}</span>
          </div>
        );
      })}
      <div style={{ marginTop: 'auto', minHeight: 16 }}>
        {typing && (
          <span key={`ty${shown}`} aria-hidden="true" style={{ display: 'inline-flex', gap: 3 }}>
            {[0, 1, 2].map((k) => (
              <span key={k} className="sw-blink-fast" style={{ width: 5, height: 5, background: 'var(--tinta)', animationDelay: `${k * 0.15}s` }} />
            ))}
          </span>
        )}
      </div>
    </div>
  );
};

const IntelligenceShowcase = () => {
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.15 });
  const casos = agents.filter((a) => !a.ctaCard);
  const cta = agents.find((a) => a.ctaCard);
  const [activo, setActivo] = useState(0);
  const a = casos[activo];
  const st = STATUS[a.estado] ?? STATUS.proximo;

  return (
    <section
      id="agentes"
      className="section-padding bg-[color:var(--blanco)]"
      data-testid="intelligence-showcase-section"
    >
      <div className="container-main">
        <div ref={headerRef} className={`reveal ${headerVisible ? 'revealed' : ''}`}>
          <span className="label-accent block" data-testid="showcase-label">Agentes</span>
          <h2 className="heading-xl" style={{ margin: 0, lineHeight: 1.05 }} data-testid="showcase-headline">
            Cuatro formas de empezar
          </h2>
          <p className="body-large" style={{ maxWidth: 590, margin: '20px 0 40px' }} data-testid="showcase-subtext">
            Cada una es una plantilla probada que se reconfigura con tu
            criterio. Implementamos un proceso a la vez, con medición antes y
            después.
          </p>
        </div>

        <div role="tablist" aria-label="Agentes" className="flex overflow-x-auto overflow-y-hidden" style={{ gap: 28, borderBottom: '1px solid rgba(13,15,14,0.10)' }}>
          {casos.map((c, i) => {
            const on = i === activo;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={on ? 'true' : 'false'}
                onClick={() => setActivo(i)}
                className="flex whitespace-nowrap"
                style={{
                  gap: 8,
                  alignItems: 'baseline',
                  height: 48,
                  padding: 0,
                  paddingTop: 14,
                  marginBottom: -1,
                  border: 0,
                  borderBottom: `2px solid ${on ? 'var(--tinta)' : 'transparent'}`,
                  background: 'none',
                  fontSize: 15,
                  fontWeight: 500,
                  color: on ? 'var(--tinta)' : 'rgba(13,15,14,0.6)',
                  cursor: 'pointer',
                }}
                data-testid={`agent-console-tab-${c.id}`}
              >
                <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", color: '#6e6d6b' }}>{String(i + 1).padStart(2, '0')}</span>
                {c.disciplina}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: 48, marginTop: 40, alignItems: 'stretch' }}>
          <div className="flex flex-col" style={{ gap: 20 }} data-testid={`agent-card-${a.id}`}>
            <h3 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 500, fontSize: 'clamp(26px, 2.6vw, 32px)', lineHeight: 1.1, margin: 0 }}>
              {a.titulo}
            </h3>
            <div className="flex flex-col">
              <div style={{ padding: '16px 0', borderTop: '1px solid rgba(13,15,14,0.10)' }}>
                <div style={{ fontSize: 12, color: 'rgba(13,15,14,0.6)', marginBottom: 4 }}>Problema</div>
                <div style={{ fontSize: 16, lineHeight: 1.45 }}>{a.problema}</div>
              </div>
              <div style={{ padding: '16px 0', borderTop: '1px solid rgba(13,15,14,0.10)', borderBottom: '1px solid rgba(13,15,14,0.10)' }}>
                <div style={{ fontSize: 12, color: 'rgba(13,15,14,0.6)', marginBottom: 4 }}>Qué hace</div>
                <div style={{ fontSize: 16, lineHeight: 1.45 }}>{a.resultado}</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center" style={{ gap: 12 }}>
              <Estado tono={st.tono} style={{ height: 24, padding: '0 10px' }}>{st.label}</Estado>
              {a.logro ? <span style={{ fontSize: 14, color: 'rgba(13,15,14,0.6)' }}>{a.logro}</span> : null}
            </div>
          </div>
          <Chat agentId={a.id} />
        </div>

        {cta && (
          <a
            href="#contacto"
            onClick={(e) => {
              const el = document.querySelector('#contacto');
              if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
            }}
            className="flex flex-wrap items-center justify-between"
            style={{ marginTop: 48, gap: 20, background: 'var(--niebla)', border: '1px solid var(--grafito)', color: 'var(--tinta)', borderRadius: 12, padding: 32, transition: 'background-color 160ms ease' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#efefed'; e.currentTarget.style.color = 'var(--tinta)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--niebla)'; }}
            data-testid={`agent-card-${cta.id}`}
          >
            <div style={{ maxWidth: '64ch' }}>
              <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.7 }}>{cta.disciplina}</div>
              <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 500, fontSize: 'clamp(24px, 2.6vw, 32px)', marginTop: 6 }}>{cta.titulo}</div>
              <div style={{ fontSize: 16, lineHeight: 1.45, marginTop: 8 }}>
                {cta.problema} {cta.resultado} {cta.cierre}
              </div>
            </div>
            <span className="inline-flex items-center" style={{ height: 51, padding: '0 22px', borderRadius: 6, background: 'var(--tinta)', color: 'var(--blanco)', fontSize: 16, fontWeight: 500 }}>
              ¡Hablemos!
            </span>
          </a>
        )}
      </div>
    </section>
  );
};

export default IntelligenceShowcase;
