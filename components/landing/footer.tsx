import Image from "next/image"
import Link from "next/link"
import { Facebook, Instagram, Linkedin } from "lucide-react"
import { BRAND } from "@/lib/seo"
import { NAV_SERVICES, waLink } from "@/lib/site"

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.37-2.48V9.66a5.73 5.73 0 0 0-.77-.05A5.7 5.7 0 0 0 4.17 15.3 5.7 5.7 0 0 0 9.86 21a5.7 5.7 0 0 0 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48Z" />
    </svg>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  const social = [
    { icon: Facebook, href: BRAND.social.facebook, label: "Facebook" },
    { icon: Instagram, href: BRAND.social.instagram, label: "Instagram" },
    { icon: Linkedin, href: BRAND.social.linkedin, label: "LinkedIn" },
    { icon: TikTokIcon, href: BRAND.social.tiktok, label: "TikTok" },
  ]

  return (
    <footer className="px-2 pb-2 md:px-3 md:pb-3">
      <div className="rounded-[28px] bg-ink px-5 pt-16 text-white md:rounded-[36px] md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <p className="max-w-xs text-2xl font-semibold leading-tight tracking-tight">
                IA aplicada a tu negocio: web, tiendas, software y asistentes que trabajan por ti.
              </p>
              <a href={waLink("Hola, quiero cotizar un proyecto.")} target="_blank" rel="noopener noreferrer" className="btn-lime mt-6">
                Cotizar proyecto
              </a>
            </div>
            <nav aria-label="Servicios">
              <p className="eyebrow text-white/40">Servicios</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_SERVICES.map((s) => (
                  <li key={s.href}><Link href={s.href} className="text-white/70 hover:text-lime">{s.label}</Link></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Empresa">
              <p className="eyebrow text-white/40">Empresa</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link href="/#proceso" className="text-white/70 hover:text-lime">Proceso</Link></li>
                <li><Link href="/blog" className="text-white/70 hover:text-lime">Blog</Link></li>
                <li><Link href="/#contacto" className="text-white/70 hover:text-lime">Contacto</Link></li>
                <li><a href="mailto:hablemos@dinogrowth.com" className="text-white/70 hover:text-lime">hablemos@dinogrowth.com</a></li>
              </ul>
            </nav>
            <div>
              <p className="eyebrow text-white/40">Síguenos</p>
              <div className="mt-4 flex gap-2">
                {social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={`Dinogrowth en ${s.label}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-lime hover:text-ink"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Marca grande con el Dino asomándose */}
          <div className="relative mt-16 overflow-hidden">
            <p aria-hidden="true" className="select-none text-[19vw] font-semibold leading-[0.8] tracking-[-0.06em] text-white/[0.06] md:text-[15vw] xl:text-[13rem]">
              dinogrowth
            </p>
            <Image
              src="/mascota/dino-pulgar.webp"
              alt=""
              width={590}
              height={822}
              className="absolute bottom-0 right-2 h-auto w-16 translate-y-3 md:w-24"
            />
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} Dinogrowth. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <Link href="/privacidad" className="hover:text-white">Política de privacidad</Link>
              <Link href="/terminos" className="hover:text-white">Términos de servicio</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
