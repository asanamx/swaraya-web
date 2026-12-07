'use client';

/**
 * Contacto · v10 (11-contacto.png) · lima completo, texto #101010.
 * El formulario conserva su comportamiento actual (onSubmit → preventDefault).
 */
import { Folio, Kicker } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';
import BitTexture from '@/components/brand/BitTexture';

const DATOS = [['Duración', '2 semanas'], ['Entregable', 'Mapa de criterio'], ['Compromiso', 'Ninguno de continuar']];

const CSS = `
.ct{--bg:var(--signal);--text:#101010;--text-2:rgba(16,16,16,.78);--text-3:rgba(16,16,16,.7);--bit:#101010;background:var(--signal);color:#101010}
.ct-grid{display:grid;grid-template-columns:1fr 480px;gap:90px;align-items:start}
.ct-h2{font-size:56px;line-height:1.02;margin:22px 0 0}
.ct-p{font-family:var(--f-ui);font-size:18px;line-height:1.6;margin:32px 0 0;max-width:600px;color:#101010}
.ct-datos{display:flex;flex-wrap:wrap;gap:24px 56px;margin-top:48px}
.ct-datos b{display:block;font-family:var(--f-ui);font-size:19px;font-weight:700;margin-top:10px}
.home-bits .ct-mail{display:inline-block;font-size:26px;margin-top:56px;color:#101010}
.home-bits .ct-mail:hover{color:#101010;text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:1px}
.ct-form{scroll-margin-top:100px;background:#101010;color:#F2F1EB;border-radius:12px;padding:32px;display:flex;flex-direction:column;gap:16px}
.ct-form label{display:flex;flex-direction:column;gap:10px;font-family:var(--f-ui);font-size:14px;font-weight:500}
.ct-form input,.ct-form textarea{height:46px;padding:0 14px;background:transparent;color:#F2F1EB;border:1px solid rgba(242,241,235,.2);border-radius:6px;font-family:var(--f-ui);font-size:15px;transition:border-color .15s}
.ct-form textarea{height:auto;min-height:96px;padding:12px 14px;resize:vertical;line-height:1.5}
.home-bits .ct-form input:focus,.home-bits .ct-form textarea:focus{outline:none;border-color:#C8E824}
.ct-form button{height:48px;border:0;border-radius:6px;background:#C8E824;color:#101010;font-family:var(--f-ui);font-size:15px;font-weight:600;cursor:pointer;margin-top:4px}
.ct-form button:hover{background:#F2F1EB}
.ct-form .home-bits :focus-visible,.ct-form button:focus-visible{outline:2px solid #C8E824;outline-offset:2px}
.ct-fine{font-family:var(--f-ui);font-size:12px;color:rgba(242,241,235,.5);margin:0}
.ct .sx-in{position:relative;z-index:1}
.ct-tx{z-index:0;display:block}
.ct-tx-a{left:0;bottom:0}
.ct-tx-b{top:0;left:calc(50% + 70px);transform:translateX(-50%)}
@media (max-width:1100px){.ct-grid{grid-template-columns:1fr;gap:56px}.ct-tx-b{display:none}}
@media (max-width:640px){.ct-tx-a{width:300px;height:72px}}
@media (max-width:900px){.ct-h2{font-size:40px}}
`;

export default function Contacto() {
  return (
    <section id="contacto" data-theme="dia" data-screen-label="Contacto" className="sx ct" data-testid="contacto-section">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {/* Textura de bits solo en zonas vacías: esquina inferior izquierda y el
          hueco entre el título y el formulario (borde superior). */}
      <BitTexture w={600} h={144} ax={0} ay={1} reach={380} seed={11} className="ct-tx ct-tx-a" />
      <BitTexture w={300} h={260} ax={0.5} ay={0} reach={250} seed={23} className="ct-tx ct-tx-b" />
      <Folio n="11" total="11" label="Primera etapa" className="sx-folio" />
      <div className="sx-in ct-grid">
        <div>
          <Kicker>Primera Etapa</Kicker>
          <RevealTitle className="display ct-h2" lines={['Empieza por', 'saber qué', 'automatizar.']} />
          <p className="ct-p">Dos semanas de levantamiento con tu equipo. Al final tienes el mapa de cómo decide hoy tu operación y qué procesos conviene automatizar primero, ordenados por retorno. Es un entregable tuyo, lo contrates o no con nosotros después.</p>
          <div className="ct-datos">
            {DATOS.map(([k, val]) => (
              <div key={k}><span className="mono-label" style={{ color: 'var(--text-3)' }}>{k}</span><b>{val}</b></div>
            ))}
          </div>
          <a href="mailto:hola@swaraya.ai" className="display ct-mail">hola@swaraya.ai</a>
        </div>

        <form id="demo" className="ct-form" onSubmit={(e) => e.preventDefault()} data-testid="contact-form">
          <span className="mono-label" style={{ color: 'rgba(242,241,235,.5)', marginBottom: 4 }}>O déjanos tus datos</span>
          <label>Nombre<input type="text" name="nombre" autoComplete="name" /></label>
          <label>Correo electrónico<input type="email" name="correo" autoComplete="email" /></label>
          <label>Organización<input type="text" name="organizacion" autoComplete="organization" /></label>
          <label>Mensaje<textarea name="mensaje" rows={4} /></label>
          <button type="submit" data-testid="contact-submit">Solicitar diagnóstico</button>
          <p className="ct-fine">Te respondemos en 24 h hábiles. Una persona, no un bot.</p>
        </form>
      </div>
    </section>
  );
}
