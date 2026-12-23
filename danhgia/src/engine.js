/* ================== ENGINE ================== */
const $ = (s, r = document) => r.querySelector(s);
/* CLK: đồng hồ cử động, vẫn chạy khi phim dừng chờ giọng đọc. PORT: bố cục dọc cho điện thoại. */
let CLK = 0, PORT = false;
const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEY = 'dggd.phim'; const SV = { done: {}, wrong: [], theme: null, cps: 0 };
try { Object.assign(SV, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(SV)); } catch (e) { } };
const PM = [[-120, 200], [150, 425], [420, 520], [1200, 980], [1385, 1040], [1510, 1185], [1720, 1420]];
function mapX(x) { if (!PORT) return x; for (let i = 1; i < PM.length; i++) if (x <= PM[i][0] || i === PM.length - 1) { const [a, b] = PM[i - 1], [c, d] = PM[i]; return b + (x - a) / (c - a) * (d - b); } }
const mapY = y => PORT ? y + 450 : y;
const film = $('#film');
const L = { sky: $('#sky'), skyA: $('#skyA'), skyB: $('#skyB'), sun: $('#sun'), clouds: $('#clouds'), sets: $('#sets'), props: $('#props'), actors: $('#actors'), fx: $('#fx'), hud: $('#hud'), back: $('#back'), world: $('#world'), bubbles: $('#bubbles'), cards: $('#cards'), title: $('#titlecard'), front: $('#front') };
const SET_SKY = { nightcity: 'night', world: 'night' };
const ST = { ch: 0, sc: 0, t: 0, playing: false, speed: 1, voice: true, sfx: true, test: false, quizEnd: true, hold: false, started: false, ended: false };
let S = null; // current built scene

/* ---------- AUDIO ---------- */
const AU = { ctx: null };
function audio() { if (!AU.ctx) { try { AU.ctx = new (window.AudioContext || window.webkitAudioContext)(); AU.master = AU.ctx.createGain(); AU.master.gain.value = .55; AU.master.connect(AU.ctx.destination); } catch (e) { } } return AU.ctx; }
function noiseBuf() { const c = audio(); if (AU.nb) return AU.nb; const b = c.createBuffer(1, c.sampleRate * 1.5, c.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; AU.nb = b; return b; }
function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
const SFX = {
  drum() { const c = audio(); if (!c) return; const t = c.currentTime; const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(48, t + .3); env(g, t, .005, .9, .35); o.connect(g).connect(AU.master); o.start(t); o.stop(t + .4); },
  boom() { const c = audio(); if (!c) return; const t = c.currentTime; const s = c.createBufferSource(); s.buffer = noiseBuf(); const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(80, t + .9); const g = c.createGain(); env(g, t, .01, 1, 1.1); s.connect(f).connect(g).connect(AU.master); s.start(t); s.stop(t + 1.3); SFX.drum(); },
  ting() { const c = audio(); if (!c) return; const t = c.currentTime; for (const [fr, v] of [[1318, .35], [2637, .12], [1975, .1]]) { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = fr; env(g, t, .005, v, 1.1); o.connect(g).connect(AU.master); o.start(t); o.stop(t + 1.2); } },
  pop() { const c = audio(); if (!c) return; const t = c.currentTime; const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(980, t + .06); env(g, t, .004, .18, .09); o.connect(g).connect(AU.master); o.start(t); o.stop(t + .12); },
  whoosh() { const c = audio(); if (!c) return; const t = c.currentTime; const s = c.createBufferSource(); s.buffer = noiseBuf(); const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2400, t + .45); const g = c.createGain(); env(g, t, .15, .35, .4); s.connect(f).connect(g).connect(AU.master); s.start(t); s.stop(t + .7); },
  crackle() { const c = audio(); if (!c) return; for (let i = 0; i < 6; i++) { const t = c.currentTime + .15 + i * .07 + Math.random() * .05; const s = c.createBufferSource(); s.buffer = noiseBuf(); const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 2500; const g = c.createGain(); env(g, t, .002, .25, .06); s.connect(f).connect(g).connect(AU.master); s.start(t, Math.random()); s.stop(t + .1); } SFX.pop(); },
  drone() { const c = audio(); if (!c) return; const t = c.currentTime; const o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o2.type = 'sawtooth'; o.frequency.value = 62; o2.frequency.value = 64.5; f.type = 'lowpass'; f.frequency.value = 380; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.22, t + .8); g.gain.exponentialRampToValueAtTime(.0001, t + 3.2); o.connect(f); o2.connect(f); f.connect(g).connect(AU.master); o.start(t); o2.start(t); o.stop(t + 3.3); o2.stop(t + 3.3); },
  march() { [0, .25, .5, .62, .75].forEach((d, i) => setTimeout(() => ST.sfx && (i % 2 ? SFX.pop() : SFX.drum()), d * 1000)); },
  fanfare() { const c = audio(); if (!c) return; const t0 = c.currentTime; [523, 659, 784, 1046].forEach((fr, i) => { const t = t0 + i * .13; const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = fr; env(g, t, .01, .25, i === 3 ? .9 : .2); o.connect(g).connect(AU.master); o.start(t); o.stop(t + 1.1); }); },
};
function sfx(n) { if (ST.sfx && SFX[n]) try { SFX[n](); } catch (e) { } }

/* ---------- SPEECH ---------- */
const SP = { tk: 0, rate: 0.95, voice: null, active: false, queue: 0, beat: -1, lastEndAt: 0 };
/* Giọng thu sẵn: mỗi cảnh một tệp audio/<chương>-<cảnh>.mp3, mốc từng câu trong TIENG (src/tieng.js). Không tải được thì lùi về giọng của máy. */
const REC = { on: true, el: null, key: '', want: null, load: false, end: 0, tk: 0, urls: {}, miss: 0 };
try { REC.on = localStorage.getItem('dggd.voice2') !== 'may'; } catch (e) { }
const recUse = () => ST.voice && REC.on && REC.miss < 2 && !!TIENG[`${ST.ch + 1}-${ST.sc + 1}`];
const recRate = () => clamp(ST.speed * SP.rate / .95, .6, 1.6);
function recFile(k) { return REC.urls[k] || (REC.urls[k] = fetch(`audio/${k}.mp3`).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' }))).catch(() => `audio/${k}.mp3`)); }
function recEl() { if (!REC.el) { const e = REC.el = new Audio(); e.preload = 'auto'; e.preservesPitch = true; } return REC.el; }
function recUnlock() { const e = recEl(); if (REC.key) return; e.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='; const p = e.play(); p && p.catch(() => { }); }
function recStop() { REC.tk++; REC.load = false; if (REC.el && REC.key) REC.el.pause(); }
async function recSay(ci, si, bi) {
  const k = `${ci + 1}-${si + 1}`, at = TIENG[k][bi], tk = ++REC.tk, e = recEl(); REC.load = true; SP.active = true; SP.ok = true;
  try {
    const u = await recFile(k); if (tk !== REC.tk) return;
    if (REC.key !== k) { e.src = u; REC.key = k; await new Promise((ok, no) => { e.onloadedmetadata = ok; e.onerror = no; setTimeout(no, 15000); }); if (tk !== REC.tk) return; }
    e.playbackRate = recRate(); e.currentTime = at[0]; REC.end = at[0] + at[1]; if (ST.playing) await e.play(); if (tk !== REC.tk) return; REC.load = false; REC.miss = 0;
    const n = CHAPTERS[ci].scenes[si + 1] ? `${ci + 1}-${si + 2}` : ''; if (n) recFile(n);
  } catch (err) { if (tk !== REC.tk) return; REC.load = false; SP.active = false; if (!ST.playing) { SP.beat = -1; return; } REC.key = ''; delete REC.urls[k]; if (++REC.miss < 2) SP.beat = -1; else { toast('Chưa tải được giọng thu sẵn, tạm dùng giọng có trên máy.'); speak(S.spec.subs[bi]); } }
}
/* gọi mỗi khung hình: báo câu đã đọc xong chưa */
function recTick() { if (!REC.load && SP.active && REC.el && REC.el.currentTime >= REC.end - .02) { REC.el.pause(); SP.active = false; } }
function lensOf(spec, ch, i) { const T = recUse() && TIENG[`${CHAPTERS.indexOf(ch) + 1}-${i + 1}`]; return T ? T.map(x => x[1] + .75) : spec.subs.map(beatLen); }
function voiceScore(v) { const n = v.name; let s = 0; if (/natural|online|neural/i.test(n)) s += 6; if (/HoaiMy|NamMinh/i.test(n)) s += 4; if (/google/i.test(n)) s += 3; if (/\bAn\b/.test(n) && !/natural|online/i.test(n)) s -= 2; if (v.localService === false) s += 1; return s; }
function viVoices() { return speechSynthesis.getVoices().filter(v => /^vi/i.test(v.lang)).sort((a, b) => voiceScore(b) - voiceScore(a)); }
function pickVoice() { const vs = viVoices(); let saved = null; try { saved = localStorage.getItem('dggd.voice'); } catch (e) { } SP.voice = vs.find(v => v.name === saved) || vs[0] || null; fillVoiceSel(vs); return SP.voice; }
function fillVoiceSel(vs) { const sel = document.getElementById('voiceSel'); if (!sel) return; sel.innerHTML = `<option value="*"${REC.on ? ' selected' : ''}>Cô Mai, thầy Nam ★</option>` + vs.map(v => `<option value="${esc(v.name)}"${!REC.on && SP.voice && v.name === SP.voice.name ? ' selected' : ''}>${esc(v.name.replace(/Microsoft |Online |\(Natural\)| - Vietnamese \(Vietnam\)|Vietnamese \(Vietnam\)/g, '').trim() || v.name)} (của máy)</option>`).join(''); }
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
const ROMAN = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10, XI: 11, XII: 12, XIII: 13, XVIII: 18, XIX: 19, XX: 20, XXI: 21 };
const ABBR = [[/HS/g, 'học sinh'], [/GV/g, 'giáo viên'], [/YCCĐ/g, 'yêu cầu cần đạt'], [/GDPT/g, 'giáo dục phổ thông'], [/KHTN/g, 'Khoa học tự nhiên'], [/THPT/g, 'trung học phổ thông'], [/THCS/g, 'trung học cơ sở'], [/CNTT/g, 'công nghệ thông tin'], [/SMART/g, 'xờ mát'], [/GRASPS/g, 'gờ ráp'], [/PISA/g, 'Pi da'], [/ & /g, ' và ']];
function plain(s) {
  s = s.replace(/\{\{|\}\}/g, '').replace(/[“”"'«»]/g, '');
  for (const [re, w] of ABBR) s = s.replace(re, w);
  s = s.replace(/\b(Đại hội|khóa|học kì|thế kỷ|lần thứ) ([IVX]+)\b/g, (m, a, r) => ROMAN[r] ? `${a} ${ROMAN[r]}` : m);
  s = s.replace(/\b(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII)\b(?= (Quốc tế|của Đảng|họp|\())/g, r => ROMAN[r]);
  s = s.replace(/(\d)\.(\d{3})\b/g, '$1$2').replace(/(\d)\.(\d{3})\b/g, '$1$2');
  s = s.replace(/(\d+),(\d+)\s?%/g, '$1 phẩy $2 phần trăm').replace(/(\d+)\s?%/g, '$1 phần trăm').replace(/(\d+),(\d+)/g, '$1 phẩy $2');
  s = s.replace(/(\d{1,2})-(\d{1,2})\s?→\s?(\d{1,2})-(\d{1,2})-(\d{4})/g, 'ngày $1 tháng $2 đến ngày $3 tháng $4 năm $5');
  s = s.replace(/(\d{1,2})\s?→\s?(\d{1,2})-(\d{1,2})-(\d{4})/g, 'ngày $1 đến ngày $2 tháng $3 năm $4');
  s = s.replace(/\b(\d{1,2})-(\d{1,2})-(\d{4})\b/g, 'ngày $1 tháng $2 năm $3').replace(/\b(\d{1,2})-(\d{4})\b/g, 'tháng $1 năm $2').replace(/\b(\d{4})-(\d{4})\b/g, '$1 đến $2');
  s = s.replace(/\bngày ngày\b/g, 'ngày').replace(/\btháng tháng\b/g, 'tháng').replace(/\bnăm năm\b/g, 'năm');
  s = s.replace(/→/g, ' đến ').replace(/\s[–—-]\s/g, ', ').replace(/\//g, ' trên ').replace(/…/g, '.').replace(/\s+/g, ' ');
  return s.trim();
}
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  SP.ok = false; speechSynthesis.cancel(); try { speechSynthesis.resume(); } catch (e) { }
  const sents = plain(text).split(/(?<=[.;:!?])\s+/).filter(x => x.trim()); const parts = []; for (const x of sents) { if (parts.length && (parts[parts.length - 1] + ' ' + x).length < 190) parts[parts.length - 1] += ' ' + x; else parts.push(x); }
  const tk = ++SP.tk; SP.active = true; SP.ok = true; SP.queue = parts.length;
  parts.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p); u.lang = 'vi-VN'; if (SP.voice) u.voice = SP.voice; u.rate = Math.min(1.5, SP.rate * ST.speed); u.pitch = 1; u.onend = u.onerror = () => { if (tk !== SP.tk) return; SP.queue--; if (SP.queue <= 0) { SP.active = false; const d = (performance.now() - SP.watch) / 1000; if (SP.ok && d > 3) { SV.cps = clamp((SV.cps || 15) * .6 + .4 * text.length / d / ST.speed, 9, 22); save(); } SP.lastEndAt = performance.now(); } }; speechSynthesis.speak(u); });
  SP.watch = performance.now(); SP.maxEnd = SP.watch + (plain(text).length / 7 + 6) * 1000 / ST.speed;
}
function stopSpeech() { recStop(); if ('speechSynthesis' in window) speechSynthesis.cancel(); SP.tk++; SP.ok = false; SP.active = false; SP.queue = 0; }

/* ---------- TEXT MARKUP ---------- */
const DATE_RE = /(\d{1,2}(?:\s?[→-]\s?\d{1,2})?-\d{1,2}-\d{4}|\d{1,2}-\d{4}|\b(?:1[89]\d\d|20[0-2]\d)\b)/g;
function esc(s) { return s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }
function markup(s, masked) {
  let out = ''; let i = 0; const re = /\{\{(.+?)\}\}/g; let m;
  const dates = x => masked ? esc(x).replace(DATE_RE, '<span class="mask">▢▢▢</span>') : esc(x).replace(DATE_RE, '<b class="dt">$1</b>');
  while ((m = re.exec(s))) { out += dates(s.slice(i, m.index)); out += masked ? '<span class="mask">▢▢▢▢</span>' : `<b class="kw">${esc(m[1])}</b>`; i = re.lastIndex; }
  return out + dates(s.slice(i));
}
const stripMk = s => s.replace(/\{\{|\}\}/g, '');

/* ---------- SCENE BUILD ---------- */
function beatLen(s) { return clamp(stripMk(s).length / (ST.voice && SV.cps ? SV.cps : 15) + 1.6, 6, 27); }
function buildScene(spec, chapter, idx) {
  for (const k of ['sets', 'back', 'props', 'actors', 'fx', 'bubbles', 'cards', 'title', 'front']) L[k].innerHTML = '';
  CHAR_ID = 0;
  const Sx = { spec, chapter, idx, ups: [], actors: {}, events: [], ensureMarker };
  const lens = lensOf(spec, chapter, idx); const starts = []; let acc = 0; lens.forEach(l => { starts.push(acc); acc += l; });
  Sx.lens = lens; Sx.starts = starts; Sx.dur = acc + .6;
  Sx.T = x => { if (x === undefined || x === null) return 0; const b = Math.floor(x + 1e-9); if (b >= lens.length) return Sx.dur; if (b < 0) return 0; return starts[b] + (x - b) * lens[b]; };
  // sky
  const sky = SKY[spec.sky || 'day'];
  L.skyA.setAttribute('stop-color', sky[0]); L.skyB.setAttribute('stop-color', sky[1]);
  buildSky(Sx, spec.sky || 'day');
  // sets
  Sx.sets = (spec.sets || [[0, 'village']]).map(([b, name, p], i) => { const g = E('g', { opacity: i ? 0 : 1 }, L.sets); (SETS[name] || SETS.village)(g, p || {}); return { t: Sx.T(b), g, ups: g._ups || [], name, sky: (p && p.sky) || SET_SKY[name] || spec.sky || 'day' }; });
  // props
  Sx.props = (spec.props || []).map(([id, type, o]) => {
    const wrap = E('g', {}, L.props); const inner = E('g', {}, wrap);
    const pr = (PROPS[type] || PROPS.note)(inner, o, Sx);
    if (o.front) L.front.appendChild(wrap);
    return { id, type, o, wrap, inner, pr, t0: Sx.T(o.t0 ?? 0), t1: o.t1 === undefined ? Infinity : Sx.T(o.t1), path: o.path ? o.path.map(q => [Sx.T(q[0]), q[1], q[2], q[3]]) : null };
  });
  // actors
  for (const [id, type, o] of (spec.cast || [])) {
    const a = makeChar(type, o.look || {}); L.actors.appendChild(a.g);
    if (o.label) { a.lt.textContent = o.label; const w = Math.max(80, o.label.length * 10.5 + 26); a.lr.setAttribute('x', -w / 2); a.lr.setAttribute('width', w); a.label.style.display = ''; }
    if (o.flagKind) { a.flagKind = o.flagKind; }
    Sx.actors[id] = { a, o, x: o.x ?? 800, y: o.y ?? 770, s: o.s ?? 1, flipBase: !!o.flip, t0: Sx.T(o.t0 ?? 0), t1: o.t1 === undefined ? Infinity : Sx.T(o.t1), moves: [], acts: [], says: [] };
  }
  for (const [id, t0, t1, x, y, o] of (spec.mv || [])) { const A = Sx.actors[id]; if (A) A.moves.push({ t0: Sx.T(t0), t1: Sx.T(t1), x, y, o: o || {} }); }
  for (const A of Object.values(Sx.actors)) { A.moves.sort((a, b) => a.t0 - b.t0); let px = A.x, py = A.y; for (const m of A.moves) { m.px = px; m.py = py; if (m.y === undefined || m.y === null) m.y = py; px = m.x; py = m.y; } }
  for (const [id, t0, t1, act, extra] of (spec.act || [])) { const A = Sx.actors[id]; if (A) A.acts.push({ t0: Sx.T(t0), t1: Sx.T(t1), act, extra }); }
  Sx.bubbles = (spec.say || []).map(([id, t0, t1, text]) => { const b = makeBubble(text); L.bubbles.appendChild(b.g); const ev = { t: Sx.T(t0), snd: 'pop' }; Sx.events.push(ev); return { id, t0: Sx.T(t0), t1: Sx.T(t1), b, text }; });
  // fx
  Sx.fx = (spec.fx || []).map(([type, t0, o]) => { const f = (FX[type] || FX.boom)(o || {}, Sx); const tt = Sx.T(t0); Sx.events.push({ t: tt, snd: f.snd }); return { type, t0: tt, f }; });
  // cards
  Sx.cards = (spec.cards || []).map(([t0, date, label, t1], i) => { const c = makeCard(date, label); L.cards.appendChild(c.g); const tt = Sx.T(t0); Sx.events.push({ t: tt, snd: 'ting' }); return { t0: tt, t1: t1 !== undefined ? Sx.T(t1) : tt + 5.2, c, date, label, i }; });
  // stack slots
  Sx.cards.forEach((c, i) => { let slot = 0; for (let j = 0; j < i; j++) { const o = Sx.cards[j]; if (o.t1 > c.t0 && o.slot === slot) slot++; } c.slot = slot; });
  // title card
  Sx.titleG = makeTitle(chapter, spec, idx);
  Sx.events.push({ t: 0.05, snd: 'whoosh' }, { t: .3, snd: 'drum' });
  for (const p of Sx.props) if (/plane/.test(p.type) && p.o.big) Sx.events.push({ t: p.t0, snd: 'drone' });
  Sx.events.sort((a, b) => a.t - b.t);
  return Sx;
}
function ensureMarker(col) { const id = 'ah_' + col.slice(1); if (document.getElementById(id)) return; const m = E('marker', { id, viewBox: '0 0 10 10', refX: 5, refY: 5, markerWidth: 3.2, markerHeight: 3.2, orient: 'auto-start-reverse' }, $('#defs')); E('path', { d: 'M0,0 L10,5 L0,10 Z', fill: col }, m); }
function buildSky(Sx, kind) {
  L.clouds.innerHTML = ''; L.sun.innerHTML = '';
  Sx.clouds = []; Sx.stars = [];
  Sx.dayG = E('g', {}, L.sun); Sx.nightG = E('g', {}, L.sun); Sx.cloudG = E('g', {}, L.clouds); Sx.starG = E('g', {}, L.clouds);
  for (let i = 0; i < 60; i++) Sx.stars.push(E('circle', { cx: (i * 263) % 1600, cy: (i * 97) % 480, r: 1 + (i % 3) * .7, fill: '#fff' }, Sx.starG));
  E('circle', { cx: 1350, cy: 130, r: 50, fill: '#fdf2c8' }, Sx.nightG); Sx.moonCut = E('circle', { cx: 1372, cy: 118, r: 46, fill: SKY.night[0] }, Sx.nightG);
  const sunC = kind === 'dusk' || kind === 'dawn' ? '#ffcf6e' : '#fff3b0';
  const sg = E('g', { transform: `translate(${kind === 'dusk' ? 1250 : 260},${kind === 'dusk' ? 420 : 140})` }, Sx.dayG);
  E('circle', { r: 110, fill: sunC, opacity: .25 }, sg); E('circle', { r: 66, fill: sunC }, sg);
  for (let i = 0; i < 5; i++) { const cg = E('g', {}, Sx.cloudG); const s = .6 + (i % 3) * .3; for (const [x, y, r] of [[0, 0, 40], [40, -18, 50], [86, 0, 38], [44, 14, 40]]) E('circle', { cx: x * s, cy: y * s, r: r * s, fill: kind === 'gray' ? '#eef1f4' : '#fff', opacity: .92 }, cg); Sx.clouds.push({ g: cg, x: (i * 397) % 1700, y: 70 + (i * 61) % 220, v: 10 + i * 4 }); }
  Sx.curSky = null;
}
function applySky(kind) { if (S.curSky === kind) return; S.curSky = kind; const sk = SKY[kind] || SKY.day; L.skyA.setAttribute('stop-color', sk[0]); L.skyB.setAttribute('stop-color', sk[1]); const night = kind === 'night' || kind === 'fire'; const none = kind === 'indoor' || kind === 'ocean'; S.dayG.style.display = night || none ? 'none' : ''; S.cloudG.style.display = night || none ? 'none' : ''; S.nightG.style.display = night ? '' : 'none'; S.starG.style.display = night ? '' : 'none'; S.moonCut.setAttribute('fill', sk[0]); }
function makeBubble(text) {
  const g = E('g', { class: 'bubble', opacity: 0 });
  const lines = wrapText(stripMk(text), 19);
  const w = Math.max(...lines.map(l => meas(l, 24, 700))) + 40, h = lines.length * 31 + 26;
  const rect = E('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 22, fill: '#fff', stroke: '#2a2230', 'stroke-width': 3.5 }, g);
  const tail = E('path', { d: 'M-14,-2 L0,22 L14,-2 Z', fill: '#fff', stroke: '#2a2230', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  E('rect', { x: -16, y: -6, width: 32, height: 6, fill: '#fff' }, g);
  const tx = E('text', { 'font-size': 24, 'font-weight': 700, fill: '#2a2230', 'font-family': FONT, 'text-anchor': 'middle' }, g);
  lines.forEach((l, i) => { const ts = E('tspan', { x: 0, y: -h + 34 + i * 31 }, tx); ts.textContent = l; });
  return { g, w, h, tx, text, lines };
}
function makeCard(date, label) {
  const g = E('g', { class: 'mcard', opacity: 0, style: 'cursor:pointer' });
  const w = 312; const lines = wrapText(label, 21); const h = 64 + lines.length * 27; const ds = Math.min(34, 34 * (w - 84) / meas(date, 34, 900));
  E('rect', { x: 6, y: 8, width: w, height: h, rx: 16, fill: 'rgba(0,0,0,.25)' }, g);
  E('rect', { x: 0, y: 0, width: w, height: h, rx: 16, fill: '#fffdf5', stroke: '#4338ca', 'stroke-width': 3 }, g);
  E('rect', { x: 0, y: 0, width: 16, height: h, rx: 8, fill: '#4338ca' }, g);
  E('path', { d: starPath(w - 34, 32, 16, 7), fill: '#ffb020' }, g);
  const dt = T(date, { x: 34, y: 46, 'font-size': ds, 'font-weight': 900, fill: '#4338ca', 'font-family': FONT }, g);
  const lb = multiText(g, lines, { x: 34, y: 80, 'font-size': 22, 'font-weight': 600, fill: '#26234f', 'font-family': FONT }, 27);
  const mask = E('g', { style: 'display:none' }, g);
  E('rect', { x: 26, y: 12, width: w - 70, height: h - 24, rx: 10, fill: '#1d1a4f' }, mask);
  T('? ? ?  Đoán mốc', { x: 34 + (w - 70) / 2 - 8, y: h / 2 + 9, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 800, fill: '#ffc24a', 'font-family': FONT }, mask);
  g.addEventListener('click', () => { g._revealed = true; });
  return { g, w, h, mask };
}
function makeTitle(chapter, spec, idx) {
  const g = E('g', { opacity: 0 }, L.title);
  E('rect', { x: -100, y: -100, width: 1800, height: 1600, fill: 'rgba(15,16,38,.6)' }, g);
  const bx = E('g', { transform: 'translate(800,430)' }, g);
  E('rect', { x: -620, y: -150, width: 1240, height: 300, rx: 30, fill: '#4338ca', stroke: '#ffb020', 'stroke-width': 6 }, bx);
  T(`${chapter.short} · CẢNH ${idx + 1}/${chapter.scenes.length}`, { x: 0, y: -80, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#ffd27a', 'font-family': FONT, 'letter-spacing': 3 }, bx);
  txt(bx, spec.title, -570, -62, 1140, 140, { size: 56, min: 30, wt: 700, fill: '#fff', an: 'middle' });
  if (spec.period) T(spec.period, { x: 0, y: 118, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 800, fill: '#ffc24a', 'font-family': FONT }, bx);
  // corner label
  const cl = E('g', { opacity: 0 }, L.title);
  const lbl = `${chapter.short} · ${idx + 1}. ${spec.title}`;
  const mw = PORT ? 790 : 1180, fs = Math.min(PORT ? 28 : 22, 22 * (mw - 40) / meas(lbl, 22, 700)), w = meas(lbl, fs, 700) + 40;
  E('rect', { x: 20, y: 20, width: w, height: 46, rx: 23, fill: 'rgba(20,16,40,.72)' }, cl);
  T(lbl, { x: 40, y: 51, 'font-size': fs, 'font-weight': 700, fill: '#fff', 'font-family': FONT }, cl);
  return { g, bx, cl };
}

/* ---------- FX (deterministic by time) ---------- */
const FX = {};
FX.boom = (o) => { const g = E('g', { transform: `translate(${o.x},${o.y}) scale(${o.s || 1})`, opacity: 0 }, L.fx); const fl = E('circle', { r: 10, fill: '#fff6a0' }, g); const st = E('path', { d: starPath(0, 0, 120, 50), fill: '#f39c12' }, g); const st2 = E('path', { d: starPath(0, 0, 70, 30), fill: '#ffd27a' }, g); const puffs = []; for (let i = 0; i < 7; i++) puffs.push(E('circle', { r: 30, fill: '#5d6d7e' }, g)); return { snd: 'boom', update(lt) { if (lt < 0 || lt > 3) { g.setAttribute('opacity', 0); return; } g.setAttribute('opacity', 1); const k = clamp(lt / .35, 0, 1); fl.setAttribute('r', 20 + k * 150); fl.setAttribute('opacity', 1 - k); const s = lt < .5 ? easeOutBack(clamp(lt / .25, 0, 1)) * (1 - clamp((lt - .25) / .3, 0, 1)) : 0; st.setAttribute('transform', `scale(${s}) rotate(${lt * 90})`); st2.setAttribute('transform', `scale(${s})`); puffs.forEach((p, i) => { const a = i / 7 * 6.28, kk = clamp((lt - .1) / 2.6, 0, 1); p.setAttribute('cx', Math.cos(a) * 60 * kk); p.setAttribute('cy', Math.sin(a) * 30 * kk - kk * 120); p.setAttribute('r', 30 + kk * 50); p.setAttribute('opacity', (1 - kk) * .7); }); } }; };
FX.fireworks = (o) => { const g = E('g', { opacity: 0 }, L.fx); const bursts = (o.n || 3); const B = []; const r = rnd(o.seed || 5); for (let b = 0; b < bursts; b++) { const bx = (o.x ?? 800) + (r() - .5) * (o.spread ?? 900), by = (o.y ?? 230) + (r() - .5) * 140, col = ['#ffc24a', '#ff5e57', '#7bed9f', '#70a1ff', '#ff6bcb'][b % 5]; const ps = []; for (let i = 0; i < 18; i++) ps.push(E('circle', { r: 5, fill: col }, g)); B.push({ bx, by, ps, d: b * .45 }); } return { snd: 'crackle', update(lt) { if (lt < 0 || lt > 4.5) { g.setAttribute('opacity', 0); return; } g.setAttribute('opacity', 1); B.forEach(b => { const k = clamp((lt - b.d) / 1.6, 0, 1); b.ps.forEach((p, i) => { const a = i / 18 * 6.283; const rr = ease(k) * 130; p.setAttribute('cx', b.bx + Math.cos(a) * rr); p.setAttribute('cy', b.by + Math.sin(a) * rr + k * k * 40); p.setAttribute('opacity', k > 0 ? 1 - k : 0); }); }); } }; };
FX.confetti = (o) => { const g = E('g', { opacity: 0 }, L.fx); const r = rnd(9); const ps = []; for (let i = 0; i < 60; i++) ps.push({ e: E('rect', { width: 12, height: 18, fill: ['#ffb020', '#4338ca', '#fff', '#ff9f43'][i % 4] }, g), x: r() * 1600, v: 120 + r() * 160, d: r() * 2, w: r() * 6 }); return { snd: 'crackle', update(lt) { if (lt < 0 || lt > (o.dur || 6)) { g.setAttribute('opacity', 0); return; } g.setAttribute('opacity', 1); ps.forEach(p => { const y = -40 + ((lt + p.d) * p.v) % 980; p.e.setAttribute('transform', `translate(${p.x + Math.sin(lt * 2 + p.w) * 30},${y}) rotate(${lt * 200 + p.w * 60})`); }); } }; };
FX.stamp = (o) => { const g = E('g', { opacity: 0 }, L.fx); const w = meas(o.text || '', 48, 900) + 60; E('rect', { x: -w / 2, y: -50, width: w, height: 100, rx: 12, fill: 'rgba(255,255,255,.7)', stroke: o.color || '#4338ca', 'stroke-width': 8 }, g); T(o.text || '', { y: 18, 'text-anchor': 'middle', 'font-size': 48, 'font-weight': 900, fill: o.color || '#4338ca', 'font-family': FONT }, g); return { snd: 'drum', update(lt) { const d = o.dur || 3.5; if (lt < 0 || lt > d) { g.setAttribute('opacity', 0); return; } const k = clamp(lt / .3, 0, 1); g.setAttribute('opacity', Math.min(1, (d - lt) / .4)); g.setAttribute('transform', `translate(${o.x},${o.y}) rotate(${o.rot ?? -10}) scale(${2.6 - 1.6 * easeOutBack(k)})`); } }; };
FX.flash = (o) => { const r = E('rect', { x: 0, y: 0, width: 1600, height: 900, fill: o.color || '#fff', opacity: 0 }, L.fx); return { snd: o.snd || null, update(lt) { r.setAttribute('opacity', lt < 0 || lt > .8 ? 0 : (1 - lt / .8) * .85); } }; };
FX.shake = (o) => ({ snd: null, shake: true, update(lt) { this.v = lt >= 0 && lt < (o.dur || .7) ? (o.amp || 12) * (1 - lt / (o.dur || .7)) : 0; } });
FX.smoke = (o) => { const g = E('g', {}, L.fx); const ps = []; for (let i = 0; i < 6; i++) ps.push(E('circle', { r: 20, fill: o.color || '#7f8c8d' }, g)); return { snd: null, update(lt) { const on = lt >= 0 && lt <= (o.dur || 8); g.style.display = on ? '' : 'none'; if (!on) return; ps.forEach((p, i) => { const k = ((lt * .4 + i / 6) % 1); p.setAttribute('cx', o.x + Math.sin(i * 3 + lt) * 20 + k * 60); p.setAttribute('cy', o.y - k * 260); p.setAttribute('r', 20 + k * 60); p.setAttribute('opacity', .6 * (1 - k)); }); } }; };
FX.bombs = (o) => { const g = E('g', {}, L.fx); const bs = []; for (let i = 0; i < (o.n || 8); i++) bs.push(E('ellipse', { rx: 7, ry: 14, fill: '#222' }, g)); return { snd: null, update(lt) { const on = lt >= 0 && lt <= (o.dur || 3); g.style.display = on ? '' : 'none'; if (!on) return; bs.forEach((b, i) => { const st = i * .22, k = clamp((lt - st) / 1.1, 0, 1); b.setAttribute('cx', o.x0 + (o.dx || 0) * (lt - st > 0 ? (lt - st) : 0) * 100 + i * (o.gap || 40)); b.setAttribute('cy', o.y0 + k * k * (o.y1 - o.y0)); b.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); }); } }; };
FX.rays = (o) => { const g = E('g', { opacity: 0 }, L.fx); for (let i = 0; i < 16; i++) E('path', { d: `M0,0 L${Math.cos(i * Math.PI / 8 - .08) * 1400},${Math.sin(i * Math.PI / 8 - .08) * 1400} L${Math.cos(i * Math.PI / 8 + .08) * 1400},${Math.sin(i * Math.PI / 8 + .08) * 1400}Z`, fill: o.color || '#ffc24a' }, g); L.back.appendChild(g); return { snd: 'fanfare', update(lt) { const d = o.dur || 6; if (lt < 0 || lt > d) { g.setAttribute('opacity', 0); return; } g.setAttribute('opacity', .22 * Math.min(1, lt / .6, (d - lt) / .6)); g.setAttribute('transform', `translate(${o.x ?? 800},${o.y ?? 450}) rotate(${lt * 12})`); } }; };
FX.qmark = (o) => { const g = E('g', { opacity: 0 }, L.fx); T('?', { 'text-anchor': 'middle', 'font-size': 120, 'font-weight': 900, fill: '#ffb020', stroke: '#1d1a4f', 'stroke-width': 8, 'paint-order': 'stroke', 'font-family': FONT }, g); return { snd: 'pop', update(lt) { const d = o.dur || 3; if (lt < 0 || lt > d) { g.setAttribute('opacity', 0); return; } g.setAttribute('opacity', 1); g.setAttribute('transform', `translate(${o.x},${o.y - Math.sin(lt * 4) * 10}) scale(${easeOutBack(clamp(lt / .4, 0, 1))})`); } }; };
FX.zap = (o) => { const g = E('g', { opacity: 0 }, L.fx); const p = E('path', { d: `M${o.x0},${o.y0} L${o.x1},${o.y1}`, stroke: o.color || '#ffc24a', 'stroke-width': 8, 'stroke-linecap': 'round' }, g); return { snd: o.snd === undefined ? 'pop' : o.snd, update(lt) { g.setAttribute('opacity', lt >= 0 && lt < .35 ? 1 - lt / .35 : 0); } }; };

/* ---------- ACTOR POSE ---------- */
function poseActor(A, t, id) {
  const a = A.a; const vis = t >= A.t0 && t <= A.t1;
  a.g.style.display = vis ? '' : 'none'; if (!vis) return null;
  let x = A.x, y = A.y, walking = false, dir = 0;
  for (const m of A.moves) { if (t >= m.t1) { x = m.x; y = m.y; } else if (t >= m.t0) { const k = (t - m.t0) / Math.max(.01, m.t1 - m.t0); const e = m.o.linear ? k : ease(k); x = lerp(m.px, m.x, e); y = lerp(m.py, m.y, e); walking = !m.o.glide; dir = Math.sign(m.x - m.px); break; } else break; }
  let act = 'idle', ex = null; for (const ac of A.acts) if (t >= ac.t0 && t <= ac.t1) { act = ac.act; ex = ac.extra; }
  let flip = A.flipBase; if (walking && dir) flip = dir < 0; for (const ac of A.acts) if (t >= ac.t0 && t <= ac.t1 && (ac.act === 'faceL' || ac.act === 'faceR')) flip = ac.act === 'faceL';
  const ph = CLK * 9 + a.id;
  let bob = Math.sin(CLK * 2 + a.id) * 1.5, lean = 0;
  let aL = 8 + Math.sin(CLK * 1.6 + a.id) * 3, aR = -8 - Math.sin(CLK * 1.6 + a.id) * 3, lL = 0, lR = 0;
  const T = a.tools; for (const k of ['flag', 'rifle', 'paper', 'hammer', 'sickle', 'pointer', 'sign']) T[k].style.display = 'none';
  if (walking || act === 'march') { lL = Math.sin(ph) * 26; lR = -lL; aL = -Math.sin(ph) * 24; aR = Math.sin(ph) * 24; bob = -Math.abs(Math.sin(ph)) * 6; }
  switch (act) {
    case 'wave': aR = -150 + Math.sin(CLK * 10) * 22; break;
    case 'cheer': aL = 160 + Math.sin(CLK * 9) * 15; aR = -160 - Math.sin(CLK * 9 + 1) * 15; bob = -Math.abs(Math.sin(CLK * 7)) * 14; break;
    case 'point': aR = -98; break;
    case 'pointUp': aR = -150; break;
    case 'flag': aR = -168 + Math.sin(CLK * 3) * 4; T.flag.style.display = ''; break;
    case 'aim': aR = -86; aL = -70; T.rifle.style.display = ''; break;
    case 'rifle': aR = -10; T.rifle.style.display = ''; break;
    case 'paper': aR = -70; T.paper.style.display = ''; break;
    case 'read': aR = -70; aL = -60; T.paper.style.display = ''; break;
    case 'hammer': aR = -120 + Math.abs(Math.sin(CLK * 6)) * 90; T.hammer.style.display = ''; break;
    case 'sickle': aR = -60 + Math.sin(CLK * 6) * 30; T.sickle.style.display = ''; lean = 8; break;
    case 'teach': aR = -120 + Math.sin(CLK * 2) * 10; T.pointer.style.display = ''; break;
    case 'pull': aL = -75 + Math.sin(CLK * 6) * 6; aR = -80 + Math.sin(CLK * 6) * 6; lean = 12; lL = Math.sin(CLK * 6) * 18; lR = -lL; bob = -Math.abs(Math.sin(CLK * 6)) * 4; break;
    case 'push': aL = -90; aR = -92; lean = 14; lL = Math.sin(CLK * 6) * 18; lR = -lL; break;
    case 'sign': aL = 168; aR = -168; T.sign.style.display = ''; if (ex && T.signText.textContent !== ex) { T.signText.textContent = ex; const w = Math.max(150, ex.length * 14 + 40); T.signRect.setAttribute('x', -w / 2); T.signRect.setAttribute('width', w); } break;
    case 'sad': aL = 14; aR = -14; break;
    case 'shrug': aL = 50; aR = -50; break;
    case 'bow': lean = 18; break;
    case 'clap': aL = -70 + Math.abs(Math.sin(CLK * 12)) * 16; aR = -70 - Math.abs(Math.sin(CLK * 12)) * 16; break;
    case 'think': aR = -140; break;
    case 'jump': bob = -Math.abs(Math.sin(CLK * 6)) * 40; aL = 150; aR = -150; break;
    case 'run': lL = Math.sin(CLK * 16) * 34; lR = -lL; aL = -Math.sin(CLK * 16) * 40; aR = Math.sin(CLK * 16) * 40; bob = -Math.abs(Math.sin(CLK * 16)) * 8; lean = 10; break;
    case 'carry': aL = 160; aR = -160; break;
    case 'write': aR = -70 + Math.sin(CLK * 12) * 6; T.paper.style.display = ''; break;
  }
  a.legs[0].setAttribute('transform', `rotate(${lL},${a.legs[0]._x},-60)`); a.legs[1].setAttribute('transform', `rotate(${lR},${a.legs[1]._x},-60)`);
  a.arms[0].setAttribute('transform', `translate(${a.arms[0]._x},-110) rotate(${aL})`); a.arms[1].setAttribute('transform', `translate(${a.arms[1]._x},-110) rotate(${aR})`);
  a.head.setAttribute('transform', `translate(0,-158) rotate(${act === 'sad' ? 10 : act === 'think' ? -6 : Math.sin(CLK * 1.3 + a.id) * 2})`);
  a.inner.setAttribute('transform', `translate(0,${bob}) rotate(${lean},0,-20)`);
  a.flip.setAttribute('transform', flip ? 'scale(-1,1)' : '');
  x = mapX(x); y = mapY(y);
  a.g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${A.s})`);
  // face
  const blink = ((CLK + a.blinkOff) % 3.3) < .13; a.eyes.setAttribute('transform', blink ? 'translate(0,-2) scale(1,.12) translate(0,2)' : '');
  let talking = false; for (const b of S.bubbles) if (b.id === id && t >= b.t0 && t <= b.t1) talking = true;
  const mood = act === 'sad' || act === 'shrug' ? 'sad' : (A.o.mood || a.c.mood);
  a.mouthO.style.display = talking && Math.sin(CLK * 22 + a.id) > -.2 ? '' : 'none';
  if (talking) a.mouthO.setAttribute('ry', 4 + Math.abs(Math.sin(CLK * 17 + a.id)) * 5);
  a.mouthC.style.display = !talking && mood !== 'sad' ? '' : 'none';
  a.mouthS.style.display = !talking && mood === 'sad' ? '' : 'none';
  return { x, y, s: A.s };
}

/* ---------- RENDER ---------- */
function render(t) {
  if (!S) return;
  const dur = S.dur;
  // camera drift
  let shake = 0; for (const f of S.fx) if (f.f.shake) shake += f.f.v || 0;
  const z = 1 + .025 * (t / dur);
  const sx = shake ? (Math.random() - .5) * shake : 0, sy = shake ? (Math.random() - .5) * shake : 0;
  L.world.setAttribute('transform', `translate(${800 + sx},${450 + sy}) scale(${z}) translate(-800,-450)`);
  for (const c of S.clouds) { const x = ((c.x + CLK * c.v) % 1900) - 200; c.g.setAttribute('transform', `translate(${x},${c.y})`); }
  S.stars.forEach((s, i) => s.setAttribute('opacity', .4 + .6 * Math.abs(Math.sin(CLK * 1.3 + i))));
  L.sets.setAttribute('transform', PORT ? 'translate(-384,0) scale(1.48)' : '');
  // sets crossfade
  { let act = S.sets[0]; for (const st of S.sets) if (t >= st.t) act = st; applySky(act.sky); }
  for (let i = 0; i < S.sets.length; i++) { const st = S.sets[i]; const nx = S.sets[i + 1]; let o = 0; if (t >= st.t || i === 0) o = 1; if (i > 0) o = clamp((t - st.t) / .8, 0, 1); if (nx && t >= nx.t + .8) o = 0; st.g.setAttribute('opacity', o); st.g.style.display = o > 0 ? '' : 'none'; if (o > 0) st.ups.forEach(u => u(CLK, CLK)); }
  // props
  for (const p of S.props) {
    const on = t >= p.t0 && t <= p.t1; p.wrap.style.display = on ? '' : 'none'; if (!on) continue;
    const lt = t - p.t0; let x = p.o.x ?? 800, y = p.o.y ?? 760, s = p.o.s ?? 1, rot = p.o.rot ?? 0;
    if (p.path) { const P = p.path; if (t <= P[0][0]) { x = P[0][1]; y = P[0][2]; } else if (t >= P[P.length - 1][0]) { x = P[P.length - 1][1]; y = P[P.length - 1][2]; } else for (let i = 1; i < P.length; i++) if (t < P[i][0]) { const k = (t - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); const e = p.o.linear ? k : ease(k); x = lerp(P[i - 1][1], P[i][1], e); y = lerp(P[i - 1][2], P[i][2], e); break; } }
    let pop = 1; if (p.o.pop !== false) pop = easeOutBack(clamp(lt / .45, 0, 1)); let op = 1; if (p.t1 !== Infinity) op = clamp((p.t1 - t) / .35, 0, 1);
    if (PORT) { y += y >= 755 ? 450 : 75; if (p.o.w && p.o.text) x = clamp(x, 350 + p.o.w / 2, 1250 - p.o.w / 2); } if (p.o.bob) y += Math.sin(CLK * 2 + x) * p.o.bob;
    const sc = s * pop; p.wrap.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot}) scale(${(p.o.flipX ? -sc : sc).toFixed(3)},${sc.toFixed(3)})`);
    p.wrap.setAttribute('opacity', op);
    p.pr.update(lt, t, S);
  }
  // actors
  const pos = {};
  for (const [id, A] of Object.entries(S.actors)) pos[id] = poseActor(A, t, id);
  // bubbles
  for (const b of S.bubbles) {
    const on = t >= b.t0 && t <= b.t1 && pos[b.id]; b.b.g.style.display = on ? '' : 'none'; if (!on) continue;
    const P = pos[b.id]; const k = easeOutBack(clamp((t - b.t0) / .3, 0, 1)); const out = clamp((b.t1 - t) / .25, 0, 1);
    let bx = clamp(P.x, b.b.w / 2 + (PORT ? 350 : 14), (PORT ? 1250 : 1586) - b.b.w / 2); if (!PORT && P.x > 1300) bx = Math.min(Math.max(bx, 1262 + b.b.w / 2), 1592 - b.b.w / 2); let by = P.y - 250 * P.s; by = Math.max(by, b.b.h + 20);
    b.b.g.setAttribute('transform', `translate(${bx},${by}) scale(${k})`); b.b.g.setAttribute('opacity', out);
    if (ST.test && /\d{4}/.test(b.text) && t - b.t0 < 2.2) { b.b.tx.style.opacity = .15; } else b.b.tx.style.opacity = 1;
  }
  // fx
  for (const f of S.fx) f.f.update(t - f.t0);
  // cards
  for (const c of S.cards) {
    const on = t >= c.t0 && t <= c.t1; c.c.g.style.display = on ? '' : 'none'; if (!on) continue;
    const lt = t - c.t0; const k = easeOutBack(clamp(lt / .5, 0, 1)); const out = clamp((c.t1 - t) / .35, 0, 1);
    c.c.g.setAttribute('transform', `translate(${PORT ? 352 + c.slot * 330 : 1272 + (1 - k) * 420},${PORT ? 765 + (1 - k) * 40 : 96 + c.slot * (c.c.h + 14)})`); c.c.g.setAttribute('opacity', out);
    const masked = ST.test && lt < 3 && !c.c.g._revealed; c.c.mask.style.display = masked ? '' : 'none';
  }
  // title card
  const tg = S.titleG; const tk = t < 2.6 ? Math.min(1, t / .35, (2.6 - t) / .45) : 0; tg.g.setAttribute('opacity', tk); tg.bx.setAttribute('transform', `translate(800,${PORT ? 560 : 430}) scale(${(PORT ? .72 : 1) * (.9 + .1 * easeOutBack(clamp(t / .5, 0, 1)))})`); if (PORT) tg.cl.setAttribute('transform', 'translate(332,10)'); tg.cl.setAttribute('opacity', clamp((t - 2.4) / .5, 0, 1));
  // subtitles
  const bi = beatAt(t); if (bi !== ST.shownBeat) { ST.shownBeat = bi; ST.beatShownAt = performance.now(); showSub(bi); }
  if (ST.test && ST.subMasked && t - S.starts[bi] > 2.4) { ST.subMasked = false; $('#subtxt').innerHTML = markup(S.spec.subs[bi], false); }
  // progress
  updateProgress(t);
}
function beatAt(t) { let b = 0; for (let i = 0; i < S.starts.length; i++) if (t >= S.starts[i]) b = i; return b; }
function showSub(bi) { const s = S.spec.subs[bi]; ST.subMasked = ST.test; $('#subtxt').innerHTML = markup(s, ST.test); $('#subs').classList.remove('anim'); void $('#subs').offsetWidth; $('#subs').classList.add('anim'); $('#beatno').textContent = `${bi + 1}/${S.spec.subs.length}`; }

/* ---------- PLAYBACK LOOP ---------- */
let last = performance.now();
function tick(now) {
  let dt = Math.min(.06, (now - last) / 1000); last = now;
  if (S && ST.playing && !ST.quizOpen && !ST.modal) {
    if (!CALM) CLK += dt * ST.speed;
    const prev = ST.t;
    let nt = ST.t + dt * ST.speed;
    const bi = beatAt(ST.t);
    // speech start for beat (delay in test mode)
    if (ST.voice && SP.beat !== bi) { const delay = ST.test ? 2.4 : 0; if (ST.t - S.starts[bi] >= delay) { SP.beat = bi; if (recUse()) recSay(ST.ch, ST.sc, bi); else speak(S.spec.subs[bi]); } }
    if (recUse()) { recTick(); if (REC.load) nt = ST.t; }
    // hold at boundary while speaking
    SP.ok = SP.ok && ST.playing; const nextB = bi + 1 < S.starts.length ? S.starts[bi + 1] : S.dur;
    if (ST.voice && (SP.active || SP.beat !== bi) && nt >= nextB - .05) { nt = Math.max(ST.t, nextB - .05); ST.hold = true; if (SP.active && !recUse() && ((!speechSynthesis.speaking && performance.now() - SP.watch > 1500) || performance.now() > SP.maxEnd)) SP.active = false; if (SP.beat !== bi && !SP.active) { /* speech not started yet (test delay) */ } } else ST.hold = false;
    ST.t = nt;
    // events
    for (const ev of S.events) if (ev.t >= prev && ev.t < ST.t && ev.snd) sfx(ev.snd);
    if (ST.t >= S.dur) { ST.t = S.dur; onSceneEnd(); }
  }
  if (S) render(ST.t);
  $('#holdIco').style.opacity = ST.hold && ST.playing ? 1 : 0;
  requestAnimationFrame(tick);
}

/* ---------- NAV ---------- */
function chapter() { return CHAPTERS[ST.ch]; }
function loadScene(ci, si, autoplay = ST.playing) {
  stopSpeech(); closeQuiz();
  ST.ch = ci; ST.sc = si; ST.t = 0; ST.shownBeat = -1; SP.beat = -1; ST.ended = false;
  S = buildScene(chapter().scenes[si], chapter(), si);
  buildTimeline(); renderNotes(); updateTabs();
  ST.playing = autoplay; updatePlayBtn();
  try { history.replaceState(null, '', `#${chapter().id}-${si + 1}`); } catch (e) { }
  render(0);
}
function nextScene() { const ch = chapter(); if (ST.sc + 1 < ch.scenes.length) loadScene(ST.ch, ST.sc + 1); else if (ST.ch + 1 < CHAPTERS.length) loadScene(ST.ch + 1, 0); else { ST.playing = false; updatePlayBtn(); toast('Đã hết toàn bộ phim. Vào Phòng thi để thử sức nhé!'); } }
function prevScene() { if (ST.t > 3) return loadScene(ST.ch, ST.sc); if (ST.sc > 0) loadScene(ST.ch, ST.sc - 1); else if (ST.ch > 0) loadScene(ST.ch - 1, CHAPTERS[ST.ch - 1].scenes.length - 1); }
function onSceneEnd() { if (ST.ended) return; ST.ended = true; SV.done[chapter().id + '-' + (ST.sc + 1)] = 1; save(); syncProg(); document.querySelectorAll('#timeline .seg')[ST.sc]?.classList.add('done'); if (ST.quizEnd && S.spec.quiz.length) { openQuiz(true); } else nextScene(); }
function setPlaying(p) { if (!p) SP.ok = false; const now = performance.now(); if (!p && ST.playing) SP.pausedAt = now; if (p && !ST.playing && SP.pausedAt) { const d = now - SP.pausedAt; SP.maxEnd = (SP.maxEnd || 0) + d; SP.watch = (SP.watch || 0) + d; SP.pausedAt = 0; } ST.playing = p; audio(); if (!p) { if (REC.el && REC.key) REC.el.pause(); if ('speechSynthesis' in window) speechSynthesis.pause(); } else { if (recUse() && REC.key && SP.active && !REC.load) { const q = REC.el.play(); q && q.catch(() => { }); } if ('speechSynthesis' in window) { speechSynthesis.resume(); } if (ST.ended && !ST.quizOpen) nextScene(); } updatePlayBtn(); }
function updatePlayBtn() { $('#bPlay').innerHTML = ST.playing ? ICON.pause + '<span>Tạm dừng</span>' : ICON.play + '<span>Phát</span>'; }

/* ---------- QUIZ ---------- */
const plainK = s => s.replace(/\[\[|\]\]|\{\{|\}\}/g, '');
const mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* q.a[0] luôn là đáp án đúng trong dữ liệu; mỗi lần hiện đều được xáo trộn */
function quizCard(q, onDone) {
  const el = document.createElement('div'), ord = mix([0, 1, 2, 3]);
  el.innerHTML = `<div class="qq">${plainK(q.q)}</div><div class="qopts">${ord.map((o, i) => `<button class="qopt" data-o="${o}"><span class="ql">${'ABCD'[i]}</span><span>${plainK(q.a[o])}</span></button>`).join('')}</div><div class="qwhy" role="status" hidden></div>`;
  el.querySelectorAll('.qopt').forEach(b => b.onclick = () => {
    if (el._done) return; el._done = true; const ok = b.dataset.o === '0';
    el.querySelectorAll('.qopt').forEach(x => { x.classList.add(x.dataset.o === '0' ? 'ok' : x === b ? 'bad' : 'dim'); });
    const w = el.querySelector('.qwhy'); w.hidden = false; w.innerHTML = (ok ? '<b class="good">Chính xác!</b> ' : `<b class="wrong">Chưa đúng, đáp án là ${'ABCD'[ord.indexOf(0)]}.</b> `) + plainK(q.why || '');
    sfx(ok ? 'ting' : 'drum'); w.scrollIntoView({ block: 'nearest' }); onDone && onDone(ok);
  });
  return el;
}
function openQuiz(atEnd) {
  const Q = S.spec.quiz; if (!Q.length) return; ST.quizOpen = true; stopSpeech();
  const ov = $('#quizOv'); ov.hidden = false; ov.onclick = ev => ev.stopPropagation(); let i = 0, good = 0;
  const leave = () => { closeQuiz(); if (atEnd) { ST.playing = true; nextScene(); } };
  const show = () => {
    ov.innerHTML = `<div class="qcard"><div class="qhead">Chốt kiến thức: ${esc(S.spec.title)} · Câu ${i + 1}/${Q.length}</div><div class="qbody"></div><div class="qact"><button id="qSkip" class="ghost">${atEnd ? 'Bỏ qua' : 'Đóng'}</button><button id="qNext" class="primary" disabled>${i + 1 < Q.length ? 'Câu tiếp ▸' : 'Xem kết quả'}</button></div></div>`;
    $('.qbody', ov).append(quizCard(Q[i], ok => { good += ok; $('#qNext').disabled = false; $('#qNext').focus({ preventScroll: true }); }));
    $('#qSkip').onclick = leave; $('#qNext').onclick = () => { i++; i < Q.length ? show() : result(); };
  };
  const result = () => {
    if (good === Q.length) sfx('fanfare');
    ov.innerHTML = `<div class="qcard qres"><div class="qscore">${good}/${Q.length}</div><div class="qq">${good === Q.length ? 'Nắm chắc cảnh này rồi!' : 'Xem lại phần “Bẫy thi” trong Ghi chú rồi thử lại nhé.'}</div><div class="qact"><button id="qSkip" class="ghost">Làm lại</button><button id="qNext" class="primary">${atEnd ? 'Cảnh tiếp ▸' : 'Đóng'}</button></div></div>`;
    $('#qSkip').onclick = () => { i = good = 0; show(); }; $('#qNext').onclick = leave;
  };
  show();
}
function closeQuiz() { ST.quizOpen = false; const ov = $('#quizOv'); if (ov) { ov.hidden = true; ov.innerHTML = ''; } }

/* ---------- NOTES DRAWER ---------- */
let noteTab = 'bay';
function renderNotes() {
  const sp = S.spec, d = $('#notesBody');
  d.innerHTML = `<div class="nh"><div class="nch">${esc(chapter().short)} · Cảnh ${ST.sc + 1}</div><h3>${esc(sp.title)}</h3><div class="nper">${esc(sp.period || '')}</div></div>
  <div class="ntabs" role="tablist">${[['bay', 'Bẫy thi'], ['sach', 'Giáo trình'], ['hoi', 'Trắc nghiệm']].map(x => `<button role="tab" data-n="${x[0]}" aria-selected="${x[0] === noteTab}">${x[1]}</button>`).join('')}</div><div id="npane"></div>`;
  d.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { noteTab = b.dataset.n; renderNotes(); });
  const p = $('#npane');
  if (noteTab === 'bay') {
    const keys = sp.keys.map(k => { const m = k.split(' ≠ '); return m.length === 2 ? `<li class="vs"><span class="va">${markup(m[0], false)}</span><span class="vx">≠</span><span class="vb">${markup(m[1], false)}</span></li>` : `<li>${markup(k, false)}</li>`; }).join('');
    const cards = (sp.cards || []).map(c => `<li><b class="dt">${esc(c[1])}</b>: ${esc(c[2])}</li>`).join('');
    p.innerHTML = `<h4>Từ khoá dễ nhầm và bẫy thi</h4><ul class="keys">${keys}</ul>${cards ? `<h4>Mốc và tác giả trong cảnh</h4><ul class="mlist">${cards}</ul>` : ''}<h4>Lời thuyết minh</h4><div class="say">${sp.subs.map((x, i) => `<button data-b="${i}">${markup(x, false)}</button>`).join('')}</div>`;
    p.querySelectorAll('[data-b]').forEach(b => b.onclick = () => seek(S.starts[+b.dataset.b] + .02));
  } else if (noteTab === 'sach') KHO.book(p, sp.sec, ST.test);
  else { p.innerHTML = '<h4>Trắc nghiệm của mục này</h4>'; [...sp.quiz, ...sp.sec.quiz.map(q => ({ q: q[0], a: q.slice(1, 5), why: q[5] })).filter(q => !sp.quiz.some(z => z.q === q.q))].forEach((q, i) => { const c = quizCard(q); c.className = 'nq'; c.querySelector('.qq').insertAdjacentText('afterbegin', `${i + 1}. `); p.append(c); }); }
}
function seek(t) { stopSpeech(); ST.t = clamp(t, 0, S.dur - .1); SP.beat = -1; ST.shownBeat = -1; ST.ended = false; render(ST.t); }

/* ---------- TIMELINE ---------- */
function buildTimeline() {
  const tl = $('#timeline'); tl.innerHTML = ''; const ch = chapter();
  const durs = ch.scenes.map((sc, i) => lensOf(sc, ch, i).reduce((a, b) => a + b, 0) + .6); const tot = durs.reduce((a, b) => a + b, 0);
  ch.scenes.forEach((sc, i) => { const seg = document.createElement('button'); seg.className = 'seg' + (i === ST.sc ? ' cur' : '') + (SV.done[ch.id + '-' + (i + 1)] ? ' done' : ''); seg.style.flex = durs[i] / tot; seg.title = `${i + 1}. ${sc.title}`; seg.innerHTML = `<i></i><span>${i + 1}</span>`; seg.onclick = (e) => { if (i === ST.sc) { const r = seg.getBoundingClientRect(); const k = (e.clientX - r.left) / r.width; seek(clamp(k, 0, .98) * S.dur); } else loadScene(ST.ch, i); }; tl.appendChild(seg); });
  $('#sceneName').textContent = `${ST.sc + 1}. ${ch.scenes[ST.sc].title}`; centerSeg();
}
function centerSeg() { const tl = $('#timeline'), c = tl.querySelector('.cur'); if (c && tl.scrollWidth > tl.clientWidth) tl.scrollLeft = c.offsetLeft - tl.offsetLeft - tl.clientWidth / 2 + c.offsetWidth / 2; }
function updateProgress(t) { const cur = $('#timeline .seg.cur i'); if (cur) cur.style.width = (100 * t / S.dur).toFixed(2) + '%'; const m = Math.floor(t / 60), s = Math.floor(t % 60); $('#tcode').textContent = `${m}:${String(s).padStart(2, '0')} / ${Math.floor(S.dur / 60)}:${String(Math.floor(S.dur % 60)).padStart(2, '0')}`; }
function syncProg() { const n = CHAPTERS.reduce((a, c) => a + c.scenes.length, 0), k = Object.keys(SV.done).length; $('#pBar').style.width = (100 * k / n) + '%'; $('#pTxt').textContent = `${k}/${n} cảnh`; }
function updateTabs() { document.querySelectorAll('.tab').forEach((b, i) => b.classList.toggle('on', i === ST.ch)); }

/* ---------- UI ---------- */
const ICON = {
  play: '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5v14L9 12z" fill="currentColor"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5v14l11-7z" fill="currentColor"/></svg>',
};
let toastT; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3200); }
function setToggle(id, on) { const b = $(id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }
function initUI() {
  const tabs = $('#tabs'); CHAPTERS.forEach((c, i) => { const b = document.createElement('button'); b.className = 'tab'; b.innerHTML = `<b>${c.short}</b><span>${c.range}</span>`; b.onclick = () => loadScene(i, 0); tabs.appendChild(b); });
  $('#bPrev').innerHTML = ICON.prev; $('#bNext').innerHTML = ICON.next;
  $('#bPlay').onclick = () => setPlaying(!ST.playing);
  $('#bPrev').onclick = prevScene; $('#bNext').onclick = () => { ST.playing = ST.playing || false; nextScene(); };
  $('#speed').onchange = e => { ST.speed = +e.target.value; if (REC.el) REC.el.playbackRate = recRate(); };
  $('#bVoice').onclick = () => { ST.voice = !ST.voice; setToggle('#bVoice', ST.voice); if (!ST.voice) stopSpeech(); else { SP.beat = -1; if (!recUse() && !pickVoice()) toast('Trình duyệt chưa có sẵn giọng tiếng Việt — đang thử giọng vi-VN mặc định.'); } };
  $('#bSfx').onclick = () => { ST.sfx = !ST.sfx; setToggle('#bSfx', ST.sfx); if (ST.sfx) { audio(); sfx('ting'); } };
  $('#bTest').onclick = () => { ST.test = !ST.test; setToggle('#bTest', ST.test); document.body.classList.toggle('testmode', ST.test); ST.shownBeat = -1; if (noteTab === 'sach') renderNotes(); toast(ST.test ? 'Tự kiểm tra: từ khoá, tác giả, mốc năm bị che vài giây để bạn đoán trước.' : 'Đã tắt Tự kiểm tra.'); };
  $('#bQuizEnd').onclick = () => { ST.quizEnd = !ST.quizEnd; setToggle('#bQuizEnd', ST.quizEnd); };
  $('#bNotes').onclick = () => { document.body.classList.toggle('notes'); setToggle('#bNotes', document.body.classList.contains('notes')); fit(); setTimeout(fit, 330); };
  $('#bCloseNotes').onclick = () => { document.body.classList.remove('notes'); setToggle('#bNotes', false); fit(); setTimeout(fit, 330); };
  $('#bQuizNow').onclick = () => { setPlaying(false); openQuiz(false); };
  $('#bLab').onclick = () => { setPlaying(false); KHO.lab(S.spec.sec); };
  $('#bExam').onclick = () => { setPlaying(false); KHO.exam(); };
  $('#mClose').onclick = () => KHO.close();
  const dark = matchMedia('(prefers-color-scheme:dark)').matches; const th = t => { document.documentElement.dataset.theme = t; $('#bTheme').setAttribute('aria-label', t === 'dark' ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'); KHO.theme(t); }; th(SV.theme || (dark ? 'dark' : 'light')); $('#bTheme').onclick = () => { SV.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; save(); th(SV.theme); };
  syncProg();
  $('#bFull').onclick = () => { const el = $('#screen'); try { if (document.fullscreenElement) document.exitFullscreen(); else { const r = (el.requestFullscreen || el.webkitRequestFullscreen).call(el); if (r && r.catch) r.catch(() => toast('Trình xem này không cho phép toàn màn hình.')); } } catch (er) { toast('Trình xem này không cho phép toàn màn hình.'); } };
  $('#frame').addEventListener('click', e => { if (e.target.closest('.mcard') || e.target.closest('#quizOv') || e.target.closest('#startOv')) return; if (!ST.started) return; const k = e.target.closest('[data-seek]'); if (k) { const t = +k.dataset.seek; if (ST.t < t || ST.t - t > 9) { seek(t + .5); if (!ST.playing) setPlaying(true); return; } } setPlaying(!ST.playing); });
  $('#bMore').onclick = () => { const m = $('#more'); m.hidden = !m.hidden; $('#bMore').setAttribute('aria-expanded', !m.hidden); fit(); };
  document.addEventListener('keydown', e => { if (ST.modal) { if (e.key === 'Escape') KHO.close(); return; } if (e.ctrlKey || e.metaKey || e.altKey || !ST.started || ST.quizOpen) return; if (e.target.tagName === 'BUTTON' && e.code === 'Space') return; if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return; if (e.code === 'Space') { e.preventDefault(); setPlaying(!ST.playing); } else if (e.key === 'ArrowRight') nextScene(); else if (e.key === 'ArrowLeft') prevScene(); else if (e.key === 'n' || e.key === 'N') $('#bNotes').click(); else if (e.key === 't' || e.key === 'T') $('#bTest').click(); else if (e.key === 'v' || e.key === 'V') $('#bVoice').click(); });
  $('#voiceSel').onchange = ev => { const rec = ev.target.value === '*', t = S ? ST.t / S.dur : 0; stopSpeech(); REC.on = rec; REC.miss = 0; try { localStorage.setItem('dggd.voice2', rec ? 'thu' : 'may'); } catch (er) { } loadScene(ST.ch, ST.sc); seek(S.starts[beatAt(t * S.dur)] + .01); if (rec) { recUnlock(); toast('Đã đổi sang giọng thu sẵn.'); return; } const v = viVoices().find(x => x.name === ev.target.value); if (v) { SP.voice = v; try { localStorage.setItem('dggd.voice', v.name); } catch (er) { } SP.beat = -1; stopSpeech(); toast('Đã đổi giọng: ' + v.name); } };
  $('#voiceRate').onchange = ev => { SP.rate = +ev.target.value; if (REC.el) REC.el.playbackRate = recRate(); try { localStorage.setItem('dggd.rate', ev.target.value); } catch (er) { } };
  try { const r = localStorage.getItem('dggd.rate'); if (r) { SP.rate = +r; $('#voiceRate').value = r; } } catch (er) { }
  if ('speechSynthesis' in window) pickVoice();
  $('#voiceHelp').onclick = () => toast('Nên để “Cô Mai, thầy Nam ★”: giọng thu sẵn, máy nào cũng nghe như nhau. Các giọng ghi “của máy” tuỳ thiết bị, có thể khó nghe.');
  setToggle('#bVoice', ST.voice); setToggle('#bSfx', ST.sfx); setToggle('#bQuizEnd', ST.quizEnd);
  // start overlay chapter buttons
  const sl = $('#startList'); CHAPTERS.forEach((c, i) => { const b = document.createElement('button'); b.innerHTML = `<b>${c.short}</b><span>${c.name}</span><em>${c.scenes.length} cảnh</em>`; b.onclick = () => start(i); sl.appendChild(b); });
  $('#startGo').onclick = () => start(ST.ch);
  window.addEventListener('resize', fit); fit();
  // hash
  const m = location.hash.match(/#(\w+)-(\d+)/); let ci = 0, si = 0; if (m) { const k = CHAPTERS.findIndex(c => c.id === m[1]); if (k >= 0) { ci = k; si = clamp(+m[2] - 1, 0, CHAPTERS[k].scenes.length - 1); } }
  loadScene(ci, si, false);
}
function start(ci) { ST.started = true; $('#startOv').hidden = true; audio(); if (AU.ctx && AU.ctx.state === 'suspended') AU.ctx.resume(); if (recUse()) recUnlock(); else if (ST.voice && 'speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(' '); u.lang = 'vi-VN'; speechSynthesis.speak(u); if (!pickVoice()) setTimeout(() => { if (!pickVoice()) toast('Không thấy giọng đọc tiếng Việt trên máy này — phụ đề vẫn chạy đầy đủ. Có thể tắt nút “Giọng đọc”.'); }, 1200); } if (ci !== ST.ch || ST.t > 0) loadScene(ci, 0, true); else setPlaying(true); }
function fit() {
  const fr = $('#frame'), sb = $('#subs'), fs = !!document.fullscreenElement, W = fs ? innerWidth : $('#stageWrap').getBoundingClientRect().width;
  const port = W < 640 && innerHeight > innerWidth; if (port !== PORT) { PORT = port; film.setAttribute('viewBox', port ? '335 20 930 1262' : '0 0 1600 900'); if (S) { const t = ST.t; S = buildScene(chapter().scenes[ST.sc], chapter(), ST.sc); render(t); } }
  const ratio = port ? 1262 / 930 : 9 / 16; let w = W; const top = fs ? 0 : Math.max(0, fr.getBoundingClientRect().top + scrollY);
  const subH = () => port ? 130 : Math.max(13, w / 62) * 1.42 * 3 + 16;
  if (!port) for (let i = 0; i < 3; i++) { const av = innerHeight - top - (fs ? 0 : $('#controls').offsetHeight + 16) - subH(); if (w * ratio > av && av > 170) w = av / ratio; }
  w = Math.min(W, Math.max(Math.min(W, 320), w));
  fr.style.width = sb.style.width = w + 'px'; fr.style.height = w * ratio + 'px'; sb.style.minHeight = subH() + 'px'; document.documentElement.style.setProperty('--fw', w + 'px');
}
document.addEventListener('fullscreenchange', () => setTimeout(fit, 50));
new ResizeObserver(() => fit()).observe(document.documentElement);
(async () => { try { await Promise.race([Promise.all(['600', '700'].flatMap(w => [`${w} 20px Lexend`]).map(f => document.fonts.load(f, 'Đánh giá ệ'))), new Promise(r => setTimeout(r, 2500))]); } catch (e) { } fit(); initUI(); requestAnimationFrame(tick); })();
window.addEventListener('hashchange', () => { const m = location.hash.match(/#(\w+)-(\d+)/); if (!m) return; const k = CHAPTERS.findIndex(c => c.id === m[1]); if (k < 0) return; const si = clamp(+m[2] - 1, 0, CHAPTERS[k].scenes.length - 1); if (k !== ST.ch || si !== ST.sc) loadScene(k, si); });

