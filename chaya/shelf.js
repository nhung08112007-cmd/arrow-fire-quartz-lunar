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
/* bản riêng tư (không nằm trong repo) đặt window.KHO = thư mục có sẵn băng, sách và muc-luc.json { 'tape:1_01': [tệp, đầu, dài], 'book:sgk': [tệp] } */
const KHO = window.KHO || '', got = {}; let ML = null;
const list = () => ML = ML || fetch(KHO + 'muc-luc.json').then(r => r.json()).catch(e => { ML = null; throw e; });
const file = f => got[f] = got[f] || fetch(KHO + f).then(r => { if (!r.ok) throw Error(r.status); return r.blob(); }).catch(e => { delete got[f]; throw e; });
const keys = () => KHO ? list().then(m => new Set(Object.keys(m))).catch(() => new Set()) : run('readonly', s => s.getAllKeys()).then(a => new Set(a)).catch(() => new Set());
const read = k => KHO ? list().then(async m => { const [f, a, n] = m[k], b = await file(f); return n ? b.slice(a, a + n, 'audio/mpeg') : b; }) : run('readonly', s => s.get(k));
const putAll = list => run('readwrite', s => { list.forEach(([k, b]) => s.put(b, k)); });

/* ---------- đọc PDF: chỉ tải thư viện khi mở sách ---------- */
let PJ = null, open = {};
const pdfjs = () => PJ = PJ || import(new URL(KHO ? KHO + 'pdf.min.js' : '../vendor/pdf.min.mjs', location.href).href).then(m => { m.GlobalWorkerOptions.workerSrc = new URL(KHO ? KHO + 'pdf.worker.min.js' : '../vendor/pdf.worker.min.mjs', location.href).href; return m; });
const load = async blob => (await pdfjs()).getDocument({ data: await blob.arrayBuffer(), isEvalSupported: false }).promise;
const book = k => open[k] = open[k] || read('book:' + k).then(load).catch(e => { delete open[k]; throw e; });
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
  view.innerHTML = `<div class="head">${Art.master()}<div><h1>Tủ giáo trình</h1><p>Bỏ băng nghe và sách Minna của bạn vào đây. Trong mỗi bài sẽ hiện máy cassette với đúng băng, đúng trang của phần đang học.</p></div></div>
  <label class="drop" id="drop"><input type="file" id="files" multiple accept=".zip,.mp3,.pdf,application/zip,audio/mpeg,application/pdf"><b>Chọn tệp để cất vào tủ</b><span>Nhận tệp .zip băng nghe, .mp3 và .pdf. Chọn nhiều tệp một lúc cũng được.</span></label>
  <p class="said" id="said" role="status">${esc(msg)}</p>
  <div class="cab"><section><h2>Băng nghe</h2><ul>${SETS.map(([c, t, n, d]) => { const h = cnt(c); return `<li class="${h >= n ? 'ok' : h ? 'half' : ''}"><b>${t}</b><span>${d}</span><em>${h >= n ? 'Đủ' : h ? `${h}/${n}` : 'Chưa có'}</em></li>`; }).join('')}</ul></section>
  <section><h2>Sách</h2><ul>${Object.entries(BOOKS).map(([k, b]) => { const h = K.has('book:' + k); return `<li class="${h ? 'ok' : ''}"><b>${b.t}</b><span>${b.n} trang</span><em>${h ? 'Có rồi' : 'Chưa có'}</em></li>`; }).join('')}</ul></section></div>
  <p class="row" style="margin-top:20px"><a class="btn y" href="#minna-1">Mở bài 1</a>${K.size ? '<button class="btn" id="empty">Dọn sạch tủ</button>' : ''}</p>
  <p class="credit">Tệp nằm trong trình duyệt của máy này, không gửi đi đâu và không đồng bộ sang máy khác. Đổi máy thì cất lại một lần.</p>`;
  const $ = s => view.querySelector(s), go = async fs => { if (!fs.length) return; $('#files').disabled = true; $('#drop').classList.add('busy'); const m = await take([...fs], t => { const s = $('#said'); if (s) s.textContent = t; }); if (location.hash === '#tusach') cabinet(view, m); };
  $('#files').onchange = e => go(e.target.files);
  $('#drop').ondragover = e => { e.preventDefault(); $('#drop').classList.add('over'); }; $('#drop').ondragleave = () => $('#drop').classList.remove('over');
  $('#drop').ondrop = e => { e.preventDefault(); go(e.dataTransfer.files); };
  if ($('#empty')) $('#empty').onclick = e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Bấm lần nữa để dọn hết'; return; } run('readwrite', s => { s.clear(); }).then(() => { open = {}; cabinet(view, 'Tủ đã trống.'); }); };
}

/* ---------- máy cassette trong từng phần của bài: chỉ hiện khi tủ có băng hoặc sách hợp với phần đó ---------- */
const DECK = `<svg class="art cass" viewBox="0 0 120 80" aria-hidden="true"><g stroke="#4A3728" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><rect x="4" y="5" width="112" height="70" rx="13" fill="#F3C4B2"/><rect x="14" y="12" width="92" height="42" rx="9" fill="#FFFDF6"/><path d="M22,20 H98" stroke="#DE9282"/><rect x="28" y="26" width="64" height="23" rx="11" fill="#F8E2B0"/><g class="reel"><circle cx="41" cy="37.5" r="7.5" fill="#FFFDF6"/><path d="M41,30 V45 M33.5,37.5 H48.5" stroke-width="1.8"/></g><g class="reel"><circle cx="79" cy="37.5" r="7.5" fill="#FFFDF6"/><path d="M79,30 V45 M71.5,37.5 H86.5" stroke-width="1.8"/></g><path d="M56,36 q2,3 4,0 q2,3 4,0" fill="none" stroke-width="2"/><path d="M32,75 L37,61 H83 L88,75Z" fill="#E3A08F"/></g></svg>`;
const au = new Audio(); let url = '', st = { rate: 1, loop: false };
const stop = () => { if (!au.paused) au.pause(); };
const mmss = t => isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00';
/* trang sách của từng tab: [tên, sách, từ trang, tới trang] */
function pages(n, sub) {
  if (!n) return sub ? [] : [['Nhập môn', 'sgk', 18, 21]];
  const p = SGK[n], m = MON[n], end = (SGK[n + 1] || 240) - 1;
  return ({
    bunpou: [['Mẫu câu và ví dụ', 'sgk', p, p], ['Luyện A', 'sgk', p + 2, p + 2]],
    kaiwa: [['Hội thoại', 'sgk', p + 1, p + 1], ['Luyện C', 'sgk', m - 1, m - 1]],
    kiku: [['Sách nghe', 'nghe', 8 + 2 * n, 9 + 2 * n], ['Nghe cuối bài', 'sgk', m, m], ['Lời băng', 'nghe', LOI[n], LOI[n + 1] || 120]],
    yomu: [['Bài đọc', 'doc', DOC[n], (DOC[n + 1] || 87) - 1]],
    bai: [['Luyện B', 'sgk', p + 3, m - 2], ['Luyện C', 'sgk', m - 1, m - 1], ['Bài tập cuối bài', 'sgk', m, end], ['Vở bài tập', 'bt', BT[n], n === 1 ? 3 : (BT[n + 1] || 66) - 1]],
  })[sub] || [];
}
function tapesOf(n, sub) {
  const G = tapes(n); if (!n) return sub ? [] : G[0][1];
  const main = G[0][1], end = G[1][1].map(x => [x[0], 'Cuối bài ' + x[1].slice(4), x[2], x[3]]);
  return { '': main.slice(0, 1), bunpou: main.slice(1, 3), kaiwa: [main[6], ...main.slice(3, 6)], kiku: [...G.slice(2).flatMap(g => g[1]), ...end], bai: [...main.slice(3, 6), ...end] }[sub] || [];
}
/* ui: { hush, ruby, get(trang), set(trang, chữ) } */
async function strip(n, sub, [host, tabs], ui) {
  const K = await keys(); if (!host.isConnected || !K.size) return;
  const T = tapesOf(n, sub).filter(x => K.has('tape:' + x[0])), B = pages(n, sub).filter(x => K.has('book:' + x[1])); if (!T.length && !B.length) return;
  const more = B.length ? `<button class="btn y" data-c="book" aria-pressed="false">Xem trang gốc</button>` : '';
  const e = document.createElement('section'); e.className = 'cassette' + (T.length ? '' : ' only'); e.setAttribute('aria-label', 'Băng nghe của bài');
  e.innerHTML = T.length ? `${DECK}<div class="cbody"><div class="tl">${T.map((x, i) => `<button data-tp="${i}">${x[1]}</button>`).join('')}</div><div class="ctl"><button class="btn red" data-c="play">Phát</button><button class="btn" data-c="back" aria-label="Lùi 5 giây">↺ 5</button><button class="btn" data-c="rate">×${st.rate}</button><button class="btn" data-c="loop" aria-pressed="${st.loop}"><i class="dot"></i>Lặp</button><input type="range" id="tua" min="0" max="100" value="0" step=".1" aria-label="Vị trí băng"><span class="tm">0:00</span></div></div>${more}` : more; host.after(e); let bk = null;
  const showBook = on => {
    st.book = on; const b = $('[data-c=book]'); if (!b) return; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Cất trang gốc' : 'Xem trang gốc'; bk?.remove(); bk = null; turn = () => {}; if (!on) return;
    bk = document.createElement('section'); bk.className = 'collage sachin'; bk.setAttribute('aria-label', 'Trang giáo trình gốc');
    bk.innerHTML = `<div class="cell kraft pgc"><div class="tl sec">${B.map((x, i) => `<button data-s="${i}">${x[0]}</button>`).join('')}</div><div class="pgv"><div class="pgw"><p class="wait">Đang mở sách…</p></div></div>
    <div class="row pgn"><button class="btn" data-g="-1" aria-label="Trang trước">←</button><b id="pn"></b><button class="btn" data-g="1" aria-label="Trang sau">→</button><button class="btn" data-z aria-pressed="false">Phóng to</button></div></div>
    <div class="cell ging-y side"><div class="stick"><div class="slip how"><b>Viết thẳng lên trang</b><p>Bấm vào chỗ trống trên trang sách rồi gõ đáp án. Chữ bạn viết được giữ lại cho lần sau.</p><button class="btn" data-wipe hidden>Xoá chữ ở trang này</button></div>
    <div class="slip tra"><label for="tra"><b>Tra từ của bài</b></label><input id="tra" type="search" placeholder="Gõ kana, chữ Hán hoặc nghĩa" autocomplete="off"><ul></ul></div></div></div>`;
    tabs.after(bk); turn = bookIn(bk, B, n, ui); if (cur >= 0) turn(T[cur][2], T[cur][3]);
  };
  const $ = s => e.querySelector(s), $$ = s => [...e.querySelectorAll(s)], sl = $('#tua'); let cur = -1, turn = () => {};
  if (sl) {
    au.onplay = au.onpause = au.onended = () => { const on = !au.paused; e.classList.toggle('on', on); $('[data-c=play]').textContent = on ? 'Dừng' : 'Phát'; };
    au.ontimeupdate = () => { if (cur < 0) return; sl.value = au.duration ? au.currentTime / au.duration * 100 : 0; $('.tm').textContent = mmss(au.currentTime) + ' / ' + mmss(au.duration); };
    sl.oninput = () => { if (cur >= 0 && au.duration) au.currentTime = sl.value / 100 * au.duration; };
  }
  const play = async i => {
    cur = i; $$('[data-tp]').forEach((t, k) => t.toggleAttribute('data-on', k === i)); turn(T[i][2], T[i][3]); $('.tm').textContent = 'Đang mở…'; let b;
    try { b = await read('tape:' + T[i][0]); } catch (_) { return $('.tm').textContent = 'Chưa mở được, bấm lại nhé'; }
    if (!e.isConnected || cur !== i) return; ui.hush(); if (url) URL.revokeObjectURL(url);
    au.src = url = URL.createObjectURL(b.type ? b : new Blob([b], { type: 'audio/mpeg' })); au.playbackRate = au.defaultPlaybackRate = st.rate; au.loop = st.loop; au.play().catch(() => {});
  };
  e.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return; const d = b.dataset; if (!d.tp && !d.c) return; ev.stopPropagation();
    if (d.tp) return play(+d.tp);
    if (d.c === 'play') return cur < 0 ? play(0) : au.paused ? (ui.hush(), au.play().catch(() => {})) : au.pause();
    if (d.c === 'book') return showBook(!st.book);
    if (d.c === 'back') au.currentTime = Math.max(0, au.currentTime - 5);
    if (d.c === 'rate') { st.rate = { 1: .75, .75: .6, .6: 1.25, 1.25: 1 }[st.rate]; b.textContent = '×' + st.rate; au.playbackRate = au.defaultPlaybackRate = st.rate; }
    if (d.c === 'loop') { st.loop = au.loop = !st.loop; b.setAttribute('aria-pressed', st.loop); }
  });
  if (B.length && st.book) showBook(true);
}
/* phần sách trong trang: cắt lề, nhuộm giấy, gõ chữ lên trang, tra từ */
function bookIn(e, B, n, ui) {
  const $ = s => e.querySelector(s), $$ = s => [...e.querySelectorAll(s)], w = $('.pgw'); let s = 0, p = B[0][2], z = 1, seq = 0, crop = null;
  const id = () => B[s][1] + '-' + p, keep = () => { ui.set(id(), [...w.querySelectorAll('input')].filter(i => i.value.trim()).map(i => [+i.dataset.x, +i.dataset.y, i.value.trim()])); $('[data-wipe]').hidden = !ui.get(id()).length; };
  const pen = (x, y, t = '') => {
    const i = document.createElement('input'); i.className = 'pen'; i.lang = 'ja'; i.value = t; i.dataset.x = x; i.dataset.y = y; i.setAttribute('aria-label', 'Chữ viết trên trang'); i.autocomplete = 'off';
    i.style.left = (x - crop.x) / crop.w * 100 + '%'; i.style.top = (y - crop.y) / crop.h * 100 + '%';
    const fit = () => i.style.width = Math.max(2.5, [...i.value].reduce((a, c) => a + (c.charCodeAt(0) > 0x2E7F ? 1.05 : .62), 0) + .6) + 'em'; fit();
    i.oninput = () => { fit(); keep(); }; i.onblur = () => { if (!i.value.trim()) i.remove(); keep(); }; i.onkeydown = k => { k.stopPropagation(); if (k.key === 'Enter' && !k.isComposing || k.key === 'Escape') i.blur(); };
    w.append(i); return i;
  };
  const draw = async () => {
    const me = ++seq, at = id(), R = B[s]; $$('[data-s]').forEach((b, k) => b.toggleAttribute('data-on', k === s)); $('#pn').textContent = R[3] > R[2] ? `${p - R[2] + 1}/${R[3] - R[2] + 1}` : '';
    $('[data-g="-1"]').disabled = s === 0 && p === R[2]; $('[data-g="1"]').disabled = s === B.length - 1 && p === R[3];
    try {
      const d = await book(R[1]), g = await d.getPage(Math.min(p, d.numPages)); if (me !== seq || !e.isConnected) return;
      const cw = Math.max(300, $('.pgv').clientWidth) * z, v0 = g.getViewport({ scale: 1 }), v = g.getViewport({ scale: Math.min(2600, cw * 1.25 * Math.min(2, devicePixelRatio || 1)) / v0.width }), c = document.createElement('canvas');
      c.width = v.width; c.height = v.height; await g.render({ canvasContext: c.getContext('2d'), viewport: v }).promise; if (me !== seq || !e.isConnected) return;
      crop = trim(c); const o = document.createElement('canvas'); o.width = crop.w * c.width; o.height = crop.h * c.height; const x = o.getContext('2d'); x.drawImage(c, -crop.x * c.width, -crop.y * c.height);
      [['lighten', '#4A3728'], ['multiply', '#FFFBF1']].forEach(([m, f]) => { x.globalCompositeOperation = m; x.fillStyle = f; x.fillRect(0, 0, o.width, o.height); });
      o.setAttribute('role', 'img'); o.setAttribute('aria-label', `${BOOKS[R[1]].t}, trang ${p}`); w.style.width = z * 100 + '%'; w.style.setProperty('--k', z); w.replaceChildren(o); w.dataset.p = at;
      ui.get(at).forEach(t => pen(...t)); $('[data-wipe]').hidden = !ui.get(at).length;
    } catch (_) { if (me === seq && e.isConnected) w.innerHTML = '<p class="wait">Chưa mở được trang này. Bạn bấm lại giúp mình nhé.</p>'; }
  };
  w.addEventListener('click', ev => { if (ev.target.tagName !== 'CANVAS' || !crop) return; const r = ev.target.getBoundingClientRect(); pen(+(crop.x + (ev.clientX - r.left) / r.width * crop.w).toFixed(4), +(crop.y + (ev.clientY - r.top) / r.height * crop.h).toFixed(4)).focus({ preventScroll: true }); });
  e.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.s) { s = +d.s; p = B[s][2]; } else if (d.g) { p += +d.g; if (p > B[s][3]) p = B[++s][2]; else if (p < B[s][2]) p = B[--s][3]; }
    else if ('z' in d) { z = z > 1 ? 1 : 1.6; b.setAttribute('aria-pressed', z > 1); b.textContent = z > 1 ? 'Thu nhỏ' : 'Phóng to'; }
    else if ('wipe' in d) { if (!d.sure) { d.sure = 1; b.textContent = 'Bấm lần nữa để xoá'; return; } delete d.sure; b.textContent = 'Xoá chữ ở trang này'; w.querySelectorAll('input').forEach(i => i.remove()); keep(); return; } else return;
    ev.stopPropagation(); $('.pgv').scrollTo(0, 0); draw();
  });
  const W = MN.lessons[n].words, bare = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'), q = $('#tra');
  q.oninput = () => { const t = bare(q.value.trim()); $('.tra ul').innerHTML = !t ? '' : W.filter(x => bare(x.kana + ' ' + (x.kj || '') + ' ' + x.ro + ' ' + x.vi).includes(t)).slice(0, 6).map(x => `<li><b lang="ja">${ui.ruby(x.jp)}</b><span>${x.vi}</span></li>`).join('') || '<li>Không có trong bài này.</li>'; };
  q.onkeydown = k => k.stopPropagation(); draw();
  return (k, at) => { const i = B.findIndex(x => x[1] === k && at >= x[2] && at <= x[3]); if (i >= 0 && (i !== s || p !== at)) { s = i; p = at; draw(); } };
}
/* khung chữ thật trên trang scan (tỉ lệ 0–1), bỏ lề trắng và hạt bụi */
function trim(c) {
  const W = 240, H = Math.round(W * c.height / c.width), t = document.createElement('canvas'); t.width = W; t.height = H; const x = t.getContext('2d', { willReadFrequently: true }); x.drawImage(c, 0, 0, W, H);
  const D = x.getImageData(0, 0, W, H).data, C = Array(W).fill(0), R = Array(H).fill(0); for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) if (D[(y * W + i) * 4] < 200) { C[i]++; R[y]++; }
  const f = a => a.findIndex(v => v > 1), l = a => a.length - 1 - [...a].reverse().findIndex(v => v > 1), x0 = f(C), y0 = f(R); if (x0 < 0 || y0 < 0) return { x: 0, y: 0, w: 1, h: 1 };
  const a = Math.max(0, x0 - 6) / W, b = Math.max(0, y0 - 6) / H; return { x: a, y: b, w: Math.min(W, l(C) + 7) / W - a, h: Math.min(H, l(R) + 7) / H - b };
}
window.Shelf = { cabinet, strip, stop, tapes };
}
