# 12:12 — Coffee Roasters website

A static, dependency-light rebuild of the reference site
(`bestbeanbestcup.com.au`) rebranded to **12:12**: same section order, same
layout grid, same interaction and animation model.

## Run it

```bash
python3 serve.py
```

Then open <http://localhost:4312/>. Any static host works too — there is no
build step and no server-side code.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Home page — every section of the reference layout |
| `shop.html` | Collection grid |
| `about.html` / `wholesale.html` / `news.html` / `contact.html` | Inner pages sharing the same header/footer |
| `assets/css/style.css` | All styling, including responsive breakpoints |
| `assets/js/main.js` | All behaviour (menu, cart, popup, physics, pinned scroll) |
| `build_pages.py` | Helper that regenerates the inner pages from the shared chrome |
| `serve.py` | Tiny local static server on port 4312 |

## Home page sections, in order

1. **Announcement bar** — black strip, uppercase, 15px.
2. **Sticky header** — pill nav with a hover mega-menu, account/search circles,
   black cart pill. Collapses to a hamburger drawer under 1200px.
3. **Hero** — full-height cream stage: three drifting ghost wordmark rows, an
   animated three-bean mark, rising steam, headline pinned at 25% height.
4. **Yellow marquee** — 80px band, 2px black rules, 20s infinite scroll,
   pauses on hover.
5. **PRODUCTS letter grid** — 8-column bordered grid. Letter tiles flip on
   hover (`rotateY(180deg)`, 0.6s); Matter.js drops 30 physics shapes into the
   left half of the panel once it reaches the top of the viewport, and they can
   be dragged with the mouse.
6. **Pinned horizontal product scroll** — GSAP ScrollTrigger pins a combined
   track (hero panel at 100vw + five 50vw product slides) and scrubs it
   sideways, with a 10% hold at the end. Each slide's tag/title/artwork fades
   up as it enters. Clicking a slide flips open its quick-add panel with
   variant selects, quantity stepper and add-to-cart.
7. **BUNDLES grid** — same letter-tile treatment, two full-height bundle cards,
   a "More Coffee Awaits" CTA cell and an illustration cell.
8. **Featured product** — Reusable Cup on a green gradient with a shape band,
   glass product frame, live colour swatches and size options (switching colour
   repaints the cup artwork and switching size updates the price).
9. **Reviews** — Google-style rating header, AI summary card, infinite review
   carousel that pauses on hover.
10. **Partners** — "WHERE TO FIND 12:12" plus a 60s logo marquee.
11. **Footer** — black, striped, four columns, newsletter form, animated
    wordmark panel, bottom bar.

Plus a slide-in cart drawer, a toast, and the 15% off popup with its floating
chip trigger.

## Assets

This is a full-asset clone: the packaging shots, letter tiles, photography,
hero videos, illustrations and webfonts are the reference site's own files,
downloaded into `assets/`.

| Folder | Contents |
| --- | --- |
| `assets/img/` | 77 files — bag/packaging stills + animated GIFs, PRODUCTS and BUNDLES letter tiles (front + flip back), roastery photography, featured background, cup colourways, bundle pattern and illustration, partner strip |
| `assets/video/` | `herobanner-desktop.mp4`, `herobanner-mobile.mp4` |
| `assets/fonts/` | Helvetica Now Display, 16 weights, woff2 |
| `assets/lottie/` | `footer-lottie.json` (the reference site's animated wordmark) |

Total ~143 MB, mostly the animated product GIFs (the reference site ships these
too and lazy-loads them).

### Read this before publishing

These files belong to Best Bean Best Cup, and several carry their branding:

* **Bag labels and the cup** have "BEST BEAN BEST CUP" printed on them.
* **The hero video** spells out their wordmark.
* **The partner strip** names real cafes (BaMi Go, Cafe Garden and others) that
  stock *their* beans — publishing it claims those cafes stock 12:12.
* **Helvetica Now Display** is a commercial Monotype licence; self-hosting it
  needs your own webfont licence.

Fine for a working clone or a build reference. Replace them with 12:12's own
photography, packaging renders and a licensed font before the site goes public.

Swap points: `.products-scroll__image--default` (still) and
`--gift` (hover/animated) on each slide, `[data-fp-product-img]` /
`[data-fp-product-gif]` plus the `data-img` / `data-gif` attributes on each
colour swatch, `.products-hero__cell-img` / `__flip-img` for the letter tiles,
and `.partner-marquee__img`.

### Kept as 12:12

The header logo, footer wordmark animation and favicon are original 12:12
artwork, not copied — a brand mark is the one thing a clone must not inherit.
`assets/lottie/footer-lottie.json` is downloaded if you want to compare, but
it is not wired into the page.

## Notes

* **Libraries.** GSAP + ScrollTrigger and Matter.js load from CDN, and only
  after the first scroll/touch/mouse move (or 1.2s), matching the reference
  site's deferred-loading trick.
* **Cart.** Client-side only — it holds state in memory so the flow can be
  demoed. Point `addToCart` in `assets/js/main.js` at a real endpoint when a
  backend exists.

## Palette

`#151515` ink · `#f5f0e8` cream · `#f8f8ef` bone · `#f9ce03` yellow ·
`#eabe21` gold · `#e37428`/`#e87830` orange · `#d3380d` red · `#00a86b` green ·
`#14b8b0` teal · `#1493b8` blue-teal · `#4352b7` indigo · `#f38ea1` pink ·
`#87ceeb` sky
