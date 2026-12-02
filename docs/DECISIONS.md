# Decisions

A couple of lines per decision: what was chosen, why, what was dropped.

## 2026-11-29 — README refresh

- **No ranking in the README.** It's a top: reading it in the README spoils the site. Dropped: the tier table.
- **No site link in the README.** It's already in the repo's About section, right under the description. Dropped: the link line at the top.
- **The README follows the profile and ТЯГА style:** centered header with the logo, dark `101510` badges, `### //` sections, a file table. Dropped: emoji bullets, which looked generated.
- **"How it was made" is one short paragraph,** not a log of every session, so it doesn't grow with each change.
- **The cat is `runaway-cat`, not `quantum-cat`.** It just jumps away from the cursor; nothing about it is Schrödinger's (no superposition, it's always in one place). Renamed in `index.html`, `style.css`, `script.js` and the README.

## 2026-11-29 — The ornament

- **A quiet scene with dark gamer humor, nothing more.** Up top: an HP bar (two hearts, the last one empty), bats and a moon. On pixel ground at the bottom: a skeleton in a gaming chair, still holding the pad, a spider hanging from it; a blade of grass under a museum glass dome (the hero text says "I forgot what grass looks like"); a mimic chest with its tongue out; a grave with "GG" and a crow on it.
- **ТЯГА gives the manner, the jokes are this site's.** Thin `#00ff88` lines, low opacity, nothing moves, nothing is clickable. It's a frame, not a feature.
- **Dropped on the way:** a copy of ТЯГА's sky (clouds, moon, a shooting star); generic gaming icons (gamepad, gem, crosshair, trophy) that said nothing; ten easter eggs, one per game with hovers and clicks that opened reviews. The eggs were too much machinery for an ornament: it isn't meant to be a second navigation.
- **No symmetry.** The first layout put two things on each side of the button at even gaps, with hearts and the moon mirrored in the corners: it looked like a school assembly. Now the skeleton and the grass stand together, the mimic sits right past the button, the grave (old, so it leans) is somewhere in the field, and the right end stays empty. Up top, the HUD stays in its corner the way games do, the moon moves inward, the bats scatter.
- **Three more jokes around the page, no more, each with a reason and far from the others:** a spider on a thread under the first tier; a skeletal hand coming out of the ground over the footer, reaching for the list (game number eleven still trying to get in); a mailbox in cobwebs next to the newsletter, which really sends nothing. More would look like the page has acne. The hand moved left, away from the mailbox, so the footer doesn't get a cluster.
- **Inline SVG in `index.html`,** so the ground scene can stand on both sides of the scroll button at any width.
- **The top band hides when there's no room over the profile** (`script.js` measures it; a laptop window about 650 px tall, for example), so it never sits on the avatar. The ground stays always.

## 2026-12-02 — The cat, the arrows

- **The scroll-down arrow hangs halfway between the "library ready" line and the ground,** not on the ground itself. The hero's bottom padding is the ground's height plus the gap, the arrow sits centered in its own flex slot, and an empty `::before` keeps the profile where it was, so the HP band up top doesn't lose its room.
- **"Back to top" looks like the scroll-down arrow:** a dark circle with a thin green ring and the same line arrow. Dropped: the solid green disc with a text "↑", the only loud thing on the page.
- **The cat is a pixel sprite, not the 🐈 emoji,** drawn in the HP hearts' pixel style and the accent color. It sits and wags, blinks, startles with a "!" and runs away (a two-frame gallop) instead of teleporting. Frames are ASCII grids in `script.js`.
- **Left alone for 9 s, it falls asleep, and a sleeping cat doesn't run.** Petting it gives hearts, fills the empty last heart in the HP band (the one thing on the page that heals you is a cat) and, once per browser, a Steam-style achievement, "Kocia terapia". Tapping an awake cat on a phone shows "MISS". The ornament itself still doesn't move: the heart only fills.
- **The README hints at the trick but doesn't spell it out,** same reason as the ranking.

