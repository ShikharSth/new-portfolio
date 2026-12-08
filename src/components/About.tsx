import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { FACTS, STATEMENT } from '../content'
import { RM, clamp, onFrame } from '../lib/scroll'
import Reveal from './Reveal'

export default function About() {
  const words = useMemo(
    () => STATEMENT.flatMap((part) => part.t.split(/\s+/).filter(Boolean).map((w) => ({ w, em: !!part.em }))),
    [],
  )
  const para = useRef<HTMLParagraphElement>(null)
  const [lit, setLit] = useState(RM ? words.length : 0)

  // words fill grey → white at reading pace
  useEffect(
    () =>
      onFrame((vh) => {
        const r = para.current!.getBoundingClientRect()
        const prog = RM ? 1 : clamp((vh * 0.82 - r.top) / (r.height + vh * 0.25))
        setLit(Math.floor(prog * (words.length + 2)))
      }),
    [words.length],
  )

  return (
    <section id="about" className="relative py-[clamp(60px,10vh,120px)] pb-[clamp(110px,16vh,170px)]">
      <div className="wrap">
        <p className="label mb-9">[ 01 ] About</p>
        <p
          ref={para}
          className="statement m-0 max-w-[1180px] text-[clamp(28px,4.1vw,62px)] leading-[1.14] font-medium tracking-[-.032em]"
        >
          {words.map((x, i) => (
            <Fragment key={i}>
              <span className={`w ${x.em ? 'em font-light' : ''} ${i < lit ? 'on' : ''}`}>{x.w}</span>{' '}
            </Fragment>
          ))}
        </p>

        <div className="mt-[clamp(64px,10vw,120px)] grid grid-cols-3 gap-6 max-md:grid-cols-1 max-md:gap-0">
          {FACTS.map((f, i) => (
            <Reveal key={f.k} k={i} className="border-t border-[var(--line)] pt-4 max-md:pt-4 max-md:pb-5">
              <div className="font-mono text-[11px] tracking-[.16em] text-bone/40 uppercase">{f.k}</div>
              <div className="mt-2.5 text-[clamp(17px,1.5vw,21px)] leading-[1.3] tracking-[-.012em]">
                {f.v} <span className="text-bone/60">{f.s}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
