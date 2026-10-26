'use client';

/**
 * HeroMosaic — fondo del hero como mosaico de píxeles (v3.1).
 *
 * · Retícula fija: celdas de 6px, separación 2px (paso 8px).
 * · Value noise suave que deriva ~0.00005 unidades/ms; cada celda 0–1.
 * · Intensidad sesgada a la derecha y abajo; cero intensidad en un radio de
 *   ~40px alrededor de cada elemento marcado con [data-mosaic-avoid] (titular,
 *   textos, CTA). Los marcados con [data-mosaic-window] (ventana del producto)
 *   excluyen su interior dejando ~40px de orilla por detrás.
 * · Paleta: 4 tintes lima + sólidos #c8e824 / #9fbd12 solo en picos, elegidos
 *   con un hash fijo por celda (~3/100 en zonas densas) para que no parpadeen.
 * · Cursor: radio ~120px sube un tinte (rAF). Táctil / reduced-motion: un
 *   cuadro estático, sin bucle ni cursor. Pausa fuera de pantalla. DPR ≤ 2.
 */

import { useEffect, useRef } from 'react';

const STEP = 8;
const CELL = 6;
const DRIFT = 0.00005;          // unidades de ruido por ms
const AVOID_PAD = 40;           // px alrededor de textos y botones
const AVOID_FADE = 48;          // px de transición tras la zona vacía
const WINDOW_EDGE = 40;         // px de orilla por detrás de la ventana
const HOVER_R = 120;

const TINTS = [
  'rgba(200,232,36,.16)',
  'rgba(200,232,36,.29)',
  'rgba(200,232,36,.42)',
  'rgba(184,214,20,.58)',
];
const SOLID = '#c8e824';
const SOLID_DEEP = '#9fbd12';

// ── Value noise ──────────────────────────────────────────────
const hash2 = (x, y) => {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
const smooth = (t) => t * t * (3 - 2 * t);
const vnoise = (x, y) => {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = smooth(xf), v = smooth(yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x, y) => vnoise(x, y) * 0.65 + vnoise(x * 2.03 + 17.1, y * 2.03 - 9.3) * 0.35;

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const sstep = (a, b, v) => smooth(clamp01((v - a) / (b - a)));

// Variantes del mismo sistema (celdas 6px · paso 8px · value noise).
//  · hero:     sesgo derecha/abajo, tintes lima + sólidos en picos.
//  · contacto: solo alrededor de [data-mosaic-around] (se desvanece en ~200px),
//              tintes de tinta del 5% al 20%, sin sólidos.
const VARIANTES = {
  hero: { tints: TINTS, solids: true },
  contacto: {
    tints: ['rgba(13,15,14,.05)', 'rgba(13,15,14,.09)', 'rgba(13,15,14,.14)', 'rgba(13,15,14,.20)'],
    solids: false,
  },
};
const AROUND_FADE = 200;

export default function HeroMosaic({ targetRef, variant = 'hero' }) {
  const cfg = VARIANTES[variant] ?? VARIANTES.hero;
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = targetRef?.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = window.matchMedia('(hover: none)').matches;
    const isStatic = reduced || touch;

    let W = 0, H = 0, cols = 0, rows = 0;
    let weight = new Float32Array(0);   // sesgo × exclusión (estático)
    let seed = new Float32Array(0);     // hash fijo por celda (sólidos)
    let active = new Int32Array(0);     // índices con weight > 0
    let mouse = null;                   // {x,y} relativo a la sección
    let raf = 0, running = false, visible = true;
    const t0 = performance.now();

    const layout = () => {
      const r = section.getBoundingClientRect();
      W = Math.ceil(r.width); H = Math.ceil(r.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(W / STEP); rows = Math.ceil(H / STEP);
      // Textos del hero + enlaces del menú fijo (que flota sobre el hero).
      const scope = variant === 'hero' ? document : section;
      const avoid = Array.from(scope.querySelectorAll('[data-mosaic-avoid]')).map((el) => {
        const b = el.getBoundingClientRect();
        return { l: b.left - r.left, t: b.top - r.top, r: b.right - r.left, b: b.bottom - r.top };
      }).filter((b) => b.r > b.l && b.b > b.t);
      const wins = Array.from(section.querySelectorAll('[data-mosaic-window]')).map((el) => {
        const b = el.getBoundingClientRect();
        return { l: b.left - r.left + WINDOW_EDGE, t: b.top - r.top + WINDOW_EDGE, r: b.right - r.left - WINDOW_EDGE, b: b.bottom - r.top - WINDOW_EDGE };
      });

      const around = Array.from(section.querySelectorAll('[data-mosaic-around]')).map((el) => {
        const b = el.getBoundingClientRect();
        return { l: b.left - r.left, t: b.top - r.top, r: b.right - r.left, b: b.bottom - r.top };
      });

      weight = new Float32Array(cols * rows);
      seed = new Float32Array(cols * rows);
      const act = [];
      for (let j = 0; j < rows; j++) {
        const cy = j * STEP + CELL / 2;
        const yn = cy / H;
        for (let i = 0; i < cols; i++) {
          const cx = i * STEP + CELL / 2;
          const xn = cx / W;
          // Sesgo: casi vacío a la izquierda, crece a la derecha y hacia abajo.
          let w;
          if (variant === 'contacto') {
            // Solo alrededor del formulario; nada debajo de la tarjeta.
            let da = Infinity, inside = false;
            for (const a of around) {
              const dx = Math.max(a.l - cx, 0, cx - a.r);
              const dy = Math.max(a.t - cy, 0, cy - a.b);
              if (dx === 0 && dy === 0) { inside = true; break; }
              da = Math.min(da, Math.hypot(dx, dy));
            }
            w = inside ? 0 : 1 - sstep(0, AROUND_FADE, da);
          } else {
            w = sstep(0.38, 0.98, xn) * 0.9 + sstep(0.45, 1.0, yn) * 0.45 * sstep(0.12, 0.6, xn);
          }
          if (w <= 0.001) continue;
          // Exclusión alrededor de textos y botones.
          let dmin = Infinity;
          for (const a of avoid) {
            const dx = Math.max(a.l - cx, 0, cx - a.r);
            const dy = Math.max(a.t - cy, 0, cy - a.b);
            const d = Math.hypot(dx, dy);
            if (d < dmin) dmin = d;
          }
          if (dmin < AVOID_PAD + CELL) continue;
          w *= sstep(AVOID_PAD + CELL, AVOID_PAD + CELL + AVOID_FADE, dmin);
          for (const b of wins) {
            if (cx > b.l && cx < b.r && cy > b.t && cy < b.b) { w = 0; break; }
          }
          if (w <= 0.001) continue;
          const k = j * cols + i;
          weight[k] = Math.min(1.25, w * 1.25);
          seed[k] = hash2(i * 7 + 3, j * 13 + 5);
          act.push(k);
        }
      }
      active = Int32Array.from(act);
    };

    const paths = () => [new Path2D(), new Path2D(), new Path2D(), new Path2D(), new Path2D(), new Path2D()];

    const draw = (now, full = false) => {
      const t = (now - t0) * DRIFT;
      // Solo se calculan las filas visibles (el hero mide más que la pantalla).
      let jMin = 0, jMax = rows;
      if (!full) {
        const r = section.getBoundingClientRect();
        jMin = Math.max(0, Math.floor(-r.top / STEP) - 1);
        jMax = Math.min(rows, Math.ceil((window.innerHeight - r.top) / STEP) + 1);
      }
      const buckets = paths();
      const counts = [0, 0, 0, 0, 0, 0];
      const mx = mouse?.x, my = mouse?.y, r2 = HOVER_R * HOVER_R;
      for (let n = 0; n < active.length; n++) {
        const k = active[n];
        const j = (k / cols) | 0;
        if (j < jMin) continue;
        if (j >= jMax) break;
        const i = k - j * cols;
        const x = i * STEP, y = j * STEP;
        // Curva de contraste: muchos tonos pálidos, pocos picos.
        const n0 = fbm(i * 0.055 + t, j * 0.055 - t * 0.6);
        const v = clamp01((n0 - 0.2) * 2.15) * weight[k];
        if (v < 0.16) continue;
        let lvl = v < 0.36 ? 0 : v < 0.56 ? 1 : v < 0.76 ? 2 : 3;
        let b;
        if (cfg.solids && lvl === 3 && seed[k] < 0.03) {
          b = seed[k] < 0.004 ? 5 : 4;               // sólidos solo en picos
        } else {
          if (mouse) {
            const dx = x + 3 - mx, dy = y + 3 - my;
            if (dx * dx + dy * dy < r2 && lvl < 3) lvl += 1;
          }
          b = lvl;
        }
        buckets[b].rect(x, y, CELL, CELL);
        counts[b]++;
      }
      ctx.clearRect(0, 0, W, H);
      for (let b = 0; b < 6; b++) {
        if (!counts[b]) continue;
        ctx.fillStyle = b < 4 ? cfg.tints[b] : b === 4 ? SOLID : SOLID_DEEP;
        ctx.fill(buckets[b]);
      }
      if (process.env.NODE_ENV === 'development') {
        canvas.dataset.cells = String(cols * rows);
        canvas.dataset.painted = String(counts.reduce((a, c) => a + c, 0));
        canvas.dataset.solid = String(counts[4] + counts[5]);
      }
    };

    const loop = (now) => {
      draw(now);
      raf = running ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (isStatic || running || !visible) return;
      running = true; raf = requestAnimationFrame(loop);
    };
    const stop = () => { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; };

    const relayout = () => { layout(); if (isStatic || !running) draw(performance.now(), true); };
    relayout();
    // Re-medir cuando terminan las entradas del hero y cargan las fuentes.
    const late = setTimeout(relayout, 1100);
    document.fonts?.ready?.then(relayout);

    const ro = new ResizeObserver(() => relayout());
    ro.observe(section);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start(); else stop();
    }, { threshold: 0 });
    io.observe(section);

    let onMove, onLeave;
    if (!isStatic) {
      let pending = null, ticking = false;
      onMove = (e) => {
        const r = section.getBoundingClientRect();
        pending = { x: e.clientX - r.left, y: e.clientY - r.top };
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { mouse = pending; ticking = false; });
      };
      onLeave = () => { mouse = null; };
      section.addEventListener('pointermove', onMove, { passive: true });
      section.addEventListener('pointerleave', onLeave);
      start();
    }

    return () => {
      stop(); clearTimeout(late); ro.disconnect(); io.disconnect();
      if (onMove) section.removeEventListener('pointermove', onMove);
      if (onLeave) section.removeEventListener('pointerleave', onLeave);
    };
  }, [targetRef, variant]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid={`${variant}-mosaic`}
      className="absolute top-0 left-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
