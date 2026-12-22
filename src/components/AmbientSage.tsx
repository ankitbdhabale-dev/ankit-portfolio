import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import './AmbientSage.css'

// Fixed positions and negative delays keep the field evenly populated from first paint.
const petals = Array.from({ length: 29 }, (_, i) => {
  const foreground = i % 7 === 0
  const duration = foreground ? 17 + i % 5 : 23 + (i * 7) % 18
  return {
    foreground,
    style: {
      left: `${((i * 17) % 29 + .5) / 29 * 100}%`,
      '--petal-size': `${foreground ? 16 + i % 5 : 6 + (i * 3) % 9}px`,
      '--duration': `${duration}s`,
      '--delay': `-${((i * .6180339) % 1) * duration}s`,
      '--wind': `${(i % 2 ? 1 : -1) * (22 + (i * 13) % 48)}px`,
      '--alpha': foreground ? .48 : .23 + (i % 5) * .045,
      '--tilt': `${i * 37 % 360}deg`,
      '--spin': `${i % 2 ? 420 : -360}deg`,
    } as CSSProperties,
  }
})

export default function AmbientSage() {
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let x = 0, y = 0, tx = 0, ty = 0
    let visible = false
    const tick = () => {
      frame = 0
      const el = ring.current
      if (!el || !visible) return
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.2) frame = requestAnimationFrame(tick)
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !ring.current) return
      tx = event.clientX
      ty = event.clientY
      if (!visible) {
        x = tx
        y = ty
        visible = true
        ring.current.classList.add('is-visible')
      }
      ring.current.classList.toggle('is-over-link', Boolean((event.target as Element | null)?.closest('a, button')))
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const hide = () => {
      visible = false
      ring.current?.classList.remove('is-visible', 'is-over-link')
      cancelAnimationFrame(frame)
      frame = 0
    }
    const out = (event: PointerEvent) => { if (!event.relatedTarget) hide() }
    const sync = () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerout', out)
      window.removeEventListener('blur', hide)
      hide()
      if (media.matches) {
        window.addEventListener('pointermove', move, { passive: true })
        document.addEventListener('pointerout', out)
        window.addEventListener('blur', hide)
      }
    }
    sync()
    media.addEventListener('change', sync)
    return () => {
      media.removeEventListener('change', sync)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerout', out)
      window.removeEventListener('blur', hide)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div className="sakura-petal-field" aria-hidden="true">
        {petals.map((petal, i) => (
          <span className={`viewport-petal${petal.foreground ? ' viewport-petal--near' : ''}`} style={petal.style} key={i}>
            <svg viewBox="0 0 20 26">
              <path d="M10 25C4 21 0 12 3 5c2-4 5-4 7-1 3-4 6-3 8 1 3 7-1 16-8 20Z" fill={['#d4a09e', '#e0b1a7', '#c99395'][i % 3]} />
              <path d="M10 23Q8 13 10 6" fill="none" stroke="#b87f83" strokeWidth=".8" opacity=".55" />
            </svg>
          </span>
        ))}
      </div>
      <div className="sage-cursor" ref={ring} aria-hidden="true"><span /></div>
    </>
  )
}
