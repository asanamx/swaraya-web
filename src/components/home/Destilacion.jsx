/**
 * Destilación · v10 (05-destilacion.png) · noche + grano.
 * Grid 1fr / 560px: tres niveles a la izquierda; tarjeta «Nivel 01» a la derecha.
 */
import { Bit, Folio, Kicker, Nota } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';

const NIVELES = [
  ['01', 'Lo que tu empresa sabe', 'Catálogos, precios, políticas, contratos y el historial de casos resueltos. Consultable al instante, actualizable por tu equipo.'],
  ['02', 'Cómo tu empresa decide', 'Umbrales, prioridades, excepciones y rutas de escalamiento, escritos en lenguaje llano y editables sin tocar una línea de código.'],
  ['03', 'Cómo tu empresa habla', 'El tono, el formato y el estándar de calidad que aceptas, calibrados con ejemplos que tu propia gente aprobó.'],
];

const UNIDADES = [
  ['804', '86', '4.1 MDP', 'Disponible'],
  ['805', '72', '3.5 MDP', 'Apartado'],
  ['902', '98', '4.8 MDP', 'Disponible'],
];

const CSS = `
.ds-h2{font-size:56px;margin:22px 0 0;max-width:900px}
.ds-lead{font-family:var(--f-ui);font-size:17px;line-height:1.65;color:var(--text-2);max-width:620px;margin:24px 0 0}
.ds-grid{display:grid;grid-template-columns:1fr 560px;gap:80px;margin-top:64px;align-items:start}
.ds-row{display:grid;grid-template-columns:70px 1fr;gap:0;padding:28px 60px 30px 0;border-top:1px solid var(--line)}
.ds-n{font-size:30px;line-height:1;color:var(--text-3)}
.ds-t{font-family:var(--f-ui);font-size:21px;font-weight:700;margin:0;letter-spacing:-.005em}
.ds-b{font-family:var(--f-ui);font-size:15px;line-height:1.6;color:var(--text-2);margin:12px 0 0}
.ds-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:22px 22px 24px;font-family:var(--f-mono);font-size:12px;letter-spacing:.04em}
.ds-head{display:flex;justify-content:space-between;gap:16px;text-transform:uppercase;font-size:11px;letter-spacing:.07em;font-weight:500}
.ds-tab{width:100%;border-collapse:collapse;margin-top:22px}
.ds-tab th{font-weight:400;text-align:left;color:var(--text-3);text-transform:uppercase;font-size:11px;padding:0 0 10px}
.ds-tab td{padding:6px 0;color:var(--text)}
.ds-tab td:last-child,.ds-tab th:last-child{width:110px}
.ds-st{display:inline-flex;align-items:center;gap:8px}
.ds-sep{border-top:1px solid var(--line);margin:18px 0 22px}
.ds-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;text-transform:uppercase;font-size:11px;letter-spacing:.07em;color:var(--text-2)}
.ds-nota{margin-top:26px}
.ds-nota .nota b{display:block}
@media (max-width:1100px){.ds-grid{grid-template-columns:1fr;gap:48px}.ds-row{padding-right:0}}
@media (max-width:900px){.ds-h2{font-size:34px}}
`;

export default function Destilacion() {
  return (
    <section data-theme="noche" data-screen-label="Destilación de Criterio" className="sx halo" style={{ '--halo-x': '12%', '--halo-y': '55%' }} data-testid="research-domains-section">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Folio n="04" total="11" label="Destilación" className="sx-folio" />
      <div className="sx-in" style={{ position: 'relative', zIndex: 2 }}>
        <Kicker>Destilación de criterio</Kicker>
        <RevealTitle className="display ds-h2" data-testid="research-headline" lines={['Tres niveles para convertir', 'oficio en sistema.']} />
        <p className="ds-lead" data-testid="research-subtext">
          Separar estos tres niveles es lo que permite que tu gente lea sus propias reglas, las cambie cuando quiera, y que el sistema no sea una caja cerrada.
        </p>

        <div className="ds-grid">
          <div>
            {NIVELES.map(([n, t, b], i) => (
              <div key={n} className="ds-row" data-testid={`domain-row-${i + 1}`}>
                <span className="display ds-n" style={i === 1 ? { color: 'var(--bit)' } : undefined}>{n}</span>
                <div>
                  <h3 className="ds-t">{t}</h3>
                  <p className="ds-b">{b}</p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="ds-card" data-testid="nivel-mockup-1">
              <div className="ds-head">
                <span>Nivel 01 · lo que sabe</span>
                <span style={{ color: 'var(--text-3)' }}>Catálogo · Torre B</span>
              </div>
              <table className="ds-tab">
                <thead>
                  <tr><th style={{ width: 60 }}>Unidad</th><th style={{ width: 50 }}>m²</th><th>Precio</th><th>Estado</th></tr>
                </thead>
                <tbody>
                  {UNIDADES.map(([u, m, p, e]) => (
                    <tr key={u}>
                      <td>{u}</td><td>{m}</td><td>{p}</td>
                      <td><span className="ds-st"><Bit state={e === 'Disponible' ? 'ink' : 'off'} size={7} style={e === 'Disponible' ? undefined : { borderWidth: 1.5 }} />{e}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="ds-sep" />
              <ul className="ds-list">
                <li>Política de descuentos v1.4</li>
                <li>Contrato tipo v3</li>
                <li>312 casos resueltos</li>
              </ul>
            </div>
            <div className="ds-nota">
              <Nota title="Nota">
                Un modelo nuevo llega cada pocos meses, y llega igual de ignorante sobre tu operación. Lo que destilamos contigo no caduca con la siguiente versión: se queda contigo.
              </Nota>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
