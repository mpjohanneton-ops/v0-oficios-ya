"use client"

import { useState } from "react"
import { RevealWrapper } from "./reveal-wrapper"

const planData = {
  s: { m: "$7.900", a: "$6.320", ma: "$75.800/año · Ahorrás $13.800" },
  v: { m: "$11.900", a: "$9.520", ma: "$114.200/año · Ahorrás $28.600" },
  p: { m: "$17.900", a: "$14.320", ma: "$171.800/año · Ahorrás $42.800" },
}

export function Plans({ onOpenProModal }: { onOpenProModal: () => void }) {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <section className="section bg2-section" id="planes">
      <div className="container">
        <div className="sec-ey"><span className="pill pill-o">Para profesionales</span></div>
        <h2 className="sec-h">{"Elegí tu plan"}</h2>
        <p className="sec-sub">{"Todos incluyen verificación de antecedentes. Cancelás cuando querés."}</p>

        <div className="planes-toggle">
          <span className={`ptlbl ${!isAnnual ? "on" : ""}`}>Mensual</span>
          <div className={`pt-sw ${isAnnual ? "active" : ""}`} onClick={() => setIsAnnual(!isAnnual)}>
            <div className="pt-thumb" />
          </div>
          <span className={`ptlbl ${isAnnual ? "on" : ""}`}>Anual</span>
          <span className="pill pill-g" style={{ fontSize: ".68rem" }}>{"−20%"}</span>
        </div>

        <RevealWrapper>
          <div className="planes-grid">
            {/* Starter */}
            <div className="plan">
              <div className="plan-ic">{"⚡"}</div>
              <div className="plan-nm">Starter</div>
              <div className="plan-ds">{"Para empezar a conseguir clientes. Perfil verificado y visible en búsquedas."}</div>
              <div className="plan-pr">
                <div className="plan-prv">
                  {isAnnual ? planData.s.a : planData.s.m}
                  <span style={{ fontSize: "1rem", fontWeight: 500, color: "var(--muted)" }}>/mes</span>
                </div>
                <div className="plan-prl">{"Equivale a 1–2 horas de trabajo"}</div>
                {isAnnual && <div className="plan-pra" style={{ display: "block" }}>{planData.s.ma}</div>}
              </div>
              <div className="plan-div" />
              <div className="plan-feats">
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">Perfil verificado RENAPER</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">{"Aparecés en búsquedas"}</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">Chat en plataforma</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">Hasta 3 fotos de trabajos</div></div>
                <div className="pfi"><div className="pfi-no">{"✗"}</div><div className="pfi-t">Urgencias (Verificado+)</div></div>
                <div className="pfi"><div className="pfi-no">{"✗"}</div><div className="pfi-t">Mi Negocio (solo Pro)</div></div>
              </div>
              <button className="plan-btn plan-btn-s" onClick={onOpenProModal}>{"Empezar gratis 30 días"}</button>
            </div>

            {/* Verificado */}
            <div className="plan hot">
              <div className="plan-hot-badge">{"⭐ Más popular"}</div>
              <div className="plan-ic">{"🛡️"}</div>
              <div className="plan-nm">Verificado</div>
              <div className="plan-ds">{"El más elegido. Accedé a urgencias y conseguí más trabajo."}</div>
              <div className="plan-pr">
                <div className="plan-prv">
                  {isAnnual ? planData.v.a : planData.v.m}
                  <span style={{ fontSize: "1rem", fontWeight: 500, color: "var(--muted)" }}>/mes</span>
                </div>
                <div className="plan-prl">1 urgencia ya paga el plan</div>
                {isAnnual && <div className="plan-pra" style={{ display: "block" }}>{planData.v.ma}</div>}
              </div>
              <div className="plan-div" />
              <div className="plan-feats">
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">Todo lo de Starter</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">{"🚨 Módulo de urgencias 24/7"}</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">Hasta 10 fotos de trabajos</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">Badge Verificado+ en el perfil</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">Soporte por chat</div></div>
                <div className="pfi"><div className="pfi-no">{"✗"}</div><div className="pfi-t">Mi Negocio (solo Pro)</div></div>
              </div>
              <button className="plan-btn plan-btn-p" onClick={onOpenProModal}>{"Empezar gratis 30 días"}</button>
            </div>

            {/* Pro */}
            <div className="plan">
              <div className="plan-ic">{"💎"}</div>
              <div className="plan-nm">Pro</div>
              <div className="plan-ds">{"Para profesionales que quieren crecer y llevar su negocio con datos."}</div>
              <div className="plan-pr">
                <div className="plan-prv">
                  {isAnnual ? planData.p.a : planData.p.m}
                  <span style={{ fontSize: "1rem", fontWeight: 500, color: "var(--muted)" }}>/mes</span>
                </div>
                <div className="plan-prl">{"Dashboard Mi Negocio incluido"}</div>
                {isAnnual && <div className="plan-pra" style={{ display: "block" }}>{planData.p.ma}</div>}
              </div>
              <div className="plan-div" />
              <div className="plan-feats">
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">Todo lo de Verificado</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">{"📊 Mi Negocio — dashboard completo"}</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">Destacado 1x/mes en tu zona</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">Fotos ilimitadas</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">{"Estadísticas completas"}</div></div>
                <div className="pfi"><div className="pfi-ok">{"✓"}</div><div className="pfi-t ok">{"Badge Pro ⭐ + soporte prioritario"}</div></div>
              </div>
              <button className="plan-btn plan-btn-s" onClick={onOpenProModal}>{"Empezar gratis 30 días"}</button>
            </div>
          </div>
        </RevealWrapper>
        <p style={{ textAlign: "center", fontSize: ".78rem", color: "var(--muted)", marginTop: "24px" }}>
          {"💳 Pagás con tarjeta o transferencia · Cancelás cuando querés, sin penalidad · Los precios no incluyen IVA"}
        </p>
      </div>
    </section>
  )
}
