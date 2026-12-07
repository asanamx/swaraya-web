'use client';

/**
 * Método · v10 (07-metodo.png) · noche.
 * Columnas proporcionales a la duración (2fr 3fr 2fr 2.4fr); las cotas se
 * dibujan en cadena de izquierda a derecha al entrar en pantalla.
 */
import { useEffect, useRef, useState } from 'react';
import { Bit, Cota, Folio, Kicker, Nota, Sello } from '@/components/brand';

const FASES = [
  ['2 semanas', 'Levantamiento', 'Sesiones grabadas con quien decide hoy y revisión de los casos que ya resolvió. Ahí aparece el criterio real.', 'Mapa de criterio y procesos ordenados por retorno.'],
  ['3 semanas', 'Codificación', 'Construimos los tres niveles y conectamos con los sistemas que ya usas. Nada se reemplaza, todo se integra.', 'Documento de reglas en lenguaje de negocio.'],
  ['2 semanas', 'Calibración', 'Cien decisiones reales con la respuesta correcta según tu gente. El sistema se ajusta hasta pasar el umbral pactado.', 'Reporte de precisión con aciertos y errores.'],
  ['permanente', 'Operación', 'Cada corrección que hace tu equipo entra al banco de casos. El sistema mejora con el uso en lugar de envejecer.', 'Reporte mensual de desempeño.'],
];

const CSS = `
.mt-h2{font-size:56px;margin:22px 0 0}
.mt-lead{font-family:var(--f-ui);font-size:16px;line-height:1.65;color:var(--text-2);max-width:620px;margin:24px 0 0}
.mt-grid{display:grid;grid-template-columns:2fr 3fr 2fr 2.4fr;column-gap:28px;margin-top:72px}
.mt-cota{clip-path:inset(0 100% 0 0)}
.mt-grid.on .mt-cota{clip-path:inset(0 0 0 0);transition:clip-path .5s cubic-bezier(.4,0,.2,1)}
.mt-fase{display:flex;align-items:center;gap:12px;margin-top:34px;color:var(--text-2)}
.mt-t{font-size:26px;margin:18px 0 0;line-height:1.1}
.mt-p{font-family:var(--f-ui);font-size:14px;line-height:1.65;color:var(--text-2);margin:16px 0 0}
.mt-ent{border-top:1px solid var(--line);margin-top:22px;padding-top:20px}
.mt-ent b{display:block;font-family:var(--f-ui);font-size:14px;font-weight:600;line-height:1.5;margin-top:10px;color:var(--text)}
.mt-sello{margin-top:22px}
.mt-nota{margin-top:56px}
@media (prefers-reduced-motion:reduce){.mt-cota{clip-path:none}.mt-grid.on .mt-cota{transition:none}}
@media (max-width:1100px){.mt-grid{grid-template-columns:1fr 1fr;row-gap:56px}}
@media (max-width:900px){.mt-h2{font-size:34px}}
@media (max-width:640px){.mt-grid{grid-template-columns:1fr}}
`;

export default function Metodo() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section data-theme="noche" id="metodo" data-screen-label="Método" className="sx" data-testid="metodo-section">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Folio n="06" total="11" label="Método" className="sx-folio" />
      <div className="sx-in">
        <Kicker>Método</Kicker>
        <h2 className="display mt-h2">Cuatro fases,<br />cuatro entregables firmados.</h2>
        <p className="mt-lead">Cada fase se contrata por separado y termina en un documento que puedes leer, aprobar y llevarte. Sin compromiso de continuar a la siguiente.</p>

        <div ref={ref} className={`mt-grid ${on ? 'on' : ''}`}>
          {FASES.map(([dur, t, p, ent], i) => {
            const last = i === FASES.length - 1;
            return (
              <div key={t} data-testid={`fase-${i + 1}`}>
                <div className="mt-cota" style={{ transitionDelay: `${i * 0.45}s` }}>
                  <Cota label={dur} openRight={last} />
                </div>
                <div className="mt-fase mono-label">
                  <Bit state={last ? 'on' : 'ink'} size={9} />
                  Fase 0{i + 1}
                </div>
                <h3 className="display mt-t">{t}</h3>
                <p className="mt-p">{p}</p>
                <div className="mt-ent">
                  <span className="mono-label" style={{ color: 'var(--text-3)' }}>Entregable</span>
                  <b>{ent}</b>
                </div>
                {!last && <div className="mt-sello"><Sello iniciales="VB" texto="firmado" style={{ color: 'var(--text-3)' }} /></div>}
              </div>
            );
          })}
        </div>

        <Nota title="Nota" className="mt-nota">· Implementamos un proceso a la vez. Es la razón por la que terminamos lo que empezamos.</Nota>
      </div>
    </section>
  );
}
