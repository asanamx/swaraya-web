// Swaraya · Hero del sitio con los tres glifos animados por su gesto.
// Depende de AgentGlyph.jsx (misma carpeta). Sin librerías.
//
// Cómo se mueve: los tres glifos descansan en «en prueba». Uno a la vez ejecuta su gesto
// de abajo hacia arriba y, al terminar, su bit central se enciende en lima («en producción»).
// Luego le pasa el turno al siguiente. Así nunca hay más de un bit lima en pantalla
// además del botón principal.

import React, { useEffect, useState } from "react";
import { GLIFOS, TEMAS, medidas } from "./AgentGlyph";

// Orden en que se encienden las filas (0 = arriba, 4 = abajo).
const GESTOS = {
  conversa: { orden: [4, 3, 2, 1, 0] },               // zigzag que sube
  produce:  { orden: [4, 3, 2, 0] },                  // se apila y suelta la pieza
  vigila:   { orden: [4, 3, 1, 0], rieles: true },    // una lectura barre entre rieles
};
const FAMILIAS = [
  { id: "conversa", nombre: "Conversa", linea: "Habla con personas" },
  { id: "produce",  nombre: "Produce",  linea: "Entrega piezas y documentos" },
  { id: "vigila",   nombre: "Vigila",   linea: "Avisa cuando algo sale de rango" },
];
const PASO_MS = 420;    // duración de cada cuadro
const PAUSA = 4;        // cuadros que se sostiene encendido antes de pasar el turno

function usePrefiereQuieto() {
  const [quieto, setQuieto] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    setQuieto(mq.matches);
    const fn = (e) => setQuieto(e.matches);
    mq.addEventListener?.("change", fn);
    return () => mq.removeEventListener?.("change", fn);
  }, []);
  return quieto;
}

export function AnimatedGlyph({ familia, paso = null, size = 42, tema = "noche" }) {
  const t = TEMAS[tema];
  const { p, b, sw, total } = medidas(size);
  const g = GESTOS[familia];
  const enGesto = paso !== null;
  const ultimo = g.orden.length - 1;
  const k = enGesto ? Math.min(paso, ultimo) : ultimo;
  const encendidas = new Set(g.orden.slice(0, k + 1));
  const rects = [];

  GLIFOS[familia].forEach((fila, r) =>
    [...fila].forEach((tipo, c) => {
      if (tipo === ".") return;
      const fijo = g.rieles && (c === 0 || c === 4);
      const op = !enGesto || fijo || encendidas.has(r) ? 1 : 0.16;
      const x = c * p, y = r * p;
      rects.push(
        tipo === "o"
          ? <rect key={`${r}${c}`} x={x + sw / 2} y={y + sw / 2} width={b - sw} height={b - sw}
                  fill="none" stroke={t.bit} strokeWidth={sw} opacity={op} />
          : <rect key={`${r}${c}`} x={x} y={y} width={b} height={b} fill={t.bit}
                  fillOpacity={tipo === "s" ? 0.42 : 1} opacity={op} />
      );
    })
  );

  // Vigila: la lectura que barre aparece sola en el eje mientras sube.
  const filaBarrido = g.orden[k];
  if (enGesto && g.rieles && (filaBarrido === 3 || filaBarrido === 1)) {
    rects.push(<rect key="barrido" x={2 * p} y={filaBarrido * p} width={b} height={b} fill={t.bit} />);
  }

  // Estado: en producción (lima) solo al cerrar su gesto; el resto del tiempo, en prueba.
  const c0 = 2 * p;
  const encendido = enGesto && paso >= ultimo;
  rects.push(
    encendido
      ? <rect key="estado" x={c0} y={c0} width={b} height={b} fill={t.encendido} />
      : <rect key="estado" x={c0 + sw / 2} y={c0 + sw / 2} width={b - sw} height={b - sw}
              fill="none" stroke={t.bit} strokeWidth={sw} />
  );

  return (
    <svg width={total} height={total} viewBox={`0 0 ${total} ${total}`} shapeRendering="crispEdges"
         aria-hidden="true" style={{ display: "block", flex: "none" }}>
      {rects}
    </svg>
  );
}

export default function GlyphHero({
  titulo = "Agentes con criterio propio",
  texto = "Cada agente trabaja con reglas que tu empresa ve, mide y controla. Entra un dato, sale una decisión.",
  cta = { label: "Agenda una demo", href: "#demo" },
  secundario = { label: "Ver cómo trabajan", href: "#familias" },
}) {
  const quieto = usePrefiereQuieto();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (quieto) return;
    const id = setInterval(() => setTick((n) => n + 1), PASO_MS);
    return () => clearInterval(id);
  }, [quieto]);

  // Reparte los cuadros: cada familia ocupa (su gesto + pausa) y pasa el turno.
  const duraciones = FAMILIAS.map((f) => GESTOS[f.id].orden.length + PAUSA);
  const ciclo = duraciones.reduce((a, b) => a + b, 0);
  let resto = tick % ciclo, activa = 0;
  while (resto >= duraciones[activa]) { resto -= duraciones[activa]; activa++; }

  const fg = "#F2F1EB", apoyo = "rgba(242,241,235,0.6)";

  return (
    <section aria-labelledby="hero-titulo" style={{
      background: "#101010",
      backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
      backgroundSize: "14px 14px",
      padding: "clamp(80px, 10vw, 128px) clamp(20px, 3vw, 40px)",
    }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", display: "flex", flexWrap: "wrap",
                    gap: 64, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: "1 1 480px", maxWidth: 640, display: "flex", flexDirection: "column", gap: 24 }}>
          <p style={{ margin: 0, font: "500 11px/1.2 Inter, system-ui, sans-serif", letterSpacing: "0.22em",
                      textTransform: "uppercase", color: apoyo }}>Agentes de IA para cualquier empresa</p>
          <h1 id="hero-titulo" style={{ margin: 0, color: fg,
                fontFamily: "'Cabinet Grotesk', 'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontWeight: 500, fontSize: "clamp(2.75rem, 7.5vw, 4.5rem)", lineHeight: 0.95,
                letterSpacing: "-0.04em" }}>{titulo}</h1>
          <p style={{ margin: 0, font: "400 20px/1.34 Inter, system-ui, sans-serif", color: apoyo }}>{texto}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a href={cta.href} style={{ height: 44, padding: "0 20px", borderRadius: 6, background: "#C8E824",
                 color: "#0d0f0e", display: "inline-flex", alignItems: "center", textDecoration: "none",
                 font: "500 15px Inter, system-ui, sans-serif" }}>{cta.label}</a>
            <a href={secundario.href} style={{ height: 44, padding: "0 20px", borderRadius: 6,
                 border: "1px solid rgba(255,255,255,0.14)", color: fg, display: "inline-flex",
                 alignItems: "center", textDecoration: "none",
                 font: "500 15px Inter, system-ui, sans-serif" }}>{secundario.label}</a>
          </div>
        </div>

        <ul id="familias" aria-label="Familias de agentes" style={{ listStyle: "none", margin: 0, padding: 0,
             flex: "0 1 auto", display: "flex", flexWrap: "wrap", gap: 40 }}>
          {FAMILIAS.map((f, i) => (
            <li key={f.id} style={{ display: "flex", flexDirection: "column", gap: 16, width: 203 }}>
              <AnimatedGlyph familia={f.id} paso={quieto ? null : i === activa ? resto : null} />
              <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontFamily: "'Cabinet Grotesk', 'Helvetica Neue', Helvetica, Arial, sans-serif",
                               fontWeight: 500, fontSize: 24, color: fg }}>{f.nombre}</span>
                <span style={{ font: "400 14px/1.45 Inter, system-ui, sans-serif", color: apoyo }}>{f.linea}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
