"use client"
import { Suspense, useMemo, useRef, type MutableRefObject } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { useTexture, Float } from "@react-three/drei"
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing"
import * as THREE from "three"
import coffeeImg from "@assets/scroll/hero-coffee-object.png"

export interface HeroScroll {
  value: number
}

interface HeroCanvasProps {
  progress: MutableRefObject<HeroScroll>
  reduced: boolean
  isMobile: boolean
}

const COFFEE_ASPECT = 1024 / 559

/* Glow radial suave generado en canvas → halo de luz detrás del café */
function useRadialTexture(inner: string, outer: string) {
  return useMemo(() => {
    if (typeof document === "undefined") return null
    const size = 256
    const c = document.createElement("canvas")
    c.width = c.height = size
    const ctx = c.getContext("2d")!
    const g = ctx.createRadialGradient(
      size / 2, size / 2, 0,
      size / 2, size / 2, size / 2
    )
    g.addColorStop(0, inner)
    g.addColorStop(1, outer)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [inner, outer])
}

function CoffeeSubject({ progress, reduced }: { progress: MutableRefObject<HeroScroll>; reduced: boolean }) {
  const tex = useTexture(coffeeImg.src)
  const groupRef = useRef<THREE.Group>(null)
  const glowTex = useRadialTexture("rgba(74,142,210,0.55)", "rgba(45,106,165,0)")

  // colorSpace correcto para la textura del café
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
  }, [tex])

  const width = 3.6
  const height = width / COFFEE_ASPECT

  useFrame(() => {
    if (!groupRef.current) return
    const p = reduced ? 0 : progress.current.value
    // Movimiento/rotación sutil controlado por scroll
    groupRef.current.rotation.y = THREE.MathUtils.lerp(-0.14, 0.2, p)
    groupRef.current.rotation.x = THREE.MathUtils.lerp(0.05, -0.03, p)
    groupRef.current.position.y = THREE.MathUtils.lerp(0.15, 0.75, p)
    const s = THREE.MathUtils.lerp(1, 0.9, p)
    groupRef.current.scale.setScalar(s)
  })

  return (
    <group ref={groupRef}>
      {/* Halo de luz detrás */}
      {glowTex && (
        <mesh position={[0, 0.05, -0.4]} scale={[4.4, 4.4, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={glowTex}
            transparent
            opacity={0.9}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* El café como plano 3D con textura transparente */}
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={tex}
          transparent
          alphaTest={0.35}
          roughness={0.75}
          metalness={0}
          emissiveMap={tex}
          emissive={new THREE.Color("#ffffff")}
          emissiveIntensity={0.18}
        />
      </mesh>
    </group>
  )
}

/* Parallax de cámara con el ratón — solo desktop, da sensación de profundidad */
function CameraRig({ enabled }: { enabled: boolean }) {
  useFrame((state) => {
    if (!enabled) {
      state.camera.position.x += (0 - state.camera.position.x) * 0.05
      state.camera.position.y += (0 - state.camera.position.y) * 0.05
      state.camera.lookAt(0, 0.3, 0)
      return
    }
    const targetX = state.pointer.x * 0.35
    const targetY = state.pointer.y * 0.22
    state.camera.position.x += (targetX - state.camera.position.x) * 0.04
    state.camera.position.y += (targetY - state.camera.position.y) * 0.04
    state.camera.lookAt(0, 0.3, 0)
  })
  return null
}

export default function HeroCanvas({ progress, reduced, isMobile }: HeroCanvasProps) {
  const subject = <CoffeeSubject progress={progress} reduced={reduced} />

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 35 }}
      dpr={[1, isMobile ? 1.5 : 2]}
      performance={{ min: 0.5 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      {/* Luces */}
      <ambientLight intensity={0.7} />
      {/* Key fría desde arriba-izquierda */}
      <directionalLight position={[-3, 4, 4]} intensity={2.1} color="#dbeafe" />
      {/* Rim cálida desde atrás-derecha (ritual del café) */}
      <pointLight position={[3.5, 1, -2]} intensity={2.4} color="#ffcf9e" distance={14} />
      {/* Relleno azul tenue desde abajo */}
      <pointLight position={[0, -3, 3]} intensity={0.8} color="#2D6AA5" distance={12} />

      <Suspense fallback={null}>
        {reduced ? (
          subject
        ) : (
          <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.4}>
            {subject}
          </Float>
        )}
      </Suspense>

      <CameraRig enabled={!reduced && !isMobile} />

      <EffectComposer>
        <Bloom
          intensity={isMobile ? 0.7 : 1.05}
          luminanceThreshold={0.5}
          luminanceSmoothing={0.25}
          mipmapBlur
        />
        <Vignette offset={0.32} darkness={0.62} eskil={false} />
      </EffectComposer>
    </Canvas>
  )
}
