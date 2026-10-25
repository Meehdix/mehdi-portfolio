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
