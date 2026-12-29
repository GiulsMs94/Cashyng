// Controlli prima di pubblicare / Checks before publishing: node test/check.mjs
import { readFileSync, readdirSync } from 'node:fs';
const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8');
const html = read('index.html'), sw = read('sw.js'), notices = read('THIRD-PARTY-NOTICES.md');
const js = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>')), page = html.slice(0, html.lastIndexOf('<script>'));
let bad = 0;
const ok = (name, cond, info = '') => { console.log((cond ? 'ok   ' : 'FAIL ') + name + (cond ? '' : ' ' + info)); if (!cond) bad++; };

// Dati di chi usa già l'app / Existing users' data
ok('storage key unchanged', js.includes("const LS='mieiConti.v1'"));

// Lingue / Languages: T() ha sempre due testi, e ogni testo della pagina ha la versione inglese
const calls = [];
for (let i = js.indexOf('T('); i > -1; i = js.indexOf('T(', i + 1)) {
  if (/[\w$.]/.test(js[i - 1])) continue;
  let depth = 0, q = '', args = 1, k = i + 1;
  for (; k < js.length; k++) { const c = js[k];
    if (q) { if (c === '\\') k++; else if (c === q) q = ''; continue; }
    if (c === "'" || c === '"') q = c; else if ('([{'.includes(c)) depth++; else if (')]}'.includes(c)) { if (!--depth) break; } else if (c === ',' && depth === 1) args++; }
  calls.push([js.slice(i, k + 1), args]);
}
const one = calls.filter(c => c[1] !== 2).map(c => c[0]);
ok(`${calls.length} texts in both languages`, calls.length > 100 && !one.length, one.join(' | '));
const same = new Set(['Home', 'Backup', 'Privacy', 'Italiano', 'English', 'Cashback %', '€', '0', 'Cashyng', 'Salva', 'Conto']);
const plain = page.slice(page.indexOf('<main>')).replace(/<div class="only-(it|en)">[\s\S]*?<\/ul>\s*<\/div>|<div class="only-(it|en)">[\s\S]*?legame con i suoi autori\.<\/p>\s*<\/div>|<div class="only-en">[\s\S]*?its authors\.<\/p>\s*<\/div>|<pre[\s\S]*?<\/pre>|<svg[\s\S]*?<\/svg>/g, '');
const lone = [...plain.matchAll(/<(\w+)([^>]*)>([^<>]*\p{L}[^<>]*)</gu)].filter(m => !m[2].includes('data-en=') && !same.has(m[3].trim())).map(m => m[3].trim());
ok('page texts have English', !lone.length, lone.join(' | '));
const lonely = [...page.matchAll(/<[^>]*(placeholder|aria-label)="([^"]*\p{L}[^"]*)"[^>]*>/gu)].filter(m => !m[0].includes(`data-en-${m[1]}=`) && !m[2].includes(' / ')).map(m => m[2]);
ok('labels have English', !lonely.length, lonely.join(' | '));
const count = c => [...page.matchAll(new RegExp(`<div class="only-${c}">([\\s\\S]*?)</div>\\s*<(?:div class="(?:only|acts)|details)`, 'g'))].map(m => (m[1].match(/<(li|p|a)\b/g) || []).length).join();
ok('privacy and credits match in both languages', count('it') === count('en') && count('it').length > 1, count('it') + ' / ' + count('en'));

// Icone e licenze / Icons and licences
const ids = new Set([...page.matchAll(/<symbol id="i-([\w-]+)"/g)].map(m => m[1]));
const used = [...new Set([...html.matchAll(/#i-([a-z][\w-]*)"/g), ...js.matchAll(/svg\('([\w-]+)'/g), ...js.matchAll(/\/,'([a-z-]+)','#/g), ...js.matchAll(/n:'([a-z-]+)',c:/g)].map(m => m[1]))];
ok(`${ids.size} icons present`, used.every(i => ids.has(i)), used.filter(i => !ids.has(i)).join());
const mit = 'Copyright (c) 2023 Phosphor Icons', perm = 'The above copyright notice and this permission notice shall be included';
ok('Phosphor licence in app and notices', [html, notices].every(t => t.includes(mit) && t.includes(perm)));
ok('MIT licence file', read('LICENSE').startsWith('MIT License'));
const known = /^(index\.html|sw\.js|manifest\.json|icon-\d+\.png|LICENSE|README(\.it)?\.md|CHANGELOG(\.it)?\.md|THIRD-PARTY-NOTICES\.md|test|\.git|\.github|\.gitignore)$/;
const extra = readdirSync(root).filter(f => !known.test(f));
ok('no unexpected files (backups, fonts, libraries)', !extra.length, extra.join());

// Privacy: niente da altri siti / nothing from other sites
const csp = page.match(/Content-Security-Policy" content="([^"]+)/)?.[1] || '';
ok('requests to other sites blocked', csp.includes("default-src 'none'") && csp.includes("connect-src 'self'") && !/https?:|\*/.test(csp));
ok('no remote files or trackers', !/(src|srcset)=["']?(https?:)?\/\/|url\(["']?http|@import|sendBeacon|XMLHttpRequest|WebSocket|\bfetch\(/.test(html));
ok('external links are safe', [...page.matchAll(/<a [^>]*href="http[^>]*>/g)].every(m => m[0].includes('rel="noopener noreferrer"')));

// Versione / Version
const v = js.match(/const VER='([\d.]+)'/)[1], first = f => read(f).match(/^## ([\d.]+)/m)[1];
ok(`version ${v} in both changelogs`, first('CHANGELOG.md') === v && first('CHANGELOG.it.md') === v);
const q = new Set([...(page + sw + read('manifest.json')).matchAll(/\?v=(\d+)/g)].map(m => m[1]));
ok('icon version matches everywhere', q.size === 1, [...q].join());

console.log(bad ? `\n${bad} problems` : '\nAll good');
process.exit(bad ? 1 : 0);
