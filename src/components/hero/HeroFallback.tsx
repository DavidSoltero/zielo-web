"use client"
import Image from "next/image"
import Link from "next/link"
import coffee from "@assets/scroll/hero-coffee-object.png"

/**
 * Estado estático del hero: reduced-motion o frames no disponibles.
 * No depende de la secuencia de frames — usa un asset garantizado.
 * Visualmente intencional, no un placeholder vacío.
 */
export default function HeroFallback() {
  return (
    <section
      id="inicio"
      className="relative h-screen overflow-hidden flex flex-col items-center justify-center px-6 text-center"
    >
      {/* Fondo cuidado */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 42%, #15355d 0%, #0c1f38 52%, #060f1d 100%)",
        }}
      />

      {/* Café */}
      <div className="relative z-10 w-[min(80vw,520px)] mb-6">
        <Image
          src={coffee}
          alt="Café de especialidad Zielo"
          priority
          sizes="(max-width: 768px) 80vw, 520px"
          className="w-full h-auto"
          style={{ filter: "drop-shadow(0 30px 60px rgba(6,15,29,0.6))" }}
        />
      </div>

      {/* Texto */}
      <div className="relative z-10 flex flex-col items-center">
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
    </section>
  )
}
