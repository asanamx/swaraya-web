'use client';

/**
 * Logos · v10 (02-logos.png) · noche, 150px, hairlines arriba y abajo.
 * Carrusel infinito lento (60 s por vuelta), se pausa en hover.
 */
import { Fragment } from 'react';
import { Bit } from '@/components/brand';

const NOMBRES = ['Quru Desarrollos', 'Clínica Valtierra', 'Ruiz & Asociados', 'Logística Brío', 'Hotel Casa Ocre', 'Grupo Alimentario Sierra', 'Colegio Atlas', 'Seguros Vértice', 'Ferretería La Industrial', 'Café Nativo'];

const CSS = `
.lg{border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.lg-in{height:150px;width:min(1280px,calc(100% - 48px));margin:0 auto;display:flex;align-items:center;gap:48px}
.lg-label{flex:0 0 auto;color:var(--text-3);line-height:1.75}
.lg-view{flex:1;min-width:0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.lg-track{display:flex;width:max-content;animation:lgLoop 60s linear infinite}
.lg-view:hover .lg-track{animation-play-state:paused}
.lg-set{display:flex;align-items:center;flex:0 0 auto}
.lg-name{font-size:17px;font-stretch:112%;color:var(--text-2);white-space:nowrap;letter-spacing:-.01em}
.lg-sep{margin:0 38px}
@keyframes lgLoop{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.lg-track{animation:none}}
@media (max-width:900px){.lg-in{height:auto;flex-direction:column;align-items:flex-start;gap:18px;padding:28px 0}.lg-view{width:100%}}
`;

const Set = ({ hidden }) => (
  <div className="lg-set" aria-hidden={hidden || undefined}>
    {NOMBRES.map((n) => (
      <Fragment key={n}>
        <span className="display lg-name">{n}</span>
        <Bit state="off" size={7} className="lg-sep" />
      </Fragment>
    ))}
  </div>
);

export default function Logos() {
  return (
    <section data-theme="noche" data-screen-label="Modelos frontera" className="lg" data-testid="client-strip">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="lg-in">
        <p className="mono-label lg-label" style={{ margin: 0 }}>Equipos que ya deciden<br />con su propio criterio</p>
        <div className="lg-view" data-testid="client-marquee">
          <div className="lg-track">
            <Set />
            <Set hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
