// Kathmandu valley at blue hour, toned monochrome with the city lights left amber.
// Scrolling pushes in and melts the lights into bokeh (a pre-blurred copy cross-fades in).

export default function City() {
  return (
    <div className="bg-in city pointer-events-none absolute inset-0 z-1 overflow-hidden bg-ink" aria-hidden="true">
      <div className="city-drift absolute inset-0">
        <img
          className="city-img"
          src="/assets/ktm.webp"
          srcSet="/assets/ktm-sm.webp 1400w, /assets/ktm.webp 2400w"
          sizes="max(100vw, 178vh)"
          alt=""
          decoding="async"
          draggable={false}
        />
        <img className="city-img city-blur" src="/assets/ktm-blur.webp" alt="" decoding="async" draggable={false} />
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-ink/50 via-transparent to-ink/70" />
    </div>
  )
}
