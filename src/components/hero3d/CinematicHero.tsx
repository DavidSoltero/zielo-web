"use client"
import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type { HeroScroll } from "./HeroCanvas"

gsap.registerPlugin(ScrollTrigger)

// El Canvas solo se renderiza en cliente (WebGL no funciona en SSR)
const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false })

export default function CinematicHero() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const progress = useRef<HeroScroll>({ value: 0 })

  const [reduced, setReduced] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const reducedMatch = window.matchMedia("(prefers-reduced-motion: reduce)")
    const mobileMatch = window.matchMedia("(max-width: 767px)")

    setReduced(reducedMatch.matches)
    setIsMobile(mobileMatch.matches)
    setMounted(true)

    if (reducedMatch.matches) return

    // GSAP ScrollTrigger controla el progreso 0→1 (Lenis sigue activo de forma global)
    const ctx = gsap.context(() => {
      gsap.to(progress.current, {
        value: 1,
        ease: "none",
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div ref={wrapperRef} id="inicio" className="hero3d-wrapper relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Fondo cuidado: gradiente radial + profundidad (no azul plano) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 42%, #15355d 0%, #0c1f38 52%, #060f1d 100%)",
          }}
        />

        {/* Escena 3D */}
        {mounted && (
          <HeroCanvas progress={progress} reduced={reduced} isMobile={isMobile} />
        )}

        {/* Scrim inferior para legibilidad del texto sobre la escena */}
        <div
          className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(6,15,29,0.9) 0%, rgba(6,15,29,0.5) 40%, transparent 100%)",
          }}
        />

        {/* Overlay HTML: titular + CTAs */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-6 pb-16 md:pb-24 text-center">
          <p className="font-sans text-[10px] md:text-xs tracking-[0.5em] uppercase text-sky-mid mb-4">
            Azuqueca de Henares
          </p>
          <h1
            className="font-serif text-white leading-[0.95] mb-4"
            style={{ fontSize: "clamp(2.6rem, 8vw, 5.5rem)", textWrap: "balance" }}
          >
            Un rincón de cielo
          </h1>
          <p className="font-sans text-white/85 text-base md:text-xl font-light tracking-wide mb-8">
            Specialty Coffee &amp; Bakery
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#ubicacion"
              className="bg-white text-ink px-8 py-4 font-sans text-xs font-medium tracking-widest uppercase hover:bg-sky-pale transition-colors duration-300"
            >
              Cómo llegar
            </Link>
            <Link
              href="/carta"
              className="border border-white/50 text-white px-8 py-4 font-sans text-xs font-medium tracking-widest uppercase hover:bg-white/10 transition-colors duration-300"
            >
              Ver carta
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
