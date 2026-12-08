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

The hero background is a procedural Himalayan range: `src/lib/ridge.ts` draws the ridgelines and `src/components/Mountains.tsx` sets each layer's colour, peaks and scroll speed (`k`). Far ranges sit behind the name, near ranges climb over it as you scroll.

To go back to the version without mountains:

```bash
git reset --hard checkpoint-before-mountains
```
