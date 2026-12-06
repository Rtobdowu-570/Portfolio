import { createElement, useRef } from 'react'
import { FaGithub, FaXTwitter } from 'react-icons/fa6'
import { isCoarsePointer, prefersReducedMotion } from '../motion/motion'
import SplitReveal from '../motion/SplitReveal'

const socialLinks = [
  { id: 'github', name: 'GitHub', url: 'https://github.com/Rtobdowu-570', icon: FaGithub },
  { id: 'x', name: 'X', url: 'https://x.com/AndrewPete38959', icon: FaXTwitter },
]

// The email link leans toward the pointer while it is nearby, then snaps back.
const Contact = () => {
  const magnetRef = useRef(null)

  const onMove = (event) => {
    const el = magnetRef.current
    if (!el || prefersReducedMotion() || isCoarsePointer()) return
    const rect = el.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    el.style.transform = `translate3d(${dx * 0.12}px, ${dy * 0.25}px, 0) rotate(${dx * -0.006}deg)`
  }
  const onLeave = () => {
    if (magnetRef.current) magnetRef.current.style.transform = ''
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title" onMouseMove={onMove} onMouseLeave={onLeave}>
      <SplitReveal className="contact-title" id="contact-title" text="Have a useful idea?" />
      <p className="contact-text">
        Available for frontend roles, collaborations, and experiments that deserve a good interface.
      </p>

      <a className="contact-mail" href="mailto:gcah4451@gmail.com" ref={magnetRef} data-cursor="Write">
        <span className="contact-mail-text">Email me</span>
        <span className="contact-mail-arrow" aria-hidden="true">↗</span>
      </a>

      <ul className="contact-social">
        {socialLinks.map(({ id, name, url, icon }) => (
          <li key={id}>
            <a href={url} target="_blank" rel="noopener noreferrer" data-cursor={name}>
              {createElement(icon, { 'aria-hidden': true, size: 22 })}
              <span>{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Contact
