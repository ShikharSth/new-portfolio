import { useEffect, useRef } from 'react'
import { pointer } from '../../lib/canvas'
import { RM, hero, onFrame } from '../../lib/scroll'

// Near-black, film grain (global), and one soft ember light that follows the cursor.
// On touch screens it drifts on its own. Scrolling swells it and lets it fade.

export default function Glow() {
  const orb = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t0 = performance.now()
    return onFrame((vh) => {
      const el = orb.current
      if (!el) return
      const vw = innerWidth
      const t = RM ? 0 : (performance.now() - t0) / 1000
      const x = pointer.seen ? pointer.x : vw * (0.5 + Math.sin(t * 0.21) * 0.28)
      const y = pointer.seen ? pointer.y : vh * (0.45 + Math.sin(t * 0.17 + 1) * 0.18)
      const p = hero.p
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${1 + p * 1.2})`
      el.style.opacity = String(1 - p * 0.6)
    })
  }, [])

  return (
    <div className="bg-in pointer-events-none absolute inset-0 z-1 overflow-hidden bg-ink" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_0%,rgb(236_235_230/.06),transparent_70%)]" />
      <div
        ref={orb}
        className="absolute top-0 left-0 size-[min(110vmax,1500px)] rounded-full will-change-transform"
        style={{ background: 'radial-gradient(circle, rgb(255 90 31 / .34) 0%, rgb(255 90 31 / .12) 28%, rgb(255 90 31 / .03) 50%, transparent 66%)' }}
      />
    </div>
  )
}
