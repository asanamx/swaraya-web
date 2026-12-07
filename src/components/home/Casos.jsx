/**
 * Casos · sustituye a Iniciativas en la portada (las iniciativas quedan en el pie).
 * Solo datos reales: un caso en producción, sin cifras hasta que el cliente las
 * autorice; los demás se presentan como hoja de ruta («próximamente»).
 */
import { Bit, Folio, Kicker } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';

const CASOS = [
  {
    n: '01', estado: 'En producción', bit: 'on', titulo: 'Calificación de prospectos por WhatsApp',
    contexto: 'Desarrollo residencial',
    texto: 'Responde en segundos con el catálogo vigente, califica con las reglas del equipo comercial y entrega a ventas solo lo que vale su tiempo. Lo ambiguo va a revisión humana.',
    nota: 'Cifras: las publicaremos cuando el cliente lo autorice.',
    href: '/blog/caso-tipo-calificar-prospectos-por-whatsapp', cta: 'Leer el caso',
  },
  {
    n: '02', estado: 'En desarrollo', bit: 'off', titulo: 'Procesar documentos y detectar riesgos',
    contexto: 'Administración y finanzas',
    texto: 'Extrae, valida y marca por prioridad de riesgo facturas, contratos y expedientes. La excepción siempre va a revisión humana.',
    nota: 'Próximamente: caso documentado al cerrar su calibración.',
  },
  {
    n: '03', estado: 'Tu operación', bit: 'off', titulo: 'El siguiente caso podría ser el tuyo',
    contexto: 'Dos semanas de diagnóstico',
    texto: 'Mapeamos contigo cómo decide hoy tu operación y qué proceso conviene automatizar primero, ordenado por retorno.',
    nota: 'Sin compromiso de continuar.',
    href: '#contacto', cta: 'Agendar diagnóstico',
  },
];

const CSS = `
.cs-top{display:flex;justify-content:space-between;align-items:flex-end;gap:48px}
.cs-h2{font-size:56px;margin:22px 0 0}
.cs-lead{font-family:var(--f-ui);font-size:16px;line-height:1.65;color:var(--text-2);max-width:440px;margin:0 0 8px}
.cs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px}
.cs-card{display:flex;flex-direction:column;gap:14px;padding:24px;background:var(--surface);border:1px solid var(--line);border-radius:10px}
.cs-card.is-next{background:transparent;border-style:dashed;border-color:var(--line-2)}
.cs-head{display:flex;justify-content:space-between;align-items:center;color:var(--text-3)}
.cs-st{display:inline-flex;align-items:center;gap:8px;color:var(--text)}
.cs-ctx{color:var(--text-3);margin-top:6px}
.cs-t{font-family:var(--f-ui);font-size:20px;font-weight:700;line-height:1.3;margin:0}
.cs-x{font-family:var(--f-ui);font-size:15px;line-height:1.6;color:var(--text-2);margin:0}
.cs-foot{margin-top:auto;padding-top:16px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:12px}
.home-bits .cs-a{display:inline-flex;gap:8px;align-items:center;font-family:var(--f-ui);font-size:14px;font-weight:600;color:var(--text)}
.cs-a span{transition:transform .2s}
.cs-a:hover span{transform:translateX(4px)}
@media (max-width:1000px){.cs-grid{grid-template-columns:1fr}.cs-top{flex-direction:column;align-items:flex-start;gap:20px}}
`;

export default function Casos() {
  return (
    <section data-theme="dia" id="casos" data-screen-label="Casos" className="sx" data-testid="casos-section">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Folio n="09" total="11" label="Casos" className="sx-folio" />
      <div className="sx-in">
        <div className="cs-top">
          <div>
            <Kicker>Casos</Kicker>
            <RevealTitle className="display cs-h2" lines={['Lo que ya opera,', 'y lo que sigue.']} />
          </div>
          <p className="cs-lead">Publicamos casos cuando están en producción y medidos. Lo que todavía no existe lo verás aquí como hoja de ruta, nunca con datos inventados.</p>
        </div>
        <div className="cs-grid">
          {CASOS.map((c) => (
            <article key={c.n} className={`cs-card ${c.n === '01' ? '' : 'is-next'}`} data-testid={`caso-${c.n}`}>
              <div className="cs-head mono-label">
                <span>Caso {c.n}</span>
                <span className="cs-st"><Bit state={c.bit} size={8} />{c.estado}</span>
              </div>
              <span className="cs-ctx mono-label">{c.contexto}</span>
              <h3 className="cs-t">{c.titulo}</h3>
              <p className="cs-x">{c.texto}</p>
              <div className="cs-foot">
                <span className="nota">{c.nota}</span>
                {c.href && <a href={c.href} className="cs-a">{c.cta} <span aria-hidden="true">→</span></a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
