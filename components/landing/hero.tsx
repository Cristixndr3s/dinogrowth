"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight, Check, MessageCircle, Search, ShoppingBag, TrendingUp } from "lucide-react"
import { waLink } from "@/lib/site"

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
})

/** Tarjetas de producto que flotan sobre el cielo: muestran lo que entregamos. */
function ChatCard() {
  return (
    <div className="w-60 rounded-2xl bg-white p-4 text-left shadow-[0_30px_60px_-25px_rgba(4,89,184,0.55)]">
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#25D366] text-white"><MessageCircle className="h-3.5 w-3.5" /></span>
        <div>
          <p className="text-xs font-semibold text-ink">Asistente de tu negocio</p>
          <p className="text-[10px] text-[#1a9e52]">en línea</p>
        </div>
      </div>
      <div className="mt-3 space-y-1.5 text-[11px] leading-snug">
        <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-card px-3 py-2 text-ink/80">¿Tienen cita para el sábado?</p>
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-[#dcf8c6] px-3 py-2 text-ink/80">Sí, a las 10:00 o 3:00 p. m. ¿Cuál te reservo?</p>
      </div>
    </div>
  )
}

function RankCard() {
  return (
    <div className="w-56 rounded-2xl bg-white p-4 text-left shadow-[0_30px_60px_-25px_rgba(4,89,184,0.55)]">
      <div className="flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-[10px] text-ink/60">
        <Search className="h-3 w-3" /> tu negocio cerca de mí
      </div>
      <p className="mt-3 text-sm font-semibold leading-tight tracking-tight text-ink">Listo para Google, Maps y ChatGPT</p>
      <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-lime px-2 py-0.5 text-[10px] font-medium text-ink"><TrendingUp className="h-3 w-3" /> SEO desde el día 1</span>
    </div>
  )
}

function OrderCard() {
  return (
    <div className="w-52 rounded-2xl bg-ink p-4 text-left text-white shadow-[0_30px_60px_-25px_rgba(11,11,12,0.6)]">
      <div className="flex items-center justify-between">
        <ShoppingBag className="h-4 w-4 text-lime" />
        <span className="eyebrow text-white/50">Nuevo pedido</span>
      </div>
      <p className="mt-4 text-sm font-medium">Pago aprobado</p>
      <p className="text-[11px] text-white/55">PSE · Nequi · Tarjeta</p>
      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-lime"><Check className="h-3.5 w-3.5" /> Confirmación enviada</div>
    </div>
  )
}

function SpeedCard() {
  return (
    <div className="w-44 rounded-2xl bg-lime p-4 text-left text-ink shadow-[0_30px_60px_-25px_rgba(4,89,184,0.5)]">
      <p className="eyebrow text-ink/60">Atención</p>
      <p className="mt-2 text-4xl font-semibold tracking-tight">24/7</p>
      <p className="text-[11px] text-ink/70">tu asistente responde aunque estés cerrado</p>
    </div>
  )
}

export function Hero() {
  return (
    <section className="p-2 md:p-3">
      <div className="sky rounded-[28px] md:rounded-[36px]">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-32 text-center md:px-8 md:pb-0 md:pt-40">
          <motion.p {...fade(0.05)} className="eyebrow inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-white/90 ring-1 ring-white/25 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            IA aplicada para negocios · Colombia
          </motion.p>

          <motion.h1 {...fade(0.12)} className="mx-auto mt-6 max-w-4xl text-[2.6rem] font-semibold leading-[1.02] text-white sm:text-6xl lg:text-[5.2rem]">
            IA que trabaja
            <span className="block text-white/70">en tu negocio.</span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
            Construimos y operamos la tecnología que te trae clientes y te ahorra horas: tu web, tu tienda y
            asistentes de IA en WhatsApp. Un equipo humano responde por cada resultado.
          </motion.p>

          <motion.div {...fade(0.28)} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={waLink("Hola, quiero poner la IA a trabajar en mi negocio.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lime !pr-2"
            >
              Hablemos de tu negocio
              <span className="btn-dot"><ArrowUpRight className="h-3.5 w-3.5" /></span>
            </a>
            <a href="#servicios" className="btn-ghost-light">Ver servicios</a>
          </motion.div>

          {/* Escena: tarjetas de lo que entregamos + el Dino trabajando */}
          <motion.div {...fade(0.4)} className="relative mx-auto mt-14 hidden h-[330px] max-w-6xl md:block">
            <div className="absolute left-0 top-16 -rotate-6"><SpeedCard /></div>
            <div className="absolute left-[14%] top-2 -rotate-2"><ChatCard /></div>
            <div className="absolute right-[15%] top-0 rotate-2"><RankCard /></div>
            <div className="absolute right-0 top-20 rotate-6"><OrderCard /></div>
            <div className="absolute bottom-0 left-1/2 w-[300px] -translate-x-1/2">
              <Image
                src="/mascota/dino-portatil.webp"
                alt="Dino, la mascota de Dinogrowth, trabajando en su portátil"
                width={765}
                height={791}
                priority
                className="h-auto w-full drop-shadow-[0_30px_40px_rgba(4,89,184,0.35)]"
              />
            </div>
          </motion.div>

          {/* En celular: el Dino y dos tarjetas */}
          <motion.div {...fade(0.4)} className="relative mx-auto mt-10 flex flex-col items-center md:hidden">
            <Image
              src="/mascota/dino-portatil.webp"
              alt="Dino, la mascota de Dinogrowth, trabajando en su portátil"
              width={765}
              height={791}
              priority
              className="h-auto w-56"
            />
            <div className="-mt-6 flex gap-3">
              <SpeedCard />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
