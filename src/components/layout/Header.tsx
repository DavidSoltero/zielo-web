"use client"
import { useState, useEffect } from "react"
import Link from "next/link"

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Experiencia", href: "/#experiencia" },
  { label: "Carta", href: "/carta" },
  { label: "Galería", href: "/#galeria" },
  { label: "Ubicación", href: "/#ubicacion" },
  { label: "Instagram", href: "/#instagram" },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-sky"
            : "bg-sky-pale/70 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl tracking-wide text-ink">
            Zielo
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-xs tracking-widest uppercase text-slate hover:text-blue transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="md:hidden relative z-50 flex flex-col justify-center items-center gap-1.5 w-11 h-11 text-ink"
          >
            <span
              className={`block w-5 h-px bg-current transition-all duration-300 origin-center ${
                menuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-px bg-current transition-all duration-200 ${
                menuOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-px bg-current transition-all duration-300 origin-center ${
                menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Panel móvil — overlay sólido, sibling del header para no heredar backdrop-blur */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`fixed top-16 left-0 right-0 bottom-0 z-40 bg-sky-pale md:hidden transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col px-8 pt-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-sm tracking-widest uppercase text-ink hover:text-blue transition-colors py-5 border-b border-sky last:border-0"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  )
}
