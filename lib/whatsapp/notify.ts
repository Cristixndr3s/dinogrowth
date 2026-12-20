import nodemailer from "nodemailer"
import type { Lead } from "./db"

/** Aviso por correo al equipo (mismo SMTP que el formulario de contacto). */
export async function notifyLead(telefono: string, lead: Lead, motivo: string) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return
  const esc = (s = "") => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!)
  const rows: [string, string | undefined][] = [
    ["Nombre", lead.nombre],
    ["Negocio", lead.negocio],
    ["Necesita", lead.necesidad],
    ["Ciudad", lead.ciudad],
    ["Urgencia", lead.urgencia],
    ["Resumen", lead.resumen],
  ]
  const transporter = nodemailer.createTransport({
    host: "smtp.hostinger.com",
    port: 465,
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  })
  await transporter.sendMail({
    from: `"Asistente WhatsApp" <${process.env.SMTP_USER}>`,
    to: process.env.SMTP_USER,
    subject: `WhatsApp: ${motivo} — ${lead.nombre || lead.negocio || "+" + telefono}`,
    html: `<div style="font-family:sans-serif;max-width:600px">
      <h2 style="color:#0b0b0c">${esc(motivo)}</h2>
      <p><a href="https://wa.me/${telefono}" style="background:#d3f24a;color:#0b0b0c;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:bold">Abrir chat con +${telefono}</a></p>
      <table style="width:100%;border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="padding:8px;font-weight:bold;color:#666;vertical-align:top">${k}</td><td style="padding:8px;white-space:pre-wrap">${esc(v || "—")}</td></tr>`)
        .join("")}</table>
      <p style="color:#999;font-size:12px">El asistente queda en pausa 12 horas en este chat. Si respondes desde la app de WhatsApp Business, sigue en pausa.</p>
    </div>`,
  })
}
