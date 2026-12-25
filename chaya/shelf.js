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
const PART = { '': [0, 1, 'sgk', 0], bunpou: [1, 6, 'sgk', 0], kaiwa: [6, 7, 'sgk', 1], kiku: [0, 0, 'nghe', 0], yomu: [0, 0, 'doc', 0], bai: [0, 0, 'bt', 0] };
const mmss = t => isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00';
async function strip(n, sub, host, ui) {
  const K = await keys(); if (!host.isConnected || !K.size) return;
  const P = PART[sub], G = tapes(n), T = (!n ? G[0][1] : sub === 'kiku' ? G.slice(1).flatMap(g => g[1].map(x => [x[0], (g[0] === 'Bài tập nghe cuối bài' ? 'Cuối bài · ' : '') + x[1], x[2], x[3]])) : G[0][1].slice(P[0], P[1])).filter(x => K.has('tape:' + x[0]));
  const at = BOOKS[P[2]].at(n) + P[3], hasB = K.has('book:' + P[2]) && BOOKS[P[2]].at(n); if (!T.length && !hasB) return;
  const e = document.createElement('section'); e.className = 'cassette'; e.setAttribute('aria-label', 'Băng và sách của bạn');
  e.innerHTML = `${DECK}<div class="cbody">${T.length ? `<div class="tl">${T.map((x, i) => `<button data-tp="${i}">${x[1]}</button>`).join('')}</div><div class="ctl"><button class="btn red" data-c="play">Phát</button><button class="btn" data-c="back" aria-label="Lùi 5 giây">↺ 5</button><input type="range" min="0" max="100" value="0" step=".1" aria-label="Vị trí băng"><span class="tm">0:00</span><button class="btn" data-c="rate">×${st.rate}</button><button class="btn" data-c="loop" aria-pressed="${st.loop}"><i class="dot"></i>Lặp</button></div>` : '<p>Cuốn sách của bạn có trang cho phần này.</p>'}</div>${hasB ? `<button class="btn y" data-c="page">Trang sách</button>` : ''}`;
  host.after(e);
  const $ = s => e.querySelector(s), sl = $('input'); let cur = -1;
  const paint = () => { if (!e.isConnected) return; const on = !au.paused; e.classList.toggle('on', on); if (!sl) return; $('[data-c=play]').textContent = on ? 'Dừng' : 'Phát'; };
  if (sl) {
    au.onplay = au.onpause = au.onended = paint; au.ontimeupdate = () => { if (cur < 0) return; sl.value = au.duration ? au.currentTime / au.duration * 100 : 0; $('.tm').textContent = mmss(au.currentTime) + ' / ' + mmss(au.duration); };
    sl.oninput = () => { if (cur >= 0 && au.duration) au.currentTime = sl.value / 100 * au.duration; };
  }
  const play = async i => {
    $('.tm').textContent = 'Đang mở…'; let b; try { b = await read('tape:' + T[i][0]); } catch (_) { return $('.tm').textContent = 'Chưa mở được, bấm lại nhé'; } if (!e.isConnected) return; ui.hush(); cur = i; if (url) URL.revokeObjectURL(url);
    au.src = url = URL.createObjectURL(b.type ? b : new Blob([b], { type: 'audio/mpeg' })); au.playbackRate = au.defaultPlaybackRate = st.rate; au.loop = st.loop;
    e.querySelectorAll('[data-tp]').forEach((t, k) => t.toggleAttribute('data-on', k === i)); au.play().catch(() => {});
  };
  e.onclick = ev => {
    const b = ev.target.closest('button'); if (!b) return; const d = b.dataset; ev.stopPropagation();
    if (d.tp) return play(+d.tp);
    if (d.c === 'play') return cur < 0 ? play(0) : au.paused ? (ui.hush(), au.play()) : au.pause();
    if (d.c === 'back') au.currentTime = Math.max(0, au.currentTime - 5);
    if (d.c === 'rate') { st.rate = { 1: .75, .75: .6, .6: 1.25, 1.25: 1 }[st.rate]; b.textContent = '×' + st.rate; au.playbackRate = au.defaultPlaybackRate = st.rate; }
    if (d.c === 'loop') { st.loop = au.loop = !st.loop; b.setAttribute('aria-pressed', st.loop); }
    if (d.c === 'page') { const x = T[cur]; page(P[2], x && x[2] === P[2] ? x[3] : at, n, ui); }
  };
}
/* một trang sách trong khung của quán */
function page(k, p, n, ui) {
  const first = p; ui.box(`<h2>${BOOKS[k].t}</h2><div class="row"><button class="btn" data-g="-1" aria-label="Trang trước">←</button><span id="pn">Đang mở…</span><button class="btn" data-g="1" aria-label="Trang sau">→</button><button class="btn" data-z aria-pressed="false">Phóng to</button>${k === 'nghe' ? '<button class="btn" data-loi>Lời băng</button>' : ''}</div><div class="pgv" id="sheet"></div>`);
  const dlg = document.querySelector('#dlg'), $ = s => dlg.querySelector(s), sh = $('#sheet'); let seq = 0, z = 1;
  const draw = async () => {
    const me = ++seq;
    try {
      const d = await book(k); p = Math.min(d.numPages, Math.max(1, p)); const g = await d.getPage(p); if (me !== seq || !sh.isConnected) return;
      const w = sh.clientWidth * z, dpr = Math.min(2, devicePixelRatio || 1), v = g.getViewport({ scale: w / g.getViewport({ scale: 1 }).width * dpr }), c = document.createElement('canvas');
      c.width = v.width; c.height = v.height; c.style.width = w + 'px'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', `${BOOKS[k].t}, trang ${p}`);
      const x = c.getContext('2d'); await g.render({ canvasContext: x, viewport: v }).promise;
      /* nhuộm trang scan cho hợp quán: mực nâu trên giấy kem */
      [['lighten', '#4A3728'], ['multiply', '#FFFBF1']].forEach(([m, f]) => { x.globalCompositeOperation = m; x.fillStyle = f; x.fillRect(0, 0, c.width, c.height); }); if (me === seq && sh.isConnected) { sh.replaceChildren(c); $('#pn').textContent = `Trang ${p}/${d.numPages}`; }
    } catch (_) { if (me === seq && $('#pn')) $('#pn').textContent = 'Không mở được cuốn này. Bạn thử cất lại tệp nhé.'; }
  };
  dlg.firstElementChild.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; if (b.dataset.g) p += +b.dataset.g; else if ('z' in b.dataset) { z = z > 1 ? 1 : 1.8; b.setAttribute('aria-pressed', z > 1); } else if ('loi' in b.dataset) { const l = p >= 65; p = l ? first : LOI[n]; b.textContent = l ? 'Lời băng' : 'Về trang bài'; } else return; draw(); });
  draw();
}
window.Shelf = { cabinet, strip, stop, tapes };
}
