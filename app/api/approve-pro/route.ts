import { NextRequest, NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

function isAuthorized(req: NextRequest) {
  return req.headers.get("x-admin-secret") === process.env.ADMIN_SECRET
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  try {
    const { id, action, notas } = await req.json()

    const statusMap: Record<string, string> = {
      aprobar: "aprobado",
      rechazar: "rechazado",
      suspender: "suspendido",
    }

    const newStatus = statusMap[action]
    if (!newStatus) return NextResponse.json({ error: "Acción inválida" }, { status: 400 })

    const updateData: Record<string, unknown> = { status: newStatus, notas_admin: notas || null }
    if (action === "aprobar") updateData.aprobado_at = new Date().toISOString()
    if (action === "rechazar") updateData.rechazado_at = new Date().toISOString()

    const { error } = await supabaseAdmin
      .from("pro_registrations")
      .update(updateData)
      .eq("id", id)

    if (error) return NextResponse.json({ error: "Error al actualizar" }, { status: 500 })

    return NextResponse.json({ ok: true, status: newStatus })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Error interno" }, { status: 500 })
  }
}
