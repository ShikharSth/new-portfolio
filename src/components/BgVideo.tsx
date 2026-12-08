import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { RM } from '../lib/scroll'

type Props = { src: string; className?: string; opacity?: number }

/** Background loop that only loads and plays while near the viewport. */
export default function BgVideo({ src, className = '', opacity = 0.55 }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [load, setLoad] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const v = ref.current!
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true)
          if (!RM) v.play().catch(() => {})
        } else v.pause()
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <div aria-hidden="true" className={`bgv absolute inset-0 -z-1 overflow-hidden ${className}`} style={{ '--vo': opacity } as CSSProperties}>
      <video
        ref={ref}
        src={load ? src : undefined}
        muted
        loop
        playsInline
        preload="none"
        autoPlay={!RM}
        onLoadedData={() => setReady(true)}
        className={`size-full object-cover ${ready ? 'ready' : ''}`}
      />
    </div>
  )
}
