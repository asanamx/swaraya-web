'use client';

import useScrollReveal from '../hooks/useScrollReveal';

/**
 * PRINCIPLES · rediseño (brief punto 3)
 *
 * Cada principio parseado en 3 registros:
 *   1) Concepto principal (Cabinet ink 500)  — "Contexto"
 *   2) Conector "antes que" (versalitas #9aa0a8, pequeño)
 *   3) Concepto secundario (Inter #52565e)  — "automatización"
 *
 * Filas con número índice fantasma + hairline divider + hover con
 * highlight sutil. El "antes que" se convierte en patrón visual.
 */

const principles = [
  ['Contexto',       'automatización'],
  ['Criterio',       'capacidad'],
  ['Integración',    'experimentación'],
  ['Medición',       'despliegue'],
  ['Amplificación humana', 'reemplazo'],
];

const glosses = [
  'Antes de automatizar entendemos qué se debe automatizar.',
  'La capacidad de un modelo sin criterio de negocio es potencia mal apuntada.',
  'Se integra al proceso real, no a un experimento aislado.',
  'Ningún agente sale a producción sin banco de casos y umbral firmado.',
  'La IA extiende el criterio experto; no lo sustituye.',
];

export const Principles = () => {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <section
      ref={sectionRef}
      className="section-padding-lg relative overflow-hidden border-t border-borde-alfa"
      style={{ background: 'var(--blanco)' }}
      data-testid="principles-section"
    >
      {/* Glow indigo suave — único elemento decorativo (brief 2) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(50% 45% at 78% 40%, rgba(200, 232, 36,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="container-main relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 md:gap-14 lg:gap-20 items-start">
          {/* Headline · 40% */}
          <div className={`lg:col-span-5 reveal ${isVisible ? 'revealed' : ''}`}>
            <h2 className="heading-xl mb-6" data-testid="principles-headline">
              Nuestros sistemas se moldean por{' '}
              <span style={{ color: 'var(--tinta)' }}>disciplina antes que escala.</span>
            </h2>
            <p
              className="max-w-[38ch]"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9375rem',
                lineHeight: 1.65,
                color: 'var(--texto-apoyo)',
              }}
            >
              Cinco compromisos que ordenan cómo diseñamos, integramos
              y entregamos los agentes que operan.
            </p>
          </div>

          {/* Principles rows · 60% */}
          <div className={`lg:col-span-7 reveal-stagger ${isVisible ? 'revealed' : ''}`}>
            <ul className="border-t" style={{ borderColor: 'var(--borde-alfa)' }}>
              {principles.map(([a, b], i) => (
                <li
                  key={i}
                  className="group relative flex items-start gap-6 md:gap-8 py-6 md:py-7 transition-colors duration-300"
                  data-testid={`principle-item-${i + 1}`}
                  style={{ borderBottom: '1px solid var(--borde-alfa)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--superficie)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  {/* Número índice fantasma */}
                  <span
                    className="select-none transition-colors duration-300 flex-shrink-0"
                    style={{
                      fontFamily: "'Cabinet Grotesk', sans-serif",
                      fontWeight: 500,
                      fontSize: 'clamp(1.5rem, 2.6vw, 2rem)',
                      lineHeight: 1,
                      letterSpacing: '-0.03em',
                      color: 'var(--texto-apoyo)',
                      minWidth: 44,
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Contenido */}
                  <div className="flex-1 flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span
                        style={{
                          fontFamily: "'Cabinet Grotesk', sans-serif",
                          fontWeight: 500,
                          fontSize: 'clamp(1.0625rem, 1.4vw, 1.25rem)',
                          letterSpacing: '-0.015em',
                          color: 'var(--tinta)',
                          lineHeight: 1.25,
                        }}
                      >
                        {a}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.6875rem',
                          fontWeight: 500,
                          letterSpacing: '0.18em',
                          textTransform: 'uppercase',
                          color: 'var(--texto-apoyo)',
                          lineHeight: 1.4,
                        }}
                      >
                        antes que
                      </span>
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 400,
                          fontSize: 'clamp(1rem, 1.3vw, 1.15rem)',
                          color: 'var(--texto-apoyo)',
                          letterSpacing: '-0.005em',
                          lineHeight: 1.3,
                        }}
                      >
                        {b}
                      </span>
                    </div>
                    <p
                      className="max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 group-hover:mt-2 transition-all duration-500 overflow-hidden"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.8125rem',
                        lineHeight: 1.6,
                        color: 'var(--texto-apoyo)',
                        maxWidth: '54ch',
                      }}
                    >
                      {glosses[i]}
                    </p>
                  </div>

                  {/* Marcador cuadrado (píxel) — aparece en hover */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-8 w-1.5 h-1.5 rounded-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: 'var(--tinta)',
                      transform: 'translateX(-14px)',
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Principles;
