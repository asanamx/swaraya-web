'use client';

/**
 * ModelosFrontera — garantías de arquitectura bajo la franja de clientes.
 * Medidas tomadas de «Swaraya Home Bits v3» (sección MODELOS).
 */
const GARANTIAS = [
  { n: '01', title: 'Modelos intercambiables', body: 'Cambiamos de proveedor sin rehacer tu sistema. La arquitectura no depende de una sola casa.' },
  { n: '02', title: 'Tus datos, tu casa', body: 'Operación en tu infraestructura o en servidor dedicado, con residencia en México si la necesitas.' },
  { n: '03', title: 'Decisiones trazables', body: 'Cada salida del sistema queda registrada con su origen y su regla. Auditable de principio a fin.' },
  { n: '04', title: 'Reversible siempre', body: 'Ningún proceso queda sin control humano. Todo paso se aprueba, se corrige o se revierte.' },
];

const ModelosFrontera = () => {
  const goNext = (e) => {
    e.preventDefault();
    const el = document.querySelector('#criterio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="container-main"
      style={{ paddingTop: 56, paddingBottom: 96 }}
      data-testid="hero-guarantees"
    >
      <div className="flex justify-center" style={{ marginBottom: 40 }}>
        <a href="#criterio" onClick={goNext} style={{ fontSize: 13, color: 'rgba(13,15,14,0.6)' }}>
          ↓ Continúa
        </a>
      </div>
      <p
        style={{
          fontSize: 'clamp(17px, 1.4vw, 20px)',
          lineHeight: 1.4,
          color: 'rgba(13,15,14,0.6)',
          textAlign: 'center',
          maxWidth: 590,
          margin: '0 auto 48px',
          textWrap: 'balance',
        }}
      >
        Construimos sobre los modelos frontera de la industria, sin que tu
        operación quede atada a ninguno de ellos.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0 32px' }}>
        {GARANTIAS.map((g, i) => (
          <div
            key={g.n}
            style={{ padding: '24px 0', borderTop: '1px solid rgba(13,15,14,0.10)', display: 'flex', flexDirection: 'column', gap: 10 }}
            data-testid={`guarantee-${i + 1}`}
          >
            <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#6e6d6b' }}>
              {g.n}
            </span>
            <h3 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 500, fontSize: 22, margin: '6px 0 0' }}>
              {g.title}
            </h3>
            <p style={{ fontSize: 15, lineHeight: 1.45, color: 'rgba(13,15,14,0.6)', margin: 0 }}>{g.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ModelosFrontera;
