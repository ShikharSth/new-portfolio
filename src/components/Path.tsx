import { Fragment, useEffect, useRef } from 'react'
import { TIMELINE } from '../content'
import { RM, clamp, onFrame, setVar } from '../lib/scroll'
import { useInView } from '../lib/hooks'
import Reveal from './Reveal'

type Item = (typeof TIMELINE)[number]['items'][number]

function TimelineItem({ item }: { item: Item }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`tl-item reveal relative border-b border-[var(--line)] pt-[26px] pb-[30px] ${inView ? 'in' : ''}`}>
      <div className="font-mono text-xs tracking-[.08em] text-bone/60">{item.when}</div>
      <h4 className="wdth-102 mt-2.5 mb-1 text-[clamp(24px,2.4vw,34px)] leading-[1.08] font-semibold tracking-[-.03em]">{item.title}</h4>
      <div className="font-serif text-lg font-light text-bone/80 italic">
        {item.where.map((w, i) => (
          <Fragment key={w.t}>
            {i > 0 && ' · '}
            {'href' in w && w.href ? (
              <a href={w.href} target="_blank" rel="noopener" className="border-b border-[var(--line-2)] transition-colors duration-250 hover:border-bone">{w.t}</a>
            ) : (
              w.t
            )}
          </Fragment>
        ))}
      </div>
      <p className="mt-3.5 mb-0 max-w-[56ch] text-[15.5px] text-bone/60">{item.desc}</p>
    </div>
  )
}

export default function Path() {
  const photo = useRef<HTMLElement>(null)
  const tl = useRef<HTMLDivElement>(null)

  // photo un-crops and gains colour; the timeline line draws down
  useEffect(
    () =>
      onFrame((vh) => {
        if (photo.current) {
          const r = photo.current.getBoundingClientRect()
          setVar(photo.current, '--r', RM ? 1 : clamp((vh - r.top) / (vh * 0.9)))
        }
        if (tl.current) {
          const r = tl.current.getBoundingClientRect()
          setVar(tl.current, '--t', RM ? 1 : clamp((vh * 0.6 - r.top) / r.height))
        }
      }),
    [],
  )

  return (
    <section id="path" className="relative py-[clamp(110px,16vh,180px)]">
      <div className="wrap">
        <div className="mb-[clamp(48px,8vw,96px)] flex items-baseline justify-between gap-6 border-t border-[var(--line)] pt-[18px] max-md:flex-col max-md:gap-3.5">
          <Reveal as="h2" className="wdth-108 m-0 text-[clamp(44px,7.2vw,112px)] leading-[.92] font-bold tracking-[-.045em]">
            The <span className="em tracking-[-.03em]">path</span> so far
          </Reveal>
          <Reveal as="p" k={1} className="label">[ 04 ] Experience &amp; education</Reveal>
        </div>

        <div className="grid grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] items-start gap-[clamp(32px,6vw,110px)] max-md:grid-cols-1">
          <figure ref={photo} className="photo sticky top-[100px] m-0 aspect-[1100/1273] overflow-hidden rounded-[28px] bg-[#1a1a19] max-md:relative max-md:top-0 max-md:max-w-[520px]">
            <img
              src="/assets/shikhar-jacket.webp"
              width={1100}
              height={1273}
              loading="lazy"
              alt="Shikhar in a patched denim jacket and sunglasses, holding a railing on a misty hillside"
              className="size-full object-cover"
            />
            <figcaption className="absolute inset-x-[18px] bottom-4 flex justify-between font-mono text-[10.5px] tracking-[.14em] text-white/75 uppercase [text-shadow:0_1px_10px_rgba(0,0,0,.5)]">
              <span>Nepal</span>
              <span>Shikhar Shrestha</span>
            </figcaption>
          </figure>

          <div ref={tl} className="relative pl-[34px] before:absolute before:top-1.5 before:bottom-0 before:left-0 before:w-px before:bg-[var(--line)] max-md:pl-[26px]">
            <span aria-hidden="true" className="tl-bar absolute top-1.5 bottom-0 left-0 w-px bg-bone" />
            {TIMELINE.map((g, gi) => (
              <Fragment key={g.group}>
                <h3 className={`mb-2 font-mono text-[11.5px] font-normal tracking-[.18em] text-bone/40 uppercase ${gi ? 'mt-[72px]' : 'mt-0'}`}>{g.group}</h3>
                {g.items.map((it) => <TimelineItem key={it.title} item={it} />)}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
