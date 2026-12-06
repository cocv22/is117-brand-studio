# Never Say Never — Ink & Resolve

**As long as you live, you have a chance.**

An IS117 Introduction to Web Development individual project exploring how a simple white T-shirt can communicate perseverance and ambition. Never Say Never uses three motivational design concepts: **FIGHT / 闘, DREAM / 夢, and FLY / 飛**. The audience includes people facing setbacks and people who want their clothing to express their aspirations.

## Live project

- [Build B — final selected storefront (story-first)](https://cocv22.github.io/is117-brand-studio/build-b.html)
- [Build A — alternative storefront (product-first)](https://cocv22.github.io/is117-brand-studio/build-a.html)
- [Build A/B comparison and test protocol](https://cocv22.github.io/is117-brand-studio/build-ab.html)
- [Review 4 — Improve](https://cocv22.github.io/is117-brand-studio/build-ab.html#improve)
- [Initial research](https://cocv22.github.io/is117-brand-studio/research.html)
- [Original storefront](https://cocv22.github.io/is117-brand-studio/)
- [Related portfolio](https://cocv22.github.io/is117-portfolio/layout-b.html#shirt-case)

**Current status (December 6, 2026):** Both A/B storefronts are published. Build B is the student's final design selection, superseding the earlier Build A preference. Both variants share the same shopping functionality; this selection is not a measured A/B performance result.

## Features

- Story-first and product-first presentations using the same brand identity and shopping logic.
- Interactive FIGHT, DREAM and FLY designs on front/back digital shirt mockups.
- White, crimson, gold and sky-blue ink; matte or shine finish (white is matte only).
- Sizes S, M, L and XL, with integer quantities from 1 to 99 per cart line.
- Demo bag with quantity controls, a fictional $28 unit price and calculated totals.
- Simulated checkout, saved order reference and Order history accessible after a reload.
- Responsive layout, keyboard-accessible controls and a custom crimson NSN monogram.

The shirt images are digital concept mockups, not photographs of manufactured products. This is a classroom demonstration: no real purchases, payments, customer accounts, shipping or personal information are collected.

## Technology and implementation

HTML, CSS and JavaScript provide the storefront. Both builds share `public/build.js` and `public/build.css`. JavaScript validates configurations, updates the previews, manages the bag, calculates totals and saves fictional orders using browser `localStorage`. Saved orders persist on the same browser/device until demo history or site data is cleared.

GitHub Pages hosts static files. The Node.js development server serves local files and supports live reload; it is not a checkout API. The experimental SQLite extension is suspended on a separate branch and is not part of the published storefront.

The student directed the brand concept, design choices, revisions and manual verification. AI assisted with implementation, digital mockups, debugging, automated tests and documentation.

## Feedback and verification

| Evidence                                                                    | Result                                                                          |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [Peer feedback #11](https://github.com/cocv22/is117-brand-studio/issues/11) | General positive visual feedback; no measured A/B winner                        |
| [PR #15](https://github.com/cocv22/is117-brand-studio/pull/15)              | Removed decorative numbering and refreshed cached assets                        |
| [PR #18](https://github.com/cocv22/is117-brand-studio/pull/18)              | NSN branding, Order history navigation and saved-order shortcut                 |
| [PR #19](https://github.com/cocv22/is117-brand-studio/pull/19)              | Mobile imprint correction; 33 Chromium tests passed                             |
| [Improve issue #17](https://github.com/cocv22/is117-brand-studio/issues/17) | Student-reported checkout persistence, mobile layout, links and branding checks |

The student verified a DREAM / gold matte / size M / quantity two order with the same reference and $56.00 total after reload. The student subsequently confirmed the corrected mobile image works fine. These are self-tests, not independent peer tests. The student later [confirmed an independent classmate shopping pass](https://github.com/cocv22/is117-brand-studio/issues/17#issuecomment-7463081886): the teammate placed a fictional order and retrieved the same reference and total after reload without assistance. The student also [confirmed a repeat attempt after the Order history improvements](https://github.com/cocv22/is117-brand-studio/issues/17#issuecomment-7463102471). Specific hesitation and comparative results were not reported.

## Run locally

Requirements: Git, npm, and Node.js 22.16+ on the 22 LTS line or Node.js 24+.

```sh
git clone https://github.com/cocv22/is117-brand-studio.git
cd is117-brand-studio
npm ci
npm run dev
```

Open `http://127.0.0.1:5173/build-b.html` (or use the address printed in the terminal). The development server refreshes the page when files under `public/` are saved. Stop it with Ctrl+C; use `npm run preview` for a preview without automatic reload.

## Quality checks

```sh
npm run setup:browser
npm run check
```

The check command includes formatting, HTML/CSS/JavaScript lint, Node server tests and Playwright browser/axe checks. Use `npm run format` to correct formatting issues.

For a manual demonstration, select DREAM, gold matte, M and quantity two in Build B; add to bag, verify $56.00, place a fake order, reload and locate the same reference and total in Order history. Also try invalid size/quantity input and a narrow mobile layout. Use fictional orders only.

## Repository guide

- `public/build-b.html` and `public/build-a.html` — storefront variants.
- `public/build-ab.html` — design comparison, feedback and Improve record.
- `public/build.js` and `public/build.css` — shared shopping logic and styling.
- `public/research.html`, `public/styleguide.html` and `public/explorations/` — earlier research and design evidence.
- `server.mjs` — local development and preview server.
- `tests/` — automated checks.
- [SPEC.md](SPEC.md), [LEARNING.md](LEARNING.md) and [AGENTS.md](AGENTS.md) — historical decisions, learning evidence and coaching guidance.

Based on the [IS117 Brand Studio template](https://github.com/kaw393939/is117-brand-studio). The project's GitHub Pages workflow checks and publishes static files from `main` when enabled. Local changes and feature branches do not automatically change the live site.
