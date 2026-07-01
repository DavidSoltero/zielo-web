"use client"
import Image from "next/image"
import { useScrollReveal } from "@/hooks/useScrollReveal"
import SectionHeader from "@/components/ui/SectionHeader"
import portafiltroImg from "@assets/photos/portafiltro-cafe.jpeg"
import rollosImg from "@assets/photos/rollos-pistacho.jpeg"
import mesaImg from "@assets/photos/cafe-mesa-madera.jpeg"

const blocks = [
  {
    image: portafiltroImg,
    alt: "Extracción de café de especialidad en Zielo",
    tag: "Café",
    title: "Café de especialidad",
    text: "Granos seleccionados, extracción cuidada y baristas apasionados. Cada taza tiene su historia.",
  },
  {
    image: rollosImg,
    alt: "Repostería casera en Zielo",
    tag: "Bakery",
    title: "Repostería casera",
    text: "Elaborada cada día con ingredientes de calidad. Rollos de canela, croissants, cookies y mucho más.",
  },
  {
    image: mesaImg,
    alt: "Espacio acogedor y pet friendly en Zielo",
    tag: "Espacio",
    title: "Un espacio para quedarse",
    text: "Un lugar pensado para que te sientas como en casa. Pet friendly y siempre con la temperatura perfecta.",
  },
]

export default function ExperienceZielo() {
  const ref = useScrollReveal(true)

  return (
    <section id="experiencia" className="bg-sky-pale py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Qué encontrarás"
          title="La experiencia Zielo"
          intro="Café de especialidad, repostería casera y un espacio pensado para quedarse."
        />

        <div ref={ref} className="mt-14 md:mt-24 space-y-16 md:space-y-28">
          {blocks.map((b, i) => {
            const reversed = i % 2 === 1
            return (
              <div
                data-reveal
                key={b.tag}
                className="reveal grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
              >
                {/* Imagen grande y decisiva */}
                <div
                  className={`group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_36px_70px_-34px_rgba(13,31,51,0.45)] ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={b.image}
                    alt={b.alt}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Texto */}
                <div className={reversed ? "lg:order-1" : ""}>
                  <p className="font-sans text-xs tracking-[0.3em] uppercase text-blue mb-4">
                    {b.tag}
                  </p>
                  <h3
                    className="font-serif text-3xl md:text-4xl text-ink leading-tight mb-5"
                    style={{ letterSpacing: "-0.01em" }}
                  >
                    {b.title}
                  </h3>
                  <p className="font-sans text-slate text-lg font-light leading-relaxed max-w-md">
                    {b.text}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
