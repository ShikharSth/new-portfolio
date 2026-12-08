import { createChoice } from './choice'

// Which hero background is showing. Temporary: lets you compare options with the switcher.
export const BGS = [
  { id: 'mountains', label: 'Mountains' },
  { id: 'contours', label: 'Contours' },
  { id: 'globe', label: 'Globe' },
  { id: 'city', label: 'Kathmandu' },
  { id: 'flow', label: 'Data flow' },
  { id: 'glow', label: 'Glow' },
] as const

export type BgId = (typeof BGS)[number]['id']

const bgChoice = createChoice<BgId>('bg', BGS, 'mountains')
export const setBg = bgChoice.set
export const useBg = bgChoice.use

// What sits beside the Experience & Education timeline. Temporary, same idea.
export const PATH_VIZ = [
  { id: 'photo', label: 'Photo' },
  { id: 'climb', label: 'Climb' },
  { id: 'gitlog', label: 'Git log' },
  { id: 'year', label: 'Year' },
  { id: 'route', label: 'Route' },
  { id: 'stack', label: 'Stack' },
] as const

export type PathVizId = (typeof PATH_VIZ)[number]['id']

export const pathViz = createChoice<PathVizId>('path', PATH_VIZ, 'photo')
