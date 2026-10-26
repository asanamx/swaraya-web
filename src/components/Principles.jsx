'use client';

import useScrollReveal from '../hooks/useScrollReveal';

/**
 * Principles — «Principios».
 * Alineado a «Swaraya Home Bits v3»: titular y bajada a todo el ancho; cinco
 * filas en rejilla (2.5ch · 1.3fr · 1fr) con hairline superior (la última
 * también inferior). Concepto en Cabinet 22–30px, par de píxeles lleno/vacío,
 * «antes que» en Newsreader itálica y la glosa siempre visible a 15px.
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
      className="section-padding-lg relative"
      style={{ background: 'var(--blanco)' }}
      data-testid="principles-section"
    >
      <div className="container-main relative z-10">
        <div className={`reveal ${isVisible ? 'revealed' : ''}`}>
          <h2 className="heading-xl" style={{ margin: 0, maxWidth: '22ch', lineHeight: 1.05 }} data-testid="principles-headline">
            Nuestros sistemas se moldean por disciplina antes que escala.
          </h2>
          <p className="body-large" style={{ maxWidth: 590, margin: '20px 0 40px' }}>
            Cinco compromisos que ordenan cómo diseñamos, integramos
            y entregamos los agentes que operan.
          </p>
        </div>

        <div className={`flex flex-col reveal-stagger ${isVisible ? 'revealed' : ''}`}>
          {principles.map(([a, b], i) => (
            <div
              key={a}
              className="principio-fila"
              style={{
                display: 'grid',
                gridTemplateColumns: '2.5ch minmax(0, 1.3fr) minmax(0, 1fr)',
                gap: 24,
                alignItems: 'baseline',
                padding: '24px 0',
                borderTop: '1px solid rgba(13,15,14,0.10)',
                borderBottom: i === principles.length - 1 ? '1px solid rgba(13,15,14,0.10)' : 'none',
              }}
              data-testid={`principle-item-${i + 1}`}
            >
              <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 18, color: '#6e6d6b' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div
                className="flex flex-wrap items-center"
                style={{ gap: '8px 14px', fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 500, fontSize: 'clamp(22px, 2.4vw, 30px)' }}
              >
                {a}
                <span aria-hidden="true" className="inline-flex" style={{ gap: 3 }}>
                  <span style={{ width: 6, height: 6, background: 'var(--tinta)' }} />
                  <span style={{ width: 6, height: 6, border: '1px solid var(--tinta)' }} />
                </span>
                <span style={{ fontFamily: "'Newsreader', serif", fontStyle: 'italic', fontWeight: 400, color: 'rgba(13,15,14,0.6)' }}>
                  antes que
                </span>
                {b}
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.45, color: 'rgba(13,15,14,0.6)', margin: 0 }}>{glosses[i]}</p>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        @media (max-width: 767.98px) {
          .principio-fila {
            grid-template-columns: 2.5ch minmax(0, 1fr) !important;
          }
          .principio-fila > p {
            grid-column: 2 / -1;
          }
        }
      `}</style>
    </section>
  );
};

export default Principles;
