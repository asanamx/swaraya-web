'use client';

/**
 * Bitacora · registro de decisiones de ejemplo junto al campo de bits.
 * Tres líneas en mono; cada pocos segundos entra una nueva abajo y la más
 * vieja se va. Al entrar una decisión, el bit lima del campo parpadea dos
 * veces (onDecision): el único lima sigue siendo ese bit.
 * Con prefers-reduced-motion queda fija en las tres primeras líneas.
 */
import { useEffect, useState } from 'react';

const EVENTOS = [
  ['Cotización #1182', 'aprobada'],
  ['Factura fuera de rango', 'a revisión humana'],
  ['Cita reprogramada', 'confirmada'],
  ['Prospecto por WhatsApp', 'calificado'],
  ['Contrato sin firma', 'recordatorio enviado'],
  ['Pago duplicado', 'detenido'],
  ['Pedido #4471', 'asignado a ruta 3'],
  ['Queja de cliente', 'escalada a gerencia'],
];
const VISIBLES = 3;
const PASO_MS = 3200;
const hora = (n) => {
  const m = 9 * 60 + 41 + n * 2;
  return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

const CSS = `
.bt{width:360px;font-family:var(--f-mono);font-size:11px;line-height:1.5;letter-spacing:.02em;color:var(--text-3)}
.bt-h{display:flex;justify-content:space-between;text-transform:uppercase;letter-spacing:.12em;font-size:10px;padding-bottom:8px;border-bottom:1px solid var(--line-2)}
.bt ol{list-style:none;margin:0;padding:0}
.bt li{display:grid;grid-template-columns:40px 1fr;gap:10px;padding:7px 0;border-bottom:1px solid var(--line)}
.bt li b{font-weight:400;color:var(--text-2)}
.bt li:last-child b{color:var(--text)}
@keyframes bt-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.bt li.bt-new{animation:bt-in .45s cubic-bezier(.2,.7,.2,1) both}
@media (prefers-reduced-motion:reduce){.bt li.bt-new{animation:none}}
`;

export default function Bitacora({ onDecision }) {
  const [n, setN] = useState(VISIBLES); // índice del siguiente evento

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => { setN((k) => k + 1); onDecision?.(); }, PASO_MS);
    return () => clearInterval(id);
  }, [onDecision]);

  const filas = Array.from({ length: VISIBLES }, (_, i) => n - VISIBLES + i);

  return (
    <div className="bt" aria-label="Bitácora de decisiones de ejemplo">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="bt-h"><span>Así decide un agente</span><span>ejemplo</span></div>
      <ol>
        {filas.map((k, i) => {
          const [dato, decision] = EVENTOS[k % EVENTOS.length];
          return (
            <li key={k} className={i === VISIBLES - 1 && n > VISIBLES ? 'bt-new' : undefined}>
              <span>{hora(k)}</span>
              <span>{dato} → <b>{decision}</b></span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
