/**
 * <PostCover src={url} seed="slug" ratio="16 / 10" /> · portada de post v10.
 * Foto en duotono carbón → marfil (gris + multiply marfil + lighten carbón)
 * con una capa de bits encima: rejilla 16×10, ~18% de celdas en carbón y una
 * sola en lima (con línea suave de 1 px por dentro: va sobre fondo claro).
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

const COLS = 16;

const PostCover = ({ src, seed = 'swaraya', ratio = '16 / 10', alt = '', width = 900, className, priority = false }) => {
  if (!src) return <BitCover seed={seed} ratio={ratio} />;
  const [rw, rh] = ratio.split('/').map((n) => parseFloat(n));
  const rows = Math.max(4, Math.round((COLS * rh) / rw));
  const r = rng(String(seed));
  // Los bits se concentran en una franja (izquierda o derecha) para dejar ver la foto.
  const side = r() < 0.5 ? 0 : 1;
  const cells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < COLS; x++) {
      const bias = side === 0 ? 1 - x / COLS : x / COLS;
      if (r() < 0.34 * bias * bias) cells.push([x, y]);
    }
  }
  const sig = cells.length ? Math.floor(r() * cells.length) : -1;
  const url = src.includes('cdn.sanity.io') ? `${src}?w=${width}&auto=format&q=80` : src;

  return (
    <div className={className} style={{ position: 'relative', aspectRatio: ratio, overflow: 'hidden', background: '#101010', isolation: 'isolate' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.08)' }}
      />
      <span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: '#F2F1EB', mixBlendMode: 'multiply' }} />
      <span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: '#101010', mixBlendMode: 'lighten' }} />
      <svg viewBox={`0 0 ${COLS * 10} ${rows * 10}`} preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {cells.map(([x, y], i) => (
          i === sig ? (
            <g key={i}>
              <rect x={x * 10 + 1.5} y={y * 10 + 1.5} width="7" height="7" fill="var(--signal)" />
              <rect x={x * 10 + 1.7} y={y * 10 + 1.7} width="6.6" height="6.6" fill="none" stroke="rgba(16,16,16,.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </g>
          ) : (
            <rect key={i} x={x * 10 + 1.5} y={y * 10 + 1.5} width="7" height="7" fill="#101010" fillOpacity=".88" />
          )
        ))}
      </svg>
    </div>
  );
};

export default PostCover;
