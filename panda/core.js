/* Lõi: tiện ích, lưu trữ (IndexedDB + localStorage), pinyin, giọng đọc, lịch ôn SRS, phần thưởng */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const HAN = /\p{Script=Han}/u, isHan = c => HAN.test(c), han = s => (String(s || '').match(/\p{Script=Han}/gu) || []).join('');
const uid = () => 'b' + Date.now().toString(36) + (Math.random() * 1296 | 0).toString(36);
const day = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const FRAMED = (() => { try { return self !== top; } catch (_) { return true; } })();
/* các tệp dữ liệu lớn của repo: từ vựng HSK 3.0 cấp 1–9 (khi đóng gói riêng thì đổi đường dẫn này) */
const HSK_BASE = '../js/data/';
const loadJS = (() => { const m = {}; return src => m[src] || (m[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete m[src]; no(new Error('Không tải được ' + src)); }; document.head.append(s); })); })();

/* ---------- lưu trữ ---------- */
const KEY = 'panda-hsk-v1', LKEY = 'panda-hsk-lessons';
const S = { srs: {}, fl: 0, tk: 3, days: {}, st: { kinh: 1 }, place: { map: [], room: [] }, set: { py: 1, hv: 1, tone: 1, rate: 1, news: 15 }, notes: {}, stamps: {}, city: {}, gr: {}, sc: '', at: 0 };
let LS = [];
const DB = {
  db: null, app: null, _t: 0, _l: 0,
  open: (name, v = 1) => new Promise((ok, no) => { const r = indexedDB.open(name, v); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => no(r.error); }),
  get: (db, k) => new Promise((ok, no) => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }),
  put: (db, k, v) => new Promise((ok, no) => { const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = () => ok(); t.onerror = t.onabort = () => no(t.error); }),
  async load() {
    const take = o => { if (o && (o.at || 0) >= S.at) { const set = { ...S.set, ...o.set }; Object.assign(S, o, { set }); } };
    try { take(JSON.parse(localStorage.getItem(KEY))); } catch (_) { }
    try { this.db = await this.open('panda-hsk'); take(await this.get(this.db, 'state')); const l = await this.get(this.db, 'lessons'); if (Array.isArray(l)) LS = l; } catch (_) { this.db = null; }
    if (!LS.length) try { LS = JSON.parse(localStorage.getItem(LKEY)) || []; } catch (_) { }
    if (!S.seeded) { SEED.forEach(l => { if (!LS.some(x => x.id === l.id)) LS.push(JSON.parse(JSON.stringify(l))); }); S.seeded = 1; this.lessons(); save(); }
    /* mở trong Chữ-tchi: chép tiến độ vào kho chung ('chutchi' › 'acad' › bản ghi PANDA) để đi cùng sao lưu và đồng bộ của app */
    if (/\/panda\//.test(location.pathname)) try {
      this.app = await this.open('chutchi'); const a = await this.get(this.app, 'acad'), o = (Array.isArray(a) ? a : []).find(x => x.id === 'PANDA')?.s;
      if (o) { const srs = { ...S.srs }; for (const k in o.srs || {}) if (!srs[k] || (o.srs[k].t || 0) > (srs[k].t || 0)) srs[k] = o.srs[k]; const st = { ...S.st }; for (const k in o.st || {}) st[k] = Math.max(st[k] || 0, o.st[k]); take(o); S.srs = srs; S.st = st; }
    } catch (_) { this.app = null; }
    try { navigator.storage?.persist?.(); } catch (_) { }
  },
  flush() {
    clearTimeout(this._t); this._t = 0; const o = JSON.parse(JSON.stringify(S)); if (this.db) this.put(this.db, 'state', o).catch(() => { });
    if (this.app) { const t = this.app.transaction('kv', 'readwrite'), st = t.objectStore('kv'), g = st.get('acad'); g.onsuccess = () => { const a = Array.isArray(g.result) ? g.result : [], i = a.findIndex(x => x.id === 'PANDA'), r = { id: 'PANDA', kind: 'panda', updated: Date.now(), s: o }; i < 0 ? a.push(r) : a[i] = r; st.put(a, 'acad'); }; try { sessionStorage.setItem('toasty', '1'); } catch (_) { } }
  },
  async lessons() { Dict.reset(); if (this.db) try { await this.put(this.db, 'lessons', JSON.parse(JSON.stringify(LS))); return true; } catch (_) { } try { localStorage.setItem(LKEY, JSON.stringify(LS)); return true; } catch (_) { toast('Trình duyệt không cho lưu. Bạn hãy xuất bản sao lưu để giữ bài.'); return false; } },
};
const save = () => { S.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) { } clearTimeout(DB._t); DB._t = setTimeout(() => DB.flush(), 500); };
addEventListener('pagehide', () => DB._t && DB.flush());
const lesson = id => LS.find(l => l.id === id);
const lname = l => `HSK ${l.level} · ${bai(l)} ${l.zh || l.vi || ''}`;
const sortLS = () => LS.sort((a, b) => a.level - b.level || (a.src === 'goi') - (b.src === 'goi') || a.no - b.no);

/* ---------- từ điển tra khi đọc ---------- */
const Dict = {
  own: null, pack: null, hvc: null,
  reset() { this.own = null; },
  build() { this.own = new Map(); LS.forEach(l => (l.words || []).forEach(w => { if (w.zh && (!this.own.has(w.zh) || !this.own.get(w.zh).vi)) this.own.set(w.zh, w); })); },
  get(w) { if (!this.own) this.build(); return this.own.get(w) || this.pack?.get(w) || null; },
  conv: c => ({ zh: c.word, py: c.ipa, hv: (c.usage.match(/Hán Việt: ([^·]+)/) || [])[1]?.trim() || '', pos: c.part === 'Số từ & lượng từ' ? 'lượng từ' : c.part === 'Hư từ' ? 'trợ từ' : c.part === 'Cụm từ & câu giao tiếp' || c.part === 'Thành ngữ & cụm từ' ? 'cụm từ' : c.part === 'Từ khác' ? '' : (c.part || '').toLowerCase(), vi: c.meaning, ex: c.examples?.[0]?.s || '', exVi: c.examples?.[0]?.t || '', note: c.usage.replace(/Hán Việt: [^·]+(· )?/, '').trim() }),
  add(cards) { this.pack = this.pack || new Map(); this.hvc = this.hvc || new Map(); cards.forEach(c => { const w = this.conv(c); if (!this.pack.has(w.zh)) this.pack.set(w.zh, w); const h = w.hv.split(/\s+/), z = [...w.zh]; if (h.length === z.length) z.forEach((ch, i) => { if (!this.hvc.has(ch) || z.length === 1) this.hvc.set(ch, h[i].toLowerCase()); }); }); },
  async load(all) { try { await loadJS(HSK_BASE + 'hsk3.js'); if (!this.p1) { this.p1 = 1; this.add(HSK3_PACK.units.flatMap(u => u.cards)); } if (all) { await loadJS(HSK_BASE + 'hsk59.js'); if (!this.p2) { this.p2 = 1; this.add(HSK59_UNITS.flatMap(u => u.cards)); } } return true; } catch (_) { return false; } },
  /* tách câu thành từ: khớp dài nhất */
  seg(s) { const a = [...s], out = []; for (let i = 0; i < a.length;) { if (!isHan(a[i])) { let j = i; while (j < a.length && !isHan(a[j])) j++; out.push(a.slice(i, j).join('')); i = j; continue; } let n = Math.min(6, a.length - i), hit = 1; for (; n > 1; n--) if (this.get(a.slice(i, i + n).join(''))) { hit = n; break; } out.push(a.slice(i, i + hit).join('')); i += hit; } return out; },
  hv(s) { const w = this.get(s); if (w?.hv) return w.hv; const h = [...s].map(c => this.get(c)?.hv?.split(/[\s,/]/)[0] || this.hvc?.get(c)); return h.every(Boolean) ? h.join(' ') : ''; },
};

/* ---------- pinyin ---------- */
const TM = { ā: 'a1', á: 'a2', ǎ: 'a3', à: 'a4', ē: 'e1', é: 'e2', ě: 'e3', è: 'e4', ī: 'i1', í: 'i2', ǐ: 'i3', ì: 'i4', ō: 'o1', ó: 'o2', ǒ: 'o3', ò: 'o4', ū: 'u1', ú: 'u2', ǔ: 'u3', ù: 'u4', ǖ: 'v1', ǘ: 'v2', ǚ: 'v3', ǜ: 'v4', ü: 'v', ń: 'n2', ň: 'n3', ǹ: 'n4', ḿ: 'm2' };
const tone = p => { for (const c of p.toLowerCase()) if (TM[c]?.[1]) return +TM[c][1]; return 0; };
const bare = p => [...String(p || '').normalize('NFC').toLowerCase()].map(c => TM[c]?.[0] || c).join('').replace(/[^a-z]/g, '');
const SYL = /^(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ueng|ang|eng|ing|ong|ian|iao|uai|uan|van|ai|ei|ao|ou|an|en|er|in|un|vn|ia|ie|iu|ua|uo|ue|ve|ui|a|o|e|i|u|v)r?|^(?:ng|n|m|r)/;
/* tách “xuéxiào” thành ['xué','xiào'] cho đúng n chữ */
function splitPy(py, n) {
  const src = [...String(py || '').normalize('NFC')], parts = String(py || '').trim().split(/[\s'’\-·]+/).filter(Boolean); if (parts.length === n) return parts;
  const keep = src.filter(c => /[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüńňǹḿ]/.test(c)), b = keep.map(c => TM[c.toLowerCase()]?.[0] || c.toLowerCase()).join('');
  const go = (i, k) => { if (k === 0) return i === b.length ? [] : null; const m = b.slice(i).match(SYL); if (!m) return null; const n = m[0].length, Ls = Array.from({ length: n }, (_, k) => n - k); if (/.r$/.test(m[0]) && m[0] !== 'er') Ls.push(Ls.shift()); /* xīngqīrì: qī + rì, đừng gộp thành qīr */ for (const L of Ls) { const s = b.slice(i, i + L), mm = s.match(SYL); if (!mm || mm[0].length !== L) continue; const r = go(i + L, k - 1); if (r) return [keep.slice(i, i + L).join(''), ...r]; } return null; };
  return go(0, n);
}
const pyOf = (s, arr) => { try { const a = pinyinPro.pinyin(s, { type: 'array', nonZh: 'spaced' }); return arr ? a : a.join(' '); } catch (_) { return arr ? [...s].map(() => '') : ''; } };
/* chữ Hán có pinyin trên đầu; py cho sẵn thì ưu tiên */
function rb(s, py) {
  s = String(s || ''); const c = [...s], n = c.filter(isHan).length; let a = null;
  if (py) { const q = splitPy(py, n); if (q) { let i = 0; a = c.map(x => isHan(x) ? q[i++] : ''); } }
  if (!a) { a = pyOf(s, 1); if (a.length !== c.length) a = c.map(x => isHan(x) ? pyOf(x) : ''); }
  return `<span lang="zh-CN" class="zh">${c.map((x, i) => isHan(x) ? `<ruby class="t${tone(a[i] || '')}">${x}<rt>${esc(a[i])}</rt></ruby>` : esc(x)).join('')}</span>`;
}

/* ---------- giọng đọc ---------- */
const Say = {
  v: null, warned: 0,
  pick() { const a = speechSynthesis.getVoices().filter(v => /^zh[-_]?(CN|Hans)|^cmn/i.test(v.lang)); this.v = a.find(v => /Xiaoxiao|Tingting|Yaoyao|Google|Li-mu|Yu-shu/i.test(v.name)) || a[0] || null; },
  go(t, rate) {
    if (!('speechSynthesis' in window)) return toast('Trình duyệt này không có giọng đọc.');
    this.pick(); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(t).replace(/[“”"]/g, '')); u.lang = 'zh-CN'; u.rate = rate || S.set.rate; if (this.v) u.voice = this.v; else if (!this.warned && speechSynthesis.getVoices().length) { this.warned = 1; toast('Máy chưa cài giọng tiếng Trung (zh-CN), nên giọng đọc có thể không chuẩn.'); }
    return new Promise(ok => { u.onend = u.onerror = ok; speechSynthesis.speak(u); });
  }
};
try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => Say.pick(); } catch (_) { }

/* ---------- lịch ôn ---------- */
const DAY = 864e5;
const Srs = {
  get: w => S.srs[w.zh], due: w => { const c = S.srs[w.zh]; return c && c.d <= Date.now(); }, isNew: w => !S.srs[w.zh], known: w => S.srs[w.zh]?.r === 2, hard: w => { const c = S.srs[w.zh]; return c && (c.r === 0 || c.l >= 2 && c.r < 2); },
  rate(w, r) {
    const now = Date.now(), c = S.srs[w.zh] || { i: 0, n: 0, l: 0 }, first = !(c.t && day(c.t) === day(now) && c.r === 2);
    if (r === 0) { c.l++; c.i = 0; c.d = now + 10 * 6e4; } else if (r === 1) { c.i = Math.max(1, Math.round(c.i * 1.2)); c.d = now + c.i * DAY; } else { c.i = c.i < 1 ? 2 : Math.min(240, Math.round(c.i * 2.4)); c.d = now + c.i * DAY; }
    c.r = r; c.n++; c.t = now; S.srs[w.zh] = c; if (r === 2 && first) Prize.fl(1, 1); Prize.day(); save();
  },
  next(w, r) { const i = S.srs[w.zh]?.i || 0; return r === 0 ? '10 phút' : (r === 1 ? Math.max(1, Math.round(i * 1.2)) : i < 1 ? 2 : Math.min(240, Math.round(i * 2.4))) + ' ngày'; },
};

/* ---------- phần thưởng ---------- */
const Prize = {
  streak() { let n = 0, t = Date.now(); if (!S.days[day(t)]) t -= DAY; while (S.days[day(t)]) { n++; t -= DAY; } return n; },
  day() { const k = day(); if (!S.days[k]) { S.days[k] = 1; S.fl += 3; S.tk++; const n = this.streak(); toast(`Ngày học thứ ${n} liên tiếp! Bạn được 3 hoa đỏ và 1 phiếu sticker.`); if (n % 7 === 0) { S.tk += 2; toast('Tròn 7 ngày liền: thêm 2 phiếu sticker!'); } } else S.days[k]++; chips(); },
  fl(n, quiet) { S.fl += n; if (!quiet) toast(`+${n} hoa đỏ bé ngoan`); chips(); },
  /* chấm một bài luyện: pct 0..1 */
  done(key, pct, n) { const fl = Math.round(pct * n) + (pct === 1 ? 3 : 0), tk = pct >= .8 ? 1 : 0; S.fl += fl; S.tk += tk; const o = S.stamps[key]; if (!o || pct >= o.p) S.stamps[key] = { p: pct, t: Date.now() }; this.day(); save(); return { fl, tk }; },
};
const STAMP = p => p === 1 ? ['100', '分'] : p >= .8 ? ['太棒', '了！'] : p >= .5 ? ['小红花', ''] : ['加油', '！'];
const stamp = (p, x = '') => { const [a, b] = STAMP(p), c = '#D9584E'; const f = p >= .5 && p < .8; return `<svg class="stamp ${x}" viewBox="0 0 160 160" role="img" aria-label="${a}${b}"><g filter="url(#wcs)" transform="rotate(-9 80 80)" fill="none" stroke="${c}" stroke-linecap="round"><path d="${el(80, 80, 70)}" stroke-width="6"/><path d="${el(80, 80, 60)}" stroke-width="2"/>${f ? at(80, 62, .95, O.flower(c)) + T(80, 134, 22, '小红花', c, 'stroke="none"') : `<g stroke="none">${b.length > 1 ? T(80, 80, 40, a, c) + T(80, 120, 40, b, c) : T(80, 92, a.length > 2 ? 48 : 44, a + (a.length > 2 ? '' : b), c) + T(80, 128, 30, a.length > 2 ? b : '', c)}</g>`}<g stroke="none" fill="${c}"><circle cx="66" cy="34" r="6"/><circle cx="94" cy="34" r="6"/><ellipse cx="80" cy="42" rx="17" ry="11"/></g></g></svg>`; };

/* ---------- thông báo, hộp thoại ---------- */
let _tq = 0;
function toast(t) { const b = $('#toast'); if (!b) return; const p = document.createElement('p'); p.textContent = t; b.append(p); while (b.children.length > 3) b.firstChild.remove(); setTimeout(() => { p.classList.add('off'); setTimeout(() => p.remove(), 400); }, 3600 + 120 * (_tq++ % 3)); }
function modal(html, cls = '') { const d = $('#dlg'); d.className = cls; d.innerHTML = `<div class="dlg-in">${html}<button class="x" data-close aria-label="Đóng">${ic('x')}</button></div>`; if (!d.open) d.showModal(); d.onclick = e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }; return d; }
const ask = (q, yes, no = 'Thôi') => new Promise(ok => { const d = modal(`<div class="ask"><div class="ask-art">${svg('0 0 160 160', kd({ mouth: 'o', arms: [[-40, -36], [40, -70]] }))}</div><p>${esc(q)}</p><div class="row"><button class="btn red" data-y>${esc(yes)}</button><button class="btn" data-close>${esc(no)}</button></div></div>`); let r = false; $('[data-y]', d).onclick = () => { r = true; d.close(); }; d.addEventListener('close', () => ok(r), { once: true }); });
/* lưu tệp; trong khung xem trước (iframe) trình duyệt chặn tải nên hiện thêm ô chép */
function download(name, text, type = 'application/json') {
  if (!FRAMED) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([type === 'text/csv' ? '\ufeff' + text : text], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return toast('Đã lưu ' + name); }
  const d = modal(`<h2>${esc(name)}</h2><p>Khung xem này không cho tải tệp. Bạn chép nội dung bên dưới rồi dán vào một tệp tên <b>${esc(name)}</b>.</p><textarea class="inp" rows="12" readonly id="dlt"></textarea><div class="row"><button class="btn red" id="dlc">Chép nội dung</button></div>`); $('#dlt').value = text; $('#dlc').onclick = async () => { try { await navigator.clipboard.writeText(text); toast('Đã chép.'); } catch (_) { $('#dlt').select(); toast('Bạn bấm Ctrl+C để chép.'); } };
}
/* biểu tượng nhỏ vẽ chì màu */
const IC = {
  x: K('M6 6L18 18M18 6L6 18', 2.6, '#8B5F48'), say: P('M4 9.500H8L13.500 5V19L8 14.500H4Z', '#F7D75E', 1.4) + K('M16.500 9q2 3 0 6M19 6.500q4 5.500 0 11', 1.6), slow: P('M4 17C4 9 15 8 16 16L16 18H5Z', '#A9C987', 1.4) + P('M16 14C18 9 22 11 21 14C21 17 18 17 16 17Z', '#E3C79B', 1.4) + K('M7 18v2M13 18v2M8 12l3 5M12 11l-3 6', 1.3) + '<circle cx="19" cy="13" r=".8" fill="#3D3835"/>',
  mic: P(rc(8.500, 3, 7, 11, 3.500), '#F2B5A7', 1.4) + K('M5.500 11C5.500 18 18.500 18 18.500 11M12 16.500V21M8.500 21H15.500', 1.6), pen: `<g transform="translate(12 12) scale(.24)">${O.pencil}</g>`, bin: P('M6 8H18L17 21H7Z', '#BBDFF0', 1.4) + K('M4 7H20M9 6q3 -4 6 0M10 11v7M14 11v7', 1.5), plus: K('M12 5V19M5 12H19', 2.8, '#7F9E68'), up: P('M12 4L19 11H15V20H9V11H5Z', '#8FC7E0', 1.4), down: P('M12 20L19 13H15V4H9V13H5Z', '#A9C987', 1.4), left: K('M15 5L8 12L15 19', 2.6), right: K('M9 5L16 12L9 19', 2.6), undo: K('M8 5L4 9L8 13M4 9H14C22 9 22 19 14 19H9', 2.2), eye: P('M3 12Q12 3 21 12Q12 21 3 12Z', '#FFFDF8', 1.4) + '<circle cx="12" cy="12" r="3.400" fill="#6B5243"/>', play: P('M7 5L19 12L7 19Z', '#F7D75E', 1.5), pause: P('M6 5H10.500V19H6ZM13.500 5H18V19H13.500Z'), wand: K('M5 20L15 9', 3, '#C88B5E') + P('M17 2l1.500 4 4 .5 -3 3 1 4 -3.500 -2 -3.500 2 1 -4 -3 -3 4 -.5Z', '#F7D75E', 1.2), turn: K('M18 8C14 2 5 5 5 12C5 19 14 22 18 16M18 3V8.500H12.500', 2.2), ok: K('M5 13L10 18L20 6', 3, '#6F9C57'), front: P(rc(8, 3, 12, 12, 2), '#F2B5A7', 1.4) + K('M5 8V20H16', 1.6),
};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const sayB = (t, big) => `<button class="say${big ? ' big' : ''}" data-say="${esc(t)}" aria-label="Nghe ${esc(t)}" title="Nghe">${ic('say')}</button>`;
try { pinyinPro.customPinyin({ 朋友: 'péng you', 学生: 'xué sheng', 名字: 'míng zi', 时候: 'shí hou', 意思: 'yì si', 一点儿: 'yì diǎn r', 有点儿: 'yǒu diǎn r', 哪儿: 'nǎ r', 这儿: 'zhè r', 那儿: 'nà r', 一会儿: 'yí huì r', 衣服: 'yī fu', 东西: 'dōng xi', 先生: 'xiān sheng', 告诉: 'gào su', 知道: 'zhī dao', 关系: 'guān xi', 眼睛: 'yǎn jing', 明白: 'míng bai', 事情: 'shì qing', 地方: 'dì fang', 消息: 'xiāo xi', 客气: 'kè qi', 聪明: 'cōng ming', 打算: 'dǎ suan', 多少: 'duō shao', 早上: 'zǎo shang', 晚上: 'wǎn shang', 故事: 'gù shi', 月亮: 'yuè liang', 舒服: 'shū fu', 清楚: 'qīng chu', 麻烦: 'má fan', 热闹: 'rè nao', 便宜: 'pián yi', 收拾: 'shōu shi', 商量: 'shāng liang', 头发: 'tóu fa', 耳朵: 'ěr duo', 困难: 'kùn nan', 桌子上: 'zhuō zi shang', 书桌上: 'shū zhuō shang', 图书馆里: 'tú shū guǎn li' }); } catch (_) { }
