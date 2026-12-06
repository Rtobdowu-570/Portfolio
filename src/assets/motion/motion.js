import { useEffect, useRef } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isCoarsePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

const GLYPHS = '#%&*+=/\\<>[]{}?!01NUL_'

// Scrambles an element's text and resolves it left to right back to `text`.
export const scramble = (element, text, duration = 520) => {
  if (!element || prefersReducedMotion()) return
  if (element.__scrambleFrame) cancelAnimationFrame(element.__scrambleFrame)

  const start = performance.now()
  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1)
    const resolved = Math.floor(progress * text.length)
    let output = ''
    for (let i = 0; i < text.length; i += 1) {
      const char = text[i]
      if (i < resolved || char === ' ') output += char
      else output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
    }
    element.textContent = output
    if (progress < 1) element.__scrambleFrame = requestAnimationFrame(tick)
    else element.textContent = text
  }
  element.__scrambleFrame = requestAnimationFrame(tick)
}

export const lerp = (a, b, t) => a + (b - a) * t
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

// Adds `is-in` to the element the first time it scrolls into view.
export const useInView = (threshold = 0.2) => {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      el.classList.add('is-in')
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-in')
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return ref
}
