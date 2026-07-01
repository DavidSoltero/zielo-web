"use client"
import { useEffect, useRef } from "react"

export function useScrollReveal(stagger = false) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (stagger) {
            const items = el.querySelectorAll<HTMLElement>("[data-reveal]")
            items.forEach((item, i) => {
              setTimeout(() => item.classList.add("revealed"), i * 160)
            })
          } else {
            el.classList.add("revealed")
          }
          io.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [stagger])

  return ref
}
