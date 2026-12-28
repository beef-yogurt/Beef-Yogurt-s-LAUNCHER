# Adding a project

The launcher downloads each project from that project's own server. Projects that aren't open source never have files in this repository.

1. Copy `tools/pack-for-launcher.mjs` into the project's repository.
2. Run it right after the web build, on the host that serves it: `node tools/pack-for-launcher.mjs --id=my-game --folder=dist --version=1.0 --notes=news.json`. It adds a `launcher` folder to the build.
3. `news.json` is what people see when there's an update, newest first: `[{"version":"1.0","title":"First","notes":["One sentence each."],"clips":[["path/to/clip.webp","What it shows"]]}]`. Clips can be GIF, WebP, PNG or JPG.
4. If it has an online server, build it with the server's full address. The copy on a player's PC can't work the address out from the page. For the browser version, serve `/launcher/` with `access-control-allow-origin: *`.
5. Add it to `games.json` here, with its `id`, `name`, `about`, a picture from `art/`, `from` (where the package is) and `play` (its web address, for the browser version). Leave out both and it shows as "Coming soon".

The order in `games.json` is the order on the shelf, until someone holds a case and moves it.

Launchers pick up a changed `games.json` within minutes, without a new launcher version. After that, every update of the project reaches people by itself.

## The case, the disc and the manual

All in `games.json`: `art` is the cover, `logo` an optional picture of the name (without one it's set in `type`: `condensed`, `stencil` or nothing for pixels), `color` the spine, `disc` the picture on the disc, `back` the back of the case, `made` the day it was first made (shown on the back), `tattoo` the picture burned into the shiny side of the disc (1024 x 1024, black and white, bright parts shine), `github` its public repository (`beef-yogurt/My-Game`, for the link on the back and the QR card inside), `theme` the music while the case is open (an MP3 in `art/` that loops), and `manual` the pages. A page can have `text`, a `pic`, `keys`, a `list` or `maps`. Pictures live in `art/`. Give a changed picture a new file name, so launchers fetch it again.

`windowed: true` starts it in a window instead of full screen. The case and disc are drawn by `scene/scene.js`; run `npm run scene` after changing it.

## What runs by itself

- `release.yml` builds, tries out and releases the Windows, Mac and Linux apps after every change to them, together with the signed Android app from `android/`.
- `web.yml` publishes the browser version, after every change and every hour.
- `projects.yml` packs StreamSim and the Civic from their public repositories every hour, since they have no server. Their news comes from their changelogs.
