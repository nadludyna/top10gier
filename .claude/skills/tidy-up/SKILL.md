---
name: tidy-up
description: Put the TOP 10 GIER page in order: size, placement, empty space, alignment, text and pictures, judged on rendered screenshots. Use when the maintainer says "наведи порядок", "докрути", "отполируй", "сделай красиво", "убери пустоту/кривизну", or after any change to what a visitor sees.
---

# Tidy up: TOP 10 GIER

First read the shared checklist and follow it; this file only adds what is TOP 10 GIER's own.

```bash
gh api repos/nadludyna/nadludyna/contents/skills/tidy-up/SKILL.md -H "Accept: application/vnd.github.raw"
```

## Limits

- `AGENTS.md`: the page is finished and kept as it is. Tidying means small fixes, not a redesign;
  a change to a recorded decision in `docs/DECISIONS.md` is asked first, a new one gets its lines
  there in the PR.
- `DECISIONS.md`, "The ornament": thin `#00ff88` lines at low opacity, nothing moves, nothing is
  clickable; no symmetry; three jokes around the page and no more, far apart. The top band hides
  when there is no room over the profile; the ground always stays.
- `DECISIONS.md`, "The cat, the arrows": back-to-top matches the scroll-down arrow (nothing loud
  on the page); the ornament never moves (the HP heart only fills), and the cat is the only
  character that moves on its own.
- The page is dark only and set in Rajdhani, not Onest: changing either is a fork to ask about.

## Render

A static page with no build step (README: open `index.html`). Serve the repo root and open it
with Playwright; Rajdhani comes from Google Fonts, so a blocked network changes the type:

```bash
python3 -m http.server 8091 --bind 127.0.0.1 &
```

- Sizes the CSS is tuned for: 1920×1080, 1280×800, a laptop about 650 px tall (the top band
  must hide, not sit on the avatar), 760/761 px (the preview becomes full-screen), 420×800,
  360×640.
- States: the hero after the typewriter and the "library ready" line (`.loadout-status.done`),
  each tier, the preview of the game with the longest review and of the shortest (`GAMES` in
  `script.js`), the newsletter thank-you, the footer, back-to-top, the cat awake, asleep (after
  9 s untouched), petted, and the achievement toast (clear `localStorage` to see it again).
- Once with `reducedMotion: 'reduce'` and once with the keyboard only (open and close a preview
  with Escape).

## Learned here

- The scroll-down arrow hangs halfway between the "library ready" line and the ground, not on
  the ground (`DECISIONS.md`, 2026-12-02).
- Two things on each side of the button at even gaps, with mirrored corners, looked like a school
  assembly: the ground scene is uneven and the right end stays empty (`DECISIONS.md`, ornament).
- The skeletal hand moved left, away from the mailbox, so the footer has no cluster
  (`DECISIONS.md`, ornament).
- On a low laptop window the top band covered the avatar: `script.js` now measures the room and
  hides it (`DECISIONS.md`, ornament).
