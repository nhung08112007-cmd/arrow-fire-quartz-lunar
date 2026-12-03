/* Ghép các tệp p*.js thành js/data/acad-thott.js và kiểm tra cấu trúc.  Chạy: node tools/thott/build.js */
const fs = require('fs'), path = require('path');
const dir = __dirname, PARTS = [];
fs.readdirSync(dir).filter(f => /^p\d+\.js$/.test(f)).sort().forEach(f => new Function('PARTS', fs.readFileSync(path.join(dir, f), 'utf8'))(PARTS));
const course = {
  format: 'chutchi-course@1', id: 'tho-tru-tinh', field: 'Văn học phương Đông', icon: '🌸', color: '#ffb8d8',
  title: 'Thơ trữ tình phương Đông',
  desc: 'Khoá ôn thi theo giáo trình “Thơ trữ tình phương Đông” — phần 1: Dẫn luận, Chương 1 Trung Quốc (Kinh Thi → thơ hiện đại) và Chương 2 Nhật Bản (Man’yōshū → haiku → thơ hiện đại). Các chương Hàn Quốc, Ấn Độ – Tây Á, Đông Nam Á sẽ bổ sung sau. Mỗi bài: mục tiêu, bài giảng, văn bản kèm lời bình, khái niệm, luyện đề trắc nghiệm, tự luận và bản “ý chính” để ôn trước kỳ thi.',
  intro: '<p>Khoá học đi theo đúng trình tự giáo trình: <b>Dẫn luận → Ch.1 Trung Quốc → Ch.2 Nhật Bản</b> (các chương sau đang soạn).</p><p><b>Cách học để thi:</b> (1) đọc <i>Bài giảng</i> và gạch ý; (2) đọc văn bản, tự phân tích rồi mới mở <i>Lời bình</i>; (3) tự định nghĩa từng <i>Khái niệm</i> rồi mới mở đáp án (khái niệm vào lịch ôn lặp lại); (4) làm <i>Luyện đề</i> trắc nghiệm, sai thì đọc lại giải thích; (5) viết <i>tự luận</i> theo khung a) b) c) d); (6) trước thi bấm <b>📌 Tóm tắt khoá</b> để xem toàn bộ “Ý chính” của các bài.</p>',
  parts: PARTS.map(p => ({ title: p.title, lessons: p.lessons.map(l => ({ kind: 'thi', ...l })) }))
};
let n = 0, bad = [], ids = new Set();
course.parts.forEach(p => p.lessons.forEach(l => {
  n++; if (ids.has(l.id)) bad.push('trùng id ' + l.id); ids.add(l.id);
  ['title', 'q', 'context', 'lecture', 'concepts', 'drills', 'socra', 'feynman', 'essay', 'exam'].forEach(k => { if (!l[k] || (Array.isArray(l[k]) && !l[k].length)) bad.push(l.id + ' thiếu ' + k); });
  (l.drills || []).forEach((d, i) => { if (d.a == null || !d.o || d.a >= d.o.length) bad.push(l.id + ' drill ' + i); });
  const cid = new Set((l.concepts || []).map(k => k.id)); (l.concepts || []).forEach(k => { if (ids.has('c:' + k.id)) bad.push('trùng khái niệm ' + k.id); ids.add('c:' + k.id); });
}));
fs.writeFileSync(path.join(dir, '..', '..', 'js', 'data', 'acad-thott.js'), '/* Học viện · Thơ trữ tình phương Đông — soạn theo giáo trình cùng tên. Tệp sinh bởi tools/thott/build.js; sửa ở tools/thott/p*.js. */\nconst ACAD_THOTT = ' + JSON.stringify(course, null, 1) + ';\n');
console.log('bài:', n, '/ lỗi:', bad.length ? bad : 'không');
