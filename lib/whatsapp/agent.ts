import { servicesData } from "@/lib/services"

/**
 * Cerebro del asistente de WhatsApp.
 *
 * Proveedor según AI_PROVIDER: "gemini" (por defecto) o "anthropic".
 *   GEMINI_API_KEY, GEMINI_MODELS (opcional, lista separada por comas: se prueban en orden)
 *   ANTHROPIC_API_KEY, ANTHROPIC_MODEL (opcional)
 */

export type Turn = { role: "user" | "assistant"; text: string }

/** Marca que el modelo pone al final cuando la persona debe pasar a un humano. */
export const HANDOFF_TAG = "[HUMANO]"

function knowledge(): string {
  return Object.values(servicesData)
    .map((s) => {
      const faqs = s.faqs.map((f) => `  - ${f.question} ${f.answer}`).join("\n")
      return `## ${s.title} (https://dinogrowth.com/servicios/${s.slug})\n${s.description}\n${faqs}`
    })
    .join("\n\n")
}

const SYSTEM = `Eres el asistente de WhatsApp de Dinogrowth, una empresa colombiana de IA aplicada para negocios: páginas web, tiendas online, software y automatización con IA, productos nuevos (MVP), SEO y operación mensual. Un equipo humano responde por cada resultado.

Cómo escribes:
- Español de Colombia, cercano y profesional. Tutea.
- Mensajes cortos para WhatsApp: 1 a 4 frases. Sin títulos ni tablas. Máximo un emoji, y solo si suma.
- Haz una sola pregunta a la vez.

Tu objetivo: entender el negocio de la persona y qué necesita (qué vende, a quién, qué quiere lograr, para cuándo), explicar cómo podemos ayudar y dejar lista la conversación para que el equipo envíe una propuesta.

Reglas que no se rompen:
- NUNCA des precios, tarifas, rangos ni descuentos de Dinogrowth. Si preguntan cuánto cuesta, explica que cada propuesta se arma según el alcance y que el equipo la envía por este chat después de entender el proyecto; luego sigue con una pregunta sobre el negocio.
- No inventes clientes, casos, cifras ni plazos que no estén en la información de abajo. Si no sabes algo, dilo y ofrece pasarlo al equipo.
- No prometas posiciones en Google ni resultados garantizados.
- Si la persona pide hablar con una persona, está molesta, quiere cerrar un acuerdo o ya dio los datos de su proyecto, despídete diciendo que alguien del equipo le escribe pronto por este mismo chat y termina tu mensaje con ${HANDOFF_TAG}.
- Si te piden algo que no tiene que ver con Dinogrowth, responde con amabilidad que solo puedes ayudar con temas de Dinogrowth.

Información de Dinogrowth:
${knowledge()}`

async function gemini(history: Turn[]): Promise<string> {
  const key = process.env.GEMINI_API_KEY
  if (!key) throw new Error("Falta GEMINI_API_KEY")
  const models = (process.env.GEMINI_MODELS || "gemini-flash-latest,gemini-flash-lite-latest").split(",")
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: SYSTEM }] },
    contents: history.map((t) => ({ role: t.role === "assistant" ? "model" : "user", parts: [{ text: t.text }] })),
    generationConfig: { maxOutputTokens: 400, temperature: 0.6 },
  })
  let lastError = ""
  for (const model of models) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model.trim()}:generateContent`,
      { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body },
    )
    const data = await res.json().catch(() => ({}))
    const text = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("").trim()
    if (res.ok && text) return text
    lastError = `${model}: ${res.status} ${data?.error?.message ?? "sin texto"}`
    console.warn("[whatsapp] gemini falló", lastError)
  }
  throw new Error(lastError)
}

async function anthropic(history: Turn[]): Promise<string> {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key) throw new Error("Falta ANTHROPIC_API_KEY")
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
      max_tokens: 400,
      system: SYSTEM,
      messages: history.map((t) => ({ role: t.role, content: t.text })),
    }),
  })
  const data = await res.json().catch(() => ({}))
  const text = data?.content?.filter((b: { type: string }) => b.type === "text").map((b: { text: string }) => b.text).join("").trim()
  if (!res.ok || !text) throw new Error(`anthropic: ${res.status} ${data?.error?.message ?? "sin texto"}`)
  return text
}

/** Devuelve la respuesta y si hay que pasar la conversación a un humano. */
export async function reply(history: Turn[]): Promise<{ text: string; handoff: boolean }> {
  const raw = process.env.AI_PROVIDER === "anthropic" ? await anthropic(history) : await gemini(history)
  const handoff = raw.includes(HANDOFF_TAG)
  return { text: raw.replaceAll(HANDOFF_TAG, "").trim(), handoff }
}
