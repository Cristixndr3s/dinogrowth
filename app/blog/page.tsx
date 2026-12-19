import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog — Diseño Web, SEO e IA para Negocios en Colombia',
  description: 'Guías, estrategias y casos reales sobre diseño web, SEO, e-commerce e inteligencia artificial para pymes y emprendedores colombianos.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog — Diseño Web, SEO e IA para Negocios en Colombia',
    description: 'Guías, estrategias y casos reales sobre diseño web, SEO, e-commerce e inteligencia artificial para pymes y emprendedores colombianos.',
    url: 'https://dinogrowth.com/blog',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog — Diseño Web, SEO e IA para Negocios en Colombia',
    description: 'Guías, estrategias y casos reales sobre diseño web, SEO, e-commerce e inteligencia artificial para pymes y emprendedores colombianos.',
  },
}

import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { BlogList } from "@/components/blog/blog-list"
import { getAllPosts } from "@/lib/blog"

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pt-40">
        <div className="max-w-3xl">
          <p className="eyebrow text-muted-foreground">• Blog</p>
          <h1 className="mt-4 text-5xl font-semibold leading-[1.02] text-ink md:text-7xl">Guías para crecer.</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
            Ideas, tendencias y estrategias para impulsar tu presencia digital en Colombia y LATAM.
          </p>
        </div>

        <BlogList posts={posts} />
      </section>

      <Footer />
    </main>
  )
}
