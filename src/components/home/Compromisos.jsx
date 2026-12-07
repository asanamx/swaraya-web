/**
 * Compromisos · v10 (08-compromisos.png) · día.
 * Grid 400px / 1fr; cinco filas con la palabra vencida tachada.
 */
import { Folio, Kicker } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';

const ITEMS = [
  ['Contexto', 'automatización', 'Antes de automatizar entendemos qué se debe automatizar.'],
  ['Criterio', 'capacidad', 'La capacidad de un modelo sin criterio de negocio es potencia mal apuntada.'],
  ['Integración', 'experimentación', 'Se integra al proceso real, no a un experimento aislado.'],
  ['Medición', 'despliegue', 'Ningún agente sale a producción sin banco de casos y umbral firmado.'],
  ['Amplificación humana', 'reemplazo', 'La IA extiende el criterio experto; no lo sustituye.'],
];

const CSS = `
.cp-grid{display:grid;grid-template-columns:400px 1fr;gap:80px;align-items:start}
.cp-h2{font-size:40px;margin:22px 0 0;line-height:1.05}
.cp-lead{font-family:var(--f-ui);font-size:15px;line-height:1.65;color:var(--text-2);margin:24px 0 0;max-width:360px}
.cp-list{list-style:none;margin:0;padding:0;border-bottom:1px solid var(--line-2)}
.cp-row{display:grid;grid-template-columns:50px 1fr 280px;gap:0;padding:26px 0 24px;border-top:1px solid var(--line-2)}
.cp-n{font-family:var(--f-mono);font-size:11px;color:var(--text-3);padding-top:14px}
.cp-t{font-size:32px;margin:0;line-height:1.1}
.cp-vs{font-family:var(--f-ui);font-size:15px;color:var(--text-3);margin:8px 0 0}
.cp-vs s{text-decoration:line-through;text-decoration-thickness:1px;opacity:.62;color:var(--text)}
.cp-x{font-family:var(--f-ui);font-size:14px;line-height:1.6;color:var(--text-2);margin:0;padding:6px 0 0 20px}
@media (max-width:1100px){.cp-grid{grid-template-columns:1fr;gap:48px}}
@media (max-width:760px){.cp-row{grid-template-columns:40px 1fr}.cp-x{grid-column:2;padding:12px 0 0}.cp-t{font-size:26px}}
`;

export default function Compromisos() {
  return (
    <section data-theme="dia" data-screen-label="Principios" className="sx" data-testid="compromisos-section">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Folio n="07" total="11" label="Compromisos" className="sx-folio" />
      <div className="sx-in cp-grid">
        <div>
          <Kicker>Compromisos</Kicker>
          <RevealTitle className="display cp-h2" lines={['Disciplina antes', 'que escala.']} />
          <p className="cp-lead">Cinco compromisos que ordenan cómo diseñamos, integramos y entregamos los agentes que operan.</p>
        </div>
        <ol className="cp-list">
          {ITEMS.map(([t, vs, x], i) => (
            <li key={t} className="cp-row">
              <span className="cp-n">0{i + 1}</span>
              <div>
                <h3 className="display cp-t">{t}</h3>
                <p className="cp-vs">antes que <s>{vs}</s></p>
              </div>
              <p className="cp-x">{x}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
