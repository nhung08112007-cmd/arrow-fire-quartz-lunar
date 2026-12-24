/* Chơi thử tự động ở khổ 390px. Chạy: python3 -m http.server 8765 & node tools/dao/test.js [thư mục ảnh] */
const { chromium } = require('playwright'), dir = process.argv[2];
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 } }), errs = [];
  p.setDefaultTimeout(5000);
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto('http://localhost:8765/dao/index.html'); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(500);
  const shot = async n => { await p.waitForTimeout(250); const o = await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]); console.log(n, o.join('x')); if (o[0] > 390) errs.push('tràn ngang ' + n); if (dir) await p.screenshot({ path: `${dir}/${n}.png` }); };
  const type = async k => { for (const c of k) await p.click(`[data-k="${c}"]`); };
  /* trả lời câu đang hiện; ok=false thì cố ý sai */
  const answer = ok => p.evaluate(ok => {
    const w = focus ? focus.w : null, bs = [...document.querySelectorAll('[data-n]:not([disabled])')]; if (document.querySelector('#ime')) {
      if (!ok) { document.querySelector('#giveup').click(); return; } const x = w || window.__w; for (const c of plain(x.py)) keyFn(c); [...document.querySelectorAll('#cand button')].find(b => b.textContent === x.w).click(); return;
    }
    const x = w || window.__w; const good = b => b.textContent === x.vi || b.textContent === x.w; bs.find(b => good(b) === ok).click();
  }, ok);
  const answer2 = () => p.evaluate(() => [...document.querySelectorAll('#cand button')].find(b => b.textContent === focus.w.w).click());
  await shot('0-intro'); await p.click('#ok'); await shot('1-chang'); await p.click('[data-c="0"]');
  for (let i = 0; i < 9 && await p.$('#sk'); i++) { await shot('1-truyen' + i); await p.click('#ok'); } await shot('1-truyen-cau'); await p.click('#ok'); await shot('1-map');
  await p.click('[data-s=do]'); await shot('2-do'); await p.click('#nx'); await shot('3-doan'); await type(await p.evaluate(() => plain(focus.w.py))); await shot('4-chon'); await answer2(); await p.waitForTimeout(500); await shot('5-hien'); await p.waitForTimeout(600); await shot('6-the'); await p.click('#ok'); await p.click('#bk');
  for (const k of ['viec', 'cam', 'cau', 'hon', 'do']) {
    await p.click(`[data-s=${k}]`); await shot('7-' + k); await p.click('#nx'); await shot('7-' + k + '-hoi'); if (await p.$('#teach')) { await p.click('#teach'); await p.click('#ok'); } await answer(true); await p.waitForTimeout(600); await shot('7-' + k + '-dung'); await p.waitForTimeout(500); await p.click('#ok');
    if (k === 'viec') { await p.click('#nx'); await p.click('#teach'); await p.click('#ok'); await answer(false); await p.waitForTimeout(1200); await p.click('#ok'); } await p.click('#bk');
  }
  /* đêm: gài biến theo dõi từ đang hỏi, tua nhanh giờ */
  await p.evaluate(() => { const o = ask; ask = (w, x) => { window.__w = w; return o(w, x); }; const m = askMean; askMean = w => { window.__w = w; return m(w); }; });
  const night = async (win, tag) => {
    await p.click('#go'); await shot(tag + '-luat'); await p.click('#ok'); let n = 0;
    for (; n < 220; n++) { await p.waitForTimeout(60); const s = await p.evaluate(() => ({ t: document.querySelector('#title').textContent, ok: !!document.querySelector('#ok'), q: !!document.querySelector('#ime, [data-n]:not([disabled])'), dis: !!document.querySelector('#dock button[disabled]') })); if (/Bình minh|Tìm thấy/.test(s.t)) break; if (n === 6) await shot(tag + '-giua'); if (s.ok) await p.click('#ok'); else if (s.q && !s.dis) await answer(/trốn/.test(s.t) || win); } await shot(tag + '-ket'); console.log(tag, n, await p.textContent('#dock .q')); await p.click('#ok');
  };
  await night(false, '8-thua'); await p.evaluate(() => { NIGHT = .05; }); await night(true, '9-thang');
  await p.click('#hBook'); await shot('a-so'); await p.click('#bk'); await p.evaluate(() => { S.star = 99; S.deco = []; save(); }); await p.click('[data-s=cam]'); await p.click('#shop'); for (let i = 0; i < 6; i++) await p.click('[data-d]:not([disabled])'); await shot('b-nha'); await p.click('#bk'); await p.click('#bk'); await p.click('#hSet'); await shot('c-caidat'); await p.click('#ld'); 
  const chk = await p.evaluate(() => ({ bad: WORDS.filter((w, i) => i % 60 === 0).filter(w => { const r = rivals(w); return new Set(r).size !== 4 || !r.includes(w.w); }).map(w => w.w), s: JSON.stringify(S).slice(0, 300) })); console.log(chk);
  await p.reload(); await p.waitForTimeout(300); console.log('sau khi tải lại:', await p.textContent('.day')); console.log('LỖI:', errs); await b.close(); process.exit(errs.length || chk.bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
