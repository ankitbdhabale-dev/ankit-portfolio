import type { CSSProperties } from 'react'
import './SakuraScene.css'

type Point = readonly [number, number]
type Curve = readonly [Point, Point, Point, Point]
type Bough = { curve: Curve; width: number; tips: readonly Point[] }

const trunk: Curve = [[466, 400], [423, 335], [461, 273], [392, 208]]
const boughs: Bough[] = [
  {
    curve: [[407, 231], [327, 185], [195, 116], [55, 91]], width: 11,
    tips: [[53, 91], [81, 72], [112, 92], [137, 54], [166, 77], [176, 125], [112, 124]],
  },
  {
    curve: [[310, 166], [279, 122], [242, 86], [249, 38]], width: 7,
    tips: [[195, 43], [221, 62], [250, 38], [277, 63], [307, 40], [212, 110], [257, 108]],
  },
  {
    curve: [[421, 248], [426, 165], [397, 94], [369, 38]], width: 8,
    tips: [[336, 61], [369, 38], [400, 69], [374, 98], [398, 132], [363, 151]],
  },
  {
    curve: [[413, 236], [369, 185], [319, 182], [297, 100]], width: 7,
    tips: [[297, 100], [337, 105], [325, 149]],
  },
]

function random(seed: number) {
  let state = seed
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

function pointAt(c: Curve, t: number): Point {
  const s = 1 - t
  return [
    s ** 3 * c[0][0] + 3 * s * s * t * c[1][0] + 3 * s * t * t * c[2][0] + t ** 3 * c[3][0],
    s ** 3 * c[0][1] + 3 * s * s * t * c[1][1] + 3 * s * t * t * c[2][1] + t ** 3 * c[3][1],
  ]
}

function offsetAt(c: Curve, t: number, distance: number): Point {
  const p = pointAt(c, t)
  const a = pointAt(c, Math.max(0, t - .002))
  const b = pointAt(c, Math.min(1, t + .002))
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  return [p[0] - (b[1] - a[1]) / length * distance, p[1] + (b[0] - a[0]) / length * distance]
}

const coord = (p: Point) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`
const taper = (width: number, t: number) => width * (1 - .91 * t) ** .8

function branchShape(c: Curve, width: number) {
  const side = (sign: number) => Array.from({ length: 25 }, (_, i) => {
    const t = i / 24
    return offsetAt(c, t, sign * taper(width, t) * (1 + .035 * Math.sin(t * 19)))
  })
  return `M${side(1).map(coord).join(' L')} L${side(-1).reverse().map(coord).join(' L')} Z`
}

function barkMarks(c: Curve, width: number, seed: number) {
  const rand = random(seed)
  return Array.from({ length: width > 10 ? 32 : 12 }, (_, i) => {
    const start = rand() * .86
    const end = Math.min(.99, start + .025 + rand() * .16)
    const side = (rand() * 1.7 - .85)
    const points = Array.from({ length: 6 }, (_, j) => {
      const t = start + (end - start) * j / 5
      return offsetAt(c, t, taper(width, t) * (side + .035 * Math.sin(j * 1.7 + i)))
    })
    return { d: `M${points.map(coord).join(' L')}`, light: i % 3 === 0, width: .35 + rand() * .65 }
  })
}

function Branch({ curve, width, seed }: { curve: Curve; width: number; seed: number }) {
  return (
    <g>
      <path d={branchShape(curve, width)} fill="url(#sakura-bark)" />
      {width > 4 && barkMarks(curve, width, seed).map((mark, i) => (
        <path key={i} d={mark.d} stroke={mark.light ? '#c0ad94' : '#514c40'} strokeWidth={mark.width} strokeLinecap="round" opacity=".55" />
      ))}
    </g>
  )
}

function makeTips(bough: Bough, seed: number) {
  const rand = random(seed)
  return bough.tips.map(([x, y], index) => {
    // Attach each twig to the closest point on its parent limb.
    let nearest = 0
    let distance = Infinity
    for (let i = 1; i <= 20; i++) {
      const p = pointAt(bough.curve, i / 21)
      const d = Math.hypot(p[0] - x, p[1] - y)
      if (d < distance) { distance = d; nearest = i / 21 }
    }
    const root = pointAt(bough.curve, nearest)
    const dx = x - root[0]
    const dy = y - root[1]
    const twig: Curve = [root, [root[0] + dx * .35, root[1] + dy * .25 - 5], [x - dx * .2, y - dy * .2 - 3], [x, y]]
    const flowers = Array.from({ length: 20 }, (_, j) => {
      const angle = j * 2.39996 + rand() * .45
      const radius = (8 + rand() * 18) * Math.sqrt((j + 1) / 20)
      return {
        x: x + Math.cos(angle) * radius * 1.14,
        y: y + Math.sin(angle) * radius * .78,
        scale: .38 + rand() * .48,
        rotation: rand() * 360,
        shade: Math.floor(rand() * 3),
      }
    }).sort((a, b) => a.y - b.y)
    return { twig, flowers, x, y, angle: index * 47 + seed }
  })
}

const artwork = boughs.map((bough, i) => ({
  ...bough,
  details: makeTips(bough, 71 + i * 137),
  sway: {
    '--pivot-x': `${bough.curve[0][0]}px`,
    '--pivot-y': `${bough.curve[0][1]}px`,
    '--sway-time': `${6 + i * 1.3}s`,
    '--sway-delay': `-${i * 1.7}s`,
  } as CSSProperties,
}))

export default function SakuraScene() {
  return (
    <div className="sakura-scene" aria-hidden="true">
      <svg viewBox="0 0 440 390" preserveAspectRatio="xMaxYMin meet" fill="none" className="sakura-art">
        <defs>
          <linearGradient id="sakura-bark" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ad9b83" />
            <stop offset=".38" stopColor="#887968" />
            <stop offset=".72" stopColor="#6d6153" />
            <stop offset="1" stopColor="#96856f" />
          </linearGradient>
          {[
            ['#f1d9c9', '#d9a9a5', '#b98283'],
            ['#f4e1d1', '#e3bcb1', '#c18d8b'],
            ['#e8c4b8', '#cf9998', '#ad777b'],
          ].map(([light, mid, shade], i) => (
            <radialGradient key={i} id={`sakura-petal-shade-${i}`} cx=".36" cy=".24" r=".88">
              <stop stopColor={light} />
              <stop offset=".58" stopColor={mid} />
              <stop offset="1" stopColor={shade} />
            </radialGradient>
          ))}
          {[0, 1, 2].map(shade => (
            <g id={`sakura-bloom-${shade}`} key={shade}>
              {[0, 72, 144, 216, 288].map(angle => (
                <g key={angle} transform={`rotate(${angle})`}>
                  <path d="M0 1C-3-1-6-4-5-8c.5-3 3-4 5-1 2-3 4-2 5 0 2 4-1 8-5 10Z" fill={`url(#sakura-petal-shade-${shade})`} />
                  <path d="M0-1Q-2-4-2-7M0-1Q1-4 2-7" stroke="#b98380" strokeWidth=".45" opacity=".55" />
                </g>
              ))}
              <circle r="2.1" fill="#a66e68" />
              {[0, 60, 120, 180, 240, 300].map(angle => (
                <g key={angle} transform={`rotate(${angle})`}>
                  <path d="M0 0L.5-3.8" stroke="#e4c193" strokeWidth=".65" />
                  <circle cx=".5" cy="-3.8" r=".75" fill="#f2d8a5" />
                </g>
              ))}
            </g>
          ))}
          <g id="sakura-foliage">
            <path d="M0 0Q-7-9 2-19Q9-9 0 0Z" fill="#8c9a78" />
            <path d="M0 0L2-16" stroke="#687b60" strokeWidth=".8" />
          </g>
        </defs>
        <Branch curve={trunk} width={22} seed={401} />
        {artwork.map((bough, i) => (
          <g key={i} className="sakura-bough" style={bough.sway}>
            <Branch curve={bough.curve} width={bough.width} seed={i * 61 + 19} />
            {bough.details.map((tip, j) => (
              <g key={j}>
                <Branch curve={tip.twig} width={1.7} seed={i * 53 + j * 11 + 7} />
                <g stroke="#938471" strokeWidth=".85" strokeLinecap="round" opacity=".8">
                  {[-1, 1].map(side => {
                    const fork = pointAt(tip.twig, .58)
                    const endX = tip.x + side * 15
                    const endY = tip.y - 7 - (j % 3) * 3
                    return <path key={side} d={`M${coord(fork)} Q${tip.x + side * 7},${tip.y + 5} ${endX},${endY}`} />
                  })}
                </g>
                <g transform={`translate(${tip.x} ${tip.y}) rotate(${tip.angle})`} opacity=".85">
                  <use href="#sakura-foliage" transform="translate(5 7) rotate(55) scale(.7)" />
                  <use href="#sakura-foliage" transform="translate(-4 5) rotate(-55) scale(.55)" />
                </g>
                {tip.flowers.map((flower, k) => (
                  <use key={k} href={`#sakura-bloom-${flower.shade}`}
                    transform={`translate(${flower.x} ${flower.y}) rotate(${flower.rotation}) scale(${flower.scale})`} />
                ))}
              </g>
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}
