/* Toasty — trang #exam: hai đề tự soạn (exams.js) + kệ đề miễn phí chính thức + sổ điểm. Bản ghi: TS:mock { log: [{ n, k, s, ts }] } */
(() => {
'use strict';
const { $, $$, esc, app, S, toast, Rec, PAGES } = Toasty;
/* mốc điểm thô gần đúng do IELTS công bố: chỉ có band 5, 6, 7, 8 */
const band = (n, k) => n >= 35 ? 'khoảng band 8 trở lên' : n >= 30 ? 'khoảng band 7' : n >= 23 ? 'khoảng band 6' : n >= (k === 'l' ? 16 : 15) ? 'khoảng band 5' : 'dưới band 5';
const LINKS = [
  ['British Council, đề Academic', 'https://takeielts.britishcouncil.org/en-gb/prepare/ielts-free-practice-mock-tests/academic', 'Đề đủ bốn kỹ năng, có đáp án.'],
  ['British Council, riêng Listening', 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-listening-practice-tests', 'Có audio thật và lời thoại.'],
  ['British Council, làm quen thi máy', 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ielts-familiarisation-test', 'Giao diện giống thi máy, chấm Listening và Reading miễn phí.'],
  ['IDP IELTS', 'https://ielts.idp.com/nepal/prepare/ielts-academic-practice-test', 'Đề Academic của đơn vị đồng tổ chức kỳ thi, kèm audio và đáp án.'],
  ['VOA Learning English', 'https://learningenglish.voanews.com', 'Tin và chuyện đọc chậm, hợp để luyện tai trước khi vào đề.']
];
PAGES.exam = () => {
  const r = Rec.get('TS:mock', { kind: 'tsmock', log: [] }); r.log = Array.isArray(r.log) ? r.log : [];
  const got = x => S.best[x.id] == null ? null : Math.round(S.best[x.id] / 100 * x.qs.length);
  const half = (set, k) => { const xs = (k === 'l' ? LISTENING : READING).filter(x => x.set === set), g = xs.map(got), all = g.every(x => x != null), sum = g.reduce((a, b) => a + (b || 0), 0), p = k === 'l' ? 'listening' : 'reading';
    return `<h3 style="margin-top:18px">${k === 'l' ? 'Listening, 40 questions' : 'Reading, 40 questions'}</h3>${xs.map((x, i) => `<a class="trow" href="#${p}-${x.id}"><span><b>${esc(x.title)}</b><small>${k === 'l' ? 'Part' : 'Passage'} ${x.no}${x.band ? `, ${x.band}` : ''}</small></span><em>${g[i] == null ? 'not yet' : `${g[i]}/${x.qs.length}`}</em></a>`).join('')}<p class="tsum">${all ? `<b>${sum}/40</b>, ${band(sum, k)}` : `Làm đủ ${xs.length} phần để xem điểm trên 40.`}</p>`; };
  app.innerHTML = `<section class="lead" style="--c:#F6CFA6"><div class="wrap"><div class="lead-t"><h1>Full tests</h1><p>Đề đủ độ dài thật, cộng một kệ đề miễn phí từ chính các đơn vị tổ chức thi.</p><span class="bub">one pot at a time~</span></div><div class="lead-a">${cat({ prop: 'book', wear: '#E8A87C', neck: S.wear.neck })}</div></div></section>
  <div class="wrap" style="padding-top:28px;padding-bottom:60px"><div class="stack"><div class="tst">${[1, 2].map(n => `<section class="card"><h2><span class="mark" style="--hl:${n === 1 ? '#FBE18F' : '#C4D1BC'}">Toasty test ${n}</span></h2>${half(n, 'l')}${half(n, 'r')}</section>`).join('')}</div>
  <p class="mute">Đề do Toasty tự soạn theo dạng thật, không phải đề chính thức. Điểm lấy lần làm tốt nhất; band chỉ là ước lượng vì mốc điểm đổi nhẹ theo từng đề. Listening dùng giọng máy, nên hãy luyện thêm audio thật ở kệ dưới.</p>
  <section class="card dots"><h2>Official tests, free</h2><p style="margin-top:8px">Mở ở trang gốc, làm xong ghi điểm vào sổ bên dưới. Đề có bản quyền nên Toasty dẫn link chứ không chép lại.</p>${LINKS.map(([t, u, d]) => `<a class="trow" href="${u}" target="_blank" rel="noopener"><span><b>${t}</b><small>${d}</small></span><em>open</em></a>`).join('')}</section>
  <section class="card"><h2>Score book</h2><form class="logf" id="lf"><label for="ln">Đề nào<input class="inp" id="ln" required maxlength="80" placeholder="British Council, test 1"></label><label for="lk">Kỹ năng<select id="lk"><option value="l">Listening</option><option value="r">Reading</option></select></label><label for="ls">Đúng, trên 40<input class="inp" id="ls" type="number" min="0" max="40" required inputmode="numeric"></label><button class="btn go">Write it down</button></form><div id="ll"></div></section></div></div>`;
  const list = () => { $('#ll').innerHTML = r.log.length ? [...r.log].reverse().map((x, i) => `<div class="trow"><span>${esc(x.n)}<small>${x.k === 'l' ? 'Listening' : 'Reading'}, ${new Date(x.ts).toLocaleDateString('vi-VN')}, ${band(x.s, x.k)}</small></span><b>${esc(x.s)}/40</b><button class="btn" data-x="${r.log.length - 1 - i}" aria-label="Xoá ${esc(x.n)}">Remove</button></div>`).join('') : '<p class="mute" style="margin-top:14px">Chưa có điểm nào. Làm một đề rồi ghi vào đây.</p>';
    $$('[data-x]').forEach(b => b.onclick = () => { r.log.splice(+b.dataset.x, 1); Rec.put(r); list(); }); };
  $('#lf').onsubmit = e => { e.preventDefault(); r.log.push({ n: $('#ln').value.trim(), k: $('#lk').value, s: Math.max(0, Math.min(40, Math.round(+$('#ls').value))), ts: Date.now() }); Rec.put(r); e.target.reset(); list(); toast('Written down~'); };
  list();
};
})();
