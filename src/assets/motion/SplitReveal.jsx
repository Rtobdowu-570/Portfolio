import { createElement, Fragment } from 'react'
import { useInView } from './motion'

// Big type that rises letter by letter out of a mask the first time it enters the viewport.
const SplitReveal = ({ as = 'h2', text, className = '', id, threshold = 0.3 }) => {
  const ref = useInView(threshold)
  let index = 0

  const words = text.split(' ').map((word, w) => (
    <Fragment key={w}>
      {w > 0 && ' '}
      <span className="split-word">
      {[...word].map((char) => {
        const i = index
        index += 1
        return (
          <span className="split-mask" key={i}>
            <span className="split-char" style={{ '--i': i }}>{char}</span>
          </span>
        )
      })}
      </span>
    </Fragment>
  ))

  return createElement(
    as,
    { className: `split ${className}`.trim(), id, ref, 'aria-label': text },
    <span aria-hidden="true">{words}</span>,
  )
}

export default SplitReveal
