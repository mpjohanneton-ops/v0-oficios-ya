"use client"

import { useState } from "react"

const faqs = [
  {
    q: "¿Cómo funciona la verificación de antecedentes?",
    a: "El profesional sube el Certificado de Antecedentes Penales emitido por RENAPER (gratuito, online). Nuestro equipo verifica el QR, confirma nombre y DNI, y valida que tenga menos de 6 meses. Máximo 48hs hábiles. Si el certificado vence, el perfil se suspende automáticamente.",
  },
  {
    q: "¿Por qué no puedo hablar por WhatsApp con el profesional?",
    a: "Porque el chat en plataforma te protege a vos y al profesional. Si algo sale mal, tenés todo el historial, el presupuesto acordado y los pagos registrados. Además el sistema de reseñas verificadas funciona solo si el trabajo se coordinó dentro de OficiosYa. Cualquier número de teléfono en el chat es detectado y bloqueado automáticamente.",
  },
  {
    q: "¿Cómo funciona el presupuesto si el profesional no sabe qué tiene que arreglar?",
    a: "Exactamente por eso no pedimos presupuesto previo. El flujo es: (1) describís el problema con fotos, (2) el profesional va a hacer una visita diagnóstico para ver el problema real, (3) recién entonces manda el presupuesto detallado desde la app. Aceptás o rechazás con un tap. Nadie cotiza a ciegas.",
  },
  {
    q: "¿Cuánto tarda una urgencia en resolverse?",
    a: "El sistema asigna automáticamente al profesional verificado más cercano disponible. El tiempo promedio en CABA y GBA es de 15 a 40 minutos. Podés ver en tiempo real dónde está el profesional y el ETA actualizado en el mapa.",
  },
  {
    q: "¿Cómo se cobra la comisión de urgencias?",
    a: "El cliente paga a través de la app al finalizar (tarjeta, débito o transferencia). OficiosYa retiene el 15% y el resto se transfiere automáticamente al CBU o cuenta MercadoPago del profesional. El profesional cobra el 85% seguro, sin necesidad de manejar efectivo.",
  },
  {
    q: "¿Puedo cancelar mi plan en cualquier momento?",
    a: "Sí. Cancelás desde la app sin penalidad. Si tenés plan anual, sigue activo hasta el final del período pago pero no se renueva. Sin contratos, sin letras chicas.",
  },
  {
    q: "¿Qué incluye el módulo Mi Negocio del plan Pro?",
    a: "Dashboard con facturación bruta y neta, trabajos completados, ticket promedio, tasa de conversión, ranking de servicios más rentables, historial de trabajos con estado de cobro, objetivos del mes con barra de progreso y proyección de cierre de mes. Todo por semana, mes o año.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="section bg2-section">
      <div className="container">
        <div className="sec-ey"><span className="pill pill-t">Preguntas frecuentes</span></div>
        <h2 className="sec-h">{"Todo lo que necesitás saber"}</h2>
        <p className="sec-sub" style={{ marginBottom: "48px" }}>{"Si no encontrás lo que buscás, escribinos al chat."}</p>
        <div className="faq-wrap">
          {faqs.map((f, i) => (
            <div key={i} className={`faq-item ${openIndex === i ? "open" : ""}`} style={i === faqs.length - 1 ? { borderBottom: "none" } : undefined}>
              <div className="faq-q" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                <div className="faq-qt">{f.q}</div>
                <div className="faq-ic">+</div>
              </div>
              <div className="faq-a">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
