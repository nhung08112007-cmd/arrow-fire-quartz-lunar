/* にゃんこ日本語茶屋 — điều hướng, sổ từ, đọc dọc, kiểm tra, bản đồ.
   Địa chỉ: #chaya · #tango[-bài] · #dokkai[-bài đọc] · #renshuu[-bài] · #tour */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $('#view'), pop = $('#pop'), dlg = $('#dlg');

/* ---------- lưu tiến độ ---------- */
const KEY = 'nyanko-chaya-v1';
const S = { w: {}, quiz: {}, read: {}, fresh: [], furi: true, slow: false, snd: true, last: '' };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (_) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) {} };

const WORDS = LESSONS.flatMap(l => l.words.map(w => ({ id: w[0], jp: w[1], kana: w[2], ro: w[3], vi: w[4], ex: w[5], exVi: w[6], l })));
const wordOf = id => WORDS.find(w => w.id === id), lesson = id => LESSONS.find(l => l.id === id), reading = id => READINGS.find(r => r.id === id);
const PASS = 6, passed = l => (S.quiz[l.id] || 0) >= PASS;
const STICKERS = [...LESSONS.map(l => ({ ...l.sticker, on: () => passed(l), from: `Bài “${l.vi}”`, href: '#renshuu-' + l.id })), ...READINGS.map(r => ({ ...r.sticker, key: 'r-' + r.id, on: () => !!S.read[r.id], from: `Bài đọc “${r.vi}”`, href: '#dokkai-' + r.id }))].map(s => ({ key: s.art, ...s }));

/* ---------- chữ ---------- */
const HAN = '[\\u4e00-\\u9fff々]+', RB = new RegExp(`(${HAN})\\[([^\\]]+)\\]`, 'g');
const ruby = s => s.replace(RB, '<ruby>$1<rt>$2</rt></ruby>');
const plain = s => s.replace(/\{([^|}]+)\|[^}]*\}/g, '$1').replace(RB, '$1');
const gloss = s => ruby(s.replace(/\{([^|}]+)\|([^}]*)\}/g, (_, a, b) => `<span class="w" role="button" tabindex="0" aria-expanded="false" data-w="${a}" data-m="${b}">${a}</span>`)
  .replace(/(data-w="[^"]*")/g, m => m.replace(/\[/g, '〔').replace(/\]/g, '〕')));
const unw = s => s.replace(/〔/g, '[').replace(/〕/g, ']');
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const J = s => `<span lang="ja">${ruby(s)}</span>`;

/* ---------- giọng đọc & tiếng dập dấu ---------- */
const TTS = window.speechSynthesis;
let voice = null, warned = false, run = 0;
const pick = () => { const v = TTS ? TTS.getVoices().filter(v => /^ja/i.test(v.lang)) : []; voice = v.find(x => /google|kyoko|nanami|o-ren|natural/i.test(x.name)) || v[0] || null; };
if (TTS) { pick(); TTS.addEventListener?.('voiceschanged', pick); }
function speak(text, end, slow = S.slow) {
  if (!TTS || !window.SpeechSynthesisUtterance) { note('Trình duyệt này không có giọng đọc. Bạn thử Chrome, Edge hoặc Safari nhé.'); return false; }
  if (!voice) pick();
  if (!voice && TTS.getVoices().length && !warned) { warned = true; note('Máy chưa có giọng tiếng Nhật. Hãy thêm giọng 日本語 trong phần cài đặt ngôn ngữ của máy.'); }
  const u = new SpeechSynthesisUtterance(plain(text));
  u.lang = 'ja-JP'; u.rate = slow ? .55 : .92; if (voice) u.voice = voice;
  if (end) { u.onend = end; u.onerror = end; }
  TTS.speak(u); speak.u = u; return true;
}
const hush = () => { run++; TTS?.cancel(); };
const talk = t => { hush(); speak(t); };
let AC;
function thunk(ok) {
  if (!S.snd) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume();
    const t = AC.currentTime + (ok ? .14 : 0), o = AC.createOscillator(), v = AC.createGain();
    o.type = ok ? 'sine' : 'triangle'; o.frequency.setValueAtTime(ok ? 190 : 170, t); o.frequency.exponentialRampToValueAtTime(ok ? 48 : 110, t + .14);
    v.gain.setValueAtTime(ok ? .7 : .18, t); v.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(v).connect(AC.destination); o.start(t); o.stop(t + .22);
    if (ok) [880, 1320].forEach((f, i) => { const b = AC.createOscillator(), h = AC.createGain(), s = t + .16 + i * .08; b.frequency.value = f; h.gain.setValueAtTime(.0001, s); h.gain.linearRampToValueAtTime(.1, s + .01); h.gain.exponentialRampToValueAtTime(.001, s + .3); b.connect(h).connect(AC.destination); b.start(s); b.stop(s + .32); });
  } catch (_) {}
}
let nt; function note(t) { $('#say').textContent = t; clearTimeout(nt); nt = setTimeout(() => $('#say').textContent = '', 4200); }

const spk = (t, label = 'Nghe') => `<button class="spk" data-say="${t}" aria-label="${label}">${Art.speaker()}</button>`;
const seal = () => Art.hanko('よくできました', ['よく', 'でき', 'ました']);

/* ---------- khung quán ---------- */
$('#roof').innerHTML = `<defs><linearGradient id="roofg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#CF6A5B"/><stop offset="1" stop-color="#E8998A"/></linearGradient></defs><g stroke="#4A3728" stroke-width="3" stroke-linejoin="round"><path d="M70,6 H930 L1000,132 H0Z" fill="url(#roofg)" vector-effect="non-scaling-stroke"/>${Array.from({ length: 25 }, (_, i) => `<path d="M${70 + (i + 1) * 33},6 L${(i + 1) * 38.4},132" stroke="#B4574A" vector-effect="non-scaling-stroke"/>`).join('')}${[[42, 50], [92, 24]].map(([y]) => { const a = 70 - (y - 6) / 126 * 70; return `<path d="M${a - 6},${y} H${1006 - a} V${y + 9} H${a - 6}Z" fill="#F0D6AE" vector-effect="non-scaling-stroke"/>`; }).join('')}<path d="M-4,130 H1004 V146 H-4Z" fill="#DDB48D" vector-effect="non-scaling-stroke"/></g>`;
$$('[data-art]').forEach(e => e.innerHTML = Art[e.dataset.art]());
$('#seal').innerHTML = Art.hanko('にゃんこ', ['にゃ', 'んこ']);
const TABS = [['chaya', '茶屋', 'Quầy bài', 'tea'], ['tango', '単語', 'Sổ từ', 'memo'], ['dokkai', '読解', 'Góc đọc', 'read'], ['renshuu', '練習', 'Đóng dấu', 'quiz'], ['tour', '日本ツアー', 'Bản đồ', 'tour']];
$('#noren').innerHTML = TABS.map(([h, j, v, a]) => `<a href="#${h}" data-t="${h}">${Art.tab(a)}<b lang="ja">${j}</b><i>${v}</i></a>`).join('');

function tools() {
  $('#tools').innerHTML = `<button class="btn" id="t-furi" aria-pressed="${S.furi}"><i class="dot"></i>Furigana</button><button class="btn" id="t-slow" aria-pressed="${S.slow}"><i class="dot"></i>Đọc chậm</button><button class="btn" id="t-snd" aria-pressed="${S.snd}"><i class="dot"></i>Tiếng dấu</button><button class="btn" id="t-kana"><span lang="ja">あ</span>Bảng chữ cái</button>`;
  document.body.classList.toggle('nofuri', !S.furi);
}
$('#tools').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 't-kana') return kana('h');
  const k = { 't-furi': 'furi', 't-slow': 'slow', 't-snd': 'snd' }[b.id];
  S[k] = !S[k]; save(); b.setAttribute('aria-pressed', S[k]); document.body.classList.toggle('nofuri', !S.furi); closePop();
});

/* ---------- 茶屋: tủ bánh ---------- */
function chaya() {
  const n = LESSONS.filter(passed).length, next = LESSONS.find(l => !passed(l)), NY = ['にゃ', 'にゃー', 'もぐもぐ', 'にゃ', 'にゃ', 'もぐもぐ', 'にゃー', 'にゃ'];
  const dish = (l, i) => `<a class="dish" href="#tango-${l.id}" aria-label="Bài ${l.vi}, trình độ ${l.lv}${passed(l) ? ', đã đạt' : ''}"><span class="bub" lang="ja" aria-hidden="true">にゃ!</span><span class="nya" lang="ja" aria-hidden="true">${NY[i]}</span>
    <span class="set">${Art.food(l.food)}<span class="tate" lang="ja">${ruby(l.jp)}</span></span>${passed(l) ? `<span class="done">${Art.pawstamp()}</span>` : ''}<span class="name"><small>${l.lv}</small>${l.vi}</span></a>`;
  view.innerHTML = `<section class="greet">${Art.master()}<div><h1><span lang="ja">いらっしゃいませ!</span> Hôm nay bạn dùng món nào?</h1><p>Mỗi đĩa trên kệ là một bài học. Đã thưởng thức ${n}/${LESSONS.length} đĩa.</p>${next ? `<a class="btn y" href="#tango-${next.id}">${n ? 'Học tiếp' : 'Bắt đầu'}: ${next.vi}</a>` : `<a class="btn y" href="#tour">Bạn đã nếm hết thực đơn! Xem bản đồ</a>`}</div></section>
  <section class="case" aria-label="Tủ bánh bài học"><div class="tier">${LESSONS.slice(0, 4).map(dish).join('')}</div><div class="tier">${LESSONS.slice(4).map((l, i) => dish(l, i + 4)).join('')}</div></section>`;
}

/* ---------- 単語: sổ ghi chú ---------- */
const DAY = 864e5, STEP = [1, 3, 7, 14, 30];
const due = () => WORDS.filter(w => S.w[w.id] && S.w[w.id].due <= Date.now());
let deck = { key: '', q: [], tot: 0, n: 0 };
function startDeck(key) { const ws = key === 'on' ? due() : lesson(key).words.map(w => wordOf(w[0])); deck = { key, q: ws.map(w => w.id), tot: ws.length, n: 0 }; }
function tango(id) {
  if (id !== 'on' && !lesson(id)) id = lesson(S.last) ? S.last : LESSONS[0].id;
  if (id !== 'on') { S.last = id; save(); }
  if (deck.key !== id || !deck.q.length) startDeck(id);
  paintMemo();
}
function paintMemo() {
  const id = deck.key, cur = wordOf(deck.q[0]), L = id === 'on' ? (cur ? cur.l : null) : lesson(id), nDue = due().length;
  const tabs = `<nav class="tabs" aria-label="Chọn bài">${LESSONS.map(l => `<a href="#tango-${l.id}" ${l.id === id ? 'aria-current="true"' : ''}>${passed(l) ? Art.pawstamp() : ''}${l.vi}</a>`).join('')}<a href="#tango-on" ${id === 'on' ? 'aria-current="true"' : ''}>Cần ôn (${nDue})</a></nav>`;
  if (!L) {
    view.innerHTML = tabs + `<div class="collage" style="grid-template-columns:1fr"><section class="cell kraft intro">${Art.steamer()}<div class="slip"><h2>Chưa có thẻ nào cần ôn</h2><p>Khi học thẻ, bấm một bé onigiri để quán nhớ lúc nào nên mời bạn ôn lại.</p></div><a class="btn y" href="#chaya">Chọn món mới</a></section></div>`;
    $('.steam', view); $('.intro>.art', view).style.maxWidth = '260px'; return fixTabs();
  }
  const G = L.gram;
  view.innerHTML = tabs + `<div class="collage">
  <section class="cell kraft intro"><div class="mini"><span class="w" lang="ja">${ruby(L.jp)}</span><span lang="ja">${L.lv}</span></div>
    <div class="duo">${Art.master()}${Art.steamer()}</div>
    <div class="slip"><h1 style="font-size:23px;line-height:1.3">${L.vi}</h1><p>${L.goal}</p><p style="font-size:15px;margin-top:4px">Món hôm nay: ${J(L.foodJp)}, ${L.foodVi[0].toLowerCase() + L.foodVi.slice(1)}</p></div>
    <a class="btn red" href="#renshuu-${L.id}">Làm bài kiểm tra, xin con dấu</a></section>
  <section class="cell kraft" id="deck"></section>
  <section class="cell dots"><h2>Ba chữ Hán của bài</h2><div class="kj">${L.kanji.map(k => `<article><div class="ch" lang="ja">${k[0]}</div><div><b>${k[1]}</b> · ${k[4]}<p class="on">On: ${k[2]}<br>Kun: ${k[3]}</p><p>${k[5]}</p></div></article>`).join('')}</div></section>
  <section class="cell ging-y"><div class="zig note" data-zig="#F8DBDF"><h3 lang="ja">${ruby(G.t)}</h3><span class="pat">${ruby(G.s)}</span><p>${G.vi}</p><ul>${G.ex.map(e => `<li><p lang="ja">${ruby(e[0])}</p><p>${e[1]}</p>${spk(e[0], 'Nghe câu ví dụ')}</li>`).join('')}</ul><p class="tip"><span>${ruby(G.tip)}</span></p></div><span class="bcat">${Art.breadcat()}</span></section>
  <section class="cell ging-b" style="grid-column:1/-1"><h2>Danh sách từ</h2><ul class="wl">${L.words.map(w => { const s = S.w[w[0]]; return `<li><button class="go" data-go="${w[0]}">${Art.icon(w[0])}<span class="jp" lang="ja">${ruby(w[1])}</span><span>${w[4]}</span></button>${s ? `<span class="lv" title="Mức nhớ">${Art.onigiri(s.r)}</span>` : ''}${spk(w[1], 'Nghe ' + w[2])}</li>`; }).join('')}</ul></section></div>`;
  paintCard(); zig(); fixTabs();
}
function fixTabs() { const a = $('.tabs [aria-current]'); if (a) a.parentNode.scrollLeft = a.offsetLeft - 40; }
function paintCard() {
  const box = $('#deck'), w = wordOf(deck.q[0]); if (!box) return;
  if (!w) {
    const L = lesson(deck.key);
    box.innerHTML = `<div class="result" style="margin:20px auto;max-width:560px">${Art.steamer()}<h2>Hết xấp thẻ rồi!</h2><p>${L ? 'Bạn đã đi qua cả bài. Giờ xin con dấu nhé?' : 'Bạn đã ôn xong các thẻ tới hạn.'}</p><div class="row">${L ? `<a class="btn red" href="#renshuu-${L.id}">Làm bài kiểm tra</a>` : '<a class="btn red" href="#chaya">Về quầy</a>'}<button class="btn" id="again">Học lại xấp này</button></div></div>`;
    $('.result>.art', box).style.maxWidth = '230px'; return;
  }
  const d = new Date();
  const top = `<div class="top"><span>Thẻ ${Math.min(deck.n + 1, deck.tot)}/${deck.tot}</span><span class="date" lang="ja"><b>${d.getMonth() + 1}</b>月<b>${d.getDate()}</b>日</span></div>`;
  box.innerHTML = `<div class="flip" id="flip"><div class="inner">
   <div class="face fr"><div class="sheet">${top}${Art.icon(w.id)}<div class="big" lang="ja">${ruby(w.jp)}</div><div class="acts"><button class="btn" data-say="${w.jp}">${Art.speaker()}Nghe</button><button class="btn y" data-flip>Lật thẻ</button></div></div></div>
   <div class="face bk" inert><div class="sheet">${top}<p class="m">${w.vi}</p><p class="rd"><span lang="ja">${w.kana}</span> · ${w.ro}</p><div class="ex"><p lang="ja">${ruby(w.ex)}</p><p>${w.exVi}</p></div><div class="acts"><button class="btn" data-say="${w.ex}">${Art.speaker()}Nghe câu</button><button class="btn y" data-flip>Lật lại</button></div></div></div></div></div>
  <div class="rate" role="group" aria-label="Bạn nhớ từ này tới đâu?">${['Chưa nhớ', 'Hơi nhớ', 'Thuộc làu'].map((t, i) => `<button data-r="${i}">${Art.onigiri(i)}<span>${t}</span></button>`).join('')}</div><p class="hint">Bàn phím: phím cách để lật, 1 2 3 để chấm.</p>`;
}
const flip = () => { const f = $('#flip'); if (!f) return; const on = f.classList.toggle('on'); $('.fr', f).inert = on; $('.bk', f).inert = !on; };
function rate(r) {
  const id = deck.q.shift(); if (!id) return;
  const o = S.w[id] || { lv: 0 }, lv = r === 2 ? Math.min(o.lv + 1, 5) : r === 1 ? o.lv : 0;
  S.w[id] = { r, lv, due: Date.now() + (r === 2 ? STEP[lv - 1] * DAY : r === 1 ? DAY : 0) }; save();
  if (r === 0) deck.q.splice(Math.min(2, deck.q.length), 0, id); else deck.n++;
  hush();
  if (deck.key === 'on' && deck.q[0]) { const y = scrollY; paintMemo(); scrollTo({ top: y, behavior: 'instant' }); } else {
    paintCard();
    const li = $(`[data-go="${id}"]`)?.parentNode; if (li) { let s = $('.lv', li); if (!s) { s = document.createElement('span'); s.className = 'lv'; $('.spk', li).before(s); } s.innerHTML = Art.onigiri(r); }
  }
  $('.fr [data-flip]')?.focus({ preventScroll: true });
}

/* tờ note viền răng cưa: vẽ mép theo đúng cỡ thật */
const ro = new ResizeObserver(es => es.forEach(e => edge(e.target)));
function edge(el) {
  const w = el.offsetWidth, h = el.offsetHeight, a = 8, step = 19; if (!w) return;
  const line = (n, f) => Array.from({ length: n * 2 }, (_, i) => f((i + 1) / (n * 2), i % 2 ? 0 : a)).join('');
  const nx = Math.round((w - 6) / step), ny = Math.round((h - 6) / step), W = w - 6, H = h - 6, P = (x, y) => `L${(x + 3).toFixed(1)},${(y + 3).toFixed(1)}`;
  const d = 'M3,3' + line(nx, (t, o) => P(W * t, o)) + line(ny, (t, o) => P(W - o, H * t)) + line(nx, (t, o) => P(W - W * t, H - o)) + line(ny, (t, o) => P(o, H - H * t)) + 'Z';
  let s = $('svg.edge', el); if (!s) { el.insertAdjacentHTML('afterbegin', '<svg class="edge" aria-hidden="true"><defs><pattern id="sw" width="150" height="120" patternUnits="userSpaceOnUse"><g fill="none" stroke="#FBE18F" stroke-width="3.4" opacity=".8" stroke-linecap="round"><path d="M28,28q4,-6 8,0t-6,9q-11,-1 -10,-12q5,-13 19,-8"/><path d="M112,82q4,-6 8,0t-6,9q-11,-1 -10,-12q5,-13 19,-8"/></g></pattern></defs><path class="s"/><path class="a"/><path class="b"/></svg>'); s = $('svg.edge', el); }
  $('.s', s).setAttribute('transform', 'translate(3 3)'); $('.s', s).setAttribute('fill', 'rgba(74,55,40,.16)');
  $('.a', s).setAttribute('fill', el.dataset.zig);
  const b = $('.b', s); b.setAttribute('fill', 'url(#sw)'); b.setAttribute('stroke', '#4A3728'); b.setAttribute('stroke-width', '2'); b.setAttribute('stroke-linejoin', 'round');
  $$('path.s,path.a,path.b', s).forEach(p => p.setAttribute('d', d));
}
const zig = () => { ro.disconnect(); $$('.zig').forEach(e => ro.observe(e)); };

/* ---------- 読解: đọc chữ dọc ---------- */
let rq = null;
function dokkai(id) {
  const R = reading(id) || READINGS[0];
  if (!rq || rq.id !== R.id) rq = { id: R.id, i: 0, bad: 0, qs: R.quiz.map(q => ({ q, ops: shuffle(q[1]) })) };
  view.innerHTML = `<nav class="tabs" aria-label="Chọn bài đọc">${READINGS.map(r => `<a href="#dokkai-${r.id}" ${r === R ? 'aria-current="true"' : ''}>${S.read[r.id] ? Art.pawstamp() : ''}${r.vi}</a>`).join('')}</nav>
  <div class="collage read"><section class="cell vtext ${R.bg}"><div class="vwrap" lang="ja" tabindex="0" aria-label="Bài đọc viết dọc, đọc từ phải sang trái"><h2>${ruby(R.jp)}</h2>${R.s.map((s, i) => `<p data-s="${i}">${gloss(s[0])}</p>`).join('')}</div>
   <div class="rtools"><button class="btn red" id="playall">${Art.speaker()}<span>Nghe cả bài</span></button><button class="btn y" id="tr" aria-expanded="false" aria-controls="trans">Xem bản dịch</button></div></section>
  <section class="cell ging-b cloth"><span class="nya" lang="ja" style="left:8%;top:12%">もぐもぐ</span><span class="nya" lang="ja" style="right:9%;top:16%">にゃー</span>${Art.food(R.food)}</section>
  <section class="cell woodb" id="trans" hidden style="grid-column:1/-1"><div class="slip trans" style="max-width:none"><ol>${R.s.map(s => `<li>${s[1]}</li>`).join('')}</ol></div></section>
  <section class="cell kraft"><h2>Từ trong bài</h2><div class="slip" style="max-width:none;display:flex;flex-wrap:wrap;gap:4px 18px">${glossList(R).map(([a, b]) => `<span style="font-size:16px;line-height:2"><span lang="ja" style="font-size:18px">${ruby(a)}</span> ${b}</span>`).join('')}</div></section>
  <section class="cell ging-y" id="rq"></section></div>`;
  paintRQ(R);
}
const glossList = R => { const m = new Map(); R.s.forEach(s => { for (const x of s[0].matchAll(/\{([^|}]+)\|([^}]*)\}/g)) if (!m.has(x[1])) m.set(x[1], x[2]); }); return [...m]; };
function paintRQ(R) {
  const box = $('#rq'), c = rq.qs[rq.i];
  if (!c) {
    const ok = !rq.bad, s = STICKERS.find(s => s.key === 'r-' + R.id);
    box.innerHTML = `<div class="result">${ok ? `<div class="stamp">${seal()}</div><h2>Đọc hiểu trọn bài!</h2><p>Sticker ${s.vi} đã lên bản đồ.</p><a class="btn y" href="#tour">Xem bản đồ</a>` : `<h2>Gần được rồi</h2><p>Cần đúng cả hai câu ngay lần đầu để nhận sticker ${s.vi}.</p>`}<button class="btn" id="rredo">Trả lời lại</button></div>`; return;
  }
  box.innerHTML = `<h2>Hiểu bài chưa? (${rq.i + 1}/${rq.qs.length})</h2><div class="slip" style="max-width:none"><p lang="ja" style="font-size:19px;line-height:1.9">${ruby(c.q[0])}</p></div><div class="ops">${c.ops.map((o, i) => `<button class="op" data-rq="${i}" lang="ja" style="font-size:17px">${ruby(o)}</button>`).join('')}</div><div id="rqa"></div>`;
}
function playAll(btn) {
  if (btn.dataset.on) { hush(); return stopPlay(); }
  hush(); const me = run, ps = $$('.vwrap p'); btn.dataset.on = 1; $('span', btn).textContent = 'Dừng đọc';
  const R = reading(rq.id); let i = 0;
  const step = () => {
    if (me !== run) return; ps.forEach(p => p.classList.remove('now'));
    if (i >= R.s.length) return stopPlay();
    const p = ps[i], v = $('.vwrap'), a = p.getBoundingClientRect(), b = v.getBoundingClientRect();
    p.classList.add('now'); if (a.left < b.left || a.right > b.right) v.scrollBy({ left: a.right - b.right + 24, behavior: 'smooth' });
    if (!speak(R.s[i++][0], () => setTimeout(step, 260))) stopPlay();
  }; step();
}
function stopPlay() { const b = $('#playall'); if (b) { delete b.dataset.on; $('span', b).textContent = 'Nghe cả bài'; } $$('.now').forEach(p => p.classList.remove('now')); }

let popFor = null;
function openPop(w) {
  if (popFor === w) return closePop(); closePop(); popFor = w; w.setAttribute('aria-expanded', 'true');
  const jp = unw(w.dataset.w);
  pop.innerHTML = `<div class="row" style="flex-wrap:nowrap"><b lang="ja">${jp.replace(RB, '<ruby>$1<rt style="display:revert">$2</rt></ruby>')}</b>${spk(jp)}</div><p>${w.dataset.m}</p>`;
  pop.hidden = false; const r = w.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight, W = document.documentElement.clientWidth;
  let x = r.left - pw - 14; if (x < 10) x = Math.min(r.right + 12, W - pw - 14); x = Math.max(10, x);
  let y = Math.min(r.top, innerHeight - ph - 16); pop.style.left = x + scrollX + 'px'; pop.style.top = Math.max(8, y) + scrollY + 'px';
}
function closePop() { if (popFor) popFor.setAttribute('aria-expanded', 'false'); popFor = null; pop.hidden = true; }

/* ---------- 練習: kiểm tra đóng dấu ---------- */
let Q = null;
const hasKanji = w => /[\u4e00-\u9fff]/.test(w.jp);
function makeQuiz(L) {
  const ws = shuffle(WORDS.filter(w => w.l === L)), other = (w, k) => { const seen = new Set([w[k]]), out = []; for (const x of [...shuffle(ws), ...shuffle(WORDS)]) if (!seen.has(x[k])) { seen.add(x[k]); out.push(x[k]); if (out.length === 3) break; } return out; };
  const kw = ws.filter(hasKanji), rd = kw[0], pool = ws.filter(w => w !== rd);
  const mk = (type, ask, t, a, bad, why, say) => ({ type, ask, t, ops: shuffle([a, ...bad]), a, why, say });
  const why = w => `${w.jp} (${w.ro}) = ${w.vi}`;
  const qs = [
    ...pool.slice(0, 2).map(w => mk('jv', 'Từ này nghĩa là gì?', w.jp, w.vi, other(w, 'vi'), why(w), w.jp)),
    ...pool.slice(2, 4).map(w => mk('vj', 'Tiếng Nhật nói thế nào?', w.vi, w.jp, other(w, 'jp'), why(w), w.jp)),
    mk('rd', 'Chữ này đọc là gì?', plain(rd.jp), rd.kana, other(rd, 'kana'), why(rd), rd.jp),
    mk('ls', 'Nghe rồi chọn nghĩa đúng', '', pool[4].vi, other(pool[4], 'vi'), why(pool[4]), pool[4].jp),
    ...L.quiz.map(q => mk('gr', 'Chọn câu trả lời đúng', q[0], q[1][0], q[1].slice(1), q[2])),
  ];
  return { L, qs, i: 0, res: [], ans: null };
}
function renshuu(id) {
  const L = lesson(id);
  if (!L) {
    view.innerHTML = `<div class="head">${Art.master()}<div><h1>Đóng dấu kiểm tra</h1><p>Mỗi bài 8 câu. Đúng từ ${PASS} câu là được đóng dấu và nhận một sticker đặc sản.</p></div></div><div class="menu">${LESSONS.map(l => `<a class="ticket" href="#renshuu-${l.id}">${Art.food(l.food)}<span class="jp" lang="ja">${ruby(l.jp)}</span><span>${l.vi} · ${l.lv}</span><span style="font-size:15px">${S.quiz[l.id] != null ? `Cao nhất: ${S.quiz[l.id]}/8` : 'Chưa làm'}</span>${passed(l) ? seal() : ''}</a>`).join('')}</div>`; return;
  }
  if (!Q || Q.L !== L || Q.i >= Q.qs.length) Q = makeQuiz(L);
  paintQ();
}
function paintQ() {
  const { L, qs, i, res } = Q, q = qs[i];
  const card = `<div class="card8" aria-label="Phiếu đóng dấu: ${res.filter(Boolean).length} câu đúng">${qs.map((_, k) => k < res.length ? (res[k] ? `<span class="ok">${Art.pawstamp()}</span>` : '<span class="no">×</span>') : `<span class="${k === i ? 'cur' : ''}">${k + 1}</span>`).join('')}</div>`;
  if (!q) return finish(card);
  const jpT = ['jv', 'rd', 'gr'].includes(q.type);
  view.innerHTML = `<div class="quiz kraft">${card}<div class="q woodb" id="q"><div><p class="ask">${q.ask}</p>${q.type === 'ls' ? `<button class="btn y" data-say="${q.say}" style="font-size:20px;min-height:62px">${Art.speaker()}Bấm để nghe</button><button class="btn" id="noear" style="font-size:14px;padding:3px 12px">Không nghe được? Hiện chữ kana</button>` : `<p class="t" ${jpT ? 'lang="ja"' : ''} style="font-family:var(--f)">${ruby(q.t)}</p>`}</div></div>
  <div class="ops">${q.ops.map((o, k) => `<button class="op" data-op="${k}">${ruby(o)}</button>`).join('')}</div><div id="after" aria-live="polite"></div></div><p class="row" style="margin-top:18px"><a class="btn" href="#tango-${L.id}">Xem lại bài ${L.vi}</a></p>`;
  if (q.type === 'ls') setTimeout(() => { if (Q && Q.qs[Q.i] === q && Q.ans === null) talk(q.say); }, 350);
}
function answer(k) {
  const q = Q.qs[Q.i]; if (!q || Q.ans !== null) return;
  const ok = q.ops[k] === q.a; Q.ans = k; Q.res.push(ok); thunk(ok);
  $$('.op').forEach((b, j) => { b.disabled = true; b.classList.add(q.ops[j] === q.a ? 'good' : j === k ? 'bad' : 'dim'); });
  const box = $('#q'); box.classList.add(ok ? 'thud' : 'shake');
  if (ok) box.insertAdjacentHTML('beforeend', `<div class="stamp">${Q.res.filter(Boolean).length % 2 ? seal() : Art.pawstamp()}</div>`);
  const c = $$('.card8 span')[Q.i]; c.className = ok ? 'ok' : 'no'; c.innerHTML = ok ? Art.pawstamp() : '×';
  $('#after').innerHTML = `<div class="after"><p><b>${ok ? 'Đúng rồi!' : 'Chưa đúng.'}</b> ${ruby(q.why)}</p>${q.say ? spk(q.say) : ''}<button class="btn red" id="next">${Q.i + 1 < Q.qs.length ? 'Câu tiếp' : 'Xem kết quả'}</button></div>`;
  $('#next').focus({ preventScroll: true });
  if (innerWidth < 700) $('#after').scrollIntoView({ block: 'nearest' });
}
function finish(card) {
  const { L, res } = Q, n = res.filter(Boolean).length, had = passed(L), ok = n >= PASS;
  if (!Q.saved) { Q.saved = true; S.quiz[L.id] = Math.max(S.quiz[L.id] || 0, n); if (ok && !had) S.fresh.push(L.sticker.art); save(); if (ok) thunk(true); }
  const nx = LESSONS[LESSONS.indexOf(L) + 1];
  view.innerHTML = `<div class="quiz kraft">${card}<div class="result">${ok ? `<div class="stamp">${seal()}</div><h2>${n}/8 câu đúng</h2>${had ? '<p>Con dấu của bài này vẫn nằm trong sổ của bạn.</p>' : `${Art.sticker(L.sticker.art)}<p>Bạn nhận được sticker ${J(L.sticker.jp)} của ${L.sticker.vi}!</p>`}<div class="row"><a class="btn red" href="#tour">Dán lên bản đồ</a>${nx ? `<a class="btn" href="#tango-${nx.id}">Bài tiếp: ${nx.vi}</a>` : ''}</div>`
    : `${Art.onigiri(0)}<h2>${n}/8 câu đúng</h2><p>Cần ${PASS} câu để được đóng dấu. Lật lại vài thẻ rồi thử tiếp nhé.</p><div class="row"><a class="btn red" href="#tango-${L.id}">Ôn lại thẻ</a></div>`}<button class="btn" id="redo">Làm lại bài kiểm tra</button></div></div>`;
  const a = $('.result>.art:not(.stk)', view); if (a) a.style.maxWidth = '150px';
}

/* ---------- 日本ツアー ---------- */
function tour() {
  const on = STICKERS.filter(s => s.on()).length, known = WORDS.filter(w => S.w[w.id]?.r === 2).length, st = LESSONS.filter(passed).length + Object.keys(S.read).length;
  view.innerHTML = `<h1 style="position:absolute;clip-path:inset(50%)">Bản đồ tiến độ 日本ツアー</h1><div class="map"><div class="sky">${Art.fuji()}</div><div class="sand">${STICKERS.map((s, i) => `<button class="st ${s.on() ? '' : 'off'} ${S.fresh.includes(s.key) ? 'new' : ''}" data-st="${i}" aria-label="${s.on() ? s.vi : 'Chưa mở: ' + s.vi}">${Art.sticker(s.art)}<span>${s.vi}</span></button>`).join('')}</div></div>
  <div class="stats"><div class="stat ging-y"><div><b>${on}/${STICKERS.length}</b>sticker đã dán<div class="bar"><i style="width:${on / STICKERS.length * 100}%"></i></div></div></div><div class="stat dots"><div><b>${known}/${WORDS.length}</b>từ thuộc làu<div class="bar"><i style="width:${known / WORDS.length * 100}%"></i></div></div></div><div class="stat ging-b"><div><b>${due().length}</b>thẻ cần ôn hôm nay<br><a href="#tango-on" style="font-weight:900">Mở xấp thẻ ôn</a></div></div></div>
  <p class="reset"><button class="btn" id="reset">Xoá tiến độ, học lại từ đầu</button></p>`;
  if (S.fresh.length) { S.fresh = []; save(); thunk(true); }
}
function box(html) { dlg.innerHTML = `<div class="box woodb"><div>${html}<button class="btn" data-close>Đóng</button></div></div>`; if (!dlg.open) dlg.showModal(); }
function stInfo(s) {
  box(s.on() ? `${Art.sticker(s.art)}<h2>${J(s.jp)}</h2><p>${J(s.pref)} · ${s.vi}</p><p>${s.info}</p>${spk(s.jp)}` : `<h2>Sticker ${s.vi} còn đang giấu</h2><p>Hoàn thành ${s.from[0].toLowerCase() + s.from.slice(1)} để dán nó lên bản đồ.</p><a class="btn red" href="${s.href}" data-close>Đi tới đó</a>`);
}
const ROWS = { h: ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や　ゆ　よ', 'らりるれろ', 'わ　　　を', 'ん', 'がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ', 'ぱぴぷぺぽ'] };
const RO = 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya - yu - yo ra ri ru re ro wa - - - o n ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po'.split(' ');
function kana(k) {
  let i = 0; const kt = c => k === 'h' ? c : String.fromCharCode(c.charCodeAt(0) + 96);
  const cells = ROWS.h.map(r => [...r].map(c => { const ro = RO[i++]; return c === '　' ? '<span></span>' : `<button data-say="${kt(c)}" lang="ja" ${c === 'ん' ? 'style="grid-column-end:span 1"' : ''}>${kt(c)}<small>${ro}</small></button>`; }).join('') + (r === 'ん' ? '<span></span><span></span><span></span><span></span>' : '')).join('');
  box(`<h2>${k === 'h' ? 'Hiragana' : 'Katakana'}</h2><div class="row"><button class="btn ${k === 'h' ? 'y' : ''}" data-kana="h">Hiragana</button><button class="btn ${k === 'k' ? 'y' : ''}" data-kana="k">Katakana</button></div><p>Bấm vào chữ để nghe.</p><div class="kana">${cells}</div>`);
}

/* ---------- sự kiện ---------- */
document.addEventListener('click', e => {
  const t = e.target, b = t.closest('button,a,.w');
  if (!t.closest('.w') && !t.closest('#pop')) closePop();
  if (b) {
    const d = b.dataset;
    if (d.say != null) return talk(d.say);
    if (b.classList.contains('w')) return openPop(b);
    if (d.kana) return kana(d.kana);
    if (d.close != null) return dlg.close();
    if (d.flip != null) { flip(); return $(`.face:not([inert]) [data-flip]`)?.focus({ preventScroll: true }); }
    if (d.r) return rate(+d.r);
    if (d.go) { if (deck.key === 'on') { startDeck(wordOf(d.go).l.id); return location.hash = 'tango-' + deck.key; } if (!deck.q.length) startDeck(deck.key); deck.q = [d.go, ...deck.q.filter(x => x !== d.go)]; deck.n = Math.min(deck.n, deck.tot - deck.q.length < 0 ? 0 : deck.tot - deck.q.length); paintCard(); return $('#deck').scrollIntoView({ block: 'start' }); }
    if (d.op) return answer(+d.op);
    if (d.st) return stInfo(STICKERS[d.st]);
    if (d.rq) {
      const R = reading(rq.id), c = rq.qs[rq.i], ok = c.ops[d.rq] === c.q[1][0]; if (!ok) rq.bad++; thunk(ok);
      $$('#rq .op').forEach((x, j) => { x.disabled = true; x.classList.add(c.ops[j] === c.q[1][0] ? 'good' : j == d.rq ? 'bad' : 'dim'); });
      $('#rqa').innerHTML = `<div class="after"><p><b>${ok ? 'Đúng rồi!' : 'Chưa đúng.'}</b> ${ruby(c.q[2])}</p><button class="btn red" id="rnext">Tiếp</button></div>`; return $('#rnext').focus({ preventScroll: true });
    }
    switch (b.id) {
      case 'again': startDeck(deck.key); return paintMemo();
      case 'next': Q.i++; Q.ans = null; hush(); paintQ(); return scrollTo({ top: view.offsetTop - 12 });
      case 'redo': Q = makeQuiz(Q.L); return paintQ();
      case 'noear': return b.outerHTML = `<p class="t">${wordOf(WORDS.find(w => w.jp === Q.qs[Q.i].say).id).kana}</p>`;
      case 'playall': return playAll(b);
      case 'tr': { const x = $('#trans'); x.hidden = !x.hidden; b.setAttribute('aria-expanded', !x.hidden); b.textContent = x.hidden ? 'Xem bản dịch' : 'Ẩn bản dịch'; if (!x.hidden) x.scrollIntoView({ block: 'nearest' }); return; }
      case 'rnext': { rq.i++; const R = reading(rq.id); if (!rq.qs[rq.i] && !rq.bad && !S.read[R.id]) { S.read[R.id] = 1; S.fresh.push('r-' + R.id); save(); thunk(true); } return paintRQ(R); }
      case 'rredo': rq = null; return dokkai(location.hash.split('-')[1]), $('#rq').scrollIntoView({ block: 'nearest' });
      case 'reset': return box('<h2>Xoá hết tiến độ?</h2><p>Con dấu, sticker và mức nhớ của mọi thẻ sẽ mất, không lấy lại được.</p><button class="btn red" id="wipe">Xoá hết</button>');
      case 'wipe': S.w = {}; S.quiz = {}; S.read = {}; S.fresh = []; S.last = ''; Q = rq = null; deck.key = ''; save(); dlg.close(); tour(); return note('Đã xoá. Quán lại mở cửa ngày đầu tiên!');
    }
    return;
  }
  if (t.closest('#flip')) flip();
  if (t === dlg) dlg.close();
});
document.addEventListener('keydown', e => {
  const w = e.target.closest?.('.w');
  if (w && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return openPop(w); }
  if (e.key === 'Escape') return closePop();
  if (dlg.open || e.ctrlKey || e.metaKey || e.altKey) return;
  if ($('#flip')) {
    if (e.key === ' ' && (!e.target.closest('button,a') || e.target.closest('[data-flip]'))) { e.preventDefault(); flip(); $('.face:not([inert]) [data-flip]')?.focus({ preventScroll: true }); }
    else if ('123'.includes(e.key)) rate(+e.key - 1);
  } else if ($('[data-op]') && '1234'.includes(e.key)) answer(+e.key - 1);
});
document.addEventListener('keyup', e => { if (e.key === ' ' && e.target.closest?.('[data-flip]')) e.preventDefault(); });

/* ---------- định tuyến ---------- */
const PAGES = { chaya, tango, dokkai, renshuu, tour };
function go(first) {
  hush(); closePop(); if (dlg.open) dlg.close();
  const [p, a] = location.hash.slice(1).split('-'), t = PAGES[p] ? p : 'chaya';
  $$('#noren a').forEach(x => x.dataset.t === t ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  ro.disconnect(); PAGES[t](a);
  if (first !== true) { view.focus({ preventScroll: true }); const y = $('#tools').offsetTop - 6; if (scrollY > y || a) scrollTo({ top: a ? y : 0, behavior: 'instant' }); }
}
addEventListener('hashchange', go);
addEventListener('pagehide', hush);
tools(); go(true);
}
