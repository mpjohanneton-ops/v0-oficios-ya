"use client"

import { useState } from "react"
import { RevealWrapper } from "./reveal-wrapper"

const hogarCards = [
  { icon: "🔧", name: "Plomero", desc: "Destapes, pérdidas, cañerías, termotanques", ticket: "$8.000–$25.000", urgente: true },
  { icon: "🔥", name: "Gasista matriculado", desc: "Pérdidas de gas, estufas, calefones, instalaciones", ticket: "$10.000–$35.000", urgente: true },
  { icon: "⚡", name: "Electricista", desc: "Cortes de luz, tableros, instalaciones, enchufes", ticket: "$7.000–$20.000", urgente: true },
  { icon: "🔑", name: "Cerrajero", desc: "Apertura de puertas, cambio de cerraduras, cajas fuertes", ticket: "$8.000–$18.000", urgente: true },
  { icon: "❄️", name: "Aire acondicionado", desc: "Instalación, reparación, limpieza de filtros, carga de gas", ticket: "$12.000–$40.000", urgente: false },
  { icon: "🪵", name: "Carpintero", desc: "Puertas, muebles a medida, reparaciones, placard", ticket: "$10.000–$50.000", urgente: false },
  { icon: "🖌️", name: "Pintor", desc: "Pintura interior, exterior, enduídos, texturas", ticket: "$15.000–$80.000", urgente: false },
  { icon: "🧱", name: "Albañil", desc: "Reparaciones, refacciones, impermeabilizaciones", ticket: "$20.000–$150.000", urgente: false },
  { icon: "🪟", name: "Vidriería", desc: "Vidrios rotos, ventanas, marcos, espejos", ticket: "$8.000–$30.000", urgente: true },
  { icon: "🐛", name: "Fumigador", desc: "Cucarachas, ratas, termitas, vinchucas, mosquitos", ticket: "$15.000–$45.000", urgente: false },
  { icon: "🔥", name: "Técnico de calderas", desc: "Mantenimiento, reparación y habilitación de calderas", ticket: "$15.000–$60.000", urgente: false },
  { icon: "📡", name: "Técnico TV / cámaras", desc: "Smart TV, antenistas, instalación de cámaras CCTV", ticket: "$8.000–$35.000", urgente: false },
]

const autoCards = [
  { icon: "🚗", name: "Mecánico a domicilio", desc: "Diagnóstico en ruta, batería, correas, arranque", ticket: "$15.000–$50.000", urgente: true },
  { icon: "🚛", name: "Grúa / Auxilio en ruta", desc: "Remolque, traslado, asistencia en autopistas y rutas", ticket: "$25.000–$80.000", urgente: true },
  { icon: "🔄", name: "Gomería móvil", desc: "Pinchadura, cambio de cubierta, inflado en ruta", ticket: "$8.000–$22.000", urgente: true },
  { icon: "🔑", name: "Cerrajero de autos", desc: "Apertura sin daño, llaves perdidas, duplicado de llaves", ticket: "$12.000–$30.000", urgente: true },
  { icon: "⚡", name: "Electricista de autos", desc: "Diagnóstico eléctrico, alarmas, cargadores, alternador", ticket: "$15.000–$45.000", urgente: false },
  { icon: "🔋", name: "Carga de batería", desc: "Pasacorriente, cambio de batería a domicilio o en ruta", ticket: "$8.000–$20.000", urgente: false },
  { icon: "❄️", name: "Aire auto / carga gas", desc: "Recarga de gas, reparación de climatizador de vehículo", ticket: "$18.000–$55.000", urgente: false },
  { icon: "🛻", name: "Flete y mudanzas", desc: "Transporte de muebles, mudanzas chicas y grandes", ticket: "$20.000–$120.000", urgente: false },
]

const empresaCards = [
  { icon: "🌡️", name: "Refrigeración comercial", desc: "Cámaras frigoríficas, heladeras industriales, expositores", ticket: "$30.000–$150.000", urgente: true },
  { icon: "📹", name: "Cámaras de seguridad", desc: "Instalación CCTV, mantenimiento, acceso remoto", ticket: "$25.000–$100.000", urgente: false },
  { icon: "🛗", name: "Técnico de ascensores", desc: "Mantenimiento, habilitación, rescate de personas", ticket: "$40.000–$200.000", urgente: true },
  { icon: "🧹", name: "Limpieza post-siniestro", desc: "Después de inundaciones, incendios, derrames", ticket: "$35.000–$180.000", urgente: true },
  { icon: "💡", name: "Instalaciones eléctricas", desc: "Tableros trifásicos, iluminación comercial, UPS", ticket: "$30.000–$200.000", urgente: false },
  { icon: "🌿", name: "Jardín y exteriores", desc: "Mantenimiento, poda, diseño, sistemas de riego", ticket: "$15.000–$80.000", urgente: false },
  { icon: "🔥", name: "Matafuegos / incendio", desc: "Recarga, habilitación, instalación de rociadores", ticket: "$20.000–$90.000", urgente: false },
  { icon: "🧽", name: "Limpieza de tanques", desc: "Limpieza y desinfección de tanques de agua y cisternas", ticket: "$18.000–$60.000", urgente: false },
]

const tabs = [
  { id: "hogar", label: "🏠 Hogar", cards: hogarCards },
  { id: "auto", label: "🚗 Auto y ruta", cards: autoCards },
  { id: "empresa", label: "🏢 Empresa", cards: empresaCards },
]

export function Categories({ onOpenClientModal }: { onOpenClientModal: () => void }) {
  const [activeTab, setActiveTab] = useState("hogar")

  return (
    <section className="section bg2-section" id="categorias">
      <div className="container">
        <div className="sec-ey"><span className="pill pill-o">Todos los servicios</span></div>
        <h2 className="sec-h">Para el hogar, el auto<br />y la ruta</h2>
        <p className="sec-sub">{"Más de 20 especialidades. Todos los profesionales verificados por RENAPER."}</p>

        <div className="cats-nav">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={`cat-tab ${activeTab === t.id ? "active" : ""}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tabs.map((t) => (
          activeTab === t.id && (
            <RevealWrapper key={t.id}>
              <div className="cats-grid">
                {t.cards.map((c, i) => (
                  <div
                    key={i}
                    className={`cat-card${c.urgente ? " urgente" : ""}`}
                    onClick={onOpenClientModal}
                  >
                    {c.urgente && <div className="cat-urg-badge">{"🚨 Urgencia"}</div>}
                    <div className="cat-ic">{c.icon}</div>
                    <div className="cat-nm">{c.name}</div>
                    <div className="cat-desc">{c.desc}</div>
                    <div className="cat-ticket">{"Ticket: "}{c.ticket}</div>
                  </div>
                ))}
              </div>
            </RevealWrapper>
          )
        ))}
      </div>
    </section>
  )
}
