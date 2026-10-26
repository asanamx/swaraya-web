'use client';

import useScrollReveal from '../hooks/useScrollReveal';

/**
 * Method — «Método» · 4 fases con entregables firmados.
 * Alineado a «Swaraya Home Bits v3»: rejilla de 4 columnas con línea superior
 * de 1px, número gris + píxeles de duración (uno por semana; «permanente» en
 * degradado), título 24px con la duración en Inter 14px, cuerpo 15px y la
 * tarjeta blanca del entregable. Cierre de 15px con hairline superior.
 */

const steps = [
  {
    number: '01',
    title: 'Levantamiento',
    duration: '2 semanas',
    pixels: ['var(--tinta)', 'var(--tinta)'],
    description:
      'Sesiones grabadas con quien decide hoy y revisión de los casos que ya resolvió. Ahí aparece el criterio real.',
    entregable: 'Mapa de criterio y procesos ordenados por retorno.',
  },
  {
    number: '02',
    title: 'Codificación',
    duration: '3 semanas',
    pixels: ['var(--tinta)', 'var(--tinta)', 'var(--tinta)'],
    description:
      'Construimos los tres niveles y conectamos con los sistemas que ya usas. Nada se reemplaza, todo se integra.',
    entregable: 'Documento de reglas en lenguaje de negocio.',
  },
  {
    number: '03',
    title: 'Calibración',
    duration: '2 semanas',
    pixels: ['var(--tinta)', 'var(--tinta)'],
    description:
      'Cien decisiones reales con la respuesta correcta según tu gente. El sistema se ajusta hasta pasar el umbral pactado.',
    entregable: 'Reporte de precisión con aciertos y errores.',
  },
  {
    number: '04',
    title: 'Operación',
    duration: 'permanente',
    pixels: ['var(--tinta)', 'rgba(13,15,14,0.7)', 'rgba(13,15,14,0.45)', 'rgba(13,15,14,0.25)', 'rgba(13,15,14,0.10)'],
    description:
      'Cada corrección que hace tu equipo entra al banco de casos. El sistema mejora con el uso en lugar de envejecer.',
    entregable: 'Reporte mensual de desempeño.',
  },
];

export const Method = () => {
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.2 });
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="metodo" className="section-padding bg-blanco" data-testid="method-section">
      <div className="container-main">
        <div ref={headerRef} className={`reveal ${headerVisible ? 'revealed' : ''}`}>
          <span className="label-accent block" data-testid="method-label">Método</span>
          <h2 className="heading-xl" style={{ margin: 0, lineHeight: 1.05 }} data-testid="method-headline">
            Cuatro fases, cuatro entregables firmados
          </h2>
          <p className="body-large" style={{ maxWidth: 590, margin: '20px 0 48px' }} data-testid="method-subtext">
            Cada fase se contrata por separado y termina en un documento que
            puedes leer, aprobar y llevarte. Sin compromiso de continuar a la
            siguiente.
          </p>
        </div>

        <div
          ref={gridRef}
          className={`reveal-stagger ${gridVisible ? 'revealed' : ''}`}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0 32px' }}
        >
          {steps.map((s) => (
            <div
              key={s.number}
              className="flex flex-col"
              style={{ padding: '24px 0', borderTop: '1px solid rgba(13,15,14,0.10)', gap: 12 }}
              data-testid={`method-step-${s.number}`}
            >
              <div className="flex items-center justify-between">
                <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 500, fontSize: 24, color: '#6e6d6b' }}>
                  {s.number}
                </span>
                <span className="flex" style={{ gap: 3 }} aria-label={s.duration} role="img">
                  {s.pixels.map((c, k) => (
                    <span key={k} style={{ width: 7, height: 7, background: c }} />
                  ))}
                </span>
              </div>
              <h3 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 500, fontSize: 24, margin: 0 }}>
                {s.title}{' '}
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 400, color: 'rgba(13,15,14,0.6)' }}>
                  · {s.duration}
                </span>
              </h3>
              <p style={{ fontSize: 15, lineHeight: 1.45, color: 'rgba(13,15,14,0.6)', margin: 0 }}>{s.description}</p>
              <div
                className="flex flex-col"
                style={{ marginTop: 4, padding: 14, borderRadius: 8, background: 'var(--blanco)', border: '1px solid var(--grafito)', gap: 8 }}
              >
                <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#6e6d6b' }}>
                  Entregable:
                </div>
                <div style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.35 }}>{s.entregable}</div>
              </div>
            </div>
          ))}
        </div>

        <p
          style={{ fontSize: 15, color: 'rgba(13,15,14,0.6)', margin: '32px 0 0', paddingTop: 20, borderTop: '1px solid rgba(13,15,14,0.10)', maxWidth: 'none' }}
          data-testid="method-closing"
        >
          Implementamos un proceso a la vez. Es la razón por la que terminamos
          lo que empezamos.
        </p>
      </div>
    </section>
  );
};

export default Method;
