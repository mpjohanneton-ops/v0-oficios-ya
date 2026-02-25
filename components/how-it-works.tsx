import { RevealWrapper } from "./reveal-wrapper"

export function HowItWorks() {
  const steps = [
    { num: "01", icon: "📸", title: "Describí el problema", desc: "Sacá una foto, contá qué pasó y elegí la categoría. No necesitás saber qué tiene — el profesional lo diagnostica." },
    { num: "02", icon: "🔍", title: "Elegí un profesional", desc: "Filtrá por provincia, ciudad y barrio. Todos tienen antecedentes verificados y reseñas reales de clientes anteriores." },
    { num: "03", icon: "📋", title: "Recibí el presupuesto", desc: "El profesional visita, diagnostica y te envía el presupuesto detallado desde la app. Aceptás o rechazás con un tap." },
    { num: "04", icon: "✅", title: "Pagá y calificá", desc: "Pagá de forma segura a través de la plataforma. Una vez terminado el trabajo, dejá tu reseña verificada." },
  ]

  return (
    <section className="section" id="como-funciona">
      <div className="container">
        <div className="sec-ey"><span className="pill pill-o">{"¿Cómo funciona?"}</span></div>
        <h2 className="sec-h">{"Encontrá un profesional"}<br />en 4 pasos</h2>
        <p className="sec-sub">{"Sin llamadas, sin esperar. Todo desde la app."}</p>
        <RevealWrapper>
          <div className="steps-grid">
            {steps.map((s) => (
              <div key={s.num} className="step-card">
                <div className="step-num">{s.num}</div>
                <div className="step-icon">{s.icon}</div>
                <div className="step-title">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </RevealWrapper>
      </div>
    </section>
  )
}
