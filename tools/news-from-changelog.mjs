// Turns a project's CHANGELOG.md into "What's new" for the launcher: every "## " heading is a version (a project that only names days gets numbers: its oldest entry is 1.0, every one after it 0.1 more), its list items are the notes, and pictures in it are shown too.
import { execFileSync } from 'child_process'; import { existsSync, readFileSync } from 'fs'; import path from 'path';
const dir = process.argv[2], plain = s => s.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*_]{1,3}([^`*_]+)[`*_]{1,3}/g, '$1').replace(/\s+/g, ' ').trim();
const out = readFileSync(path.join(dir, 'CHANGELOG.md'), 'utf8').split(/^## /m).slice(1).map((part, i, all) => [part, `1.${all.length - 1 - i}`]).slice(0, 4).map(([part, count]) => {
  const [head, ...rest] = part.split('\n'), body = rest.join('\n'), m = /^\[?v?(\d[\w.]*)\]?/.exec(head.trim()), after = head.replace(/^\[?v?\d[\w.]*\]?/, '').replace(/^[\s:(,–—-]+/, '').trim(), [day, name] = m ? ['', after] : head.split(/:\s*/);
  const pics = [...body.matchAll(/!\[([^\]]*)\]\(([^)?]+)[^)]*\)/g)].map(p => [path.join(dir, p[2]), p[1]]), v = m?.[1].replaceAll('.', ''); if (v && !pics.length) for (const f of [`docs/v${v}.png`, `docs/v${v}.gif`, `docs/v${v}.webp`]) if (existsSync(path.join(dir, f))) pics.push([path.join(dir, f), `New in ${m[1]}`]);
  // the day it came out: written in the heading, or the day that heading first reached the project
  const told = /(\d{4}-\d\d-\d\d)/.exec(head)?.[1], said = /([A-Z][a-z]+ \d{1,2},? \d{4})/.exec(head)?.[1]; let date = told || (said && !isNaN(new Date(said)) ? new Date(said + ' 12:00 UTC').toISOString().slice(0, 10) : '');
  if (!date) try { date = execFileSync('git', ['-C', dir, 'log', '--format=%as', '-S## ' + head.trim(), '--', 'CHANGELOG.md'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().split('\n').pop(); } catch { /* no history here */ }
  return { ...(date ? { date } : {}), version: m ? m[1] : said ? count : day.replace(/,? \d{4}$/, ''), title: plain(name || '').replace(/^\w/, c => c.toUpperCase()).replace(/^\d{4}-\d\d-\d\d\)?$/, ''), notes: [...body.matchAll(/^[-*] ([\s\S]*?)(?=\n[-*] |\n\n|\n#|$(?![\s\S]))/gm)].map(b => plain(b[1])).filter(Boolean), clips: pics };
});
console.log(JSON.stringify(out));
