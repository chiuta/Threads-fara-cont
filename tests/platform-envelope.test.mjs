// Teste v2.4.0: rezumat „ce vede platforma / ce rămâne local” cu marcaj fragil + dată (8 limbi),
// amprentă SHA-256 pe intrările arhivei și plic .fff.json (per intrare și pentru toate), fără cereri de rețea noi.
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const FILE = 'file://' + path.resolve(here, '..', 'index.html');
let ok = 0, bad = 0;
const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n + (x ? ' :: ' + JSON.stringify(x) : '')); } };
const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex');
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({locale: 'ro-RO', acceptDownloads: true});
const hosts = new Set();
await ctx.route(/^https?:/, (r) => { hosts.add(new URL(r.request().url()).hostname); return r.abort(); });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
await p.goto(FILE); await p.waitForTimeout(500);

console.log('Rezumat vizibil în 8 limbi');
const titles = new Set();
for (const l of ['ro', 'en', 'fr', 'it', 'es', 'pt', 'de', 'hu']) {
  await p.selectOption('#langSelect', l); await p.waitForTimeout(120);
  const o = await p.evaluate(() => ['platH2El', 'platSeesEl', 'platLocalEl', 'platFragEl'].map((i) => document.getElementById(i).textContent));
  titles.add(o[0]);
  t(l + ': rezumat vizibil, complet, cu data verificării', await p.isVisible('#platform') && o.every((x) => x.length > 20) && o[0].includes('2026-11-29') && o[3].includes('2026-11-29') && !o[3].includes('{d}'), o);
}
t('8 titluri diferite', titles.size === 8);
await p.selectOption('#langSelect', 'ro');

console.log('Amprentă și plic');
const text = 'Primul rând\nal doilea rând';
await p.fill('#arcUrl', 'https://www.threads.com/@maria/post/ABC123'); await p.fill('#arcDate', '2026-03-05'); await p.fill('#arcTitle', 'Test'); await p.fill('#arcText', text);
await p.click('#arcSaveBtn'); await p.waitForTimeout(400);
const e = await p.evaluate(() => JSON.parse(localStorage.getItem('tfc_archive'))[0]);
const hash = sha(JSON.stringify([e.url, '@maria', e.postedOn, e.savedAt, e.text]));
t('amprenta afișată = SHA-256 recalculat independent', (await p.textContent('#arcList li .arcHash')).includes(hash), await p.textContent('#arcList li .arcHash'));
const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#arcList li button[data-act=env]')]);
t('nume .fff.json', /\.fff\.json$/.test(dl.suggestedFilename()), dl.suggestedFilename());
const env = JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
t('plic compat valid', env.fff === 1 && env.type === 'text/markdown' && env.app === 'threads-fara-cont' && env.ts === env.created && env.created === e.savedAt, env);
t('source.id = sha256:<amprentă>', env.source.id === 'sha256:' + hash && env.source.url === e.url, env.source);
t('payload conține textul, data arhivării și amprenta', env.data.includes('al doilea rând') && env.data.includes(e.savedAt) && env.data.includes('SHA-256: ' + hash));
const [dl2] = await Promise.all([p.waitForEvent('download'), p.click('#arcEnvAllBtn')]);
const env2 = JSON.parse(fs.readFileSync(await dl2.path(), 'utf8'));
t('plic pentru toată arhiva: amprenta intrării inclusă, source.id = sha256 al payload-ului', env2.data.includes(hash) && env2.source.id === 'sha256:' + sha(env2.data), env2.source);
const hubEnv = '/home/claude/chiuta.github.io/tools/fff-envelope.js';
if (fs.existsSync(hubEnv)) {
  const vm = await import('node:vm');
  const sb = {console, TextEncoder, TextDecoder, URL, crypto: globalThis.crypto, setTimeout, btoa, atob}; sb.window = sb; sb.self = sb; sb.globalThis = sb;
  try { vm.createContext(sb); vm.runInContext(fs.readFileSync(hubEnv, 'utf8'), sb); const n = sb.FFF.envelope.normalize(env); t('validat de FFF.envelope.normalize din hub', n.fff === 2 && n.payload === env.data); }
  catch (er) { t('validat de FFF.envelope din hub', false, String(er.message).slice(0, 120)); }
}
console.log('Rețea');
t('nicio cerere de rețea declanșată de arhivare/plic', hosts.size === 0, [...hosts]);
t('fără pageerror', errs.length === 0, errs);
await b.close();
console.log('\n' + ok + ' ok, ' + bad + ' eșuate');
process.exit(bad ? 1 : 0);
