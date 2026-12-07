'use client';

/**
 * LegalLayout · v10. Contenedor compartido de Privacidad, Términos y
 * Devoluciones. Cabecera noche + grano; secciones numeradas en día
 * (número .display a la izquierda, título y prosa a la derecha).
 */
import Link from 'next/link';
import { Kicker } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';
import SiteShell from '@/components/site/SiteShell';

const CSS = `
.lg-h1{font-size:56px;margin:22px 0 0;max-width:1000px}
.lg-sub{font-size:18px;line-height:1.65;color:var(--text-2);max-width:640px;margin:26px 0 0}
.lg-upd{margin-top:28px;color:var(--text-3)}
.lg-back{margin-bottom:40px}
.lg-list{border-bottom:1px solid var(--line-2)}
.lg-sec{display:grid;grid-template-columns:200px 1fr;gap:40px;padding:44px 0 48px;border-top:1px solid var(--line-2);scroll-margin-top:100px}
.lg-n{font-size:30px;line-height:1;color:var(--text-3);position:sticky;top:108px;align-self:start}
.lg-t{font-size:21px;font-weight:700;line-height:1.35;margin:0 0 18px;max-width:720px}
.prose-legal{max-width:720px;font-size:16px;line-height:1.75;color:var(--text-2)}
.prose-legal p{margin:0}
.prose-legal p + p,.prose-legal p + ul,.prose-legal ul + p{margin-top:1em}
.prose-legal strong{color:var(--text);font-weight:700}
.prose-legal a{color:var(--text);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}
.prose-legal ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:10px}
.prose-legal ul li{position:relative;padding-left:22px}
.prose-legal ul li::before{content:"";position:absolute;left:0;top:.7em;width:7px;height:7px;background:var(--bit)}
.prose-legal .sublabel{display:inline-block;font-family:var(--f-mono);font-size:11px;font-weight:500;letter-spacing:.07em;text-transform:uppercase;color:var(--text);margin:16px 0 10px}
@media (max-width:900px){.lg-h1{font-size:34px}.lg-sec{grid-template-columns:1fr;gap:16px;padding:32px 0 36px}.lg-n{position:static;font-size:24px}}
`;

export default function LegalLayout({
  eyebrow = 'Legal',
  title,
  subtitle,
  lastUpdated = '15 de junio de 2026',
  sections = [],
}) {
  return (
    <SiteShell testId="legal-page">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <section data-theme="noche" className="sx-hd grain" data-screen-label="Legal · cabecera">
        <div className="sx-in" style={{ position: 'relative', zIndex: 2 }}>
          <Link href="/" className="v-back mono-label lg-back" data-testid="back-to-home">
            <span aria-hidden="true">←</span> Volver al inicio
          </Link>
          <div style={{ marginTop: 40 }}><Kicker>{eyebrow}</Kicker></div>
          <RevealTitle as="h1" className="display lg-h1" lines={[title]} />
          {subtitle && <p className="lg-sub">{subtitle}</p>}
          <p className="lg-upd mono-label">Última actualización · {lastUpdated}</p>
        </div>
      </section>

      <div data-theme="dia" className="sx" style={{ paddingTop: 72 }}>
        <div className="sx-in lg-list">
          {sections.map((s, i) => (
            <section
              data-theme="dia"
              key={s.id || i}
              id={s.id}
              className="lg-sec"
              data-testid={`legal-section-${s.number}`}
            >
              <div className="display lg-n">{s.number}</div>
              <div>
                <h2 className="lg-t">{s.title}</h2>
                <div className="prose-legal">{s.body}</div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
