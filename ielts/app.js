/* Toasty — góc luyện IELTS. JS thuần, không cần build.
   Tiến độ: localStorage 'toasty-ielts-v1' + bản ghi 'TOASTY' trong kho chung của app (IndexedDB 'chutchi', khoá 'acad') nên được đồng bộ cùng app.
   Tệp người dùng tải lên: IndexedDB 'toasty-ielts' (chỉ trên máy này). Khoá học, góc bếp, hũ lỗi: courses.js. */
const Toasty = (() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = $('#app'), KEY = 'toasty-ielts-v1', DAY = 864e5;
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?;:£$"“”]/g, '').replace(/\s+/g, ' ').trim();

/* ---------- trạng thái ---------- */
const S = Object.assign({ days: {}, ans: {}, checked: {}, best: {}, drafts: {}, hl: {}, words: {}, last: {}, miss: {}, my: [], baked: {}, dic: {}, own: [], wear: {}, earn: 30, at: 0 }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { return {}; } })());
const save = () => { S.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) { } Rec.put({ id: 'TOASTY', kind: 'toasty', s: S }); };
const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

/* ---------- kho chung với app chính ----------
   Chỉ đọc–sửa–ghi từng bản ghi của Toasty trong một giao dịch, không đè lên dữ liệu khác của app. */
const Rec = {
  map: new Map(), db: null, _q: new Map(), _t: 0,
  tx(mode, fn) { return new Promise((ok, no) => { const t = this.db.transaction('kv', mode), st = t.objectStore('kv'); let out; fn(st, v => out = v); t.oncomplete = () => ok(out); t.onerror = t.onabort = () => no(t.error); }); },
  async load() {
    try {
      this.db = await new Promise((ok, no) => { const r = indexedDB.open('chutchi', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => no(r.error); });
      const g = k => this.tx('readonly', (st, set) => { const r = st.get(k); r.onsuccess = () => set(r.result || []); });
      const [acad, cards, courses] = await Promise.all([g('acad'), g('cards'), g('courses')]);
      acad.forEach(r => { if (/^(IW:|GC:eng-|TOASTY$)/.test(r.id)) this.map.set(r.id, r); });
      merge(this.map.get('TOASTY')?.s);
      // thẻ tiếng Anh đã học trong lớp cũ: nhận mức nhớ sang, chỉ với từ Toasty chưa có
      const en = new Set(courses.filter(c => /^en/i.test(c.lang || '')).map(c => c.id));
      cards.forEach(c => { if (!en.has(c.courseId) || !c.seen || !c.word || S.words[c.word]) return; const d = c.fs?.s || c.interval || 0; S.words[c.word] = { lv: d < 1 ? 0 : d < 3 ? 1 : d < 7 ? 2 : d < 14 ? 3 : d < 30 ? 4 : 5, due: c.due || Date.now() }; });
    } catch (e) { this.db = null; }
    try { sessionStorage.setItem('toasty', '1'); } catch (_) { }
  },
  get(id, init) { let r = this.map.get(id); if (!r && init) { r = { id, created: Date.now(), ...init }; this.map.set(id, r); } return r; },
  put(r) { r.updated = Date.now(); this.map.set(r.id, r); this._q.set(r.id, r); clearTimeout(this._t); this._t = setTimeout(() => this.flush(), 300); },
  flush() {
    clearTimeout(this._t); if (!this.db || !this._q.size) return Promise.resolve(); const q = [...this._q.values()]; this._q.clear();
    return this.tx('readwrite', st => { const g = st.get('acad'); g.onsuccess = () => { const a = Array.isArray(g.result) ? g.result : []; q.forEach(r => { const i = a.findIndex(x => x.id === r.id); i < 0 ? a.push(r) : a[i] = r; }); st.put(a, 'acad'); }; }).catch(() => { });
  },
  /* nhật ký hoạt động của app chính (nuôi thú, chuỗi ngày) */
  log() { if (this.db) this.tx('readwrite', st => { const g = st.get('log'), d = new Date().toISOString().slice(0, 10); g.onsuccess = () => { const l = g.result || {}; l[d] = l[d] || {}; l[d].lang = (l[d].lang || 0) + 1; st.put(l, 'log'); }; }).catch(() => { }); }
};
addEventListener('pagehide', () => Rec.flush());
/* gộp bản đồng bộ từ máy khác: ngày học, từ, lỗi, đồ đã đổi được cộng dồn; phần còn lại lấy bản mới hơn */
function merge(o) {
  if (!o || typeof o !== 'object') return;
  const mine = { ...S }, newer = (o.at || 0) > (S.at || 0), both = (a = {}, b = {}, pick) => { const r = { ...a }; Object.entries(b).forEach(([k, v]) => r[k] = k in r ? pick(r[k], v) : v); return r; };
  const later = (a, b) => (b.at || b.due || 0) > (a.at || a.due || 0) ? b : a;
  Object.assign(S, newer ? { ...mine, ...o } : { ...o, ...mine });
  S.days = both(mine.days, o.days, (a, b) => both(a, b, Math.max)); S.best = both(mine.best, o.best, Math.max);
  S.words = both(mine.words, o.words, later); S.miss = both(mine.miss, o.miss, later);
  S.baked = both(mine.baked, o.baked, a => a); S.dic = both(mine.dic || {}, o.dic || {}, (a, b) => { const r = { ...a }; Object.entries(b || {}).forEach(([k, v]) => r[k] = Math.max(r[k] || 0, v)); return r; }); S.drafts = newer ? both(o.drafts, mine.drafts, a => a || '') : both(mine.drafts, o.drafts, a => a || '');
  S.own = [...new Set([...(mine.own || []), ...(o.own || [])])]; S.earn = Math.max(mine.earn || 0, o.earn || 0);
  S.my = [...(mine.my || []), ...(o.my || []).filter(x => !(mine.my || []).some(y => y.word === x.word))];
}
const coins = () => S.earn - S.own.reduce((n, k) => n + (SHOP.find(x => x[0] + ':' + x[1] === k)?.[3] || 0), 0);
const spend = k => { const it = SHOP.find(x => x[0] + ':' + x[1] === k); if (!it || S.own.includes(k) || coins() < it[3]) return false; S.own.push(k); save(); chip(); return true; };

/* ---------- AI: dùng chung cài đặt và key của app chính (js/core.js) ---------- */
const AIx = {
  p: null, inApp: /\/ielts\//.test(location.pathname),
  load() { return this.p = this.p || new Promise((ok, no) => { const s = document.createElement('script'); s.src = '../js/core.js?v=t2'; s.onload = async () => { try { window.toast = m => toast(String(m).replace(/<[^>]+>/g, ' ')); await Store.init(); ok(AI); } catch (e) { no(e); } }; s.onerror = () => { this.p = null; no(new Error('load')); }; document.head.append(s); }); },
  async run(btn, fn) {
    if (!this.inApp) return toast('AI chỉ chạy trong app Chữ-tchi, nơi bạn đã lưu key.');
    let A; try { A = await this.load(); } catch (_) { return toast('Không tải được phần AI, thử lại nhé.'); }
    if (!A.ready()) return toast('Chưa có key AI. Thêm ở Cài đặt của Chữ-tchi nhé (Gemini có gói miễn phí).');
    const t = btn.textContent; btn.disabled = true; btn.textContent = 'Bơ is thinking…';
    try { return await fn(A); } catch (e) { toast('AI gặp lỗi: ' + String(e.message || e).replace(/<[^>]+>/g, ' ').slice(0, 160)); } finally { btn.disabled = false; btn.textContent = t; }
  },
  md: t => esc(t).replace(/^#+ */gm, '').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^\s*[*-] /gm, '• ').replace(/\n+/g, '<br>')
};
const studied = () => Object.keys(S.days).sort();
function streak() { let n = 0, i = S.days[dayKey()] ? 0 : -1; while (S.days[dayKey(addDays(i))]) { n++; i--; } return n; }
function done(skill, pay = 10) {
  const k = dayKey(), first = !S.days[k], d = S.days[k] = S.days[k] || {};
  d[skill] = (d[skill] || 0) + 1; S.earn += pay; save(); chip(); Rec.log();
  if (first) { const i = studied().length - 1; toast(`New sticker: ${STICKERS[i % 12][0]}!`, sticker(i)); } else toast(`+${pay} butter`, coin);
}
let tt;
function toast(msg, art = '') { const t = $('#snack'); t.innerHTML = art + `<span>${esc(msg)}</span>`; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3600); }

/* ---------- 6 kỹ năng ---------- */
const SK = {
  reading: { name: 'Reading', c: '#C4D1BC', cat: { prop: 'book', wear: '#FBE18F' }, line: 'Short passages, tricky questions', say: 'find the clue first, then the answer~' },
  listening: { name: 'Listening', c: '#FBE18F', cat: { prop: 'phones', fur: 'milk', patch: '#8A6A52', wear: '#E8A87C', pat: 'stripe', eyes: 'shut' }, line: 'Forms, talks and dictation', say: 'ears open, shoulders soft~' },
  writing: { name: 'Writing', c: '#F5D0D5', cat: { prop: 'pencil', wear: '#C4D1BC', pat: 'stripe' }, line: 'A 14-lesson course and a desk', say: 'messy first drafts are welcome here' },
  speaking: { name: 'Speaking', c: '#E8A87C', cat: { prop: 'tea', fur: 'cocoa', wear: '#fffdf8' }, line: 'Cue cards, timers, your own voice', say: 'just tell me about it over tea~' },
  vocabulary: { name: 'Vocabulary', c: '#F6CFA6', cat: { prop: 'jar', hat: false, fur: 'milk', patch: '#E8A87C', wear: '#C4D1BC' }, line: 'Over 2,000 words, four games', say: 'one word at a time~' },
  grammar: { name: 'Grammar', c: '#DDE3C8', cat: { prop: 'sandwich', wear: '#F5D0D5', eyes: 'shut' }, line: 'From the very basics up to C1', say: 'a good sentence has layers' }
};
$('#nav').innerHTML = Object.entries(SK).map(([k, s]) => `<a href="#${k}" style="--c:${s.c}">${s.name}</a>`).join('');
if (/\/ielts\//.test(location.pathname)) $('#backApp').hidden = false;
const me = o => cat({ hat: S.wear.hat || 'chef', neck: S.wear.neck, wear: '#C4D1BC', ...o });
const chip = () => { $('#logoCat').innerHTML = me(); $('#coinChip').innerHTML = coin + `<span>${coins()}</span>`; $('#coinChip').setAttribute('aria-label', `${coins()} butter. Open Bơ's corner`); const n = streak(), t = studied().length; $('#streakChip').innerHTML = sticker(Math.max(0, t - 1)) + `<span>${n} day${n === 1 ? '' : 's'}</span>`; $('#streakChip').setAttribute('aria-label', `Study streak: ${n} days. Open sticker book`); };

const lead = (k, extra = '') => `<section class="lead" style="--c:${SK[k].c}"><div class="wrap"><div class="lead-t"><h1>${SK[k].name}</h1><p>${extra}</p><span class="bub">${SK[k].say}</span></div><div class="lead-a">${cat({ ...SK[k].cat, neck: S.wear.neck, ...(k !== 'listening' && S.wear.hat && S.wear.hat !== 'chef' ? { hat: S.wear.hat } : {}) })}</div></div></section>`;
const picker = (k, items, cur) => `<div class="pick" style="--c:${SK[k].c}">${items.map((x, i) => `<button data-i="${i}" aria-pressed="${i === cur}">${esc(x.title)}<small>${esc(x.sub || '')}</small></button>`).join('')}</div>`;
const curOf = (k, n) => Math.min(S.last[k] || 0, n - 1);
const onPick = (k, fn) => { const c = $('.pick [aria-pressed=true]'), P = $('.pick'); if (c) P.scrollLeft = c.offsetLeft - P.offsetLeft - 20; $$('.pick button').forEach(b => b.onclick = () => { S.last[k] = +b.dataset.i; save(); stopAll(); const x = $('.pick').scrollLeft; fn(); $('.pick').scrollLeft = x; }); };
const bestOf = id => S.best[id] ? `best ${S.best[id]}%` : '';

/* ---------- bộ câu hỏi dùng chung ---------- */
function quiz(box, id, qs, skill, after) {
  const A = S.ans[id] = S.ans[id] || {}, ck = () => !!S.checked[id];
  const right = (q, v) => v != null && (q.t === 'mcq' ? v === q.a : q.t === 'match' ? +v === q.a && v !== '' : q.t === 'tfng' ? v === q.a : q.t === 'gap' ? q.a.some(a => norm(a) === norm(v)) : (v || []).map(i => q.words.split(' ')[i]).join(' ') === q.words);
  const mix = qs.map((q, i) => { if (q.t !== 'order') return 0; const n = q.words.split(' ').length, o = [...Array(n).keys()]; return o.sort((a, b) => (a * 7 + i * 3) % n - (b * 7 + i * 3) % n || b - a); });
  const draw = () => {
    box.innerHTML = qs.map((q, i) => {
      const v = A[i], c = ck(), ok = c && right(q, v);
      let b = '';
      const opt = (label, val) => `<li><button class="opt ${c && val === q.a ? 'ok' : c && val === v ? 'no' : ''}" data-q="${i}" data-v="${val}" aria-pressed="${v === val}" ${c ? 'disabled' : ''}>${esc(label)}</button></li>`;
      if (q.t === 'mcq') b = `<p>${i + 1}. ${esc(q.q)}</p><ol>${q.o.map((o, j) => opt(o, j)).join('')}</ol>`;
      if (q.t === 'tfng') b = `<p>${i + 1}. ${esc(q.q)}</p><ol>${opt(q.yn ? 'Yes' : 'True', 'T')}${opt(q.yn ? 'No' : 'False', 'F')}${opt('Not given', 'NG')}</ol>`;
      if (q.t === 'match') b = `<p>${i + 1}. ${esc(q.q)}</p><select class="mt ${c ? ok ? 'ok' : 'no' : ''}" id="m-${esc(id)}-${i}" data-q="${i}" aria-label="Answer ${i + 1}" ${c ? 'disabled' : ''}><option value="">Choose…</option>${q.o.map((o, j) => `<option value="${j}" ${v != null && v !== '' && +v === j ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
      if (q.t === 'gap') b = `<p>${i + 1}. ${esc(q.q).replace('___', () => `<input class="gap ${c ? ok ? 'ok' : 'no' : ''}" id="g-${esc(id)}-${i}" data-q="${i}" value="${esc(v || '')}" aria-label="Answer ${i + 1}" autocomplete="off" autocapitalize="off" spellcheck="false" ${c ? 'disabled' : ''}>`)}</p>`;
      if (q.t === 'order') {
        const w = q.words.split(' '), p = v || [];
        b = `<p>${i + 1}. ${esc(q.q)}</p><div class="chips plate">${p.map((x, j) => `<button class="chip" data-rm="${i}" data-j="${j}" ${c ? 'disabled' : ''}>${esc(w[x])}</button>`).join('')}</div><div class="chips">${mix[i].filter(x => !p.includes(x)).map(x => `<button class="chip" data-add="${i}" data-w="${x}" ${c ? 'disabled' : ''}>${esc(w[x])}</button>`).join('')}</div>`;
      }
      const key = q.t === 'gap' ? q.a[0] : q.t === 'match' ? q.o[q.a] : q.t === 'order' ? q.words : '';
      const head = q.g ? `<div class="qg"><h3>${esc(q.g.h)}</h3><p>${esc(q.g.p)}</p>${q.g.list ? `<ul>${q.g.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>` : '';
      return head + `<div class="q ${q.t === 'tfng' ? 'tf' : ''}">${b}${c ? `<p class="why ${ok ? '' : 'no'}">${ok ? '<b>Correct.</b> ' : `<b>Not quite.</b> ${key ? `Answer: <b>${esc(key)}</b>. ` : ''}`}${esc(q.why || '')}</p>` : ''}</div>`;
    }).join('') + (ck() ? (() => { const n = qs.filter((q, i) => right(q, A[i])).length; return `<div class="score">${cat({ ...SK[skill].cat, eyes: n > qs.length / 2 ? 'shut' : 'dot' })}<div><h3>${n} of ${qs.length} correct</h3><p class="hand">${n === qs.length ? 'perfectly baked!' : n > qs.length / 2 ? 'warm and golden, nice work~' : 'still rising. read the notes and try again'}</p></div></div><p style="margin-top:14px"><button class="btn" data-again>Try again</button></p>`; })()
      : `<div class="row" style="margin-top:12px"><button class="btn go" data-check>Check answers</button><span class="mute small" data-left></span></div>`);
    left();
  };
  const left = () => { const e = $('[data-left]', box); if (e) { const n = qs.filter((_, i) => A[i] == null || A[i] === '' || A[i].length === 0).length; e.textContent = n ? `${n} still blank` : 'All filled in'; } };
  box.oninput = e => { if (e.target.dataset.q) { A[e.target.dataset.q] = e.target.value; save(); left(); } };
  box.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.v != null) { const q = qs[d.q]; A[d.q] = q.t === 'mcq' ? +d.v : d.v; save(); $$(`[data-q="${d.q}"]`, box).forEach(x => x.setAttribute('aria-pressed', x === b)); left(); return; }
    if (d.add) { A[d.add] = [...(A[d.add] || []), +d.w]; save(); draw(); }
    else if (d.rm) { A[d.rm].splice(+d.j, 1); save(); draw(); }
    else if ('check' in d) { S.checked[id] = 1; qs.forEach((q, i) => { const key = id + '#' + i; if (!right(q, A[i])) S.miss[key] = { q: q.t === 'mcq' ? q.q + '  (' + q.o.join(' / ') + ')' : q.t === 'order' ? 'Build a sentence: ' + mix[i].map(x => q.words.split(' ')[x]).join(' / ') : q.t === 'tfng' ? (q.yn ? 'Yes, No or Not given? ' : 'True, False or Not given? ') + q.q : q.t === 'match' ? q.q + '  (' + q.o.join(' / ') + ')' : q.q, a: q.t === 'mcq' || q.t === 'match' ? q.o[q.a] : q.t === 'tfng' ? q.yn ? { T: 'Yes', F: 'No', NG: 'Not given' }[q.a] : { T: 'True', F: 'False', NG: 'Not given' }[q.a] : q.t === 'gap' ? q.a[0] : q.words, why: q.why || '', skill, lv: 0, due: Date.now() + DAY, at: Date.now() }; }); const p = Math.round(qs.filter((q, i) => right(q, A[i])).length / qs.length * 100); S.best[id] = Math.max(S.best[id] || 0, p); done(skill); draw(); after?.(true); }
    else if ('again' in d) { delete S.checked[id]; Object.keys(A).forEach(k => delete A[k]); save(); draw(); after?.(false); }
  };
  draw(); after?.(ck());
}

/* ---------- đồng hồ ---------- */
let ticking = null, rec = null, talk = 0;
function stopAll() { clearInterval(ticking); ticking = null; talk++; try { speechSynthesis.cancel(); } catch (_) { } if (rec && rec.state === 'recording') rec.stop(); }
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function countdown(el, sec, end) { clearInterval(ticking); const t0 = Date.now(); const f = () => { const l = Math.max(0, sec - Math.floor((Date.now() - t0) / 1000)); if (!el.isConnected) return clearInterval(ticking); el.textContent = mmss(l); if (!l) { clearInterval(ticking); ticking = null; end?.(); } }; f(); if (sec) ticking = setInterval(f, 250); }

/* ---------- giọng đọc của trình duyệt ---------- */
const canTalk = 'speechSynthesis' in window;
function voices() { const v = canTalk ? speechSynthesis.getVoices().filter(x => /^en/i.test(x.lang)) : []; const gb = v.filter(x => /GB|UK/i.test(x.lang)); const l = gb.length > 1 ? gb : [...gb, ...v.filter(x => !gb.includes(x))]; return { A: l[0], B: l[1] || l[0], same: l.length < 2 }; }
if (canTalk) speechSynthesis.getVoices();
function speak(text, who = 'A', rate = 1) {
  return new Promise(ok => {
    if (!canTalk) return ok(false);
    const u = new SpeechSynthesisUtterance(text), v = voices(); u.lang = 'en-GB'; if (v[who]) u.voice = v[who]; u.rate = rate; if (v.same) u.pitch = who === 'A' ? 1.25 : .85;
    u.onend = () => ok(true); u.onerror = e => ok(e.error === 'interrupted' || e.error === 'canceled'); speak.u = u; speechSynthesis.speak(u);
  });
}

/* ---------- trang chủ ---------- */
const PLAN = { reading: ['Read one passage', 'about 12 minutes'], listening: ['Listen to one recording', 'about 6 minutes'], writing: ['Write a plan or a paragraph', 'about 15 minutes'], speaking: ['Answer one cue card', 'about 4 minutes'], vocabulary: ['Review ten words', 'about 5 minutes'], grammar: ['Build one grammar sandwich', 'about 5 minutes'] };
function today() { const k = Object.keys(SK), n = Math.floor(new Date().setHours(12, 0, 0, 0) / DAY); return ['vocabulary', ...[k.filter(x => x !== 'vocabulary')].flatMap(r => [r[n * 2 % 5], r[(n * 2 + 1) % 5]])]; }
function home() {
  const t = today(), d = S.days[dayKey()] || {}, next = t.find(k => !d[k]) || 'reading', all = studied(), idx = Object.fromEntries(all.map((k, i) => [k, i]));
  const mon = (new Date().getDay() + 6) % 7, n = streak();
  const counts = { reading: `${TESTS.length} tests, ${READING.length} passages`, listening: `3 tests, dictation for every recording`, writing: `${WRITING.length} prompts`, speaking: `${SPEAKING.length} topics`, vocabulary: (n => `${n} word${n === 1 ? '' : 's'} met`)(Object.keys(S.words).length), grammar: `${GRAMMAR.length} quick bites, 40 lessons` };
  app.innerHTML = `
  <section class="hero"><div class="wrap"><div class="hero-t"><h1>${(h => h < 5 ? 'Still up? Warm soup is here' : h < 12 ? 'Good morning, little chef' : h < 18 ? 'Good afternoon, little chef' : 'Good evening, little chef')(new Date().getHours())}</h1><p>Your cozy IELTS kitchen. Six skills, four slow courses, and butter to spend on Bơ’s corner.</p>
    <div class="row"><a class="btn go" href="#${next}">Start with ${SK[next].name.toLowerCase()}</a><a class="btn" href="#exam">Full tests</a><a class="btn" href="#materials">Add my materials</a></div></div>
    <div class="hero-a"><span class="bub">cozy study mode!</span>${heroArt(S.wear)}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sec-h"><h2><span class="mark">What shall we cook today?</span></h2><span class="hand">six little stations, no rush</span></div>
    <div class="menu">${Object.entries(SK).map(([k, s]) => `<a class="dish" href="#${k}" style="--c:${s.c}"><div class="dish-a">${cat(s.cat)}</div><div class="dish-b"><h3>${s.name}</h3><p>${s.line}</p><span class="n">${counts[k]}</span></div></a>`).join('')}</div></div></section>
  <section class="sec pinkband"><div class="wrap two">
    <div class="card"><h2>Today’s order</h2><ul class="todo">${t.map(k => `<li class="${d[k] ? 'done' : ''}"><a href="#${k}"><span class="tick" role="img" aria-label="${d[k] ? 'done' : 'to do'}"></span><span>${PLAN[k][0]}<small>${SK[k].name}, ${PLAN[k][1]}</small></span></a></li>`).join('')}</ul></div>
    <div class="card"><div class="sec-h" style="margin:0"><h2>${n ? `${n} day${n > 1 ? 's' : ''} in a row` : 'This week’s stickers'}</h2><a href="#stickers">Open sticker book</a></div>
      <div class="week">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((w, i) => { const k = dayKey(addDays(i - mon)), g = k in idx; return `<div class="slot ${g ? 'got' : i === mon ? 'now' : ''}" ${g ? `title="${STICKERS[idx[k] % 12][0]}"` : ''}><i>${g ? sticker(idx[k]) : ''}</i>${w}</div>`; }).join('')}</div>
      <p class="hand" style="margin-top:14px">${d && Object.keys(d).length ? 'today’s sticker is yours. have some tea~' : 'finish any exercise to peel today’s sticker!'}</p></div>
  </div></section>
  <section class="sec sagebar"><div class="wrap box">${cat({ fur: 'cocoa', wear: '#FBE18F', prop: 'book' })}<div class="stack" style="justify-items:start;gap:14px"><h2>Bring your own ingredients</h2><p>Thả tài liệu của bạn vào đây: bài đọc .txt, danh sách từ .csv, audio .mp3, sách .pdf. Tệp nằm trên máy bạn và hiện ngay ở đúng kỹ năng.</p><a class="btn" href="#materials">Open the materials box</a></div></div></section>`;
}

/* ---------- kệ đề: Test → Passage/Part (thứ tự hiển thị; id bài và x.set trong dữ liệu giữ nguyên) ---------- */
const TESTS = [[3, 'Band 8', 'Bài báo thật, phỏng vấn thật'], [1, 'Warm-up', 'Khoảng band 6–7, giọng máy'], [2, 'Warm-up', 'Khoảng band 6–7, giọng máy'], [4, 'Band 8', 'Chỉ có phần đọc, ba bài báo thật']].map(([set, tag, note], i) => ({ set, tag, note, name: `Test ${i + 1}` }));
const shelfOf = (k, all, mineName) => [...TESTS.map(t => ({ name: t.name, tag: t.tag, xs: all.filter(x => x.set === t.set).sort((a, b) => a.no - b.no) })), { name: 'Short practice', tag: 'bài ngắn', xs: all.filter(x => !x.set && !x.mine) }, { name: mineName, tag: 'của bạn', xs: all.filter(x => x.mine) }].filter(g => g.xs.length);
/* chọn bài: nhớ theo id ở S.last[k + 'Id'] */
function pickId(k, all, want) { const key = k + 'Id'; if (want && all.some(x => x.id === want)) { S.last[key] = want; save(); } return all.find(x => x.id === S.last[key]) || all[0]; }
function testShelf(k, all, r, mineName, extra) {
  const g = shelfOf(k, all, mineName), cur = g.find(x => x.xs.includes(r)), unit = k === 'reading' ? 'Passage' : 'Part', left = x => x.qs.length ? S.best[x.id] == null ? `${x.qs.length} questions` : `${Math.round(S.best[x.id] / 100 * x.qs.length)}/${x.qs.length}` : x.sub || 'practice';
  return `<div class="shelf" style="--c:${SK[k].c}"><div class="stabs" role="group" aria-label="Choose a test">${g.map((x, i) => `<button data-g="${i}" aria-pressed="${x === cur}">${esc(x.name)}<small>${esc(x.tag)}</small></button>`).join('')}${extra || ''}</div>
    <div class="parts">${cur.xs.map(x => `<button data-id="${esc(x.id)}" aria-pressed="${x === r}"><i>${x.set ? `${unit} ${x.no}` : esc(cur.name)}</i><b>${esc(x.title)}</b><small>${left(x)}</small></button>`).join('')}</div></div>`;
}
function onShelf(k, all, mineName, fn) { const go = id => { S.last[k + 'Id'] = id; save(); stopAll(); const y = scrollY; fn(); scrollTo(0, y); }; $$('.stabs [data-g]').forEach(b => b.onclick = () => go(shelfOf(k, all, mineName)[+b.dataset.g].xs[0].id)); $$('.parts [data-id]').forEach(b => b.onclick = () => go(b.dataset.id)); }

/* ---------- Reading ---------- */
async function reading(want) {
  const mine = (await files()).filter(f => f.kind === 'text').map(f => ({ id: 'u' + f.id, title: f.name.replace(/\.\w+$/, ''), sub: 'my text', mine: 1, text: f.text.split(/\n\s*\n/).filter(x => x.trim()), qs: [] }));
  const all = [...READING, ...packs('reading'), ...mine];
  pickId('reading', all, want);
  const draw = () => {
    const r = pickId('reading', all), hl = new Set(S.hl[r.id] || []), abc = r.qs.length && /^A (?=[A-Z“"])/.test(r.text[0]); let n = 0;
    app.innerHTML = lead('reading', 'Chạm vào từ trong bài để xem nghĩa, nghe, tô màu hoặc cất vào hũ từ. Làm xong bấm “Check answers” để xem giải thích.') + `<div class="wrap">${testShelf('reading', all, r, 'My articles', '<a class="btn sage" href="#paste">Paste an article</a>')}
    <div class="work"><article class="card passage ${r.set ? 'tall' : ''}"><div class="sec-h" style="margin:0"><h2><span class="mark" style="--hl:#C4D1BC">${esc(r.cr?.t || r.title)}</span></h2><span class="row"><span class="clock" id="clk">${mmss((r.min || 15) * 60)}</span><button class="btn" id="tm">Start timer</button></span></div>
      ${cred(r.cr)}${r.text.map(p => { if (p.startsWith('## ')) return `<h3 class="subh">${esc(p.slice(3))}</h3>`; const m = abc && p.match(/^([A-H]) (?=[A-Z“"])/); return `<p>${m ? `<b>${m[1]}</b>` : ''}${esc(m ? p.slice(2) : p).split(/(\s+)/).map(w => /\S/.test(w) ? `<w data-n="${n}" class="${hl.has(n++) ? 'hl' : ''}">${w}</w>` : w).join('')}</p>`; }).join('')}
      <p style="padding:0"><button class="btn" id="clr">Clear highlights</button></p></article>
      <section class="card dots"><h2>Questions</h2><div id="qz">${r.qs.length ? '' : '<p style="margin-top:12px">Bài này chưa có câu hỏi. Bạn vẫn có thể đọc, tô từ và bấm giờ. Gửi tài liệu cho Claude nếu muốn soạn câu hỏi kèm theo nhé.</p><p style="margin-top:14px"><button class="btn go" id="rd">Mark as read</button></p>'}</div></section></div></div>`;
    onShelf('reading', all, 'My articles', draw);
    $('.passage').onclick = e => { const w = e.target.closest('w'); if (!w || getSelection().toString()) return; const k = +w.dataset.n; w.classList.toggle('hl') ? hl.add(k) : hl.delete(k); S.hl[r.id] = [...hl]; save(); };
    $('#clr').onclick = () => { delete S.hl[r.id]; hl.clear(); save(); $$('.hl').forEach(x => x.classList.remove('hl')); };
    $('#tm').onclick = () => { if (ticking) { stopAll(); $('#tm').textContent = 'Restart timer'; } else { countdown($('#clk'), (r.min || 15) * 60, () => toast('Time is up. Finish the question you are on~')); $('#tm').textContent = 'Stop timer'; } };
    if (r.qs.length) quiz($('#qz'), r.id, r.qs, 'reading', c => { if (c) { clearInterval(ticking); ticking = null; } }); else $('#rd').onclick = () => { done('reading'); toast('Nicely read!'); };
  }; draw();
}

/* ---------- nguồn bài thật: tác giả, giấy phép, ảnh đếm lượt xem ---------- */
const cred = c => !c ? '' : `<div class="cred"><b>${esc(c.by)}</b><br>${c.lic ? 'Republished from' : 'Audio:'} <a href="${esc(c.home)}" target="_blank" rel="noopener">${esc(c.from)}</a>${c.lic ? ` under a <a href="${esc(c.licu)}" target="_blank" rel="noopener">${esc(c.lic)} licence</a>` : ''}, ${esc(c.when)}. <a href="${esc(c.url)}" target="_blank" rel="noopener">${c.lic ? 'Read the original article' : esc(c.t)}</a>. <span lang="vi">${esc(c.note)}</span>${c.px ? `<img src="${esc(c.px)}" alt="" width="1" height="1" style="border:0;position:absolute;opacity:0" referrerpolicy="no-referrer-when-downgrade">` : ''}</div>`;

/* ---------- Listening ---------- */
async function listening(want) {
  const mine = (await files()).filter(f => f.kind === 'audio').map(f => ({ id: 'u' + f.id, title: f.name.replace(/\.\w+$/, ''), sub: 'my audio', mine: 1, file: f, qs: [] }));
  const all = [...LISTENING, ...packs('listening'), { id: 'dict', title: 'Six easy sentences', sub: 'nghe chép', lines: DICTATION.map(x => ['A', x]), dict: 1, qs: [] }, ...mine]; let rate = 1;
  pickId('listening', all, want);
  const rates = `<label class="row" for="rate" style="gap:8px">Speed <select id="rate">${[.75, .9, 1, 1.15].map(r => `<option value="${r}" ${r === rate ? 'selected' : ''}>${r}×</option>`).join('')}</select></label>`;
  const novoice = () => { $('#lmsg').textContent = 'Trình duyệt này không phát được giọng đọc. Thử Chrome, Edge hoặc Safari, hoặc mở lời thoại để tự đọc.'; };
  const draw = () => {
    const r = pickId('listening', all), mode = r.dict ? 'd' : S.last.lmode === 'd' ? 'd' : 'q';
    app.innerHTML = lead('listening', 'Làm câu hỏi trước như lúc thi, xong thì chuyển sang nghe chép từng câu của chính bài đó.') + `<div class="wrap">${testShelf('listening', all, r, 'My audio', '<a class="btn" href="#materials">Add my mp3</a>')}${r.file || r.dict ? '' : `<div class="lmode" role="group" aria-label="Cách luyện"><button data-lm="q" aria-pressed="${mode === 'q'}">Questions<small>làm như lúc thi</small></button><button data-lm="d" aria-pressed="${mode === 'd'}">Dictation<small>nghe chép từng câu</small></button></div>`}<div class="work" id="lw"></div></div>`;
    onShelf('listening', all, 'My audio', draw); const w = $('#lw');
    $$('[data-lm]').forEach(b => b.onclick = () => { S.last.lmode = b.dataset.lm; save(); stopAll(); const y = scrollY; draw(); scrollTo(0, y); });
    if (mode === 'd' && !r.file) return dict(w, r);
    if (r.file) {
      w.innerHTML = `<section class="card"><h2>${esc(r.title)}</h2><audio controls src="${URL.createObjectURL(r.file.blob)}"></audio><p class="mute small" style="margin-top:12px">Tua lại đoạn khó, chép lại, rồi so với lời thoại.</p></section><section class="card dots"><h2>My notes</h2><textarea class="sheet" id="lnote" aria-label="Listening notes" style="margin-top:12px">${esc(S.drafts[r.id] || '')}</textarea><p style="margin-top:14px"><button class="btn go" id="ld">Done listening</button></p></section>`;
      $('#lnote').oninput = e => { S.drafts[r.id] = e.target.value; save(); }; $('#ld').onclick = () => { done('listening'); toast('Good ears!'); }; return;
    }
    const script = `<details class="card script" id="scr" style="margin:0"><summary>Transcript (peek after you finish)</summary>${r.lines.map((l, j) => `<p data-l="${j}"><b>${esc(r.who?.[l[0]] || (l[0] === 'A' ? 'Woman' : 'Speaker'))}:</b> ${esc(l[1])}</p>`).join('')}</details>`;
    if (r.audio) {
      w.innerHTML = `<section class="stack"><div class="card"><h2><span class="mark">${esc(r.title)}</span></h2><p style="margin:12px 0">${esc(r.intro)}</p><audio id="au" controls preload="metadata" src="${esc(r.audio)}"></audio>
        <div class="row" style="margin-top:14px"><button class="btn warm" id="once">Exam style: play once</button>${rates}</div><p id="lmsg" class="small" role="status" style="margin-top:10px">Dài ${mmss(r.sec)}. Lần đầu nên nghe một mạch ở 1×, không tua, rồi mới nghe lại từng đoạn.</p>${cred(r.cr)}</div>${script}</section>
        <section class="card dots"><h2>Questions</h2><div id="qz"></div></section>`;
      const au = $('#au'), on = $('#once'), end = () => { au.controls = true; on.disabled = false; on.textContent = 'Exam style: play once'; };
      on.onclick = () => { au.controls = false; au.currentTime = 0; au.playbackRate = rate = 1; $('#rate').value = '1'; on.disabled = true; on.textContent = 'Playing, no pausing~'; au.play().catch(end); };
      au.onended = () => { if (on.disabled) toast('That was it. Check your answers~'); end(); }; $('#rate').onchange = e => { if (on.disabled) { e.target.value = '1'; return; } au.playbackRate = rate = +e.target.value; };
      au.onerror = () => { end(); on.disabled = true; $('#lmsg').textContent = 'Không tải được audio ở đây. Mở bản gốc của NASA ở link bên dưới, hoặc thử lại trong app.'; };
      quiz($('#qz'), r.id, r.qs, 'listening', c => { if (c) $('#scr').open = true; }); return;
    }
    let pos = 0, playing = false;
    w.innerHTML = `<section class="stack"><div class="card"><h2><span class="mark">${esc(r.title)}</span></h2><p style="margin:12px 0">${esc(r.intro)}</p><div class="bar" style="--c:#E8A87C"><i id="lp" style="width:0"></i></div>
      <div class="row" style="margin-top:16px"><button class="btn warm" id="play">Play</button><button class="btn" id="back">Back one line</button>${rates}</div><p id="lmsg" class="small" role="status" style="margin-top:10px"></p></div>
      ${script}</section>
      <section class="card dots"><h2>Questions</h2><div id="qz"></div></section>`;
    const show = () => { if (!$('#play')) return; $('#play').textContent = playing ? 'Pause' : pos ? 'Continue' : 'Play'; $('#lp').style.width = pos / r.lines.length * 100 + '%'; $$('[data-l]').forEach(p => p.classList.toggle('on', playing && +p.dataset.l === pos)); };
    const run = async () => { if (!canTalk) return novoice(); const my = ++talk; speechSynthesis.cancel(); playing = true; if (pos >= r.lines.length) pos = 0; show();
      while (pos < r.lines.length) { const ok = await speak(r.lines[pos][1], r.lines[pos][0], rate); if (my !== talk) return; if (!ok) { playing = false; show(); return novoice(); } pos++; show(); await new Promise(x => setTimeout(x, 350)); if (my !== talk) return; }
      playing = false; pos = 0; show(); $('#lp').style.width = '100%'; $('#play').textContent = 'Play again'; };
    const pause = () => { talk++; speechSynthesis.cancel(); playing = false; show(); };
    $('#play').onclick = () => playing ? pause() : run();
    $('#back').onclick = () => { pos = Math.max(0, pos - 1); if (playing) run(); else show(); };
    $('#rate').onchange = e => { rate = +e.target.value; if (playing) run(); };
    quiz($('#qz'), r.id, r.qs, 'listening', c => { if (c) $('#scr').open = true; });
  };
  const dict = (w, r) => {
    const cutLong = x => { const n = x.split(' ').length; if (n < 21) return [x]; const c = [...x.matchAll(/[,;:] /g)].map(m => m.index + 1).filter(i => Math.min(x.slice(0, i).split(' ').length, x.slice(i).trim().split(' ').length) > 4).sort((p, q) => Math.abs(p - x.length / 2) - Math.abs(q - x.length / 2))[0]; return c ? [x.slice(0, c), x.slice(c).trim()].flatMap(cutLong) : [x]; };
    const cuts = typeof DICT_CUTS === 'object' && DICT_CUTS[r.id], D = S.dic[r.id] = S.dic[r.id] || {};
    const items = cuts ? cuts.map(([a, b, t]) => ({ a, b, t })) : r.lines.flatMap(([v, t]) => t.split(/(?<=[a-z\d][.!?][”"]?)\s+(?=[A-Z“"])/).flatMap(cutLong).map(x => ({ v, t: x.trim() })).filter(x => x.t.split(' ').length > 2));
    let k = Math.max(0, items.findIndex((_, i) => D[i] == null)), stop = 0;
    const bare = x => norm(x).replace(/[()'—–]/g, '').trim(), words = t => t.replace(/[—–]/g, ' ').replace(/(\p{L})-(?=\p{L})/gu, '$1- ').split(/\s+/).filter(x => bare(x).replace(/-/g, ''));
    const same = (a, b) => bare(a).replace(/-/g, '') === bare(b).replace(/-/g, '');
    const one = auto => {
      const it = items[k], W = words(it.t), gap = S.last.dmode === 'g'; let checked = false;
      const holes = new Set(); if (gap) { const c = W.map((x, i) => i).filter(i => bare(W[i]).length > 3); c.filter((_, j) => c.length < 4 || (j + k) % 5 < 3).forEach(i => holes.add(i)); if (!holes.size) holes.add(W.length - 1); }
      w.innerHTML = `<section class="card dots dct"><div class="sec-h" style="margin:0"><h2><span class="mark">Sentence ${k + 1} of ${items.length}</span></h2><select id="dm" aria-label="Kiểu chép" style="width:auto"><option value="a" ${gap ? '' : 'selected'}>Chép cả câu</option><option value="g" ${gap ? 'selected' : ''}>Điền từ thiếu</option></select></div>
        ${cuts ? `<audio id="au" preload="auto" src="${esc(r.audio)}"></audio>` : ''}<div class="row" style="margin-top:16px"><button class="btn warm" id="dp">Play sentence</button><button class="btn" id="ds">Slowly</button>${rates}</div><p id="lmsg" class="small" role="status" style="margin-top:10px"></p>
        ${gap ? `<p class="holes">${W.map((x, i) => holes.has(i) ? `<input class="gap" data-h="${i}" aria-label="Từ số ${i + 1}" style="width:${Math.max(4, bare(x).length + 2)}ch" autocomplete="off" autocapitalize="off" spellcheck="false">` : esc(x)).join(' ')}</p>` : '<textarea class="inp" id="di" rows="3" aria-label="Type the sentence" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ lại những gì bạn nghe được"></textarea>'}
        <div id="dr" role="status"></div><div class="row" style="margin-top:14px"><button class="btn go" id="dc">Check</button><button class="btn" id="dh">Hint</button><button class="btn" id="db" ${k ? '' : 'disabled'}>Back</button><button class="btn" id="dn">${k + 1 < items.length ? 'Next' : 'First sentence'}</button></div><p class="mute small" style="margin-top:12px">Enter để chấm, Enter lần nữa để sang câu sau. Viết hoa và dấu câu không tính.</p></section>
        <section class="card"><h3>${esc(r.title)}</h3><p style="margin:8px 0 12px" id="dsum"></p><div class="dgrid">${items.map((_, i) => `<button data-n="${i}" class="${D[i] == null ? '' : D[i] >= 80 ? 'ok' : 'mid'}" ${i === k ? 'aria-current="true"' : ''} aria-label="Câu ${i + 1}${D[i] == null ? '' : `, ${D[i]}%`}">${i + 1}</button>`).join('')}</div>
        <ul class="list" style="margin-top:16px"><li>Lần 1: nghe trọn câu, bắt ý chính.</li><li>Lần 2: chép danh từ và động từ.</li><li>Lần 3: bổ sung từ nhỏ (the, for, has) và đuôi -s, -ed.</li></ul>${cuts ? '<p class="mute small" style="margin-top:12px">Giọng thật, cắt đúng từng câu; câu nói vấp hoặc cắt không chắc đã được bỏ qua, và “uh”, “um” không cần chép.</p>' : ''}${cred(r.cr)}</section>`;
      const sum = () => { const v = items.map((_, i) => D[i]).filter(x => x != null); $('#dsum').textContent = v.length ? `Đã chép ${v.length} câu, đúng trung bình ${Math.round(v.reduce((a, b) => a + b, 0) / v.length)}% số từ.` : 'Xanh là chép đúng từ 80% số từ, vàng là nên nghe lại.'; }; sum();
      const au = $('#au'), play = sp => { const my = ++stop; if (!au) { talk++; if (canTalk) speechSynthesis.cancel(); return speak(it.t, it.v, sp).then(ok => { if (!ok && $('#lmsg')) novoice(); }); }
        const go = () => { au.currentTime = it.a; au.playbackRate = sp; au.play().catch(e => { if (e.name !== 'AbortError' && $('#lmsg')) $('#lmsg').textContent = e.name === 'NotAllowedError' ? 'Bấm Play sentence để nghe.' : 'Không tải được audio ở đây.'; }); const f = () => { if (my !== stop || !au.isConnected) return; if (au.currentTime >= it.b) return au.pause(); setTimeout(f, 25); }; f(); };
        au.readyState ? go() : (au.onloadedmetadata = go, au.load()); };
      $('#dp').onclick = () => play(rate); $('#ds').onclick = () => play(.7); $('#rate').onchange = e => rate = +e.target.value;
      $('#dm').onchange = e => { S.last.dmode = e.target.value; save(); one(); };
      const move = n => { stopAll(); stop++; k = (n + items.length) % items.length; one(true); };
      $('#dn').onclick = () => move(k + 1); $('#db').onclick = () => move(k - 1); $$('[data-n]').forEach(b => b.onclick = () => move(+b.dataset.n));
      /* so khớp theo dãy con chung dài nhất, để thiếu một từ không làm sai cả câu */
      const match = a => { const m = W.length, n = a.length, T = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0)); for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) T[i][j] = same(W[i], a[j]) ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]); const hit = new Set(); for (let i = 0, j = 0; i < m && j < n;) if (same(W[i], a[j])) { hit.add(i); i++; j++; } else T[i + 1][j] >= T[i][j + 1] ? i++ : j++; return hit; };
      const typed = () => { const v = $('#di').value; return words(v); };
      $('#dh').onclick = () => { if (gap) { const e = $$('[data-h]').find(x => !same(x.value, W[+x.dataset.h])); if (e) { const x = bare(W[+e.dataset.h]), n = x.startsWith(e.value.toLowerCase()) ? e.value.length : 0; e.value = x.slice(0, n + 1); e.focus(); } } else { const h = match(typed()), i = W.findIndex((_, j) => !h.has(j)); $('#lmsg').textContent = i < 0 ? 'Đủ từ rồi, bấm Check nhé.' : `Từ thứ ${i + 1} bắt đầu bằng “${bare(W[i])[0]}”, dài ${bare(W[i]).length} chữ.`; } };
      $('#dc').onclick = () => {
        const hit = gap ? new Set(W.map((_, i) => i).filter(i => !holes.has(i) || same($(`[data-h="${i}"]`).value, W[i]))) : match(typed()), total = gap ? holes.size : W.length, right = gap ? [...holes].filter(i => hit.has(i)).length : hit.size;
        if (!checked && !(gap ? $$('[data-h]').some(x => x.value.trim()) : $('#di').value.trim())) return toast('Nghe rồi gõ thử vài từ nhé');
        const p = Math.round(right / total * 100), fresh = D[k] == null; D[k] = Math.max(D[k] || 0, p); save(); checked = true;
        $('#dr').innerHTML = `<p class="dline">${W.map((x, i) => gap && !holes.has(i) ? esc(x) : `<span class="mark" style="--hl:${hit.has(i) ? '#C4D1BC' : '#F3B7AB'}">${esc(x)}</span>`).join(' ').replace(/-<\/span> /g, '-</span>')}</p><p class="hand">${right === total ? 'every word, well done!' : `${right} of ${total} words caught. pink ones slipped away`}</p>`;
        const g = $(`[data-n="${k}"]`); g.className = D[k] >= 80 ? 'ok' : 'mid'; sum(); if (fresh && Object.keys(D).length % 5 === 0) done('listening');
      };
      const enter = e => { if (e.key !== 'Enter' || e.isComposing) return; e.preventDefault(); if (checked) return $('#dn').click(); if (gap) { const xs = $$('[data-h]'), n = xs.indexOf(e.target); if (n >= 0 && n < xs.length - 1) return xs[n + 1].focus(); } $('#dc').click(); };
      if (gap) $$('[data-h]').forEach(x => { x.onkeydown = enter; x.oninput = () => checked = false; }); else { $('#di').onkeydown = enter; $('#di').oninput = () => checked = false; }
      if (auto) { (gap ? $('[data-h]') : $('#di')).focus({ preventScroll: true }); play(rate); }
    }; one();
  };
  draw();
}

/* ---------- Writing ---------- */
function barChart(c) {
  const W = 620, H = 300, x0 = 40, max = 100, gw = (W - x0) / c.groups.length, bw = 32, y = v => 240 - v / max * 210;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.series.map(s => s[0] + ': ' + c.groups.map((g, i) => g + ' ' + s[2][i]).join(', ')).join('. '))}" style="margin-top:14px;font:700 14px Nunito,sans-serif" fill="${INK}">
  ${[0, 25, 50, 75, 100].map(v => `<path d="M${x0} ${y(v)}H${W}" stroke="${INK}" opacity="${v ? .16 : 1}" stroke-width="${v ? 1.5 : 2.5}"/><text x="${x0 - 8}" y="${y(v) + 5}" text-anchor="end" font-weight="400">${v}</text>`).join('')}
  ${c.groups.map((g, i) => `<text x="${x0 + gw * (i + .5)}" y="262" text-anchor="middle">${esc(g)}</text>` + c.series.map((s, j) => { const x = x0 + gw * (i + .5) + (j - 1) * (bw + 4) - bw / 2, v = s[2][i]; return `<path d="M${x} 240V${y(v) + 6}q0 -6 6 -6h${bw - 12}q6 0 6 6V240Z" fill="${s[1]}" stroke="${INK}" stroke-width="2"/><text x="${x + bw / 2}" y="${y(v) - 6}" text-anchor="middle" font-size="13">${v}</text>`; }).join('')).join('')}
  ${c.series.map((s, j) => `<rect x="${x0 + 90 + j * 140}" y="280" width="15" height="15" rx="4" fill="${s[1]}" stroke="${INK}" stroke-width="2"/><text x="${x0 + 112 + j * 140}" y="293">${esc(s[0])}</text>`).join('')}</svg>`;
}
const LINK = ['however', 'therefore', 'although', 'while', 'whereas', 'for example', 'for instance', 'in addition', 'moreover', 'furthermore', 'by contrast', 'as a result', 'overall', 'in conclusion', 'on the other hand', 'consequently', 'despite', 'because', 'such as'];
const STOP = new Set('the a an and or but of to in on at for with from by as is are was were be been being it its this that these those they them their there he she his her we our you your i my not no can could will would should may might must have has had do does did more most many much some any than then so if when which who whose what how also very about into over'.split(' '));
function inspect(t) {
  const w = t.match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || [], s = t.split(/[.!?]+(?:\s|$)/).filter(x => x.trim()), low = t.toLowerCase(), cnt = {};
  w.forEach(x => { x = x.toLowerCase(); if (x.length > 3 && !STOP.has(x)) cnt[x] = (cnt[x] || 0) + 1; });
  return { n: w.length, para: t.split(/\n\s*\n|\n/).filter(x => x.trim()).length, avg: s.length ? Math.round(w.length / s.length) : 0, long: s.filter(x => x.trim().split(/\s+/).length > 35).length,
    link: LINK.filter(l => new RegExp('\\b' + l + '\\b').test(low)), rep: Object.entries(cnt).filter(x => x[1] > 4).sort((a, b) => b[1] - a[1]).slice(0, 5),
    contr: [...new Set(low.match(/\b\w+(?:n['’]t|['’](?:re|ve|ll|m))\b/g) || [])], casual: ['a lot of', 'kids', 'stuff', 'gonna', 'really', 'things', 'nowadays', 'etc'].filter(x => new RegExp('\\b' + x + '\\b').test(low)) };
}
function writing() {
  const all = [...WRITING, ...packs('writing')];
  const draw = () => {
    const i = curOf('writing', all.length), r = all[i];
    app.innerHTML = lead('writing', 'Bài viết tự lưu khi bạn gõ. Bấm “Look it over” để đếm từ lặp, từ nối và câu quá dài.') + `<div class="wrap">${picker('writing', all.map(x => ({ title: x.title, sub: x.kind })), i)}<div class="work">
     <section class="stack"><div class="card"><h2><span class="mark" style="--hl:#F5D0D5">${esc(r.kind)}</span></h2><p style="margin-top:12px;font-size:18px">${esc(r.prompt)}</p>${r.chart ? barChart(r.chart) : ''}<p class="mute small" style="margin-top:12px">At least ${r.min} words, about ${r.time} minutes.</p></div>
      <details class="card" style="margin:0"><summary>Dàn ý gợi ý</summary><ol class="list">${(r.plan || []).map(p => `<li>${esc(p)}</li>`).join('')}</ol></details>
      <div class="card"><h3>Handy phrases</h3><p class="small mute">Chạm để chèn vào bài.</p><div class="tags">${(r.phrases || []).map(p => `<button class="tag" data-p="${esc(p.replace(/ …$/, ' '))}">${esc(p)}</button>`).join('')}</div></div></section>
     <section class="card"><div class="sec-h" style="margin-bottom:12px"><span><b id="wc" style="font:600 28px var(--head)"></b> <span id="wt"></span></span><span class="row"><span class="clock" id="clk">${mmss(r.time * 60)}</span><button class="btn" id="tm">Start timer</button></span></div>
      <div class="bar" style="--c:#C4D1BC;margin-bottom:14px"><i id="wb"></i></div><textarea class="sheet" id="essay" aria-label="Your answer" placeholder="Start anywhere. You can fix it later.">${esc(S.drafts[r.id] || '')}</textarea>
      <div class="row" style="margin-top:14px"><button class="btn go" id="chk">Look it over</button><button class="btn" id="cp">Copy text</button></div><div id="rev" role="status"></div></section></div></div>`;
    onPick('writing', draw); const ta = $('#essay');
    const upd = () => { const n = inspect(ta.value).n; $('#wc').textContent = n; $('#wt').textContent = `of ${r.min} words`; $('#wb').style.width = Math.min(100, n / r.min * 100) + '%'; };
    ta.oninput = () => { S.drafts[r.id] = ta.value; save(); upd(); }; upd();
    $$('.tag').forEach(b => b.onclick = () => { ta.setRangeText(b.dataset.p, ta.selectionStart, ta.selectionEnd, 'end'); ta.focus(); ta.oninput(); });
    $('#tm').onclick = () => { if (ticking) { stopAll(); $('#tm').textContent = 'Restart timer'; } else { countdown($('#clk'), r.time * 60, () => toast('Time! Put the pencil down and stretch~')); $('#tm').textContent = 'Stop timer'; } };
    $('#cp').onclick = async () => { try { await navigator.clipboard.writeText(ta.value); toast('Copied!'); } catch (_) { ta.select(); toast('Press Ctrl+C or ⌘C to copy'); } };
    $('#chk').onclick = () => {
      const x = inspect(ta.value); if (x.n < 20) return toast('Write a few sentences first~');
      const li = [], add = (ok, t) => li.push(`<p class="why ${ok ? '' : 'no'}">${t}</p>`);
      add(x.n >= r.min, x.n >= r.min ? `Đủ độ dài: ${x.n} từ.` : `Còn thiếu ${r.min - x.n} từ so với mức tối thiểu ${r.min}.`);
      add(x.para >= 3, x.para >= 3 ? `Chia ${x.para} đoạn, dễ theo dõi.` : `Mới có ${x.para} đoạn. Hãy tách mở bài, thân bài và kết bài (Task 1: tổng quan).`);
      add(!x.long, x.long ? `${x.long} câu dài hơn 35 từ. Thử cắt đôi để tránh lỗi.` : `Trung bình ${x.avg} từ mỗi câu, không có câu nào quá dài.`);
      add(x.link.length > 2, x.link.length ? `Từ nối đã dùng: ${x.link.map(esc).join(', ')}.` : 'Chưa thấy từ nối nào.');
      if (x.rep.length) add(false, `Lặp nhiều: ${x.rep.map(([w, n]) => `${esc(w)} (${n} lần)`).join(', ')}. Từ khoá của đề lặp vừa phải thì không sao.`);
      if (x.contr.length) add(false, `Dạng rút gọn, nên viết đầy đủ trong văn học thuật: ${x.contr.map(esc).join(', ')}.`);
      if (x.casual.length) add(false, `Từ hơi suồng sã hoặc mơ hồ: ${x.casual.map(esc).join(', ')}.`);
      $('#rev').innerHTML = `<h3 style="margin-top:22px">Bơ’s notes</h3>${li.join('')}<p class="mute small" style="margin-top:10px">Đây là kiểm tra hình thức tự động, không phải điểm band và không bắt lỗi ngữ pháp.</p>`; done('writing');
    };
  }; draw();
}

/* ---------- Speaking ---------- */
function speaking() {
  const all = [...SPEAKING, ...packs('speaking')]; let part = 2;
  const draw = () => {
    const i = curOf('speaking', all.length), r = all[i], list = part === 1 ? r.p1 : r.p3;
    app.innerHTML = lead('speaking', 'Chuẩn bị 1 phút, nói 2 phút, rồi nghe lại chính mình. Bản ghi chỉ nằm trong trang này và mất khi bạn rời đi.') + `<div class="wrap">${picker('speaking', all.map(x => ({ title: x.topic || x.title, sub: 'Parts 1, 2 and 3' })), i)}<div class="work">
      <section class="stack"><div class="row" role="group" aria-label="Part">${[1, 2, 3].map(p => `<button class="btn ${p === part ? 'warm' : ''}" data-part="${p}" aria-pressed="${p === part}">Part ${p}</button>`).join('')}</div>
       <div class="card dots">${part === 2 ? `<h2>${esc(r.card[0])}</h2><p style="margin-top:14px">You should say:</p><ul class="list">${r.card[1].map(x => `<li>${esc(x)}</li>`).join('')}</ul><p style="margin-top:8px">${esc(r.card[2])}</p>` : `<h2><span class="mark" style="--hl:#F3C09B">${part === 1 ? 'Short, friendly answers' : 'Longer, thoughtful answers'}</span></h2><p class="small mute" style="margin-top:10px">${part === 1 ? 'Mỗi câu trả lời 2–3 câu: đáp án, lý do, một chi tiết.' : 'Mỗi câu 4–6 câu: ý kiến, giải thích, ví dụ, mặt còn lại.'}</p><ul class="todo">${list.map((x, j) => `<li><a href="#speaking" data-say="${j}"><span>${esc(x)}<small>Tap to hear it</small></span></a></li>`).join('')}</ul>`}</div>
       <div class="card"><h3>Warm phrases</h3><div class="tags">${(r.phrases || []).map(p => `<span class="tag">${esc(p)}</span>`).join('')}</div></div></section>
      <section class="card" style="text-align:center"><h2 id="sh">Ready when you are</h2><p class="clock" id="clk" style="font-size:72px;line-height:1.2">${part === 2 ? '1:00' : part === 1 ? '0:30' : '1:00'}</p>
       <div class="row" style="justify-content:center">${part === 2 ? '<button class="btn go" id="prep">Prepare for 1 minute</button>' : ''}<button class="btn warm" id="recb">Speak and record</button></div>
       <div id="rout" role="status" style="margin-top:14px"></div>
       <label for="note" style="display:block;text-align:left;font-weight:800;margin-top:22px">Notes: keywords only</label><textarea id="note" rows="4" style="margin-top:6px">${esc(S.drafts['sp' + r.id + part] || '')}</textarea>
       <details style="text-align:left"><summary>Tự chấm sau khi nghe lại</summary>${['Mình nói liền mạch, ít ngập ngừng', 'Mình trả lời đủ các ý trong đề', 'Mình dùng ít nhất hai cụm từ hay', 'Mình phát âm rõ âm cuối (-s, -t, -ed)'].map((x, j) => `<label class="row" for="sc${j}" style="min-height:44px;flex-wrap:nowrap"><input type="checkbox" id="sc${j}" style="width:22px;height:22px;accent-color:#B5633A;flex:none">${x}</label>`).join('')}</details></section></div></div>`;
    onPick('speaking', draw);
    $$('[data-part]').forEach(b => b.onclick = () => { stopAll(); part = +b.dataset.part; draw(); });
    $$('[data-say]').forEach(a => a.onclick = async e => { e.preventDefault(); if (canTalk) speechSynthesis.cancel(); if (!await speak(list[a.dataset.say], 'B', .95)) toast('Trình duyệt này không có giọng đọc'); });
    $('#note').oninput = e => { S.drafts['sp' + r.id + part] = e.target.value; save(); };
    const T = part === 2 ? 120 : part === 1 ? 30 : 60, h = $('#sh'), clk = $('#clk'), rb = $('#recb');
    if (part === 2) $('#prep').onclick = () => { h.textContent = 'Jot down keywords'; countdown(clk, 60, () => { h.textContent = 'Now speak'; toast('One minute is up. Take a breath and begin~'); }); };
    let on = false;
    const finish = () => { if (!on) return; on = false; clearInterval(ticking); ticking = null; if (rec && rec.state === 'recording') rec.stop(); rb.textContent = 'Speak again'; h.textContent = 'Lovely, listen back'; done('speaking'); };
    rb.onclick = async () => {
      if (on) return finish(); on = true; rb.textContent = 'Stop'; $('#rout').textContent = ''; const my = talk; rec = null;
      try {
        const st = await navigator.mediaDevices.getUserMedia({ audio: true }); if (my !== talk || !on || !clk.isConnected) { st.getTracks().forEach(t => t.stop()); if (!clk.isConnected) return; }
        else { const ch = [], out = $('#rout'), R = rec = new MediaRecorder(st); R.ondataavailable = e => ch.push(e.data); R.onstop = () => { st.getTracks().forEach(t => t.stop()); if (!out.isConnected) return; const a = document.createElement('audio'); a.controls = true; a.src = URL.createObjectURL(new Blob(ch, { type: R.mimeType })); out.replaceChildren(a); }; R.start(); }
      } catch (_) { if ($('#rout')) $('#rout').textContent = 'Không mở được micro, nên lần này chỉ bấm giờ. Bạn vẫn cứ nói to lên nhé!'; }
      if (!on || !clk.isConnected) return; h.textContent = 'Speaking…'; countdown(clk, T, finish);
    };
  }; draw();
}

/* ---------- Grammar ---------- */
function grammar() {
  const all = [...GRAMMAR, ...packs('grammar')];
  const draw = () => {
    const i = curOf('grammar', all.length), g = all[i];
    app.innerHTML = lead('grammar', 'Đọc mẹo ngắn, xem ví dụ, rồi xếp câu từng lớp như làm bánh kẹp.') + `<div class="wrap">${picker('grammar', all.map(x => ({ title: x.title, sub: bestOf(x.id) || 'not tried yet' })), i)}<div class="work">
      <section class="card"><h2><span class="mark" style="--hl:#DDE3C8">${esc(g.title)}</span></h2><p style="margin-top:14px">${esc(g.tip)}</p><p class="tag" style="margin-top:16px;display:inline-block;font-size:22px">${esc(g.ex)}</p><div style="width:min(230px,70%);margin:26px auto -8px">${cat(SK.grammar.cat)}</div></section>
      <section class="card dots"><h2>Your turn</h2><div id="qz"></div></section></div></div>`;
    onPick('grammar', draw); quiz($('#qz'), g.id, g.qs, 'grammar');
  }; draw();
}

/* ---------- sổ nhãn dán ---------- */
function stickers() {
  const all = studied(), n = Math.max(24, Math.ceil((all.length + 1) / 12) * 12);
  app.innerHTML = `<section class="lead" style="--c:#F5D0D5"><div class="wrap"><div class="lead-t"><h1>Sticker book</h1><p>One sticker for each day you finish an exercise. You have ${all.length} so far, and your current streak is ${streak()} day${streak() === 1 ? '' : 's'}.</p></div><div class="lead-a">${me({ eyes: 'shut' })}</div></div></section>
  <div class="wrap" style="padding-bottom:60px"><div class="card dots" style="margin-top:28px"><div class="book" style="margin:0">${[...Array(n)].map((_, i) => all[i] ? `<div class="slot got"><i>${sticker(i)}</i>${STICKERS[i % 12][0]}<br><span class="mute">${all[i].slice(8)}/${all[i].slice(5, 7)}</span></div>` : `<div class="slot"><i></i>&nbsp;</div>`).join('')}</div></div></div>`;
}

/* ---------- tài liệu của tôi ---------- */
let DB;
const db = () => DB = DB || new Promise((ok, no) => { const r = indexedDB.open('toasty-ielts', 1); r.onupgradeneeded = () => r.result.createObjectStore('files', { keyPath: 'id', autoIncrement: true }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const store = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('files', mode), r = fn(t.objectStore('files')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); }); };
let FILES = [];
const files = async () => { try { return FILES = await store('readonly', s => s.getAll()); } catch (_) { return FILES = []; } };
const packs = m => FILES.filter(f => f.kind === 'pack' && f.pack.module === m).flatMap(f => f.pack.items.map((x, i) => ({ ...x, id: `p${f.id}-${i}`, sub: x.sub || 'my pack' })));
function parseWords(t) { return t.replace(/^\uFEFF/, '').split(/\r?\n/).map(l => { const s = l.includes('\t') ? l.split('\t') : (l.match(/("([^"]|"")*"|[^,;]*)([,;]|$)/g) || []).map(x => x.replace(/[,;]$/, '').replace(/^"|"$/g, '').replace(/""/g, '"')); return { word: (s[0] || '').trim(), meaning: (s[1] || '').trim(), examples: s[2]?.trim() ? [{ s: s[2].trim() }] : [] }; }).filter(c => c.word && c.meaning && !/^(word|từ)$/i.test(c.word)); }
const str = x => typeof x === 'string' && x.trim() !== '', strs = x => Array.isArray(x) && x.every(str);
const qOk = q => q && str(q.q) && (q.t === 'mcq' || q.t === 'match' ? strs(q.o) && Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length : q.t === 'tfng' ? ['T', 'F', 'NG'].includes(q.a) : q.t === 'gap' ? strs(q.a) && q.a.length > 0 && q.q.includes('___') : q.t === 'order' && str(q.words));
const qsOk = x => Array.isArray(x.qs) && x.qs.length > 0 && x.qs.every(qOk);
const OKPACK = {
  reading: x => str(x.title) && strs(x.text) && qsOk(x), listening: x => str(x.title) && Array.isArray(x.lines) && x.lines.length > 0 && x.lines.every(l => strs(l) && l.length === 2) && qsOk(x),
  writing: x => str(x.title) && str(x.prompt) && x.min > 0 && x.time > 0, speaking: x => str(x.topic) && strs(x.p1) && strs(x.p3) && Array.isArray(x.card) && str(x.card[0]) && strs(x.card[1]) && str(x.card[2]),
  vocabulary: x => str(x.title) && Array.isArray(x.cards) && x.cards.every(c => c && str(c.word) && str(c.meaning)), grammar: x => str(x.title) && str(x.tip) && str(x.ex) && qsOk(x)
};
async function addFile(f) {
  const ext = (f.name.match(/\.(\w+)$/) || [])[1]?.toLowerCase(), o = { name: f.name, at: Date.now() };
  if (['txt', 'md'].includes(ext)) Object.assign(o, { kind: 'text', text: await f.text() });
  else if (['csv', 'tsv'].includes(ext)) { o.kind = 'words'; o.text = await f.text(); if (!parseWords(o.text).length) throw 'không thấy dòng “từ, nghĩa” nào'; }
  else if (/^audio\//.test(f.type) || ['mp3', 'wav', 'm4a', 'ogg'].includes(ext)) Object.assign(o, { kind: 'audio', blob: f });
  else if (ext === 'epub') Object.assign(o, await Toasty.kit.epub(f));
  else if (ext === 'pdf' || /^image\//.test(f.type)) Object.assign(o, { kind: 'doc', blob: f });
  else if (ext === 'json') { let p; try { p = JSON.parse(await f.text()); } catch (_) { throw 'tệp JSON bị lỗi cú pháp'; }
    if (!OKPACK[p?.module] || !Array.isArray(p.items) || !p.items.length) throw 'cần có "module" và "items"'; const bad = p.items.findIndex(x => !x || !OKPACK[p.module](x)); if (bad >= 0) throw `mục số ${bad + 1} thiếu trường bắt buộc`; Object.assign(o, { kind: 'pack', pack: p }); }
  else throw 'chưa đọc được loại tệp này';
  try { await store('readwrite', s => s.add(o)); } catch (_) { throw 'trình duyệt không cho lưu, hoặc hết dung lượng'; }
}
async function materials() {
  await files(); const WHERE = { text: ['Reading', 'reading'], words: ['Vocabulary', 'vocabulary'], audio: ['Listening', 'listening'], book: ['Reading nook', 'library'] };
  app.innerHTML = `<section class="lead" style="--c:#C4D1BC"><div class="wrap"><div class="lead-t"><h1>My materials</h1><p>Mỗi loại tệp tự vào đúng kỹ năng. Tệp chỉ lưu trong trình duyệt này, không gửi đi đâu.</p><span class="bub">what did you bring me?</span></div><div class="lead-a">${cat({ fur: 'cocoa', wear: '#FBE18F', prop: 'book' })}</div></div></section>
  <div class="wrap work" style="padding-top:28px"><section class="stack"><div class="card"><div class="drop" id="dz"><h3>Drop files here</h3><label class="btn go" for="fi">Choose files</label><input type="file" id="fi" multiple accept=".txt,.md,.csv,.tsv,.mp3,.wav,.m4a,.ogg,.pdf,.epub,.json,image/*" style="position:absolute;opacity:0;width:1px;height:1px"><p class="small mute">.txt .md .csv .mp3 .pdf .epub .json, ảnh</p></div><div id="ferr" role="alert"></div></div>
   <div class="card"><h2>On the shelf</h2><div id="fl2"></div></div></section>
   <section class="card dots"><h2>What goes where</h2><ul class="list"><li><b>.txt, .md</b> vào Reading. Cách đoạn bằng một dòng trống.</li><li><b>.csv, .tsv</b> vào Vocabulary. Mỗi dòng: từ, nghĩa, câu ví dụ.</li><li><b>.mp3, .wav</b> vào Listening, kèm chỗ ghi chú.</li><li><b>.epub</b> vào Reading nook, chia thành từng trang ngắn để đọc và tra từ.</li><li><b>.pdf, ảnh</b> mở xem ngay tại trang này.</li><li><b>.json</b> là gói bài có câu hỏi và đáp án, cho cả 6 kỹ năng.</li></ul>
   <details><summary>Mẫu gói .json</summary><pre>${esc(JSON.stringify({ module: 'reading', items: [{ title: 'My passage', min: 15, text: ['A First paragraph…', 'B Second paragraph…'], qs: [{ t: 'tfng', q: 'Statement', a: 'NG', why: 'Giải thích' }, { t: 'gap', q: 'Fill the ___', a: ['answer'], why: '' }, { t: 'mcq', q: 'Question?', o: ['one', 'two'], a: 0, why: '' }] }] }, null, 1))}</pre></details>
   <p class="hand" style="margin-top:14px">or send your files to Claude, and they come back as exercises~</p></section></div><div class="wrap" id="view" style="padding-bottom:50px"></div>`;
  const list = () => { $('#fl2').innerHTML = FILES.map(f => { const w = f.kind === 'pack' ? [SK[f.pack.module].name, f.pack.module] : WHERE[f.kind]; return `<div class="file"><b>${esc(f.name)}</b>${w ? `<a class="btn" href="#${w[1]}">Open in ${w[0]}</a>` : `<button class="btn" data-open="${f.id}">View</button>`}<button class="btn" data-del="${f.id}" aria-label="Remove ${esc(f.name)}">Remove</button></div>`; }).join('') || '<p style="margin-top:10px">Kệ còn trống. Tệp bạn thêm sẽ hiện ở đây.</p>'; };
  const add = async fs => { const bad = []; for (const f of fs) try { await addFile(f); } catch (e) { bad.push(`${f.name}: ${typeof e === 'string' ? e : 'không đọc được tệp'}`); } await files(); if (!$('#fl2')) return; list(); $('#ferr').innerHTML = bad.map(b => `<p class="why no">${esc(b)}</p>`).join(''); if (fs.length > bad.length) toast('Yum, new ingredients!'); };
  $('#fi').onchange = e => { add([...e.target.files]); e.target.value = ''; };
  const dz = $('#dz'); dz.ondragover = e => { e.preventDefault(); dz.classList.add('over'); }; dz.ondragleave = () => dz.classList.remove('over'); dz.ondrop = e => { e.preventDefault(); dz.classList.remove('over'); add([...e.dataTransfer.files]); };
  $('#fl2').onclick = async e => {
    const d = e.target.dataset, sure = d.del && e.target;
    if (d.del) { if (!sure.dataset.ok) { sure.dataset.ok = 1; sure.textContent = 'Really remove?'; return; } await store('readwrite', s => s.delete(+d.del)); await files(); list(); }
    if (d.open) { const f = FILES.find(x => x.id === +d.open), u = URL.createObjectURL(f.blob); $('#view').innerHTML = `<div class="card"><h2>${esc(f.name)}</h2>${/^image/.test(f.blob.type) ? `<img src="${u}" alt="" style="max-width:100%;margin-top:14px;border-radius:14px">` : `<iframe class="viewer" src="${u}" title="${esc(f.name)}"></iframe>`}</div>`; $('#view').scrollIntoView({ behavior: 'smooth' }); }
  };
  list();
}

/* ---------- điều hướng ---------- */
const PAGES = { home, reading, listening, writing, speaking, grammar, stickers, materials };
function markNav() { const n = $('#nav'), a = $('[aria-current]', n); if (a) n.scrollLeft = a.offsetLeft - n.offsetLeft - n.clientWidth / 2 + a.offsetWidth / 2; }
async function route(e) {
  stopAll(); const [k, ...args] = location.hash.slice(1).split('-'), p = PAGES[k] ? k : 'home'; await files();
$$('#nav a').forEach(a => a.hash === '#' + p ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); markNav();
  await PAGES[p](...args); markNav(); if (e) { scrollTo(0, 0); app.focus({ preventScroll: true }); }
}
const boot = async () => { await Rec.load(); addEventListener('hashchange', route); addEventListener('resize', markNav); chip(); await route(); };
return { $, $$, esc, app, S, SK, DAY, dayKey, shuffle, norm, save, done, toast, chip, lead, quiz, countdown, mmss, stopAll, speak, canTalk, inspect, Rec, AIx, PAGES, spend, coins, hash, files, parseWords, qOk, store, TESTS, boot, isTicking: () => !!ticking };
})();
