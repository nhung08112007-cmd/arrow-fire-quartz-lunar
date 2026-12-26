/* Icon app: vẽ SVG rồi xuất PNG vào icons/. Chạy: node tools/icon/build.js (cần playwright)
   Đổi hình thì tăng ?v= của icon trong manifest.webmanifest và index.html để máy tải lại. */
const fs = require('fs'), path = require('path'), out = path.join(__dirname, '../../icons');
const K = '#2a2346', st = w => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const EGG = 'M256 92 C344 92 420 206 420 306 C420 402 348 462 256 462 C164 462 92 402 92 306 C92 206 168 92 256 92Z';
/* mép vỏ vỡ quanh màn hình */
const pts = []; const N = 14; for (let i = 0; i < N * 2; i++) { const a = i / (N * 2) * Math.PI * 2 - Math.PI / 2, q = i % 2 ? 1 : 1.2, sx = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** .62, sy = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** .62; pts.push(`${(256 + sx * 112 * q).toFixed(1)} ${(284 + sy * 84 * q).toFixed(1)}`); }
const egg = `<circle cx="256" cy="72" r="25" fill="none" ${st(32)}/><circle cx="256" cy="72" r="25" fill="none" stroke="#ffe26b" stroke-width="12"/>
  <path d="${EGG}" fill="#93d6f6" ${st(17)}/>
  <path d="M411 262 C418 390 330 440 210 430 C172 427 146 412 128 396 C160 440 206 454 256 454 C344 454 412 398 412 306 C412 291 412 276 411 262Z" fill="#69b7e2"/>
  <path d="M150 196 Q172 150 206 128" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/>
  <path d="M${pts.join('L')}Z" fill="#ffe26b" ${st(12)}/>
  <rect x="164" y="218" width="184" height="132" rx="26" fill="#fffdf4" ${st(12)}/>
  <circle cx="216" cy="274" r="13" fill="${K}"/><circle cx="296" cy="274" r="13" fill="${K}"/>
  <path d="M236 292 Q246 310 256 294 Q266 310 276 292" fill="none" ${st(9)}/>
  <ellipse cx="192" cy="304" rx="15" ry="10" fill="#ff9fd0"/><ellipse cx="320" cy="304" rx="15" ry="10" fill="#ff9fd0"/>
  ${[[196, '#fff6c9'], [256, '#ff9fd0'], [316, '#fff6c9']].map(([x, f], i) => `<circle cx="${x}" cy="${i === 1 ? 420 : 411}" r="16" fill="${f}" ${st(9)}/>`).join('')}`;
const svg = (k, r = 0) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${r}" fill="#ff9fd0"/><g transform="translate(256 256) scale(${k}) translate(-256 -256)">${egg}</g></svg>`;
fs.writeFileSync(path.join(out, 'icon.svg'), svg(1.08, 112));
(async () => {
  const b = await require('playwright').chromium.launch(), p = await b.newPage();
  for (const [f, n, k] of [['icon-512', 512, 1.08], ['icon-192', 192, 1.08], ['apple-touch-icon', 180, 1.04], ['icon-maskable-512', 512, .9]]) {
    await p.setViewportSize({ width: n, height: n }); await p.setContent(`<style>body{margin:0}svg{display:block;width:${n}px}</style>${svg(k)}`); await p.screenshot({ path: path.join(out, f + '.png') });
  }
  await b.close();
})();
