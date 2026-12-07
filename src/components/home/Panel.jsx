/**
 * Panel · v10 (09-panel.png) · noche.
 * Consola de 880px (margin-left 200px) con cuatro notas y líneas guía.
 * En móvil, las notas pasan a una lista numerada bajo la imagen.
 */
import { Folio, Kicker, Nota } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';

const CONSOLA = 'https://customer-assets-jai6qajn.emergentagent.net/job_nextjs-swaraya/artifacts/dc18524efa926429_consola-resumen-dia.webp';

const NOTAS = [
  ['Estado de procesos', 'Qué está corriendo, cuánto atendió y qué requiere atención hoy.', 'l', 70],
  ['Bandeja de decisiones', 'Lo ambiguo llega aquí. Tu equipo aprueba, corrige o rechaza en un clic.', 'l', 400],
  ['Desempeño en el tiempo', 'Precisión contra el banco de casos, mes con mes, con el detalle de los errores.', 'r', 170],
  ['Tus reglas visibles', 'Umbrales y excepciones en lenguaje llano, editables, con historial de cambios.', 'r', 440],
];

const CSS = `
.pn-top{display:flex;justify-content:space-between;align-items:flex-end;gap:48px}
.pn-h2{font-size:56px;margin:22px 0 0}
.pn-lead{font-family:var(--f-ui);font-size:16px;line-height:1.65;color:var(--text-2);max-width:460px;margin:0 0 8px}
.pn-stage{position:relative;margin-top:72px}
.pn-img{display:block;width:880px;max-width:100%;height:auto;margin-left:200px;border-radius:10px;border:1px solid var(--line-2)}
.pn-n{position:absolute;width:200px;cursor:default}
.pn-n.l{left:0;padding-right:56px;text-align:right}
.pn-n.r{right:0;padding-left:56px}
.pn-n::before{content:"";position:absolute;top:7px;width:44px;height:1px;background:var(--text-3);transition:background .2s}
.pn-n.l::before{right:0}
.pn-n.r::before{left:0}
.pn-n:hover::before{background:var(--bit)}
.pn-n .nota b{display:block;margin-bottom:4px}
.pn-list{display:none}
@media (max-width:1330px){.pn-img{margin:0 auto}.pn-n{display:none}.pn-list{display:block}}
@media (max-width:900px){.pn-top{flex-direction:column;align-items:flex-start;gap:20px}.pn-h2{font-size:34px}}
.pn-list{list-style:none;margin:32px 0 0;padding:0}
.pn-list li{display:grid;grid-template-columns:36px 1fr;padding:14px 0;border-top:1px solid var(--line)}
.pn-list li span{font-family:var(--f-mono);font-size:10.5px;color:var(--text-3)}
`;

export default function Panel() {
  return (
    <section data-theme="noche" id="panel" data-screen-label="Panel" className="sx halo" style={{ '--halo-x': '38%', '--halo-y': '58%' }} data-testid="panel-section">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Folio n="08" total="11" label="Panel" className="sx-folio" />
      <div className="sx-in">
        <div className="pn-top">
          <div>
            <Kicker>Lo que recibes</Kicker>
            <RevealTitle className="display pn-h2" lines={['Un solo lugar', 'donde ver y mandar.']} />
          </div>
          <p className="pn-lead">No entregamos flujos técnicos que solo nosotros entendemos. Entregamos un panel donde tu equipo ve qué pasó, aprueba lo dudoso y cambia las reglas cuando cambia el negocio.</p>
        </div>

        <div className="pn-stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="pn-img" src={CONSOLA} width={2000} height={1250} loading="lazy" alt="Consola de swaraya: resumen del agente de ventas por WhatsApp" />
          {NOTAS.map(([t, d, side, top]) => (
            <div key={t} className={`pn-n ${side}`} style={{ top }} data-testid={`panel-nota-${top}`}>
              <Nota title={t}>{d}</Nota>
            </div>
          ))}
        </div>

        <ol className="pn-list">
          {NOTAS.map(([t, d], i) => (
            <li key={t}><span>0{i + 1}</span><Nota title={t}>{d}</Nota></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
