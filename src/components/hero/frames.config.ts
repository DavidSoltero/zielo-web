// Configuración de la secuencia de frames del hero.
// STAGING: frames placeholder en .jpg. Los frames finales serán .webp:
// basta cambiar `ext` a "webp", ajustar `count`/`width`/`height` y sustituir
// la carpeta en public/hero-frames/. Cero cambios de código en el resto.

export interface FrameSet {
  /** Ruta base servida desde /public (se sirve en la raíz del sitio) */
  dir: string
  /** Extensión de archivo: "jpg" placeholder, "webp" final */
  ext: string
  /** Número total de frames */
  count: number
  /** Dimensiones nominales de cada frame */
  width: number
  height: number
  /** Dígitos de relleno con ceros en el nombre (frame-0001) */
  pad: number
}

export const DESKTOP_FRAMES: FrameSet = {
  dir: "/hero-frames/desktop",
  ext: "jpg",
  count: 48,
  width: 1280,
  height: 720,
  pad: 4,
}

export const MOBILE_FRAMES: FrameSet = {
  dir: "/hero-frames/mobile",
  ext: "jpg",
  count: 24,
  width: 720,
  height: 900,
  pad: 4,
}

/** Ruta del frame `index` (0-based). Los archivos van 1-based: frame-0001 */
export function framePath(set: FrameSet, index: number): string {
  const n = String(index + 1).padStart(set.pad, "0")
  return `${set.dir}/frame-${n}.${set.ext}`
}
