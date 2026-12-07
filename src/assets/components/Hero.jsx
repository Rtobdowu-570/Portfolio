import { useEffect, useRef } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { clamp, isCoarsePointer, lerp, prefersReducedMotion } from '../motion/motion'

const LETTERS = ['N', 'U', 'L', 'L']

// Each letter of the name swells (width + weight) as the pointer gets close to it.
// On touch screens the letters breathe on their own instead.
const Hero = () => {
  const titleRef = useRef(null)

  useEffect(() => {
    const title = titleRef.current
    if (!title || prefersReducedMotion()) return undefined

    const letters = [...title.querySelectorAll('.hero-letter')]
    const state = letters.map(() => ({ wdth: 100, wght: 800 }))
    const pointer = { x: -9999, y: -9999, active: false }
    const touch = isCoarsePointer()
    let frame

    const onMove = (event) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
    }
    const onLeave = () => {
      pointer.active = false
    }

    const loop = (now) => {
      letters.forEach((letter, i) => {
        let wdth = 100
        let wght = 800
        if (touch) {
          const wave = Math.sin(now / 900 + i * 1.3)
          wdth = 100 + wave * 25
          wght = 700 + wave * 200
        } else if (pointer.active) {
          const rect = letter.getBoundingClientRect()
          const cx = rect.left + rect.width / 2
          const cy = rect.top + rect.height / 2
          const distance = Math.hypot(pointer.x - cx, pointer.y - cy)
          const reach = clamp(1 - distance / (window.innerWidth * 0.35), 0, 1)
          wdth = 62 + reach * 63
          wght = 300 + reach * 600
        }
        state[i].wdth = lerp(state[i].wdth, wdth, 0.14)
        state[i].wght = lerp(state[i].wght, wght, 0.14)
        letter.style.fontVariationSettings = `'wdth' ${state[i].wdth.toFixed(1)}, 'wght' ${state[i].wght.toFixed(0)}`
      })
      frame = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <h1 className="hero-title" id="hero-title" ref={titleRef} aria-label="Null">
        {LETTERS.map((letter, i) => (
          <span className="hero-letter-mask" key={i} aria-hidden="true">
            <span className="hero-letter" style={{ '--i': i }}>{letter}</span>
          </span>
        ))}
      </h1>

      <div className="hero-grid">
        <p className="hero-role">
          Frontend developer
          <br />
          and digital maker.
        </p>
        <p className="hero-lede">
          Nothing much. Just useful things for the web, built with React and JavaScript and shipped without the polish getting in the way.
        </p>
        <div className="hero-actions">
          <a className="button button-solid" href="#work" data-cursor="Scroll">See the work <ArrowDownRight size={22} strokeWidth={2.5} aria-hidden="true" /></a>
          <a className="button button-outline" href="mailto:gcah4451@gmail.com" data-cursor="Write">Email me <ArrowUpRight size={22} strokeWidth={2.5} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}

export default Hero
