import { useEffect, useRef } from 'react'
import { STAGES } from '../../content'
import { RM, onFrame } from '../../lib/scroll'
import { pathProgress } from './progress'

// A huge outlined year that rolls like an odometer as you move through the timeline
// (scrolling down rewinds from now to 2018). The stage underneath swaps to match.

const YEARS = STAGES.map((s) => s.year)
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0]

const yearAt = (a: number) => YEARS[Math.max(0, Math.min(YEARS.length - 1, Math.round(a)))]

/** Odometer position (0–10) for each of the 4 digits of a fractional year. */
function positions(y: number) {
  const out: number[] = []
  for (let k = 3; k >= 0; k--) {
    const p = 10 ** k
    const base = Math.floor(y / p) % 10
    const lower = y % p
    const roll = k === 0 ? y % 1 : Math.max(0, lower - (p - 1))
    out.push(base + roll)
  }
  return out
}

export default function YearRoll({ ai }: { ai: number }) {
  const strips = useRef<(HTMLSpanElement | null)[]>([])

  // the shown year eases toward the stage you're reading, so it rolls between stages and rests on whole years
  useEffect(() => {
    let shown = yearAt(pathProgress.a)
    return onFrame(() => {
        const target = yearAt(pathProgress.a)
        shown += (target - shown) * (RM ? 1 : 0.09)
        if (Math.abs(target - shown) < 0.002) shown = target
        const pos = positions(shown)
        pos.forEach((p, k) => {
          const el = strips.current[k]
          if (el) el.style.transform = `translateY(${(-p / DIGITS.length) * 100}%)`
        })
    })
  }, [])

  const s = STAGES[ai]
  return (
    <div className="absolute inset-0 flex flex-col justify-between p-[6cqw]">
      <div className="flex justify-between font-mono text-[clamp(9px,2.4cqw,11px)] tracking-[.16em] text-bone/45 uppercase">
        <span>Timestamp</span>
        <span>Scroll ↓ to rewind</span>
      </div>

      <div>
        <div aria-label={String(s.year)} className="year-digits flex justify-center text-[29cqw] leading-none font-extrabold tracking-[-.04em]">
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className="relative block h-[1em] overflow-hidden" aria-hidden="true">
              <span ref={(el) => { strips.current[k] = el }} className="block will-change-transform">
                {DIGITS.map((n, j) => (
                  <span key={j} className="block h-[1em]">{n}</span>
                ))}
              </span>
            </span>
          ))}
        </div>

        <div key={s.title} className="slot swap mt-[5cqw] text-center">
          <div className="font-mono text-[clamp(10px,2.6cqw,12px)] tracking-[.1em] text-ember">{s.when}</div>
          <div className="mt-2 text-[clamp(18px,5.4cqw,26px)] leading-tight font-semibold tracking-[-.02em]">{s.title}</div>
          <div className="mt-1 font-serif text-[clamp(14px,4cqw,19px)] font-light text-bone/70 italic">{s.org}</div>
        </div>
      </div>

      <div className="flex items-end justify-between gap-1">
        {STAGES.map((t, i) => (
          <div key={t.title} className="flex flex-1 flex-col items-center gap-2">
            <span className={`h-[3px] w-full rounded-full transition-colors duration-300 ${i === ai ? 'bg-ember' : i < ai ? 'bg-bone/50' : 'bg-bone/15'}`} />
            <span className={`font-mono text-[clamp(9px,2.3cqw,10.5px)] transition-colors duration-300 ${i === ai ? 'text-bone' : 'text-bone/40'}`}>{t.year}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
