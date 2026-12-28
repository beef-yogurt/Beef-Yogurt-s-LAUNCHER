# Beef Yogurt's Vibe Projects: read this first

One shelf with all of beef-yogurt's projects, as disc cases. Owner is a beginner: short, plain answers.

## The owner's standing wish
**The launcher keeps up by itself when a game is added or updated.**
- New versions and their "What's new" arrive without touching this repository. Break Cover and Trigger Line come from their own servers, StreamSim and the Civic are packed here every hour.
- When a game's **controls, modes, maps, logo or look** changed, bring its cover, disc, back and manual in `games.json` and `art/` up to date. Take the words from the game itself, never from memory. Use a new file name for a changed picture.
- When the owner makes a **new project**, add it with a cover, disc, back, first-made date, disc etching, theme and manual of its own: `docs/add-a-game.md`. A pushed `games.json` reaches every launcher within ten minutes.

## Rules
- Battle Chess gets its `from` and its `github` link (`beef-yogurt/Battle-Chess`) in `games.json` once that repository is public. Before that the link leads nowhere.
- Order on the shelf, from the owner: Break Cover, Trigger Line, Fair Line, Battle Chess, Civic EG, StreamSim.
- This repository is public. Never put code, builds or files of Break Cover or Trigger Line here, only pictures and theme music. Never the Android signing key.
- The web address contains the repository's name. If it's renamed: `app/config.cjs`, `package.json`, `README.md`, `docs/release-notes.md`, and `Shelf.java` (then a newly signed Android app).

## Map
`app/launcher.cjs` window and updates, `app/library.cjs` list, downloads, checks. `app/game.cjs` runs one game. `app/ui/` the screen, `scene/scene.js` the 3D shelf (`npm run scene`). `web/web.js` stands in for the app in a browser. `android/` a small app around the live web version. `npm test` before every push.
