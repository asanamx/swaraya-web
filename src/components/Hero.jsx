'use client';

import { useEffect, useRef, useState } from 'react';
import HeroMosaic from './HeroMosaic';
import ProductWindow from './ProductWindow';

/**
 * Hero · alineado a «Swaraya Home Bits v3» (referencia).
 * Las garantías de arquitectura y el «↓ Continúa» viven ahora en
 * <ModelosFrontera />, debajo de la franja de clientes, como en la referencia.
 */
export const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const enter = (delay) => ({
    opacity: isLoaded ? 1 : 0,
    transform: isLoaded ? 'translateY(0)' : 'translateY(12px)',
    transition: `opacity 600ms cubic-bezier(0.2,0.6,0.2,1) ${delay}ms, transform 600ms cubic-bezier(0.2,0.6,0.2,1) ${delay}ms`,
  });

  return (
    <section
      className="hero relative overflow-hidden"
      style={{ background: 'var(--blanco)', color: 'var(--tinta)', isolation: 'isolate', paddingBottom: 72 }}
      data-testid="hero-section"
      ref={heroRef}
    >
      {/* Mosaico de píxeles — detrás de todo, sin eventos de puntero */}
      <HeroMosaic targetRef={heroRef} />

      <div className="container-main relative z-10">
        <div
          className="flex flex-col"
          style={{ paddingTop: 'calc(72px + clamp(56px, 8vw, 112px))', maxWidth: 900 }}
        >
          {/* Eyebrow */}
          <div
            className="self-start inline-flex items-center"
            style={{ gap: 10, fontSize: 15, color: 'var(--tinta)', fontWeight: 500, ...enter(40) }}
            data-testid="hero-eyebrow"
            data-mosaic-avoid
          >
            <span aria-hidden="true" style={{ width: 7, height: 7, background: 'var(--brote)', flexShrink: 0 }} />
            Agencia de Inteligencia Aplicada
          </div>

          {/* Headline · 3 líneas forzadas */}
          <h1
            className="self-start"
            style={{
              margin: '28px 0 0',
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontSize: 'clamp(44px, 7.5vw, 88px)',
              lineHeight: 1.02,
              letterSpacing: '-0.045em',
              fontWeight: 500,
              color: 'var(--tinta)',
            }}
            data-testid="hero-headline"
            data-mosaic-avoid
          >
            <span style={{ display: 'block', ...enter(100) }}>Tu mejor criterio,</span>
            <span style={{ display: 'block', ...enter(180) }}>aplicado todos</span>
            <span style={{ display: 'block', ...enter(260) }}>los días.</span>
          </h1>

          {/* Subhead */}
          <p
            style={{
              margin: '28px 0 0',
              maxWidth: 820,
              fontSize: 'clamp(17px, 1.6vw, 22px)',
              lineHeight: 1.4,
              color: 'rgba(13, 15, 14, 0.72)',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              ...enter(340),
            }}
            data-testid="hero-subhead"
            data-mosaic-avoid
          >
            Destilamos el juicio que hoy vive en la cabeza de tu gente y lo
            convertimos en sistemas que deciden con tu estándar. Precisión medida
            contra casos reales, y aprobación humana antes de cada acción.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap items-center"
            data-ref="ctas"
            style={{ marginTop: 36, gap: 12, ...enter(420) }}
          >
            <button
              onClick={() => scrollToSection('#contacto')}
              data-mosaic-avoid
              className="btn inline-flex items-center justify-center rounded-lg"
              style={{
                height: 48,
                padding: '0 20px',
                background: 'var(--brote)',
                color: 'var(--tinta)',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: 16,
                transition: 'background-color 160ms ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--brote-alto)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--brote)'; }}
              data-testid="hero-cta-primary"
            >
              Agendar diagnóstico
            </button>
            <button
              onClick={() => scrollToSection('#metodo')}
              data-mosaic-avoid
              className="btn inline-flex items-center justify-center rounded-lg"
              style={{
                height: 48,
                padding: '0 20px',
                background: 'var(--blanco)',
                color: 'var(--tinta)',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: 16,
                border: '1px solid var(--grafito)',
                transition: 'background-color 160ms ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--niebla)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--blanco)'; }}
              data-testid="hero-cta-secondary"
            >
              Ver el método
            </button>
          </div>

          {/* Indicador vivo · píxel lima que parpadea */}
          <div
            className="self-start inline-flex items-center"
            style={{ gap: 10, marginTop: 20, fontSize: 14, color: 'rgba(13,15,14,0.68)', ...enter(500) }}
            data-testid="hero-signals"
            data-mosaic-avoid
          >
            <span aria-hidden="true" className="sw-blink" style={{ display: 'inline-block', width: 8, height: 8, background: 'var(--brote)' }} />
            Agentes en producción
          </div>
        </div>

        {/* Ventana del producto */}
        <ProductWindow
          style={{ marginTop: 'clamp(56px, 7vw, 88px)', zIndex: 1 }}
          data-mosaic-window
          data-testid="hero-product-window"
        />
      </div>
    </section>
  );
};

export default Hero;
