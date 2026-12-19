"use client"

import { motion } from "framer-motion"
import { Sparkles, Zap } from "lucide-react"

const TOOLS = ["Next.js", "Google", "WhatsApp", "Meta", "Wompi", "Bold", "Vercel", "Gemini", "OpenAI", "Search Console", "Analytics", "Nequi"]

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
}

/** Franja de herramientas + declaración + tarjetas de cifras (solo datos reales). */
export function About({ guideCount }: { guideCount: number }) {
  return (
    <>
      {/* Herramientas con las que trabajamos (no son clientes) */}
      <section aria-label="Herramientas con las que trabajamos" className="overflow-hidden py-10">
        <p className="eyebrow mb-5 text-center text-muted-foreground">Construimos con</p>
        <div className="relative [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex w-max gap-14">
            {[...TOOLS, ...TOOLS].map((t, i) => (
              <span key={i} className="whitespace-nowrap text-xl font-semibold tracking-tight text-ink/25">{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="nosotros" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <motion.div {...reveal} className="text-center">
          <p className="eyebrow text-muted-foreground">• Sobre nosotros</p>
          <h2 className="mx-auto mt-6 max-w-4xl text-3xl font-semibold leading-[1.12] text-ink sm:text-5xl">
            Una agencia digital que construye{" "}
            <span className="inline-grid h-[0.9em] w-[0.9em] translate-y-[0.08em] place-items-center rounded-full bg-primary align-baseline text-white">
              <Zap className="h-[0.5em] w-[0.5em]" />
            </span>{" "}
            más rápido <span className="text-ink/40">y</span>{" "}
            <span className="inline-grid h-[0.9em] w-[0.9em] translate-y-[0.08em] place-items-center rounded-full bg-lime align-baseline text-ink">
              <Sparkles className="h-[0.5em] w-[0.5em]" />
            </span>{" "}
            <span className="text-ink/40">más inteligente</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div {...reveal} className="sky-soft flex min-h-64 flex-col justify-between rounded-3xl p-6 text-white">
            <p className="eyebrow text-white/80">Entrega</p>
            <div>
              <p className="text-6xl font-semibold tracking-tight">5 días</p>
              <p className="mt-2 text-sm text-white/85">Para tener tu sitio web en línea, no 2 meses.</p>
            </div>
          </motion.div>

          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.06 }} className="flex min-h-64 flex-col justify-between rounded-3xl bg-card p-6">
            <p className="eyebrow text-muted-foreground">Propiedad</p>
            <div>
              <p className="text-6xl font-semibold tracking-tight text-ink">100%</p>
              <p className="mt-2 text-sm text-muted-foreground">El código y el dominio son tuyos. Sin amarres ni mensualidades escondidas.</p>
            </div>
          </motion.div>

          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.12 }} className="flex min-h-64 flex-col justify-between rounded-3xl bg-lime p-6 text-ink">
            <p className="eyebrow text-ink/60">Conocimiento abierto</p>
            <div>
              <p className="text-6xl font-semibold tracking-tight">{guideCount}+</p>
              <p className="mt-2 text-sm text-ink/70">Guías gratis en nuestro blog sobre web, SEO e IA para negocios.</p>
            </div>
          </motion.div>

          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.18 }} className="flex min-h-64 flex-col justify-between rounded-3xl bg-ink p-6 text-white">
            <p className="eyebrow text-white/50">Con IA, revisado por personas</p>
            <div>
              <div className="flex flex-wrap gap-1.5">
                {["Web", "Tiendas", "Software", "SEO", "Chatbots"].map((t) => (
                  <span key={t} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/80">{t}</span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                La IA acelera el trabajo; un equipo humano diseña, revisa y responde por cada entrega.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
