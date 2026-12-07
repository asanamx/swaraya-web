'use client';

/**
 * Arquitectura · v10 (03-principios.png) · día.
 * Rejilla de 4 columnas: borde superior --line-2, separadores --line.
 * Bits de estado en orden off → ink → ink → on: la progresión cuenta la historia.
 */
import { Bit, Folio, Kicker } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';
import useReveal from '@/hooks/useReveal';

const COLS = [
  { t: 'Modelos intercambiables', b: 'Cambiamos de proveedor sin rehacer tu sistema. La arquitectura no depende de una sola casa.', s: 'off' },
  { t: 'Tus datos, tu casa', b: 'Operación en tu infraestructura o en servidor dedicado, con residencia en México si la necesitas.', s: 'ink' },
  { t: 'Decisiones trazables', b: 'Cada salida del sistema queda registrada con su origen y su regla. Auditable de principio a fin.', s: 'ink' },
  { t: 'Reversible siempre', b: 'Ningún proceso queda sin control humano. Todo paso se aprueba, se corrige o se revierte.', s: 'on' },
];

const CSS = `
.ar-h2{font-size:44px;max-width:980px;margin:22px 0 0}
.ar-grid{display:grid;grid-template-columns:repeat(4,1fr);margin-top:72px;border-top:1px solid var(--line-2)}
.ar-col{padding:28px 32px 0;border-left:1px solid var(--line)}
.ar-col:first-child{padding-left:0;border-left:0}
.ar-top{display:flex;justify-content:space-between;align-items:center}
.ar-n{font-family:var(--f-mono);font-size:11px;color:var(--text-3);letter-spacing:.06em}
.ar-t{font-family:var(--f-ui);font-size:19px;font-weight:700;margin:34px 0 0;letter-spacing:-.005em}
.ar-b{font-family:var(--f-ui);font-size:15px;line-height:1.6;color:var(--text-2);margin:10px 0 0}
@media (max-width:1100px){.ar-grid{grid-template-columns:repeat(2,1fr)}.ar-col:nth-child(3){padding-left:0;border-left:0}.ar-col{padding-bottom:28px}}
@media (max-width:900px){.ar-h2{font-size:30px}}
@media (max-width:600px){.ar-grid{grid-template-columns:1fr}.ar-col{padding-left:0 !important;border-left:0 !important;border-top:1px solid var(--line)}.ar-col:first-child{border-top:0}}
`;

export default function Arquitectura() {
  const [gridRef, gridOn] = useReveal();
  return (
    <section data-theme="dia" data-screen-label="Arquitectura" className="sx" data-testid="hero-guarantees">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Folio n="02" total="11" label="Arquitectura" className="sx-folio" />
      <div className="sx-in">
        <Kicker>Arquitectura</Kicker>
        <RevealTitle className="display ar-h2" lines={['Construimos sobre los modelos frontera', 'de la industria, sin que tu operación', 'quede atada a ninguno de ellos.']} />
        <div className="ar-grid" ref={gridRef} data-rv={gridOn ? 'in' : ''}>
          {COLS.map((c, i) => (
            <div key={c.t} className="ar-col" data-testid={`guarantee-${i + 1}`}>
              <div className="ar-top">
                <span className="ar-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="rv-bit" style={{ '--i': i, display: 'inline-flex' }}><Bit state={c.s} size={10} /></span>
              </div>
              <h3 className="ar-t">{c.t}</h3>
              <p className="ar-b">{c.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
