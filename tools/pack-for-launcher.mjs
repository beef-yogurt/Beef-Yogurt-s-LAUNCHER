// Makes a finished web game available to the launcher. Run it right after the build: node pack-for-launcher.mjs --id=break-cover --folder=dist --version=2.0 [--notes=news.json] [--serve=server.js]
// It adds launcher/game.json and one package to the build folder, so the game's own server hands them out. Needs nothing but Node.js.
import { createHash } from 'crypto'; import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'fs'; import path from 'path'; import { crc32, deflateRawSync } from 'zlib';
const a = Object.fromEntries(process.argv.slice(2).map(s => { const m = /^--([a-z]+)=([\s\S]*)$/.exec(s); if (!m) throw new Error('Not understood: ' + s); return [m[1], m[2]]; })), { id, folder, version = '', notes, serve = '' } = a, begin = serve || 'index.html';
if (!/^[a-z0-9][a-z0-9-]{0,40}$/.test(id || '')) throw new Error('--id must be lower case letters, numbers and dashes, like break-cover');
if (!existsSync(path.join(folder || '', begin))) throw new Error(`No ${begin} in "${folder}". Point --folder at the finished web build.`);
const out = path.join(folder, 'launcher'); rmSync(out, { recursive: true, force: true });
const files = readdirSync(folder, { recursive: true }).map(String).filter(f => statSync(path.join(folder, f)).isFile()).map(f => f.replaceAll('\\', '/')).sort();
const outside = serve ? [] : [...new Set([...readFileSync(path.join(folder, 'index.html'), 'utf8').matchAll(/<(?:script|link)[^>]+(?:src|href)="(https?:[^"]+)"/g)].map(m => m[1]))]; if (outside.length) console.warn('Loads from the web, so the game won\'t start without internet: ' + outside.join(', '));
// a plain zip with fixed dates: the same game always gives the same package, so players never download it again for nothing
const parts = [], dir = []; let at = 0; const add = b => { parts.push(b); at += b.length; };
for (const f of files) {
  const data = readFileSync(path.join(folder, f)), name = Buffer.from(f), small = deflateRawSync(data, { level: 9 }), squeeze = small.length < data.length, body = squeeze ? small : data, h = Buffer.alloc(30), c = Buffer.alloc(46);
  h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x800, 6); h.writeUInt16LE(squeeze ? 8 : 0, 8); h.writeUInt16LE(33, 12); h.writeUInt32LE(crc32(data), 14); h.writeUInt32LE(body.length, 18); h.writeUInt32LE(data.length, 22); h.writeUInt16LE(name.length, 26);
  c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); h.copy(c, 6, 4, 30); c.writeUInt32LE(at, 42); dir.push(c, name); add(h); add(name); add(body);
}
const start = at; for (const d of dir) add(d); const e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(files.length, 8); e.writeUInt16LE(files.length, 10); e.writeUInt32LE(at - start, 12); e.writeUInt32LE(start, 16); add(e);
const zip = Buffer.concat(parts), sha256 = createHash('sha256').update(zip).digest('hex'), build = sha256.slice(0, 12), name = `${id}-${build}.zip`; mkdirSync(out);
// what's new, newest first: [{ version, title, notes: [...], clips: [[path of a picture or moving picture, what it shows]] }]. The pictures are copied next to the package
const news = (notes && existsSync(notes) ? JSON.parse(readFileSync(notes, 'utf8')) : []).slice(0, 4).map(n => ({ ...n, clips: (n.clips || []).filter(c => existsSync(c[0])).map(([f, says]) => { const b = readFileSync(f), as = createHash('sha256').update(b).digest('hex').slice(0, 10) + path.extname(f).toLowerCase(); writeFileSync(path.join(out, as), b); return [as, says]; }) }));
 writeFileSync(path.join(out, name), zip); writeFileSync(path.join(out, 'game.json'), JSON.stringify({ id, version, ...(serve ? { serve } : {}), build, date: new Date().toISOString(), size: zip.length, sha256, zip: name, news }, null, 1));
console.log(`Ready for the launcher: ${id} ${version}, ${files.length} files, ${(zip.length / 1e6).toFixed(1)} MB`);
