import { createHmac, timingSafeEqual } from "node:crypto"
import { NextResponse, after } from "next/server"
import { extractLead, reply } from "@/lib/whatsapp/agent"
import { markReadAndTyping, sendText } from "@/lib/whatsapp/client"
import { handToHuman, handedToHuman, history, saveLead, saveMessage, settings, upsertChat } from "@/lib/whatsapp/db"
import { notifyLead } from "@/lib/whatsapp/notify"

/**
 * Webhook de WhatsApp (API de la nube de Meta).
 *
 * GET  → saludo de verificación: Meta manda hub.verify_token y espera de vuelta hub.challenge.
 * POST → mensajes entrantes. Se valida la firma X-Hub-Signature-256 con el secreto de la app
 *        y se responde 200 de inmediato; el trabajo se hace después con after().
 *
 * Variables de entorno (en Vercel, nunca en el código):
 *   WHATSAPP_VERIFY_TOKEN  texto que también se pega en Meta, en "Token de verificación"
 *   WHATSAPP_APP_SECRET    clave secreta de la app "Claude Agentes"
 *   WHATSAPP_TOKEN         token del usuario del sistema (para responder)
 *   SUPABASE_URL / SUPABASE_SECRET_KEY  conversaciones, leads y ajustes (lib/whatsapp/db.ts)
 *   SMTP_USER / SMTP_PASS  aviso por correo cuando un chat pasa al equipo
 *   GEMINI_API_KEY / ANTHROPIC_API_KEY + AI_PROVIDER  cerebro (ver lib/whatsapp/agent.ts)
 */

export const runtime = "nodejs"
export const maxDuration = 60

export async function GET(req: Request) {
  const url = new URL(req.url)
  const mode = url.searchParams.get("hub.mode")
  const token = url.searchParams.get("hub.verify_token")
  const challenge = url.searchParams.get("hub.challenge")
  const expected = process.env.WHATSAPP_VERIFY_TOKEN

  if (mode === "subscribe" && expected && token === expected && challenge) {
    return new Response(challenge, { status: 200, headers: { "Content-Type": "text/plain" } })
  }
  return new Response("Forbidden", { status: 403 })
}

function validSignature(raw: string, header: string | null): boolean {
  const secret = process.env.WHATSAPP_APP_SECRET
  if (!secret || !header?.startsWith("sha256=")) return false
  const expected = createHmac("sha256", secret).update(raw, "utf8").digest("hex")
  const given = header.slice("sha256=".length)
  if (given.length !== expected.length) return false
  return timingSafeEqual(Buffer.from(given, "hex"), Buffer.from(expected, "hex"))
}

type IncomingMessage = { from: string; id: string; type: string; text?: { body: string } }
type Echo = { to: string; id: string; type: string; text?: { body: string } }
type ChangeValue = {
  metadata?: { phone_number_id?: string }
  contacts?: { wa_id: string; profile?: { name?: string } }[]
  messages?: IncomingMessage[]
  message_echoes?: Echo[]
  statuses?: { id: string; status: string; recipient_id?: string; errors?: { code: number; title?: string; message?: string; error_data?: { details?: string } }[] }[]
}

export async function POST(req: Request) {
  const raw = await req.text()
  if (!validSignature(raw, req.headers.get("x-hub-signature-256"))) {
    return new Response("Invalid signature", { status: 401 })
  }

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return new Response("Bad request", { status: 400 })
  }

  after(async () => {
    const entries = (body as { entry?: { changes?: { field?: string; value?: ChangeValue }[] }[] }).entry ?? []
    for (const entry of entries) {
      for (const change of entry.changes ?? []) {
        const value = change.value ?? {}
        // Coexistencia: tú respondiste desde la app de WhatsApp Business → el asistente se aparta.
        // Avisos de entrega (enviado, entregado, leído, fallido) con el motivo cuando falla.
        for (const st of value.statuses ?? []) {
          const err = st.errors?.[0]
          const detail = err ? ` error ${err.code} ${err.title ?? ""} ${err.error_data?.details ?? err.message ?? ""}` : ""
          ;(st.status === "failed" ? console.error : console.log)(`[whatsapp] estado ${st.status} …${st.recipient_id?.slice(-4) ?? ""}${detail}`)
        }
        for (const echo of value.message_echoes ?? []) {
          await ownerReplied(echo).catch((e) => console.error("[whatsapp] eco", e.message))
        }
        const phoneNumberId = value.metadata?.phone_number_id
        if (!phoneNumberId) continue
        for (const msg of value.messages ?? []) {
          const name = value.contacts?.find((c) => c.wa_id === msg.from)?.profile?.name
          await handle(phoneNumberId, msg, name).catch((e) => console.error("[whatsapp] error", msg.id, e.message))
        }
      }
    }
  })

  return NextResponse.json({ ok: true })
}

const NOT_TEXT =
  "Por ahora solo puedo leer mensajes de texto. ¿Me cuentas por escrito qué necesitas para tu negocio?"
const FALLBACK =
  "Gracias por escribirnos. En este momento no puedo responderte, pero alguien del equipo te escribe pronto por este chat."

async function ownerReplied(echo: Echo) {
  await upsertChat(echo.to)
  await saveMessage(echo.to, "humano", echo.text?.body ?? `[${echo.type}]`, echo.id)
  await handToHuman(echo.to)
}

async function handle(phoneNumberId: string, msg: IncomingMessage, name?: string) {
  const from = msg.from
  const isText = msg.type === "text" && !!msg.text?.body
  await upsertChat(from, name)
  // Guardar primero: si Meta reenvía el mismo mensaje, aquí se descarta.
  const fresh = await saveMessage(from, "cliente", isText ? msg.text!.body.slice(0, 2000) : `[${msg.type}]`, msg.id)
  if (!fresh) return
  console.log("[whatsapp] mensaje", msg.type, msg.id)

  const ajustes = await settings()
  if (ajustes.activo?.toLowerCase() === "no") return
  if (await handedToHuman(from)) return

  await markReadAndTyping(phoneNumberId, msg.id)

  if (!isText) {
    await sendText(phoneNumberId, from, NOT_TEXT)
    await saveMessage(from, "bot", NOT_TEXT)
    return
  }

  let turns = await history(from)
  try {
    const { text, handoff } = await reply(turns, ajustes)
    await sendText(phoneNumberId, from, text)
    await saveMessage(from, "bot", text)
    if (handoff) {
      turns = [...turns, { role: "assistant", text }]
      await passToTeam(from, turns, name, "Un cliente quiere hablar con el equipo")
    }
  } catch (e) {
    console.error("[whatsapp] el asistente falló", (e as Error).message)
    await sendText(phoneNumberId, from, FALLBACK).catch(() => {})
    await saveMessage(from, "bot", FALLBACK)
    await passToTeam(from, turns, name, "El asistente falló: responde tú")
  }
}

async function passToTeam(telefono: string, turns: { role: "user" | "assistant"; text: string }[], name: string | undefined, motivo: string) {
  await handToHuman(telefono)
  const lead = await extractLead(turns).catch((e) => {
    console.error("[whatsapp] no se pudo resumir el lead", e.message)
    return {} as Record<string, string>
  })
  if (!lead.nombre && name) lead.nombre = name
  await saveLead(telefono, lead)
  await notifyLead(telefono, lead, motivo).catch((e) => console.error("[whatsapp] correo", e.message))
  console.log("[whatsapp] pasa al equipo", telefono.slice(-4))
}
