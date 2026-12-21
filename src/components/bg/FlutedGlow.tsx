import { useEffect, useRef } from 'react'
import { pointer } from '../../lib/canvas'
import { RM, hero, onFrame } from '../../lib/scroll'

// Glow, seen through fluted glass: the same dark stage and ember light that follows the cursor,
// behind a layer of vertical metallic ribs. The ribs are blended with `overlay`, so they only show where
// light falls on them and the dark areas stay near-black. Scrolling swells the ember and lets it fade.

// One tile of ribs with uneven widths (deterministic, so it looks the same on every load).
const TILE = 720
const RIBS = (() => {
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const rects: string[] = []
  let x = 0
  while (x < TILE) {
    const w = Math.min(TILE - x, 9 + Math.round(rnd() * 26))
    rects.push(`<rect x="${x}" width="${w}" height="1" fill="url(#${rnd() < 0.78 ? 'a' : 'b'})"/>`)
    x += w
  }
  // a: crease, sharp highlight near the left edge, soft falloff. b: wider, duller rib.
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="1" viewBox="0 0 ${TILE} 1" preserveAspectRatio="none">` +
    '<defs>' +
    '<linearGradient id="a"><stop offset="0" stop-color="#1c1c1c"/><stop offset=".12" stop-color="#f2f2f2"/><stop offset=".22" stop-color="#bdbdbd"/><stop offset=".7" stop-color="#5e5e5e"/><stop offset="1" stop-color="#232323"/></linearGradient>' +
    '<linearGradient id="b"><stop offset="0" stop-color="#2a2a2a"/><stop offset=".35" stop-color="#cfcfcf"/><stop offset=".6" stop-color="#8a8a8a"/><stop offset="1" stop-color="#2a2a2a"/></linearGradient>' +
    '</defs>' +
    rects.join('') +
    '</svg>'
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
})()

export default function FlutedGlow() {
  const orb = useRef<HTMLDivElement>(null)
  const ribs = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t0 = performance.now()
    return onFrame((vh) => {
      const el = orb.current
      if (!el) return
      const vw = innerWidth
      const t = RM ? 0 : (performance.now() - t0) / 1000
      const p = hero.p

      // ember: follows the cursor, drifts on its own on touch screens
      const x = pointer.seen ? pointer.x : vw * (0.5 + Math.sin(t * 0.21) * 0.28)
      const y = pointer.seen ? pointer.y : vh * (0.45 + Math.sin(t * 0.17 + 1) * 0.18)
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${1 + p * 1.2})`
      el.style.opacity = String(1 - p * 0.6)


      // the glass shifts a touch with the cursor, so the highlights slide across the ribs
      const shift = `${-(pointer.x - vw / 2) * 0.03}px 0`
      for (const r of ribs.current!.children) (r as HTMLElement).style.backgroundPosition = shift
    })
  }, [])

  return (
    <div className="bg-in pointer-events-none absolute inset-0 z-1 isolate overflow-hidden bg-ink" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_0%,rgb(236_235_230/.06),transparent_70%)]" />
      <div
        ref={orb}
        className="absolute top-0 left-0 size-[min(110vmax,1500px)] rounded-full will-change-transform"
        style={{ background: 'radial-gradient(circle, rgb(255 90 31 / .5) 0%, rgb(255 90 31 / .19) 28%, rgb(255 90 31 / .05) 50%, transparent 66%)' }}
      />
      {/* the fluted glass: the same ribs overlaid twice for a crisper, more metallic edge */}
      <div ref={ribs}>
        {[1, 0.7].map((o) => (
          <div
            key={o}
            className="absolute inset-0 mix-blend-overlay"
            style={{ opacity: o, backgroundImage: RIBS, backgroundSize: `${TILE}px 100%`, backgroundRepeat: 'repeat-x' }}
          />
        ))}
      </div>
    </div>
  )
}
