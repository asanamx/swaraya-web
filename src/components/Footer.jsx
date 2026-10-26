'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import { colors } from '../lib/tokens';
import { initiatives } from '@/data/initiatives';
import Wordmark from './Wordmark';
import { useRef } from 'react';
import HeroMosaic from './HeroMosaic';

export const Footer = () => {
  const [topRef, topVisible] = useScrollReveal({ threshold: 0.15 });
  const [bottomRef, bottomVisible] = useScrollReveal({ threshold: 0.2 });
  const year = new Date().getFullYear();
  const contactoRef = useRef(null);

  return (
    <footer
      ref={topRef}
      className={`reveal ${topVisible ? 'revealed' : ''}`}
      data-testid="footer"
    >
      {/* ═══════════════════════════════════════════════════════
          BANDA CONTACTO · full-girasol · única superficie amarilla
          del sitio (§6.3). Máximo impacto sin ruido.
          ═══════════════════════════════════════════════════════ */}
      <section
        id="contacto"
        ref={contactoRef}
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(in oklab to bottom, #fcfdf9 0%, #f1f8d6 100%)',
          color: 'var(--tinta)',
        }}
        data-testid="contact-band"
      >
        {/* Mosaico de tinta (5–20%) solo alrededor del formulario */}
        <HeroMosaic targetRef={contactoRef} variant="contacto" />
        <div className="container-main relative" style={{ zIndex: 1 }}>
          {/* ===== CONTACT SECTION (top) ===== */}
          <div className="pt-20 md:pt-28 lg:pt-32 pb-16 md:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Left: CTA copy */}
              <div className="lg:col-span-7">
                <span
                  data-mosaic-avoid
                  style={{
                    fontSize: '0.6875rem',
                    letterSpacing: '0.32em',
                    textTransform: 'uppercase',
                    color: 'var(--tinta-60)',
                    fontWeight: 500,
                    display: 'inline-block',
                    marginBottom: '1.5rem',
                  }}
                >
                  Primera Etapa
                </span>

                <h2
                  data-mosaic-avoid
                  style={{
                    fontFamily: "'Cabinet Grotesk', sans-serif",
                    fontSize: 'clamp(2rem, 4vw, 3.25rem)',
                    fontWeight: 500,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.05,
                    color: 'var(--tinta)',
                    maxWidth: '20ch',
                    marginBottom: '1.75rem',
                  }}
                >
                  Empieza por saber{' '}
                  <span style={{ color: 'var(--tinta-60)' }}>qué automatizar</span>
                </h2>

                <p
                  data-mosaic-avoid
                  style={{
                    fontSize: '1rem',
                    lineHeight: 1.65,
                    color: 'var(--tinta)',
                    maxWidth: '52ch',
                    marginBottom: '2.5rem',
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  Dos semanas de levantamiento con tu equipo. Al final tienes
                  el mapa de cómo decide hoy tu operación y qué procesos
                  conviene automatizar primero, ordenados por retorno. Es un
                  entregable tuyo, lo contrates o no con nosotros después.
                </p>

                <a
                  href="mailto:hola@swaraya.ai"
                  className="group inline-flex items-center gap-3 transition-all duration-300"
                  style={{
                    fontFamily: "'Cabinet Grotesk', sans-serif",
                    fontSize: '1.125rem',
                    fontWeight: 500,
                    letterSpacing: '-0.015em',
                    color: 'var(--tinta)',
                    borderBottom: '1px solid var(--tinta)',
                    paddingBottom: '0.5rem',
                  }}
                  data-testid="footer-cta-email"
                  data-mosaic-avoid
                >
                  hola@swaraya.ai
                  <ArrowRight
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                    size={18}
                  />
                </a>

                {/* Datos de la oferta — reemplazan SEDE / DISPONIBILIDAD */}
                <div
                  className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-3 text-sm"
                  style={{ color: 'var(--tinta)', fontFamily: "'Inter', sans-serif" }}
                  data-testid="footer-oferta"
                  data-mosaic-avoid
                >
                  <div className="flex flex-col gap-1">
                    <span style={{ fontSize: '0.6875rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--tinta-60)', fontWeight: 500 }}>
                      Duración
                    </span>
                    <span>2 semanas</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span style={{ fontSize: '0.6875rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--tinta-60)', fontWeight: 500 }}>
                      Entregable
                    </span>
                    <span>Mapa de criterio</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span style={{ fontSize: '0.6875rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--tinta-60)', fontWeight: 500 }}>
                      Compromiso
                    </span>
                    <span>Ninguno de continuar</span>
                  </div>
                </div>
              </div>

              {/* Right: Form */}
              <div className="lg:col-span-5">
                <div
                  className="relative p-7 md:p-8 rounded-xl contact-form-panel"
                  style={{
                    background: 'var(--blanco)',
                    border: '1.5px solid var(--tinta)',
                  }}
                  data-mosaic-around
                >
                  <h3
                    style={{
                      fontSize: '0.6875rem',
                      letterSpacing: '0.24em',
                      textTransform: 'uppercase',
                      color: 'var(--tinta-60)',
                      fontWeight: 500,
                      marginBottom: '1.75rem',
                    }}
                  >
                    O déjanos tus datos
                  </h3>

                <form className="space-y-5" data-testid="footer-contact-form">
                  {[
                    { id: 'name',         label: 'Nombre',           type: 'text',  placeholder: 'Tu nombre' },
                    { id: 'email',        label: 'Correo electrónico', type: 'email', placeholder: 'tu@correo.com' },
                    { id: 'organization', label: 'Organización',     type: 'text',  placeholder: 'Tu organización' },
                  ].map((field) => (
                    <div key={field.id}>
                      <label
                        htmlFor={field.id}
                        style={{
                          display: 'block',
                          fontSize: '0.6875rem',
                          letterSpacing: '0.18em',
                          textTransform: 'uppercase',
                          color: 'var(--tinta-60)',
                          fontWeight: 500,
                          marginBottom: 8,
                        }}
                      >
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        id={field.id}
                        name={field.id}
                        placeholder={field.placeholder}
                        className="contact-input"
                        data-testid={`footer-input-${field.id}`}
                      />
                    </div>
                  ))}

                  <div>
                    <label
                      htmlFor="message"
                      style={{
                        display: 'block',
                        fontSize: '0.6875rem',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'var(--tinta-60)',
                        fontWeight: 500,
                        marginBottom: 8,
                      }}
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="3"
                      placeholder="¿Qué proceso te gustaría dejar de hacer a mano?"
                      className="contact-input resize-none"
                      data-testid="footer-input-message"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn w-full mt-2 h-[42px] lg:h-[51px] px-6 rounded-md text-[0.8125rem] font-medium tracking-[-0.005em] transition-all duration-300 group inline-flex items-center justify-center gap-2"
                    style={{
                      background: 'var(--brote)',             /* único lima de la sección */
                      color: 'var(--sobre-brote)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--brote-alto)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'var(--brote)';
                    }}
                    data-testid="footer-submit-button"
                  >
                    Solicitar diagnóstico
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          BANDA FOOTER · carbón profundo · nav + copyright
          ═══════════════════════════════════════════════════════ */}
      <div
        className="relative invertido"
        style={{ background: '#141414' }}
      >

        <div className="container-main relative">

        {/* ===== DIVIDER + WORDMARK + NAV ===== */}
        <div
          ref={bottomRef}
          className={`pt-16 md:pt-20 pb-12 reveal ${bottomVisible ? 'revealed' : ''}`}
        >
          {/* Wordmark del footer — sistema unificado con el navbar.
              Componente canónico <Wordmark /> (mismo tamaño que el header); el píxel siempre es --brote,
              swaraya hereda color del contexto (.invertido → blanco). */}
          {/* Fila flexible: logo + manifiesto (1 1 280px) · columnas (0 1 120px) */}
          <div className="flex flex-wrap" style={{ gap: 40 }} data-testid="footer-fila">
            {/* Logo + manifiesto */}
            <div style={{ flex: '1 1 280px', minWidth: 0 }}>
              <div className="mb-10">
                <Wordmark data-testid="footer-wordmark" />
              </div>
              <h4
                style={{
                  fontSize: '0.6875rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--blanco-60)',
                  fontWeight: 500,
                  marginBottom: 20,
                }}
              >
                Manifiesto
              </h4>
              <p className="parrafo-seccion"
                style={{
                  fontSize: '0.875rem',
                  lineHeight: 1.6,
                  color: 'var(--blanco-60)',
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Agencia de Inteligencia Aplicada. Destilamos el criterio de
                tu operación en sistemas que deciden con tu estándar.
              </p>

              {/* SEDE + DISPONIBILIDAD — trasladados aquí desde la banda de contacto */}
              <div
                className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 max-w-md"
                style={{ fontFamily: "'Inter', sans-serif" }}
                data-testid="footer-manifest-meta"
              >
                <div className="flex flex-col gap-1">
                  <span
                    style={{
                      fontSize: '0.6875rem',
                      letterSpacing: '0.24em',
                      textTransform: 'uppercase',
                      color: 'var(--blanco-60)',
                      fontWeight: 500,
                    }}
                  >
                    Sede
                  </span>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--blanco-60)' }}>
                    Ciudad de México
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--blanco-60)' }}>
                    LatAm + remoto
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span
                    style={{
                      fontSize: '0.6875rem',
                      letterSpacing: '0.24em',
                      textTransform: 'uppercase',
                      color: 'var(--blanco-60)',
                      fontWeight: 500,
                    }}
                  >
                    Disponibilidad
                  </span>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--blanco-60)' }}>
                    Lun – Vie · 9:00 – 19:00
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--blanco-60)' }}>
                    Respuesta en 24 h hábiles
                  </span>
                </div>
              </div>
            </div>

            <div className="flex" style={{ gap: 40, flex: '0 0 440px', maxWidth: '100%', minWidth: 0 }} data-testid="footer-columnas">
            {[
              {
                title: 'Trabajo',
                items: [
                  { label: 'Criterio', href: '/#criterio' },
                  { label: 'Agentes',  href: '/#agentes' },
                  { label: 'Método',   href: '/#metodo' },
                  { label: 'Panel',    href: '/#panel' },
                  { label: 'Contacto', href: '/#contacto' },
                ],
              },
              {
                title: 'Recursos',
                items: [
                  { label: 'Blog', href: '/blog' },
                ],
              },
              {
                title: 'Legal',
                items: [
                  { label: 'Privacidad', href: '/privacidad' },
                  { label: 'Términos', href: '/terminos' },
                  { label: 'Devoluciones', href: '/devoluciones' },
                ],
              },
            ].map((col) => (
              <div key={col.title} style={{ flex: '0 1 120px', minWidth: 0 }}>
                <h4
                  style={{
                    fontSize: '0.6875rem',
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: 'var(--blanco-60)',
                    fontWeight: 500,
                    marginBottom: 20,
                  }}
                >
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-3">
                  {col.items && col.items.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nav-item text-sm transition-colors text-[color:var(--blanco-60)] hover:text-blanco"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="nav-item text-sm transition-colors text-[color:var(--blanco-60)] hover:text-blanco"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            </div>
          </div>

          {/* Iniciativas — franja horizontal, autopoblada desde
              /src/data/initiatives.js. Añadir una entrada al array
              se refleja aquí automáticamente. */}
          {initiatives.length > 0 && (
            <div
              className="mt-12 md:mt-14 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
              style={{ borderTop: '1px solid var(--blanco-14)' }}
            >
              <h4
                style={{
                  fontSize: '0.6875rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--blanco-60)',
                  fontWeight: 500,
                }}
              >
                Iniciativas
              </h4>
              <ul className="flex flex-wrap items-center gap-x-12 md:gap-x-14 gap-y-5">
                {initiatives.map((it) => (
                  <li key={it.id} className="flex items-center">
                    <a
                      href={it.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-item initiative-logo inline-flex items-center"
                      aria-label={`Visitar ${it.name}`}
                    >
                      {it.logo ? (
                        <img
                          src={it.logo}
                          alt={it.logoAlt || it.name}
                          style={{
                            height: `${it.footerHeightPx ?? 20}px`,
                            width: 'auto',
                            display: 'block',
                          }}
                        />
                      ) : (
                        <span
                          className="initiative-wordmark"
                          style={{
                            fontFamily: "'Cabinet Grotesk', sans-serif",
                            fontWeight: 500,
                            fontSize: '20px',
                            lineHeight: 1,
                            letterSpacing: '-0.02em',
                            color: 'var(--blanco)',
                            textTransform: 'lowercase',
                            display: 'inline-block',
                          }}
                        >
                          {it.name}
                          <span aria-hidden="true" style={{ display: 'inline-block', width: '0.22em', height: '0.22em', marginLeft: '0.05em', background: 'var(--blanco-60)' }} />
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Bottom row */}
          <div
            className="mt-10 pt-6 flex flex-col md:flex-row justify-between gap-4 text-xs"
            style={{
              borderTop: '1px solid var(--blanco-14)',
              color: 'var(--blanco-60)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            <span>© {year} swaraya, S. de R. L. de C. V.</span>
            <span>Agencia de Inteligencia Aplicada</span>
          </div>
        </div>
      </div>
      </div>

      {/* Local input styles */}
      <style jsx>{`
        /* Inputs dentro de la tarjeta blanca del formulario.
           Foco heredado del :focus-visible global (outline 2px texto). */
        .contact-input {
          width: 100%;
          min-height: 44px;
          padding: 12px 14px;
          background: var(--blanco);
          border: 1px solid var(--grafito);
          border-radius: var(--r-md);
          color: var(--tinta);
          font-family: 'Inter', sans-serif;
          font-size: 0.9375rem;
          line-height: 1.4;
          transition: border-color 0.25s ease;
        }
        .contact-input::placeholder {
          color: var(--tinta-60);
        }
        .contact-input:hover {
          border-color: var(--tinta-60);
        }
        .contact-input:focus-visible {
          border-color: var(--tinta);
        }

        /* Inputs sobre footer oscuro (por si algún día se usan).
           Foco heredado del :focus-visible global. */
        .footer-input {
          width: 100%;
          min-height: 44px;
          padding: 12px 14px;
          background: rgba(255, 255, 255,0.04);
          border: 1px solid var(--blanco-14);
          border-radius: var(--r-md);
          color: var(--blanco);
          font-family: 'Inter', sans-serif;
          font-size: 0.9375rem;
          line-height: 1.4;
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .footer-input::placeholder {
          color: var(--blanco-60);
        }
        .footer-input:focus-visible {
          border-color: var(--blanco);
          background: rgba(255, 255, 255,0.06);
        }

        /* Iniciativas — homologación de estados idle/hover
           Los logos originales conviven con tratamientos gráficos muy
           distintos (wordmark blanco vs icono cuadrado a color). Para que
           el "logo strip" respire con coherencia:
           · Idle  → escala de grises + opacidad reducida (todos iguales)
           · Hover → color de marca original + opacidad plena
           El foco visible lo aporta la regla global :focus-visible. */
        .initiative-logo {
          filter: grayscale(1);
          opacity: 0.6;
          transition: filter 0.3s ease, opacity 0.3s ease, transform 0.3s ease;
        }
        .initiative-logo:hover,
        .initiative-logo:focus-visible {
          filter: grayscale(0);
          opacity: 1;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
