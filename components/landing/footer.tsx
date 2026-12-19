import { Facebook, Instagram, Linkedin } from "lucide-react"
import { BRAND } from "@/lib/seo"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 border-t border-[#009ded22]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#" className="text-xl font-bold text-white">
              <span className="text-primary">dino</span>growth
            </a>
            <p className="mt-2 text-sm text-white/50">
              {currentYear} dinogrowth. Todos los derechos reservados.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {[
              { icon: Facebook, href: BRAND.social.facebook, label: "Facebook" },
              { icon: Instagram, href: BRAND.social.instagram, label: "Instagram" },
              { icon: Linkedin, href: BRAND.social.linkedin, label: "LinkedIn" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={`Dinogrowth en ${social.label}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#009ded22] flex items-center justify-center text-white/50 hover:text-primary hover:border-primary/50 transition-all duration-300"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-white/50">
            <a href="/privacidad" className="hover:text-primary transition-colors duration-300">
              Política de privacidad
            </a>
            <a href="/terminos" className="hover:text-primary transition-colors duration-300">
              Términos de servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
