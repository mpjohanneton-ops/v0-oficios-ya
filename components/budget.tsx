import { RevealWrapper } from "./reveal-wrapper"

export function Budget() {
  return (
    <section className="section" id="presupuestos">
      <div className="container">
        <div className="two-col">
          <RevealWrapper>
            <div className="chat-box">
              <div className="chat-hdr">
                <div className="chat-av-ic" style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}>{"🔧"}</div>
                <div>
                  <div className="chat-nm">{"Carlos Ramírez"}</div>
                  <div className="chat-st">{"● En línea"}</div>
                </div>
                <div className="chat-lock">{"🔒 Chat seguro · sin WhatsApp"}</div>
              </div>
              <div className="chat-body">
                <div className="msg msg-them">{"Hola, vi las fotos. Parece un tapón en el sifón. Paso mañana a las 10 a revisar, la visita es sin costo."}</div>
                <div className="msg msg-me">{"Perfecto, gracias! Te espero."}</div>
                <div className="msg-block">{"🔒 Número bloqueado — OficiosYa protege tu experiencia. Usá el chat de la app."}</div>
                <div className="msg msg-them">{"Vine a revisar. Les mando el presupuesto:"}</div>
                <div className="budget-box">
                  <div className="bx-title">{"📋 Presupuesto — Destape + reparación"}</div>
                  <div className="bx-row">{"Mano de obra (2hs)"}<span>$12.000</span></div>
                  <div className="bx-row">Materiales<span>$3.500</span></div>
                  <div className="bx-row">Traslado<span>$0</span></div>
                  <div className="bx-total"><div>Total</div><div style={{ color: "var(--accent)" }}>$15.500</div></div>
                </div>
              </div>
              <div className="chat-acts">
                <button className="chat-accept">{"✅ Aceptar presupuesto"}</button>
                <button className="chat-decline">Pedir cambios</button>
              </div>
            </div>
          </RevealWrapper>
          <RevealWrapper style={{ transitionDelay: ".15s" }}>
            <span className="pill pill-o" style={{ marginBottom: "16px" }}>Presupuestos transparentes</span>
            <h2 className="col-h2">Sin cotizaciones<br />a ciegas.<br />Sin WhatsApp.</h2>
            <p className="col-p">{"El profesional visita, diagnostica y recién entonces manda el presupuesto detallado — porque nadie puede cotizar sin ver el problema. Todo queda en la app: el chat, el presupuesto y el pago."}</p>
            <div className="bsteps">
              <div className="bstep">
                <div className="bsl"><div className="bsn">1</div><div className="bsline" /></div>
                <div className="bsbody">
                  <div className="bstitle">{"Describís el problema con fotos"}</div>
                  <div className="bsdesc">{"Sacá una foto, contá qué pasó. Sin necesidad de saber el diagnóstico técnico."}</div>
                  <span className="bstag" style={{ background: "rgba(74,222,128,.08)", border: "1px solid rgba(74,222,128,.2)", color: "var(--oy-green)" }}>{"📸 Foto + texto"}</span>
                </div>
              </div>
              <div className="bstep">
                <div className="bsl"><div className="bsn">2</div><div className="bsline" /></div>
                <div className="bsbody">
                  <div className="bstitle">{"Visita diagnóstico sin compromiso"}</div>
                  <div className="bsdesc">{"El profesional va, revisa en tu domicilio y diagnostica el problema real."}</div>
                  <span className="bstag" style={{ background: "rgba(45,212,191,.08)", border: "1px solid rgba(45,212,191,.2)", color: "var(--oy-teal)" }}>{"🆓 Sin costo previo"}</span>
                </div>
              </div>
              <div className="bstep">
                <div className="bsl"><div className="bsn">3</div></div>
                <div className="bsbody">
                  <div className="bstitle">{"Presupuesto detallado, lo aceptás o no"}</div>
                  <div className="bsdesc">{"Mano de obra + materiales + traslado. Transparente. Sin sorpresas al final."}</div>
                  <span className="bstag" style={{ background: "rgba(249,115,22,.08)", border: "1px solid rgba(249,115,22,.2)", color: "var(--accent)" }}>{"📋 Precio fijo antes de empezar"}</span>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}
