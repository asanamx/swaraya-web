'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { NivelPanel } from './NivelMockup';

/**
 * ResearchDomains — «Destilación de Criterio».
 * Alineado a «Swaraya Home Bits v3»: encabezado a todo el ancho, lista de
 * tres niveles (botones) a la izquierda y un panel de producto a la derecha
 * que muestra el nivel activo. Rotación automática cada 4.5 s con barra de
 * llenado de 2px sobre la fila activa; las inactivas quedan al 45%.
 */

const levels = [
  {
    number: '01',
    title: 'Lo que tu empresa sabe',
    description:
      'Catálogos, precios, políticas, contratos y el historial de casos resueltos. Consultable al instante, actualizable por tu equipo.',
  },
  {
    number: '02',
    title: 'Cómo tu empresa decide',
    description:
      'Umbrales, prioridades, excepciones y rutas de escalamiento, escritos en lenguaje llano y editables sin tocar una línea de código.',
  },
  {
    number: '03',
    title: 'Cómo tu empresa habla',
    description:
      'El tono, el formato y el estándar de calidad que aceptas, calibrados con ejemplos que tu propia gente aprobó.',
  },
];

const CICLO_MS = 4500;

export const ResearchDomains = () => {
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.2 });
  const [level, setLevel] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [reduce, setReduce] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const schedule = useCallback(() => {
    clearTimeout(timer.current);
    if (reduce) return;
    timer.current = setTimeout(() => {
      setCycle((c) => c + 1);
      setLevel((l) => (l + 1) % 3);
    }, CICLO_MS);
  }, [reduce]);

  useEffect(() => {
    schedule();
    return () => clearTimeout(timer.current);
  }, [level, cycle, schedule]);

  const pick = (i) => {
    setCycle((c) => c + 1);
    setLevel(i);
  };

  return (
    <section
      className="section-padding-lg relative"
      style={{ background: 'var(--blanco)' }}
      data-testid="research-domains-section"
    >
      <div className="container-main">
        <div ref={headerRef} className={`reveal ${headerVisible ? 'revealed' : ''}`}>
          <span className="label-accent block" data-testid="research-label">
            Destilación de Criterio
          </span>
          <h2 className="heading-xl" style={{ margin: 0, maxWidth: '22ch', lineHeight: 1.05 }} data-testid="research-headline">
            Tres niveles para convertir oficio en sistema
          </h2>
          <p className="body-large" style={{ maxWidth: 590, margin: '20px 0 56px' }} data-testid="research-subtext">
            Separar estos tres niveles es lo que permite que tu gente lea sus
            propias reglas, las cambie cuando quiera, y que el sistema no sea
            una caja cerrada.
          </p>
        </div>

        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: 48, alignItems: 'start' }}
        >
          <div className="flex flex-col">
            {levels.map(({ number, title, description }, i) => {
              const on = i === level;
              return (
                <button
                  key={number}
                  type="button"
                  onClick={() => pick(i)}
                  aria-pressed={on ? 'true' : 'false'}
                  className="relative flex text-left"
                  style={{
                    gap: 20,
                    alignItems: 'baseline',
                    padding: '24px 0',
                    border: 0,
                    borderTop: '1px solid rgba(13,15,14,0.10)',
                    background: 'none',
                    color: 'var(--tinta)',
                    cursor: 'pointer',
                    opacity: on ? 1 : 0.45,
                    transition: 'opacity 200ms ease',
                  }}
                  data-testid={`domain-row-${i + 1}`}
                >
                  <span aria-hidden="true" className="absolute left-0 overflow-hidden" style={{ top: -1, height: 2, width: '100%' }}>
                    {on && (
                      <span
                        key={`lv${cycle}`}
                        className={reduce ? '' : 'sw-fill'}
                        style={{ display: 'block', height: 2, background: 'var(--tinta)', width: reduce ? '100%' : '0%' }}
                      />
                    )}
                  </span>
                  <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 500, fontSize: 24, color: '#6e6d6b', minWidth: '2.5ch' }}>
                    {number}
                  </span>
                  <span style={{ flex: 1 }}>
                    <span style={{ display: 'block', fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 500, fontSize: 26, lineHeight: 1.14 }}>
                      {title}
                    </span>
                    <span style={{ display: 'block', fontSize: 16, lineHeight: 1.45, color: 'rgba(13,15,14,0.6)', marginTop: 6, maxWidth: '44ch' }}>
                      {description}
                    </span>
                  </span>
                </button>
              );
            })}
            <div style={{ borderTop: '1px solid rgba(13,15,14,0.10)' }} />
          </div>

          <NivelPanel nivel={level + 1} />
        </div>

        <p
          style={{
            fontFamily: "'Newsreader', serif",
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 'clamp(20px, 2.2vw, 26px)',
            lineHeight: 1.4,
            maxWidth: '44ch',
            margin: '64px 0 0',
            color: 'var(--tinta)',
          }}
          data-testid="research-closing"
        >
          Un modelo nuevo llega cada pocos meses, y llega igual de ignorante
          sobre tu operación. Lo que destilamos contigo no caduca con la
          siguiente versión: se queda contigo.
        </p>
      </div>
    </section>
  );
};

export default ResearchDomains;
