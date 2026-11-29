// Đi qua mọi bước của các bài có nội dung, khổ điện thoại; báo lỗi trang và tràn ngang
const { chromium } = require('playwright'); const fs = require('fs');
const DATA = JSON.parse(fs.readFileSync(__dirname + '/out/xhsk3.json', 'utf8'));
(async () => {
  const b = await chromium.launch(); const errs = [];
  const p = await (await b.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 860 } })).newPage(); p.setDefaultTimeout(8000);
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/*', r => r.request().url().startsWith('http://localhost') ? r.continue() : r.abort());
  await p.addInitScript(() => sessionStorage.setItem('ct_in', '1'));
  await p.goto('http://localhost:8765/#/ngoai-ngu/giao-trinh'); await p.waitForTimeout(700);
  await p.evaluate(d => TB.importData(d), DATA); await p.waitForTimeout(400);
  for (const L of DATA.lessons.filter(l => l.texts)) {
    await p.goto('http://localhost:8765/#/ngoai-ngu/giao-trinh/xhsk3/' + L.n); await p.waitForTimeout(400);
    const steps = await p.$$eval('.ac-steps small', x => x.map(e => e.textContent)); const out = [];
    for (let i = 0; i < steps.length; i++) {
      await p.click('.ac-steps button >> nth=' + i); await p.waitForTimeout(200);
      if (await p.$('#tbOpen')) await p.click('#tbOpen');
      const sw = await p.evaluate(() => document.documentElement.scrollWidth);
      out.push(`${steps[i]}:${(await p.textContent('#acBody')).length}${sw > 392 ? ' TRÀN ' + sw : ''}`);
    }
    console.log('Bài', L.n, out.join(' | '));
  }
  console.log(errs.join('\n') || 'NO PAGE ERRORS'); await b.close();
})();
