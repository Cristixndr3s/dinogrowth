import type { ReactNode } from "react"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"

/** Plantilla de las páginas legales (privacidad, términos). */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <section className="pt-32 pb-24 md:pt-40">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <p className="eyebrow text-muted-foreground">• Legal</p>
          <h1 className="mt-4 text-4xl font-semibold text-ink md:text-6xl">{title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">Última actualización: {updated}</p>
          <div className="mt-12 space-y-8 leading-relaxed text-ink/75 [&_a]:text-primary [&_a]:underline [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
            {children}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
