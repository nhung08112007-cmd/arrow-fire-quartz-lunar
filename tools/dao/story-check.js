/* Kiểm cốt truyện: nền có thật, số cảnh, và câu tiếng Trung chỉ dùng từ trong tầm cấp. Chạy: node tools/dao/story-check.js */
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '../../dao/'), STORY = require(D + 'story.js');
const { A, F } = new Function(fs.readFileSync(D + 'words1.js', 'utf8') + fs.readFileSync(D + 'words2.js', 'utf8') + ';return {A:[...W1,...W2],F:WF}')();
const L = {}; for (const a of A) L[a[0]] = Math.min(L[a[0]] || 9, a[3]); const BG = ['do', 'viec', 'cam', 'cau', 'hon', 'dem', 'suong'], WHO = ['ke', 'mam', 'bong', 'coc', 'khe', 'cu', 'suong']; let n = 0, bad = 0;
for (const l in STORY) for (const [i, s] of STORY[l].s.entries()) {
  n++; const err = []; if (!BG.includes(s[0])) err.push('nền ' + s[0]); s[2].forEach(x => WHO.includes(x[0]) || err.push('người ' + x[0])); if (s.length !== 7) err.push('thiếu mục');
  /* tách từ sao cho ít phần lạ và cấp thấp nhất */
  const t = s[3].replace(/[^\u4e00-\u9fff]/g, '|'), best = [[0, []]]; for (let j = 1; j <= t.length; j++) { best[j] = [best[j - 1][0] + (t[j - 1] === '|' ? 0 : 10), t[j - 1] === '|' ? best[j - 1][1] : [...best[j - 1][1], t[j - 1] + '?']]; for (let k = Math.max(0, j - 6); k < j; k++) { const w = t.slice(k, j), v = L[w]; if (v && best[k][0] + (v > l ? 5 : 1) < best[j][0]) best[j] = [best[k][0] + (v > l ? 5 : 1), [...best[k][1], v > l ? w + '(' + v + ')' : w]]; } }
  const odd = best[t.length][1].filter(w => /[?(]/.test(w)); if (odd.length) err.push('ngoài tầm: ' + odd.join(' ')); if (err.length) { bad++; console.log(l + '.' + (i + 1), s[3], '→', err.join('; ')); }
}
console.log(n, 'cảnh,', bad, 'cảnh cần xem');
