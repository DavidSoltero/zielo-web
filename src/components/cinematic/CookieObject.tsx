"use client"
import { forwardRef } from "react"
import cookieImg from "@assets/scroll/hero-cookie-object.png"

const CookieObject = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      {/* Glow ambiental cálido detrás de la cookie */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: "10% 10%",
          background:
            "radial-gradient(circle, rgba(139,99,73,0.38) 0%, rgba(200,150,80,0.18) 50%, transparent 70%)",
          filter: "blur(28px)",
          zIndex: 0,
        }}
      />
      {/* Imagen transparente RGBA */}
      <img
        src={cookieImg.src}
        width={cookieImg.width}
        height={cookieImg.height}
        alt="Cookie artesanal Zielo"
        style={{
          position: "relative",
          zIndex: 1,
          width: "clamp(180px, 28vw, 340px)",
          height: "auto",
          filter:
            "drop-shadow(0 28px 52px rgba(13,31,51,0.60)) drop-shadow(0 10px 22px rgba(13,31,51,0.38))",
          userSelect: "none",
          pointerEvents: "none",
          display: "block",
        }}
      />
    </div>
  )
})
CookieObject.displayName = "CookieObject"
export default CookieObject
