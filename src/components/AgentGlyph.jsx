// Swaraya · Glifo de agente (React, sin dependencias)
// Uso: <AgentGlyph familia="conversa" estado="produccion" size="menu" tema="noche" />
//
// familia: "conversa" | "produce" | "vigila"
// estado:  "prueba" | "produccion" | "persona" | "pendiente" | null (sin estado)
// size:    "menu" (6 px por bit) | "ui" (10 px) | "ilustracion" (42 px) | número
// tema:    "noche" | "dia"
// reticula: true para mostrar la retícula 5×5 (fichas de diseño, documentación)

import React from "react";

// Lectura de abajo hacia arriba. o = contorno (entra), s = 42 % (trayecto), f = lleno (sale).
// Fila 3, columna 3 queda reservada al estado.
export const GLIFOS = {
  conversa: [".f.f.", "s...s", ".s.s.", "s...s", ".o.o."],
  produce:  ["..f..", ".....", ".s.s.", ".sss.", "ooooo"],
  vigila:   ["..f..", "s...s", "s...s", "s...s", "sooos"],
};

export const TEMAS = {
  noche: { fondo: "#101010", bit: "#F2F1EB", encendido: "#C8E824", pendiente: "#8A96A6" },
  dia:   { fondo: "#F2F1EB", bit: "#101010", encendido: "#101010", pendiente: "#5E6A7A" },
};
export const CINABRIO = "#C2410C";

export const FAMILIA_TXT = { conversa: "Conversa", produce: "Produce", vigila: "Vigila" };
export const ESTADO_TXT = {
  prueba: "En prueba",
  produccion: "En producción",
  persona: "Requiere persona",
  pendiente: "Pendiente",
};

const PASO = { menu: 6, ui: 10, ilustracion: 42 };

export function medidas(size) {
  const p = typeof size === "number" ? size : PASO[size] ?? 10;
  const g = Math.max(1, Math.round(p / 6));   // separación entre bits
  const b = p - g;                             // lado del bit
  const sw = Math.max(1, Math.round(p / 10)); // trazo del contorno
  return { p, g, b, sw, total: 5 * p - g };
}

function Bit({ x, y, b, sw, tipo, color }) {
  if (tipo === "o") {
    return <rect x={x + sw / 2} y={y + sw / 2} width={b - sw} height={b - sw}
                 fill="none" stroke={color} strokeWidth={sw} />;
  }
  return <rect x={x} y={y} width={b} height={b} fill={color}
               fillOpacity={tipo === "s" ? 0.42 : 1} />;
}

export default function AgentGlyph({
  familia = "conversa",
  estado = null,
  size = "ui",
  tema = "noche",
  reticula = false,
  className,
  style,
}) {
  const filas = GLIFOS[familia];
  if (!filas) return null;
  const t = TEMAS[tema] ?? TEMAS.noche;
  const { p, b, sw, total } = medidas(size);
  const bits = [];

  if (reticula) {
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 5; c++) {
        const centro = r === 2 && c === 2;
        bits.push(
          <rect key={`g${r}${c}`} x={c * p + 0.5} y={r * p + 0.5} width={b - 1} height={b - 1}
                fill="none" stroke={t.bit} strokeOpacity={centro ? 0.45 : 0.16}
                strokeDasharray={centro ? "4 3" : undefined} />
        );
      }
  }

  filas.forEach((fila, r) =>
    [...fila].forEach((tipo, c) => {
      if (tipo !== ".")
        bits.push(<Bit key={`${r}${c}`} x={c * p} y={r * p} b={b} sw={sw} tipo={tipo} color={t.bit} />);
    })
  );

  const cx = 2 * p;
  if (estado === "produccion") bits.push(<Bit key="e" x={cx} y={cx} b={b} sw={sw} tipo="f" color={t.encendido} />);
  if (estado === "persona")    bits.push(<Bit key="e" x={cx} y={cx} b={b} sw={sw} tipo="f" color={CINABRIO} />);
  if (estado === "prueba")     bits.push(<Bit key="e" x={cx} y={cx} b={b} sw={sw} tipo="o" color={t.bit} />);
  if (estado === "pendiente")  bits.push(<Bit key="e" x={cx} y={cx} b={b} sw={sw} tipo="o" color={t.pendiente} />);

  const etiqueta = estado ? `${FAMILIA_TXT[familia]}, ${ESTADO_TXT[estado].toLowerCase()}` : FAMILIA_TXT[familia];

  return (
    <svg width={total} height={total} viewBox={`0 0 ${total} ${total}`}
         shapeRendering="crispEdges" role="img" aria-label={etiqueta}
         className={className} style={{ display: "block", flex: "none", ...style }}>
      {bits}
    </svg>
  );
}

// Fila del menú lateral: glifo + nombre + estado en palabra (el color nunca va solo).
export function AgentNavItem({ nombre, familia, estado, tema = "noche", activo = false, href = "#" }) {
  const t = TEMAS[tema];
  const apoyo = tema === "noche" ? "rgba(242,241,235,0.6)" : "rgba(16,16,16,0.6)";
  const borde = tema === "noche" ? "rgba(242,241,235,0.14)" : "#d3d2d0";
  return (
    <a href={href} aria-current={activo ? "page" : undefined}
       style={{
         display: "flex", alignItems: "center", gap: 10, height: 44, padding: "0 10px",
         borderRadius: 6, textDecoration: "none",
         border: `1px solid ${activo ? borde : "transparent"}`,
         background: activo ? (tema === "noche" ? "rgba(255,255,255,0.05)" : "#fff") : "transparent",
       }}>
      <AgentGlyph familia={familia} estado={estado} size="menu" tema={tema} />
      <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: t.bit, whiteSpace: "nowrap",
                       overflow: "hidden", textOverflow: "ellipsis" }}>{nombre}</span>
        <span style={{ fontSize: 11, color: estado === "persona" ? CINABRIO : apoyo }}>
          {ESTADO_TXT[estado]}
        </span>
      </span>
    </a>
  );
}
