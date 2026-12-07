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

import BitDissolve from '@/components/brand/BitDissolve';

const CSS = `
.ft{position:relative;padding:96px 0 40px;background:var(--bg);color:var(--text)}
.ft-cols{display:grid;grid-template-columns:330px repeat(4,1fr);gap:40px;position:relative;z-index:2}
.ft h2{margin:0 0 18px;color:var(--text-3);font-weight:500}
.ft-man{font-family:var(--f-ui);font-size:15px;line-height:1.6;color:var(--text-2);margin:0}
.ft-hor{margin-top:30px;display:flex;flex-direction:column;gap:8px;color:var(--text-3)}
.ft ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.home-bits .ft ul a{font-family:var(--f-ui);font-size:15px;color:var(--text)}
.home-bits .ft ul a:hover{color:var(--bit)}
.ft-mark{--w:560px;--h:calc(var(--w) * 968 / 4835);--l:64px;position:relative;margin-top:88px;padding:118px 0 0 var(--l)}
.ft-logo{width:var(--w);color:var(--text)}
.ft-out{position:absolute;top:0;left:var(--l);display:flex;flex-direction:column;gap:6px;color:var(--text-2)}
.ft-out .nota,.ft-in .nota{text-transform:lowercase;letter-spacing:.04em}
.ft-lead{position:absolute;left:calc(var(--l) + var(--w) * 650 / 4835);top:46px;height:calc(118px - 46px + var(--h) * 140 / 968);width:1px;background:var(--text-3)}
.ft-hc{position:absolute;top:66px;left:var(--l);width:var(--w);color:var(--text-3)}
.ft-vc{position:absolute;left:0;top:118px;width:16px;height:var(--h);border-top:1px solid var(--text-3);border-bottom:1px solid var(--text-3)}
.ft-vc::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:1px;background:var(--text-3)}
.ft-in{margin-top:48px;color:var(--text-2)}
.ft-lead2{position:absolute;left:calc(var(--l) + var(--w) * 164 / 4835);top:calc(124px + var(--h) * 650 / 968);height:calc(var(--h) * 318 / 968 + 34px);width:1px;background:var(--text-3)}
@media (max-width:700px){.ft-mark{--w:calc(100vw - 44px - var(--l));--l:28px}.ft-hc{display:none}.ft-vc{width:12px}}
.ft-base{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:96px;color:var(--text-3)}
.ft-z{position:relative;z-index:2}
@media (max-width:1000px){.ft-cols{grid-template-columns:1fr 1fr}.ft-cols>div:first-child{grid-column:1/-1}}
@media (max-width:640px){.ft-cols{grid-template-columns:1fr;gap:32px}.ft{padding-top:72px}.ft-base{flex-direction:column;gap:10px;margin-top:56px}}
`;

export default function SiteFooter({ dissolve = false }) {
  return (
    <footer data-theme="noche" data-screen-label="Footer" className="ft" data-testid="site-footer">
      {dissolve && <BitDissolve />}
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
        {/* Wordmark anotado (como la lámina de marca): cota de ancho, cota de alto
            y notas del bit de salida (la decisión) y del bit de entrada (el dato). */}
        <div className="ft-mark" aria-label="swaraya">
          <div className="ft-out mono-label"><span>Bit de salida</span><span className="nota">la decisión</span></div>
          <span className="ft-lead" aria-hidden="true" />
          <div className="ft-hc" aria-hidden="true"><Cota label="560" /></div>
          <span className="ft-vc" aria-hidden="true" />
          <div className="ft-logo"><Logo style={{ width: '100%', height: 'auto', display: 'block' }} /></div>
          <span className="ft-lead2" aria-hidden="true" />
          <div className="ft-in mono-label">Bit de entrada <span className="nota">· el dato</span></div>
        </div>
        <div className="ft-base mono-label">
          <span>© 2026 swaraya, S. de R. L. de C. V.</span>
          <span>entra un dato, sale una decisión</span>
          <span>Nada cambia en silencio</span>
        </div>
      </div>
    </footer>
  );
}
