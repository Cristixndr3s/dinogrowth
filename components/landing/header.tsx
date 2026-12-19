"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect, useRef } from "react"
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { NAV_LINKS, NAV_SERVICES, waLink } from "@/lib/site"

const WA_URL = waLink("Hola, quiero cotizar un proyecto.")

/**
 * Encabezado. `overlay` = va encima del panel de cielo (letra blanca hasta que se hace scroll).
 */
export function Header({ overlay = false }: { overlay?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)
  const dropdownRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [isMobileMenuOpen])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setIsServicesOpen(false)
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const closeMenu = () => {
    setIsMobileMenuOpen(false)
    setIsMobileServicesOpen(false)
  }

  const solid = isScrolled || isMobileMenuOpen || !overlay
  const light = !solid // letra blanca sobre el cielo
  const linkCls = `eyebrow transition-colors duration-200 ${light ? "text-white/85 hover:text-white" : "text-ink/70 hover:text-ink"}`

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid ? "bg-white/85 backdrop-blur-xl border-b border-border py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <nav className="flex items-center justify-between">
            <Link href="/" className={`relative z-50 text-xl font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>
              <span className={light ? "text-white" : "text-primary"}>dino</span>growth
            </Link>

            <ul className="hidden md:flex items-center gap-9">
              <li ref={dropdownRef} className="relative">
                <button onClick={() => setIsServicesOpen((v) => !v)} className={`${linkCls} flex items-center gap-1`}>
                  Servicios
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-1/2 top-full mt-4 w-60 -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-[0_20px_60px_-20px_rgba(11,11,12,0.25)]"
                    >
                      {NAV_SERVICES.map((s) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          onClick={() => setIsServicesOpen(false)}
                          className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm text-ink/80 hover:bg-card hover:text-ink"
                        >
                          {s.label}
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-40" />
                        </Link>
                      ))}
                      <Link
                        href="/#servicios"
                        onClick={() => setIsServicesOpen(false)}
                        className="eyebrow mt-1 block rounded-xl px-4 py-2.5 text-muted-foreground hover:bg-card"
                      >
                        Ver todos
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>

            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-lime hidden md:inline-flex !py-2.5 !pl-5 !pr-2">
              Cotizar proyecto
              <span className="btn-dot"><ArrowUpRight className="h-3.5 w-3.5" /></span>
            </a>

            <button
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className={`relative z-50 grid h-10 w-10 place-items-center md:hidden ${light ? "text-white" : "text-ink"}`}
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-white md:hidden"
          >
            <div className="flex flex-1 flex-col justify-center gap-1 px-6 pb-10 pt-24">
              <div className="border-b border-border py-4">
                <button
                  onClick={() => setIsMobileServicesOpen((v) => !v)}
                  className="flex w-full items-center justify-between text-3xl font-semibold tracking-tight text-ink"
                >
                  Servicios
                  <ChevronDown className={`h-5 w-5 text-ink/50 transition-transform ${isMobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {isMobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-2 gap-2 pt-4">
                        {NAV_SERVICES.map((s) => (
                          <Link key={s.href} href={s.href} onClick={closeMenu} className="rounded-xl bg-card px-4 py-3 text-sm text-ink/80">
                            {s.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {NAV_LINKS.map((item) => (
                <div key={item.href} className="border-b border-border py-4">
                  <Link href={item.href} onClick={closeMenu} className="text-3xl font-semibold tracking-tight text-ink">
                    {item.label}
                  </Link>
                </div>
              ))}
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="btn-lime mt-8 w-full !py-4 text-base">
                Cotizar proyecto
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
