# Marketing site — UI kit

A high-fidelity recreation of the Payoneer marketing website built from the Figma
file (`/Web-site-home-page-Anna/HP-design` and `/Components-WIP/*`).

The kit is **a static prototype**, not production code. It demonstrates how the
brand foundations from `colors_and_type.css` compose into real marketing surfaces:
a sticky header, full-bleed hero, dark trust strip, "One platform" feature grid,
balance/product UI snapshot module, customer-story stack, three-column footer,
and the final CTA band.

## Components in `components.jsx`

| Component | What it is |
|---|---|
| `Header` | Sticky nav with logo, primary menu (Solutions / Pricing / Resources), and Sign in / Sign up buttons. |
| `Hero` | Centered headline + sub + primary CTA + decorative dot-grid background; floating UI snapshots. |
| `TrustStrip` | Dark "190+ countries · 17+ languages · $6.1B quarterly" stat band. |
| `FeatureGrid` | 3-up grid of feature boxes with icon halo + title + body + secondary CTA. |
| `ProductPreview` | Two-column "balance card" UI snapshot on Charcoal surface. |
| `CustomerStory` | Photo + pull-quote + attribution row. |
| `CTABand` | Final pink/electric panel with "Sign up today" call to action. |
| `Footer` | Four-column link footer with logo and legal row. |

## How to view

Open `index.html` directly. It is a single self-contained page that imports
React from a CDN and renders the components in order.

## What's intentionally simplified

- Interactions: nav menu items are not real anchors; CTAs do not submit.
- The Halo logo is the master PNG, not the live animated mark.
- The illustrated persona / icon composites are represented with placeholder
  shape compositions — drop in real photography for production use.
