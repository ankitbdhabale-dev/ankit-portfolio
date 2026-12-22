import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Wrench,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import ScrollMotion from '@/components/ScrollMotion'
import AmbientSage from '@/components/AmbientSage'
import SakuraScene from '@/components/SakuraScene'
import ResumeSection from '@/components/ResumeSection'
import LaptopHero from '@/components/LaptopHero'
import MacbookScrollDemo from '@/components/macbook-scroll-demo'
import { profile } from '@/data/profile'

const SKILL_ICONS = [Code2, Cpu, Sparkles, Wrench] as const

export default function App() {
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2400)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <div className="relative isolate min-h-dvh text-ivory">
      <AmbientSage />
      <ScrollMotion />
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <Navbar />

      <main id="main" className="relative">
        {/* Hero */}
        <section
          id="home"
          className="hero-layout relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pt-20 lg:pb-24"
        >
          <SakuraScene />
          <div className="hero-copy lg:col-span-6">
            <div
              data-hero-reveal
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-sage"
            >
              <span className="h-2 w-2 rounded-full bg-sage" aria-hidden="true" />
              <span>
                {profile.year} · {profile.course}
              </span>
            </div>

            <h1
              data-hero-reveal
              className="mt-6 font-serif text-5xl leading-[0.98] font-semibold tracking-tight text-ivory sm:text-6xl lg:text-7xl"
            >
              Ankit B{' '}
              <span className="block italic font-medium text-sage">
                Dhabale.
              </span>
            </h1>

            <p
              data-hero-reveal
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {profile.heroSummary}
            </p>

            <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-sage px-5 py-3 text-sm font-semibold text-canvas no-underline shadow-sm transition-colors duration-200 hover:bg-sage-bright"
              >
                <span>View Projects</span>
                <ArrowDownRight size={17} strokeWidth={2} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ivory no-underline transition-colors duration-200 hover:border-sage/50 hover:bg-surface-elevated"
              >
                <span>Contact Me</span>
                <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            <div
              data-hero-reveal
              className="mt-7 flex flex-wrap items-center gap-5 border-t border-line pt-5 text-sm font-medium text-muted"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 no-underline transition-colors hover:text-sage-bright"
              >
                <Github size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 no-underline transition-colors hover:text-sage-bright"
              >
                <Linkedin size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            data-hero-reveal
            className="hero-device mx-auto w-full max-w-[520px] lg:col-span-6 lg:max-w-none"
          >
            <LaptopHero />
          </div>
        </section>

        {/* Academic Info Strip */}
        <section aria-label="Academic background" className="border-y border-line bg-surface">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-line px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
            <div className="py-5 md:pr-6">
              <p className="font-mono text-xs tracking-wider text-sage uppercase">College</p>
              <p className="mt-1 text-base font-semibold text-ivory">{profile.college}</p>
            </div>
            <div className="py-5 md:px-6">
              <p className="font-mono text-xs tracking-wider text-sage uppercase">Course</p>
              <p className="mt-1 text-base font-semibold text-ivory">{profile.course}</p>
            </div>
            <div className="py-5 md:pl-6">
              <p className="font-mono text-xs tracking-wider text-sage uppercase">Current Focus</p>
              <p className="mt-1 text-base font-semibold text-ivory">
                {profile.year} · Web &amp; AI Learning Tools
              </p>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div data-reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-sage uppercase">
                01 · About Me
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
                Learning CS through the things I build.
              </h2>
            </div>

            <div className="space-y-5 text-base leading-[1.75] text-muted sm:text-lg lg:col-span-8">
              <p>
                I&apos;m <strong className="font-semibold text-ivory">{profile.name}</strong>, a
                first-year Computer Science student specializing in AI/ML at{' '}
                <strong className="font-semibold text-ivory">{profile.college}</strong>.
              </p>
              <p>
                I started building Study Buddy because I wanted an easier way to revisit my notes. Working on it taught me how a React interface connects to a Python API, and how much detail goes into making a small tool feel useful.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-3">
                {profile.learningApproach.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-line bg-surface p-4"
                  >
                    <h3 className="text-sm font-semibold text-sage-bright">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-y border-line bg-surface/65 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div data-reveal className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-sage uppercase">
                02 · Skills &amp; Stack
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
                Tools I&apos;m actively using and learning.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                These are the tools I’ve used in projects or am currently learning through coursework and practice.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {profile.skills.map((group, idx) => {
                const Icon = SKILL_ICONS[idx % SKILL_ICONS.length]
                return (
                  <article
                    key={group.category}
                    data-reveal
                    className="rounded-2xl border border-line bg-surface-elevated/55 p-6 transition-colors duration-200 hover:border-line-strong sm:p-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-ivory">
                          {group.category}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">
                          {group.description}
                        </p>
                      </div>
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-sage/20 bg-forest text-sage"
                        aria-hidden="true"
                      >
                        <Icon size={20} strokeWidth={1.8} />
                      </span>
                    </div>

                    <ul
                      className="mt-5 flex flex-wrap gap-2"
                      aria-label={`${group.category} skills`}
                    >
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-lg border border-line-strong/80 bg-canvas/80 px-3 py-1.5 text-xs font-medium text-sage-bright sm:text-sm"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div data-reveal className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-sage uppercase">
              03 · Projects
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
              What I&apos;ve built so far.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              A few projects that show what I’ve been learning, from connecting an API to polishing an interface.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {profile.projects.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between rounded-2xl border border-line-strong bg-surface p-6 sm:p-8"
              >
                <div>
                  <span className="inline-flex items-center rounded-full border border-sage/25 bg-forest/70 px-3 py-1 font-mono text-xs font-medium text-sage-bright">
                    {project.badge}
                  </span>

                  <h3 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ivory sm:text-3xl">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {project.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-ivory">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed text-muted">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-line bg-canvas/80 px-2.5 py-1 font-mono text-xs font-medium text-sage"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                        rel={project.liveUrl.startsWith('http') ? 'noreferrer' : undefined}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-sage px-4 py-2 text-sm font-semibold text-canvas no-underline transition-colors duration-200 hover:bg-sage-bright"
                      >
                        <span>{project.liveLabel ?? 'Live Demo'}</span>
                        <ExternalLink size={15} strokeWidth={2} aria-hidden="true" />
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-line-strong bg-canvas px-4 py-2 text-sm font-semibold text-ivory no-underline transition-colors duration-200 hover:border-sage/50 hover:bg-surface-elevated"
                      >
                        <Github size={16} strokeWidth={1.8} aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div data-reveal>
            <MacbookScrollDemo />
          </div>
        </section>

        <ResumeSection />

        {/* Contact */}
        <section id="contact" className="border-t border-line bg-forest/55 text-ivory">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-sage uppercase">
                05 · Contact
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
                Let&apos;s connect and talk about building.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
                I&apos;m always glad to connect with fellow students, developers, and builders
                working on web software or AI/ML learning tools. Reach out directly via email or
                social links.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-6">
              <div className="flex flex-col gap-2 sm:flex-row">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-h-[52px] flex-1 items-center justify-between gap-3 rounded-xl border border-line-strong bg-canvas/85 px-4 py-3 text-sm font-medium text-ivory no-underline transition-colors hover:border-sage/50 hover:bg-surface sm:text-base"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Mail
                      size={19}
                      strokeWidth={1.8}
                      className="shrink-0 text-sage"
                      aria-hidden="true"
                    />
                    <span className="truncate">{profile.email}</span>
                  </span>
                  <ArrowUpRight size={17} className="shrink-0 text-sage" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copiedEmail ? 'Email copied to clipboard' : 'Copy email address'}
                  className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-sage px-4 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-sage-bright"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={17} strokeWidth={2} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={17} strokeWidth={1.8} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <span className="sr-only" aria-live="polite">
                {copiedEmail ? 'Email address copied to clipboard.' : ''}
              </span>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-line-strong bg-canvas/85 px-4 py-3 text-sm font-medium text-ivory no-underline transition-colors hover:border-sage/50 hover:bg-surface sm:text-base"
              >
                <span className="flex items-center gap-3">
                  <Github
                    size={19}
                    strokeWidth={1.8}
                    className="shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <span>github.com/ankitbdhabale-dev</span>
                </span>
                <ArrowUpRight size={17} className="shrink-0 text-sage" aria-hidden="true" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-line-strong bg-canvas/85 px-4 py-3 text-sm font-medium text-ivory no-underline transition-colors hover:border-sage/50 hover:bg-surface sm:text-base"
              >
                <span className="flex items-center gap-3">
                  <Linkedin
                    size={19}
                    strokeWidth={1.8}
                    className="shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <span>LinkedIn · Ankit B Dhabale</span>
                </span>
                <ArrowUpRight size={17} className="shrink-0 text-sage" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="portfolio-footer relative border-t border-line bg-forest-deep">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 text-sm text-muted sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-sage/25 bg-forest font-mono text-xs font-semibold text-sage">
              {profile.initials}
            </span>
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            <a href="#home" className="no-underline transition-colors hover:text-sage-bright">
              Home
            </a>
            <a href="#about" className="no-underline transition-colors hover:text-sage-bright">
              About
            </a>
            <a href="#skills" className="no-underline transition-colors hover:text-sage-bright">
              Skills
            </a>
            <a href="#projects" className="no-underline transition-colors hover:text-sage-bright">
              Projects
            </a>
            <a href="#resume" className="no-underline transition-colors hover:text-sage-bright">
              Resume
            </a>
            <a href="#contact" className="no-underline transition-colors hover:text-sage-bright">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Ankit B Dhabale"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-line bg-surface text-sage transition-colors hover:border-line-strong hover:text-sage-bright"
            >
              <Mail size={17} strokeWidth={1.8} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Ankit B Dhabale on GitHub"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-line bg-surface text-sage transition-colors hover:border-line-strong hover:text-sage-bright"
            >
              <Github size={17} strokeWidth={1.8} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Ankit B Dhabale on LinkedIn"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-line bg-surface text-sage transition-colors hover:border-line-strong hover:text-sage-bright"
            >
              <Linkedin size={17} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
