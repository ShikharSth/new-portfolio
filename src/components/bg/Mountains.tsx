import type { CSSProperties } from 'react'

// Two cut-outs of the same photo of Machhapuchhre (Fishtail), Annapurna, Nepal — graded to the site's monochrome.
//   far:  the snow massif, sky removed. Sits behind the name and barely moves.
//   near: the valley slopes in the foreground, fading into ink. Climbs over the name and swallows the frame.
// `k` = how many vh the layer climbs over the hero scroll.
const LAYERS = {
  far: { img: 'machapuchare', k: 6, i: 0 },
  near: { img: 'valley', k: 100, i: 1 },
} as const

export default function Mountains({ part }: { part: 'far' | 'near' }) {
  const l = LAYERS[part]
  return (
    <div className={`bg-in pointer-events-none absolute inset-0 ${part === 'far' ? 'z-1' : 'z-3'}`} aria-hidden="true">
      {part === 'far' && <div className="sky" />}
      <div className="mtn" style={{ '--k': l.k, '--i': l.i } as CSSProperties}>
        <img
          className="ph"
          src={`/assets/${l.img}.webp`}
          srcSet={`/assets/${l.img}-sm.webp 1400w, /assets/${l.img}.webp 2400w`}
          sizes="max(100vw, 165vh)"
          alt=""
          decoding="async"
          draggable={false}
        />
        {part === 'near' && <div className="mtn-ext" />}
      </div>
      {part === 'far' && <div className="mist mist-far" />}
    </div>
  )
}
