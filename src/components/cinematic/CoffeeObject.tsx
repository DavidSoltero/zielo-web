"use client"
import { forwardRef } from "react"
import coffeeImg from "@assets/scroll/hero-coffee-object.png"

const CoffeeObject = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      {/* Glow ambiental azul detrás del objeto */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: "8% 8%",
          background:
            "radial-gradient(circle, rgba(45,106,165,0.42) 0%, transparent 70%)",
          filter: "blur(32px)",
          zIndex: 0,
        }}
      />
      {/* Imagen transparente RGBA */}
      <img
        src={coffeeImg.src}
        width={coffeeImg.width}
        height={coffeeImg.height}
        alt="Café de especialidad Zielo"
        style={{
          position: "relative",
          zIndex: 1,
          width: "clamp(320px, 52vw, 650px)",
          height: "auto",
          filter:
            "drop-shadow(0 42px 72px rgba(13,31,51,0.68)) drop-shadow(0 16px 32px rgba(13,31,51,0.42))",
          transform: "perspective(1100px) rotateX(5deg) rotateY(-3deg)",
          userSelect: "none",
          pointerEvents: "none",
          display: "block",
        }}
      />
    </div>
  )
})
CoffeeObject.displayName = "CoffeeObject"
export default CoffeeObject
