import { useEffect, useRef } from 'react'
import { ROW_A, ROW_B, TOOLBOX, VIDEOS } from '../content'
import { RM, clamp, onFrame } from '../lib/scroll'
import BgVideo from './BgVideo'
import Reveal from './Reveal'

type Word = { t: string; f?: boolean; e?: boolean }

const Row = ({ words, rowRef }: { words: Word[]; rowRef: React.Ref<HTMLDivElement> }) => (
  <div ref={rowRef} className="row flex gap-[.35em] text-[clamp(56px,10.5vw,170px)] leading-[.95] font-extrabold tracking-[-.05em] whitespace-nowrap">
    {words.map((w, i) => (
      <span key={i} className={w.f ? 'f' : w.e ? 'e' : ''}>{w.t}</span>
    ))}
  </div>
)

export default function Stack() {
  const section = useRef<HTMLElement>(null)
  const rowA = useRef<HTMLDivElement>(null)
  const rowB = useRef<HTMLDivElement>(null)

  // rows slide in opposite directions with scroll
  useEffect(() => {
    if (RM) return
    return onFrame((vh) => {
      const r = section.current!.getBoundingClientRect()
      const p = clamp((vh - r.top) / (r.height + vh))
      if (rowA.current) rowA.current.style.transform = `translate3d(${-p * 38}vw,0,0)`
      if (rowB.current) rowB.current.style.transform = `translate3d(${p * 38 - 30}vw,0,0)`
    })
  }, [])

  return (
    <section ref={section} id="stack" className="relative isolate overflow-hidden py-[clamp(120px,18vh,200px)] pb-[clamp(100px,14vh,160px)]">
      <BgVideo src={VIDEOS.particleWave} className="bgv-stack" />

      <div className="wrap">
        <div className="flex items-baseline justify-between gap-6 border-t border-[var(--line)] pt-[18px] max-md:flex-col max-md:gap-3.5">
          <Reveal as="h2" className="wdth-108 m-0 text-[clamp(44px,7.2vw,112px)] leading-[.92] font-bold tracking-[-.045em]">
            The <span className="em tracking-[-.03em]">toolbox</span>
          </Reveal>
          <Reveal as="p" k={1} className="label">[ 03 ] What I reach for</Reveal>
        </div>
      </div>

      <div aria-hidden="true" className="my-[clamp(40px,8vw,90px)] grid gap-[clamp(4px,1vw,10px)]">
        <Row words={ROW_A} rowRef={rowA} />
        <Row words={ROW_B} rowRef={rowB} />
      </div>

      <div className="wrap">
        <div className="grid grid-cols-4 gap-[clamp(16px,2vw,28px)] max-lg:grid-cols-2 max-[480px]:gap-2.5 max-[340px]:grid-cols-1">
          {TOOLBOX.map((t, i) => (
            <Reveal key={t.group} k={i} className="glass rounded-[22px] px-[22px] pt-6 pb-[26px] transition-transform duration-350 ease-out-expo hover:-translate-y-1 max-[480px]:rounded-[18px] max-[480px]:px-4 max-[480px]:pt-[18px] max-[480px]:pb-5">
              <div className="label flex justify-between"><span>{t.group}</span><span>{t.mark}</span></div>
              <h3 className="wdth-104 mt-[38px] mb-3.5 text-[26px] font-semibold tracking-[-.03em] max-[480px]:mt-[26px] max-[480px]:text-[21px]">{t.title}</h3>
              <ul className="m-0 list-none p-0 text-[15px] leading-[1.95] text-bone/60 max-[480px]:text-sm">
                {t.items.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
