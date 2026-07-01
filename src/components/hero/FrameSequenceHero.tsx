"use client"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DESKTOP_FRAMES, MOBILE_FRAMES, type FrameSet } from "./frames.config"
import { useFrameSequence, nearestLoaded, drawFrameCover } from "./useFrameSequence"
import HeroOverlay from "./HeroOverlay"
import HeroFallback from "./HeroFallback"

gsap.registerPlugin(ScrollTrigger)

type Mode = "fallback" | "active"

export default function FrameSequenceHero() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progress = useRef({ frame: 0 })

  // Overlay refs (los anima el hero según el progreso)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)

  const [mode, setMode] = useState<Mode>("fallback")
  const [set, setSet] = useState<FrameSet>(DESKTOP_FRAMES)

  // Decidir modo y set tras montar (evita mismatch de hydration)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isMobile = window.matchMedia("(max-width: 767px)").matches
    setSet(isMobile ? MOBILE_FRAMES : DESKTOP_FRAMES)
    setMode(reduced ? "fallback" : "active")
  }, [])

  const { imagesRef, firstReady, loadedCount, total, failed } = useFrameSequence(
    set,
    mode === "active"
  )

  // Si el primer frame falla, caemos a fallback
  useEffect(() => {
    if (failed) setMode("fallback")
  }, [failed])

  // Dibujo + scrub + overlays (solo en modo activo)
  useEffect(() => {
    if (mode !== "active") return
    const canvas = canvasRef.current
    const wrapper = wrapperRef.current
    if (!canvas || !wrapper) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const draw = () => {
      const idx = Math.max(0, Math.min(set.count - 1, Math.round(progress.current.frame)))
      const img = nearestLoaded(imagesRef.current, idx)
      drawFrameCover(canvas, img, dpr)
    }

    const onResize = () => draw()
    window.addEventListener("resize", onResize)

    const ctx = gsap.context(() => {
      // Scrub de frames
      gsap.to(progress.current, {
        frame: set.count - 1,
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          onUpdate: draw,
        },
      })

      // Overlays: estados iniciales
      gsap.set(eyebrowRef.current, { opacity: 0, y: 20 })
      gsap.set(cardRef.current, { opacity: 0, y: 20 })
      gsap.set(headlineRef.current, { opacity: 0, y: 30 })

      // Timeline de overlays atada al mismo scroll (rangos de progreso)
      const otl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      })
      otl
        .to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.12 }, 0.03)
        .to(eyebrowRef.current, { opacity: 0, y: -20, duration: 0.1 }, 0.22)
        .to(cardRef.current, { opacity: 1, y: 0, duration: 0.12 }, 0.34)
        .to(cardRef.current, { opacity: 0, y: -20, duration: 0.1 }, 0.58)
        .to(headlineRef.current, { opacity: 1, y: 0, duration: 0.15 }, 0.8)
    }, wrapperRef)

    draw() // pintado inicial

    return () => {
      window.removeEventListener("resize", onResize)
      ctx.revert()
    }
  }, [mode, set, imagesRef])

  // Repintar cuando carga el primer frame (o más frames) sin esperar al scroll
  useEffect(() => {
    if (mode !== "active") return
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const idx = Math.max(0, Math.min(set.count - 1, Math.round(progress.current.frame)))
    drawFrameCover(canvas, nearestLoaded(imagesRef.current, idx), dpr)
  }, [firstReady, loadedCount, mode, set, imagesRef])

  if (mode === "fallback") {
    return <HeroFallback />
  }

  const pct = total > 0 ? Math.round((loadedCount / total) * 100) : 0

  return (
    <div ref={wrapperRef} id="inicio" className="frameseq-wrapper relative">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#060f1d]">
        {/* Canvas de la secuencia */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

        {/* Atmósfera CSS encima del canvas (vignette sutil) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 75% 75% at 50% 50%, transparent 55%, rgba(6,15,29,0.55) 100%)",
          }}
        />

        {/* Scrim inferior para legibilidad del headline */}
        <div
          className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(6,15,29,0.85) 0%, rgba(6,15,29,0.4) 45%, transparent 100%)",
          }}
        />

        {/* Indicador de precarga (solo hasta que el primer frame está listo) */}
        {!firstReady && (
          <div className="absolute inset-0 z-30 flex items-center justify-center">
            <p className="font-sans text-white/70 text-xs tracking-[0.3em] uppercase">
              Cargando… {pct}%
            </p>
          </div>
        )}

        {/* Overlays HTML */}
        <HeroOverlay eyebrowRef={eyebrowRef} cardRef={cardRef} headlineRef={headlineRef} />
      </div>
    </div>
  )
}
