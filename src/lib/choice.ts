import { useSyncExternalStore } from 'react'

/**
 * A tiny persisted "pick one" store, used by the temporary design switchers.
 * The choice is remembered in localStorage (when `remember` is true) and mirrored to ?<param>= so it can be shared as a link.
 */
export function createChoice<T extends string>(
  param: string,
  options: readonly { id: T; label: string }[],
  fallback: T,
  remember = true,
) {
  const isId = (v: unknown): v is T => options.some((o) => o.id === v)

  let current: T = fallback
  if (typeof window !== 'undefined') {
    const q = new URLSearchParams(location.search).get(param)
    let stored: string | null = null
    if (remember) {
      try {
        stored = localStorage.getItem(param)
      } catch {
        /* storage blocked */
      }
    }
    current = isId(q) ? q : isId(stored) ? stored : fallback
  }
  const subs = new Set<() => void>()

  function set(id: T) {
    if (id === current) return
    current = id
    try {
      localStorage.setItem(param, id)
    } catch {
      /* storage blocked */
    }
    const u = new URL(location.href)
    u.searchParams.set(param, id)
    history.replaceState(history.state, '', u)
    subs.forEach((f) => f())
  }

  function use() {
    return useSyncExternalStore(
      (cb) => {
        subs.add(cb)
        return () => subs.delete(cb)
      },
      () => current,
      () => current,
    )
  }

  return { options, set, use, get: () => current }
}
