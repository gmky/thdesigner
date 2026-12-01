# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static site for "10+ Archviz", a Vietnamese interior/architecture design & 3D visualization studio. React 18 + TypeScript + Vite. UI copy is Vietnamese. The owner asked for the layout, interactions, and animations to match amandamartocchio.com as closely as possible, using the studio's own content and images (never copy that site's text, logo, photos, or code). Look: white 72px frame around full-bleed images, light Be Vietnam Pro (stand-in for their licensed Untitled Sans), Roboto Slab 300 (stand-in for their slab "Outsiders") for project names, menu links, and About headings, single accent `#ff481c`. No backend, no API calls, no router library, no state library, no new dependencies, no test suite.

## Commands

- `npm run dev` / `yarn dev`: Vite dev server
- `npm run build`: `tsc -b && vite build` (type errors fail the build; `noUnusedLocals`/`noUnusedParameters` are on)
- `npm run preview`: serve the production build

`package.json` pins Yarn 3 (`packageManager`), but the local `node_modules` was installed with npm, so `yarn <script>` fails with "Couldn't find the node_modules state file" until `yarn install` is run. If so, run binaries directly: `./node_modules/.bin/tsc -b && ./node_modules/.bin/vite build`.

`npm run lint` is broken: `eslint.config.js` imports `typescript-eslint`, which isn't installed, and the script passes the legacy `--ext` flag. Use the build (tsc) as the check.

## Architecture

- **All copy and image paths live in `src/data/content.ts`** (contact, menu links, hero, projects with `slides`, `about` page copy, team). Components only render this data. Edit content there, not in JSX.
- **Routing:** `useHashRoute` parses `location.hash` into a `Route` object: `home` (`#/`), `contact` (`#/lien-he`, which is the About page scrolled to its `#lien-he` contact block), `projects` (`#/du-an`, a 2-column grid page), `project` (`#/du-an/<slug>`, a detail page), and `about` (`#/gioi-thieu`). It also bumps a `key` when a link to the *current* hash is clicked, so the page can re-scroll (home back to screen 0, About back to the contact block). `App.tsx` maps routes to a page key (`pageKey`). When the key changes it runs an animsition-style fade (out 500ms, in 1000ms); `about` ↔ `contact` share a key, so they only scroll. `PageLoader` (an orange line growing 0→100→300px) shows on first load. `html.is-home` (no document scroll) is set for the home page and the project detail page.
- **Projects data:** each project in `content.ts` needs a unique `slug`. `projectHref()` and `projectCover()` (optional `cover`, otherwise the first slide image) are the helpers. `ProjectsPage` is the grid (3:2 images; hover scales 1.03 and fades to 0.75). `ProjectDetailPage` reuses `ProjectSection` inside the same fixed/frames layout as a home screen, adds prev/next/"Tất cả dự án" links in the bottom frame (hidden on mobile, where the frame is 18px), and an unknown slug shows a "not found" message. On the home page the project title links to its detail page.
- **Home = custom fullPage clone** (`components/home/HomePage.tsx`): a fixed `.fp` track translated by `-index * 100%` (1s ease). Screens: 0 intro, 1..n projects. The owner removed the old contact/outro screen, so the page ends on the last project image. Wheel input is throttled so one gesture equals one screen (trackpad inertia is ignored via `animEnd` plus a wheel-gap check). Keyboard ↑↓/PgUp/PgDn/Space/Home/End and touch swipe also navigate. The intro→project transition fades in fixed white `.frames`. Overlay text on each project fades out fast (0.1s) when leaving and fades in (0.6s) after the 1s scroll settles. Scrolling is locked while the menu, info panel, or fullscreen is open. The `html.is-home` class disables document scroll.
- **Project screen** (`ProjectSection` + `Slider`): `Slider` is an infinite horizontal carousel (clone first/last slide, then jump on `transitionend`), with left/right half click zones, pointer drag/swipe, and an imperative `next/prev` handle used by the fixed orange side arrows and ←/→ keys. A slide is `full` or `half` (two images side by side). "Thông tin" slides a white `.details` panel up over the image (0.5s). "Toàn màn hình" expands `.stage` to `inset: 0` inside its own section, so there's no `position: fixed` under the transformed track. A fixed orange `.close-x` (or Esc) closes either one. With info open it takes the burger's spot (burger hidden). In fullscreen the "10+" logo and burger stay visible and `.close-x--fs` sits just left of the burger. Fullscreen also shows round side arrows (`.fp-arrow--fs`) and an "n / total" counter.
- `Header.tsx`: "10+" wordmark plus 3-line burger, always `position: fixed` on every page (white over the intro, orange elsewhere). On scrolling pages (About, projects list) `solid` adds a fixed white 72px bar behind them so content scrolls underneath. The menu panel slides down from the top (0.5s) with links on the left and contact info on the right.
- About page (`#/gioi-thieu`, `components/about/AboutPage.tsx`) is a normal scrolling "luxury editorial" page. Its copy is the **old pre-rewrite site's text kept word for word** (owner's request), stored in `about` in `content.ts`, plus `team`, `projects`, and `contact`. Order: framed opening image with statement, intro and CTA, 01 Năng lực (alternating image/text), 02 Quy trình (dark band), 03 Cam kết (sticky heading with roman-numeral list), 04 Đội ngũ (grayscale portraits), 05 Dự án (first 3 projects), "Make it yours" contact split, footer. Styles are `.lux-*` in `index.css`. Its IntersectionObserver adds `.is-visible` to `.lux [data-reveal]`: blocks fade and rise, and `figure[data-reveal]` drops a cover pseudo-element whose color is `--cover` (set `--cover` on sections with a non-white background).
- Styling is one hand-written stylesheet, `src/index.css`, with tokens on `:root` (`--frame` is 72px, or 18px on mobile). There is deliberately **no `prefers-reduced-motion` kill-switch**: the owner's Windows has animation effects off and they explicitly want the animations to run.
- Images are served from `public/images/`. `public4.avif`/`public5.avif` are actually WebP files with an `.avif` extension; browsers sniff the content, so they work.

## Leftovers

- `public/files/` (`api_document.yaml`, `products.json`, `users.json`, `data.txt`) is from the old API-driven version and isn't used.
- Unused dependencies remain in `package.json`: `axios`, `he`, `three`, `@react-three/*`, `react-slick`, `slick-carousel`, `lazysizes`, `@fortawesome/*`, `openapi-typescript-codegen`, `sass`.
