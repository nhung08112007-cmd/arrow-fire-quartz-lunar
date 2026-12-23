'use strict';
/* ===== Đảo Gọi Tên – máy game =====
   Mỗi từ có bậc lv: 0 chưa gặp · 1 nhận mặt · 2 nghe · 3 gõ pinyin + chọn chữ · 4 dùng trong câu.
   due: thời điểm nên ôn lại; quá hạn thì từ phai màu trên đảo. */
const $ = s => document.querySelector(s), HOUR = 36e5, DAY = 24 * HOUR, SUN = 10;
let NIGHT = 180;   // độ dài một đêm (giây)
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = rnd(i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* bỏ dấu thanh: xiāngjiāo → xiangjiao, nǚ → nv */
const plain = p => p.toLowerCase().normalize('NFD').replace(/u[\u0300-\u036f]*\u0308[\u0300-\u036f]*/g, 'v').replace(/[^a-z]/g, '');
const dict = DICT.map(d => { const i = d.indexOf(' '); return { w: d.slice(0, i), k: plain(d.slice(i)) }; });
const byW = Object.fromEntries(WORDS.map(w => [w.w, w]));

/* ---------- lưu ---------- */
const KEY = 'dao-goi-ten-v1', fresh = () => ({ v: 1, day: 1, sun: SUN, star: 0, food: 3, mood: 3, words: {}, deco: [], use: { viet: 0, nghe: 0, cau: 0 }, sound: true, intro: false, best: 0 });
let S = fresh();
const valid = o => o && o.v === 1 && o.words && typeof o.words === 'object' && Array.isArray(o.deco);
function adopt(o) {
  const f = fresh(), num = (k, a, b) => { const n = Number(o[k]); f[k] = Number.isFinite(n) ? Math.min(b, Math.max(a, Math.floor(n))) : f[k]; };
  num('day', 1, 1e5); num('sun', 0, SUN); num('star', 0, 1e6); num('food', 0, 5); num('mood', 0, 5); num('best', 0, 1e5);
  for (const w in o.words) if (byW[w]) { const r = o.words[w]; f.words[w] = { lv: Math.min(4, Math.max(0, r.lv | 0)), due: +r.due || 0, iv: +r.iv || 1, bad: r.bad | 0 }; }
  f.deco = o.deco.filter(d => Object.hasOwn(DECO, d)); for (const k in f.use) f.use[k] = +(o.use || {})[k] || 0; f.sound = o.sound !== false; f.intro = !!o.intro; return f;
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) { } hud(); };
const load = () => { try { const o = JSON.parse(localStorage.getItem(KEY)); if (valid(o)) S = adopt(o); } catch (_) { } };
const rec = w => S.words[w.w] || { lv: 0, due: 0, iv: 1, bad: 0 };
const lv = w => rec(w).lv, faded = w => lv(w) >= 2 && Date.now() > rec(w).due;
const known = () => WORDS.filter(w => lv(w) > 0), firm = () => WORDS.filter(w => lv(w) >= 3).length;
function grade(w, ok, clean = true) {
  const r = S.words[w.w] = rec(w), now = Date.now(), late = now >= r.due;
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
const cv = $('#cv'), out = cv.getContext('2d'), low = mkc(W, H), X = low.getContext('2d'), G = pen(X); out.imageSmoothingEnabled = false;
let scene = () => { }, tap = null, T0 = 0;
function frame(t) { requestAnimationFrame(frame); if (t - T0 < 90) return; T0 = t; const f = calm ? 0 : Math.floor(t / 380) % 2; X.clearRect(0, 0, W, H); scene(f, t); out.drawImage(low, 0, 0, cv.width, cv.height); }
cv.onclick = e => { const r = cv.getBoundingClientRect(); tap && tap((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H); };
const put = (c, x, y, s = 1) => { X.imageSmoothingEnabled = false; X.drawImage(c, Math.round(x - c.width * s / 2), Math.round(y - c.height * s / 2), c.width * s, c.height * s); };
const shadow = (x, y, r) => { X.globalAlpha = .25; G.E(C.k, x, y, r, 3); X.globalAlpha = 1; };
const zhText = (t, x, y, size, col) => { X.font = `700 ${size}px "Noto Sans SC","PingFang SC",sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = col; X.fillText(t, x, y); };
const title = t => { $('#title').textContent = t; };
const ic = c => `<img alt="" src="${url(c)}">`;
function hud() { $('#hud').innerHTML = `<span class="day">Ngày ${S.day}</span><span class="s" title="Lượt ban ngày">${ic(item('sun'))}<span aria-label="Còn ${S.sun} lượt nắng">${S.sun}</span></span><span class="s" title="Bụng">${ic(item('apple'))}<span aria-label="Bụng no ${S.food} trên 5">${S.food}</span></span><span class="s" title="Tâm trạng">${ic(item('heart'))}<span aria-label="Tâm trạng ${S.mood} trên 5">${S.mood}</span></span><span class="s" title="Giọt sao">${ic(item('star'))}<span aria-label="${S.star} giọt sao">${S.star}</span></span><nav><button id="hBook" aria-label="Sổ từ">Sổ</button><button id="hSet" aria-label="Cài đặt">Cài</button></nav>`; $('#hBook').onclick = () => busy ? toast('Xong câu này đã nhé') : book(); $('#hSet').onclick = () => busy ? toast('Xong câu này đã nhé') : settings(); }
function toast(t) { const d = document.createElement('div'); d.textContent = t; $('#toast').append(d); setTimeout(() => d.remove(), 2600); }
const dock = h => { $('#dock').innerHTML = h; $('#dock').scrollTop = 0; };
const click = (s, f) => { const b = $(s); if (b) b.onclick = f; };
const press = s => new Promise(r => click(s, () => { tick(); r(); }));
let busy = false, keyFn = null, live = null;
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'TEXTAREA') return; const m = /^Key([A-Z])$/.exec(e.code); if (keyFn && (m || e.code === 'Backspace')) { e.preventDefault(); keyFn(m ? m[1].toLowerCase() : '<'); } else if (/^Digit[1-4]$/.test(e.code)) { const b = document.querySelectorAll('[data-n]')[e.code[5] - 1]; b && b.click(); } });

/* ---------- 4 kiểu câu hỏi. Trả về {ok, clean} ---------- */
const same = (w, n) => mix(WORDS.filter(x => x !== w && x.kind === w.kind && x.vi !== w.vi)).slice(0, n);
const gapSent = (w, fill = '') => esc(w.s).replace(w.w, `<span class="gap">${fill || '？'}</span>`);
/* gợi hình cho câu hỏi tuỳ loại từ */
function clue(w) {
  if (w.kind === 'cau') return `<p class="q">Mảnh ván nào còn thiếu?</p><p class="sent zh">${gapSent(w)}</p><p class="sm">${esc(w.t)}</p>`;
  if (w.kind === 'hon') return `<p class="q">${esc(w.sit)}</p><p class="sm">Hồn chữ này nghĩa là <b>${esc(w.vi)}</b>.</p>`;
  if (w.kind === 'cam') return `<p class="q">${esc(w.sit)}</p><p class="sm">Mầm đang <b>${esc(w.vi)}</b>. Nói bằng tiếng Trung thế nào?</p>`;
  if (w.kind === 'viec') return `<p class="q">Ra lệnh cho Mầm: <b>${esc(w.vi)}</b></p>`;
  return `<p class="q">Bóng này là gì? <b>${esc(w.vi)}</b></p>`;
}
function choose(html, opts, right, zh) {
  return new Promise(done => {
    dock(html + `<div class="g2">${opts.map((o, i) => `<button class="btn ${zh ? 'zh' : ''}" data-n="${i}">${zh ? `<span class="zh">${esc(o)}</span>` : esc(o)}</button>`).join('')}</div>`);
    const bs = [...document.querySelectorAll('[data-n]')];
    const end = i => { live = null; bs.forEach((b, j) => { b.disabled = true; if (opts[j] === right) b.classList.add('ok'); else if (i === j) b.classList.add('no'); }); done({ ok: opts[i] === right, clean: true }); };
    bs.forEach((b, i) => b.onclick = () => end(i)); live = () => end(-1);
  });
}
function askMean(w) { say(w.w); return choose(`<p class="q">Chữ này nghĩa là gì?</p><p class="big zh">${w.w}</p>`, mix([w, ...same(w, 3)]).map(x => x.vi), w.vi); }
function askHear(w) {
  const p = choose(`<p class="q">Nghe rồi chọn chữ đúng</p><div class="row"><button class="btn y" id="again">Nghe lại</button><button class="btn" id="mute">Không nghe được</button></div><p class="py" id="hp"></p>`, mix([w, ...same(w, 3)]).map(x => x.w), w.w, true);
  say(w.w); click('#again', () => say(w.w, .6)); click('#mute', () => { $('#hp').textContent = w.py; }); return p;
}
/* bàn phím pinyin: gõ đủ âm (không cần dấu) thì hiện các chữ để chọn */
function rivals(w) {
  const k = plain(w.py), hit = dict.filter(d => d.k === k && d.w !== w.w), cs = [...w.w], n = w.w.length, near = dict.filter(d => d.w !== w.w && d.w.length === n && !hit.includes(d));
  const share = n > 1 ? mix(near.filter(d => cs.some(c => d.w.includes(c)))) : mix(near.filter(d => d.k[0] === k[0]));
  return mix([w.w, ...[...mix(hit), ...share, ...mix(near)].slice(0, 3).map(d => d.w)]);
}
function askType(w, { html = clue(w), first = false, timed = false } = {}) {
  return new Promise(done => {
    let s = '', hints = 0, miss = 0; const k = plain(w.py), opts = rivals(w);
    dock(`${html}<div id="ime"><b></b></div><div id="cand" class="zh"></div><div class="keys">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r, i) => `<div>${[...r].map(c => `<button data-k="${c}">${c}</button>`).join('')}${i > 1 ? '<button class="w" data-k="<" aria-label="Xoá">xoá</button>' : ''}</div>`).join('')}</div><div class="row">${first ? '<button class="btn pri" id="teach">Chưa biết, chỉ tôi</button>' : '<button class="btn" id="hint">Gợi ý</button><button class="btn" id="giveup">Chịu</button>'}</div>`);
    const end = r => { keyFn = null; live = null; document.querySelectorAll('#dock button').forEach(b => b.disabled = true); done(r); };
    const show = () => {
      $('#ime b').textContent = s; const c = $('#cand'), hit = s === k ? opts : dict.filter(d => d.k === s).slice(0, 4).map(d => d.w);
      c.innerHTML = hit.length ? hit.map((o, i) => `<button data-n="${i}">${o}</button>`).join('') : `<span class="sm" style="font-family:Nunito">${s ? 'Gõ tiếp cho đủ âm…' : 'Gõ pinyin, không cần dấu thanh (ü gõ v)'}</span>`;
      c.querySelectorAll('button').forEach(b => b.onclick = () => { if (b.textContent === w.w) { b.classList.add('ok'); end({ ok: true, clean: !hints && !miss }); } else { b.classList.add('no'); b.disabled = true; boo(); if (timed || ++miss > 1) end({ ok: false }); else toast('Chưa đúng, thử lại một lần nữa'); } });
    };
    keyFn = c => { if (c === '<') s = s.slice(0, -1); else if (s.length < 16) s += c; show(); };
    document.querySelectorAll('[data-k]').forEach(b => b.onclick = () => keyFn(b.dataset.k)); show();
    click('#hint', () => { hints++; if (hints === 1) toast('Hán Việt: ' + (w.hv || '…')); else { s = k.slice(0, Math.min(k.length, (hints - 1) * 2)); show(); } });
    click('#giveup', () => end({ ok: false })); click('#teach', () => end({ ok: false, teach: true })); live = () => end({ ok: false });
  });
}
const askSent = (w, o) => askType(w, { ...o, html: `<p class="q">Điền từ còn thiếu</p><p class="sent zh">${gapSent(w)}</p><p class="sm">${esc(w.t)}</p>` });
async function ask(w, o = {}) {
  const l = lv(w), u = S.use; let r;
  if (l <= 1) r = await askMean(w); else if (l === 2) { r = await askHear(w); if (r.ok) u.nghe++; }
  else if (l === 3 || rnd(2)) { r = await askType(w, o); if (r.ok) u[w.kind === 'cau' ? 'cau' : 'viet']++; } else { r = await askSent(w, o); if (r.ok) u.cau++; }
  return r;
}
const card = w => `<p class="big zh">${w.w}</p><p class="py">${esc(w.py)}</p><p class="c"><b>${esc(w.vi)}</b> · Hán Việt: ${esc(w.hv)} · HSK ${w.hsk}</p><p class="tip">${esc(w.tip)}</p><p class="sent zh">${esc(w.s)}</p><p class="sm">${esc(w.t)}</p>`;

/* ---------- 5 địa điểm ---------- */
const SITE = {
  do: { n: 'Bãi Bóng Xám', d: 'đồ vật', at: [38, 126] }, viec: { n: 'Đồi Ra Lệnh', d: 'động từ', at: [92, 62] }, cam: { n: 'Nhà cô Bông', d: 'cảm giác', at: [128, 112] },
  cau: { n: 'Cầu Gãy', d: 'từ nối', at: [156, 72] }, hon: { n: 'Hang Hồn Chữ', d: 'từ trừu tượng', at: [206, 40] }
};
const SPOT = { sun: [40, 24], moon: [204, 22], boat: [128, 84], lamp: [26, 122], umbrella: [36, 154], shoe: [206, 156], gift: [204, 126], fish: [70, 98], apple: [74, 137], banana: [102, 134], melon: [134, 137], cake: [165, 136], candy: [92, 160], ice: [146, 160] };
const seenC = (c, w) => lv(w) && !faded(w) ? c : once('sil' + (faded(w) ? 'f' : 'n') + w.w + (c._k || ''), () => shade(c, faded(w) ? '#9d97ab' : '#574a68'));
/* focus: {w, shown} — từ đang hỏi được phóng to giữa cảnh */
let focus = null, hop = 0;
function drawSite(k, f, t) {
  put(bg(k), W / 2, H / 2); const w = focus && focus.w, on = focus && focus.shown;
  if (k === 'do') {
    WORDS.filter(x => x.kind === 'do').forEach(x => { const [a, b] = SPOT[x.art]; put(seenC(item(x.art), x), a, b); });
    if (w) { X.globalAlpha = .62; G.R(C.k, 0, 0, W, H); X.globalAlpha = 1; if (on) for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + (calm ? 0 : t / 1500); G.L(C.ye, 120 + Math.cos(a) * 54, 88 + Math.sin(a) * 54, 120 + Math.cos(a) * 72, 88 + Math.sin(a) * 72, 3); } else G.E('#d9cff2', 120, 88, 52); put(on ? item(w.art) : shade(item(w.art), '#574a68'), 120, 88, 3); }
    else put(me('idle', f), 120, 112, .5);
  } else if (k === 'viec') {
    shadow(120, 153, 30); const p = w ? mam(w.art, f, stageNo(), acc()) : me('idle', f); put(w && !on ? shade(p, '#574a68') : p, 120, 104, 2);
  } else if (k === 'cam') {
    ['rem', 'ke', 'den', 'tham', 'cay', 'giuong'].forEach(d => S.deco.includes(d) && X.drawImage(deco(d), 0, 0)); put(bong(t % 3200 < 160 ? 1 : 0), 62, 120, 1.25); shadow(136, 154, 24); put(w ? mam(w.art, f, stageNo(), acc()) : me('idle', f), 136, 116, 1.5);
  } else if (k === 'cau') {
    G.R(C.bn, 66, 112, 4, 30); G.R(C.bn, 170, 112, 4, 30); const plank = (x, wd, y = 116) => { G.R(C.k, x - 1, y - 1, wd + 2, 12); G.R(C.br, x, y, wd, 10); G.R('#c98a52', x, y, wd, 2); };
    plank(56, 34); plank(150, 34); if (w && on) { plank(91, 58); zhText(w.w, 120, 121, 9, C.w); } else { X.globalAlpha = .4; plank(94, 52, 150); X.globalAlpha = 1; }
    const go = on ? Math.min(1, (t - focus.t) / 1400) : 0; put(coc(f), 40 + go * 160, 98 - (on && go < 1 ? f * 4 : 0)); put(me(on ? 'happy' : 'idle', f), 206, 92);
  } else {
    const all = WORDS.filter(x => x.kind === 'hon'); if (!w) all.forEach((x, i) => { const gx = 46 + (i % 3) * 74, gy = 54 + (i / 3 | 0) * 56 + (calm ? 0 : Math.sin(t / 500 + i) * 3); put(seenC(ghost(x.art), x), gx, gy); if (lv(x) && !faded(x)) zhText(x.w, gx, gy + 5, 8, C.k); });
    else { const y = 84 + (calm ? 0 : Math.sin(t / 450) * 4); put(on ? ghost(w.art) : shade(ghost(w.art), '#7d6ba6'), 120, y, 2.5); if (on) zhText(w.w, 120, y + 11, 19, C.k); else zhText('?', 120, y + 8, 24, C.w); }
  }
}
function pulse(x, y, f) { G.E(C.k, x, y + f, 8, 8); G.E(C.ye, x, y + f, 7, 7); G.R(C.k, x - 1, y - 4 + f, 2, 5); G.R(C.k, x - 1, y + 3 + f, 2, 2); }
function map() {
  busy = false; focus = null; title('Đảo Gọi Tên'); hud(); const night = known().length >= 4;
  scene = f => { put(bg('map'), W / 2, H / 2); Object.entries(SITE).forEach(([k, s]) => { const ws = WORDS.filter(w => w.kind === k), n = ws.filter(w => !lv(w) || faded(w)).length; if (n) pulse(s.at[0], s.at[1] - 6, f); }); put(me('idle', f), 78, 100, .75); };
  tap = (x, y) => { const k = Object.keys(SITE).find(k => Math.hypot(SITE[k].at[0] - x, SITE[k].at[1] - y) < 22); if (k) site(k); };
  const pet = S.food < 2 ? 'Mầm đói meo. Bãi Bóng Xám có đồ ăn đấy.' : S.mood < 2 ? 'Mầm hơi chán. Lên đồi chơi với nó đi.' : S.sun ? 'Sương đã nuốt hết tên gọi. Hôm nay mình đi gọi lại tên cho thứ gì?' : 'Nắng tắt rồi. Thắp đèn, chuẩn bị qua đêm thôi!';
  dock(`<p class="q">${pet}</p><div class="g2">${Object.entries(SITE).map(([k, s]) => { const ws = WORDS.filter(w => w.kind === k), n = ws.filter(w => lv(w)).length, fd = ws.filter(faded).length; return `<button class="btn site" data-s="${k}"><span>${s.n}</span><small>${s.d} · ${n}/${ws.length}${fd ? ` · ${fd} phai màu` : ''}</small><span class="bar"><i style="width:${n / ws.length * 100}%"></i></span></button>`; }).join('')}<button class="btn night" id="go" ${night ? '' : 'disabled'}>${night ? 'Vào đêm' : 'Vào đêm (cần 4 từ)'}</button></div>`);
  document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { tick(); site(b.dataset.s); }); click('#go', nightRun);
}
const nextOf = k => { const ws = WORDS.filter(w => w.kind === k), f = ws.filter(faded); if (f.length) return pick(f); const n = ws.filter(w => !lv(w)), young = ws.filter(w => lv(w) && lv(w) < 3); if (young.length > 3 || (young.length && !n.length)) return pick(young); return n[0] || ws.slice().sort((a, b) => rec(a).due - rec(b).due)[0]; };
function site(k) {
  busy = false; focus = null; title(SITE[k].n); scene = (f, t) => drawSite(k, f, t);
  tap = k === 'do' ? (x, y) => { const w = WORDS.filter(w => w.kind === 'do').map(w => [w, Math.hypot(SPOT[w.art][0] - x, SPOT[w.art][1] - y)]).sort((a, b) => a[1] - b[1])[0]; if (w[1] < 18) meet(w[0], k); } : k === 'hon' ? (x, y) => { const i = Math.round((x - 46) / 74) + 3 * Math.round((y - 54) / 56), w = WORDS.filter(w => w.kind === 'hon')[i]; if (w) meet(w, k); } : null;
  const line = { do: 'Chạm vào một cái bóng, hoặc để Mầm chọn giúp.', viec: 'Nói đúng từ thì Mầm làm theo.', cam: 'Cô Bông: “Nhìn xem Mầm đang thấy thế nào?”', cau: 'Chú Cộc: “Cầu thiếu mất ván chữ rồi, giúp chú với!”', hon: 'Những thứ không có hình thì trú ở đây. Gọi đúng tên, chúng sẽ hiện ra.' }[k];
  dock(`<p class="q">${line}</p><button class="btn pri" id="nx" ${S.sun ? '' : 'disabled'}>${S.sun ? 'Gọi tên tiếp' : 'Hết nắng rồi, về thắp đèn thôi'}</button>${k === 'cam' ? '<button class="btn y" id="shop">Trang trí nhà</button>' : ''}<button class="btn" id="bk">Về bản đồ</button>`);
  click('#nx', () => { tick(); meet(nextOf(k), k); }); click('#bk', () => { tick(); map(); }); click('#shop', shop);
}
async function meet(w, k) {
  if (busy) return; if (!S.sun) return toast('Hết nắng rồi, vào đêm thôi'); busy = true; tap = null;
  focus = { w, shown: false }; const isNew = !lv(w); let r;
  const reveal = () => { focus.shown = true; focus.t = performance.now(); };
  if (isNew) {
    r = await askType(w, { first: true });
    if (r.ok) { S.words[w.w] = { ...rec(w), lv: 2 }; grade(w, true); S.use[w.kind === 'cau' ? 'cau' : 'viet']++; reveal(); yay(); toast('Đoán trúng luôn! Lên thẳng bậc 3'); }
    else { say(w.w); dock(card(w) + '<div class="row"><button class="btn y" id="sp">Nghe</button><button class="btn pri" id="ok">Nhớ rồi, thử xem</button></div>'); click('#sp', () => say(w.w)); await press('#ok'); r = await askMean(w); if (r.ok) { grade(w, true); reveal(); yay(); } else { S.words[w.w] = { lv: 1, due: Date.now(), iv: 1, bad: 1 }; boo(); } }
  } else { r = await ask(w); grade(w, r.ok, r.clean); if (r.ok) { reveal(); yay(); } else boo(); }
  S.sun--; if (r.ok) { S.star++; if ((k === 'do' && /^(apple|banana|melon|cake|candy|ice|fish)$/.test(w.art))) S.food = Math.min(5, S.food + 1); else S.mood = Math.min(5, S.mood + .5); if (S.mood % 1 && k !== 'do') S.mood = Math.min(5, Math.ceil(S.mood)); }
  save(); await wait(r.ok ? 900 : 700); if (r.ok) say(w.w);
  dock(`<p class="q c">${r.ok ? pick(['Đúng rồi!', 'Gọi đúng tên rồi!', 'Hiện hình rồi!']) : 'Chưa được, xem lại nhé'}</p>${card(w)}<div class="row"><button class="btn y" id="sp">Nghe câu</button><button class="btn pri" id="ok">Tiếp</button></div>`);
  click('#sp', () => say(w.s)); await press('#ok'); site(k);
}

/* ---------- đêm sinh tồn ---------- */
async function nightRun() {
  busy = true; focus = null; tap = null; title('Đêm sương'); const max = 3 + (S.food >= 3) + (S.mood >= 3);
  let hp = max, left = NIGHT, q = 0, qMax = 1, streak = 0, good = 0, paused = true, dead = false, hit = 0, last = null; const back = [], wrong = new Set();
  scene = (f, t) => {
    put(bg('dem'), W / 2, H / 2); const dawn = 1 - left / NIGHT; X.globalAlpha = dawn * .45; G.R('#ff9a8a', 0, 40, W, 78); X.globalAlpha = 1;
    const R0 = 26 + hp * 9 + f; X.globalAlpha = .16; G.E(C.ye, 120, 120, R0 + 16, R0 * .8 + 10); X.globalAlpha = .28; G.E(C.ye, 120, 120, R0, R0 * .8); X.globalAlpha = 1;
    put(item('lamp'), 146, 126, 1.2); shadow(112, 150, 16); put(me(hit > 0 ? 'cry' : hp < 2 ? 'worry' : 'idle', f), 108, 124); if (hit) hit--;
    const near = paused ? 0 : 1 - q / qMax; [[-1, 100], [1, 96], [-1, 58], [1, 54]].forEach(([s, y], i) => { X.globalAlpha = .93; put(fogSp((f + i) % 2), 120 + s * (112 - near * 58 + (i > 1 ? 8 : 0)), y + (calm ? 0 : Math.sin(t / 600 + i) * 3)); X.globalAlpha = 1; });
    for (let i = 0; i < max; i++) { G.R(C.k, 6 + i * 11, 160, 10, 11); G.R(i < hp ? C.ye : '#55467a', 7 + i * 11, 161, 8, 9); } G.R(C.k, 150, 161, 84, 9); G.R('#55467a', 151, 162, 82, 7); G.R(C.or, 151, 162, 82 * dawn, 7);
  };
  dock(`<p class="q">Sương mang theo những từ bạn hay quên. Trả lời đúng thì sương lùi. Sai hoặc quá giờ thì đèn yếu đi một nấc.</p><p class="sm">Đèn có ${max} nấc${max < 5 ? '. Mầm no bụng và vui thì đèn khoẻ hơn' : ''}. Đúng 5 câu liền được thêm một nấc. Trụ khoảng 3 phút là tới bình minh.</p><button class="btn y" id="ok">Thắp đèn</button><button class="btn" id="bk">Chưa, về bản đồ</button>`);
  if (!await new Promise(r => { click('#ok', () => r(1)); click('#bk', () => r(0)); })) return map(); tick();
  let prev = performance.now(); const timer = setInterval(() => { const n = performance.now(), d = Math.min(.5, (n - prev) / 1000); prev = n; if (paused || document.hidden) return; left = Math.max(0, left - d); q -= d; if (q <= 0 && live) { q = 0; live(); } }, 100);
  while (hp > 0 && left > 0) {
    const pool = known().filter(w => w !== last); let w = back.length && back[0].at <= good + wrong.size ? back.shift().w : null;
    if (!w || w === last) { const bag = pool.flatMap(w => Array(1 + Math.ceil(rec(w).bad) * 2 + (faded(w) ? 3 : 0) + (lv(w) < 3 ? 2 : 0)).fill(w)); w = pick(bag); }
    last = w; const l = lv(w); qMax = q = l <= 1 ? 13 : l === 2 ? 15 : l === 3 ? 28 : 34; paused = false; const r = await ask(w, { timed: true }); paused = true; grade(w, r.ok, r.clean);
    if (r.ok) { good++; streak++; yay(); if (streak % 5 === 0 && hp < max) { hp++; toast('5 câu liền! Đèn sáng thêm'); } await wait(550); }
    else { hp--; streak = 0; hit = 12; wrong.add(w); back.push({ w, at: good + wrong.size + 2 }); boo(); await wait(500); dock(`<p class="q c">Sương lấn vào! Nhớ lại từ này nhé</p>${card(w)}<button class="btn pri" id="ok">Tiếp tục</button>`); say(w.w); await press('#ok'); }
  }
  clearInterval(timer); dead = hp <= 0;
  if (dead) await rescue([...wrong]); const gain = good + (dead ? 0 : 6); S.star += gain; if (!dead) S.best++; const was = S.day; S.day++; S.sun = SUN; S.food = Math.max(0, S.food - 2); S.mood = Math.max(0, S.mood - 1); save();
  title(dead ? 'Tìm thấy Mầm rồi' : 'Bình minh!'); scene = (f, t) => { put(bg('viec'), W / 2, H / 2); shadow(120, 153, 30); put(me('happy', f), 120, 104, 2); };
  dock(`<p class="q">${dead ? `Mầm đã theo bạn về nhà. Đêm ${was} coi như qua.` : `Bạn và Mầm đã trụ qua đêm ${was}.`} Đúng ${good} câu, nhặt được ${gain} giọt sao.</p>${wrong.size ? `<p class="sm">Từ nên xem lại:</p><div class="list">${[...wrong].map(row).join('')}</div>` : ''}<button class="btn pri" id="ok">Sang ngày ${S.day}</button>`); bindRows(); yay();
  await press('#ok'); map();
}
async function rescue(ws) {
  title('Mầm trốn mất rồi'); let need = 0; const list = mix([...ws, ...mix(known().filter(w => !ws.includes(w)))]).slice(0, 4);
  scene = (f, t) => { put(bg('hon'), W / 2, H / 2); for (let i = 0; i < 4; i++) { G.E(C.k, 48 + i * 34, 146, 6); G.E(i < need ? C.ye : '#55467a', 48 + i * 34, 146, 5); } put(shade(me('sad', f), '#7d6ba6'), 196, 112, .8); };
  dock('<p class="q">Đèn tắt, Mầm sợ quá chạy trốn. Không sao: gọi đúng 4 từ, không tính giờ, là nó nghe tiếng bạn mà về.</p><button class="btn pri" id="ok">Đi tìm Mầm</button>'); await press('#ok');
  while (list.length) { const w = list.shift(), r = await askMean(w); if (r.ok) { need++; yay(); await wait(600); } else { boo(); list.push(w); await wait(500); dock(card(w) + '<button class="btn pri" id="ok">Nhớ rồi</button>'); await press('#ok'); } }
}

/* ---------- sổ từ, nhà, cài đặt ---------- */
const row = w => `<button data-w="${w.w}"><span class="zh">${w.w}</span><span class="sm">${esc(w.py)}<br>${esc(w.vi)}</span><span class="pips" aria-label="Bậc ${lv(w)} trên 4">${[1, 2, 3, 4].map(i => `<i class="${i <= lv(w) ? 'on' : ''}"></i>`).join('')}</span></button>`;
const bindRows = () => document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => say(b.dataset.w));
function book() { tick(); const ks = known(); title('Sổ từ'); dock(`<p class="q">Đã gọi tên ${ks.length}/${WORDS.length} từ, vững ${firm()} từ.</p>${ks.length ? `<p class="sm">Bốn ô: nhận mặt, nghe, gõ, dùng trong câu. Chạm vào từ để nghe.</p><div class="list">${ks.sort((a, b) => lv(a) - lv(b)).map(row).join('')}</div>` : '<p class="sm">Sổ còn trống. Ra bãi gọi tên vài thứ đi!</p>'}<button class="btn" id="bk">Về bản đồ</button>`); bindRows(); click('#bk', map); }
function shop() {
  title('Trang trí nhà'); dock(`<p class="q">Cô Bông: “Cháu thích món nào?” Bạn có ${S.star} giọt sao.</p><div class="g2">${Object.entries(DECO).map(([k, d]) => { const own = S.deco.includes(k); return `<button class="btn" data-d="${k}" ${own || S.star < d.p ? 'disabled' : ''}>${d.n}<br><small>${own ? 'đã có' : d.p + ' giọt sao'}</small></button>`; }).join('')}</div><button class="btn" id="bk">Xong</button>`);
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const k = b.dataset.d; S.star -= DECO[k].p; S.deco.push(k); S.mood = 5; save(); yay(); shop(); }); click('#bk', () => site('cam'));
}
function settings() {
  tick(); title('Cài đặt'); const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  dock(`<button class="btn" id="snd">Tiếng bíp: ${S.sound ? 'bật' : 'tắt'}</button><label for="bak" class="sm">Mã sao lưu. Chép lại để giữ tiến độ, hoặc dán mã cũ vào rồi bấm Nạp.</label><textarea id="bak" spellcheck="false">${code}</textarea><div class="row"><button class="btn" id="cp">Chép mã</button><button class="btn" id="ld">Nạp mã</button></div><button class="btn no" id="rs">Chơi lại từ đầu</button><button class="btn pri" id="bk">Về bản đồ</button>`);
  click('#snd', () => { S.sound = !S.sound; save(); settings(); }); click('#cp', async () => { try { await navigator.clipboard.writeText($('#bak').value); toast('Đã chép'); } catch (_) { $('#bak').select(); toast('Hãy chép đoạn đang chọn'); } });
  click('#ld', () => { try { const o = JSON.parse(decodeURIComponent(escape(atob($('#bak').value.trim())))); if (!valid(o)) throw 0; S = adopt(o); save(); toast('Đã nạp'); map(); } catch (_) { toast('Mã không đúng'); } });
  let sure = 0; click('#rs', e => { if (!sure++) { e.target.textContent = 'Bấm lần nữa để xoá hết'; return; } S = fresh(); save(); start(); }); click('#bk', map);
}
async function start() {
  hud(); if (S.intro) return map(); busy = true; title('Đảo Gọi Tên'); tap = null;
  scene = (f, t) => { put(bg('dem'), W / 2, H / 2); shadow(120, 150, 30); put(mam('idle', f, 0), 120, 106, 2); put(fogSp(f), 34, 60, 1.2); put(fogSp(1 - f), 208, 56, 1.2); };
  dock('<p class="q">Đêm qua sương mù tràn lên đảo và nuốt mất tên của mọi thứ. Cái gì không còn tên thì chỉ còn là một cái bóng.</p><p>Cục tím này là <b>Mầm</b>. Nó đói, nó sợ tối, và nó chỉ hiểu tiếng Trung.</p><p class="sm">Ban ngày bạn có 10 lượt nắng để gọi lại tên cho đồ vật, hành động, cảm giác. Ban đêm thì giữ đèn. Gặp từ lạ cứ bấm “Chưa biết, chỉ tôi”.</p><button class="btn pri" id="ok">Bắt đầu</button>');
  await press('#ok'); S.intro = true; save(); map();
}
/* viền ren của khung thoại */
{ const c = mkc(36, 36), g = pen(c.getContext('2d')); g.R('#6b4aa8', 0, 0, 36, 36); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== 1 || j !== 1) { g.E('#58c48a', i * 12 + 4, j * 12 + 5, 3, 2); g.E('#a5e887', i * 12 + 8, j * 12 + 7, 2, 1); g.R('#ffd34d', i * 12 + 5, j * 12 + 5, 2, 2); } g.R('#fffaf0', 12, 12, 12, 12); $('#dock').style.borderImageSource = `url(${c.toDataURL()})`; }
if ('speechSynthesis' in window) speechSynthesis.getVoices();
load(); requestAnimationFrame(frame);
const boot = d => { if (d && valid(d)) S = adopt(d); start(); };
const hot = window.claude && window.claude.hot; if (hot) { hot.snapshot && hot.snapshot(() => S); hot.ready ? hot.ready(boot) : boot(hot.data); } else boot();
