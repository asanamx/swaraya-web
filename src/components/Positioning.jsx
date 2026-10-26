'use client';

import useScrollReveal from '../hooks/useScrollReveal';

export const Positioning = () => {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <section
      ref={sectionRef}
      id="criterio"
      className="section-padding bg-blanco"
      data-testid="positioning-section"
    >
      <div className="container-main">
        <div className="grid lg:grid-cols-2 items-start" style={{ gap: 56 }}>
          {/* Left Column */}
          <div className={`reveal ${isVisible ? 'revealed' : ''}`}>
            <span 
              className="label-accent block" 
              data-testid="positioning-label"
            >
              El problema
            </span>
            <h2
              className="heading-xl"
              style={{ margin: 0, textWrap: 'balance' }}
              data-testid="positioning-headline"
            >
              El modelo sabe razonar.{' '}
              <span style={{ color: 'rgba(13,15,14,0.6)' }}>
                Lo que no sabe es cómo decide tu negocio, y eso no lo va a aprender solo.
              </span>
            </h2>
          </div>

          {/* Right Column */}
          <div 
            className={`lg:pt-[31px] reveal ${isVisible ? 'revealed' : ''}`}
            style={{ transitionDelay: '120ms' }}
          >
            <p className="body-large" style={{ margin: 0, textWrap: 'pretty' }} data-testid="positioning-body">
              Qué descuento se autoriza y cuál se escala. Qué prospecto merece una llamada hoy. Qué desviación de obra es tolerable y cuál enciende alarmas. Ese juicio está probado por años de operación, casi nunca está escrito, y se va de la empresa el día que se va la persona que lo tiene.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Positioning;
