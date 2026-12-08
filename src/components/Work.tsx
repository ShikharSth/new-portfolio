import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { PROJECTS } from '../content'
import { RM, clamp, onFrame, setVar } from '../lib/scroll'
import { ArrowUpRight } from './Icons'
import Reveal from './Reveal'

export default function Work() {
  const slots = useRef<(HTMLDivElement | null)[]>([])
  const cards = useRef<(HTMLElement | null)[]>([])

  // each card shrinks and dims as the next ones stack over it
  useEffect(() => {
    if (RM) return
    return onFrame((vh) => {
      const tops = slots.current.map((s) => (s ? s.getBoundingClientRect().top - parseFloat(getComputedStyle(s).top) : 0))
      cards.current.forEach((card, i) => {
        let cover = 0
        for (let j = i + 1; j < tops.length; j++) cover += clamp(1 - tops[j] / (vh * 0.85))
        setVar(card, '--s', 1 - cover * 0.045)
        setVar(card, '--dim', Math.min(0.55, cover * 0.28))
      })
    })
  }, [])

  return (
    <section id="work" className="relative py-[clamp(40px,8vh,80px)] pb-[clamp(80px,12vh,140px)]">
      <div className="wrap">
        <div className="mb-[clamp(48px,8vw,96px)] flex items-baseline justify-between gap-6 border-t border-[var(--line)] pt-[18px] max-md:flex-col max-md:gap-3.5">
          <Reveal as="h2" className="wdth-108 m-0 text-[clamp(44px,7.2vw,112px)] leading-[.92] font-bold tracking-[-.045em]">
            Selected <span className="em tracking-[-.03em]">work</span>
          </Reveal>
          <Reveal as="p" k={1} className="label">[ 02 ] Open source · github.com/ShikharSth</Reveal>
        </div>

        <div className="relative">
          {PROJECTS.map((p, i) => (
            <div key={p.title} ref={(el) => { slots.current[i] = el }} className="card-slot mb-[6vh]" style={{ '--n': i } as CSSProperties}>
              <article
                ref={(el) => { cards.current[i] = el }}
                className={`card relative grid min-h-[min(560px,70vh)] grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-[clamp(24px,4vw,64px)] overflow-hidden rounded-[28px] p-[clamp(24px,3.4vw,48px)] max-lg:grid-cols-1 max-md:min-h-0 max-md:rounded-[22px] ${i % 2 ? 'bg-card' : 'bg-[#151514]'}`}
              >
                <div className="relative z-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[.16em] text-bone/40">
                      {String(i + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
                    </span>
                    <span className="tag">{p.badge}</span>
                  </div>
                  <h3 className="wdth-104 mt-[clamp(28px,5vw,64px)] mb-[18px] text-[clamp(34px,4.6vw,72px)] leading-[.95] font-bold tracking-[-.045em]">
                    {p.title}
                    <span className="em mt-[.18em] block text-[.62em] tracking-[-.02em]">{p.sub}</span>
                  </h3>
                  <p className="m-0 max-w-[34ch] text-[16.5px] text-bone/60">{p.desc}</p>
                  <div className="mt-[26px] flex flex-wrap gap-2">
                    {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <a href={p.url} target="_blank" rel="noopener" className="group mt-[34px] inline-flex items-center gap-3 text-[14.5px] font-medium">
                    <span className="grid size-10 place-items-center rounded-full bg-bone text-ink transition-[transform,background] duration-300 ease-out-expo group-hover:rotate-45 group-hover:bg-ember">
                      <ArrowUpRight size={14} />
                    </span>
                    View the repo
                  </a>
                </div>

                <div aria-hidden="true" className="relative z-1 flex min-h-[280px] flex-col self-stretch overflow-hidden rounded-[18px] bg-[#0d0d0c] shadow-[inset_0_0_0_1px_rgba(255,255,255,.07)] max-lg:min-h-[200px] max-md:hidden">
                  <div className="flex items-center gap-[7px] border-b border-white/6 px-4 py-3.5">
                    <i className="size-[9px] rounded-full bg-bone/16" />
                    <i className="size-[9px] rounded-full bg-bone/16" />
                    <i className="size-[9px] rounded-full bg-bone/16" />
                    <span className="ml-auto font-mono text-[10.5px] tracking-[.06em] text-bone/40">{p.path}</span>
                  </div>
                  <pre className="m-0 flex-1 px-5 py-[22px] font-mono text-[clamp(11.5px,1vw,13px)] leading-[1.9] break-words whitespace-pre-wrap text-bone/60">{p.term}</pre>
                </div>

                <span aria-hidden="true" className="pointer-events-none absolute right-[2%] -bottom-[6%] font-serif text-[clamp(160px,22vw,320px)] leading-none text-bone/[.035] italic">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
