import { RevealWrapper } from "./reveal-wrapper"

export function Seguros() {
  return (
    <section className="section" id="seguros">
      <div className="container">
        <div className="seguros-inner">
          <RevealWrapper>
            <span className="pill pill-p" style={{ marginBottom: "16px" }}>Alianzas estratégicas</span>
            <h2 className="col-h2">{"OficiosYa + Seguros:"}<br />el negocio que<br />se potencia solo</h2>
            <p className="col-p">{"Las aseguradoras necesitan una red de profesionales verificados para cubrir siniestros. OficiosYa es esa red. Tres modelos que generan ingresos adicionales desde el primer mes."}</p>
            <div className="seg-models">
              <div className="seg-model">
                <div className="seg-model-num" style={{ background: "var(--accent)" }}>1</div>
                <div>
                  <div className="seg-model-title">Red de prestadores para aseguradoras</div>
                  <div className="seg-model-desc">{"Las aseguradoras pagan un fee mensual fijo por acceder a nuestra red de grúas, cerrajeros y mecánicos para cubrir sus siniestros 24/7."}</div>
                  <span className="seg-model-badge" style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)", color: "var(--accent)" }}>{"💰 Fee mensual + precio por servicio"}</span>
                </div>
              </div>
              <div className="seg-model">
                <div className="seg-model-num" style={{ background: "var(--oy-teal)" }}>2</div>
                <div>
                  <div className="seg-model-title">{"Garantía de trabajo para el cliente"}</div>
                  <div className="seg-model-desc">{"Al contratar un profesional, el cliente puede sumar una garantía de 30 días por $800 ARS. Si el trabajo falla, OficiosYa lo repara. La aseguradora cubre el riesgo."}</div>
                  <span className="seg-model-badge" style={{ background: "rgba(45,212,191,0.1)", border: "1px solid rgba(45,212,191,0.2)", color: "var(--oy-teal)" }}>{"🛡️ 20–30% de comisión por póliza"}</span>
                </div>
              </div>
              <div className="seg-model">
                <div className="seg-model-num" style={{ background: "var(--oy-purple)" }}>3</div>
                <div>
                  <div className="seg-model-title">Seguro de Responsabilidad Civil para el profesional</div>
                  <div className="seg-model-desc">{"El profesional paga $2.500 ARS/mes extra y tiene cobertura RC. Si rompe algo en casa del cliente, la póliza lo cubre. Vos actuás como broker."}</div>
                  <span className="seg-model-badge" style={{ background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.2)", color: "var(--oy-purple)" }}>{"📋 Disponible desde el mes 1"}</span>
                </div>
              </div>
            </div>
          </RevealWrapper>
          <RevealWrapper style={{ transitionDelay: ".15s" }}>
            <div className="seg-mockup">
              <div className="seg-how-badge" style={{ marginBottom: "6px" }}>
                {"🤝"} <span>{"Aseguradoras que operan este modelo en Argentina"}</span>
              </div>
              <SegCard
                logo="🏦" logoColor="#1d4ed8,#1e40af"
                name="Red de prestadores" type="Modelo 1 · Asistencia en ruta"
                body="La aseguradora te paga por tener acceso garantizado a tu red. Cada vez que un asegurado necesita grúa o mecánico en ruta, el sistema asigna al profesional más cercano de OficiosYa."
                numbers={[
                  { val: "$200", lbl: "USD/mes por provincia", color: "var(--accent)" },
                  { val: "15%", lbl: "comisión por servicio", color: "var(--oy-green)" },
                  { val: "+500", lbl: "profesionales para negociar", color: "var(--oy-teal)" },
                ]}
              />
              <SegCard
                logo="🛡️" logoColor="#16a34a,#15803d"
                name="Garantía de trabajo" type="Modelo 2 · Para el cliente · Desde mes 4"
                body="El cliente paga $800 ARS extra al contratar. Si el trabajo falla en 30 días, se repara sin costo. Federación Patronal y Sancor tienen programas de afiliados para esto."
                numbers={[
                  { val: "$800", lbl: "ARS por garantía", color: "var(--accent)" },
                  { val: "25%", lbl: "comisión OficiosYa", color: "var(--oy-green)" },
                  { val: "$200", lbl: "ARS neto por servicio", color: "var(--oy-teal)" },
                ]}
              />
              <SegCard
                logo="📋" logoColor="#7c3aed,#6d28d9"
                name="RC para el profesional" type="Modelo 3 · Disponible desde mes 1"
                body="El profesional paga $2.500 ARS/mes adicionales y tiene cobertura de Responsabilidad Civil. San Cristóbal tiene programa de broker digital — se integra en 2 semanas."
                numbers={[
                  { val: "$2.500", lbl: "ARS/mes póliza", color: "var(--accent)" },
                  { val: "20%", lbl: "comisión OficiosYa", color: "var(--oy-green)" },
                  { val: "$500", lbl: "ARS neto por profesional", color: "var(--oy-teal)" },
                ]}
              />
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}

function SegCard({ logo, logoColor, name, type, body, numbers }: {
  logo: string; logoColor: string; name: string; type: string; body: string;
  numbers: { val: string; lbl: string; color: string }[];
}) {
  return (
    <div className="seg-card">
      <div className="seg-card-head">
        <div className="seg-card-logo" style={{ background: `linear-gradient(135deg,${logoColor})` }}>{logo}</div>
        <div>
          <div className="seg-card-name">{name}</div>
          <div className="seg-card-type">{type}</div>
        </div>
      </div>
      <div className="seg-card-body">{body}</div>
      <div className="seg-card-numbers">
        {numbers.map((n, i) => (
          <div key={i} className="scn">
            <div className="scn-val" style={{ color: n.color }}>{n.val}</div>
            <div className="scn-lbl">{n.lbl}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
