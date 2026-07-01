"use client"
import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Link from "next/link"
import AtmosphericBg from "./AtmosphericBg"
import CloudField from "./CloudField"
import SteamWisps from "./SteamWisps"
import CoffeeObject from "./CoffeeObject"
import CookieObject from "./CookieObject"

gsap.registerPlugin(ScrollTrigger)

export default function CinematicOpening() {
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Background layers
  const bgInkRef      = useRef<HTMLDivElement>(null)
  const bgBlueDeepRef = useRef<HTMLDivElement>(null)
  const bgBlueRef     = useRef<HTMLDivElement>(null)
  const bgSkyRef      = useRef<HTMLDivElement>(null)

  // Cloud layers
  const cloud1Ref = useRef<HTMLDivElement>(null)
  const cloud2Ref = useRef<HTMLDivElement>(null)
  const cloud3Ref = useRef<HTMLDivElement>(null)
  const cloud4Ref = useRef<HTMLDivElement>(null)

  // Objects — outer wrapper (posición) + inner ref (en CoffeeObject/CookieObject)
  const coffeeWrapRef  = useRef<HTMLDivElement>(null)
  const coffeeInnerRef = useRef<HTMLDivElement>(null)
  const cookieWrapRef  = useRef<HTMLDivElement>(null)
  const cookieInnerRef = useRef<HTMLDivElement>(null)
  const steamWrapRef   = useRef<HTMLDivElement>(null)

  // Text layers
  const scene1Ref   = useRef<HTMLDivElement>(null)
  const scene2Ref   = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const overlayRef  = useRef<HTMLDivElement>(null)

  // ── Header: ocultarlo hasta el momento de revelación ─────────────
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header")
    if (!header) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    gsap.set(header, { opacity: 0, pointerEvents: "none" })

    return () => {
      gsap.set(header, { opacity: 1, pointerEvents: "" })
    }
  }, [])

  // ── Timeline principal ────────────────────────────────────────────
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reduced) {
      // Estado final estático: sky visible, objetos ocultos, headline visible
      gsap.set(bgSkyRef.current,      { opacity: 1 })
      gsap.set(bgInkRef.current,      { opacity: 0 })
      gsap.set(bgBlueDeepRef.current, { opacity: 0 })
      gsap.set(bgBlueRef.current,     { opacity: 0 })
      gsap.set(coffeeWrapRef.current, { opacity: 0 })
      gsap.set(cookieWrapRef.current, { opacity: 0 })
      gsap.set(headlineRef.current,   { opacity: 1, y: 0 })
      const header = document.querySelector<HTMLElement>("header")
      if (header) gsap.set(header, { opacity: 1, pointerEvents: "" })
      return
    }

    const ctx = gsap.context(() => {
      // ── Estados iniciales ────────────────────────────────────────
      gsap.set(bgBlueDeepRef.current, { opacity: 0 })
      gsap.set(bgBlueRef.current,     { opacity: 0 })
      gsap.set(bgSkyRef.current,      { opacity: 0 })
      gsap.set(cloud1Ref.current,     { opacity: 0 })
      gsap.set(cloud2Ref.current,     { opacity: 0 })
      gsap.set(cloud3Ref.current,     { opacity: 0 })
      gsap.set(cloud4Ref.current,     { opacity: 0 })
      gsap.set(steamWrapRef.current,  { opacity: 0 })
      gsap.set(scene1Ref.current,     { y: 28, opacity: 0 })
      gsap.set(scene2Ref.current,     { y: 28, opacity: 0 })
      gsap.set(headlineRef.current,   { y: 40, opacity: 0 })
      gsap.set(overlayRef.current,    { opacity: 0 })

      // Los objetos empiezan invisibles; matchMedia establece su posición
      gsap.set(coffeeWrapRef.current, { opacity: 0 })
      gsap.set(coffeeInnerRef.current, { y: 90, scale: 0.5, opacity: 0 })
      gsap.set(cookieWrapRef.current, { opacity: 0 })
      gsap.set(cookieInnerRef.current, { x: 80, opacity: 0 })

      // ── Posicionamiento responsive via matchMedia ─────────────────
      const mm = gsap.matchMedia()

      mm.add("(min-width: 768px)", () => {
        // Desktop: composición diagonal
        gsap.set(coffeeWrapRef.current, {
          position: "absolute",
          left: "6%",
          top: "50%",
          yPercent: -55,
          xPercent: 0,
          opacity: 0,
        })
        gsap.set(cookieWrapRef.current, {
          position: "absolute",
          right: "4%",
          left: "auto",
          top: "60%",
          yPercent: -50,
          xPercent: 0,
          opacity: 0,
        })
      })

      mm.add("(max-width: 767px)", () => {
        // Mobile: café centrado arriba, cookie derecha abajo
        gsap.set(coffeeWrapRef.current, {
          position: "absolute",
          left: "50%",
          xPercent: -50,
          top: "32%",
          yPercent: -50,
          opacity: 0,
        })
        gsap.set(cookieWrapRef.current, {
          position: "absolute",
          right: "2%",
          left: "auto",
          top: "66%",
          yPercent: -50,
          xPercent: 0,
          opacity: 0,
        })
      })

      // ── Timeline cinemático principal ─────────────────────────────
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      })

      // ── Scene 0→1: El café emerge del vacío (0 – 0.28) ──────────
      tl
        .to(coffeeWrapRef.current,  { opacity: 1, duration: 0.01 }, 0)
        .to(coffeeInnerRef.current, {
          y: 0, scale: 1, opacity: 1,
          duration: 0.28, ease: "power2.out",
        }, 0)
        .to(cloud1Ref.current,      { opacity: 1, duration: 0.28 }, 0.04)
        .to(bgBlueDeepRef.current,  { opacity: 1, duration: 0.22 }, 0.08)
        .to(bgInkRef.current,       { opacity: 0, duration: 0.22 }, 0.12)

      // ── Scene 1→2: Cookie + atmósfera (0.28 – 0.52) ──────────────
        .to(cookieWrapRef.current,  { opacity: 1, duration: 0.01 }, 0.28)
        .to(cookieInnerRef.current, {
          x: 0, opacity: 1,
          duration: 0.22, ease: "power2.out",
        }, 0.28)
        .to(cloud2Ref.current,      { opacity: 1, duration: 0.18 }, 0.30)
        .to(steamWrapRef.current,   { opacity: 1, duration: 0.14 }, 0.32)
        .to(scene1Ref.current,      { y: 0, opacity: 1, duration: 0.14 }, 0.34)
        .to(bgBlueRef.current,      { opacity: 1, duration: 0.20 }, 0.36)
        .to(bgBlueDeepRef.current,  { opacity: 0, duration: 0.20 }, 0.40)
        .to(scene1Ref.current,      { y: -28, opacity: 0, duration: 0.10 }, 0.46)

      // ── Scene 2→3: El cielo se abre (0.52 – 0.72) ────────────────
        .to(cloud3Ref.current,      { opacity: 1, duration: 0.16 }, 0.52)
        .to(cloud4Ref.current,      { opacity: 1, duration: 0.20 }, 0.54)
        .to(scene2Ref.current,      { y: 0, opacity: 1, duration: 0.13 }, 0.55)
        .to(bgSkyRef.current,       { opacity: 1, duration: 0.22 }, 0.56)
        .to(bgBlueRef.current,      { opacity: 0, duration: 0.22 }, 0.60)
        // Café crece ligeramente al llegar a la luz
        .to(coffeeInnerRef.current, { scale: 1.05, duration: 0.18 }, 0.58)
        .to(scene2Ref.current,      { y: -28, opacity: 0, duration: 0.10 }, 0.66)

      // ── Scene 3: Revelación (0.70 – 0.90) ────────────────────────
        // Objetos ascienden y desaparecen
        .to(coffeeInnerRef.current, { y: -36, opacity: 0, scale: 1.12, duration: 0.18 }, 0.68)
        .to(cookieInnerRef.current, { y: -24, opacity: 0, duration: 0.16 }, 0.70)
        .to(steamWrapRef.current,   { opacity: 0, duration: 0.10 }, 0.68)
        // Titular aparece
        .to(headlineRef.current,    { y: 0, opacity: 1, duration: 0.22, ease: "power2.out" }, 0.74)
        // Header aparece (forzado en el DOM, fuera del contexto gsap para evitar revert)
        .call(() => {
          const header = document.querySelector<HTMLElement>("header")
          if (header) gsap.to(header, { opacity: 1, pointerEvents: "auto", duration: 0.16 })
        }, undefined, 0.82)

      // ── Transición final blanca (0.90 – 1.00) ────────────────────
        .to(overlayRef.current,     { opacity: 1, duration: 0.16, ease: "power1.in" }, 0.89)

      // ── Parallax de nubes continuo ────────────────────────────────
      tl.to(cloud1Ref.current, { yPercent: -8,  duration: 1 }, 0)
      tl.to(cloud2Ref.current, { yPercent: -16, duration: 1 }, 0)
      tl.to(cloud3Ref.current, { yPercent: -26, duration: 1 }, 0)
      tl.to(cloud4Ref.current, { yPercent: -38, duration: 1 }, 0)
    })

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={wrapperRef}
      id="inicio"
      className="cinematic-scroll-wrapper"
      style={{ position: "relative" }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {/* ── Fondos + noise + vignette ────────────────────────── */}
        <AtmosphericBg
          bgInkRef={bgInkRef}
          bgBlueDeepRef={bgBlueDeepRef}
          bgBlueRef={bgBlueRef}
          bgSkyRef={bgSkyRef}
        />

        {/* ── Nubes en 4 capas ─────────────────────────────────── */}
        <CloudField
          cloud1Ref={cloud1Ref}
          cloud2Ref={cloud2Ref}
          cloud3Ref={cloud3Ref}
          cloud4Ref={cloud4Ref}
        />

        {/* ── Café protagonista ────────────────────────────────── */}
        <div ref={coffeeWrapRef} style={{ zIndex: 10 }}>
          {/* Vapor: posicionado sobre el centro-top de la imagen */}
          <div style={{ position: "relative", display: "inline-block" }}>
            <div
              ref={steamWrapRef}
              style={{
                position: "absolute",
                top: "12%",
                left: "50%",
                transform: "translateX(-50%) translateY(-100%)",
                zIndex: 12,
              }}
            >
              <SteamWisps />
            </div>
            <CoffeeObject ref={coffeeInnerRef} />
          </div>
        </div>

        {/* ── Cookie secundaria ────────────────────────────────── */}
        <div ref={cookieWrapRef} style={{ zIndex: 10 }}>
          <CookieObject ref={cookieInnerRef} />
        </div>

        {/* ── Texto escena 1 ───────────────────────────────────── */}
        <div
          ref={scene1Ref}
          className="absolute bottom-24 left-0 right-0 text-center pointer-events-none"
          style={{ zIndex: 20 }}
        >
          <p className="font-sans text-[11px] tracking-[0.55em] uppercase text-white/75">
            Specialty Coffee
          </p>
        </div>

        {/* ── Texto escena 2 ───────────────────────────────────── */}
        <div
          ref={scene2Ref}
          className="absolute bottom-24 left-0 right-0 text-center pointer-events-none"
          style={{ zIndex: 20 }}
        >
          <p className="font-sans text-[11px] tracking-[0.55em] uppercase text-white/75">
            Repostería artesanal
          </p>
        </div>

        {/* ── Escena final: titular + CTAs ─────────────────────── */}
        <div
          ref={headlineRef}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          style={{ zIndex: 20 }}
        >
          <p className="font-sans text-[10px] md:text-xs tracking-[0.5em] uppercase text-blue mb-5 md:mb-7">
            Azuqueca de Henares
          </p>
          <h1
            className="font-serif text-ink leading-none mb-4"
            style={{ fontSize: "clamp(2.6rem, 8vw, 5.5rem)" }}
          >
            Un rincón de cielo
          </h1>
          <p className="font-sans text-slate text-lg md:text-xl font-light tracking-wide mb-9 md:mb-12">
            Specialty Coffee & Bakery
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#ubicacion"
              className="bg-blue text-white px-8 py-4 font-sans text-xs font-medium tracking-widest uppercase hover:bg-blue-mid transition-colors duration-300 text-center"
            >
              Cómo llegar
            </Link>
            <Link
              href="/carta"
              className="border border-blue text-blue px-8 py-4 font-sans text-xs font-medium tracking-widest uppercase hover:bg-blue/5 transition-colors duration-300 text-center"
            >
              Ver carta
            </Link>
          </div>
        </div>

        {/* ── Overlay de transición (blanco) ───────────────────── */}
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-white pointer-events-none"
          style={{ zIndex: 30 }}
        />
      </div>
    </div>
  )
}
