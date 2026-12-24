# Prime Time service embed core loop

Canonical source: [Atoms](https://1420862-ae9e607eb5974354a627326ebaa4e4a7-6-latest.app.atoms.dev/). Original published-build snapshot: [4ad93155](https://github.com/FREEQUINCY/FREEQUINCY.github.io/commit/4ad93155cdb6d8f0ab2fe9163026f281f1e2b120). Preserve source code and assets; embed adapter references verified compiled JS/CSS instead of duplicating package rows, prices or links.

1. Open the exact original live route. Observe all direct sections, controls, media and link destinations; identify the requested source section, not a reconstruction.
2. Record the route and selector in the explicit allowlist. For a service route verify every vehicle selector state, all price/description/CTA values and exact hrefs, including quote-only cases. Check canonical destination/pricing when access is available; discrepancies are held, not silently changed. Do not send bookings, quotes or notifications during layout QA.
3. Splice only those nodes. Reuse the source bundle, preserve source data and interaction, remove only surrounding header/footer/hero. Use the same origin and a single responsive frame; no extra outer wrapper or nested scrolling.
4. Refine hierarchy in a separate style layer. Desktop: aligned name/description/price/action, consistent 44px touch targets. Mobile: 16px gutters, section heading 26–32px, body 14px, CTA 13px, compact card spacing; place price beside title, description beneath and full-width button. Preserve text and links. Adapt all heights to content; never hide a scrollbar in place of correcting layout.
5. Keep a separate SIM branch of the real system. Personally render the actual entrypoint at 320/393/430/768/1280px; compare each state to the original live source. Check 0 horizontal overflow, natural container height, expansion/shrink on selection, no duplicate page chrome. Verify source asset hashes and link destinations without submitting. Capture before/after and record any gaps. Use `verify.mjs` to repeat the checks.
6. Push only after the requested approval gate and passing personal review; verify actual served URL bytes and re-open the hosted preview. Preserve old URLs, do not edit or publish Wix without separate authorization. A plain fixed-height Wix frame cannot automatically change its outer dimensions; report rather than hide this limitation.

## Admitted routes (2026-12-24)
- Mold: [source route](https://1420862-ae9e607eb5974354a627326ebaa4e4a7-6-latest.app.atoms.dev/services/mold), `#rates` and `.guidance`, three vehicle choices.
- Ceramic: [source route](https://1420862-ae9e607eb5974354a627326ebaa4e4a7-6-latest.app.atoms.dev/services/ceramic), `#rates` and `.guidance`, seven vehicle choices.

Embeds: `/service-embeds/section.html?service=mold|ceramic&section=packages|before-you-book`; review `/service-embeds/index.html?width=320|393|430|768|1280`.

## All remaining service pages — review expansion (2026-12-24)

The public source route directory lists twelve unique specialty service pages. The additional declared /services/tesla route resolves to New Car Prep rather than a unique Tesla package page. Auto pricing remains the already-spliced homepage packages section. The 13 entries in routes.js (12 unique specialty pages plus Tesla alias) preserve the source routes:
- `#rates`: mold, ceramic, film, tint, oil, boat, rv, truck, fleet.
- `.infoRows`: new-car-prep and tesla alias; source protection options, not a pricing table.
- `.subHero` quote excerpt: collection and aircraft; source descriptive line and specialty quote action only, not a fabricated price or full duplicate hero.
- `.guidance`: all 13 routes.

Source link destinations, input calculations and text must match original. Fleet's example discounts remain expressly proposed, not active offers. Source-relative New Car Prep guidance links resolve to the original Atoms navigation route rather than an invalid relative GitHub Pages path. A separate review page offers both slices, viewport controls and literal per-section copyable code. For CMS dynamic usage, bind a stable service key and section to the same custom element; do not change Wix until the owner selects the CMS/static mapping. Review-only embed hosting is separate from Wix editor changes or publishing.

SIM result: all 13 declared service routes rendered at 320, 393, 430, 768 and 1280 pixels; 65 route-width pairs, selector states and Fleet oil calculator inputs (0, 85.50, 999999.99, invalid text) compared to the exact source snapshot. Live Atoms route DOM inventory matched all 14 service-directory and detail routes; live source JS and CSS SHA-256 matched the snapshot (JS 8e2d9283034e5597be791ae61153329b1f3b1dd97a27e8fcb1ca7a9073435a99; CSS 27d69e5f9f7c08453d111dd7f95ddc67bf3996d2d85f5c5483d62add8fcd1632). Desktop/mobile screenshots manually examined; repaired Fleet price-column clipping before passing. No Urable or Wix submissions. Wix CMS/editor behavior is not verified by this SIM.
