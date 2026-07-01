"use client"
import { useScrollReveal } from "@/hooks/useScrollReveal"

export default function About() {
  const ref = useScrollReveal()

  return (
    <section className="bg-white py-20 md:py-28 px-6">
      <div ref={ref} className="reveal max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Heading — left column on desktop */}
          <div>
            <p className="font-sans text-[11px] md:text-xs tracking-[0.4em] uppercase text-blue mb-5 flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-blue/50" />
              Bienvenido
            </p>
            <h2
              className="font-serif text-ink leading-[1.02]"
              style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)", letterSpacing: "-0.01em" }}
            >
              Donde el café y la repostería son protagonistas
            </h2>
          </div>

          {/* Body + byline — right column on desktop */}
          <div>
            <p className="font-sans text-slate text-lg leading-relaxed mb-6">
              En Zielo creemos que un buen café merece tiempo y atención. Trabajamos con
              granos de especialidad, preparados con cuidado para que cada taza cuente.
            </p>
            <p className="font-sans text-slate text-lg leading-relaxed">
              Nuestra repostería es casera, elaborada cada día con ingredientes de
              calidad. Un espacio donde sentirte bienvenido, con o sin compañía,
              y también con tu mascota.
            </p>
            <p className="font-sans text-xs text-slate tracking-[0.2em] uppercase mt-8 pt-6 border-t border-sky">
              Café de especialidad · Repostería casera · Pet friendly
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
