'use client';
/**
 * Compromisos · v11 · día.
 * Grid 400px / 1fr. Izquierda: título + índice navegable.
 * Derecha: slides con avance automático (8 s), pausa al pasar el cursor,
 * al enfocar, fuera de pantalla o con el botón. Flechas, teclado y swipe.
 * Con prefers-reduced-motion no avanza solo.
 * Textos editables en ITEMS.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Folio, Kicker } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';
import CompromisoVisual, { VISUAL_CSS } from './CompromisoVisual';

const DURACION = 8000;

const ITEMS = [
  {
    t: 'Contexto', vs: 'automatización',
    x: 'Un agente solo es tan bueno como lo que sabe de tu negocio. Antes de construir, reunimos y ordenamos tu contexto: productos y servicios, tipo de clientes, estrategia comercial, políticas y la forma en que hablas con tu mercado. Sin eso, la automatización responde rápido, pero genérico.',
    si: ['Reunir la información de productos, servicios y precios', 'Entender a qué clientes te diriges y cómo vendes', 'Mantener ese contexto actualizado y en un solo lugar'],
    no: ['Agentes que no conocen tu oferta', 'Respuestas genéricas', 'Información dispersa o desactualizada'],
    p: 'Una base de contexto del negocio, revisada por tu equipo, que consultan todos los agentes.',
  },
  {
    t: 'Criterio', vs: 'capacidad',
    x: 'El contexto es lo que el agente sabe; el criterio, cómo decide. Convertimos las reglas, prioridades y excepciones de tus expertos en instrucciones explícitas que el agente aplica igual cada vez, y definimos qué resuelve solo y qué escala a una persona.',
    si: ['Hacer explícitas las reglas de decisión', 'Definir prioridades y excepciones', 'Marcar qué resuelve el agente y qué escala'],
    no: ['Elegir modelo solo por benchmark', 'Dejar que el modelo improvise', 'Decisiones sin trazabilidad'],
    p: 'Cada decisión del agente queda registrada junto con la regla que la justifica.',
  },
  {
    t: 'Integración', vs: 'experimentación',
    x: 'Un piloto que vive fuera de la operación no cambia nada. Conectamos los agentes a los sistemas, permisos y flujos que tu equipo ya usa, para que el valor aparezca en el trabajo diario.',
    si: ['Conectar con tus sistemas actuales', 'Respetar permisos y flujos', 'Diseñar el relevo entre agente y persona'],
    no: ['Demos aisladas', 'Herramientas paralelas', 'Pilotos sin camino a producción'],
    p: 'El agente opera dentro de las herramientas de tu equipo, no en una pantalla aparte.',
  },
  {
    t: 'Medición', vs: 'despliegue',
    x: 'Antes de salir a producción, el agente se prueba contra un banco de casos reales y debe superar un umbral de calidad que tu equipo firma. Una vez en operación, lo seguimos midiendo.',
    si: ['Banco de casos reales del proceso', 'Umbral de calidad acordado y firmado', 'Seguimiento continuo en operación'],
    no: ['Lanzar sin línea base', 'Medir solo el uso', 'Ajustes sin evidencia'],
    p: 'Sin umbral firmado, no hay paso a producción.',
  },
  {
    t: 'Amplificación humana', vs: 'reemplazo',
    x: 'Los agentes absorben el volumen y la repetición; tu gente conserva el juicio, la relación y las excepciones. El objetivo es que tu mejor criterio llegue a más casos, no prescindir de él.',
    si: ['Escalar a una persona lo ambiguo', 'Liberar tiempo para trabajo de valor', 'Preparar al equipo que supervisa'],
    no: ['Sustituir el juicio experto', 'Cajas negras', 'Decisiones críticas sin revisión'],
    p: 'Tu equipo revisa y corrige; cada corrección se suma al banco de casos.',
  },
];

const N = ITEMS.length;
const dd = (n) => String(n).padStart(2, '0');

const CSS = `
.cp-grid{display:grid;grid-template-columns:400px 1fr;gap:80px;align-items:start}
.cp-h2{font-size:44px;margin:22px 0 0;line-height:1.05}
.cp-lead{font-family:var(--f-ui);font-size:15px;line-height:1.65;color:var(--text-2);margin:24px 0 0;max-width:360px}
.cp-idx{list-style:none;margin:48px 0 0;padding:0;border-bottom:1px solid var(--line-2)}
.cp-ib{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:44px 1fr 14px;align-items:center;width:100%;padding:16px 0;border-top:1px solid var(--line-2);color:var(--text-3);transition:color .2s}
.cp-ib:hover{color:var(--text)}
.cp-ib:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.cp-ib[aria-current=true]{color:var(--text)}
.cp-in{font-family:var(--f-mono);font-size:11px}
.cp-it{font-family:var(--f-display);font-size:18px;line-height:1.2}
.cp-im{width:10px;height:10px;box-sizing:border-box;border:1px solid currentColor;justify-self:end}
.cp-ib[aria-current=true] .cp-im{background:var(--text);border-color:var(--text)}
.cp-stage{position:relative;border:1px solid var(--line-2);background:var(--surface);outline:none}
.cp-stage:focus-visible{outline:2px solid var(--text);outline-offset:3px}
.cp-top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 24px 18px 40px;border-bottom:1px solid var(--line-2)}
.cp-count{font-family:var(--f-mono);font-size:11px;letter-spacing:.08em;color:var(--text-3)}
.cp-count b{color:var(--text);font-weight:500}
.cp-ctl{display:flex;gap:8px}
.cp-btn{all:unset;box-sizing:border-box;cursor:pointer;width:38px;height:38px;display:grid;place-items:center;border:1px solid var(--line-2);color:var(--text);transition:background .2s,color .2s,border-color .2s}
.cp-btn:hover{background:var(--text);color:var(--bg);border-color:var(--text)}
.cp-btn:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.cp-btn svg{width:14px;height:14px;display:block}
.cp-deck{display:grid}
.cp-slide{grid-area:1/1;padding:44px 40px 40px;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .45s ease,transform .45s ease,visibility 0s linear .45s}
.cp-slide.on{opacity:1;visibility:visible;transform:none;transition:opacity .45s ease,transform .45s ease,visibility 0s}
.cp-head{display:grid;grid-template-columns:1fr 240px;gap:32px;align-items:center}
.cp-vis{width:240px}
.cp-t{font-size:44px;margin:0;line-height:1.05}
.cp-vs{font-family:var(--f-ui);font-size:15px;color:var(--text-3);margin:12px 0 0}
.cp-vs s{text-decoration:line-through;text-decoration-thickness:1px;opacity:.62;color:var(--text)}
.cp-x{font-family:var(--f-ui);font-size:17px;line-height:1.65;color:var(--text-2);margin:28px 0 0;max-width:640px}
.cp-cols{display:grid;grid-template-columns:1fr 1fr;gap:32px;margin:36px 0 0;padding:28px 0 0;border-top:1px solid var(--line-2)}
.cp-lab{display:flex;align-items:center;gap:10px;font-family:var(--f-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--text-3);margin:0 0 14px}
.cp-sq{width:10px;height:10px;box-sizing:border-box;flex:none}
.cp-sq.si{background:var(--signal);outline:1px solid var(--text);outline-offset:-1px}
.cp-sq.no{border:1px solid var(--text-3)}
.cp-ul{list-style:none;margin:0;padding:0}
.cp-ul li{font-family:var(--f-ui);font-size:14px;line-height:1.5;padding:7px 0;border-top:1px solid var(--line)}
.cp-ul li:first-child{border-top:0;padding-top:0}
.cp-ul.si li{color:var(--text)}
.cp-ul.no li{color:var(--text-3)}
.cp-ul.no li span{text-decoration:line-through;text-decoration-thickness:1px;text-decoration-color:var(--text-3)}
.cp-p{display:grid;grid-template-columns:150px 1fr;gap:16px;align-items:baseline;margin:32px 0 0;padding:20px 0 0;border-top:1px solid var(--line-2)}
.cp-p .cp-lab{margin:0}
.cp-p p:not(.cp-lab){font-family:var(--f-display);font-size:18px;line-height:1.35;margin:0;color:var(--text)}
.cp-bar{height:3px;background:var(--line);position:relative;overflow:hidden}
.cp-fill{position:absolute;inset:0;background:var(--text);transform-origin:left;transform:scaleX(0)}
.cp-fill.run{animation:cpFill ${DURACION}ms linear forwards}
.cp-fill.hold{animation-play-state:paused}
@keyframes cpFill{to{transform:scaleX(1)}}
.cp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:1100px){
  .cp-grid{grid-template-columns:1fr;gap:40px}
  .cp-idx{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:36px 0 0;border:0}
  .cp-ib{grid-template-columns:1fr;gap:10px;padding:12px 0 0;border-top:2px solid var(--line-2)}
  .cp-ib[aria-current=true]{border-top-color:var(--text)}
  .cp-it{font-size:13px;font-family:var(--f-ui)}
  .cp-im{display:none}
}
@media (max-width:760px){
  .cp-it{display:none}
  .cp-top{padding:14px 16px 14px 20px}
  .cp-slide{padding:30px 20px 28px}
  .cp-t{font-size:30px}
  .cp-head{grid-template-columns:1fr;gap:24px}
  .cp-vis{width:100%;max-width:300px}
  .cp-x{font-size:15px;margin-top:20px}
  .cp-cols{grid-template-columns:1fr;gap:24px;margin-top:26px;padding-top:22px}
  .cp-p{grid-template-columns:1fr;gap:10px}
  .cp-p p:not(.cp-lab){font-size:16px}
}
@media (prefers-reduced-motion:reduce){.cp-slide,.cp-slide.on{transition:none;transform:none}.cp-fill.run{animation:none}}
`;

const Ico = {
  prev: <svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M9 2 4 7l5 5" stroke="currentColor" strokeWidth="1.5" /></svg>,
  next: <svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="m5 2 5 5-5 5" stroke="currentColor" strokeWidth="1.5" /></svg>,
  pause: <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 2h2.5v10H3.5zM8 2h2.5v10H8z" fill="currentColor" /></svg>,
  play: <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 1.8v10.4L12 7z" fill="currentColor" /></svg>,
};

export default function Compromisos() {
  const [i, setI] = useState(0);
  const [ciclo, setCiclo] = useState(0);         // reinicia la barra al navegar
  const [pausado, setPausado] = useState(false); // pausa elegida por el visitante
  const [hover, setHover] = useState(false);
  const [foco, setFoco] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducido, setReducido] = useState(false);
  const stageRef = useRef(null);
  const toque = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const upd = () => setReducido(mq.matches);
    upd();
    mq.addEventListener?.('change', upd);
    return () => mq.removeEventListener?.('change', upd);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ir = useCallback((n) => {
    setI(((n % N) + N) % N);
    setCiclo((c) => c + 1);
  }, []);

  const auto = !reducido && !pausado;
  const corre = auto && visible && !hover && !foco;

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(i - 1); }
  };
  const onTouchStart = (e) => { toque.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (toque.current == null) return;
    const dx = e.changedTouches[0].clientX - toque.current;
    toque.current = null;
    if (Math.abs(dx) > 45) ir(dx < 0 ? i + 1 : i - 1);
  };

  return (
    <section data-theme="dia" data-screen-label="Principios" className="sx" data-testid="compromisos-section">
      <style dangerouslySetInnerHTML={{ __html: CSS + VISUAL_CSS }} />
      <Folio n="07" total="11" label="Compromisos" className="sx-folio" />
      <div className="sx-in cp-grid">
        <div>
          <Kicker>Compromisos</Kicker>
          <RevealTitle className="display cp-h2" lines={['Disciplina antes', 'que escala.']} />
          <p className="cp-lead">Cinco compromisos que ordenan cómo diseñamos, integramos y entregamos los agentes que operan.</p>
          <ol className="cp-idx" aria-label="Compromisos">
            {ITEMS.map((it, k) => (
              <li key={it.t}>
                <button
                  type="button"
                  className="cp-ib"
                  aria-current={k === i}
                  onClick={() => ir(k)}
                  data-testid={`compromisos-index-${k + 1}`}
                >
                  <span className="cp-in">{dd(k + 1)}</span>
                  <span className="cp-it">{it.t}</span>
                  <span className="cp-im" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div
          ref={stageRef}
          className="cp-stage"
          role="region"
          aria-roledescription="carrusel"
          aria-label="Compromisos de swaraya"
          tabIndex={0}
          onKeyDown={onKey}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={(e) => { if (e.target.matches?.(':focus-visible')) setFoco(true); }}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFoco(false); }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          data-testid="compromisos-carousel"
        >
          <div className="cp-top">
            <span className="cp-count" data-testid="compromisos-counter">
              COMPROMISO <b>{dd(i + 1)}</b> / {dd(N)}
            </span>
            <div className="cp-ctl">
              <button type="button" className="cp-btn" onClick={() => ir(i - 1)} aria-label="Compromiso anterior" data-testid="compromisos-prev">{Ico.prev}</button>
              {!reducido && (
                <button
                  type="button"
                  className="cp-btn"
                  onClick={() => setPausado((p) => !p)}
                  aria-label={pausado ? 'Reanudar avance automático' : 'Pausar avance automático'}
                  data-testid="compromisos-pause"
                >
                  {pausado ? Ico.play : Ico.pause}
                </button>
              )}
              <button type="button" className="cp-btn" onClick={() => ir(i + 1)} aria-label="Compromiso siguiente" data-testid="compromisos-next">{Ico.next}</button>
            </div>
          </div>

          <div className="cp-deck" aria-live={corre ? 'off' : 'polite'}>
            {ITEMS.map((it, k) => (
              <article
                key={it.t}
                className={`cp-slide${k === i ? ' on' : ''}`}
                aria-roledescription="diapositiva"
                aria-label={`${k + 1} de ${N}: ${it.t}`}
                aria-hidden={k !== i}
                data-testid={`compromisos-slide-${k + 1}`}
              >
                <div className="cp-head">
                  <div>
                    <h3 className="display cp-t">{it.t}</h3>
                    <p className="cp-vs">antes que <s>{it.vs}</s></p>
                  </div>
                  <div className="cp-vis" data-testid={`compromisos-visual-${k + 1}`}><CompromisoVisual k={k} /></div>
                </div>
                <p className="cp-x">{it.x}</p>
                <div className="cp-cols">
                  <div>
                    <p className="cp-lab"><span className="cp-sq si" aria-hidden="true" />Lo que hacemos</p>
                    <ul className="cp-ul si">{it.si.map((s) => <li key={s}>{s}</li>)}</ul>
                  </div>
                  <div>
                    <p className="cp-lab"><span className="cp-sq no" aria-hidden="true" />Lo que evitamos</p>
                    <ul className="cp-ul no">{it.no.map((s) => <li key={s}><span>{s}</span></li>)}</ul>
                  </div>
                </div>
                <div className="cp-p">
                  <p className="cp-lab">En la práctica</p>
                  <p>{it.p}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="cp-bar" aria-hidden="true">
            <span
              key={`${i}-${ciclo}`}
              className={`cp-fill${auto ? ' run' : ''}${auto && !corre ? ' hold' : ''}`}
              style={!auto ? { transform: `scaleX(${(i + 1) / N})` } : undefined}
              onAnimationEnd={() => ir(i + 1)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
