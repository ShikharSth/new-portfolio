import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ROLES } from '../content'
import { useBg } from '../lib/bg'
import { RM, clamp, fitText, hero, onFrame, setVar } from '../lib/scroll'
import Background from './bg'

const NAME = 'SHIKHAR'.split('')

export default function Hero() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const wm = useRef<HTMLHeadingElement>(null)
  const [role, setRole] = useState(0)
  const bg = useBg()

  // name spans the viewport width
  useLayoutEffect(() => {
    const fit = () => fitText(wm.current, window.innerWidth * (window.innerWidth <= 760 ? 0.94 : 0.95))
    fit()
    document.fonts?.ready.then(fit)
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  // pinned scroll: --p goes 0 → 1 across the hero
  useEffect(
    () =>
      onFrame((vh) => {
        const r = section.current!.getBoundingClientRect()
        hero.p = RM ? 0 : clamp(-r.top / (r.height - vh))
        setVar(stage.current, '--p', hero.p)
      }),
    [],
  )

  // rotating role line
  useEffect(() => {
    if (RM) return
    const id = setInterval(() => setRole((i) => (i + 1) % ROLES.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section ref={section} aria-label="Introduction" className="relative -mb-[40vh] h-[210vh] max-md:h-[200vh]">
      <div ref={stage} data-bg={bg} className="stage sticky top-0 h-screen h-dvh overflow-hidden bg-ink">
        <div className="stage-shade pointer-events-none absolute inset-0" aria-hidden="true" />
        <Background key={`${bg}-far`} id={bg} part="far" />

        <h1
          ref={wm}
          aria-label="Shikhar"
          className="wm pre-wm pointer-events-none absolute inset-x-0 top-(--wm-top) z-2 m-0 flex -translate-y-1/2 justify-center text-[18vw] text-[#efeee9] select-none"
        >
          {NAME.map((c, i) => (
            <span key={i} className="ch" style={{ '--i': i } as CSSProperties}>
              <span>{c}</span>
            </span>
          ))}
        </h1>

        <Background key={`${bg}-near`} id={bg} part="near" />
        {/* keeps the small copy at the bottom readable over the slopes */}
        <div className="hero-fade pointer-events-none absolute inset-x-0 bottom-0 z-3 h-[42%] bg-linear-to-t from-ink/75 via-ink/30 to-transparent" aria-hidden="true" />

        <div className="hero-fade absolute bottom-[clamp(36px,6vh,64px)] left-(--gut) z-4 max-w-[400px] max-md:right-(--gut) max-md:bottom-[110px] max-md:max-w-none">
          <div className="label pre-fade mb-[18px] flex items-center gap-2.5 before:h-px before:w-7 before:bg-bone/60" style={{ '--d': '.95s' } as CSSProperties}>
            Backend &amp; full-stack developer
          </div>
          <p className="pre-fade m-0 text-[clamp(20px,1.75vw,26px)] leading-[1.22] font-normal tracking-[-.018em] [text-shadow:0_2px_18px_rgba(0,0,0,.42)]" style={{ '--d': '1.08s' } as CSSProperties}>
            I build the quiet half of the web:
            <br />
            <span key={role} className={`slot inline-block font-serif font-light whitespace-nowrap text-bone italic ${role ? 'swap' : ''}`}>
              {ROLES[role]}
            </span>
          </p>
        </div>

        <div className="hero-fade absolute right-(--gut) bottom-[clamp(36px,6vh,64px)] z-4 grid justify-items-end gap-3.5 text-right max-md:right-auto max-md:bottom-[34px] max-md:left-(--gut) max-md:grid-flow-col max-md:items-center max-md:justify-items-start max-md:gap-[18px] max-md:text-left">
          <span
            className="pre-fade inline-flex items-center gap-2.5 rounded-full bg-[rgba(20,20,19,.35)] px-4 py-[9px] text-[13px] font-medium shadow-[inset_0_0_0_1px_rgba(255,255,255,.14)] backdrop-blur-[14px] backdrop-saturate-[1.2]"
            style={{ '--d': '1.2s' } as CSSProperties}
          >
            <span className="dot" aria-hidden="true" />
            Open to new work
          </span>
          <span className="label pre-fade flex items-center gap-3" style={{ '--d': '1.3s' } as CSSProperties}>
            <i className="scroll-cue" aria-hidden="true" />
            Scroll
          </span>
        </div>

        <div className="veil pointer-events-none absolute inset-0 z-5 bg-ink" aria-hidden="true" />
      </div>
    </section>
  )
}
