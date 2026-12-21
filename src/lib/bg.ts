import { createChoice } from './choice'

// The on-page switchers are commented out (App.tsx, Path.tsx). While they're off, a choice remembered
// in this browser from earlier testing is ignored, so everyone sees the defaults below.
// ?bg=<id> and ?path=<id> in the URL still work for a quick preview. Set to true when you turn the switchers back on.
export const SWITCHERS_ON = false

// Which hero background is showing. Chosen: silver lines.
export const BGS = [
  { id: 'mountains', label: 'Mountains' },
  { id: 'contours', label: 'Contours' },
  { id: 'globe', label: 'Globe' },
  { id: 'city', label: 'Kathmandu' },
  { id: 'flow', label: 'Data flow' },
  { id: 'glow', label: 'Glow' },
  { id: 'fluted', label: 'Fluted glow' },
  { id: 'lines', label: 'Silver lines' },
] as const

export type BgId = (typeof BGS)[number]['id']

const bgChoice = createChoice<BgId>('bg', BGS, 'lines', SWITCHERS_ON)
export const setBg = bgChoice.set
export const useBg = bgChoice.use

// What sits beside the Experience & Education timeline. Chosen: git log.
export const PATH_VIZ = [
  { id: 'photo', label: 'Photo' },
  { id: 'climb', label: 'Climb' },
  { id: 'gitlog', label: 'Git log' },
  { id: 'year', label: 'Year' },
  { id: 'route', label: 'Route' },
  { id: 'stack', label: 'Stack' },
] as const

export type PathVizId = (typeof PATH_VIZ)[number]['id']

export const pathViz = createChoice<PathVizId>('path', PATH_VIZ, 'gitlog', SWITCHERS_ON)
