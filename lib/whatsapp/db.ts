import type { Turn } from "./agent"

/**
 * Datos del asistente en Supabase (tablas en supabase/migrations/0001_whatsapp.sql).
 *   SUPABASE_URL         https://<ref>.supabase.co
 *   SUPABASE_SECRET_KEY  clave secreta (sb_secret_...). Solo en el servidor.
 */

const MAX_TURNS = 20

async function rest<T = unknown>(path: string, init: RequestInit & { prefer?: string } = {}): Promise<T> {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SECRET_KEY
  if (!url || !key) throw new Error("Faltan SUPABASE_URL o SUPABASE_SECRET_KEY")
  const res = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      ...(init.prefer ? { Prefer: init.prefer } : {}),
    },
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`)
  const text = await res.text()
  return (text ? JSON.parse(text) : null) as T
}

const enc = encodeURIComponent

export async function upsertChat(telefono: string, nombre?: string) {
  await rest("chats?on_conflict=telefono", {
    method: "POST",
    prefer: "resolution=merge-duplicates,return=minimal",
    body: JSON.stringify({ telefono, ...(nombre ? { nombre } : {}), actualizado: new Date().toISOString() }),
  })
}

/** Guarda un mensaje. Devuelve false si ese id de Meta ya estaba (webhook repetido). */
export async function saveMessage(telefono: string, rol: "cliente" | "bot" | "humano", texto: string, waId?: string) {
  const rows = await rest<unknown[]>(waId ? "mensajes?on_conflict=wa_id" : "mensajes", {
    method: "POST",
    prefer: "resolution=ignore-duplicates,return=representation",
    body: JSON.stringify({ telefono, rol, texto, wa_id: waId ?? null }),
  })
  return rows.length > 0
}

export async function history(telefono: string): Promise<Turn[]> {
  const rows = await rest<{ rol: string; texto: string }[]>(
    `mensajes?telefono=eq.${enc(telefono)}&select=rol,texto&order=creado.desc&limit=${MAX_TURNS}`,
  )
  return rows.reverse().map((r) => ({ role: r.rol === "cliente" ? "user" : "assistant", text: r.texto }))
}

/** true si una persona del equipo está atendiendo este chat ahora. */
export async function handedToHuman(telefono: string): Promise<boolean> {
  const [c] = await rest<{ atiende: string; pausado_hasta: string | null }[]>(
    `chats?telefono=eq.${enc(telefono)}&select=atiende,pausado_hasta`,
  )
  if (!c || c.atiende !== "humano") return false
  return !c.pausado_hasta || new Date(c.pausado_hasta).getTime() > Date.now()
}

export async function handToHuman(telefono: string, horas = 12) {
  await rest(`chats?telefono=eq.${enc(telefono)}`, {
    method: "PATCH",
    prefer: "return=minimal",
    body: JSON.stringify({
      atiende: "humano",
      pausado_hasta: new Date(Date.now() + horas * 3600_000).toISOString(),
      actualizado: new Date().toISOString(),
    }),
  })
}

export async function settings(): Promise<Record<string, string>> {
  const rows = await rest<{ clave: string; valor: string }[]>("ajustes_bot?select=clave,valor")
  return Object.fromEntries(rows.map((r) => [r.clave, r.valor.trim()]))
}

export type Lead = {
  nombre?: string
  negocio?: string
  necesidad?: string
  ciudad?: string
  urgencia?: string
  resumen?: string
}

export async function saveLead(telefono: string, lead: Lead) {
  await rest("leads", { method: "POST", prefer: "return=minimal", body: JSON.stringify({ telefono, ...lead }) })
}
