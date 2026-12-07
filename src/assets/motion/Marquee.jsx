import { useEffect, useRef } from 'react'
import { Asterisk } from 'lucide-react'
import { clamp, lerp, prefersReducedMotion } from './motion'

// Endless band whose speed, direction and skew follow how fast and which way the page is scrolled.
const Marquee = ({ items, tone = 'light' }) => {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track || prefersReducedMotion()) return undefined

    let offset = 0
    let velocity = 0
    let lastY = window.scrollY
    let direction = -1
    let frame

    const loop = () => {
      const y = window.scrollY
      const delta = y - lastY
      lastY = y
      if (delta !== 0) direction = delta > 0 ? -1 : 1
      velocity = lerp(velocity, clamp(delta, -60, 60), 0.12)

      offset += direction * (1.1 + Math.abs(velocity) * 0.35)
      const half = track.scrollWidth / 2
      if (half > 0) {
        if (offset <= -half) offset += half
        if (offset > 0) offset -= half
      }
      track.style.transform = `translate3d(${offset}px, 0, 0) skewX(${clamp(velocity * -0.4, -14, 14)}deg)`
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [])

  const row = [...items, ...items]

  return (
    <div className={`marquee marquee-${tone}`} aria-hidden="true">
      <div className="marquee-track" ref={trackRef}>
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy}>
            {row.map((item, i) => (
              <span className="marquee-item" key={`${copy}-${i}`}>
                {item}
                <Asterisk className="marquee-star" size="0.7em" strokeWidth={3} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Marquee
