# Shikhar Shrestha — portfolio

React 19 + TypeScript + Vite 6 + Tailwind CSS v4, with Lenis for smooth scrolling.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Where things live
- `src/content.tsx` — all text, links, projects, timeline, video URLs (edit content here)
- `src/components/` — one file per section: Nav, Hero, About, Work, Stack, Path, Contact, Footer
- `src/lib/scroll.ts` — Lenis + the single rAF loop that drives every scroll animation
- `src/index.css` — Tailwind import, design tokens (`@theme`), and the scroll-animation CSS
- `public/assets/` — photo, hero sky backdrop, résumé PDF

## Hero backgrounds (temporary switcher)

There are six hero backgrounds to compare. Pick one with the pill under the nav, press **B** to cycle (Shift+B goes back), or open a link like `/?bg=globe`. Your choice is remembered.

| id | What it is | File |
| --- | --- | --- |
| `mountains` | Real photo of Machhapuchhre, cut into two layers. The valley slopes climb over the name. | `src/components/bg/Mountains.tsx` |
| `contours` | Moving topographic lines. The cursor raises a hill, and the highest lines glow ember. | `src/components/bg/Contours.tsx` |
| `globe` | Dot-matrix Earth with Kathmandu pulsing. Scrolling dives in. | `src/components/bg/Globe.tsx` (+ `globeDots.ts`) |
| `city` | Kathmandu valley at night. Scrolling pushes in and the lights turn to bokeh. | `src/components/bg/City.tsx` |
| `flow` | Circuit traces with packets of light, which speed up on scroll. | `src/components/bg/Flow.tsx` |
| `glow` | Near-black with one ember light that follows the cursor. | `src/components/bg/Glow.tsx` |

Once you've chosen:
1. Delete `<BgSwitcher />` from `src/App.tsx`.
2. Change the default in `src/lib/bg.ts`.
3. Optionally delete the other files in `src/components/bg/`.

## Timeline visuals (temporary switcher)

Next to Experience & Education there's a second switcher with six options. Pick one above the panel, or open a link like `/?path=climb`. Every option except the photo follows the timeline entry you're reading.

| id | What it is | File |
| --- | --- | --- |
| `photo` | The original denim-jacket photo | `src/components/timeline/Photo.tsx` |
| `climb` | Career as a mountain ascent, one camp per stage | `src/components/timeline/Climb.tsx` |
| `gitlog` | Career as `git log` plus `git show` for the entry you're reading | `src/components/timeline/GitLog.tsx` |
| `year` | Outlined year that rolls like an odometer | `src/components/timeline/YearRoll.tsx` |
| `route` | Metro-style line from Bhaktapur to Vrit (schematic) | `src/components/timeline/RouteMap.tsx` |
| `stack` | Tools piling up layer by layer | `src/components/timeline/StackGrow.tsx` |

The per-stage details (year, camp name, commit message, tools added) live in `PATH_EXTRAS` in `src/content.tsx`.

Once you've chosen:
1. Remove `<PathSwitcher />` from `src/components/Path.tsx`.
2. Set the default in `src/lib/bg.ts` (`pathViz`).

### Photo credits
- Machhapuchhre: Bijay Chaurasia, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Machhapuchhre_or_Fishtail_Mountain_6,993_m_(22,943_ft)-_IMG_5246.jpg).
- Kathmandu at night: Sarojnepal786, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:View_of_Kathmandu_from_Singletree.jpg).
- Globe land data: Natural Earth (public domain).

The edited versions in `public/assets` are shared under the same licence. The footer shows the credit for whichever photo background is active.

### Checkpoints (git tags)

```bash
git reset --hard checkpoint-before-mountains   # no mountains
git reset --hard with-mountains                # drawn (vector) mountains
git reset --hard photo-mountains               # real photo mountains, solid name
git reset --hard outline-name                  # real photo mountains, outlined name
git reset --hard bg-switcher                   # inverted outline + all 6 backgrounds with switcher
git reset --hard vrit-resume                   # + new résumé and Vrit Technologies experience
git reset --hard timeline-visuals              # + 5 timeline visuals with switcher (photo kept)
```
