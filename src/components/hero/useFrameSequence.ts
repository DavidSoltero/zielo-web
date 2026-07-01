"use client"
import { useEffect, useRef, useState } from "react"
import { type FrameSet, framePath } from "./frames.config"

export interface FrameSequenceState {
  /** Array mutable de imágenes (huecos hasta que cargan) */
  imagesRef: React.MutableRefObject<(HTMLImageElement | undefined)[]>
  /** El primer frame está listo (se puede pintar ya) */
  firstReady: boolean
  /** Cuántos frames han terminado de cargar */
  loadedCount: number
  /** Total de frames */
  total: number
  /** El primer frame falló → activar fallback */
  failed: boolean
}

/**
 * Precarga progresiva de la secuencia de frames.
 * Carga el frame 0 primero (para pintar cuanto antes) y luego el resto en lotes.
 */
export function useFrameSequence(set: FrameSet, enabled: boolean): FrameSequenceState {
  const imagesRef = useRef<(HTMLImageElement | undefined)[]>([])
  const [firstReady, setFirstReady] = useState(false)
  const [loadedCount, setLoadedCount] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!enabled) return

    let cancelled = false
    const imgs: (HTMLImageElement | undefined)[] = new Array(set.count).fill(undefined)
    imagesRef.current = imgs
    let loaded = 0

    const load = (i: number) =>
      new Promise<boolean>((resolve) => {
        const img = new Image()
        img.decoding = "async"
        img.onload = () => {
          imgs[i] = img
          loaded++
          if (!cancelled) {
            setLoadedCount(loaded)
            if (i === 0) setFirstReady(true)
          }
          resolve(true)
        }
        img.onerror = () => {
          loaded++
          if (!cancelled) setLoadedCount(loaded)
          resolve(false)
        }
        img.src = framePath(set, i)
      })

    ;(async () => {
      const okFirst = await load(0)
      if (cancelled) return
      if (!okFirst) {
        setFailed(true)
        return
      }
      const batch = 8
      for (let start = 1; start < set.count && !cancelled; start += batch) {
        const tasks: Promise<boolean>[] = []
        for (let i = start; i < Math.min(start + batch, set.count); i++) tasks.push(load(i))
        await Promise.all(tasks)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [set, enabled])

  return { imagesRef, firstReady, loadedCount, total: set.count, failed }
}

/**
 * Busca la imagen cargada más cercana al índice pedido (hacia abajo y luego
 * hacia arriba), para que el canvas nunca quede en blanco durante la precarga.
 */
export function nearestLoaded(
  images: (HTMLImageElement | undefined)[],
  index: number
): HTMLImageElement | undefined {
  if (images[index]) return images[index]
  for (let d = 1; d < images.length; d++) {
    if (index - d >= 0 && images[index - d]) return images[index - d]
    if (index + d < images.length && images[index + d]) return images[index + d]
  }
  return undefined
}

/** Dibuja una imagen en el canvas con lógica "cover" (llena el viewport sin deformar). */
export function drawFrameCover(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement | undefined,
  dpr: number
): void {
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const cw = canvas.clientWidth
  const ch = canvas.clientHeight
  const bw = Math.max(1, Math.round(cw * dpr))
  const bh = Math.max(1, Math.round(ch * dpr))
  if (canvas.width !== bw || canvas.height !== bh) {
    canvas.width = bw
    canvas.height = bh
  }
  ctx.clearRect(0, 0, bw, bh)
  if (!img) return
  const iw = img.naturalWidth
  const ih = img.naturalHeight
  if (!iw || !ih) return
  const scale = Math.max(bw / iw, bh / ih)
  const dw = iw * scale
  const dh = ih * scale
  const dx = (bw - dw) / 2
  const dy = (bh - dh) / 2
  ctx.drawImage(img, dx, dy, dw, dh)
}
