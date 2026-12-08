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

## Hero mountains

The hero background is a real photo of Machhapuchhre (Fishtail), Annapurna, Nepal, cut into two layers and toned to the site's monochrome:

- `public/assets/machapuchare(-sm).webp`: the snow massif with the sky removed. It sits behind the name and drifts slowly.
- `public/assets/valley(-sm).webp`: the foreground valley slopes, fading into ink. They climb over the name as you scroll.

`src/components/Mountains.tsx` sets how far each layer moves (`k`).

Photo by Bijay Chaurasia, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Machhapuchhre_or_Fishtail_Mountain_6,993_m_(22,943_ft)-_IMG_5246.jpg). The cut-out, toned versions in this repo are shared under the same licence. Keep the footer credit if you keep the photo.

Checkpoints (git tags):

```bash
git reset --hard checkpoint-before-mountains   # no mountains
git reset --hard with-mountains                # drawn (vector) mountains
git reset --hard photo-mountains               # real photo mountains, solid name
git reset --hard outline-name                  # real photo mountains, outlined name
```
