/**
 * Envío de mensajes por la API de la nube de WhatsApp.
 *   WHATSAPP_TOKEN  token del usuario del sistema con whatsapp_business_messaging
 */

const GRAPH = "https://graph.facebook.com/v23.0"

async function post(phoneNumberId: string, payload: object) {
  const token = process.env.WHATSAPP_TOKEN
  if (!token) throw new Error("Falta WHATSAPP_TOKEN")
  const res = await fetch(`${GRAPH}/${phoneNumberId}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ messaging_product: "whatsapp", ...payload }),
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(`WhatsApp ${res.status}: ${data?.error?.message ?? "error"}`)
  }
}

/** Marca el mensaje como leído y muestra "escribiendo…" mientras se arma la respuesta. */
export function markReadAndTyping(phoneNumberId: string, messageId: string) {
  return post(phoneNumberId, {
    status: "read",
    message_id: messageId,
    typing_indicator: { type: "text" },
  }).catch((e) => console.warn("[whatsapp] no se pudo marcar como leído", e.message))
}

export function sendText(phoneNumberId: string, to: string, body: string) {
  return post(phoneNumberId, { to, type: "text", text: { body, preview_url: true } })
}
