"use client"
import Image from "next/image"
import { useScrollReveal } from "@/hooks/useScrollReveal"
import SectionHeader from "@/components/ui/SectionHeader"
import fachadaImg from "@assets/photos/fachada-zielo.jpeg"

const hours = [
  { day: "Lunes a viernes", value: "8:00 – 18:30" },
  { day: "Sábado", value: "9:00 – 13:00" },
  { day: "Domingo", value: "Cerrado" },
]

const MAPS_EMBED =
  "https://maps.google.com/maps?q=Calle+Francia,2A,19200+Azuqueca+de+Henares&output=embed"
const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=Calle+Francia+2A+19200+Azuqueca+de+Henares"

export default function Location() {
  const ref = useScrollReveal()

  return (
    <section id="ubicacion" className="bg-white py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          align="center"
          eyebrow="Encuéntranos"
          title="Horarios y ubicación"
          className="mb-14 md:mb-16"
        />

        <div ref={ref} className="reveal grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Panel de información */}
          <div className="space-y-10">
            {/* Horario */}
            <div>
              <p className="font-sans text-xs tracking-[0.35em] uppercase text-blue mb-5">
                Horario
              </p>
              <div>
                {hours.map(({ day, value }) => (
                  <div
                    key={day}
                    className="flex justify-between items-center py-3.5 border-b border-sky last:border-0"
                  >
                    <span className="font-sans text-sm text-ink">{day}</span>
                    <span
                      className={`font-sans text-sm font-medium ${
                        value === "Cerrado"
                          ? "text-slate italic font-normal"
                          : "text-blue-mid"
                      }`}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dirección + contacto */}
            <div>
              <p className="font-sans text-xs tracking-[0.35em] uppercase text-blue mb-5">
                Dirección
              </p>
              <div className="mb-5">
                <p className="font-sans text-sm font-medium text-ink">Calle Francia, 2A</p>
                <p className="font-sans text-sm text-slate mt-0.5">
                  19200 Azuqueca de Henares, Guadalajara
                </p>
              </div>
              <div className="flex items-center justify-between flex-wrap gap-3">
                <a
                  href="tel:+34636129295"
                  className="font-sans text-sm text-blue hover:text-blue-mid transition-colors"
                >
                  +34 636 12 92 95
                </a>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-blue/40 text-blue text-xs font-sans font-medium tracking-widest uppercase px-5 py-2.5 rounded-full hover:bg-blue hover:text-white hover:border-blue transition-colors duration-300"
                >
                  <svg
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                  Google Maps
                </a>
              </div>
            </div>

            {/* Mapa — oculto en móvil */}
            <iframe
              src={MAPS_EMBED}
              width="100%"
              height="220"
              loading="lazy"
              className="hidden md:block w-full h-56 rounded-2xl border-0"
              title="Ubicación de Zielo en Google Maps"
            />
          </div>

          {/* Foto fachada — oculta en móvil */}
          <div className="hidden lg:block relative h-[460px] md:h-[540px] overflow-hidden rounded-2xl shadow-sm">
            <Image
              src={fachadaImg}
              alt="Fachada de Zielo Specialty Coffee & Bakery en Azuqueca de Henares"
              fill
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
