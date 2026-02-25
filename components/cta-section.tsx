export function CTASection({ onOpenClientModal, onOpenProModal }: { onOpenClientModal: () => void; onOpenProModal: () => void }) {
  return (
    <section className="cta-sec">
      <div className="cta-glow" />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="sec-ey"><span className="pill pill-g">{"Empezá hoy"}</span></div>
        <h2>
          El profesional seguro<br />
          que estabas buscando<br />
          <em style={{ color: "var(--accent)" }}>ya existe</em>
        </h2>
        <p>
          {"Más de 8.000 profesionales verificados en 27 provincias."}<br />
          {"Descargá la app o registrate como profesional ahora."}
        </p>
        <div className="cta-btns">
          <a href="#" className="app-btn">
            <div className="ab-ic">{"📱"}</div>
            <div><div className="ab-sub">Descargar en</div><div className="ab-nm">App Store</div></div>
          </a>
          <a href="#" className="app-btn">
            <div className="ab-ic">{"🤖"}</div>
            <div><div className="ab-sub">Disponible en</div><div className="ab-nm">Google Play</div></div>
          </a>
          <button className="btn btn-primary btn-lg" onClick={onOpenProModal}>
            {"Registrarme como profesional →"}
          </button>
        </div>
      </div>
    </section>
  )
}
