"use client"

import { useEffect } from "react"
import { sendGAEvent } from "@next/third-parties/google"

/**
 * Mide como conversión cualquier clic en un enlace de WhatsApp (wa.me),
 * esté donde esté en el sitio: header, hero, botón flotante, páginas de servicio…
 * Evento GA4: `whatsapp_click` (marcado como evento clave en la propiedad DinoGrowth).
 */
export function ConversionTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href*="wa.me"]')
      if (!link) return

      // Dónde estaba el botón: id de la sección (hero, contacto…), header/footer, o el botón flotante.
      const container = link.closest("section[id], header, footer")
      sendGAEvent("event", "whatsapp_click", {
        link_url: (link as HTMLAnchorElement).href,
        link_location: container?.id || container?.tagName.toLowerCase() || "floating",
        page_path: window.location.pathname,
      })
    }

    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])

  return null
}
