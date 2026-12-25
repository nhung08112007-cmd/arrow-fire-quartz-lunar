/* Ghép bìa ba game từ chính hàm vẽ của game → img/games/*.png (960×552).
   Chạy khi hình trong game đổi: python3 -m http.server 8765 ở gốc repo, rồi node tools/covers/build.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '../../img/games'), BASE = 'http://localhost:8765/';

const thu = async () => {
  await document.fonts.load('12px Fusion', '慢慢来信'); delete memo.logo;
  const o = mk(320, 184), x = o.getContext('2d');
  x.drawImage(scenery('title', 420, 238), -14, -46);           // bưu cục lệch phải, chừa trời cho tên game
  const put = (k, m, cx, y) => { x.fillStyle = 'rgba(28,31,94,.28)'; x.fillRect(cx - 30, y - 3, 60, 4); x.fillRect(cx - 25, y + 1, 50, 2); x.drawImage(full(k, m), cx - 65, y - 170); };
  put('hei', 'happy', 266, 180); put('xin', 'happy', 118, 182);
  x.drawImage(logo(), -4, -2);
  return [o.toDataURL(), 3];
};
const dao = () => {
  const o = mkc(240, 138), x = o.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(bg('dem'), 0, -6); x.drawImage(bg('dem'), 0, 118, 240, 80, 0, 58, 240, 80);   // trời có trăng + đồi cỏ, bỏ bớt khoảng giữa
  const put = (c, cx, cy, s = 1) => x.drawImage(c, Math.round(cx - c.width * s / 2), Math.round(cy - c.height * s / 2), c.width * s, c.height * s);
  const g = pen(x);
  put(fogSp(0), 34, 66); put(fogSp(1), 208, 84); put(fogSp(0), 80, 32);
  g.E('#2f5a72', 120, 129, 34, 5);
  put(mam('happy', 0, 1), 120, 86, 2);
  return [o.toDataURL(), 4];
};
const kotoba = async () => {
  await document.fonts.load('40px DotGothic16', '言葉の町');
  const o = document.createElement('canvas'); o.width = 320; o.height = 184; const x = o.getContext('2d'); x.imageSmoothingEnabled = false;
  BG.bus(x); const { R } = tools(x);
  /* phố xa sau đường ray: mái nhà tối, cửa sổ sáng */
  [[96, 30, 26], [128, 22, 38], [152, 34, 22], [204, 26, 34], [232, 36, 24], [270, 24, 42], [296, 30, 28]].forEach(([a, w, h], i) => { R('d', a, 130 - h, w, h); R('d', a + 3, 127 - h, w - 6, 3); for (let r = 0; r < Math.floor(h / 10); r++) for (let c = 0; c < Math.floor(w / 9); c++) if ((r * 3 + c * 5 + i) % 3) R('y', a + 4 + c * 9, 134 - h + r * 10, 4, 5); });
  R('s', 0, 130, 320, 2);
  const put = (id, cx, y, s) => { const c = sprCanvas(id); x.drawImage(c, Math.round(cx - c.width * s / 2), y - c.height * s, c.width * s, c.height * s); };
  x.fillStyle = '#c9dcff'; for (let i = 0; i < 90; i++) x.fillRect((i * 71) % 320, (i * 137) % 180, 1, 5);
  put('npc_me', 104, 174, 4); put('koto', 168, 170, 5); put('npc_hana', 236, 174, 4); put('neko', 292, 176, 2);
  /* tên game: chữ điểm ảnh, bóng hồng như màn mở đầu */
  const t = document.createElement('canvas'); t.width = 140; t.height = 40; const g = t.getContext('2d', { willReadFrequently: true }); g.font = '32px DotGothic16'; g.textBaseline = 'top'; g.fillText('言葉の町', 2, 2);
  const d = g.getImageData(0, 0, 140, 40).data, on = []; for (let j = 0; j < 40; j++) for (let i = 0; i < 140; i++) if (d[(j * 140 + i) * 4 + 3] > 110) on.push([i, j]);
  for (const [c, a, b, p] of [['#1c1560', 0, 0, 2], ['#1c1560', 2, 2, 2], ['#ff3ea5', 2, 2, 0], ['#ffffff', 0, 0, 0]]) { x.fillStyle = c; on.forEach(([i, j]) => x.fillRect(104 + i + a - p, 14 + j + b - p, 1 + p * 2, 1 + p * 2)); }
  return [o.toDataURL(), 3];
};

(async () => {
  const b = await chromium.launch(), c = await b.newContext({ serviceWorkers: 'block', ignoreHTTPSErrors: true }); fs.mkdirSync(OUT, { recursive: true });
  await Promise.all([['thu', 'thu/index.html', thu], ['dao', 'dao/index.html', dao], ['kotoba', 'kotoba/index.html', kotoba]].map(async ([n, u, f]) => {
    const p = await c.newPage(); p.on('pageerror', e => console.log(n, e.message)); await p.goto(BASE + u); await p.waitForTimeout(800);
    const [src, z] = await p.evaluate(f);
    const big = await p.evaluate(async ([s, z]) => { const i = new Image(); i.src = s; await i.decode(); const o = document.createElement('canvas'); o.width = i.width * z; o.height = i.height * z; const x = o.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(i, 0, 0, o.width, o.height); return o.toDataURL(); }, [src, z]);
    fs.writeFileSync(path.join(OUT, n + '.png'), Buffer.from(big.split(',')[1], 'base64')); console.log(n, fs.statSync(path.join(OUT, n + '.png')).size);
  }));
  await b.close();
})();
