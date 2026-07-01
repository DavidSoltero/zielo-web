interface SectionHeaderProps {
  eyebrow?: string
  title: string
  intro?: string
  align?: "left" | "center"
  tone?: "dark" | "light"
  className?: string
}

/**
 * Cabecera de sección coherente con el hero:
 * eyebrow en versalitas con línea de acento + titular Playfair.
 * tone="light" para fondos oscuros.
 */
export default function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  className = "",
}: SectionHeaderProps) {
  const center = align === "center"
  const eyebrowColor = tone === "light" ? "text-sky-mid" : "text-blue"
  const lineColor = tone === "light" ? "bg-sky-mid/50" : "bg-blue/50"
  const titleColor = tone === "light" ? "text-white" : "text-ink"
  const introColor = tone === "light" ? "text-white/70" : "text-slate"

  return (
    <div className={`${center ? "text-center mx-auto max-w-2xl" : "max-w-2xl"} ${className}`}>
      {eyebrow && (
        <p
          className={`font-sans text-[11px] md:text-xs tracking-[0.4em] uppercase ${eyebrowColor} mb-5 flex items-center gap-3 ${
            center ? "justify-center" : ""
          }`}
        >
          {!center && <span className={`inline-block w-8 h-px ${lineColor}`} />}
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif ${titleColor} leading-[0.98]`}
        style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)", letterSpacing: "-0.01em" }}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`font-sans ${introColor} text-lg font-light leading-relaxed mt-5 max-w-md ${
            center ? "mx-auto" : ""
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  )
}
