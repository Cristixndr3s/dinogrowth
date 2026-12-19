"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Briefing inteligente",
    description: "Analizamos tu nicho, tu competencia y tus objetivos con ayuda de modelos de IA.",
    time: "Día 1",
  },
  {
    number: "02",
    title: "Prototipo express",
    description: "Estructura y diseño de alta fidelidad listos para tu revisión en menos de 48 horas.",
    time: "Día 2",
  },
  {
    number: "03",
    title: "Desarrollo de alto nivel",
    description: "Código limpio, rápido y optimizado para celulares, con estándares internacionales.",
    time: "Días 3–4",
  },
  {
    number: "04",
    title: "Lanzamiento",
    description: "Tu sitio al aire, medido y configurado para empezar a recibir clientes de inmediato.",
    time: "Día 5",
  },
]

export function Workflow() {
  return (
    <section id="proceso" className="px-2 md:px-3">
      <div className="rounded-[28px] bg-ink px-5 py-20 text-white md:rounded-[36px] md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-white/50">• Proceso</p>
              <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.02] sm:text-6xl">
                Tu web a la velocidad <span className="text-lime">de la IA.</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-white/60">
              Un flujo de trabajo que nos permite entregar calidad de agencia en una fracción del tiempo tradicional.
            </p>
          </div>

          <ol className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="flex min-h-72 flex-col justify-between bg-ink p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-lime">{step.number}</span>
                  <span className="eyebrow rounded-full bg-white/10 px-2.5 py-1 text-white/60">{step.time}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{step.description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
