/* Sinh panda/hanzi.js (bộ thủ, cấu tạo) và panda/strokes.js (đường bút) cho mọi chữ trong HSK 3.0 cấp 1–9.
   node tools/panda/build-hanzi.js <thư mục chứa dictionary.txt, graphics.txt của skishore/makemeahanzi> */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '../..'), src = process.argv[2];
const c = vm.createContext({});
const get = (f, v) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8') + `;${v}`, c);
const P = get('js/data/hsk3.js', 'HSK3_PACK'), U = get('js/data/hsk59.js', 'HSK59_UNITS');
const words = [...P.units.flatMap(u => u.cards.map(w => w.word)), ...U.flatMap(u => u.cards.map(w => w.word))];
const set = new Set(words.join('').match(/\p{Script=Han}/gu));
const seed = path.join(root, 'panda/data.js'); if (fs.existsSync(seed)) (fs.readFileSync(seed, 'utf8').match(/\p{Script=Han}/gu) || []).forEach(x => set.add(x));
const D = {}, T = {};
for (const l of fs.readFileSync(path.join(src, 'dictionary.txt'), 'utf8').split('\n')) {
  if (!l) continue; const d = JSON.parse(l); if (!set.has(d.character)) continue;
  const e = d.etymology || {}, dec = d.decomposition.replace(/？/g, '');
  D[d.character] = [d.radical, dec.length > 1 ? dec : '', { pictophonetic: 'p', ideographic: 'i', pictographic: 'g' }[e.type] || '', e.semantic || '', e.phonetic || ''].join('|').replace(/\|+$/, '');
}
const rdp = (p, eps) => { if (p.length < 3) return p; const [a, b] = [p[0], p[p.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let m = 0, k = 0; for (let i = 1; i < p.length - 1; i++) { const d = Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / L; if (d > m) { m = d; k = i; } } return m > eps ? [...rdp(p.slice(0, k + 1), eps).slice(0, -1), ...rdp(p.slice(k), eps)] : [a, b]; };
for (const l of fs.readFileSync(path.join(src, 'graphics.txt'), 'utf8').split('\n')) {
  if (!l) continue; const g = JSON.parse(l); if (!set.has(g.character)) continue;
  /* khung 1024, trục y ngược → lưới 0–99 */
  T[g.character] = g.medians.map(m => rdp(m, 9).map(([x, y]) => [x, 900 - y].map(v => String(Math.max(0, Math.min(99, Math.round(v / 10.24)))).padStart(2, '0')).join('')).join('')).join(' ');
}
const note = '/* Sinh bằng tools/panda/build-hanzi.js từ Make Me a Hanzi (skishore/makemeahanzi; dữ liệu nét: Arphic Public License). Không sửa tay. */\n';
fs.writeFileSync(path.join(root, 'panda/hanzi.js'), note + 'window.HANZI=' + JSON.stringify(D) + ';\n');
fs.writeFileSync(path.join(root, 'panda/strokes.js'), note + 'window.STROKES=' + JSON.stringify(T) + ';\n');
console.log(set.size, 'chữ', Object.keys(D).length, Object.keys(T).length, [...set].filter(x => !T[x]).join(''));
