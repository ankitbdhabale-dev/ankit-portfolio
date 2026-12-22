import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '@/data/profile'

const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Resume', href: '#resume', id: 'resume' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('home')
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node | null)) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-line bg-surface"
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="group inline-flex min-h-[44px] items-center gap-3 no-underline"
          aria-label="Ankit B Dhabale — Home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-sage/30 bg-forest font-mono text-xs font-semibold tracking-wider text-sage shadow-sm transition-colors duration-200 group-hover:border-sage/60 group-hover:bg-surface-elevated">
            {profile.initials}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-ivory sm:text-base">
              {profile.shortName}
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              CS · AI/ML
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            const isContact = item.id === 'contact'
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={
                  isContact
                    ? 'ml-2 inline-flex min-h-[40px] items-center rounded-full bg-sage px-4 py-2 text-sm font-semibold text-canvas no-underline transition-colors duration-200 hover:bg-sage-bright'
                    : `inline-flex min-h-[40px] items-center rounded-lg px-3.5 py-2 text-sm font-medium no-underline transition-colors duration-200 ${
                        isActive
                          ? 'bg-surface-elevated text-sage-bright'
                          : 'text-muted hover:bg-surface-elevated/70 hover:text-ivory'
                      }`
                }
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-surface text-sage transition-colors hover:border-line-strong hover:bg-surface-elevated lg:hidden"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} strokeWidth={1.9} /> : <Menu size={20} strokeWidth={1.9} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line bg-surface px-4 py-3 shadow-2xl lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium no-underline transition-colors ${
                    isActive
                      ? 'bg-surface-elevated text-sage-bright'
                      : 'text-muted hover:bg-surface-elevated/70 hover:text-ivory'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
                  )}
                </a>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
