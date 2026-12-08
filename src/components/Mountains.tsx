import type { CSSProperties } from 'react'
import { H, W, ridge } from '../lib/ridge'
import type { RidgeOpts } from '../lib/ridge'

// far → near. `k` = how many vh the layer climbs as the hero scrolls (parallax depth).
// `shade` = [dx, dy, opacity]: the range is re-drawn shifted right/down in shadow and clipped to itself,
// which leaves a sunlit strip on every left-facing slope (light comes from the upper left).
type Layer = RidgeOpts & {
  id: string
  k: number
  top: string
  bot: string
  shade?: [number, number, number]
  rim?: boolean
  ext?: boolean
}

const LAYERS: Layer[] = [
  { id: 'm0', seed: 11, base: 540, amp: 96, rough: 0.62, k: 5, top: '#9a9da0', bot: '#5e6164', rim: true, snow: 385, shade: [170, 34, 0.46],
    peaks: [[0.07, 90, 200], [0.22, 200, 260], [0.5, 400, 420], [0.63, 210, 190], [0.8, 250, 250], [0.97, 120, 190]] },
  { id: 'm1', seed: 29, base: 620, amp: 80, rough: 0.6, k: 14, top: '#4b4e51', bot: '#36383b', shade: [120, 20, 0.3],
    peaks: [[0.1, 90, 230], [0.34, 120, 260], [0.6, 60, 200], [0.88, 140, 260]] },
  { id: 'm2', seed: 7, base: 700, amp: 70, rough: 0.6, k: 32, top: '#292b2d', bot: '#1f2022', shade: [90, 14, 0.26],
    peaks: [[0.02, 110, 260], [0.27, 70, 280], [0.74, 100, 300]] },
  { id: 'm3', seed: 53, base: 790, amp: 60, rough: 0.62, k: 58, top: '#171818', bot: '#121313',
    peaks: [[0.15, 60, 260], [0.55, 90, 320], [0.95, 70, 240]] },
  { id: 'm4', seed: 97, base: 865, amp: 46, rough: 0.64, k: 102, top: '#0b0b0a', bot: '#0b0b0a', ext: true,
    peaks: [[0.38, 70, 300], [0.82, 55, 260]] },
]

const SHAPES = LAYERS.map((l) => ({ ...l, ...ridge(l) }))

function Range({ l, i }: { l: (typeof SHAPES)[number]; i: number }) {
  return (
    <div className="mtn" style={{ '--k': l.k, '--i': i } as CSSProperties}>
      <svg className="mtn-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id={`${l.id}-g`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={l.top} />
            <stop offset="1" stopColor={l.bot} />
          </linearGradient>
          {l.cap && (
            <linearGradient id={`${l.id}-s`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4f1eb" />
              <stop offset=".55" stopColor="#dcdbd7" stopOpacity=".8" /><stop offset="1" stopColor="#bfc0bf" stopOpacity=".1" />
            </linearGradient>
          )}
          {l.shade && (
            <clipPath id={`${l.id}-c`}>
              <path d={l.fill} />
            </clipPath>
          )}
        </defs>
        <path d={l.fill} fill={`url(#${l.id}-g)`} />
        {l.cap && <path d={l.cap} fill={`url(#${l.id}-s)`} />}
        {l.shade && (
          <g clipPath={`url(#${l.id}-c)`}>
            <path d={l.fill} transform={`translate(${l.shade[0]} ${l.shade[1]})`} fill="#16181b" fillOpacity={l.shade[2]} />
          </g>
        )}
        {l.rim && <path d={l.line} fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="1" vectorEffect="non-scaling-stroke" />}
      </svg>
      {l.ext && <div className="mtn-ext" />}
    </div>
  )
}

/** `far` sits behind the name, `near` climbs in front of it. */
export default function Mountains({ part }: { part: 'far' | 'near' }) {
  const set = part === 'far' ? SHAPES.slice(0, 2) : SHAPES.slice(2)
  const off = part === 'far' ? 0 : 2
  return (
    <div className={`pointer-events-none absolute inset-0 ${part === 'far' ? 'z-1' : 'z-3'}`} aria-hidden="true">
      {set.map((l, i) => (
        <Range key={l.id} l={l} i={i + off} />
      ))}
      <div className={`mist ${part === 'far' ? 'mist-far' : 'mist-near'}`} />
    </div>
  )
}
