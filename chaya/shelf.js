/* TỦ GIÁO TRÌNH — băng nghe và sách của riêng người học.
   Repo công khai nên ở đây chỉ có bảng "bài nào nằm ở băng nào, trang nào". Tệp mp3, PDF do người học tự chọn từ máy,
   cất trong IndexedDB 'nyanko-sach' của trình duyệt, không gửi đi đâu.
   Khớp với bộ Minna no Nihongo Sơ cấp I bản 2: băng tên 1_01…3_49 (sách giáo khoa), 4M_01…62 (phần 問題), A_01…54 + B_01…47 (sách nghe). */
{
const SGK = [18, 22, 30, 38, 48, 56, 64, 72, 82, 90, 98, 106, 114, 126, 134, 142, 150, 160, 168, 176, 186, 194, 202, 212, 220, 228];   // trang PDF đầu mỗi bài 0–25
const MON = [0, 28, 36, 44, 54, 62, 70, 78, 88, 96, 104, 112, 120, 132, 140, 148, 156, 166, 174, 182, 192, 200, 208, 218, 226, 234];      // trang 問題 (練習C ở ngay trước)
const BT = [0, 2, 2, 4, 6, 8, 10, 12, 14, 20, 22, 24, 26, 28, 30, 32, 34, 36, 42, 44, 46, 48, 50, 52, 54, 56];
const LOI = [0, 65, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 89, 92, 94, 97, 99, 101, 104, 106, 108, 111, 113, 115, 118];              // lời băng trong sách nghe
const DOC = [0, 22, 23, 24, 25, 26, 27, 29, 31, 33, 35, 37, 41, 45, 47, 51, 55, 57, 59, 63, 65, 69, 73, 77, 79, 83];
const BOOKS = {
  sgk: { t: 'Sách giáo khoa', n: 265, re: /giáo khoa|giao khoa|honsatsu|本冊/i, at: l => SGK[l] },
  bt: { t: 'Sách bài tập', n: 67, re: /bài tập|bai tap|問題集/i, at: l => BT[l] },
  nghe: { t: 'Sách nghe', n: 121, re: /nghe|聴解|choukai/i, at: l => l ? 8 + 2 * l : 0 },
  doc: { t: 'Sách đọc hiểu', n: 88, re: /đọc|doc hieu|読める/i, at: l => DOC[l] },
};
const Q4 = [3, 3, 2, 4, 3, 2, 3, 3, 2, 3, 3, 2, 2, 3, 2, 3, 2, 2, 2, 2, 2, 2, 3, 2, 2], TASK = [4, 4, 4, 5, 5, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 4, 4, 4, 4, 4, 3];
const id = (cd, n) => cd + '_' + String(n).padStart(2, '0'), sum = a => a.reduce((x, y) => x + y, 0);
/* các băng của một bài: [mã, tên, sách, trang] */
function tapes(l) {
  if (!l) return [['Băng nhập môn', Array.from({ length: 10 }, (_, i) => [id(1, i + 1), 'Đoạn ' + (i + 1), 'sgk', 18])]];
  const [cd, st] = l < 11 ? [1, 11 + 7 * (l - 1)] : l < 19 ? [2, 1 + 7 * (l - 11)] : [3, 1 + 7 * (l - 19)], p = SGK[l], m = MON[l];
  const main = [['Từ vựng', p], ['Mẫu câu', p], ['Câu ví dụ', p], ['Luyện C1', m - 1], ['Luyện C2', m - 1], ['Luyện C3', m - 1], ['Hội thoại', p + 1]].map(([t, pg], i) => [id(cd, st + i), t, 'sgk', pg]);
  const q = sum(Q4.slice(0, l - 1)), a = l < 14 ? ['A', sum(TASK.slice(0, l - 1))] : ['B', sum(TASK.slice(13, l - 1))];
  return [['Bài học', main], ['Bài tập nghe cuối bài', Array.from({ length: Q4[l - 1] }, (_, i) => [id('4M', q + i + 1), 'Câu ' + (i + 1), 'sgk', m])],
    ['Sách nghe', Array.from({ length: TASK[l - 1] }, (_, i) => [id(a[0], a[1] + i + 1), 'Bài nghe ' + (i + 1), 'nghe', 8 + 2 * l + (i > (l === 5 ? 2 : 1) ? 1 : 0)])],
    ...(l === 25 ? [['Cuối băng B', [['B_47', 'Đoạn cuối', 'nghe', 59]]]] : [])];
}
const SETS = [['1', 'Băng 1', 80, 'bài 0–10'], ['2', 'Băng 2', 56, 'bài 11–18'], ['3', 'Băng 3', 49, 'bài 19–25'], ['4M', 'Băng 4M', 62, 'bài tập nghe'], ['A', 'Băng A', 54, 'sách nghe, bài 1–13'], ['B', 'Băng B', 47, 'sách nghe, bài 14–25']];

/* ---------- kho trong trình duyệt ---------- */
let DB = null;
const db = () => DB = DB || new Promise((ok, no) => { const r = indexedDB.open('nyanko-sach', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const run = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('f', mode); let r; const q = fn(t.objectStore('f')); if (q) q.onsuccess = () => r = q.result; t.oncomplete = () => ok(r); t.onerror = t.onabort = () => no(t.error); }); };
const keys = () => run('readonly', s => s.getAllKeys()).then(a => new Set(a)).catch(() => new Set()), read = k => run('readonly', s => s.get(k));
const putAll = list => run('readwrite', s => { list.forEach(([k, b]) => s.put(b, k)); });

/* ---------- đọc PDF: chỉ tải thư viện khi mở sách ---------- */
let PJ = null, open = {};
const pdfjs = () => PJ = PJ || import('../vendor/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdf.worker.min.mjs', location.href).href; return m; });
const load = async blob => (await pdfjs()).getDocument({ data: await blob.arrayBuffer(), isEvalSupported: false }).promise;
const book = k => open[k] = open[k] || read('book:' + k).then(load);
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });

/* ---------- nhận tệp ---------- */
const TAPE = /(?:^|\/)(1|2|3|4M|A|B)_(\d\d)\.mp3$/i;
async function take(files, say) {
  let nT = 0; const got = [], bad = [];
  navigator.storage?.persist?.().catch(() => {});
  for (const f of files) {
    say(`Đang cất ${f.name}…`);
    try {
      const m = f.name.match(TAPE);
      if (m) { await putAll([['tape:' + m[1].toUpperCase() + '_' + m[2], f]]); nT++; }
      else if (/\.zip$/i.test(f.name)) {
        if (!window.fflate) await script('../vendor/fflate.min.js');
        const out = await f.arrayBuffer().then(b => new Promise((ok, no) => fflate.unzip(new Uint8Array(b), { filter: x => TAPE.test(x.name) }, (e, r) => e ? no(e) : ok(r))));
        const l = Object.entries(out).map(([n, u]) => { const x = n.match(TAPE); return ['tape:' + x[1].toUpperCase() + '_' + x[2], new Blob([u], { type: 'audio/mpeg' })]; });
        if (!l.length) { bad.push(f.name); continue; }
        await putAll(l); nT += l.length;
      } else if (/\.pdf$/i.test(f.name)) {
        const n = (await load(f)).numPages, k = Object.keys(BOOKS).find(k => BOOKS[k].n === n) || Object.keys(BOOKS).find(k => BOOKS[k].re.test(f.name.normalize('NFC')));
        if (!k) { bad.push(f.name); continue; }
        await putAll([['book:' + k, f]]); delete open[k]; got.push(BOOKS[k].t + (BOOKS[k].n === n ? '' : ' (bản in khác, số trang có thể lệch)'));
      } else bad.push(f.name);
    } catch (e) { bad.push(f.name + (e?.name === 'QuotaExceededError' ? ' (hết chỗ trống)' : '')); }
  }
  return [nT && `Đã cất ${nT} băng.`, got.length && `Đã cất ${got.join(', ')}.`, bad.length && `Không nhận được: ${bad.join(', ')}.`].filter(Boolean).join(' ');
}

/* ---------- trang tủ ---------- */
const esc = s => s.replace(/[<&]/g, c => c === '<' ? '&lt;' : '&amp;');
async function cabinet(view, msg = '') {
  const K = await keys(), cnt = c => [...K].filter(k => k.startsWith('tape:' + c + '_')).length;
  view.innerHTML = `<div class="head">${Art.master()}<div><h1>Tủ giáo trình</h1><p>Bỏ băng nghe và sách Minna của bạn vào đây. Quán tự xếp từng băng, từng trang về đúng bài.</p></div></div>
  <label class="drop" id="drop"><input type="file" id="files" multiple accept=".zip,.mp3,.pdf,application/zip,audio/mpeg,application/pdf"><b>Chọn tệp để cất vào tủ</b><span>Nhận tệp .zip băng nghe, .mp3 và .pdf. Chọn nhiều tệp một lúc cũng được.</span></label>
  <p class="said" id="said" role="status">${esc(msg)}</p>
  <div class="cab"><section><h2>Băng nghe</h2><ul>${SETS.map(([c, t, n, d]) => { const h = cnt(c); return `<li class="${h >= n ? 'ok' : h ? 'half' : ''}"><b>${t}</b><span>${d}</span><em>${h >= n ? 'Đủ' : h ? `${h}/${n}` : 'Chưa có'}</em></li>`; }).join('')}</ul></section>
  <section><h2>Sách</h2><ul>${Object.entries(BOOKS).map(([k, b]) => { const h = K.has('book:' + k); return `<li class="${h ? 'ok' : ''}"><b>${b.t}</b><span>${b.n} trang</span><em>${h ? 'Có rồi' : 'Chưa có'}</em></li>`; }).join('')}</ul></section></div>
  <p class="row" style="margin-top:20px"><a class="btn y" href="#minna-1-sach">Mở bài 1</a>${K.size ? '<button class="btn" id="empty">Dọn sạch tủ</button>' : ''}</p>
  <p class="credit">Tệp nằm trong trình duyệt của máy này, không gửi đi đâu và không đồng bộ sang máy khác. Đổi máy thì cất lại một lần.</p>`;
  const $ = s => view.querySelector(s), go = async fs => { if (!fs.length) return; $('#files').disabled = true; $('#drop').classList.add('busy'); const m = await take([...fs], t => { const s = $('#said'); if (s) s.textContent = t; }); if (location.hash === '#tusach') cabinet(view, m); };
  $('#files').onchange = e => go(e.target.files);
  $('#drop').ondragover = e => { e.preventDefault(); $('#drop').classList.add('over'); }; $('#drop').ondragleave = () => $('#drop').classList.remove('over');
  $('#drop').ondrop = e => { e.preventDefault(); go(e.dataTransfer.files); };
  if ($('#empty')) $('#empty').onclick = e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Bấm lần nữa để dọn hết'; return; } run('readwrite', s => { s.clear(); }).then(() => { open = {}; cabinet(view, 'Tủ đã trống.'); }); };
}

/* ---------- phần "Giáo trình" của một bài ---------- */
let url = '', st = { rate: 1, loop: false, chain: false, wide: false };
async function lesson(l, box) {
  const K = await keys(); if (!box.isConnected) return;
  const T = tapes(l.n).map(([t, a]) => [t, a.filter(x => K.has('tape:' + x[0]))]).filter(x => x[1].length), all = T.flatMap(x => x[1]);
  const B = Object.keys(BOOKS).filter(k => K.has('book:' + k) && BOOKS[k].at(l.n));
  if (!all.length && !B.length) { box.innerHTML = `<div class="collage" style="grid-template-columns:1fr"><section class="cell kraft"><div class="result">${Art.master()}<h2>Tủ giáo trình còn trống</h2><p>Bỏ băng nghe và sách Minna của bạn vào tủ một lần, bài nào cũng tự mở đúng băng, đúng trang.</p><a class="btn y" href="#tusach">Mở tủ giáo trình</a></div></section></div>`; return; }
  box.innerHTML = `<div class="sach">${all.length ? `<section class="deckt"><div class="now"><b id="tn">Chọn một băng để nghe</b><audio id="au" controls preload="metadata"></audio>
    <div class="row"><button class="btn" data-k="rate">Tốc độ ×${st.rate}</button><button class="btn" data-k="loop" aria-pressed="${st.loop}"><i class="dot"></i>Lặp lại</button><button class="btn" data-k="chain" aria-pressed="${st.chain}"><i class="dot"></i>Nghe liền</button></div></div>
    ${T.map(([t, a]) => `<h3>${t}</h3><div class="tl">${a.map(x => `<button data-tp="${x[0]}">${x[1]}</button>`).join('')}</div>`).join('')}</section>` : ''}
    <section class="page">${B.length ? `<div class="row bk">${B.map(k => `<button class="btn" data-b="${k}">${BOOKS[k].t}</button>`).join('')}</div><div class="row pg"><button class="btn" data-g="-1" aria-label="Trang trước">←</button><span id="pn"></span><button class="btn" data-g="1" aria-label="Trang sau">→</button><button class="btn" data-k="wide" aria-pressed="${st.wide}">Phóng to</button><button class="btn" id="loi" hidden>Lời băng</button></div><div class="sheet" id="sheet"><canvas></canvas></div>` : `<div class="result"><p>Có băng rồi, chưa có sách. Bỏ tệp PDF vào tủ để vừa nghe vừa nhìn trang.</p></div>`}<p class="row"><a class="btn" href="#tusach">Tủ giáo trình</a></p></section></div>`;
  const $ = s => box.querySelector(s), $$ = s => [...box.querySelectorAll(s)];
  let cur = B[0], pg = {}, seq = 0, playing = '';
  B.forEach(k => pg[k] = BOOKS[k].at(l.n));
  async function draw() {
    if (!cur) return; const me = ++seq;
    $$('[data-b]').forEach(b => b.setAttribute('aria-pressed', b.dataset.b === cur)); $('#loi').hidden = cur !== 'nghe'; $('#loi').textContent = pg.nghe >= 65 ? 'Về trang bài' : 'Lời băng';
    try {
      const d = await book(cur); pg[cur] = Math.min(d.numPages, Math.max(1, pg[cur])); const p = await d.getPage(pg[cur]); if (me !== seq || !box.isConnected) return;
      const sh = $('#sheet'), v0 = p.getViewport({ scale: 1 }), w = sh.clientWidth * (st.wide ? 1.8 : 1), dpr = Math.min(2, devicePixelRatio || 1), v = p.getViewport({ scale: w / v0.width * dpr });
      const c = document.createElement('canvas'); c.width = v.width; c.height = v.height; c.style.width = w + 'px'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', `${BOOKS[cur].t}, trang ${pg[cur]}`);
      $('#pn').textContent = `Trang ${pg[cur]}/${d.numPages}`; await p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise;
      if (me === seq && box.isConnected) sh.replaceChildren(c);
    } catch (e) { if (me === seq && $('#pn')) $('#pn').textContent = 'Không mở được cuốn này. Bạn thử cất lại tệp nhé.'; }
  }
  async function play(k) {
    const x = all.find(a => a[0] === k), b = await read('tape:' + k), au = $('#au'); if (!au) return; playing = k;
    if (url) URL.revokeObjectURL(url); au.src = url = URL.createObjectURL(b.type ? b : new Blob([b], { type: 'audio/mpeg' })); au.playbackRate = st.rate; au.loop = st.loop;
    $('#tn').textContent = x[1]; $$('[data-tp]').forEach(t => t.toggleAttribute('data-on', t.dataset.tp === k)); au.play().catch(() => {});
    if (pg[x[2]] && (cur !== x[2] || pg[cur] !== x[3])) { cur = x[2]; pg[cur] = x[3]; draw(); }
  }
  box.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.tp) return play(d.tp);
    if (d.b) { cur = d.b; return draw(); }
    if (d.g) { pg[cur] += +d.g; return draw(); }
    if (b.id === 'loi') { pg.nghe = pg.nghe >= 65 ? BOOKS.nghe.at(l.n) : LOI[l.n]; return draw(); }
    if (d.k === 'rate') { st.rate = { 1: .75, .75: .6, .6: 1.25, 1.25: 1 }[st.rate]; b.textContent = 'Tốc độ ×' + st.rate; $('#au').playbackRate = st.rate; }
    else if (d.k) { st[d.k] = !st[d.k]; b.setAttribute('aria-pressed', st[d.k]); if (d.k === 'loop') $('#au').loop = st.loop; if (d.k === 'wide') draw(); }
  };
  if ($('#au')) $('#au').onended = () => { if (!st.chain) return; const i = all.findIndex(a => a[0] === playing); if (all[i + 1]) play(all[i + 1][0]); };
  draw();
}
window.Shelf = { cabinet, lesson, tapes };
}
