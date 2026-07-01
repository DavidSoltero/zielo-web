"use client"
import Image, { type StaticImageData } from "next/image"
import { useScrollReveal } from "@/hooks/useScrollReveal"
import SectionHeader from "@/components/ui/SectionHeader"
import portafiltro from "@assets/photos/portafiltro-cafe.jpeg"
import cookieLotus from "@assets/photos/cookie-lotus.jpeg"
import pancakes from "@assets/photos/pancakes-chocolate.jpeg"
import interior from "@assets/hero/interior-zielo.webp"

interface Shot {
  src: StaticImageData
  alt: string
  caption: string
  pos?: string
}

// 4 imágenes claramente distintas entre sí (sin la pareja duplicada bakery/pancakes)
const feature: Shot = {
  src: interior,
  alt: "Interior de Zielo Specialty Coffee & Bakery",
  caption: "Nuestro espacio",
  pos: "object-[50%_42%]",
}

const row: Shot[] = [
  { src: portafiltro, alt: "Extracción de café de especialidad en Zielo", caption: "Café de especialidad" },
  { src: cookieLotus, alt: "Cookie de Lotus en Zielo", caption: "Cookies del día" },
  { src: pancakes, alt: "Pancakes con chocolate en Zielo", caption: "Repostería artesanal" },
]

const all: Shot[] = [feature, ...row]

/* Desktop: caption al hover + mini zoom */
function TileHover({ shot, aspect, sizes }: { shot: Shot; aspect: string; sizes: string }) {
  return (
    <figure
      data-reveal
      className={`reveal group relative overflow-hidden rounded-2xl ${aspect}`}
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        placeholder="blur"
        sizes={sizes}
        className={`object-cover ${shot.pos ?? "object-center"} transition-transform duration-[900ms] group-hover:scale-[1.04]`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <figcaption className="absolute left-5 bottom-5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
        <span className="font-sans text-[11px] tracking-[0.28em] uppercase text-white">
          {shot.caption}
        </span>
      </figcaption>
    </figure>
  )
}

/* Mobile: caption SIEMPRE visible en banda oscura (contraste garantizado) */
function TileStatic({ shot }: { shot: Shot }) {
  return (
    <figure
      data-reveal
      className="reveal relative overflow-hidden rounded-xl aspect-square"
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        placeholder="blur"
        sizes="50vw"
        className={`object-cover ${shot.pos ?? "object-center"}`}
      />
      {/* Banda inferior semitransparente: el texto nunca cae sobre zonas claras */}
      <figcaption className="absolute inset-x-0 bottom-0 bg-ink/55 backdrop-blur-sm px-3 py-2">
        <span className="block font-sans text-[10px] font-medium tracking-[0.1em] uppercase text-white leading-tight">
          {shot.caption}
        </span>
      </figcaption>
    </figure>
  )
}

export default function Gallery() {
  const ref = useScrollReveal(true)

  return (
    <section id="galeria" className="bg-sky-pale py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Galería"
          title="Un vistazo a Zielo"
          intro="Café bien hecho, repostería casera y un espacio para disfrutar."
        />

        <div ref={ref}>
          {/* Desktop/tablet: imagen destacada + fila de tres */}
          <div className="mt-12 md:mt-16 space-y-4 md:space-y-5 hidden sm:block">
            <TileHover
              shot={feature}
              aspect="aspect-[16/9]"
              sizes="(max-width: 1024px) 100vw, 1100px"
            />
            <div className="grid grid-cols-3 gap-4 md:gap-5">
              {row.map((shot) => (
                <TileHover
                  key={shot.caption}
                  shot={shot}
                  aspect="aspect-[4/5]"
                  sizes="33vw"
                />
              ))}
            </div>
          </div>

          {/* Mobile: grid 2x2 compacto */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:hidden">
            {all.map((shot) => (
              <TileStatic key={shot.caption} shot={shot} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
