"use client"
import { forwardRef } from "react"

// Capa 1: nubes lejanas, muy difusas, azul-tintadas
export const CloudLayer1 = forwardRef<HTMLDivElement>((_, ref) => (
  <div ref={ref} aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `
          radial-gradient(ellipse 40% 22% at 4% 42%,  rgba(234,243,253,0.85), transparent),
          radial-gradient(ellipse 35% 18% at 10% 60%, rgba(197,223,250,0.6),  transparent),
          radial-gradient(ellipse 45% 24% at 96% 38%, rgba(234,243,253,0.85), transparent),
          radial-gradient(ellipse 32% 16% at 90% 56%, rgba(197,223,250,0.6),  transparent),
          radial-gradient(ellipse 28% 14% at 0%  28%, rgba(255,255,255,0.4),  transparent),
          radial-gradient(ellipse 30% 16% at 100% 64%,rgba(255,255,255,0.4),  transparent)
        `,
        filter: "blur(36px)",
      }}
    />
  </div>
))
CloudLayer1.displayName = "CloudLayer1"

// Capa 2: nubes medias, semi-definidas, blancas puras
export const CloudLayer2 = forwardRef<HTMLDivElement>((_, ref) => (
  <div ref={ref} aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `
          radial-gradient(ellipse 28% 16% at 1%  50%,  rgba(255,255,255,0.95), transparent 70%),
          radial-gradient(ellipse 22% 12% at 8%  66%,  rgba(255,255,255,0.75), transparent 70%),
          radial-gradient(ellipse 24% 14% at 3%  36%,  rgba(255,255,255,0.7),  transparent 70%),
          radial-gradient(ellipse 30% 17% at 99% 46%,  rgba(255,255,255,0.95), transparent 70%),
          radial-gradient(ellipse 20% 12% at 92% 62%,  rgba(255,255,255,0.75), transparent 70%),
          radial-gradient(ellipse 25% 13% at 97% 34%,  rgba(255,255,255,0.7),  transparent 70%),
          radial-gradient(ellipse 16% 8%  at 20% 20%,  rgba(234,243,253,0.4),  transparent),
          radial-gradient(ellipse 14% 8%  at 80% 80%,  rgba(234,243,253,0.4),  transparent)
        `,
        filter: "blur(10px)",
      }}
    />
  </div>
))
CloudLayer2.displayName = "CloudLayer2"

// Capa 3: nubes cercanas, casi nítidas, en los bordes
export const CloudLayer3 = forwardRef<HTMLDivElement>((_, ref) => (
  <div ref={ref} aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `
          radial-gradient(ellipse 18% 10% at 0%  52%,  rgba(255,255,255,1),   transparent 65%),
          radial-gradient(ellipse 14% 8%  at 2%  68%,  rgba(255,255,255,0.9), transparent 65%),
          radial-gradient(ellipse 12% 6%  at 0%  38%,  rgba(255,255,255,0.8), transparent 65%),
          radial-gradient(ellipse 18% 10% at 100% 48%, rgba(255,255,255,1),   transparent 65%),
          radial-gradient(ellipse 15% 8%  at 98% 64%,  rgba(255,255,255,0.9), transparent 65%),
          radial-gradient(ellipse 12% 6%  at 100% 34%, rgba(255,255,255,0.8), transparent 65%)
        `,
        filter: "blur(3px)",
      }}
    />
  </div>
))
CloudLayer3.displayName = "CloudLayer3"

// Capa 4: vapor superior — difuso, ocupa la franja alta de la pantalla
export const CloudLayer4 = forwardRef<HTMLDivElement>((_, ref) => (
  <div ref={ref} aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `
          radial-gradient(ellipse 60% 30% at 50% 0%,   rgba(255,255,255,0.72), transparent 70%),
          radial-gradient(ellipse 35% 20% at 25% 8%,   rgba(234,243,253,0.55), transparent 65%),
          radial-gradient(ellipse 35% 20% at 75% 10%,  rgba(234,243,253,0.55), transparent 65%),
          radial-gradient(ellipse 20% 12% at 50% 18%,  rgba(255,255,255,0.40), transparent 60%)
        `,
        filter: "blur(18px)",
      }}
    />
  </div>
))
CloudLayer4.displayName = "CloudLayer4"

interface CloudFieldProps {
  cloud1Ref: React.Ref<HTMLDivElement>
  cloud2Ref: React.Ref<HTMLDivElement>
  cloud3Ref: React.Ref<HTMLDivElement>
  cloud4Ref: React.Ref<HTMLDivElement>
}

export default function CloudField({ cloud1Ref, cloud2Ref, cloud3Ref, cloud4Ref }: CloudFieldProps) {
  return (
    <>
      <CloudLayer1 ref={cloud1Ref} />
      <CloudLayer2 ref={cloud2Ref} />
      <CloudLayer3 ref={cloud3Ref} />
      <CloudLayer4 ref={cloud4Ref} />
    </>
  )
}
