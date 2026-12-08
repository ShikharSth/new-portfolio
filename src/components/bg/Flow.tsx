import { rng, useCanvas } from '../../lib/canvas'

// Circuit-board traces (90° and 45° turns only) with packets of light running along them, like requests
// moving through a backend. One packet in six is ember. Scrolling speeds the traffic up.

type Trace = { pts: [number, number][]; cum: number[]; len: number; packets: { off: number; speed: number; ember: boolean }[] }

const DIRS: [number, number][] = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]

function build(w: number, h: number): Trace[] {
  const r = rng(Math.round(w * 7 + h))
  const g = w < 700 ? 18 : 24
  const count = Math.round((w * h) / (w < 700 ? 15000 : 24000))
  const out: Trace[] = []
  for (let n = 0; n < count; n++) {
    let x = Math.round((r() * w) / g) * g
    let y = Math.round((r() * h) / g) * g
    let d = r() < 0.7 ? (r() < 0.5 ? 0 : 4) : Math.floor(r() * 8)
    const pts: [number, number][] = [[x, y]]
    const segs = 3 + Math.floor(r() * 4)
    for (let s = 0; s < segs; s++) {
      const len = (2 + Math.floor(r() * 9)) * g
      x += DIRS[d][0] * len
      y += DIRS[d][1] * len
      pts.push([x, y])
      d = (d + (r() < 0.5 ? 1 : 7) + (r() < 0.3 ? (r() < 0.5 ? 1 : 7) : 0)) % 8
    }
    const cum = [0]
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
    const len = cum[cum.length - 1]
    const k = 1 + (r() < 0.35 ? 1 : 0)
    const packets = Array.from({ length: k }, () => ({ off: r() * len, speed: 50 + r() * 110, ember: r() < 1 / 6 }))
    out.push({ pts, cum, len, packets })
  }
  return out
}

function at(tr: Trace, s: number): [number, number] {
  let i = 1
  while (i < tr.cum.length - 1 && tr.cum[i] < s) i++
  const a = tr.pts[i - 1], b = tr.pts[i]
  const seg = tr.cum[i] - tr.cum[i - 1] || 1
  const k = (s - tr.cum[i - 1]) / seg
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
}

let traces: Trace[] = []
let layer: HTMLCanvasElement | null = null

export default function Flow() {
  const ref = useCanvas(
    (ctx, _w, _h, t, p) => {
      if (layer) ctx.drawImage(layer, 0, 0, _w, _h)
      const speedUp = 1 + p * 5
      const tail = 46
      ctx.lineCap = 'round'
      for (const tr of traces) {
        for (const pk of tr.packets) {
          const head = (pk.off + t * pk.speed * speedUp) % (tr.len + tail)
          if (head <= 0) continue
          const s0 = Math.max(0, head - tail), s1 = Math.min(tr.len, head)
          if (s1 <= s0) continue
          const [x0, y0] = at(tr, s0)
          const [x1, y1] = at(tr, s1)
          const grad = ctx.createLinearGradient(x0, y0, x1, y1)
          const col = pk.ember ? '255,90,31' : '236,235,230'
          grad.addColorStop(0, `rgba(${col},0)`)
          grad.addColorStop(1, `rgba(${col},${pk.ember ? 0.95 : 0.75})`)
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.6
          ctx.beginPath()
          ctx.moveTo(x0, y0)
          for (let i = 1; i < tr.pts.length - 1; i++) if (tr.cum[i] > s0 && tr.cum[i] < s1) ctx.lineTo(tr.pts[i][0], tr.pts[i][1])
          ctx.lineTo(x1, y1)
          ctx.stroke()
          ctx.fillStyle = `rgba(${col},1)`
          ctx.beginPath(); ctx.arc(x1, y1, 1.8, 0, Math.PI * 2); ctx.fill()
        }
      }
    },
    (w, h) => {
      traces = build(w, h)
      // the static traces are drawn once per size, then blitted each frame
      const dpr = Math.min(devicePixelRatio || 1, 1.75)
      layer = document.createElement('canvas')
      layer.width = Math.round(w * dpr)
      layer.height = Math.round(h * dpr)
      const c = layer.getContext('2d')!
      c.scale(dpr, dpr)
      c.strokeStyle = 'rgba(236,235,230,.075)'
      c.lineWidth = 1
      c.lineJoin = 'round'
      for (const tr of traces) {
        c.beginPath()
        tr.pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
        c.stroke()
      }
      c.strokeStyle = 'rgba(236,235,230,.22)'
      for (const tr of traces) {
        for (const [x, y] of [tr.pts[0], tr.pts[tr.pts.length - 1]]) {
          c.beginPath(); c.arc(x, y, 2.4, 0, Math.PI * 2); c.stroke()
        }
      }
    },
  )

  return (
    <div className="bg-in pointer-events-none absolute inset-0 z-1 bg-ink" aria-hidden="true">
      <canvas ref={ref} className="absolute inset-0 size-full" />
      <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_45%,transparent_35%,rgb(11_11_10/.9)_100%)]" />
    </div>
  )
}
