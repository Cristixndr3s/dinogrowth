import type { Metadata } from "next"
import { LegalPage } from "@/components/legal/legal-page"
import { BRAND } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo Dinogrowth recoge, usa y protege tus datos personales.",
  alternates: { canonical: "/privacidad" },
  robots: { index: false, follow: true },
}

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad" updated="18 de diciembre de 2026">
      <section>
        <p>
          En {BRAND.name} cuidamos tus datos personales. Esta política explica qué datos recogemos, para qué los usamos y
          cómo puedes ejercer tus derechos, conforme a la Ley 1581 de 2012 de Colombia y sus normas reglamentarias.
        </p>
      </section>

      <section>
        <h2>1. Responsable</h2>
        <p>
          {BRAND.name}, Colombia. Contacto para temas de datos personales:{" "}
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
        </p>
      </section>

      <section>
        <h2>2. Qué datos recogemos</h2>
        <ul>
          <li>Los que nos das en el formulario de contacto: nombre, correo, teléfono y el mensaje sobre tu proyecto.</li>
          <li>Los que nos compartes al escribirnos por WhatsApp, correo o redes sociales.</li>
          <li>
            Datos de navegación anónimos o seudónimos (páginas visitadas, dispositivo, origen de la visita) a través de
            cookies de Google Analytics y Google Tag Manager.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Para qué los usamos</h2>
        <ul>
          <li>Responder tus mensajes y preparar propuestas.</li>
          <li>Prestar los servicios que contrates.</li>
          <li>Medir y mejorar el sitio web y nuestras campañas.</li>
        </ul>
        <p>No vendemos ni alquilamos tus datos personales.</p>
      </section>

      <section>
        <h2>4. Integraciones con redes sociales</h2>
        <p>
          {BRAND.name} usa aplicaciones propias conectadas a las API oficiales de TikTok, Meta (Facebook e Instagram) y
          LinkedIn, únicamente para publicar contenido en nuestras propias cuentas y consultar sus estadísticas. Estas
          aplicaciones:
        </p>
        <ul>
          <li>Solo acceden a las cuentas de {BRAND.name} y de su administrador, que las autoriza de forma expresa.</li>
          <li>Usan la información básica del perfil y los permisos de publicación solo para subir nuestro contenido.</li>
          <li>No recogen datos de otros usuarios ni los comparten con terceros.</li>
          <li>Guardan las credenciales de acceso de forma privada. El acceso se puede revocar en cualquier momento desde la configuración de cada red.</li>
        </ul>
      </section>

      <section>
        <h2>5. Con quién los compartimos</h2>
        <p>
          Solo con proveedores que nos ayudan a operar (alojamiento web, correo, analítica), que tratan los datos por
          cuenta nuestra, o cuando lo exija la ley.
        </p>
      </section>

      <section>
        <h2>6. Cuánto tiempo los guardamos</h2>
        <p>Mientras sean necesarios para la finalidad por la que los recogimos o mientras la ley lo exija.</p>
      </section>

      <section>
        <h2>7. Tus derechos</h2>
        <p>
          Puedes conocer, actualizar, rectificar y pedir que eliminemos tus datos, así como revocar tu autorización.
          Escríbenos a <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> y te responderemos en los plazos de ley.
        </p>
      </section>

      <section>
        <h2>8. Cambios</h2>
        <p>Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha.</p>
      </section>
    </LegalPage>
  )
}
