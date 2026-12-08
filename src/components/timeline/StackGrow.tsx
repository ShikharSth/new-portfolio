import type { CSSProperties } from 'react'
import { STAGES } from '../../content'

// The toolbox piling up, one layer per stage (oldest at the bottom). Scrolling down the timeline
// rewinds, so the newer layers lift off and the stack shows what you knew at that point.

export default function StackGrow({ ai }: { ai: number }) {
  const s = STAGES[ai]
  const count = STAGES.slice(0, ai + 1).reduce((n, t) => n + t.stack.length, 0)
  return (
    <div className="absolute inset-0 flex flex-col p-[6cqw]">
      <div className="flex items-baseline justify-between font-mono text-[clamp(9px,2.4cqw,11px)] tracking-[.16em] text-bone/45 uppercase">
        <span>Stack @ {s.year}</span>
        <span>
          <span className="text-bone">{count}</span> tools
        </span>
      </div>

      <div className="mt-auto flex flex-col-reverse gap-[2.4cqw]">
        {STAGES.map((t, i) => {
          const shown = i <= ai
          const on = i === ai
          return (
            <div
              key={t.title}
              className="layer grid grid-cols-[8ch_1fr] items-center gap-[3cqw]"
              data-on={shown ? '' : undefined}
              style={{ '--i': i } as CSSProperties}
            >
              <span className={`font-mono text-[clamp(9px,2.4cqw,11px)] transition-colors duration-300 ${on ? 'text-ember' : 'text-bone/40'}`}>
                {t.year}
              </span>
              <div className="flex flex-wrap gap-[1.6cqw]">
                {t.stack.map((tool) => (
                  <span
                    key={tool}
                    className={`rounded-full px-[2.8cqw] py-[1.2cqw] font-mono text-[clamp(9.5px,2.7cqw,12.5px)] whitespace-nowrap transition-colors duration-300 ${
                      on ? 'bg-bone text-ink' : 'text-bone/75 shadow-[inset_0_0_0_1px_var(--line-2)]'
                    }`}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-[4cqw] border-t border-[var(--line-2)] pt-[3cqw]">
        <div key={s.title} className="slot swap flex items-baseline justify-between gap-3">
          <span className="text-[clamp(14px,4cqw,18px)] font-semibold tracking-[-.02em]">{s.title}</span>
          <span className="font-serif text-[clamp(12px,3.4cqw,15px)] whitespace-nowrap text-bone/60 italic">{s.org}</span>
        </div>
      </div>
    </div>
  )
}
