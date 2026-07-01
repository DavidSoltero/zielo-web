"use client"
import Image from "next/image"
import cafeCookieImg from "@assets/hero/hero-cafe-cookie.jpeg"
import { forwardRef } from "react"

const CafeProtagonist = forwardRef<HTMLDivElement>((_, ref) => {
  const size = "clamp(240px, 38vw, 460px)"

  return (
    <div ref={ref} style={{ position: "relative", width: size, height: size }}>
      {/* Atmospheric blue glow (behind the image) */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle, rgba(45,106,165,0.4) 10%, transparent 70%)",
          transform: "scale(1.45)",
          filter: "blur(28px)",
          borderRadius: "50%",
          zIndex: 0,
        }}
      />
      {/* Deep shadow below */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(13,31,51,0.55)",
          transform: "translateY(18%) scaleX(0.75) scaleY(0.25)",
          filter: "blur(30px)",
          borderRadius: "50%",
          zIndex: 0,
        }}
      />
      {/* Inner soft ring light (reflection) */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: "4%",
          borderRadius: "50%",
          boxShadow: "inset 0 0 40px rgba(234,243,253,0.12)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      {/* Image with radial mask — fades out at edges, no hard crop */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          zIndex: 1,
          maskImage:
            "radial-gradient(circle at 50% 48%, black 38%, rgba(0,0,0,0.7) 55%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 48%, black 38%, rgba(0,0,0,0.7) 55%, transparent 78%)",
          borderRadius: "50%",
          overflow: "hidden",
        }}
      >
        <Image
          src={cafeCookieImg}
          alt="Café de especialidad Zielo"
          fill
          sizes="(max-width: 768px) 280px, 460px"
          className="object-cover object-center"
          priority
        />
      </div>
    </div>
  )
})

CafeProtagonist.displayName = "CafeProtagonist"
export default CafeProtagonist
