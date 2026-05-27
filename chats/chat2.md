# Icon Removal

_Started 2026-05-27 06:47 UTC_

---

## User

Regenerate "Components · Icons · Social": remove these

## Assistant

_[tool: read_file]_

_[tool: list_files]_

_[tool: grep]_

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: unregister_assets]_

_[tool: delete_file]_

Removed the Social icons card entirely — deleted the preview file, the six third-party logo SVGs (Facebook, Instagram, LinkedIn, TikTok, Twitter/X, YouTube), unregistered the asset from the review manifest, and dropped the "Social" group from the icons index. Branded third-party marks shouldn't live in your design system anyway, so this cleans it up.

## User

Regenerate "Slide · Brand pillars (4-up)": keep original icons for this ways of working section

## Assistant

_[tool: read_file]_

_[tool: list_files]_

_[tool: str_replace_edit]_

Swapping in the original ways-of-working icons that better match each pillar's theme:

_[tool: show_to_user]_

Restored the thematically-aligned icons for each pillar:
- **Customer's partner** → `partnership.svg`
- **Do it. Own it.** → `goal.svg`
- **Continuously improve.** → `growth.svg`
- **Build each other up.** → `community.svg`

## User

Regenerate "Slide · Brand pillars (4-up)": use these icons for this slide

## Assistant

_[tool: image_metadata]_

_[tool: copy_files]_

_[tool: str_replace_edit]_

_[tool: show_to_user]_

Swapped in your four brand pillar icons as charcoal square tiles (64×64, 14px radius) — replacing the colored halo circles. Each icon now maps directly to its pillar.

## User

<brand_fonts_uploaded>
The user uploaded brand font files. Wire each into an @font-face rule reachable from the styles.css @import closure (or colors_and_type.css in legacy projects), replacing any Google Fonts substitute for the matching family, then regenerate the typography preview cards. End your reply with a one-line status: "resolved: <families now wired> — still missing: <families without a local file>" (omit the second half if nothing is missing).
- fonts/Linotype_-_Avenir_Next_World_Black_It.otf
- fonts/Linotype_-_Avenir_Next_World_Black.otf
- fonts/Linotype_-_Avenir_Next_World_Bold_It.otf
- fonts/Linotype_-_Avenir_Next_World_Bold.otf
- fonts/Linotype_-_Avenir_Next_World_Demi_It.otf
- fonts/Linotype_-_Avenir_Next_World_Demi.otf
- fonts/Linotype_-_Avenir_Next_World_ExtraBold_It.otf
- fonts/Linotype_-_Avenir_Next_World_ExtraBold.otf
- fonts/Linotype_-_Avenir_Next_World_Heavy_It.otf
- fonts/Linotype_-_Avenir_Next_World_Heavy.otf
- fonts/Linotype_-_Avenir_Next_World_Italic.otf
- fonts/Linotype_-_Avenir_Next_World_Light_It.otf
- fonts/Linotype_-_Avenir_Next_World_Light.otf
- fonts/Linotype_-_Avenir_Next_World_Medium_It.otf
- fonts/Linotype_-_Avenir_Next_World_Medium.otf
- fonts/Linotype_-_Avenir_Next_World_Regular.otf
- fonts/Linotype_-_Avenir_Next_World_Thin_It.otf
- fonts/Linotype_-_Avenir_Next_World_Thin.otf
- fonts/Linotype_-_Avenir_Next_World_UltraLight_It.otf
- fonts/Linotype_-_Avenir_Next_World_UltraLight.otf
</brand_fonts_uploaded>

## Assistant

_[tool: read_file]_

_[tool: list_files]_

_[tool: grep]_

_[tool: str_replace_edit]_

Now let me regenerate the type-weights preview to showcase the full family:

_[tool: read_file]_

_[tool: write_file]_

_[tool: show_to_user]_

Wired the full Linotype Avenir Next World family (Thin → Black, 18 cuts incl. italics) into `colors_and_type.css` via OTF `@font-face` rules across weights 100–900, with ExtraBold aliased at 850 for legacy callers. The type-weights preview now shows the three approved weights up top and the complete licensed family as a reference ladder beneath.

resolved: Avenir Next World

