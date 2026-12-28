# Adding a game

The launcher downloads each game from that game's own server. No game files live in this repository.

1. Copy `tools/pack-for-launcher.mjs` into the game's repository.
2. Run it right after the web build, on the host that serves the game: `node tools/pack-for-launcher.mjs --id=my-game --folder=dist --version=1.0 --notes=notes.json`. It adds a `launcher` folder to the build. `notes.json` is optional: a list of sentences for "What's new".
3. If the game has an online server, build it with the server's full address. The launcher's copy runs on the player's PC, so it can't work the address out from the page.
4. Add the game to `games.json` here, with its `id`, `name`, `about`, a picture from `art/`, and `from`, the address of its site. Leave `from` out and it shows as "Coming soon".

Launchers pick up a changed `games.json` within minutes, without a new launcher version. After that, every update of the game's site reaches players by itself.
