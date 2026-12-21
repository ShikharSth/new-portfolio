import { useEffect, useRef } from 'react'
import { pointer } from '../../lib/canvas'
import { RM, hero, onFrame } from '../../lib/scroll'

// Metallic ring texture (IMG_5413, rotated to landscape), shown as-is with no zoom, plus a light silver glow
// that follows the cursor. The glow is blended with `overlay`, so it brightens the ridges under it like light
// catching metal and leaves the black gaps black. On touch screens it drifts on its own.

// Cursor light colour: 'ember' (orange, like Glow) or 'silver'. Chosen: ember.
const LIGHT: 'ember' | 'silver' = 'ember'
const LIGHTS = {
  // overlay tints the ridges; screen adds the soft glow over the dark gaps
  ember: {
    overlay: 'radial-gradient(circle, rgb(255 90 31 / .7) 0%, rgb(255 90 31 / .32) 25%, rgb(255 90 31 / .08) 48%, transparent 66%)',
    screen: 'radial-gradient(circle, rgb(255 90 31 / .34) 0%, rgb(255 90 31 / .12) 28%, rgb(255 90 31 / .03) 50%, transparent 66%)',
  },
  silver: {
    overlay: 'radial-gradient(circle, rgb(236 235 230 / .75) 0%, rgb(236 235 230 / .36) 25%, rgb(236 235 230 / .1) 48%, transparent 66%)',
    screen: 'radial-gradient(circle, rgb(220 225 232 / .3) 0%, rgb(220 225 232 / .12) 30%, rgb(220 225 232 / .03) 55%, transparent 70%)',
  },
}[LIGHT]

export default function Lines() {
  const orb = useRef<HTMLDivElement>(null)
  const core = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t0 = performance.now()
    return onFrame((vh) => {
      const el = orb.current
      if (!el) return
      const vw = innerWidth
      const t = RM ? 0 : (performance.now() - t0) / 1000
      const p = hero.p
      const x = pointer.seen ? pointer.x : vw * (0.5 + Math.sin(t * 0.21) * 0.28)
      const y = pointer.seen ? pointer.y : vh * (0.45 + Math.sin(t * 0.17 + 1) * 0.18)
      const move = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      el.style.transform = move
      core.current!.style.transform = move
      el.style.opacity = core.current!.style.opacity = String(1 - p * 0.7)
    })
  }, [])

  return (
    <div data-light={LIGHT} className="bg-in pointer-events-none absolute inset-0 z-1 isolate overflow-hidden bg-ink" aria-hidden="true">
      <img src="/assets/lines.jpg" alt="" className="absolute inset-0 size-full object-cover" />
      {/* the light: overlay makes the ridges under the cursor glint */}
      <div
        ref={orb}
        className="absolute top-0 left-0 size-[min(80vmax,1100px)] rounded-full mix-blend-overlay will-change-transform"
        style={{ background: LIGHTS.overlay }}
      />
      {/* a soft glow so the light still reads over the darkest gaps (sized like Glow's for ember) */}
      <div
        ref={core}
        className={`absolute top-0 left-0 ${LIGHT === 'ember' ? 'size-[min(110vmax,1500px)]' : 'size-[min(55vmax,760px)]'} rounded-full mix-blend-screen will-change-transform`}
        style={{ background: LIGHTS.screen }}
      />
    </div>
  )
}
