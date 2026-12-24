import { useState } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import './LaptopHero.css'
import { portfolioDisclosure, studyBuddyDisclosure } from '@/data/profile'

const screens = [
  { id: 'about', label: 'About', title: 'Hi, I’m Ankit.', detail: 'First-year CS student learning programming and version control basics.', disclosure: portfolioDisclosure },
  { id: 'projects', label: 'Projects', title: 'Study Buddy', detail: studyBuddyDisclosure, disclosure: undefined },
  { id: 'skills', label: 'Skills', title: 'My skills', detail: 'Python (basics and core programming). CLI Basics (terminal navigation, file operations, running scripts). Git & GitHub Basics (clone, status, add, commit, push, pull, branching and PR basics).', disclosure: undefined },
  { id: 'resume', label: 'Resume', title: 'Resume', detail: 'Education, skills and project experience in one place.', disclosure: undefined },
] as const

export default function LaptopHero() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const screen = screens[active]

  return (
    <div className="laptop-card">
      <div className="laptop-card__header">
        <span className="laptop-card__label"><span className="laptop-card__dot" /> Portfolio workspace</span>
        <span className="laptop-card__index">Interactive</span>
      </div>
      <div className={`laptop-stage${playing ? ' is-playing' : ''}`}>
        <div className="laptop-float">
          <div className="laptop-model">
            <div className="laptop-lid">
              <div className="laptop-camera" />
              <div className="laptop-screen">
                <div className="screen-top">
                  <span className="screen-brand"><span className="screen-logo">A</span> Ankit’s workspace</span>
                  <button type="button" className="screen-play" aria-label={playing ? 'Pause laptop animation' : 'Play laptop animation'} onClick={() => setPlaying(p => !p)}>
                    {playing ? <Pause size={13} /> : <Play size={13} />}
                  </button>
                </div>
                <nav className="screen-nav" aria-label="Laptop workspace">
                  {screens.map((item, index) => (
                    <button key={item.id} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{item.label}</button>
                  ))}
                </nav>
                <div className="screen-content" aria-live="polite">
                  <span className="screen-eyebrow">Portfolio / {screen.label}</span>
                  <strong>{screen.title}</strong>
                  <span className="screen-subtitle">{screen.detail}</span>
                  {screen.disclosure && <span className="screen-subtitle">{screen.disclosure}</span>}
                  <a href={`#${screen.id}`}>Explore {screen.label} <ArrowUpRight size={13} aria-hidden="true" /></a>
                </div>
              </div>
            </div>
            <div className="laptop-base" aria-hidden="true">
              <div className="laptop-keyboard">
                {[14, 14, 13, 10].map((count, row) => (
                  <div className="laptop-keyrow" key={row} style={{ gridTemplateColumns: `repeat(${count}, 1fr)` }}>
                    {Array.from({ length: count }, (_, key) => <i key={key} />)}
                  </div>
                ))}
              </div>
              <div className="laptop-trackpad" />
            </div>
          </div>
        </div>
      </div>
      <div className="laptop-caption">Choose a section on the screen to explore.</div>
    </div>
  )
}
