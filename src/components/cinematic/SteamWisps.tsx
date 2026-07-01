"use client"

interface WispProps {
  offsetX: number
  width: number
  height: number
  delay: number
  blur: number
}

function Wisp({ offsetX, width, height, delay, blur }: WispProps) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: `calc(50% + ${offsetX}px)`,
        width,
        height,
        background: "linear-gradient(to top, rgba(255,255,255,0.85), rgba(255,255,255,0))",
        filter: `blur(${blur}px)`,
        borderRadius: "50% 50% 30% 30% / 60% 60% 40% 40%",
        animation: `zielo-steam-rise 4s ease-out ${delay}s infinite`,
        transformOrigin: "bottom center",
      }}
    />
  )
}

export default function SteamWisps() {
  return (
    <div
      style={{
        position: "relative",
        width: 140,
        height: 90,
        pointerEvents: "none",
      }}
    >
      <Wisp offsetX={-28} width={12} height={70} delay={0}    blur={5} />
      <Wisp offsetX={  0} width={18} height={80} delay={1.3}  blur={7} />
      <Wisp offsetX={ 28} width={10} height={65} delay={0.7}  blur={4} />
      <Wisp offsetX={-12} width={8}  height={55} delay={2.1}  blur={6} />
    </div>
  )
}
