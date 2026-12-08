import type { CSSProperties } from 'react'
import { STAGES } from '../../content'
import { LAST } from './progress'

// Your career as `git log`: newest commit on top (same order as the timeline), typed out as the panel
// scrolls in. The commit you're reading is highlighted and `git show` below follows along.

const LOG = [...STAGES].reverse()

export default function GitLog({ ai }: { ai: number }) {
  const s = STAGES[ai]
  return (
    <div className="absolute inset-0 flex flex-col font-mono text-[clamp(10px,2.9cqw,13px)] leading-[1.65]">
      <div className="flex items-center gap-2 border-b border-[var(--line)] px-[5cqw] py-[3.2cqw]">
        <i className="size-[9px] rounded-full bg-white/15" />
        <i className="size-[9px] rounded-full bg-white/15" />
        <i className="size-[9px] rounded-full bg-white/15" />
        <span className="ml-3 text-bone/40">~/career — zsh</span>
      </div>

      <div className="flex-1 overflow-hidden px-[5cqw] pt-[5cqw]">
        <div className="text-bone/45">
          <span className="text-ember">$</span> git log --oneline --graph
        </div>
        <ol className="relative m-0 mt-2 list-none p-0">
          {LOG.map((c, k) => {
            const i = LAST - k
            const on = i === ai
            return (
              <li
                key={c.hash}
                className={`type-line relative -mx-2 rounded-md px-2 py-[.35em] transition-colors duration-300 ${on ? 'bg-white/[.06]' : ''}`}
                style={{ '--i': k } as CSSProperties}
              >
                <span className="mr-[1.2ch] text-ember">*</span>
                <span className="mr-[1ch] text-[#d9a441]">{c.hash}</span>
                {k === 0 && <span className="mr-[1ch] text-[#7fb8a4]">(HEAD → main)</span>}
                <span className={on ? 'text-bone' : 'text-bone/55'}>{c.commit}</span>
                {k < LOG.length - 1 && <span className="absolute top-[1.45em] left-2 h-[1.1em] w-px translate-x-[.3ch] bg-ember/40" />}
              </li>
            )
          })}
        </ol>

        <div className="type-line mt-[6cqw] border-t border-dashed border-[var(--line)] pt-[4cqw]" style={{ '--i': LOG.length } as CSSProperties}>
          <div className="text-bone/45">
            <span className="text-ember">$</span> git show {s.hash} --stat
          </div>
          <div key={s.hash} className="slot swap mt-2">
            <div>
              <span className="text-[#d9a441]">commit {s.hash}</span>
            </div>
            <div className="text-bone/50">Date:&nbsp;&nbsp;&nbsp;{s.when}</div>
            <div className="mt-2 pl-[4ch] text-bone">{s.title}</div>
            <div className="pl-[4ch] text-bone/60">{s.org}</div>
            <div className="mt-2 pl-[4ch] text-[#7fb8a4]">
              {s.stack.map((t) => `+ ${t}`).join('  ')}
            </div>
          </div>
          <div className="mt-3 text-bone/45">
            <span className="text-ember">$</span> <span className="caret" />
          </div>
        </div>
      </div>
    </div>
  )
}
