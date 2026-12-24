/* Quét mẫu các chặng ở mọi cấp: dữ liệu, phương án nhiễu, vẽ cảnh, tràn khung ở 390px. */
const { chromium } = require('playwright'), dir = process.argv[2];
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 } }), errs = []; p.setDefaultTimeout(6000); p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8765/dao/index.html'); console.log('mở trang', await p.evaluate(() => Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)), 'ms');
  await p.evaluate(() => { S.intro = true; LV.forEach(l => S.tale[l] = STORY[l].s.length); save(); map(); });
  console.log(await p.evaluate(() => { const o = {}; LV.forEach(l => { const m = {}; ROAD[l].forEach(ws => ['do', 'viec', 'cam', 'cau', 'hon'].forEach(k => { const n = ws.filter(w => w.kind === k).length; m[k] = m[k] ? [Math.min(m[k][0], n), Math.max(m[k][1], n)] : [n, n]; })); o[l] = ROAD[l].length + ' chặng ' + JSON.stringify(m); }); return o; }));
  console.log('dữ liệu lỗi:', await p.evaluate(() => WORDS.filter(w => !w.vi || !plain(w.py) || (w.s && !w.s.includes(w.w)) || new Set(WORDS.filter(x => x.w === w.w)).size > 1 && 0).map(w => w.w).slice(0, 20)));
  console.log('nhiễu lỗi:', await p.evaluate(() => WORDS.filter((w, i) => i % 40 === 7).filter(w => { const s = same(w, 3); return s.length < 3 || new Set([w, ...s].map(x => x.vi)).size < 4; }).length));
  let n = 0; for (const [l, c] of [[1, 0], [2, 3], [4, 10], [5, 20], [6, 30], [7, 60], [7, 130]]) for (const k of ['do', 'viec', 'cam', 'cau', 'hon']) {
    const has = await p.evaluate(([l, c, k]) => { S.lv = l; S.ch = c; S.sun = 20; site(k); const ws = at(k); if (!ws.length) return ''; const w = ws.reduce((a, b) => b.w.length + b.vi.length / 20 > a.w.length + a.vi.length / 20 ? b : a); window.__w = w; meet(w, k); return w.w; }, [l, c, k]); if (!has) { console.log('trống', l, c, k); continue; }
    await p.waitForTimeout(120); await p.evaluate(() => { for (const x of plain(__w.py)) keyFn(x); }); let o = await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight, [...document.querySelectorAll('#cand button')].some(b => b.scrollWidth > b.clientWidth + 2)]); if (o[0] > 390 || o[2]) errs.push('tràn ' + has); if (dir) await p.screenshot({ path: `${dir}/q-${l}-${k}.png` });
    await p.evaluate(() => [...document.querySelectorAll('#cand button')].find(b => b.textContent === __w.w).click()); await p.waitForTimeout(300); if (dir) await p.screenshot({ path: `${dir}/r-${l}-${k}.png` }); await p.click('#ok'); n++;
  }
  await p.evaluate(() => { WORDS.slice(0, 6000).forEach(w => S.words[w.id] = { lv: 1 + w.i % 4, due: 0, iv: 1, bad: w.i % 3 }); S.lv = 1; S.ch = 2; }); console.log('lưu 6000 từ', await p.evaluate(() => { const t = performance.now(); save(); map(); return Math.round(performance.now() - t) + 'ms ' + localStorage.getItem(KEY).length / 1024 + 'KB'; }));
  await p.waitForTimeout(200); if (dir) { await p.screenshot({ path: dir + '/s-map.png' }); await p.evaluate(() => { S.sun = 5; site('hon'); }); await p.waitForTimeout(200); await p.screenshot({ path: dir + '/s-hon.png' }); await p.evaluate(() => site('do')); await p.waitForTimeout(200); await p.screenshot({ path: dir + '/s-do.png' }); await p.evaluate(() => road(7)); await p.waitForTimeout(200); await p.screenshot({ path: dir + '/s-road.png' }); }
  console.log('đã hỏi', n, 'LỖI:', errs); await b.close(); process.exit(errs.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
