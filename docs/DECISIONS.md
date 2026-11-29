# Decisions

A couple of lines per decision: what was chosen, why, what was dropped.

## 2026-11-29 — README refresh

- **No ranking in the README.** It's a top: reading it in the README spoils the site. Dropped: the tier table.
- **No site link in the README.** It's already in the repo's About section, right under the description. Dropped: the link line at the top.
- **The README follows the profile and ТЯГА style:** centered header with the logo, dark `101510` badges, `### //` sections, a file table. Dropped: emoji bullets, which looked generated.
- **"How it was made" is one short paragraph,** not a log of every session, so it doesn't grow with each change.
- **The cat is `runaway-cat`, not `quantum-cat`.** It just jumps away from the cursor; nothing about it is Schrödinger's (no superposition, it's always in one place). Renamed in `index.html`, `style.css`, `script.js` and the README.

## 2026-11-29 — The ornament

- **A line-art scene in ТЯГА's manner, but a game world instead of fishing:** a night sky (clouds, moon, sparkles, a shooting star) over the profile, pixel ground (stepped surface, faint "bricks") at the first screen's bottom with a campfire, coins, a slime and a checkpoint flag. It answers ТЯГА's sky and water without copying its fish.
- **Green, the site's `#00ff88`, not the tier colors:** the first screen is the accent's territory, the tiers keep theirs. Low opacity, thin strokes, no animation: it's a frame, not a show.
- **Inline SVG in CSS variables** (`--orn-sky`, `--orn-ground`) on `.steam-hero`'s `::before`/`::after`, under the content (`isolation: isolate` + `z-index: -1`). No new files, no JS. Dropped: placing the sky by JS like ТЯГА does (here the empty space over the avatar is always there).
- **The sky hides only below 700 px of height,** where the profile has no free space above it. A first try hid it on phones and laptops too: there was room there.

