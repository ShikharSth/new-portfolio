import { STAGES } from '../../content'

/**
 * Written by <Path> every frame, read by the visuals beside the timeline.
 *   a: which stage you're reading, as a float in chronological order (0 = oldest … last = now).
 *      Scrolling down the timeline goes back in time, so `a` falls as you scroll.
 *   r: how far the panel has scrolled into view (0 → 1), for draw-on entrances.
 */
export const pathProgress = { a: STAGES.length - 1, r: 0 }

export const LAST = STAGES.length - 1
