// Swaraya · Hero del sitio con los doce personajes.
// Depende de personajes.jsx, personajes.css y swaraya-personajes-v7.json (misma carpeta).
//
// Cómo se mueve: los doce descansan quietos. Uno a la vez «trabaja»: rebota y su piloto se
// enciende en lima; luego le pasa el turno al siguiente. Nunca hay más de un bit lima en
// pantalla además del botón principal. Con «reducir movimiento» todo queda quieto.

import React, { useEffect, useState } from "react";
import { AgentCharacter, LISTA } from "./personajes";

const TURNO_MS = 2200;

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

export default function PersonajesHero({
  titulo = "Agentes con criterio propio",
  texto = "Cada agente trabaja con reglas que tu empresa ve, mide y controla. Entra un dato, sale una decisión.",
  cta = { label: "Agenda una demo", href: "#demo" },
  secundario = { label: "Ver cómo trabajan", href: "#como-trabajan" },
}) {
  const quieto = usePrefiereQuieto();
  const [activo, setActivo] = useState(0);

  useEffect(() => {
    if (quieto) return;
    const id = setInterval(() => setActivo((n) => (n + 1) % LISTA.length), TURNO_MS);
    return () => clearInterval(id);
  }, [quieto]);

  const fg = "#F2F1EB", apoyo = "rgba(242,241,235,0.6)";
  const display = "'Cabinet Grotesk', 'Helvetica Neue', Helvetica, Arial, sans-serif";

  return (
    <section aria-labelledby="hero-titulo" style={{
      background: "#101010",
      backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
      backgroundSize: "14px 14px",
      padding: "clamp(80px, 10vw, 128px) clamp(20px, 3vw, 40px)",
    }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 64,
                    alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: "1 1 460px", maxWidth: 620, display: "flex", flexDirection: "column", gap: 24 }}>
          <p style={{ margin: 0, font: "500 11px/1.2 Inter, system-ui, sans-serif", letterSpacing: "0.22em",
                      textTransform: "uppercase", color: apoyo }}>Agentes de IA para cualquier empresa</p>
          <h1 id="hero-titulo" style={{ margin: 0, color: fg, fontFamily: display, fontWeight: 500,
                fontSize: "clamp(2.75rem, 7.5vw, 4.5rem)", lineHeight: 0.95, letterSpacing: "-0.04em" }}>{titulo}</h1>
          <p style={{ margin: 0, font: "400 20px/1.34 Inter, system-ui, sans-serif", color: apoyo }}>{texto}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a href={cta.href} style={{ height: 44, padding: "0 20px", borderRadius: 6, background: "#C8E824",
                 color: "#0d0f0e", display: "inline-flex", alignItems: "center", textDecoration: "none",
                 font: "500 15px Inter, system-ui, sans-serif" }}>{cta.label}</a>
            <a href={secundario.href} style={{ height: 44, padding: "0 20px", borderRadius: 6,
                 border: "1px solid rgba(255,255,255,0.14)", color: fg, display: "inline-flex",
                 alignItems: "center", textDecoration: "none", font: "500 15px Inter, system-ui, sans-serif" }}>{secundario.label}</a>
          </div>
        </div>

        <ul aria-label="Personajes de agente" style={{ listStyle: "none", margin: 0, padding: 0, flex: "0 1 640px",
             display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "32px 16px" }}>
          {LISTA.map((p, i) => {
            const trabaja = !quieto && i === activo;
            return (
              <li key={p.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                <AgentCharacter id={p.id} size={5} tema="noche" animado={trabaja}
                                estado={trabaja ? "produccion" : null} title={p.nombre} />
                <span style={{ font: "500 13px Inter, system-ui, sans-serif", color: trabaja ? fg : apoyo }}>{p.nombre}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
