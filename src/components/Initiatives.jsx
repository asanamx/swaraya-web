'use client';

import { initiatives } from '@/data/initiatives';
import useScrollReveal from '../hooks/useScrollReveal';

/**
 * INITIATIVES · plataformas propias que swaraya opera.
 * Alineado a «Swaraya Home Bits v3»: tarjetas con tinte por marca, anillo
 * 1px tinta 8% → color fuerte en hover, etiqueta de estado (blanca si está
 * operativa, blanca al 70% si está en desarrollo), wordmark 32px con píxel
 * de 0.24em, dominio 13px en color fuerte, bajada 500 y descripción 14px.
 */

const STATUS = {
  operativa:  { label: 'Operativa' },
  desarrollo: { label: 'En desarrollo' },
  proximo:    { label: 'Próximamente' },
};

const TINTES = {
  atika:       { tinte: '#e6f0ec', fuerte: '#1e6a52' }, // jade
  constructos: { tinte: '#e8ecf1', fuerte: '#4a5a6e' }, // pizarra
  stratika:    { tinte: '#e9ebf6', fuerte: '#3b4a8c' }, // índigo
  blynx:       { tinte: '#f6eedf', fuerte: '#85540f' }, // ocre
};

const RING = '0 0 0 1px rgba(13,15,14,0.08)';

const Initiatives = () => {
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.15 });
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });

  if (!initiatives.length) return null;

  return (
    <section
      id="iniciativas"
      className="section-padding bg-blanco relative"
      data-testid="initiatives-section"
    >
      <div className="container-main relative z-10">
        <div ref={headerRef} className={`reveal ${headerVisible ? 'revealed' : ''}`}>
          <span className="label-accent block" data-testid="initiatives-label">
            Iniciativas
          </span>
          <h2 className="heading-xl" style={{ margin: 0, lineHeight: 1.05 }} data-testid="initiatives-headline">
            Construimos software además de venderlo
          </h2>
          <p className="body-large" style={{ maxWidth: 590, margin: '20px 0 48px' }}>
            Operamos nuestras propias plataformas. No asesoramos sobre
            problemas que no hemos tenido: los tenemos todos los meses, con
            usuarios y facturación de por medio.
          </p>
        </div>

        <div
          ref={gridRef}
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}
          className={`grid reveal-stagger ${gridVisible ? 'revealed' : ''}`}
        >
          {initiatives.map((it) => {
            const t = TINTES[it.id] ?? { tinte: 'var(--niebla)', fuerte: 'var(--tinta)' };
            const s = STATUS[it.status] ?? STATUS.proximo;
            return (
              <a
                key={it.id}
                href={it.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col"
                style={{
                  padding: 28,
                  gap: 12,
                  borderRadius: 12,
                  background: t.tinte,
                  boxShadow: RING,
                  color: 'var(--tinta)',
                  transition: 'box-shadow 160ms ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 0 1px ${t.fuerte}`; e.currentTarget.style.color = 'var(--tinta)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = RING; }}
                data-testid={`initiative-${it.id}`}
              >
                <span
                  className="inline-flex items-center self-start"
                  style={{ gap: 6, height: 22, padding: '0 8px', borderRadius: 4, background: it.status === 'operativa' ? '#ffffff' : 'rgba(255,255,255,0.7)', color: t.fuerte, fontSize: 12, fontWeight: 500 }}
                >
                  <span aria-hidden="true" style={{ width: 5, height: 5, background: t.fuerte }} />
                  {s.label}
                </span>
                <h3
                  className="inline-flex items-baseline"
                  style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 500, fontSize: 32, letterSpacing: '-0.02em', marginTop: 16, marginBottom: 0, lineHeight: 1.1, textTransform: 'lowercase' }}
                >
                  {it.name}
                  <span aria-hidden="true" style={{ display: 'inline-block', width: '0.24em', height: '0.24em', marginLeft: '0.05em', background: t.fuerte }} />
                </h3>
                <span style={{ fontSize: 13, color: t.fuerte }}>{it.domain}</span>
                <span style={{ fontWeight: 500 }}>{it.tagline}</span>
                <span style={{ fontSize: 14, lineHeight: 1.45, color: 'rgba(13,15,14,0.72)' }}>{it.description}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Initiatives;
