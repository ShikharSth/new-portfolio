import { PATH_VIZ, pathViz } from '../../lib/bg'
import type { PathVizId } from '../../lib/bg'
import Climb from './Climb'
import GitLog from './GitLog'
import Photo from './Photo'
import RouteMap from './RouteMap'
import StackGrow from './StackGrow'
import YearRoll from './YearRoll'

/** The visual beside the timeline. `ai` = stage being read (0 = oldest). */
export function PathVisual({ id, ai }: { id: PathVizId; ai: number }) {
  switch (id) {
    case 'photo':
      return <Photo />
    case 'climb':
      return <Climb ai={ai} />
    case 'gitlog':
      return <GitLog ai={ai} />
    case 'year':
      return <YearRoll ai={ai} />
    case 'route':
      return <RouteMap ai={ai} />
    case 'stack':
      return <StackGrow ai={ai} />
  }
}

/** Temporary picker above the panel. Delete once you've chosen (and set the default in lib/bg.ts). */
export function PathSwitcher() {
  const cur = pathViz.use()
  return (
    <div
      role="radiogroup"
      aria-label="Visual beside the timeline"
      className="mb-3 flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full bg-white/[.04] p-1 shadow-[inset_0_0_0_1px_var(--line)] [scrollbar-width:none]"
    >
      {PATH_VIZ.map((v) => (
        <button
          key={v.id}
          type="button"
          role="radio"
          aria-checked={cur === v.id}
          onClick={() => pathViz.set(v.id)}
          className={`shrink-0 rounded-full px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-200 ${
            cur === v.id ? 'bg-bone text-ink' : 'text-bone/65 hover:bg-white/10 hover:text-bone'
          }`}
        >
          {v.label}
        </button>
      ))}
    </div>
  )
}
