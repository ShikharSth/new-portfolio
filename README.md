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

## Design
- Hero background: a metallic ring texture with an ember light that follows the cursor (`src/components/bg/Lines.tsx`, image in `public/assets/lines.jpg`).
- Cursor light: a soft ember glow follows the mouse across the whole site, on mouse devices only (`src/components/CursorGlow.tsx`).
- Experience & Education: the career shown as `git log`, following the entry you're reading (`src/components/timeline/GitLog.tsx`).
- Other backgrounds and timeline visuals are kept in `src/components/bg/` and `src/components/timeline/`. The defaults are set in `src/lib/bg.ts`.

## Photo credits
- Machhapuchhre: Bijay Chaurasia, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Machhapuchhre_or_Fishtail_Mountain_6,993_m_(22,943_ft)-_IMG_5246.jpg).
- Kathmandu at night: Sarojnepal786, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:View_of_Kathmandu_from_Singletree.jpg).
- Globe land data: Natural Earth (public domain).

The edited versions in `public/assets` are shared under the same licence. They're used by the alternative photo backgrounds, and the footer shows the credit whenever one is active.
