/**
 * Iniciativas · v10 (10-iniciativas.png) · día.
 * Cada fila es un enlace; en hover la flecha avanza 4px.
 */
import { Bit, Folio, Kicker } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';

const ITEMS = [
  ['atika', 'atika.studio', 'https://atika.studio', 'Diagnóstico digital de interiores con IA', 'Operativa', 'Plataforma de diagnóstico digital de interiores impulsada por inteligencia artificial. Genera análisis y reportes de espacios habitables bajo demanda.'],
  ['constructos', 'constructos.app', 'https://constructos.app', 'Constructos operativos para equipos de producto', 'En desarrollo', 'Plataforma de constructos operativos que estandariza rituales, artefactos y flujos de trabajo de equipos de producto y operaciones apoyada por inteligencia artificial.'],
  ['stratika', 'stratika.systems', 'https://stratika.systems', 'Sistemas estratégicos impulsados por IA', 'En desarrollo', 'Plataforma de sistemas estratégicos que opera flujos de decisión aumentados por inteligencia artificial para equipos ejecutivos y unidades de negocio.'],
  ['blynx', 'blynx.app', 'https://blynx.app', 'Automatización de mercadotecnia con IA', 'En desarrollo', 'Plataforma de automatización de mercadotecnia para pequeñas y medianas empresas, con generación de contenido y gestión de campañas asistidas por inteligencia artificial.'],
];

const CSS = `
.in-top{display:flex;justify-content:space-between;align-items:flex-end;gap:48px}
.in-h2{font-size:56px;margin:22px 0 0}
.in-lead{font-family:var(--f-ui);font-size:16px;line-height:1.65;color:var(--text-2);max-width:440px;margin:0 0 8px}
.in-list{list-style:none;margin:56px 0 0;padding:0;border-bottom:1px solid var(--line-2)}
.home-bits .in-row{display:grid;grid-template-columns:280px 220px 1fr 160px 24px;align-items:center;gap:0;min-height:90px;border-top:1px solid var(--line-2);color:var(--text)}
.home-bits .in-row:hover{color:var(--text)}
.in-name{font-size:34px;line-height:1}
.in-dom{font-family:var(--f-mono);font-size:11px;letter-spacing:.07em;text-transform:uppercase;color:var(--text-3)}
.in-desc{font-family:var(--f-ui);font-size:16px;padding-right:24px}
.in-st{display:inline-flex;align-items:center;gap:10px}
.in-arr{font-size:16px;transition:transform .2s cubic-bezier(.4,0,.2,1)}
.in-row:hover .in-arr{transform:translate(4px,-4px)}
@media (max-width:1100px){.home-bits .in-row{grid-template-columns:1fr auto;row-gap:8px;padding:22px 0}.in-dom,.in-desc{grid-column:1}.in-st{grid-column:1}.in-arr{grid-column:2;grid-row:1}}
@media (max-width:900px){.in-top{flex-direction:column;align-items:flex-start;gap:20px}.in-h2{font-size:34px}.in-name{font-size:28px}}
`;

export default function Iniciativas() {
  return (
    <section data-theme="dia" data-screen-label="Iniciativas" className="sx" data-testid="iniciativas-section">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Folio n="09" total="11" label="Iniciativas" className="sx-folio" />
      <div className="sx-in">
        <div className="in-top">
          <div>
            <Kicker>Iniciativas</Kicker>
            <RevealTitle className="display in-h2" lines={['Construimos software', 'además de venderlo.']} />
          </div>
          <p className="in-lead">Operamos nuestras propias plataformas. No asesoramos sobre problemas que no hemos tenido: los tenemos todos los meses, con usuarios y facturación de por medio.</p>
        </div>
        <ul className="in-list">
          {ITEMS.map(([n, dom, href, desc, st, largo]) => (
            <li key={n}>
              <a className="in-row" href={href} target="_blank" rel="noopener noreferrer" title={largo} data-testid={`iniciativa-${n}`}>
                <span className="display in-name">{n}</span>
                <span className="in-dom">{dom}</span>
                <span className="in-desc">{desc}</span>
                <span className="in-st mono-label"><Bit state={st === 'Operativa' ? 'ink' : 'off'} size={8} />{st}</span>
                <span className="in-arr" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
