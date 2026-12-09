'use client';

/**
 * Hero · v10 (01-hero.png / 13-movil.png) · tema noche + grano.
 * Movimiento: líneas del H1 escalonadas (60ms, 12px, 500ms) → subrayado
 * (dashoffset 700ms) · bits en orden fijo (15ms/bit, lima al final) ·
 * disparado por useReveal (único hook de entradas del sitio) ·
 * consola sube 40px + parallax máx. 8%. Todo se apaga con reduced-motion.
 */
import { useEffect, useRef, useState } from 'react';
import { Bit, Underline } from '@/components/brand';
import { seeded } from '@/components/brand/seed';
import useReveal from '@/hooks/useReveal';
import CampoBits, { llegada } from './CampoBits';
import Bitacora from './Bitacora';
import Cota from '@/components/brand/Cota';

const CONSOLA = 'https://customer-assets-jai6qajn.emergentagent.net/job_nextjs-swaraya/artifacts/4a02af3c756a5423_consola-resumen.webp';

// Campo 8×6: 0 vacío · 1 tinta · 2 lima (19 de tinta, uno lima).
const CAMPO = [
  [0, 0, 1, 0, 0, 1, 0, 0],
  [0, 1, 1, 0, 0, 1, 1, 0],
  [0, 1, 1, 0, 0, 2, 1, 0],
  [0, 1, 1, 0, 0, 1, 1, 0],
  [0, 1, 1, 0, 0, 1, 1, 0],
  [0, 1, 0, 0, 0, 1, 0, 0],
];

// Orden de encendido fijo (semilla), con el lima al final.
const ORDEN = (() => {
  const on = [];
  CAMPO.forEach((r, y) => r.forEach((v, x) => { if (v === 1) on.push(y * 8 + x); }));
  const rnd = seeded(41);
  for (let i = on.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [on[i], on[j]] = [on[j], on[i]]; }
  const rank = {};
  on.forEach((id, k) => { rank[id] = k; });
  CAMPO.forEach((r, y) => r.forEach((v, x) => { if (v === 2) rank[y * 8 + x] = on.length; }));
  return rank;
})();

const CSS = `
.hx{position:relative;overflow:hidden;height:1300px}
.hx-in{position:relative;z-index:2;width:min(1280px,calc(100% - 48px));margin:0 auto;padding-top:96px}
.hx-kick{display:flex;align-items:center;gap:28px}
.hx-kick span{color:var(--text-3)}
.hx-h1{font-size:90px;margin:28px 0 0;color:var(--text)}
.hx-line{display:block}
.hx-crit{position:relative;display:inline-block}
.hx-u{position:absolute;left:0;bottom:-6px}
.hx-row{display:flex;gap:80px;align-items:flex-start;margin-top:56px}
.hx-lead{max-width:560px;font-family:var(--f-ui);font-size:19px;line-height:1.6;color:var(--text-2);margin:0}
.hx-btns{display:flex;gap:12px;flex-wrap:wrap}
.hx-b{display:inline-flex;align-items:center;justify-content:center;height:50px;padding:0 22px;border-radius:6px;font-family:var(--f-ui);font-size:16px;font-weight:600;transition:background-color .16s ease,color .16s ease}
.hx .hx-b1{background:var(--signal);color:var(--on-signal)}
.hx .hx-b1:hover{background:var(--text);color:var(--bg)}
.hx .hx-b2{border:1px solid var(--line-2);color:var(--text)}
.hx .hx-b2:hover{background:var(--surface);color:var(--text)}
.hx-live{display:flex;align-items:center;gap:10px;margin-top:22px;color:var(--text-3)}
.hx-aside{position:absolute;top:96px;right:0;z-index:2;display:flex;flex-direction:column;align-items:flex-end;gap:18px}
.hx-grid{display:grid;grid-template-columns:repeat(8,12px);gap:6px}
.hx-cell{width:12px;height:12px;box-sizing:border-box;border:1.5px solid var(--line-2)}
.hx-cell[data-v="1"]{background:var(--text);border-color:var(--text)}
.hx-cell[data-v="2"]{background:var(--bit);border-color:var(--bit)}
.hx-foot{display:flex;justify-content:space-between;margin-top:96px;color:var(--text-3)}
.hx-cota{margin-top:36px}
.hx-shot{margin-top:14px;width:100%;border:1px solid var(--line-2);border-radius:12px;overflow:hidden;will-change:transform}
.hx-shot img{display:block;width:100%;height:auto}
.hx-m{display:none}
/* movimiento */
.hx-anim .hx-line{opacity:0;transform:translateY(12px)}
.hx-anim.hx-go .hx-line{opacity:1;transform:none;transition:opacity .6s var(--ease-in),transform .6s var(--ease-in)}
.hx-anim .hx-upath{stroke-dasharray:1;stroke-dashoffset:1}
.hx-anim.hx-go .hx-upath{stroke-dashoffset:0;transition:stroke-dashoffset .7s var(--ease-stroke) .68s}
.hx-anim .hx-cell[data-v="1"],.hx-anim .hx-cell[data-v="2"]{background:transparent;border-color:var(--line-2)}
.hx-anim.hx-go .hx-cell[data-v="1"]{background:var(--text);border-color:var(--text);transition:background-color .12s,border-color .12s}
.hx-anim.hx-go .hx-cell[data-v="2"]{background:var(--bit);border-color:var(--bit);transition:background-color .12s,border-color .12s}
.hx-anim .hx-shot{opacity:0;transform:translateY(40px)}
.hx-anim.hx-go .hx-shot{opacity:1;transform:translateY(var(--px,0px));transition:opacity .8s var(--ease-in) .3s,transform .8s var(--ease-in) .3s}
.hx-anim.hx-go.hx-done .hx-shot{transition:none}
@keyframes hx-pa{0%{opacity:1}50%{opacity:.25}100%{opacity:1}}
@keyframes hx-pb{0%{opacity:1}50%{opacity:.25}100%{opacity:1}}
@keyframes hx-va{0%,100%{background:var(--bit);border-color:var(--bit)}}
@keyframes hx-vb{0%,100%{background:var(--bit);border-color:var(--bit)}}
@keyframes hx-oa{0%,100%{background:transparent;border-color:var(--line-2)}}
@keyframes hx-ob{0%,100%{background:transparent;border-color:var(--line-2)}}
@media (prefers-reduced-motion:reduce){.hx-cell{animation:none !important}}
@media (max-width:1100px){.hx-h1{font-size:70px}.hx-row{gap:48px}}
.hx-top{position:relative}
@media (max-width:900px){
  .hx{height:auto;min-height:calc(100svh - 64px)}
  .hx-in{padding-top:48px;padding-bottom:36px}
  .hx-d{display:none !important}
  .hx-m{display:block}
  .hx-in{width:calc(100% - 44px)}
  .hx-h1{font-size:min(40px,10.3vw);margin-top:18px}
  .hx-row>div{width:100%}
  .hx-row{flex-direction:column;gap:28px;margin-top:22px}
  .hx-lead{font-size:16px;line-height:1.6}
  .hx-btns{flex-direction:column;width:100%;gap:10px}
  .hx-b{width:100%}
  .hx-aside,.hx-cota,.hx-live{display:none}
  .hx-shot{margin-top:24px;border-radius:10px}
  .hx-mgly{position:absolute;top:0;right:0;z-index:1}
  .hx-mgly .nota{max-width:120px}
  .hx-mgly .hx-mgrid{margin-top:4px}
  .hx-mgrid{display:grid;grid-template-columns:repeat(8,10px);gap:5px;margin-top:40px}
  .hx-mgrid .hx-cell{width:10px;height:10px}
  .hx-foot{margin-top:56px}
}
@media (min-width:641px) and (max-width:900px){.hx-h1{font-size:64px}.hx-in{width:calc(100% - 64px)}.hx-lead{font-size:17px}.hx-btns{flex-direction:row}.hx-b{width:auto}}
@media (prefers-reduced-motion:reduce){
  .hx-anim .hx-line,.hx-anim .hx-shot{opacity:1 !important;transform:none !important;transition:none !important}
  .hx-anim .hx-upath{stroke-dashoffset:0 !important;transition:none !important}
  .hx-anim .hx-cell{transition:none !important}
}
`;

const Campo = ({ rows = 6, className }) => (
  <div className={className} aria-hidden="true">
    {CAMPO.slice(0, rows).flatMap((r, y) => r.map((v, x) => (
      <span key={`${y}-${x}`} className="hx-cell" data-v={v} style={v ? { transitionDelay: `${300 + ORDEN[y * 8 + x] * 15}ms` } : undefined} />
    )))}
  </div>
);

export default function Hero() {
  const [sec, go] = useReveal();
  const [done, setDone] = useState(false);
  // Ciclo del campo: cada 3.6 s entra un dato (cadena de bits) y sale una
  // decisión (parpadea el lima); al terminar cambia la línea de abajo.
  const [paso, setPaso] = useState(0);
  const [linea, setLinea] = useState(0);
  const [chispa, setChispa] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let t;
    const id = setInterval(() => {
      setPaso((p) => {
        const nx = p + 1;
        t = setTimeout(() => setLinea(nx), llegada(nx) + 640);
        return nx;
      });
    }, 4600);
    const id2 = setInterval(() => setChispa((c) => c + 1), 1300);
    return () => { clearInterval(id); clearInterval(id2); clearTimeout(t); };
  }, []);
  const shot = useRef(null);

  // Al terminar la entrada, la consola pasa a seguir el parallax sin transición.
  useEffect(() => {
    if (!go) return undefined;
    const t = setTimeout(() => setDone(true), 1200);
    return () => clearTimeout(t);
  }, [go]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    // Parallax: la consola se desplaza hasta un 8% de su alto al hacer scroll.
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const el = shot.current, s = sec.current;
        if (!el || !s) return;
        const p = Math.min(1, Math.max(0, window.scrollY / s.offsetHeight));
        el.style.setProperty('--px', `${(-p * el.offsetHeight * 0.08).toFixed(1)}px`);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sec]);

  const goTo = (e, id) => {
    const el = document.querySelector(id);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
  };

  return (
    <section
      ref={sec}
      data-theme="noche"
      data-screen-label="Hero"
      className={`hx halo hx-anim ${go ? 'hx-go' : ''} ${done ? 'hx-done' : ''}`}
      data-testid="hero-section"
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />


      <div className="hx-in">
        {/* Glifos anclados al contenido (borde derecho del contenedor), no a la ventana */}
        <aside className="hx-aside hx-d">
          <p className="nota" style={{ margin: 0, textAlign: 'right' }}>
            <b>Bit de criterio</b><br />cada cuadro es una decisión<br />que tu gente ya sabe tomar
          </p>
          {/* Campo de bits original (entrada en tinta, salida en lima) + bitácora:
              cada decisión nueva hace parpadear el bit lima. */}
          <CampoBits className="hx-grid" paso={paso} chispa={chispa} />
          <Bitacora n={linea} />
        </aside>
        <div className="hx-top">
        {/* Móvil y tablet: el glifo va junto al título, a la derecha */}
        <div className="hx-m hx-mgly"><CampoBits rows={6} className="hx-mgrid" paso={paso} chispa={chispa} /></div>
        <div className="hx-kick mono-label">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <Bit state="on" size={8} />
            <span className="hx-d">Agencia de inteligencia aplicada</span>
            <span className="hx-m">Inteligencia aplicada</span>
          </span>
          <span className="hx-d">México · LatAm</span>
        </div>

        <h1 className="display hx-h1" data-testid="hero-headline">
          {/* Escritorio: 3 líneas */}
          <span className="hx-d">
            <span className="hx-line" style={{ transitionDelay: '0ms' }}>
              Tu mejor{' '}
              <span className="hx-crit">
                criterio
                <Underline width={340} seed={7} fluid className="hx-u" pathClassName="hx-upath" />
              </span>,
            </span>
            <span className="hx-line" style={{ transitionDelay: '60ms' }}>aplicado todos</span>
            <span className="hx-line" style={{ transitionDelay: '120ms' }}>los días.</span>
          </span>
          {/* Móvil: 4 líneas como 13-movil.png */}
          <span className="hx-m">
            <span className="hx-line" style={{ transitionDelay: '0ms' }}>Tu mejor</span>
            <span className="hx-line" style={{ transitionDelay: '60ms' }}>
              <span className="hx-crit">
                criterio
                <Underline width={150} seed={7} fluid className="hx-u" pathClassName="hx-upath" style={{ bottom: -4 }} />
              </span>,
            </span>
            <span className="hx-line" style={{ transitionDelay: '120ms' }}>aplicado</span>
            <span className="hx-line" style={{ transitionDelay: '180ms' }}>todos los días.</span>
          </span>
        </h1>
        </div>

        <div className="hx-row">
          <p className="hx-lead" data-testid="hero-subhead">
            Destilamos el juicio que hoy vive en la cabeza de tu gente y lo
            convertimos en sistemas que deciden con tu estándar.
            <span className="hx-d"> Precisión medida contra casos reales, y aprobación humana antes de cada acción.</span>
          </p>
          <div>
            <div className="hx-btns">
              <a href="#contacto" onClick={(e) => goTo(e, '#contacto')} className="hx-b hx-b1 fx-wipe" style={{ "--wipe": "var(--text)" }} data-testid="hero-cta-primary">Agendar diagnóstico</a>
              <a href="#metodo" onClick={(e) => goTo(e, '#metodo')} className="hx-b hx-b2" data-testid="hero-cta-secondary">Ver el método</a>
            </div>
            <div className="hx-live mono-label">
              <Bit state="on" size={7} />
              3 agentes en producción · 97.8% de precisión
            </div>
          </div>
        </div>


        <div className="hx-foot mono-label">
          <span>01 / 11<span className="hx-d"> · Inicio</span></span>
          <a href="#criterio" onClick={(e) => goTo(e, '#criterio')} className="hx-d" style={{ color: 'var(--text-3)' }}>↓ Continúa</a>
        </div>

        <div className="hx-cota" style={{ color: 'var(--text-3)' }}>
          <CotaLinea label="swaraya console · lo que ve tu equipo" />
        </div>
        <div className="hx-shot" ref={shot}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={CONSOLA} width={2000} height={1250} alt="swaraya console: resumen del agente Ventas por WhatsApp, 97.8% de precisión vigente" />
        </div>
      </div>
    </section>
  );
}

// Cota de 1280 (ancho del contenedor).
const CotaLinea = ({ label }) => <Cota label={label} width="100%" />;
