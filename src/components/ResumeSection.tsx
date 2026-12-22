import { Download, ExternalLink } from 'lucide-react'
import { profile } from '@/data/profile'

export default function ResumeSection() {
  return (
    <section id="resume" className="border-y border-line bg-surface/90">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-sage uppercase">04 · Resume</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">Resume</h2>
            <p className="mt-3 text-base text-muted">My education, tools, and project-based experience.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="resume-action"><ExternalLink size={16} /> View Resume</a>
            <a href="/resume.pdf" download="Ankit-B-Dhabale-Resume.pdf" className="resume-action resume-action--primary"><Download size={16} /> Download Resume</a>
          </div>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-2">
          <article data-reveal className="resume-panel">
            <h3>Education</h3>
            <p className="mt-3 font-semibold text-ivory">{profile.college}</p>
            <p className="mt-1 text-sm text-muted">{profile.course} · {profile.year}</p>
          </article>
          <article data-reveal className="resume-panel">
            <h3>Skills</h3>
            <div className="mt-3 space-y-2">
              {profile.skills.map(group => (
                <p key={group.category} className="text-sm leading-relaxed text-muted"><strong className="text-ivory">{group.category}</strong> · {group.items.join(', ')}</p>
              ))}
            </div>
          </article>
          <article data-reveal className="resume-panel">
            <h3>Selected Projects</h3>
            <div className="mt-3 space-y-3">
              {profile.projects.map(project => (
                <div key={project.slug}>
                  <p className="font-semibold text-ivory">{project.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{project.description}</p>
                </div>
              ))}
            </div>
          </article>
          <article data-reveal className="resume-panel">
            <h3>Experience</h3>
            <p className="mt-3 font-semibold text-ivory">Independent project work</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">Built Study Buddy and this portfolio while learning full-stack development, responsive interfaces, and version control.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
