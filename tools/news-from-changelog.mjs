// Turns a project's CHANGELOG.md into "What's new" for the launcher: every "## " heading is a version, its list items are the notes, and pictures in it are shown too.
import { existsSync, readFileSync } from 'fs'; import path from 'path';
const dir = process.argv[2], plain = s => s.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*_]{1,3}([^`*_]+)[`*_]{1,3}/g, '$1').replace(/\s+/g, ' ').trim();
const out = readFileSync(path.join(dir, 'CHANGELOG.md'), 'utf8').split(/^## /m).slice(1, 5).map(part => {
  const [head, ...rest] = part.split('\n'), body = rest.join('\n'), m = /^\[?v?(\d[\w.]*)\]?/.exec(head.trim()), after = head.replace(/^\[?v?\d[\w.]*\]?/, '').replace(/^[\s:(,–—-]+/, '').trim(), [day, name] = m ? ['', after] : head.split(/:\s*/);
  const pics = [...body.matchAll(/!\[([^\]]*)\]\(([^)?]+)[^)]*\)/g)].map(p => [path.join(dir, p[2]), p[1]]), v = m?.[1].replaceAll('.', ''); if (v && !pics.length) for (const f of [`docs/v${v}.png`, `docs/v${v}.gif`, `docs/v${v}.webp`]) if (existsSync(path.join(dir, f))) pics.push([path.join(dir, f), `New in ${m[1]}`]);
  return { version: m ? m[1] : day.replace(/,? \d{4}$/, ''), title: plain(name || '').replace(/^\w/, c => c.toUpperCase()).replace(/^\d{4}-\d\d-\d\d\)?$/, ''), notes: [...body.matchAll(/^[-*] ([\s\S]*?)(?=\n[-*] |\n\n|\n#|$(?![\s\S]))/gm)].map(b => plain(b[1])).filter(Boolean), clips: pics };
});
console.log(JSON.stringify(out));
