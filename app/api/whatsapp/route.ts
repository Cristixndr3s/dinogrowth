import { createHmac, timingSafeEqual } from "node:crypto"
import { NextResponse, after } from "next/server"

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
    const entries = (body as { entry?: { changes?: { value?: { messages?: IncomingMessage[] } }[] }[] }).entry ?? []
    for (const entry of entries) {
      for (const change of entry.changes ?? []) {
        for (const msg of change.value?.messages ?? []) {
          // Por ahora solo se registra. El agente se conecta en el siguiente paso.
          console.log("[whatsapp] mensaje", msg.type, msg.id)
        }
      }
    }
  })

  return NextResponse.json({ ok: true })
}
