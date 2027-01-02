# Adding a project

**The easy way:** on GitHub, open **Actions > Add a game > Run workflow**, type its name and its public GitHub repository, and press the button. The rest is for making it look good, and for projects that are private or have their own server.

If the project is a plain web page, that's all. If it has to be built first, fill in the command and the folder it builds into. In `games.json` this is `"pack": { "repo": "you/My-Game", "folder": "dist", "build": "npm ci && npm run build" }`, and `"serve": "server.js"` for one that runs a small Node server on the player's PC.

## A private project, or one with its own server

The launcher downloads each project from that project's own server. Projects that aren't open source never have files in this repository.

1. Copy `tools/pack-for-launcher.mjs` into the project's repository.
2. Run it right after the web build, on the host that serves it: `node tools/pack-for-launcher.mjs --id=my-game --folder=dist --version=1.0 --notes=news.json`. It adds a `launcher` folder to the build.
3. `news.json` is what people see when there's an update, newest first: `[{"version":"1.0","date":"2026-12-28","title":"First","notes":["One sentence each."],"clips":[["path/to/clip.webp","What it shows"]]}]`. Clips can be GIF, WebP, PNG or JPG.
4. If it has an online server, build it with the server's full address. The copy on a player's PC can't work the address out from the page. For the browser version, serve `/launcher/` with `access-control-allow-origin: *`.
5. Add it to `games.json` here, with its `id`, `name`, `about`, a picture from `art/`, `from` (where the package is) and `play` (its web address, for the browser version). Leave out both and it shows as "Coming soon".

The order in `games.json` is the order on the shelf, until someone holds a case and moves it.

Launchers pick up a changed `games.json` within minutes, without a new launcher version. After that, every update of the project reaches people by itself.

## The case, the disc and the manual

All in `games.json`: `art` is the cover, `logo` an optional picture of the name (without one it's set in `type`: `condensed`, `stencil` or nothing for pixels), `color` the spine, `disc` the picture on the disc, `second` another game in the same case, with a `name`, `color`, `disc`, `theme` and `manual` of its own (and `sub`, the name of the first one; `ask`, such as `mode=survive`, goes behind the address so each disc starts its own half), `line` the same logo on one line, for the spine (about 220 high, without it the name is set in letters), `sticker` an optional see-through PNG that is stuck on the front, like "Early access" (`stuck`: `left` puts it on the left side, make new ones with `tools/looks/sticker.py`), `back` the back of the case, `made` the day it was first made (shown on the back), `tattoo` the picture burned into the shiny side of the disc (1024 x 1024, black and white, bright parts shine), `kind` is `tool` for a tool (everything else is a game), `github` its public repository (`you/My-Game`, for the link on the back and the code hidden on the manual's last page), `dates` the day each version came out, for versions whose notes don't say, `upcoming` the day the next update is planned for and what it brings (`{ "date": "2027-01-01", "text": "New map" }`, shown in the bottom line and in What's new, gone by itself once that day is over), `theme` the music while the case is open (an MP3 in `art/` that loops), and `manual` the pages. A page can have `text`, a `pic`, `keys`, a `list` or `maps`. Pictures live in `art/`. Give a changed picture a new file name, so launchers fetch it again.

`windowed: true` starts it in a window instead of full screen. The case and disc are drawn by `scene/scene.js`; run `npm run scene` after changing it.

## What runs by itself

- `release.yml` builds, tries out and releases the Windows, Mac and Linux apps after every change to them, together with the signed Android app from `android/`.
- `web.yml` publishes the browser version, after every change and every hour.
- `projects.yml` packs every project with `pack` from its public repository every hour. Its news comes from its `CHANGELOG.md`.

## The voice that reads the manual

GitHub records every page a few minutes after `games.json` changes (`voices.yml`, with `tools/voices.py`). Pick a voice with `"voice"`: `radio`, `cheerful`, `aussie`, `commentator`, `velvet`, `lady`, `survivor`, `storyteller`, `mechanic`, `craftsman`, `streamer`, `heroine` or `butler`. When you change a voice, raise `"take"` as well (2, 3 and so on), so launchers fetch the new recordings. Until a page is recorded, the computer's own voice reads it.

## What a manual page can look like

Besides `title`, `text`, `list` and `keys`, a page can have:

- `pic`: a photo, and `look`: how it's printed. `top` (the plain way), `bleed` (across the top, up to the edges), `wide` (a strip under the title), `foot` (across the bottom), `side` (a tall strip along the outer edge), `snap` (a taped photo), `two` (two taped photos, the other one is `pic2`) or `round`. Give pages next to each other different looks. `at` picks the part of the photo that shows, for example `"70% 40%"`.
- `paper` (on the project itself): what its pages are made of. `field`, `arcade`, `poster`, `notebook`, `flightlog`, `scorecard`, `oldbook`, `graph`, `chat` or `watch` (see `app/ui/paper.css`). Give a new project a paper of its own.
- `early` (on the project itself, not a page): a short line under its pictures while it's being made, like "Early development. Not the final look."
- `icons`: one for each line of the `list`, or for each paragraph: `"ico-<color>-<shape>.svg"`, with a shape from [Phosphor](https://phosphoricons.com). `tools/looks/icons.mjs` makes the files.

