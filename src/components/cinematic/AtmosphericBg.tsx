"use client"

interface AtmosphericBgProps {
  bgInkRef: React.Ref<HTMLDivElement>
  bgBlueDeepRef: React.Ref<HTMLDivElement>
  bgBlueRef: React.Ref<HTMLDivElement>
  bgSkyRef: React.Ref<HTMLDivElement>
}

export default function AtmosphericBg({
  bgInkRef,
  bgBlueDeepRef,
  bgBlueRef,
  bgSkyRef,
}: AtmosphericBgProps) {
  return (
    <>
      {/* Capa ink: oscuro profundo con vignette radial */}
      <div
        ref={bgInkRef}
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 90% 80% at 50% 60%, #0D1F33 0%, #080E18 100%)",
          zIndex: 0,
        }}
      />

      {/* Capa blue-deep */}
      <div
        ref={bgBlueDeepRef}
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 60%, #1A4A7A 0%, #0A1E38 100%)",
          zIndex: 0,
        }}
      />

      {/* Capa blue mid */}
      <div
        ref={bgBlueRef}
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(160deg, #2D6AA5 0%, #1A4A7A 100%)",
          zIndex: 0,
        }}
      />

      {/* Capa sky final */}
      <div
        ref={bgSkyRef}
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(170deg, #EAF3FD 0%, #C5DFFA 40%, #F5FAFF 100%)",
          zIndex: 0,
        }}
      />

      {/* Noise SVG — textura orgánica, 2.8% opacidad */}
      <svg
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.028,
          pointerEvents: "none",
          mixBlendMode: "overlay",
          zIndex: 1,
        }}
      >
        <filter id="atmo-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#atmo-noise)" />
      </svg>

      {/* Vignette — esquinas oscuras */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 72% 72% at 50% 50%, transparent 48%, rgba(8,14,24,0.55) 100%)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />
    </>
  )
}
