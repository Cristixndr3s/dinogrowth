import type { Metadata } from "next"
import { LegalPage } from "@/components/legal/legal-page"
import { BRAND } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Términos de servicio",
  description: "Condiciones de uso del sitio web y los servicios de Dinogrowth.",
  alternates: { canonical: "/terminos" },
  robots: { index: false, follow: true },
}

export default function TerminosPage() {
  return (
    <LegalPage title="Términos de servicio" updated="18 de diciembre de 2026">
      <section>
        <p>
          Estos términos regulan el uso del sitio dinogrowth.com y de las herramientas de {BRAND.name}. Al usar el sitio
          aceptas estas condiciones.
        </p>
      </section>

      <section>
        <h2>1. Qué ofrecemos</h2>
        <p>
          {BRAND.name} diseña y desarrolla sitios web, tiendas online, software a la medida y automatizaciones con
          inteligencia artificial. El alcance, los plazos y el valor de cada proyecto se acuerdan por escrito con cada
          cliente antes de empezar.
        </p>
      </section>

      <section>
        <h2>2. Uso del sitio</h2>
        <ul>
          <li>El contenido del sitio y del blog es informativo y no constituye asesoría profesional personalizada.</li>
          <li>No está permitido usar el sitio para fines ilegales ni intentar afectar su funcionamiento.</li>
        </ul>
      </section>

      <section>
        <h2>3. Propiedad intelectual</h2>
        <p>
          Los textos, imágenes, logotipos y demás contenidos del sitio pertenecen a {BRAND.name} o a sus autores. No se
          pueden reproducir sin autorización, salvo citas breves con enlace a la fuente.
        </p>
      </section>

      <section>
        <h2>4. Herramientas de publicación en redes sociales</h2>
        <p>
          {BRAND.name} usa aplicaciones propias conectadas a las API oficiales de TikTok, Meta y LinkedIn para publicar
          contenido en sus propias cuentas. Su uso está sujeto también a los términos de cada plataforma. El tratamiento
          de datos se describe en la <a href="/privacidad">política de privacidad</a>.
        </p>
      </section>

      <section>
        <h2>5. Responsabilidad</h2>
        <p>
          Hacemos lo posible para que el sitio funcione bien y su información sea correcta, pero no garantizamos que esté
          libre de errores o interrupciones. Las responsabilidades de cada proyecto se definen en su propuesta o contrato.
        </p>
      </section>

      <section>
        <h2>6. Ley aplicable</h2>
        <p>Estos términos se rigen por las leyes de la República de Colombia.</p>
      </section>

      <section>
        <h2>7. Contacto</h2>
        <p>
          Para cualquier pregunta escríbenos a <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
        </p>
      </section>
    </LegalPage>
  )
}
