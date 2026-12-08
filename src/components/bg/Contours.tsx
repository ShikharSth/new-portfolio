import { pointer, rng, useCanvas } from '../../lib/canvas'

// Topographic contour lines over a slowly breathing terrain (3D Perlin noise, time as the third axis).
// Every 5th line is an index contour; the very top level is drawn in ember: the summit.
// The cursor raises a small hill wherever it goes. Scrolling zooms into the map.

const P = (() => {
  const r = rng(7)
  const p = Array.from({ length: 256 }, (_, i) => i)
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  const out = new Uint8Array(512)
  for (let i = 0; i < 512; i++) out[i] = p[i & 255]
  return out
})()
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)
const lerp = (t: number, a: number, b: number) => a + t * (b - a)
function grad(h: number, x: number, y: number, z: number) {
  h &= 15
  const u = h < 8 ? x : y
  const v = h < 4 ? y : h === 12 || h === 14 ? x : z
  return (h & 1 ? -u : u) + (h & 2 ? -v : v)
}
function noise3(x: number, y: number, z: number) {
  const fx = Math.floor(x), fy = Math.floor(y), fz = Math.floor(z)
  const X = fx & 255, Y = fy & 255, Z = fz & 255
  x -= fx; y -= fy; z -= fz
  const u = fade(x), v = fade(y), w = fade(z)
  const A = P[X] + Y, AA = P[A] + Z, AB = P[A + 1] + Z, B = P[X + 1] + Y, BA = P[B] + Z, BB = P[B + 1] + Z
  return lerp(w,
    lerp(v, lerp(u, grad(P[AA], x, y, z), grad(P[BA], x - 1, y, z)), lerp(u, grad(P[AB], x, y - 1, z), grad(P[BB], x - 1, y - 1, z))),
    lerp(v, lerp(u, grad(P[AA + 1], x, y, z - 1), grad(P[BA + 1], x - 1, y, z - 1)), lerp(u, grad(P[AB + 1], x, y - 1, z - 1), grad(P[BB + 1], x - 1, y - 1, z - 1))))
}

const STEP = 0.085
const LO = -1.1
const SUMMIT = 0.5

let field = new Float32Array(0)

export default function Contours() {
  const ref = useCanvas((ctx, w, h, t, p) => {
    const cs = w < 700 ? 9 : 11
    const cols = Math.ceil(w / cs) + 1
    const rows = Math.ceil(h / cs) + 1
    if (field.length < cols * rows) field = new Float32Array(cols * rows)

    const zoom = 1 + p * 1.4
    const sc = 0.0021 / zoom
    const ox = t * 5
    const oy = p * h * 0.35
    const z = t * 0.035
    const bump = pointer.seen ? 0.55 : 0
    const br = Math.min(w, h) * 0.2
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = i * cs, y = j * cs
        const fx = (x - w / 2 + ox) * sc, fy = (y - h / 2 + oy) * sc
        let v = noise3(fx, fy, z) + 0.5 * noise3(fx * 2.3 + 11, fy * 2.3 + 7, z * 1.3)
        if (bump) {
          const dx = x - pointer.x, dy = y - pointer.y
          v += bump * Math.exp(-(dx * dx + dy * dy) / (br * br))
        }
        field[j * cols + i] = v
      }
    }

    const thin = new Path2D(), index = new Path2D(), top = new Path2D()
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = field[j * cols + i], b = field[j * cols + i + 1]
        const c = field[(j + 1) * cols + i + 1], d = field[(j + 1) * cols + i]
        const mn = Math.min(a, b, c, d), mx = Math.max(a, b, c, d)
        const k0 = Math.ceil((mn - LO) / STEP), k1 = Math.floor((mx - LO) / STEP)
        const x = i * cs, y = j * cs
        for (let k = k0; k <= k1; k++) {
          const L = LO + k * STEP
          const idx = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (d > L ? 1 : 0)
          if (idx === 0 || idx === 15) continue
          const T = (): [number, number] => [x + cs * ((L - a) / (b - a)), y]
          const R = (): [number, number] => [x + cs, y + cs * ((L - b) / (c - b))]
          const Bm = (): [number, number] => [x + cs * ((L - d) / (c - d)), y + cs]
          const Lf = (): [number, number] => [x, y + cs * ((L - a) / (d - a))]
          const path = L >= SUMMIT ? top : k % 5 === 0 ? index : thin
          const seg = (p1: [number, number], p2: [number, number]) => {
            path.moveTo(p1[0], p1[1])
            path.lineTo(p2[0], p2[1])
          }
          switch (idx) {
            case 1: case 14: seg(Lf(), Bm()); break
            case 2: case 13: seg(Bm(), R()); break
            case 3: case 12: seg(Lf(), R()); break
            case 4: case 11: seg(T(), R()); break
            case 6: case 9: seg(T(), Bm()); break
            case 7: case 8: seg(Lf(), T()); break
            case 5: seg(T(), R()); seg(Lf(), Bm()); break
            case 10: seg(Lf(), T()); seg(Bm(), R()); break
          }
        }
      }
    }
    const fadeOut = 1 - p * 0.5
    ctx.lineWidth = 1
    ctx.strokeStyle = `rgba(236,235,230,${0.13 * fadeOut})`
    ctx.stroke(thin)
    ctx.lineWidth = 1.3
    ctx.strokeStyle = `rgba(236,235,230,${0.3 * fadeOut})`
    ctx.stroke(index)
    ctx.lineWidth = 1.4
    ctx.strokeStyle = `rgba(255,90,31,${0.85 * fadeOut})`
    ctx.stroke(top)
  })

  return (
    <div className="bg-in pointer-events-none absolute inset-0 z-1 bg-ink" aria-hidden="true">
      <canvas ref={ref} className="absolute inset-0 size-full" />
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_45%,transparent_40%,rgb(11_11_10/.85)_100%)]" />
    </div>
  )
}
