/* Thẻ từ HSK 5–9 cho gói "HSK 3.0" của khu Ngoại ngữ → js/data/hsk59.js (không sửa tay tệp này).
   Chạy sau build-words.js: node tools/dao/build-cards.js <thư mục gói npm>. Nghĩa, câu, bản dịch lấy từ dao/words1.js, words2.js.
   KHÔNG đổi SIZE hay thứ tự: mã thẻ là pk-hsk3-<bài>-<số thứ tự>, đổi là lệch tiến độ học của người đã nạp. */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '../..'), SRC = process.argv[2]; if (!SRC) throw 'Thiếu thư mục gói npm';
const js = f => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8')), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const { A, F } = new Function(read('dao/words1.js') + read('dao/words2.js') + ';return {A:[...W1,...W2],F:WF}')();
const by = new Map(A.map(a => { const o = {}; F.forEach((f, i) => o[f] = a[i] || ''); return [o.id || o.w, o]; }));
const bare = p => p.toLowerCase().normalize('NFD').replace(/u[\u0300-\u036f]*\u0308[\u0300-\u036f]*/g, 'v').replace(/u:/g, 'v').replace(/[^a-z]/g, '');
const EN = {}; for (const e of Object.values(js('cedj/package/cedict.json'))) (EN[e.simplified] = EN[e.simplified] || []).push(e);
const BAD = /^(CL:|(old |Taiwan )?variant|see |also |surname |abbr|used in |\(old\)|erhua|Taiwan pr|[A-Z][a-z]+ (county|city|district))/i;
const en = (w, py) => { const l = EN[w] || EN[w.replace(/儿$/, '')] || [], hit = l.filter(e => bare([].concat(e.pinyin).join('')) === bare(py)); let o = ''; for (let d of (hit.length ? hit : l).flatMap(e => [].concat(e.english))) { d = d.replace(/\[[^\]]*\]/g, '').replace(/[\u4e00-\u9fff|]+/g, '').replace(/\s*\((idiom|bound form)\)/g, '').replace(/\s+/g, ' ').trim(); if (!d || BAD.test(d)) continue; if (o && (o + '; ' + d).length > 60) break; o += (o ? '; ' : '') + d; } return o; };
const P = { 名: 0, 动: 1, 形: 2, 副: 3, 代: 4, 数: 5, 量: 6, 数量: 5, 连: 7, 介: 8, 助: 9, 叹: 10, 拟声: 11, 后缀: 9 }, VN = { 名: 'danh từ', 动: 'động từ', 形: 'tính từ', 副: 'phó từ', 代: 'đại từ', 数: 'số từ', 量: 'lượng từ', 数量: 'số lượng từ', 连: 'liên từ', 介: 'giới từ', 助: 'trợ từ', 叹: 'thán từ', 拟声: 'từ tượng thanh', 后缀: 'hậu tố' };
const n = {}, lv = { 5: [], 6: [], 7: [] };
for (const [, l, w, , pos] of js('hsk3.1-syllabus/package/vocabulary.json').flatMap(e => typeof e[0] === 'number' ? [e] : [e[0]])) {
  n[w] = (n[w] || 0) + 1; const L = Math.min(7, parseInt(l)); if (L < 5) continue;
  const o = by.get(n[w] > 1 ? w + n[w] : w); if (!o || +o.hsk !== L) throw 'Không khớp: ' + w + ' ' + l;
  const use = [pos.length > 1 ? 'Vừa là ' + pos.map(p => VN[p] || p).join(', ') + '.' : pos[0] && P[pos[0]] >= 5 ? VN[pos[0]][0].toUpperCase() + VN[pos[0]].slice(1) + '.' : '', o.tip].filter(Boolean).join(' ');
  lv[L].push([w, o.py, pos.length ? P[pos[0]] : 12, o.vi, en(w, o.py), o.hv, o.s, o.t, use]);
}
const SIZE = { 5: 400, 6: 450, 7: 400 }, letter = r => bare(r[1])[0].toUpperCase(), units = [];
for (const L of [5, 6, 7]) for (let i = 0; i < lv[L].length; i += SIZE[L]) { const c = lv[L].slice(i, i + SIZE[L]), k = i / SIZE[L] + 1; units.push([`HSK ${L === 7 ? '7–9' : L} · Phần ${k} · ${c.length} từ`, `Vần ${letter(c[0])}–${letter(c[c.length - 1])}: ${c[0][0]} … ${c[c.length - 1][0]}`, c]); }
fs.writeFileSync(path.join(ROOT, 'js/data/hsk59.js'), `/* Từ vựng HSK 3.0 cấp 5–9: sinh bằng tools/dao/build-cards.js. Nguồn: dao/NGUON.md. Chia sẻ theo CC BY-SA 4.0. */
const HSK59_UNITS = (() => {
const T = [['noun','Danh từ'],['verb','Động từ'],['adjective','Tính từ'],['adverb','Phó từ'],['pronoun','Đại từ'],['other','Số từ & lượng từ'],['counter','Số từ & lượng từ'],['conjunction','Hư từ'],['preposition','Hư từ'],['particle','Hư từ'],['interjection','Hư từ'],['other','Từ khác'],['phrase','Thành ngữ & cụm từ']];
return [
${units.map(([t, s, c]) => `[${JSON.stringify(t)},${JSON.stringify(s)},[\n${c.map(r => JSON.stringify(r)).join(',\n')}\n]]`).join(',\n')}
].map(([title, sub, c]) => ({ title, sub, off: true, grammar: [], cards: c.map(([word, ipa, p, meaning, def, hv, s, t, use]) => ({ word, ipa, pos: T[p][0], meaning, def, usage: 'Hán Việt: ' + hv + (use ? ' · ' + use : ''), examples: [{ s, t }], syn: '', ant: '', coll: '', family: '', note: '', part: T[p][1] })) }));
})();
`);
console.log(units.map(u => u[0] + ' | ' + u[1]).join('\n'), '\nthiếu nghĩa Anh', Object.values(lv).flat().filter(r => !r[4]).length);
