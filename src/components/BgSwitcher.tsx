import { useEffect, useRef } from 'react'
import { BGS, setBg, useBg } from '../lib/bg'
import { clamp, hero, onFrame } from '../lib/scroll'

// Temporary picker for comparing hero backgrounds. Press B to cycle. Fades out once you scroll past the hero.
// Delete this component (and its line in App.tsx) once you've chosen.

export default function BgSwitcher() {
  const bg = useBg()
  const bar = useRef<HTMLDivElement>(null)

  useEffect(
    () =>
      onFrame(() => {
        const el = bar.current
        if (!el) return
        const o = 1 - clamp((hero.p - 0.35) * 4)
        el.style.opacity = String(o)
        el.style.pointerEvents = o < 0.05 ? 'none' : ''
      }),
    [],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'b' || e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement
      if (t.closest('input, textarea, select, [contenteditable]')) return
      const i = BGS.findIndex((b) => b.id === bg)
      setBg(BGS[(i + (e.shiftKey ? BGS.length - 1 : 1)) % BGS.length].id)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [bg])

  return (
    <div
      ref={bar}
      role="radiogroup"
      aria-label="Hero background"
      className="fixed top-[84px] left-1/2 z-40 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full bg-[rgba(20,20,19,.55)] p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,.14)] backdrop-blur-[14px] [scrollbar-width:none] max-md:top-[78px]"
    >
      <span className="shrink-0 px-2.5 font-mono text-[10px] tracking-[.16em] text-bone/45 uppercase max-sm:hidden">BG</span>
      {BGS.map((b) => (
        <button
          key={b.id}
          type="button"
          role="radio"
          aria-checked={bg === b.id}
          onClick={() => setBg(b.id)}
          className={`shrink-0 rounded-full px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-200 ${
            bg === b.id ? 'bg-bone text-ink' : 'text-bone/70 hover:bg-white/10 hover:text-bone'
          }`}
        >
          {b.label}
        </button>
      ))}
    </div>
  )
}
