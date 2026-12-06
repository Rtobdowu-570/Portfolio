import { useEffect, useRef } from 'react'
import { clamp, prefersReducedMotion } from '../motion/motion'

const technologies = ['React / Vite', 'JavaScript', 'Tailwind CSS', 'PocketBase', 'HTML / CSS']

const statement =
  'I build digital artifacts where useful functionality meets unapologetic aesthetics. Responsive interfaces, thoughtful details, and code that stays understandable after the launch.'

// The statement lights up word by word as it scrolls through the viewport.
const About = () => {
  const textRef = useRef(null)

  useEffect(() => {
    const text = textRef.current
    if (!text) return undefined
    const words = [...text.querySelectorAll('.reveal-word')]

    if (prefersReducedMotion()) {
      words.forEach((word) => word.classList.add('is-on'))
      return undefined
    }

    let frame
    const update = () => {
      const rect = text.getBoundingClientRect()
      const vh = window.innerHeight
      const progress = clamp((vh * 0.85 - rect.top) / (rect.height + vh * 0.35), 0, 1)
      const lit = Math.round(progress * words.length)
      words.forEach((word, i) => word.classList.toggle('is-on', i < lit))
      frame = null
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <h2 className="section-tag" id="about-title">About</h2>

      <p className="about-statement" ref={textRef}>
        <span className="visually-hidden">{statement}</span>
        {statement.split(' ').map((word, i) => (
          <span className="reveal-word" key={i} aria-hidden="true">{word} </span>
        ))}
      </p>

      <div className="about-aside">
        <p className="about-note">
          Open to frontend roles, collaborations, and experiments that deserve a good interface.
        </p>
        <div className="about-stack">
          <h3 className="about-stack-title">Toolkit</h3>
          <ul className="about-stack-list">
            {technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </div>
        <blockquote className="about-quote">Code is poetry, but the interface still has to work.</blockquote>
      </div>
    </section>
  )
}

export default About
