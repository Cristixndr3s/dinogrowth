import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar, Clock, Facebook, Linkedin, Share2, Twitter } from "lucide-react"
import Link from "next/link"
import { MDXRemote } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { getAllPosts, getPostBySlug } from "@/lib/blog"
import { servicesData } from "@/lib/services"
import { JsonLd } from "@/components/seo/json-ld"
import { BRAND, CATEGORY_SERVICE, ORG_ID, SITE_URL, breadcrumbSchema, faqSchema } from "@/lib/seo"


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  const { frontmatter } = post
  return {
    title: frontmatter.title,
    description: frontmatter.excerpt || frontmatter.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: frontmatter.title,
      description: frontmatter.excerpt || frontmatter.description,
      type: 'article',
      publishedTime: frontmatter.date,
      modifiedTime: frontmatter.updated || frontmatter.date,
      url: `https://dinogrowth.com/blog/${slug}`,
      images: frontmatter.image ? [{ url: frontmatter.image, width: 1200, height: 630 }] : [{ url: '/og-image.jpg' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: frontmatter.title,
      description: frontmatter.excerpt || frontmatter.description,
      images: frontmatter.image ? [frontmatter.image] : ['/og-image.jpg'],
    },
  }
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const { frontmatter, content } = post
  const allPosts = getAllPosts().filter((p) => p.slug !== slug)
  // Relacionados: primero los del mismo tema, luego los más recientes.
  const relatedPosts = [
    ...allPosts.filter((p) => p.category === frontmatter.category),
    ...allPosts.filter((p) => p.category !== frontmatter.category),
  ].slice(0, 3)

  const serviceSlug = CATEGORY_SERVICE[frontmatter.category]
  const service = serviceSlug ? servicesData[serviceSlug] : undefined
  const url = `${SITE_URL}/blog/${slug}`
  const image = `${SITE_URL}${frontmatter.image || "/og-image.jpg"}`

  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: frontmatter.title,
      description: frontmatter.excerpt,
      image,
      datePublished: frontmatter.date,
      dateModified: frontmatter.updated || frontmatter.date,
      inLanguage: "es-CO",
      articleSection: frontmatter.category,
      mainEntityOfPage: url,
      author: { "@type": "Organization", "@id": ORG_ID, name: BRAND.name, url: SITE_URL },
      publisher: { "@type": "Organization", "@id": ORG_ID, name: BRAND.name, logo: { "@type": "ImageObject", url: BRAND.logo } },
    },
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: frontmatter.title, path: `/blog/${slug}` },
    ]),
  ]
  if (frontmatter.faq?.length) schemas.push(faqSchema(frontmatter.faq))

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <JsonLd data={schemas} />
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-32 md:px-8 md:pt-40">
        <Link href="/blog" className="eyebrow inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-ink">
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al blog
        </Link>

        <div className="mt-8 max-w-4xl">
          <p className="eyebrow text-primary">{frontmatter.category}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] text-ink md:text-6xl">{frontmatter.title}</h1>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <div>
              <p className="font-medium text-ink">{frontmatter.author}</p>
              <p className="text-xs">{frontmatter.authorRole}</p>
            </div>
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {frontmatter.updated ? `Actualizado: ${frontmatter.updated}` : frontmatter.date}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {frontmatter.readTime} de lectura
            </span>
          </div>
        </div>
      </section>

      {/* Imagen principal */}
      {frontmatter.image && (
        <section className="mx-auto max-w-7xl px-5 pb-14 md:px-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-card md:aspect-[21/9]">
            <Image src={frontmatter.image} alt={frontmatter.title} fill sizes="(min-width:1280px) 1216px, 100vw" className="object-cover" priority />
          </div>
        </section>
      )}

      {/* Contenido */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-20">
          <article className="prose prose-lg max-w-[72ch] prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-ink prose-p:text-ink/80 prose-li:text-ink/80 prose-strong:text-ink prose-a:text-primary prose-a:underline-offset-4 prose-hr:border-border prose-th:text-ink prose-td:text-ink/80 prose-blockquote:border-l-primary prose-blockquote:text-ink/70 prose-img:rounded-2xl">
            <MDXRemote source={content} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />

            {frontmatter.faq?.length ? (
              <section aria-labelledby="faq" className="not-prose mt-16">
                <h2 id="faq" className="mb-6 text-3xl font-semibold text-ink">Preguntas frecuentes</h2>
                <div className="divide-y divide-border border-y border-border">
                  {frontmatter.faq.map(({ q, a }) => (
                    <details key={q} className="group py-5">
                      <summary className="flex cursor-pointer list-none justify-between gap-4 text-lg font-medium text-ink">
                        {q}
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-ink transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 leading-relaxed text-ink/75">{a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {service && serviceSlug ? (
              <aside className="not-prose mt-16 rounded-3xl bg-lime p-8">
                <p className="eyebrow text-ink/60">Servicio relacionado</p>
                <h2 className="mt-3 text-3xl font-semibold text-ink">{service.title}</h2>
                <p className="mt-3 leading-relaxed text-ink/75">{service.description}</p>
                <Link href={`/servicios/${serviceSlug}`} className="btn-ink mt-6">
                  Conoce el servicio de {service.title}
                </Link>
              </aside>
            ) : null}
          </article>

          <aside className="space-y-3 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-card p-6">
              <p className="eyebrow flex items-center gap-2 text-muted-foreground"><Share2 className="h-3.5 w-3.5" /> Compartir</p>
              <div className="mt-4 flex gap-2">
                {[
                  { icon: Twitter, label: "X", href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(frontmatter.title)}` },
                  { icon: Linkedin, label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
                  { icon: Facebook, label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Compartir en ${s.label}`}
                    className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink/70 transition-colors hover:bg-ink hover:text-white">
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-card p-6">
              <p className="eyebrow text-muted-foreground">Artículos relacionados</p>
              <div className="mt-4 divide-y divide-border">
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`} className="group block py-3">
                    <span className="eyebrow text-[10px] text-primary">{relatedPost.category}</span>
                    <h4 className="mt-1 line-clamp-2 text-sm font-medium text-ink group-hover:underline">{relatedPost.title}</h4>
                  </Link>
                ))}
              </div>
            </div>

            <div className="sky-soft rounded-3xl p-6 text-white">
              <p className="text-xl font-semibold tracking-tight">¿Listo para comenzar?</p>
              <p className="mt-2 text-sm text-white/85">Tu sitio web en días, no en semanas.</p>
              <Link href="/#contacto" className="btn-lime mt-5 w-full">Contáctanos</Link>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  )
}
