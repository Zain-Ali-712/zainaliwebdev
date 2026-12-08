# Media performance plan (v3)

## Baseline (live site, cache off, full scroll, 1440 px)
- **Home:** ~7.0 MB per visit, ~4 MB of it video (the 3D panels play `loop.mp4` per project). The load event lands at 4.4 s.
- **Case study:** ~2.1 MB, mostly the autoplaying hero video. The load event lands at 5.1 s.
- **On disk:** 27 MP4s (11.3 MB) and 138 full-size JPG screenshots (13.5 MB) in `public/`.

## Goal
- **No project videos.** Each project shows its hero screenshot. Opening a project shows its other screenshots.
- **Instant images.** Every image is pre-sized WebP served straight from the CDN, with no on-the-fly resizing. A tiny blurred preview shows at once and the sharp image fades in, so nothing ever looks blank or janky.
- **Home page under ~1.5 MB** for a full scroll. The case page's first view should be under ~400 KB.

## Plan
1. **Pre-build every image** (`D:\Tools\portfolio-media\optimize.py`):
   - Each screenshot becomes WebP at three widths: 480, 960 and 1600 px (mobile screens at 390 and 780). Variants are named `name-480.webp`, `name-960.webp` and so on.
   - Each project gets `hero-*.webp` (from its homepage screenshot) for the Works room, cards, services capsules and case heroes.
   - The script writes `src/content/media.ts` with each image's width, height and a ~20 px blurred placeholder (base64).
   - Original JPGs, every `loop.mp4`/`loop-sm.mp4` and `poster.jpg` are then removed from `public/work`.
2. **One static loader for all images.** `next.config.ts` gets `images.loader: "custom"` plus a `loaderFile` that maps the width Next asks for to the nearest pre-built variant. Next's built-in resizer is never called, so there's no first-hit delay. `deviceSizes` match the variants.
3. **Swap videos for images:**
   - **Works room:** panels load `hero-960.webp` as a texture (the first two right away, the rest as the section approaches). No `<video>`, no `VideoTexture`.
   - **Phone cards, project covers and case heroes:** `next/image` with the blur placeholder. The case hero is marked `preload`; gallery images are lazy, apart from the first two.
   - **Flying posters in the Works intro:** the 480 px variant.
   - **Services capsules:** the hero variants.
   - Remove `loop`/`loopSm` from the data model, so a video can't creep back in.
4. **LinkedIn reels** stay as videos (they are the content), but with `preload="none"` and a WebP poster. They only download after a hover or tap.
5. **Cache headers:** `/work/*`, `/img/*` and `/reels/*` get `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400`, so repeat visits are instant.
6. **Verify:** re-run `measure.js` on home and a case page, check every page for broken images, and QA at 390, 1440 and 1920. Then type check, lint, build, commit and push (Vercel deploys automatically).

## Execution prompt
> Remove every project video from the portfolio and serve only pre-built WebP screenshots. Run `optimize.py` to create the 480/960/1600 variants, the hero images and `src/content/media.ts` with blur placeholders. Delete the JPGs and MP4s it replaces. Add the static custom image loader and matching `deviceSizes`.
>
> Then swap videos for images in the Works room (image textures), WorkCards, ProjectCover and the case hero. Use blur placeholders everywhere, `preload` only on the first visible image of each page, and lazy-load the rest. Keep the LinkedIn reels as `preload="none"` videos with WebP posters. Add cache headers for `/work`, `/img` and `/reels`.
>
> Measure before and after with `measure.js`, check for broken images, then QA, build, commit and push.
