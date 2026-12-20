import { createHmac, timingSafeEqual } from "node:crypto"
import { NextResponse, after } from "next/server"
import { reply } from "@/lib/whatsapp/agent"
import { markReadAndTyping, sendText } from "@/lib/whatsapp/client"
import { alreadySeen, handToHuman, handedToHuman, history, remember } from "@/lib/whatsapp/memory"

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
 *   GEMINI_API_KEY / ANTHROPIC_API_KEY + AI_PROVIDER  cerebro (ver lib/whatsapp/agent.ts)
 */

export const runtime = "nodejs"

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
    const entries = (body as { entry?: { changes?: { value?: ChangeValue }[] }[] }).entry ?? []
    for (const entry of entries) {
      for (const change of entry.changes ?? []) {
        const phoneNumberId = change.value?.metadata?.phone_number_id
        if (!phoneNumberId) continue
        for (const msg of change.value?.messages ?? []) {
          await handle(phoneNumberId, msg).catch((e) => console.error("[whatsapp] error", msg.id, e.message))
        }
      }
    }
  })

  return NextResponse.json({ ok: true })
}

type ChangeValue = { metadata?: { phone_number_id?: string }; messages?: IncomingMessage[] }

const NOT_TEXT =
  "Por ahora solo puedo leer mensajes de texto. ¿Me cuentas por escrito qué necesitas para tu negocio?"
const FALLBACK =
  "Gracias por escribirnos. En este momento no puedo responderte, pero alguien del equipo te escribe pronto por este chat."

async function handle(phoneNumberId: string, msg: IncomingMessage) {
  if (alreadySeen(msg.id)) return
  const from = msg.from
  console.log("[whatsapp] mensaje", msg.type, msg.id)

  if (handedToHuman(from)) return
  await markReadAndTyping(phoneNumberId, msg.id)

  if (msg.type !== "text" || !msg.text?.body) {
    await sendText(phoneNumberId, from, NOT_TEXT)
    return
  }

  remember(from, { role: "user", text: msg.text.body.slice(0, 2000) })
  try {
    const { text, handoff } = await reply(history(from))
    remember(from, { role: "assistant", text })
    await sendText(phoneNumberId, from, text)
    if (handoff) {
      handToHuman(from)
      console.log("[whatsapp] pasa a humano", from.slice(-4))
    }
  } catch (e) {
    console.error("[whatsapp] el asistente falló", (e as Error).message)
    handToHuman(from)
    await sendText(phoneNumberId, from, FALLBACK)
  }
}
