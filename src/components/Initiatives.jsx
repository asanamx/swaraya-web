'use client';

import { ArrowUpRight } from 'lucide-react';
import { initiatives } from '@/data/initiatives';
import useScrollReveal from '../hooks/useScrollReveal';
import Estado from './Estado';

/**
 * INITIATIVES · vitrina de plataformas/productos operados por swaraya.
 *
 * Semánticamente distinto de "Agentes en operación":
 *   - Agentes  = capacidades de IA construidas para clientes
 *   - Iniciativas = plataformas propietarias que swaraya opera bajo
 *                   marcas comerciales propias (Atika, Xtrática, …)
 *
 * Todo el contenido viene de @/data/initiatives — para agregar una nueva
 * iniciativa basta con extender el array de datos.
 */

const STATUS = {
  operativa:  { label: 'Operativa',     tono: 'ok' },
  desarrollo: { label: 'En desarrollo', tono: 'pendiente' },
  proximo:    { label: 'Próximamente',  tono: 'pendiente' },
};

const StatusBadge = ({ status }) => {
  const s = STATUS[status] ?? STATUS.proximo;
  return <Estado tono={s.tono} mayus>{s.label}</Estado>;
};

// Tinte de fondo + color fuerte por iniciativa (píxel del wordmark y anillo hover)
const TINTES = {
  atika:       { tinte: '#e6f0ec', fuerte: '#1e6a52' }, // jade
  constructos: { tinte: '#e8ecf1', fuerte: '#4a5a6e' }, // pizarra
  stratika:    { tinte: '#e9ebf6', fuerte: '#3b4a8c' }, // índigo
  blynx:       { tinte: '#f6eedf', fuerte: '#85540f' }, // ocre
};

const Initiatives = () => {
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.15 });
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });

  if (!initiatives.length) return null;

  return (
    <section
      id="iniciativas"
      className="section-padding bg-blanco relative overflow-hidden"
      data-testid="initiatives-section"
    >
      <div className="container-main relative z-10">
        <div
          ref={headerRef}
          className={`max-w-2xl mb-16 md:mb-20 reveal ${headerVisible ? 'revealed' : ''}`}
        >
          <span className="label-accent block mb-6" data-testid="initiatives-label">
            Iniciativas
          </span>
          <h2 className="heading-xl mb-5" data-testid="initiatives-headline">
            Construimos software{' '}
            <span style={{ color: 'var(--texto-apoyo)' }}>
              además de venderlo
            </span>
          </h2>
          <p className="body-large parrafo-seccion">
            Operamos nuestras propias plataformas. No asesoramos sobre
            problemas que no hemos tenido: los tenemos todos los meses, con
            usuarios y facturación de por medio.
          </p>
        </div>

        <div
          ref={gridRef}
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[color:var(--borde)] border border-[color:var(--borde)] rounded-xl rejilla-iniciativas reveal-stagger ${gridVisible ? 'revealed' : ''}`}
        >
          {initiatives.map((it) => (
            <a
              key={it.id}
              href={it.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tarjeta relative p-7 md:p-8 lg:p-10 group transition-colors duration-300 flex flex-col"
              style={{
                background: (TINTES[it.id] ?? {}).tinte ?? 'var(--niebla)',
                '--fuerte': (TINTES[it.id] ?? {}).fuerte ?? 'var(--tinta)',
              }}
              data-testid={`initiative-${it.id}`}
            >
              {/* Anillo de 1px: transparente → color fuerte en hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none border border-transparent transition-colors duration-300 group-hover:border-[color:var(--fuerte)]"
                style={{ borderRadius: 'inherit' }}
              />
              <div className="flex items-start justify-between mb-6">
                <StatusBadge status={it.status} />
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.8}
                  style={{ color: 'var(--texto)' }}
                />
              </div>

              <h3
                className="mb-2 tracking-[-0.02em]"
                style={{
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontWeight: 500,
                  fontSize: 'clamp(1.5rem, 2vw, 1.875rem)',
                  lineHeight: 1.1,
                  color: 'var(--texto)',
                  textTransform: 'lowercase',
                }}
              >
                {it.name}
                <span
                  aria-hidden="true"
                  style={{ display: 'inline-block', width: '0.22em', height: '0.22em', marginLeft: '0.05em', background: 'var(--fuerte)' }}
                />
              </h3>

              <span
                className="mb-5 text-[0.75rem]"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: 'var(--texto-apoyo)',
                  letterSpacing: '0.005em',
                }}
              >
                {it.domain}
              </span>

              <p
                className="text-[0.9375rem] leading-[1.65] mb-4"
                style={{ color: 'var(--texto)', fontFamily: "'Inter', sans-serif" }}
              >
                {it.tagline}
              </p>

              <p
                className="text-[0.8125rem] leading-[1.7] mt-auto"
                style={{ color: 'var(--texto-apoyo)', fontFamily: "'Inter', sans-serif" }}
              >
                {it.description}
              </p>

            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Initiatives;
