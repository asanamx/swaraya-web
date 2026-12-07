'use client';

/**
 * SiteNav · v10 (01-hero.png / 13-movil.png)
 * 84px, borde inferior var(--line), tema noche. Sticky con fondo var(--bg).
 * Móvil: logo 20px + botón de dos líneas → panel a pantalla completa en carbón.
 */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/brand';
import ThemeToggle from '@/components/site/ThemeToggle';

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
.snav-links{display:flex;gap:34px;align-items:center}
.snav .snav-link{font-family:var(--f-ui);font-size:15px;font-weight:500;color:var(--text-2);transition:color .16s ease}
.snav .snav-link:hover{color:var(--text)}
.snav .btn-signal{display:inline-flex;align-items:center;justify-content:center;height:40px;padding:0 16px;border-radius:var(--r-ctrl);background:var(--signal);color:var(--on-signal);font-family:var(--f-ui);font-size:14px;font-weight:600;transition:background-color var(--t-fast) var(--ease-out),color var(--t-fast) var(--ease-out)}
.snav .btn-signal:focus-visible{outline-color:#101010}
.snav-right{display:flex;align-items:center;gap:16px}
.snav .btn-signal:hover{background:var(--text);color:var(--bg)}
.snav-burger{display:none;width:44px;height:44px;margin-right:-10px;background:none;border:0;cursor:pointer;color:var(--text);align-items:center;justify-content:center}
.snav-logo-m{display:none}
.snav-panel{position:fixed;inset:0;z-index:70;background:var(--bg);color:var(--text);display:flex;flex-direction:column;padding:0 24px 32px}
.snav-panel-top{height:64px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);margin:0 -24px;padding:0 24px}
.snav-panel a.big{font-family:var(--f-display);font-stretch:125%;font-weight:500;letter-spacing:-.02em;font-size:34px;line-height:1.1;color:var(--text);padding:14px 0;border-bottom:1px solid var(--line)}
@media (max-width: 900px){
  .snav-in{height:64px}
  .snav-links,.snav-right{display:none}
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

  return (
    <header className="snav" data-testid="site-nav">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="snav-in">
        <Link href="/" aria-label="swaraya, inicio" style={{ color: 'var(--text)' }}>
          {/* Wordmark de 28 px; en ancho < 140 px (móvil) se usa el monograma. */}
          <span className="snav-logo-d"><Logo height={28} /></span>
          <span className="snav-logo-m"><Logo variant="monograma" height={28} /></span>
        </Link>
        <nav className="snav-links" aria-label="Principal">
          {LINKS.map((l) => <Link key={l.label} href={l.href} className="snav-link">{l.label}</Link>)}
        </nav>
        <div className="snav-right">
          <ThemeToggle />
          <Link href="/#contacto" className="btn-signal snav-cta" data-testid="nav-cta">Agendar diagnóstico</Link>
        </div>
        <button type="button" className="snav-burger" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(true)} data-testid="nav-burger">
          <Burger />
        </button>
      </div>

      {open && (
        <div className="snav-panel" role="dialog" aria-modal="true" aria-label="Menú" data-testid="nav-panel">
          <div className="snav-panel-top">
            <Logo variant="monograma" height={28} />
            <button type="button" className="snav-burger" style={{ display: 'inline-flex' }} aria-label="Cerrar menú" onClick={() => setOpen(false)}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="1.6" /></svg>
            </button>
          </div>
          <nav className="flex flex-col" style={{ marginTop: 24 }} aria-label="Principal">
            {LINKS.map((l) => <Link key={l.label} href={l.href} className="big" onClick={() => setOpen(false)}>{l.label}</Link>)}
          </nav>
          <div style={{ marginTop: 28 }}><ThemeToggle /></div>
          <Link href="/#contacto" className="btn-signal" style={{ marginTop: 'auto', height: 46, width: '100%' }} onClick={() => setOpen(false)}>
            Agendar diagnóstico
          </Link>
        </div>
      )}
    </header>
  );
}
