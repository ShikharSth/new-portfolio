import type { CSSProperties } from 'react'
import { STAGES } from '../../content'
import { rng } from '../../lib/canvas'
import { LAST } from './progress'

// Your career as an ascent: each stage is a camp on the way up, Vrit is the current camp,
// and a dashed line keeps going to a higher, unnamed summit. The route draws on as the panel scrolls in.

const W = 400
const H = 463
const CAMPS: [number, number][] = [[58, 404], [122, 336], [186, 266], [246, 200], [300, 138]]
const NEXT: [number, number] = [356, 52]

function jagged(pts: [number, number][], seed: number, amp: number) {
  const r = rng(seed)
  const out: [number, number][] = [pts[0]]
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]
    const nx = -(y1 - y0), ny = x1 - x0
    const len = Math.hypot(nx, ny) || 1
    for (let k = 1; k < 6; k++) {
      const t = k / 6, j = (r() - 0.5) * 2 * amp
      out.push([x0 + (x1 - x0) * t + (nx / len) * j, y0 + (y1 - y0) * t + (ny / len) * j])
    }
    out.push(pts[i])
  }
  return out
}
const d = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')

const ROUTE = d(jagged(CAMPS, 4, 7))
const ONWARD = d(jagged([CAMPS[CAMPS.length - 1], NEXT], 9, 6))
const RANGE = d([[0, H], ...jagged([[0, 300], [70, 250], [150, 196], [230, 150], [300, 96], NEXT, [400, 110]], 21, 12), [W, H]]) + 'Z'
const BACK = d([[0, H], ...jagged([[0, 220], [90, 160], [170, 200], [260, 120], [330, 170], [400, 90]], 33, 10), [W, H]]) + 'Z'

export default function Climb({ ai }: { ai: number }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" role="img" aria-label="Career drawn as a mountain climb, one camp per stage">
      <defs>
        <linearGradient id="climb-range" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#232322" />
          <stop offset="1" stopColor="#151514" />
        </linearGradient>
      </defs>
      {[90, 160, 230, 300, 370].map((y) => (
        <line key={y} x1="0" x2={W} y1={y} y2={y} stroke="rgba(236,235,230,.05)" />
      ))}
      <path d={BACK} fill="#191918" />
      <path d={RANGE} fill="url(#climb-range)" />

      <path d={ROUTE} pathLength={1} className="draw" fill="none" stroke="#ecebe6" strokeWidth="1.6" strokeLinejoin="round" />
      <path d={ONWARD} fill="none" stroke="rgba(236,235,230,.35)" strokeWidth="1.2" strokeDasharray="3 5" className="fade-late" />
      <g className="fade-late">
        <path d={`M${NEXT[0]} ${NEXT[1]}v-18l12 5-12 5`} fill="none" stroke="rgba(236,235,230,.5)" strokeWidth="1.2" />
        <text x={NEXT[0] - 8} y={NEXT[1] + 4} textAnchor="end" className="svg-mono" fill="rgba(236,235,230,.45)">next</text>
      </g>

      {STAGES.map((s, i) => {
        const [x, y] = CAMPS[i]
        const on = i === ai
        const now = i === LAST
        const right = i === 0 // base camp labels to the right (and lower); the rest sit left, clear of the route
        return (
          <g key={s.title} className="pop" style={{ '--i': i } as CSSProperties}>
            {now && <circle cx={x} cy={y} r="5" fill="#ff5a1f" className="svg-pulse" />}
            <circle cx={x} cy={y} r={on ? 5.5 : 4.2} fill={now ? '#ff5a1f' : on ? '#ecebe6' : '#0b0b0a'} stroke={now ? 'none' : 'rgba(236,235,230,.7)'} strokeWidth="1.2" />
            <g transform={`translate(${right ? x + 14 : x - 13} ${right ? y + 12 : y - 12})`} textAnchor={right ? 'start' : 'end'} opacity={on ? 1 : 0.55} className="transition-opacity duration-300">
              <text className="svg-mono" fill={now ? '#ff5a1f' : 'rgba(236,235,230,.6)'}>{s.camp.toUpperCase()} · {s.year}</text>
              <text y="15" className="svg-serif" fill="#ecebe6">{s.short}</text>
            </g>
          </g>
        )
      })}

      <text x="22" y="34" className="svg-mono" fill="rgba(236,235,230,.45)">THE CLIMB SO FAR</text>
      <text x={W - 22} y={H - 22} textAnchor="end" className="svg-mono" fill="rgba(236,235,230,.35)">ALT. ↑ EXPERIENCE</text>
    </svg>
  )
}
