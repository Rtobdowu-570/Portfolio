import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './motion'

// Counts to 100, then the black slab is cut away in strips and the page is marked as loaded.
const Preloader = ({ onDone }) => {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(prefersReducedMotion)
  const doneRef = useRef(onDone)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    document.documentElement.classList.add('is-locked')
    const duration = 1300
    const start = performance.now()
    let frame
    let exitTimer
    let removeTimer

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      // Stepped easing so the counter feels mechanical, not smooth.
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.floor(eased * 100))
      if (t < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        exitTimer = setTimeout(() => {
          setLeaving(true)
          document.documentElement.classList.remove('is-locked')
          doneRef.current()
          removeTimer = setTimeout(() => setGone(true), 1100)
        }, 180)
      }
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(exitTimer)
      clearTimeout(removeTimer)
      document.documentElement.classList.remove('is-locked')
    }
  }, [])

  if (gone) return null

  return (
    <div className={`preloader${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <span className="preloader-strip" style={{ '--i': i }} key={i} />
      ))}
      <div className="preloader-count">{String(count).padStart(3, '0')}</div>
      <div className="preloader-bar" style={{ transform: `scaleX(${count / 100})` }} />
    </div>
  )
}

export default Preloader
