import { useEffect, useRef } from 'react'
import { RM, hero, onFrame } from './scroll'

/** Pointer position in px, eased. `seen` stays false on touch-only devices until a tap. */
export const pointer = { x: 0, y: 0, tx: 0, ty: 0, seen: false }
if (typeof window !== 'undefined') {
  pointer.x = pointer.tx = innerWidth / 2
  pointer.y = pointer.ty = innerHeight * 0.45
  addEventListener(
    'pointermove',
    (e) => {
      pointer.tx = e.clientX
      pointer.ty = e.clientY
      pointer.seen = true
    },
    { passive: true },
  )
  onFrame(() => {
    pointer.x += (pointer.tx - pointer.x) * 0.08
    pointer.y += (pointer.ty - pointer.y) * 0.08
  })
}

export type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, p: number) => void

/**
 * A full-bleed canvas redrawn on the shared rAF loop while the hero is on screen.
 * `onResize` runs before the first draw and on every size change (for caches like offscreen layers).
 */
export function useCanvas(draw: Draw, onResize?: (w: number, h: number) => void, maxDpr = 1.75) {
  const ref = useRef<HTMLCanvasElement>(null)
  const drawRef = useRef(draw)
  const resizeRef = useRef(onResize)
  drawRef.current = draw
  resizeRef.current = onResize

  useEffect(() => {
    const cv = ref.current!
    const ctx = cv.getContext('2d')!
    let w = 0
    let h = 0
    let dirty = true
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, maxDpr)
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      resizeRef.current?.(w, h)
      dirty = true
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(cv)
    const t0 = performance.now()
    const off = onFrame(() => {
      // idle once the hero has scrolled away, or after the single still frame in reduced motion
      if (!dirty && (hero.p >= 0.999 || RM)) return
      dirty = false
      ctx.clearRect(0, 0, w, h)
      drawRef.current(ctx, w, h, RM ? 0 : (performance.now() - t0) / 1000, hero.p)
    })
    return () => {
      off()
      ro.disconnect()
    }
  }, [maxDpr])

  return ref
}

/** Small deterministic PRNG so generated layouts don't jump between reloads. */
export function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
