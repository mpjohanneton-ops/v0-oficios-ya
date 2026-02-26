export type ProStatus = "pendiente" | "aprobado" | "rechazado" | "suspendido"
export type PlanType = "starter" | "verificado" | "pro"

export interface ProRegistration {
  id: string
  created_at: string
  nombre: string
  apellido: string
  whatsapp: string
  email: string | null
  especialidad: string
  zona: string
  plan: PlanType
  status: ProStatus
  notas_admin: string | null
  aprobado_at: string | null
  rechazado_at: string | null
  email_enviado: boolean
}

export interface ClientRequest {
  id: string
  created_at: string
  nombre: string
  whatsapp: string
  categoria: string
  descripcion: string
  zona: string
  status: "nuevo" | "en_proceso" | "resuelto"
  notas_admin: string | null
}
