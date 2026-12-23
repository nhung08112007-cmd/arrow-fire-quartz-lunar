/* Kiểm tra nội dung phim: node check.js (chạy sau node build.js) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const rd = f => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8'), bad = [];
const js = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
try { new vm.Script(js); } catch (e) { bad.push('Lỗi cú pháp: ' + e.message); }
/* chỉ chạy phần dữ liệu, thay các hàm vẽ bằng Proxy rỗng */
const ctx = { console, Math, Object, Array, String, JSON }; vm.createContext(ctx);
const run = src => vm.runInContext(src, ctx);
run('var PAL=Array(9).fill("#000"),BOX={x:345,y:90,w:910,h:600};');
for (const f of ['c1.js', 'c2.js', 'c3.js', 'exam.js', 'phim0.js', 'phim1.js', 'phim2.js', 'phim3.js']) try { run(rd(f)); } catch (e) { bad.push(f + ': ' + e.message); }
const C = bad.length ? [] : run('CHAPTERS'); let beats = 0, qs = 0;
C.forEach((c, ci) => c.scenes.forEach((s, si) => {
  const id = `${ci + 1}.${si + 1}`; beats += s.subs.length;
  s.subs.forEach((t, i) => { const n = t.replace(/\{\{|\}\}/g, '').length; if (n > 330) bad.push(`${id} câu ${i + 1} dài ${n} ký tự`); if ((t.match(/\{\{/g) || []).length !== (t.match(/\}\}/g) || []).length) bad.push(`${id} câu ${i + 1} lệch ngoặc`); });
  if (!s.quiz || !s.quiz.length) bad.push(id + ' thiếu trắc nghiệm');
  (s.quiz || []).forEach((q, i) => { qs++; if (!q || !q.q || !q.why || !q.a || q.a.length !== 4 || new Set(q.a).size !== 4) { bad.push(`${id} câu hỏi ${i + 1} sai dạng`); return; } const L = q.a.map(x => x.length); if (L[0] > 1.6 * Math.max(...L.slice(1)) && L[0] > 40) bad.push(`${id} câu hỏi ${i + 1}: đáp án đúng dài hơn hẳn`); });
}));
if (/\b(alert|confirm|prompt)\(/.test(js)) bad.push('Còn dùng hộp thoại trình duyệt');
if (/(src|href)="https?:/.test(html)) bad.push('Còn tải tài nguyên ngoài');
console.log(`${C.map(c => c.scenes.length).join(' + ')} cảnh, ${beats} câu thuyết minh, ${qs} câu hỏi cuối cảnh`);
bad.forEach(b => console.log(' -', b)); console.log(bad.length ? bad.length + ' vấn đề' : 'Đạt'); process.exit(bad.length ? 1 : 0);
