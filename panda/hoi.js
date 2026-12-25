/* Khu Phố hội 庙会: lễ tết theo lịch âm, đố đèn, thành ngữ, con giáp, mặt vẽ Kinh kịch + các mảnh văn hoá gắn sang khu khác */
SCENES.fair = () => {
  let g = `<rect x="-10" y="-10" width="1220" height="460" fill="#F8D9B4"/>` + W('M-10 -10H1210V120Q900 190 600 130Q300 90 -10 170Z', '#F0A98C', .5) + P(el(1010, 84, 46), '#FBEFC4', 1.4) + W(blob(1000, 78, 22, 8, 5), '#F3DDA0', .5);
  for (const [x, y, r, s] of [[60, 236, 80, 1], [190, 250, 60, 2], [1030, 246, 66, 3], [1150, 232, 84, 4], [860, 250, 48, 5], [350, 252, 50, 6]]) g += bush(x, y, r, s % 2 ? '#A9C987' : '#8AB573', s);
  /* cổng chùa ba gian */
  g += P(rc(404, 150, 392, 130, 3), '#E8B79A') + [416, 520, 660, 764].map(x => P(rc(x, 116, 20, 180, 3), '#D9584E')).join('') + roof(600, 116, 132, '#6B9A7B') + roof(468, 140, 84, '#7DA98A') + roof(732, 140, 84, '#7DA98A') + P(rc(540, 122, 120, 40, 4), '#4F7159') + T(600, 153, 32, '庙会', '#FCE38A') + P('M546 280V206Q600 172 654 206V280Z', '#8B5F48') + W('M556 280V212Q600 186 644 212V280Z', '#F7D75E', .4) + [446, 712].map(x => P(rc(x, 186, 52, 60, 3), '#F7E3B8', 1.3) + K(`M${x + 17} 188V244M${x + 35} 188V244M${x + 2} 216H${x + 50}`, 2, '#C88B5E')).join('');
  g += [[508, '天天向上'], [676, '好好学习']].map(([x, t]) => P(rc(x, 172, 28, 104, 2), '#D9584E', 1.3) + [...t].map((c, i) => T(x + 14, 194 + i * 24, 20, c, '#FCE38A')).join('')).join('');
  /* dây đèn lồng */
  g += K('M-10 34Q200 118 404 66M796 66Q1000 118 1210 34', 2.4, '#8B5F48') + [[70, 62, .7], [170, 88, .8], [280, 88, .7], [920, 90, .7], [1030, 86, .8], [1140, 60, .7]].map(([x, y, s]) => at(x, y + 32 * s, s, O.lantern)).join('');
  /* sân lát đá */
  g += P('M-10 286Q600 268 1210 286V460H-10Z', '#F0D2A6', 1.3) + `<path d="M-10 290Q600 272 1210 290V460H-10Z" fill="url(#hatch)" opacity=".14"/>`; const R = rnd(21); for (let i = 0; i < 26; i++) { const x = R() * 1200, y = 306 + R() * 120; g += K(`M${x} ${y}q14 -7 30 0`, 1.2, '#C79F70', .6); }
  /* gian hàng */
  const stall = (x, c, t, items) => P(rc(x - 84, 176, 10, 170, 2), '#C88B5E') + P(rc(x + 74, 176, 10, 170, 2), '#C88B5E') + items + P(rc(x - 96, 284, 192, 62, 5), '#DDA574') + W(`M${x - 90} 316H${x + 90}V340H${x - 90}Z`, '#8B5F48', .16) + T(x, 326, 26, t, '#A8433A') + P(`M${x - 104} 196L${x - 84} 146H${x + 84}L${x + 104} 196Q${x + 91} 212 ${x + 78} 196Q${x + 65} 212 ${x + 52} 196Q${x + 39} 212 ${x + 26} 196Q${x + 13} 212 ${x} 196Q${x - 13} 212 ${x - 26} 196Q${x - 39} 212 ${x - 52} 196Q${x - 65} 212 ${x - 78} 196Q${x - 91} 212 ${x - 104} 196Z`, c) + [-52, 0, 52].map(d => W(`M${x + d - 13} 148H${x + d + 13}L${x + d + 19} 200H${x + d - 19}Z`, '#FFFDF8', .6)).join('');
  g += stall(140, '#E0685C', '小吃', at(140, 290, .62, kid({ patch: 1, bust: 1, arms: [[-40, -60], [40, -60]] })) + at(82, 268, .6, O.zongzi) + at(196, 268, .6, O.tangyuan)) + stall(1060, '#7FA9CB', '面人', at(1060, 290, .62, kid({ sp: 'rabbit', bust: 1, arms: [[-40, -60], [40, -60]] })) + at(1002, 258, .5, O.mask()) + at(1118, 258, .5, O.mask('#6E9DC4')));
  g += at(118, 274, .5, O.jiaozi);
  /* múa lân + các bạn */
  g += P('M596 330C640 300 676 316 706 318C742 320 768 300 800 318C822 332 824 362 816 386L800 378L786 390L770 379L754 391L738 380L722 392L706 380L690 391L674 380L658 390L642 379L626 388L604 380Z', '#E0584C') + K('M612 338C650 318 684 332 708 334C742 336 770 318 798 332', 6, '#F7D75E') + K('M616 358C652 340 684 352 708 354C742 356 772 340 806 354', 4, '#8AB573') + P('M812 326C836 300 852 312 842 328C856 330 850 348 834 344C828 346 820 340 812 326Z', '#F7D75E', 1.4) + [672, 772].map(x => P(rc(x - 15, 384, 13, 26, 4), '#F7E3A8', 1.3) + P(rc(x + 5, 384, 13, 26, 4), '#F7E3A8', 1.3) + P(el(x - 9, 412, 11, 7), BLK, 1.3) + P(el(x + 12, 412, 11, 7), BLK, 1.3)).join('') + at(566, 352, 1.35, O.lion) + at(352, 418, .74, kid({ patch: 1, skirt: '#E8A0A8', eyes: 'joy', mouth: 'open', arms: [[-46, -84], [44, -78]], hold: at(50, -96, .62, O.tanghulu) })) + at(254, 424, .66, kid({ sp: 'ginger', arms: [[-42, -80], [40, -36]], hold: at(-46, -70, .7, O.lantern) })) + at(882, 420, .72, kid({ sp: 'calico', skirt: '#8FC7E0', eyes: 'joy', arms: [[-46, -88], [46, -88]] })) + at(966, 426, .6, kid({ sp: 'bun', mouth: 'open' })) + at(430, 420, .5, kid({ sp: 'grey', mouth: 'o' }));
  return g;
};
VB.fair = '0 0 1200 430';
const FART = { xuan: O.envelope, nguyen: O.tangyuan, thanh: O.kite, doan: O.zongzi, that: O.moon, trung: O.mooncake, cuu: O.tea, dong: O.jiaozi, lap: O.laba, giao: O.crackers };
const oart = (g, s = 1.5) => svg('0 0 160 160', at(80, 80, s, typeof g === 'function' ? g() : g));
const thu = ['日', '一', '二', '三', '四', '五', '六'], thuV = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const bai = l => l.src === 'vh' ? `文化课${l.no - 90}` : l.src === 'bs' ? `补充${l.no - 70}` : `第${l.no}课`;
const Hoi = {
  tab: 'le', T: [['le', '节日', 'Lễ tết'], ['den', '灯谜', 'Đố đèn'], ['tn', '成语', 'Thành ngữ'], ['giap', '生肖', 'Con giáp'], ['mat', '脸谱', 'Mặt nạ']],
  /* nạp bài văn hoá, và cuốn giáo trình đi kèm bản riêng (nếu có), mỗi thứ đúng một lần */
  async boot() {
    let ch = 0; const put = (k, ls) => { if (S[k]) return; ls.forEach(l => { if (!LS.some(x => x.id === l.id)) LS.push(JSON.parse(JSON.stringify(l))); }); S[k] = 1; ch = 1; }; put('vh1', VHOA);
    /* bản riêng có thể kèm nhiều cuốn: window.BOOKS = [{ id, title, lessons }]. Bài đã xoá không tự mọc lại; ảnh trang và băng nghe luôn theo bản mới */
    const B = [...(window.BOOKS || []), window.PRIVATE_BOOK].filter(Boolean);
    B.forEach(b => { put('bk_' + b.id, b.lessons); if (b.v && S['bv_' + b.id] !== b.v) { b.lessons.forEach(l => { const o = LS.find(x => x.id === l.id); if (o) l.words.forEach(w => { if (!o.words.some(x => x.zh === w.zh)) o.words.push(w); }); }); S['bv_' + b.id] = b.v; ch = 1; } /* v mới: thêm từ còn sót vào bài đã có trên kệ */ b.lessons.forEach(l => { const o = LS.find(x => x.id === l.id); if (o) ['pages', 'track', 'pack', 'wb', 'kt'].forEach(k => { if (l[k] && JSON.stringify(o[k]) !== JSON.stringify(l[k])) { o[k] = l[k]; ch = 1; } }); }); });
    if (B.length) { Gate.lv = lesson(S.sc)?.level || Math.min(...B.map(b => b.lessons[0].level)); const m = LS.filter(l => l.src === 'toi' && l.words.some(w => !w.hv)); if (m.length && await Dict.load().catch(() => 0)) m.forEach(l => l.words.forEach(w => { const h = !w.hv && Dict.hv(w.zh); if (h) { w.hv = h; ch = 1; } })); }
    if (ch) { sortLS(); await DB.lessons(); save(); }
  },
  /* tờ lịch treo tường ở cổng trường */
  lich(t = new Date()) {
    const l = Lich.am(t), k = Lich.tiet(t), T = TIET[k.i], n = Fest.next(t)[0], f = n.f; if (!l) return '';
    return `<div class="lich"><div class="paper to"><p class="to-h"><span lang="zh-CN">${t.getMonth() + 1}月</span> tháng ${t.getMonth() + 1}, ${t.getFullYear()}</p><p class="to-d">${t.getDate()}</p><p><b lang="zh-CN">星期${thu[t.getDay()]}</b> ${thuV[t.getDay()]}</p><p class="to-a"><b lang="zh-CN">${Lich.zh(l)}</b><br>Âm lịch ${l.d}/${l.m}${l.leap ? ' nhuận' : ''}, năm ${Lich.canvi(l.y)}</p><p class="sm"><span lang="zh-CN">${T[0]}</span> ${T[1]}: ${T[2]}</p></div>
    <div class="paper le-n"><div class="le-a">${oart(FART[f[0]], 1.4)}</div><div><h2>${n.n ? `Còn ${n.n} ngày nữa đến ${f[3]}` : `Hôm nay là ${f[3]}!`}</h2><p class="le-z">${rb(f[1], f[2])} ${sayB(f[1])}</p><p>Ngày ${n.d.toLocaleDateString('vi')}. Món của ngày này: ${this.mix(f[5])}.</p><div class="row"><button class="btn s red" data-fe="${f[0]}">Nghe chuyện ngày lễ</button><a class="btn s" href="#le-hoi">Ra Phố hội</a></div></div></div></div>`;
  },
  mix: s => esc(s).replace(/\p{Script=Han}+/gu, m => `<span lang="zh-CN">${m}</span>`),
  deco() { const f = Fest.season(); return f ? `<div class="deco" aria-hidden="true">${[O.lantern, FART[f[0]], O.lantern].map((o, i) => `<span class="d${i}">${oart(o, i === 1 ? 1.2 : 1.5)}</span>`).join('')}</div>` : ''; },
  bind(v) { $$('[data-fe]', v).forEach(b => b.onclick = () => this.fest(b.dataset.fe)); },
  go(id, h) { S.sc = id; Hall.tk = ''; save(); $('#dlg').close(); location.hash = h; },
  fest(k) {
    const f = Fest.id(k), id = 'vh-' + (k === 'giao' ? 'xuan' : k), l = lesson(id), n = Fest.next().find(x => x.f === f), t = (l || VHOA.find(x => x.id === id))?.texts[0];
    const d = modal(`<div class="fe"><div class="fe-h">${oart(FART[k], 1.5)}<div><h2>${rb(f[1], f[2])} ${sayB(f[1])}</h2><p><b>${f[3]}</b>, ${Array.isArray(f[4]) ? (f[4][1] < 0 ? 'ngày cuối tháng Chạp' : `ngày ${f[4][1]} tháng ${f[4][0]} âm lịch`) : 'tính theo tiết khí'}. Lần tới: ${n.d.toLocaleDateString('vi')}.</p><p>Món ăn: ${this.mix(f[5])}.</p></div></div><div class="fc-ex">${sayB(f[6])}<div>${rb(f[6])}<p>${esc(f[7])}</p></div></div>${t && k !== 'giao' ? `<h3>${rb(t.title)}</h3>${t.zh.split('\n').map((s, i) => `<div class="ln">${sayB(s)}<div>${wordy(s)}<p class="sm">${esc(t.vi.split('\n')[i])}</p></div></div>`).join('')}` : ''}<div class="vs"><b>So với Việt Nam</b><p>${esc(SOVN[k])}</p></div>${l ? `<div class="row"><button class="btn red" data-w>Học từ của bài này</button><button class="btn" data-r>Đọc và trả lời câu hỏi</button></div>` : ''}</div>`, 'wide');
    if (l) { $('[data-w]', d).onclick = () => this.go(id, 'ban-hoc'); $('[data-r]', d).onclick = () => this.go(id, 'hanh-lang--doc'); }
  },
  /* thành ngữ của ngày: đổi mỗi ngày, theo thứ tự */
  tn: (i = Lich.num(new Date()) % TNGU.length) => TNGU[i],
  tnHtml: (x, big) => `<p class="tn-z">${rb(x[0], x[1])} ${sayB(x[0])}</p><p class="hv">${esc(x[2])}</p><p class="mean">${esc(x[3])}</p><p>${esc(x[4])}</p>${big ? `<div class="fc-ex">${sayB(x[5])}<div>${rb(x[5])}<p>${esc(x[6])}</p></div></div><p class="sm">Bên mình nói: ${esc(x[7])}.</p>` : ''}`,
  tnCard() { return `<div class="paper note-y tn"><h2><span lang="zh-CN">每日成语</span>Thành ngữ hôm nay</h2>${this.tnHtml(this.tn(), 1)}<a class="btn s" href="#le-hoi" data-tn>Xem cả tập</a></div>`; },
  page(v) {
    v.innerHTML = `<section class="hero">${scene('fair', 'Phố hội trước cổng chùa: gấu trúc múa lân, quầy bánh, quầy mặt nạ, dây đèn lồng')}</section><div class="wrap"><div class="pt"><h1><span lang="zh-CN">庙会 · 中国文化</span>Phố hội văn hoá</h1></div><div class="tabs big" role="tablist">${this.T.map(t => `<button class="tab${t[0] === this.tab ? ' on' : ''}" role="tab" aria-selected="${t[0] === this.tab}" data-t="${t[0]}"><span lang="zh-CN">${t[1]}</span> ${t[2]}</button>`).join('')}</div><div id="hb"></div></div>`;
    $$('[data-t]', v).forEach(b => b.onclick = () => { this.tab = b.dataset.t; route(1); }); this['p_' + this.tab]($('#hb')); this.bind(v);
  },
  p_le(b) {
    const L = VHOA.filter(l => !l.k).map(l => lesson(l.id)).filter(Boolean), ar = { 'vh-tra': O.tea, 'vh-thu': O.brush, 'vh-giap': O.dragon, 'vh-kinh': O.mask() };
    b.innerHTML = `<p class="lead">Lễ gần nhất đứng đầu. Bấm vào tấm thiệp để nghe chuyện, học câu chúc và so với tục lệ bên mình.</p><div class="fes">${Fest.next().map(({ f, d, n }) => `<button class="paper fes-c" data-fe="${f[0]}">${oart(FART[f[0]], 1.4)}<b lang="zh-CN">${f[1]}</b><strong>${f[3]}</strong><small>${n ? `Còn ${n} ngày` : 'Hôm nay'}, ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}</small></button>`).join('')}</div>${L.length ? `<h2 class="h"><span lang="zh-CN">文化课</span>Bài đọc văn hoá khác</h2><div class="fes">${L.map(l => `<button class="paper fes-c" data-vh="${l.id}">${oart(ar[l.id] || O.book, 1.4)}<b lang="zh-CN">${l.zh}</b><strong>${l.vi}</strong><small>HSK ${l.level}, ${l.words.length} từ</small></button>`).join('')}</div>` : ''}`;
    $$('[data-vh]', b).forEach(x => x.onclick = () => this.go(x.dataset.vh, 'hanh-lang--doc'));
  },
  p_den(b) {
    b.innerHTML = `<div class="den"><div class="den-a" aria-hidden="true">${oart(O.lantern, 1.7)}${oart(O.lantern, 1.4)}</div><section class="paper qz-p" id="dq"></section></div>`;
    const mk = () => shuf(DENG).slice(0, 5).map(d => { const o = shuf(d.o); return Q.pick(`<p class="qh"><small lang="zh-CN">猜灯谜 · 打一字</small>Câu đố này nói về chữ nào?</p><p class="qz">${rb(d.q)}</p><p class="qv">${esc(d.vi)}</p>`, o.map(x => rb(x)), o.indexOf(d.a), `<p>${this.mix(d.why)}</p>`, { rev: `${rb(d.q)}<br>Đáp án: <b lang="zh-CN">${d.a}</b>. ${this.mix(d.why)}` }); });
    const run = () => runner($('#dq'), mk(), { key: 'deng', again: run, back: () => { this.tab = 'le'; route(1); } }); run();
  },
  p_tn(b) { const t = this.tn(); b.innerHTML = `<div class="tns">${[t, ...TNGU.filter(x => x !== t)].map((x, i) => `<article class="paper${i ? '' : ' note-y'}">${i ? '' : '<p class="sm"><b>Hôm nay</b></p>'}${this.tnHtml(x, 1)}</article>`).join('')}</div>`; },
  p_giap(b) {
    const show = v => { const [y, m, d] = v.split('-').map(Number), l = y ? Lich.am(new Date(y, m - 1, d)) : null, o = $('#gk'); if (!l) { o.innerHTML = '<p>Bạn nhập ngày sinh từ năm 1901 đến 2049 nhé.</p>'; return; } const i = (l.y - 4) % 12, g = GIAP[i]; o.innerHTML = `<p class="tn-z">${rb(`我属${g[0]}`)} ${sayB(`我属${g[0]}。`)}</p><p><b>Tuổi ${g[3]}</b>, năm ${Lich.canvi(l.y)} <span lang="zh-CN">${Lich.can(l.y)}年</span>. Sinh nhật âm lịch: <span lang="zh-CN">${Lich.zh(l)}</span>, tức ${l.d}/${l.m}${l.leap ? ' nhuận' : ''}.</p><p>Người ta hay nói tuổi này <span lang="zh-CN">${g[4]}</span>: ${g[5]}.</p>${i === 3 ? '<p class="sm">Ở Việt Nam, năm Mão là năm con mèo.</p>' : i === 1 ? '<p class="sm">Ở Việt Nam, năm Sửu là năm con trâu.</p>' : ''}`; $$('.gi').forEach((x, k) => x.classList.toggle('on', k === i)); };
    b.innerHTML = `<div class="g2"><section class="paper"><h2>Bạn tuổi con gì?</h2><p>Người sinh tháng Giêng, tháng Hai dương lịch dễ tính nhầm, vì năm con giáp đổi vào ngày Tết. Nhập ngày sinh để tính đúng.</p><p><label class="scope"><span>Ngày sinh</span><input class="inp" type="date" id="gd" min="1901-01-01" max="2049-12-31"></label></p><div id="gk" role="status"></div><p class="sm">Ngày sinh chỉ dùng để tính ngay trên máy, không lưu lại.</p></section><section class="paper"><h2>Hỏi tuổi cho lịch sự</h2><div class="fc-ex">${sayB('您属什么？')}<div>${rb('您属什么？')}<p>Bác tuổi con gì ạ? Câu này tế nhị hơn hỏi thẳng bao nhiêu tuổi.</p></div></div><div class="fc-ex">${sayB('今年是我的本命年。')}<div>${rb('今年是我的本命年。')}<p>Năm nay là năm tuổi của tôi. Nhiều người mặc đồ đỏ cả năm để tránh xui.</p></div></div></section></div><div class="gis">${GIAP.map(g => `<div class="gi"><button data-say="${g[0]}" aria-label="Nghe ${g[2]}"><b>${rb(g[0], g[1])}</b></button><span>${g[3]}, ${g[2]}</span></div>`).join('')}</div>`;
    $('#gd').onchange = e => show(e.target.value);
  },
  p_mat(b) { b.innerHTML = `<p class="lead">Trong Kinh kịch, màu trên mặt cho biết tính cách nhân vật trước khi họ cất tiếng hát.</p><div class="fes mats">${MAT.map(m => `<article class="paper fes-c">${oart(O.mask(m[1]), 1.6)}<b>${rb(m[3], m[4])} ${sayB(m[3])}</b><strong>${m[2]}: ${m[5]}</strong><small>${m[6]}</small></article>`).join('')}</div>${lesson('vh-kinh') ? '<p class="row"><button class="btn red" id="kk">Đọc bài về Kinh kịch</button></p>' : ''}`; const k = $('#kk'); if (k) k.onclick = () => this.go('vh-kinh', 'hanh-lang--doc'); },
};
/* ---------- trang sách của giáo trình riêng, xem ngay trong phòng đọc ---------- */
const Sach = {
  i: 0, a: null, src: '', slow: false, F: new Map(), U: new Map(),
  /* tệp gói của bài: tải một lần, giữ 4 tệp gần nhất. pack: JSON { tên trang: base64 webp }; băng: 'tệp.mp3#từ-đến' là khoảng byte trong tệp nối liền */
  get(f) {
    if (!this.F.has(f)) { const p = fetch(f).then(r => { if (!r.ok) throw new Error(r.status); return f.endsWith('.json') ? r.json() : r.arrayBuffer(); }); p.catch(() => this.F.delete(f)); this.F.set(f, p); while (this.F.size > 4) { const k = this.F.keys().next().value; this.F.delete(k); for (const [u, v] of this.U) if (v.f === k && u !== this.src) { URL.revokeObjectURL(v.url); this.U.delete(u); } } }
    return this.F.get(f);
  },
  keep(k, f, blob) { const url = URL.createObjectURL(blob); this.U.set(k, { f, url }); return url; },
  async img(l, s) { if (!l.pack) return s; if (this.U.has(s)) return this.U.get(s).url; const d = await this.get(l.pack), b = atob(d[s.replace(/^.*\/|\.\w+$/g, '')]); return this.keep(s, l.pack, new Blob([Uint8Array.from(b, c => c.charCodeAt(0))], { type: 'image/webp' })); },
  async aud(s) { const m = s.match(/^(.+)#(\d+)-(\d+)$/); if (!m) return s; if (this.U.has(s)) return this.U.get(s).url; const b = await this.get(m[1]); return this.keep(s, m[1], new Blob([b.slice(+m[2], +m[3])], { type: 'audio/mpeg' })); },
  on: l => !!l.pages?.length && Sach.i >= 0,
  /* sách bài tập: l.wb = { pages, pack, track, qs: [{ n, p: trang, o: 'ABC' hoặc '' nếu tự viết, a, tr: lời băng/lời giải }] }. Đang xem quyển nào thì trả về trang, băng của quyển đó */
  wb: false, v: l => Sach.wb && l.wb ? { ...l, ...l.wb, id: l.id, isWb: 1 } : l,
  sw: l => l.wb ? `<div class="sw" role="group" aria-label="Chọn sách">${[[0, 'Giáo trình'], [1, 'Sách bài tập']].map(([k, n]) => `<button class="btn s${!!k === Sach.wb ? ' on' : ''}" data-book="${k}" aria-pressed="${!!k === Sach.wb}">${n}</button>`).join('')}</div>` : '',
  goWb(l, last) { S.sc = l.id; this.wb = true; this.i = last ? (l.wb.test || 0) : 0; Ke.pg = false; Ke.test = !!last; Ke.wid = l.id + '|' + !!last; Ke.s = -1; Hall.tk = ''; save(); location.hash = 'hanh-lang--doc'; },
  book: l => (window.BOOKS || []).find(b => b.lessons.some(x => x.id === l.id))?.title || '',
  /* bài khoá đang mở: đoạn băng cuối cùng bắt đầu trước hoặc đúng ở trang này */
  cur(l) { return (l.track || []).filter(t => t.p <= this.i).at(-1); },
  tabs(l) {
    const n = l.pages?.length; if (!n) return ''; const T = l.track?.length ? [...(l.track[0].p > 0 ? [{ p: 0, n: 'Mở đầu' }] : []), ...l.track] : l.pages.map((_, i) => ({ p: i, n: '课文 ' + (i + 1) })), c = this.i < 0 ? null : T.filter(t => t.p <= this.i).at(-1);
    return `<div class="tabs">${T.map(t => `<button class="tab${t === c ? ' on' : ''}" data-pg="${t.p}" lang="zh-CN">${esc(t.n)}</button>`).join('')}${l.isWb ? '' : `<button class="tab${this.i < 0 ? ' on' : ''}" data-pg="-1">Đọc thêm</button>`}</div>`;
  },
  tape(l) {
    const t = this.cur(l); if (!t || !t.a && !t.w) return ''; const b = (f, n) => f ? `<button class="btn s${f === this.src ? ' red' : ''}" data-au="${esc(f)}">${ic('play')}<span>${n}</span></button>` : '';
    return `<div class="tape" role="group" aria-label="Băng nghe của sách">${b(t.a, `Nghe <span lang="zh-CN">${esc(t.n)}</span>`)}${b(t.w, 'Nghe từ mới')}<button class="btn s" data-slow aria-pressed="${this.slow}">${ic('slow')}Chậm</button><input type="range" min="0" max="1000" value="0" data-seek aria-label="Tua băng"><span class="tape-t">0:00</span></div>`;
  },
  html(l) {
    const n = l.pages.length, s = l.pages[this.i] || l.pages[this.i = 0], nav = `<div class="pg-n"><button class="btn s" data-pg="${this.i - 1}"${this.i ? '' : ' disabled'}>${ic('left')}Trước</button><span>Trang ${this.i + 1}/${n}</span><button class="btn s" data-pg="${this.i + 1}"${this.i < n - 1 ? '' : ' disabled'}>Sau${ic('right')}</button></div>`;
    return `${this.tape(l)}${nav}<button class="pg" data-zoom aria-label="Phóng to trang sách"><img ${l.pack ? 'data-src' : 'src'}="${esc(s)}" alt="Trang ${this.i + 1} của bài ${l.no}"></button>${n > 1 ? nav : ''}<p class="sm">Bấm vào trang để phóng to.</p>`;
  },
  /* phiếu trả lời của trang đang mở */
  sheet(l) {
    const q = l.qs.filter(x => x.p === this.i), st = (S.wb ||= {})[l.id] || { a: {}, d: {} }, g = st.d[this.i]; if (!q.length) return `<h3>Phiếu trả lời</h3><p>Trang này không có câu chấm điểm. Bạn nghe băng đọc theo, hoặc viết ra vở rồi lật tiếp.</p>`;
    const n = q.filter(x => this.ok(x, st.a[x.n])).length;
    return `<h3>Phiếu trả lời, trang ${this.i + 1}</h3>${g ? `<p class="wb-r ${n === q.length ? 'y' : ''}">Đúng ${n}/${q.length} câu</p>` : '<p class="sm">Nhìn đề ở trang sách, đánh dấu ở đây rồi bấm chấm.</p>'}<ul class="wbq">${q.map(x => { const u = st.a[x.n] || '', k = this.ok(x, u); return `<li class="${g ? (k ? 'y' : 'n') : ''}"><b>${esc(x.n)}</b><div>${x.o ? `<div class="wbo">${[...x.o].map(o => `<button class="${u === o ? 'on' : ''}${g && o === x.a ? ' r' : ''}" data-q="${esc(x.n)}" data-o="${o}" aria-pressed="${u === o}"${g ? ' disabled' : ''}>${o}</button>`).join('')}</div>` : `<input class="inp zhin" lang="zh-CN" data-q="${esc(x.n)}" value="${esc(u)}" aria-label="Câu ${esc(x.n)}" autocomplete="off"${g ? ' disabled' : ''}>`}${g ? `<p>${x.o ? (k ? '' : `Đáp án: <b>${esc(x.a)}</b>`) : `${x.self ? 'Câu mẫu' : 'Đáp án'}: <b lang="zh-CN">${esc(x.a.split('|')[0])}</b>`}</p>${x.tr ? `<p class="wbt" lang="zh-CN">${esc(x.tr).replace(/\n/g, '<br>')}</p>` : ''}` : ''}</div></li>`; }).join('')}</ul><div class="row">${g ? '<button class="btn" data-redo>Làm lại trang này</button>' : '<button class="btn red" data-mark>Chấm trang này</button>'}</div>${g ? '<p class="sm">Sách không in kèm đáp án và lời băng: phần này do máy chép và trường tự giải, thấy lạ thì bạn nghe lại nhé.</p>' : ''}`;
  },
  ok: (x, u) => !!u && (x.o ? u === x.a : x.self ? han(u).length > 1 && (!x.key || u.includes(x.key)) : x.a.split('|').some(a => nz(a) === nz(u))),
  side: l => l.isWb ? Sach.sheet(l) : `<h3>Từ của bài, ${l.words.length} từ</h3><ul class="pgw">${l.words.map(w => `<li>${sayB(w.zh)}<div><button class="w" data-w="${esc(w.zh)}">${rb(w.zh, w.py)}</button><span>${esc(w.vi)}</span></div></li>`).join('')}</ul>`,
  stop() { this.src = ''; if (this.a) this.a.pause(); },
  play(f) {
    if (!this.a) {
      this.a = new Audio(); this.a.preload = 'none'; ['play', 'pause', 'timeupdate', 'ended'].forEach(e => this.a.addEventListener(e, () => this.show()));
      this.a.addEventListener('error', () => { if (this.src) { toast('Không mở được đoạn băng này. Bạn kiểm tra mạng rồi thử lại.'); this.src = ''; this.show(); } });
    }
    try { speechSynthesis.cancel(); } catch (_) { }
    if (this.src === f) { if (this.a.paused) this.a.play().catch(() => { }); else this.a.pause(); }
    else { this.src = f; this.a.pause(); this.aud(f).then(u => { if (this.src !== f) return; this.a.src = u; this.a.playbackRate = this.slow ? .75 : 1; return this.a.play(); }).catch(e => { if (this.src !== f) return; this.src = ''; this.show(); toast(e.name === 'NotAllowedError' ? 'Băng đã sẵn sàng, bạn bấm nghe lần nữa nhé.' : 'Không mở được đoạn băng này. Bạn kiểm tra mạng rồi thử lại.'); }); }
    this.show();
  },
  show() {
    const a = this.a, f = s => `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}`; let mine = false;
    $$('[data-au]').forEach(b => { const m = b.dataset.au === this.src; mine = mine || m; b.classList.toggle('red', m); $('svg', b).outerHTML = ic(m && a && !a.paused ? 'pause' : 'play'); });
    const d = mine && a ? a.duration || 0 : 0, k = $('[data-seek]'), t = $('.tape-t'); if (k && !k.matches(':active')) k.value = d ? a.currentTime / d * 1000 : 0; if (t) t.textContent = d ? `${f(a.currentTime)} / ${f(d)}` : '0:00';
  },
  bind(root, l, again) {
    $$('[data-book]', root).forEach(b => b.onclick = () => { this.wb = b.dataset.book === '1'; this.i = 0; this.stop(); Ke.stop(); again(); });
    if (l.isWb) setTimeout(() => {
      const st = S.wb[l.id] ||= { a: {}, d: {} }, r = $('#rq'); if (!r) return; const re = () => { r.innerHTML = this.sheet(l); this.bind(root, l, again); };
      $$('[data-q]', r).forEach(b => { if (b.dataset.o) b.onclick = () => { st.a[b.dataset.q] = b.dataset.o; $$(`[data-q="${b.dataset.q}"]`, r).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); save(); }; else b.oninput = () => { st.a[b.dataset.q] = b.value.trim(); save(); }; });
      const m = $('[data-mark]', r), d = $('[data-redo]', r), q = l.qs.filter(x => x.p === this.i); if (m) m.onclick = () => { const no = q.filter(x => !st.a[x.n]).length; if (no === q.length) return toast('Bạn chưa trả lời câu nào.'); st.d[this.i] = 1; Prize.done(`wb-${l.id}-${this.i}`, q.filter(x => this.ok(x, st.a[x.n])).length / q.length, q.length); re(); }; if (d) d.onclick = () => { q.forEach(x => delete st.a[x.n]); delete st.d[this.i]; save(); re(); };
    });
    $$('[data-pg]', root).forEach(b => b.onclick = () => { this.i = +b.dataset.pg; const t = this.i < 0 ? null : this.cur(l); if (!t || ![t.a, t.w].includes(this.src)) this.stop(); again(); const e = $('.tabs', root); if (e && e.getBoundingClientRect().top < 0) e.scrollIntoView(); });
    const z = $('[data-zoom]', root); if (z) z.onclick = () => modal(`<div class="zoom"><img src="${esc($('img', z).src)}" alt="Trang sách phóng to"></div>`, 'wide');
    const im = $('img[data-src]', root); if (im) this.img(l, im.dataset.src).then(u => { im.src = u; }).catch(() => { im.closest('.pg').outerHTML = '<div class="empty"><p>Không tải được trang sách. Bạn kiểm tra mạng rồi mở lại bài này.</p></div>'; });
    const t = this.i < 0 ? null : this.cur(l), mp = t?.a.includes('#') && t.a.split('#')[0]; if (mp) this.get(mp).catch(() => { });
    $$('[data-au]', root).forEach(b => b.onclick = () => this.play(b.dataset.au));
    const s = $('[data-slow]', root); if (s) s.onclick = () => { this.slow = !this.slow; s.setAttribute('aria-pressed', this.slow); if (this.a) this.a.playbackRate = this.slow ? .75 : 1; };
    const k = $('[data-seek]', root); if (k) { k.oninput = () => { if (this.a?.duration && this.src) this.a.currentTime = k.value / 1000 * this.a.duration; }; this.show(); }
  },
};
