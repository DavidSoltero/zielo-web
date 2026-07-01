"use client"
import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import heroImg from "@assets/photos/latte-art-zielo.webp"

gsap.registerPlugin(ScrollTrigger)

/**
 * Hero editorial azul/blanco luminoso.
 * Tipografía protagonista sobre fondo claro + imagen controlada integrada
 * con un bloque de acento azul Zielo desplazado (no una tarjeta pegada).
 */
export default function EditorialHero() {
  const rootRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    const ctx = gsap.context(() => {
      const items = textRef.current?.querySelectorAll("[data-hero]")
      if (items && items.length) {
        gsap.from(items, {
          y: 26, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.11, delay: 0.1,
        })
      }
      gsap.from(cardRef.current, {
        y: 36, opacity: 0, scale: 0.97, duration: 1.2, ease: "power3.out", delay: 0.25,
      })
      gsap.to(cardRef.current, {
        yPercent: -6, ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      id="inicio"
      className="relative min-h-[92vh] w-full overflow-hidden bg-sky-pale"
    >
      {/* Halo azul sutil (luminosidad, aire) */}
      <div
        aria-hidden
        className="absolute -top-40 -right-24 w-[560px] h-[560px] rounded-full blur-3xl opacity-70 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(197,223,250,0.95), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-32 w-[520px] h-[520px] rounded-full blur-3xl opacity-50 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(234,243,253,0.9), transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-6 pt-28 pb-16 md:pt-32 md:pb-20 min-h-[92vh] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Columna tipográfica */}
        <div ref={textRef} className="max-w-xl">
          <p data-hero className="font-sans text-[11px] md:text-xs tracking-[0.4em] uppercase text-blue mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-blue/50" />
            Azuqueca de Henares
          </p>
          <h1
            data-hero
            className="font-serif text-ink leading-[0.92] mb-6"
            style={{ fontSize: "clamp(3rem, 7.5vw, 5.75rem)", letterSpacing: "-0.015em" }}
          >
            Un rincón<br />de cielo
          </h1>
          <p data-hero className="font-sans text-slate text-lg md:text-xl font-light leading-relaxed mb-9 max-w-md">
            Café de especialidad y repostería casera en un espacio cálido,
            cercano y pet friendly.
          </p>
          <div data-hero className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/carta"
              className="bg-blue text-white px-8 py-4 font-sans text-xs font-medium tracking-widest uppercase hover:bg-blue-deep transition-colors duration-300 text-center"
            >
              Ver carta
            </Link>
            <Link
              href="#ubicacion"
              className="border border-blue/30 text-blue px-8 py-4 font-sans text-xs font-medium tracking-widest uppercase hover:bg-blue/5 transition-colors duration-300 text-center"
            >
              Cómo llegar
            </Link>
          </div>
        </div>

        {/* Columna imagen: integrada con bloque de acento azul desplazado */}
        <div className="relative flex justify-center lg:justify-end">
          <div ref={cardRef} className="relative w-full max-w-sm">
            {/* Bloque azul Zielo desplazado (integra la imagen, no la pega) */}
            <div
              aria-hidden
              className="absolute -bottom-5 -right-5 w-full h-full rounded-[26px]"
              style={{ background: "linear-gradient(150deg, #3578B3 0%, #1A4A7A 100%)" }}
            />
            {/* Imagen controlada */}
            <div
              className="relative aspect-[4/5] rounded-[26px] overflow-hidden"
              style={{ boxShadow: "0 34px 64px -28px rgba(26,74,122,0.5)" }}
            >
              <Image
                src={heroImg}
                alt="Latte art y cookie de chocolate blanco en Zielo"
                fill
                priority
                placeholder="blur"
                sizes="(max-width: 1024px) 88vw, 400px"
                className="object-cover object-center"
              />
              <div className="absolute left-4 bottom-4">
                <span className="inline-block rounded-full bg-white/90 backdrop-blur-sm px-4 py-2 font-sans text-[10px] tracking-[0.25em] uppercase text-ink">
                  Specialty coffee
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
