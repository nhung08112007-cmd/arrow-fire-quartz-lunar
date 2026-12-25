/* Khởi động: thanh biển gỗ, hộp bút tuỳ chọn, chuyển khu, tra từ */
const PLACES = [
  ['cong', '校门', 'Cổng trường', () => P(rc(20, 58, 120, 80, 3), '#D68862') + `<rect x="20" y="58" width="120" height="80" fill="url(#brick)"/>` + P('M10 60L80 18L150 60Z', '#8FB6D4') + P('M62 138V100Q80 82 98 100V138Z', '#C88B5E') + P(rc(30, 78, 22, 24, 2), '#F7E38C') + P(rc(108, 78, 22, 24, 2), '#F7E38C') + at(80, 20, .5, FLAG), v => Gate.page(v)],
  ['ban-hoc', '书桌', 'Bàn học', () => at(80, 76, 1.9, O.book) + at(128, 118, .7, O.pencil), v => Desk.page(v)],
  ['bang-den', '教室', 'Lớp học', () => at(80, 78, 1.5, O.board), v => Board.page(v)],
  ['hanh-lang', '走廊', 'Hành lang', () => P(rc(22, 22, 116, 118, 6), '#EFA3B4') + [0, 1, 2, 3].map(i => P(rc(32 + (i % 2) * 50, 32 + (i >> 1) * 52, 44, 46, 4), '#F6C8C8') + `<circle cx="${68 + (i % 2) * 50}" cy="${56 + (i >> 1) * 52}" r="3" fill="${INK}"/>` + at(52 + (i % 2) * 50, 56 + (i >> 1) * 52, .4, [O.lantern, O.book, O.brush, O.flower()][i])).join(''), v => Hall.page(v)],
  ['le-hoi', '庙会', 'Phố hội', () => at(80, 92, 1.55, O.lion) + at(24, 44, .62, O.lantern) + at(138, 44, .62, O.lantern), v => Hoi.page(v)],
  ['ban-do', '贴纸地图', 'Bản đồ sticker', () => P('M14 36L58 22L102 36L146 22V122L102 138L58 122L14 138Z', '#F7E3A8') + W('M14 36L58 22V122L14 138Z', '#A9C987', .6) + W('M102 36L146 22V122L102 138Z', '#8FC7E0', .6) + K('M58 22V122M102 36V138', 1.6) + K('M34 104q20 -30 44 -14t42 -34', 3, '#D9584E') + at(122, 52, .7, O.flower()), v => Game.page(v)],
];
let CUR = '';
function chips() { const c = $('#chips'); if (c) c.innerHTML = `<a href="#ban-do" title="Hoa đỏ bé ngoan">${svg('0 0 160 160', st_(O.flower()))}<b>${S.fl}</b><span>hoa đỏ</span></a><a href="#ban-do" title="Phiếu đổi sticker">${svg('0 0 160 160', at(80, 80, 1.5, P(rc(-44, -26, 88, 52, 6), '#F7E38C') + K('M18 -24V24', 2) + at(-14, 2, .6, O.flower())))}<b>${S.tk}</b><span>phiếu</span></a><a href="#cong" title="Chuỗi ngày học">${svg('0 0 160 160', st_(O.lantern))}<b>${Prize.streak()}</b><span>ngày liền</span></a>`; }
function caseBar() {
  const s = S.set, b = $('#case'), t = (k, l, hint) => `<button class="tag${s[k] ? ' on' : ''}" data-k="${k}" aria-pressed="${!!s[k]}" title="${hint}">${l}</button>`;
  b.innerHTML = t('py', 'Pinyin', 'Hiện pinyin trên đầu chữ') + t('hv', 'Hán Việt', 'Hiện âm Hán Việt') + t('tone', 'Màu thanh điệu', 'Tô màu chữ theo thanh') + `<button class="tag${s.rate < 1 ? ' on' : ''}" data-k="rate" aria-pressed="${s.rate < 1}" title="Tốc độ giọng đọc">${ic(s.rate < 1 ? 'slow' : 'say')}Đọc ${s.rate < 1 ? 'chậm 0.7x' : 'chuẩn 1.0x'}</button>`;
  document.body.classList.toggle('nopy', !s.py); document.body.classList.toggle('nohv', !s.hv); document.body.classList.toggle('tones', !!s.tone);
  $$('button', b).forEach(x => x.onclick = () => { const k = x.dataset.k; k === 'rate' ? s.rate = s.rate < 1 ? 1 : .7 : s[k] = s[k] ? 0 : 1; save(); caseBar(); });
}
function route(stay) {
  const h = location.hash.slice(1), [id, sub] = h.split('--'), p = PLACES.find(x => x[0] === id) || PLACES[0], y = scrollY; closePop(); try { speechSynthesis.cancel(); } catch (_) { } Hall.stop?.(); Sach.stop();
  $$('#nav a').forEach(a => a.dataset.id === p[0] ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); const v = $('#view'); v.className = 'pg-' + p[0]; Hall.sub = sub || ''; p[4](v); chips(); CUR = p[0]; if (stay === 1) scrollTo(0, y); else if (h) { const top = $('.sign').offsetHeight; if (scrollY > top) scrollTo(0, 0); }
}
/* chọn phạm vi học: cả kho, một cấp, một bài, tài liệu của mình, từ hay quên */
function inScope(sc = S.sc) { if (/^L\d$/.test(sc)) return LS.filter(l => l.level === +sc[1]); if (sc === 'toi') return LS.filter(l => l.src === 'toi'); const l = lesson(sc); return l ? [l] : LS; }
const wordsIn = (sc = S.sc) => { const m = new Map(); inScope(sc).forEach(l => l.words.forEach(w => m.has(w.zh) || m.set(w.zh, w))); return [...m.values()]; };
function scopeSel(need) {
  const ok = l => !need || need.some(k => l[k].length), has = LS.filter(ok), lv = [...new Set(has.map(l => l.level))].sort(), o = (v, t) => `<option value="${esc(v)}"${S.sc === v ? ' selected' : ''}>${esc(t)}</option>`; if (S.sc && !/^L\d$|^toi$/.test(S.sc) && !lesson(S.sc)) S.sc = '';
  return `<label class="scope"><span>Học từ</span><select class="inp" id="scope">${o('', 'Tất cả các bài')}${has.some(l => l.src === 'toi') ? o('toi', 'Tài liệu mình nhập') : ''}${lv.map(n => `<optgroup label="HSK ${n}">${o('L' + n, `Cả cấp HSK ${n}`)}${has.filter(l => l.level === n).map(l => o(l.id, `${bai(l)} ${l.zh || l.vi}`)).join('')}</optgroup>`).join('')}</select></label>`;
}
const bindScope = f => { const s = $('#scope'); if (s) s.onchange = () => { S.sc = s.value; save(); f(); }; };

/* ---------- giấy note tra từ ---------- */
function closePop() { const p = $('#pop'); if (p) p.hidden = true; $$('.w.on').forEach(x => x.classList.remove('on')); }
async function popWord(node) {
  const z = node.dataset.w, p = $('#pop'); closePop(); node.classList.add('on'); const show = () => {
    const w = Dict.get(z), each = !w?.vi && [...z].length > 0 ? [...z].map(c => Dict.get(c)).filter(Boolean) : []; p.innerHTML = `<button class="x" aria-label="Đóng">${ic('x')}</button><div class="pop-h">${rb(z, w?.py)}${sayB(z)}</div><p class="hv">${esc(Dict.hv(z))}</p>${w?.vi ? `<p class="mean">${w.pos ? `<i>${esc(w.pos)}</i> ` : ''}${esc(w.vi)}</p>${w.ex ? `<p class="px" lang="zh-CN">${esc(w.ex)}</p><p class="sm">${esc(w.exVi)}</p>` : ''}` : each.length ? each.map(c => `<p class="mean"><b lang="zh-CN">${c.zh}</b> ${esc(c.vi)}</p>`).join('') : '<p class="sm">Từ này chưa có trong kho. Bạn có thể thêm nghĩa ở mục Sửa bài.</p>'}${chuyen(z)}${!Srs.get({ zh: z }) && w?.vi && wordsIn('').some(x => x.zh === z) ? `<button class="btn s" data-learn>Đưa vào ôn</button>` : ''}`;
    p.hidden = false; const r = node.getBoundingClientRect(), W = Math.min(300, innerWidth - 20); p.style.width = W + 'px'; p.style.left = Math.max(10, Math.min(innerWidth - W - 10, r.left + r.width / 2 - W / 2)) + scrollX + 'px'; const ph = p.offsetHeight, up = r.bottom + ph + 90 > innerHeight && r.top > ph + 10; p.style.top = (up ? r.top - ph - 8 : r.bottom + 8) + scrollY + 'px'; $('.x', p).onclick = closePop; const b = $('[data-learn]', p); if (b) b.onclick = () => { S.srs[z] = { i: 0, n: 0, l: 1, r: 0, d: Date.now(), t: Date.now() }; save(); toast('Đã đưa vào chồng thẻ cần ôn.'); closePop(); };
  }; show(); if (!Dict.get(z)?.vi || !Dict.hv(z)) { await Dict.load(); if (node.classList.contains('on')) show(); if (!Dict.get(z)?.vi) { await Dict.load(true); if (node.classList.contains('on')) show(); } }
}
const wordy = s => Dict.seg(s).map(w => isHan([...w][0]) ? `<button class="w" data-w="${esc(w)}">${rb(w, (Dict.get(w)?.py || '').split('/')[0].trim() || undefined)}</button>` : esc(w)).join('').replace(/(<button class="w"(?:(?!<\/button>).)*<\/button>)(\s*[，。！？、：；”）》!?,.:]+)/g, '<span class="nw">$1$2</span>');
document.addEventListener('click', e => { const s = e.target.closest('[data-say]'); if (s) { e.stopPropagation(); Say.go(s.dataset.say, +s.dataset.r || 0); return; } const w = e.target.closest('.w'); if (w) return void popWord(w); if (!e.target.closest('#pop')) closePop(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closePop(); });

(async () => {
  document.body.insertAdjacentHTML('afterbegin', DEFS); $('#face').innerHTML = svg('0 0 160 160', at(80, 228, 1.2, kid({ patch: 1, nobody: 1, arms: [] })));
  $('#nav').innerHTML = PLACES.map(p => `<a href="#${p[0]}" data-id="${p[0]}">${svg('0 0 160 160', p[3]())}<span><b lang="zh-CN">${p[1]}</b><i>${p[2]}</i></span></a>`).join('');
  await DB.load(); sortLS(); caseBar(); chips(); await Goi.boot(1); await Hoi.boot(); if (/\/panda\//.test(location.pathname)) $('#back').hidden = false; addEventListener('hashchange', () => route()); route(1);
})();
