# Beef Yogurt's Vibe Projects: read this first

@AGENTS.md

This is the original, so never run `make-mine` here. One shelf with all of beef-yogurt's projects, as disc cases. Owner is a beginner: short, plain answers.

## The owner's standing wish
**The launcher keeps up by itself when a game is added or updated.**
- New versions and their "What's new" arrive without touching this repository. Cover Break and Trigger Line come from their own servers, StreamSim and the Civic are packed here every hour.
- When a game's **controls, modes, maps, logo or look** changed, bring its cover, disc, back and manual in `games.json` and `art/` up to date. Take the words from the game itself, never from memory. Use a new file name for a changed picture.
- When the owner makes a **new project**, add it with a cover, disc, back, first-made date, disc etching, theme and manual of its own: `docs/add-a-game.md`. A pushed `games.json` reaches every launcher within ten minutes.

## Rules
- Battle Chess: the finished, sealed game is in `packages/battle-chess` (made in `Battle-Chess-Source` with `npm run seal`, then copy `dist-web`), its update notes in `packages/news/battle-chess`. `web.yml` puts it on the website, and the apps download it from there. Its public page is `beef-yogurt/Battle-Chess` (words, pictures and downloads only).
- Order on the shelf, from the owner: Cover Break, Trigger Line, Two Tap (not out yet), Fair Line, Battle Chess, Civic EG, StreamSim.
- Two Tap: still being made, in a chat of its own, so it has no `from` or `play` and its case is empty. Its cover (two players back to back, day into night) and its logo (hit markers around the holes in the O and the A) were chosen by the owner. They're 3D renders from the game's own project: `art/models/covers.py`, `art/logos.py`, then `art/launcher_cover_3d.py`. When it comes out: the cover art is already without "Coming soon"; add its disc, etching, theme and real controls.
- This repository is public. Never put code, builds or files of Cover Break or Trigger Line here, only pictures and theme music. Never the Android signing key.
- The code is open source (MIT), the owner's logo, art, themes and voices are not: `CREDITS.md`. Everything tied to the owner goes in `brand.json` or `games.json`, never in the code, so other people's copies stay clean.
- New manual pages get their voice by themselves (`voices.yml`).
- The web address contains the repository's name. If it's renamed: `brand.json`, `README.md` and `Shelf.java` (then a newly signed Android app).
- What the owner asked for on the shelf: no Play button, the disc goes into the player by its middle and Play is on the player; the rim turns the disc; the shelf opens on the first case; a disc thrown aside, or pushed out by another before it was played, is gone until the page is loaded again; with a case open, a click anywhere beside it closes it; the way in starts in the player's display, with the word Loading growing out of it; the code on the manual's last page is a small secret, so don't point it out.
- Also from the owner: his site buttons are in one row at the far right of the purple bar; the grey bar at the bottom is thin; **Clean** sits right under the disc and shows only while the disc is out of its case with its shiny side towards you, and it spits on the disc and wipes it, an update does the same, and an update has no progress bar; the spit leaves only after the "phew" in `spit.mp3` has ended. **What's new** shows only with the case open. The picture on the shiny side stays hidden until that disc is cleaned. The Civic's manual is read by a Japanese man in his late twenties with only a slight accent (tapped R's sounded Russian to the owner, and he wants no echo on it), Battle Chess's with hardly any echo. Once a disc is clean its Clean button is gone. A refresh resets it all: discs dirty again and back in their cases (the order of the cases stays).
- The owner's logo opens a donate popup (in this order: Cash App, PayPal, Venmo, then Bitcoin Lightning at the bottom) from the `donate` list in `brand.json`; PayPal goes between the other two once he gives his link, and Lightning shows only while his wallet can take money. Only put in payment names the owner gave or confirmed himself.
- No Open case and Flip case buttons at the bottom (only without 3D): a click opens a case, dragging it turns it, on a phone a swipe up turns it, F on the keyboard.
- With every case closed a soft hiss fills the silence (`Sound.air`). A pull chain under the last tab (`cord.js`, real rope physics) switches night mode: it only clicks when pulled down, not on a tap or a swing. Night mode is remembered, and the logo turns into a neon sign (`logo-neon.svg`). A new color in the style sheet needs a night value too.
- No arrow buttons at the sides: you swipe, drag or press the arrow keys, and the owner wants that mentioned nowhere.
- The bookends are a geode with the colors of his banner as rings, sawn in half (`scene/geode.js`; he first took the purple one, then this one). Nothing may go through them: they open before the first case arrives, and a case lines up in front of its place and then slides straight back (`slid`, `e.gap`).
- "Coming soon" is a sticker slapped on crooked over the finished cover: `"sticker": "coming-soon-sticker.png"` in `games.json`, not part of the art. Two Tap's `tt-logo-4.png` has its two X marks closed up, on the owner's wish; new logo files from the game's own project must keep that. When the game comes out, just delete the `sticker` line.
- Every cover shares one design, picked by the owner: the sky of his banner at the top that breaks up into printed dots over the game's art, his name on it, and a round gold Game or Tool sticker (`front`, `back`, `spine`, `label`, `booklet` in `scene/scene.js`). Keep the top 220 of 1441 rows of a new cover picture free of faces and names.
- **Being chosen (28 December 2026), on the shelf's address with `?try`** (`app/ui/try.js`):
  - Backs and spines 1, 2, 3 to go with the front he picked: `scene/backs.js`. Until he picks, the shelf keeps `back` and `spine` in `scene/scene.js`.
  - Night logo G, H, I: his real logo with the yellow and each purple lit as its own neon and white in the center: `app/ui/try/`, drawn by `tools/looks/neon-real-logo.py`. Until he picks, the shelf keeps `logo-neon.svg`. His pick becomes `logo-neon.svg`, with the wider box from `try.js`.
  - After both: take new `docs/night.jpg` and `docs/play.webp`, and remove the panel, `backs.js` and these lines.
