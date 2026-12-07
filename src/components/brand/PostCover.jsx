/**
 * <PostCover src seed ratio cols tint animate fill side /> · portada de post.
 * Foto en duotono (gris + multiply + lighten carbón) con capa de bits encima.
 *  - tint:    'lima' (luces en lima #C8E824) | 'marfil' (luces en marfil)
 *  - cols:    columnas de la rejilla de bits (más columnas = bits más chicos)
 *  - animate: los bits se encienden una sola vez, en orden (sin bucle);
 *             con prefers-reduced-motion aparecen ya en su estado final
 *  - fill:    ocupa todo el contenedor (para usarla como fondo)
 *  - side:    'izq' | 'der' fuerza el lado donde se agrupan los bits
 * Determinista por semilla (igual en servidor y cliente). Sin foto → BitCover.
 */
import BitCover from './BitCover';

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

const CSS = `
@keyframes pcvIn{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}
.pcv-anim .pcv-b{opacity:0;transform-box:fill-box;transform-origin:center;animation:pcvIn .32s cubic-bezier(.2,.7,.2,1) forwards;animation-delay:calc(var(--i) * 14ms + 200ms)}
@media (prefers-reduced-motion:reduce){.pcv-anim .pcv-b{animation:none;opacity:1;transform:none}}
`;

const PostCover = ({
  src, seed = 'swaraya', ratio = '16 / 10', alt = '', width = 900, className, priority = false,
  cols = 24, tint = 'lima', animate = false, fill = false, side, style,
}) => {
  if (!src) return fill ? null : <BitCover seed={seed} ratio={ratio} />;
  const [rw, rh] = ratio.split('/').map((n) => parseFloat(n));
  const rows = Math.max(4, Math.round((cols * rh) / rw));
  const r = rng(String(seed));
  const ladoAzar = r() < 0.5 ? 'izq' : 'der';
  const lado = side || ladoAzar;
  const cells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const bias = lado === 'izq' ? 1 - x / cols : x / cols;
      if (r() < 0.3 * bias * bias) cells.push([x, y]);
    }
  }
  const sig = cells.length ? Math.floor(r() * cells.length) : -1;
  // Orden de encendido: barrido desde el lado de los bits hacia el centro.
  const orden = cells.map(([x, y], i) => ({ i, d: (lado === 'izq' ? x : cols - x) + y * 0.35 }))
    .sort((a, b) => a.d - b.d).reduce((m, o, n) => { m[o.i] = n; return m; }, {});
  const url = src.includes('cdn.sanity.io') ? `${src}?w=${width}&auto=format&q=80` : src;
  const luz = tint === 'lima' ? '#C8E824' : '#F2F1EB';

  const box = fill
    ? { position: 'absolute', inset: 0 }
    : { position: 'relative', aspectRatio: ratio };

  return (
    <div className={`${animate ? 'pcv-anim ' : ''}${className || ''}`} style={{ ...box, overflow: 'hidden', background: '#101010', isolation: 'isolate', ...style }}>
      {animate && <style dangerouslySetInnerHTML={{ __html: CSS }} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.1)' }}
      />
      <span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: luz, mixBlendMode: 'multiply' }} />
      <span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: '#101010', mixBlendMode: 'lighten' }} />
      <svg viewBox={`0 0 ${cols * 10} ${rows * 10}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {cells.map(([x, y], i) => (
          i === sig ? (
            <g key={i} className="pcv-b" style={{ '--i': orden[i] }}>
              <rect x={x * 10 + 2} y={y * 10 + 2} width="6" height="6" fill="#C8E824" />
              <rect x={x * 10 + 2.2} y={y * 10 + 2.2} width="5.6" height="5.6" fill="none" stroke="rgba(16,16,16,.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </g>
          ) : (
            <rect key={i} className="pcv-b" style={{ '--i': orden[i] }} x={x * 10 + 2} y={y * 10 + 2} width="6" height="6" fill="#101010" fillOpacity=".9" />
          )
        ))}
      </svg>
    </div>
  );
};

export default PostCover;
