'use client';

/**
 * Agentes · v10 (06-agentes.png) · día.
 * Pestañas → columnas 1 (ficha) y 2 (chat). La tarjeta lima es fija.
 * La pluma (cinabrio en día) se dibuja una vez al entrar en pantalla.
 */
import { useState } from 'react';
import useReveal from '@/hooks/useReveal';
import { Bit, Folio, Kicker, PenMark } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';

const AGENTES = [
  { n: '01', tab: 'Ventas', t: 'Califica y prioriza prospectos', p: 'Entran solicitudes por todos lados y nadie alcanza a contestarlas a tiempo.', h: 'Responde en segundos, califica con tu criterio y entrega al vendedor solo lo que vale su tiempo.', c: 'Perfilado automático operando en un desarrollo residencial.', s: 'En producción', ch: 'WhatsApp · prospecto',
    chat: [['in', 'Hola, vi el anuncio del desarrollo. ¿Qué precio tienen los de 2 recámaras?'], ['out', 'Hola. Los de 2 recámaras van de 3.4 a 3.9 MDP. ¿Lo buscas para vivir o para invertir, y con qué forma de pago?'], ['in', 'Para vivir. Tengo crédito Infonavit preaprobado.'], ['sys', 'Calificado · prioridad alta · a ventas']] },
  { n: '02', tab: 'Administración y finanzas', t: 'Procesa documentos y detecta riesgos', p: 'Revisar facturas, contratos y expedientes a mano es lento y se escapan cosas.', h: 'Extrae, valida y marca por prioridad de riesgo, con la excepción siempre a revisión humana.', c: 'En construcción.', s: 'En desarrollo', ch: 'Correo · administración',
    chat: [['in', 'Te mando las facturas de octubre.'], ['out', 'Recibidas 48. Validé 46; 2 tienen un RFC que no coincide con el contrato.'], ['sys', '2 excepciones enviadas a revisión humana']] },
  { n: '03', tab: 'Conocimiento interno', t: 'Responde con el manual de la casa', p: 'Todo depende de la persona que se sabe las políticas y los precedentes.', h: 'Contesta sobre políticas, precios y casos anteriores usando los documentos de tu empresa.', c: 'Plantilla lista para implementar.', s: 'Disponible', ch: 'Chat interno · manual',
    chat: [['in', '¿Qué pasa si un cliente cancela el apartado?'], ['out', 'Se reembolsa el 100% si cancela dentro de 7 días. Después se retiene el 20%, según la política comercial v2.1, sección 4.'], ['sys', 'Fuente citada · Política comercial v2.1']] },
  { n: '04', tab: 'Control y seguimiento', t: 'Vigila y avisa antes del problema', p: 'Las desviaciones se descubren cuando ya costaron dinero.', h: 'Compara la operación contra lo planeado y alerta al responsable con el dato en la mano.', c: 'Plantilla lista para implementar.', s: 'Disponible', ch: 'Alertas · operación',
    chat: [['sys', 'Proyecto Norte · avance 62% contra 70% planeado'], ['sys', 'Costo de insumos 4.2% sobre presupuesto'], ['out', 'Laura: el proyecto Norte va 8 puntos atrás y los insumos superan el umbral de 3%. Te dejo el detalle.'], ['sys', 'Alerta enviada a la responsable del proyecto']] },
];

const CSS = `
.ag-top{display:flex;justify-content:space-between;align-items:flex-end;gap:48px}
.ag-h2{font-size:56px;margin:22px 0 0}
.ag-lead{font-family:var(--f-ui);font-size:16px;line-height:1.65;color:var(--text-2);max-width:430px;margin:0 0 8px}
.ag-tabs{display:flex;gap:60px;margin-top:56px;border-bottom:1px solid var(--line-2);overflow-x:auto}
.ag-tab{display:inline-flex;align-items:baseline;gap:10px;padding:0 0 16px;margin-bottom:-1px;background:none;border:0;border-bottom:2px solid transparent;cursor:pointer;font-family:var(--f-ui);font-size:16px;font-weight:500;color:var(--text-3);white-space:nowrap}
.ag-tab[aria-selected="true"]{font-weight:700;color:var(--text);border-bottom-color:var(--text)}
.ag-tab .n{font-family:var(--f-mono);font-size:11px;font-weight:400;color:var(--text-3)}
.ag-body{display:grid;grid-template-columns:1fr 520px 300px;gap:40px;margin-top:44px;align-items:start}
.ag-t{font-size:30px;margin:0;line-height:1.08}
.ag-dl{display:grid;grid-template-columns:110px 1fr;row-gap:22px;margin:34px 0 0}
.ag-dl dt{color:var(--text-3);padding-top:4px}
.ag-dl dd{margin:0;font-family:var(--f-ui);font-size:15px;line-height:1.55}
.ag-chat{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:22px 22px 26px;display:flex;flex-direction:column;gap:14px;min-height:340px}
.ag-b{max-width:78%;padding:12px 14px;font-family:var(--f-ui);font-size:14px;line-height:1.5}
.ag-in{align-self:flex-start;background:var(--surface-2);border-radius:12px 12px 12px 3px}
.ag-out{align-self:flex-end;background:var(--text);color:var(--bg);border-radius:12px 12px 3px 12px}
.ag-sys{align-self:flex-start;display:inline-flex;align-items:center;gap:10px;color:var(--text-2)}
.ag-chip{position:relative;align-self:flex-start;margin:8px 0 0 18px;display:inline-flex;align-items:center;gap:10px;height:28px;padding:0 12px;background:var(--signal);color:var(--on-signal);border-radius:3px}
.ag-pen{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none}
.ag-pen .pen{stroke-dasharray:1;stroke-dashoffset:1}
.ag-pen.on .pen{stroke-dashoffset:0;transition:stroke-dashoffset .7s var(--ease-stroke)}
.ag-cta{background:var(--signal);color:var(--on-signal);border-radius:10px;padding:24px}
.ag-cta h3{font-size:26px;margin:18px 0 0;line-height:1.08}
.ag-cta p{font-family:var(--f-ui);font-size:14px;line-height:1.6;margin:18px 0 0}
.ag .ag-btn{margin-top:22px;display:flex;align-items:center;justify-content:center;height:40px;border-radius:4px;background:#101010;color:var(--signal);font-family:var(--f-ui);font-size:14px;font-weight:600}
.ag .ag-btn:hover{color:var(--signal);background:#272727}
@media (prefers-reduced-motion:reduce){.ag-pen .pen{stroke-dashoffset:0;transition:none}}
@media (max-width:1200px){.ag-body{grid-template-columns:1fr 1fr}.ag-cta{grid-column:1/-1}}
@media (max-width:900px){.ag-top{flex-direction:column;align-items:flex-start;gap:20px}.ag-h2{font-size:34px}.ag-body{grid-template-columns:1fr}.ag-tabs{gap:28px}}
@media (max-width:900px){.ag-tabs{display:grid;grid-template-columns:1fr 1fr;gap:0 16px;overflow:visible;border-bottom:0}.ag-tab{white-space:normal;text-align:left;padding:14px 0;border-bottom:1px solid var(--line-2);margin-bottom:0;font-size:14px}.ag-tab[aria-selected="true"]{border-bottom:2px solid var(--text)}.ag-pen{width:min(300px,calc(100vw - 60px));height:auto}}
`;

const ESTADO_BIT = { 'En producción': 'ink', 'En desarrollo': 'off', Disponible: 'off' };

export default function Agentes() {
  const [i, setI] = useState(0);
  const [chatRef, drawn] = useReveal();
  const a = AGENTES[i];
  const last = a.chat[a.chat.length - 1];
  const cuerpo = last[0] === 'sys' ? a.chat.slice(0, -1) : a.chat;


  return (
    <section data-theme="dia" id="agentes" data-screen-label="Agentes" className="sx ag" data-testid="intelligence-showcase-section">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Folio n="05" total="11" label="Agentes" className="sx-folio" />
      <div className="sx-in">
        <div className="ag-top">
          <div>
            <Kicker bit="ink">Agentes</Kicker>
            <RevealTitle className="display ag-h2" data-testid="showcase-headline" lines={['Cuatro formas', 'de empezar.']} />
          </div>
          <p className="ag-lead">Cada una es una plantilla probada que se reconfigura con tu criterio. Implementamos un proceso a la vez, con medición antes y después.</p>
        </div>

        <div className="ag-tabs" role="tablist" aria-label="Agentes">
          {AGENTES.map((x, k) => (
            <button key={x.n} type="button" role="tab" className="ag-tab" aria-selected={k === i ? 'true' : 'false'} onClick={() => setI(k)} data-testid={`agent-console-tab-${x.n}`}>
              <span className="n">{x.n}</span>{x.tab}
            </button>
          ))}
        </div>

        <div className="ag-body" role="tabpanel">
          <div>
            <h3 className="display ag-t">{a.t}</h3>
            <dl className="ag-dl">
              <dt className="mono-label">Problema</dt><dd>{a.p}</dd>
              <dt className="mono-label">Qué hace</dt><dd>{a.h}</dd>
              <dt className="mono-label">Estado</dt>
              <dd style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <Bit state={ESTADO_BIT[a.s] || 'ink'} size={9} style={{ marginTop: 6 }} />
                <span>{a.s}. {a.c}</span>
              </dd>
            </dl>
          </div>

          <div className="ag-chat" ref={chatRef} aria-live="polite" data-testid="agent-console">
            <div className="mono-label" style={{ color: 'var(--text-3)', marginBottom: 4 }}>{a.ch}</div>
            {cuerpo.map(([k, t], n) => (
              k === 'sys'
                ? <div key={n} className="ag-sys mono-label"><Bit state="ink" size={6} />{t}</div>
                : <div key={n} className={`ag-b ${k === 'in' ? 'ag-in' : 'ag-out'}`}>{t}</div>
            ))}
            {last[0] === 'sys' && (
              <div className="ag-chip mono-label">
                <Bit state="ink" size={7} style={{ background: '#101010' }} />
                {last[1]}
                <PenMark width={350} height={52} seed={9} className={`ag-pen ${drawn ? 'on' : ''}`} pathClassName="pen" />
              </div>
            )}
          </div>

          <div className="ag-cta" data-testid="agent-card-tu-disciplina">
            <div className="mono-label">Tu disciplina</div>
            <h3 className="display">El siguiente podría ser el tuyo.</h3>
            <p>Si reconoces una tarea repetitiva donde se ejerce criterio sobre datos que llegan en flujo, probablemente ahí vive tu primer agente. Lo mapeamos contigo en dos semanas.</p>
            <a href="#contacto" className="ag-btn">¡Hablemos!</a>
          </div>
        </div>
      </div>
    </section>
  );
}
