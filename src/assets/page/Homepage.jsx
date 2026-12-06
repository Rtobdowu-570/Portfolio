import { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Project from '../components/Project'
import Contact from '../components/contact'
import Footer from '../components/footer'
import Cursor from '../motion/Cursor'
import Preloader from '../motion/Preloader'
import Marquee from '../motion/Marquee'
import { prefersReducedMotion } from '../motion/motion'
import '../styles/main.css'

const stack = ['React', 'JavaScript', 'Vite', 'Tailwind', 'PocketBase', 'HTML', 'CSS']

const Homepage = () => {
  const [loaded, setLoaded] = useState(prefersReducedMotion)

  return (
    <div className={`site-shell${loaded ? ' is-loaded' : ''}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Preloader onDone={() => setLoaded(true)} />
      <Cursor />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Marquee items={stack} />
        <About />
        <Project />
        <Marquee items={['Open to work', 'Frontend', 'Collaborations', 'Say hello']} tone="red" />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default Homepage
