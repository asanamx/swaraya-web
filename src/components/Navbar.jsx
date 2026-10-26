'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { colors, indigoFor, borders } from '../lib/tokens';
import Wordmark from './Wordmark';

export const Navbar = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  // Icon is fixed — no scroll morph. Solo necesitamos scrollY para el blur del navbar.
  const isScrolled = scrollY > 80;

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMobileMenuOpen) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  // Menú one-pager: secciones del home + Blog (destino separado, con gap
  // mayor porque no es una sección de la portada).
  const navLinks = [
    { name: 'Criterio', href: '#criterio' },
    { name: 'Agentes',  href: '#agentes' },
    { name: 'Método',   href: '#metodo' },
    { name: 'Panel',    href: '#panel' },
    { name: 'Contacto', href: '#contacto' },
    { name: 'Blog',     href: '/blog', isRoute: true, separated: true },
  ];

  const scrollToSection = (href) => {
    if (href.startsWith('#')) {
      if (!isHomePage) {
        window.location.href = '/' + href;
        return;
      }
      const element = document.querySelector(href);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  // En la home tenemos un hero OSCURO (mismo tono que el footer). Detectamos
  // si ya pasamos el alto del hero para invertir el navbar de "transparente
  // sobre oscuro" a "cream sobre secciones claras".
  // En el resto de páginas (blog, legal) el hero es claro y aplica la lógica
  // tradicional desde el inicio.
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!isHomePage) {
      setPastHero(true); // forzamos modo "claro" para páginas con hero claro
      return;
    }
    const update = () => {
      const heroH = window.innerHeight; // hero es min-h-screen
      setPastHero(window.scrollY > heroH - 80);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [isHomePage]);

  // En home, dos estados visuales:
  //   - !pastHero (sobre hero oscuro): nav transparente + texto cream
  //   - pastHero (sobre secciones cream): nav cream con blur + texto sumi
  // En otras páginas siempre estado "claro".
  // v3.1: el hero ahora es blanco → el menú siempre va en modo claro.
  const onDarkHero = false;

  // ─────────────────────────────────────────────────────────────────
  // Colores theme-aware — sistema dual aplicado vía tokens.
  // Sobre hero oscuro usa los tokens "on dark"; sobre cream los "on cream".
  // El indigo correcto se resuelve con `indigoFor(surface)`.
  // ─────────────────────────────────────────────────────────────────
  const surface = onDarkHero ? 'dark' : 'cream';
  const indigoAccent = indigoFor(surface);                    // dot del logo, hover de links
  const ctaIndigo = colors.indigo.onDark;                     // CTA siempre brillante (el botón tiene texto cream)
  const ctaIndigoHover = colors.indigo.onDarkHover;

  const navTextColor = isMobileMenuOpen
    ? colors.textOnDark.primary
    : onDarkHero
      ? colors.textOnDark.primary    // cream sobre hero oscuro
      : colors.text.primary;         // sumi sobre cream

  const navMutedColor = isMobileMenuOpen
    ? 'var(--blanco-60)'
    : onDarkHero
      ? 'var(--blanco-60)'             // blanco al 60% sobre oscuro
      : 'var(--tinta)';                // enlaces en tinta sobre blanco

  const navHoverColor = 'var(--tinta-60)';

  // Background del navbar — cuatro estados posibles:
  //   1. Mobile menu abierto → dark sólido
  //   2. Sobre hero oscuro → transparente (el hero ya es oscuro)
  //   3. Sobre cream + scrolleado → cream con blur
  //   4. Sobre cream + en top → transparente
  const navBgStyle = isMobileMenuOpen
    ? { background: colors.dark.base }
    : onDarkHero
      ? { background: 'transparent' }
      : isScrolled
        ? {
            background: 'rgba(255, 255, 255,0.92)',
            backdropFilter: 'blur(18px) saturate(140%)',
            WebkitBackdropFilter: 'blur(18px) saturate(140%)',
            borderBottom: `1px solid ${borders.onCream.soft}`,
          }
        : { background: 'transparent' };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 ${
        isMobileMenuOpen ? 'h-screen' : ''
      } ${
        /* v3.1: sobre fondo oscuro el nav redefine --texto (blanco) para que
           el foco único (outline 2px var(--texto)) sea visible. El fondo
           lo sigue fijando el style inline. */
        onDarkHero || isMobileMenuOpen ? 'invertido' : ''
      }`}
      style={{
        ...navBgStyle,
        // Crossfade cinematográfico — easing premium, duración cómoda al ojo.
        // Aplicado explícitamente a las propiedades que cambian para evitar
        // jank en navegadores que no transicionan correctamente `transition-all`.
        transitionProperty:
          'background-color, background, backdrop-filter, -webkit-backdrop-filter, border-color',
        transitionDuration: '420ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      data-testid="navbar"
    >
      {/* Acento superior — siempre en el DOM, opacity-fade para crossfade suave */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(200, 232, 36, 0.35) 50%, transparent 100%)',
          opacity: !onDarkHero && isScrolled && !isMobileMenuOpen ? 1 : 0,
          transition: 'opacity 420ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      <div className="container-main relative">
        <div className="flex items-center justify-between h-[60px] lg:h-[72px]">
          {/* Logo: wordmark "swaraya" + píxel (canónico) */}
          <Link
            href="/"
            className="wordmark-link relative z-50 inline-flex items-center h-full"
            data-testid="navbar-logo"
            aria-label="swaraya"
            style={{
              transition: 'color 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              color: isMobileMenuOpen ? 'var(--blanco)' : navTextColor,
              minHeight: 44,
              paddingRight: 6, /* espacio libre óptico */
            }}
          >
            <Wordmark />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-9 xl:gap-10" data-mosaic-avoid>
            {navLinks.map((link, idx) => (
              <div key={link.name} className="flex items-center">
                {/* Separador visual antes de Blog: destino distinto (no
                    es una sección de la portada). */}
                {link.separated ? (
                  <span
                    aria-hidden="true"
                    className="hidden lg:inline-block mr-9 xl:mr-10"
                    style={{
                      width: 1,
                      height: 14,
                      background: navMutedColor,
                      opacity: 0.35,
                    }}
                  />
                ) : null}
                {link.isRoute ? (
                  <Link
                    href={link.href}
                    className="btn nav-item inline-flex items-center"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 15,
                      fontWeight: 500,
                      letterSpacing: '0.005em',
                      color: 'var(--tinta)',
                      background: 'var(--blanco)',
                      border: '1px solid var(--grafito)',
                      borderRadius: 'var(--r-md)',
                      padding: '7px 16px',
                      transition: 'border-color 240ms ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--tinta)')}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--grafito)')}
                    data-testid={`nav-link-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="link-hover"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 15,
                      fontWeight: 400,
                      letterSpacing: '0.005em',
                      color: navMutedColor,
                      transition: 'color 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = navHoverColor)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = navMutedColor)}
                    data-testid={`nav-link-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Sin CTA en navbar desktop — el link "Contacto" del nav es
              suficiente. Evita duplicación con el CTA del Hero y con la banda
              de contacto amarilla del footer. El CTA "Iniciar Diálogo" sigue
              disponible en el mobile menu (dentro del overlay hamburger). */}

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden relative z-50 flex items-center justify-center"
            style={{ color: isMobileMenuOpen ? 'var(--blanco)' : navTextColor, width: 44, height: 44 }}
            data-testid="mobile-menu-toggle"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-6 pb-12 flex flex-col" data-testid="mobile-menu">
            {navLinks.map((link, idx) => (
              link.isRoute ? (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="nav-item py-4 text-[1.65rem] text-blanco"
                  style={{
                    fontFamily: "'Cabinet Grotesk', sans-serif",
                    fontWeight: 500,
                    letterSpacing: '-0.025em',
                    lineHeight: 1.1,
                    borderBottom: '1px solid var(--blanco-14)',
                  }}
                >
                  {link.name}
                </Link>
              ) : (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="py-4 text-left text-[1.65rem] text-blanco w-full"
                  style={{
                    fontFamily: "'Cabinet Grotesk', sans-serif",
                    fontWeight: 500,
                    letterSpacing: '-0.025em',
                    lineHeight: 1.1,
                    borderBottom: '1px solid var(--blanco-14)',
                  }}
                >
                  {link.name}
                </button>
              )
            ))}
            <button
              onClick={() => scrollToSection('#contacto')}
              className="btn mt-10 inline-flex items-center justify-center text-sm font-medium tracking-wide rounded-md self-start"
              style={{
                background: colors.indigo.onDark,
                color: 'var(--sobre-brote)',
                padding: '14px 26px',
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Iniciar Diálogo →
            </button>
            <div
              className="mt-12 pt-6 flex flex-col gap-2"
              style={{
                borderTop: `1px solid ${borders.onDark.soft}`,
                color: 'var(--blanco-60)',
              }}
            >
              <span
                className="text-xs"
                style={{
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--blanco-60)',
                }}
              >
                hola@swaraya.ai
              </span>
              <span
                className="text-xs"
                style={{
                  letterSpacing: '0.04em',
                  color: 'var(--blanco-60)',
                }}
              >
                Ciudad de México · LatAm + remoto
              </span>
              <span
                className="text-xs"
                style={{
                  letterSpacing: '0.04em',
                  color: 'var(--blanco-60)',
                }}
              >
                Respuesta en 24 h hábiles
              </span>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
