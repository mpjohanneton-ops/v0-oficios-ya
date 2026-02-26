import { NextRequest, NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { nombre, apellido, whatsapp, email, especialidad, zona, plan } = body

    if (!nombre || !apellido || !whatsapp || !especialidad || !zona || !plan) {
      return NextResponse.json({ error: "Faltan campos" }, { status: 400 })
    }

    const { data, error } = await supabaseAdmin
      .from("pro_registrations")
      .insert([{
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        whatsapp: whatsapp.replace(/\D/g, ""),
        email: email?.trim() || null,
        especialidad,
        zona: zona.trim(),
        plan,
        status: "pendiente",
        email_enviado: false,
      }])
      .select()
      .single()

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json({ error: "Error al guardar" }, { status: 500 })
    }

    return NextResponse.json({ ok: true, id: data.id })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Error interno" }, { status: 500 })
  }
}
