'use strict';
/* ===== Tuyến tàu N5: dựng từ vựng, màn hình ga, thẻ từ, luyện tập, thi thử ===== */

/* ---------- Dựng danh sách từ, gộp với từ đã có trong thị trấn ---------- */
const GA = {};
for (const n in N5V) {
  const G = GA[n] = { n: +n, t: N5V[n].t, rt: N5V[n].rt, v: [], r: [] };
  for (const k of ['v', 'r']) N5V[n][k].trim().split('\n').forEach(line => {
    const [kana, kj, emo, vi, ty] = line.split('|');
    let w = W.find(x => x.kana === kana && (x.kj || '') === kj) || (kana.length > 1 && W.find(x => x.p !== 'n5' && x.kana === kana && (!x.kj || !kj)));
    if (!w) {
      w = { id: 'n:' + kana + (kj ? '|' + kj : ''), kana, kj, emo, vi, ty, p: 'n5', L: 0, ga: +n, ref: k === 'r' };
      const hv = [...kj].filter(c => HV[c]).map(c => HV[c]).join(' '); if (hv) w.hv = hv;
      W.push(w); WORD[w.id] = w;
    }
    if (!w.ga) w.ga = +n; if (!G[k].includes(w)) G[k].push(w);
  });
}
const N5W = W.filter(w => w.ga);
if (!SAVE.n5) SAVE.n5 = { read: {}, best: {}, exam: 0 };
const vis = (w, px = 48) => w.p === 'n5' ? `<span class="emo" style="font-size:${Math.round(px * .72)}px;width:${px}px;height:${px}px">${w.emo || `<b class="jp" style="font-size:${Math.round(px * .5)}px">${(w.kj || w.kana).replace('〜', '')[0]}</b>`}</span>` : `<img class="pix" src="${sprURL(w.id, 4)}" alt="" style="width:${px}px;height:${px}px;object-fit:contain">`;

/* ---------- Chia động từ, tính từ ---------- */
const ROW = { 'い': 'うわって', 'き': 'くかいて', 'ぎ': 'ぐがいで', 'し': 'すさして', 'ち': 'つたって', 'に': 'ぬなんで', 'び': 'ぶばんで', 'み': 'むまんで', 'り': 'るらって' };
function conj(masu, ty) {
  if (!/ます$/.test(masu)) return null; const st = masu.slice(0, -2), last = st.slice(-1), b = st.slice(0, -1); let dic, nai, te;
  if (ty === '3') { if (last === 'き') { dic = b + 'くる'; nai = b + 'こない'; te = b + 'きて'; } else { dic = b + 'する'; nai = b + 'しない'; te = b + 'して'; } }
  else if (ty === '2') { dic = st + 'る'; nai = st + 'ない'; te = st + 'て'; }
  else { const r = ROW[last]; if (!r) return null; dic = b + r[0]; nai = b + r[1] + 'ない'; te = /(^|\s)いき$/.test(st) ? b + 'って' : b + r.slice(2); if (st === 'あり') nai = 'ない'; }
  return { masu, dic, te, nai, ta: te.slice(0, -1) + (te.endsWith('で') ? 'だ' : 'た'), tai: st + 'たい' };
}
function conjAdj(a, ty) {
  if (ty === 'na') return { now: a + 'です', neg: a + 'じゃ ありません', past: a + 'でした', pneg: a + 'じゃ ありませんでした', te: a + 'で', n: a + 'な ひと' };
  const r = a.endsWith('いい') ? a.slice(0, -2) + 'よ' : a.slice(0, -1);
  return { now: a + 'です', neg: r + 'くないです', past: r + 'かったです', pneg: r + 'くなかったです', te: r + 'くて', n: a + ' もの' };
}
const FORM = { te: 'thể て', ta: 'thể た', nai: 'thể ない', dic: 'thể từ điển', tai: 'muốn (たい)' };
const AFORM = { neg: 'phủ định', past: 'quá khứ', pneg: 'phủ định quá khứ', te: 'nối câu (て)' };
function conjTable(w) {
  const row = (k, v) => `<div><small>${k}</small><b class="jp">${formRuby(w, v)}</b></div>`;
  if (/^[123]$/.test(w.ty || '')) { const c = conj(w.kana, w.ty); return c ? `<div class="cj"><i>Nhóm ${w.ty}</i>${row('từ điển', c.dic)}${row('て', c.te)}${row('た', c.ta)}${row('ない', c.nai)}</div>` : ''; }
  if (w.ty === 'i' || w.ty === 'na') { const c = conjAdj(w.kana, w.ty); return `<div class="cj"><i>Tính từ ${w.ty === 'i' ? 'い' : 'な'}</i>${Object.keys(AFORM).map(k => row(AFORM[k], c[k])).join('')}</div>`; }
  return '';
}

/* ---------- Câu ví dụ lấy từ phần ngữ pháp ---------- */
const SENTS = [];
for (const n in N5G) { N5G[n].g.forEach(g => g[2].forEach(e => SENTS.push({ jp: e[0], vi: e[1], n: +n, ex: 1 }))); N5G[n].d.forEach(d => SENTS.push({ jp: d[1], vi: d[2], n: +n })); N5G[n].q.forEach(q => { const p = q.split('|'); SENTS.push({ jp: p[0].replace(/[【】]/g, ''), vi: p[2], n: +n }); }); }
function exampleOf(w) {
  if (w.ex) return w.ex; if (w.exs !== undefined) return w.exs; const k = w.kana.replace(/[〜\s]/g, ''); let keys = [k];
  if (/^[123]$/.test(w.ty || '')) { const c = conj(w.kana, w.ty); if (c) keys = [c.masu.slice(0, -1), c.te, c.ta, c.nai, c.dic]; } else if (w.ty === 'i') keys = [k, k.slice(0, -1) + 'く', k.slice(0, -1) + 'かった'];
  const tail = /^(は|が|を|に|で|へ|と|も|の|や|な|から|まで|まえに|です.*|でした.*|だ|だった|じゃ|よ|ね|か|さん|に.*)?$/;
  const hit = SENTS.find(s => s.jp.split(/[\s。、「」？！…・]+/).some(t => keys.some(q => q.length > 1 ? (t.startsWith(q) && ((w.ty && !(/^[123]$/.test(w.ty) && q === keys[4])) || tail.test(t.slice(q.length)))) : false)));
  return w.exs = hit ? [hit.jp, hit.vi] : null;
}

/* ---------- Thẻ từ ---------- */
function n5CardHTML(w, label) {
  const e = exampleOf(w);
  return `${xbtn}<div class="cardtop">${vis(w, 112)}<div><span class="chip">Ga ${w.ga}</span>${w.ref ? ' <span class="chip">Tham khảo</span>' : ''}
    <div class="kana jp keep">${wordRuby(w)}</div><div style="font-size:21px;font-weight:800">${w.vi}</div>
    ${w.hv ? `<span class="hv">Hán Việt: ${w.hv}</span>` : ''}</div></div>${conjTable(w)}
    ${e ? `<div class="exbox"><div class="jp" style="font-size:19px">${furi(e[0])}</div><div class="vi">${e[1]}</div></div>` : ''}
    <div class="row"><button class="btn" id="c-hear">🔊 Nghe từ</button>${e ? '<button class="btn" id="c-ex">🔊 Nghe câu</button>' : '<button id="c-ex" hidden></button>'}${label ? '<button class="btn" id="c-know">Biết rồi</button>' + `<button class="btn pri" id="c-go">${label}</button>` : ''}</div>`;
}

/* ---------- Câu hỏi trắc nghiệm chung ---------- */
function askMC({ head, html, opts, ans, after, say: s, sayNow }) {
  return new Promise(res => {
    let done = false; const list = shuffle([...new Set(opts)]);
    const box = openModal(`${xbtn}<h2>${head}</h2><div class="qbig">${html}</div><div class="qlist">${list.map((o, i) => `<button class="opt" data-i="${i}"><span class="jp">${o}</span></button>`).join('')}</div><div id="q-res"></div>`, { lock: true, onClose: () => { if (!done) res(null); } });
    box.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say)); const sh = box.querySelector('#q-show'); if (sh) sh.onclick = () => { sh.outerHTML = `<b class="jp" style="font-size:26px">${s}</b>`; };
    if (sayNow) setTimeout(() => speak(s), 250);
    box.querySelectorAll('.qlist .opt').forEach(b => b.onclick = () => {
      if (done) return; done = true; const ok = list[+b.dataset.i] === ans; sfx(ok ? 'ok' : 'no');
      box.querySelectorAll('.qlist .opt').forEach(x => { x.disabled = true; if (list[+x.dataset.i] === ans) x.classList.add('good'); }); if (!ok) b.classList.add('bad');
      finishQ(box, ok, after, s, res);
    });
  });
}
function finishQ(box, ok, after, s, res) {
  const r = box.querySelector('#q-res'); r.innerHTML = `<div class="res ${ok ? 'ok' : 'no'}">${ok ? '✅ Đúng rồi!' : '❌ Chưa đúng.'} ${after}</div><div class="row"><button class="btn" id="q-ex">🔊</button><button class="btn pri" id="q-next">Tiếp tục ▶</button></div>`;
  r.querySelector('#q-ex').onclick = () => speak(s); const nx = r.querySelector('#q-next'); nx.onclick = () => { modalClose = null; res(ok); }; nx.focus({ preventScroll: true }); r.scrollIntoView({ block: 'nearest' }); speak(s);
}
function nearWords(w, key, n = 3) {
  const near = GA[w.ga].v.concat(GA[w.ga].r), out = [], used = new Set([w[key]]);
  for (const x of shuffle(near.filter(x => (x.ty || '') === (w.ty || ''))).concat(shuffle(near), shuffle(N5W))) { if (!used.has(x[key]) && x.kana !== w.kana && x.vi !== w.vi) { used.add(x[key]); out.push(x[key]); if (out.length === n) break; } }
  return out;
}
const answerOf = w => `<b class="jp keep">${wordRuby(w)}</b> = ${w.vi}${w.hv ? ` <small>(${w.hv})</small>` : ''}`;
function n5Quiz(w, kind) {
  if (kind === 'pickSprite' && isLearned(w.id) && w.kj) kind = 'read';
  if (kind === 'type' && (/[〜\s、]/.test(w.kana) || w.kana.length > 9)) kind = 'pickKana';
  if (kind === 'read' && w.kj) return askMC({ head: 'Chữ này đọc là gì?', html: `<div class="kana jp" style="font-size:54px">${w.kj}</div>${w.hv ? `<span class="hv">Hán Việt: ${w.hv}</span>` : ''}`, opts: [w.kana, ...nearWords(w, 'kana')], ans: w.kana, after: answerOf(w), say: w.kana });
  if (kind === 'pickKana' || kind === 'read') return askMC({ head: 'Từ này tiếng Nhật là gì?', html: `${vis(w, 84)}<div style="font-weight:800;font-size:20px">${w.vi}</div>`, opts: [w.kana, ...nearWords(w, 'kana')], ans: w.kana, after: answerOf(w), say: w.kana });
  if (kind === 'listen') return askMC({ head: 'Nghe và chọn nghĩa', html: `<button class="btn" data-say="${w.kana}">🔊 Nghe lại</button><button class="btn sm" id="q-show">Hiện chữ</button>`, opts: [w.vi, ...nearWords(w, 'vi')], ans: w.vi, after: answerOf(w), say: w.kana, sayNow: 1 });
  if (kind === 'pickSprite') return askMC({ head: 'Chọn nghĩa đúng', html: `<div class="kana jp">${wordRuby(w)}</div>`, opts: [w.vi, ...nearWords(w, 'vi')], ans: w.vi, after: answerOf(w), say: w.kana, sayNow: 1 });
  return new Promise(res => {
    let done = false, tries = 0;
    const box = openModal(`${xbtn}<h2>Gõ lại từ này</h2><div class="qbig">${vis(w, 84)}<div style="font-weight:800;font-size:20px">${w.vi}</div>${w.hv ? `<span class="hv">Hán Việt: ${w.hv}</span>` : ''}<div class="vi">Gõ bằng bàn phím thường, chữ tự thành kana.</div><input class="kin jp" id="q-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="gõ ở đây…"><button class="btn pri" id="q-ok">Kiểm tra</button></div><div id="q-res"></div>`, { lock: true, onClose: () => { if (!done) res(null); } });
    const inp = box.querySelector('#q-in'), chk = () => {
      if (done) return; const v = canon(toKana(inp.value, true)); if (!v) return; const ok = v === canon(w.kana);
      if (ok || ++tries >= 2) { done = true; inp.disabled = true; sfx(ok ? 'ok' : 'no'); finishQ(box, ok, answerOf(w), w.kana, res); return; }
      sfx('no'); inp.value = ''; box.querySelector('#q-res').innerHTML = `<div class="res no">Thử lại nhé! Từ có ${w.kana.length} ký tự, bắt đầu bằng <b class="jp">${w.kana[0]}</b>.</div>`;
    };
    bindKana(inp, chk); box.querySelector('#q-ok').onclick = chk; setTimeout(() => inp.focus(), 50);
  });
}

/* ---------- Các dạng bài khác ---------- */
function gapQ(raw) {
  const [s, wrong, vi] = raw.split('|'), a = s.match(/【(.+?)】/)[1], full = s.replace(/[【】]/g, '');
  return () => askMC({ head: 'Điền vào chỗ trống', html: `<div class="jp line">${s.split(/【.+?】/).map(x => furi(x, full)).join('<span class="hole"></span>')}</div><div class="vi">${vi}</div>`, opts: [a, ...wrong.split(',')], ans: a, after: `<b class="jp">${furi(full)}</b><br>${vi}`, say: full });
}
function buildQ(s) {
  const toks = s.jp.replace(/[。？！]$/, '').split(' ');
  return () => new Promise(res => {
    let done = false, ans = [], tries = 0; const bank = shuffle(toks.map((t, i) => ({ t, i })));
    const box = openModal(`${xbtn}<h2>Ghép thành câu</h2><div style="font-weight:800;font-size:18px;text-align:center">${s.vi}</div><div class="tiles ans jp" id="bq-a"></div><div class="tiles jp" id="bq-b" style="margin-top:10px"></div><div class="row"><button class="btn pri" id="bq-ok">Kiểm tra</button></div><div id="q-res"></div>`, { lock: true, onClose: () => { if (!done) res(null); } });
    const draw = () => {
      box.querySelector('#bq-a').innerHTML = ans.map((b, i) => `<button class="tile" data-a="${i}">${furi(b.t, s.jp)}</button>`).join(''); box.querySelector('#bq-b').innerHTML = bank.map((b, i) => `<button class="tile ${ans.includes(b) ? 'used' : ''}" data-b="${i}">${furi(b.t, s.jp)}</button>`).join('');
      box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (!done) { ans.splice(+b.dataset.a, 1); draw(); } }); box.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { if (!done && !ans.includes(bank[+b.dataset.b])) { ans.push(bank[+b.dataset.b]); sfx('tap'); draw(); } });
    }; draw();
    box.querySelector('#bq-ok').onclick = () => {
      if (done) return; if (ans.length < toks.length) { box.querySelector('#q-res').innerHTML = '<div class="res no">Còn mảnh chưa dùng.</div>'; return; }
      const ok = ans.map(b => b.t).join(' ') === toks.join(' ');
      if (!ok && ++tries < 2) { sfx('no'); box.querySelector('#q-res').innerHTML = `<div class="res no">Chưa khớp câu mẫu. Câu mẫu mở đầu bằng <b class="jp">${furi(toks[0], s.jp)}</b>, động từ hoặc です nằm cuối.</div>`; return; }
      done = true; sfx(ok ? 'ok' : 'no'); box.querySelector('#bq-ok').hidden = true; finishQ(box, ok, `Câu mẫu: <b class="jp">${furi(s.jp)}</b>`, s.jp, res);
    };
  });
}
const V_AT = n => n === 14 || n === 15 || n === 24 ? ['te'] : n === 17 ? ['nai'] : n === 18 ? ['dic'] : n === 19 || n === 25 ? ['ta'] : n === 13 ? ['tai'] : ['te', 'ta', 'nai', 'dic'];
function conjQ(n) {
  if (n < 8) return null; const adj = n < 13 || (n === 16 && Math.random() < .5);
  if (adj) {
    const pool = N5W.filter(w => (w.ty === 'i' || w.ty === 'na') && w.ga <= n), w = pool[rnd(pool.length)]; if (!w) return null; const f = n === 16 ? 'te' : n < 12 ? 'neg' : ['past', 'pneg'][rnd(2)], c = conjAdj(w.kana, w.ty), r = w.kana.slice(0, -1);
    const wr = [w.kana + 'でした', w.kana + 'じゃ ありません', w.kana + 'くないです', r + 'くないです', r + 'かったです', r + 'くなかったです', w.kana + 'で', r + 'くて', w.kana + 'て'].filter(x => x !== c[f]);
    const like = { neg: /ない|ありません$/, past: /でした|かった/, pneg: /なかった|くない|ありません/, te: /[てで]$/ }[f]; const o = shuffle(wr.filter(x => like.test(x))).concat(wr.filter(x => !like.test(x))).slice(0, 3);
    return () => askMC({ head: `Chia tính từ: ${AFORM[f]}`, html: `<div class="kana jp">${wordRuby(w)}</div><div class="vi">${w.vi} · tính từ ${w.ty === 'i' ? 'い' : 'な'}</div>`, opts: [c[f], ...o], ans: c[f], after: `<b class="jp">${wordRuby(w)} → ${formRuby(w, c[f])}</b>`, say: c[f] });
  }
  const fs = V_AT(n), f = fs[rnd(fs.length)], pool = N5W.filter(w => /^[123]$/.test(w.ty || '') && w.ga <= n && conj(w.kana, w.ty)), w = pool[rnd(pool.length)], c = conj(w.kana, w.ty), st = w.kana.slice(0, -2), b = st.slice(0, -1);
  const cand = { te: ['って', 'んで', 'いて', 'して'].map(x => b + x).concat(st + 'て', st + 'って'), ta: ['った', 'んだ', 'いた', 'した'].map(x => b + x).concat(st + 'た', st + 'った'), nai: [st + 'ない', st + 'らない', b + 'ない', b + 'わない', b + 'かない'], dic: [st + 'る', b + 'る', b + 'う', b + 'く', st + 'する'], tai: [c.dic + 'たい', c.te + 'たい', b + 'たい', c.nai.slice(0, -1) + 'たい'] }[f].filter(x => x !== c[f]);
  return () => askMC({ head: `Chia sang ${FORM[f]}`, html: `<div class="kana jp">${wordRuby(w)}</div><div class="vi">${w.vi} · nhóm ${w.ty}</div>`, opts: [c[f], ...shuffle([...new Set(cand)]).slice(0, 3)], ans: c[f], after: `<b class="jp">${wordRuby(w)} → ${formRuby(w, c[f])}</b>`, say: c[f] });
}
const buildable = n => SENTS.filter(s => s.n === n && s.ex && !/[、「…]/.test(s.jp) && s.jp.split(' ').length >= 3 && s.jp.split(' ').length <= 7);
function drill(n) {
  const q = shuffle(N5G[n].q).map(gapQ).concat(shuffle(buildable(n)).slice(0, 4).map(buildQ));
  if (n >= 8) q.push(conjQ(n), conjQ(n)); shuffle(GA[n].v).slice(0, 3).forEach(w => q.push(() => n5Quiz(w, ['pickKana', 'pickSprite'][rnd(2)])));
  shuffle(GA[n].v.concat(GA[n].r).filter(w => w.kj && !/〜/.test(w.kj))).slice(0, 3).forEach(w => q.push(() => n5Quiz(w, 'read'))); return shuffle(q.filter(Boolean));
}
async function runDrill(list, onDone) {
  if (BUSY) return; BUSY = true; let ok = 0, i = 0;
  try { for (const f of list) { const p = f(), h = modalEl.querySelector('h2'); if (h) h.insertAdjacentHTML('beforeend', ` <small class="cnt">${i + 1}/${list.length}</small>`); const r = await p; if (r === null) return onDone(null); i++; if (r) ok++; } }
  finally { BUSY = false; }
  const pc = Math.round(ok / list.length * 100); award(ok * 3); onDone(pc, ok, list.length);
}
function resultBox(pc, ok, n, again, back) {
  if (pc >= 80) sfx('up');
  const box = openModal(`<h2>Kết quả</h2><div class="qbig"><div style="font-size:52px;font-weight:800;line-height:1.1">${pc}%</div><div>Đúng ${ok}/${n} câu. ${pc >= 80 ? 'Qua ga rồi!' : 'Từ 80% là qua. Xem lại ngữ pháp rồi thử lần nữa nhé.'}</div></div><div class="row"><button class="btn" id="r-again">↻ Làm lại</button><button class="btn pri" id="r-back">Xong</button></div>`, { lock: true });
  box.querySelector('#r-again').onclick = () => { closeModal(); again(); }; box.querySelector('#r-back').onclick = () => { closeModal(); back(); };
}
function startDrill(n) { runDrill(drill(n), (pc, ok, t) => { if (pc === null) return openGa(n, 'q'); SAVE.n5.best[n] = Math.max(SAVE.n5.best[n] || 0, pc); save(); resultBox(pc, ok, t, () => startDrill(n), () => openGa(n, 'q')); }); }
function startExam(max) {
  const ns = Array.from({ length: max }, (_, i) => i + 1), q = shuffle(ns.flatMap(n => N5G[n].q)).slice(0, 8).map(gapQ), b = shuffle(ns.flatMap(buildable)).slice(0, 4).map(buildQ), v = shuffle(ns.flatMap(n => GA[n].v)).slice(0, 6).map(w => () => n5Quiz(w, ['pickKana', 'pickSprite', 'read', 'read'][rnd(4)]));
  runDrill([...v, ...q, ...b, conjQ(max), conjQ(max)].filter(Boolean), (pc, ok, t) => { if (pc === null) return openLine(); if (max === 25) { SAVE.n5.exam = Math.max(SAVE.n5.exam || 0, pc); save(); } resultBox(pc, ok, t, () => startExam(max), openLine); });
}

/* ---------- Học từ theo lượt ---------- */
async function learnBatch(n, key) {
  if (BUSY) return; const list = GA[n][key].filter(w => !isLearned(w.id)).slice(0, 6); if (!list.length) return; BUSY = true; let got = 0;
  try {
    const quiz = [];
    for (const w of list) {
      const r = await new Promise(res => {
        const box = openModal(cardHTML(w, 'Tiếp →'), { lock: true, onClose: () => res(null) }), q = s => box.querySelector(s); q('h2');
        q('#c-hear').onclick = () => speak(w.kana); q('#c-ex').onclick = () => { const e = exampleOf(w); if (e) speak(e[0]); }; q('#c-go').onclick = () => { modalClose = null; res(1); }; if (q('#c-know')) q('#c-know').onclick = () => { modalClose = null; res(2); }; setTimeout(() => speak(w.kana), 250);
      });
      if (r === null) return; if (r === 2) { learnWord(w.id); Object.assign(SAVE.words[w.id], { box: 4, due: Date.now() + INTV[4] }); save(); got++; } else quiz.push(w);
    }
    const q2 = quiz.map(w => [w, 0]).concat(shuffle(quiz).map(w => [w, 1])), missed = {};
    while (q2.length) {
      const [w, k] = q2.shift(), r = await quizWord(w, k ? (w.p === 'n5' && w.kj && Math.random() < .5 ? 'read' : 'pickKana') : 'pickSprite', false); if (r === null) return;
      if (!r) { if ((missed[w.id] = (missed[w.id] || 0) + 1) < 4) q2.push([w, k]); } else if (k && !isLearned(w.id)) { learnWord(w.id); award(5); got++; }
    }
    sfx('up');
  } finally { BUSY = false; updateHUD(); if (got) toast(`🌈 Nhặt thêm ${got} từ ở ga ${n}`); openGa(n, key); }
}

/* ---------- Màn hình tuyến tàu và từng ga ---------- */
const gaPct = n => { const a = GA[n].v; return Math.round(a.filter(w => isLearned(w.id)).length / a.length * 100); };
function openLine() {
  const got = N5W.filter(w => isLearned(w.id)).length;
  const box = openModal(`${xbtn}<h2>🚃 Tuyến tàu N5</h2><p class="lead">25 ga, <b>${N5W.length}</b> từ và <b>${Object.values(N5G).reduce((a, g) => a + g.g.length, 0)}</b> mẫu ngữ pháp. Bạn đã nhặt ${got} từ. Ga nào cũng mở sẵn, đi theo thứ tự thì dễ hơn.</p>
    <input class="kin find" id="ln-q" autocomplete="off" autocapitalize="off" placeholder="Tra từ: kana, chữ Hán, Hán Việt hoặc nghĩa"><div id="ln-r"></div>
    <div class="line25" id="ln-g">${Object.values(GA).map(G => { const p = gaPct(G.n), b = SAVE.n5.best[G.n] || 0; return `<button class="ga ${b >= 80 ? 'pass' : ''}" data-n="${G.n}"><b>${G.n}</b><span>${G.t}<small>${N5G[G.n].g.length} mẫu câu · ${G.v.length + G.r.length} từ${b ? ` · bài tập ${b}%` : ''}</small><i class="bar"><i style="width:${p}%"></i></i></span></button>`; }).join('')}</div>
    <h3>Thi thử 20 câu</h3><div class="row" style="justify-content:flex-start;margin-top:0"><button class="btn" data-x="7">Ga 1–7</button><button class="btn" data-x="13">Ga 1–13</button><button class="btn" data-x="19">Ga 1–19</button><button class="btn pri" data-x="25">Cả tuyến</button></div>${SAVE.n5.exam ? `<p class="vi">Điểm cao nhất cả tuyến: ${SAVE.n5.exam}%</p>` : ''}`);
  box.classList.add('wide'); box.querySelectorAll('[data-n]').forEach(b => b.onclick = () => openGa(+b.dataset.n)); box.querySelectorAll('[data-x]').forEach(b => b.onclick = () => startExam(+b.dataset.x));
  const q = box.querySelector('#ln-q'); q.oninput = () => {
    const s = q.value.trim().toLowerCase(), r = box.querySelector('#ln-r'); box.querySelector('#ln-g').hidden = !!s; if (!s) { r.innerHTML = ''; return; }
    const k = /[a-z]/.test(s) ? canon(toKana(s, true)) : canon(s), plain = t => t.toLowerCase(), hits = N5W.filter(w => plain(w.vi).includes(s) || (w.kj || '').includes(s) || (k && !/[a-z]/.test(k) && canon(w.kana).startsWith(k)) || (w.hv || '').includes(s)).slice(0, 40);
    r.innerHTML = hits.length ? wordRows(hits) : '<p>Không tìm thấy từ này trong tuyến N5.</p>'; bindRows(r, openLine);
  };
}
const wordRows = list => `<div class="wl">${list.map(w => `<button class="wr ${isLearned(w.id) ? 'got' : ''}" data-w="${N5W.indexOf(w)}">${vis(w, 38)}<span><b class="jp">${wordRuby(w)}</b><small>${w.vi}</small></span></button>`).join('')}</div>`;
function bindRows(root, back) { root.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const w = N5W[+b.dataset.w]; showInfo(w); modalClose = back; }); }
function openGa(n, tab = 'v') {
  const G = GA[n], D = N5G[n], left = k => G[k].filter(w => !isLearned(w.id)).length;
  const tabs = [['v', 'Từ vựng'], ['r', 'Tham khảo'], ['g', 'Ngữ pháp'], ['d', 'Hội thoại'], ['q', 'Bài tập']]; let h = '';
  if (tab === 'v' || tab === 'r') h = `${tab === 'r' ? `<h3>${G.rt}</h3>` : ''}<div class="row" style="justify-content:space-between;align-items:center;margin:0 0 10px"><span>Đã nhặt ${G[tab].length - left(tab)}/${G[tab].length} từ</span>${left(tab) ? `<button class="btn pri" id="ga-learn">▶ Học ${Math.min(6, left(tab))} từ tiếp</button>` : '<b>Đã nhặt hết 🌈</b>'}</div>${wordRows(G[tab])}`;
  if (tab === 'g') { SAVE.n5.read[n] = 1; save(); h = D.g.map(g => `<div class="gp"><h3 class="jp">${g[0]}</h3><p>${g[1]}</p>${g[2].map(e => `<div class="ex"><button class="btn sm" data-say="${e[0]}" aria-label="Nghe">🔊</button><div><div class="jp">${furi(e[0])}</div><small>${e[1]}</small></div></div>`).join('')}</div>`).join(''); }
  if (tab === 'd') h = `<p class="lead">Bấm vào câu để nghe. Che phần dịch để thử đoán nghĩa trước.</p><button class="chip" id="ga-hide">Ẩn dịch</button><div class="dlg">${D.d.map(d => `<button class="say ${d[0] === 'me' ? 'me' : ''}" data-say="${d[1]}"><img class="pix" src="${sprURL(WHO[d[0]].spr, 3)}" alt=""><span><small>${WHO[d[0]].vi}</small><b class="jp">${furi(d[1])}</b><em>${d[2]}</em></span></button>`).join('')}</div>`;
  if (tab === 'q') h = `<p class="lead">Điền trợ từ, ghép câu${n >= 8 ? ', chia từ' : ''}, đọc chữ Hán và nhớ từ của ga này. Đúng từ 80% là qua ga.</p><div class="qbig"><div style="font-size:44px;font-weight:800">${SAVE.n5.best[n] ? SAVE.n5.best[n] + '%' : 'Chưa làm'}</div><button class="btn pri" id="ga-go">▶ Làm bài</button></div>`;
  const box = openModal(`${xbtn}<button class="chip" id="ga-back">◀ Tuyến N5</button><button class="chip ${SAVE.set.furi !== false ? 'on' : ''}" id="ga-furi">Furigana</button><h2 style="margin-top:8px">Ga ${n}. ${G.t}</h2><div class="tabs">${tabs.map(([k, l]) => `<button class="chip ${k === tab ? 'on' : ''}" data-t="${k}">${l}</button>`).join('')}</div>${h}
    <div class="row" style="justify-content:space-between">${n > 1 ? `<button class="btn sm" data-g="${n - 1}">◀ Ga ${n - 1}</button>` : '<span></span>'}${n < 25 ? `<button class="btn sm" data-g="${n + 1}">Ga ${n + 1} ▶</button>` : ''}</div>`);
  box.classList.add('wide'); const q = s => box.querySelector(s); q('#ga-back').onclick = openLine; q('#ga-furi').onclick = e => { SAVE.set.furi = SAVE.set.furi === false; save(); updateHUD(); e.target.classList.toggle('on'); };
  box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => openGa(n, b.dataset.t)); box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => openGa(+b.dataset.g, tab)); box.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  if (q('#ga-learn')) q('#ga-learn').onclick = () => learnBatch(n, tab); if (q('#ga-go')) q('#ga-go').onclick = () => startDrill(n); if (q('#ga-hide')) q('#ga-hide').onclick = e => { const o = q('.dlg').classList.toggle('hid'); e.target.textContent = o ? 'Hiện dịch' : 'Ẩn dịch'; };
  bindRows(box, () => openGa(n, tab));
}
$('#b-n5').onclick = () => { if (!MODE.lock && !BUSY) { ac(); openLine(); } };
start();
