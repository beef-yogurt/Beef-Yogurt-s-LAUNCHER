# For coding agents

A launcher that shows someone's games and tools as disc cases on a shelf. It runs in the browser (GitHub Pages) and as an app for Windows, Mac and Linux. GitHub Actions builds and publishes everything after a push to `main`. The owner may be a beginner: short, plain answers.

## The two files that matter
- `brand.json`: the owner's name, the shelf's title, the owner's sites (shown as icons in the top bar; the icons are in `tools/site-icons.json`), optionally `donate`, a list of `{ "url": "https://…" }` and `{ "lightning": "name@wallet" }` that opens from the logo (only payment names the owner confirmed), the repository. `node tools/brand.mjs` puts them everywhere else; the build runs it too.
- `games.json`: everything on the shelf, in order. Fields: `docs/add-a-game.md`. A pushed `games.json` reaches every installed launcher within ten minutes, without a new version.

## Jobs you'll be asked to do
| Job | How |
|---|---|
| Make this copy someone's own | `npm ci && node tools/make-mine.mjs --name="Sam's Games" --owner=Sam --links="https://… https://…" --repo=sam/launcher`. Only in a copy, never in the original |
| Add a project that's on public GitHub | `node tools/add-game.mjs --name="My Game" --repo=sam/My-Game [--kind=tool] [--folder=dist] [--build="npm ci && npm run build"] [--serve=server.js]` |
| Add a project with its own server or a private repository | Copy `tools/pack-for-launcher.mjs` into it and run it after its build, then `add-game.mjs --name=… --from=https://its.address --play=https://its.address` |
| Make a case look good | Cover, disc, back, etching, theme and manual in `games.json` and `art/`. Take controls and facts from the project itself, never from memory. Give a changed picture a new file name |
| A new logo | `node tools/logo.mjs "Name"`, or replace `app/ui/logo.svg`, `app/ui/logo-wide.svg`, `app/ui/logo-mark.svg` (the first letters, small) and `app/ui/logo-neon.svg` or `.webp` (the one shown at night) |

## Every release of a game
1. Raise its version. 2. Put a note on top of its `news.json` (`version`, `date`, `title`, `notes`, `clips`) or its `CHANGELOG.md`. 3. Build and publish it as usual. The launcher shows the update by itself. 4. If controls, modes, maps or the look changed, update its manual and pictures here.

## Map
`app/launcher.cjs` window and updates. `app/library.cjs` list, downloads, checks. `app/game.cjs` runs one game. `app/ui/` the screen: `ui.js` logic, `sound.js`, `voice.js` reads the manual, `rain.js` the falling code. `scene/scene.js` the 3D shelf and disc player (`npm run scene` after changing it). `web/web.js` stands in for the app in a browser. `tools/` everything above.

## Checking
`npm test`. `npm start` opens the app. Browser version: `node tools/build-web.mjs site`, then serve `site`. Look at it at desktop and phone size.

## Rules
- Use only art, sound and names the owner may use, and list them in `CREDITS.md`.
- Never put passwords or signing keys here. If this repository is public, private games keep their files elsewhere: only pictures, music and text belong here.
- When a sound changes, pictures don't show it: send the owner a short video with the real sounds at the moment they happen.
- Keep it working without 3D graphics, without sound, with reduced motion and from the keyboard.
