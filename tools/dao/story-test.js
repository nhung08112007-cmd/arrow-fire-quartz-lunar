/* Chạy hết các cảnh truyện ở 390x844 và 375x667, kiểm tràn khung và việc mở cảnh. node tools/dao/story-test.js [thư mục ảnh] */
const { chromium } = require('playwright'), dir = process.argv[2];
(async () => {
  const b = await chromium.launch(), errs = [];
  await Promise.all([[390, 844], [375, 667]].map(async ([width, height]) => {
    const p = await b.newPage({ viewport: { width, height } }); p.setDefaultTimeout(6000); p.on('pageerror', e => errs.push(e.message)); await p.goto('http://localhost:8765/dao/index.html');
    const o = await p.evaluate(async () => { const tall = [], d = document.documentElement; let n = 0; S.intro = true;
      for (const l of LV) for (let i = 0; i < STORY[l].s.length; i++) { let end = false; tell(l, i).then(() => end = true); for (let g = 0; g < 12 && !end; g++) { await wait(0); if (d.scrollHeight > innerHeight + 2 || d.scrollWidth > innerWidth) tall.push([l, i + 1, g, d.scrollWidth, d.scrollHeight].join('.')); document.querySelector('#ok').click(); await wait(0); } if (!end) tall.push('kẹt ' + l + '.' + i); n++; } return { n, tall }; });
    console.log(width, 'cảnh', o.n, 'cao hơn màn:', o.tall.length, o.tall.slice(0, 12).join(' ')); if (o.tall.some(x => /kẹt/.test(x))) errs.push('kẹt');
    if (width === 390) {
      /* bản lưu cũ chưa có tale; mở cảnh theo chặng */
      console.log(await p.evaluate(async () => { const old = { ...fresh(), intro: true, lv: 5 }; delete old.tale; S = adopt(old); map(); const r = []; const run = () => { let g = 0; const t = []; while (document.querySelector('#sk') && g++ < 9) { t.push(document.querySelector('#title').textContent); document.querySelector('#sk').click(); return t[0]; } };
        const play = async () => { const seen = []; for (let g = 0; g < 200; g++) { await wait(0); if (!busy) break; const t = document.querySelector('#title').textContent; if (seen.at(-1) !== t) seen.push(t); (document.querySelector('#sk') || document.querySelector('#ok')).click(); } return seen; };
        r.push(['mới tới', await play(), S.tale[5]]); for (const n of [3, 4, 20, 40]) { ROAD[5].slice(0, n).flat().forEach(w => S.words[w.id] = { lv: 3, due: 0, iv: 1, bad: 0 }); map(); r.push([n + ' chặng', (await play()).length, S.tale[5]]); } const c = adopt(JSON.parse(JSON.stringify(S))); r.push(['lưu lại', c.tale[5]]); return JSON.stringify(r); }));
      const snap = async n => { await p.waitForTimeout(450); if (dir) await p.screenshot({ path: `${dir}/${n}.png` }); };
      for (const [l, i, g] of [[5, 0, 1], [3, 1, 1], [6, 9, 1], [7, 25, 9], [4, 7, 2], [7, 28, 2]]) { await p.evaluate(([l, i]) => { tell(l, i); }, [l, i]); for (let k = 0; k < g; k++) if (await p.$('#sk')) await p.click('#ok'); await snap(`t-${l}-${i}`); while (await p.$('#sk')) await p.click('#ok'); await p.click('#ok'); }
      for (const l of [2, 4, 5, 6, 7]) { await p.evaluate(l => { S.tale[l] = STORY[l].s.length; S.lv = l; S.ch = 0; map(); }, l); await snap('m-' + l); } await p.evaluate(() => tales(7)); await snap('t-list');
    }
  })); console.log('LỖI:', errs); await b.close(); process.exit(errs.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
