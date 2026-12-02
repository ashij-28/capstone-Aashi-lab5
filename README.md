# Pennywise: Learn money. Master money.

**Theme:** Fintech Dashboard (Web Dev I, Lab 5 Capstone). A responsive, gamified money-learning site built with HTML5, CSS3 (Flexbox + Grid) and a little JavaScript for the live demo app.

## Sections implemented
- **Header / nav:** logo + brand, internal links, "Skip to main content" link.
- **Hero:** title, tagline, call-to-action button, illustration, fade-up keyframe animation.
- **Features, Stats:** `<article>` cards in a CSS Grid.
- **Transactions:** `<aside>` filter controls and transaction cards.
- **Live app:** the original Pennywise tracker, trading/SIP simulations and lessons (JS, `js/*.js`).
- **Pricing:** three plan cards. **Contact:** form with labels, `required`, placeholders, plus an FAQ accordion (`<details>`).
- **Footer:** contact links, SVG social icons, copyright.

## Breakpoints and layout
| Width | Behaviour |
|---|---|
| ≥1400px | Larger root font size |
| ≤1024px | Card grids become 2 columns |
| ≤768px | Everything single column, header items stacked |
| ≤480px | Small-phone font and spacing tweaks |

The live app switches to a bottom tab bar at ≤760px. Techniques: Flexbox (header, hero, footer, rows), CSS Grid (cards, stats, forms), CSS variables in `:root`, `rem` units, 0.25s transitions, hover effects, Google Font (Plus Jakarta Sans), `prefers-reduced-motion` support.

## Accessibility
Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), alt text on all images, a label for every form field, `aria-label` on navs and icon links.

## How to open
Double-click `index.html` (no install). GitHub Pages link (optional): _add yours here_.

## Structure
```
index.html   css/style.css   images/   js/ (script, tracker, sims, learning, site)
screenshot-desktop.png   screenshot-mobile.png
```
Money in the simulations is virtual; data is stored in the browser's localStorage.
