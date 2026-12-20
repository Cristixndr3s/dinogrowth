"use client"

import { motion } from "framer-motion"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { WhatsAppButton } from "@/components/landing/whatsapp-button"
import { servicesData } from "@/lib/services"
import { notFound } from "next/navigation"
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  MessageSquare,
  Globe,
  ShoppingCart,
  TrendingUp,
  Shield,
  Smartphone
} from "lucide-react"

// --- Visuals ---

const WebVisual = () => (
  <div className="relative w-full h-full p-4 flex items-center justify-center">
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-[320px] aspect-[4/3] bg-ink rounded-xl border border-white/10 shadow-2xl overflow-hidden relative animate-float"
    >
      <div className="h-6 bg-white/5 border-b border-white/10 flex items-center px-3 gap-1.5">
        <div className="w-2 h-2 rounded-full bg-red-500/50" />
        <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
        <div className="w-2 h-2 rounded-full bg-green-500/50" />
      </div>
      <div className="p-4 space-y-3 relative overflow-hidden h-full">
        <div className="absolute left-0 w-full h-[2px] bg-primary/20 animate-scan z-20" />
        <div className="h-4 w-2/3 bg-primary/20 rounded-full" />
        <div className="h-24 w-full bg-white/5 rounded-lg flex items-center justify-center">
          <Globe className="w-8 h-8 text-primary/40" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="h-10 bg-white/5 rounded-md" />
          <div className="h-10 bg-white/5 rounded-md" />
          <div className="h-10 bg-white/5 rounded-md" />
        </div>
      </div>
    </motion.div>
  </div>
)

const SoftwareVisual = () => (
  <div className="relative w-full h-full p-4 flex items-center justify-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-[320px] bg-[#0d1117] rounded-xl border border-white/10 shadow-2xl overflow-hidden font-mono text-[10px] leading-tight"
    >
      <div className="h-6 bg-white/5 border-b border-white/10 flex items-center px-3">
        <span className="text-white/40">api-handler.ts</span>
      </div>
      <div className="p-4 space-y-1">
        <p className="text-purple-400">export <span className="text-blue-400">async function</span> <span className="text-yellow-400">processData</span>() {"{"}</p>
        <p className="pl-4 text-white/70"><span className="text-purple-400">const</span> result = <span className="text-blue-400">await</span> db.query();</p>
        <p className="pl-4 text-white/70"><span className="text-blue-400">return</span> result.map(r ={">"} ({"{"}</p>
        <p className="pl-8 text-white/70">...r, status: <span className="text-green-400">'optimized'</span></p>
        <p className="pl-4 text-white/70">{"}"});<span className="inline-block w-1.5 h-3 bg-primary/50 ml-1 animate-pulse" /></p>
        <p className="text-white/70">{"}"}</p>
      </div>
      <div className="mt-4 bg-green-500/10 border-t border-green-500/20 p-2 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-green-400 font-bold uppercase tracking-widest text-[8px]">Agente IA Activo</span>
      </div>
    </motion.div>
  </div>
)

const EcommerceVisual = () => (
  <div className="relative w-full h-full p-4 flex items-center justify-center">
    <div className="w-[220px] bg-ink rounded-3xl border border-white/10 shadow-2xl overflow-hidden p-4 space-y-4 relative">
      <div className="aspect-square rounded-2xl bg-white/5 flex items-center justify-center">
        <ShoppingCart className="w-12 h-12 text-primary/30" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-1/2 bg-white/20 rounded-full" />
        <div className="h-4 w-3/4 bg-white rounded-full" />
        <div className="flex justify-between items-center pt-2">
          <span className="text-primary font-bold">$149.000</span>
          <div className="px-3 py-1 bg-primary rounded-full text-[10px] font-bold text-white animate-pulse">Comprar</div>
        </div>
      </div>
      <motion.div
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1, repeat: Infinity, repeatType: "reverse", duration: 2 }}
        className="absolute -top-2 -right-6 p-3 bg-white text-black rounded-2xl shadow-xl flex items-center gap-2"
      >
        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
          <CheckCircle2 className="w-4 h-4 text-white" />
        </div>
        <div className="text-[10px] leading-tight">
          <p className="font-bold">Nueva Venta</p>
          <p className="opacity-60">Medellín, COL</p>
        </div>
      </motion.div>
    </div>
  </div>
)

const MVPVisual = () => (
  <div className="relative w-full h-full p-4 flex items-center justify-center">
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative"
    >
      <div className="w-[180px] h-[340px] bg-black rounded-[3rem] border-[6px] border-white/10 shadow-2xl overflow-hidden p-3 relative z-10">
        <div className="w-12 h-1 bg-white/20 mx-auto rounded-full mb-4" />
        <div className="space-y-3">
          <div className="h-8 w-full bg-white/5 rounded-lg" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-16 bg-primary/20 rounded-lg animate-pulse" />
            <div className="h-16 bg-white/5 rounded-lg" />
          </div>
          <div className="h-24 w-full bg-white/5 rounded-lg" />
          <div className="h-10 w-full bg-primary rounded-lg flex items-center justify-center text-[10px] font-bold text-white">Lanzar MVP</div>
        </div>
      </div>
      <div className="absolute -right-8 bottom-20 p-3 bg-ink-2 border border-white/10 rounded-xl shadow-xl z-20 animate-bounce">
        <Smartphone className="w-6 h-6 text-primary" />
      </div>
    </motion.div>
  </div>
)

const WebmasterVisual = () => (
  <div className="relative w-full h-full p-4 flex items-center justify-center">
    <div className="w-full max-w-[260px] aspect-square bg-ink-2 rounded-full border border-white/5 p-8 relative flex items-center justify-center">
      <div className="absolute inset-2 border-2 border-dashed border-primary/20 rounded-full animate-[spin_20s_linear_infinite]" />
      <div className="absolute inset-8 border border-white/10 rounded-full animate-[spin_10s_linear_infinite_reverse]" />
      <div className="relative z-10 flex flex-col items-center">
        <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>
          <Shield className="w-16 h-16 text-primary mb-4" />
        </motion.div>
        <span className="text-[10px] font-mono text-green-400 uppercase tracking-widest font-bold">Safe & Online</span>
        <div className="mt-4 px-4 py-1.5 bg-green-500/10 rounded-full border border-green-500/20 text-[10px] text-green-400">Uptime: 99.9%</div>
      </div>
    </div>
  </div>
)

const SEOVisual = () => (
  <div className="relative w-full h-full p-4 flex items-center justify-center">
    <div className="w-full max-w-[300px] bg-ink-2 rounded-2xl border border-white/10 p-6 shadow-2xl overflow-hidden">
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-xs text-white/40 mb-1">Tráfico Orgánico</p>
          <p className="text-2xl font-bold text-white">+420%</p>
        </div>
        <TrendingUp className="w-10 h-10 text-primary animate-bounce" />
      </div>
      <div className="flex items-end gap-1.5 h-24">
        {[40, 30, 45, 60, 55, 80, 70, 90, 100].map((h, i) => (
          <div key={i} className="flex-1 bg-primary/20 rounded-t-sm animate-bar"
            style={{ height: `${h}%`, backgroundColor: i === 8 ? 'var(--color-primary)' : '', animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-white/5 flex justify-between">
        <div className="h-2 w-12 bg-white/10 rounded-full" />
        <div className="h-2 w-12 bg-white/10 rounded-full" />
        <div className="h-2 w-12 bg-white/10 rounded-full" />
      </div>
    </div>
  </div>
)

const ServiceVisual = ({ slug }: { slug: string }) => {
  switch (slug) {
    case "sitios-web": return <WebVisual />
    case "software-a-la-medida": return <SoftwareVisual />
    case "ecommerce": return <EcommerceVisual />
    case "mvp": return <MVPVisual />
    case "webmaster": return <WebmasterVisual />
    case "seo": return <SEOVisual />
    default: return <div className="flex items-center justify-center h-full text-white/20"><Globe className="w-32 h-32" /></div>
  }
}

// --- Page ---

type RelatedPost = { slug: string; title: string; excerpt: string; category: string }

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
}

export function ServicePageClient({ slug, relatedPosts = [] }: { slug: string; relatedPosts?: RelatedPost[] }) {
  const service = servicesData[slug]
  if (!service) return notFound()
  const wa = `https://wa.me/573116710009?text=${encodeURIComponent(`Hola, quiero cotizar: ${service.title}.`)}`

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header overlay />

      {/* Hero en el cielo */}
      <section className="p-2 md:p-3">
        <div className="sky rounded-[28px] md:rounded-[36px]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-32 md:px-8 md:pb-24 md:pt-40 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="eyebrow inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-white/90 ring-1 ring-white/25">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Servicio · {service.title}
              </motion.p>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="mt-6 text-4xl font-semibold leading-[1.03] text-white md:text-6xl">
                {service.h1 ?? service.title}
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
                {service.subtitle}
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-lime !pr-2">
                  Cotizar proyecto
                  <span className="btn-dot"><ArrowUpRight className="h-3.5 w-3.5" /></span>
                </a>
                <a href="#proceso" className="btn-ghost-light">Ver el proceso</a>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
              className="relative aspect-square w-full max-w-md justify-self-center overflow-hidden rounded-[32px] bg-gradient-to-b from-[#2a2d33] to-ink ring-1 ring-white/10 shadow-[0_40px_80px_-30px_rgba(4,89,184,0.8)] lg:justify-self-end">
              <ServiceVisual slug={service.slug} />
            </motion.div>
          </div>
        </div>
      </section>

      {service.intro && service.intro.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
            <p className="eyebrow text-muted-foreground">• En pocas palabras</p>
            <div className="space-y-5">
              {service.intro.map((paragraph, i) => (
                <p key={i} className={i === 0 ? "text-2xl font-medium leading-snug tracking-tight text-ink md:text-3xl" : "text-lg leading-relaxed text-muted-foreground"}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <div className="max-w-3xl">
          <p className="eyebrow text-muted-foreground">• El problema</p>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.05] text-ink md:text-5xl">¿Tu negocio se siente estancado por estas razones?</h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-3">
          {service.problems.map((problem, i) => (
            <motion.div key={i} {...reveal} transition={{ delay: i * 0.06 }} className="rounded-3xl bg-card p-7">
              <span className="font-mono text-sm text-ink/40">0{i + 1}</span>
              <h3 className="mt-10 text-xl font-semibold text-ink">{problem.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="metodologia" className="px-2 md:px-3">
        <div className="rounded-[28px] bg-ink px-5 py-20 text-white md:rounded-[36px] md:px-8 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
            <div>
              <p className="eyebrow text-white/50">• La solución</p>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.05] md:text-5xl">{service.solution.title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-white/65">{service.solution.description}</p>
            </div>
            <ul className="divide-y divide-white/10 self-end border-y border-white/10">
              {service.solution.points.map((point, i) => (
                <motion.li key={i} {...reveal} transition={{ delay: i * 0.05 }} className="flex items-start gap-4 py-5 text-white/85">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-ink"><Check className="h-3.5 w-3.5" /></span>
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-muted-foreground">• Beneficios</p>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.05] text-ink md:text-5xl">Impacto real en tu negocio.</h2>
          </div>
          <p className="max-w-md text-muted-foreground">Invertir en tecnología tiene un retorno directo en la eficiencia de tu negocio.</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-3">
          {service.benefits.map((benefit, i) => {
            const BenIcon = benefit.icon
            const tone = i === 1 ? "bg-lime" : "bg-card"
            return (
              <motion.div key={i} {...reveal} transition={{ delay: i * 0.06 }} className={`flex min-h-64 flex-col justify-between rounded-3xl p-7 ${tone}`}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-primary"><BenIcon className="h-5 w-5" /></span>
                <div>
                  <h3 className="mt-10 text-xl font-semibold text-ink">{benefit.title}</h3>
                  <p className={`mt-3 leading-relaxed ${i === 1 ? "text-ink/70" : "text-muted-foreground"}`}>{benefit.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section id="proceso" className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <p className="eyebrow text-muted-foreground">• Proceso</p>
        <h2 className="mt-4 text-3xl font-semibold leading-[1.05] text-ink md:text-5xl">Nuestro proceso ágil.</h2>
        <ol className="mt-12 grid grid-cols-1 border-t border-border md:grid-cols-4">
          {service.process.map((step, i) => (
            <motion.li key={i} {...reveal} transition={{ delay: i * 0.06 }} className="border-b border-border py-8 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
              <span className="font-mono text-sm text-primary">{step.step}</span>
              <h3 className="mt-6 text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
          <div>
            <p className="eyebrow text-muted-foreground">• Preguntas</p>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.05] text-ink">Preguntas frecuentes</h2>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {service.faqs.map((faq, i) => (
              <details key={i} className="group py-6" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium text-ink">
                  <h3>{faq.question}</h3>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow text-muted-foreground">• Blog</p>
              <h2 className="mt-4 text-3xl font-semibold text-ink">Guías relacionadas</h2>
            </div>
            <a href="/blog" className="hidden border-b border-ink pb-1 text-sm font-medium text-ink sm:inline">Todas las guías</a>
          </div>
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {relatedPosts.map((post) => (
              <a key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col justify-between rounded-3xl bg-card p-6 transition-colors hover:bg-ink">
                <span className="eyebrow text-primary group-hover:text-lime">{post.category}</span>
                <div>
                  <h3 className="mt-8 text-lg font-semibold leading-snug text-ink group-hover:text-white">{post.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground group-hover:text-white/60">{post.excerpt}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <section id="contacto" className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <div className="relative overflow-hidden rounded-[32px] bg-lime px-8 py-14 md:px-14 md:py-20">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-semibold leading-[1.02] text-ink md:text-6xl">¿Listo para dar el siguiente paso?</h2>
            <p className="mt-6 text-lg text-ink/75">Escríbenos por WhatsApp, cuéntanos qué necesitas y te respondemos con una propuesta clara y un plazo definido.</p>
            <a href="https://wa.me/573116710009?text=Hola%2C%20quiero%20hablar%20con%20un%20experto%20de%20dinogrowth."
              target="_blank" rel="noopener noreferrer" className="btn-ink mt-9 !py-4">
              <MessageSquare className="h-5 w-5" />
              Hablar con un experto por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
