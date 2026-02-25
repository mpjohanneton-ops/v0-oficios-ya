import { RevealWrapper } from "./reveal-wrapper"

export function Urgencias({ onOpenClientModal }: { onOpenClientModal: () => void }) {
  return (
    <section className="section bg2-section" id="urgencias">
      <div className="container">
        <div className="two-col">
          <RevealWrapper>
            <div className="map-box">
              <div className="map-area">
                <div className="map-grid-bg" />
                <div className="street" style={{ top: "40%", left: 0, right: 0, height: "24px" }} />
                <div className="street" style={{ top: 0, bottom: 0, left: "35%", width: "18px" }} />
                <div className="street" style={{ top: "65%", left: 0, right: 0, height: "14px" }} />
                <div className="street" style={{ top: 0, bottom: 0, left: "68%", width: "14px" }} />
                <div className="pin-pro" style={{ top: "20%", left: "22%", background: "linear-gradient(135deg,#f97316,#ea580c)" }}>{"🔧"}</div>
                <div className="pin-pro" style={{ top: "55%", left: "55%", background: "linear-gradient(135deg,#14b8a6,#0d9488)" }}>{"🔑"}</div>
                <div className="pin-pro" style={{ top: "30%", left: "72%", background: "linear-gradient(135deg,#eab308,#ca8a04)" }}>{"⚡"}</div>
                <div className="pin-client" style={{ top: "36%", left: "38%", transform: "translate(-50%,-50%)" }}>{"📍"}</div>
                <div className="map-eta">
                  <div className="map-eta-v">12 min</div>
                  <div className="map-eta-l">ETA estimado</div>
                </div>
              </div>
              <div className="map-info">
                <div className="map-row">
                  <div className="map-av">{"🔧"}</div>
                  <div>
                    <div className="map-name">{"Carlos Ramírez"}</div>
                    <div className="map-trade">{"Plomero · En camino"}</div>
                  </div>
                  <div className="map-dist">
                    <div className="map-dv">0.4 km</div>
                    <div className="map-dl">{"de tu ubicación"}</div>
                  </div>
                </div>
              </div>
            </div>
          </RevealWrapper>
          <RevealWrapper style={{ transitionDelay: ".15s" }}>
            <span className="pill" style={{ background: "rgba(239,68,68,.1)", border: "1px solid rgba(239,68,68,.2)", color: "var(--oy-red)", marginBottom: "16px" }}>{"🚨 Urgencias 24/7"}</span>
            <h2 className="col-h2">{"¿Pérdida de agua"}<br />{"a las 2am? Tenemos"}<br />{"la solución."}</h2>
            <p className="col-p">{"El módulo de urgencias conecta clientes con profesionales en tiempo real con geolocalización tipo Uber. El profesional más cercano y disponible recibe el pedido al instante."}</p>
            <div className="urg-feats">
              <div className="uf"><div className="uf-ic">{"📍"}</div><div className="uf-t">{"Geolocalización real"}</div><div className="uf-d">{"Ves exactamente dónde está el profesional y el tiempo estimado de llegada."}</div></div>
              <div className="uf"><div className="uf-ic">{"⚡"}</div><div className="uf-t">Respuesta en minutos</div><div className="uf-d">{"El sistema asigna automáticamente al profesional más cercano disponible."}</div></div>
              <div className="uf"><div className="uf-ic">{"🛡️"}</div><div className="uf-t">Siempre verificado</div><div className="uf-d">{"Incluso en urgencias, solo llegan profesionales con antecedentes OK."}</div></div>
              <div className="uf"><div className="uf-ic">{"💳"}</div><div className="uf-t">{"Cobro automático"}</div><div className="uf-d">{"El pago se procesa al finalizar. Sin efectivo, sin sorpresas."}</div></div>
            </div>
            <button className="btn btn-primary" onClick={onOpenClientModal}>{"🚨 Probar urgencias"}</button>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}
