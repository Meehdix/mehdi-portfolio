# Mehdi Allem — Creative Strategist

A complete React, TypeScript and Vite portfolio. Content lives in `src/data/portfolio.json`; it includes all 37 ad assets, the two portraits, brand metrics, process copy and contact details.

## Run locally

Use Node.js 20.19+ or 22.12+ and pnpm 11:

```sh
pnpm install
pnpm dev
```

The development URL is `http://127.0.0.1:5173/`. Build with `pnpm build`; preview that build with `pnpm preview`.

## Edit the site

- `src/App.tsx`: sections, filtering, media viewer, hero reveal and GSAP timelines.
- `src/styles.css`: navy palette, typography, glass controls and responsive layout.
- `src/data/portfolio.json`: editable content database. No database service is required.
- `src/components/ui/TypeRemixPreloader.tsx`: the supplied seven-treatment type remix, personalized for Mehdi. It plays on page entry, can be skipped and completes once.
- `src/components/ui/SwipeRail.tsx`: phone card scrolling, indicators and next/previous controls.
- `src/components/ui/KeycapOrb.tsx`: the supplied WebGL keycap component adapted for a transparent section.
- `src/components/ui/RidgelineFooter.tsx`: the supplied procedural mountains, adapted to navy. Footer layout is preserved.
- `public/assets/portrait-silhouette.svg`: masks a matching portrait layer so the hero arcs pass behind the person.
- `public/assets/parallax-foreground-organic.png`: a real RGBA foreground, separate from the distant landscape.

The `@/components/ui` and `@/lib/utils` aliases and `components.json` follow the shadcn project structure. Tailwind CSS 4 is configured through Vite.

## Media and claims

Images retain their intrinsic aspect ratios. Videos use ImageKit original delivery (`tr=orig-true`) to avoid the account's exhausted video transformation allowance. They load metadata for previews and play in the native dialog; no transformed video poster is requested.

Company relationships and results were explicitly confirmed by the portfolio owner. Relative percentage changes are recalculated from the supplied endpoints. Huel's $40k monthly-spend baseline is derived from the supplied sevenfold scale to $280k. Its CAC comparison is indexed, not a fabricated dollar amount. Brand-wide outcomes are separate from individual creative performance. Sample briefs are labeled illustrative.

No testimonials, downloadable résumé or booking link are invented. The main contact action opens the supplied email address.

## Motion

The full animated experience stays enabled. The hero reveals on hover without a separate toggle; rounded orbit lines remain behind the portrait on every screen size. All seven preloader treatments keep MEHDI on one line. The vault defaults to Videos and offers Pictures separately; modal navigation stays within the chosen format. Desktop parallax pins for 650px; phones use an unpinned scene. Animation and observers clean up on unmount.

## Hosting

`.openai/hosting.json` identifies this private Sites project and its static `dist` output. It contains no credentials. A source archive can also be deployed to any static Vite-compatible host. Sites access remains owner-private until the owner changes sharing.

See `ASSET-NOTES.md` for the generated layered art and `QA.md` for checks performed.

## Section transitions and clarity

The scenic background is clipped independently; the foreground extends past the scene and over the process section. Its lower outline is a genuine irregular alpha contour, with a fully transparent final row. There is no rectangular bottom crop or gradient mask hiding it. The About section uses a full-width gradient ending at the exact footer background color. Impact and marquee colors also blend between sections.

The final parallax plates are 1672 × 941; the restoration increased detail rather than producing a 4K master. Reduced scene overscan avoids the previous unnecessary enlargement. The mountain canvas now renders at about one CSS pixel per source pixel, with a density-aware cap, instead of stretching every source pixel across three CSS pixels.
