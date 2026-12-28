/* にゃんこ日本語茶屋 — điều hướng, sổ từ, đọc dọc, kiểm tra, bản đồ.
   Địa chỉ: #chaya · #tango[-bài] · #dokkai[-bài đọc] · #renshuu[-bài] · #tour · #minna-<bài 0–25>[-bunpou|-kaiwa|-kiku|-yomu|-bunka|-bai|-<dạng bài>] · #tusach */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $('#view'), pop = $('#pop'), dlg = $('#dlg');

/* ---------- lưu tiến độ ---------- */
const KEY = 'nyanko-chaya-v1';
const S = { w: {}, quiz: {}, mn: {}, lu: {}, viet: {}, vo: {}, read: {}, seen: [], furi: true, slow: false, snd: true, last: '' };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (_) {}
const save = () => { S.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) {} Rec.put(); };
/* mở trong Chữ-tchi thì chép tiến độ vào kho chung (IndexedDB 'chutchi', khoá 'acad', bản ghi 'CHAYA') để được sao lưu và đồng bộ cùng app */
const IN_APP = /\/chaya\//.test(location.pathname);
const Rec = {
  db: null, _t: 0, dirty: false,
  tx(mode, fn) { return new Promise((ok, no) => { const t = this.db.transaction('kv', mode); let out; fn(t.objectStore('kv'), v => out = v); t.oncomplete = () => ok(out); t.onerror = t.onabort = () => no(t.error); }); },
  async load() {
    if (!IN_APP) return;
    try {
      this.db = await new Promise((ok, no) => { const r = indexedDB.open('chutchi', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => no(r.error); });
      const a = await this.tx('readonly', (st, set) => { const q = st.get('acad'); q.onsuccess = () => set(q.result); });
      merge((Array.isArray(a) ? a : []).find(x => x.id === 'CHAYA')?.s);
    } catch (_) { this.db = null; }
  },
  put() { if (!IN_APP) return; this.dirty = true; clearTimeout(this._t); this._t = setTimeout(() => this.flush(), 300); },
  flush() {
    clearTimeout(this._t); if (!this.db || !this.dirty) return; this.dirty = false; try { sessionStorage.setItem('toasty', '1'); } catch (_) {}
    const r = { id: 'CHAYA', kind: 'chaya', updated: Date.now(), s: JSON.parse(JSON.stringify(S)) };
    this.tx('readwrite', st => { const g = st.get('acad'); g.onsuccess = () => { const a = Array.isArray(g.result) ? g.result : [], i = a.findIndex(x => x.id === r.id); i < 0 ? a.push(r) : a[i] = r; st.put(a, 'acad'); }; }).catch(() => {});
  },
};
addEventListener('pagehide', () => Rec.flush());
/* gộp bản từ máy khác: con dấu lấy điểm cao, thẻ lấy lịch ôn xa hơn; bản cũ hơn lần xoá tiến độ thì bỏ qua */
function merge(o) {
  if (!o || typeof o !== 'object' || (o.at || 0) < (S.reset || 0)) return;
  if ((o.reset || 0) > (S.at || 0)) { S.w = {}; S.quiz = {}; S.mn = {}; S.lu = {}; S.viet = {}; S.vo = {}; S.read = {}; S.seen = []; S.reset = o.reset; }
  const both = (a, b = {}, f) => Object.entries(b).forEach(([k, v]) => a[k] = k in a ? f(a[k], v) : v);
  both(S.w, o.w, (a, b) => (b.due || 0) > (a.due || 0) ? b : a); both(S.quiz, o.quiz, Math.max); both(S.mn, o.mn, Math.max); both(S.lu, o.lu, Math.max); both(S.viet, o.viet, (a, b) => (b.at || 0) > (a.at || 0) ? b : a); both(S.vo, o.vo, (a, b) => (b.at || 0) > (a.at || 0) ? b : a); both(S.read, o.read, a => a);
  S.seen = [...new Set([...S.seen, ...(o.seen || [])])]; if ((o.at || 0) > (S.at || 0) && o.last) S.last = o.last;
  S.at = Math.max(S.at || 0, o.at || 0); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) {}
}

const WORDS = LESSONS.flatMap(l => l.words.map(w => ({ id: w[0], jp: w[1], kana: w[2], ro: w[3], vi: w[4], ex: w[5], exVi: w[6], l })));
/* từ của 26 bài Minna đi chung bộ thẻ, chung lịch ôn; tranh dùng lại khi trùng cách đọc */
const MWORDS = MN.lessons.flatMap(l => [...l.words, ...l.ref].map(w => Object.assign(w, { ml: l }))), PIC = {};
WORDS.forEach(w => { if (Art.keys.I[w.id]) PIC[w.kana] = PIC[w.kana] || w.id; });
const ALLW = [...WORDS, ...MWORDS], WMAP = new Map(ALLW.map(w => [w.id, w])), pic = w => w.ml ? PIC[w.kana] : w.id;
const MPASS = 9, mpassed = l => (S.mn[l.n] || 0) >= MPASS;
const wordOf = id => WMAP.get(id), lesson = id => LESSONS.find(l => l.id === id), reading = id => READINGS.find(r => r.id === id) || [BUNGAKU, COTICH, LICHSU, LETET].flat().find(r => r.id === id);
const PASS = 6, passed = l => (S.quiz[l.id] || 0) >= PASS;
/* mỗi tỉnh một sticker: 8 bài chủ đề + 3 bài đọc + 26 bài Minna + 10 mốc từ thuộc làu = 47 */
const known = () => ALLW.filter(w => S.w[w.id]?.r === 2).length;
const STICKERS = [
  ...LESSONS.map(l => ({ ...l.sticker, on: () => passed(l), how: `Đạt bài kiểm tra chủ đề “${l.vi}”`, href: '#renshuu-' + l.id })),
  ...READINGS.map(r => ({ ...r.sticker, on: () => !!S.read[r.id], how: `Trả lời đúng hết câu hỏi của bài đọc “${r.vi}”`, href: '#dokkai-' + r.id })),
  ...Object.entries(SPEC).map(([k, x]) => ({ art: k, jp: x.jp, vi: JP[k].vi, info: x.info, ...(x.k
    ? { on: () => known() >= x.k, how: `Thuộc làu ${x.k} từ trong sổ thẻ`, href: '#tango' }
    : { on: () => mpassed(MN.lessons[x.m]), how: x.m ? `Đạt bài kiểm tra Minna bài ${x.m}` : 'Đạt bài kiểm tra nhập môn', href: `#minna-${x.m}-bai` }) })),
].map(s => ({ ...s, p: s.vi.toLowerCase() }));
const BYP = Object.fromEntries(STICKERS.map(s => [s.p, s]));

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
  const u = new SpeechSynthesisUtterance(plain(text).replace(/(?<=[^\x00-\x7f]) (?=[^\x00-\x7f])/g, ''));
  u.lang = 'ja-JP'; u.rate = slow ? .55 : .92; if (voice) u.voice = voice;
  if (end) { u.onend = end; u.onerror = end; }
  TTS.speak(u); speak.u = u; return true;
}
const hush = () => { run++; TTS?.cancel(); Shelf.stop(); };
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
/* mái ngói: ba hàng ngói tròn xếp gối nhau, hàng dưới to hơn hàng trên */
$('#roof').innerHTML = `<defs>${[['r1', '#E3A08F', '#F3C4B2'], ['r2', '#DE9282', '#F0BBA9'], ['r3', '#DB8A7A', '#EFB5A3']].map(([id, a, b]) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}</defs><g stroke="#8F5A4A" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${[[14, 100, 134, 26, 'r3'], [31, 68, 96, 25, 'r2'], [48, 34, 60, 24, 'r1']].map(([x, y, y2, n, f]) => { const w = (1000 - 2 * x) / n, up = y - 24; return Array.from({ length: n }, (_, k) => { const a = x + k * w; return `<path d="M${a},${up} V${y2 - 12} Q${a + w * .06},${y2} ${a + w / 2},${y2 + 1} Q${a + w * .94},${y2} ${a + w},${y2 - 12} V${up}Z" fill="url(#${f})" vector-effect="non-scaling-stroke"/><path d="M${a + w * .27},${y2 - 26} v11" stroke="#FFF3EA" stroke-width="3.5" stroke-opacity=".6" vector-effect="non-scaling-stroke"/>`; }).join(''); }).join('')}<path d="M58,2 H942 Q960,4 960,14 Q960,25 942,26 H58 Q40,25 40,14 Q40,4 58,2Z" fill="#F0BBA9" vector-effect="non-scaling-stroke"/></g>`;
$$('[data-art]').forEach(e => e.innerHTML = Art[e.dataset.art]());
$('#seal').innerHTML = Art.hanko('にゃんこ', ['にゃ', 'んこ']);
/* tấm rèm vải: mép dưới lượn, có nếp gấp và hai quai */
const cloth = `<svg class="cloth-bg" viewBox="0 0 200 150" preserveAspectRatio="none" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round"><path class="lp" d="M34,14 V-13 Q34,-18 40,-18 H48 Q54,-18 54,-13 V14Z M146,14 V-13 Q146,-18 152,-18 H160 Q166,-18 166,-13 V14Z"/><path class="cl" d="M6,2 Q100,7 194,2 Q191,60 198,122 Q198,140 178,141 Q152,136 128,143 Q100,150 74,143 Q46,136 22,142 Q2,141 2,122 Q9,60 6,2Z"/><path class="hm" d="M7,130 Q46,124 74,131 Q100,138 128,131 Q154,124 193,129"/><path class="fd" d="M30,12 Q27,60 33,106 M172,12 Q176,60 169,106 M70,12 Q72,26 69,40 M130,12 Q128,26 131,40"/></g></svg>`;
const TABS = [['chaya', '茶屋', 'Quầy bài', 'tea'], ['tango', '単語', 'Sổ từ', 'memo'], ['dokkai', '読解', 'Góc đọc', 'read'], ['renshuu', '練習', 'Đóng dấu', 'quiz'], ['tour', '日本ツアー', 'Bản đồ', 'tour']];
$('#noren').innerHTML = TABS.map(([h, j, v, a]) => `<a href="#${h}" data-t="${h}">${cloth}${Art.tab(a)}<b lang="ja">${j}</b><i>${v}</i></a>`).join('');

function tools() {
  $('#tools').innerHTML = `<button class="btn" id="t-furi" aria-pressed="${S.furi}"><i class="dot"></i>Furigana</button><button class="btn" id="t-slow" aria-pressed="${S.slow}"><i class="dot"></i>Đọc chậm</button><button class="btn" id="t-snd" aria-pressed="${S.snd}"><i class="dot"></i>Tiếng dấu</button><button class="btn" id="t-kana"><span lang="ja">あ</span>Bảng chữ cái</button>${IN_APP ? '<a class="btn" href="../index.html#/ngoai-ngu">Về Chữ-tchi</a>' : ''}`;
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
  const ML = MN.lessons, done = ML.filter(mpassed).length, next = ML.find(l => !mpassed(l)), NY = ['にゃ', 'にゃー', 'もぐもぐ', 'にゃ', 'にゃ', 'もぐもぐ', 'にゃー'];
  const dish = (o, i) => `<a class="dish" href="${o.href}" aria-label="${o.aria}${o.ok ? ', đã đạt' : ''}"><span class="bub" lang="ja" aria-hidden="true">にゃ!</span><span class="nya" lang="ja" aria-hidden="true">${NY[i % 7]}</span>
    <span class="set">${Art.food(o.food)}<span class="tate ${plain(o.jp).length > 4 ? 'long' : ''}" lang="ja">${ruby(o.jp)}</span></span>${o.ok ? `<span class="done">${Art.pawstamp()}</span>` : ''}<span class="name"><small>${o.tag}</small>${o.vi}</span></a>`;
  const shelf = (os, label, end = '') => `<section class="case" aria-label="${label}">${Array.from({ length: Math.ceil(os.length / 4) }, (_, k) => { const row = os.slice(k * 4, k * 4 + 4); return `<div class="tier">${row.map((o, i) => dish(o, k * 4 + i)).join('')}${row.length < 4 ? end : ''}</div>`; }).join('')}</section>`;
  view.innerHTML = `<section class="greet">${Art.master()}<div><h1><span lang="ja">いらっしゃいませ!</span> Hôm nay bạn dùng món nào?</h1><p>26 đĩa theo thứ tự Minna no Nihongo I. Bạn đã nếm ${done} đĩa.</p>${next ? `<a class="btn y" href="#minna-${next.n}">${done ? 'Học tiếp' : 'Bắt đầu'}: ${next.n ? `Bài ${next.n}, ` : ''}${next.vi}</a>` : '<a class="btn y" href="#tour">Bạn đã nếm hết thực đơn! Xem bản đồ</a>'}</div>${(k => `<a class="tanz" href="#dokkai${k[3] ? '-' + k[3] : ''}" aria-label="Thơ hôm nay của ${k[1]}: ${k[2]}"><span lang="ja">${k[0].split('|').map(x => `<b>${ruby(x)}</b>`).join('')}</span><small>${k[2]}<br>${k[1]}</small></a>`)(kuNow())}</section>
  ${shelf(ML.map(l => ({ href: '#minna-' + l.n, aria: `${l.n ? 'Bài ' + l.n : 'Bài nhập môn'}: ${l.vi}`, ok: mpassed(l), food: l.food, jp: l.tate, tag: l.n || '始', vi: l.vi })), 'Thực đơn chính: 26 bài Minna', `<div class="rest" aria-hidden="true">${Art.who('hana')}${Art.who('me')}${Art.who('sensei')}</div>`)}
  <h2 class="board">Món gọi thêm theo chủ đề</h2>
  ${shelf(LESSONS.map(l => ({ href: '#tango-' + l.id, aria: `Bài ${l.vi}, trình độ ${l.lv}`, ok: passed(l), food: l.food, jp: l.jp, tag: l.lv, vi: l.vi })), 'Món gọi thêm theo chủ đề')}`;
}

/* ---------- 単語: sổ ghi chú ---------- */
const DAY = 864e5, STEP = [1, 3, 7, 14, 30];
const due = () => ALLW.filter(w => S.w[w.id] && S.w[w.id].due <= Date.now());
let deck = { key: '', q: [], tot: 0, n: 0 };
function startDeck(key) { const ws = key === 'on' ? due() : /^m\d/.test(key) ? stackOf(key).words : lesson(key).words.map(w => wordOf(w[0])); deck = { key, q: ws.map(w => w.id), tot: ws.length, n: 0 }; }
function tango(id) {
  if (id !== 'on' && !lesson(id)) return wordbook();
  if (id !== 'on') { S.last = id; save(); }
  if (deck.key !== id || !deck.q.length) startDeck(id);
  paintMemo();
}
function paintMemo() {
  const id = deck.key, cur = wordOf(deck.q[0]), L = id === 'on' ? null : lesson(id), nDue = due().length;
  const tabs = `<nav class="tabs" aria-label="Chọn bài"><a href="#tango">Tìm từ</a>${LESSONS.map(l => `<a href="#tango-${l.id}" ${l.id === id ? 'aria-current="true"' : ''}>${passed(l) ? Art.pawstamp() : ''}${l.vi}</a>`).join('')}<a href="#tango-on" ${id === 'on' ? 'aria-current="true"' : ''}>Cần ôn (${nDue})</a></nav>`;
  if (!L && cur) { view.innerHTML = tabs + `<div class="collage" style="grid-template-columns:1fr"><section class="cell kraft" id="deck"></section></div>`; paintCard(); return fixTabs(); }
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
  if (!w && /^m\d/.test(deck.key)) return stackDone(box);
  if (!w) {
    const L = lesson(deck.key);
    box.innerHTML = `<div class="result" style="margin:20px auto;max-width:560px">${Art.steamer()}<h2>Hết xấp thẻ rồi!</h2><p>${L ? 'Bạn đã đi qua cả bài. Giờ xin con dấu nhé?' : 'Bạn đã ôn xong các thẻ tới hạn.'}</p><div class="row">${L ? `<a class="btn red" href="#renshuu-${L.id}">Làm bài kiểm tra</a>` : '<a class="btn red" href="#chaya">Về quầy</a>'}<button class="btn" id="again">Học lại xấp này</button></div></div>`;
    $('.result>.art', box).style.maxWidth = '230px'; return;
  }
  const d = new Date();
  const top = `<div class="top"><span>Thẻ ${Math.min(deck.n + 1, deck.tot)}/${deck.tot}</span><span class="date" lang="ja"><b>${d.getMonth() + 1}</b>月<b>${d.getDate()}</b>日</span></div>`;
  box.innerHTML = `<div class="flip" id="flip"><div class="inner">
   <div class="face fr"><div class="sheet">${top}${pic(w) ? Art.icon(pic(w)) : `<div class="deco">${Art.food(w.ml.food)}</div>`}<div class="big ${w.jp.length > 26 ? 'xs' : w.kana.length > 6 ? 's' : ''}" lang="ja">${ruby(w.jp)}</div>${w.ctx ? `<p class="ctx" lang="ja">${ruby(MN.kanji(w.ctx))}</p>` : ''}<div class="acts"><button class="btn" data-say="${w.ml ? w.kana.replace(/～/g, '') : w.jp}">${Art.speaker()}Nghe</button><button class="btn y" data-flip>Lật thẻ</button></div></div></div>
   <div class="face bk" inert><div class="sheet">${top}<p class="m">${w.vi}</p><p class="rd"><span lang="ja">${w.kana}</span> · ${w.ro}</p>${w.ml ? `<p class="chips">${w.hv ? `<span>Hán Việt: <b>${w.hv}</b></span>` : ''}${w.kind ? `<span>${w.kind}</span>` : ''}</p>` : ''}<div class="ex"><p lang="ja">${ruby(w.ex)}</p><p>${w.exVi}</p>${w.note ? `<p class="nt">${w.note}</p>` : ''}</div><div class="acts"><button class="btn" data-say="${w.exRaw || w.ex}">${Art.speaker()}Nghe câu</button><button class="btn y" data-flip>Lật lại</button></div></div></div></div></div>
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
    if (wordOf(id).ml) paintStacks(wordOf(id).ml);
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
  const R = reading(id); if (!R) return bookshelf(id);
  const E = !!R.e, V = !!R.ab, KR = keOf(R), nb = KR[4][(KR[4].indexOf(R) + 1) % KR[4].length];
  if (!rq || rq.id !== R.id) rq = { id: R.id, i: 0, bad: 0, qs: R.quiz.map(q => ({ q, ops: shuffle(q[1]) })) };
  view.innerHTML = `<nav class="tabs" aria-label="Chọn bài đọc"><a href="#dokkai-${KR[0]}">${KR[1]}</a>${(V ? [R, nb] : READINGS).map(r => `<a href="#dokkai-${r.id}" ${r === R ? 'aria-current="true"' : ''}>${S.read[r.id] ? Art.pawstamp() : ''}${V && r !== R ? (KR[0] === 'van' ? 'Cuốn sau: ' : 'Tiếp theo: ') : ''}${r.vi}</a>`).join('')}</nav>
  <div class="collage read ${V ? 'lit' : ''}"><section class="cell vtext ${R.bg}"><div class="vwrap" lang="ja" tabindex="0" aria-label="Bài đọc viết dọc, đọc từ phải sang trái"><h2>${ruby(R.jp)}</h2>${R.s.map((s, i) => `<p data-s="${i}">${gloss(s[0])}</p>`).join('')}</div>
   <div class="rtools"><button class="btn red" id="playall">${Art.speaker()}<span>Nghe cả bài</span></button><button class="btn y" id="tr" aria-expanded="false" aria-controls="trans">Xem bản dịch</button></div></section>
  ${V ? `<section class="cell kraft about">${Art.book(R.id, plain(R.jp))}<div class="slip"><h1>${R.vi}</h1><p class="by">${R.by ? J(R.by) + '<br>' : ''}${vj(R.byv)}</p><p>${vj(R.ab)}</p></div></section>` : `<section class="cell ging-b cloth"><span class="nya" lang="ja" style="left:8%;top:12%">もぐもぐ</span><span class="nya" lang="ja" style="right:9%;top:16%">にゃー</span>${Art.food(R.food)}</section>`}
  <section class="cell woodb" id="trans" hidden style="grid-column:1/-1"><div class="slip trans" style="max-width:none"><ol>${R.s.map(s => `<li>${s[1]}</li>`).join('')}</ol></div></section>
  ${E ? `<section class="cell ging-y"><h2>Kể lại bằng tiếng Nhật dễ</h2><article class="ysheet slip">${R.e.map((s, i) => `<button class="ys" data-ys="${i}" aria-expanded="false"><span lang="ja">${ruby(s[0])}</span><i hidden>${s[1]}</i></button>`).join('')}</article><div class="row"><button class="btn red" data-ke="1">${Art.speaker()}<span>Nghe cả bài</span></button><button class="btn y" id="yall" aria-pressed="false">Xem bản dịch</button></div></section>
  <section class="cell dots"><h2>Nét văn hoá</h2><div class="gtip">${Art.breadcat()}<p>${vj(R.vh)}</p></div><div class="slip place">${Art.sticker(BYP[R.p].art)}<h3>${J(JP[R.p].jp)} ${JP[R.p].vi}</h3><p>${vj(VAN[R.p][0])}</p><button class="btn" data-pf="${R.p}">Xem trên bản đồ</button></div></section>` : V ? `<section class="cell ging-y" ${R.p ? '' : 'style="grid-column:1/-1"'}><h2>Chuyện hay</h2><div class="gtip">${Art.breadcat()}<p>${vj(R.vh)}</p></div>${R.vn ? `<div class="slip vnn"><h3>Cùng lúc đó ở Việt Nam</h3><p>${R.vn}</p></div>` : ''}</section>
  ${R.p ? `<section class="cell dots"><h2>Ở đâu?</h2><div class="slip place">${Art.sticker(BYP[R.p].art)}<h3>${J(JP[R.p].jp)} ${JP[R.p].vi}</h3><p>${vj(R.pl)}</p><button class="btn" data-pf="${R.p}">Xem trên bản đồ</button></div></section>` : ''}` : ''}
  <section class="cell kraft"><h2>Từ trong bài</h2><div class="slip" style="max-width:none;display:flex;flex-wrap:wrap;gap:4px 18px">${glossList(R).map(([a, b]) => `<span style="font-size:16px;line-height:2"><span lang="ja" style="font-size:18px">${ruby(a)}</span> ${b}</span>`).join('')}</div></section>
  <section class="cell ging-y" id="rq"></section></div>`;
  paintRQ(R);
}
const glossList = R => { const m = new Map(); R.s.forEach(s => { for (const x of s[0].matchAll(/\{([^|}]+)\|([^}]*)\}/g)) if (!m.has(x[1])) m.set(x[1], x[2]); }); return [...m]; };
/* câu tiếng Việt có chen chữ Nhật */
const VJ = /[ぁ-んァ-ヶー一-鿿々～](?:[ぁ-んァ-ヶー一-鿿々～]|\[[^\]]+\])*/g, vj = s => s.replace(VJ, J);
/* chính tả cũ → cách đọc bây giờ, chỉ dùng cho giọng đọc */
const KYU = [['いづれ', 'いずれ'], ['さぶらひたまひける', 'さぶらいたまいける'], ['めきたまふ', 'めきたもう'], ['あらはす', 'あらわす'], ['向[む]かひて', 'むかいて'], ['あやしう', 'あやしゅう'], ['ものぐるほし', 'ものぐるおし'], ['行[ゆ]きかふ', 'ゆきこう'], ['こよひ', 'こよい'], ['逢[あ]ふ', 'あう'], ['まつくろけ', 'まっくろけ'], ['家根[やね]のうへ', 'やねのうえ'], ['入[い]つても', '入[い]っても'], ['まつすぐ', 'まっすぐ'], ['サウイフモノ', 'そういうもの'], ['ニモ', 'にも'], ['マケズ', 'まけず'], ['マケヌ', 'まけぬ'], ['カラダヲモチ', 'からだをもち'], ['といふ', 'という'], ['使[つか]ひ', 'つかい'], ['思[おも]ひ出', '思[おも]い出'], ['よこたふ', 'よことう'], ['生[お]ふる', 'おうる'], ['教[おし]へ', 'おしえ'], ['くへば', 'くえば'], ['つひの', 'ついの'], ['ちひさき', 'ちいさき'], ['帰[かえ]り来[こ]む', 'かえりこん'], ['いたづらに', 'いたずらに'], ['|', '、']];
const yomi = s => KYU.reduce((t, [a, b]) => t.split(a).join(b), plainG(s)), plainG = s => s.replace(/\{([^|}]+)\|[^}]*\}/g, '$1');
/* Góc đọc: năm kệ (KES trong ke-data.js) */
const keOf = R => KES.find(k => k[4].includes(R)) || KES[0];
const keTabs = k0 => `<nav class="tabs" aria-label="Chọn kệ">${KES.map(k => `<a href="#dokkai-${k[0]}" ${k === k0 ? 'aria-current="true"' : ''}>${k[1]}</a>`).join('')}</nav>`;
const tiers = (ten, a) => `<section class="case books" aria-label="${ten}">${Array.from({ length: Math.ceil(a.length / 4) }, (_, k) => `<div class="tier">${a.slice(k * 4, k * 4 + 4).map(b => `<a class="bk" href="#dokkai-${b.id}" aria-label="${b.vi}, ${b.byv}${S.read[b.id] ? ', đã đọc' : ''}">${Art.book(b.id, plain(b.jp))}${S.read[b.id] ? `<span class="done">${Art.pawstamp()}</span>` : ''}<span class="name"><small>${b.lv}</small>${b.vi}</span></a>`).join('')}</div>`).join('')}</section>`;
function bookshelf(id) {
  const K = KES.find(k => k[0] === id) || KES[0], a = K[4];
  view.innerHTML = `${keTabs(K)}<h1 class="board">${K[2]}</h1><p class="bnote">${K[3]} Đã đọc ${a.filter(b => S.read[b.id]).length}/${a.length}.</p>
  ${K[0] === 'van' ? KE.map(([ten, ids]) => `<h2 class="board">${ten}</h2>${tiers(ten, ids.map(reading))}`).join('') : K[0] === 'mon' ? `<section class="fooda">${READINGS.map(r => `<a class="cell ${r.bg}" href="#dokkai-${r.id}">${Art.food(r.food)}<span class="slip"><b lang="ja">${ruby(r.jp)}</b>${r.vi}${S.read[r.id] ? ` <i class="paw">${Art.pawstamp()}</i>` : ''}</span></a>`).join('')}</section>` : tiers(K[2], a)}`;
}
/* thơ của ngày, theo mùa */
const kuNow = () => { const d = new Date(), a = KU['ddxxxhhhtttd'[d.getMonth()]]; return a[Math.floor((d - new Date(d.getFullYear(), 0, 1)) / DAY) % a.length]; };
/* trang văn hoá trong từng bài Minna */
function mBunka(l, box) {
  const B = BUNKA[l.n], q = B.q, b = q[3] && reading(q[3]), st = B.p && BYP[B.p];
  box.innerHTML = `<div class="collage yo bunka"><section class="cell kraft"><article class="ysheet slip"><div class="ytop">${st ? Art.sticker(st.art) : Art.food(l.food)}<div><h2 lang="ja">${ruby(B.t[0])}</h2><p>${B.t[1]}</p></div></div>
    ${B.s.map((s, i) => `<button class="ys" data-ys="${i}" aria-expanded="false"><span lang="ja">${ruby(s[0])}</span><i hidden>${s[1]}</i></button>`).join('')}</article>
    <div class="row"><button class="btn red" data-ke="1">${Art.speaker()}<span>Nghe cả bài</span></button><button class="btn y" id="yall" aria-pressed="false">Xem bản dịch</button></div>
    <div class="gtip">${Art.breadcat()}<p>${vj(B.n)}</p></div></section>
   <section class="cell ging-b scroll"><h2>Câu văn hôm nay</h2><div class="kake"><p lang="ja">${ruby(q[0]).replace(/ /g, '<br>')}</p></div><div class="slip"><p>${vj(q[2])}</p><p class="by">${q[1]}</p><div class="row">${`<button class="spk" data-say="${yomi(q[0])}" aria-label="Nghe câu văn">${Art.speaker()}</button>`}${b ? `<a class="btn y" href="#dokkai-${b.id}">Đọc thêm: ${b.vi}</a>` : ''}${st ? `<button class="btn" data-pf="${B.p}">${JP[B.p].vi} trên bản đồ</button>` : ''}</div></div></section></div>`;
}
function paintRQ(R) {
  const box = $('#rq'), c = rq.qs[rq.i];
  if (!c) {
    const ok = !rq.bad, s = STICKERS.find(s => s.href === '#dokkai-' + R.id);
    box.innerHTML = `<div class="result">${ok ? `<div class="stamp">${seal()}</div><h2>Đọc hiểu trọn bài!</h2>${s ? `<p>Sticker ${s.vi} đã lên bản đồ.</p><a class="btn y" href="#tour">Xem bản đồ</a>` : '<p>Bìa sách đã được đóng dấu chân mèo.</p><a class="btn y" href="#dokkai-' + keOf(R)[0] + '">Về kệ ' + keOf(R)[1].toLowerCase() + '</a>'}` : `<h2>Gần được rồi</h2><p>Cần đúng cả hai câu ngay lần đầu để nhận ${s ? 'sticker ' + s.vi : 'dấu chân mèo'}.</p>`}<button class="btn" id="rredo">Trả lời lại</button></div>`; return;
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
    if (!speak(yomi(R.s[i++][0]), () => setTimeout(step, 260))) stopPlay();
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
  if (Q?.m) Q = null;
  const L = lesson(id);
  if (!L) {
    view.innerHTML = `<div class="head">${Art.master()}<div><h1>Đóng dấu kiểm tra</h1><p>Bài Minna 12 câu, đúng từ ${MPASS} câu là được đóng dấu. Bài chủ đề 8 câu, đúng từ ${PASS} câu thì nhận thêm sticker đặc sản.</p></div></div><h2 class="board">26 bài Minna</h2><div class="menu six">${MN.lessons.map(l => `<a class="ticket" href="#minna-${l.n}-bai">${Art.food(l.food)}<b>${l.n ? 'Bài ' + l.n : 'Nhập môn'}</b><span>${l.vi}</span><span style="font-size:15px">${S.mn[l.n] != null ? `Cao nhất: ${S.mn[l.n]}/12` : 'Chưa làm'}</span>${mpassed(l) ? seal() : ''}</a>`).join('')}</div><h2 class="board">Bài chủ đề</h2><div class="menu">${LESSONS.map(l => `<a class="ticket" href="#renshuu-${l.id}">${Art.food(l.food)}<span class="jp" lang="ja">${ruby(l.jp)}</span><span>${l.vi} · ${l.lv}</span><span style="font-size:15px">${S.quiz[l.id] != null ? `Cao nhất: ${S.quiz[l.id]}/8` : 'Chưa làm'}</span>${passed(l) ? seal() : ''}</a>`).join('')}</div>`; return;
  }
  if (!Q || Q.L !== L || Q.i >= Q.qs.length) Q = makeQuiz(L);
  paintQ();
}
function paintQ() {
  if (Q.m) return paintM();
  const { L, qs, i, res } = Q, q = qs[i];
  const card = `<div class="card8" aria-label="Phiếu đóng dấu: ${res.filter(Boolean).length} câu đúng">${qs.map((_, k) => k < res.length ? (res[k] ? `<span class="ok">${Art.pawstamp()}</span>` : '<span class="no">×</span>') : `<span class="${k === i ? 'cur' : ''}">${k + 1}</span>`).join('')}</div>`;
  if (!q) return finish(card);
  const jpT = ['jv', 'rd', 'gr'].includes(q.type);
  view.innerHTML = `<div class="quiz kraft">${card}<div class="q woodb" id="q"><div><p class="ask">${q.ask}</p>${q.type === 'ls' ? `<button class="btn y" data-say="${q.say}" style="font-size:20px;min-height:62px">${Art.speaker()}Bấm để nghe</button><button class="btn" id="noear" style="font-size:14px;padding:3px 12px">Không nghe được? Hiện chữ kana</button>` : `<p class="t" ${jpT ? 'lang="ja"' : ''} style="font-family:var(--f)">${ruby(q.t)}</p>`}</div></div>
  <div class="ops">${q.ops.map((o, k) => `<button class="op" data-op="${k}">${ruby(o)}</button>`).join('')}</div><div id="after" aria-live="polite"></div></div><p class="row" style="margin-top:18px"><a class="btn" href="#tango-${L.id}">Xem lại bài ${L.vi}</a></p>`;
  if (q.type === 'ls') setTimeout(() => { if (Q && Q.qs[Q.i] === q && Q.ans === null) talk(q.say); }, 350);
}
function answer(k) {
  const q = Q.qs[Q.i]; if (!q || Q.ans !== null || !q.ops) return;
  const ok = q.ops[k] === q.a; Q.ans = k; Q.res.push(ok); thunk(ok);
  $$('.op').forEach((b, j) => { b.disabled = true; b.classList.add(q.ops[j] === q.a ? 'good' : j === k ? 'bad' : 'dim'); });
  mark(ok, q);
}
/* dập dấu + lời giải, dùng cho mọi dạng bài */
function mark(ok, q) {
  const box = $('#q'); box.classList.add(ok ? 'thud' : 'shake');
  if (ok) box.insertAdjacentHTML('beforeend', `<div class="stamp">${Q.res.filter(Boolean).length % 2 ? seal() : Art.pawstamp()}</div>`);
  const c = $$('.card8 span')[Q.i]; c.className = ok ? 'ok' : 'no'; c.innerHTML = ok ? Art.pawstamp() : '×';
  $('#after').innerHTML = `<div class="after"><p><b>${ok ? 'Đúng rồi!' : 'Chưa đúng.'}</b> ${ruby(q.why)}</p>${q.say ? spk(q.say) : ''}<button class="btn red" id="next">${Q.i + 1 < Q.qs.length ? 'Câu tiếp' : 'Xem kết quả'}</button></div>`;
  $('#next').focus({ preventScroll: true });
  if (innerWidth < 700) $('#after').scrollIntoView({ block: 'nearest' });
}
function finish(card) {
  const { L, res } = Q, n = res.filter(Boolean).length, had = passed(L), ok = n >= PASS;
  if (!Q.saved) { Q.saved = true; S.quiz[L.id] = Math.max(S.quiz[L.id] || 0, n); save(); if (ok) thunk(true); }
  const nx = LESSONS[LESSONS.indexOf(L) + 1];
  view.innerHTML = `<div class="quiz kraft">${card}<div class="result">${ok ? `<div class="stamp">${seal()}</div><h2>${n}/8 câu đúng</h2>${had ? '<p>Con dấu của bài này vẫn nằm trong sổ của bạn.</p>' : `${Art.sticker(L.sticker.art)}<p>Bạn nhận được sticker ${J(L.sticker.jp)} của ${L.sticker.vi}!</p>`}<div class="row"><a class="btn red" href="#tour">Dán lên bản đồ</a>${nx ? `<a class="btn" href="#tango-${nx.id}">Bài tiếp: ${nx.vi}</a>` : ''}</div>`
    : `${Art.onigiri(0)}<h2>${n}/8 câu đúng</h2><p>Cần ${PASS} câu để được đóng dấu. Lật lại vài thẻ rồi thử tiếp nhé.</p><div class="row"><a class="btn red" href="#tango-${L.id}">Ôn lại thẻ</a></div>`}<button class="btn" id="redo">Làm lại bài kiểm tra</button></div></div>`;
  const a = $('.result>.art:not(.stk)', view); if (a) a.style.maxWidth = '150px';
}

/* ================= 26 BÀI MINNA =================
   Từ vựng · Ngữ pháp · Hội thoại · Bài tập. Dữ liệu dựng ở minna-data.js. */
const PART_ORD = ['Động từ', 'Tính từ', 'Danh từ', 'Từ khác', 'Câu nói'];
const mless = n => MN.lessons[+n], numVi = l => l.n ? 'Bài ' + l.n : 'Bài nhập môn';
const md = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
/* xấp thẻ khoảng 10 từ, xếp theo loại từ */
function stacks(l) {
  if (l.st) return l.st;
  const cut = (ws, name) => { const k = Math.max(1, Math.ceil(ws.length / 11)), out = []; for (let i = 0; i < k; i++) { const w = ws.slice(Math.round(i * ws.length / k), Math.round((i + 1) * ws.length / k)); out.push({ words: w, name: name || PART_ORD.filter(p => w.some(x => x.part === p)).join(', ').replace(/, (\S)/g, (_, c) => ', ' + c.toLowerCase()) }); } return out; };
  const ord = PART_ORD.flatMap(p => l.words.filter(w => w.part === p));
  l.st = [...(l.n ? cut(ord) : cut(l.words)), ...(l.ref.length ? cut(l.ref, l.refTitle || 'Từ tham khảo') : [])];
  l.st.forEach((s, i) => { s.key = `m${l.n}.${i}`; s.i = i; }); return l.st;
}
const stackOf = key => { const [n, i] = key.slice(1).split('.'); return stacks(mless(n))[+i]; };
const knownIn = ws => ws.filter(w => S.w[w.id]?.r === 2).length;

function minna(n, sub) {
  const l = mless(n); if (!l) return chaya();
  const DR = ['test', ...Object.keys(DRILLS)];
  if (DR.includes(sub)) { if (sub !== 'test' && !drillsOf(l).includes(sub)) sub = 'bai'; else { if (!Q || Q.m !== l || Q.kind !== sub || Q.i >= Q.qs.length) Q = makeM(l, sub); return paintM(); } }
  const T = [['', 'Từ vựng'], ...(l.gram.length ? [['bunpou', 'Ngữ pháp']] : []), ...(l.talk.length ? [['kaiwa', 'Hội thoại']] : []), ...(LUYEN[l.n] ? [['kiku', 'Nghe'], ['yomu', 'Đọc']] : []), ['bunka', 'Văn hoá'], ['bai', 'Bài tập']]; if (!T.some(t => t[0] === (sub || ''))) sub = '';
  const pr = mless(l.n - 1), nx = mless(l.n + 1);
  view.innerHTML = `<header class="mhead kraft"><div class="pic">${Art.food(l.food)}</div><div class="slip"><p class="no">${numVi(l)} · N5${mpassed(l) ? ` <span>${Art.pawstamp()}</span>` : ''}</p><h1>${l.vi}</h1><p>${md(l.sub)}</p><p class="fd">Món hôm nay: ${l.foodVi}</p></div>
   <nav aria-label="Chuyển bài">${pr ? `<a class="btn" href="#minna-${pr.n}" aria-label="Về ${numVi(pr)}">← ${pr.n || 'Nhập môn'}</a>` : ''}${nx ? `<a class="btn" href="#minna-${nx.n}" aria-label="Sang ${numVi(nx)}">${nx.n} →</a>` : ''}</nav></header>
  <nav class="tabs" aria-label="Phần của bài">${T.map(([k, t]) => `<a href="#minna-${l.n}${k ? '-' + k : ''}" ${k === (sub || '') ? 'aria-current="true"' : ''}>${t}${S.lu[l.n + k] === 3 || (k === 'bai' && mpassed(l)) ? `<i class="paw">${Art.pawstamp()}</i>` : ''}</a>`).join('')}</nav><div id="mb"></div>`;
  ({ bunpou: mGram, kaiwa: mTalk, bai: mBai, kiku: mKiku, yomu: mYomu, bunka: mBunka }[sub] || mWords)(l, $('#mb'));
  if (IN_APP || window.KHO) Shelf.strip(l.n, sub || '', [$('.mhead', view), $('.tabs', view)], { hush, ruby, get: k => S.viet[k]?.t || [], set: (k, t) => { if (!t.length && !S.viet[k]) return; S.viet[k] = { at: Date.now(), t }; save(); } });
  const tb = $('.tabs', view), on = $('[aria-current]', tb); if (on) tb.scrollLeft = on.offsetLeft + on.offsetWidth - tb.offsetLeft - tb.clientWidth + 12;
}

/* ---- từ vựng ---- */
function mWords(l, box) {
  const st = stacks(l);
  if (!deck.key.startsWith(`m${l.n}.`)) startDeck((st.find(s => knownIn(s.words) < s.words.length) || st[0]).key);
  const li = w => { const s = S.w[w.id]; return `<li><button class="go" data-go="${w.id}"><span class="jp" lang="ja">${ruby(w.jp)}${w.ctx ? `<small>［${ruby(MN.kanji(w.ctx))}］</small>` : ''}</span><span>${w.vi}</span></button>${s ? `<span class="lv" title="Mức nhớ">${Art.onigiri(s.r)}</span>` : ''}${spk(w.kana.replace(/～/g, ''), 'Nghe ' + w.kana)}</li>`; };
  const groups = l.n ? PART_ORD.map(p => [p, l.words.filter(w => w.part === p)]).filter(g => g[1].length) : [['Câu dùng trong lớp, lời chào và chữ số', l.words]];
  box.innerHTML = `<div class="collage"><section class="cell kraft"><h2>Các xấp thẻ</h2><div class="stk-l" id="stl"></div></section><section class="cell dots" id="deck"></section>
   <section class="cell ging-b" style="grid-column:1/-1">${[...groups, ...(l.ref.length ? [['Tham khảo: ' + (l.refTitle || ''), l.ref]] : [])].map(([t, ws]) => `<h2>${t} (${ws.length})</h2><ul class="wl txt">${ws.map(li).join('')}</ul>`).join('')}</section></div>`;
  paintStacks(l); paintCard();
}
const paintStacks = l => { const b = $('#stl'); if (b) b.innerHTML = stacks(l).map(s => { const k = knownIn(s.words), t = s.words.length; return `<button data-stk="${s.key}" ${s.key === deck.key ? 'aria-current="true"' : ''}><b>${s.i + 1}</b><span>${s.name}<i class="bar"><i style="width:${k / t * 100}%"></i></i></span><em>${k}/${t}</em></button>`; }).join(''); };
function stackDone(box) {
  const s = stackOf(deck.key), l = s.words[0].ml, nx = stacks(l)[s.i + 1];
  box.innerHTML = `<div class="result" style="margin:20px auto;max-width:560px">${Art.steamer()}<h2>Hết xấp ${s.i + 1} rồi!</h2><p>Bạn thuộc ${knownIn(s.words)}/${s.words.length} từ của xấp này.</p><div class="row">${nx ? `<button class="btn red" data-stk="${nx.key}">Mở xấp ${nx.i + 1}</button>` : `<a class="btn red" href="#minna-${l.n}-bai">Làm bài tập</a>`}<button class="btn" id="again">Học lại xấp này</button></div></div>`;
  $('.result>.art', box).style.maxWidth = '230px';
}
function goCard(id) {
  const l = wordOf(id).ml, s = stacks(l).find(s => s.words.some(w => w.id === id));
  if (!$('#stl')) { startDeck(s.key); deck.q = [id, ...deck.q.filter(x => x !== id)]; return location.hash = 'minna-' + l.n; }
  if (deck.key !== s.key || !deck.q.length) startDeck(s.key);
  deck.q = [id, ...deck.q.filter(x => x !== id)]; deck.n = Math.max(0, deck.tot - deck.q.length); paintCard(); paintStacks(l); $('#deck').scrollIntoView({ block: 'start' });
}

/* ---- ngữ pháp ---- */
function mGram(l, box) {
  const bg = ['kraft', 'ging-y', 'dots', 'ging-b'];
  const vb = l.words.filter(w => /^v/.test(w.pos) && !/\s/.test(w.kana)), aj = l.words.filter(w => /^a(i|na)$/.test(w.pos));
  const cj = (w, f) => ruby(w.kj ? MN.form(w.kana, w.kj, f) : f);
  let tb = '';
  if (l.n >= 14 && vb.length) tb += table('Bảng chia động từ của bài', ['thể ます', 'từ điển', 'thể て', 'thể た', 'thể ない'], vb.map(w => { const c = MN.conj(w.kana, w.pos); return c && [cj(w, w.kana), cj(w, c.dic), cj(w, c.te), cj(w, c.ta), cj(w, c.nai), w.vi]; }));
  if ((l.n === 8 || l.n === 12 || l.n === 16) && aj.length) tb += table('Bảng chia tính từ của bài', ['hiện tại', 'phủ định', 'quá khứ', 'quá khứ phủ định', 'nối câu て'], aj.map(w => { const c = MN.conjA(w.kana, w.pos); return [cj(w, w.kana) + 'です', cj(w, c.neg), cj(w, c.past), cj(w, c.pneg), cj(w, c.te), w.vi]; }));
  box.innerHTML = `<div class="gr"><nav class="gix cell kraft" aria-label="Mẫu ngữ pháp">${l.gram.map((g, i) => `<button data-gr="${i}"><b>${i + 1}</b>${md(g.title.split(' – ')[0])}</button>`).join('')}</nav>
  ${l.gram.map((g, i) => { const [t, m] = g.title.split(' – '); return `<section class="cell ${bg[i % 4]}" id="g${i}"><article class="slip g"><h2><b>${i + 1}</b><span>${md(t)}</span></h2>${m ? `<p class="mean">${md(m)}</p>` : ''}${g.form ? `<p class="pat">${md(g.form)}</p>` : ''}${(g.explain || '').split(/\n{2,}/).filter(Boolean).map(x => `<p>${md(x)}</p>`).join('')}${g.examples?.length ? `<ul>${g.examples.map(e => `<li><p lang="ja">${ruby(MN.kanji(e.s))}</p>${e.t ? `<p>${md(e.t)}</p>` : ''}${/[a-zà-ỹ]{2}/i.test(e.s) ? '' : spk(e.s.replace(/→.*/, ''), 'Nghe câu ví dụ')}</li>`).join('')}</ul>` : ''}${g.tip ? `<div class="gtip">${Art.breadcat()}<p>${md(g.tip)}</p></div>` : ''}</article></section>`; }).join('')}${tb}</div>
  <p class="row" style="margin-top:22px"><a class="btn red" href="#minna-${l.n}-gram">Luyện trợ từ và mẫu câu</a>${l.talk.length ? `<a class="btn" href="#minna-${l.n}-kaiwa">Xem hội thoại</a>` : ''}</p>`;
}
const table = (t, h, rows) => `<section class="cell kraft"><h2>${t}</h2><div class="tbl" tabindex="0" role="region" aria-label="${t}"><table><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}<th>nghĩa</th></tr></thead><tbody>${rows.filter(Boolean).map(r => `<tr>${r.map((c, i) => i < h.length ? `<td lang="ja">${c}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;

/* ---- hội thoại ---- */
const WHOVI = { hana: 'Hana', me: 'Bạn', sensei: 'Cô Yamada', clerk: 'Nhân viên' };
const talkOf = l => VO[l.n] ? VO[l.n].d.map(d => [d[0], d[1], d[2], d[3], MN.num(d[1])]).concat(l.talk) : l.talk;
function mTalk(l, box) {
  const V = VO[l.n], D = talkOf(l), ln = (d, i) => `<div class="ln ${d[0] === 'me' ? 'me' : ''}" data-l="${i}"><span class="wh">${Art.who(d[0])}<small>${d[3] || WHOVI[d[0]]}</small></span><div class="bb"><p lang="ja">${ruby(d[4] || MN.kfuri(d[1]))}</p><p class="vi">${d[2]}</p>${spk(d[1], 'Nghe câu này')}</div></div>`;
  const cap = (a, b) => `<div class="tcap slip"><h2 ${b ? 'lang="ja"' : ''}>${a}</h2>${b ? `<p>${b}</p>` : ''}</div>`;
  box.innerHTML = `<div class="collage" style="grid-template-columns:1fr"><section class="cell ging-y"><div class="talk" id="talk">${V ? cap(ruby(MN.num(V.t[0])), V.t[1]) : ''}${D.map((d, i) => (V && i === V.d.length ? cap('Thêm một đoạn ngắn') : '') + ln(d, i)).join('')}</div>
   <div class="row" style="margin-top:18px"><button class="btn red" id="talkall">${Art.speaker()}<span>Nghe cả đoạn</span></button><button class="btn y" id="talkvi" aria-pressed="false">Giấu bản dịch</button><a class="btn" href="#minna-${l.n}-bai">Sang bài tập</a></div></section></div>`;
}
function talkAll(b, l) {
  if (b.dataset.on) { hush(); delete b.dataset.on; $('span', b).textContent = 'Nghe cả đoạn'; return $$('.ln.now').forEach(x => x.classList.remove('now')); }
  hush(); const me = run; const T = talkOf(l); let i = 0; b.dataset.on = 1; $('span', b).textContent = 'Dừng đọc';
  const stop = () => { delete b.dataset.on; const s = $('span', b); if (s) s.textContent = 'Nghe cả đoạn'; $$('.ln.now').forEach(x => x.classList.remove('now')); };
  const step = () => { if (me !== run) return; $$('.ln.now').forEach(x => x.classList.remove('now')); if (i >= T.length) return stop(); $(`[data-l="${i}"]`)?.classList.add('now'); if (!speak(T[i++][1], () => setTimeout(step, 320))) stop(); }; step();
}

/* ---- nghe và đọc (luyen-data.js) ---- */
let LQ = {};
const lqOf = (l, k, n) => LQ[l.n + k] = LQ[l.n + k] || { a: Array(n).fill(null) };
function lqSet(l, k, i, ok, v) {
  const q = LQ[l.n + k]; if (q.a[i]) return; q.a[i] = { v, ok }; thunk(ok);
  if (q.a.every(Boolean)) { const n = q.a.filter(x => x.ok).length; S.lu[l.n + k] = Math.max(S.lu[l.n + k] || 0, n === q.a.length ? 3 : Math.min(n, 2)); save(); }
}
const lqEnd = (l, k, next, tx) => { const q = LQ[l.n + k], N = q.a.length; if (!q.a.every(Boolean)) return ''; const n = q.a.filter(x => x.ok).length;
  return `<div class="lend slip">${n === N ? `<div class="stamp">${seal()}</div>` : Art.steamer()}<div><h2>${n === N ? `Đúng cả ${N} câu!` : `Đúng ${n}/${N} câu`}</h2><div class="row"><button class="btn" data-lre="${k}">Làm lại</button><a class="btn red" href="#minna-${l.n}-${next}">${tx}</a></div></div></div>`; };
const ops = (a, o, ok, at) => `<div class="lops">${o.map((x, k) => `<button class="op ${a ? k === ok ? 'good' : k === a.v ? 'bad' : 'dim' : ''}" lang="ja" ${at}.${k}" ${a ? 'disabled' : ''}>${ruby(x)}</button>`).join('')}</div>`;
function mKiku(l, box) {
  const L = LUYEN[l.n].ng, q = lqOf(l, 'kiku', 3), bg = ['ging-y', 'dots', 'ging-b'];
  box.innerHTML = `<div class="collage lu">${L.map((e, i) => { const a = q.a[i], W = [...new Set(e.d.map(d => d[0]))];
    return `<section class="cell ${bg[i]}"><div class="lcard slip"><h2><b>${i + 1}</b>Nghe và trả lời</h2><div class="duet" data-duet="${i}">${W.map(w => `<span class="wh" data-w="${w}">${Art.who(w)}<small>${WHOVI[w]}</small></span>`).join('')}</div>
     <button class="btn red" data-lp="${i}">${Art.speaker()}<span>Nghe đoạn ${i + 1}</span></button><div class="lq"><p lang="ja">${ruby(e.q)}</p>${a ? `<small>${e.vi[0]} ${e.vi[1][e.ok]}.</small>` : ''}</div>
     ${ops(a, e.o, e.ok, `data-la="${i}`)}
     ${a ? `<ul class="ltx">${e.d.map(d => `<li><b>${WHOVI[d[0]]}</b><span lang="ja">${ruby(d[1])}</span>${spk(d[1], 'Nghe câu này')}</li>`).join('')}</ul>` : ''}</div></section>`; }).join('')}</div>
   ${lqEnd(l, 'kiku', 'yomu', 'Sang bài đọc')}${IN_APP ? '<p class="credit">Có băng Minna của riêng bạn? <a href="#tusach">Cất vào quán một lần</a>, máy cassette sẽ hiện ngay trong từng bài.</p>' : ''}`;
}
function playLines(b, D, on) {
  const t = $('span', b), was = b.dataset.on, off = () => { delete b.dataset.on; t.textContent = b.dataset.t; on(-1); };
  $$('[data-lp][data-on]').forEach(x => { delete x.dataset.on; $('span', x).textContent = x.dataset.t; }); $$('.duet .now,.ysheet .now').forEach(x => x.classList.remove('now'));
  hush(); if (was) return off(); const me = run; b.dataset.t = t.textContent; b.dataset.on = 1; t.textContent = 'Dừng'; let i = 0;
  const step = () => { if (me !== run) return; if (i >= D.length) return off(); on(i); if (!speak(D[i++], () => setTimeout(step, 350))) off(); }; step();
}
function mYomu(l, box) {
  const R = LUYEN[l.n], q = lqOf(l, 'yomu', 3 + LUYEN[l.n].m.length);
  box.innerHTML = `<div class="collage yo"><section class="cell kraft"><div class="ystk"><article class="ysheet slip"><div class="ytop">${Art.food(l.food)}<div><h2 lang="ja">${ruby(R.t[0])}</h2><p>${R.t[1]}</p></div></div>
    ${R.s.map((s, i) => `<button class="ys" data-ys="${i}" aria-expanded="false"><span lang="ja">${ruby(s[0])}</span><i hidden>${s[1]}</i></button>`).join('')}</article>
    <div class="row"><button class="btn red" data-lp="y">${Art.speaker()}<span>Nghe cả bài</span></button><button class="btn y" id="yall" aria-pressed="false">Xem bản dịch</button></div><p class="credit">Bấm vào từng câu để xem nghĩa.</p></div></section>
   <section class="cell ging-b"><h2>Đúng hay sai?</h2>${R.q.map(([t, ok, vi], i) => { const a = q.a[i]; return `<div class="slip tf"><p lang="ja">${ruby(t)}${a ? `<small>${vi}</small>` : ''}</p><div>${[['◯', true, 'Đúng'], ['✕', false, 'Sai']].map(([c, v, n]) => `<button class="${a ? v === ok ? 'good' : v === a.v ? 'bad' : 'dim' : ''}" data-tf="${i}.${v ? 1 : 0}" aria-label="${n}" ${a ? 'disabled' : ''}>${c}</button>`).join('')}</div></div>`; }).join('')}<h2>Trả lời câu hỏi</h2>${R.m.map((e, i) => `<div class="slip ymc"><p lang="ja">${ruby(e.q)}</p>${ops(q.a[3 + i], e.o, e.ok, `data-ym="${i}`)}</div>`).join('')}${lqEnd(l, 'yomu', 'bai', 'Làm bài tập')}</section></div>`;
}
function luyenClick(b, d) {
  if (d.pf) { map.sel = d.pf; map.r = 'all'; location.hash = 'tour'; return 1; }
  if (d.ke) { const [p, a] = location.hash.slice(1).split('-'); return playLines(b, (p === 'minna' ? BUNKA[a].s : reading(a).e).map(s => s[0]), i => $$('.ys').forEach((x, k) => x.classList.toggle('now', k === i))), 1; }
  if (d.ys) { yOpen(b, b.getAttribute('aria-expanded') !== 'true'); return 1; }
  if (b.id === 'yall') { const o = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', o); b.textContent = o ? 'Giấu bản dịch' : 'Xem bản dịch'; $$('.ys').forEach(x => yOpen(x, o)); return 1; }
  const l = mless(location.hash.split('-')[1]), R = l && LUYEN[l.n]; if (!R) return;
  const re = f => { const y = scrollY; f(l, $('#mb')); scrollTo({ top: y, behavior: 'instant' }); };
  if (d.lp === 'y') return playLines(b, R.s.map(s => s[0]), i => $$('.ys').forEach((x, k) => x.classList.toggle('now', k === i))), 1;
  if (d.lp) { const D = R.ng[+d.lp].d; return playLines(b, D.map(x => x[1]), i => $$('.wh', $(`[data-duet="${d.lp}"]`)).forEach(x => x.classList.toggle('now', i >= 0 && x.dataset.w === D[i][0]))), 1; }
  if (d.la) { const [i, k] = d.la.split('.').map(Number); hush(); lqSet(l, 'kiku', i, k === R.ng[i].ok, k); re(mKiku); return 1; }
  if (d.tf || d.ym) {
    const [i, v] = (d.tf || d.ym).split('.').map(Number), op = $$('.ys').map(x => x.getAttribute('aria-expanded') === 'true'); hush();
    if (d.tf) lqSet(l, 'yomu', i, !!v === R.q[i][1], !!v); else lqSet(l, 'yomu', 3 + i, v === R.m[i].ok, v);
    re(mYomu); op.forEach((o, k) => o && yOpen($$('.ys')[k], true)); return 1;
  }
  if (d.lre) { delete LQ[l.n + d.lre]; hush(); (d.lre === 'kiku' ? mKiku : mYomu)(l, $('#mb')); $('.tabs', view).scrollIntoView({ block: 'start' }); return 1; }
}
const yOpen = (x, o) => { x.setAttribute('aria-expanded', o); $('i', x).hidden = !o; };

/* ---- bài tập ---- */
const DRILLS = {
  tuvung: ['Từ vựng', 'Chọn nghĩa, chọn chữ, gõ cách đọc', 'memo'], nghe: ['Nghe', 'Nghe từ rồi chọn nghĩa', 'read'], noi: ['Nối cặp', 'Ghép từ với nghĩa', 'tea'],
  gram: ['Trợ từ và mẫu câu', 'Điền vào chỗ trống', 'quiz'], xep: ['Xếp câu', 'Ghép các mảnh thành câu', 'tour'], chia: ['Chia từ', 'Đổi động từ, tính từ sang thể khác', 'memo'],
};
const drillsOf = l => Object.keys(DRILLS).filter(k => k === 'gram' || k === 'xep' ? l.gram.length : k === 'chia' ? FORMS[l.n] : true);
function mBai(l, box) {
  box.innerHTML = `<div class="collage" style="grid-template-columns:1fr"><section class="cell ging-b"><div class="drl"><a class="ticket exam" href="#minna-${l.n}-test">${Art.food(l.food)}<div><b>Bài kiểm tra ${l.n ? 'bài ' + l.n : 'nhập môn'}</b><span>12 câu trộn mọi dạng, đúng từ ${MPASS} câu là được đóng dấu.</span><span>${S.mn[l.n] != null ? `Điểm cao nhất: ${S.mn[l.n]}/12` : 'Chưa làm lần nào'}</span></div>${mpassed(l) ? seal() : ''}</a>${drillsOf(l).map(k => `<a class="ticket" href="#minna-${l.n}-${k}">${Art.tab(DRILLS[k][2])}<b>${DRILLS[k][0]}</b><span>${DRILLS[k][1]}</span></a>`).join('')}</div></section></div>${mVo(l)}`;
}
/* vở bài tập (vo-data.js): gõ kana, chữ Hán hay romaji đều được */
const VB = /(\{[^}]*\})/, noFuri = t => t.replace(/([一-龯々]+)\[[^\]]*\]/g, '$1'), normV = t => normR(t.normalize('NFKC')).replace(/[、,!?！？…「」()（）~～]/g, '');
/* trợ từ は を へ gõ romaji kiểu nào cũng nhận, kể cả trộn */
const roma = a => [[/は(?= |$)/g, 'わ'], [/を/g, 'お'], [/へ(?= |$)/g, 'え']].reduce((L, [r, x]) => L.concat(L.map(t => t.replace(r, x))), [a]).map(t => MN.romaji(t));
const same = (v, A) => A.some(a => [a, noFuri(MN.num(a + '。')), noFuri(MN.kanji(a + '。')), ...roma(a)].some(x => normV(x) === normV(v)));
const voOf = l => S.vo[l.n] = S.vo[l.n] || { at: 0, a: {} };
function mVo(l) {
  const V = VO[l.n]; if (!V) return ''; const a = voOf(l).a, st = k => ['bad', 'good'][a[k]?.[1]] || '';
  const inp = (k, w, lab) => `<input data-vo="${k}" class="${st(k)}" lang="ja" style="${w}" value="${(a[k]?.[0] || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" aria-label="${lab}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
  const f = V.f.map(([j, vi], i) => { let b = 0; const m = j.match(/^(.*?)(?: \(([^)]*)\))?$/), P = m[1].split(VB); return `<li><p lang="ja">${P.map((x, k) => k % 2 ? inp(`f${i}.${b++}`, `width:${Math.max(3.2, Math.max(...x.slice(1, -1).split('/').map(t => t.length)) + 1.8)}em`, `Câu ${i + 1}, chỗ trống ${b}`) : ruby(MN.num(x))).join('')}${m[2] ? `<small>${m[2]}</small>` : ''}</p><p class="vi">${vi}</p><p class="key" data-key="f${i}" hidden></p></li>`; }).join('');
  const w = V.w.map(([vi], i) => `<li><p class="vi b">${vi}</p>${inp(`w${i}`, 'width:100%', `Câu ${i + 1} viết tiếng Nhật`)}<p class="key" data-key="w${i}" hidden></p></li>`).join('');
  const r = V.r.map((e, i) => `<div class="slip ymc"><p lang="ja">${ruby(e.q)}</p>${ops(a['r' + i] && { v: a['r' + i][0] }, e.o, e.ok, `data-vr="${i}`)}</div>`).join('');
  return `<div class="collage vo" id="vo"><section class="cell ging-b vr"><h2>Chọn câu đáp</h2><div>${r}</div></section><section class="cell kraft"><div class="slip vsheet"><h2>Điền vào chỗ trống</h2><ol>${f}</ol></div></section><section class="cell dots"><div class="slip vsheet"><h2>Viết bằng tiếng Nhật</h2><ol>${w}</ol></div></section>
   <section class="cell ging-y vend"><div class="row"><button class="btn red" id="vochk">Chấm bài</button><button class="btn y" id="vokey" aria-pressed="false">Xem đáp án</button><button class="btn" id="vore">Làm lại</button></div><p class="vsay" role="status"></p><p class="credit">Gõ kana, chữ Hán hay romaji đều được. Bài làm được giữ lại cho lần sau.</p></section></div>`;
}
const voAns = (l, k) => { const [, t, i, b] = k.match(/(\w)(\d+)(?:\.(\d))?/), V = VO[l.n]; return t === 'w' ? V.w[i][1] : V.f[i][0].match(/\{[^}]*\}/g)[b].slice(1, -1).split('/'); };
function voKeys(l, ks, on) {
  ks.forEach(k => { const p = $(`[data-key="${k}"]`); p.hidden = !on; if (!on) return; const V = VO[l.n], i = +k.slice(1);
    p.innerHTML = k[0] === 'w' ? `<span lang="ja">${ruby(MN.num(V.w[i][1][0] + '。'))}</span>${spk(V.w[i][1][0], 'Nghe câu mẫu')}${S.vo[l.n].a[k]?.[1] === 0 ? `<button class="btn" data-vok="${k}">Mình viết đúng ý</button>` : ''}` : `<span lang="ja">${V.f[i][0].match(/\{[^}]*\}/g).map(x => x.slice(1, -1).split('/').join(' / ')).join('、 ')}</span>`; });
}
function voSay(l) { const n = $$('[data-vo]').length, g = $$('[data-vo].good').length, e = $$('[data-vo]').filter(x => !x.value.trim()).length; $('.vsay').textContent = g === n ? `Đúng hết ${n} chỗ. Giỏi quá!` : `Đúng ${g}/${n} chỗ${e ? `, còn trống ${e}` : ''}.`; }
function voClick(b, d) {
  const l = mless(location.hash.split('-')[1]); if (!l || !VO[l.n] || !$('#vo')) return; const a = voOf(l), I = $$('[data-vo]'), all = [...$$('[data-key]')].map(x => x.dataset.key);
  const put = () => { a.at = Date.now(); save(); };
  if (b.id === 'vochk') {
    I.forEach(x => { const k = x.dataset.vo, v = x.value.trim(); x.classList.remove('good', 'bad'); if (!v) { delete a.a[k]; return; } const ok = same(v, voAns(l, k)) || (a.a[k]?.[1] === 1 && a.a[k][0] === v); a.a[k] = [v, ok ? 1 : 0]; x.classList.add(ok ? 'good' : 'bad'); });
    const bad = [...new Set(I.filter(x => x.classList.contains('bad')).map(x => x.dataset.vo.split('.')[0]))]; voKeys(l, all, false); voKeys(l, bad, true); $('#vokey').setAttribute('aria-pressed', false); $('#vokey').textContent = 'Xem đáp án'; thunk(!bad.length); voSay(l); put(); return 1;
  }
  if (b.id === 'vokey') { const o = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', o); b.textContent = o ? 'Giấu đáp án' : 'Xem đáp án'; voKeys(l, all, o); return 1; }
  if (b.id === 'vore') { a.a = {}; put(); $('#vo').outerHTML = mVo(l); $('#vo').scrollIntoView({ block: 'start' }); return 1; }
  if (d.vr) { const [i, v] = d.vr.split('.').map(Number), ok = v === VO[l.n].r[i].ok; a.a['r' + i] = [v, ok ? 1 : 0]; put(); thunk(ok); $$('button', b.parentNode).forEach((x, k) => { x.disabled = true; x.classList.add(k === VO[l.n].r[i].ok ? 'good' : k === v ? 'bad' : 'dim'); }); return 1; }
  if (d.vok) { const x = $(`[data-vo="${d.vok}"]`); a.a[d.vok] = [x.value.trim(), 1]; x.classList.replace('bad', 'good'); b.remove(); voSay(l); put(); return 1; }
}
document.addEventListener('input', e => { const x = e.target, k = x.dataset?.vo; if (!k) return; x.classList.remove('good', 'bad'); const l = mless(location.hash.split('-')[1]), a = voOf(l); if (x.value.trim()) a.a[k] = [x.value]; else delete a.a[k]; a.at = Date.now(); clearTimeout(voOf.t); voOf.t = setTimeout(save, 500); });
document.addEventListener('keydown', e => { if (e.target.dataset?.vo && e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); const I = $$('[data-vo]'), n = I[I.indexOf(e.target) + 1]; n ? n.focus() : $('#vochk').click(); } }, true);
/* các thể được luyện ở từng bài */
const VF = { masen: 'phủ định', mashita: 'quá khứ', masendeshita: 'quá khứ phủ định', tai: 'muốn làm (たい)', te: 'thể て', nai: 'thể ない', dic: 'thể từ điển', ta: 'thể た' }, AF = { neg: 'phủ định', past: 'quá khứ', pneg: 'quá khứ phủ định', te: 'nối câu (て)' };
const FORMS = { 4: ['masen', 'mashita', 'masendeshita'], 5: ['masen', 'mashita', 'masendeshita'], 6: ['masen', 'mashita', 'masendeshita'], 7: ['masen', 'mashita', 'masendeshita'], 8: ['a:neg'], 9: ['a:neg'], 12: ['a:neg', 'a:past', 'a:pneg'], 13: ['tai'], 14: ['te'], 15: ['te'], 16: ['te', 'a:te'], 17: ['nai', 'nai', 'te'], 18: ['dic', 'dic', 'nai'], 19: ['ta', 'ta', 'te'], 20: ['dic', 'nai', 'ta'], 21: ['dic', 'nai', 'ta'], 22: ['dic', 'nai', 'ta', 'te'], 23: ['dic', 'nai', 'ta'], 24: ['te'], 25: ['ta', 'te', 'nai'] };
const upto = (l, f) => { const out = []; for (let n = l.n; n >= 0 && out.length < 24; n--) out.push(...MN.lessons[n].words.filter(f)); return out; };
function wrongForms(w, f) {
  const k = w.kana;
  if (/^a/.test(w.pos)) { const i = w.pos === 'ai', r0 = k.slice(0, -1); return ({ neg: i ? [k + 'じゃ ありません', k + 'くないです', r0 + 'じゃないです'] : [k + 'くないです', k + 'くありません', k + 'な ありません'], past: i ? [k + 'でした', k + 'かったです', r0 + 'くでした'] : [k + 'かったです', k + 'くなかったです', k + 'だったでした'], pneg: i ? [k + 'じゃ ありませんでした', r0 + 'くないでした', k + 'くなかったです'] : [k + 'くなかったです', k + 'かったないです', k + 'くないでした'], te: i ? [k + 'で', k + 'て', r0 + 'て'] : [k + 'くて', k + 'なで', k + 'て'] })[f]; }
  const c = MN.conj(k, w.pos), s = c.st, b = s.slice(0, -1);
  if (['masen', 'mashita', 'masendeshita'].includes(f)) return ['masen', 'mashita', 'masendeshita'].filter(x => x !== f).map(x => c[x]).concat(s + 'ましたない', k);
  if (f === 'tai') return [c.dic + 'たいです', c.te + 'たいです', k + 'たいです'];
  if (f === 'te' || f === 'ta') { const e = f === 'te' ? ['て', 'で'] : ['た', 'だ']; return (w.pos === 'v1' ? shuffle([b + 'っ' + e[0], b + 'ん' + e[1], b + 'い' + e[0], b + 'い' + e[1], b + 'し' + e[0], s + e[0]]) : w.pos === 'v2' ? [s + 'っ' + e[0], s + 'ん' + e[1], s + 'い' + e[0]] : [b + (/き$/.test(s) ? 'いて' : 'って').slice(0, 1) + e[0], s + 'っ' + e[0], b + 'ん' + e[1]]); }
  if (f === 'nai') return w.pos === 'v1' ? [s + 'ない', c.dic + 'ない', b + c.dic.slice(-1).replace(/./, x => ({ 'う': 'え', 'く': 'け', 'ぐ': 'げ', 'す': 'せ', 'つ': 'て', 'ぬ': 'ね', 'ぶ': 'べ', 'む': 'め', 'る': 'れ' })[x] || x) + 'ない'] : w.pos === 'v2' ? [s + 'らない', c.dic + 'ない', s + 'わない'] : [c.dic + 'ない', s + 'らない', b + (/き$/.test(s) ? 'きない' : 'さない')];
  return w.pos === 'v1' ? [s + 'る', s + 'う', s].filter(x => x !== c.dic).concat(b + 'える') : w.pos === 'v2' ? [s + 'う', s + 'す', s + 'く'] : [s + 'る', b + 'う', s + 'す'];
}
/* câu để luyện: lấy từ ví dụ của bài, bỏ câu đối đáp và câu có ký hiệu */
function sents(l) {
  if (l.sen) return l.sen; const seen = new Set(), out = [], add = (raw, jp, vi, w = 0) => { raw = raw.trim(); if (!vi || seen.has(raw) || !/^[^（(→：「…？／～\[［]+。$/.test(raw) || /。./.test(raw)) return; const a = raw.slice(0, -1).split(' '), b = jp.trim().slice(0, -1).split(' '); if (a.length !== b.length) return; seen.add(raw); out.push({ raw, a, b, vi, w }); };
  l.gram.forEach(g => (g.examples || []).forEach(e => add(e.s, MN.kanji(e.s), e.t, 1))); l.kex.forEach(e => add(e[0], MN.kfuri(e[0]), e[1], 1)); l.words.forEach(w => add(w.exRaw, w.ex, w.exVi));
  return l.sen = out;
}
const NOUNS = new Set(MWORDS.filter(w => ['n', 'pr'].includes(w.pos)).map(w => w.kana)), isN = t => NOUNS.has(t) || /さん$/.test(t) || (/^[ァ-ヶー]{2,}$/.test(t));
const PDIS = { 'を': ['に', 'で', 'へ'], 'へ': ['を', 'が', 'と'], 'に': ['を', 'が', 'と'], 'で': ['を', 'が', 'へ'], 'は': ['を', 'に', 'で'], 'が': ['を', 'に', 'で'], 'と': ['を', 'で', 'へ'], 'も': ['を', 'に', 'で'] };
function mkQ(type, o) { return { type, ...o, ops: o.a && o.bad ? shuffle([o.a, ...o.bad]) : undefined }; }
const uniq3 = (a, xs) => [...new Set(xs)].filter(x => x !== a).slice(0, 3);
const GEN = {
  /* từ */
  vocab(l, n, types) {
    const ws = shuffle(l.words), pool = [...l.words, ...upto(l, () => 1)], same = (w, k) => uniq3(w[k], [...shuffle(pool.filter(x => x.part === w.part)), ...shuffle(pool)].filter(x => x.vi !== w.vi && x.kana !== w.kana).map(x => x[k]));
    const why = w => `${w.jp} (${w.kana}) = ${w.vi}`, say = w => w.kana.replace(/～/g, '');
    return ws.slice(0, n).map((w, i) => {
      let t = types[i % types.length]; const typ = /^[ぁ-ゖァ-ヶ]{2,7}$/.test(w.kana);
      if (t === 'rd' && !(/[一-鿿]/.test(w.kj) && !/[／～]/.test(w.jp))) t = 'jv'; if (t === 'ty' && !typ) t = 'vj';
      if (t === 'vj') return mkQ('vj', { ask: 'Tiếng Nhật nói thế nào?', t: w.vi, a: w.jp, bad: same(w, 'jp'), why: why(w), say: say(w) });
      if (t === 'rd') return mkQ('rd', { ask: 'Chữ này đọc là gì?', t: plain(w.jp), a: w.kana, bad: near(w, pool), why: why(w), say: say(w) });
      if (t === 'ls') return mkQ('ls', { ask: 'Nghe rồi chọn nghĩa đúng', t: '', a: w.vi, bad: same(w, 'vi'), why: why(w), say: say(w) });
      if (t === 'ty') return mkQ('ty', { ask: 'Gõ từ này bằng hiragana hoặc romaji', t: w.vi, a: w.kana, why: why(w), say: say(w) });
      return mkQ('jv', { ask: 'Từ này nghĩa là gì?', t: w.jp, a: w.vi, bad: same(w, 'vi'), why: why(w), say: say(w) });
    });
  },
  noi(l, n) { const ws = shuffle(l.words.filter(w => w.kana.length < 12)), out = []; for (let i = 0; i < n; i++) { const p = [], v = new Set(); while (p.length < 5 && ws.length) { const w = ws.pop(); if (!v.has(w.vi) && !v.has(w.kana)) { v.add(w.vi); v.add(w.kana); p.push(w); } } if (p.length === 5) out.push({ type: 'pr', ask: 'Nối từ với nghĩa', pairs: p, R: shuffle(p), why: 'Nối sai không quá một lần thì được tính là đúng.' }); } return out; },
  gram(l, n) {
    const own = shuffle(l.gaps).map(q => { const [s, d, vi] = q.split('|'), a = s.match(/【(.+?)】/)[1]; return mkQ('gp', { ask: 'Điền vào chỗ trống', t: MN.kfuri(s.replace(/【.+?】/, '＿＿')).replace('＿＿', '（　　）'), vi, a, bad: d.split(','), why: `${ruby(MN.kfuri(s.replace(/[【】]/g, '')))}`, say: s.replace(/[【】]/g, '') }); });
    const auto = shuffle(sents(l)).sort((x, y) => y.w - x.w).flatMap(s => { const c = shuffle(s.a.map((t, i) => [t, i]).filter(([t, i]) => i < s.a.length - 1 && PDIS[t.slice(-1)] && isN(t.slice(0, -1)) && !(/[にと]$/.test(t) && /あ[いっう]|はな|けっこん|そうだん/.test(s.a[i + 1])))); if (!c.length) return []; const [t, i] = c[0], a = t.slice(-1), b = [...s.b]; b[i] = b[i].slice(0, -1) + '（　　）'; return [mkQ('gp', { ask: 'Chọn trợ từ đúng', t: b.join(' ') + '。', vi: s.vi, a, bad: PDIS[a], why: s.b.join(' ') + '。', say: s.raw })]; });
    const seen = new Set(); return [...own, ...auto].filter(q => { const k = q.say.replace(/\s/g, ''); return !seen.has(k) && seen.add(k); }).slice(0, n);
  },
  xep(l, n) { return shuffle(sents(l).filter(s => s.a.length >= 3 && s.a.length <= 7)).sort((x, y) => y.w - x.w).slice(0, n).map(s => { let o; do o = shuffle(s.a.map((_, i) => i)); while (o.every((x, i) => x === i)); return { type: 'od', ask: 'Xếp các mảnh thành câu', t: s.vi, s, o, got: [], why: s.b.join(' ') + '。', say: s.raw }; }); },
  chia(l, n) {
    const F = FORMS[l.n]; if (!F) return []; const V = shuffle(upto(l, w => /^v/.test(w.pos) && !/[\s／～]/.test(w.kana) && MN.conj(w.kana, w.pos))), A = shuffle(upto(l, w => /^a(i|na)$/.test(w.pos) && !/[\s／～]/.test(w.kana)));
    return Array.from({ length: n }, (_, i) => { const f = F[i % F.length], adj = f.startsWith('a:'), k = f.replace('a:', ''), w = (adj ? A : V).pop(); if (!w) return; const c = adj ? MN.conjA(w.kana, w.pos) : MN.conj(w.kana, w.pos); return mkQ('cj', { ask: `Chọn dạng đúng: ${(adj ? AF : VF)[k]}`, t: w.jp, vi: `${w.vi} · ${w.kind}`, a: c[k], bad: uniq3(c[k], wrongForms(w, k)), why: `${w.kana} → ${c[k]}`, say: c[k] }); }).filter(Boolean);
  },
};
const near = (w, pool) => uniq3(w.kana, [...pool].filter(x => x.kana !== w.kana && !/[～／\s]/.test(x.kana)).map(x => [x, Math.abs(x.kana.length - w.kana.length) * 2 - (x.kana[0] === w.kana[0] ? 2 : 0) - (x.kana.slice(-1) === w.kana.slice(-1) ? 1.5 : 0) + Math.random()]).sort((a, b) => a[1] - b[1]).map(x => x[0].kana));
function makeM(l, kind) {
  let qs;
  if (kind === 'test') {
    const g = GEN.gram(l, 3), x = GEN.xep(l, 2), c = GEN.chia(l, 2);
    qs = [...g, ...x, ...c]; qs = [...GEN.vocab(l, 12 - qs.length, ['jv', 'ls', 'vj', 'rd', 'ty']), ...qs];
  } else qs = kind === 'tuvung' ? GEN.vocab(l, 10, ['jv', 'vj', 'rd', 'ty', 'jv']) : kind === 'nghe' ? GEN.vocab(l, 8, ['ls']) : kind === 'noi' ? GEN.noi(l, 3) : GEN[kind](l, 8);
  return { m: l, kind, qs, i: 0, res: [], ans: null };
}
function paintM() {
  const { m: l, kind, qs, i, res } = Q, q = qs[i], back = `<p class="row" style="margin-top:18px"><a class="btn" href="#minna-${l.n}-bai">Về bài tập ${l.n ? 'bài ' + l.n : 'nhập môn'}</a></p>`;
  const card = `<div class="card8 n${qs.length}" style="--n:${qs.length}" aria-label="Phiếu: ${res.filter(Boolean).length} câu đúng">${qs.map((_, k) => k < res.length ? (res[k] ? `<span class="ok">${Art.pawstamp()}</span>` : '<span class="no">×</span>') : `<span class="${k === i ? 'cur' : ''}">${k + 1}</span>`).join('')}</div>`;
  if (!q) return finishM(card, back);
  const jpT = ['jv', 'rd', 'gp', 'cj'].includes(q.type);
  const head = q.type === 'ls' ? `<button class="btn y" data-say="${q.say}" style="font-size:20px;min-height:62px">${Art.speaker()}Bấm để nghe</button><button class="btn" id="noear" style="font-size:14px;padding:3px 12px">Không nghe được? Hiện chữ kana</button>` : `${q.t ? `<p class="t ${q.t.length > 34 ? 'sm' : ''}" ${jpT ? 'lang="ja"' : ''}>${ruby(q.t)}</p>` : ''}${q.vi ? `<p>${q.vi}</p>` : ''}`;
  const body = q.type === 'pr' ? `<div class="prs">${[0, 1].map(c => `<div>${(c ? q.R : q.pairs).map(w => `<button class="tile" data-pr="${c}" data-id="${w.id}" ${c ? '' : 'lang="ja"'}>${c ? w.vi : ruby(w.jp)}</button>`).join('')}</div>`).join('')}</div>`
    : q.type === 'od' ? `<div class="ans" id="ans" aria-label="Câu của bạn"></div><div class="bank" id="bank"></div><div class="row"><button class="btn red" id="odok">Xong câu này</button></div>`
    : q.type === 'ty' ? `<form class="ty" id="ty"><input id="tyi" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Cách đọc" placeholder="たべます / tabemasu"><button class="btn red">Kiểm tra</button></form>`
    : `<div class="ops">${q.ops.map((o, k) => `<button class="op" data-op="${k}" ${['vj', 'rd', 'gp', 'cj'].includes(q.type) ? 'lang="ja"' : ''}>${ruby(o)}</button>`).join('')}</div>`;
  view.innerHTML = `<div class="quiz kraft">${card}<div class="q woodb ${q.type === 'pr' ? 'low' : ''}" id="q"><div><p class="ask">${q.ask}</p>${head}</div></div>${body}<div id="after" aria-live="polite"></div></div>${back}`;
  if (q.type === 'od') paintOd(q); if (q.type === 'pr') { q.bad = 0; q.done = 0; q.sel = null; }
  if (q.type === 'ls') setTimeout(() => { if (Q && Q.qs?.[Q.i] === q && Q.ans === null) talk(q.say); }, 350);
}
const settle = (ok, q) => { Q.ans = 0; Q.res.push(ok); thunk(ok); mark(ok, q); };
function paintOd(q) {
  $('#ans').innerHTML = q.got.map((x, k) => `<button class="tile" data-un="${k}" lang="ja">${ruby(q.s.b[x])}</button>`).join('') || '<span>Bấm các mảnh bên dưới theo thứ tự</span>';
  $('#bank').innerHTML = q.o.map(x => `<button class="tile" data-od="${x}" lang="ja" ${q.got.includes(x) ? 'disabled' : ''}>${ruby(q.s.b[x])}</button>`).join('');
  $('#odok').disabled = q.got.length < q.s.a.length;
}
/* tiếng Nhật cho đổi chỗ các cụm có trợ từ: chỉ cần vị ngữ ở cuối và từ bổ nghĩa đứng ngay trước từ của nó */
function orderOk(s, got) {
  const a = s.a, w = got.map(x => a[x]), n = a.length; if (w.join(' ') === a.join(' ')) return true;
  if (a.some((t, i) => i < n - 1 && /、$|(とき|と|ら|から|が、|て|で)、?$/.test(t) && /[るたいすてで]と$|とき|たら|、$/.test(t))) return false;
  if (w[n - 1] !== a[n - 1]) return false; const free = t => t.length > 1 && /(は|が|を|に|で|へ|も|から|まで)$/.test(t) && isN(t.replace(/(は|が|を|に|で|へ|も|から|まで)$/, ''));
  for (let i = 0; i < n - 1; i++) if (!free(a[i]) && w[w.indexOf(a[i]) + 1] !== a[i + 1]) return false;
  return true;
}
const normR = t => kata2hira(t.trim().toLowerCase()).replace(/[\s'’\-・。.]/g, '').replace(/ā/g, 'aa').replace(/ī/g, 'ii').replace(/ū/g, 'uu').replace(/ē/g, 'ee').replace(/ō/g, 'ou').replace(/si/g, 'shi').replace(/ti/g, 'chi').replace(/tu/g, 'tsu').replace(/hu/g, 'fu').replace(/zi|di/g, 'ji').replace(/([zj])y/g, 'j').replace(/sy/g, 'sh').replace(/ty/g, 'ch').replace(/nn(?![aiueoy])/g, 'n').replace(/oo/g, 'ou');
function finishM(card, back) {
  const { m: l, kind, res, qs } = Q, n = res.filter(Boolean).length, test = kind === 'test', ok = n >= (test ? MPASS : Math.ceil(qs.length * .75)), had = mpassed(l), nx = mless(l.n + 1);
  if (test && !Q.saved) { Q.saved = true; S.mn[l.n] = Math.max(S.mn[l.n] || 0, n); save(); if (ok) thunk(true); }
  const ds = drillsOf(l), nd = ds[ds.indexOf(kind) + 1];
  view.innerHTML = `<div class="quiz kraft">${card}<div class="result">${test && ok ? `<div class="stamp">${seal()}</div>` : Art.onigiri(ok ? 2 : n * 2 >= qs.length ? 1 : 0)}<h2>${n}/${qs.length} câu đúng</h2>${test ? (ok ? `${had ? '' : Art.food(l.food)}<p>${had ? 'Con dấu của bài này vẫn nằm trong sổ của bạn.' : `${l.foodVi} đã vào sổ món của bạn!`}</p>` : `<p>Cần ${MPASS} câu để được đóng dấu. Luyện thêm vài dạng rồi thử lại nhé.</p>`) : `<p>${ok ? 'Tốt lắm, bạn nắm phần này rồi.' : 'Xem lại bài một chút rồi làm lại nhé.'}</p>`}
   <div class="row">${test ? (ok && nx ? `<a class="btn red" href="#minna-${nx.n}">Bài tiếp: ${nx.vi}</a>` : `<a class="btn red" href="#minna-${l.n}">Ôn lại thẻ</a>`) : `<a class="btn red" href="#minna-${l.n}-${nd || 'test'}">${nd ? 'Luyện tiếp: ' + DRILLS[nd][0] : 'Làm bài kiểm tra'}</a>`}<button class="btn" id="redo">Làm lại, đổi câu khác</button></div></div></div>${back}`;
  const a = $('.result>.art', view); if (a) a.style.maxWidth = a.classList.contains('food') ? '220px' : '150px';
}
function minnaClick(b, d) {
  if (luyenClick(b, d) || voClick(b, d)) return 1;
  const q = Q?.m && Q.qs[Q.i];
  if (d.stk) { startDeck(d.stk); paintCard(); paintStacks(stackOf(d.stk).words[0].ml); if (innerWidth < 900) $('#deck').scrollIntoView({ block: 'start' }); return 1; }
  if (d.gr) { $('#g' + d.gr).scrollIntoView({ block: 'start' }); return 1; }
  if (b.id === 'talkall') { talkAll(b, mless(location.hash.split('-')[1])); return 1; }
  if (b.id === 'talkvi') { const o = $('#talk').classList.toggle('novi'); b.setAttribute('aria-pressed', o); b.textContent = o ? 'Hiện bản dịch' : 'Giấu bản dịch'; return 1; }
  if (!q || Q.ans !== null) return;
  if (d.od) { q.got.push(+d.od); paintOd(q); return 1; }
  if (d.un) { q.got.splice(+d.un, 1); paintOd(q); return 1; }
  if (b.id === 'odok') { const ok = orderOk(q.s, q.got); $$('#ans .tile,#bank .tile,#odok').forEach(x => x.disabled = true); $('#ans').classList.add(ok ? 'good' : 'bad'); settle(ok, q); return 1; }
  if (d.pr) {
    if (d.pr === '0' || !q.sel) { $$('.tile.sel').forEach(x => x.classList.remove('sel')); if (d.pr === '1') return note('Chọn một từ tiếng Nhật ở cột trái trước nhé.'), 1; q.sel = d.id; b.classList.add('sel'); talk(wordOf(d.id).kana); return 1; }
    const L = $(`[data-pr="0"][data-id="${q.sel}"]`); L.classList.remove('sel');
    if (q.sel === d.id) { [L, b].forEach(x => { x.disabled = true; x.classList.add('hit'); }); if (++q.done === 5) settle(q.bad < 2, q); } else { q.bad++; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); }
    q.sel = null; return 1;
  }
}
document.addEventListener('submit', e => {
  if (e.target.id !== 'ty') return; e.preventDefault(); const q = Q.qs[Q.i], v = $('#tyi').value; if (Q.ans !== null || !v.trim()) return;
  const ok = [q.a, MN.romaji(q.a)].some(x => normR(x) === normR(v)); $('#tyi').disabled = true; $('#ty .btn').disabled = true; $('#tyi').classList.add(ok ? 'good' : 'bad'); settle(ok, q);
});

/* ---- 単語: tra từ trong cả quán ---- */
function wordbook() {
  const n = due().length;
  view.innerHTML = `<div class="head">${Art.master()}<div><h1>Sổ từ của quán</h1><p>Có ${ALLW.length} từ. Gõ tiếng Việt, kana, chữ Hán hoặc romaji để tìm.</p></div></div>
  <div class="collage" style="grid-template-columns:1fr;border-radius:26px"><section class="cell kraft"><div class="find"><input id="find" type="search" aria-label="Tìm từ" placeholder="ví dụ: ăn, 食べます, tabemasu" autocomplete="off" spellcheck="false"><a class="btn ${n ? 'red' : ''}" href="#tango-on">Thẻ cần ôn (${n})</a></div></section><section class="cell ging-b" id="found"></section></div>`;
  const nz = t => t.toLowerCase().normalize('NFC'), flat = t => nz(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const show = () => {
    const raw = nz($('#find').value.trim()), plainQ = flat(raw) === raw; if (!raw) return $('#found').innerHTML = `<h2>Mở từ theo bài</h2><div class="chipsl">${MN.lessons.map(l => `<a class="btn" href="#minna-${l.n}">${l.n || 'Nhập môn'}</a>`).join('')}${LESSONS.map(l => `<a class="btn y" href="#tango-${l.id}">${l.vi}</a>`).join('')}</div>`;
    const ro = raw.replace(/\s/g, ''), sc = w => { const v = plainQ ? flat(w.vi) : nz(w.vi), i = v.split(/[^\p{L}]+/u).join(' '); return (' ' + i + ' ').includes(' ' + raw + ' ') ? (i.startsWith(raw) ? 0 : 1) : w.kana.startsWith(raw) || plain(w.jp).startsWith(raw) ? 0 : w.kana.includes(raw) || plain(w.jp).includes(raw) ? 2 : /^[a-zāīūēō]+$/.test(ro) && normR(w.ml ? w.ro : MN.romaji(w.kana)).startsWith(normR(ro)) ? 1 : 9; };
    const seen = new Set(), hit = ALLW.map(w => [w, sc(w)]).filter(x => x[1] < 9).sort((a, b) => a[1] - b[1] || a[0].kana.length - b[0].kana.length).map(x => x[0]).filter(w => { const k = w.kana + w.vi.toLowerCase(); return !seen.has(k) && seen.add(k); });
    $('#found').innerHTML = hit.length ? `<h2>${hit.length} từ</h2><ul class="wl txt">${hit.slice(0, 40).map(w => `<li><button class="go" data-go="${w.id}"><span class="jp" lang="ja">${ruby(w.jp)}</span><span>${w.vi}<small>${w.ml ? numVi(w.ml) : w.l.vi}</small></span></button>${spk(w.kana.replace(/～/g, ''), 'Nghe ' + w.kana)}</li>`).join('')}</ul>${hit.length > 40 ? '<p>Đang hiện 40 từ đầu. Gõ thêm để thu hẹp.</p>' : ''}` : '<h2>Không thấy từ này</h2><p>Thử gõ ngắn hơn, hoặc gõ bằng kana.</p>';
  };
  $('#find').addEventListener('input', show); show();
}

/* ---------- 日本ツアー ---------- */
/* Bản đồ vẽ từ japan.js. Khung nhìn (viewBox) đổi theo vùng; Okinawa nằm trong ô riêng như bản đồ in của Nhật. */
const RCOL = { hokkaido: '#BFDCEB', tohoku: '#CBDDB4', kanto: '#F8DC94', chubu: '#F6C9A4', kansai: '#F3BFC4', chugoku: '#D9C8E8', shikoku: '#BFE0D2', kyushu: '#F2B9A6' };
const RVIEW = { all: [88, -6, 354, 400], hokkaido: [303, -8, 142, 128], tohoku: [272, 100, 142, 128], kanto: [270, 208, 80, 72], chubu: [222, 180, 124, 112], kansai: [206, 246, 72, 65], chugoku: [140, 246, 88, 79], shikoku: [158, 278, 68, 61], kyushu: [90, 290, 116, 105] };
const POS = { fukuoka: [143, 304.5], saga: [122, 311], shimane: [170, 268.5], hiroshima: [182, 284], yamanashi: [295, 254.5], shizuoka: [289, 275.5], ishikawa: [255, 236], saitama: [308, 246.5], kanagawa: [309, 263], osaka: [233, 280], aomori: [335, 132], nagasaki: [118, 322], tokyo: [310, 254], kumamoto: [142, 326] };
const map = { r: 'all', sel: '' };
const at = k => POS[k] || JP[k].c;
function mapSvg() {
  const [vx, vy, vw, vh] = RVIEW[map.r], z = 354 / vw, all = map.r === 'all', open = new Set(STICKERS.filter(s => s.on()).map(s => s.p));
  /* ô Okinawa: góc trái trên của bản đồ lớn, góc phải dưới khi phóng vùng Kyushu */
  const [ix, iy, iw] = map.r === 'kyushu' ? [159, 353, 45] : [96, 4, 118], k = iw / 100, ih = 70 * k;
  const ids = Object.keys(JP), land = id => `<path d="${JP[id].d}" data-p="${id}" class="pf ${open.has(id) ? 'on' : ''} ${map.sel === id ? 'sel' : ''} ${!all && JP[id].r !== map.r ? 'far' : ''}" fill="${RCOL[JP[id].r]}"/>`;
  const stk = [], txt = [];
  ids.forEach(id => {
    if (id === 'okinawa' ? !all && map.r !== 'kyushu' : !all && JP[id].r !== map.r) return;
    const oki = id === 'okinawa', on = open.has(id), f = all ? 5.6 : 11 / z;
    let [x, y] = at(id), size = Math.min(34, Math.max(13, Math.sqrt(JP[id].a) * .92));
    if (oki) { x = ix + iw * .52; y = iy + ih * .5; size = ih * .5; } else if (!all) size = Math.min(size * .85, 40 / z);
    /* tỉnh nhỏ: hình bên trái, tên bên phải, cho khỏi đè sang tỉnh trên dưới */
    const side = on && !all && !oki && JP[id].a < 190, tw = f * Math.max(plain(JP[id].jp).length, JP[id].vi.length * .4), tx = side ? x + size * .46 : x;
    if (side) { size = Math.min(size, 27 / z); x -= tw / 2; }
    if (on) { const top = all || side ? y - size * .56 : y - size * .85; stk.push(`<g class="mk ${S.seen.includes(id) ? '' : 'new'}" style="transform-origin:${x}px ${y}px"><g transform="translate(${(x - size / 2).toFixed(1)} ${top.toFixed(1)}) scale(${(size / 120).toFixed(3)})" class="stkg" stroke="#4A3728" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none">${Art.stickerG(BYP[id].art)}</g></g>`); }
    if (!on || !all) { const ty = y + (on && !side ? size * .23 + f * .8 : f * .36); txt.push(`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" font-size="${f.toFixed(2)}" lang="ja">${plain(JP[id].jp)}</text>${all ? '' : `<text x="${tx.toFixed(1)}" y="${(ty + f * .85).toFixed(1)}" font-size="${(f * .68).toFixed(2)}" class="vi">${JP[id].vi}</text>`}`); }
  });
  return `<svg viewBox="${vx} ${vy} ${vw} ${vh}" class="jp ${all ? 'all' : ''}" aria-hidden="true"><defs><pattern id="nami" width="${26 / z}" height="${16 / z}" patternUnits="userSpaceOnUse"><path d="M${3 / z},${8 / z} q${3 / z},${-4 / z} ${6 / z},0 t${6 / z},0" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="${1.3 / z}" stroke-linecap="round"/></pattern></defs><rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="url(#nami)"/>
  <g class="land"><g class="shade" transform="translate(0 ${3.4 / z})">${ids.filter(i => i !== 'okinawa').map(i => `<path d="${JP[i].d}"/>`).join('')}</g>${ids.filter(i => i !== 'okinawa' && i !== map.sel).map(land).join('')}${map.sel && map.sel !== 'okinawa' ? land(map.sel) : ''}
  ${all || map.r === 'kyushu' ? `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="${7 * k}" class="inset"/><g transform="translate(${ix} ${iy}) scale(${k}) translate(0 -449)"><rect x="0" y="449" width="100" height="70" fill="transparent" data-p="okinawa"/>${land('okinawa')}</g>` : ''}</g>
  <g pointer-events="none">${stk.join('')}${txt.join('')}</g></svg>`;
}
const cond = s => `<p>${s.how} để dán sticker này.</p><a class="btn red" href="${s.href}" data-close>Đi tới đó</a>`;
function mapPanel() {
  const n = STICKERS.filter(s => s.on()).length;
  if (!map.sel) return `<div class="card0">${Art.fuji()}</div><h2>${n ? `Đã đi ${n}/47 tỉnh` : 'Chuyến đi 47 tỉnh'}</h2><div class="bar"><i style="width:${n / 47 * 100}%"></i></div><p>Bấm vào một tỉnh để xem đặc sản và cách mở. Đạt bài kiểm tra Minna đi từ Kagoshima ngược lên phía bắc, còn 10 tỉnh miền đông mở dần theo số từ bạn thuộc.</p>`;
  const s = BYP[map.sel], q = JP[map.sel], on = s.on();
  return `<div class="pic ${on ? '' : 'off'}">${Art.sticker(s.art)}</div><h2 lang="ja">${ruby(q.jp)}</h2><p><b>${q.vi}</b>, vùng ${REGIONS.find(r => r[0] === q.r)[2]}</p><p class="sp">${J(s.jp)} ${spk(s.jp)}</p><p>${s.info}</p>${VAN[map.sel] ? `<div class="vh"><b>Văn học ở đây</b><p>${vj(VAN[map.sel][0])}</p>${VAN[map.sel][1] ? `<a href="#dokkai-${VAN[map.sel][1]}">Đọc ${reading(VAN[map.sel][1]).vi}</a>` : ''}</div>` : ''}${(a => a.length ? `<div class="vh"><b>Chuyện xưa, lễ tết ở đây</b><p>${a.map(b => `<a href="#dokkai-${b.id}">${b.vi}</a>`).join(' · ')}</p></div>` : '')([...COTICH, ...LICHSU, ...LETET].filter(b => b.p === map.sel))}${on ? '' : cond(s)}`;
}
function paintMap() {
  $('#jpmap').innerHTML = mapSvg(); $('#jpinfo').innerHTML = mapPanel();
  $$('#jpreg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.reg === map.r));
}
function tour() {
  const on = STICKERS.filter(s => s.on()), kn = known(), cnt = r => { const a = STICKERS.filter(s => JP[s.p].r === r); return `${a.filter(s => s.on()).length}/${a.length}`; };
  view.innerHTML = `<h1 class="board">Bản đồ 47 tỉnh Nhật Bản</h1>
  <div class="jpreg" id="jpreg"><button class="btn" data-reg="all">Cả nước</button>${REGIONS.map(([k, , vi]) => `<button class="btn" data-reg="${k}"><i style="background:${RCOL[k]}"></i>${vi}</button>`).join('')}</div>
  <div class="jpwrap"><div class="jpsea" id="jpmap"></div><aside class="jpinfo" id="jpinfo" aria-live="polite"></aside></div>
  <h2 class="board">Sổ sticker: ${on.length}/47</h2><div class="album">${REGIONS.map(([k, jp, vi]) => `<section><h3><i style="background:${RCOL[k]}"></i>${J(jp)} ${vi} <small>${cnt(k)}</small></h3><div class="sand">${Object.keys(JP).filter(p => JP[p].r === k).map(p => { const s = BYP[p], o = s.on(); return `<button class="st ${o ? '' : 'off'}" data-st="${p}" aria-label="${o ? s.vi : 'Chưa mở: ' + s.vi}">${Art.sticker(s.art)}<span>${s.vi}</span></button>`; }).join('')}</div></section>`).join('')}</div>
  <section class="card26 ging-y"><h2 class="board">Sổ món đã nếm: ${MN.lessons.filter(mpassed).length}/26</h2><div>${MN.lessons.map(l => `<a href="#minna-${l.n}" class="${mpassed(l) ? '' : 'off'}" aria-label="${l.n ? 'Bài ' + l.n : 'Nhập môn'}: ${l.foodVi}${mpassed(l) ? ', đã nếm' : ', chưa nếm'}">${Art.food(l.food)}<span>${l.n || 'Nhập môn'}</span></a>`).join('')}</div></section>
  <div class="stats"><div class="stat ging-y"><div><b>${on.length}/47</b>tỉnh đã ghé<div class="bar"><i style="width:${on.length / 47 * 100}%"></i></div></div></div><div class="stat dots"><div><b>${kn}/${ALLW.length}</b>từ thuộc làu<div class="bar"><i style="width:${kn / ALLW.length * 100}%"></i></div></div></div><div class="stat ging-b"><div><b>${due().length}</b>thẻ cần ôn hôm nay<br><a href="#tango-on" style="font-weight:900">Mở xấp thẻ ôn</a></div></div></div>
  <p class="reset"><button class="btn" id="reset">Xoá tiến độ, học lại từ đầu</button></p><p class="credit">Đường biên tỉnh: <a href="https://github.com/VictorCazanave/svg-maps" target="_blank" rel="noopener">svg-maps của Victor Cazanave</a>, giấy phép CC BY 4.0, đã giản lược.</p>`;
  paintMap();
  if (on.some(s => !S.seen.includes(s.p))) { S.seen = on.map(s => s.p); save(); thunk(true); }
}
/* bấm trượt ra biển thì lấy tỉnh gần nhất, vì trên điện thoại nhiều tỉnh chỉ to bằng hạt đậu */
$('#view').addEventListener('click', e => {
  const sv = e.target.closest?.('#jpmap svg'); if (!sv) return;
  let id = e.target.dataset.p;
  if (!id) {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(sv.getScreenCTM().inverse()), lim = 26 * RVIEW[map.r][2] / sv.clientWidth;
    const near = Object.keys(JP).filter(k => k !== 'okinawa' && (map.r === 'all' || JP[k].r === map.r)).map(k => [k, Math.hypot(at(k)[0] - p.x, at(k)[1] - p.y)]).sort((a, b) => a[1] - b[1])[0];
    if (near[1] < lim) id = near[0];
  }
  map.sel = !id || map.sel === id ? '' : id; paintMap();
  if (map.sel) $('#jpinfo').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});
function box(html) { dlg.innerHTML = `<div class="box woodb"><div>${html}<button class="btn" data-close>Đóng</button></div></div>`; if (!dlg.open) dlg.showModal(); }
function stInfo(s) {
  const q = JP[s.p], on = s.on();
  box(`<div class="pic ${on ? '' : 'off'}">${Art.sticker(s.art)}</div><h2>${J(s.jp)}</h2><p>${J(q.jp)} · ${q.vi}</p><p>${s.info}</p>${on ? spk(s.jp) : cond(s)}`);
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
    if (d.go && wordOf(d.go).ml) return goCard(d.go);
    if (d.go && !$('#deck')) { const id = wordOf(d.go).l.id; startDeck(id); deck.q = [d.go, ...deck.q.filter(x => x !== d.go)]; return location.hash = 'tango-' + id; }
    if (d.go) { if (deck.key === 'on') { startDeck(wordOf(d.go).l.id); return location.hash = 'tango-' + deck.key; } if (!deck.q.length) startDeck(deck.key); deck.q = [d.go, ...deck.q.filter(x => x !== d.go)]; deck.n = Math.min(deck.n, deck.tot - deck.q.length < 0 ? 0 : deck.tot - deck.q.length); paintCard(); return $('#deck').scrollIntoView({ block: 'start' }); }
    if (d.op) return answer(+d.op);
    if (d.st) return stInfo(BYP[d.st]);
    if (d.reg) { map.r = d.reg; if (map.sel && d.reg !== 'all' && JP[map.sel].r !== d.reg) map.sel = ''; return paintMap(); }
    if (d.rq) {
      const R = reading(rq.id), c = rq.qs[rq.i], ok = c.ops[d.rq] === c.q[1][0]; if (!ok) rq.bad++; thunk(ok);
      $$('#rq .op').forEach((x, j) => { x.disabled = true; x.classList.add(c.ops[j] === c.q[1][0] ? 'good' : j == d.rq ? 'bad' : 'dim'); });
      $('#rqa').innerHTML = `<div class="after"><p><b>${ok ? 'Đúng rồi!' : 'Chưa đúng.'}</b> ${ruby(c.q[2])}</p><button class="btn red" id="rnext">Tiếp</button></div>`; return $('#rnext').focus({ preventScroll: true });
    }
    if (minnaClick(b, d)) return;
    switch (b.id) {
      case 'again': startDeck(deck.key); return paintMemo();
      case 'next': Q.i++; Q.ans = null; hush(); paintQ(); return scrollTo({ top: view.offsetTop - 12 });
      case 'redo': Q = Q.m ? makeM(Q.m, Q.kind) : makeQuiz(Q.L); scrollTo({ top: view.offsetTop - 12 }); return paintQ();
      case 'noear': return b.outerHTML = `<p class="t" lang="ja">${Q.m ? Q.qs[Q.i].say : WORDS.find(w => w.jp === Q.qs[Q.i].say).kana}</p>`;
      case 'playall': return playAll(b);
      case 'tr': { const x = $('#trans'); x.hidden = !x.hidden; b.setAttribute('aria-expanded', !x.hidden); b.textContent = x.hidden ? 'Xem bản dịch' : 'Ẩn bản dịch'; if (!x.hidden) x.scrollIntoView({ block: 'nearest' }); return; }
      case 'rnext': { rq.i++; const R = reading(rq.id); if (!rq.qs[rq.i] && !rq.bad && !S.read[R.id]) { S.read[R.id] = 1; save(); thunk(true); } return paintRQ(R); }
      case 'rredo': rq = null; return dokkai(location.hash.split('-')[1]), $('#rq').scrollIntoView({ block: 'nearest' });
      case 'reset': return box('<h2>Xoá hết tiến độ?</h2><p>Con dấu, sticker và mức nhớ của mọi thẻ sẽ mất, không lấy lại được.</p><button class="btn red" id="wipe">Xoá hết</button>');
      case 'wipe': S.w = {}; S.quiz = {}; S.mn = {}; S.lu = {}; S.viet = {}; S.vo = {}; S.read = {}; S.seen = []; S.last = ''; LQ = {}; S.reset = Date.now(); Q = rq = null; deck.key = ''; save(); dlg.close(); tour(); return note('Đã xoá. Quán lại mở cửa ngày đầu tiên!');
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
    else if (!e.target.closest('input') && '123'.includes(e.key)) rate(+e.key - 1);
  } else if ($('[data-op]') && !e.target.closest('input') && '1234'.includes(e.key)) answer(+e.key - 1);
});
document.addEventListener('keyup', e => { if (e.key === ' ' && e.target.closest?.('[data-flip]')) e.preventDefault(); });

/* ---------- định tuyến ---------- */
const PAGES = { chaya, tango, dokkai, renshuu, tour, minna, tusach: () => { view.innerHTML = ''; Shelf.cabinet(view); } };
function go(first) {
  hush(); closePop(); if (dlg.open) dlg.close();
  const [p, a, sub] = location.hash.slice(1).split('-'), t = PAGES[p] ? p : 'chaya';
  $$('#noren a').forEach(x => x.dataset.t === (t === 'minna' ? (sub && !['bunpou', 'kaiwa', 'kiku', 'yomu', 'bunka'].includes(sub) ? 'renshuu' : 'chaya') : t) ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  ro.disconnect(); PAGES[t](a, sub);
  if (first !== true) { view.focus({ preventScroll: true }); const y = $('#tools').offsetTop - 6; if (scrollY > y || a) scrollTo({ top: a ? y : 0, behavior: 'instant' }); }
}
addEventListener('hashchange', go);
addEventListener('pagehide', hush);
tools(); go(true);
Rec.load().then(() => { if (!Rec.db) return; const t = (location.hash.slice(1).split('-')[0] || 'chaya'); if (['chaya', 'tour'].includes(t)) PAGES[t](); if (S.at) Rec.put(); });
}
