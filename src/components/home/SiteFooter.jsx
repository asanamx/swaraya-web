/**
 * Footer · v10 (12-footer.png) · noche + grano.
 * Cinco columnas, cota «1280» y wordmark a todo el ancho del contenedor.
 */
import { Cota, Logo } from '@/components/brand';

const COLS = [
  ['Trabajo', [['Criterio', '/#criterio'], ['Agentes', '/#agentes'], ['Método', '/#metodo'], ['Panel', '/#panel'], ['Contacto', '/#contacto']]],
  ['Recursos', [['Blog', '/blog']]],
  ['Iniciativas', [['atika', 'https://atika.studio'], ['constructos', 'https://constructos.app'], ['stratika', 'https://stratika.systems'], ['blynx', 'https://blynx.app']]],
  ['Legal', [['Privacidad', '/privacidad'], ['Términos', '/terminos'], ['Devoluciones', '/devoluciones']]],
];

const CSS = `
.ft{padding:96px 0 40px;background:var(--bg);color:var(--text)}
.ft-cols{display:grid;grid-template-columns:330px repeat(4,1fr);gap:40px;position:relative;z-index:2}
.ft h2{margin:0 0 18px;color:var(--text-3);font-weight:500}
.ft-man{font-family:var(--f-ui);font-size:15px;line-height:1.6;color:var(--text-2);margin:0}
.ft-hor{margin-top:30px;display:flex;flex-direction:column;gap:8px;color:var(--text-3)}
.ft ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.home-bits .ft ul a{font-family:var(--f-ui);font-size:15px;color:var(--text)}
.home-bits .ft ul a:hover{color:var(--bit)}
.ft-cota{margin-top:72px}
.ft-logo{margin-top:56px;color:var(--text)}
.ft-base{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:96px;color:var(--text-3)}
.ft-z{position:relative;z-index:2}
@media (max-width:1000px){.ft-cols{grid-template-columns:1fr 1fr}.ft-cols>div:first-child{grid-column:1/-1}}
@media (max-width:640px){.ft-cols{grid-template-columns:1fr;gap:32px}.ft{padding-top:72px}.ft-base{flex-direction:column;gap:10px;margin-top:56px}}
`;

export default function SiteFooter() {
  return (
    <footer data-theme="noche" data-screen-label="Footer" className="ft grain" data-testid="site-footer">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="sx-in ft-z">
        <div className="ft-cols">
          <div>
            <h2 className="mono-label">Manifiesto</h2>
            <p className="ft-man">Agencia de Inteligencia Aplicada. Destilamos el criterio de tu operación en sistemas que deciden con tu estándar.</p>
            <div className="ft-hor mono-label"><span>Lun – Vie · 9:00 – 19:00</span><span>Respuesta en 24 h hábiles</span></div>
          </div>
          {COLS.map(([t, links]) => (
            <div key={t}>
              <h2 className="mono-label">{t}</h2>
              <ul>
                {links.map(([l, href]) => (
                  <li key={l}>
                    <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Cota label="1280" className="ft-cota" />
        <div className="ft-logo"><Logo style={{ width: '100%', height: 'auto' }} /></div>
        <div className="ft-base mono-label">
          <span>© 2026 swaraya, S. de R. L. de C. V.</span>
          <span>entra un dato, sale una decisión</span>
          <span>Nada cambia en silencio</span>
        </div>
      </div>
    </footer>
  );
}
