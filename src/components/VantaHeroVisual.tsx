import { useEffect, useRef } from 'react'
import { BookOpen, Code2, Cpu, Terminal } from 'lucide-react'
import { profile } from '@/data/profile'

export default function VantaHeroVisual() {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)')
    let effect: { destroy: () => void } | undefined
    let generation = 0

    const sync = async () => {
      const current = ++generation
      effect?.destroy()
      effect = undefined
      if (!media.matches || !layerRef.current) return

      try {
        const [netModule, three] = await Promise.all([
          import('vanta/dist/vanta.net.min'),
          import('three'),
        ])
        if (generation !== current || !layerRef.current) return
        effect = netModule.default({
          el: layerRef.current,
          THREE: three,
          backgroundColor: 0x132018,
          color: 0x76997a,
          points: 7,
          maxDistance: 20,
          spacing: 24,
          mouseControls: false,
          touchControls: false,
          gyroControls: false,
        })
      } catch {
        // Static grid and radial glow remain visible when WebGL is unavailable.
      }
    }

    void sync()
    media.addEventListener('change', sync)
    return () => {
      generation++
      media.removeEventListener('change', sync)
      effect?.destroy()
    }
  }, [])

  return (
    <div className="relative isolate overflow-hidden rounded-2xl border border-line-strong/80 bg-[#132018] p-5 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)] sm:p-6">
      {/* Subtle WebGL Vanta mesh (desktop only) */}
      <div ref={layerRef} className="pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />

      {/* Static fallback texture & subtle vignette */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 20%, rgba(184,201,169,0.22), transparent 55%), linear-gradient(to right, rgba(184,201,169,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,201,169,0.12) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 32px 32px, 32px 32px',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-canvas/35 via-canvas/20 to-canvas/85"
        aria-hidden="true"
      />

      {/* Authentic 1st-year CS student log card */}
      <div className="relative z-10 flex flex-col gap-5">
        <div className="flex items-center justify-between border-b border-line/80 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-sage-muted/70" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-sage/60" aria-hidden="true" />
            <span className="ml-1.5 font-mono text-xs text-muted">
              ankit@newtoon:~
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/25 bg-forest/70 px-2.5 py-0.5 font-mono text-[11px] text-sage-bright">
            <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
            Year 1
          </span>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-line/90 bg-canvas/70 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-sage uppercase">
              <Terminal size={13} aria-hidden="true" />
              <span>Current Track</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-ivory sm:text-base">
              {profile.course}
            </p>
            <p className="mt-0.5 text-xs text-muted sm:text-sm">{profile.college}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-line/90 bg-canvas/70 p-3.5 backdrop-blur-sm">
              <div className="flex items-center gap-2 font-mono text-[11px] text-sage">
                <Code2 size={13} aria-hidden="true" />
                <span>Frontend</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ivory/90">
                React, TypeScript &amp; clean UI systems
              </p>
            </div>

            <div className="rounded-xl border border-line/90 bg-canvas/70 p-3.5 backdrop-blur-sm">
              <div className="flex items-center gap-2 font-mono text-[11px] text-sage">
                <Cpu size={13} aria-hidden="true" />
                <span>AI / ML</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ivory/90">
                Python, FastAPI &amp; study tooling
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-sage/25 bg-forest/55 p-3.5 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sage-bright">
                <BookOpen size={13} aria-hidden="true" />
                Latest Shipped
              </span>
              <span className="font-mono text-[11px] text-sage">Study Buddy</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-sage/90">
              Upload course PDFs and query matching passages in real time.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
