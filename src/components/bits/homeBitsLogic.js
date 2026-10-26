/* eslint-disable */
// Lógica PORTADA LITERALMENTE de «Swaraya Home Bits v3.dc.html» (clase
// Component: mosaicos en canvas, carrusel, rotación de niveles, chat).
// DCLogic es un shim mínimo: props, state y setState síncrono que avisa a React.
import React from 'react';

class DCLogic {
  constructor(props) { this.props = props || {}; this._onUpdate = null; }
  setState(u) {
    const patch = typeof u === 'function' ? u(this.state) : u;
    this.state = { ...this.state, ...patch };
    if (this._onUpdate) this._onUpdate();
  }
}

export class HomeBitsLogic extends DCLogic {
  state = { panel: 0, level: 0, agent: 0, chat: 0 };
  heroRef = React.createRef(); stageRef = React.createRef(); footRef = React.createRef(); stripRef = React.createRef(); formRef = React.createRef(); dotRef = React.createRef(); textRef = React.createRef(); winRef = React.createRef();
  leakRef = React.createRef(); morphRef = React.createRef(); flowRef = React.createRef();
  dither1Ref = React.createRef(); dither2Ref = React.createRef();
  mouse = { cx: -1e5, cy: -1e5 };
  cycle = 0;
  scenes = [];
  reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  componentDidMount() {
    this.addScene(this.heroRef.current, this.mosaicScene());
    this.addScene(this.footRef.current, this.footScene());
    this.addScene(this.stripRef.current, this.stripScene());
    this.addScene(this.dither1Ref.current, this.ditherScene('#0d0f0e', true));
    this.addScene(this.dither2Ref.current, this.ditherScene('#141414', false));
    const loop = (now) => { for (const s of this.scenes) if (s.visible && s.ready && s.animated) s.draw(s); this.raf = requestAnimationFrame(loop); };
    if (!this.reduce) {
      this.raf = requestAnimationFrame(loop); this.scheduleLevel();
      this.ct = setInterval(() => { const len = this.chats[this.state.agent].length; this.setState(s => ({ chat: s.chat >= len + 2 ? 0 : s.chat + 1 })); }, 1300);
    }
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf); clearTimeout(this.lt); clearInterval(this.ct);
    for (const s of this.scenes) { s.ro && s.ro.disconnect(); s.io && s.io.disconnect(); }
  }

  addScene(c, scene) {
    if (!c) return;
    const ctx = c.getContext('2d');
    const s = { ...scene, ctx, canvas: c, visible: true, ready: false, animated: scene.animated !== false };
    const fit = () => {
      const r = c.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      s.W = r.width; s.H = r.height;
      s.build(s, c);
      s.ready = true;
      if (this.reduce || !s.animated) s.draw(s);
    };
    s.ro = new ResizeObserver(fit); s.ro.observe(c);
    s.io = new IntersectionObserver(([e]) => { s.visible = e.isIntersecting; }, { threshold: 0 }); s.io.observe(c);
    this.scenes.push(s);
  }

  rand(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // ---------- Campo de bits genérico ----------
  bitsScene(o) {
    const S = 14, P = 4, R = 110;
    let parts = [], first = true, t0 = 0, lastFlash = 0;
    return {
      build: (s, c) => {
        const r = c.getBoundingClientRect(), W = s.W, H = s.H;
        const env = o.env(r, W, H);
        parts = [];
        const cols = Math.ceil(W / S), rows = Math.ceil(H / S);
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
          const hx = i * S + S / 2, hy = j * S + S / 2;
          const mask = env.mask(hx, hy);
          if (mask <= 0 || Math.random() > o.floor + o.gain * mask) continue;
          const launch = first && !this.reduce;
          parts.push({ hx, hy, x: launch ? env.ox : hx, y: launch ? env.oy : hy, vx: 0, vy: 0,
            delay: launch ? Math.hypot(hx - env.ox, hy - env.oy) / Math.max(W, 1) * 1900 + o.lag + Math.random() * 500 : 0,
            ph: Math.random() * 6.283, sp: 0.4 + Math.random() * 1.1,
            base: o.baseMin + Math.random() * o.baseVar * (0.35 + 0.65 * mask), lime: Math.random() < o.lime, glow: 0 });
        }
        if (first) t0 = performance.now();
        first = false;
      },
      draw: (s) => {
        const now = performance.now(), t = now - t0, ctx = s.ctx;
        ctx.clearRect(0, 0, s.W, s.H);
        const cr = s.canvas.getBoundingClientRect();
        const mx = this.mouse.cx - cr.left, my = this.mouse.cy - cr.top;
        if (!this.reduce && now - lastFlash > 110 && parts.length) { lastFlash = now; const p = parts[(Math.random() * parts.length) | 0]; if (t > p.delay) p.glow = 1; }
        ctx.fillStyle = o.color;
        const limes = [];
        for (const p of parts) {
          if (t < p.delay) continue;
          if (!this.reduce) {
            p.vx += (p.hx - p.x) * 0.03; p.vy += (p.hy - p.y) * 0.03;
            const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
            if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = 1 - d / R; p.vx += dx / d * f * 1.6; p.vy += dy / d * f * 1.6; if (f > p.glow) p.glow = f; }
            p.vx *= 0.8; p.vy *= 0.8; p.x += p.vx; p.y += p.vy; p.glow *= 0.95;
          }
          if (p.lime) { limes.push(p); continue; }
          const fl = this.reduce ? 1 : 0.65 + 0.35 * Math.sin(t * 0.001 * p.sp + p.ph);
          const al = Math.min(1, p.base * fl + p.glow * o.glowGain);
          if (al < 0.02) continue;
          ctx.globalAlpha = al; ctx.fillRect(p.x - P / 2, p.y - P / 2, P, P);
        }
        for (const p of limes) {
          ctx.globalAlpha = Math.min(1, (this.reduce ? 1 : 0.6 + 0.4 * Math.sin(t * 0.0016 * p.sp + p.ph)) + p.glow * 0.4);
          ctx.fillStyle = '#c8e824'; ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
          if (o.limeStroke) { ctx.globalAlpha = 1; ctx.strokeStyle = o.limeStroke; ctx.lineWidth = 1; ctx.strokeRect(p.x - 3, p.y - 3, 6, 6); }
        }
        ctx.globalAlpha = 1;
      }
    };
  }

  rectIn(el, r, pad) {
    if (!el) return null;
    const e = el.getBoundingClientRect();
    return { x0: e.left - r.left - (pad || 0), x1: e.right - r.left + (pad || 0), y0: e.top - r.top - (pad || 0), y1: e.bottom - r.top + (pad || 0) };
  }

  heroLightScene() {
    return this.bitsScene({
      color: '#0d0f0e', floor: 0.0, gain: 0.55, baseMin: 0.06, baseVar: 0.22, glowGain: 0.6, lime: 0.004, limeStroke: '#0d0f0e', lag: 0,
      env: (r, W, H) => {
        const d = this.dotRef.current, dr = d ? d.getBoundingClientRect() : null;
        const txt = this.rectIn(this.textRef.current, r, 24);
        const stage = this.rectIn(this.stageRef.current, r, 8);
        return {
          ox: dr ? dr.left - r.left + dr.width / 2 : 120, oy: dr ? dr.top - r.top + dr.height / 2 : 36,
          mask: (hx, hy) => {
            if (hy < 84) return 0;
            if (stage && hx > stage.x0 && hx < stage.x1 && hy > stage.y0) return 0;
            if (txt && hx > txt.x0 && hx < txt.x1 && hy > txt.y0 && hy < txt.y1) return 0;
            const dxc = Math.abs(hx / W - 0.5) * 2;
            return Math.min(1, Math.max(0, (dxc - 0.45) / 0.5)) * Math.min(1, (hy - 84) / 160);
          }
        };
      }
    });
  }

  stageScene() {
    return this.bitsScene({
      color: '#ffffff', floor: 0.03, gain: 0.85, baseMin: 0.05, baseVar: 0.24, glowGain: 0.7, lime: 0.006, limeStroke: null, lag: 900,
      env: (r, W, H) => {
        const win = this.rectIn(this.winRef.current, r, 0);
        return {
          ox: W / 2, oy: 0,
          mask: (hx, hy) => {
            if (!win) return 0.3;
            if (hx > win.x0 && hx < win.x1 && hy > win.y0) return 0;
            const dd = Math.hypot(Math.max(win.x0 - hx, 0, hx - win.x1), Math.max(win.y0 - hy, 0));
            return Math.max(0.12, Math.max(0, 1 - dd / 110));
          }
        };
      }
    });
  }

  // ---------- Mosaico de píxeles (hero) ----------
  makeNoise(seed) {
    const rnd = this.rand(seed), p = [...Array(256).keys()];
    for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
    const perm = new Uint8Array(512); for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
    const v = (x, y) => perm[(perm[x & 255] + y) & 255] / 255;
    const n = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), w = yf * yf * (3 - 2 * yf);
      const a = v(xi, yi), b = v(xi + 1, yi), c = v(xi, yi + 1), d = v(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w; };
    return (x, y) => n(x, y) * 0.58 + n(x * 2.1, y * 2.1) * 0.29 + n(x * 4.3, y * 4.3) * 0.13;
  }

  mosaicScene() {
    const STEP = 8, CELL = 6, noise = this.makeNoise(5);
    let t0 = 0, last = 0, txts = [], win = null;
    const RAMPS = {
      lima: ['#f6fadf', '#eef8c4', '#e6f592', '#ddf266', '#d3ee45', '#c8e824', '#bbdc1c', '#a9c61a'],
      mono: ['#f4f4f3', '#e8e8e6', '#d3d2d0', '#b4b3b0', '#8e8d8a', '#6e6d6b', '#3c3c3a', '#1c1c1b', '#0d0f0e']
    };
    return {
      build: (s, c) => { const r = c.getBoundingClientRect(); t0 = performance.now(); txts = this.textRef.current ? Array.from(this.textRef.current.children).map(el => { const e = el.getBoundingClientRect(); const w = Math.min(e.width, el.scrollWidth || e.width); return { x0: e.left - r.left - 24, x1: e.left - r.left + w + 24, y0: e.top - r.top - 16, y1: e.bottom - r.top + 16 }; }) : []; win = this.rectIn(this.winRef.current, r, 0); },
      draw: (s) => {
        const now = performance.now();
        if (!this.reduce && now - last < 45) return;
        last = now;
        const ctx = s.ctx, W = s.W, H = s.H, t = (now - t0) * 0.00005;
        const mono = (this.props.mosaicColor || 'Lima saturado') !== 'Lima saturado';
        const TINT_L = ['rgba(200,232,36,0.16)', 'rgba(200,232,36,0.29)', 'rgba(200,232,36,0.42)', 'rgba(184,214,20,0.58)', '#c8e824', '#9fbd12'], TINT_M = ['rgba(13,15,14,0.05)', 'rgba(13,15,14,0.10)', 'rgba(13,15,14,0.16)', 'rgba(13,15,14,0.24)'];
        const cr = s.canvas.getBoundingClientRect(), mx = this.mouse.cx - cr.left, my = this.mouse.cy - cr.top;
        ctx.clearRect(0, 0, W, H);
        const cols = Math.ceil(W / STEP), rows = Math.ceil(H / STEP);
        for (let j = 0; j < rows; j++) {
          const y = j * STEP, ny = y / H;
          if (y < 72) continue;
          for (let i = 0; i < cols; i++) {
            const x = i * STEP;
            if (win && x + STEP > win.x0 && x < win.x1 && y + STEP > win.y0 && y < win.y1) continue;
            const nx = x / W;
            const bias = 1.25 * nx - 0.3 + 0.35 * ny;
            const hsh = (((i * 73856093) ^ (j * 19349663)) >>> 0) % 1000 / 1000;
            const tw = Math.sin(now * 0.002 + hsh * 40) * 0.5 + 0.5;
            let v = (noise(i * 0.052 + t * 1.6, j * 0.052 - t) - 0.5) * 1.5 + 0.5 + bias * 0.6 - 0.3 + (hsh - 0.5) * 0.42 + (hsh > 0.985 ? tw * 0.5 : 0);
            const dx = x - mx, dy = y - my, d = Math.sqrt(dx * dx + dy * dy);
            if (d < 180) v += (1 - d / 180) * 0.65;
            for (const q of txts) if (x + STEP > q.x0 && x < q.x1 && y + STEP > q.y0 && y < q.y1) { v = v * 0.28; break; }
            if (v < 0.16) continue;
            let k = v < 0.5 ? 0 : v < 0.72 ? 1 : v < 0.9 ? 2 : 3;
            if (k === 3 && v > 1.0 && hsh > 0.7) k = 4;
            if (k >= 3 && hsh > 0.985) k = 5;
            let col = mono ? TINT_M[Math.min(k, 3)] : TINT_L[k];
            if (mono && k >= 2 && ((i * 73856093) ^ (j * 19349663)) % 97 < 3) col = '#c8e824';
            ctx.fillStyle = col;
            ctx.fillRect(x + 1, y + 1, CELL, CELL);
          }
        }
      }
    };
  }

  marquee() {
    const names = ['Quru Desarrollos', 'Clínica Valtierra', 'Ruiz & Asociados', 'Logística Brío', 'Hotel Casa Ocre', 'Grupo Alimentario Sierra', 'Colegio Atlas', 'Seguros Vértice', 'Ferretería La Industrial', 'Café Nativo'];
    const item = (n, k) => React.createElement('span', { key: k, style: { flex: '0 0 auto', padding: '0 28px', fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 500, fontSize: '20px', letterSpacing: '-0.02em', color: 'rgba(13,15,14,0.72)', whiteSpace: 'nowrap' } }, n);
    return React.createElement('div', { key: 'mq', style: { display: 'flex', width: 'max-content', alignItems: 'center', animation: this.reduce ? 'none' : 'swMarquee 38s linear infinite' } }, names.concat(names).map(item));
  }

  stripScene() {
    return {
      animated: false,
      build: () => {},
      draw: (s) => {
        const ctx = s.ctx, STEP = 9, CELL = 7, rnd = this.rand(31);
        ctx.clearRect(0, 0, s.W, s.H);
        const cols = Math.ceil(s.W / STEP), rows = Math.ceil(s.H / STEP);
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
          if (rnd() < 0.006) ctx.fillStyle = 'rgba(200,232,36,0.7)';
          else ctx.fillStyle = 'rgba(13,15,14,' + (0.025 + rnd() * 0.07).toFixed(3) + ')';
          ctx.fillRect(i * STEP + 1, j * STEP + 1, CELL, CELL);
        }
      }
    };
  }

  footScene() {
    const STEP = 8, CELL = 6, noise = this.makeNoise(9);
    const T = ['rgba(13,15,14,0.05)', 'rgba(13,15,14,0.09)', 'rgba(13,15,14,0.14)', 'rgba(13,15,14,0.2)'];
    let t0 = 0, last = 0, fr = null;
    return {
      build: (s, c) => { t0 = performance.now(); fr = this.rectIn(this.formRef.current, c.getBoundingClientRect(), 0); },
      draw: (s) => {
        const now = performance.now();
        if (!this.reduce && now - last < 60) return;
        last = now;
        const ctx = s.ctx, W = s.W, H = s.H, t = (now - t0) * 0.00005;
        ctx.clearRect(0, 0, W, H);
        const cols = Math.ceil(W / STEP), rows = Math.ceil(H / STEP);
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
          const x = i * STEP, y = j * STEP, hsh = (((i * 73856093) ^ (j * 19349663)) >>> 0) % 1000 / 1000;
          const tw = Math.sin(now * 0.002 + hsh * 40) * 0.5 + 0.5;
          const cr = s.canvas.getBoundingClientRect(), dx = x - (this.mouse.cx - cr.left), dy = y - (this.mouse.cy - cr.top), dm = Math.sqrt(dx * dx + dy * dy);
          let v = (noise(i * 0.05 - t * 1.4, j * 0.05 + t) - 0.5) * 1.5 + 0.5 + Math.max(0, x / W - 0.5) * 1.6 + (y / H) * 0.2 - 0.66 + (hsh - 0.5) * 0.36 + (hsh > 0.988 ? tw * 0.45 : 0) + (dm < 160 ? (1 - dm / 160) * 0.55 : 0);
          let gx = Math.min(1, Math.max(0, (x / W - 0.38) / 0.24));
          if (fr) { const fd = Math.hypot(Math.max(fr.x0 - x, 0, x - fr.x1), Math.max(fr.y0 - y, 0, y - fr.y1)); gx = Math.max(0, 1 - fd / 200); }
          v *= gx * gx * (3 - 2 * gx);
          if (v < 0.16) continue;
          const k = v < 0.3 ? 0 : v < 0.46 ? 1 : v < 0.62 ? 2 : 3;
          ctx.fillStyle = T[k]; ctx.fillRect(x + 1, y + 1, CELL, CELL);
        }
      }
    };
  }

  // ---------- EL PROBLEMA: el criterio que se va ----------
  leakScene() {
    let cells = [], lastSpawn = 0;
    return {
      build: (s) => {
        const W = s.W, H = s.H, G = 7, n = 15;
        const cx = W * 0.32, cy = H * 0.5, r = n * G / 2;
        cells = [];
        for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
          const x = cx - r + i * G + G / 2, y = cy - r + j * G + G / 2;
          if (Math.hypot(x - cx, y - cy) > r) continue;
          cells.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, a: 1, state: 0 });
        }
      },
      draw: (s) => {
        const ctx = s.ctx, now = performance.now();
        ctx.clearRect(0, 0, s.W, s.H);
        if (!this.reduce && now - lastSpawn > 260) {
          lastSpawn = now;
          const home = cells.filter(c => c.state === 0);
          if (home.length > cells.length * 0.55) { const c = home[(Math.random() * home.length) | 0]; c.state = 1; c.vx = 0.6 + Math.random() * 0.9; c.vy = (Math.random() - 0.5) * 0.6; }
        }
        for (const c of cells) {
          if (c.state === 1) { c.x += c.vx; c.y += c.vy; c.vx *= 1.004; c.a = Math.max(0, 1 - (c.x - c.hx) / (s.W * 0.6)); if (c.a <= 0) { c.state = 2; c.x = c.hx; c.y = c.hy; c.a = 0; } }
          else if (c.state === 2) { c.a += 0.008; if (c.a >= 1) { c.a = 1; c.state = 0; } }
          ctx.globalAlpha = c.state === 2 ? c.a * 0.25 : c.a;
          ctx.fillStyle = c.state === 2 ? 'rgba(13,15,14,1)' : '#0d0f0e';
          if (c.state === 2) { ctx.strokeStyle = '#0d0f0e'; ctx.lineWidth = 1; ctx.strokeRect(c.x - 2.5, c.y - 2.5, 5, 5); }
          else ctx.fillRect(c.x - 2.5, c.y - 2.5, 5, 5);
        }
        ctx.globalAlpha = 1;
      }
    };
  }

  // ---------- DESTILACIÓN: los bits cambian de forma ----------
  morphScene() {
    const N = 240, G = 9;
    let forms = [], limes = [], parts = [];
    const resample = (pts) => { const out = []; for (let i = 0; i < N; i++) out.push(pts[Math.floor(i * pts.length / N) % pts.length]); return out; };
    const line = (x0, y0, x1, y1, thick, out) => {
      const len = Math.hypot(x1 - x0, y1 - y0), steps = Math.max(1, Math.round(len / G));
      for (let k = 0; k <= steps; k++) { const t = k / steps, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let w = 0; w < thick; w++) out.push({ x, y: y + (w - (thick - 1) / 2) * G }); }
    };
    const nearest = (pts, ax, ay) => { let bi = 0, bd = 1e9; pts.forEach((p, i) => { const d = (p.x - ax) ** 2 + (p.y - ay) ** 2; if (d < bd) { bd = d; bi = i; } }); return bi; };
    return {
      build: (s) => {
        const W = s.W, H = s.H, rnd = this.rand(7);
        // A · lo que sabe: bloques de documentos
        const A = [];
        for (let b = 0; b < 6; b++) {
          const bx = W * (0.2 + 0.3 * (b % 3)) + (rnd() - 0.5) * 24, by = H * (b < 3 ? 0.33 : 0.67) + (rnd() - 0.5) * 20;
          for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) A.push({ x: bx - 3.5 * G + i * G, y: by - 2 * G + j * G });
        }
        // B · cómo decide: tronco y tres rutas
        const B = [], cy = H * 0.5, xm = W * 0.42;
        line(W * 0.1, cy, xm, cy, 3, B);
        [-0.28, 0, 0.28].forEach(o => { line(xm, cy, W * 0.78, cy + o * H, 2, B); for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) B.push({ x: W * 0.82 + i * G, y: cy + o * H + (j - 1) * G }); });
        // C · cómo habla: globo de diálogo con renglones
        const C = [], x0 = W * 0.14, x1 = W * 0.86, y0 = H * 0.16, y1 = H * 0.7;
        line(x0, y0, x1, y0, 1, C); line(x1, y0, x1, y1, 1, C); line(x1, y1, x0 + W * 0.2, y1, 1, C); line(x0 + W * 0.12, y1, x0, y1, 1, C); line(x0, y1, x0, y0, 1, C);
        line(x0 + W * 0.2, y1, x0 + W * 0.1, y1 + H * 0.16, 1, C); line(x0 + W * 0.1, y1 + H * 0.16, x0 + W * 0.12, y1, 1, C);
        [0.86, 0.7, 0.78, 0.42].forEach((f, k) => line(x0 + W * 0.06, y0 + (y1 - y0) * (0.22 + k * 0.19), x0 + W * 0.06 + (x1 - x0 - W * 0.12) * f, y0 + (y1 - y0) * (0.22 + k * 0.19), 1, C));
        forms = [resample(A), resample(B), resample(C)];
        limes = [nearest(forms[0], W * 0.8, H * 0.67), nearest(forms[1], W * 0.82 + G, cy), nearest(forms[2], x0 + W * 0.06 + (x1 - x0 - W * 0.12) * 0.42, y0 + (y1 - y0) * 0.79)];
        if (!parts.length) parts = forms[0].map(p => ({ x: rnd() * W, y: rnd() * H, vx: 0, vy: 0 }));
        if (this.reduce) parts = forms[this.state.level].map(p => ({ x: p.x, y: p.y, vx: 0, vy: 0 }));
      },
      draw: (s) => {
        const ctx = s.ctx, f = forms[this.state.level] || forms[0], li = limes[this.state.level];
        if (this.reduce) parts = (forms[this.state.level] || []).map(p => ({ x: p.x, y: p.y, vx: 0, vy: 0 }));
        ctx.clearRect(0, 0, s.W, s.H);
        ctx.fillStyle = '#0d0f0e';
        for (let i = 0; i < parts.length; i++) {
          const p = parts[i], q = f[i];
          if (!this.reduce) { p.vx += (q.x - p.x) * 0.05; p.vy += (q.y - p.y) * 0.05; p.vx *= 0.78; p.vy *= 0.78; p.x += p.vx; p.y += p.vy; }
          if (i === li) continue;
          ctx.globalAlpha = 0.85; ctx.fillRect(p.x - 2.5, p.y - 2.5, 5, 5);
        }
        const L = parts[li];
        if (L) { ctx.globalAlpha = 1; ctx.fillStyle = '#c8e824'; ctx.fillRect(L.x - 4, L.y - 4, 8, 8); ctx.strokeStyle = '#0d0f0e'; ctx.lineWidth = 1; ctx.strokeRect(L.x - 4, L.y - 4, 8, 8); }
        ctx.globalAlpha = 1;
      }
    };
  }

  // ---------- AGENTES: flujo que se clasifica ----------
  flowScene() {
    let items = [], stack = [], review = [], last = 0, flash = null;
    const modes = [{ rate: 110, pass: 0.18, rev: 0.0 }, { rate: 180, pass: 0.55, rev: 0.3 }, { rate: 150, pass: 0.85, rev: 0.05 }, { rate: 220, pass: 0.7, rev: 0.2 }];
    return {
      build: () => { items = []; stack = []; review = []; },
      draw: (s) => {
        const ctx = s.ctx, W = s.W, H = s.H, now = performance.now(), m = modes[this.state.agent] || modes[0];
        if (this.lastAgent !== this.state.agent) { this.lastAgent = this.state.agent; items = []; stack = []; review = []; }
        const gx = W * 0.52, passY = H * 0.36, revY = H * 0.72;
        if (!this.reduce && now - last > m.rate) {
          last = now;
          const r = Math.random(), fate = r < m.pass ? 1 : r < m.pass + m.rev ? 2 : 0;
          items.push({ x: -6, y: H * (0.2 + Math.random() * 0.6), fate, a: 1, decided: false });
        }
        ctx.clearRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(13,15,14,0.35)'; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.moveTo(gx, H * 0.12); ctx.lineTo(gx, H * 0.88); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(13,15,14,0.10)'; ctx.fillRect(W * 0.62, passY, W * 0.3, 1); ctx.fillRect(W * 0.62, revY, W * 0.3, 1);
        ctx.fillStyle = '#0d0f0e';
        for (const it of items) {
          if (it.x < gx) { it.x += 2.2; }
          else {
            if (it.fate === 0) { it.y += 1.6; it.x += 0.6; it.a -= 0.03; }
            else { const ty = it.fate === 1 ? passY : revY; it.y += (ty - it.y) * 0.12; it.x += 2.6; }
          }
          if (it.fate && it.x > W * 0.62 && !it.done) { it.done = true; (it.fate === 1 ? stack : review).push(now); if (it.fate === 1) flash = now; }
          if (it.done) continue;
          ctx.globalAlpha = Math.max(0, it.a) * (it.x < gx ? 0.45 : 1);
          ctx.fillStyle = it.fate === 2 && it.x >= gx ? '#4a5a6e' : '#0d0f0e';
          ctx.fillRect(it.x - 3, it.y - 3, 6, 6);
        }
        items = items.filter(it => !it.done && it.a > 0 && it.x < W + 10);
        const drawStack = (arr, y, color, isPass) => {
          const cols = 18, G = 8, max = cols * 3;
          if (arr.length > max) arr.splice(0, arr.length - max);
          arr.forEach((ts, k) => {
            const x = W * 0.62 + (k % cols) * G + 4, yy = y - 6 - Math.floor(k / cols) * G;
            const isNew = isPass && k === arr.length - 1 && flash && now - flash < 700;
            ctx.globalAlpha = 1; ctx.fillStyle = isNew ? '#c8e824' : color; ctx.fillRect(x - 3, yy - 3, 6, 6);
            if (isNew) { ctx.strokeStyle = '#0d0f0e'; ctx.strokeRect(x - 3, yy - 3, 6, 6); }
          });
        };
        drawStack(stack, passY, '#0d0f0e', true);
        drawStack(review, revY, '#4a5a6e', false);
        ctx.globalAlpha = 1;
        if (this.reduce) { ctx.fillStyle = '#0d0f0e'; for (let k = 0; k < 24; k++) ctx.fillRect(W * 0.62 + (k % 18) * 8 + 1, passY - 9 - Math.floor(k / 18) * 8, 6, 6); }
      }
    };
  }

  // ---------- Transición en disolución de píxel ----------
  ditherScene(color, topDark) {
    return {
      animated: false,
      build: () => {},
      draw: (s) => {
        const ctx = s.ctx, G = 3, cols = Math.ceil(s.W / G), rows = Math.ceil(s.H / G), rnd = this.rand(topDark ? 11 : 23);
        ctx.clearRect(0, 0, s.W, s.H);
        for (let j = 0; j < rows; j++) {
          const t = (j + 0.5) / rows, u = topDark ? 1 - t : t;
          const p = u * u * (3 - 2 * u);
          const mid = 1 - Math.abs(u - 0.45) * 2.2;
          for (let i = 0; i < cols; i++) {
            const r = rnd(), x = i * G, y = j * G;
            if (r < p * 0.92) { ctx.globalAlpha = 0.35 + 0.65 * Math.min(1, p * 1.3); ctx.fillStyle = color; ctx.fillRect(x, y, G, G); }
            else if (mid > 0 && rnd() < mid * 0.05) { ctx.globalAlpha = 0.3 + rnd() * 0.35; ctx.fillStyle = '#c8e824'; ctx.fillRect(x, y, G, G); }
            else if (rnd() < p * 0.35) { ctx.globalAlpha = 0.08 + rnd() * 0.12; ctx.fillStyle = color; ctx.fillRect(x, y, G, G); }
          }
        }
        ctx.globalAlpha = 1;
      }
    };
  }

  chats = [
    [['in', 'Hola, vi el anuncio del desarrollo. ¿Qué precio tienen los de 2 recámaras?'], ['out', 'Hola. Los de 2 recámaras van de 3.4 a 3.9 MDP. ¿Lo buscas para vivir o para invertir, y con qué forma de pago?'], ['in', 'Para vivir. Tengo crédito Infonavit preaprobado.'], ['sys', 'Calificado · prioridad alta · asignado a ventas']],
    [['in', 'Te mando las facturas de octubre.'], ['out', 'Recibidas 48. Validé 46; 2 tienen un RFC que no coincide con el contrato.'], ['sys', '2 excepciones enviadas a revisión humana']],
    [['in', '¿Qué pasa si un cliente cancela el apartado?'], ['out', 'Se reembolsa el 100% si cancela dentro de 7 días. Después se retiene el 20%, según la política comercial v2.1, sección 4.'], ['sys', 'Fuente citada · Política comercial v2.1']],
    [['sys', 'Etapa 2 · avance 62% contra 70% planeado'], ['sys', 'Costo de acero 4.2% sobre presupuesto'], ['out', 'Ing. Ruiz: la Etapa 2 va 8 puntos atrás y el acero supera el umbral de 3%. Te dejo el detalle.'], ['sys', 'Alerta enviada al residente de obra']]
  ];

  scheduleLevel() {
    clearTimeout(this.lt);
    this.lt = setTimeout(() => { this.cycle++; this.setState(s => ({ level: (s.level + 1) % 3 })); this.scheduleLevel(); }, 4500);
  }

  renderVals() {
    const { panel, level, agent } = this.state;
    const panelData = [
      ['Estado de procesos', 'Qué está corriendo, cuánto atendió y qué requiere atención hoy.'],
      ['Tus reglas visibles', 'Umbrales y excepciones en lenguaje llano, editables, con historial de cambios.'],
      ['Desempeño en el tiempo', 'Precisión contra el banco de casos, mes con mes, con el detalle de los errores.'],
      ['Bandeja de decisiones', 'Lo ambiguo llega aquí. Tu equipo aprueba, corrige o rechaza en un clic.']
    ];
    const pk = panelData[panel][0];
    const siteOrder = ['Estado de procesos', 'Bandeja de decisiones', 'Tus reglas visibles', 'Desempeño en el tiempo'];
    const panelTabs = panelData.map(([label, desc], i) => {
      const on = i === panel;
      return {
        label, desc, selected: on ? 'true' : 'false',
        onClick: () => this.setState({ panel: i }),
        onCard: (e) => { e.preventDefault(); this.setState({ panel: i }); const el = this.winRef.current; if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: this.reduce ? 'auto' : 'smooth' }); },
        bg: on ? '#ffffff' : '#f4f4f3', color: on ? '#0d0f0e' : 'rgba(13,15,14,0.6)', border: on ? '#d3d2d0' : 'transparent', border2: on ? '#0d0f0e' : 'transparent', iconBg: on ? '#0d0f0e' : 'rgba(13,15,14,0.06)', iconFg: on ? '#c8e824' : 'rgba(13,15,14,0.4)',
        railBg: on ? 'rgba(255,255,255,0.14)' : 'transparent', railFg: on ? '#ffffff' : 'rgba(255,255,255,0.4)'
      };
    });
    const levelData = [
      ['01', 'Lo que tu empresa sabe', 'Catálogos, precios, políticas, contratos y el historial de casos resueltos. Consultable al instante, actualizable por tu equipo.'],
      ['02', 'Cómo tu empresa decide', 'Umbrales, prioridades, excepciones y rutas de escalamiento, escritos en lenguaje llano y editables sin tocar una línea de código.'],
      ['03', 'Cómo tu empresa habla', 'El tono, el formato y el estándar de calidad que aceptas, calibrados con ejemplos que tu propia gente aprobó.']
    ];
    const levels = levelData.map(([n, title, desc], i) => {
      const on = i === level;
      return {
        n, title, desc, pressed: on ? 'true' : 'false', opacity: on ? 1 : 0.45,
        onClick: () => { this.cycle++; this.setState({ level: i }); if (!this.reduce) this.scheduleLevel(); },
        bar: on ? React.createElement('span', { key: 'lv' + this.cycle, style: { display: 'block', height: '2px', background: '#0d0f0e', width: this.reduce ? '100%' : '0%', animation: this.reduce ? 'none' : 'swFill 4.5s linear forwards' } }) : null
      };
    });
    const st = {
      'En producción': ['#e6f0ec', '#1e6a52'],
      'En desarrollo': ['#e8ecf1', '#4a5a6e'],
      'Disponible': ['rgba(13,15,14,0.06)', '#0d0f0e']
    };
    const agentData = [
      ['01', 'Inmobiliario residencial', 'Califica y prioriza prospectos', 'Entran solicitudes por todos lados y nadie alcanza a contestarlas a tiempo.', 'Responde en segundos, califica con tu criterio y entrega al vendedor solo lo que vale su tiempo.', 'Perfilado automático operando en un desarrollo residencial.', 'En producción'],
      ['02', 'Fiscal / Contable', 'Procesa documentos y detecta riesgos', 'Revisar facturas, contratos y expedientes a mano es lento y se escapan cosas.', 'Extrae, valida y marca por prioridad de riesgo, con la excepción siempre a revisión humana.', 'En construcción.', 'En desarrollo'],
      ['03', 'Operación interna', 'Responde con el manual de la casa', 'Todo depende de la persona que se sabe las políticas y los precedentes.', 'Contesta sobre políticas, precios y casos anteriores usando los documentos de tu empresa.', 'Plantilla lista para implementar.', 'Disponible'],
      ['04', 'Seguimiento', 'Vigila y avisa antes del problema', 'Las desviaciones se descubren cuando ya costaron dinero.', 'Compara la operación contra lo planeado y alerta al responsable con el dato en la mano.', 'Plantilla lista para implementar.', 'Disponible']
    ];
    const agentTabs = agentData.map((a, i) => {
      const on = i === agent;
      return { n: a[0], label: a[1], selected: on ? 'true' : 'false', onClick: () => this.setState({ agent: i, chat: this.reduce ? 99 : 0 }), border: on ? '#0d0f0e' : 'transparent', color: on ? '#0d0f0e' : 'rgba(13,15,14,0.6)' };
    });
    const a = agentData[agent];
    const channels = ['WhatsApp · prospecto', 'Correo · contabilidad', 'Chat interno · manual', 'Alertas · obra'];
    const conv = this.chats[agent], shown = this.reduce ? conv.length : Math.min(this.state.chat, conv.length);
    const msgs = conv.slice(0, shown).map(([k, text], i) => {
      const isIn = k === 'in', isOut = k === 'out', last = i === shown - 1;
      return { text,
        align: isIn ? 'flex-start' : isOut ? 'flex-end' : 'flex-start', max: k === 'sys' ? '100%' : '86%',
        bg: isIn ? '#ffffff' : isOut ? '#0d0f0e' : 'transparent', fg: isOut ? '#ffffff' : '#0d0f0e',
        ring: isIn ? '0 0 0 1px #d3d2d0' : 'none', radius: k === 'sys' ? '0' : '12px', pad: k === 'sys' ? '2px 0' : '12px 14px',
        size: k === 'sys' ? '13px' : '14px', weight: k === 'sys' ? '500' : '400',
        dot: k === 'sys' ? React.createElement('span', { key: 'd', style: { flex: '0 0 auto', width: '6px', height: '6px', background: last && shown === conv.length ? '#c8e824' : '#0d0f0e' } }) : null };
    });
    const typing = !this.reduce && shown < conv.length ? React.createElement('span', { key: 'ty' + shown, style: { display: 'inline-flex', gap: '3px' } },
      [0, 1, 2].map(k => React.createElement('span', { key: k, style: { width: '5px', height: '5px', background: '#0d0f0e', animation: 'swBlink 1s ease-in-out infinite', animationDelay: (k * 0.15) + 's' } }))) : null;
    const chatPix = [0, 1, 2, 3].map(k => ({ c: k < shown ? '#0d0f0e' : 'rgba(13,15,14,0.15)' }));
    const levelPix = [...Array(9)].map((_, k) => ({ c: Math.floor(k / 3) <= level ? (k === (level + 1) * 3 - 1 ? '#c8e824' : '#0d0f0e') : 'rgba(13,15,14,0.15)' }));
    const livePixel = React.createElement('span', { key: 'live', style: { display: 'inline-block', width: '8px', height: '8px', background: '#c8e824', animation: this.reduce ? 'none' : 'swBlink 1.6s ease-in-out infinite' } });
    return {
      heroRef: this.heroRef, stripRef: this.stripRef, marquee: this.marquee(), stageRef: this.stageRef, footRef: this.footRef, formRef: this.formRef, dotRef: this.dotRef, textRef: this.textRef, winRef: this.winRef,
      leakRef: this.leakRef, morphRef: this.morphRef, flowRef: this.flowRef, dither1Ref: this.dither1Ref, dither2Ref: this.dither2Ref,
      onMove: (e) => { this.mouse.cx = e.clientX; this.mouse.cy = e.clientY; },
      onLeave: () => { this.mouse.cx = -1e5; this.mouse.cy = -1e5; },
      onSubmit: (e) => e.preventDefault(),
      livePixel, panelTabs, panelCards: siteOrder.map(l => panelTabs[panelData.findIndex(p => p[0] === l)]), levels, agentTabs,
      msgs, typing, chatPix, levelPix, levelLabel: ['Nivel 01 · lo que sabe', 'Nivel 02 · cómo decide', 'Nivel 03 · cómo habla'][level], n0: level === 0, n1: level === 1, n2: level === 2,
      agent: { channel: channels[agent], title: a[2], problem: a[3], does: a[4], caption: a[5], status: a[6], statusBg: st[a[6]][0], statusFg: st[a[6]][1] },
      q0: pk === 'Estado de procesos', q1: pk === 'Bandeja de decisiones', q2: pk === 'Tus reglas visibles', q3: pk === 'Desempeño en el tiempo',
      crumb: { 'Estado de procesos': 'Resumen', 'Tus reglas visibles': 'Criterio', 'Desempeño en el tiempo': 'Desempeño', 'Bandeja de decisiones': 'Bandeja de decisiones' }[pk],
      ...(() => {
        const act = { 'Estado de procesos': 'Resumen', 'Tus reglas visibles': 'Reglas', 'Desempeño en el tiempo': 'Versiones', 'Bandeja de decisiones': 'Registro' }[pk];
        const it = (label) => { const on = label === act; return { label, bg: on ? '#ffffff' : 'transparent', ring: on ? '0 0 0 1px #d3d2d0' : 'none', color: on ? '#0d0f0e' : 'rgba(13,15,14,0.68)', weight: on ? '500' : '400', dot: on ? '#c8e824' : 'rgba(13,15,14,0.35)' }; };
        return { sideA: [it('Resumen')], sideB: [it('Reglas')], sideC: [it('Versiones'), it('Registro')], sideD: [it('Lo que ve el motor')] };
      })()
    };
  }
}
