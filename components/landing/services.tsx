"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowUpRight, Code2, Layout, Rocket, Search, ShieldCheck, ShoppingCart } from "lucide-react"

const GROUPS = [
  { key: "clientes", label: "Conseguir clientes" },
  { key: "operar", label: "Operar con IA" },
  { key: "crecer", label: "Crecer sin parar" },
] as const

const services = [
  {
    slug: "sitios-web",
    group: "clientes",
    icon: Layout,
    title: "Sitios web que venden",
    description: "Páginas rápidas en celular, listas para Google y conectadas a tu WhatsApp. Tu web, en línea en 5 días.",
    tags: ["Corporativos", "Landing pages", "Portafolios"],
  },
  {
    slug: "ecommerce",
    group: "clientes",
    icon: ShoppingCart,
    title: "Tiendas online",
    description: "Tu tienda propia con pagos por PSE, Nequi y tarjeta (Wompi, Bold), sin comisión por venta a una plataforma.",
    tags: ["Pasarelas", "Envíos", "Catálogo"],
  },
  {
    slug: "seo",
    group: "clientes",
    icon: Search,
    title: "Posicionamiento SEO",
    description: "Aparece donde te buscan tus clientes: Google, Maps y los asistentes de IA. Con reportes de datos reales.",
    tags: ["SEO técnico", "Contenido", "Google Maps"],
  },
  {
    slug: "software-a-la-medida",
    group: "operar",
    icon: Code2,
    title: "Software y automatización con IA",
    description: "Deja el Excel. Inventario, pedidos, reservas y asistentes que hacen las tareas repetitivas por ti.",
    tags: ["Automatización", "Integraciones", "Agentes de IA"],
  },
  {
    slug: "mvp",
    group: "operar",
    icon: Rocket,
    title: "Producto nuevo (MVP)",
    description: "Lanza la primera versión de tu app o plataforma y valídala con usuarios reales antes de invertir de más.",
    tags: ["Startups", "Apps", "Validación"],
  },
  {
    slug: "webmaster",
    group: "crecer",
    icon: ShieldCheck,
    title: "Operación y mejora mensual",
    description: "Copias de seguridad, seguridad, cambios y mejoras mes a mes, con reporte de lo que se hizo y lo que se logró.",
    tags: ["Mantenimiento", "Mejoras", "Reportes"],
  },
]


export function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-muted-foreground">• Servicios</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.02] text-ink sm:text-6xl">
            Lo que construimos.
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-muted-foreground">
          Organizado por lo que tu negocio necesita: conseguir clientes, operar con IA y crecer mes a mes.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={`/servicios/${s.slug}`}
              className="group flex h-full flex-col rounded-3xl bg-card p-7 transition-colors duration-300 hover:bg-ink"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-primary transition-colors duration-300 group-hover:bg-lime group-hover:text-ink">
                  <s.icon className="h-5 w-5" />
                </span>
                <span className="eyebrow text-muted-foreground group-hover:text-white/40">{GROUPS.find((g) => g.key === s.group)?.label}</span>
              </div>
              <div className="mt-16">
                <h3 className="flex items-center justify-between gap-4 text-2xl font-semibold text-ink transition-colors group-hover:text-white">
                  {s.title}
                  <ArrowUpRight className="h-5 w-5 shrink-0 opacity-30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime group-hover:opacity-100" />
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-white/65">{s.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white px-2.5 py-1 text-[11px] text-ink/70 transition-colors group-hover:bg-white/10 group-hover:text-white/70">{t}</span>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
