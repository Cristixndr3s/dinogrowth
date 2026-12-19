"use client"

import Image from "next/image"
import { ArrowUpRight, Search } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import type { Post } from "@/lib/blog"

function PostCard({ post, priority = false }: { post: Post; priority?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-card">
        {post.image && (
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority={priority}
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="mt-5 flex items-center gap-3 text-muted-foreground">
        <span className="eyebrow">{post.category}</span>
        <span className="h-1 w-1 rounded-full bg-ink/20" />
        <span className="text-xs">{post.readTime}</span>
      </div>
      <h3 className="mt-2 text-xl font-semibold leading-snug text-ink underline decoration-1 underline-offset-[5px] decoration-transparent transition-colors group-hover:decoration-ink">
        {post.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
    </Link>
  )
}

export function BlogList({ posts }: { posts: Post[] }) {
  const categories = ["Todos", ...Array.from(new Set(posts.map((p) => p.category)))]
  const [activeCategory, setActiveCategory] = useState("Todos")
  const [searchQuery, setSearchQuery] = useState("")

  // El destacado es siempre la publicación más reciente (posts viene ordenado por fecha desc).
  const featuredPost = posts[0]
  const q = searchQuery.toLowerCase()
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = activeCategory === "Todos" || post.category === activeCategory
    const matchesSearch = post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q)
    return matchesCategory && matchesSearch
  })
  const showFeatured = activeCategory === "Todos" && !searchQuery && featuredPost
  const regularPosts = showFeatured ? filteredPosts.filter((p) => p.slug !== featuredPost.slug) : filteredPosts

  return (
    <>
      <div className="mt-12 flex flex-col gap-4 border-y border-border py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                activeCategory === category ? "bg-ink text-white" : "bg-card text-ink/70 hover:text-ink"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:w-80">
          <span className="sr-only">Buscar artículos</span>
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input
            type="text"
            placeholder="Buscar artículos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-border bg-white py-2.5 pl-11 pr-4 text-sm text-ink placeholder:text-ink/40 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
          />
        </label>
      </div>

      {showFeatured && (
        <Link href={`/blog/${featuredPost.slug}`} className="group mt-12 grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-card">
            {featuredPost.image && (
              <Image src={featuredPost.image} alt={featuredPost.title} fill priority sizes="(min-width:1024px) 56vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            )}
          </div>
          <div>
            <span className="eyebrow inline-flex rounded-full bg-lime px-3 py-1 text-ink">Lo más reciente</span>
            <p className="eyebrow mt-5 text-muted-foreground">{featuredPost.category} · {featuredPost.readTime} de lectura</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-ink md:text-4xl">{featuredPost.title}</h2>
            <p className="mt-4 line-clamp-3 leading-relaxed text-muted-foreground">{featuredPost.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 border-b border-ink pb-1 text-sm font-medium text-ink">
              Leer guía <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
      )}

      <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {regularPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className="py-20 text-center text-lg text-muted-foreground">No se encontraron artículos.</p>
      )}
    </>
  )
}
