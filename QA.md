## Final UI update — 25 October 2026

Verified the vault starts with 19 videos and switches to 18 pictures with no videos rendered in picture mode. Removed hero reveal/global motion buttons. Motion is enabled and responsive orbit lines display. Mobile 390px preloader name uses one nowrap line (293px wide). TypeScript and production build pass. Earlier QA below records prior versions; pause/reveal buttons have since been removed.

# Verification — 25 October 2026

Passed TypeScript checking and a Vite production build after the final source changes. The build produced a 148 kB gzip main JavaScript bundle; the keycap and mountain canvases are separate lazy-loaded chunks.

Browser checks used a desktop preview and a 390 × 844 phone viewport:

- The supplied personalized Type Remix preloader appears on reload, completes automatically and releases the page. Skip intro works.
- Hovering the portrait reveals its cybernetic counterpart. The portrait layer hides the rounded arcs over the face. Phone reveal toggle works.
- Desktop parallax uses separate background, text and RGBA foreground layers. Observed independent transforms while scrolling and a pinned scene at viewport top. Phone scene uses normal scrolling.
- The generated foreground is 1672 × 941 RGBA with both fully transparent and opaque pixels. Both layers uploaded successfully to ImageKit.
- Phone navigation opens and closes on a section link. Brand rail advances to Huel and its indicator changes to 02/02.
- Huel's video folder action filters the gallery to 11 creatives. The original Huel video in the dialog reached readyState 4 and its playback time advanced. Escape closes the viewer and restores focus to its card.
- Brand metrics, picture/video counts, gallery filters and keycap rendering were also checked during the initial implementation.
- Pause/resume changes the site motion state in both directions, including when preference storage is unavailable.
- No horizontal phone-page overflow was observed. No portfolio runtime errors appeared in the checked browser logs.
- Contact URLs match the supplied email, LinkedIn and telephone details. The working footer design is preserved.

Scope: browser QA was performed in the Codex in-app browser. This is not a cross-browser or real-device certification. ImageKit media and Google Fonts remain external delivery dependencies; original video delivery avoids the account's exhausted transformation allowance.

## Follow-up: shaped overlap, fades and clarity

- Production build and TypeScript checks pass after these edits (main JavaScript: 148.08 kB gzip).
- The foreground is outside the clipped background viewport, with a real irregular underside. At the tested desktop boundary its image extends roughly 150 CSS pixels into the process section; the phone case extends about 95 pixels. Text remains below the artwork.
- The final PNG's bottom row is fully transparent, and the sampled lower solid contour varies from y=791 to y=921. No rectangular crop or CSS bottom fade defines its silhouette.
- Desktop card movement produces a real matrix3d rotation (observed about 6° on each axis), view-driven foil and separate artwork depth. Mobile rail still advances to 02/02 with no page overflow.
- About's gradient ends at rgb(3,6,13), exactly matching the footer's background. Other differing section backgrounds also blend at their boundaries.
- At a 1440px desktop viewport the footer canvas renders 1425 × 430 source pixels for a 1425px CSS width, versus approximately 475 columns previously. Canvas sampling uses smooth rendering and an adaptive maximum density to control work.
- All three final ImageKit images loaded at their native dimensions: detailed background 1672 × 941, organic foreground 1672 × 941, transparent wordmark 2146 × 733. No portfolio errors were observed in browser logs.
