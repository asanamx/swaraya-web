/**
 * Bitacora · pie del campo de bits: una sola línea con la decisión más
 * reciente (ilustrativa), en el gris tenue de las notas. Sin encabezado ni
 * divisores. La controla el Hero: cambia cuando el lima termina de parpadear.
 */
export const EVENTOS = [
  ['Cotización #1182', 'aprobada'],
  ['Factura fuera de rango', 'a revisión'],
  ['Cita reprogramada', 'confirmada'],
  ['Prospecto por WhatsApp', 'calificado'],
  ['Contrato sin firma', 'recordatorio enviado'],
  ['Pago duplicado', 'detenido'],
  ['Pedido #4471', 'asignado a ruta 3'],
  ['Queja de cliente', 'escalada'],
];

const hora = (n) => {
  const m = 9 * 60 + 41 + n * 2;
  return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

const CSS = `
.bt{margin:0;font-family:var(--f-mono);font-size:11px;line-height:1.5;letter-spacing:.02em;color:var(--text-3);text-align:right;white-space:nowrap}
.bt b{font-weight:400;color:var(--text-2)}
@keyframes bt-in{from{opacity:0}to{opacity:1}}
.bt-new{animation:bt-in .5s cubic-bezier(.2,.7,.2,1) both}
@media (prefers-reduced-motion:reduce){.bt-new{animation:none}}
`;

export default function Bitacora({ n = 0 }) {
  const [dato, decision] = EVENTOS[n % EVENTOS.length];
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <p key={n} className={`bt${n > 0 ? ' bt-new' : ''}`}>
        {hora(n)} · {dato} → <b>{decision}</b>
      </p>
    </>
  );
}
