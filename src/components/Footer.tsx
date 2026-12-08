import { useEffect, useLayoutEffect, useRef } from 'react'
import { PHOTO_CREDITS } from '../content'
import { useBg } from '../lib/bg'
import { useNepalTime } from '../lib/hooks'
import { RM, clamp, fitText, onFrame, scrollToTarget, setVar } from '../lib/scroll'

export default function Footer() {
  const time = useNepalTime()
  const credit = PHOTO_CREDITS[useBg()]
  const foot = useRef<HTMLElement>(null)
  const wm = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const fit = () => fitText(wm.current, window.innerWidth * 0.98)
    fit()
    document.fonts?.ready.then(fit)
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  // the surname rises into place as the footer arrives
  useEffect(
    () =>
      onFrame((vh) => {
        const r = foot.current!.getBoundingClientRect()
        setVar(foot.current, '--f', RM ? 1 : clamp((vh - r.top) / r.height))
      }),
    [],
  )

  return (
    <footer ref={foot} className="relative overflow-hidden pt-10">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-[var(--line)] pt-5 text-[13px] text-bone/60 max-[480px]:flex-col max-[480px]:items-start">
          <span>© {new Date().getFullYear()} Shikhar Shrestha</span>
          <span className="font-mono text-[11.5px] tracking-[.12em] tabular-nums">{time}</span>
          <a href="#top" onClick={(e) => { e.preventDefault(); scrollToTarget('#top') }} className="hover:text-bone">Back to top ↑</a>
        </div>
        {credit && (
          <p className="mt-4 mb-0 font-mono text-[10.5px] tracking-[.06em] text-bone/35">
            Hero photo:{' '}
            <a href={credit.url} target="_blank" rel="noopener" className="underline decoration-bone/20 underline-offset-2 hover:text-bone/70">
              {credit.title}
            </a>{' '}
            by {credit.author},{' '}
            <a href={credit.licenseUrl} target="_blank" rel="noopener" className="underline decoration-bone/20 underline-offset-2 hover:text-bone/70">
              {credit.license}
            </a>
            , edited.
          </p>
        )}
      </div>
      <p ref={wm} aria-hidden="true" className="foot-wm mt-[clamp(20px,4vw,40px)] mb-0 text-center text-[20vw] leading-[.74] font-extrabold tracking-[-.05em] whitespace-nowrap text-transparent select-none">
        SHRESTHA
      </p>
    </footer>
  )
}
