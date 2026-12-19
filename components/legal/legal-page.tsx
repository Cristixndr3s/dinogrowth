import type { ReactNode } from "react"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"

/** Plantilla de las páginas legales (privacidad, términos). */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <section className="pt-32 pb-20 md:pt-40">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white">{title}</h1>
          <p className="mt-4 text-sm text-white/50">Última actualización: {updated}</p>
          <div className="mt-10 space-y-8 text-white/75 leading-relaxed [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_a]:text-primary [&_a]:underline">
            {children}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
