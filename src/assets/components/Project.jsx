import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Code2, Globe } from 'lucide-react'
import { scramble } from '../motion/motion'
import SplitReveal from '../motion/SplitReveal'

const projects = [
  {
    title: 'Sentinent',
    description: 'An AI-powered outreach research application created for the Vercel Prompt Hackathon.',
    technologies: ['AI', 'Vercel'],
    github: 'https://github.com/Rtobdowu-570/Sentinent',
    live: 'https://sentinent-mu.vercel.app',
  },
  {
    title: 'Movie Explorer',
    description: 'A responsive movie and TV discovery app using React, Vite, and live TMDB data.',
    technologies: ['React', 'CSS', 'TMDB API'],
    github: 'https://github.com/Rtobdowu-570/Movie-Explorer',
    live: 'https://movie-explorer-seven-pi.vercel.app',
  },
  {
    title: 'Quiz-Nova',
    description: 'A vanilla JavaScript quiz app with a broad question bank, timed challenges, and score feedback.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Rtobdowu-570/Quiz-Nova',
    live: 'https://quiz-nov.netlify.app/',
  },
  {
    title: 'Expense Tracker',
    description: 'A simple expense tracker for recording expenses in JSON and image formats.',
    technologies: ['JavaScript', 'JSON', 'CSS'],
    github: 'https://github.com/Rtobdowu-570/expense-tracker',
    live: 'https://trackpense.netlify.app/',
  },
  {
    title: 'Lumina',
    description: 'An e-commerce interface built with HTML, CSS, and PocketBase.',
    technologies: ['HTML', 'CSS', 'PocketBase'],
    github: 'https://github.com/Rtobdowu-570/Lumina_',
    live: null,
  },
  {
    title: 'QR Code Reader',
    description: 'A browser tool for decoding QR messages and converting text into QR codes.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Rtobdowu-570/Qr_Code_Reader',
    live: 'https://hash-reader.netlify.app',
  },
]

const ProjectRow = ({ project, index }) => {
  const titleRef = useRef(null)
  const primary = project.live ?? project.github

  return (
    <li className="work-row" style={{ '--i': index }} onMouseEnter={() => scramble(titleRef.current, project.title)}>
      <a
        className="work-row-main"
        href={primary}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor={project.live ? 'Visit' : 'Source'}
      >
        <h3 className="work-title">
          <span ref={titleRef}>{project.title}</span>
        </h3>
        <span className="work-tech">{project.technologies.join(' + ')}</span>
        <ArrowUpRight className="work-arrow" size="1em" strokeWidth={2.5} aria-hidden="true" />
      </a>

      <div className="work-detail">
        <div className="work-detail-inner">
          <p className="work-description">{project.description}</p>
          <p className="work-links">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" data-cursor="Visit"><Globe size={18} aria-hidden="true" />Live site</a>
            )}
            <a href={project.github} target="_blank" rel="noopener noreferrer" data-cursor="Code"><Code2 size={18} aria-hidden="true" />Source code</a>
          </p>
        </div>
      </div>
    </li>
  )
}

const Project = () => {
  const listRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const list = listRef.current
    if (!list) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work-head">
        <SplitReveal className="work-heading" id="work-title" text="Selected work" />
        <p className="work-count">{projects.length} public projects</p>
      </div>

      <ul className={`work-list${visible ? ' is-visible' : ''}`} ref={listRef}>
        {projects.map((project, i) => (
          <ProjectRow project={project} key={project.title} index={i} />
        ))}
      </ul>
    </section>
  )
}

export default Project
