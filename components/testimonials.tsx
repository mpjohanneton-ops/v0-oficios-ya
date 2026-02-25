import { RevealWrapper } from "./reveal-wrapper"

const testimonials = [
  {
    text: "En el primer mes conseguí 8 clientes nuevos. El módulo de urgencias me genera 3 o 4 trabajos por semana. Lo mejor es que el cobro es automático — nunca más me quedé sin cobrar.",
    name: "Carlos Ramírez",
    role: "Plomero · CABA · Plan Pro",
    icon: "🔧",
    color: "#f97316,#ea580c",
  },
  {
    text: "Finalmente puedo dejar entrar a alguien a mi casa sin preocuparme. Los antecedentes verificados me dan una seguridad que ninguna otra plataforma ofrece. Y el presupuesto antes de empezar es un cambio enorme.",
    name: "Valentina Morales",
    role: "Cliente · Palermo, CABA",
    icon: "👩",
    color: "#8b5cf6,#7c3aed",
  },
  {
    text: "El dashboard de Mi Negocio me ayudó a darme cuenta de que los desagotes son lo que más me rinde. Me enfoco en eso y subí el ticket promedio un 40%. Vale cada peso del plan Pro.",
    name: "Miguel Acosta",
    role: "Cerrajero · Flores, CABA · Plan Pro",
    icon: "🔑",
    color: "#14b8a6,#0d9488",
  },
]

export function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="sec-ey"><span className="pill pill-g">Lo que dicen</span></div>
        <h2 className="sec-h">Profesionales y clientes<br />que ya lo usan</h2>
        <p className="sec-sub">{"Más de 8.000 usuarios en toda Argentina."}</p>
        <RevealWrapper>
          <div className="testi-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="tcard">
                <div className="tquote">{"\u201C"}</div>
                <div className="ttext">{t.text}</div>
                <div className="tauthor">
                  <div className="tav" style={{ background: `linear-gradient(135deg,${t.color})` }}>{t.icon}</div>
                  <div>
                    <div className="tnm">{t.name}</div>
                    <div className="trole">{t.role}</div>
                    <div className="tstars">{"★★★★★"}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealWrapper>
      </div>
    </section>
  )
}
