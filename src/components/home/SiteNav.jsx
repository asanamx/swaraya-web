'use client';

/**
 * SiteNav · v10 (01-hero.png / 13-movil.png)
 * 84px, borde inferior var(--line), tema noche. Sticky con fondo var(--bg).
 * Móvil: logo 20px + botón de dos líneas → panel a pantalla completa en carbón.
 */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/brand';

const LINKS = [
  { label: 'Criterio', href: '/#criterio' },
  { label: 'Agentes', href: '/#agentes' },
  { label: 'Método', href: '/#metodo' },
  { label: 'Panel', href: '/#panel' },
  { label: 'Blog', href: '/blog' },
];

const CSS = `
.snav{position:sticky;top:0;z-index:60;background:var(--bg);color:var(--text);border-bottom:1px solid var(--line)}
.snav-in{height:84px;width:min(1280px,calc(100% - 48px));margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:24px}
.snav-links{display:flex;gap:34px;align-items:center;margin-left:auto;margin-right:16px}
.snav .snav-link{font-family:var(--f-ui);font-size:15px;font-weight:500;color:var(--text-2);transition:color .16s ease}
.snav .snav-link:hover{color:var(--text)}
.snav .btn-signal{display:inline-flex;align-items:center;justify-content:center;height:42px;padding:0 17px;border-radius:6px;background:var(--signal);color:var(--on-signal);font-family:var(--f-ui);font-size:15px;font-weight:600;transition:filter .16s ease}
.snav .btn-signal:hover{background:var(--text);color:var(--bg)}
.snav-burger{display:none;width:44px;height:44px;margin-right:-10px;background:none;border:0;cursor:pointer;color:var(--text);align-items:center;justify-content:center}
.snav-logo-m{display:none}
.snav-prog{position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--signal);transform-origin:left;transform:scaleX(0);pointer-events:none;display:none}
@media (min-width:761px){.snav-prog{display:block}}
.snav-panel{position:fixed;inset:0;z-index:70;background:#101010;color:#F2F1EB;display:flex;flex-direction:column;padding:0 24px 32px}
.snav-panel-top{height:64px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(242,241,235,.10);margin:0 -24px;padding:0 24px}
.snav-panel a.big{font-family:var(--f-display);font-stretch:125%;font-weight:500;letter-spacing:-.025em;font-size:34px;line-height:1.1;color:#F2F1EB;padding:14px 0;border-bottom:1px solid rgba(242,241,235,.10)}
@media (max-width: 900px){
  .snav-in{height:64px}
  .snav-links,.snav .snav-cta{display:none}
  .snav-burger{display:inline-flex}
  .snav-logo-d{display:none}
  .snav-logo-m{display:block}
}
`;

const Burger = () => (
  <svg width="22" height="10" viewBox="0 0 22 10" aria-hidden="true"><rect y="0" width="22" height="1.6" fill="currentColor" /><rect y="8.4" width="22" height="1.6" fill="currentColor" /></svg>
);

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  // Barra de avance de lectura (1 px lima bajo el menú; solo ≥761 px).
  useEffect(() => {
    const bar = document.querySelector('.snav-prog');
    if (!bar) return undefined;
    let raf = 0;
    const upd = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <header className="snav" data-theme="noche" data-testid="site-nav">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="snav-in">
        <Link href="/" aria-label="swaraya, inicio" style={{ color: 'var(--text)' }}>
          <span className="snav-logo-d"><Logo height={36} snap /></span>
          <span className="snav-logo-m"><Logo height={24} /></span>
        </Link>
        <nav className="snav-links" aria-label="Principal">
          {LINKS.map((l) => <Link key={l.label} href={l.href} className="snav-link">{l.label}</Link>)}
        </nav>
        <Link href="/#contacto" className="btn-signal snav-cta fx-wipe" style={{ "--wipe": "var(--text)" }} data-testid="nav-cta">Agendar diagnóstico</Link>
        <span className="snav-prog" aria-hidden="true" data-testid="nav-progress" />
        <button type="button" className="snav-burger" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(true)} data-testid="nav-burger">
          <Burger />
        </button>
      </div>

      {open && (
        <div className="snav-panel" role="dialog" aria-modal="true" aria-label="Menú" data-testid="nav-panel">
          <div className="snav-panel-top">
            <Logo height={24} style={{ "--bit": "#C8E824" }} />
            <button type="button" className="snav-burger" style={{ display: 'inline-flex', color: '#F2F1EB' }} aria-label="Cerrar menú" onClick={() => setOpen(false)}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="1.6" /></svg>
            </button>
          </div>
          <nav className="flex flex-col" style={{ marginTop: 24 }} aria-label="Principal">
            {LINKS.map((l) => <Link key={l.label} href={l.href} className="big" onClick={() => setOpen(false)}>{l.label}</Link>)}
          </nav>
          <Link href="/#contacto" className="btn-signal" style={{ marginTop: 'auto', height: 50, width: '100%', background: '#C8E824', color: '#101010' }} onClick={() => setOpen(false)}>
            Agendar diagnóstico
          </Link>
        </div>
      )}
    </header>
  );
}
