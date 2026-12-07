// Swaraya · personajes de agente v7. React, sin dependencias.
// Fuente única: swaraya-personajes-v7.json. No se editan los dibujos aquí.
//
// Componentes:
//   <AgentCharacter id variante size tema estado animado />   personaje completo 20×20 (ficha, selector, estados vacíos)
//   <AgentAvatar id variante estado size nombre modo />        personaje discreto 12×12 en pastilla (menú, tablas, bandeja)
//   <AgentMark agente size />                                  elige según el modo de apariencia de la organización
//   <AparienciaProvider modo>                                  "completo" | "discreto" (predeterminado) | "sobrio"
//   <CharacterPicker value onChange />                         selector de personaje y variante

import React, { createContext, useContext, useEffect, useState } from "react";
import data from "./swaraya-personajes-v7.json";
import "./personajes.css";

export const PERSONAJES = Object.fromEntries(data.personajes.map((p) => [p.id, p]));
export const LISTA = data.personajes;

const TONO = { "#": 1, "+": 0.55, ":": 0.22 };
export const TEMAS = {
  noche: { fondo: "#101010", bit: "#F2F1EB", encendido: "#C8E824", pendiente: "#8A96A6" },
  dia:   { fondo: "#F2F1EB", bit: "#101010", encendido: "#101010", pendiente: "#5E6A7A" }, // de día el bit encendido es carbón
};
export const CINABRIO = "#C2410C";
export const ESTADO_TXT = { produccion: "En producción", prueba: "En prueba", persona: "Requiere persona", pendiente: "Pendiente" };

function rebote(filas) {
  // Cuadro B: todo baja un bit salvo la última fila (los pies se quedan en su lugar).
  const n = filas.length, vacio = ".".repeat(n);
  return [vacio, ...filas.slice(0, n - 2), filas[n - 1]];
}

function bitsAPaths(filas, p, gap) {
  const b = p - gap, paths = { "#": [], "+": [], ":": [] };
  filas.forEach((fila, r) => [...fila].forEach((ch, c) => {
    if (paths[ch]) paths[ch].push(`M${c * p} ${r * p}h${b}v${b}h-${b}z`);
  }));
  return paths;
}

function Piloto({ estado, x, p, gap, t }) {
  if (!estado) return null;
  const s = 2 * p - gap, h = p - gap;
  if (estado === "produccion") return <rect x={x} y={0} width={s} height={s} fill={t.encendido} />;
  if (estado === "prueba") {
    const sw = Math.max(1, Math.round(p / 3));
    return <rect x={x + sw / 2} y={sw / 2} width={s - sw} height={s - sw} fill="none" stroke={t.bit} strokeWidth={sw} />;
  }
  if (estado === "persona") return <path className="sw-parpadeo" d={`M${x} 0h${s}v${s}h-${s - h}v-${s - h}h-${h}z`} fill={CINABRIO} />;
  return (<g fill={t.pendiente}><rect x={x} y={0} width={h} height={h} /><rect x={x + p} y={p} width={h} height={h} /></g>);
}

/** Personaje completo. size = px por bit (4 en mosaicos, 5 en estados vacíos, 8 a 10 en fichas). */
export function AgentCharacter({ id, variante = "A", size = 8, tema = "dia", estado = null, animado = false, title }) {
  const per = PERSONAJES[id] ?? PERSONAJES.bit;
  const filas = per.completo[variante] ?? per.completo.A;
  const t = TEMAS[tema] ?? TEMAS.dia;
  const n = filas.length, p = size, gap = Math.max(1, Math.round(p * 0.28)), S = n * p - gap;
  const cuadro = (rows, cls) => {
    const paths = bitsAPaths(rows, p, gap);
    return (
      <svg className={cls} width={S} height={S} viewBox={`0 0 ${S} ${S}`} shapeRendering="crispEdges" aria-hidden="true">
        {Object.entries(paths).map(([ch, d]) => d.length ? <path key={ch} d={d.join("")} fill={t.bit} fillOpacity={TONO[ch]} /> : null)}
      </svg>
    );
  };
  return (
    <span role="img" aria-label={title ?? `${per.nombre}${estado ? `, ${ESTADO_TXT[estado].toLowerCase()}` : ""}`}
          className={`sw-personaje${animado ? " sw-animado" : ""}`} style={{ width: S, height: S }}>
      {cuadro(filas, "sw-a")}
      {animado && cuadro(rebote(filas), "sw-b")}
      <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} shapeRendering="crispEdges" aria-hidden="true">
        <Piloto estado={estado} x={(n - 2) * p} p={p} gap={gap} t={t} />
      </svg>
    </span>
  );
}

// ---------- Modo sobrio: iniciales en fuente de bits 3×5 ----------
const FUENTE = {
  A: "###,#.#,###,#.#,#.#", B: "##.,#.#,##.,#.#,##.", C: "###,#..,#..,#..,###", D: "##.,#.#,#.#,#.#,##.", E: "###,#..,##.,#..,###",
  F: "###,#..,##.,#..,#..", G: "###,#..,#.#,#.#,###", H: "#.#,#.#,###,#.#,#.#", I: "###,.#.,.#.,.#.,###", J: "..#,..#,..#,#.#,###",
  K: "#.#,#.#,##.,#.#,#.#", L: "#..,#..,#..,#..,###", M: "#.#,###,###,#.#,#.#", N: "##.,#.#,#.#,#.#,#.#", "Ñ": "###,...,##.,#.#,#.#",
  O: "###,#.#,#.#,#.#,###", P: "###,#.#,###,#..,#..", Q: "###,#.#,#.#,###,..#", R: "##.,#.#,##.,#.#,#.#", S: "###,#..,###,..#,###",
  T: "###,.#.,.#.,.#.,.#.", U: "#.#,#.#,#.#,#.#,###", V: "#.#,#.#,#.#,#.#,.#.", W: "#.#,#.#,###,###,#.#", X: "#.#,#.#,.#.,#.#,#.#",
  Y: "#.#,#.#,.#.,.#.,.#.", Z: "###,..#,.#.,#..,###", 0: "###,#.#,#.#,#.#,###", 1: ".#.,##.,.#.,.#.,###", 2: "###,..#,###,#..,###",
  3: "###,..#,.##,..#,###", 4: "#.#,#.#,###,..#,..#", 5: "###,#..,###,..#,###", 6: "###,#..,###,#.#,###", 7: "###,..#,.#.,.#.,.#.",
  8: "###,#.#,###,#.#,###", 9: "###,#.#,###,..#,###",
};
export function iniciales(nombre = "") {
  const limpio = nombre.toUpperCase().replace(/Ñ/g, "\u0001").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\u0001/g, "Ñ");
  const letras = [...limpio].filter((ch) => FUENTE[ch]);
  return (letras.slice(0, 2).join("") || "AG").padEnd(2, letras[0] ?? "G");
}
function filasSobrio(nombre) {
  const g = Array.from({ length: 12 }, () => Array(12).fill("."));
  [...iniciales(nombre)].forEach((ch, i) => FUENTE[ch].split(",").forEach((fila, r) =>
    [...fila].forEach((x, c) => { if (x === "#") g[4 + r][2 + i * 4 + c] = "#"; })));
  for (let c = 2; c <= 8; c++) g[10][c] = "+";
  return g.map((r) => r.join(""));
}

// ---------- Personaje discreto ----------
function PilotoPastilla({ estado }) {
  if (!estado) return null;
  const s = 10, h = 4;
  let inner;
  if (estado === "produccion") inner = <rect x="1" y="1" width="8" height="8" fill={TEMAS.dia.encendido} />;
  else if (estado === "prueba") inner = <rect x="1.75" y="1.75" width="6.5" height="6.5" fill="#fff" stroke={TEMAS.dia.bit} strokeWidth="1.5" />;
  else if (estado === "persona") inner = <path className="sw-parpadeo" d="M1 1h8v8h-4v-4h-4z" fill={CINABRIO} />;
  else inner = <g fill={TEMAS.dia.pendiente}><rect x="1" y="1" width={h} height={h} /><rect x={1 + h} y={1 + h} width={h} height={h} /></g>;
  return <svg className="sw-piloto" width={s} height={s} viewBox={`0 0 ${s} ${s}`} shapeRendering="crispEdges" aria-hidden="true">{inner}</svg>;
}

/** Pastilla de 32 a 48 px. Un solo tono, quieta, sin aire entre bits: se lee como avatar. */
export function AgentAvatar({ id, variante = "A", estado = null, size = 40, nombre = "", modo = "discreto" }) {
  const per = PERSONAJES[id] ?? PERSONAJES.bit;
  const filas = modo === "sobrio" ? filasSobrio(nombre) : (per.discreto[variante] ?? per.discreto.A);
  const celdas = [];
  filas.forEach((f, r) => [...f].forEach((ch, c) => { if (ch !== ".") celdas.push([r, c]); }));
  const r0 = Math.min(...celdas.map(([r]) => r)), r1 = Math.max(...celdas.map(([r]) => r));
  const c0 = Math.min(...celdas.map(([, c]) => c)), c1 = Math.max(...celdas.map(([, c]) => c));
  const p = size <= 44 ? 3 : 4, w = (c1 - c0 + 1) * p, h = (r1 - r0 + 1) * p;
  const d = celdas.map(([r, c]) => `M${(c - c0) * p} ${(r - r0) * p}h${p}v${p}h-${p}z`).join("");
  const etiqueta = `${modo === "sobrio" ? nombre : per.nombre}${estado ? `, ${ESTADO_TXT[estado].toLowerCase()}` : ""}`;
  return (
    <span role="img" aria-label={etiqueta} className="sw-pastilla" style={{ width: size, height: size }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" aria-hidden="true"><path d={d} fill={TEMAS.dia.bit} /></svg>
      <PilotoPastilla estado={estado} />
    </span>
  );
}

// ---------- Modo de apariencia por organización ----------
const Apariencia = createContext("discreto");
export const AparienciaProvider = ({ modo = "discreto", children }) => <Apariencia.Provider value={modo}>{children}</Apariencia.Provider>;
export const useApariencia = () => useContext(Apariencia);

/** Para menú, tablas y bandeja. agente = { nombre, personaje, variante, estado }. */
export function AgentMark({ agente, size = 40 }) {
  const modo = useApariencia();
  const { nombre, personaje, variante, estado } = agente;
  if (modo === "completo") return <AgentCharacter id={personaje} variante={variante} size={size >= 44 ? 3 : 2} estado={estado} />;
  return <AgentAvatar id={personaje} variante={variante} estado={estado} size={size} nombre={nombre} modo={modo} />;
}

// ---------- Selector ----------
export function CharacterPicker({ value = { personaje: "bit", variante: "A" }, onChange, nombreAgente = "" }) {
  const [sel, setSel] = useState(value);
  useEffect(() => setSel(value), [value.personaje, value.variante]);
  const elegir = (v) => { setSel(v); onChange?.(v); };
  const azar = () => elegir({ personaje: LISTA[Math.floor(Math.random() * LISTA.length)].id, variante: Math.random() < 0.5 ? "A" : "B" });
  const actual = PERSONAJES[sel.personaje];
  return (
    <div className="sw-picker">
      <div className="sw-picker-grid" role="radiogroup" aria-label="Personaje del agente">
        {LISTA.map((p) => (
          <button key={p.id} type="button" role="radio" aria-checked={sel.personaje === p.id}
                  className="sw-picker-opcion" onClick={() => elegir({ personaje: p.id, variante: sel.variante })}>
            <AgentCharacter id={p.id} variante={sel.variante} size={4} title={p.nombre} />
            <span className="sw-picker-nombre">{p.nombre}</span>
            <span className="sw-picker-cubre">{p.cubre}</span>
          </button>
        ))}
      </div>
      <aside className="sw-picker-vista">
        <AgentCharacter id={sel.personaje} variante={sel.variante} size={8} tema="noche" estado="produccion" animado />
        <strong>{actual.nombre}</strong>
        <div className="sw-picker-variantes">
          {["A", "B"].map((v) => (
            <button key={v} type="button" aria-pressed={sel.variante === v} onClick={() => elegir({ ...sel, variante: v })}>Variante {v}</button>
          ))}
        </div>
        <span className="sw-picker-nota">Así se verá en el menú</span>
        <div className="sw-picker-estados">
          {Object.keys(ESTADO_TXT).map((e) => (
            <span key={e}><AgentAvatar id={sel.personaje} variante={sel.variante} estado={e} size={36} nombre={nombreAgente} /><small>{ESTADO_TXT[e]}</small></span>
          ))}
        </div>
        <button type="button" className="sw-picker-azar" onClick={azar}>Uno al azar</button>
      </aside>
    </div>
  );
}

/** Personaje por defecto para un agente nuevo: estable según su id. */
export function personajePorDefecto(agenteId = "") {
  let h = 0;
  for (const ch of String(agenteId)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return { personaje: LISTA[h % LISTA.length].id, variante: h % 2 ? "B" : "A" };
}
