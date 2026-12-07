'use client';

/**
 * Problema · v10 (04-problema.png) · día, hairline superior --line.
 * Grid 520px / 1fr, gap 80. Tabla «El modelo» (--text-3) contra
 * «Tu operación» (700, bit lima de 9px). Nota alineada con la 2.ª columna.
 */
import { Bit, Folio, Kicker, Nota } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';
import useReveal from '@/hooks/useReveal';

const FILAS = [
  { q: '¿Se autoriza un descuento de 12%?', m: 'Depende de tu política comercial.', o: 'Hasta 8% sí. Arriba de 8%, se escala a dirección comercial.' },
  { q: '¿Qué prospecto merece una llamada hoy?', m: 'El que haya mostrado más interés.', o: 'El que tiene crédito preaprobado y presupuesto en rango.' },
  { q: '¿Esta desviación de obra es tolerable?', m: 'Revisa si afecta el presupuesto.', o: 'Más de 3% en costo enciende alarma con el residente.' },
];

const CSS = `
.pb{border-top:1px solid var(--line)}
.pb-grid{display:grid;grid-template-columns:520px 1fr;gap:80px;align-items:start}
.pb-h2{font-size:50px;margin:22px 0 0}
.pb-lead{font-family:var(--f-ui);font-size:17px;line-height:1.65;color:var(--text-2);margin:36px 0 0;max-width:520px}
.pb-tab{padding-top:30px}
.pb-2{display:grid;grid-template-columns:1fr 1fr;gap:40px}
.pb-head{padding-bottom:14px;border-bottom:1px solid var(--line-2);color:var(--text-3)}
.pb-row{padding:26px 0;border-bottom:1px solid var(--line)}
.pb-q{font-family:var(--f-ui);font-size:15px;font-weight:700;margin:0 0 16px}
.pb-m{font-family:var(--f-ui);font-size:15px;line-height:1.55;color:var(--text-3)}
.pb-o{font-family:var(--f-ui);font-size:15px;line-height:1.55;font-weight:700;display:flex;gap:12px;align-items:flex-start}
.pb-o .pb-bit{margin-top:6px}
.pb-nota{margin-top:26px}
.pb-nota .nota b{display:block}
@media (max-width:1100px){.pb-grid{grid-template-columns:1fr;gap:48px}}
@media (max-width:900px){.pb-h2{font-size:34px}}
@media (max-width:600px){.pb-2{grid-template-columns:1fr;gap:10px}.pb-head .pb-2>span:first-child{display:none}}
`;

export default function Problema() {
  const [tabRef, tabOn] = useReveal();
  return (
    <section data-theme="dia" id="criterio" data-screen-label="El problema" className="sx pb" data-testid="positioning-section">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Folio n="03" total="11" label="El problema" className="sx-folio" />
      <div className="sx-in pb-grid">
        <div>
          <Kicker>El problema</Kicker>
          <RevealTitle className="display pb-h2" data-testid="positioning-headline" lines={['El modelo sabe razonar.', 'Lo que no sabe es cómo decide tu negocio,', 'y eso no lo va a aprender solo.']} />
          <p className="pb-lead" data-testid="positioning-body">
            Qué descuento se autoriza y cuál se escala. Qué prospecto merece una llamada hoy. Qué desviación de obra es tolerable y cuál enciende alarmas. Ese juicio está probado por años de operación, casi nunca está escrito, y se va de la empresa el día que se va la persona que lo tiene.
          </p>
        </div>
        <div className="pb-tab" ref={tabRef} data-rv={tabOn ? 'in' : ''}>
          <div className="pb-head mono-label">
            <div className="pb-2">
              <span>El modelo</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--text)' }}>
                <Bit state="on" size={8} style={{ background: 'var(--signal)', boxShadow: 'inset 0 0 0 1px rgba(16,16,16,.22)' }} />Tu operación
              </span>
            </div>
          </div>
          {FILAS.map((f, i) => (
            <div key={f.q} className="pb-row">
              <p className="pb-q">{f.q}</p>
              <div className="pb-2">
                <span className="pb-m">{f.m}</span>
                <span className="pb-o">
                  <span className="rv-bit pb-bit" style={{ '--i': i, display: 'inline-flex' }}><Bit state="on" size={9} style={{ background: 'var(--signal)', boxShadow: 'inset 0 0 0 1px rgba(16,16,16,.22)' }} /></span>
                  <span>{f.o}</span>
                </span>
              </div>
            </div>
          ))}
          <div className="pb-2 pb-nota">
            <span aria-hidden="true" />
            <Nota title="Nota">el criterio de la derecha casi nunca está escrito.</Nota>
          </div>
        </div>
      </div>
    </section>
  );
}
