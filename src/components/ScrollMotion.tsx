import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollMotion() {
  useEffect(() => {
    const media = gsap.matchMedia()
    let lenisInstance: Lenis | null = null
    let cleanupAnchors: (() => void) | null = null

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.09,
        smoothWheel: true,
      })
      lenisInstance = lenis

      const onLenisScroll = () => ScrollTrigger.update()
      const onTick = (time: number) => lenis.raf(time * 1000)

      lenis.on('scroll', onLenisScroll)
      gsap.ticker.add(onTick)
      gsap.ticker.lagSmoothing(0)

      const onAnchorClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement | null
        const link = target?.closest('a[href^="#"]') as HTMLAnchorElement | null
        if (!link) return

        const hash = link.getAttribute('href')
        if (!hash || hash === '#') return

        const destination = document.querySelector(hash)
        if (!destination) return

        event.preventDefault()
        lenis.scrollTo(destination as HTMLElement, {
          offset: hash === '#home' ? 0 : -76,
          duration: 1.0,
        })
        if (window.location.hash !== hash) {
          window.history.pushState(null, '', hash)
        }
      }

      document.addEventListener('click', onAnchorClick)
      cleanupAnchors = () => document.removeEventListener('click', onAnchorClick)

      gsap.utils.toArray<HTMLElement>('[data-hero-reveal]').forEach((el, index) => {
        gsap.fromTo(
          el,
          { y: 12, opacity: 0.88 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            delay: index * 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 16, opacity: 0.01 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        )
      })

      ScrollTrigger.refresh()

      return () => {
        cleanupAnchors?.()
        cleanupAnchors = null
        gsap.ticker.remove(onTick)
        gsap.ticker.lagSmoothing(500, 33)
        lenis.off('scroll', onLenisScroll)
        lenis.destroy()
        lenisInstance = null
      }
    })

    return () => {
      cleanupAnchors?.()
      lenisInstance?.destroy()
      media.revert()
    }
  }, [])

  return null
}
