"use client"
import Link from "next/link"

interface HeroOverlayProps {
  eyebrowRef: React.Ref<HTMLDivElement>
  cardRef: React.Ref<HTMLDivElement>
  headlineRef: React.Ref<HTMLDivElement>
}

/**
 * Capa de textos HTML sobre el canvas (híbrido). El hero controla la aparición
 * de cada bloque vía GSAP según el progreso de scroll.
 */
export default function HeroOverlay({ eyebrowRef, cardRef, headlineRef }: HeroOverlayProps) {
  return (
    <>
      {/* Eyebrow — beat de intro */}
      <div
        ref={eyebrowRef}
        className="absolute inset-x-0 top-[18%] z-20 flex flex-col items-center px-6 text-center pointer-events-none"
      >
        <p className="font-sans text-[10px] md:text-xs tracking-[0.5em] uppercase text-sky-mid mb-3">
          Azuqueca de Henares
        </p>
        <p className="font-sans text-white/80 text-sm md:text-base tracking-[0.35em] uppercase">
          Specialty Coffee
        </p>
      </div>

      {/* Card narrativa — beat de transformación */}
      <div
        ref={cardRef}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 flex justify-center px-6 pointer-events-none"
      >
        <p className="font-serif text-white text-3xl md:text-5xl text-center leading-tight">
          Repostería artesanal
        </p>
      </div>

      {/* Headline final + CTAs — beat de resolución */}
      <div
        ref={headlineRef}
        className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center px-6 pb-16 md:pb-24 text-center"
      >
        <h1
          className="font-serif text-white leading-[0.95] mb-4"
          style={{ fontSize: "clamp(2.6rem, 8vw, 5.5rem)", textWrap: "balance" }}
        >
          Un rincón de cielo
        </h1>
        <p className="font-sans text-white/85 text-base md:text-xl font-light tracking-wide mb-8">
          Specialty Coffee &amp; Bakery
        </p>
        <div className="flex flex-col sm:flex-row gap-4 pointer-events-auto">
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
    </>
  )
}
