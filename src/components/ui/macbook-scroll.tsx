import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type MacbookScrollProps = {
  src?: string
  alt?: string
  children?: ReactNode
}

const KEY_ROWS = [14, 14, 13, 10]

export function MacbookScroll({ src, alt, children }: MacbookScrollProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const lidRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    const lid = lidRef.current
    if (!stage || !lid) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        lid,
        { rotateX: -28, scale: 0.96, y: 10 },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          ease: 'power1.out',
          transformOrigin: 'bottom center',
          transformPerspective: 1400,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: stage,
            start: 'top 88%',
            end: 'top 36%',
            scrub: 0.65,
          },
        },
      )
    })

    return () => media.revert()
  }, [])

  return (
    <div
      ref={stageRef}
      className="mx-auto w-full max-w-[780px] select-none [perspective:1400px]"
    >
      {/* Screen Lid */}
      <div
        ref={lidRef}
        className="relative mx-auto w-[88%] origin-bottom rounded-t-[14px] border border-[#819279] bg-[#a5b29d] p-[2%] pb-[2.4%] shadow-md sm:w-[86%] sm:rounded-t-[20px]"
      >
        <div
          className="mx-auto mb-[1.4%] h-[4px] w-[4px] rounded-full bg-[#708167] sm:h-[5px] sm:w-[5px]"
          aria-hidden="true"
        />
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-line bg-canvas sm:rounded-[6px]">
          {children ? (
            children
          ) : src ? (
            <img
              src={src}
              alt={alt ?? 'MacBook screen preview'}
              className="h-full w-full object-cover object-top"
            />
          ) : null}
        </div>
      </div>

      {/* Hinge Lip */}
      <div
        className="mx-auto h-1.5 w-[92%] rounded-b-sm bg-[#a5b29d] sm:h-2 sm:w-[90%]"
        aria-hidden="true"
      />

      {/* Space-Dark Sage Aluminum Base */}
      <div
        className="relative mx-auto w-full origin-top rounded-t-[3px] rounded-b-[14px] border border-[#819279] bg-[#a5b29d] px-[10%] pt-[2.2%] pb-[2.6%] shadow-md sm:rounded-b-[20px]"
        aria-hidden="true"
      >
        <div className="mx-auto mb-[2.2%] h-1 w-12 rounded-full bg-[#819279] sm:h-1.5 sm:w-16" />

        <div className="flex flex-col gap-[2px] sm:gap-[3px]">
          {KEY_ROWS.map((count, rowIndex) => (
            <div
              key={rowIndex}
              className="grid gap-[2px] sm:gap-[3px]"
              style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: count }, (_, keyIndex) => (
                <span
                  key={keyIndex}
                  className={`block h-1.5 rounded-[1.5px] bg-[#708167] shadow-[0_1px_0_rgba(163,183,155,0.12)] sm:h-2.5 sm:rounded-[2px] ${
                    rowIndex === 3 && keyIndex === Math.floor(count / 2) ? 'col-span-2' : ''
                  }`}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="mx-auto mt-[2.4%] h-4 w-[28%] rounded-[4px] border border-[#819279] bg-[#a0ae98] sm:h-7 sm:rounded-[6px]" />
      </div>
    </div>
  )
}
