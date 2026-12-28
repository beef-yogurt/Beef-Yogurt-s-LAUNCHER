// Packs projects that are on GitHub but have no server of their own, so the launcher and the browser version can offer them.
// node tools/pack-project.mjs --list                     every id in games.json that has "pack"
// node tools/pack-project.mjs <id> <output folder> [folder with the project, instead of getting it from GitHub]
// "pack" in games.json: { "repo": "you/My-Game", "folder": "dist", "build": "npm ci && npm run build", "files": ["*.js", "index.html"], "serve": "server.js" }. Only what applies: a plain web page needs just "repo"
import { execFileSync, execSync } from 'child_process'; import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'fs'; import os from 'os'; import path from 'path';
const here = import.meta.dirname, root = path.join(here, '..'), { games } = JSON.parse(readFileSync(path.join(root, 'games.json'), 'utf8')), [id, out, from] = process.argv.slice(2);
if (id === '--list') { console.log(games.filter(g => g.pack).map(g => g.id).join('\n')); process.exit(); }
const g = games.find(g => g.id === id), k = g?.pack; if (!k || !out) throw new Error('Say which project and where to put it');
let src = from; if (!src && k.repo) { src = mkdtempSync(path.join(os.tmpdir(), 'project-')); if (!/^[\w.-]+\/[\w.-]+$/.test(k.repo)) throw new Error('"repo" should look like you/My-Game'); try { execFileSync('git', ['clone', '-q', `https://github.com/${k.repo}`, src], { stdio: 'inherit', env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } }); } catch { console.log(`::notice::${k.repo} is private or gone, so ${g.name} stays "Coming soon"`); process.exit(); } } src ||= root;
if (k.build) execSync(k.build, { cwd: src, stdio: 'inherit' });
const take = path.join(src, k.folder || '.'), names = readdirSync(take), want = k.files ? names.filter(n => k.files.some(f => f === n || f.startsWith('*') && n.endsWith(f.slice(1)))) : names.filter(n => !/^(\.git|\.github|node_modules)$/.test(n));
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true }); for (const n of want) cpSync(path.join(take, n), path.join(out, n), { recursive: true });
const log = [take, src].find(d => existsSync(path.join(d, 'CHANGELOG.md'))), news = log && (log !== root || take !== root) ? execFileSync(process.execPath, [path.join(here, 'news-from-changelog.mjs'), log], { encoding: 'utf8' }) : '[]', file = path.join(mkdtempSync(path.join(os.tmpdir(), 'news-')), 'news.json'); writeFileSync(file, news);
const pj = [take, src].map(d => path.join(d, 'package.json')).find(existsSync), version = JSON.parse(news)[0]?.version || (pj && pj !== path.join(root, 'package.json') ? JSON.parse(readFileSync(pj, 'utf8')).version : '') || '';
execFileSync(process.execPath, [path.join(here, 'pack-for-launcher.mjs'), '--id=' + id, '--folder=' + out, '--version=' + version, '--notes=' + file, ...(k.serve ? ['--serve=' + k.serve] : [])], { stdio: 'inherit' });
