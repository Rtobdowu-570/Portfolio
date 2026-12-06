import { useEffect, useRef } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { scramble } from '../motion/motion'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

const Navbar = () => {
  const progressRef = useRef(null)

  // Red rule under the header that fills as the page is read.
  useEffect(() => {
    let frame
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`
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

  const onHover = (event, label) => scramble(event.currentTarget.querySelector('.scramble'), label)

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Primary navigation">
        <a className="navbar-brand" href="#top" aria-label="Null, back to top" data-cursor="Top">
          NULL<span className="navbar-brand-block" aria-hidden="true" />
        </a>

        <p className="navbar-status">
          <span className="navbar-status-dot" aria-hidden="true" />
          Open to work
        </p>

        <ul className="navbar-links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} onMouseEnter={(event) => onHover(event, label)} data-cursor="Go">
                <span className="scramble">{label}</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://github.com/Rtobdowu-570"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-github"
              aria-label="Open Null's GitHub profile"
              data-cursor="GitHub"
            >
              <FaGithub aria-hidden="true" size={20} />
            </a>
          </li>
        </ul>
      </nav>
      <div className="navbar-progress" ref={progressRef} aria-hidden="true" />
    </header>
  )
}

export default Navbar
