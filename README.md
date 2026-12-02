<p align="center">
  <img src="grafika/samodzielna_grafika/based_logo.png" width="112" alt="">
</p>

<h1 align="center">TOP 10 GIER</h1>

<p align="center">
  <b>My ten favorite games, sorted into tiers. Reviews entirely IMHO.</b><br><br>
  <a href="https://nadludyna.github.io/top10gier/"><b>Open the site →</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML_%C2%B7_CSS_%C2%B7_VANILLA_JS-101510?style=flat-square" alt="HTML, CSS, vanilla JS">
  <img src="https://img.shields.io/badge/SITE_IN_POLISH-101510?style=flat-square" alt="The site is in Polish">
</p>

A one-page site I made for the Web Technologies course (*Technologie Webowe*) at university. The list itself isn't here on purpose: a top you've already read in the README is no fun, so go open the site. If you know my taste in games (atmospheric worlds, horror and odd indie stuff), you can probably guess half of it.

> *Rzeczywistość ma kiepską fabułę, straszny grind i jest pay-to-win. Dlatego wybrałem inną drogę.*<br>
> Reality has a bad plot, a terrible grind, and it's pay-to-win. So I chose another way.

<p align="center">
  <img src="docs/screenshot.png" width="640" alt="The first screen: the typewriter line, the HP hearts, bats and moon, the avatar and the motto">
</p>

---

### // Get started

1. Open [the site](https://nadludyna.github.io/top10gier/) and watch the library load.
2. Click any cover or card for its review.
3. Try to catch the cat in the corner. Or stop trying for a while.

---

### // What it does

- **A typewriter intro** and a fake "library loading" bar: all ten covers light up one by one in their tier colors. Any of them can be clicked.
- **Three tiers**, emerald, diamond and gold. A card opens a preview in its tier's color: a review (a bit less serious than it should be), pros, cons, a one-line verdict and a Steam link.
- **A newsletter** that thanks you and sends nothing. There's no backend, it's a course project.
- **A thin line-art ornament** with gamer humor on the dark side: an HP bar with the last heart empty, bats and a moon up top; along the ground, a skeleton that waited too long with a gamepad in its hands, a blade of grass kept under glass in a museum, a mimic and a grave that says GG.
- **A runaway pixel cat** in the corner. It wags its tail, blinks and bolts the moment your cursor gets close. Cats don't like being chased; they like being left alone.

---

### // Run from source

No frameworks, no build step, no `node_modules`: plain HTML, CSS and vanilla JavaScript. Open `index.html` in a browser. To change the ranking, edit the `GAMES` object in `script.js` (reviews, pros and cons, Steam links) and the cards in `index.html` (which tier a game sits in).

| | |
|---|---|
| `index.html` | the whole page: header, tiers with cards, the preview window |
| `style.css` | all the styles |
| `script.js` | the game data (the `GAMES` object) and all the logic |
| `grafika/glowna/` | avatar and tier icons |
| `grafika/karteczki/`, `grafika/gry/` | pictures on the cards; artwork in the preview |
| `grafika/ikona/`, `favicon.ico` | favicon and touch icons |
| `grafika/samodzielna_grafika/` | the hand-made logo |

---

### // How it was made

Gemini generated the first version: I directed it and picked the games. Then came manual fixes (January–February 2026), a cleanup by the Mistral Vibe agent (September 2026) and a polish with Claude (autumn 2026). So the code is mostly AI's. The list and the reviews are 100% mine, and I'll defend them to the end. A pure artifact of the vibe-coding era.

- Game artwork: [SteamGridDB](https://www.steamgriddb.com/). It belongs to the games' owners.
- Font: [Rajdhani](https://fonts.google.com/specimen/Rajdhani) by Indian Type Foundry, SIL OFL 1.1, from Google Fonts.

---

### // The name

**TOP 10 GIER** is Polish for *top 10 games*: *gier* is the form *gra* ("game") takes after numbers from five up. The site's nav calls the page **Hall of Fame**, because that's what it is.

---

<p align="center">
  <a href="https://github.com/nadludyna"><b>nadludyna</b></a> · <a href="https://steamcommunity.com/id/nadludyna/">Steam</a><br>
  <sub>© 2026 Course project. Generated with vibes, merged with heart.</sub>
</p>
