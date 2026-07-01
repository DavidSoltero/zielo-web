import Image from "next/image"
import Link from "next/link"
import heroImg from "@assets/hero/interior-zielo.webp"

export default function Hero() {
  return (
    <section
      id="inicio"
      className="bg-sky-pale min-h-screen flex items-center px-6 pt-20 pb-10 lg:pt-24 lg:pb-16"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
        {/* Texto */}
        <div className="order-1">
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-blue mb-6">
            Azuqueca de Henares
          </p>
          <h1 className="font-serif [font-size:clamp(4.5rem,10vw,6rem)] text-ink mb-4 leading-none">
            Zielo
          </h1>
          <p className="font-serif text-xl md:text-2xl text-slate font-light tracking-wide mb-6">
            Specialty Coffee & Bakery
          </p>
          <p className="font-sans text-base text-slate mb-10 max-w-sm leading-relaxed">
            Café de especialidad, repostería casera y un espacio cálido para
            disfrutar en Azuqueca de Henares.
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

        {/* Imagen editorial */}
        <div className="order-2 relative h-[260px] md:h-[460px] lg:h-[560px] rounded-3xl overflow-hidden shadow-xl">
          <Image
            src={heroImg}
            alt="Vitrina de Zielo Specialty Coffee & Bakery"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </div>
    </section>
  )
}
