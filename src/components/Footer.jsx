'use client';

import Link from 'next/link';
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
          background: 'linear-gradient(in oklab to right, #f3f9d2 0%, #e4f491 38%, #c8e824 78%)',
          color: 'var(--tinta)',
        }}
        data-testid="contact-band"
      >
        {/* Mosaico de tinta (5–20%) solo alrededor del formulario */}
        <HeroMosaic targetRef={contactoRef} variant="contacto" />
        <div className="container-main relative" style={{ zIndex: 1 }}>
          {/* ===== CONTACT SECTION (top) ===== */}
          <div style={{ paddingTop: 96, paddingBottom: 96 }}>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))', gap: 56 }}>
              {/* Left: CTA copy */}
              <div className="flex flex-col" style={{ gap: 20 }}>
                <span
                  data-mosaic-avoid
                  className="self-start inline-flex items-center"
                  style={{
                    gap: 10,
                    fontSize: 11,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'rgba(13, 15, 14, 0.68)',
                    fontWeight: 500,
                  }}
                >
                  <span aria-hidden="true" style={{ width: 5, height: 5, background: 'var(--tinta)' }} />
                  Primera Etapa
                </span>

                <h2
                  data-mosaic-avoid
                  style={{
                    fontFamily: "'Cabinet Grotesk', sans-serif",
                    fontSize: 'clamp(36px, 5vw, 56px)',
                    fontWeight: 500,
                    letterSpacing: '-0.03em',
                    lineHeight: 0.98,
                    color: 'var(--tinta)',
                    maxWidth: '16ch',
                    margin: 0,
                  }}
                >
                  Empieza por saber qué automatizar
                </h2>

                <p
                  data-mosaic-avoid
                  style={{
                    fontSize: 17,
                    lineHeight: 1.5,
                    color: 'rgba(13, 15, 14, 0.68)',
                    maxWidth: '52ch',
                    margin: 0,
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
                  className="group self-start inline-flex items-center gap-2 transition-colors duration-300 hover:!border-[color:var(--tinta)]"
                  style={{
                    fontSize: 18,
                    color: 'var(--tinta)',
                    borderBottom: '1px solid rgba(13, 15, 14, 0.4)',
                  }}
                  data-testid="footer-cta-email"
                  data-mosaic-avoid
                >
                  hola@swaraya.ai
                </a>

                {/* Datos de la oferta — reemplazan SEDE / DISPONIBILIDAD */}
                <div
                  className="flex flex-col"
                  style={{ marginTop: 12, color: 'var(--tinta)', fontFamily: "'Inter', sans-serif" }}
                  data-testid="footer-oferta"
                  data-mosaic-avoid
                >
                  {[
                    ['Duración', '2 semanas'],
                    ['Entregable', 'Mapa de criterio'],
                    ['Compromiso', 'Ninguno de continuar'],
                  ].map(([k, v], i, arr) => (
                    <div
                      key={k}
                      className="flex justify-between"
                      style={{
                        gap: 16,
                        padding: '14px 0',
                        borderTop: '1px solid rgba(13, 15, 14, 0.16)',
                        borderBottom: i === arr.length - 1 ? '1px solid rgba(13, 15, 14, 0.16)' : 0,
                      }}
                    >
                      <span style={{ color: 'rgba(13, 15, 14, 0.68)' }}>{k}</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Form */}
              <div>
                <div
                  className="relative rounded-xl contact-form-panel"
                  style={{
                    padding: 32,
                    background: 'rgba(255, 255, 255, 0.55)',
                    border: '1px solid rgba(13, 15, 14, 0.16)',
                  }}
                  data-mosaic-around
                >
                  <h3
                    style={{
                      fontFamily: 'var(--display)',
                      fontSize: 24,
                      fontWeight: 500,
                      margin: '0 0 20px',
                    }}
                  >
                    O déjanos tus datos
                  </h3>

                <form className="flex flex-col" style={{ gap: 16 }} data-testid="footer-contact-form">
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
                          fontSize: 14,
                          color: 'var(--tinta)',
                          marginBottom: 6,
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
                        fontSize: 14,
                        color: 'var(--tinta)',
                        marginBottom: 6,
                      }}
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      placeholder="¿Qué proceso te gustaría dejar de hacer a mano?"
                      className="contact-input"
                      style={{ resize: 'vertical', lineHeight: 1.45 }}
                      data-testid="footer-input-message"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn self-start inline-flex items-center justify-center"
                    style={{
                      height: 48,
                      padding: '0 20px',
                      fontSize: 16,
                      fontWeight: 500,
                      borderRadius: 8,
                      background: 'var(--tinta)',             /* sólido tinta sobre bloque lima */
                      color: 'var(--blanco)',
                      transition: 'background-color 160ms ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#262826';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'var(--tinta)';
                    }}
                    data-testid="footer-submit-button"
                  >
                    Solicitar diagnóstico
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
          className={`reveal ${bottomVisible ? 'revealed' : ''}`}
          style={{ paddingTop: 64, paddingBottom: 32 }}
        >
          {/* Wordmark del footer — sistema unificado con el navbar.
              Componente canónico <Wordmark /> (mismo tamaño que el header); el píxel siempre es --brote,
              swaraya hereda color del contexto (.invertido → blanco). */}
          {/* Fila flexible: logo + manifiesto (1 1 280px) · columnas (0 1 120px) */}
          <div className="flex flex-wrap" style={{ gap: 40 }} data-testid="footer-fila">
            {/* Logo + manifiesto */}
            <div className="flex flex-col" style={{ flex: '1 1 280px', minWidth: 0, gap: 16 }}>
              <div>
                <Wordmark data-testid="footer-wordmark" />
              </div>
              <h4 style={{ fontSize: 13, fontWeight: 500, color: 'var(--blanco)', margin: 0 }}>
                Manifiesto
              </h4>
              <p className="parrafo-seccion"
                style={{
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: 'var(--blanco-60)',
                  maxWidth: '42ch',
                  margin: 0,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Agencia de Inteligencia Aplicada. Destilamos el criterio de
                tu operación en sistemas que deciden con tu estándar.
              </p>

              {/* SEDE + DISPONIBILIDAD — trasladados aquí desde la banda de contacto */}
              <div
                className="flex flex-wrap"
                style={{ gap: 24, fontSize: 13, color: 'var(--blanco-60)', fontFamily: "'Inter', sans-serif" }}
                data-testid="footer-manifest-meta"
              >
                <div className="flex flex-col">
                  <span style={{ color: 'var(--blanco)' }}>
                    Sede
                  </span>
                  <span>
                    Ciudad de México
                  </span>
                  <span>
                    LatAm + remoto
                  </span>
                </div>
                <div className="flex flex-col">
                  <span style={{ color: 'var(--blanco)' }}>
                    Disponibilidad
                  </span>
                  <span>
                    Lun – Vie · 9:00 – 19:00
                  </span>
                  <span>
                    Respuesta en 24 h hábiles
                  </span>
                </div>
              </div>
            </div>

            {[
              {
                groups: [{
                  title: 'Trabajo',
                  items: [
                    { label: 'Criterio', href: '/#criterio' },
                    { label: 'Agentes',  href: '/#agentes' },
                    { label: 'Método',   href: '/#metodo' },
                    { label: 'Panel',    href: '/#panel' },
                    { label: 'Contacto', href: '/#contacto' },
                  ],
                }],
              },
              {
                groups: [
                  { title: 'Recursos', items: [{ label: 'Blog', href: '/blog' }] },
                  {
                    title: 'Legal',
                    items: [
                      { label: 'Privacidad', href: '/privacidad' },
                      { label: 'Términos', href: '/terminos' },
                      { label: 'Devoluciones', href: '/devoluciones' },
                    ],
                  },
                ],
              },
              {
                groups: [{
                  title: 'Iniciativas',
                  items: initiatives.map((it) => ({ label: `${it.name}.`, href: it.url, external: true })),
                }],
              },
            ].map((col, ci) => (
              <div key={ci} className="flex flex-col" style={{ flex: '0 1 120px', minWidth: 0, gap: 10, fontSize: 14 }} data-testid={ci === 0 ? 'footer-columnas' : undefined}>
                {col.groups.map((g, gi) => (
                  <div key={g.title} className="contents">
                    <h4 style={{ fontSize: 14, fontWeight: 500, color: 'var(--blanco)', margin: gi > 0 ? '14px 0 0' : 0 }}>
                      {g.title}
                    </h4>
                    {g.items.map((item) => (
                      item.external ? (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nav-item transition-colors text-[color:var(--blanco-60)] hover:text-blanco" style={{ fontSize: 14 }}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="nav-item transition-colors text-[color:var(--blanco-60)] hover:text-blanco" style={{ fontSize: 14 }}
                        >
                          {item.label}
                        </Link>
                      )
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Bottom row */}
          <div
            className="flex flex-wrap justify-between"
            style={{
              gap: 12,
              marginTop: 56,
              paddingTop: 20,
              borderTop: '1px solid var(--blanco-14)',
              color: 'var(--blanco-60)',
              fontSize: 12,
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
          min-height: 42px;
          padding: 10px 12px;
          background: rgba(255, 255, 255, 0.55);
          border: 1px solid rgba(13, 15, 14, 0.16);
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
