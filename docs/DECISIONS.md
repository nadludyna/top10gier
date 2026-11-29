# Decisions

A couple of lines per decision: what was chosen, why, what was dropped.

## 2026-11-29 — README refresh

- **No ranking in the README.** It's a top: reading it in the README spoils the site. Dropped: the tier table.
- **No site link in the README.** It's already in the repo's About section, right under the description. Dropped: the link line at the top.
- **The README follows the profile and ТЯГА style:** centered header with the logo, dark `101510` badges, `### //` sections, a file table. Dropped: emoji bullets, which looked generated.
- **"How it was made" is one short paragraph,** not a log of every session, so it doesn't grow with each change.
- **The cat is `runaway-cat`, not `quantum-cat`.** It just jumps away from the cursor; nothing about it is Schrödinger's (no superposition, it's always in one place). Renamed in `index.html`, `style.css`, `script.js` and the README.

## 2026-11-29 — The ornament

- **Ten easter eggs, one per game on the list, not decoration for its own sake.** Things in the air over the profile (SOMA's coin toss, Hades' pomegranate, a Neon White card, Silent Hill 2's red save square in the fog), and pixel ground at the bottom of the first screen (a Dark Souls bonfire, the Half-Life crowbar, Darkwood's trees with eyes | the Aurora from Metro, a Fallout mushroom cloud on the horizon, Alma at the very edge). Dropped along the way: clouds, a moon, a gamepad, hearts, coins and a slime. They were filler copied from ТЯГА's sky or generic "gaming" icons that said nothing about this list.
- **ТЯГА gives the manner, the site gives the objects.** Thin `#00ff88` lines, low opacity, nothing moves until you touch it.
- **Hidden navigation:** a hover lights an egg up in its tier color (read from its card, so moving a game to another tier needs no change here) and lifts it a little. The hint is a quote, not the title. A click opens the review. The SH2 square turns red, not gold, because that's what it is. For screen readers the eggs are `aria-hidden`: the same games are right below as cards.
- **Inline SVG in `index.html`,** not CSS backgrounds: a background can't take a hover, a click or a tooltip.
- **When there's no room over the profile** (a laptop window about 650 px tall, small phones), `script.js` moves the four top eggs down onto the ground. They don't disappear and they don't sit on the avatar. Dropped: hiding them by a media query, which lost four games on the most common laptop screen.
