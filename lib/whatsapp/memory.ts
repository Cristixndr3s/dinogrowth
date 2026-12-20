import type { Turn } from "./agent"

/**
 * Memoria de conversaciones EN EL PROCESO (versión de pruebas).
 * Vive mientras la función de Vercel siga activa; si se apaga, la conversación empieza de cero.
 * Para producción hay que pasarla a una base (por ejemplo Upstash Redis).
 */

const MAX_TURNS = 20
const HANDOFF_MS = 12 * 60 * 60 * 1000

type Chat = { turns: Turn[]; humanUntil: number }

const chats = new Map<string, Chat>()
const seen = new Set<string>()

function chat(id: string): Chat {
  let c = chats.get(id)
  if (!c) chats.set(id, (c = { turns: [], humanUntil: 0 }))
  return c
}

/** true si el mensaje ya se procesó (Meta reintenta los webhooks). */
export function alreadySeen(messageId: string): boolean {
  if (seen.has(messageId)) return true
  seen.add(messageId)
  if (seen.size > 2000) seen.delete(seen.values().next().value as string)
  return false
}

export function history(id: string): Turn[] {
  return chat(id).turns
}

export function remember(id: string, turn: Turn) {
  const c = chat(id)
  c.turns.push(turn)
  if (c.turns.length > MAX_TURNS) c.turns.splice(0, c.turns.length - MAX_TURNS)
}

/** Mientras una persona del equipo atiende, el asistente no responde. */
export function handedToHuman(id: string): boolean {
  return chat(id).humanUntil > Date.now()
}

export function handToHuman(id: string) {
  chat(id).humanUntil = Date.now() + HANDOFF_MS
}
