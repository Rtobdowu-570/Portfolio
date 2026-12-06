import { useEffect, useRef, useState } from 'react'
import { isCoarsePointer, lerp, prefersReducedMotion } from './motion'

// A hard square cursor that inverts what it covers and grows into a label over [data-cursor] targets.
const Cursor = () => {
  const boxRef = useRef(null)
  const [label, setLabel] = useState('')
  const [enabled] = useState(() => !isCoarsePointer())

  useEffect(() => {
    if (!enabled) return undefined
    document.documentElement.classList.add('has-cursor')

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const current = { ...target }
    const ease = prefersReducedMotion() ? 1 : 0.22
    let frame

    const readLabel = (element) => {
      const hit = element?.closest?.('[data-cursor]')
      setLabel(hit ? hit.getAttribute('data-cursor') : '')
    }
    const onMove = (event) => {
      target.x = event.clientX
      target.y = event.clientY
      readLabel(event.target)
    }
    const onScroll = () => readLabel(document.elementFromPoint(target.x, target.y))
    const onDown = () => boxRef.current?.classList.add('is-pressed')
    const onUp = () => boxRef.current?.classList.remove('is-pressed')

    const onLeave = () => boxRef.current?.classList.add('is-hidden')
    const onEnter = () => boxRef.current?.classList.remove('is-hidden')

    const loop = () => {
      current.x = lerp(current.x, target.x, ease)
      current.y = lerp(current.y, target.y, ease)
      if (boxRef.current) {
        boxRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
      }
      frame = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('pointerenter', onEnter)
    frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('pointerenter', onEnter)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className={`cursor${label ? ' cursor-active' : ''}`} ref={boxRef} aria-hidden="true">
      <span className="cursor-label">{label}</span>
    </div>
  )
}

export default Cursor
