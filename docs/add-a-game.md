# Adding a game

The launcher downloads each game from that game's own server. No game files live in this repository.

1. Copy `tools/pack-for-launcher.mjs` into the game's repository.
2. Run it right after the web build, on the host that serves the game: `node tools/pack-for-launcher.mjs --id=my-game --folder=dist --version=1.0 --notes=notes.json`. It adds a `launcher` folder to the build. `notes.json` is optional: a list of sentences for "What's new".
3. If the game has an online server, build it with the server's full address. The launcher's copy runs on the player's PC, so it can't work the address out from the page.
4. Add the game to `games.json` here, with its `id`, `name`, `about`, a picture from `art/`, and `from`, the address of its site. Leave `from` out and it shows as "Coming soon".

Launchers pick up a changed `games.json` within minutes, without a new launcher version. After that, every update of the game's site reaches players by itself.

## The case, the disc and the manual

All in `games.json`: `art` is the cover, `logo` an optional picture of the name (without one it's set in `type`: `condensed`, `stencil` or nothing for pixels), `color` the spine, `disc` the picture on the disc, `back` the back of the case, and `manual` the pages. A page can have `text`, a `pic`, `keys`, a `list` or `maps`. Pictures live in `art/`. Give a changed picture a new file name, so launchers fetch it again.

`windowed: true` starts it in a window instead of full screen. The case and disc are drawn by `scene/scene.js`; run `npm run scene` after changing it.

StreamSim and the Civic have no server, so `.github/workflows/projects.yml` packs them from their public repositories every six hours.
