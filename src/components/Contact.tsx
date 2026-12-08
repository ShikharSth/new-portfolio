import { useState } from 'react'
import type { FormEvent } from 'react'
import { LINKS, VIDEOS, WEB3FORMS_KEY } from '../content'
import BgVideo from './BgVideo'
import { ArrowDown, ArrowRight, ArrowUpRight, GitHub, Instagram, LinkedIn } from './Icons'
import Reveal from './Reveal'

const pill =
  'inline-flex shrink-0 items-center gap-3 rounded-full bg-bone py-[13px] pr-3.5 pl-6 text-[14.5px] font-semibold whitespace-nowrap text-ink transition-[background,transform] duration-200 active:scale-[.97]'
const pillDot = 'grid size-[30px] place-items-center rounded-full bg-ink text-bone'
const fieldLabel = 'mb-2 block font-mono text-[10.5px] tracking-[.16em] text-bone/40 uppercase'

export default function Contact() {
  const [status, setStatus] = useState('Replies within a day or two.')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      setStatus('Add your name, a valid email and a message.')
      form.reportValidity()
      return
    }
    setStatus('Sending…')
    const fd = new FormData(form)
    fd.append('access_key', WEB3FORMS_KEY)
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd })
      const d = await r.json()
      if (d.success) {
        setStatus('Sent. Talk soon.')
        form.reset()
      } else setStatus('That didn’t go through. Email me instead?')
    } catch {
      setStatus('Network hiccup. Email me instead?')
    }
  }

  return (
    <section id="contact" className="relative isolate min-h-screen overflow-hidden pt-[clamp(130px,20vh,220px)] pb-[clamp(90px,12vh,130px)]">
      <BgVideo src={VIDEOS.eclipseRing} className="bgv-contact" opacity={0.9} />

      <div className="wrap">
        <div className="text-center">
          <Reveal as="p" className="label">[ 05 ] Contact</Reveal>
          <Reveal as="h2" k={1} className="wdth-108 mx-auto mt-[22px] max-w-[12ch] text-[clamp(46px,8.4vw,136px)] leading-[.9] font-bold tracking-[-.05em]">
            Got something worth <span className="em text-bone/80">building?</span>
          </Reveal>
          <Reveal
            as="a"
            k={2}
            href={`mailto:${LINKS.email}?subject=Project%20enquiry%20(from%20portfolio)`}
            className="group mt-10 inline-flex items-center gap-3.5 border-b border-[var(--line-2)] pb-1.5 text-[clamp(18px,2vw,26px)] tracking-[-.02em] transition-colors duration-300 hover:border-ember"
          >
            {LINKS.email}
            <span className="transition-transform duration-350 ease-out-expo group-hover:rotate-45"><ArrowUpRight size={18} /></span>
          </Reveal>
        </div>

        <div className="mt-[clamp(90px,16vh,190px)] grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] items-end gap-[clamp(28px,5vw,80px)] max-md:grid-cols-1">
          <Reveal>
            <h3 className="mt-0 mb-4 text-[22px] font-medium tracking-[-.02em]">A web app from scratch, an API that needs fixing, or just a question.</h3>
            <p className="m-0 max-w-[38ch] text-bone/60">I'm open to new projects and collaborations. Tell me what you're working on and I'll get back to you.</p>
            <div className="mt-7 flex gap-2.5">
              {[
                { href: LINKS.github, label: 'GitHub', icon: <GitHub /> },
                { href: LINKS.linkedin, label: 'LinkedIn', icon: <LinkedIn /> },
                { href: LINKS.instagram, label: 'Instagram', icon: <Instagram /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.label}
                  className="grid size-[52px] place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--line-2)] transition-[background,color,box-shadow] duration-250 hover:bg-bone hover:text-ink hover:shadow-none"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <a href={LINKS.resume} download="Shikhar-Shrestha-Resume.pdf" className={`${pill} mt-[22px]`}>
              Download résumé <span className={pillDot}><ArrowDown /></span>
            </a>
          </Reveal>

          <Reveal as="form" k={1} onSubmit={onSubmit} noValidate className="glass-strong rounded-[28px] p-[clamp(22px,3vw,36px)]">
            <input type="hidden" name="from_name" value="Contact from portfolio" />
            <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} autoComplete="off" />
            <div className="grid grid-cols-2 gap-[18px] max-md:grid-cols-1 max-md:gap-0">
              <label className="field mb-[22px] block"><span className={fieldLabel}>Name</span><input name="name" required autoComplete="name" /></label>
              <label className="field mb-[22px] block"><span className={fieldLabel}>Email</span><input name="email" type="email" required autoComplete="email" /></label>
            </div>
            <label className="field mb-[22px] block">
              <span className={fieldLabel}>What are you building?</span>
              <textarea name="message" rows={4} maxLength={500} required />
            </label>
            <div className="mt-1.5 flex items-center justify-between gap-4">
              <span aria-live="polite" className="font-mono text-xs tracking-[.04em] text-bone/60">{status}</span>
              <button type="submit" className={`${pill} hover:bg-ember`}>
                Send it <span className={pillDot}><ArrowRight /></span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
