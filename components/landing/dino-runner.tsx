import type { ReactNode } from "react"

/**
 * Envuelve un botón y pone encima la silueta del Dino corriendo de lado a lado
 * por el borde superior, moviendo las patas (8 cuadros), con salto y vuelta. Solo CSS; se queda quieto
 * si la persona pidió menos movimiento.
 */
export function DinoRunner({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex">
      <span aria-hidden="true" className="dino-track pointer-events-none absolute inset-x-3 bottom-full h-7">
        <span className="dino-runner absolute bottom-0 block h-7 w-7">
          <span className="dino-walk block h-full w-full" />
        </span>
      </span>
      {children}
    </span>
  )
}
