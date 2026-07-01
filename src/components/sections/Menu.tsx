"use client"
import Link from "next/link"
import { useScrollReveal } from "@/hooks/useScrollReveal"
import SectionHeader from "@/components/ui/SectionHeader"

const highlights = [
  {
    title: "Básicos",
    items: ["Espresso doble", "Cortado", "Flat white", "Latte", "Tés e infusiones"],
  },
  {
    title: "Especiales",
    items: ["Chai latte", "Matcha latte", "Dirty chai", "Batch brew"],
  },
  {
    title: "Bebidas frías",
    items: ["Cold brew", "Iced latte", "Iced matcha", "Smoothies"],
  },
  {
    title: "Repostería",
    items: ["Rollos de canela", "Croissants", "Cookies", "Pancakes"],
  },
]

export default function Menu() {
  const ref = useScrollReveal()

  return (
    <section id="carta" className="bg-white py-20 md:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          align="center"
          eyebrow="Carta"
          title="Nuestra carta"
          intro="Cafés de especialidad, bebidas frías y repostería casera elaborada cada día."
          className="mb-12 md:mb-16"
        />

        <div ref={ref} className="reveal grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10 md:mb-12">
          {highlights.map((cat) => (
            <div key={cat.title} className="bg-sky-pale rounded-xl p-4 md:p-5">
              <h3 className="font-serif text-base md:text-lg text-ink mb-3">{cat.title}</h3>
              <ul className="space-y-1.5">
                {cat.items.map((item) => (
                  <li key={item} className="font-sans text-xs text-slate leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/carta"
            className="inline-block bg-blue text-white px-8 py-4 font-sans text-xs font-medium tracking-widest uppercase hover:bg-blue-deep transition-colors duration-300"
          >
            Ver carta completa
          </Link>
        </div>
      </div>
    </section>
  )
}
