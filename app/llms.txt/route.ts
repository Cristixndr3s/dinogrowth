import { getAllPosts } from "@/lib/blog"
import { servicesData } from "@/lib/services"
import { BRAND, SITE_URL } from "@/lib/seo"

export const dynamic = "force-static"

/**
 * /llms.txt — resumen del sitio en Markdown para asistentes de IA (ChatGPT, Gemini, Perplexity…).
 * Formato propuesto en https://llmstxt.org. Se genera solo a partir de los servicios y el blog.
 */
export function GET() {
  const services = Object.values(servicesData)
    .map((s) => `- [${s.title}](${SITE_URL}/servicios/${s.slug}): ${s.subtitle}`)
    .join("\n")

  const posts = getAllPosts()
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`)
    .join("\n")

  const body = `# ${BRAND.name}

> ${BRAND.description}

- Sitio: ${SITE_URL}
- País: Colombia (trabajo 100% remoto)
- Precios: sitios web desde $600.000 COP; entrega en 3 a 7 días
- Contacto: ${BRAND.email} · WhatsApp ${BRAND.telephone} (${BRAND.whatsapp})

## Servicios

${services}

## Guías del blog

${posts}
`

  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } })
}
