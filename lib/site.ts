// Datos compartidos por el encabezado, el pie y las secciones.

export const WA_NUMBER = "573116710009"

export function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
}

export const NAV_SERVICES = [
  { label: "Sitios web", href: "/servicios/sitios-web" },
  { label: "Software a la medida", href: "/servicios/software-a-la-medida" },
  { label: "E-commerce", href: "/servicios/ecommerce" },
  { label: "MVP", href: "/servicios/mvp" },
  { label: "Webmaster", href: "/servicios/webmaster" },
  { label: "SEO", href: "/servicios/seo" },
]

export const NAV_LINKS = [
  { label: "Proceso", href: "/#proceso" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/#contacto" },
]
