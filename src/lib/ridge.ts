// Procedural mountain ridgelines (deterministic, so every load draws the same range).
// Midpoint displacement gives the jagged crest; a few hand-placed peaks give it a Himalayan skyline.

export const W = 1600
export const H = 900

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function displace(n: number, amp: number, rough: number, rand: () => number) {
  const a = new Array<number>(n).fill(0)
  a[0] = (rand() - 0.5) * amp
  a[n - 1] = (rand() - 0.5) * amp
  let d = amp
  for (let step = n - 1; step > 1; step >>= 1) {
    for (let i = step >> 1; i < n; i += step) a[i] = (a[i - (step >> 1)] + a[i + (step >> 1)]) / 2 + (rand() - 0.5) * d
    d *= rough
  }
  return a
}

export type Peak = [x: number, height: number, halfWidth: number]

export type RidgeOpts = { seed: number; base: number; amp: number; rough?: number; peaks?: Peak[]; snow?: number }

const fmt = (n: number) => Math.round(n * 10) / 10

export function ridge({ seed, base, amp, rough = 0.56, peaks = [], snow }: RidgeOpts) {
  const rand = rng(seed)
  const n = 257
  const noise = displace(n, amp, rough, rand)
  const pts: [number, number][] = []
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * W
    let lift = 0
    for (const [px, ph, pw] of peaks) {
      const d = Math.abs(x - px * W) / pw
      if (d < 1) lift += ph * Math.pow(1 - d, 1.35)
    }
    pts.push([x, base - lift + noise[i]])
  }
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${fmt(x)} ${fmt(y)}`).join('')
  // padded past the left edge so the shifted shadow copy still covers x = 0
  const fill = `M-300 ${H + 2}L-300 ${fmt(pts[0][1])}L${line.slice(1)}L${W} ${H + 2}Z`

  // snow cap: band between the crest and a ragged snowline
  let cap = ''
  if (snow !== undefined) {
    const ragged = displace(n, 46, 0.62, rand)
    const bottom = pts.map(([x, y], i) => [x, Math.max(y, snow + ragged[i] + (y - base) * 0.18)] as [number, number])
    cap =
      pts.map(([x, y], i) => `${i ? 'L' : 'M'}${fmt(x)} ${fmt(y)}`).join('') +
      bottom
        .reverse()
        .map(([x, y]) => `L${fmt(x)} ${fmt(y)}`)
        .join('') +
      'Z'
  }
  return { line, fill, cap }
}
