/* node test.mjs [screenshot folder] — checks the script, then plays the whole case at two sizes. */
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
import { WORDS, BY_ID } from './src/cases/codicil/words.js'; import M from './src/cases/codicil/meta.js'; import * as K from './src/cases/codicil/case.js';
const ok = (c, m) => { if (!c) { console.error('FAIL', m); process.exitCode = 1; } };
const text = JSON.stringify([K.INTRO, K.CLUES, K.SUSPECTS, K.EPILOGUE]), used = new Set([...text.matchAll(/\[([^\]"|\d]+)(?:\|(\w+))?\]/g)].map(m => (BY_ID[m[2] || m[1]] || {}).id));
ok(WORDS.length === M.words && K.CLUES.length === M.exhibits, 'meta counts'); for (const w of WORDS) ok(used.has(w.id), 'word never used in the case: ' + w.id);
ok(!used.has(undefined), 'marked word missing from the lexicon');
for (const p of K.SUSPECTS) for (const b of p.breaks) { ok(b.s < 4 && b.clues.every(c => K.CLUE[c]), 'break ' + b.id); b.facts.forEach(f => ok(K.FACTS[f], 'fact ' + f)); }
for (const q of K.QUIZ) ok(q.o.includes(q.a) && q.o.every(o => BY_ID[o]) && new Set(q.o).size === 4, 'quiz ' + q.a);

import { CASES, SETTINGS } from './src/cases/index.js';
for (const c of CASES) ok(SETTINGS.some(p => p.id === c.setting), 'case without a setting: ' + c.id); ok(new Set(CASES.map(c => c.id)).size === CASES.length, 'duplicate case id');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../witness'), shots = process.argv[2];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0].replace(/\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] }); r.end(fs.readFileSync(f)); }).listen(0);
const url = `http://localhost:${srv.address().port}/`;
const { chromium } = createRequire('/')('playwright');
await Promise.all([['desktop', { width: 1360, height: 820 }, false], ['phone', { width: 390, height: 844 }, true]].map(async ([name, viewport, hasTouch]) => {
  const b = await chromium.launch(), p = await b.newPage({ viewport, hasTouch }), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && !/favicon/.test(m.location().url) && errs.push(m.text()));
  const shot = n => shots && p.screenshot({ path: `${shots}/${name}-${n}.png` }), click = s => p.click(s, { timeout: 5000 }), has = async (t, m) => ok(await p.getByText(t).first().isVisible().catch(() => false), `${name}: ${m || t}`);
  const wide = async w => ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${name}: sideways scroll on ${w}`);
  await p.goto(url); await p.waitForTimeout(400); await shot('0-shelf'); await wide('shelf'); await click('[data-vol=codicil]'); await p.waitForTimeout(500); await shot('1-lexicon'); await wide('lexicon');
  await click('[data-word=codicil] >> text=Hiện nghĩa Việt'); await has('bản bổ sung di chúc'); await click('[data-word=codicil] >> text=Mark learned'); await has('1/26 mastered');
  await p.locator('#deck').scrollIntoViewIfNeeded(); await click('text=Four-word flashcheck >> nth=0'); await p.waitForTimeout(700);
  for (const id of await p.$$eval('[data-meaning]', e => e.map(x => x.dataset.meaning))) { await click(`[data-meaning=${id}]`); await click(`[data-answer=${id}]`); }
  await shot('2-flash'); await click('text=Mark all four learned');
  await click('[aria-label="Enter Briarwood Hall"]'); await p.waitForTimeout(300); await shot('3-arrive'); await click('[data-begin]'); await p.waitForTimeout(300); await shot('4-map');
  /* accusing too soon is refused; dragging the map must not open a clue */
  await click('[data-hud=accuse]'); await has('The parlour is not ready'); await p.keyboard.press('Escape');
  const tf = () => p.$eval('.layer', e => e.style.transform), t0 = await tf(); await p.mouse.move(200, 400); await p.mouse.wheel(0, -600); await p.waitForTimeout(100); const t1 = await tf(); ok(t0 !== t1, name + ': wheel zoom');
  await p.mouse.down(); await p.mouse.move(120, 330, { steps: 4 }); await p.mouse.up(); ok(t1 !== await tf(), name + ': drag pan'); ok(!await p.$('.sheet'), name + ': drag opened a panel');
  /* blotter against Clara before Croft has talked: a hint, not a contradiction */
  const clue = async id => { await p.$eval(`[data-clue=${id}]`, e => e.click()); await p.waitForTimeout(950); }, shut = () => p.keyboard.press('Escape');
  await clue('blotter'); await shot('5-clue'); await click('.sheet .word >> nth=0'); await has('Pin to Lexicon'); await shot('6-word'); await click('text=Pin to Lexicon'); await p.mouse.click(5, 300); await shut(); await p.waitForTimeout(950);
  const who = async id => { await click(`[data-dock=${id}]`); await p.waitForTimeout(950); }, mode = m => click(`[data-mode=${m}]`);
  const present = async (l, x) => { await p.click(`[data-line="${l}"]`, { position: { x: 8, y: 8 } }); await click(`[data-exhibit=${x}]`); await click('[data-present]'); await p.waitForTimeout(150); };
  await who('clara'); await shot('7-clara'); await mode('x'); await present(2, 'blotter'); await has('Ask Dr. Croft'); ok(!await p.$('.burst'), name + ': gate'); await present(3, 'blotter'); await has('does not touch that sentence'); await shut();
  /* a real mouse click on a hotspot, where the camera has put it */
  await clue('glass'); await shut(); await p.waitForTimeout(950); { const r = await (await p.$('[data-clue=glass]')).boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await p.waitForTimeout(400); ok(await p.$('.sheet[aria-label^="Half-drunk"]'), name + ': hotspot click'); await shut(); }
  for (const id of ['monkshood', 'letters', 'specks', 'clipping', 'bridge']) { await clue(id); if (id === 'monkshood') await shot('8-monkshood'); await shut(); }
  await who('croft'); await click('[data-topic=interview]'); await click('[data-ask=prob]'); await has('cracks the amber paperweight'); await p.waitForTimeout(400); await shot('9-croft'); await shut();
  const breakIt = async (l, x, t) => { await present(l, x); ok(await p.$('.burst'), `${name}: burst ${x}`); await p.waitForTimeout(700); if (x === 'blotter') await shot('10-burst'); await p.waitForTimeout(1400); await has(t); };
  await who('eleanor'); await mode('x'); await breakIt(2, 'letters', 'They were from Paris'); await shut();
  await who('arthur'); await click('[data-ask=prob]'); await has('starched like a wedding cake'); await mode('x'); await breakIt(2, 'specks', 'reads my captions'); await shut();
  await who('clara'); await mode('x'); await breakIt(0, 'monkshood', 'sprig of green'); await breakIt(1, 'clipping', 'He was my father'); await breakIt(2, 'blotter', 'call them all into the parlour'); await p.waitForTimeout(500); await shot('11-broken'); await shut();
  await click('[data-hud=casebook]'); await shot('12-casebook'); await click('[data-tab=tl]'); await shot('13-timeline'); await click('[data-nudge]'); await has('Call them into the parlour'); await shut();
  await click('[data-hud=lexicon]'); await p.waitForTimeout(200); await shot('14-lexmodal'); await shut();
  await click('[data-hud=accuse]'); await p.waitForTimeout(200); await shot('15-accuse'); await click('[data-pick=croft]'); await click('[data-pick=sheet]'); await click('[data-pick=father]'); await click('[data-accuse]'); await has('Two parts hold');
  await click('[data-pick=clara]'); await click('[data-accuse]'); await p.waitForTimeout(400); await has('What the paper knew'); await shot('16-debrief'); await wide('debrief');
  for (let i = 0; i < 5; i++) { await click('[data-right]'); if (!i) await shot('17-quiz'); await click('[data-next]'); } await has('5 out of 5');
  await p.reload(); await has('What the paper knew', 'progress survives reload');
  await click('text=Back to all cases'); await has('Case closed'); await has('1 of 1 case closed'); await shot('18-shelf'); await click('[data-vol=codicil]');
  /* custom map */
  await click('text=Walk the estate again'); await click('[data-hud=map]'); await p.setInputFiles('#mapfile', { name: 'm.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64') }); await p.waitForTimeout(400); await has('Drag each star');
  const g = await (await p.$('[data-clue=bridge]')).boundingBox(), k = await (await p.$('[data-clue=blotter]')).boundingBox(), pin = g.x > 0 && g.x < viewport.width ? ['bridge', g] : ['blotter', k];
  await p.mouse.move(pin[1].x + 15, pin[1].y + 15); await p.mouse.down(); await p.mouse.move(pin[1].x - 60, pin[1].y - 60, { steps: 5 }); await p.mouse.up(); ok(await p.evaluate(id => JSON.parse(localStorage['witness-codicil']).spots[id], pin[0]), name + ': marker moved');
  await click('text=Done'); await click('[data-hud=map]'); await click('text=Restore the drawn map'); ok(await p.$('.estate'), name + ': restored');
  ok(!errs.length, name + ' errors: ' + errs.join(' | ')); await b.close(); console.log(name, 'played through');
}));
srv.close();
