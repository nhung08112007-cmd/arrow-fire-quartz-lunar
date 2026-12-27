/* Toasty — trang #exam: đề 3, 4 từ bài thật (real.js) + hai đề khởi động tự soạn (exams.js) + ô dán bài #paste + kệ đề miễn phí chính thức + sổ điểm. Bản ghi: TS:mock { log: [{ n, k, s, ts }] } */
(() => {
'use strict';
const { $, $$, esc, app, S, toast, Rec, PAGES, store } = Toasty;
/* mốc điểm thô gần đúng do IELTS công bố: chỉ có band 5, 6, 7, 8 */
const band = (n, k) => n >= 35 ? 'khoảng band 8 trở lên' : n >= 30 ? 'khoảng band 7' : n >= 23 ? 'khoảng band 6' : n >= (k === 'l' ? 16 : 15) ? 'khoảng band 5' : 'dưới band 5';
const LINKS = [
  ['British Council, đề Academic', 'https://takeielts.britishcouncil.org/en-gb/prepare/ielts-free-practice-mock-tests/academic', 'Đề đủ bốn kỹ năng, có đáp án.'],
  ['British Council, riêng Listening', 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-listening-practice-tests', 'Có audio thật và lời thoại.'],
  ['British Council, làm quen thi máy', 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ielts-familiarisation-test', 'Giao diện giống thi máy, chấm Listening và Reading miễn phí.'],
  ['IDP IELTS', 'https://ielts.idp.com/nepal/prepare/ielts-academic-practice-test', 'Đề Academic của đơn vị đồng tổ chức kỳ thi, kèm audio và đáp án.'],
  ['BBC In Our Time', 'https://www.bbc.co.uk/programmes/b006qykl', 'Các giáo sư tranh luận dài, giọng Anh. Hợp để luyện giọng Anh vì đề 3 toàn giọng Mỹ.'],
  ['The Conversation, podcast', 'https://theconversation.com/uk/podcasts', 'Nhà nghiên cứu nói về nghiên cứu của chính họ.'],
  ['Aeon, Essays', 'https://aeon.co/essays', 'Bài luận dài, trừu tượng. Copy vào ô “Paste an article” để có câu hỏi.'],
  ['VOA Learning English', 'https://learningenglish.voanews.com', 'Tin và chuyện đọc chậm, hợp để luyện tai trước khi vào đề.']
];
PAGES.exam = () => {
  const r = Rec.get('TS:mock', { kind: 'tsmock', log: [] }); r.log = Array.isArray(r.log) ? r.log : [];
  const TS = [[3, 'Band 8 test', '#F5D0D5', 'Bài báo thật, phỏng vấn thật'], [4, 'Band 8 reading', '#F6CFA6', 'Ba bài thật, chỉ có phần đọc'], [1, 'Warm-up test 1', '#FBE18F', 'Khoảng band 6–7, giọng máy'], [2, 'Warm-up test 2', '#C4D1BC', 'Khoảng band 6–7, giọng máy']];
  const got = x => S.best[x.id] == null ? null : Math.round(S.best[x.id] / 100 * x.qs.length);
  const half = (set, k) => { const xs = (k === 'l' ? LISTENING : READING).filter(x => x.set === set), g = xs.map(got), all = g.every(x => x != null), sum = g.reduce((a, b) => a + (b || 0), 0), p = k === 'l' ? 'listening' : 'reading'; if (!xs.length) return '';
    return `<h3 style="margin-top:18px">${k === 'l' ? 'Listening, 40 questions' : 'Reading, 40 questions'}</h3>${xs.map((x, i) => `<a class="trow" href="#${p}-${x.id}"><span><b>${esc(x.title)}</b><small>${k === 'l' ? 'Part' : 'Passage'} ${x.no}${x.words ? `, ${x.words} words` : x.sec ? `, ${Math.round(x.sec / 60)} minutes` : ''}${x.cr ? `, ${esc(x.cr.from)}` : ''}</small></span><em>${g[i] == null ? 'not yet' : `${g[i]}/${x.qs.length}`}</em></a>`).join('')}<p class="tsum">${all ? `<b>${sum}/40</b>, ${set < 3 ? 'đề dễ hơn đề thi nên không quy ra band' : band(sum, k)}` : `Làm đủ ${xs.length} phần để xem điểm trên 40.`}</p>`; };
  app.innerHTML = `<section class="lead" style="--c:#F6CFA6"><div class="wrap"><div class="lead-t"><h1>Full tests</h1><p>Muốn 7.5–8.0 thì bắt đầu từ đề Band 8: bài báo và phỏng vấn thật, giữ nguyên văn.</p><span class="bub">one pot at a time~</span></div><div class="lead-a">${cat({ prop: 'book', wear: '#E8A87C', neck: S.wear.neck })}</div></div></section>
  <div class="wrap" style="padding-top:28px;padding-bottom:60px"><div class="stack"><div class="tst">${TS.map(([n, t, c, d]) => `<section class="card"><h2><span class="mark" style="--hl:${c}">${t}</span></h2><p class="mute" style="margin-top:8px">${d}</p>${half(n, 'l')}${half(n, 'r')}</section>`).join('')}</div>
  <p class="mute">Câu hỏi do Toasty soạn theo dạng thật, không phải đề chính thức. Điểm lấy lần làm tốt nhất; band chỉ là ước lượng, và bài thật ở đây thường dài hơn bài thi.</p>
  <section class="card sagebar"><h2>Bring your own article</h2><p style="margin:10px 0 16px">New York Times, The Economist, Aeon… có bản quyền nên Toasty không đăng sẵn được. Bạn copy bài mình đang đọc rồi dán vào đây: bài chỉ lưu trên máy bạn, AI soạn 13 câu khó ngay từ bài đó.</p><a class="btn go" href="#paste">Paste an article</a></section>
  <section class="card dots"><h2>Official tests, free</h2><p style="margin-top:8px">Mở ở trang gốc, làm xong ghi điểm vào sổ bên dưới. Đề có bản quyền nên Toasty dẫn link chứ không chép lại.</p>${LINKS.map(([t, u, d]) => `<a class="trow" href="${u}" target="_blank" rel="noopener"><span><b>${t}</b><small>${d}</small></span><em>open</em></a>`).join('')}</section>
  <section class="card"><h2>Score book</h2><form class="logf" id="lf"><label for="ln">Đề nào<input class="inp" id="ln" required maxlength="80" placeholder="British Council, test 1"></label><label for="lk">Kỹ năng<select id="lk"><option value="l">Listening</option><option value="r">Reading</option></select></label><label for="ls">Đúng, trên 40<input class="inp" id="ls" type="number" min="0" max="40" required inputmode="numeric"></label><button class="btn go">Write it down</button></form><div id="ll"></div></section></div></div>`;
  const list = () => { $('#ll').innerHTML = r.log.length ? [...r.log].reverse().map((x, i) => `<div class="trow"><span>${esc(x.n)}<small>${x.k === 'l' ? 'Listening' : 'Reading'}, ${new Date(x.ts).toLocaleDateString('vi-VN')}, ${band(x.s, x.k)}</small></span><b>${esc(x.s)}/40</b><button class="btn" data-x="${r.log.length - 1 - i}" aria-label="Xoá ${esc(x.n)}">Remove</button></div>`).join('') : '<p class="mute" style="margin-top:14px">Chưa có điểm nào. Làm một đề rồi ghi vào đây.</p>';
    $$('[data-x]').forEach(b => b.onclick = () => { r.log.splice(+b.dataset.x, 1); Rec.put(r); list(); }); };
  $('#lf').onsubmit = e => { e.preventDefault(); r.log.push({ n: $('#ln').value.trim(), k: $('#lk').value, s: Math.max(0, Math.min(40, Math.round(+$('#ls').value))), ts: Date.now() }); Rec.put(r); e.target.reset(); list(); toast('Written down~'); };
  list();
};
/* ---------- dán bài báo: lưu vào kho tài liệu trên máy (kind text), không gửi đi đâu cho tới khi bấm nút AI ---------- */
PAGES.paste = () => {
  app.innerHTML = `<section class="lead" style="--c:#C4D1BC"><div class="wrap"><div class="lead-t"><h1>Paste an article</h1><p>Dán nguyên một bài từ The New York Times, Aeon, The Economist hay bất cứ đâu bạn đang đọc.</p><span class="bub">fresh from the newsstand~</span></div><div class="lead-a">${cat({ prop: 'book', wear: '#C4D1BC', neck: S.wear.neck })}</div></div></section>
  <div class="wrap" style="padding-top:28px;padding-bottom:60px"><form class="card dots stack" id="pf"><label for="pt" style="font-weight:800">Title<input class="inp" id="pt" required maxlength="140" autocomplete="off" placeholder="The headline"></label>
  <label for="px" style="font-weight:800">Article<textarea class="sheet" id="px" required rows="14" style="margin-top:6px" placeholder="Copy cả bài rồi dán vào đây"></textarea></label><p class="mute" id="pn" role="status">Hợp nhất là 800–3.000 từ.</p>
  <p class="row"><button class="btn go">Save and read</button></p><p class="mute small">Bài lưu trong trình duyệt này, không lên mạng và không vào app chung. Chỉ khi bạn bấm “Bake 13 band 8 questions”, nội dung mới được gửi tới AI bạn đã cài key. Xoá bài ở mục My materials.</p></form></div>`;
  const clean = t => { t = t.replace(/\r/g, '').split('\n').map(x => x.trim()).filter(x => !/^(advertisement|skip advertisement|supported by|share full article|listen to this article.*)$/i.test(x)).join('\n'); return (/\n\s*\n/.test(t) ? t : t.replace(/\n/g, '\n\n')).replace(/\n{3,}/g, '\n\n').trim(); }, count = t => (t.match(/\S+/g) || []).length;
  $('#px').oninput = e => { const n = count(e.target.value); $('#pn').textContent = !n ? 'Hợp nhất là 800–3.000 từ.' : `${n} từ, khoảng ${Math.max(1, Math.round(n / 75))} phút làm bài${n > 4200 ? '. Bài dài: AI chỉ đọc khoảng 4.200 từ đầu để soạn câu' : n < 400 ? '. Hơi ngắn, câu hỏi sẽ không khó lắm' : ''}`; };
  $('#pf').onsubmit = async e => { e.preventDefault(); const text = clean($('#px').value), name = $('#pt').value.trim(); if (count(text) < 120) return toast('Bài ngắn quá, dán thêm nhé');
    try { const id = await store('readwrite', s => s.add({ name: name + '.txt', at: Date.now(), kind: 'text', text })); location.hash = '#reading-u' + id; } catch (_) { toast('Trình duyệt không cho lưu, hoặc hết dung lượng'); } };
};
})();
