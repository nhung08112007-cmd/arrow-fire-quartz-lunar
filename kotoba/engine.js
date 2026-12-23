'use strict';
/* ===== Logic game: âm thanh, gõ kana, thẻ từ, quiz, hội thoại, nhiệm vụ, sổ tay ===== */

/* ---------- Âm thanh ---------- */
let AC = null;
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function tone(f, t, d, type = 'square', v = .05) {
  const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + t + d);
  o.connect(g); g.connect(a.destination); o.start(a.currentTime + t); o.stop(a.currentTime + t + d + .02);
}
function sfx(k) {
  if (!SAVE.set.sfx) return;
  const m = { ok: () => { tone(660, 0, .09); tone(990, .08, .14); }, no: () => tone(200, 0, .2, 'sawtooth', .04), tap: () => tone(520, 0, .05), pop: () => tone(880, 0, .07, 'triangle', .07), up: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .18)) };
  try { m[k] && m[k](); } catch (e) { }
}
let musicT = null, mstep = 0;
function music() {
  clearInterval(musicT); musicT = null; if (!SAVE.set.music || !ac()) return;
  const SC5 = [0, 2, 4, 7, 9], f = m => 440 * Math.pow(2, (m - 69) / 12);
  musicT = setInterval(() => {
    if (!SAVE.set.music) return; const base = [60, 57, 53, 55][(mstep >> 3) % 4];
    tone(f(base + 12 + SC5[(mstep * 3 + (mstep >> 2)) % 5]), 0, .5, 'triangle', .03);
    if (mstep % 8 === 0) tone(f(base - 12), 0, 1.6, 'sine', .05); mstep++;
  }, 320);
}
let jaVoice = null;
function pickVoice() { try { jaVoice = speechSynthesis.getVoices().find(v => /^ja/i.test(v.lang)) || null; } catch (e) { } }
try { speechSynthesis.onvoiceschanged = pickVoice; pickVoice(); } catch (e) { }
function speak(text) {
  if (!SAVE.set.voice) return;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/[＿]+/g, '').replace(/<[^>]+>/g, '')); u.lang = 'ja-JP'; if (jaVoice) u.voice = jaVoice; u.rate = .85; speechSynthesis.speak(u); } catch (e) { }
}

/* ---------- Gõ romaji → kana ---------- */
const RM = {};
('a あ i い u う e え o お ka か ki き ku く ke け ko こ sa さ shi し si し su す se せ so そ ta た chi ち ti ち tsu つ tu つ te て to と na な ni に nu ぬ ne ね no の ha は hi ひ fu ふ hu ふ he へ ho ほ ma ま mi み mu む me め mo も ya や yu ゆ yo よ ra ら ri り ru る re れ ro ろ wa わ wo を ga が gi ぎ gu ぐ ge げ go ご za ざ ji じ zi じ zu ず ze ぜ zo ぞ da だ di ぢ du づ de で do ど ba ば bi び bu ぶ be べ bo ぼ pa ぱ pi ぴ pu ぷ pe ぺ po ぽ ' +
  'kya きゃ kyu きゅ kyo きょ sha しゃ shu しゅ sho しょ sya しゃ syu しゅ syo しょ cha ちゃ chu ちゅ cho ちょ tya ちゃ tyu ちゅ tyo ちょ nya にゃ nyu にゅ nyo にょ hya ひゃ hyu ひゅ hyo ひょ mya みゃ myu みゅ myo みょ rya りゃ ryu りゅ ryo りょ gya ぎゃ gyu ぎゅ gyo ぎょ ja じゃ ju じゅ jo じょ jya じゃ jyu じゅ jyo じょ zya じゃ zyu じゅ zyo じょ fa ふぁ fi ふぃ fe ふぇ fo ふぉ che ちぇ she しぇ je じぇ we うぇ wi うぃ thi てぃ dhi でぃ bya びゃ byu びゅ byo びょ pya ぴゃ pyu ぴゅ pyo ぴょ xtu っ ltu っ xtsu っ').split(' ')
  .forEach((v, i, a) => { if (i % 2 === 0) RM[v] = a[i + 1]; });
function toKana(s, final) {
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i], lc = c.toLowerCase();
    if (!/[a-z'\-]/i.test(c)) { out += c; i++; continue; }
    if (c === '-') { out += 'ー'; i++; continue; }
    if (c === "'") { i++; continue; }
    if (lc !== 'n' && /[bcdfghjklmpqrstvwxyz]/.test(lc) && (s[i + 1] || '').toLowerCase() === lc) { out += 'っ'; i++; continue; }
    if (lc === 'n') {
      const nx = (s[i + 1] || '').toLowerCase();
      if (nx === 'n') { const n2 = (s[i + 2] || '').toLowerCase(); if (/[aiueoy]/.test(n2)) { out += 'ん'; i++; } else { out += 'ん'; i += 2; } continue; }
      if (nx === "'") { out += 'ん'; i += 2; continue; }
      if (nx === '') { if (final) { out += 'ん'; } else out += c; i++; continue; }
      if (!/[aiueoy]/.test(nx)) { out += 'ん'; i++; continue; }
    }
    let m = null;
    for (let n = 3; n >= 1; n--) { const seg = s.substr(i, n).toLowerCase(); if (RM[seg]) { m = [RM[seg], n]; break; } }
    if (m) { out += m[0]; i += m[1]; } else { out += c; i++; }
  }
  return out;
}
const kata2hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const ROWV = { 'あ': 'あかさたなはまやらわがざだばぱぁゃ', 'い': 'いきしちにひみりぎじぢびぴぃ', 'う': 'うくすつぬふむゆるぐずづぶぷゅ', 'え': 'えけせてねへめれげぜでべぺぇ', 'お': 'おこそとのほもよろをごぞどぼぽょぉ' };
function canon(s) {
  s = kata2hira(s).replace(/[\s　〜、。・]/g, '').replace(/てぃ/g, 'ち').replace(/でぃ/g, 'ぢ'); let o = '';
  for (const ch of s) {
    if (ch === 'ー') { let v = ''; const last = o.slice(-1); for (const k in ROWV) if (ROWV[k].includes(last)) v = k; o += v || 'ー'; } else o += ch;
  }
  return o.replace(/([おこそとのほもよろをごぞどぼぽょ])う/g, '$1お').replace(/([えけせてねへめれげぜでべぺ])い/g, '$1え');
}
/* Kana → romaji, tách trợ từ は を へ để đọc đúng wa, o, e */
const KR = {}; for (const k in RM) if (!KR[RM[k]]) KR[RM[k]] = k; Object.assign(KR, { 'ぢ': 'ji', 'づ': 'zu', 'を': 'o', 'てぃ': 'ti', 'でぃ': 'di' });
function kr(s) {
  s = kata2hira(s); let o = '', dbl = false;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === 'っ') { dbl = true; continue; } if (s[i] === 'ー') { o += o.slice(-1); continue; }
    let m = KR[s.substr(i, 2)]; if (m && s[i + 1]) i++; else m = s[i] === 'ん' ? (/[あいうえおやゆよ]/.test(s[i + 1] || '') ? "n'" : 'n') : KR[s[i]] || s[i];
    if (dbl) { m = (m.startsWith('ch') ? 't' : m[0]) + m; dbl = false; } o += m;
  }
  return o;
}
let KNOWN = null;
function toRomaji(jp) {
  if (!KNOWN) { KNOWN = new Set(W.map(w => w.kana)); if (typeof N5V !== 'undefined') for (const n in N5V) (N5V[n].v + '\n' + N5V[n].r).split('\n').forEach(l => l.split('|')[0].split(' ').forEach(k => KNOWN.add(k))); ['ハナさん', 'コトさん', 'せんせい', 'コト', 'ハナ', 'なに', 'の'].forEach(k => KNOWN.add(k)); }
  const word = t => {
    let m; if (KNOWN.has(t)) return kr(t);
    if ((m = t.match(/^(.+?)(です|でした|でしょう)(か|ね|よ|から|が)?$/))) return word(m[1]) + ' ' + kr(m[2]) + (m[3] ? ' ' + (kr(m[3])) : '');
    if ((m = t.match(/^(.+(?:ます|ました|ません))(か|ね|よ|から|が)$/))) return kr(m[1]) + ' ' + kr(m[2]);
    if (t.length > 1 && t.endsWith('は')) return word(t.slice(0, -1)) + ' wa'; if (t.length > 1 && t.endsWith('を')) return word(t.slice(0, -1)) + ' o'; if (t.length > 1 && t.endsWith('へ')) return word(t.slice(0, -1)) + ' e';
    if ((m = t.match(/^(.+)じゃ$/)) && KNOWN.has(m[1])) return kr(m[1]) + ' ja';
    if ((m = t.match(/^(.+[てで])も$/))) return kr(m[1]) + ' mo';
    if ((m = t.match(/^(.+?)(から|まで|より|だけ|[がにでともやのな])$/)) && KNOWN.has(m[1])) return kr(m[1]) + ' ' + kr(m[2]);
    return kr(t);
  };
  return jp.replace(/[ぁ-ゖァ-ヶー]+/g, word).replace(/。/g, '. ').replace(/、/g, ', ').replace(/？/g, '? ').replace(/！/g, '! ').replace(/[「」]/g, '"').replace(/〜/g, '~').replace(/ +/g, ' ').trim();
}
function bindKana(inp, onEnter) {
  inp.addEventListener('input', e => { if (e.isComposing) return; const v = toKana(inp.value); if (v !== inp.value) inp.value = v; });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); inp.value = toKana(inp.value, true); onEnter && onEnter(inp.value); } });
}
const PARTS = ['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'も', 'か'];
const joinJP = t => t.map(x => PARTS.includes(x) ? x + ' ' : x).join('').trim();

/* ---------- HUD, toast, modal ---------- */
const lvl = () => Math.floor(SAVE.xp / 100) + 1;
function updateHUD() {
  const P = PLACES[CUR], n = Object.keys(SAVE.words).length;
  $('#h-place').innerHTML = P.icon + ' ' + furi(P.jp); $('#h-vi').textContent = P.vi;
  $('#h-words').textContent = n + '/' + W.length; $('#h-wbar').style.width = (n / W.length * 100) + '%';
  $('#h-lv').textContent = lvl(); $('#h-xp').textContent = SAVE.xp; $('#h-xbar').style.width = (SAVE.xp % 100) + '%';
  $('#kotoimg').src = sprURL(KOTO_SPR[stageIdx()], 4);
  const d = dueList().length, b = $('#b-due'); b.hidden = !d; b.textContent = d;
  document.body.classList.toggle('nofuri', SAVE.set.furi === false); $('#dock').classList.toggle('nv', !SAVE.set.vi);
}
function toast(t) { const e = el('div', 'tst', t); $('#toast').appendChild(e); setTimeout(() => e.remove(), 3100); }
function award(xp, msg) { const b = lvl(); SAVE.xp += xp; save(); updateHUD(); if (lvl() > b) { toast('🎉 Lên cấp ' + lvl() + '!'); sfx('up'); } else if (msg) toast(msg); }

const modalEl = $('#modal');
let modalClose = null;
function openModal(html, opt = {}) {
  modalEl.innerHTML = ''; const box = el('div', 'box', html); modalEl.appendChild(box); modalEl.hidden = false; modalClose = opt.onClose || null;
  modalEl.onclick = e => { if (e.target === modalEl && !opt.lock) closeModal(); };
  const x = box.querySelector('.x'); if (x) x.onclick = () => closeModal();
  return box;
}
function closeModal() { modalEl.hidden = true; modalEl.innerHTML = ''; const f = modalClose; modalClose = null; if (f) f(); }
const xbtn = '<button class="x" aria-label="Đóng">✕</button>';

/* ---------- Thẻ từ ---------- */
function cardHTML(w, label) {
  if (w.p === 'n5') return n5CardHTML(w, label);
  const lv = w.L ? `<span class="chip">Bài ${w.L}</span> ` : '<span class="chip">Từ thêm</span> ';
  return `${xbtn}<div class="cardtop"><img class="pix" src="${sprURL(w.id, 8)}" alt=""><div>
    <div>${lv}<span class="chip">${furi(PLACES[w.p].jp)}</span></div>
    <div class="kana jp keep">${wordRuby(w)}</div>
    <div style="font-size:22px;font-weight:800">${w.vi}</div>
    ${w.hv ? `<span class="hv">Hán Việt: ${w.hv}</span>` : ''}</div></div>
    <div class="exbox"><div class="jp" style="font-size:20px">${furi(w.ex[0])}</div><div class="vi">${w.ex[1]}</div></div>
    <div class="mn">💡 <b>Mẹo nhớ:</b> ${w.mn}</div>
    <div class="row"><button class="btn" id="c-hear">🔊 Nghe từ</button><button class="btn" id="c-ex">🔊 Nghe câu</button>${label ? `<button class="btn pri" id="c-go">${label}</button>` : ''}</div>`;
}
function cardPromise(w, label) {
  return new Promise(res => {
    const box = openModal(cardHTML(w, label), { lock: true, onClose: () => res(false) });
    box.querySelector('#c-hear').onclick = () => speak(w.kana); box.querySelector('#c-ex').onclick = () => speak((exampleOf(w) || [w.kana])[0]);
    const go = box.querySelector('#c-go'); if (go) go.onclick = () => { modalClose = null; res(true); };
    setTimeout(() => speak(w.kana), 300);
  });
}
function showInfo(w) { const box = openModal(cardHTML(w)); box.querySelector('#c-hear').onclick = () => speak(w.kana); box.querySelector('#c-ex').onclick = () => speak((exampleOf(w) || [w.kana])[0]); }

/* ---------- Quiz một từ → Promise<true|false|null(đóng)> ---------- */
function distract(w, n, sameScript) {
  const isK = x => /[ァ-ヶ]/.test(x.kana);
  let pool = shuffle(W.filter(x => x.p !== 'n5' && x.id !== w.id && (!sameScript || isK(x) === isK(w))));
  pool = pool.sort((a, b) => (b.p === w.p) - (a.p === w.p) + (Math.random() - .5) * .8);
  return pool.slice(0, n);
}
function quizWord(w, kind, hint) {
  if (w.p === 'n5') return n5Quiz(w, kind);
  return new Promise(res => {
    let html, tries = 0, done = false;
    const head = { pickSprite: 'Chọn hình đúng', listen: 'Nghe và chọn hình', pickKana: 'Đây là từ nào?', type: 'Gõ lại từ này' }[kind];
    if (kind === 'pickSprite' || kind === 'listen') {
      const opts = shuffle([w, ...distract(w, 2)]);
      html = `${xbtn}<h2>${head}</h2><div class="qbig">${kind === 'listen' ? '<button class="btn" id="q-hear">🔊 Nghe lại</button>' : `<div class="kana jp">${wordRuby(w)}</div>${hint ? `<div class="vi" style="opacity:1">${w.vi}</div>` : ''}<button class="btn sm" id="q-hear">🔊</button>`}</div>
        <div class="qopts">${opts.map(o => `<button class="btn" data-id="${o.id}"><img src="${sprURL(o.id, 6)}" alt=""></button>`).join('')}</div><div id="q-res"></div>`;
    } else if (kind === 'pickKana') {
      const opts = shuffle([w, ...distract(w, 3, true)]);
      html = `${xbtn}<h2>${head}</h2><div class="qbig"><img class="pix" src="${sprURL(w.id, 8)}" style="width:110px;height:110px;object-fit:contain;background:#9ecbff;border:3px solid #1b1464;padding:6px" alt=""><div class="vi" style="opacity:1">${w.vi}</div></div>
        <div class="qopts">${opts.map(o => `<button class="btn" data-id="${o.id}"><span class="jp" style="font-size:22px">${o.kana}</span></button>`).join('')}</div><div id="q-res"></div>`;
    } else {
      const k = /[ァ-ヶ]/.test(w.kana);
      html = `${xbtn}<h2>${head}</h2><div class="qbig"><img class="pix" src="${sprURL(w.id, 8)}" style="width:110px;height:110px;object-fit:contain;background:#9ecbff;border:3px solid #1b1464;padding:6px" alt=""><div style="font-weight:800;font-size:18px">${w.vi}</div>
        <div class="vi">${k ? 'Từ này viết bằng <b>katakana</b>. ' : ''}Gõ bằng bàn phím thường, chữ tự thành kana. Từ có ー thì gõ dấu “-”.</div>
        <input class="kin jp" id="q-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="gõ ở đây…"><button class="btn pri" id="q-ok">Kiểm tra</button></div><div id="q-res"></div>`;
    }
    const box = openModal(html, { lock: true, onClose: () => { if (!done) res(null); } });
    const hear = box.querySelector('#q-hear'); if (hear) hear.onclick = () => speak(w.kana);
    if (kind === 'listen' || kind === 'pickSprite') setTimeout(() => speak(w.kana), 250);
    const finish = ok => {
      if (done) return; done = true; sfx(ok ? 'ok' : 'no');
      const r = box.querySelector('#q-res');
      r.innerHTML = `<div class="res ${ok ? 'ok' : 'no'}">${ok ? '✅ Đúng rồi!' : '❌ Chưa đúng.'} <b class="jp keep">${wordRuby(w)}</b> = ${w.vi}${w.hv ? ` <small>(${w.hv})</small>` : ''}</div><div class="row"><button class="btn" id="q-ex">🔊</button><button class="btn pri" id="q-next">Tiếp tục ▶</button></div>`;
      r.querySelector('#q-ex').onclick = () => speak(w.kana);
      r.querySelector('#q-next').onclick = () => { modalClose = null; res(ok); };
      speak(w.kana);
    };
    if (kind === 'type') {
      const inp = box.querySelector('#q-in'), chk = () => {
        if (done) return; const v = canon(toKana(inp.value, true));
        if (!v) return; if (v === canon(w.kana)) { inp.disabled = true; finish(true); return; }
        tries++; sfx('no'); inp.classList.add('bad'); inp.value = '';
        if (tries >= 2) { inp.disabled = true; finish(false); } else box.querySelector('#q-res').innerHTML = `<div class="res no">Gần rồi, thử lại! Từ có ${[...w.kana].length} ký tự, bắt đầu bằng <b class="jp">${w.kana[0]}</b>.</div>`;
      };
      bindKana(inp, chk); box.querySelector('#q-ok').onclick = chk; setTimeout(() => inp.focus(), 50);
    } else {
      box.querySelectorAll('.qopts .btn').forEach(b => b.onclick = () => {
        if (done) return; const ok = b.dataset.id === w.id;
        box.querySelectorAll('.qopts .btn').forEach(x => { x.disabled = true; if (x.dataset.id === w.id) x.classList.add('good'); });
        if (!ok) b.classList.add('bad'); finish(ok);
      });
    }
  });
}

/* ---------- Học từ mới / ôn từ ---------- */
let BUSY = false;
async function learnFlow(id) {
  if (BUSY) return; BUSY = true;
  try {
    const w = WORD[id]; let first = true;
    for (; ;) {
      const go = await cardPromise(w, first ? 'Thử nhớ →' : 'Thử lại →'); if (!go) { closeModal(); return; }
      const r = await quizWord(w, 'pickSprite', first); first = false;
      if (r === null) { closeModal(); return; }
      if (r) break;
    }
    closeModal(); learnWord(id); burstObj(id); sfx('up'); award(10, `🌈 Đã nhặt lại: ${w.kana} (${w.vi})`);
    afterLearn();
  } finally { BUSY = false; }
}
function kindFor(box) { return box <= 1 ? 'pickKana' : box === 2 ? 'pickSprite' : box === 3 ? 'listen' : 'type'; }
async function reviewOne(id) {
  const w = WORD[id], s = SAVE.words[id]; const r = await quizWord(w, kindFor(s.box));
  if (r === null) return null; grade(id, r); if (r) { award(5); if (SC.P.objs.some(o => o.id === id)) burstObj(id); } return r;
}
async function reviewFlow(id) {
  if (BUSY) return; BUSY = true;
  try { const r = await reviewOne(id); closeModal(); if (r) toast('☀ Sương tan rồi: ' + WORD[id].kana); updateHUD(); } finally { BUSY = false; }
}
async function reviewSession() {
  if (BUSY || MODE.lock) return;
  let list = dueList().slice(0, 8), free = false;
  if (!list.length) {
    const l = Object.keys(SAVE.words); if (!l.length) { toast('Chưa có từ nào để ôn. Hãy bấm vào bóng xám trước nhé!'); return; }
    list = shuffle(l.map(i => WORD[i])).slice(0, 5); free = true; toast('Không có từ nào bị sương – ôn tự do nhé!');
  }
  BUSY = true; let ok = 0, n = 0;
  try {
    for (const w of list) {
      let r; if (free) { r = await quizWord(w, kindFor(SAVE.words[w.id].box)); } else r = await reviewOne(w.id);
      if (r === null) break; n++; if (r) ok++; if (free && r) award(2);
    }
    if (n) { openModal(`${xbtn}<h2>Hết lượt ôn tập!</h2><div style="font-size:18px">Đúng <b>${ok}/${n}</b> từ.${ok === n ? ' Hoàn hảo! 🌟' : ' Những từ sai sẽ quay lại sớm để bạn nhớ chắc hơn.'}</div><div class="row"><button class="btn pri" id="r-ok">OK</button></div>`).querySelector('#r-ok').onclick = closeModal; if (ok === n) sfx('up'); }
    else closeModal();
  } finally { BUSY = false; updateHUD(); }
}

/* ---------- Dock (hộp thoại) ---------- */
const dk = { head: $('#dk-head'), body: $('#dk-body'), foot: $('#dk-foot') };
let NEXT = null;
function setHead(who, extra) {
  dk.head.innerHTML = '';
  if (who) { const w = WHO[who]; dk.head.appendChild(el('span', 'tag jp', `${furi(w.n)} <small style="font-weight:600">· ${w.vi}</small>`)); }
  if (extra) dk.head.appendChild(el('span', 'vi', extra));
  const sp = el('span'); sp.style.flex = '1'; dk.head.appendChild(sp);
  const cr = el('button', 'chip' + (SAVE.set.furi !== false ? ' on' : ''), 'Furigana'), cv2 = el('button', 'chip' + (SAVE.set.vi ? ' on' : ''), 'Dịch');
  cr.onclick = () => { SAVE.set.furi = SAVE.set.furi === false; cr.classList.toggle('on'); save(); updateHUD(); };
  cv2.onclick = () => { SAVE.set.vi = !SAVE.set.vi; cv2.classList.toggle('on'); save(); updateHUD(); };
  dk.head.append(cr, cv2);
}
function lock(on) { MODE.lock = on; document.body.classList.toggle('locked', on); if (!on) { MODE.reveal = false; MODE.pick = null; MODE.hint = null; SPEAKER = null; NEXT = null; } }
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && NEXT && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '') && modalEl.hidden) { e.preventDefault(); NEXT(); }
});

function sayStep(st) {
  return new Promise(res => {
    SPEAKER = st.who; setHead(st.who); sfx('tap');
    dk.body.innerHTML = `<div class="jp line" id="tx"></div><div class="vi">${st.vi || ''}</div>`;
    dk.foot.innerHTML = '<button class="btn sm" id="d-hear">🔊 Nghe</button><button class="btn pri" id="d-next">▶ Tiếp</button>';
    const tx = $('#tx'), full = st.jp || '', atoms = furi(full).match(/<ruby>.*?<\/ruby>|[^]/g) || []; let i = 0, typing = true;
    const timer = setInterval(() => { i++; tx.innerHTML = atoms.slice(0, i).join(''); if (i >= atoms.length) { typing = false; clearInterval(timer); } }, 24);
    const fin = () => { if (typing) { clearInterval(timer); tx.innerHTML = atoms.join(''); typing = false; } else { NEXT = null; res(); } };
    NEXT = fin; $('#d-next').onclick = fin; $('#d-hear').onclick = () => speak(full); speak(full);
  });
}
function narrStep(st) {
  return new Promise(res => {
    SPEAKER = null; setHead('koto'); dk.body.innerHTML = `<div class="narr">${st.vi}</div>`;
    dk.foot.innerHTML = '<button class="btn pri" id="d-next">▶ Tiếp</button>'; NEXT = () => { NEXT = null; res(); }; $('#d-next').onclick = NEXT;
  });
}
function tipStep(t) {
  return new Promise(res => {
    SPEAKER = 'koto'; setHead('koto'); dk.body.innerHTML = `<div class="tip">💡 ${t}</div>`; dk.foot.innerHTML = '<button class="btn pri" id="d-next">▶ Tiếp</button>';
    NEXT = () => { NEXT = null; res(); }; $('#d-next').onclick = NEXT;
  });
}
async function choiceStep(st) {
  const opts = shuffle(st.opts.map(o => ({ ...o })));
  for (; ;) {
    const pick = await new Promise(res => {
      SPEAKER = 'me'; setHead('me'); dk.foot.innerHTML = '';
      dk.body.innerHTML = `<div style="font-size:15px;font-weight:800">${st.q}</div><div class="opts">${opts.map((o, i) => `<button class="opt ${o.dead ? 'dead' : ''}" data-i="${i}"><span class="jp">${furi(o.jp)}</span><small class="vi">${o.vi}</small></button>`).join('')}</div>`;
      dk.body.querySelectorAll('.opt').forEach(b => b.onclick = () => res(opts[+b.dataset.i]));
    });
    if (pick.ok) { sfx('ok'); await sayStep({ who: 'me', jp: pick.jp, rm: pick.rm, vi: pick.vi }); return; }
    sfx('no'); pick.dead = true; if (pick.reply) await sayStep(pick.reply); if (pick.tip) await tipStep(pick.tip);
  }
}
function buildStep(st) {
  return new Promise(res => {
    SPEAKER = 'me'; setHead('me', 'Ghép câu'); let bank = shuffle(st.tokens.concat(st.extra || [])).map((t, i) => ({ t, i, used: false })), ans = [];
    const render = msg => {
      dk.body.innerHTML = `<div style="font-weight:800">${st.vi}</div><div class="tiles ans jp">${ans.map((a, k) => `<button class="tile" data-k="${k}">${furi(a.t)}</button>`).join('')}</div><div class="tiles jp">${bank.map((b, i) => `<button class="tile ${b.used ? 'used' : ''}" data-i="${i}">${furi(b.t)}</button>`).join('')}</div><div id="b-msg" class="vi" style="opacity:1">${msg || '&nbsp;'}</div>`;
      dk.body.querySelectorAll('.ans .tile').forEach(b => b.onclick = () => { const a = ans.splice(+b.dataset.k, 1)[0]; bank[a.i0].used = false; sfx('tap'); render(); });
      dk.body.querySelectorAll('.tiles:not(.ans) .tile').forEach(b => b.onclick = () => { const i = +b.dataset.i; bank[i].used = true; ans.push({ t: bank[i].t, i0: i }); sfx('tap'); speak(bank[i].t); render(); });
    };
    render(); dk.foot.innerHTML = '<button class="btn pri" id="b-ok">Kiểm tra</button>';
    $('#b-ok').onclick = async () => {
      const got = ans.map(a => a.t).join(''), want = st.tokens.join('');
      if (got === want) { sfx('ok'); const sentence = joinJP(st.tokens) + '。'; await sayStep({ who: 'me', jp: sentence, rm: st.rm, vi: st.vi }); res(); }
      else { sfx('no'); render(ans.length < st.tokens.length ? 'Chưa đủ từ. Còn thiếu vài mảnh nữa nhé.' : `Chưa đúng thứ tự. Gợi ý: câu bắt đầu bằng 「${furi(st.tokens[0])}」. Nhớ trợ từ đi sau danh từ.`); }
    };
  });
}
function askRound(w, st) {
  return new Promise(res => {
    SPEAKER = null; setHead(st.who, 'Gõ từ vào chỗ trống'); let tries = 0;
    const tmpl = st.tmpl.replace('＿＿', '<span style="border-bottom:3px solid #1b1464;padding:0 24px">&nbsp;</span>');
    dk.body.innerHTML = `<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><img class="pix" src="${sprURL(w.id, 5)}" style="width:72px;height:72px;object-fit:contain;background:#9ecbff;border:3px solid #1b1464;padding:4px" alt="">
      <div><div class="jp line">${tmpl}</div><div class="vi" style="opacity:1">Gõ bằng bàn phím thường, chữ tự thành kana.</div></div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input class="kin jp" id="a-in" autocomplete="off" autocapitalize="off" placeholder="gõ ở đây…"><span id="a-msg" class="vi" style="opacity:1"></span></div>`;
    dk.foot.innerHTML = '<button class="btn sm" id="a-hint">💡 Gợi ý</button><button class="btn pri" id="a-ok">Kiểm tra</button>';
    const inp = $('#a-in'), msg = $('#a-msg');
    const chk = async () => {
      const v = canon(toKana(inp.value, true)); if (!v) return;
      if (v === canon(w.kana)) { sfx('ok'); inp.disabled = true; speak(w.kana); if (!isLearned(w.id)) { learnWord(w.id); award(10, `🌈 Nhặt được: ${w.kana}`); } else award(3); msg.innerHTML = `✅ <b class="jp">${wordRuby(w)}</b> = ${w.vi}`; await sleep(900); res(); }
      else { tries++; sfx('no'); inp.value = ''; if (tries >= 2) { msg.innerHTML = `Đáp án: <b class="jp">${wordRuby(w)}</b> (${w.vi})`; inp.disabled = true; await sleep(1600); res(); } else msg.textContent = `Chưa đúng, thử lại! Gợi ý: bắt đầu bằng ${w.kana[0]}`; }
    };
    bindKana(inp, chk); $('#a-ok').onclick = chk; $('#a-hint').onclick = () => { msg.innerHTML = `${w.vi} · bắt đầu bằng <b class="jp">${w.kana[0]}</b>`; };
    NEXT = null; setTimeout(() => inp.focus(), 50);
  });
}
async function askStep(st) {
  await sayStep({ who: st.who, jp: st.jp, rm: st.rm, vi: st.vi });
  const all = W.filter(w => w.p === st.pool), known = all.filter(w => isLearned(w.id));
  const list = shuffle(known.length >= st.rounds ? known : all).slice(0, st.rounds);
  for (const w of list) await askRound(w, st);
}
function findRound(id, q, who) {
  return new Promise(res => {
    MODE.reveal = true; MODE.hint = null; SPEAKER = who; setHead(who, '🎯 Nhiệm vụ: tìm đồ vật'); let wrong = 0;
    dk.body.innerHTML = `<div class="jp line">${furi(q.jp)}</div><div class="vi" id="f-vi" style="display:none;opacity:1">${q.vi}</div><div id="f-msg" style="font-weight:800"></div>`;
    dk.foot.innerHTML = '<button class="btn sm" id="f-hear">🔊 Nghe lại</button><button class="btn sm" id="f-hint">💡 Gợi ý</button>';
    $('#f-hear').onclick = () => speak(q.jp); $('#f-hint').onclick = () => { $('#f-vi').style.display = 'block'; MODE.hint = id; };
    speak(q.jp); NEXT = null;
    MODE.pick = async oid => {
      if (oid === id) {
        MODE.pick = null; MODE.hint = null; sfx('ok'); burstObj(id); award(wrong ? 2 : 4);
        await sayStep({ who, jp: q.reply, rm: q.replyRm, vi: q.replyVi }); res();
      } else { wrong++; sfx('no'); const o = WORD[oid]; $('#f-msg').innerHTML = `Đó là <b class="jp">${wordRuby(o)}</b> (${o.vi}). Thử lại nhé!`; }
    };
  });
}
async function findStep(st) {
  const ids = shuffle(W.filter(w => w.p === st.pool).map(w => w.id)).slice(0, st.rounds);
  for (const id of ids) await findRound(id, st.tmpl(id), st.who);
  MODE.reveal = false;
}
const HRM = ['hyaku', 'nihyaku', 'sanbyaku', 'yonhyaku', 'gohyaku', 'roppyaku', 'nanahyaku', 'happyaku', 'kyuuhyaku'];
const HJP = ['ひゃく', 'にひゃく', 'さんびゃく', 'よんひゃく', 'ごひゃく', 'ろっぴゃく', 'ななひゃく', 'はっぴゃく', 'きゅうひゃく'];
const HWRONG = { 3: ['さんひゃく', 'さんぴゃく'], 6: ['ろくひゃく', 'ろっひゃく'], 8: ['はちひゃく', 'はっひゃく'], 1: ['いちひゃく'] };
async function shopStep() {
  const ids = shuffle(W.filter(w => w.p === 'konbini').map(w => w.id)).slice(0, 2), need = new Set(ids);
  const jp = `${L(ids[0])}と ${L(ids[1])}を ください。`, rm = `${WORD[ids[0]].rm} to ${WORD[ids[1]].rm} o kudasai.`, vi = `${WORD[ids[0]].vi} và ${WORD[ids[1]].vi}, làm ơn.`;
  MODE.reveal = true; MODE.hint = null; SPEAKER = 'clerk'; setHead('koto', '🛒 Nhiệm vụ: mua đồ');
  await new Promise(res => {
    const got = new Set(); let wrong = 0;
    const draw = () => {
      dk.body.innerHTML = `<div class="vi" style="opacity:1">Nghe câu khách gọi món rồi bấm đúng 2 món trên kệ:</div><div class="jp line">${furi(jp)}</div><div class="vi" id="f-vi" style="display:none;opacity:1">${vi}</div>
        <div style="display:flex;gap:8px;align-items:center;min-height:56px">🛒 ${[...got].map(i => `<img class="pix" src="${sprURL(i, 3)}" style="width:44px;height:44px;object-fit:contain;background:#9ecbff;border:2px solid #1b1464;padding:2px" alt="">`).join('')}<span id="f-msg" style="font-weight:800"></span></div>`;
    };
    draw(); dk.foot.innerHTML = '<button class="btn sm" id="f-hear">🔊 Nghe lại</button><button class="btn sm" id="f-hint">💡 Gợi ý</button>';
    $('#f-hear').onclick = () => speak(jp); $('#f-hint').onclick = () => { $('#f-vi').style.display = 'block'; MODE.hint = ids.find(i => !got.has(i)); };
    speak(jp);
    MODE.pick = oid => {
      if (need.has(oid) && !got.has(oid)) { got.add(oid); sfx('ok'); burstObj(oid); MODE.hint = null; draw(); if (got.size === 2) { MODE.pick = null; res(); } }
      else if (got.has(oid)) { }
      else { wrong++; sfx('no'); $('#f-msg').innerHTML = `Đó là <b class="jp">${wordRuby(WORD[oid])}</b> (${WORD[oid].vi}) – không phải món khách gọi.`; }
    };
  });
  MODE.reveal = false; MODE.hint = null;
  const a = 1 + rnd(4), b = 1 + rnd(4), n = a + b, price = n * 100, good = HJP[n - 1] + 'えん';
  let wr = (HWRONG[n] || []).map(x => x + 'えん'); [n - 1, n + 1].forEach(m => { if (m >= 1 && m <= 9 && wr.length < 2) wr.push(HJP[m - 1] + 'えん'); });
  wr = [...new Set(wr)].filter(x => x !== good).slice(0, 2);
  await sayStep({ who: 'clerk', jp: `ぜんぶで ${price}えんです。`, rm: `zenbu de ${HRM[n - 1].replace(/^/, '')}en desu.`, vi: `Tổng cộng ${price} yên.` });
  await choiceStep({
    q: `Tổng tiền là <b>${price}円</b>. Đọc con số này thế nào?`,
    opts: [{ jp: good, rm: HRM[n - 1] + 'en', vi: price + ' yên', ok: true }, ...wr.map(x => ({ jp: x, rm: '', vi: price + ' yên', tip: 'Số trăm có biến âm đặc biệt: 300 = さんびゃく, 600 = ろっぴゃく, 800 = はっぴゃく.', reply: { who: 'clerk', jp: 'え？もういちど おねがいします。', rm: 'e? mou ichido onegaishimasu.', vi: 'Hả? Xin nói lại lần nữa.' } }))]
  });
  award(15);
}
async function unlockStep(st) {
  SAVE.opened[st.place] = 1; save(); sfx('up'); burst(160, 90, 40);
  const P = PLACES[st.place];
  await new Promise(res => {
    const box = openModal(`<h2>🔓 Mở khóa địa điểm mới!</h2><div style="text-align:center;font-size:56px">${P.icon}</div><div class="kana jp" style="text-align:center">${furi(P.jp)}</div><div style="text-align:center;font-size:18px">${P.vi}</div><div class="row" style="justify-content:center"><button class="btn" id="u-stay">Ở lại đây</button><button class="btn pri" id="u-go">Đến đó ▶</button></div>`, { lock: true });
    box.querySelector('#u-stay').onclick = () => { modalClose = null; closeModal(); res(); };
    box.querySelector('#u-go').onclick = () => { modalClose = null; closeModal(); res(); STORY_GO = st.place; };
  });
}
let STORY_GO = null;
async function finaleStep() {
  SAVE.done.chapter1 = true; save(); sfx('up'); burst(160, 90, 60);
  const n = Object.keys(SAVE.words).length;
  await new Promise(res => {
    const box = openModal(`<h2>🌸 Chương 1 hoàn thành!</h2><div style="text-align:center"><img class="pix" src="${sprURL(KOTO_SPR[stageIdx()], 8)}" style="width:100px" alt=""></div>
      <p style="font-size:17px;line-height:1.5">Mưa tạnh rồi. Cánh hoa anh đào bay khắp thị trấn. Koto cười rạng rỡ: “Cảm ơn bạn đã nhặt lại tên cho mọi thứ!”</p>
      <p>Bạn đã nhặt <b>${n}/${W.length}</b> từ. Những <b>bóng xám còn lại</b> vẫn đang chờ trong từng khu phố. Mỗi ngày hãy bấm <b>🌫 Ôn tập</b> để sương không phủ lại những từ đã học.</p>
      <p>Bên kia đường ray còn bốn khu phố nữa, và <b>🚃 Tuyến N5</b> đã mở với đủ 25 ga.</p>
      <div class="row"><button class="btn pri" id="f-ok">Tuyệt!</button></div>`, { lock: true });
    box.querySelector('#f-ok').onclick = () => { modalClose = null; closeModal(); res(); };
  });
}
const STEP = { narr: narrStep, say: sayStep, choice: choiceStep, build: buildStep, ask: askStep, find: findStep, shop: shopStep, unlock: unlockStep, finale: finaleStep };

async function runSteps(steps) {
  lock(true); STORY_GO = null;
  try { for (const st of steps) await STEP[st.t](st); } catch (e) { console.error(e); }
  lock(false); renderIdle(); updateHUD();
}
async function runStory(id) {
  const first = !SAVE.done[id]; await runSteps(STORY[id]);
  if (first) { SAVE.done[id] = true; save(); award(60, '📖 Hoàn thành câu chuyện!'); }
  if (STORY_GO) { const g = STORY_GO; STORY_GO = null; enterPlace(g); }
}
const REPLAY = {
  bus: () => [{ t: 'ask', pool: 'bus', who: 'hana', jp: 'これは なんですか。', rm: 'kore wa nan desu ka.', vi: 'Đây là cái gì?', tmpl: 'これは ＿＿ です。', rounds: 3 }],
  konbini: () => [{ t: 'shop' }],
  school: () => [STORY.school.find(s => s.t === 'find')],
  home: () => [STORY.home.find(s => s.t === 'find')]
};
async function talk() {
  if (MODE.lock || BUSY) return;
  if (!SAVE.done[CUR]) return runStory(CUR);
  await runSteps(REPLAY[CUR]()); award(20, '🎯 Hoàn thành nhiệm vụ lặp!');
}
function renderIdle() {
  lock(false); const P = PLACES[CUR], unk = P.objs.filter(o => !isLearned(o.id)).length, due = P.objs.filter(o => isDue(o.id)).length;
  setHead(null); dk.head.insertBefore(el('span', 'tag jp', `${P.icon} ${furi(P.jp)}`), dk.head.firstChild);
  const who = WHO[P.npc.who].vi;
  let t = !SAVE.done[CUR]
    ? `💬 Bấm vào <b>${who}</b> (hoặc nút “Nói chuyện”) để bắt đầu câu chuyện ở đây.`
    : `✨ Bạn đã xong câu chuyện ở đây. Bấm “Nói chuyện” để làm nhiệm vụ lặp lấy XP.`;
  t += unk ? `<br>🔍 Còn <b>${unk}</b> cái bóng xám – bấm vào để nhặt lại từ.` : `<br>🌈 Bạn đã nhặt hết từ ở đây!`;
  if (due) t += `<br>🌫 ${due} từ đang bị sương mù – bấm vào để làm sáng lại.`;
  dk.body.innerHTML = `<div style="font-size:16px;line-height:1.6">${t}</div>`;
  dk.foot.innerHTML = `<button class="btn pri" id="i-talk">${SAVE.done[CUR] ? '🎯 Nhiệm vụ lặp' : '▶ Bắt đầu câu chuyện'}</button>`;
  $('#i-talk').onclick = talk;
}
function afterLearn() {
  updateHUD(); renderIdle();
  const left = PLACES[CUR].objs.filter(o => !isLearned(o.id)).length;
  if (!left) setTimeout(() => toast(`🎊 Đã nhặt hết từ ở ${PLACES[CUR].jp}!`), 500);
}

/* ---------- Chuyển cảnh, click ---------- */
function enterPlace(id) {
  if (!PLACES[id] || !SAVE.opened[id]) return;
  cv.style.opacity = 0;
  setTimeout(() => { setScene(id); cv.style.opacity = 1; updateHUD(); renderIdle(); }, 160);
}
function kotoTip() {
  const d = dueList().length, n = Object.keys(SAVE.words).length;
  const tips = d ? [`Có ${d} từ đang bị sương mù. Bấm 🌫 Ôn tập nhé!`] : n < 3 ? ['Bấm vào cái bóng xám có dấu “?” để nhặt lại tên của nó!'] :
    ['Thử chơi ☔ Mưa từ để luyện gõ kana nhanh hơn!', 'Mở 📖 Sổ tay để xem mẹo nhớ và Hán Việt của từng từ.', 'Mỗi từ có mẹo liên tưởng – đọc mẹo rồi hãy làm quiz sẽ nhớ lâu hơn.'];
  toast('🫧 Koto: ' + tips[rnd(tips.length)]); sfx('pop'); burst(kotoPos().x, kotoPos().y, 10);
}
HOOK.hit = h => {
  if (MODE.lock) { if (h.type === 'obj' && MODE.pick) MODE.pick(h.o.id); return; }
  if (BUSY || !modalEl.hidden) return; ac();
  if (h.type === 'koto') return kotoTip();
  if (h.type === 'npc') return talk();
  const id = h.o.id; sfx('tap');
  if (!isLearned(id)) return learnFlow(id);
  if (isDue(id)) return reviewFlow(id);
  showInfo(WORD[id]);
};

/* ---------- Bản đồ, sổ tay, cài đặt, mưa từ ---------- */
function openMap() {
  const html = `${xbtn}<h2>🗺 Bản đồ thị trấn</h2><div id="mapbox"><canvas id="mapcv" width="320" height="310"></canvas>${ORDER.map(id => { const P = PLACES[id], pos = MAPPOS[id], open = SAVE.opened[id]; return `<button class="node ${open ? '' : 'lock'} ${id === CUR ? 'here' : ''}" data-id="${id}" style="left:${pos[0] / 3.2}%;top:${(pos[1] + 26) / 3.1}%"><span class="jp">${open ? P.icon : '🔒'} ${furi(P.jp)}</span><br><small>${P.vi}</small></button>`; }).join('')}</div><p class="vi" style="opacity:1">Hoàn thành câu chuyện ở mỗi nơi để mở khu tiếp theo.</p>`;
  const box = openModal(html); drawMap(box.querySelector('#mapcv')); drawMapSouth(box.querySelector('#mapcv'));
  box.querySelectorAll('.node').forEach(n => n.onclick = () => { const id = n.dataset.id; if (!SAVE.opened[id]) { toast('🔒 Chưa mở. Hoàn thành câu chuyện ở nơi trước đó nhé.'); return; } closeModal(); if (id !== CUR) enterPlace(id); });
}
function openBook(tab = 'all') {
  const tabs = [['all', 'Tất cả'], ['due', '🌫 Cần ôn'], ['n5', '🚃 Tuyến N5'], ...ORDER.map(p => [p, PLACES[p].icon + ' ' + furi(PLACES[p].jp)])];
  const list = W.filter(w => (tab === 'all' && (w.p !== 'n5' || isLearned(w.id))) || (tab === 'n5' && w.ga && isLearned(w.id)) || (tab === 'due' ? isDue(w.id) : w.p === tab && tab !== 'n5')), n = Object.keys(SAVE.words).length;
  const box = openModal(`${xbtn}<h2>📖 Sổ tay · ${n}/${W.length} từ</h2><div class="tabs">${tabs.map(([k, l]) => `<button class="chip ${k === tab ? 'on' : ''}" data-t="${k}">${l}</button>`).join('')}</div>
    <div class="grid">${list.map(w => { const l = isLearned(w.id), d = isDue(w.id); return `<button class="slot ${l ? (d ? 'due' : '') : 'new'}" data-id="${w.id}">${w.p === 'n5' ? vis(w, 48) : `<img src="${sprURL(w.id, 5, l ? null : '#8c8cc8')}" alt="">`}<span class="k jp">${l ? wordRuby(w) : '？？？'}</span><span>${l ? w.vi : 'chưa nhặt'}</span>${w.L ? `<span class="chip">Bài ${w.L}</span>` : ''}</button>`; }).join('') || '<p>Chưa có từ nào ở mục này.</p>'}</div>`);
  box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => openBook(b.dataset.t));
  box.querySelectorAll('.slot').forEach(b => b.onclick = () => { const w = WORD[b.dataset.id]; if (isLearned(w.id)) showInfo(w); else { toast(`Đi đến ${PLACES[w.p].jp} để nhặt từ này.`); } });
}
function openSettings() {
  const sw = (k, l) => `<div class="sw"><span>${l}</span><button class="chip ${SAVE.set[k] ? 'on' : ''}" data-k="${k}">${SAVE.set[k] ? 'BẬT' : 'TẮT'}</button></div>`;
  const box = openModal(`${xbtn}<h2>⚙ Cài đặt</h2>${sw('voice', '🔊 Giọng đọc tiếng Nhật')}${sw('sfx', '🎵 Hiệu ứng âm thanh')}${sw('music', '🎶 Nhạc nền nhẹ')}${sw('labels', '🏷 Hiện tên kana dưới đồ vật đã học')}${sw('furi', 'Hiện furigana trên chữ Hán')}${sw('vi', 'Hiện tiếng Việt trong hội thoại')}
    <h3 style="margin:14px 0 4px">💾 Sao lưu tiến độ</h3><p class="vi" style="opacity:1;margin:0 0 6px">Tiến độ lưu trong trình duyệt này. Hãy copy mã dưới đây để giữ lại / chuyển sang máy khác.</p>
    <textarea id="s-code" readonly>${btoa(unescape(encodeURIComponent(JSON.stringify(SAVE))))}</textarea>
    <div class="row" style="justify-content:flex-start"><button class="btn sm" id="s-copy">Copy mã</button><button class="btn sm" id="s-imp">Nhập mã…</button><button class="btn sm" id="s-all">🔓 Mở khóa mọi khu</button><button class="btn sm" id="s-reset" style="background:#ff9aa8">Xóa & chơi lại</button></div><div id="s-msg" class="vi"></div>`);
  box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; SAVE.set[k] = !SAVE.set[k]; save(); b.classList.toggle('on'); b.textContent = SAVE.set[k] ? 'BẬT' : 'TẮT'; if (k === 'music') { ac(); music(); } updateHUD(); });
  box.querySelector('#s-copy').onclick = async () => { const t = box.querySelector('#s-code'); t.select(); try { await navigator.clipboard.writeText(t.value); box.querySelector('#s-msg').textContent = 'Đã copy!'; } catch (e) { box.querySelector('#s-msg').textContent = 'Hãy bôi đen và copy thủ công.'; } };
  box.querySelector('#s-imp').onclick = () => { const t = box.querySelector('#s-code'); if (t.readOnly) { t.readOnly = false; t.value = ''; t.placeholder = 'Dán mã vào đây rồi bấm “Nhập mã…” lần nữa'; return; } try { const s = JSON.parse(decodeURIComponent(escape(atob(t.value.trim())))); if (!s.words) throw 0; SAVE = Object.assign(DEF(), s); save(); location.reload(); } catch (e) { box.querySelector('#s-msg').textContent = 'Mã không hợp lệ.'; } };
  box.querySelector('#s-all').onclick = () => { ORDER.forEach(p => SAVE.opened[p] = 1); save(); toast('Đã mở khóa mọi khu.'); };
  box.querySelector('#s-reset').onclick = () => { if (box.querySelector('#s-reset').dataset.sure) { SAVE = DEF(); save(); location.reload(); } else { box.querySelector('#s-reset').dataset.sure = 1; box.querySelector('#s-reset').textContent = 'Bấm lần nữa để xác nhận'; } };
}
function rainGame() {
  if (BUSY || MODE.lock) return;
  const pool = W.filter(w => isLearned(w.id) && !/[〜\s、]/.test(w.kana) && w.kana.length < 9); if (pool.length < 3) { toast('Cần nhặt ít nhất 3 từ trước khi chơi Mưa từ.'); return; }
  const box = openModal(`${xbtn}<h2>☔ Mưa từ</h2><p class="vi" style="opacity:1;margin:0 0 6px">Giọt mưa mang theo đồ vật. Gõ <b>tên kana</b> của nó trước khi chạm đất!</p>
    <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:6px"><span id="rg-s">Điểm: 0</span><span id="rg-l">❤❤❤</span><span id="rg-t">60s</span></div><div id="rainarea"></div>
    <div class="row" style="justify-content:center"><input class="kin jp" id="rg-in" autocomplete="off" autocapitalize="off" placeholder="gõ ở đây…"><button class="btn pri" id="rg-go">▶ Bắt đầu</button></div><div id="rg-res"></div>`, { lock: true });
  const area = box.querySelector('#rainarea'), inp = box.querySelector('#rg-in'); let run = false, raf = 0, drops = [], score = 0, lives = 3, tleft = 60, last = 0, spawn = 0;
  const stop = () => { run = false; cancelAnimationFrame(raf); }; modalClose = stop;
  const end = () => {
    stop(); area.innerHTML = ''; const xp = score * 2; if (xp) award(xp, `☔ +${xp} XP`);
    box.querySelector('#rg-res').innerHTML = `<div class="res ok">Kết thúc! Bạn bắt được <b>${score}</b> giọt. ${score >= 10 ? 'Giỏi quá! 🌟' : 'Chơi lại để nhớ chắc hơn nhé.'}</div>`; box.querySelector('#rg-go').textContent = '↻ Chơi lại'; box.querySelector('#rg-go').disabled = false;
  };
  const hud = () => { box.querySelector('#rg-s').textContent = 'Điểm: ' + score; box.querySelector('#rg-l').textContent = '❤'.repeat(Math.max(0, lives)) + '🖤'.repeat(Math.max(0, 3 - lives)); box.querySelector('#rg-t').textContent = Math.ceil(tleft) + 's'; };
  const tick = ts => {
    if (!run) return; const dt = Math.min(50, ts - last || 16); last = ts; tleft -= dt / 1000; spawn -= dt;
    if (spawn <= 0) { const w = pool[rnd(pool.length)], d = el('div', 'drop', `${w.p === 'n5' ? vis(w, 48) : `<img src="${sprURL(w.id, 4)}" alt="">`}<div>${w.vi}</div>`); d.style.left = (40 + rnd(Math.max(1, area.clientWidth - 80))) + 'px'; d.style.top = '-60px'; area.appendChild(d); drops.push({ el: d, w, y: -60 }); spawn = Math.max(900, 2300 - score * 40); }
    const H = area.clientHeight, v = (H + 60) / (9000 / (1 + score * .03));
    drops.forEach(d => { d.y += v * dt; d.el.style.top = d.y + 'px'; });
    drops = drops.filter(d => { if (d.y > H - 62) { d.el.remove(); lives--; sfx('no'); return false; } return true; });
    hud(); if (lives <= 0 || tleft <= 0) { end(); return; } raf = requestAnimationFrame(tick);
  };
  const tryHit = () => {
    const v = canon(toKana(inp.value, true)); if (!v || !run) return; const cand = drops.filter(d => canon(d.w.kana) === v).sort((a, b) => b.y - a.y)[0];
    if (cand) { score++; sfx('pop'); cand.el.classList.add('pop'); setTimeout(() => cand.el.remove(), 250); drops = drops.filter(d => d !== cand); inp.value = ''; hud(); } else { sfx('no'); }
  };
  inp.addEventListener('input', () => { const v = canon(toKana(inp.value, true)); if (v && drops.some(d => canon(d.w.kana) === v)) tryHit(); });
  bindKana(inp, () => { tryHit(); inp.value = ''; });
  box.querySelector('#rg-go').onclick = () => { ac(); area.innerHTML = ''; drops = []; score = 0; lives = 3; tleft = 60; spawn = 0; last = 0; run = true; box.querySelector('#rg-go').disabled = true; box.querySelector('#rg-res').innerHTML = ''; hud(); inp.focus(); raf = requestAnimationFrame(tick); };
}

/* ---------- Khởi động ---------- */
function start() {
  drawTitle($('#tcv'));
  const n = Object.keys(SAVE.words).length;
  $('#t-sub').textContent = n || SAVE.xp ? `Tiếp tục: Lv ${lvl()} · ${n}/${W.length} từ` : '';
  $('#t-go').textContent = n || SAVE.xp ? '▶ Tiếp tục' : '▶ Bắt đầu';
  if (!PLACES[SAVE.place] || !SAVE.opened[SAVE.place]) SAVE.place = 'bus';
  setScene(SAVE.place); updateHUD(); renderIdle();
  $('#t-go').onclick = () => {
    ac(); $('#title').hidden = true; music();
    if (!SAVE.seen) { SAVE.seen = true; save(); toast('🫧 Koto: Bấm vào cái bóng xám có dấu “?” để nhặt lại tên của nó nhé!'); }
    else if (dueList().length) toast(`🌫 Có ${dueList().length} từ đang bị sương mù. Hãy ôn tập nhé!`);
  };
  $('#b-map').onclick = () => { if (!MODE.lock && !BUSY) openMap(); };
  $('#b-talk').onclick = talk; $('#b-review').onclick = reviewSession; $('#b-rain').onclick = rainGame;
  $('#b-book').onclick = () => { if (!MODE.lock && !BUSY) openBook(); }; $('#b-set').onclick = openSettings;
  setInterval(updateHUD, 30000);
  requestAnimationFrame(frame);
}
/* start() được gọi ở cuối n5.js, sau khi mọi dữ liệu đã nạp */
