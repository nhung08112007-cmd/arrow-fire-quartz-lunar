/* node test.mjs [screenshot folder] — checks every script, then plays every case at two sizes: `codicil` in detail, the others from their own data. */
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
import { CASES, SETTINGS } from './src/cases/index.js';
const ok = (c, m) => { if (!c) { console.error('FAIL', m); process.exitCode = 1; } };
/* scripts */
const DATA = {}, seen = {};
for (const M of CASES) {
  const { WORDS, BY_ID, GROUPS } = await import(`./src/cases/${M.id}/words.js`), K = await import(`./src/cases/${M.id}/case.js`), n = M.id + ': '; DATA[M.id] = K;
  const text = JSON.stringify([K.INTRO, K.CLUES, K.SUSPECTS, K.EPILOGUE, K.DEDUCE || []]), used = new Set([...text.matchAll(/\[([^\]"|\d]+)(?:\|(\w+))?\]/g)].map(m => { const w = BY_ID[m[2] || m[1]]; ok(w, n + 'marked word missing from the lexicon: ' + m[0]); return w?.id; }));
  ok(SETTINGS.some(p => p.id === M.setting), n + 'no such setting'); ok(WORDS.length === M.words && K.CLUES.length === M.exhibits, n + 'meta counts');
  for (const w of WORDS) { ok(used.has(w.id), n + 'word never used: ' + w.id); ok(!seen[w.id], n + 'word already taught: ' + w.id); seen[w.id] = 1; ok(GROUPS.some(g => g.id === w.g), n + 'group of ' + w.id); }
  const src = new Set([...K.CLUES.map(c => c.fact), ...(K.DEDUCE || []).map(d => d.fact), ...K.SUSPECTS.flatMap(p => [...p.topics.flatMap(t => ['def', 'prob', 'blunt'].flatMap(r => [t[r].fact, t[r].also])), ...p.breaks.flatMap(b => b.facts)])].filter(Boolean));
  for (const f of src) ok(K.FACTS[f], n + 'fact ' + f); for (const f in K.FACTS) ok(src.has(f), n + 'unreachable fact ' + f);
  for (const p of K.SUSPECTS) { ok(p.testimony.length === 4, n + p.id + ' testimony'); for (const t of p.topics) ok(!t.need || K.CLUE[t.need], n + 'need ' + t.need); for (const b of p.breaks) { ok(b.s < 4 && b.clues.every(c => K.CLUE[c] || M.hard && K.FACTS[c]), n + 'break ' + b.id); for (const f of [].concat(b.needs || [])) ok(K.FACTS[f] && b.hint, n + 'needs ' + f); } }
  ok(K.SUSPECTS.some(p => p.id === K.CULPRIT && p.breaks.some(b => b.id === K.MASTER && b.master)), n + 'master break'); for (const [f] of K.NUDGES) ok(K.FACTS[f], n + 'nudge ' + f);
  for (const d of K.DEDUCE || []) ok(d.a.length === 2 && d.a.every(x => K.CLUE[x] || K.FACTS[x]) && (!d.after || K.FACTS[d.after]) && K.FACTS[d.fact], n + 'proof ' + d.id);
  ok(K.WRONG.length === K.ACCUSE.length, n + 'one reply for each number of right answers');
  for (const a of K.ACCUSE) ok(a.opts.some(o => o[0] === a.a), n + 'accuse ' + a.id);
  for (const q of K.QUIZ) ok(q.o.includes(q.a) && q.o.every(o => BY_ID[o]) && new Set(q.o).size === 4 && q.s.includes('___'), n + 'quiz ' + q.a);
}
ok(new Set(CASES.map(c => c.id)).size === CASES.length, 'duplicate case id');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../witness'), shots = process.argv[2];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0].replace(/\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] }); r.end(fs.readFileSync(f)); }).listen(0);
const url = `http://localhost:${srv.address().port}/`;
const { chromium } = createRequire('/')('playwright');
const codicil = async ([name, viewport, hasTouch]) => {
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
  await click('text=Back to all cases'); await has('Case closed'); await has('1 of ' + CASES.length + ' ' + (CASES.length > 1 ? 'cases' : 'case') + ' closed'); await shot('18-shelf'); await click('[data-vol=codicil]');
  /* custom map */
  await click('text=Walk the estate again'); await click('[data-hud=map]'); await p.setInputFiles('#mapfile', { name: 'm.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64') }); await p.waitForTimeout(400); await has('Drag each star');
  const g = await (await p.$('[data-clue=bridge]')).boundingBox(), k = await (await p.$('[data-clue=blotter]')).boundingBox(), pin = g.x > 0 && g.x < viewport.width ? ['bridge', g] : ['blotter', k];
  await p.mouse.move(pin[1].x + 15, pin[1].y + 15); await p.mouse.down(); await p.mouse.move(pin[1].x - 60, pin[1].y - 60, { steps: 5 }); await p.mouse.up(); ok(await p.evaluate(id => JSON.parse(localStorage['witness-codicil']).spots[id], pin[0]), name + ': marker moved');
  await click('text=Done'); await click('[data-hud=map]'); await click('text=Restore the drawn map'); ok(await p.$('.estate'), name + ': restored');
  ok(!errs.length, name + ' errors: ' + errs.join(' | ')); await b.close(); console.log(name, 'played through');
};
/* any case, straight through: everything searched, everyone asked everything, every claim broken */
const through = M => async ([name, viewport, hasTouch]) => {
  const K = DATA[M.id], n = `${name} ${M.id}`, b = await chromium.launch(), p = await b.newPage({ viewport, hasTouch }), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && !/favicon/.test(m.location().url) && errs.push(m.text()));
  const shot = x => shots && p.screenshot({ path: `${shots}/${name}-${M.id}-${x}.png` }), click = s => p.click(s, { timeout: 5000 }), shut = () => p.keyboard.press('Escape');
  const wide = async w => ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${n}: sideways scroll on ${w}`), text = () => p.evaluate(() => document.body.innerText);
  await p.goto(url); await click(`[data-vol=${M.id}]`); await p.waitForTimeout(500); ok(await p.$('[data-word]'), n + ': lexicon opens with words'); await shot('1-lexicon'); await wide('lexicon');
  await click('[data-enter]'); await p.waitForTimeout(300); await shot('2-arrive'); if (/\[[a-z| ]+\]/.test(await p.innerText('body'))) throw Error('raw word markup in the opening of ' + id); await click('[data-begin]'); await p.waitForTimeout(400); await shot('3-map');
  await click('[data-guide-open]'); ok(await p.$('[data-guide]'), n + ': handbook'); const told = (await p.textContent('[data-guide]')).toLowerCase(); ok(!K.SUSPECTS.some(x => told.includes(x.name.toLowerCase())), n + ': handbook names nobody'); await click('[data-gt=try]'); await click('[data-pl="1"]'); await click('[data-pt="1"]'); await click('[data-pgo]'); ok((await text()).includes('Mâu thuẫn!'), n + ': handbook practice'); await p.keyboard.press('Escape'); ok(!await p.$('[data-guide]'), n + ': handbook shuts');
  await click('[data-hud=accuse]'); ok((await text()).includes(K.UI.early), n + ': too early'); await shut();
  for (const c of K.CLUES) { await p.$eval(`[data-clue=${c.id}]`, e => e.click()); await p.waitForTimeout(shots ? 950 : 60); ok(await p.$(`.sheet[aria-label="${c.name}"]`), n + ': clue ' + c.id); await shot('4-' + c.id); await shut(); }
  const master = K.SUSPECTS.find(x => x.id === K.CULPRIT), mb = master.breaks.find(x => x.master), present = async br => { await p.click(`[data-line="${br.s}"]`, { position: { x: 8, y: 8 } }); await click(`[data-exhibit=${br.clues[0]}]`); await click('[data-present]'); await p.waitForTimeout(150); };
  await click(`[data-dock=${master.id}]`); await click('[data-mode=x]'); await present(mb); ok(!await p.$('.burst') && await p.$('.sheet [role=status] .bg-butter'), n + ': master break waits for its facts'); await shut();
  for (const x of K.SUSPECTS) { await click(`[data-dock=${x.id}]`); await p.waitForTimeout(shots ? 950 : 60); await shot('5-' + x.id); for (const t of x.topics) { await click(`[data-topic=${t.id}]`); for (const r of ['blunt', 'def', 'prob']) await click(`[data-ask=${r}]`); } await shut(); }
  if (K.DEDUCE) { await click('[data-hud=casebook]'); await click('[data-tab=why]'); await shot('5-reason'); ok(await p.$eval('[data-reasoning]', e => { for (let b = e; b !== document.body; b = b.parentElement) if (b.scrollWidth > b.clientWidth + 1) return false; return true; }), n + ': reasoning fits the page'); const d0 = K.DEDUCE[0], bad = K.CLUES.filter(c => !d0.a.includes(c.id)).slice(0, 2);
    for (const c of bad) await click(`[data-proof=${d0.id}] [data-ev=${c.id}]`); await click(`[data-proof=${d0.id}] [data-prove]`); ok(await p.$(`[data-proof=${d0.id}] [role=status]`), n + ': a bad proof is refused');
    for (const d of K.DEDUCE) { for (const e of d.a) await click(`[data-proof=${d.id}] [data-ev=${e}]`); await click(`[data-proof=${d.id}] [data-prove]`); await p.waitForTimeout(60); ok(!await p.$(`[data-proof=${d.id}] [data-prove]`), n + ': proof ' + d.id); } await click('[data-cell]'); await shot('5-proved'); await wide('reasoning'); await shut(); }
  for (const x of [...K.SUSPECTS.filter(q => q !== master), master]) { await click(`[data-dock=${x.id}]`); await click('[data-mode=x]'); for (const br of [...x.breaks].sort((q, w) => !!q.master - !!w.master)) { await present(br); ok(await p.$('.burst'), `${n}: burst ${br.id}`); if (br.master) { await p.waitForTimeout(600); await shot('6-burst'); } await p.waitForTimeout(2000); } if (x === master) await shot('7-broken'); await shut(); }
  await click('[data-hud=casebook]'); await click('[data-tab=tl]'); await shot('8-timeline'); await click('[data-nudge]'); ok((await text()).includes(K.UI.solve), n + ': last nudge'); await shut();
  await click('[data-hud=accuse]'); for (const a of K.ACCUSE) await click(`[data-pick=${a.a}]`); await shot('9-accuse'); await click('[data-accuse]'); await p.waitForTimeout(400); ok((await text()).includes(K.CODA), n + ': solved'); await shot('10-debrief'); await wide('debrief'); if (K.METHOD) { await p.$eval('[data-method]', e => e.scrollIntoView()); await shot('10-method'); }
  for (let i = 0; i < 5; i++) { await click('[data-right]'); await click('[data-next]'); } ok((await text()).includes('5 out of 5'), n + ': quiz');
  ok(!errs.length, n + ' errors: ' + errs.join(' | ')); await b.close(); console.log(n, 'played through');
};
const SIZES = [['desktop', { width: 1360, height: 820 }, false], ['phone', { width: 390, height: 844 }, true]], only = process.argv[3];
await Promise.all([...(!only || only === 'codicil' ? SIZES.map(codicil) : []), ...CASES.filter(c => c.id !== 'codicil' && (!only || only === c.id)).flatMap(c => SIZES.map(through(c)))]);
srv.close();
