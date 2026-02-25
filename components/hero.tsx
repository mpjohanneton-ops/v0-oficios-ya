export function Hero({ onOpenClientModal, onOpenProModal }: { onOpenClientModal: () => void; onOpenProModal: () => void }) {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
        <div className="grid-lines" />
      </div>
      <div className="container">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="eyebrow-row">
              <div className="live-dot" />
              <span className="eyebrow-text">{"Profesionales verificados · Todo Argentina"}</span>
            </div>
            <h1>
              El profesional<br />
              de confianza,<br />
              <em>a un tap</em>
            </h1>
            <p className="hero-desc">
              {"Plomeros, electricistas, mecánicos, grúas y más — todos con antecedentes penales verificados por RENAPER. Hogar, auto y ruta. Presupuesto transparente, chat seguro, urgencias en minutos."}
            </p>
            <div className="hero-ctas">
              <button className="btn btn-primary btn-lg" onClick={onOpenClientModal}>
                {"🔍 Buscar profesional"}
              </button>
              <button className="btn btn-outline btn-lg" onClick={onOpenProModal}>
                Registrarme como pro
              </button>
            </div>
            <div className="trust-row">
              <div className="trust-stat">
                <div className="ts-val">8.412</div>
                <div className="ts-lbl">Profesionales activos</div>
              </div>
              <div className="trust-div" />
              <div className="trust-stat">
                <div className="ts-val">100%</div>
                <div className="ts-lbl">Antecedentes verificados</div>
              </div>
              <div className="trust-div" />
              <div className="trust-stat">
                <div className="ts-val">{"4.9★"}</div>
                <div className="ts-lbl">Rating promedio</div>
              </div>
              <div className="trust-div" />
              <div className="trust-stat">
                <div className="ts-val">27</div>
                <div className="ts-lbl">Provincias</div>
              </div>
            </div>
          </div>
          <div className="hero-right">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  )
}

function PhoneMockup() {
  return (
    <div className="phone-wrap">
      <div className="floater f1">
        <div className="fl-ic">{"🛡️"}</div>
        <div className="fl-lbl">Verificado RENAPER</div>
        <div className="fl-val" style={{ color: "var(--oy-green)" }}>{"✅ Aprobado"}</div>
      </div>
      <div className="floater f2">
        <div className="fl-lbl">Urgencia atendida</div>
        <div className="fl-val" style={{ color: "var(--oy-teal)" }}>{"🚀 12 min"}</div>
      </div>
      <div className="floater f3">
        <div className="fl-ic">{"💰"}</div>
        <div className="fl-lbl">Cobro garantizado</div>
        <div className="fl-val" style={{ color: "var(--accent)" }}>$8.500</div>
      </div>
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="pscreen">
          <div className="ph">
            <div className="ph-row">
              <div className="ph-logo">Oficios<span>Ya</span></div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ fontSize: ".65rem", color: "var(--muted)" }}>{"📍 Palermo"}</div>
                <div className="ph-av">{"🔧"}</div>
              </div>
            </div>
            <div className="ph-search">{"🔍"} <span>{"¿Qué necesitás?"}</span></div>
            <div className="ph-urg">{"🚨 Necesito un profesional AHORA"}</div>
          </div>
          <div className="pb">
            <div className="pb-stitle">{"⚡ Disponibles ahora"}</div>
            <PhoneCard name="Carlos R." trade="Plomero · 0.4 km" price="$8.000/h" rating="4.9" icon="🔧" color="#f97316,#ea580c" badges={["verif", "pro"]} />
            <PhoneCard name="Sebastián V." trade="Electricista · 2.1 km" price="$7.500/h" rating="4.7" icon="⚡" color="#eab308,#ca8a04" badges={["verif"]} />
            <PhoneCard name="Miguel A." trade="Cerrajero · 1.8 km" price="$9.000/h" rating="4.8" icon="🔑" color="#14b8a6,#0d9488" badges={["verif", "pro"]} />
          </div>
        </div>
      </div>
    </div>
  )
}

function PhoneCard({ name, trade, price, rating, icon, color, badges }: {
  name: string; trade: string; price: string; rating: string;
  icon: string; color: string; badges: string[];
}) {
  return (
    <div className="pcard">
      <div className="pav" style={{ background: `linear-gradient(135deg,${color})` }}>{icon}</div>
      <div>
        <div className="pname">{name}</div>
        <div className="ptrade">{trade}</div>
        <div className="pbadges">
          {badges.includes("verif") && <div className="pbadge pb-g">{"✅ Verif."}</div>}
          {badges.includes("pro") && <div className="pbadge pb-o">{"💎 Pro"}</div>}
        </div>
      </div>
      <div style={{ marginLeft: "auto", textAlign: "right" }}>
        <div className="pprice">{price}</div>
        <div className="prating">{"★ "}{rating}</div>
      </div>
    </div>
  )
}
