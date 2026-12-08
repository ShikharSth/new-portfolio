import Lenis from 'lenis'

/** True when the visitor asked the OS for less motion. */
export const RM = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))

/** Hero scroll progress (0 → 1), written by the Hero every frame, read by the background canvases. */
export const hero = { p: 0 }

type FrameCb = (vh: number) => void
const callbacks = new Set<FrameCb>()

/** Register a per-frame callback (scroll-driven scenes). Returns an unsubscribe fn. */
export function onFrame(cb: FrameCb) {
  callbacks.add(cb)
  return () => { callbacks.delete(cb) }
}

let lenis: Lenis | null = null
let running = false

/** One rAF loop for the whole page: smooth scroll + every scene. */
export function startScrollEngine() {
  if (running) return () => {}
  running = true
  if (!RM) lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
  let id = 0
  const loop = (t: number) => {
    lenis?.raf(t)
    const vh = window.innerHeight
    callbacks.forEach((cb) => cb(vh))
    id = requestAnimationFrame(loop)
  }
  id = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(id)
    lenis?.destroy()
    lenis = null
    running = false
  }
}

export function scrollToTarget(target: string) {
  const el = target === '#top' ? 0 : document.querySelector<HTMLElement>(target)
  if (el === null) return
  if (lenis) lenis.scrollTo(el, { duration: 1.4 })
  else if (el === 0) window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' })
  else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' })
}

export const pauseScroll = () => lenis?.stop()
export const resumeScroll = () => lenis?.start()

/** Set a CSS custom property only when its rounded value changes. */
export function setVar(el: HTMLElement | null, name: string, v: number) {
  if (!el) return
  const r = Math.round(v * 1000) / 1000
  const key = `__${name}` as const
  const store = el as unknown as Record<string, number>
  if (store[key] !== r) {
    store[key] = r
    el.style.setProperty(name, String(r))
  }
}

/** Scale a nowrap element's font-size so its text spans `targetW` pixels. */
export function fitText(el: HTMLElement | null, targetW: number) {
  if (!el) return
  el.style.fontSize = '100px'
  el.style.width = 'max-content'
  const w = el.getBoundingClientRect().width || 1
  el.style.width = ''
  el.style.fontSize = `${(100 * targetW) / w}px`
}
