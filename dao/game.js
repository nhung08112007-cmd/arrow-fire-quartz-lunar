'use strict';
/* ===== Đảo Gọi Tên – máy game =====
   Mỗi từ có bậc lv: 0 chưa gặp · 1 nhận mặt · 2 nghe · 3 gõ pinyin + chọn chữ · 4 dùng trong câu.
   due: thời điểm nên ôn lại; quá hạn thì từ phai màu trên đảo. */
const $ = s => document.querySelector(s), HOUR = 36e5, DAY = 24 * HOUR, PER = 20;   // PER: số lượt nắng mặc định mỗi ngày
let NIGHT = 180;   // độ dài một đêm (giây)
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = rnd(i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* bỏ dấu thanh: xiāngjiāo → xiangjiao, nǚ → nv */
const plain = p => p.toLowerCase().normalize('NFD').replace(/u[\u0300-\u036f]*\u0308[\u0300-\u036f]*/g, 'v').replace(/[^a-z]/g, '');
const WORDS = [...W1, ...W2].map(a => { const o = {}; WF.forEach((f, i) => o[f] = a[i] === undefined ? '' : a[i]); o.id = o.id || o.w; return o; });
const LV = [1, 2, 3, 4, 5, 6, 7], lvName = l => l === 7 ? '7–9' : l;
/* ROAD[cấp][chặng] = danh sách từ. Bãi biển nhận thêm danh từ (trong vỏ sò) để hai nơi có danh từ cân nhau */
const ROAD = {}; WORDS.forEach((w, i) => { w.i = i; ((ROAD[w.hsk] = ROAD[w.hsk] || [])[w.ch] = ROAD[w.hsk][w.ch] || []).push(w); });
LV.forEach(l => ROAD[l].forEach(ws => { let a = ws.filter(w => w.kind === 'do').length; const h = ws.filter(w => w.kind === 'hon' && w.w.length < 4 && !w.sit), n = Math.min(14, Math.ceil((a + ws.filter(w => w.kind === 'hon').length) / 2)); for (const w of h) if (a < n) { w.kind = 'do'; a++; } }));
const dict = WORDS.map(w => ({ w: w.w, k: plain(w.py) }));
const byW = Object.fromEntries(WORDS.map(w => [w.id, w]));
/* chữ có nhiều mục (得 de / dé / děi): hiện thêm pinyin khi hỏi; mục phụ thì đọc cả câu để máy phát đúng âm */
const TWIN = new Set(WORDS.filter(w => w.id !== w.w).map(w => w.w)), voice = w => w.id === w.w ? w.w : w.s, uniq = a => [...new Set(a)];

/* ---------- lưu ---------- */
const KEY = 'dao-goi-ten-v1', fresh = () => ({ v: 1, lv: 3, ch: 0, per: PER, day: 1, sun: PER, star: 0, food: 3, mood: 3, words: {}, tale: {}, deco: [], use: { viet: 0, nghe: 0, cau: 0 }, sound: true, intro: false, best: 0 });
let S = fresh();
const valid = o => o && o.v === 1 && o.words && typeof o.words === 'object' && Array.isArray(o.deco);
function adopt(o) {
  const f = fresh(), num = (k, a, b) => { const n = Number(o[k]); f[k] = Number.isFinite(n) ? Math.min(b, Math.max(a, Math.floor(n))) : f[k]; };
  num('day', 1, 1e5); num('per', 10, 60); num('lv', 1, 7); num('ch', 0, ROAD[f.lv].length - 1); num('sun', 0, f.per); num('star', 0, 1e6); num('food', 0, 5); num('mood', 0, 5); num('best', 0, 1e5);
  for (const w in o.words) if (byW[w]) { const r = o.words[w]; f.words[w] = { lv: Math.min(4, Math.max(0, r.lv | 0)), due: +r.due || 0, iv: +r.iv || 1, bad: r.bad | 0 }; }
  for (const l of LV) { const n = (o.tale || {})[l] | 0; if (n > 0) f.tale[l] = Math.min(n, STORY[l].s.length); }
  f.deco = o.deco.filter(d => Object.hasOwn(DECO, d)); for (const k in f.use) f.use[k] = +(o.use || {})[k] || 0; f.sound = o.sound !== false; f.intro = !!o.intro; count(f); return f;
}
let FIRM = 0; const count = o => { FIRM = 0; for (const w in o.words) if (o.words[w].lv >= 3) FIRM++; };
const save = () => { count(S); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) { } hud(); };
const load = () => { try { const o = JSON.parse(localStorage.getItem(KEY)); if (valid(o)) S = adopt(o); } catch (_) { } };
const rec = w => S.words[w.id] || { lv: 0, due: 0, iv: 1, bad: 0 };
const lv = w => rec(w).lv, faded = w => lv(w) >= 2 && Date.now() > rec(w).due;
const known = () => Object.keys(S.words).filter(w => byW[w] && S.words[w].lv > 0).map(w => byW[w]), firm = () => FIRM;
const here = () => ROAD[S.lv][S.ch], at = k => here().filter(w => w.kind === k), knew = ws => ws.filter(w => lv(w)).length;
function grade(w, ok, clean = true) {
  const r = S.words[w.id] = rec(w), now = Date.now(), late = now >= r.due;
  if (!ok) { r.bad++; r.lv = Math.max(1, r.lv - 1); r.iv = 1; r.due = now + HOUR / 6; }
  else if (clean) {
    if (r.lv < 3) r.lv++;
    else if (late) { if (r.lv < 4) r.lv = 4; else r.iv = Math.min(60, r.iv * 2.5); }   // bậc 4 chỉ lên khi đã cách vài giờ
    else { save(); return; }
    r.due = now + [0, HOUR / 6, 6 * HOUR, 8 * HOUR, r.iv * DAY][r.lv]; if (r.bad && ok) r.bad = Math.max(0, r.bad - .5);
  }
  save();
}
const stageNo = () => firm() >= 20 ? 2 : firm() >= 6 ? 1 : 0;
const acc = () => { if (stageNo() < 2) return ''; const u = S.use; return Object.keys(u).sort((a, b) => u[b] - u[a])[0]; };
const me = (pose = 'idle', f = 0) => mam(pose, f, stageNo(), acc());

/* ---------- âm thanh ---------- */
let AC;
function beep(...ns) { if (!S.sound) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); ns.forEach((n, i) => { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * .08; o.type = 'square'; o.frequency.value = n; g.gain.setValueAtTime(.045, t); g.gain.exponentialRampToValueAtTime(.001, t + .13); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .14); }); } catch (_) { } }
const yay = () => beep(523, 659, 784), boo = () => beep(220, 165), tick = () => beep(440);
function say(t, rate = .8) { if (!('speechSynthesis' in window)) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices().find(v => /^(zh|cmn)/i.test(v.lang) && !/HK|yue/i.test(v.lang)); u.lang = 'zh-CN'; u.rate = rate; if (v) u.voice = v; speechSynthesis.speak(u); } catch (_) { } }

/* ---------- khung hình ---------- */
const cv = $('#cv'), out = cv.getContext('2d'), low = mkc(W, MH), X = low.getContext('2d'), G = pen(X);
/* khung nhìn: map cao 270; cảnh 216; lúc hỏi thì cắt gọn còn 146 cho vừa bàn phím */
const VIEW = { map: [0, MH], full: [0, H], ask: [TOP + 14, 146], night: [TOP + 18, 158] }; let view = VIEW.map;
function look(v) { view = VIEW[v]; cv.height = view[1] * 4; $('#stage').className = v; }
/* sân khấu: gốc toạ độ dịch xuống dưới 40 dòng trời */
const act = f => { X.save(); X.translate(0, TOP); f(); X.restore(); };
let scene = () => { }, tap = null, T0 = 0;
function frame(t) { requestAnimationFrame(frame); if (t - T0 < 90) return; T0 = t; const f = calm ? 0 : Math.floor(t / 380) % 2; X.clearRect(0, 0, W, MH); scene(f, t); out.imageSmoothingEnabled = false; out.drawImage(low, 0, view[0], W, view[1], 0, 0, cv.width, cv.height); }
cv.onclick = e => { const r = cv.getBoundingClientRect(); tap && tap((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * view[1] + view[0] - (view === VIEW.map ? 0 : TOP)); };
const put = (c, x, y, s = 1) => { X.imageSmoothingEnabled = false; X.drawImage(c, Math.round(x - c.width * s / 2), Math.round(y - c.height * s / 2), c.width * s, c.height * s); };
const shadow = (x, y, r) => { X.globalAlpha = .25; G.E(C.k, x, y, r, 3); X.globalAlpha = 1; };
const zhText = (t, x, y, size, col) => { X.font = `700 ${size}px "Noto Sans SC","PingFang SC",sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = col; X.fillText(t, x, y); };
const title = t => { $('#title').textContent = t; $('#pins').innerHTML = ''; };
let who = 'mam';
const FACE = { mam: ['Mầm', () => me('happy')], bong: ['Cô Bông', () => bong(0)], coc: ['Chú Cộc', () => coc(0)], ke: ['Chuyện đảo', () => BOOK()], khe: ['Khẽ', () => ghost('#ffb3c4')], cu: ['Cụ Nghĩa', () => sage()], suong: ['Sương', () => mist(0)] };
const ic = c => `<img alt="" src="${url(c)}">`;
const BOOK = () => once('book', () => outlined(26, 26, ({ R }) => { R(C.re, 4, 4, 18, 19); R(C.rd, 4, 4, 4, 19); R(C.w, 8, 20, 13, 2); R(C.ye, 11, 8, 8, 6); }));
const GEAR = () => once('gear', () => outlined(26, 26, g => { g.R(C.vd, 11, 3, 5, 21); g.R(C.vd, 3, 11, 21, 5); g.L(C.vd, 6, 6, 18, 18, 4); g.L(C.vd, 18, 6, 6, 18, 4); g.E(C.vi, 13, 13, 7); g.E(C.w, 13, 13, 3); }));
function hud() { $('#hud').innerHTML = `<span class="day">Ngày<b>${S.day}</b></span><span class="stats"><span class="s" title="Lượt ban ngày">${ic(item('sun'))}<span aria-label="Còn ${S.sun} lượt nắng">${S.sun}</span></span><span class="s" title="Bụng">${ic(item('apple'))}<span aria-label="Bụng no ${S.food} trên 5">${S.food}</span></span><span class="s" title="Tâm trạng">${ic(item('heart'))}<span aria-label="Tâm trạng ${S.mood} trên 5">${S.mood}</span></span><span class="s" title="Giọt sao">${ic(item('star'))}<span aria-label="${S.star} giọt sao">${S.star}</span></span></span><nav><button id="hBook" aria-label="Sổ từ">${ic(BOOK())}</button><button id="hSet" aria-label="Cài đặt">${ic(GEAR())}</button></nav>`; $('#hBook').onclick = () => busy ? toast('Xong câu này đã nhé') : book(); $('#hSet').onclick = () => busy ? toast('Xong câu này đã nhé') : settings(); }
function toast(t) { const d = document.createElement('div'); d.textContent = t; $('#toast').append(d); setTimeout(() => d.remove(), 2600); }
/* các đoạn chữ ở đầu được gom vào hộp thoại; có chân dung người nói, trừ thẻ từ */
function dock(h) {
  const d = $('#dock'); d.innerHTML = h; const ps = []; for (const c of [...d.children]) { if (c.tagName !== 'P') break; ps.push(c); } if (!ps.length) return;
  const t = document.createElement('div'), big = ps.some(p => p.classList.contains('big')); t.className = 'talk'; const b = document.createElement('div'); b.append(...ps);
  if (big) t.classList.add('card'); else { const [n, f] = FACE[who], i = document.createElement('figure'); i.innerHTML = `<img alt="" src="${url(f())}"><figcaption>${n}</figcaption>`; t.append(i); }
  t.append(b); d.prepend(t);
}
const click = (s, f) => { const b = $(s); if (b) b.onclick = f; };
const press = s => new Promise(r => click(s, () => { tick(); r(); }));
let busy = false, keyFn = null, live = null;
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'TEXTAREA') return; const m = /^Key([A-Z])$/.exec(e.code); if (keyFn && (m || e.code === 'Backspace')) { e.preventDefault(); keyFn(m ? m[1].toLowerCase() : '<'); } else if (/^Digit[1-4]$/.test(e.code)) { const b = document.querySelectorAll('[data-n]')[e.code[5] - 1]; b && b.click(); } });

/* ---------- 4 kiểu câu hỏi. Trả về {ok, clean} ---------- */
/* phương án nhiễu: cùng loại, cùng cấp, cùng thứ tiếng của nghĩa; ưu tiên cùng chặng */
function same(w, n) { const o = [], ok = x => x.w !== w.w && !o.some(y => y.w === x.w) && x.vi !== w.vi && x.en === w.en && !o.some(y => y.vi === x.vi); for (const src of [ROAD[w.hsk][w.ch].filter(x => x.kind === w.kind), ROAD[w.hsk].flat().filter(x => x.kind === w.kind), WORDS]) for (const x of mix(src)) { if (o.length >= n) return o; if (ok(x)) o.push(x); } return o; }
const gapSent = (w, fill = '') => esc(w.s).split(w.w).join( `<span class="gap">${fill || '？'}</span>`);
/* gợi hình cho câu hỏi tuỳ loại từ */
function clue(w) {
  const vi = `<b>${esc(w.vi)}</b>`;
  if (w.kind === 'cau' && w.s) return `<p class="q">Mảnh ván nào còn thiếu?</p><p class="sent zh">${gapSent(w)}</p><p class="sm">${esc(w.t)}</p>${w.sit || w.hsk < 4 ? '' : `<p class="sm">Từ cần tìm: ${vi}</p>`}`;
  if (w.sit) return `<p class="q">${esc(w.sit)}</p><p class="sm">${w.kind === 'cam' ? `Mầm đang ${vi}. Nói bằng tiếng Trung thế nào?` : `Hồn chữ này nghĩa là ${vi}.`}</p>`;
  return `<p class="q">${{ cau: 'Tấm ván này nghĩa là', hon: 'Hồn chữ này nghĩa là', cam: 'Nói thế nào khi muốn tả', viec: 'Ra lệnh cho Mầm:', do: w.art || w.emo ? 'Bóng này là gì?' : 'Trong vỏ sò này là' }[w.kind]} ${vi}</p>`;
}
function choose(html, opts, right, zh) {
  return new Promise(done => {
    dock(html + `<div class="g2">${opts.map((o, i) => `<button class="btn ${zh ? 'zh' : ''}" data-n="${i}">${zh ? `<span class="zh">${esc(o)}</span>` : esc(o)}</button>`).join('')}</div>`);
    const bs = [...document.querySelectorAll('[data-n]')];
    const end = i => { live = null; bs.forEach((b, j) => { b.disabled = true; if (opts[j] === right) b.classList.add('ok'); else if (i === j) b.classList.add('no'); }); done({ ok: opts[i] === right, clean: true }); };
    bs.forEach((b, i) => b.onclick = () => end(i)); live = () => end(-1);
  });
}
function askMean(w) { say(voice(w)); return choose(`<p class="q">Chữ này nghĩa là gì?</p><p class="big zh">${w.w}</p>${TWIN.has(w.w) ? `<p class="py">${esc(w.py)}</p>` : ''}`, mix([w, ...same(w, 3)]).map(x => x.vi), w.vi); }
function askHear(w) {
  const p = choose(`<p class="q">Nghe rồi chọn chữ đúng</p><div class="row"><button class="btn y" id="again">Nghe lại</button><button class="btn" id="mute">Không nghe được</button></div><p class="py" id="hp"></p>`, mix([w, ...same(w, 3)]).map(x => x.w), w.w, true);
  say(voice(w)); click('#again', () => say(voice(w), .6)); click('#mute', () => { $('#hp').textContent = w.py; }); return p;
}
/* bàn phím pinyin: gõ đủ âm (không cần dấu) thì hiện các chữ để chọn */
function rivals(w) {
  const k = plain(w.py), hit = dict.filter(d => d.k === k && d.w !== w.w), cs = [...w.w], n = w.w.length, near = dict.filter(d => d.w !== w.w && d.w.length === n && !hit.includes(d));
  const share = n > 1 ? mix(near.filter(d => cs.some(c => d.w.includes(c)))) : mix(near.filter(d => d.k[0] === k[0]));
  return mix([w.w, ...uniq([...mix(hit), ...share, ...mix(near)].map(d => d.w)).slice(0, 3)]);
}
function askType(w, { html = clue(w), first = false, timed = false } = {}) {
  return new Promise(done => {
    let s = '', hints = 0, miss = 0; const k = plain(w.py), opts = rivals(w);
    dock(`${html}<div id="ime"><b></b></div><div id="cand" class="zh"></div><div class="keys">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r, i) => `<div>${[...r].map(c => `<button data-k="${c}">${c}</button>`).join('')}${i > 1 ? '<button class="w" data-k="<" aria-label="Xoá">xoá</button>' : ''}</div>`).join('')}</div><div class="row">${first ? '<button class="btn pri" id="teach">Chưa biết, chỉ tôi</button>' : '<button class="btn" id="hint">Gợi ý</button><button class="btn" id="giveup">Chịu</button>'}</div>`);
    const end = r => { keyFn = null; live = null; document.querySelectorAll('#dock button').forEach(b => b.disabled = true); done(r); };
    const show = () => {
      $('#ime b').textContent = s; const c = $('#cand');  c.className = w.w.length > 2 ? 'zh two' : 'zh'; const hit = s === k ? opts : uniq(dict.filter(d => d.k === s).map(d => d.w)).slice(0, 4);
      c.innerHTML = hit.length ? hit.map((o, i) => `<button data-n="${i}">${o}</button>`).join('') : `<span class="sm" style="font-family:Nunito">${s ? 'Gõ tiếp cho đủ âm…' : 'Gõ pinyin, không cần dấu thanh (ü gõ v)'}</span>`;
      c.querySelectorAll('button').forEach(b => b.onclick = () => { if (b.textContent === w.w) { b.classList.add('ok'); end({ ok: true, clean: !hints && !miss }); } else { b.classList.add('no'); b.disabled = true; boo(); if (timed || ++miss > 1) end({ ok: false }); else toast('Chưa đúng, thử lại một lần nữa'); } });
    };
    keyFn = c => { if (c === '<') s = s.slice(0, -1); else if (s.length < 34) s += c; show(); };
    document.querySelectorAll('[data-k]').forEach(b => b.onclick = () => keyFn(b.dataset.k)); show();
    click('#hint', () => { hints++; if (hints === 1) toast('Hán Việt: ' + (w.hv || '…')); else { s = k.slice(0, Math.min(k.length, (hints - 1) * 2)); show(); } });
    click('#giveup', () => end({ ok: false })); click('#teach', () => end({ ok: false, teach: true })); live = () => end({ ok: false });
  });
}
const askSent = (w, o) => askType(w, { ...o, html: `<p class="q">Điền từ còn thiếu</p><p class="sent zh">${gapSent(w)}</p><p class="sm">${esc(w.t)}</p>` });
async function ask(w, o = {}) {
  const l = lv(w), u = S.use; let r;
  if (l <= 1) r = await askMean(w); else if (l === 2) { r = await askHear(w); if (r.ok) u.nghe++; }
  else if (l === 3 || !w.s || rnd(2)) { r = await askType(w, o); if (r.ok) u[w.kind === 'cau' ? 'cau' : 'viet']++; } else { r = await askSent(w, o); if (r.ok) u.cau++; }
  return r;
}
const card = w => `<p class="big zh${w.w.length > 4 ? ' long' : ''}">${w.w}</p><p class="py">${esc(w.py)}</p><p class="c"><b>${esc(w.vi)}</b>${w.hv ? ` · Hán Việt: ${esc(w.hv)}` : ''} · HSK ${lvName(w.hsk)}</p>${w.tip ? `<p class="tip">${esc(w.tip)}</p>` : ''}${w.s ? `<p class="sent zh">${esc(w.s)}</p><p class="sm">${esc(w.t)}</p>` : ''}`;

/* ---------- 5 địa điểm ---------- */
const SITE = {
  do: { n: 'Bãi Bóng Xám', d: 'đồ vật', at: [44, 226] }, viec: { n: 'Đồi Ra Lệnh', d: 'động từ', at: [70, 40] }, cam: { n: 'Nhà cô Bông', d: 'cảm giác', at: [128, 212] },
  cau: { n: 'Cầu Gãy', d: 'từ nối', at: [150, 130] }, hon: { n: 'Hang Hồn Chữ', d: 'từ trừu tượng', at: [194, 48] }
};
const SPOTS = [[74, 137], [102, 134], [134, 137], [165, 136], [92, 160], [146, 160], [36, 154], [206, 156], [26, 122], [204, 126], [70, 98], [128, 84], [40, 24], [204, 22]];
const spots = ws => ws.map((w, i) => [w, SPOT[w.art] || SPOTS[i % 14]]);   // từ có hình vẽ tay thì đứng đúng chỗ của nó
const SPOT = { sun: [40, 24], moon: [204, 22], boat: [128, 84], lamp: [26, 122], umbrella: [36, 154], shoe: [206, 156], gift: [204, 126], fish: [70, 98], apple: [74, 137], banana: [102, 134], melon: [134, 137], cake: [165, 136], candy: [92, 160], ice: [146, 160] };
const halo = c => once('h' + (c._h = c._h || Math.random()), () => { const o = mkc(c.width + 4, c.height + 4), x = o.getContext('2d'), w = shade(c, '#ffffff'); [[0, 2], [4, 2], [2, 0], [2, 4], [1, 1], [3, 3], [1, 3], [3, 1]].forEach(p => x.drawImage(w, p[0], p[1])); x.drawImage(c, 2, 2); return o; });
const col = w => w.art && w.art[0] === '#' ? w.art : HUE[w.i % 6];
const pic = (w, open = true) => w.art && ITEM[w.art] ? item(w.art) : w.emo ? emoji(w.emo) : shell(w.i % 6, open ? 1 : 0);
const seenC = (c, w) => lv(w) && !faded(w) ? c : once('sil' + (faded(w) ? 'f' : 'n') + w.id + (c._k || ''), () => shade(c, faded(w) ? '#b9b4cc' : '#8b7fb0'));
/* focus: {w, shown} — từ đang hỏi được phóng to giữa cảnh */
let focus = null; const pick2 = w => ['happy', 'jump', 'gym', 'photo', 'ride'][w.i % 5];
/* biển chữ gỗ cho từ không có hình */
function banner(w, x, y, on = true) { const t = on ? w.w : '？', z = t.length > 4 ? 13 : 18, wd = Math.max(34, t.length * z + 12); G.R(C.k, x - wd / 2 - 1, y - 14, wd + 2, 28); G.R('#fffaf0', x - wd / 2, y - 13, wd, 26); G.R('#f0dcd2', x - wd / 2, y + 9, wd, 4); zhText(t, x, y - 1, z, on ? C.k : '#8b7fb0'); }
function drawSite(k, f, t) {
  put(bg(k), W / 2, H / 2 - TOP); const w = focus && focus.w, on = focus && focus.shown;
  if (k === 'do') {
    spots(at('do')).forEach(([x, [a, b]]) => put(halo(seenC(pic(x, lv(x) > 0), x)), a, b));
    if (w) {
      G.R('#ffe9a8', 0, -TOP, W, H); const a0 = calm ? 0 : t / 2600; X.fillStyle = on ? '#ffd35e' : '#ffdd86'; for (let i = 0; i < 12; i++) { const a = a0 + i * Math.PI / 6; X.beginPath(); X.moveTo(120, 88); X.lineTo(120 + Math.cos(a) * 190, 88 + Math.sin(a) * 190); X.lineTo(120 + Math.cos(a + .26) * 190, 88 + Math.sin(a + .26) * 190); X.fill(); }
      G.E('#ffffff', 120, 88, 56); G.E(on ? '#ffe0e8' : '#ece6fb', 120, 88, 52); put(halo(on ? pic(w) : shade(pic(w, false), '#8b7fb0')), 120, on && !w.art && !w.emo ? 98 : 88, 3); if (on && !w.art && !w.emo) banner(w, 120, 62);
      if (on) [[56, 52], [186, 58], [62, 130], [180, 126]].forEach((p, i) => put(item(i % 2 ? 'star' : 'heart'), p[0], p[1] + (f ^ i % 2) * 3)); put(me(on ? 'happy' : 'idle', f), 206, 122);
    }
    else put(me('idle', f), 120, 112, .5);
  } else if (k === 'viec') {
    shadow(120, 153, 30); const p = w && w.art ? mam(w.art, f, stageNo(), acc()) : me(on ? pick2(w) : 'idle', f); put(halo(w && w.art && !on ? shade(p, '#8b7fb0') : p), 120, 104, 2); if (w && !w.art) { if (w.emo) { G.E('#fff', 196, 62, 28); put(on ? emoji(w.emo) : shade(emoji(w.emo), '#8b7fb0'), 196, 62, 1.7); } banner(w, w.emo ? 52 : 120, w.emo ? 62 : 40, on); }
  } else if (k === 'cam') {
    ['rem', 'ke', 'den', 'tham', 'cay', 'giuong'].forEach(d => { if (!S.deco.includes(d)) return; if (d === 'den') G.R(C.k, 60, 13 - TOP, 1, TOP); X.drawImage(deco(d), 0, 0); }); put(bong(t % 3200 < 160 ? 1 : 0), 62, 120, 1.25); shadow(136, 154, 24); put(w && w.art ? mam(w.art, f, stageNo(), acc()) : me(on ? 'happy' : 'idle', f), 136, 116, 1.5); if (w && !w.art) { banner(w, 158, 52, on); if (w.emo) { G.E('#fff', 208, 104, 22); put(on ? emoji(w.emo) : shade(emoji(w.emo), '#8b7fb0'), 208, 104, 1.3); } }
  } else if (k === 'cau') {
    G.R(C.bn, 66, 112, 4, 30); G.R(C.bn, 170, 112, 4, 30); const plank = (x, wd, y = 116) => { G.R(C.k, x - 1, y - 1, wd + 2, 12); G.R('#d08a5e', x, y, wd, 10); G.R('#f4bd86', x, y, wd, 2); for (let i = 8; i < wd; i += 9) G.R('#a86550', x + i, y, 1, 10); };
    plank(56, 34); plank(150, 34); if (w && on) { plank(91, 58); if (w.w.length < 5) zhText(w.w, 120, 121, 10, C.w); banner(w, 120, 60); } else { X.globalAlpha = .4; plank(94, 52, 150); X.globalAlpha = 1; }
    const go = on ? Math.min(1, (t - focus.t) / 1400) : 0; put(coc(f), 40 + go * 160, 98 - (on && go < 1 ? f * 4 : 0)); put(me(on ? 'happy' : 'idle', f), 206, 92);
  } else {
    if (!w) at('hon').forEach((x, i, a) => { const [gx, gy, z] = cave(i, a.length), y = gy + (calm ? 0 : Math.sin(t / 500 + i) * 3); put(halo(seenC(ghost(col(x)), x)), gx, y, z); if (lv(x) && !faded(x)) zhText(x.w, gx, y + 5, x.w.length > 2 ? 6 : 8, C.k); });
    else { const y = 84 + (calm ? 0 : Math.sin(t / 450) * 4); put(halo(on ? ghost(col(w)) : shade(ghost(col(w)), '#7d6ba6')), 120, y, 2.5); if (on) { if (w.w.length < 3) zhText(w.w, 120, y + 11, 19, C.k); else banner(w, 120, y + 16); } else zhText('?', 120, y + 8, 24, C.w); }
  }
}
const cave = (i, n) => n <= 6 ? [46 + i % 3 * 74, 54 + (i / 3 | 0) * 56, 1] : n <= 12 ? [33 + i % 4 * 58, 40 + (i / 4 | 0) * 48, .85] : [28 + i % 5 * 46, 30 + (i / 5 | 0) * 40, .7];
const IN_APP = /\/dao\//.test(location.pathname);   // chạy trong app thì có đường về; bản đăng riêng thì không
/* ---------- cốt truyện (dao/story.js) ---------- */
/* cụ Nghĩa: hồn chữ đeo kính, có râu */
const sage = () => once('sage', () => { const c = mkc(44, 44), x = c.getContext('2d'), g = pen(x); x.drawImage(ghost('#ffe08a'), 0, 0); [[13, 13], [23, 13]].forEach(([a, b]) => { g.R(C.k, a, b, 8, 1); g.R(C.k, a, b + 5, 8, 1); g.R(C.k, a, b, 1, 6); g.R(C.k, a + 7, b, 1, 6); }); g.R(C.k, 21, 15, 2, 1); g.R('#ffffff', 18, 28, 9, 3); g.R('#ffffff', 19, 31, 7, 3); g.R('#ffffff', 21, 34, 3, 3); return c; });
/* từ cảnh gọi được tên trở đi, sương sáng ra */
let clear = false; const mist = f => clear ? once('mist' + f, () => { const a = fogSp(f), c = mkc(a.width, a.height), x = c.getContext('2d'); x.drawImage(a, 0, 0); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = .62; x.fillStyle = '#fff6e0'; x.fillRect(0, 0, c.width, c.height); const g = pen(x); x.globalAlpha = 1; g.R(C.k, 20, f ? 21 : 19, 4, f ? 1 : 4); g.R(C.k, 34, f ? 21 : 19, 4, f ? 1 : 4); g.R('#ffb3c4', 15, 25, 5, 2); g.R('#ffb3c4', 38, 25, 5, 2); return c; }) : fogSp(f);
const seenT = l => S.tale[l] || 0, doneCh = l => ROAD[l].filter(ws => ws.every(w => lv(w))).length;
/* cảnh i mở khi đã gọi hết tên bấy nhiêu chặng của cấp (chặng nào cũng tính) */
const need = (l, i) => Math.ceil(i * ROAD[l].length / (STORY[l].s.length - 1));
const waiting = l => { const i = seenT(l); return i < STORY[l].s.length && doneCh(l) >= need(l, i) ? i : -1; };
const goalOf = l => (STORY[l].s[seenT(l) - 1] || [])[6] || '';
const tinted = l => once('map' + l, () => { const [c, a] = STORY[l].tint; if (!a) return bg('map'); const o = mkc(W, MH), x = o.getContext('2d'); x.drawImage(bg('map'), 0, 0); x.globalAlpha = a; x.fillStyle = c; x.globalCompositeOperation = 'color'; x.fillRect(0, 0, W, MH); x.globalCompositeOperation = 'multiply'; x.globalAlpha = a / 2; x.fillRect(0, 0, W, MH); return o; });
const body = (k, f) => ({ mam: () => me('idle', f), bong: () => bong(0), coc: () => coc(f), khe: () => ghost('#ffb3c4'), cu: () => sage(), suong: () => mist(f) })[k]();
async function tell(l, i) {
  busy = true; focus = null; tap = null; const [place, name, lines, zh, py, vi, goal] = STORY[l].s[i], cast = uniq(['mam', ...lines.map(x => x[0]).filter(x => x !== 'ke')]).slice(0, 4); let now = '', skip = false; clear = l === 7 && i > 24;
  title(name); look('full'); scene = (f, t) => act(() => {
    put(bg(place === 'suong' ? 'dem' : place), W / 2, H / 2 - TOP); if (place === 'suong') { X.globalAlpha = .9; [[30, 40], [120, 22], [210, 40]].forEach(([x, y], j) => put(mist((f + j) % 2), x, y + (calm ? 0 : Math.sin(t / 700 + j) * 4), 1.3)); X.globalAlpha = 1; }
    cast.forEach((k, j) => { const x = W * (j + 1) / (cast.length + 1), on = k === now, fly = k === 'suong' || k === 'khe' || k === 'cu'; if (!fly) shadow(x, 153, 18); put(halo(body(k, on ? f : 0)), x, (fly ? 108 : 126) - (on && f ? 5 : 0), on ? 1.35 : 1.1); });
  });
  const go = html => { dock(html + `<div class="row"><button class="btn" id="sk">Bỏ qua</button><button class="btn pri" id="ok">Tiếp</button></div>`); return new Promise(r => { click('#ok', () => { tick(); r(); }); click('#sk', () => { tick(); skip = true; r(); }); }); };
  if (!i) { who = 'ke'; now = ''; await go(`<p class="q">${l < 7 ? 'Chương ' + l : 'Chương cuối'}: ${STORY[l].t}</p><p>${STORY[l].n} · HSK ${lvName(l)} · ${STORY[l].s.length} cảnh</p>`); }
  for (const [k, t] of lines) { if (skip) break; who = now = k; await go(`<p class="q">${esc(t)}</p>`); }
  who = now = lines.filter(x => x[0] !== 'ke').map(x => x[0]).pop() || 'mam'; if (!skip) say(zh); if (innerHeight < 740) look('ask');
  dock(`<p class="q">Câu của cảnh này</p><p class="sent zh">${esc(zh)}</p><p class="py">${esc(py)}</p><p class="sm">${esc(vi)}</p><p><b>${i + 1 < STORY[l].s.length ? 'Việc tiếp theo' : 'Hết chương'}:</b> ${esc(goal)}</p><div class="row"><button class="btn y" id="sp">Nghe</button><button class="btn pri" id="ok">Đi thôi</button></div>`);
  click('#sp', () => say(zh)); await press('#ok'); clear = busy = false;
}
/* xem lại các cảnh đã mở */
function tales(l = S.lv) {
  title('Truyện'); who = 'ke'; look('ask'); tap = null; scene = f => act(() => { put(bg('hon'), W / 2, H / 2 - TOP); put(halo(sage()), 80, 100, 1.8); put(halo(me('happy', f)), 160, 104, 1.8); }); const T = STORY[l], n = seenT(l), nx = n < T.s.length ? Math.max(0, need(l, n) - doneCh(l)) : 0;
  dock(`<p class="q">${T.n}: ${T.t}</p><p class="sm">${n === T.s.length ? 'Đã xem hết chương này.' : !n ? 'Tới vùng này để mở chương.' : nx ? `Đã mở ${n}/${T.s.length} cảnh. Gọi hết tên thêm ${nx} chặng ở cấp này để mở cảnh sau.` : `Đã mở ${n}/${T.s.length} cảnh. Cảnh sau đang chờ ở bản đồ.`}</p><div class="lvs">${LV.map(x => `<button class="btn ${x === l ? 'pri' : ''}" data-l="${x}">${lvName(x)}</button>`).join('')}</div>${n ? `<div class="list tl">${T.s.slice(0, n).map((s, i) => `<button data-c="${i}"><span class="pl">${i + 1}</span><span>${esc(s[1])}</span></button>`).join('')}</div>` : ''}<button class="btn" id="bk">Về bản đồ</button>`);
  document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { tick(); tales(+b.dataset.l); }); document.querySelectorAll('[data-c]').forEach(b => b.onclick = async () => { tick(); await tell(l, +b.dataset.c); tales(l); }); click('#bk', map);
}
function map() {
  if (waiting(S.lv) >= 0) { const l = S.lv, i = waiting(l); hud(); tell(l, i).then(() => { if (seenT(l) === i) S.tale[l] = i + 1; save(); map(); }); return; }
  busy = false; focus = null; who = 'mam'; look('map'); title(STORY[S.lv].n); hud(); const night = known().length >= 4;
  scene = f => { put(tinted(S.lv), W / 2, MH / 2); G.E('#7ccf88', 82, 171, 11, 3); put(me('idle', f), 82, 154, .75); }; tap = null;
  const pet = S.food < 2 ? 'Đói quá… Ra <b>Bãi Bóng Xám</b> kiếm gì ăn đi!' : S.mood < 2 ? 'Chán ghê. Lên <b>Đồi Ra Lệnh</b> chơi với tớ đi!' : S.sun ? 'Sương nuốt hết tên gọi rồi. Hôm nay mình đi đâu trước?' : 'Nắng tắt rồi. Thắp đèn, chuẩn bị qua đêm thôi!';
  $('#pins').innerHTML = Object.entries(SITE).map(([k, s]) => { const ws = at(k), n = knew(ws), fd = ws.filter(faded).length; return `<button data-s="${k}" style="left:${s.at[0] / W * 100}%;top:${s.at[1] / MH * 100}%" aria-label="${s.n}, ${s.d}, đã biết ${n} trên ${ws.length}">${fd ? `<em>${fd}</em>` : ''}<b>${s.n}</b><small>${s.d} ${n}/${ws.length}</small></button>`; }).join('');
  const n = knew(here()), all = here().length, next = n === all;
  dock(`<p class="q">${next ? 'Cả chặng này đều có tên rồi! Mình đi tiếp nhé?' : pet}</p><p class="sm">${esc(goalOf(S.lv))}</p><button class="btn ${next ? 'pri' : 'y'}" id="road"><span>HSK ${lvName(S.lv)} · Chặng ${S.ch + 1}/${ROAD[S.lv].length} · ${n}/${all} từ</span><small>${next ? 'Sang chặng tiếp theo' : 'Đổi cấp hoặc chặng'}</small></button><button class="btn night" id="go" ${night ? '' : 'disabled'}>${night ? 'Thắp đèn, vào đêm' : 'Gọi tên 4 từ để mở ban đêm'}</button>${IN_APP ? '<a class="btn" href="../index.html#/ngoai-ngu">Về app Chữ-tchi</a>' : ''}`);
  document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { tick(); site(b.dataset.s); }); click('#go', nightRun); click('#road', () => { tick(); if (next) { if (S.ch + 1 < ROAD[S.lv].length) S.ch++; else if (S.lv < 7) { S.lv++; S.ch = 0; } else return road(); save(); return map(); } road(); });
}
/* chọn cấp HSK và chặng */
function road(l = S.lv) {
  title('Chọn chặng'); tap = null; look('ask'); who = 'mam'; scene = f => act(() => { put(bg('viec'), W / 2, H / 2 - TOP); put(halo(me('happy', f)), 120, 104, 2); });
  const flat = ROAD[l].flat();
  dock(`<p class="q">HSK ${lvName(l)} · ${STORY[l].n}: đã biết ${knew(flat)}/${flat.length} từ.</p><p class="sm">Chọn chặng nào cũng được. Gọi hết tên một chặng thì truyện đi tiếp.</p><div class="lvs">${LV.map(x => `<button class="btn ${x === l ? 'pri' : ''}" data-l="${x}">${lvName(x)}</button>`).join('')}</div><div class="road">${ROAD[l].map((ws, i) => { const n = knew(ws); return `<button data-c="${i}" class="${n === ws.length ? 'full' : ''} ${l === S.lv && i === S.ch ? 'cur' : ''}" aria-label="Chặng ${i + 1}, ${n} trên ${ws.length} từ"><i style="height:${n / ws.length * 100}%"></i><b>${i + 1}</b></button>`; }).join('')}</div><button class="btn" id="bk">Về bản đồ</button>`);
  document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { tick(); road(+b.dataset.l); }); document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { tick(); S.lv = l; S.ch = +b.dataset.c; save(); map(); }); click('#bk', map);
}
const nextOf = k => { const ws = at(k), f = known().filter(w => w.kind === k && faded(w));   // từ phai màu ở mọi chặng đều được gọi lại
  if (f.length) return pick(f); const n = ws.filter(w => !lv(w)), young = ws.filter(w => lv(w) && lv(w) < 3); if (young.length > 3 || (young.length && !n.length)) return pick(young); return n[0] || ws.slice().sort((a, b) => rec(a).due - rec(b).due)[0]; };
function site(k) {
  busy = false; focus = null; title(SITE[k].n); scene = (f, t) => act(() => drawSite(k, f, t)); look('full'); who = { cam: 'bong', cau: 'coc' }[k] || 'mam';
  tap = k === 'do' ? (x, y) => { const w = spots(at('do')).map(([w, p]) => [w, Math.hypot(p[0] - x, p[1] - y)]).sort((a, b) => a[1] - b[1])[0]; if (w && w[1] < 18) meet(w[0], k); } : k === 'hon' ? (x, y) => { const a = at('hon'), w = a.map((w, i) => { const p = cave(i, a.length); return [w, Math.hypot(p[0] - x, p[1] - y)]; }).sort((a, b) => a[1] - b[1])[0]; if (w && w[1] < 24) meet(w[0], k); } : null;
  const line = { do: 'Chạm vào một cái bóng, hoặc để Mầm chọn giúp.', viec: 'Nói đúng từ thì Mầm làm theo.', cam: 'Nhìn xem, Mầm đang thấy thế nào?', cau: 'Cầu thiếu mất ván chữ rồi, giúp chú với!', hon: 'Những thứ không có hình thì trú ở đây. Gọi đúng tên, chúng sẽ hiện ra.' }[k];
  dock(`<p class="q">${line}</p><button class="btn pri" id="nx" ${S.sun && nextOf(k) ? '' : 'disabled'}>${!S.sun ? 'Hết nắng rồi, về thắp đèn thôi' : nextOf(k) ? 'Gọi tên tiếp' : 'Chặng này không có từ loại này'}</button>${k === 'cam' ? '<button class="btn y" id="shop">Trang trí nhà</button>' : ''}<button class="btn" id="bk">Về bản đồ</button>`);
  click('#nx', () => { tick(); meet(nextOf(k), k); }); click('#bk', () => { tick(); map(); }); click('#shop', shop);
}
async function meet(w, k) {
  if (busy) return; if (!S.sun) return toast('Hết nắng rồi, vào đêm thôi'); busy = true; tap = null; look('ask');
  focus = { w, shown: false }; const isNew = !lv(w); let r;
  const reveal = () => { focus.shown = true; focus.t = performance.now(); };
  if (isNew) {
    r = await askType(w, { first: true });
    if (r.ok) { S.words[w.id] = { ...rec(w), lv: 2 }; grade(w, true); S.use[w.kind === 'cau' ? 'cau' : 'viet']++; reveal(); yay(); toast('Đoán trúng luôn! Lên thẳng bậc 3'); }
    else { say(voice(w)); dock(card(w) + '<div class="row"><button class="btn y" id="sp">Nghe</button><button class="btn pri" id="ok">Nhớ rồi, thử xem</button></div>'); click('#sp', () => say(voice(w))); await press('#ok'); r = await askMean(w); if (r.ok) { grade(w, true); reveal(); yay(); } else { S.words[w.id] = { lv: 1, due: Date.now(), iv: 1, bad: 1 }; boo(); } }
  } else { r = await ask(w); grade(w, r.ok, r.clean); if (r.ok) { reveal(); yay(); } else boo(); }
  S.sun--; if (r.ok) { S.star++; if (k === 'do') S.food = Math.min(5, S.food + 1); else S.mood = Math.min(5, S.mood + .5); if (S.mood % 1 && k !== 'do') S.mood = Math.min(5, Math.ceil(S.mood)); }
  save(); await wait(r.ok ? 900 : 700); if (r.ok) say(voice(w));
  dock(`<p class="q c">${r.ok ? pick(['Đúng rồi!', 'Gọi đúng tên rồi!', 'Hiện hình rồi!']) : 'Chưa được, xem lại nhé'}</p>${card(w)}<div class="row"><button class="btn y" id="sp">Nghe câu</button><button class="btn pri" id="ok">Tiếp</button></div>`);
  click('#sp', () => say(w.s || w.w)); await press('#ok'); site(k);
}

/* ---------- đêm sinh tồn ---------- */
async function nightRun() {
  busy = true; focus = null; tap = null; title('Đêm sương'); look('full'); who = 'mam'; const max = 3 + (S.food >= 3) + (S.mood >= 3);
  let hp = max, left = NIGHT, q = 0, qMax = 1, streak = 0, good = 0, paused = true, dead = false, hit = 0, last = null; const back = [], wrong = new Set();
  scene = (f, t) => act(() => {
    put(bg('dem'), W / 2, H / 2 - TOP); const dawn = 1 - left / NIGHT; X.globalAlpha = dawn * .45; G.R('#ff9a8a', 0, -TOP, W, 158); X.globalAlpha = 1;
    const R0 = 26 + hp * 9 + f; X.globalAlpha = .16; G.E(C.ye, 120, 120, R0 + 16, R0 * .8 + 10); X.globalAlpha = .28; G.E(C.ye, 120, 120, R0, R0 * .8); X.globalAlpha = 1;
    put(item('lamp'), 146, 126, 1.2); shadow(112, 150, 16); put(me(hit > 0 ? 'cry' : hp < 2 ? 'worry' : 'idle', f), 108, 124); if (hit) hit--;
    const near = paused ? 0 : 1 - q / qMax; [[-1, 100], [1, 96], [-1, 58], [1, 54]].forEach(([s, y], i) => { X.globalAlpha = .93; put(fogSp((f + i) % 2), 120 + s * (112 - near * 58 + (i > 1 ? 8 : 0)), y + (calm ? 0 : Math.sin(t / 600 + i) * 3)); X.globalAlpha = 1; });
    for (let i = 0; i < max; i++) { G.R(C.k, 6 + i * 11, 160, 10, 11); G.R(i < hp ? C.ye : '#55467a', 7 + i * 11, 161, 8, 9); } G.R(C.k, 150, 161, 84, 9); G.R('#55467a', 151, 162, 82, 7); G.R(C.or, 151, 162, 82 * dawn, 7);
  });
  dock(`<p class="q">Sương mang theo những từ bạn hay quên. Trả lời đúng thì sương lùi. Sai hoặc quá giờ thì đèn yếu đi một nấc.</p><p class="sm">Đèn có ${max} nấc${max < 5 ? '. Mầm no bụng và vui thì đèn khoẻ hơn' : ''}. Đúng 5 câu liền được thêm một nấc. Trụ khoảng 3 phút là tới bình minh.</p><button class="btn y" id="ok">Thắp đèn</button><button class="btn" id="bk">Chưa, về bản đồ</button>`);
  if (!await new Promise(r => { click('#ok', () => r(1)); click('#bk', () => r(0)); })) return map(); tick(); look('night');
  let prev = performance.now(); const timer = setInterval(() => { const n = performance.now(), d = Math.min(.5, (n - prev) / 1000); prev = n; if (paused || document.hidden) return; left = Math.max(0, left - d); q -= d; if (q <= 0 && live) { q = 0; live(); } }, 100);
  while (hp > 0 && left > 0) {
    const pool = known().filter(w => w !== last); let w = back.length && back[0].at <= good + wrong.size ? back.shift().w : null;
    if (!w || w === last) { const bag = pool.flatMap(w => Array(1 + Math.ceil(rec(w).bad) * 2 + (faded(w) ? 3 : 0) + (lv(w) < 3 ? 2 : 0)).fill(w)); w = pick(bag); }
    last = w; const l = lv(w); qMax = q = l <= 1 ? 13 : l === 2 ? 15 : l === 3 ? 28 : 34; paused = false; const r = await ask(w, { timed: true }); paused = true; grade(w, r.ok, r.clean);
    if (r.ok) { good++; streak++; yay(); if (streak % 5 === 0 && hp < max) { hp++; toast('5 câu liền! Đèn sáng thêm'); } await wait(550); }
    else { hp--; streak = 0; hit = 12; wrong.add(w); back.push({ w, at: good + wrong.size + 2 }); boo(); await wait(500); dock(`<p class="q c">Sương lấn vào! Nhớ lại từ này nhé</p>${card(w)}<button class="btn pri" id="ok">Tiếp tục</button>`); say(voice(w)); await press('#ok'); }
  }
  clearInterval(timer); dead = hp <= 0;
  if (dead) await rescue([...wrong]); const gain = good + (dead ? 0 : 6); S.star += gain; if (!dead) S.best++; const was = S.day; S.day++; S.sun = S.per; S.food = Math.max(0, S.food - 2); S.mood = Math.max(0, S.mood - 1); save();
  title(dead ? 'Tìm thấy Mầm rồi' : 'Bình minh!'); look('full'); scene = (f, t) => act(() => { put(bg('viec'), W / 2, H / 2 - TOP); shadow(120, 153, 30); put(halo(me('happy', f)), 120, 104, 2); });
  dock(`<p class="q">${dead ? `Mầm đã theo bạn về nhà. Đêm ${was} coi như qua.` : `Bạn và Mầm đã trụ qua đêm ${was}.`} Đúng ${good} câu, nhặt được ${gain} giọt sao.</p><p class="sm">Tin sáng: ${esc(pick(STORY[S.lv].news))}</p>${wrong.size ? `<p class="sm">Từ nên xem lại:</p><div class="list">${[...wrong].map(row).join('')}</div>` : ''}<button class="btn pri" id="ok">Sang ngày ${S.day}</button>`); bindRows(); yay();
  await press('#ok'); map();
}
async function rescue(ws) {
  title('Mầm trốn mất rồi'); let need = 0; const list = mix([...ws, ...mix(known().filter(w => !ws.includes(w)))]).slice(0, 4);
  look('night'); scene = (f, t) => act(() => { put(bg('hon'), W / 2, H / 2 - TOP); for (let i = 0; i < 4; i++) { G.E(C.k, 48 + i * 34, 146, 6); G.E(i < need ? C.ye : '#55467a', 48 + i * 34, 146, 5); } put(shade(me('sad', f), '#7d6ba6'), 196, 112, .8); });
  dock('<p class="q">Đèn tắt, Mầm sợ quá chạy trốn. Không sao: gọi đúng 4 từ, không tính giờ, là nó nghe tiếng bạn mà về.</p><button class="btn pri" id="ok">Đi tìm Mầm</button>'); await press('#ok');
  while (list.length) { const w = list.shift(), r = await askMean(w); if (r.ok) { need++; yay(); await wait(600); } else { boo(); list.push(w); await wait(500); dock(card(w) + '<button class="btn pri" id="ok">Nhớ rồi</button>'); await press('#ok'); } }
}

/* ---------- sổ từ, nhà, cài đặt ---------- */
const row = w => `<button data-w="${w.id}"><span class="zh">${w.w}</span><span class="sm"><span class="pl">${esc(w.py)}</span><br>${esc(w.vi)}</span><span class="pips" aria-label="Bậc ${lv(w)} trên 4">${[1, 2, 3, 4].map(i => `<i class="${i <= lv(w) ? 'on' : ''}"></i>`).join('')}</span></button>`;
const bindRows = () => document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => say(voice(byW[b.dataset.w])));
function book(tab = 0) {
  tick(); const ks = known(), ls = [here().filter(w => lv(w)), ks.filter(w => faded(w) || rec(w).bad > 0).sort((a, b) => rec(b).bad - rec(a).bad), ks.sort((a, b) => lv(a) - lv(b))][tab];
  title('Sổ từ'); who = 'mam'; scene = f => act(() => { put(bg('viec'), W / 2, H / 2 - TOP); put(halo(me('happy', f)), 120, 104, 2); }); look('ask');
  dock(`<p class="q">Đã gọi tên ${ks.length}/${WORDS.length} từ, vững ${firm()} từ.</p><p class="sm">Bốn ô: nhận mặt, nghe, gõ, dùng trong câu. Chạm vào từ để nghe.</p><div class="row">${['Chặng này', 'Hay quên', 'Tất cả'].map((n, i) => `<button class="btn ${i === tab ? 'pri' : ''}" data-t="${i}">${n}</button>`).join('')}</div>${ls.length ? `<div class="list">${ls.slice(0, 200).map(row).join('')}</div>${ls.length > 200 ? `<label class="sm">Đang hiện 200 từ yếu nhất trong ${ls.length} từ.</label>` : ''}` : '<label class="sm">Chưa có từ nào ở mục này.</label>'}<div class="row"><button class="btn y" id="tl">Truyện</button><button class="btn" id="bk">Về bản đồ</button></div>`);
  click('#tl', () => { tick(); tales(); }); bindRows(); document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => book(+b.dataset.t)); click('#bk', map);
}
function shop() {
  title('Trang trí nhà'); dock(`<p class="q">Cháu thích món nào? Cháu đang có ${S.star} giọt sao.</p><div class="g2">${Object.entries(DECO).map(([k, d]) => { const own = S.deco.includes(k); return `<button class="btn deco" data-d="${k}" ${own || S.star < d.p ? 'disabled' : ''}><img alt="" src="${url(thumb(k))}"><br>${d.n}<br><small>${own ? 'đã có' : d.p + ' giọt sao'}</small></button>`; }).join('')}</div><button class="btn" id="bk">Xong</button>`);
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const k = b.dataset.d; S.star -= DECO[k].p; S.deco.push(k); S.mood = 5; save(); yay(); shop(); }); click('#bk', () => site('cam'));
}
function settings() {
  tick(); title('Cài đặt'); scene = f => act(() => { put(bg('cam'), W / 2, H / 2 - TOP); put(bong(f), 120, 112, 1.5); }); look('ask'); const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  dock(`<div class="row"><button class="btn" id="snd">Tiếng bíp: ${S.sound ? 'bật' : 'tắt'}</button><button class="btn" id="per">Mỗi ngày: ${S.per} lượt</button></div><label for="bak" class="sm">Mã sao lưu. Chép lại để giữ tiến độ, hoặc dán mã cũ vào rồi bấm Nạp.</label><textarea id="bak" spellcheck="false">${code}</textarea><div class="row"><button class="btn" id="cp">Chép mã</button><button class="btn" id="ld">Nạp mã</button></div><button class="btn no" id="rs">Chơi lại từ đầu</button><button class="btn pri" id="bk">Về bản đồ</button><label class="sm">Dữ liệu mở: danh sách HSK 3.0, CVDICT (Phong Phan), Langle zh-vi, CC-CEDICT và câu ví dụ hsk-sentences-audio (CC BY-SA 4.0), âm Hán Việt ph0ngp, tên biểu tượng Unicode CLDR.</label>`);
  click('#per', () => { const a = [10, 20, 40, 60], d = S.per - S.sun; S.per = a[(a.indexOf(S.per) + 1) % 4] || 20; S.sun = Math.max(0, S.per - d); save(); settings(); }); click('#snd', () => { S.sound = !S.sound; save(); settings(); }); click('#cp', async () => { try { await navigator.clipboard.writeText($('#bak').value); toast('Đã chép'); } catch (_) { $('#bak').select(); toast('Hãy chép đoạn đang chọn'); } });
  click('#ld', () => { try { const o = JSON.parse(decodeURIComponent(escape(atob($('#bak').value.trim())))); if (!valid(o)) throw 0; S = adopt(o); save(); toast('Đã nạp'); map(); } catch (_) { toast('Mã không đúng'); } });
  let sure = 0; click('#rs', e => { if (!sure++) { e.target.textContent = 'Bấm lần nữa để xoá hết'; return; } S = fresh(); save(); start(); }); click('#bk', map);
}
async function start() {
  hud(); if (S.intro) return map(); busy = true; title('Đảo Gọi Tên'); tap = null;
  look('full'); scene = (f, t) => act(() => { put(bg('dem'), W / 2, H / 2 - TOP); shadow(120, 150, 30); put(mam('idle', f, 0), 120, 106, 2); put(fogSp(f), 34, 60, 1.2); put(fogSp(1 - f), 208, 56, 1.2); });
  dock(`<p class="q">Đêm qua sương mù tràn lên đảo và nuốt mất tên của mọi thứ. Cái gì không còn tên thì chỉ còn là một cái bóng.</p><p>Cục tím này là <b>Mầm</b>. Nó đói, nó sợ tối, và nó chỉ hiểu tiếng Trung.</p><p class="sm">Trên đảo có ${WORDS.length.toLocaleString('vi')} từ, từ HSK 1 đến 9. Ban ngày bạn có ${S.per} lượt nắng để gọi lại tên cho đồ vật, hành động, cảm giác. Ban đêm thì giữ đèn. Gặp từ lạ cứ bấm “Chưa biết, chỉ tôi”.</p><button class="btn pri" id="ok">Chọn cấp HSK</button>`);
  await press('#ok'); S.intro = true; busy = false; save(); road();
}
/* khung pixel cho nút và hộp thoại */
Object.entries({ cream: ['#fffaf0', '#ffffff', '#f0dcd2'], pink: ['#ffb3c4', '#ffd9e0', '#e8839f'], lav: ['#cdb9f7', '#e8defd', '#a088d8'], but: ['#ffe08a', '#fff3c4', '#eab353'], mint: ['#a8e8bd', '#d6f8dd', '#6cc291'], night: ['#6552a3', '#8f7cc9', '#46377c'], bad: ['#ff9d9d', '#ffc9c4', '#dd6b78'] }).forEach(([k, c]) => document.documentElement.style.setProperty('--f-' + k, frameImg(...c)));
if ('speechSynthesis' in window) speechSynthesis.getVoices();
load(); requestAnimationFrame(frame);
const boot = d => { if (d && valid(d)) S = adopt(d); start(); };
const hot = window.claude && window.claude.hot; if (hot) { hot.snapshot && hot.snapshot(() => S); hot.ready ? hot.ready(boot) : boot(hot.data); } else boot();
