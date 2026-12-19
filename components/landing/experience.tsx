import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

/**
 * Experiencia del fundador. Son proyectos hechos como líder técnico o especialista web
 * dentro de esas empresas y agencias, NO clientes de Dinogrowth: el texto lo dice así.
 */
const PROJECTS = [
  {
    title: "RappiPay",
    role: "Rappi · Lead Frontend Web",
    text: "Un producto financiero que necesitaba su propio canal digital: arquitectura y experiencia definidas desde cero para convertir visitas en usuarios.",
    image: "/experiencia/rappipay.webp",
  },
  {
    title: "RappiCard",
    role: "Rappi · Lead Frontend Web",
    text: "Llevar una tarjeta de crédito al mercado digital: un sitio para informar, posicionar y convertir.",
    image: "/experiencia/rappicard.webp",
  },
  {
    title: "World Vision LATAM",
    role: "World Vision · Especialista web",
    text: "Estrategia digital para más de 7 países, con un objetivo claro por canal: generar confianza y convertirla en donaciones.",
    image: "/experiencia/world-vision.webp",
  },
  {
    title: "Hoteles Colsubsidio",
    role: "Colsubsidio · Transformación digital",
    text: "Rediseño completo para pasar de una página informativa a un canal que genera reservas.",
    image: "/experiencia/hoteles-colsubsidio.webp",
  },
  {
    title: "Piscilago",
    role: "Colsubsidio · Transformación digital",
    text: "Velocidad, experiencia en celular y SEO técnico para capturar la demanda que siempre estuvo ahí.",
    image: "/experiencia/piscilago.webp",
  },
  {
    title: "Arroz Roa",
    role: "Flash Agencia · Desarrollo web",
    text: "Una marca con historia y sin presencia digital: sitio construido desde la arquitectura hasta el posicionamiento en Google.",
    image: "/experiencia/arroz-roa.webp",
  },
]

export function Experience() {
  return (
    <section id="experiencia" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-muted-foreground">• Experiencia</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.02] text-ink sm:text-6xl">
            Experiencia de grandes marcas, al alcance de tu negocio.
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-muted-foreground">
          Antes de Dinogrowth, nuestro fundador lideró el desarrollo web de productos de Rappi, Colsubsidio y World Vision.
          Ese mismo estándar es el que llevamos a cada proyecto.
        </p>
      </div>

      <div className="mt-14 grid gap-x-3 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p) => (
          <article key={p.title}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white ring-1 ring-border">
              <Image src={p.image} alt={`Proyecto ${p.title}`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover object-right" />
            </div>
            <p className="eyebrow mt-5 text-muted-foreground">{p.role}</p>
            <h3 className="mt-2 text-xl font-semibold text-ink">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>Proyectos hechos por nuestro fundador como líder técnico o especialista web dentro de esas empresas y agencias.</p>
        <a href="https://cristiandres.com/" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 border-b border-ink pb-0.5 font-medium text-ink">
          Ver portafolio completo <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}
