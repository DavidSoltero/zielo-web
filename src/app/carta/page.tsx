import type { Metadata } from "next"
import Link from "next/link"
import Header from "@/components/layout/Header"
import Footer from "@/components/sections/Footer"

export const metadata: Metadata = {
  title: "Carta | Zielo Specialty Coffee & Bakery",
  description:
    "Carta completa de Zielo Specialty Coffee & Bakery en Azuqueca de Henares. Cafés de especialidad, bebidas frías, repostería y extras con precios.",
}

const basicos = [
  { name: "Espresso doble", price: "1,90€" },
  { name: "Cortado", price: "1,90€" },
  { name: "Americano", price: "2,00€" },
  { name: "Latte", price: "2,00€" },
  { name: "Cappuccino", price: "2,00€" },
  { name: "Flat white", price: "2,60€" },
  { name: "Tés / infusiones", price: "2,00€" },
]

const especiales = [
  { name: "Cacao / ColaCao", price: "2,00€" },
  { name: "Mocaccino", price: "2,50€" },
  { name: "Caramel macchiato", price: "2,50€" },
  { name: "Vainilla macchiato", price: "2,50€" },
  { name: "Chai latte", price: "2,90€" },
  { name: "Dirty chai", price: "3,30€" },
  { name: "Matcha latte", price: "2,90€" },
  { name: "Batch brew", price: "2,80€" },
  { name: "Filtro V60 / Aeropress", price: "5,50€" },
]

const frias = [
  { name: "Iced latte", price: "2,90€" },
  { name: "Iced moca latte", price: "2,90€" },
  { name: "Iced caramel latte", price: "2,90€" },
  { name: "Iced vainilla latte", price: "2,90€" },
  { name: "Iced pistachio latte", price: "3,30€" },
  { name: "Iced chai", price: "3,30€" },
  { name: "Iced matcha", price: "3,30€" },
  { name: "Iced matcha fresa", price: "3,50€" },
  { name: "Iced matcha arándanos", price: "3,50€" },
  { name: "Matcha cloud", price: "3,80€" },
  { name: "Cold brew", price: "2,90€" },
  { name: "Zumo de naranja", price: "2,60€" },
  { name: "Agua", price: "1,50€" },
  { name: "Agua con gas", price: "2,50€" },
  { name: "Refresco", price: "2,50€" },
  { name: "Cerveza tercio", price: "3,00€" },
  { name: "Smoothie fresa y plátano", price: "2,90€" },
  { name: "Smoothie mango y piña", price: "2,90€" },
]

const extras = [
  { name: "Extra shot", price: "0,40€" },
  { name: "Extra leche", price: "0,20€" },
  { name: "Bebida avena", price: "0,30€" },
  { name: "Extra tamaño", price: "0,60€" },
  { name: "Hielo", price: "0,10€" },
]

function MenuItem({ name, price }: { name: string; price: string }) {
  return (
    <div className="flex items-baseline gap-2 py-2 border-b border-sky/60 last:border-0">
      <span className="font-sans text-sm text-ink leading-snug">{name}</span>
      <span className="flex-1 border-b border-dotted border-slate/20 mb-0.5 min-w-4" />
      <span className="font-sans text-sm text-slate font-medium flex-shrink-0 tabular-nums">
        {price}
      </span>
    </div>
  )
}

function MenuSection({
  title,
  items,
}: {
  title: string
  items: { name: string; price: string }[]
}) {
  return (
    <div>
      <h3 className="font-serif text-lg text-ink mb-4 pb-2 border-b border-sky-mid">
        {title}
      </h3>
      {items.map((item) => (
        <MenuItem key={item.name} name={item.name} price={item.price} />
      ))}
    </div>
  )
}

export default function CartaPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        {/* Cabecera oscura */}
        <div className="bg-blue-deep px-6 pt-28 pb-16 text-center">
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-sky-mid mb-4">
            Zielo Specialty Coffee & Bakery
          </p>
          <h1 className="font-serif text-5xl md:text-6xl text-white mb-3">Carta</h1>
          <p className="font-sans text-white/70 text-sm">
            Precios con IVA incluido · Consulta disponibilidad en tienda
          </p>
        </div>

        {/* Contenido de carta */}
        <div className="bg-sky-pale px-6 py-14 md:py-20">
          <div className="max-w-4xl mx-auto">
            {/* Enlace volver */}
            <Link
              href="/#carta"
              className="inline-flex items-center gap-2 font-sans text-xs text-slate hover:text-blue transition-colors mb-10 tracking-wide"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Volver a la carta
            </Link>

            {/* Tarjeta de carta */}
            <div className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-12 md:py-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-10">
                <div className="space-y-10">
                  <MenuSection title="Básicos" items={basicos} />
                  <MenuSection title="Especiales" items={especiales} />
                </div>
                <div>
                  <MenuSection title="Bebidas frías" items={frias} />
                </div>
              </div>

              {/* Extras */}
              <div className="border-t border-sky/60 pt-6">
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-blue mb-3">
                  Extras
                </p>
                <p className="font-sans text-sm text-ink leading-loose">
                  {extras.map((item, i) => (
                    <span key={item.name}>
                      {i > 0 && (
                        <span className="mx-2.5 text-slate/30 select-none">·</span>
                      )}
                      {item.name}
                      <span className="text-slate ml-1.5 tabular-nums">{item.price}</span>
                    </span>
                  ))}
                </p>
              </div>

              <p className="font-sans text-xs text-slate text-center mt-10 pt-8 border-t border-sky">
                Precios con IVA incluido · Consulta disponibilidad en tienda
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
