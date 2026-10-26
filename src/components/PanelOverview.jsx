'use client';

/**
 * PanelOverview — «Lo que recibes».
 * Alineado a «Swaraya Home Bits v3»: sección blanca, cuatro tarjetas
 * (fondo tinta 4%, anillo #d3d2d0, radio 12, padding 28) que, al pulsarse,
 * abren su vista en la ventana de producto del hero y suben hasta ella.
 */

import useScrollReveal from '../hooks/useScrollReveal';

const PUNTOS = [
  { tab: 'resumen', titulo: 'Estado de procesos', cuerpo: 'Qué está corriendo, cuánto atendió y qué requiere atención hoy.' },
  { tab: 'bandeja', titulo: 'Bandeja de decisiones', cuerpo: 'Lo ambiguo llega aquí. Tu equipo aprueba, corrige o rechaza en un clic.' },
  { tab: 'reglas', titulo: 'Tus reglas visibles', cuerpo: 'Umbrales y excepciones en lenguaje llano, editables, con historial de cambios.' },
  { tab: 'desempeno', titulo: 'Desempeño en el tiempo', cuerpo: 'Precisión contra el banco de casos, mes con mes, con el detalle de los errores.' },
];

export const PanelOverview = () => {
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.2 });
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });

  const abrir = (e, tab) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('sw-panel-tab', { detail: tab }));
    const el = document.querySelector('[data-mosaic-window]') || document.querySelector('[data-testid="product-window"]');
    if (el) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="panel" className="section-padding-lg relative bg-blanco" data-testid="panel-section">
      <div className="container-main">
        <div ref={headerRef} className={`reveal ${headerVisible ? 'revealed' : ''}`}>
          <span className="label-accent block" data-testid="panel-label">Lo que recibes</span>
          <h2 className="heading-xl" style={{ margin: 0, lineHeight: 1.05 }} data-testid="panel-headline">
            Un solo lugar donde ver y mandar
          </h2>
          <p className="body-large" style={{ maxWidth: 590, margin: '20px 0 48px' }} data-testid="panel-subtext">
            No entregamos flujos técnicos que solo nosotros entendemos.
            Entregamos un panel donde tu equipo ve qué pasó, aprueba lo dudoso
            y cambia las reglas cuando cambia el negocio.
          </p>
        </div>

        <div
          ref={gridRef}
          className={`reveal-stagger ${gridVisible ? 'revealed' : ''}`}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}
        >
          {PUNTOS.map((p, i) => (
            <a
              key={p.tab}
              href="#"
              onClick={(e) => abrir(e, p.tab)}
              className="flex flex-col"
              style={{ gap: 10, padding: 28, borderRadius: 12, border: '1px solid var(--grafito)', background: 'rgba(13,15,14,0.04)', color: 'var(--tinta)', transition: 'background-color 160ms ease' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(13,15,14,0.06)'; e.currentTarget.style.color = 'var(--tinta)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(13,15,14,0.04)'; }}
              data-testid={`panel-punto-${i + 1}`}
            >
              <span aria-hidden="true" style={{ width: 7, height: 7, background: 'var(--tinta)' }} />
              <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 500, fontSize: 22, marginTop: 6 }}>{p.titulo}</span>
              <span style={{ fontSize: 15, lineHeight: 1.45, color: 'rgba(13,15,14,0.6)' }}>{p.cuerpo}</span>
              <span aria-hidden="true" style={{ fontSize: 13, marginTop: 'auto', paddingTop: 8 }}>↑</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PanelOverview;
