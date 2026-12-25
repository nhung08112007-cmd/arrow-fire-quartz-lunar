/* Đóng gói sách riêng thành tệp .gautruc cho panda/goi.js. KHÔNG đưa tệp ra lên repo.
   node pack-books.js <thư mục bản riêng có data/x*.js và sach/> <thư mục ra> */
const fs = require('fs'), path = require('path'), [, , P, OUT] = process.argv, MAX = 29e6;
global.window = {}; for (const f of fs.readdirSync(P + '/data').filter(f => /^x.*\.js$/.test(f))) (0, eval)(fs.readFileSync(`${P}/data/${f}`, 'utf8'));
const xbs = window.BOOKS.find(b => b.id === 'xbs'), used = new Set(); fs.mkdirSync(OUT, { recursive: true });
const load = f => f.endsWith('.json') ? Object.entries(JSON.parse(fs.readFileSync(`${P}/${f}`))).map(([k, v]) => [f.replace(/\.json$/, '/') + k, Buffer.from(v, 'base64')]) : [[f, fs.readFileSync(`${P}/${f}`)]];
for (const b of window.BOOKS.filter(b => b !== xbs)) {
  const k = b.id.replace('xhsk', ''), all = [...new Set(JSON.stringify(b).match(/sach\/[\w-]+\.(json|mp3)/g))].sort(), lv = b.lessons[0].level;
  const add = xbs && k !== '4b' ? xbs.lessons.filter(l => l.level === lv) : []; add.forEach(l => used.add(l.id));
  const books = [b, ...(add.length ? [{ id: 'xbs-' + lv, title: xbs.title, lessons: add }] : [])];
  for (const w of [0, 1]) {
    const les = {}; all.filter(f => /\/w/.test(f) == w).forEach(f => (les[f.match(/-(\d+)/)[1]] ||= []).push(...load(f))); const parts = []; let n = 0;
    for (const [no, a] of Object.entries(les).sort((x, y) => x[0] - y[0])) { const z = a.reduce((s, x) => s + x[1].length, 0); if (!parts.length || n + z > MAX) { parts.push({ a: [], no: [] }); n = 0; } parts.at(-1).a.push(...a); parts.at(-1).no.push(+no); n += z; }
    parts.forEach((p, i) => {
      const h = Buffer.from(JSON.stringify({ id: `${k}${w ? 'w' : ''}${parts.length > 1 ? i + 1 : ''}`, title: b.title, sub: (w ? 'sách bài tập' : 'giáo trình') + (parts.length > 1 ? ` bài ${p.no[0]}–${p.no.at(-1)}` : ''), books, files: p.a.map(x => [x[0], x[1].length]) })), l = Buffer.alloc(4); l.writeUInt32LE(h.length);
      const out = `hsk${k}-${w ? 'bai-tap' : 'giao-trinh'}${parts.length > 1 ? '-' + (i + 1) : ''}.gautruc`; fs.writeFileSync(path.join(OUT, out), Buffer.concat([Buffer.from('GTP1'), l, h, ...p.a.map(x => x[1])])); console.log(out, p.no.join(','));
    });
  }
}
if (xbs) { const m = xbs.lessons.filter(l => !used.has(l.id)); if (m.length) console.log('CÒN SÓT', m.map(l => l.id)); }
