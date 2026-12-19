/**
 * Datos de la marca y helpers de datos estructurados (schema.org / JSON-LD).
 * Sirven para Google (resultados enriquecidos) y para motores de IA (GEO):
 * les dicen de forma inequívoca quién es dinogrowth, qué vende y dónde.
 */

export const SITE_URL = "https://dinogrowth.com"

export const BRAND = {
  name: "Dinogrowth",
  legalName: "Dinogrowth",
  description:
    "Agencia de desarrollo web y software con IA en Colombia. Creamos sitios web, tiendas online, MVPs y software a la medida en días, para pymes y emprendedores.",
  email: "hablemos@dinogrowth.com",
  telephone: "+57 311 671 0009",
  whatsapp: "https://wa.me/573116710009",
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/og-image.jpg`,
  /** Perfiles oficiales: pie de página y `sameAs` de los datos estructurados. */
  social: {
    facebook: "https://www.facebook.com/dinogrowth/",
    instagram: "https://www.instagram.com/dinogrowth_ai/",
    linkedin: "https://www.linkedin.com/company/dinogrowth/",
    tiktok: "https://www.tiktok.com/@dinogrowth_ai",
  },
}

/** Qué servicio vende cada categoría del blog (enlazado interno blog → servicio). */
export const CATEGORY_SERVICE: Record<string, string> = {
  SEO: "seo",
  "Presencia Digital": "sitios-web",
  "Ventas Online": "ecommerce",
  "IA para Negocios": "software-a-la-medida",
  "Casos de Éxito": "sitios-web",
}

/** Categorías de blog que alimentan cada servicio (enlazado interno servicio → blog). */
export const SERVICE_CATEGORIES: Record<string, string[]> = {
  seo: ["SEO", "Presencia Digital"],
  "sitios-web": ["Presencia Digital", "Casos de Éxito"],
  ecommerce: ["Ventas Online"],
  "software-a-la-medida": ["IA para Negocios"],
  mvp: ["IA para Negocios"],
  webmaster: ["Presencia Digital", "SEO"],
}

export const ORG_ID = `${SITE_URL}/#organization`

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: BRAND.name,
    legalName: BRAND.legalName,
    url: SITE_URL,
    logo: BRAND.logo,
    image: BRAND.image,
    description: BRAND.description,
    email: BRAND.email,
    telephone: BRAND.telephone,
    sameAs: Object.values(BRAND.social),
    priceRange: "$$",
    areaServed: { "@type": "Country", name: "Colombia" },
    address: { "@type": "PostalAddress", addressCountry: "CO" },
    knowsLanguage: "es",
    knowsAbout: [
      "Diseño web",
      "Desarrollo de software a la medida",
      "Tiendas online (e-commerce)",
      "Desarrollo de MVP",
      "Posicionamiento SEO",
      "Inteligencia artificial para negocios",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: BRAND.telephone,
      email: BRAND.email,
      areaServed: "CO",
      availableLanguage: "es",
    },
  }
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND.name,
    inLanguage: "es-CO",
    publisher: { "@id": ORG_ID },
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }
}
