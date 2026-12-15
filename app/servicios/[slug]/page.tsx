import { notFound } from "next/navigation"
import { servicesData } from "@/lib/services"
import { ServicePageClient } from "@/components/servicios/service-page-client"
import { getAllPosts } from "@/lib/blog"
import { JsonLd } from "@/components/seo/json-ld"
import { ORG_ID, SERVICE_CATEGORIES, SITE_URL, breadcrumbSchema, faqSchema } from "@/lib/seo"


// Títulos ≤ ~60 caracteres con el sufijo " | Dinogrowth"; descripciones ≤ ~155 caracteres.
const seoMeta: Record<string, { title: string; description: string }> = {
  'sitios-web': {
    title: 'Diseño de Páginas Web en Colombia en 5 Días',
    description: 'Tu página web profesional en 5 días hábiles, desde $600.000 COP. Rápida en celular, lista para Google y con WhatsApp. El código es tuyo al 100%.',
  },
  'software-a-la-medida': {
    title: 'Software a la Medida en Colombia para Pymes',
    description: 'Sistemas a la medida para dejar el Excel y automatizar tareas con IA: inventario, pedidos, reservas e integraciones. Código 100% de tu empresa.',
  },
  'ecommerce': {
    title: 'Tienda Online en Colombia con PSE, Nequi y Tarjeta',
    description: 'Crea tu tienda online propia con pagos por PSE, Nequi y tarjeta (Wompi, Bold, PayU). Sin comisión por venta a una plataforma. Desde $600.000 COP.',
  },
  'mvp': {
    title: 'Desarrollo de MVP en Colombia en 15 a 30 Días',
    description: 'Lanza la primera versión de tu app o plataforma en 15 a 30 días y valídala con usuarios reales antes de invertir de más. El código es tuyo al 100%.',
  },
  'webmaster': {
    title: 'Servicio de Webmaster y Mantenimiento Web',
    description: 'Servicio de webmaster mensual: copias de seguridad, actualizaciones, seguridad, velocidad y cambios en tu página web, con reporte de lo que se hizo.',
  },
  'seo': {
    title: 'Posicionamiento Web en Colombia — Consultoría SEO',
    description: 'Posicionamiento web para pymes en Colombia: SEO técnico, contenido y Google Maps en Bogotá, Medellín y tu ciudad. Reportes mensuales con datos reales.',
  },
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) return {}
  const meta = seoMeta[slug] ?? { title: service.title, description: service.subtitle }
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/servicios/${slug}` },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `https://dinogrowth.com/servicios/${slug}`,
      images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
  }
}

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }))
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) notFound()

  // Enlazado interno servicio → blog: las guías de los temas que alimentan este servicio.
  // Primero las guías escogidas a mano (service.relatedSlugs); si faltan, se completa por categoría.
  const categories = SERVICE_CATEGORIES[slug] ?? []
  const allPosts = getAllPosts()
  const picked = (service.relatedSlugs ?? [])
    .map((s) => allPosts.find((p) => p.slug === s))
    .filter((p): p is (typeof allPosts)[number] => Boolean(p))
  const fill = allPosts.filter((p) => categories.includes(p.category) && !picked.includes(p))
  const relatedPosts = [...picked, ...fill]
    .slice(0, 6)
    .map(({ slug, title, excerpt, category }) => ({ slug, title, excerpt, category }))

  const meta = seoMeta[slug] ?? { title: service.title, description: service.subtitle }
  const url = `${SITE_URL}/servicios/${slug}`
  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.h1 ?? service.title,
      description: meta.description,
      url,
      serviceType: service.title,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "Colombia" },
      inLanguage: "es-CO",
    },
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: service.title, path: `/servicios/${slug}` },
    ]),
  ]
  if (service.faqs?.length) schemas.push(faqSchema(service.faqs.map((f) => ({ q: f.question, a: f.answer }))))

  return (
    <>
      <JsonLd data={schemas} />
      <ServicePageClient slug={slug} relatedPosts={relatedPosts} />
    </>
  )
}
