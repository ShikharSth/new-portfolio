import { useEffect, useRef, useState } from 'react'
import { RM } from './scroll'

/** Adds `.in` once the element scrolls into view. */
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(RM)
  useEffect(() => {
    const el = ref.current
    if (!el || RM) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, inView] as const
}

const npt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kathmandu' })

/** Live Nepal time, e.g. "NPT 10:42". */
export function useNepalTime() {
  const [t, setT] = useState(() => `NPT ${npt.format(new Date())}`)
  useEffect(() => {
    const id = setInterval(() => setT(`NPT ${npt.format(new Date())}`), 15000)
    return () => clearInterval(id)
  }, [])
  return t
}
