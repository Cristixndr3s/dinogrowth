"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { useCallback, useEffect, useState } from "react"

/**
 * Experiencia del fundador. Son proyectos hechos como líder técnico o especialista web
 * dentro de esas empresas y agencias, NO clientes de Dinogrowth: el texto lo dice así.
 * Cada tarjeta muestra el banner del proyecto y una pantallita que recorre la página real.
 */
const PROJECTS = [
  {
    title: "RappiPay",
    tags: ["Arquitectura", "Fintech", "Conversión"],
    role: "Rappi · Lead Frontend Web",
    text: "Un producto financiero que necesitaba su propio canal digital: arquitectura y experiencia definidas desde cero para convertir visitas en usuarios.",
    image: "/experiencia/rappipay.webp",
    page: "/experiencia/rappipay-pagina.webp",
  },
  {
    title: "RappiCard",
    tags: ["Producto digital", "UX", "SEO"],
    role: "Rappi · Lead Frontend Web",
    text: "Llevar una tarjeta de crédito al mercado digital: un sitio para informar, posicionar y convertir.",
    image: "/experiencia/rappicard.webp",
    page: "/experiencia/rappicard-pagina.webp",
  },
  {
    title: "World Vision LATAM",
    tags: ["7 países", "Donaciones", "Estrategia"],
    role: "World Vision · Especialista web",
    text: "Estrategia digital para más de 7 países, con un objetivo claro por canal: generar confianza y convertirla en donaciones.",
    image: "/experiencia/world-vision.webp",
    page: "/experiencia/world-vision-pagina.webp",
  },
  {
    title: "Hoteles Colsubsidio",
    tags: ["Rediseño", "Reservas", "Performance"],
    role: "Colsubsidio · Transformación digital",
    text: "Rediseño completo para pasar de una página informativa a un canal que genera reservas.",
    image: "/experiencia/hoteles-colsubsidio.webp",
    page: "/experiencia/hoteles-colsubsidio-pagina.webp",
  },
  {
    title: "Piscilago",
    tags: ["Mobile first", "SEO técnico", "Velocidad"],
    role: "Colsubsidio · Transformación digital",
    text: "Velocidad, experiencia en celular y SEO técnico para capturar la demanda que siempre estuvo ahí.",
    image: "/experiencia/piscilago.webp",
    page: "/experiencia/piscilago-pagina.webp",
  },
  {
    title: "Arroz Roa",
    tags: ["Desde cero", "Arquitectura", "SEO"],
    role: "Flash Agencia · Desarrollo web",
    text: "Una marca con historia y sin presencia digital: sitio construido desde la arquitectura hasta el posicionamiento en Google.",
    image: "/experiencia/arroz-roa.webp",
    page: "/experiencia/arroz-roa-pagina.webp",
  },
]

const DURATION = 7000 // ms por proyecto

/** Pantallita que se desplaza sola por la captura de la página. */
function ScrollingScreen({ src, title, active }: { src: string; title: string; active: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] ring-1 ring-black/10">
      <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#f4f5f7] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-black/15" />
        <span className="h-2 w-2 rounded-full bg-black/15" />
        <span className="h-2 w-2 rounded-full bg-black/15" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden [container-type:size]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`Página de ${title}`}
          loading="lazy"
          className="absolute left-0 top-0 block w-full"
          style={{ animation: active ? "page-scroll 16s ease-in-out infinite alternate" : "none" }}
        />
      </div>
    </div>
  )
}

export function Experience() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [tick, setTick] = useState(0)
  const reduce = useReducedMotion()
  const total = PROJECTS.length

  const go = useCallback((i: number) => {
    setIndex(((i % total) + total) % total)
    setTick((t) => t + 1)
  }, [total])

  useEffect(() => {
    if (paused || reduce) return
    const id = setTimeout(() => go(index + 1), DURATION)
    return () => clearTimeout(id)
  }, [index, paused, reduce, go, tick])

  // posición de cada tarjeta respecto a la activa: -1 izquierda, 0 centro, 1 derecha
  const offsetOf = (i: number) => {
    let o = i - index
    if (o > total / 2) o -= total
    if (o < -total / 2) o += total
    return o
  }

  return (
    <section id="experiencia" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-muted-foreground">• Experiencia</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.02] text-ink sm:text-6xl">
              Experiencia de grandes marcas, <span className="text-ink/35">al alcance de tu negocio.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Antes de Dinogrowth, nuestro fundador lideró el desarrollo web de productos de Rappi, Colsubsidio y World Vision.
            Ese mismo estándar llega a cada proyecto.
          </p>
        </div>
      </div>

      {/* Pista del carrusel: ocupa todo el ancho para que asomen las tarjetas vecinas */}
      <div
        className="relative mt-14 overflow-hidden"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Proyectos"
        tabIndex={0}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1)
          if (e.key === "ArrowLeft") go(index - 1)
        }}
      >
        <div className="relative mx-auto aspect-[4/5] w-[80vw] max-w-[1200px] sm:aspect-[16/9] md:w-[76vw] lg:aspect-[2.15/1]">
          {PROJECTS.map((p, i) => {
            const o = offsetOf(i)
            const active = o === 0
            const visible = Math.abs(o) <= 1
            return (
              <motion.div
                key={p.title}
                className="absolute inset-0"
                initial={false}
                animate={{ x: `${o * 103}%`, scale: active ? 1 : 0.92, opacity: visible ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{ zIndex: active ? 2 : 1, pointerEvents: visible ? "auto" : "none" }}
                aria-hidden={!active}
              >
                <button
                  type="button"
                  tabIndex={visible && !active ? 0 : -1}
                  onClick={() => !active && go(i)}
                  className={`group relative block h-full w-full overflow-hidden rounded-[28px] bg-card text-left ${active ? "cursor-default" : "cursor-pointer"}`}
                  aria-label={active ? p.title : `Ver ${p.title}`}
                >
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width:1280px) 1200px, 86vw"
                    className="object-cover object-[78%_center] lg:object-right"
                    priority={i === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  {!active && <div className="absolute inset-0 bg-white/30" />}

                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-5 sm:flex-row sm:items-end sm:p-7 lg:p-8">
                    <div className="w-[62%] max-w-[300px] sm:w-[36%] sm:max-w-[340px]">
                      <ScrollingScreen src={p.page} title={p.title} active={active && !reduce} />
                    </div>
                    <div className="sm:pb-1">
                      <p className="eyebrow text-white/70">{p.role}</p>
                      <h3 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">{p.title}</h3>
                      <p className="mt-3 hidden max-w-md text-sm leading-relaxed text-white/80 lg:block">{p.text}</p>
                    </div>
                  </div>
                </button>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Controles */}
      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="grid flex-1 grid-cols-6 gap-2 md:max-w-xl">
          {PROJECTS.map((q, i) => (
            <button key={q.title} onClick={() => go(i)} aria-label={`Ver ${q.title}`} aria-current={i === index} className="group py-2 text-left">
              <span className="block h-[3px] overflow-hidden rounded-full bg-ink/10">
                <span
                  key={i === index ? `on-${tick}-${index}` : `off-${i}`}
                  className="block h-full rounded-full bg-ink"
                  style={{
                    width: i < index ? "100%" : i === index && reduce ? "100%" : "0%",
                    animation: i === index && !reduce ? `exp-progress ${DURATION}ms linear forwards` : undefined,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                />
              </span>
              <span className={`mt-2 hidden truncate font-mono text-[10px] uppercase tracking-wider sm:block ${i === index ? "text-ink" : "text-ink/35 group-hover:text-ink/70"}`}>
                {q.title}
              </span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a href="https://cristiandres.com/" target="_blank" rel="noopener noreferrer" className="mr-3 inline-flex items-center gap-1.5 border-b border-ink pb-0.5 text-sm font-medium text-ink">
            Portafolio completo <ArrowUpRight className="h-4 w-4" />
          </a>
          <button onClick={() => go(index - 1)} aria-label="Proyecto anterior" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-border transition-colors hover:ring-ink">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button onClick={() => go(index + 1)} aria-label="Proyecto siguiente" className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-ink-2">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-7xl px-5 text-xs text-muted-foreground md:px-8">
        Proyectos hechos por nuestro fundador como líder técnico o especialista web dentro de esas empresas y agencias.
        Las capturas muestran cada sitio como está publicado hoy.
      </p>
    </section>
  )
}
