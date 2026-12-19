"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Entender",
    description: "Conocemos tu negocio, tus clientes y dónde se pierde tiempo o dinero. Definimos qué vamos a medir.",
    time: "Semana 1",
  },
  {
    number: "02",
    title: "Construir",
    description: "Diseñamos y desarrollamos con IA y revisión humana. Una web sale en 5 días; los proyectos de IA, según su alcance.",
    time: "Días, no meses",
  },
  {
    number: "03",
    title: "Operar",
    description: "Lo ponemos a trabajar, lo medimos y lo mejoramos cada mes, con reporte de resultados.",
    time: "Cada mes",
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
                Entender. Construir. <span className="text-lime">Operar.</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-white/60">
              Nuestro método: no entregamos y desaparecemos. Construimos rápido con IA y nos quedamos para que funcione.
            </p>
          </div>

          <ol className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-3">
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
