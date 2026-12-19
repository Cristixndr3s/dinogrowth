"use client"

import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { useCallback, useEffect, useState } from "react"

/**
 * Experiencia del fundador. Son proyectos hechos como líder técnico o especialista web
 * dentro de esas empresas y agencias, NO clientes de Dinogrowth: el texto lo dice así.
 */
const PROJECTS = [
  {
    title: "RappiPay",
    tags: ["Arquitectura", "Fintech", "Conversión"],
    role: "Rappi · Lead Frontend Web",
    text: "Un producto financiero que necesitaba su propio canal digital: arquitectura y experiencia definidas desde cero para convertir visitas en usuarios.",
    image: "/experiencia/rappipay.webp",
  },
  {
    title: "RappiCard",
    tags: ["Producto digital", "UX", "SEO"],
    role: "Rappi · Lead Frontend Web",
    text: "Llevar una tarjeta de crédito al mercado digital: un sitio para informar, posicionar y convertir.",
    image: "/experiencia/rappicard.webp",
  },
  {
    title: "World Vision LATAM",
    tags: ["7 países", "Donaciones", "Estrategia"],
    role: "World Vision · Especialista web",
    text: "Estrategia digital para más de 7 países, con un objetivo claro por canal: generar confianza y convertirla en donaciones.",
    image: "/experiencia/world-vision.webp",
  },
  {
    title: "Hoteles Colsubsidio",
    tags: ["Rediseño", "Reservas", "Performance"],
    role: "Colsubsidio · Transformación digital",
    text: "Rediseño completo para pasar de una página informativa a un canal que genera reservas.",
    image: "/experiencia/hoteles-colsubsidio.webp",
  },
  {
    title: "Piscilago",
    tags: ["Mobile first", "SEO técnico", "Velocidad"],
    role: "Colsubsidio · Transformación digital",
    text: "Velocidad, experiencia en celular y SEO técnico para capturar la demanda que siempre estuvo ahí.",
    image: "/experiencia/piscilago.webp",
  },
  {
    title: "Arroz Roa",
    tags: ["Desde cero", "Arquitectura", "SEO"],
    role: "Flash Agencia · Desarrollo web",
    text: "Una marca con historia y sin presencia digital: sitio construido desde la arquitectura hasta el posicionamiento en Google.",
    image: "/experiencia/arroz-roa.webp",
  },
]

const DURATION = 6000 // ms por proyecto

export function Experience() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [tick, setTick] = useState(0) // reinicia la barra de progreso
  const reduce = useReducedMotion()
  const total = PROJECTS.length
  const p = PROJECTS[index]

  const go = useCallback((i: number) => {
    setIndex(((i % total) + total) % total)
    setTick((t) => t + 1)
  }, [total])

  useEffect(() => {
    if (paused || reduce) return
    const id = setTimeout(() => go(index + 1), DURATION)
    return () => clearTimeout(id)
  }, [index, paused, reduce, go, tick])

  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <section id="experiencia" className="px-2 py-20 md:px-3 md:py-28">
      <div
        className="relative overflow-hidden rounded-[28px] bg-ink px-5 py-16 text-white md:rounded-[36px] md:px-10 md:py-20"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1)
          if (e.key === "ArrowLeft") go(index - 1)
        }}
      >
        {/* Cuadrícula técnica de fondo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_75%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-primary/25 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow flex items-center gap-2 text-white/50">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" /> Experiencia
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.02] sm:text-6xl">
                Experiencia de grandes marcas, <span className="text-white/45">al alcance de tu negocio.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/55">
              Antes de Dinogrowth, nuestro fundador lideró el desarrollo web de productos de Rappi, Colsubsidio y World Vision.
              Ese mismo estándar llega a cada proyecto.
            </p>
          </div>

          <div className="mt-14 grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]" role="region" aria-roledescription="carrusel" aria-label="Proyectos">
            {/* Texto del proyecto */}
            <div className="order-2 lg:order-1">
              <div className="flex items-baseline gap-3 font-mono">
                <span className="text-5xl font-medium tracking-tight text-lime">{pad(index + 1)}</span>
                <span className="text-sm text-white/35">/ {pad(total)}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  aria-live="polite"
                >
                  <p className="eyebrow mt-8 text-white/45">{p.role}</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{p.title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-white/65">{p.text}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/70">{t}</span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 flex items-center gap-3">
                <button onClick={() => go(index - 1)} aria-label="Proyecto anterior" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-lime hover:text-lime">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button onClick={() => go(index + 1)} aria-label="Proyecto siguiente" className="grid h-11 w-11 place-items-center rounded-full bg-lime text-ink transition-colors hover:bg-lime-2">
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a href="https://cristiandres.com/" target="_blank" rel="noopener noreferrer" className="ml-3 inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 text-sm text-white/80 hover:border-white hover:text-white">
                  Portafolio completo <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Ventana de navegador con la imagen */}
            <div className="order-1 lg:order-2">
              <div className="overflow-hidden rounded-2xl bg-ink-2 shadow-[0_40px_100px_-30px_rgba(0,157,237,0.45)] ring-1 ring-white/10">
                <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>
                  <div className="flex flex-1 items-center justify-between rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-white/45">
                    <span>~/proyectos/{p.title.toLowerCase().replace(/\s+/g, "-")}</span>
                    <span className="flex items-center gap-1.5 text-lime/80"><span className="h-1.5 w-1.5 rounded-full bg-lime" /> lanzado</span>
                  </div>
                </div>
                <div className="relative aspect-[1200/550] bg-white">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={p.image}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <Image src={p.image} alt={`Proyecto ${p.title}`} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Barras de progreso, una por proyecto */}
              <div className="mt-5 grid grid-cols-6 gap-2">
                {PROJECTS.map((q, i) => (
                  <button key={q.title} onClick={() => go(i)} aria-label={`Ver ${q.title}`} aria-current={i === index} className="group text-left">
                    <span className="block h-[3px] overflow-hidden rounded-full bg-white/15">
                      <span
                        key={i === index ? `on-${tick}-${index}` : `off-${i}`}
                        className="block h-full rounded-full bg-lime"
                        style={{
                          width: i < index ? "100%" : i === index ? (reduce ? "100%" : "0%") : "0%",
                          animation: i === index && !reduce ? `exp-progress ${DURATION}ms linear forwards` : undefined,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                      />
                    </span>
                    <span className={`mt-2 hidden truncate font-mono text-[10px] uppercase tracking-wider transition-colors sm:block ${i === index ? "text-white" : "text-white/35 group-hover:text-white/70"}`}>
                      {q.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="relative mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
            Proyectos hechos por nuestro fundador como líder técnico o especialista web dentro de esas empresas y agencias.
          </p>
        </div>
      </div>
    </section>
  )
}
