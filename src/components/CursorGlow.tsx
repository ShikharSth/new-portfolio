import { useEffect, useRef } from 'react'
import { useBg, type BgId } from '../lib/bg'
import { pointer } from '../lib/canvas'
import { clamp, hero, onFrame } from '../lib/scroll'

// A soft ember light that follows the mouse across the whole site. It is added with `screen`, so it warms
// whatever is under it without hiding anything. Mouse devices only (no drifting light on phones).
// In the hero, backgrounds that already have their own cursor light keep theirs, and this one takes over
// as you scroll past, so there are never two lights at once.

const OWN_LIGHT: BgId[] = ['glow', 'fluted', 'lines']

export default function CursorGlow() {
  const bg = useBg()
  const orb = useRef<HTMLDivElement>(null)
  const ownLight = OWN_LIGHT.includes(bg)

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let inside = true
    let shown = 0
    const out = (e: PointerEvent) => { if (!e.relatedTarget) inside = false }
    const over = () => { inside = true }
    document.addEventListener('pointerout', out)
    document.addEventListener('pointerover', over)

    const stop = onFrame(() => {
      const el = orb.current
      if (!el) return
      const heroFade = ownLight ? clamp((hero.p - 0.55) / 0.35) : 1
      const target = pointer.seen && inside ? heroFade : 0
      shown += (target - shown) * 0.12
      el.style.opacity = String(shown)
      el.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`
    })
    return () => {
      stop()
      document.removeEventListener('pointerout', out)
      document.removeEventListener('pointerover', over)
    }
  }, [ownLight])

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden mix-blend-screen" aria-hidden="true">
      <div
        ref={orb}
        className="absolute top-0 left-0 size-[min(80vmax,1100px)] rounded-full opacity-0 will-change-transform"
        style={{ background: 'radial-gradient(circle, rgb(255 90 31 / .2) 0%, rgb(255 90 31 / .08) 28%, rgb(255 90 31 / .02) 50%, transparent 66%)' }}
      />
    </div>
  )
}
