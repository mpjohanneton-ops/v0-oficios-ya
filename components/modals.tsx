"use client"

import { useState, useEffect } from "react"

const WA_NUMBER = "5491100000000"

const whatsappSvg = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

export function WhatsAppButton() {
  return (
    <a
      className="wa-btn"
      href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hola, me interesa saber más sobre OficiosYa")}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="wa-pulse" />
      <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      Hablar por WhatsApp
    </a>
  )
}

export function ProModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false)
  const [nombre, setNombre] = useState("")
  const [apellido, setApellido] = useState("")
  const [wapp, setWapp] = useState("")
  const [email, setEmail] = useState("")
  const [esp, setEsp] = useState("")
  const [zona, setZona] = useState("")
  const [plan, setPlan] = useState("verificado")
  const [terms, setTerms] = useState(false)
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [open])

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    document.addEventListener("keydown", handleEsc)
    return () => document.removeEventListener("keydown", handleEsc)
  }, [onClose])

  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    const newErrors: Record<string, boolean> = {}
    if (!nombre) newErrors.nombre = true
    if (!apellido) newErrors.apellido = true
    if (!wapp) newErrors.wapp = true
    if (!esp) newErrors.esp = true
    if (!zona) newErrors.zona = true
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return
    if (!terms) { alert("Necesitás aceptar los Términos y Condiciones para continuar."); return }
    setSubmitting(true)
    try {
      await fetch("/api/register-pro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, apellido, whatsapp: wapp, email, especialidad: esp, zona, plan }),
      })
    } catch {
      console.warn("Error guardando en DB")
    } finally {
      setSubmitting(false)
      setSubmitted(true)
    }
  }

  const planLabels: Record<string, string> = {
    starter: "⚡ Starter ($7.900/mes)",
    verificado: "🛡️ Verificado ($11.900/mes)",
    pro: "💎 Pro ($17.900/mes)",
  }

  const waMsg = encodeURIComponent(
    `¡Hola! Me quiero registrar como profesional en OficiosYa.\n\n` +
    `👤 Nombre: ${nombre} ${apellido}\n` +
    `📱 WhatsApp: ${wapp}\n` +
    `${email ? "📧 Email: " + email + "\n" : ""}` +
    `🔧 Especialidad: ${esp}\n` +
    `📍 Zona: ${zona}\n` +
    `📦 Plan elegido: ${planLabels[plan]}\n\n` +
    `¡Quiero empezar los 30 días gratis!`
  )

  const inputStyle = (field: string) => errors[field] ? { borderColor: "rgba(248,113,113,.6)", boxShadow: "0 0 0 3px rgba(248,113,113,.1)" } : {}

  return (
    <div className={`modal-ov ${open ? "open" : ""}`} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal-box">
        <div className="modal-close" onClick={onClose}>{"✕"}</div>
        <div className="modal-head">
          <div className="modal-icon">{"🔧"}</div>
          <div className="modal-title">Registrarme como profesional</div>
          <div className="modal-sub">{"Completá el formulario y te contactamos en menos de 24hs para activar tu perfil."}</div>
        </div>
        <div className="modal-body">
          {submitted ? (
            <div className="form-success">
              <div className="fs-icon">{"🎉"}</div>
              <div className="fs-title">{"¡Perfecto, "}{nombre}!</div>
              <div className="fs-sub">
                {"Tu solicitud fue registrada. Te contactamos en menos de 24hs para activar tu perfil con el plan "}
                <strong>{planLabels[plan]}</strong>.
                <br /><br />
                {"También podés escribirnos ahora mismo por WhatsApp para arrancar más rápido."}
              </div>
              <a className="fs-wa" href={`https://wa.me/${WA_NUMBER}?text=${waMsg}`} target="_blank" rel="noopener noreferrer">
                {whatsappSvg}
                Escribir por WhatsApp ahora
              </a>
            </div>
          ) : (
            <>
              <div className="form-group">
                <div className="form-row">
                  <div>
                    <label className="form-label">Nombre <span>*</span></label>
                    <input className="form-input" type="text" placeholder="Carlos" value={nombre} onChange={(e) => setNombre(e.target.value)} style={inputStyle("nombre")} />
                  </div>
                  <div>
                    <label className="form-label">Apellido <span>*</span></label>
                    <input className="form-input" type="text" placeholder="Ramírez" value={apellido} onChange={(e) => setApellido(e.target.value)} style={inputStyle("apellido")} />
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">WhatsApp <span>*</span></label>
                <input className="form-input" type="tel" placeholder="11 1234-5678" value={wapp} onChange={(e) => setWapp(e.target.value)} style={inputStyle("wapp")} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" placeholder="carlos@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Especialidad <span>*</span></label>
                <select className="form-input form-select" value={esp} onChange={(e) => setEsp(e.target.value)} style={inputStyle("esp")}>
                  <option value="">{"Seleccioná tu oficio..."}</option>
                  <optgroup label="🏠 Hogar">
                    <option>Plomero</option>
                    <option>Gasista matriculado</option>
                    <option>Electricista</option>
                    <option>Cerrajero</option>
                    <option>Aire acondicionado</option>
                    <option>Carpintero</option>
                    <option>Pintor</option>
                    <option>{"Albañil"}</option>
                    <option>{"Vidriería"}</option>
                    <option>Fumigador</option>
                    <option>{"Técnico de calderas"}</option>
                    <option>{"Técnico TV / cámaras CCTV"}</option>
                  </optgroup>
                  <optgroup label="🚗 Auto y ruta">
                    <option>{"Mecánico a domicilio"}</option>
                    <option>{"Grúa / Auxilio en ruta"}</option>
                    <option>{"Gomería móvil"}</option>
                    <option>Cerrajero de autos</option>
                    <option>Electricista de autos</option>
                    <option>{"Carga de batería"}</option>
                    <option>Aire auto / carga de gas</option>
                    <option>Flete y mudanzas</option>
                  </optgroup>
                  <optgroup label="🏢 Empresa">
                    <option>{"Refrigeración comercial"}</option>
                    <option>{"Cámaras de seguridad"}</option>
                    <option>{"Técnico de ascensores"}</option>
                    <option>Limpieza post-siniestro</option>
                    <option>Instalaciones eléctricas industriales</option>
                    <option>{"Jardín y exteriores"}</option>
                    <option>Matafuegos</option>
                    <option>Limpieza de tanques</option>
                  </optgroup>
                  <option>Otro</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Zona de trabajo <span>*</span></label>
                <input className="form-input" type="text" placeholder="Ej: CABA, Palermo / GBA Norte" value={zona} onChange={(e) => setZona(e.target.value)} style={inputStyle("zona")} />
              </div>
              <div className="form-divider" />
              <div style={{ marginBottom: "14px" }}>
                <label className="form-label">{"Elegí tu plan"}</label>
                <div className="plan-sel-grid">
                  {[
                    { id: "starter", icon: "⚡", name: "Starter", price: "$7.900/mes" },
                    { id: "verificado", icon: "🛡️", name: "Verificado", price: "$11.900/mes" },
                    { id: "pro", icon: "💎", name: "Pro", price: "$17.900/mes" },
                  ].map((p) => (
                    <div key={p.id} className={`plan-sel ${plan === p.id ? "selected" : ""}`} onClick={() => setPlan(p.id)}>
                      <div className="plan-sel-ic">{p.icon}</div>
                      <div className="plan-sel-nm">{p.name}</div>
                      <div className="plan-sel-pr">{p.price}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: ".68rem", color: "var(--muted)", marginTop: "6px", textAlign: "center" }}>
                  {"30 días gratis · Cancelás cuando querés"}
                </div>
              </div>
              <div className="form-group">
                <label className="form-check">
                  <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
                  <span className="form-check-lbl">
                    {"Acepto los "}
                    <a href="#" style={{ color: "var(--accent)" }}>Términos y Condiciones</a>
                    {" y entiendo que deberé subir mi Certificado RENAPER para activar el perfil."}
                  </span>
                </label>
              </div>
              <button className="form-submit" onClick={handleSubmit}>
                {"🚀 Empezar 30 días gratis"}
              </button>
              <div className="form-note">
                {"No necesitás tarjeta para el período de prueba. Te contactamos por WhatsApp para el siguiente paso."}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export function ClientModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false)
  const [cat, setCat] = useState("")
  const [desc, setDesc] = useState("")
  const [zona, setZona] = useState("")
  const [nombre, setNombre] = useState("")
  const [wapp, setWapp] = useState("")
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [open])

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    document.addEventListener("keydown", handleEsc)
    return () => document.removeEventListener("keydown", handleEsc)
  }, [onClose])

 const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    const newErrors: Record<string, boolean> = {}
    if (!cat) newErrors.cat = true
    if (!desc) newErrors.desc = true
    if (!zona) newErrors.zona = true
    if (!nombre) newErrors.nombre = true
    if (!wapp) newErrors.wapp = true
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return
    setSubmitting(true)
    try {
      await fetch("/api/register-client", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, whatsapp: wapp, categoria: cat, descripcion: desc, zona }),
      })
    } catch {
      console.warn("Error guardando en DB")
    } finally {
      setSubmitting(false)
      setSubmitted(true)
    }
  } 

  const waMsg = encodeURIComponent(
    `¡Hola! Necesito un profesional.\n\n` +
    `👤 Nombre: ${nombre}\n` +
    `📱 WhatsApp: ${wapp}\n` +
    `🔧 Tipo de trabajo: ${cat}\n` +
    `📝 Descripción: ${desc}\n` +
    `📍 Zona: ${zona}`
  )

  const inputStyle = (field: string) => errors[field] ? { borderColor: "rgba(248,113,113,.6)", boxShadow: "0 0 0 3px rgba(248,113,113,.1)" } : {}

  return (
    <div className={`modal-ov ${open ? "open" : ""}`} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal-box">
        <div className="modal-close" onClick={onClose}>{"✕"}</div>
        <div className="modal-head">
          <div className="modal-icon">{"🔍"}</div>
          <div className="modal-title">Buscar un profesional</div>
          <div className="modal-sub">{"Contanos qué necesitás y te conectamos con un profesional verificado en tu zona."}</div>
        </div>
        <div className="modal-body">
          {submitted ? (
            <div className="form-success">
              <div className="fs-icon">{"✅"}</div>
              <div className="fs-title">{"¡Recibimos tu consulta, "}{nombre}!</div>
              <div className="fs-sub">
                {"Estamos buscando profesionales verificados disponibles en "}
                <strong>{zona}</strong>{" para "}
                <strong>{cat}</strong>.
                <br /><br />
                {"Te contactamos en menos de 2 horas. También podés escribirnos por WhatsApp para agilizar la búsqueda."}
              </div>
              <a className="fs-wa" href={`https://wa.me/${WA_NUMBER}?text=${waMsg}`} target="_blank" rel="noopener noreferrer">
                {whatsappSvg}
                Escribir por WhatsApp ahora
              </a>
            </div>
          ) : (
            <>
              <div className="form-group">
                <label className="form-label">{"¿Qué necesitás?"} <span>*</span></label>
                <select className="form-input form-select" value={cat} onChange={(e) => setCat(e.target.value)} style={inputStyle("cat")}>
                  <option value="">{"Seleccioná el tipo de trabajo..."}</option>
                  <optgroup label="🏠 Hogar">
                    <option>{"🔧 Plomería"}</option>
                    <option>{"🔥 Gasista"}</option>
                    <option>{"⚡ Electricidad"}</option>
                    <option>{"🔑 Cerrajería"}</option>
                    <option>{"❄️ Aire acondicionado"}</option>
                    <option>{"🪵 Carpintería"}</option>
                    <option>{"🖌️ Pintura"}</option>
                    <option>{"🧱 Albañilería"}</option>
                    <option>{"🪟 Vidriería"}</option>
                    <option>{"🐛 Fumigación"}</option>
                    <option>{"🔥 Técnico de calderas"}</option>
                    <option>{"📡 TV / Cámaras CCTV"}</option>
                  </optgroup>
                  <optgroup label="🚗 Auto y ruta">
                    <option>{"🚗 Mecánico a domicilio"}</option>
                    <option>{"🚛 Grúa / Auxilio en ruta"}</option>
                    <option>{"🔄 Gomería móvil / Pinchadura"}</option>
                    <option>{"🔑 Cerrajero de autos"}</option>
                    <option>{"⚡ Electricista de autos"}</option>
                    <option>{"🔋 Carga / cambio de batería"}</option>
                    <option>{"🛻 Flete y mudanzas"}</option>
                  </optgroup>
                  <optgroup label="🏢 Empresa">
                    <option>{"🌡️ Refrigeración comercial"}</option>
                    <option>{"📹 Cámaras de seguridad"}</option>
                    <option>{"🛗 Técnico de ascensores"}</option>
                    <option>{"🧹 Limpieza post-siniestro"}</option>
                    <option>{"🔥 Matafuegos"}</option>
                  </optgroup>
                  <option>{"🚨 Urgencia — necesito alguien AHORA"}</option>
                  <option>Otro</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">{"Descripción breve"} <span>*</span></label>
                <textarea
                  className="form-input"
                  rows={3}
                  placeholder="Ej: Se me rompió una canilla en el baño y hay pérdida de agua..."
                  style={{ resize: "none", lineHeight: 1.5, ...inputStyle("desc") }}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Tu barrio / zona <span>*</span></label>
                <input className="form-input" type="text" placeholder="Ej: Palermo, CABA" value={zona} onChange={(e) => setZona(e.target.value)} style={inputStyle("zona")} />
              </div>
              <div className="form-divider" />
              <div className="form-group">
                <label className="form-label">Tu nombre <span>*</span></label>
                <input className="form-input" type="text" placeholder="María" value={nombre} onChange={(e) => setNombre(e.target.value)} style={inputStyle("nombre")} />
              </div>
              <div className="form-group">
                <label className="form-label">WhatsApp <span>*</span></label>
                <input className="form-input" type="tel" placeholder="11 1234-5678" value={wapp} onChange={(e) => setWapp(e.target.value)} style={inputStyle("wapp")} />
              </div>
              <button className="form-submit" onClick={handleSubmit}>
                {"🔍 Buscar profesional verificado"}
              </button>
              <div className="form-note">
                {"Te contactamos en menos de 2 horas con opciones disponibles en tu zona. Servicio gratuito para clientes."}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
