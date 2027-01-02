/* Icon app: vẽ bằng nét sáp trên canvas (sap.js, trung.js) rồi xuất PNG vào icons/. Chạy: node tools/icon/build.js (cần playwright)
   Đổi hình thì tăng ?v= của icon trong manifest.webmanifest, index.html và sw.js để máy tải lại. */
const fs = require('fs'), path = require('path'), out = path.join(__dirname, '../../icons');
(async () => {
  const b = await require('playwright').chromium.launch(), p = await b.newPage();
  await p.setContent('<body></body>'); for (const f of ['sap.js', 'trung.js']) await p.addScriptTag({ path: path.join(__dirname, f) });
  /* [tên, cỡ, cỡ trứng]: bản maskable chừa mép vì Android cắt tròn */
  for (const [f, n, z] of [['icon-512', 512, 1.02], ['icon-192', 192, 1.02], ['apple-touch-icon', 180, 1.02], ['icon-maskable-512', 512, .84]]) {
    const u = await p.evaluate(([n, z]) => {
      const nen = Sap(1024, 77), tr = Sap(1024, 77); veNen(nen); veTrung(tr);
      let c = document.createElement('canvas'); c.width = c.height = 1024; let g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
      g.drawImage(nen.out, 0, 0); const w = 1024 * z; g.drawImage(tr.out, 512 - w / 2, 512 - w * (252 / 512), w, w);
      for (let s = 512; s >= n; s = s > n && s / 2 < n ? n : s / 2) { const d = document.createElement('canvas'); d.width = d.height = s; const h = d.getContext('2d'); h.imageSmoothingQuality = 'high'; h.drawImage(c, 0, 0, s, s); c = d; if (s === n) break; }
      return c.toDataURL();
    }, [n, z]);
    fs.writeFileSync(path.join(out, f + '.png'), Buffer.from(u.split(',')[1], 'base64'));
  }
  await b.close();
})();
