import { useEffect, useRef, useState } from 'react'
import { NAV } from '../content'
import { useNepalTime } from '../lib/hooks'
import { pauseScroll, resumeScroll, scrollToTarget } from '../lib/scroll'
import { ArrowUpRight } from './Icons'

export default function Nav() {
  const time = useNepalTime()
  const [open, setOpen] = useState(false)
  const firstLink = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      pauseScroll()
      firstLink.current?.focus()
    } else {
      document.body.style.overflow = ''
      resumeScroll()
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth > 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    scrollToTarget(href)
  }

  return (
    <>
      <header className="gutter pointer-events-none fixed inset-x-0 top-0 z-80 flex items-center justify-between py-[22px] text-white mix-blend-difference [&>*]:pointer-events-auto">
        <a href="#top" onClick={go('#top')} aria-label="Shikhar Shrestha, back to top" className="wdth-118 flex items-center gap-2.5 text-[15px] font-bold tracking-[-.01em]">
          Shikhar Shrestha <i className="font-serif text-[19px] font-normal tracking-normal">s.</i>
        </a>

        <nav aria-label="Primary" className="hidden gap-[34px] text-sm font-medium lg:flex">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} onClick={go(l.href)} className="ulink">
              {l.label}
              <sup className="ml-[3px] font-mono text-[9px] opacity-55">{l.n}</sup>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-[22px] text-[13px]">
          <span className="hidden font-mono text-[11.5px] tracking-[.12em] tabular-nums opacity-75 lg:inline">{time}</span>
          <a href="#contact" onClick={go('#contact')} className="group hidden items-center gap-2.5 rounded-full border border-white/50 py-2 pr-2 pl-[18px] font-medium transition-colors duration-250 hover:bg-white hover:text-black lg:inline-flex">
            Hire me
            <span className="grid size-[26px] place-items-center rounded-full bg-white text-black transition-transform duration-300 ease-out-expo group-hover:rotate-45">
              <ArrowUpRight />
            </span>
          </a>
          <button
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="sheet"
            className="rounded-full border border-white/50 px-4 py-2 text-[13px] font-semibold tracking-[.02em] lg:hidden"
          >
            Menu
          </button>
        </div>
      </header>

      <div
        id="sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`sheet gutter fixed inset-0 z-85 flex flex-col justify-end bg-ink pt-24 pb-[max(36px,env(safe-area-inset-bottom))] ${open ? 'open' : ''}`}
      >
        <button onClick={() => setOpen(false)} className="absolute top-[22px] right-(--gut) rounded-full border border-[var(--line-2)] px-4 py-2 text-[13px] font-semibold">
          Close
        </button>
        {[...NAV, { label: 'Contact', href: '#contact', n: '05' }].map((l, i) => (
          <a
            key={l.href}
            ref={i === 0 ? firstLink : undefined}
            href={l.href}
            onClick={go(l.href)}
            className="wdth-112 block border-b border-[var(--line)] py-1.5 text-[clamp(44px,13vw,72px)] leading-none font-bold tracking-[-.04em]"
          >
            {l.label}
          </a>
        ))}
        <p className="label mt-7">{time} · Nepal</p>
      </div>
    </>
  )
}
