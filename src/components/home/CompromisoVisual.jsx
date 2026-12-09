/**
 * Diagramas de bits para cada compromiso (260×160).
 * Se animan cuando su slide está activa (.cp-slide.on). El estado base es
 * el estado final, así que con prefers-reduced-motion se ve completo y quieto.
 * Negro = dato / sistema · contorno = dato sin procesar · lima = la decisión / la persona.
 */

export const VISUAL_CSS = `
.cv{display:block;width:100%;height:auto;overflow:visible}
.cv text{font-family:var(--f-mono);font-size:9px;letter-spacing:.06em;fill:var(--text-3);text-transform:uppercase}
.cv .b{fill:var(--text);stroke:var(--text);stroke-width:1}
.cv .o{fill:none;stroke:var(--text);stroke-width:1}
.cv .ln{fill:none;stroke:var(--line-2);stroke-width:1}
.cv .dash{stroke:var(--text);stroke-dasharray:3 3}
.cv .lima{fill:var(--signal);stroke:var(--text);stroke-width:1}
.cv .mv,.cv .gb,.cv .cs,.cv .mt,.cv .ag,.cv .ap{transform-box:fill-box}

/* 1 · Contexto: datos sueltos que se ordenan en un bloque */
@keyframes cvJunta{0%{transform:translate(var(--dx),var(--dy));fill-opacity:0}70%{transform:none;fill-opacity:0}100%{transform:none;fill-opacity:1}}
@keyframes cvAparece{0%,100%{opacity:1}}
@keyframes cvIn{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}
.cp-slide.on .cv .gb{animation:cvJunta 1.6s cubic-bezier(.5,0,.2,1) both;animation-delay:var(--d)}
.cp-slide.on .cv .ap{transform-origin:center;animation:cvIn .35s ease-out both;animation-delay:var(--d,2s)}

/* 2 · Criterio: el bit pasa por la regla y sale resuelto o escalado */
@keyframes cvSube{0%{transform:none;opacity:0}6%{opacity:1}40%{transform:translateX(100px)}55%{transform:translateX(150px)}78%{transform:translate(212px,-38px);opacity:1}86%,100%{transform:translate(212px,-38px);opacity:0}}
@keyframes cvBaja{0%{transform:none;opacity:0}6%{opacity:1}40%{transform:translateX(100px)}55%{transform:translateX(150px)}78%{transform:translate(212px,38px);opacity:1}86%,100%{transform:translate(212px,38px);opacity:0}}
.cp-slide.on .cv .mv.up{animation:cvSube 3.4s linear infinite both}
.cp-slide.on .cv .mv.dn{animation:cvBaja 3.4s linear 1.7s infinite both}
.cv .mv{opacity:0}

/* 3 · Integración: el bit recorre los sistemas que ya existen */
@keyframes cvRecorre{0%,12%{transform:none}20%,32%{transform:translateX(52px)}40%,52%{transform:translateX(104px)}60%,72%{transform:translateX(156px)}80%,100%{transform:translateX(208px)}}
.cp-slide.on .cv .mv.rc{opacity:1;animation:cvRecorre 5s cubic-bezier(.6,0,.3,1) infinite both}
.cv .mv.rc{opacity:1}

/* 4 · Medición: casos probados, medidor que cruza el umbral, salida */
@keyframes cvCaso{from{fill-opacity:0}to{fill-opacity:1}}
@keyframes cvMide{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.cp-slide.on .cv .cs{animation:cvCaso .2s linear both;animation-delay:var(--d)}
.cv .mt{transform-origin:bottom}
.cp-slide.on .cv .mt{animation:cvMide 1.8s cubic-bezier(.4,0,.2,1) .4s both}

/* 5 · Amplificación: la persona al centro, los agentes trabajan para ella */
@keyframes cvLate{0%,100%{opacity:1}50%{opacity:.3}}
.cp-slide.on .cv .ag{animation:cvLate 3.2s ease-in-out infinite;animation-delay:var(--d)}

@media (prefers-reduced-motion:reduce){
  .cv *{animation:none !important}
  .cv .mv.up{opacity:1;transform:translate(212px,-38px)}
}
`;

const S = 14;

function Contexto() {
  // bloque 3×3 + bit lima de salida, como en el logotipo
  const pos = [];
  const disp = [[-176, -34], [-150, 30], [-128, -50], [-168, 46], [-118, 4], [-142, -12], [-180, 10], [-124, 52], [-156, -46]];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) pos.push([180 + c * 18, 52 + r * 18]);
  return (
    <svg className="cv" viewBox="0 0 260 160" aria-hidden="true">
      {pos.map(([x, y], k) => (
        <rect key={k} className="b gb" x={x} y={y} width={S} height={S}
          style={{ '--dx': `${disp[k][0]}px`, '--dy': `${disp[k][1]}px`, '--d': `${k * 0.07}s` }} />
      ))}
      <rect className="lima ap" x={236} y={32} width={S} height={S} style={{ '--d': '2s' }} />
      <text x="0" y="152">productos · clientes · estrategia</text>
      <text x="180" y="124">contexto</text>
    </svg>
  );
}

function Criterio() {
  return (
    <svg className="cv" viewBox="0 0 260 160" aria-hidden="true">
      <polyline className="ln" points="24,80 110,80" />
      <polyline className="ln" points="124,80 160,80 222,42" />
      <polyline className="ln" points="160,80 222,118" />
      <rect className="o" x={10} y={73} width={S} height={S} />
      {[55, 73, 91].map((y) => <rect key={y} className="b" x={110} y={y} width={S} height={S} />)}
      <rect className="b" x={222} y={35} width={S} height={S} />
      <rect className="o" x={222} y={111} width={S} height={S} />
      <rect className="lima mv up" x={10} y={73} width={S} height={S} />
      <rect className="lima mv dn" x={10} y={73} width={S} height={S} />
      <text x="0" y="112">dato</text>
      <text x="104" y="126">regla</text>
      <text x="182" y="24">resuelve</text>
      <text x="170" y="148">escala a persona</text>
    </svg>
  );
}

function Integracion() {
  const xs = [10, 62, 114, 166, 218];
  const lab = ['crm', 'erp', 'correo', 'chat', 'equipo'];
  return (
    <svg className="cv" viewBox="0 0 260 160" aria-hidden="true">
      <polyline className="ln" points="36,73 218,73" />
      {xs.map((x, k) => (
        <g key={x}>
          <rect className="o" x={x} y={60} width={26} height={26} />
          <text x={x + 13} y={106} textAnchor="middle">{lab[k]}</text>
        </g>
      ))}
      <rect className="lima mv rc" x={18} y={68} width={10} height={10} />
      <text x="10" y="40">tus sistemas actuales</text>
    </svg>
  );
}

function Medicion() {
  const fallan = new Set([6, 19, 30]);
  const casos = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) casos.push([10 + c * 14, 34 + r * 14, r * 8 + c]);
  return (
    <svg className="cv" viewBox="0 0 260 160" aria-hidden="true">
      {casos.map(([x, y, k]) => (
        fallan.has(k)
          ? <rect key={k} className="o" x={x} y={y} width={10} height={10} />
          : <rect key={k} className="b cs" x={x} y={y} width={10} height={10} style={{ '--d': `${k * 0.03}s` }} />
      ))}
      <rect className="o" x={150} y={30} width={18} height={90} />
      <rect className="b mt" x={150} y={41} width={18} height={79} />
      <line className="dash" x1={142} y1={48} x2={176} y2={48} />
      <text x="180" y="51">umbral</text>
      <rect className="lima ap" x={224} y={92} width={S} height={S} style={{ '--d': '2.3s' }} />
      <text x="10" y="120">banco de casos</text>
      <text x="196" y="124">producción</text>
    </svg>
  );
}

function Amplificacion() {
  const cx = 130, cy = 72;
  const ags = Array.from({ length: 8 }, (_, k) => {
    const a = (k / 8) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * 92, cy + Math.sin(a) * 50];
  });
  return (
    <svg className="cv" viewBox="0 0 260 160" aria-hidden="true">
      {ags.map(([x, y], k) => <line key={`l${k}`} className="ln" x1={x} y1={y} x2={cx} y2={cy} />)}
      {ags.map(([x, y], k) => (
        <rect key={k} className="b ag" x={x - 6} y={y - 6} width={12} height={12} style={{ '--d': `${k * 0.4}s` }} />
      ))}
      <rect className="lima" x={cx - 11} y={cy - 11} width={22} height={22} />
      <text x={cx} y={cy + 28} textAnchor="middle">persona</text>
      <text x="260" y="156" textAnchor="end">agentes</text>
    </svg>
  );
}

const VISTAS = [Contexto, Criterio, Integracion, Medicion, Amplificacion];

export default function CompromisoVisual({ k }) {
  const V = VISTAS[k];
  return V ? <V /> : null;
}
