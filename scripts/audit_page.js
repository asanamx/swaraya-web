// Auditoría en navegador (se inyecta con page.evaluate). Devuelve hallazgos.
(() => {
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const mix = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  const bgOf = (el) => {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      const c = parse(cs.backgroundColor);
      if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; }
      if (cs.backgroundImage && cs.backgroundImage.includes('gradient') && !(c && c.a > 0)) {
        const m = cs.backgroundImage.match(/#[0-9a-f]{6}|rgba?\([^)]+\)/gi); if (m) { const h = m[m.length - 1]; const cc = h.startsWith('#') ? { r: parseInt(h.slice(1, 3), 16), g: parseInt(h.slice(3, 5), 16), b: parseInt(h.slice(5, 7), 16), a: 1 } : parse(h); if (cc && cc.a >= 1) { layers.push(cc); break; } }
      }
    }
    let base = { r: 255, g: 255, b: 255, a: 1 };
    for (let i = layers.length - 1; i >= 0; i--) base = mix(layers[i], base);
    return base;
  };
  const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0.05; };
  const LIME = 'rgb(200, 232, 36)';
  const out = { lime: [], contrast: [], wideP: [], buttons: [] };
  document.querySelectorAll('body *').forEach((el) => {
    if (el.closest('canvas') || el.tagName === 'CANVAS' || el.closest('[aria-hidden="true"][inert]')) return;
    if (!vis(el)) return;
    const cs = getComputedStyle(el);
    const hits = [];
    if (cs.backgroundColor === LIME) hits.push('bg');
    if (cs.color === LIME && el.textContent.trim()) hits.push('color');
    if (cs.fill === LIME && el instanceof SVGElement) hits.push('fill');
    ['Top', 'Bottom', 'Left', 'Right'].forEach((s) => { if (cs[`border${s}Color`] === LIME && parseFloat(cs[`border${s}Width`]) > 0) hits.push('border'); });
    if (hits.length) out.lime.push(`${hits.join('+')} · ${(el.closest('[data-testid]')?.getAttribute('data-testid') || '')} · ${el.tagName} · ${(el.textContent || '').trim().slice(0, 30)}`);
    // texto directo
    const direct = Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim());
    if (direct && !el.closest('svg')) {
      const fg = parse(cs.color); const bg = bgOf(el);
      const f = mix({ ...fg, a: fg.a * parseFloat(cs.opacity) }, bg);
      const L1 = lum(f), L2 = lum(bg); const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      const size = parseFloat(cs.fontSize), w = parseInt(cs.fontWeight, 10);
      const large = size >= 24 || (size >= 18.66 && w >= 700);
      if (ratio < (large ? 3 : 4.5)) out.contrast.push(`${ratio.toFixed(2)} · ${size}px · ${(el.closest('[data-testid]')?.getAttribute('data-testid') || el.closest('section')?.id || '')} · ${el.textContent.trim().slice(0, 40)}`);
    }
    if (el.tagName === 'P' && el.getBoundingClientRect().width > 591 && !el.closest('[data-testid=hero-product-window],[data-testid=agent-console],[data-testid^=nivel-mockup]')) {
      out.wideP.push(`${Math.round(el.getBoundingClientRect().width)} · ${(el.closest('section')?.id || el.closest('[data-testid]')?.getAttribute('data-testid') || '')} · ${el.textContent.trim().slice(0, 40)}`);
    }
    if ((el.tagName === 'BUTTON' || el.tagName === 'A') && el.classList.contains('btn') && !el.closest('[data-testid=hero-product-window],[data-testid^=nivel-mockup]')) {
      out.buttons.push(`${Math.round(el.getBoundingClientRect().height)} · ${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 28)}`);
    }
  });
  out.sw = document.documentElement.scrollWidth; out.vw = document.documentElement.clientWidth;
  return out;
})()
