import { RevealWrapper } from "./reveal-wrapper"

const barValues = [6000, 9000, 4000, 12000, 8000, 7000, 2000]
const barLabels = ["L", "M", "Mi", "J", "V", "S", "D"]
const maxBar = Math.max(...barValues)

export function MiNegocio() {
  return (
    <section className="section" id="mi-negocio">
      <div className="container">
        <div className="two-col">
          <RevealWrapper style={{ order: 2 }}>
            <span className="pill pill-p" style={{ marginBottom: "16px" }}>Solo plan Pro</span>
            <h2 className="col-h2">{"Llevá los números"}<br />de tu negocio<br />en la app</h2>
            <p className="col-p">
              {"Con el plan Pro tenés acceso al módulo "}
              <strong style={{ color: "var(--text)" }}>Mi Negocio</strong>
              {" — un dashboard completo para ver cuánto facturaste, cuáles son tus servicios más rentables y si vas a llegar al objetivo del mes."}
            </p>
            <div className="neg-feats">
              <div className="nf"><div className="nf-ic" style={{ background: "rgba(74,222,128,.1)" }}>{"💰"}</div><div><div className="nf-t">{"Facturación en tiempo real"}</div><div className="nf-d">{"Total bruto, neto después de comisión y comparativa vs período anterior."}</div></div></div>
              <div className="nf"><div className="nf-ic" style={{ background: "rgba(249,115,22,.1)" }}>{"📊"}</div><div><div className="nf-t">{"Servicios más rentables"}</div><div className="nf-d">{"Ranking de qué tipo de trabajo te genera más ingresos y cuántas veces lo hiciste."}</div></div></div>
              <div className="nf"><div className="nf-ic" style={{ background: "rgba(167,139,250,.1)" }}>{"🎯"}</div><div><div className="nf-t">Objetivos y proyecciones</div><div className="nf-d">{"Fijá tu objetivo mensual y la app te proyecta si vas a llegar al ritmo actual."}</div></div></div>
              <div className="nf"><div className="nf-ic" style={{ background: "rgba(45,212,191,.1)" }}>{"📅"}</div><div><div className="nf-t">Historial de trabajos</div><div className="nf-d">{"Todos tus trabajos con cliente, monto y estado de cobro."}</div></div></div>
            </div>
          </RevealWrapper>
          <RevealWrapper style={{ order: 1, transitionDelay: ".15s" }}>
            <DashboardMockup />
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}

function DashboardMockup() {
  return (
    <div className="dash-box">
      <div className="dash-hdr">
        <div>{"📊"}</div>
        <div className="dash-title">Mi Negocio</div>
        <div className="period-tabs">
          <button className="ptab ptab-on">Semana</button>
          <button className="ptab ptab-off">Mes</button>
          <button className="ptab ptab-off">{"Año"}</button>
        </div>
      </div>
      <div className="dash-kpis">
        <div className="dk dk-main">
          <div>
            <div className="dk-v" style={{ color: "var(--oy-green)", fontSize: "1.6rem" }}>$48.000</div>
            <div className="dk-l">{"Facturación esta semana"}</div>
            <div className="dk-d" style={{ color: "var(--oy-green)" }}>{"↑ +12% vs semana anterior"}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: ".62rem", color: "var(--muted)", marginBottom: "3px" }}>{"Neto (−15%)"}</div>
            <div style={{ fontFamily: "'Cabinet Grotesk', system-ui, sans-serif", fontSize: "1.1rem", fontWeight: 900, color: "var(--oy-teal)" }}>$40.800</div>
          </div>
        </div>
        <div className="dk"><div className="dk-v" style={{ color: "var(--accent)" }}>8</div><div className="dk-l">Trabajos</div><div className="dk-d" style={{ color: "var(--accent)" }}>{"↑ +3"}</div></div>
        <div className="dk"><div className="dk-v" style={{ color: "var(--oy-purple)" }}>38%</div><div className="dk-l">{"Conversión"}</div><div className="dk-d" style={{ color: "var(--sub)" }}>{"—"}</div></div>
        <div className="dk"><div className="dk-v" style={{ color: "var(--oy-gold)" }}>{"4.9★"}</div><div className="dk-l">Rating</div><div className="dk-d" style={{ color: "var(--oy-green)" }}>{"✅"}</div></div>
      </div>
      <div className="dash-chart-area">
        <div className="dca-title">{"Facturación por día"}</div>
        <div className="dbars">
          {barValues.map((v, i) => {
            const pct = Math.round((v / maxBar) * 100)
            return (
              <div key={i} className="dbc">
                <div
                  className="dbar"
                  style={{
                    height: `${pct}%`,
                    background: v === maxBar ? "var(--accent)" : "rgba(249,115,22,.28)",
                  }}
                />
                <div className="dbarlbl">{barLabels[i]}</div>
              </div>
            )
          })}
        </div>
      </div>
      <div className="dash-srv">
        <div className="ds-title">Top servicios</div>
        <div className="ds-row"><div className="ds-dot" style={{ background: "var(--accent)" }} /><div className="ds-nm">{"🥇 Destape cañería"}</div><div className="ds-rev">$42.000</div></div>
        <div className="ds-row"><div className="ds-dot" style={{ background: "var(--oy-teal)" }} /><div className="ds-nm">{"🥈 Rotura de tubería"}</div><div className="ds-rev">$28.000</div></div>
        <div className="ds-row"><div className="ds-dot" style={{ background: "var(--oy-purple)" }} /><div className="ds-nm">{"🥉 Canilla nueva"}</div><div className="ds-rev">$18.000</div></div>
      </div>
    </div>
  )
}
