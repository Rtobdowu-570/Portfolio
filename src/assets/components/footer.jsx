import { ArrowUp } from 'lucide-react'
import SplitReveal from '../motion/SplitReveal'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-meta">
        <span>© {new Date().getFullYear()} Null</span>
        <span>Designed and built by hand</span>
        <a href="#top" data-cursor="Top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
      <SplitReveal as="p" className="footer-giant" text="NULL" threshold={0.1} />
    </footer>
  )
}

export default Footer
