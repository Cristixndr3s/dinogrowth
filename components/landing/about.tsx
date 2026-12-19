"use client"

import { motion } from "framer-motion"
import { Sparkles, Zap } from "lucide-react"

const TOOLS = ["Next.js", "Google", "WhatsApp", "Meta", "Wompi", "Bold", "Vercel", "Gemini", "OpenAI", "Search Console", "Analytics", "Nequi"]

const PROMISES = [
  {
    n: "01",
    title: "Resultados que se miden",
    text: "Clientes nuevos, mensajes, ventas y horas ahorradas. Te mostramos los números, no solo la entrega.",
    tone: "sky-soft text-white",
    dim: "text-white/80",
  },
  {
    n: "02",
    title: "IA en uso, no de adorno",
    text: "Asistentes y automatizaciones que trabajan en tu operación desde el primer día, no pruebas que se quedan en el cajón.",
    tone: "bg-card text-ink",
    dim: "text-muted-foreground",
  },
  {
    n: "03",
    title: "100% tuyo",
    text: "El código, el dominio y los datos son tuyos. Sin amarres ni mensualidades escondidas.",
    tone: "bg-lime text-ink",
    dim: "text-ink/65",
  },
  {
    n: "04",
    title: "Un equipo que se queda",
    text: "Operamos y mejoramos lo que construimos cada mes. La IA acelera; una persona revisa y responde.",
    tone: "bg-ink text-white",
    dim: "text-white/60",
  },
]

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
}

/** Franja de herramientas + declaración + tarjetas de cifras (solo datos reales). */
export function About() {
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
          <p className="eyebrow text-muted-foreground">• Nuestra promesa</p>
          <h2 className="mx-auto mt-6 max-w-4xl text-3xl font-semibold leading-[1.12] text-ink sm:text-5xl">
            No vendemos demos de IA. Construimos{" "}
            <span className="inline-grid h-[0.9em] w-[0.9em] translate-y-[0.08em] place-items-center rounded-full bg-primary align-baseline text-white">
              <Zap className="h-[0.5em] w-[0.5em]" />
            </span>{" "}
            tecnología que funciona <span className="text-ink/40">y</span>{" "}
            <span className="inline-grid h-[0.9em] w-[0.9em] translate-y-[0.08em] place-items-center rounded-full bg-lime align-baseline text-ink">
              <Sparkles className="h-[0.5em] w-[0.5em]" />
            </span>{" "}
            <span className="text-ink/40">deja resultados.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((p, i) => (
            <motion.div
              key={p.n}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.06 }}
              className={`flex min-h-72 flex-col justify-between rounded-3xl p-6 ${p.tone}`}
            >
              <span className={`font-mono text-sm ${p.dim}`}>{p.n}</span>
              <div>
                <h3 className="text-2xl font-semibold leading-tight tracking-tight">{p.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${p.dim}`}>{p.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
