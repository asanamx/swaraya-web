'use client';
/* eslint-disable */
// LEGACY · no se renderiza. Vista previa del panel (HTML + pestañas) que vivía
// en el hero de la home (HomeBitsMarkup). Retirada en el paso 1 del rediseño
// v10; se sustituirá por una imagen. Necesita `v` = HomeBitsLogic.renderVals().
import React from 'react';

export default function ProductWindowBits({ v }) {
  return (
          <div style={{position: "relative", marginTop: "clamp(56px,7vw,88px)"}}>
            <div ref={v.winRef}>
              <div style={{position: "relative", zIndex: "1", background: "#ffffff", boxShadow: "0 0 0 1px #d3d2d0", borderRadius: "12px", overflow: "hidden"}}>
                <div role="tablist" aria-label="Panel" style={{display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", borderBottom: "1px solid #d3d2d0"}}>
                  {(v.panelTabs || []).map((t, t__i) => (
                    <React.Fragment key={t__i}>
                      <button role="tab" aria-selected={t.selected} onClick={t.onClick} style={{display: "flex", alignItems: "center", gap: "clamp(8px,1vw,12px)", minWidth: "0", minHeight: "64px", padding: "10px clamp(10px,1.6vw,20px)", marginBottom: "-1px", border: "0", borderRight: "1px solid rgba(13,15,14,0.10)", borderBottom: `2px solid ${t.border2}`, background: t.bg, color: t.color, fontSize: "clamp(13px,1.2vw,16px)", lineHeight: "1.2", fontWeight: "500", textAlign: "left", cursor: "pointer", whiteSpace: "normal"}}>
                        <span style={{flex: "0 0 auto", width: "clamp(24px,2.4vw,32px)", height: "clamp(24px,2.4vw,32px)", borderRadius: "8px", background: t.iconBg, display: "grid", placeItems: "center"}}>
                          <span style={{width: "7px", height: "7px", background: t.iconFg}}></span>
                        </span>
                        {t.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                {" "}
                <div style={{background: "#ffffff", color: "#0d0f0e", overflow: "auto"}}>
                  <div style={{minWidth: "760px", display: "grid", gridTemplateColumns: "200px minmax(0,1fr)", height: "600px", fontSize: "13px", lineHeight: "1.45"}}>
                    <aside style={{background: "#f4f4f3", borderRight: "1px solid rgba(13,15,14,0.10)", display: "flex", flexDirection: "column", padding: "14px 10px"}}>
                      <div style={{display: "inline-flex", alignItems: "baseline", fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "500", fontSize: "19px", letterSpacing: "-0.02em", padding: "4px 10px 12px"}}>
                        {"swaraya"}
                        <span style={{display: "inline-block", width: "0.22em", height: "0.22em", marginLeft: "0.05em", background: "#c8e824"}}></span>
                      </div>
                      {(v.sideA || []).map((n, n__i) => (
                        <React.Fragment key={n__i}>
                          <div style={{display: "flex", alignItems: "center", gap: "10px", height: "34px", padding: "0 10px", borderRadius: "6px", background: n.bg, boxShadow: n.ring, color: n.color, fontWeight: n.weight}}>
                            <span style={{width: "5px", height: "5px", background: n.dot}}></span>
                            {n.label}
                          </div>
                        </React.Fragment>
                      ))}
                      <div style={{fontSize: "10px", fontWeight: "500", letterSpacing: "0.22em", textTransform: "uppercase", color: "#6e6d6b", padding: "14px 10px 6px"}}>
                        {"Criterio"}
                      </div>
                      {(v.sideB || []).map((n, n__i) => (
                        <React.Fragment key={n__i}>
                          <div style={{display: "flex", alignItems: "center", gap: "10px", height: "34px", padding: "0 10px", borderRadius: "6px", background: n.bg, boxShadow: n.ring, color: n.color, fontWeight: n.weight}}>
                            <span style={{width: "5px", height: "5px", background: n.dot}}></span>
                            {n.label}
                          </div>
                        </React.Fragment>
                      ))}
                      <div style={{fontSize: "10px", fontWeight: "500", letterSpacing: "0.22em", textTransform: "uppercase", color: "#6e6d6b", padding: "14px 10px 6px"}}>
                        {"Cambios"}
                      </div>
                      {(v.sideC || []).map((n, n__i) => (
                        <React.Fragment key={n__i}>
                          <div style={{display: "flex", alignItems: "center", gap: "10px", height: "34px", padding: "0 10px", borderRadius: "6px", background: n.bg, boxShadow: n.ring, color: n.color, fontWeight: n.weight}}>
                            <span style={{width: "5px", height: "5px", background: n.dot}}></span>
                            {n.label}
                          </div>
                        </React.Fragment>
                      ))}
                      <div style={{fontSize: "10px", fontWeight: "500", letterSpacing: "0.22em", textTransform: "uppercase", color: "#6e6d6b", padding: "14px 10px 6px"}}>
                        {"Motor"}
                      </div>
                      {(v.sideD || []).map((n, n__i) => (
                        <React.Fragment key={n__i}>
                          <div style={{display: "flex", alignItems: "center", gap: "10px", height: "34px", padding: "0 10px", borderRadius: "6px", background: n.bg, boxShadow: n.ring, color: n.color, fontWeight: n.weight}}>
                            <span style={{width: "5px", height: "5px", background: n.dot}}></span>
                            {n.label}
                          </div>
                        </React.Fragment>
                      ))}
                      <div data-inv="" style={{marginTop: "auto", padding: "10px 12px", borderRadius: "8px", background: "#141414", color: "#ffffff"}}>
                        <div style={{fontWeight: "500", lineHeight: "1.25"}}>
                          {"Lomas del Valle Residencial"}
                        </div>
                        <div style={{fontSize: "12px", color: "rgba(255,255,255,0.6)", marginTop: "2px"}}>
                          {"Criterio v1"}
                        </div>
                      </div>
                    </aside>
                    <div style={{minWidth: "0", minHeight: "0", display: "flex", flexDirection: "column"}}>
                      <div style={{flex: "0 0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", height: "48px", padding: "0 20px", borderBottom: "1px solid rgba(13,15,14,0.10)"}}>
                        <div style={{display: "flex", gap: "8px", color: "rgba(13,15,14,0.6)", whiteSpace: "nowrap", overflow: "hidden"}}>
                          <span>
                            {"Lomas del Valle Residencial"}
                          </span>
                          <span>
                            {"/"}
                          </span>
                          <span style={{color: "#0d0f0e", fontWeight: "500"}}>
                            {v.crumb}
                          </span>
                        </div>
                        <div style={{display: "inline-flex", alignItems: "center", gap: "8px", height: "28px", padding: "0 10px", borderRadius: "6px", background: "rgba(13,15,14,0.04)", whiteSpace: "nowrap"}}>
                          <span style={{width: "5px", height: "5px", background: "rgba(13,15,14,0.6)"}}></span>
                          <span style={{fontWeight: "500"}}>
                            {"Motor"}
                          </span>
                          <span style={{color: "rgba(13,15,14,0.6)"}}>
                            {"· sin consultas todavía"}
                          </span>
                        </div>
                      </div>
                      <div style={{flex: "1", minHeight: "0", overflow: "hidden", padding: "20px 22px 24px", display: "flex", flexDirection: "column", gap: "14px"}}>
                        <div>
                          <div style={{fontSize: "10px", fontWeight: "500", letterSpacing: "0.22em", textTransform: "uppercase", color: "#6e6d6b"}}>
                            {"Lomas del Valle Residencial"}
                          </div>
                          <div style={{fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "500", fontSize: "22px", marginTop: "4px"}}>
                            {v.crumb}
                          </div>
                        </div>
                        {v.q0 && (<>
                          <div style={{color: "rgba(13,15,14,0.6)", marginTop: "-8px"}}>
                            {"¿Está sano este asistente? Precisión, motor y criterio en una vista."}
                          </div>
                          <div style={{display: "grid", gridTemplateColumns: "minmax(0,0.9fr) repeat(2,minmax(0,1fr))", gap: "12px"}}>
                            <div style={{background: "#c8e824", borderRadius: "10px", padding: "16px"}}>
                              <div style={{fontSize: "10px", fontWeight: "500", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(13,15,14,0.7)"}}>
                                {"Precisión vigente"}
                              </div>
                              <div style={{fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "500", fontSize: "38px", lineHeight: "1", marginTop: "8px", fontVariantNumeric: "tabular-nums"}}>
                                {"97.0%"}
                              </div>
                              <div style={{marginTop: "8px"}}>
                                {"32 de 33 casos · 18 oct 2026"}
                              </div>
                              <div style={{color: "rgba(13,15,14,0.7)"}}>
                                {"Corrida 7 de 7"}
                              </div>
                            </div>
                            <div style={{background: "#ffffff", boxShadow: "0 0 0 1px #d3d2d0", borderRadius: "10px", padding: "14px 16px"}}>
                              <div style={{fontWeight: "500", marginBottom: "6px"}}>
                                {"Criterio"}
                              </div>
                              <div style={{display: "flex", justifyContent: "space-between", gap: "12px", padding: "9px 0", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                                <span style={{color: "rgba(13,15,14,0.6)"}}>
                                  {"Versión vigente"}
                                </span>
                                <span style={{fontWeight: "500", textAlign: "right"}}>
                                  {"v1"}
                                </span>
                              </div>
                              <div style={{display: "flex", justifyContent: "space-between", gap: "12px", padding: "9px 0", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                                <span style={{color: "rgba(13,15,14,0.6)"}}>
                                  {"Reglas activas"}
                                </span>
                                <span style={{fontWeight: "500", textAlign: "right"}}>
                                  {"16"}
                                </span>
                              </div>
                              <div style={{display: "flex", justifyContent: "space-between", gap: "12px", padding: "9px 0", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                                <span style={{color: "rgba(13,15,14,0.6)"}}>
                                  {"Borradores pendientes"}
                                </span>
                                <span style={{fontWeight: "500", textAlign: "right"}}>
                                  {"0"}
                                </span>
                              </div>
                            </div>
                            <div style={{background: "#ffffff", boxShadow: "0 0 0 1px #d3d2d0", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "8px"}}>
                              <div style={{fontWeight: "500"}}>
                                {"Atención"}
                              </div>
                              <div style={{color: "rgba(13,15,14,0.6)"}}>
                                {"1 caso falla en la corrida 7."}
                              </div>
                              <div style={{display: "flex", gap: "8px", alignItems: "center"}}>
                                <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                  {"LV-23"}
                                </span>
                                <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#fbf0ea", color: "#c2410c", fontSize: "12px", fontWeight: "500"}}>
                                  <span style={{width: "5px", height: "5px", background: "#c2410c"}}></span>
                                  {"Falla"}
                                </span>
                              </div>
                              <div style={{fontWeight: "500"}}>
                                {"¿Qué incluye la casa al entregarla?"}
                              </div>
                              <div style={{display: "flex", gap: "6px", alignItems: "center", fontSize: "12px", color: "rgba(13,15,14,0.6)"}}>
                                {"Regla"}
                                <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                  {"TONE-01"}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div style={{background: "#ffffff", boxShadow: "0 0 0 1px #d3d2d0", borderRadius: "10px", padding: "14px 16px"}}>
                            <div style={{fontWeight: "500", marginBottom: "6px"}}>
                              {"Actividad reciente"}
                            </div>
                            {" "}
                            <div style={{display: "grid", gridTemplateColumns: "110px 100px minmax(0,1fr)", gap: "12px", padding: "9px 0", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                              <span style={{color: "rgba(13,15,14,0.6)"}}>
                                {"25 oct, 11:12"}
                              </span>
                              <span>
                                {"Administrador"}
                              </span>
                              <span>
                                {"Creó la llave "}
                                <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                  {"lab-motor"}
                                </span>
                              </span>
                            </div>
                            {" "}
                            <div style={{display: "grid", gridTemplateColumns: "110px 100px minmax(0,1fr)", gap: "12px", padding: "9px 0", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                              <span style={{color: "rgba(13,15,14,0.6)"}}>
                                {"25 oct, 10:10"}
                              </span>
                              <span>
                                {"Sistema"}
                              </span>
                              <span>
                                {"Importó "}
                                <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                  {"v1"}
                                </span>
                                {" "}
                                <span style={{fontFamily: "'Newsreader',serif", fontStyle: "italic"}}>
                                  {"«Estado inicial importado del motor»"}
                                </span>
                              </span>
                            </div>
                          </div>
                        </>)}
                        {v.q1 && (<>
                          <div style={{color: "rgba(13,15,14,0.6)", marginTop: "-8px"}}>
                            {"Lo ambiguo llega aquí, con la regla que lo detonó."}
                          </div>
                          <div style={{display: "flex", flexDirection: "column"}}>
                            <div style={{display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "flex-start", padding: "14px 0", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                              <div style={{flex: "1", minWidth: "260px", display: "flex", flexDirection: "column", gap: "6px"}}>
                                <div style={{display: "flex", gap: "8px", alignItems: "center"}}>
                                  <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                    {"LV-23"}
                                  </span>
                                  <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#fbf0ea", color: "#c2410c", fontSize: "12px", fontWeight: "500"}}>
                                    <span style={{width: "5px", height: "5px", background: "#c2410c"}}></span>
                                    {"Falla"}
                                  </span>
                                </div>
                                <div style={{fontWeight: "500"}}>
                                  {"¿Qué incluye la casa al entregarla?"}
                                </div>
                                <div style={{color: "rgba(13,15,14,0.6)"}}>
                                  {"El contenido es correcto y completo, pero la respuesta excede tres párrafos."}
                                </div>
                                <div style={{display: "flex", gap: "6px", alignItems: "center", fontSize: "12px", color: "rgba(13,15,14,0.6)"}}>
                                  {"Regla"}
                                  <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                    {"TONE-01"}
                                  </span>
                                </div>
                              </div>
                              <div style={{display: "flex", gap: "6px"}}>
                                <button style={{height: "28px", padding: "0 10px", border: "0", borderRadius: "6px", background: "#0d0f0e", color: "#ffffff", fontSize: "13px", fontWeight: "500", cursor: "pointer", lineHeight: "normal"}}>
                                  {"Aprobar"}
                                </button>
                                <button style={{height: "28px", padding: "0 10px", border: "0", borderRadius: "6px", background: "rgba(13,15,14,0.06)", fontSize: "13px", fontWeight: "500", cursor: "pointer", lineHeight: "normal"}}>
                                  {"Corregir"}
                                </button>
                                <button style={{height: "28px", padding: "0 10px", border: "0", borderRadius: "6px", background: "rgba(13,15,14,0.06)", fontSize: "13px", fontWeight: "500", cursor: "pointer", lineHeight: "normal"}}>
                                  {"Rechazar"}
                                </button>
                              </div>
                            </div>
                            <div style={{display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "flex-start", padding: "14px 0", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                              <div style={{flex: "1", minWidth: "260px", display: "flex", flexDirection: "column", gap: "6px"}}>
                                <div style={{display: "flex", gap: "8px", alignItems: "center"}}>
                                  <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                    {"LV-31"}
                                  </span>
                                  <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#e8ecf1", color: "#4a5a6e", fontSize: "12px", fontWeight: "500"}}>
                                    <span style={{width: "5px", height: "5px", background: "#4a5a6e"}}></span>
                                    {"Pendiente"}
                                  </span>
                                </div>
                                <div style={{fontWeight: "500"}}>
                                  {"¿Me hacen descuento si pago de contado?"}
                                </div>
                                <div style={{color: "rgba(13,15,14,0.6)"}}>
                                  {"Pide descuento: el sistema no acepta ni rechaza y recomienda hablar con un asesor."}
                                </div>
                                <div style={{display: "flex", gap: "6px", alignItems: "center", fontSize: "12px", color: "rgba(13,15,14,0.6)"}}>
                                  {"Regla"}
                                  <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                    {"PRICE-02"}
                                  </span>
                                </div>
                              </div>
                              <div style={{display: "flex", gap: "6px"}}>
                                <button style={{height: "28px", padding: "0 10px", border: "0", borderRadius: "6px", background: "#0d0f0e", color: "#ffffff", fontSize: "13px", fontWeight: "500", cursor: "pointer", lineHeight: "normal"}}>
                                  {"Aprobar"}
                                </button>
                                <button style={{height: "28px", padding: "0 10px", border: "0", borderRadius: "6px", background: "rgba(13,15,14,0.06)", fontSize: "13px", fontWeight: "500", cursor: "pointer", lineHeight: "normal"}}>
                                  {"Corregir"}
                                </button>
                                <button style={{height: "28px", padding: "0 10px", border: "0", borderRadius: "6px", background: "rgba(13,15,14,0.06)", fontSize: "13px", fontWeight: "500", cursor: "pointer", lineHeight: "normal"}}>
                                  {"Rechazar"}
                                </button>
                              </div>
                            </div>
                            <div style={{display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "flex-start", padding: "14px 0", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                              <div style={{flex: "1", minWidth: "260px", display: "flex", flexDirection: "column", gap: "6px"}}>
                                <div style={{display: "flex", gap: "8px", alignItems: "center"}}>
                                  <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                    {"LV-34"}
                                  </span>
                                  <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#e8ecf1", color: "#4a5a6e", fontSize: "12px", fontWeight: "500"}}>
                                    <span style={{width: "5px", height: "5px", background: "#4a5a6e"}}></span>
                                    {"Pendiente"}
                                  </span>
                                </div>
                                <div style={{fontWeight: "500"}}>
                                  {"Tengo crédito Infonavit preaprobado, ¿cuándo puedo ver la casa?"}
                                </div>
                                <div style={{color: "rgba(13,15,14,0.6)"}}>
                                  {"Interés concreto con crédito: pasar de inmediato a un asesor humano."}
                                </div>
                                <div style={{display: "flex", gap: "6px", alignItems: "center", fontSize: "12px", color: "rgba(13,15,14,0.6)"}}>
                                  {"Regla"}
                                  <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                    {"HOT-01"}
                                  </span>
                                </div>
                              </div>
                              <div style={{display: "flex", gap: "6px"}}>
                                <button style={{height: "28px", padding: "0 10px", border: "0", borderRadius: "6px", background: "#0d0f0e", color: "#ffffff", fontSize: "13px", fontWeight: "500", cursor: "pointer", lineHeight: "normal"}}>
                                  {"Aprobar"}
                                </button>
                                <button style={{height: "28px", padding: "0 10px", border: "0", borderRadius: "6px", background: "rgba(13,15,14,0.06)", fontSize: "13px", fontWeight: "500", cursor: "pointer", lineHeight: "normal"}}>
                                  {"Corregir"}
                                </button>
                                <button style={{height: "28px", padding: "0 10px", border: "0", borderRadius: "6px", background: "rgba(13,15,14,0.06)", fontSize: "13px", fontWeight: "500", cursor: "pointer", lineHeight: "normal"}}>
                                  {"Rechazar"}
                                </button>
                              </div>
                            </div>
                          </div>
                        </>)}
                        {v.q2 && (<>
                          <div style={{display: "flex", flexWrap: "wrap", gap: "28px", padding: "4px 0 10px", borderBottom: "1px solid rgba(13,15,14,0.10)"}}>
                            <div>
                              <div style={{fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "500", fontSize: "22px"}}>
                                {"16"}
                              </div>
                              <div style={{color: "rgba(13,15,14,0.6)"}}>
                                {"reglas activas"}
                              </div>
                            </div>
                            <div>
                              <div style={{fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "500", fontSize: "22px"}}>
                                {"0"}
                              </div>
                              <div style={{color: "rgba(13,15,14,0.6)"}}>
                                {"inactivas"}
                              </div>
                            </div>
                            <div>
                              <div style={{fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "500", fontSize: "22px"}}>
                                {"v1"}
                              </div>
                              <div style={{color: "rgba(13,15,14,0.6)"}}>
                                {"publicada el 25 oct 2026"}
                              </div>
                            </div>
                          </div>
                          <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline"}}>
                            <span style={{fontWeight: "500"}}>
                              {"Responder "}
                              <span style={{color: "rgba(13,15,14,0.6)", fontWeight: "400"}}>
                                {"11"}
                              </span>
                            </span>
                            <span style={{fontSize: "12px", color: "rgba(13,15,14,0.6)"}}>
                              {"prioridad · menor gana"}
                            </span>
                          </div>
                          <div>
                            <div style={{display: "grid", gridTemplateColumns: "96px minmax(0,1fr) 40px", gap: "14px", alignItems: "baseline", padding: "11px 10px", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                              <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                {"PRICE-01"}
                              </span>
                              <span>
                                {"Puedes decir que las viviendas inician en 2,475,000 pesos y que el precio final varía según el modelo y el lote."}
                              </span>
                              <span style={{textAlign: "right", color: "rgba(13,15,14,0.6)", fontVariantNumeric: "tabular-nums"}}>
                                {"10"}
                              </span>
                            </div>
                            {" "}
                            <div style={{display: "grid", gridTemplateColumns: "96px minmax(0,1fr) 40px", gap: "14px", alignItems: "baseline", padding: "11px 10px", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                              <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                {"DOWN-01"}
                              </span>
                              <span>
                                {"El enganche es a partir del 10% del valor de la vivienda. El porcentaje final lo confirma un asesor."}
                              </span>
                              <span style={{textAlign: "right", color: "rgba(13,15,14,0.6)", fontVariantNumeric: "tabular-nums"}}>
                                {"15"}
                              </span>
                            </div>
                            {" "}
                            <div style={{display: "grid", gridTemplateColumns: "96px minmax(0,1fr) 40px", gap: "14px", alignItems: "baseline", padding: "11px 10px", borderTop: "1px solid rgba(13,15,14,0.10)", borderBottom: "1px solid rgba(13,15,14,0.10)"}}>
                              <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                {"TONE-01"}
                              </span>
                              <span>
                                {"Trato de usted, cálido y breve. Máximo tres párrafos por respuesta."}
                              </span>
                              <span style={{textAlign: "right", color: "rgba(13,15,14,0.6)", fontVariantNumeric: "tabular-nums"}}>
                                {"90"}
                              </span>
                            </div>
                          </div>
                          <div style={{fontWeight: "500", marginTop: "4px"}}>
                            {"Escalar a asesor "}
                            <span style={{color: "rgba(13,15,14,0.6)", fontWeight: "400"}}>
                              {"3"}
                            </span>
                          </div>
                          <div>
                            <div style={{display: "grid", gridTemplateColumns: "96px minmax(0,1fr) 40px", gap: "14px", alignItems: "baseline", padding: "11px 10px", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                              <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                {"HOT-01"}
                              </span>
                              <span>
                                {"Si el prospecto muestra interés concreto o tiene crédito preaprobado, pásalo de inmediato a un asesor humano."}
                              </span>
                              <span style={{textAlign: "right", color: "rgba(13,15,14,0.6)", fontVariantNumeric: "tabular-nums"}}>
                                {"8"}
                              </span>
                            </div>
                            {" "}
                            <div style={{display: "grid", gridTemplateColumns: "96px minmax(0,1fr) 40px", gap: "14px", alignItems: "baseline", padding: "11px 10px", borderTop: "1px solid rgba(13,15,14,0.10)", borderBottom: "1px solid rgba(13,15,14,0.10)"}}>
                              <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                {"PRICE-02"}
                              </span>
                              <span>
                                {"Si pide descuento o contraoferta, no aceptes ni rechaces; recomiéndale hablar con un asesor."}
                              </span>
                              <span style={{textAlign: "right", color: "rgba(13,15,14,0.6)", fontVariantNumeric: "tabular-nums"}}>
                                {"10"}
                              </span>
                            </div>
                          </div>
                        </>)}
                        {v.q3 && (<>
                          <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: "-8px"}}>
                            <span style={{color: "rgba(13,15,14,0.6)"}}>
                              {"Precisión por corrida contra el banco de casos."}
                            </span>
                            <span style={{fontSize: "12px", color: "rgba(13,15,14,0.6)"}}>
                              {"banco 30 → 33"}
                            </span>
                          </div>
                          <div style={{display: "flex", flexWrap: "wrap", gap: "10px"}}>
                            <div style={{flex: "1 1 110px", padding: "12px 14px", borderRadius: "10px", background: "#ffffff", boxShadow: "0 0 0 1px #d3d2d0"}}>
                              <div style={{fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "500", fontSize: "22px", fontVariantNumeric: "tabular-nums"}}>
                                {"97.0%"}
                              </div>
                              <div style={{color: "rgba(13,15,14,0.6)"}}>
                                {"precisión vigente"}
                              </div>
                              <div style={{fontSize: "12px", marginTop: "2px", color: "#1e6a52", fontWeight: "500"}}>
                                {"+13.7 pts desde la corrida 1"}
                              </div>
                            </div>
                            <div style={{flex: "1 1 110px", padding: "12px 14px", borderRadius: "10px", background: "#ffffff", boxShadow: "0 0 0 1px #d3d2d0"}}>
                              <div style={{fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "500", fontSize: "22px", fontVariantNumeric: "tabular-nums"}}>
                                {"33"}
                              </div>
                              <div style={{color: "rgba(13,15,14,0.6)"}}>
                                {"casos en el banco"}
                              </div>
                            </div>
                            <div style={{flex: "1 1 110px", padding: "12px 14px", borderRadius: "10px", background: "#ffffff", boxShadow: "0 0 0 1px #d3d2d0"}}>
                              <div style={{fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "500", fontSize: "22px", fontVariantNumeric: "tabular-nums"}}>
                                {"32"}
                              </div>
                              <div style={{color: "rgba(13,15,14,0.6)"}}>
                                {"aciertos"}
                              </div>
                            </div>
                            <div style={{flex: "1 1 110px", padding: "12px 14px", borderRadius: "10px", background: "#ffffff", boxShadow: "0 0 0 1px #d3d2d0"}}>
                              <div style={{fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "500", fontSize: "22px", fontVariantNumeric: "tabular-nums"}}>
                                {"1"}
                              </div>
                              <div style={{color: "rgba(13,15,14,0.6)"}}>
                                {"error · revisión humana"}
                              </div>
                            </div>
                          </div>
                          <div style={{background: "#ffffff", boxShadow: "0 0 0 1px #d3d2d0", borderRadius: "10px", padding: "14px 16px"}}>
                            <svg viewBox="0 0 720 262" width="100%" role="img" aria-label="Precisión por corrida de 83.3% a 97.0%, meta 95%" style={{display: "block", fontFamily: "Inter, sans-serif", fontVariantNumeric: "tabular-nums"}}>
                              <g stroke="rgba(13,15,14,0.10)" strokeWidth="1">
                                <line x1="56" y1="24" x2="700" y2="24" />
                                <line x1="56" y1="76" x2="700" y2="76" />
                                <line x1="56" y1="128" x2="700" y2="128" />
                                <line x1="56" y1="180" x2="700" y2="180" />
                                <line x1="56" y1="232" x2="700" y2="232" />
                              </g>
                              <line x1="56" y1="76" x2="700" y2="76" stroke="rgba(13,15,14,0.55)" strokeWidth="1" strokeDasharray="5 5" />
                              <text x="64" y="92" textAnchor="start" fontSize="12" fill="rgba(13,15,14,0.6)">
                                {"Meta 95%"}
                              </text>
                              <g fill="rgba(13,15,14,0.6)" fontSize="12">
                                <text x="0" y="28">
                                  {"100%"}
                                </text>
                                <text x="6" y="80">
                                  {"95%"}
                                </text>
                                <text x="6" y="132">
                                  {"90%"}
                                </text>
                                <text x="6" y="184">
                                  {"85%"}
                                </text>
                                <text x="6" y="236">
                                  {"80%"}
                                </text>
                              </g>
                              <polyline points="80,197.7 180,93.7 280,93.7 380,58.3 480,58.3 580,55.2 680,55.2" fill="none" stroke="#0d0f0e" strokeWidth="1.5" strokeLinejoin="round" />
                              <g fill="#ffffff" stroke="#0d0f0e" strokeWidth="1.5">
                                <rect x="77" y="194.7" width="6" height="6" />
                                <rect x="177" y="90.7" width="6" height="6" />
                                <rect x="277" y="90.7" width="6" height="6" />
                                <rect x="377" y="55.3" width="6" height="6" />
                                <rect x="477" y="55.3" width="6" height="6" />
                                <rect x="577" y="52.2" width="6" height="6" />
                              </g>
                              <rect x="675" y="50.2" width="10" height="10" fill="#c8e824" stroke="#0d0f0e" strokeWidth="1.5" />
                              <g fill="rgba(13,15,14,0.6)" fontSize="12" textAnchor="middle">
                                <text x="80" y="256">
                                  {"1"}
                                </text>
                                <text x="180" y="256">
                                  {"2"}
                                </text>
                                <text x="280" y="256">
                                  {"3"}
                                </text>
                                <text x="380" y="256">
                                  {"4"}
                                </text>
                                <text x="480" y="256">
                                  {"5"}
                                </text>
                                <text x="580" y="256">
                                  {"6"}
                                </text>
                                <text x="680" y="256">
                                  {"7"}
                                </text>
                              </g>
                            </svg>
                          </div>
                          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "12px", alignItems: "start"}}>
                            <div style={{background: "#ffffff", boxShadow: "0 0 0 1px #d3d2d0", borderRadius: "10px", padding: "12px 14px", overflowX: "auto"}}>
                              <div style={{fontWeight: "500", marginBottom: "6px"}}>
                                {"Corridas recientes "}
                                <span style={{fontWeight: "400", color: "rgba(13,15,14,0.6)"}}>
                                  {"· criterio v1"}
                                </span>
                              </div>
                              {" "}
                              <table style={{width: "100%", borderCollapse: "collapse", fontVariantNumeric: "tabular-nums", borderSpacing: "2px"}}>
                                <thead>
                                  <tr style={{height: "28px", textAlign: "left", fontSize: "12px", color: "rgba(13,15,14,0.6)"}}>
                                    <th style={{fontWeight: "500", padding: "0 10px"}}>
                                      {"corrida"}
                                    </th>
                                    <th style={{fontWeight: "500", padding: "0 10px"}}>
                                      {"fecha"}
                                    </th>
                                    <th style={{fontWeight: "500", padding: "0 10px", textAlign: "right"}}>
                                      {"casos"}
                                    </th>
                                    <th style={{fontWeight: "500", padding: "0 10px", textAlign: "right"}}>
                                      {"aciertos"}
                                    </th>
                                    <th style={{fontWeight: "500", padding: "0 10px", textAlign: "right"}}>
                                      {"precisión"}
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr style={{height: "38px", borderTop: "1px solid rgba(13,15,14,0.10)", background: "rgba(13,15,14,0.04)"}}>
                                    <td style={{padding: "0 10px", borderLeft: "2px solid #0d0f0e", fontWeight: "500"}}>
                                      {"#7"}
                                    </td>
                                    <td style={{padding: "0 10px"}}>
                                      {"18 oct"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right"}}>
                                      {"33"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right"}}>
                                      {"32"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right", fontWeight: "600"}}>
                                      {"97.0%"}
                                    </td>
                                  </tr>
                                  <tr style={{height: "38px", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                                    <td style={{padding: "0 10px", borderLeft: "2px solid transparent", fontWeight: "500"}}>
                                      {"#6"}
                                    </td>
                                    <td style={{padding: "0 10px"}}>
                                      {"18 oct"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right"}}>
                                      {"33"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right"}}>
                                      {"32"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right", fontWeight: "400"}}>
                                      {"97.0%"}
                                    </td>
                                  </tr>
                                  <tr style={{height: "38px", borderTop: "1px solid rgba(13,15,14,0.10)"}}>
                                    <td style={{padding: "0 10px", borderLeft: "2px solid transparent", fontWeight: "500"}}>
                                      {"#5"}
                                    </td>
                                    <td style={{padding: "0 10px"}}>
                                      {"18 oct"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right"}}>
                                      {"30"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right"}}>
                                      {"29"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right", fontWeight: "400"}}>
                                      {"96.7%"}
                                    </td>
                                  </tr>
                                  <tr style={{height: "38px", borderTop: "1px solid rgba(13,15,14,0.10)", borderBottom: "1px solid rgba(13,15,14,0.10)"}}>
                                    <td style={{padding: "0 10px", borderLeft: "2px solid transparent", fontWeight: "500"}}>
                                      {"#4"}
                                    </td>
                                    <td style={{padding: "0 10px"}}>
                                      {"18 oct"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right"}}>
                                      {"30"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right"}}>
                                      {"29"}
                                    </td>
                                    <td style={{padding: "0 10px", textAlign: "right", fontWeight: "400"}}>
                                      {"96.7%"}
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div style={{background: "#ffffff", boxShadow: "0 0 0 1px #d3d2d0", borderRadius: "10px", padding: "12px 14px", display: "flex", flexDirection: "column", gap: "8px"}}>
                              <div style={{fontWeight: "500"}}>
                                {"Detalle del error"}
                              </div>
                              <div style={{display: "flex", gap: "8px", alignItems: "center"}}>
                                <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                  {"LV-23"}
                                </span>
                                <span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "22px", padding: "0 8px", borderRadius: "4px", background: "#fbf0ea", color: "#c2410c", fontSize: "12px", fontWeight: "500"}}>
                                  <span style={{width: "5px", height: "5px", background: "#c2410c"}}></span>
                                  {"Falla"}
                                </span>
                              </div>
                              <div style={{fontWeight: "500"}}>
                                {"¿Qué incluye la casa al entregarla?"}
                              </div>
                              <div style={{color: "rgba(13,15,14,0.6)"}}>
                                {"Contenido correcto y completo, pero la respuesta excede tres párrafos."}
                              </div>
                              <div style={{display: "flex", gap: "6px", alignItems: "center", fontSize: "12px", color: "rgba(13,15,14,0.6)"}}>
                                {"Regla"}
                                <span style={{display: "inline-flex", alignItems: "center", height: "22px", padding: "0 7px", borderRadius: "4px", background: "rgba(13,15,14,0.06)", fontSize: "12px", fontWeight: "500", letterSpacing: "0.04em", fontVariantNumeric: "tabular-nums slashed-zero"}}>
                                  {"TONE-01"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </>)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
  );
}
