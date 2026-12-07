/**
 * <BitCover seed="slug" ratio="16 / 10" zoom={1} /> · portada generada v10.
 * Rejilla de bits 10×6 (~30% en var(--text), uno en var(--signal)),
 * determinista por semilla: igual en servidor y cliente (sin hidratación rota).
 */
const rng = (seed) => {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const BitCover = ({ seed = 'swaraya', ratio = '16 / 10', zoom = 1, className, style }) => {
  const r = rng(String(seed));
  const cells = Array.from({ length: 60 }, (_, i) => ({ i, on: r() < 0.3 }));
  const sig = Math.floor(r() * 60);
  // viewBox proporcional a la relación pedida; la rejilla (120×72) queda centrada.
  const [rw, rh] = ratio.split('/').map((n) => parseFloat(n));
  const H = Math.round(100 * zoom); // zoom > 1 = bits más pequeños en portadas anchas
  const W = Math.round((H * rw) / rh);
  const ox = (W - 116) / 2;
  const oy = (H - 68) / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" className={className} style={{ display: 'block', aspectRatio: ratio, ...style }} aria-hidden="true">
      {cells.map(({ i, on }) => {
        const x = ox + (i % 10) * 12;
        const y = oy + Math.floor(i / 10) * 12;
        if (i === sig) {
          // Bit lima sobre fondo claro: línea suave de 1 px por dentro (equivale a
          // box-shadow: inset 0 0 0 1px rgba(16,16,16,.22)); nunca negra.
          return (
            <g key={i}>
              <rect x={x} y={y} width="8" height="8" fill="var(--signal)" />
              <rect x={x + 0.2} y={y + 0.2} width="7.6" height="7.6" fill="none" stroke="rgba(16,16,16,.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </g>
          );
        }
        return on ? <rect key={i} x={x} y={y} width="8" height="8" fill="var(--text)" /> : null;
      })}
    </svg>
  );
};

export default BitCover;
