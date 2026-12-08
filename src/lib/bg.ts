import { useSyncExternalStore } from 'react'

// Which hero background is showing. Temporary: lets you compare options with the switcher.
// Remembered in localStorage and mirrored to ?bg= so a choice can be shared as a link.
export const BGS = [
  { id: 'mountains', label: 'Mountains' },
  { id: 'contours', label: 'Contours' },
  { id: 'globe', label: 'Globe' },
  { id: 'city', label: 'Kathmandu' },
  { id: 'flow', label: 'Data flow' },
  { id: 'glow', label: 'Glow' },
] as const

export type BgId = (typeof BGS)[number]['id']

const isBg = (v: unknown): v is BgId => BGS.some((b) => b.id === v)

function initial(): BgId {
  if (typeof window === 'undefined') return 'mountains'
  const q = new URLSearchParams(location.search).get('bg')
  if (isBg(q)) return q
  try {
    const s = localStorage.getItem('bg')
    if (isBg(s)) return s
  } catch {
    /* storage blocked */
  }
  return 'mountains'
}

let current: BgId = initial()
const subs = new Set<() => void>()

export function setBg(id: BgId) {
  if (id === current) return
  current = id
  try {
    localStorage.setItem('bg', id)
  } catch {
    /* storage blocked */
  }
  const u = new URL(location.href)
  u.searchParams.set('bg', id)
  history.replaceState(history.state, '', u)
  subs.forEach((f) => f())
}

export function useBg() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb)
      return () => subs.delete(cb)
    },
    () => current,
    () => current,
  )
}
