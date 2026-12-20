"use client"

import Image from "next/image"
import { ArrowUpRight, Mail, Phone, Send } from "lucide-react"
import { useState } from "react"
import { sendGAEvent } from "@next/third-parties/google"
import { waLink } from "@/lib/site"

const fieldCls =
  "w-full rounded-2xl border border-border bg-white px-4 py-3.5 text-ink placeholder:text-ink/35 transition focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setStatus("success")
        // Conversión: solo cuenta cuando el correo se envió de verdad.
        sendGAEvent("event", "generate_lead", {
          form_name: "contacto",
          page_path: window.location.pathname,
        })
        setFormData({ name: "", email: "", phone: "", message: "" })
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  const set = (k: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [k]: e.target.value })

  return (
    <section id="contacto" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {/* Panel de cielo con el Dino */}
        <div className="sky relative flex min-h-[520px] flex-col justify-between overflow-hidden rounded-[28px] p-8 text-white md:p-10">
          <div>
            <p className="eyebrow text-white/80">• Contacto</p>
            <h2 className="mt-4 max-w-md text-4xl font-semibold leading-[1.02] sm:text-5xl">Hablemos de tu proyecto.</h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-white/85">
              Cuéntanos qué necesitas y te respondemos con una propuesta clara y un plazo definido.
            </p>
            <a href={waLink("Hola, quiero hablar de mi proyecto con Dinogrowth.")} target="_blank" rel="noopener noreferrer" className="btn-lime mt-8 !pr-2">
              Escribir por WhatsApp
              <span className="btn-dot"><ArrowUpRight className="h-3.5 w-3.5" /></span>
            </a>
          </div>

          <div className="relative z-10 space-y-2 text-sm">
            <a href="mailto:hablemos@dinogrowth.com" className="flex items-center gap-3 text-white/90 hover:text-white">
              <Mail className="h-4 w-4" /> hablemos@dinogrowth.com
            </a>
            <a href="tel:+573116710009" className="flex items-center gap-3 text-white/90 hover:text-white">
              <Phone className="h-4 w-4" /> +57 311 671 0009
            </a>
            <p className="eyebrow pt-2 text-white/70">100% remoto, 0% excusas</p>
          </div>

          <Image
            src="/mascota/dino-saludando.webp"
            alt="Dino saludando"
            width={602}
            height={822}
            className="pointer-events-none absolute -bottom-6 right-2 h-auto w-40 sm:w-52 md:right-6 md:w-60"
          />
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[28px] bg-card p-8 md:p-10">
          <p className="eyebrow text-muted-foreground">O déjanos un mensaje</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">Nombre completo</span>
              <input type="text" value={formData.name} onChange={set("name")} className={fieldCls} placeholder="Tu nombre" required autoComplete="name" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">Teléfono <span className="text-muted-foreground">(opcional)</span></span>
              <input type="tel" value={formData.phone} onChange={set("phone")} className={fieldCls} placeholder="+57" autoComplete="tel" />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Correo electrónico</span>
            <input type="email" value={formData.email} onChange={set("email")} className={fieldCls} placeholder="tu@correo.com" required autoComplete="email" />
          </label>
          <label className="block flex-1">
            <span className="mb-1.5 block text-sm font-medium text-ink">Cuéntanos sobre tu proyecto</span>
            <textarea rows={6} value={formData.message} onChange={set("message")} className={`${fieldCls} h-[calc(100%-1.9rem)] min-h-40 resize-none`} placeholder="¿Qué quieres construir?" required />
          </label>
          <button type="submit" disabled={status === "loading"} className="btn-ink mt-2 w-full !py-4 disabled:cursor-not-allowed disabled:opacity-60">
            <Send className="h-4 w-4" />
            {status === "loading" ? "Enviando..." : "Enviar mensaje"}
          </button>
          <p aria-live="polite" className="text-center text-sm">
            {status === "success" && <span className="text-[#1a7f45]">¡Mensaje enviado! Te respondemos pronto.</span>}
            {status === "error" && <span className="text-destructive">Hubo un error. Escríbenos directo a hablemos@dinogrowth.com</span>}
          </p>
        </form>
      </div>
    </section>
  )
}
