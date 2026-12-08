import { useEffect, useRef } from 'react'
import { STAGES } from '../../content'
import { onFrame } from '../../lib/scroll'
import { LAST, pathProgress } from './progress'

// A metro-style line map of the journey, from home in Bhaktapur to Vrit. Schematic, not to scale:
// it shows the order of stops, not real locations. A train rides to the stop you're reading.

const W = 400
const H = 463
// route polyline (45°/90° bends only); stations sit on some of these points
const PTS: [number, number][] = [[318, 404], [318, 352], [262, 296], [110, 296], [110, 214], [190, 134], [300, 134]]
// stage index (oldest → now) → point index
const STOP = [2, 3, 4, 4, 6]
const STATIONS: { p: number; stages: number[]; label: string; side: 'l' | 'r' | 'b' | 't' }[] = [
  { p: 2, stages: [0], label: 'Modern College', side: 'r' },
  { p: 3, stages: [1], label: 'Orchid College', side: 'b' },
  { p: 4, stages: [2, 3], label: 'Goodwish', side: 'r' },
  { p: 6, stages: [4], label: 'Vrit', side: 't' },
]

const CUM = PTS.reduce<number[]>((acc, p, i) => {
  acc.push(i ? acc[i - 1] + Math.hypot(p[0] - PTS[i - 1][0], p[1] - PTS[i - 1][1]) : 0)
  return acc
}, [])
const LINE = PTS.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')

function pointAt(len: number): [number, number] {
  let i = 1
  while (i < PTS.length - 1 && CUM[i] < len) i++
  const k = (len - CUM[i - 1]) / (CUM[i] - CUM[i - 1] || 1)
  return [PTS[i - 1][0] + (PTS[i][0] - PTS[i - 1][0]) * k, PTS[i - 1][1] + (PTS[i][1] - PTS[i - 1][1]) * k]
}

const years = (st: number[]) => {
  const a = STAGES[st[0]], b = STAGES[st[st.length - 1]]
  return st.length > 1 ? `${a.year} — ${b.when.split('—')[1].trim()}` : a.when
}

export default function RouteMap({ ai }: { ai: number }) {
  const train = useRef<SVGGElement>(null)

  useEffect(
    () =>
      onFrame(() => {
        const a = Math.max(0, Math.min(LAST, pathProgress.a))
        const i = Math.min(LAST - 1, Math.floor(a))
        const f = a - i
        const len = CUM[STOP[i]] + (CUM[STOP[i + 1]] - CUM[STOP[i]]) * f
        const [x, y] = pointAt(len)
        train.current?.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`)
      }),
    [],
  )

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" role="img" aria-label="Route map from Bhaktapur to Vrit Technologies, one stop per stage">
      <defs>
        <pattern id="route-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".9" fill="rgba(236,235,230,.08)" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#route-dots)" />

      {/* onward, dashed */}
      <path d={`M300 134H372`} stroke="rgba(255,90,31,.45)" strokeWidth="5" strokeDasharray="2 7" strokeLinecap="round" className="fade-late" />
      <text x="372" y="160" textAnchor="end" className="svg-mono fade-late" fill="rgba(236,235,230,.4)">NEXT →</text>

      <path d={LINE} fill="none" stroke="rgba(255,90,31,.18)" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
      <path d={LINE} pathLength={1} className="draw" fill="none" stroke="#ff5a1f" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />

      {/* origin */}
      <rect x="306" y="400" width="24" height="9" rx="2" fill="#ecebe6" stroke="#0b0b0a" strokeWidth="2" />
      <text x="296" y="402" textAnchor="end" className="svg-mono" fill="rgba(236,235,230,.55)">HOME</text>
      <text x="296" y="418" textAnchor="end" className="svg-serif" fill="#ecebe6">Bhaktapur</text>

      {STATIONS.map((s) => {
        const [x, y] = PTS[s.p]
        const on = s.stages.includes(ai)
        const now = s.stages.includes(LAST)
        const lx = s.side === 'r' ? x + 16 : s.side === 'l' ? x - 16 : x
        const ly = s.side === 'b' ? y + 24 : s.side === 't' ? y - 30 : s.p === 4 ? y + 10 : y - 2
        const anchor = s.side === 'r' ? 'start' : s.side === 'l' ? 'end' : 'middle'
        return (
          <g key={s.label}>
            {now && <circle cx={x} cy={y} r="9" fill="#ff5a1f" className="svg-pulse" />}
            {s.stages.length > 1 ? (
              <rect x={x - 8} y={y - 14} width="16" height="28" rx="8" fill="#ecebe6" stroke="#0b0b0a" strokeWidth="3" />
            ) : (
              <circle cx={x} cy={y} r={now ? 9 : 7.5} fill="#ecebe6" stroke="#0b0b0a" strokeWidth="3" />
            )}
            <g textAnchor={anchor} opacity={on ? 1 : 0.6} className="transition-opacity duration-300">
              <text x={lx} y={ly} className="svg-serif" fill="#ecebe6">{s.label}</text>
              <text x={lx} y={ly + 14} className="svg-mono" fill={now ? '#ff5a1f' : 'rgba(236,235,230,.5)'}>
                {now ? 'NOW · ' : ''}{years(s.stages)}
              </text>
            </g>
          </g>
        )
      })}

      <g ref={train}>
        <circle r="11" fill="rgba(236,235,230,.12)" />
        <circle r="4.6" fill="#0b0b0a" stroke="#ecebe6" strokeWidth="2" />
      </g>

      <text x="22" y="34" className="svg-mono" fill="rgba(236,235,230,.45)">LINE 1 · BHAKTAPUR → VRIT</text>
      <text x="22" y={H - 22} className="svg-mono" fill="rgba(236,235,230,.3)">SCHEMATIC · NOT TO SCALE</text>
    </svg>
  )
}
