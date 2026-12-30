const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto'), yazl = require('yazl'); const { Library, readCatalog, readManifest, unzip } = require('../app/library.cjs');
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'lib-'));
const zip = files => new Promise(r => { const z = new yazl.ZipFile(), out = []; for (const [k, v, o] of files) z.addBuffer(Buffer.from(v), k, o); z.end(); z.outputStream.on('data', c => out.push(c)).on('end', () => r(Buffer.concat(out))); });
const web = () => { const f = {}; return { f, fetch: async u => u in f ? new Response(f[u]) : new Response('', { status: 404 }) }; };
const lib = (root, w) => new Library({ root, bundled: { games: [{ id: 'a', name: 'A' }] }, list: 'L', feed: g => g.id, fetch: w.fetch });
async function put(w, build, body = 'hi') { const z = await zip([['index.html', body]]); w.f['a/a.zip'] = z; w.f['a/game.json'] = JSON.stringify({ id: 'a', build, size: z.length, sha256: crypto.createHash('sha256').update(z).digest('hex'), zip: 'a.zip' }); }
test('installs, updates, removes the old build and remembers it after a restart', async () => {
  const w = web(), root = tmp(); await put(w, 'one'); let l = lib(root, w); await l.check(); assert.equal(l.state('a'), 'new'); assert.equal(await l.install('a'), true);
  await put(w, 'two', 'new'); l = lib(root, w); assert.equal(l.state('a'), 'ready'); await l.check(); assert.equal(l.state('a'), 'update'); await l.install('a');
  assert.deepEqual(fs.readdirSync(path.join(root, 'a')), ['two']); assert.equal(fs.readFileSync(path.join(l.dir('a'), 'index.html'), 'utf8'), 'new');
});
test('a wrong checksum leaves the installed build alone', async () => { const w = web(), root = tmp(); await put(w, 'one'); const l = lib(root, w); await l.check(); await l.install('a'); await put(w, 'two'); w.f['a/a.zip'] = await zip([['index.html', 'other']]); await l.check(); assert.equal(await l.install('a'), false); assert.equal(l.have.a.build, 'one'); assert.ok(l.errors.a); });
test('links in a package are refused', async () => { const d = tmp(), f = path.join(d, 'z'); fs.writeFileSync(f, await zip([['x', '/etc/passwd', { mode: 0o120777 }]])); await assert.rejects(unzip(f, path.join(d, 'o'))); });
test('bad entries never get in', () => { assert.deepEqual(readCatalog({ games: [{ id: '../x' }, null, { id: 'ok' }, { id: 'ok' }] }).map(g => g.id), ['ok']); const m = readCatalog({ games: [{ id: 'a', color: 'red', disc: '../x.jpg', manual: [{ title: 'T', keys: [['W', 'Go'], 'bad'], pic: 'p.jpg' }, 5] }] })[0]; assert.equal(m.color, '#3b0a78'); assert.equal(m.disc, ''); assert.deepEqual(m.manual.map(p => [p.title, p.pic, p.keys]), [['T', 'p.jpg', [['W', 'Go']]]]); assert.equal(readManifest({ id: 'a', build: '../../x', sha256: '0'.repeat(64), zip: 'a.zip', size: 1 }, 'a'), null); });
test('a planned update needs a real day', () => { const up = u => readCatalog({ games: [{ id: 'a', upcoming: u }] })[0].upcoming; assert.deepEqual(up({ date: '2027-01-01', text: 'New map' }), { date: '2027-01-01', text: 'New map' }); assert.equal(up({ date: 'soon' }), null); assert.equal(up(undefined), null); });

test('the shelf finds the quality a device can draw', async () => {
  const { pace, guess } = await import('../scene/pace.js'), run = (start, cost) => { const p = pace(start, 5); for (let i = 0; i < 2000; i++) p.feed(cost[p.at]); return p.at; };
  assert.equal(run(0, [16, 16, 16, 16, 16]), 0); // a good computer keeps everything
  assert.equal(run(0, [50, 33, 16, 16, 16]), 2); // slower ones go down until it is smooth
  assert.equal(run(0, [50, 50, 33, 33, 16]), 4); // a step that doesn't help yet is no reason to stop
  assert.equal(run(1, [33, 33, 33, 33, 33]), 1); // a phone that saves battery keeps its look
  assert.equal(run(1, [900, 800, 500, 300, 100]), 4);
  assert.equal(guess({ touch: false, cores: 12, renderer: 'NVIDIA GeForce RTX 3060' }), 0); assert.equal(guess({ touch: true, cores: 4, memory: 3, renderer: 'Mali-G52' }), 2); assert.equal(guess({ touch: true, cores: 6, renderer: 'Apple GPU' }), 1); assert.equal(guess({ renderer: 'Google SwiftShader' }), 4);
});
