---
name: payoneer-design
description: Use this skill to generate well-branded interfaces and assets for Payoneer (the cross-border financial platform), either for production or throwaway prototypes/mocks/decks/social posts/banners. Contains the master brand guidelines, color tokens, Avenir Next World fonts, level-1 icon set, marketing UI kit components, and slide templates.
user-invocable: true
---

Read `README.md` first — it covers the brand context, content fundamentals (voice
& tone), visual foundations (color, type, layout, iconography), and the file
index for this design system.

Then explore the other available files:

- `colors_and_type.css` — drop-in CSS variables + base styles. Always link this
  from any HTML you produce.
- `fonts/` — Avenir Next World TTFs (the brand typeface). Six weights.
- `assets/logos/` — master + stacked Payoneer logos in PNG (on-light + on-dark).
  Use these as-is; do not redraw the Halo.
- `assets/icons/` — the level-1 line icon set as `currentColor` SVGs (110+
  icons). Recolor by setting `color:` on the parent halo (the filled circle
  that wraps every icon). Open `preview/icons-index.html` to browse / search.
- `preview/` — small specimen cards that document foundations.
- `ui_kits/marketing-site/` — high-fidelity JSX components for the marketing site
  (header, hero, feature box, CTA, footer, balance card, customer story).
- `slides/` — 16:9 slide templates (cover, content, big-stat, quote, section).

## Core rules (do not break)

1. **70–90% Black & White** in every layout (including tints). Secondary colors
   are accent-only, 10–30%.
2. **Avenir Next World** for all type. Demi is the primary header weight, Regular
   is body, Bold is for major heroes only.
3. **Sentence case** by default. ALL CAPS only for oversized campaign posters.
4. **No emoji**, no hand-drawn doodles, no organic illustrations. The geometry is:
   Halo → Circle → Rounded-corner Box.
5. **Buttons** are 6px radius. Primary CTA = Electric Blue `#0033FF`. Secondary CTA
   = Charcoal Black `#1E1E28`. Link button = Neon Purple-200 `#C1B1FF` on dark.
6. **Icons** sit inside a 50px filled circle (the "halo"). Default halo fill is
   Neon Purple-200 `#C1B1FF`; icon glyph color is Charcoal `#1E1E28`.
7. **Voice**: simple, concise, action-driving. Lead with the customer. Never hype.
   Examples in `README.md` → "Content Fundamentals".

## What to produce

- **Slides, mocks, social posts, throwaway prototypes** → copy assets out of this
  skill and write a static HTML file the user can open. Link `colors_and_type.css`,
  use the logos from `assets/logos/`, icons from `assets/icons/`.
- **Production code** → read this skill's rules and tokens, then apply them in
  whatever framework the codebase uses.

If the user invokes this skill without further guidance, ask what they want to
build (a deck? a one-pager? a social post? a feature box on a website?), confirm
which audience and which sub-brand (master vs. Employer), then design an HTML
artifact or produce production code accordingly.
