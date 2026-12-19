import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import type { Post } from "@/lib/blog"

/** Guías del blog en formato editorial: una grande, una con foto y una destacada en lima. */
export function BlogSection({ posts }: { posts: Post[] }) {
  const [featured, second, third, ...rest] = posts
  if (!featured) return null

  return (
    <section id="blog" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-muted-foreground">• Blog</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.02] text-ink sm:text-6xl">Guías para crecer.</h2>
        </div>
        <Link href="/blog" className="group hidden items-center gap-2 border-b border-ink pb-1 text-sm font-medium text-ink sm:inline-flex">
          Todas las guías
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-[1.4fr_1fr]">
        <Link href={`/blog/${featured.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-card sm:aspect-[4/3] lg:aspect-auto lg:min-h-[560px]">
          {featured.image && (
            <Image src={featured.image} alt={featured.title} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
            <p className="eyebrow text-white/70">{featured.category}</p>
            <h3 className="mt-3 max-w-xl text-2xl font-semibold leading-tight text-white sm:text-4xl">{featured.title}</h3>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-lime">
              Leer guía <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>

        <div className="flex flex-col gap-3">
          {second && (
            <Link href={`/blog/${second.slug}`} className="group relative block aspect-[16/11] overflow-hidden rounded-3xl bg-card">
              {second.image && (
                <Image src={second.image} alt={second.title} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="eyebrow text-white/70">{second.category}</p>
                <h3 className="mt-2 text-xl font-semibold leading-snug text-white sm:text-2xl">{second.title}</h3>
              </div>
            </Link>
          )}
          {third && (
            <Link href={`/blog/${third.slug}`} className="group flex flex-1 flex-col justify-between rounded-3xl bg-lime p-7 transition-colors hover:bg-lime-2">
              <p className="eyebrow text-ink/60">{third.category}</p>
              <div>
                <h3 className="mt-6 text-2xl font-semibold leading-tight text-ink sm:text-3xl">{third.title}</h3>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                  Leer guía <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </div>

      {rest.length > 0 && (
        <ul className="mt-14 divide-y divide-border border-y border-border">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group flex items-center justify-between gap-6 py-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-8">
                  <span className="eyebrow w-40 shrink-0 text-muted-foreground">{p.category}</span>
                  <span className="text-lg font-medium text-ink">{p.title}</span>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-ink/30 transition-colors group-hover:text-ink" />
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link href="/blog" className="btn-ghost mt-10 sm:hidden">
        Todas las guías <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  )
}
