import { NextRequest, NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { nombre, whatsapp, categoria, descripcion, zona } = body

    if (!nombre || !whatsapp || !categoria || !descripcion || !zona) {
      return NextResponse.json({ error: "Faltan campos" }, { status: 400 })
    }

    const { data, error } = await supabaseAdmin
      .from("client_requests")
      .insert([{
        nombre: nombre.trim(),
        whatsapp: whatsapp.replace(/\D/g, ""),
        categoria,
        descripcion: descripcion.trim(),
        zona: zona.trim(),
        status: "nuevo",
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
