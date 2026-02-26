const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!

async function supabaseRequest(table: string, data: object, serviceRole = false) {
  const key = serviceRole ? SUPABASE_SERVICE_KEY : SUPABASE_ANON_KEY
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": key,
      "Authorization": `Bearer ${key}`,
      "Prefer": "return=representation",
    },
    body: JSON.stringify(data),
  })
  const json = await res.json()
  if (!res.ok) return { data: null, error: json }
  return { data: Array.isArray(json) ? json[0] : json, error: null }
}

async function supabaseUpdate(table: string, data: object, id: string, serviceRole = false) {
  const key = serviceRole ? SUPABASE_SERVICE_KEY : SUPABASE_ANON_KEY
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "apikey": key,
      "Authorization": `Bearer ${key}`,
      "Prefer": "return=representation",
    },
    body: JSON.stringify(data),
  })
  const json = await res.json()
  if (!res.ok) return { data: null, error: json }
  return { data: json, error: null }
}

async function supabaseSelect(table: string, serviceRole = false) {
  const key = serviceRole ? SUPABASE_SERVICE_KEY : SUPABASE_ANON_KEY
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?order=created_at.desc`, {
    headers: {
      "apikey": key,
      "Authorization": `Bearer ${key}`,
    },
  })
  const json = await res.json()
  if (!res.ok) return { data: null, error: json }
  return { data: json, error: null }
}

export const supabaseAdmin = {
  from: (table: string) => ({
    insert: (data: object[]) => supabaseRequest(table, data[0], true),
    update: (data: object) => ({ eq: (col: string, val: string) => supabaseUpdate(table, data, val, true) }),
    select: () => ({ order: () => supabaseSelect(table, true) }),
  })
}

export const supabase = {
  from: (table: string) => ({
    select: () => ({ order: () => supabaseSelect(table, false) }),
  })
}
