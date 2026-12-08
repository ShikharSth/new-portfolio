import { pointer, useCanvas } from '../../lib/canvas'
import { LAND_DOTS_B64 } from './globeDots'

// A dot-matrix Earth rising like a horizon, turned so Nepal faces you, with Kathmandu pulsing in ember.
// Scrolling dives in toward Kathmandu.

const D = Math.PI / 180
const KTM = { lon: 85.32, lat: 27.71 }

const dots = (() => {
  const bin = atob(LAND_DOTS_B64)
  const n = bin.length / 4
  const sLat = new Float32Array(n), cLat = new Float32Array(n), sLon = new Float32Array(n), cLon = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const lon = ((bin.charCodeAt(i * 4) | (bin.charCodeAt(i * 4 + 1) << 8)) / 100 - 180) * D
    const lat = ((bin.charCodeAt(i * 4 + 2) | (bin.charCodeAt(i * 4 + 3) << 8)) / 100 - 90) * D
    sLat[i] = Math.sin(lat); cLat[i] = Math.cos(lat); sLon[i] = Math.sin(lon); cLon[i] = Math.cos(lon)
  }
  return { n, sLat, cLat, sLon, cLon }
})()

const BUCKETS = 7

export default function Globe() {
  const ref = useCanvas((ctx, w, h, t, p) => {
    const tilt = 30 * D // Kathmandu sits this far "above" the globe's centre, so the globe reads as a horizon
    const swing = Math.sin(t * 0.13) * 8 + (pointer.seen ? (pointer.x / w - 0.5) * 12 : 0)
    const lon0 = (KTM.lon + swing) * D
    const lat0 = KTM.lat * D - tilt
    const zoom = 1 + p * p * 2.4
    const R = Math.max(w * 0.52, h * 0.74) * zoom
    const cx = w / 2
    const cy = h * 0.68 + R * Math.sin(tilt)
    const s0 = Math.sin(lat0), c0 = Math.cos(lat0), sl0 = Math.sin(lon0), cl0 = Math.cos(lon0)
    const fade = 1 - p * 0.4

    // atmosphere + faint disc
    const atm = ctx.createRadialGradient(cx, cy, R * 0.97, cx, cy, R * 1.09)
    atm.addColorStop(0, `rgba(236,235,230,${0.1 * fade})`)
    atm.addColorStop(1, 'rgba(236,235,230,0)')
    ctx.fillStyle = atm
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.09, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,.018)'
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
    ctx.strokeStyle = `rgba(236,235,230,${0.14 * fade})`
    ctx.lineWidth = 1
    ctx.stroke()

    const paths = Array.from({ length: BUCKETS }, () => new Path2D())
    const grow = Math.min(1.8, Math.sqrt(zoom))
    const { n, sLat, cLat, sLon, cLon } = dots
    for (let i = 0; i < n; i++) {
      const cosdl = cLon[i] * cl0 + sLon[i] * sl0
      const cosc = s0 * sLat[i] + c0 * cLat[i] * cosdl
      if (cosc < 0.03) continue
      const sindl = sLon[i] * cl0 - cLon[i] * sl0
      const x = cx + R * cLat[i] * sindl
      const y = cy - R * (c0 * sLat[i] - s0 * cLat[i] * cosdl)
      if (x < -4 || x > w + 4 || y < -4 || y > h + 4) continue
      const s = (0.7 + 1.4 * cosc) * grow
      paths[Math.min(BUCKETS - 1, Math.floor(cosc * BUCKETS))].rect(x - s / 2, y - s / 2, s, s)
    }
    paths.forEach((path, b) => {
      ctx.fillStyle = `rgba(236,235,230,${(0.14 + (b / (BUCKETS - 1)) * 0.66) * fade})`
      ctx.fill(path)
    })

    // Kathmandu
    const kl = KTM.lon * D, kt = KTM.lat * D
    const cosdl = Math.cos(kl - lon0)
    const kx = cx + R * Math.cos(kt) * Math.sin(kl - lon0)
    const ky = cy - R * (c0 * Math.sin(kt) - s0 * Math.cos(kt) * cosdl)
    const k = (t % 2.4) / 2.4
    ctx.strokeStyle = `rgba(255,90,31,${(1 - k) * 0.7})`
    ctx.lineWidth = 1.2
    ctx.beginPath(); ctx.arc(kx, ky, 4 + k * 26, 0, Math.PI * 2); ctx.stroke()
    ctx.fillStyle = '#ff5a1f'
    ctx.beginPath(); ctx.arc(kx, ky, 3.6, 0, Math.PI * 2); ctx.fill()
    const lx = kx + (w < 700 ? 16 : 30), ly = ky + (w < 700 ? 34 : 40)
    ctx.strokeStyle = `rgba(236,235,230,${0.35 * fade})`
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(kx + 5, ky + 5); ctx.lineTo(lx - 4, ly - 4); ctx.lineTo(lx + 12, ly - 4); ctx.stroke()
    ctx.fillStyle = `rgba(236,235,230,${0.75 * fade})`
    ctx.font = '500 10.5px "JetBrains Mono", ui-monospace, monospace'
    ctx.fillText('KATHMANDU', lx + 18, ly)
    ctx.fillStyle = `rgba(236,235,230,${0.4 * fade})`
    ctx.fillText('27.71°N  85.32°E', lx + 18, ly + 15)
  })

  return (
    <div className="bg-in pointer-events-none absolute inset-0 z-1 bg-ink" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_100%,rgb(255_90_31/.07),transparent_70%)]" />
      <canvas ref={ref} className="absolute inset-0 size-full" />
    </div>
  )
}
