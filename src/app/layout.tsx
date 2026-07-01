import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import "./globals.css"
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider"

const playfair = Playfair_Display({
  variable: "--font-playfair-var",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const inter = Inter({
  variable: "--font-inter-var",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://zielo.example.com"
  ),
  title: "Zielo Specialty Coffee & Bakery | Azuqueca de Henares",
  description:
    "Café de especialidad y repostería casera en Azuqueca de Henares. Un espacio cálido, acogedor y pet friendly.",
  openGraph: {
    title: "Zielo Specialty Coffee & Bakery",
    description:
      "Café de especialidad y repostería casera en Azuqueca de Henares.",
    type: "website",
    locale: "es_ES",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Interior de Zielo Specialty Coffee & Bakery en Azuqueca de Henares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zielo Specialty Coffee & Bakery",
    description:
      "Café de especialidad y repostería casera en Azuqueca de Henares.",
    images: ["/og.jpg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-white text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-sky-pale focus:text-ink focus:font-sans focus:text-sm focus:rounded-md focus:shadow-md"
        >
          Saltar al contenido principal
        </a>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
