// The game library: which games exist, which build of each is on this PC, and getting the newest one. No windows in here, so it can be tested on its own.
const fs = require('fs'), fsp = fs.promises, path = require('path'), crypto = require('crypto'), { EventEmitter } = require('events'), { pipeline } = require('stream/promises'), { Transform, Readable } = require('stream');
const yauzl = require('yauzl');
const ID = /^[a-z0-9][a-z0-9-]{0,40}$/, BUILD = /^[A-Za-z0-9][A-Za-z0-9._-]{0,60}$/, SHA = /^[a-f0-9]{64}$/, SOUND = /^[A-Za-z0-9][A-Za-z0-9._-]{0,80}\.(mp3|m4a|ogg)$/, ART = /^[A-Za-z0-9][A-Za-z0-9._-]{0,80}\.(jpg|png|webp|gif|svg)$/;
const text = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';

/** what is printed on the case, the disc and in the manual */
const DAY = /^\d{4}-\d\d-\d\d$/;
function extras(g, inner) {
  const art = v => ART.test(v || '') ? v : '', arr = (v, n) => Array.isArray(v) ? v.slice(0, n) : [], two = (v, n, f = x => text(x, 240)) => arr(v, n).filter(Array.isArray).map(q => [text(q[0], 40), f(q[1])]);
  return { color: /^#[0-9a-f]{6}$/i.test(g.color || '') ? g.color : '#3b0a78', logo: art(g.logo), disc: art(g.disc), tattoo: art(g.tattoo), sticker: art(g.sticker), stuck: g.stuck === 'left' ? 'left' : '', line: art(g.line), github: /^[A-Za-z0-9-]{1,40}\/[A-Za-z0-9._-]{1,100}$/.test(g.github || '') ? g.github : '', voice: text(g.voice, 20), take: Number.isInteger(g.take) && g.take > 0 && g.take < 100 ? g.take : 0, kind: g.kind === 'tool' ? 'tool' : 'game', made: text(g.made, 40), early: text(g.early, 90), paper: /^[a-z]{1,20}$/.test(g.paper || '') ? g.paper : '', dates: Object.fromEntries(Object.entries(g.dates && typeof g.dates === 'object' ? g.dates : {}).filter(([v, d]) => v.length < 25 && DAY.test(d)).slice(0, 60)), upcoming: g.upcoming && DAY.test(g.upcoming.date || '') ? { date: g.upcoming.date, text: text(g.upcoming.text, 160) } : null, theme: SOUND.test(g.theme || '') ? g.theme : '', back: g.back ? { title: text(g.back.title, 60), text: text(g.back.text, 260), pics: arr(g.back.pics, 3).map(art).filter(Boolean), points: arr(g.back.points, 5).map(p => text(p, 60)) } : null,
    /* a cover of its own for the manual */ booklet: !inner && g.booklet && typeof g.booklet === 'object' ? { art: art(g.booklet.art), color: /^#[0-9a-f]{6}$/i.test(g.booklet.color) ? g.booklet.color : '' } : null, sub: text(g.sub, 30), /* what goes behind the address, so a disc starts its own half of the game */ ask: /^[a-z]{1,20}=[a-z0-9_]{1,30}$/.test(g.ask || '') ? g.ask : '', /* a second game in the same case, with a disc, a song and a manual of its own */ second: !inner && g.second && typeof g.second === 'object' && g.second.name ? (({ disc, tattoo, ask, theme, manual }) => ({ name: text(g.second.name, 30), color: /^#[0-9a-f]{6}$/i.test(g.second.color) ? g.second.color : '', art: art(g.second.art), disc, tattoo, ask, theme, manual }))(extras(g.second, true)) : null,
    manual: arr(g.manual, 30).filter(p => p && typeof p === 'object').map(p => ({ title: text(p.title, 40), pic: art(p.pic), pic2: art(p.pic2), /* where the photo goes and how it's printed */ look: ['top', 'bleed', 'foot', 'side', 'snap', 'two', 'round', 'wide'].includes(p.look) ? p.look : '', at: /^\d{1,3}% \d{1,3}%$/.test(p.at) ? p.at : '', /* one for each line of the list, or for each paragraph */ icons: arr(p.icons, 8).map(art), text: arr(p.text, 6).map(t => text(t, 400)), keys: two(p.keys, 14), list: two(p.list, 8), maps: two(p.maps, 8, art) })) };
}
/** keeps only what is well formed, so a typo in the list on GitHub can never break the launcher */
function readCatalog(j) {
  const seen = new Set();
  return (Array.isArray(j?.games) ? j.games : []).filter(g => g && ID.test(g.id) && !seen.has(g.id) && seen.add(g.id))
    .map(g => ({ id: g.id, name: text(g.name, 60) || g.id, about: text(g.about, 400), art: ART.test(g.art || '') ? g.art : '', ...extras(g), type: ['condensed', 'stencil'].includes(g.type) ? g.type : '', windowed: g.windowed === true, play: /^https:\/\/[^\s]+$/.test(g.play || '') ? g.play : '', from: /^https:\/\/[^\s?#]+$/.test(g.from || '') ? g.from.replace(/\/+$/, '') : '' }));
}
function readManifest(j, id) {
  if (!j || j.id !== id || !BUILD.test(j.build || '') || !SHA.test(j.sha256 || '') || !/^[A-Za-z0-9._-]+\.zip$/.test(j.zip || '') || !(j.size > 0)) return null;
  return { id, serve: /^[a-z][a-z-]{0,30}\.js$/.test(j.serve || '') ? j.serve : '', build: j.build, version: text(j.version, 24), date: text(j.date, 40), size: j.size, sha256: j.sha256, zip: j.zip, news: (Array.isArray(j.news) ? j.news : []).filter(n => n && typeof n === 'object').slice(0, 4).map(n => ({ version: text(n.version, 24), title: text(n.title, 60), date: DAY.test(n.date || '') ? n.date : '', notes: (Array.isArray(n.notes) ? n.notes : []).map(t => text(t, 300)).filter(Boolean).slice(0, 14), clips: (Array.isArray(n.clips) ? n.clips : []).filter(c => Array.isArray(c) && ART.test(c[0] || '')).slice(0, 8).map(c => [c[0], text(c[1], 120)]) })) };
}

/** unpacks a zip into an empty folder. Refuses links and anything that points outside the folder */
function unzip(file, dir) {
  return new Promise((done, fail) => yauzl.open(file, { lazyEntries: true }, (err, zip) => {
    if (err) return fail(err);
    const stop = e => { zip.close(); fail(e); };
    zip.on('error', stop); zip.on('end', done);
    zip.on('entry', async e => {
      try {
        const to = path.resolve(dir, e.fileName); if (to !== dir && !to.startsWith(dir + path.sep)) throw new Error('Unsafe path in package: ' + e.fileName);
        if (((e.externalFileAttributes >>> 16) & 0o170000) === 0o120000) throw new Error('Link in package: ' + e.fileName);
        if (e.fileName.endsWith('/')) { await fsp.mkdir(to, { recursive: true }); return zip.readEntry(); }
        await fsp.mkdir(path.dirname(to), { recursive: true });
        zip.openReadStream(e, (er, s) => er ? stop(er) : pipeline(s, fs.createWriteStream(to)).then(() => zip.readEntry(), stop));
      } catch (x) { stop(x); }
    });
    zip.readEntry();
  }));
}

class Library extends EventEmitter {
  /** root: folder for games. bundled: the game list inside the app. list: address of the live list. feed(game): address of a game's launcher folder, or nothing when it isn't online yet */
  constructor({ root, bundled, list, feed, fetch }) {
    super(); Object.assign(this, { root, list, feed, fetch }); fs.mkdirSync(root, { recursive: true });
    this.have = this.read('installed.json') || {}; this.cache = this.read('seen.json') || {};
    this.games = readCatalog(this.cache.catalog); if (!this.games.length) this.games = readCatalog(bundled);
    this.latest = {}; for (const g of this.games) { const m = readManifest(this.cache.feeds?.[g.id], g.id); if (m) this.latest[g.id] = m; }
    for (const id of Object.keys(this.have)) if (!ID.test(id) || !fs.existsSync(path.join(this.dir(id), this.have[id].serve || 'index.html'))) delete this.have[id];
    this.jobs = {}; this.errors = {}; this.online = true; this.checked = false;
  }
  read(f) { try { return JSON.parse(fs.readFileSync(path.join(this.root, f), 'utf8')); } catch { return null; } }
  write(f, v) { const p = path.join(this.root, f); fs.writeFileSync(p + '.tmp', JSON.stringify(v)); fs.renameSync(p + '.tmp', p); }
  dir(id) { return path.join(this.root, id, this.have[id]?.build || '-'); }
  change() { this.emit('change'); }

  async json(url, wait = 12000) { const r = await this.fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(wait) }); if (r.status === 404) return null; if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }
  /** asks the web for the game list and the newest build of every game */
  check() { return this.checking ||= this.doCheck().finally(() => { this.checking = null; this.checked = true; this.change(); }); }
  async doCheck() {
    let ok = false;
    try { const j = await this.json(this.list), g = readCatalog(j); if (g.length) { this.games = g; this.cache.catalog = j; } ok = true; } catch { /* the last known list stays */ }
    this.cache.feeds ||= {};
    await Promise.all(this.games.map(async g => { const from = this.feed(g); if (!from) return; try { /* a free server may need a minute to wake up */ const m = readManifest(await this.json(from + '/game.json', 75000), g.id); ok = true; if (m) { this.latest[g.id] = m; this.cache.feeds[g.id] = m; } } catch { /* offline, or the server is restarting with a new build */ } }));
    this.online = ok; if (ok) this.write('seen.json', this.cache);
    return ok;
  }
  stale(id) { return !!this.have[id] && !!this.latest[id] && this.latest[id].build !== this.have[id].build; }
  state(id) { return this.jobs[id] ? 'busy' : this.have[id] ? this.stale(id) ? 'update' : 'ready' : this.latest[id] ? 'new' : 'soon'; }

  install(id) { return this.jobs[id]?.done || this.start(id); }
  start(id) {
    const m = this.latest[id]; if (!m) return Promise.reject(new Error('This game is not out yet.'));
    const stop = new AbortController(), job = this.jobs[id] = { phase: 'download', got: 0, total: m.size, stop }; delete this.errors[id];
    job.done = this.fetchBuild(id, m, job, stop.signal).then(() => true, e => { if (!stop.signal.aborted) this.errors[id] = this.explain(e); return false; }).finally(() => { delete this.jobs[id]; this.change(); });
    this.change(); return job.done;
  }
  cancel(id) { this.jobs[id]?.stop.abort(); }
  explain(e) { const s = String(e?.code || '') + e?.message; return /ENOSPC/.test(s) ? 'There isn\'t enough free space on this PC. Free some up, then try again.' : /damaged/.test(s) ? 'The download arrived damaged. Try again.' : /EACCES|EPERM|EBUSY/.test(s) ? 'Windows wouldn\'t let the launcher save the game. Close the game if it\'s open, then try again.' : 'The download stopped. Check your connection, then try again.'; }
  async fetchBuild(id, m, job, signal) {
    const base = path.join(this.root, id), part = path.join(base, 'download.part'), fresh = path.join(base, 'unpack.tmp'), to = path.join(base, m.build);
    await fsp.mkdir(base, { recursive: true }); await fsp.rm(fresh, { recursive: true, force: true });
    try {
      const r = await this.fetch(this.feed(this.games.find(g => g.id === id)) + '/' + m.zip, { signal, cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status);
      const hash = crypto.createHash('sha256'); let told = 0, quiet = 0;
      // a connection that goes silent for half a minute counts as lost
      const beat = () => { clearTimeout(quiet); quiet = setTimeout(() => body.destroy(new Error('stalled')), 30000); }, body = Readable.fromWeb(r.body); beat();
      try { await pipeline(body, new Transform({ transform: (c, _e, cb) => { beat(); hash.update(c); job.got += c.length; if (Date.now() - told > 120) { told = Date.now(); this.change(); } cb(null, c); } }), fs.createWriteStream(part), { signal }); } finally { clearTimeout(quiet); }
      if (hash.digest('hex') !== m.sha256) throw new Error('damaged');
      job.phase = 'unpack'; this.change();
      await unzip(part, fresh); if (!fs.existsSync(path.join(fresh, m.serve || 'index.html'))) throw new Error('damaged: nothing to start');
      signal.throwIfAborted();
      await fsp.rm(to, { recursive: true, force: true }); await fsp.rename(fresh, to);
      this.have[id] = { serve: m.serve, windowed: !!this.games.find(g => g.id === id)?.windowed, build: m.build, version: m.version, date: m.date, news: m.news, size: m.size, played: this.have[id]?.played || 0 }; this.write('installed.json', this.have);
    } finally { await fsp.rm(part, { force: true }).catch(() => { }); await fsp.rm(fresh, { recursive: true, force: true }).catch(() => { }); }
    await this.tidy(id);
  }
  /** removes older builds, unless the game is running from one right now */
  async tidy(id) { if (this.running(id)) return; const base = path.join(this.root, id); for (const d of await fsp.readdir(base, { withFileTypes: true }).catch(() => [])) if (d.isDirectory() && d.name !== this.have[id]?.build && !(this.jobs[id] && d.name === 'unpack.tmp')) await fsp.rm(path.join(base, d.name), { recursive: true, force: true }).catch(() => { }); }
  /** the game writes its process number here while it is open */
  running(id) { const r = this.read(path.join(id, 'running.json')); if (!r?.pid) return false; try { process.kill(r.pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } }
  /** true once its window is on screen */
  shown(id) { return this.running(id) && !!this.read(path.join(id, 'running.json'))?.shown; }
  async remove(id) { if (this.jobs[id] || this.running(id)) return false; delete this.have[id]; this.write('installed.json', this.have); await fsp.rm(path.join(this.root, id), { recursive: true, force: true }).catch(() => { }); this.change(); return true; }
  played(id) { if (this.have[id]) { this.have[id].played = Date.now(); this.write('installed.json', this.have); } }
  view() {
    return this.games.map(g => { const h = this.have[g.id], l = this.latest[g.id], j = this.jobs[g.id], s = l || h; return { ...g, state: this.state(g.id), installed: !!h, running: this.running(g.id), version: h?.version || l?.version || '', next: l?.version || '', build: l?.build || '', date: s?.date || '', size: l?.size || 0, news: s?.news || [], error: this.errors[g.id] || '', job: j ? { phase: j.phase, got: j.got, total: j.total } : null }; });
  }
}
module.exports = { Library, readCatalog, readManifest, unzip, ID, ART, SOUND };
