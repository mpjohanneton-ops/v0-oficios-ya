"use client"

import { useState, useEffect, useCallback } from "react"

type ProStatus = "pendiente" | "aprobado" | "rechazado" | "suspendido"

interface Pro {
  id: string
  created_at: string
  nombre: string
  apellido: string
  whatsapp: string
  email: string | null
  especialidad: string
  zona: string
  plan: string
  status: ProStatus
  notas_admin: string | null
}

interface Client {
  id: string
  created_at: string
  nombre: string
  whatsapp: string
  categoria: string
  descripcion: string
  zona: string
  status: string
}

const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const SB_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
const SB_SERVICE = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY || ""

async function sbSelect(table: string) {
  const res = await fetch(`${SB_URL}/rest/v1/${table}?order=created_at.desc`, {
    headers: { "apikey": SB_KEY, "Authorization": `Bearer ${SB_KEY}` }
  })
  if (!res.ok) return []
  return res.json()
}

async function sbUpdate(table: string, id: string, data: object) {
  const key = SB_SERVICE || SB_KEY
  await fetch(`${SB_URL}/rest/v1/${table}?id=eq.${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "apikey": key,
      "Authorization": `Bearer ${key}`,
    },
    body: JSON.stringify(data),
  })
}

const ADMIN_PWD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin123"

function LoginScreen({ onLogin }: { onLogin: (pwd: string) => boolean }) {
  const [pwd, setPwd] = useState("")
  const [error, setError] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!onLogin(pwd)) { setError(true); setPwd("") }
  }

  return (
    <div style={{ minHeight:"100vh", background:"#060d18", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"system-ui,sans-serif" }}>
      <div style={{ background:"#0f1e33", border:"1px solid rgba(255,255,255,.1)", borderRadius:"20px", padding:"40px", width:"100%", maxWidth:"380px" }}>
        <div style={{ textAlign:"center", marginBottom:"28px" }}>
          <div style={{ fontSize:"2rem", marginBottom:"8px" }}>🔐</div>
          <div style={{ fontSize:"1.3rem", fontWeight:900, color:"#eaf2ff" }}>Panel CEO</div>
          <div style={{ fontSize:".8rem", color:"#7a9ab8", marginTop:"4px" }}>OficiosYa Admin</div>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="Contraseña de acceso"
            value={pwd}
            onChange={e => { setPwd(e.target.value); setError(false) }}
            style={{ width:"100%", background:"#0a1628", border:`1px solid ${error?"rgba(248,113,113,.6)":"rgba(255,255,255,.12)"}`, borderRadius:"10px", padding:"12px 14px", color:"#eaf2ff", fontSize:".9rem", outline:"none", marginBottom:"12px", boxSizing:"border-box" }}
          />
          {error && <div style={{ color:"#f87171", fontSize:".78rem", marginBottom:"10px" }}>Contraseña incorrecta</div>}
          <button type="submit" style={{ width:"100%", padding:"12px", background:"#f97316", border:"none", borderRadius:"10px", color:"#fff", fontSize:".9rem", fontWeight:700, cursor:"pointer" }}>
            Ingresar al panel
          </button>
        </form>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: ProStatus }) {
  const cfg = {
    pendiente:  { bg:"rgba(251,191,36,.12)",  color:"#fbbf24", label:"⏳ Pendiente" },
    aprobado:   { bg:"rgba(74,222,128,.12)",  color:"#4ade80", label:"✅ Aprobado" },
    rechazado:  { bg:"rgba(248,113,113,.12)", color:"#f87171", label:"❌ Rechazado" },
    suspendido: { bg:"rgba(167,139,250,.12)", color:"#a78bfa", label:"🔴 Suspendido" },
  }
  const c = cfg[status]
  return <span style={{ background:c.bg, color:c.color, padding:"3px 10px", borderRadius:"20px", fontSize:".7rem", fontWeight:700 }}>{c.label}</span>
}

function ApproveModal({ pro, onClose, onDone }: { pro: Pro; onClose: () => void; onDone: () => void }) {
  const [action, setAction] = useState<"aprobar"|"rechazar"|"suspender">("aprobar")
  const [notas, setNotas] = useState("")
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const handleSubmit = async () => {
    setLoading(true)
    const statusMap: Record<string,string> = { aprobar:"aprobado", rechazar:"rechazado", suspender:"suspendido" }
    const updateData: Record<string,unknown> = { status: statusMap[action], notas_admin: notas || null }
    if (action === "aprobar") updateData.aprobado_at = new Date().toISOString()
    if (action === "rechazar") updateData.rechazado_at = new Date().toISOString()
    await sbUpdate("pro_registrations", pro.id, updateData)
    setDone(true)
    setLoading(false)
    setTimeout(() => { onDone(); onClose() }, 1200)
  }

  return (
    <div onClick={e => { if (e.target === e.currentTarget) onClose() }} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.7)", backdropFilter:"blur(8px)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:"20px", fontFamily:"system-ui,sans-serif" }}>
      <div style={{ background:"#0f1e33", border:"1px solid rgba(255,255,255,.12)", borderRadius:"20px", width:"100%", maxWidth:"480px", padding:"28px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"20px" }}>
          <div>
            <div style={{ fontSize:"1.1rem", fontWeight:900, color:"#eaf2ff" }}>{pro.nombre} {pro.apellido}</div>
            <div style={{ fontSize:".8rem", color:"#7a9ab8", marginTop:"3px" }}>{pro.especialidad} · {pro.zona}</div>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,.06)", border:"1px solid rgba(255,255,255,.1)", borderRadius:"8px", width:"30px", height:"30px", color:"#7a9ab8", cursor:"pointer" }}>✕</button>
        </div>
        {done ? (
          <div style={{ textAlign:"center", padding:"20px 0" }}>
            <div style={{ fontSize:"2.5rem", marginBottom:"10px" }}>{action==="aprobar"?"✅":action==="rechazar"?"❌":"🔴"}</div>
            <div style={{ color:"#eaf2ff", fontWeight:700 }}>{action==="aprobar"?"Profesional aprobado":action==="rechazar"?"Rechazado":"Suspendido"}</div>
          </div>
        ) : (
          <>
            <div style={{ display:"flex", gap:"8px", marginBottom:"16px" }}>
              {(["aprobar","rechazar","suspender"] as const).map(a => (
                <button key={a} onClick={() => setAction(a)} style={{ flex:1, padding:"9px", borderRadius:"10px", cursor:"pointer", fontWeight:700, fontSize:".75rem", background:action===a?(a==="aprobar"?"rgba(74,222,128,.15)":a==="rechazar"?"rgba(248,113,113,.15)":"rgba(167,139,250,.15)"):"rgba(255,255,255,.04)", border:action===a?(a==="aprobar"?"1px solid rgba(74,222,128,.4)":a==="rechazar"?"1px solid rgba(248,113,113,.4)":"1px solid rgba(167,139,250,.4)"):"1px solid rgba(255,255,255,.08)", color:action===a?(a==="aprobar"?"#4ade80":a==="rechazar"?"#f87171":"#a78bfa"):"#7a9ab8" }}>
                  {a==="aprobar"?"✅ Aprobar":a==="rechazar"?"❌ Rechazar":"🔴 Suspender"}
                </button>
              ))}
            </div>
            <textarea value={notas} onChange={e => setNotas(e.target.value)} placeholder="Notas opcionales..." rows={3} style={{ width:"100%", background:"#0a1628", border:"1px solid rgba(255,255,255,.1)", borderRadius:"10px", padding:"10px 12px", color:"#eaf2ff", fontSize:".82rem", resize:"none", outline:"none", boxSizing:"border-box", marginBottom:"16px" }} />
            <div style={{ background:"#0a1628", borderRadius:"10px", padding:"12px 14px", marginBottom:"16px", fontSize:".78rem" }}>
              <div style={{ color:"#7a9ab8", marginBottom:"4px", fontWeight:600 }}>Contacto</div>
              <div style={{ color:"#eaf2ff" }}>📱 {pro.whatsapp}</div>
              {pro.email && <div style={{ color:"#eaf2ff", marginTop:"3px" }}>📧 {pro.email}</div>}
            </div>
            <button onClick={handleSubmit} disabled={loading} style={{ width:"100%", padding:"12px", borderRadius:"11px", border:"none", fontWeight:700, fontSize:".9rem", cursor:"pointer", background:action==="aprobar"?"#4ade80":action==="rechazar"?"#ef4444":"#a78bfa", color:action==="aprobar"?"#052e16":"#fff" }}>
              {loading?"Procesando...":action==="aprobar"?"✅ Aprobar":action==="rechazar"?"❌ Rechazar":"🔴 Suspender"}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [pros, setPros] = useState<Pro[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<"pros"|"clients">("pros")
  const [filterStatus, setFilterStatus] = useState<ProStatus|"todos">("todos")
  const [selectedPro, setSelectedPro] = useState<Pro|null>(null)
  const [search, setSearch] = useState("")

  const loadData = useCallback(async () => {
    setLoading(true)
    const [p, c] = await Promise.all([
      sbSelect("pro_registrations"),
      sbSelect("client_requests"),
    ])
    setPros(p || [])
    setClients(c || [])
    setLoading(false)
  }, [])

  useEffect(() => { loadData() }, [loadData])

  const filtered = pros.filter(p => {
    const matchStatus = filterStatus === "todos" || p.status === filterStatus
    const matchSearch = !search || [p.nombre, p.apellido, p.especialidad, p.zona].join(" ").toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  const pendientes = pros.filter(p => p.status === "pendiente").length
  const aprobados = pros.filter(p => p.status === "aprobado").length
  const planMrr: Record<string,number> = { starter:7900, verificado:11900, pro:17900 }
  const mrr = pros.filter(p => p.status === "aprobado").reduce((acc, p) => acc + (planMrr[p.plan]||0), 0)
  const fmt = (n: number) => n >= 1000 ? `$${(n/1000).toFixed(0)}K` : `$${n}`

  return (
    <div style={{ minHeight:"100vh", background:"#060d18", color:"#eaf2ff", fontFamily:"system-ui,sans-serif", fontSize:".82rem" }}>
      <div style={{ background:"#0a1628", borderBottom:"1px solid rgba(255,255,255,.07)", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:"60px", position:"sticky", top:0, zIndex:10 }}>
        <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
          <span style={{ fontSize:"1.1rem", fontWeight:900, color:"#f97316" }}>Oficios</span>
          <span style={{ fontSize:"1.1rem", fontWeight:900 }}>Ya</span>
          <span style={{ background:"rgba(249,115,22,.12)", color:"#f97316", padding:"2px 8px", borderRadius:"6px", fontSize:".65rem", fontWeight:700 }}>CEO Panel</span>
        </div>
        <div style={{ display:"flex", gap:"10px" }}>
          <button onClick={loadData} style={{ background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.1)", borderRadius:"8px", padding:"6px 12px", color:"#7a9ab8", cursor:"pointer", fontSize:".75rem" }}>🔄 Actualizar</button>
          <button onClick={onLogout} style={{ background:"transparent", border:"1px solid rgba(255,255,255,.1)", borderRadius:"8px", padding:"6px 12px", color:"#7a9ab8", cursor:"pointer", fontSize:".75rem" }}>Salir</button>
        </div>
      </div>

      <div style={{ maxWidth:"1200px", margin:"0 auto", padding:"24px 20px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:"12px", marginBottom:"24px" }}>
          {[
            { icon:"👥", label:"Total registros", value:pros.length, color:"#eaf2ff" },
            { icon:"⏳", label:"Pendientes", value:pendientes, color:"#fbbf24" },
            { icon:"✅", label:"Aprobados", value:aprobados, color:"#4ade80" },
            { icon:"💰", label:"MRR estimado", value:fmt(mrr), color:"#f97316" },
            { icon:"🔍", label:"Consultas clientes", value:clients.length, color:"#2dd4bf" },
          ].map(s => (
            <div key={s.label} style={{ background:"#0f1e33", border:"1px solid rgba(255,255,255,.08)", borderRadius:"14px", padding:"18px 20px" }}>
              <div style={{ fontSize:"1.2rem", marginBottom:"8px" }}>{s.icon}</div>
              <div style={{ fontSize:"1.5rem", fontWeight:900, color:s.color }}>{s.value}</div>
              <div style={{ fontSize:".75rem", color:"#7a9ab8", marginTop:"2px" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display:"flex", gap:"4px", marginBottom:"20px" }}>
          {(["pros","clients"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding:"8px 16px", borderRadius:"10px", cursor:"pointer", background:tab===t?"rgba(249,115,22,.15)":"rgba(255,255,255,.04)", border:tab===t?"1px solid rgba(249,115,22,.3)":"1px solid rgba(255,255,255,.08)", color:tab===t?"#f97316":"#7a9ab8", fontWeight:tab===t?700:400, fontSize:".8rem" }}>
              {t==="pros"?`👥 Profesionales (${pros.length})`:`🔍 Consultas (${clients.length})`}
            </button>
          ))}
        </div>

        {tab==="pros" && (
          <>
            <div style={{ display:"flex", gap:"8px", marginBottom:"16px", flexWrap:"wrap" }}>
              <input type="text" placeholder="🔍 Buscar nombre, especialidad, zona..." value={search} onChange={e => setSearch(e.target.value)} style={{ flex:1, minWidth:"200px", background:"#0f1e33", border:"1px solid rgba(255,255,255,.1)", borderRadius:"10px", padding:"8px 12px", color:"#eaf2ff", fontSize:".82rem", outline:"none" }} />
              {(["todos","pendiente","aprobado","rechazado"] as const).map(s => (
                <button key={s} onClick={() => setFilterStatus(s)} style={{ padding:"7px 14px", borderRadius:"9px", cursor:"pointer", fontSize:".75rem", background:filterStatus===s?"rgba(249,115,22,.15)":"rgba(255,255,255,.04)", border:filterStatus===s?"1px solid rgba(249,115,22,.3)":"1px solid rgba(255,255,255,.08)", color:filterStatus===s?"#f97316":"#7a9ab8", fontWeight:filterStatus===s?700:400 }}>
                  {s.charAt(0).toUpperCase()+s.slice(1)}
                </button>
              ))}
            </div>
            <div style={{ background:"#0f1e33", border:"1px solid rgba(255,255,255,.08)", borderRadius:"14px", overflow:"auto" }}>
              {loading ? (
                <div style={{ padding:"40px", textAlign:"center", color:"#3a5470" }}>Cargando datos...</div>
              ) : filtered.length === 0 ? (
                <div style={{ padding:"40px", textAlign:"center", color:"#3a5470" }}>
                  {pros.length === 0 ? "Aún no hay registros." : "Sin resultados."}
                </div>
              ) : (
                <table style={{ width:"100%", borderCollapse:"collapse", minWidth:"700px" }}>
                  <thead>
                    <tr style={{ background:"#0a1628", borderBottom:"1px solid rgba(255,255,255,.07)" }}>
                      {["Fecha","Nombre","Especialidad","Zona","Plan","WhatsApp","Status","Acción"].map(h => (
                        <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:".65rem", color:"#3a5470", fontWeight:700, textTransform:"uppercase" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((pro, i) => (
                      <tr key={pro.id} style={{ borderBottom:i<filtered.length-1?"1px solid rgba(255,255,255,.05)":"none", background:pro.status==="pendiente"?"rgba(251,191,36,.02)":"transparent" }}>
                        <td style={{ padding:"12px 14px", color:"#3a5470" }}>{new Date(pro.created_at).toLocaleDateString("es-AR")}</td>
                        <td style={{ padding:"12px 14px" }}>
                          <div style={{ fontWeight:700, color:"#eaf2ff" }}>{pro.nombre} {pro.apellido}</div>
                          {pro.email && <div style={{ fontSize:".68rem", color:"#3a5470" }}>{pro.email}</div>}
                        </td>
                        <td style={{ padding:"12px 14px", color:"#7a9ab8" }}>{pro.especialidad}</td>
                        <td style={{ padding:"12px 14px", color:"#7a9ab8" }}>{pro.zona}</td>
                        <td style={{ padding:"12px 14px" }}><span style={{ background:"rgba(249,115,22,.12)", color:"#f97316", padding:"2px 8px", borderRadius:"8px", fontSize:".65rem", fontWeight:700 }}>{pro.plan.toUpperCase()}</span></td>
                        <td style={{ padding:"12px 14px" }}><a href={`https://wa.me/54${pro.whatsapp}`} target="_blank" rel="noopener noreferrer" style={{ color:"#4ade80", textDecoration:"none" }}>📱 {pro.whatsapp}</a></td>
                        <td style={{ padding:"12px 14px" }}><StatusBadge status={pro.status} /></td>
                        <td style={{ padding:"12px 14px" }}>
                          <button onClick={() => setSelectedPro(pro)} style={{ background:"rgba(249,115,22,.1)", border:"1px solid rgba(249,115,22,.2)", borderRadius:"8px", padding:"6px 12px", color:"#f97316", cursor:"pointer", fontSize:".73rem", fontWeight:700 }}>
                            {pro.status==="pendiente"?"⚡ Revisar":"✏️ Editar"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}

        {tab==="clients" && (
          <div style={{ background:"#0f1e33", border:"1px solid rgba(255,255,255,.08)", borderRadius:"14px", overflow:"auto" }}>
            {clients.length === 0 ? (
              <div style={{ padding:"40px", textAlign:"center", color:"#3a5470" }}>Aún no hay consultas de clientes.</div>
            ) : (
              <table style={{ width:"100%", borderCollapse:"collapse", minWidth:"600px" }}>
                <thead>
                  <tr style={{ background:"#0a1628", borderBottom:"1px solid rgba(255,255,255,.07)" }}>
                    {["Fecha","Nombre","WhatsApp","Categoría","Zona","Descripción"].map(h => (
                      <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:".65rem", color:"#3a5470", fontWeight:700, textTransform:"uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {clients.map((c, i) => (
                    <tr key={c.id} style={{ borderBottom:i<clients.length-1?"1px solid rgba(255,255,255,.05)":"none" }}>
                      <td style={{ padding:"12px 14px", color:"#3a5470" }}>{new Date(c.created_at).toLocaleDateString("es-AR")}</td>
                      <td style={{ padding:"12px 14px", fontWeight:700, color:"#eaf2ff" }}>{c.nombre}</td>
                      <td style={{ padding:"12px 14px" }}><a href={`https://wa.me/54${c.whatsapp}`} target="_blank" rel="noopener noreferrer" style={{ color:"#4ade80", textDecoration:"none" }}>📱 {c.whatsapp}</a></td>
                      <td style={{ padding:"12px 14px", color:"#7a9ab8" }}>{c.categoria}</td>
                      <td style={{ padding:"12px 14px", color:"#7a9ab8" }}>{c.zona}</td>
                      <td style={{ padding:"12px 14px", color:"#7a9ab8", maxWidth:"200px" }}><div style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.descripcion}</div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
      {selectedPro && <ApproveModal pro={selectedPro} onClose={() => setSelectedPro(null)} onDone={loadData} />}
    </div>
  )
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const stored = sessionStorage.getItem("oy_admin")
    if (stored === "1") setAuthed(true)
    setChecking(false)
  }, [])

  const login = (pwd: string) => {
    if (pwd === ADMIN_PWD) {
      sessionStorage.setItem("oy_admin", "1")
      setAuthed(true)
      return true
    }
    return false
  }

  const logout = () => { sessionStorage.removeItem("oy_admin"); setAuthed(false) }

  if (checking) return null
  if (!authed) return <LoginScreen onLogin={login} />
  return <AdminPanel onLogout={logout} />
}
