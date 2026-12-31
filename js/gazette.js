/* =========================================================
   BÁO TCHI CHỦ NHẬT (#/bao, #/bao/<thứ Hai của tuần>, #/bao/nam-<năm>) — tờ báo ghép từ chính tuần học của người dùng.
   Không lưu bài báo: mỗi lần mở lại tính từ dữ liệu gốc (log, lịch sử thẻ, sách, bài viết, trích dẫn, bài học đã xong).
   ========================================================= */
const Gazette = (() => {
  const { K, st, p, c, e, at, many, box, hand, bold, puff, cloud, star5, spark, flower, who, scene } = TK;
  const PAPER = '#fffaf0', PINK = '#ff8fb8', YEL = '#ffdf6b', BLUE = '#a9c9f5';
  const iso = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const add = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const monday = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return add(x, -((x.getDay() + 6) % 7)); };
  const num = n => Math.round(n).toLocaleString('vi'), dm = d => `${new Date(d).getDate()}/${new Date(d).getMonth() + 1}`;

  /* gom số liệu trong khoảng [a, b) */
  function gather(a, b) {
    const A = +a, B = +b, inn = t => t >= A && t < B, log = Store.get('log', {}), sum = {}, days = [];
    for (let d = new Date(a); d < b; d = add(d, 1)) { const v = log[iso(d)] || {}; Object.entries(v).forEach(([k, n]) => sum[k] = (sum[k] || 0) + n); days.push({ d, v, on: Object.values(v).some(x => x > 0) }); }
    const lost = [], cs = Object.fromEntries(Store.list('courses').map(x => [x.id, x]));
    Store.list('cards').forEach(k => { const h = (k.history || []).filter(x => inn(x[0])), f = h.filter(x => x[1] < 3).length; if (f) lost.push({ k, f, lang: cs[k.courseId]?.name || '' }); });
    lost.sort((x, y) => y.f - x.f || (y.k.lapses || 0) - (x.k.lapses || 0));
    const day = s => s ? +parse(String(s).slice(0, 10)) : 0;
    const books = Store.list('books').filter(x => x.status === 'done' && inn(day(x.end))), posts = Store.list('posts').filter(x => inn(x.created || 0)), quotes = Store.list('quotes').filter(x => inn(x.created || 0));
    const less = Store.list('acad').filter(x => x.done && inn(+x.done) && x.lesson), gala = Store.list('acad').filter(x => x.kind === 'gala' && inn(x.at));
    return { a, b, sum, days, on: days.filter(x => x.on).length, lost, books, posts, quotes, less, gala };
  }
  /* tin trang nhất: chuyện lớn nhất tuần */
  function head(g, year) {
    const w = year ? 'năm' : 'tuần', bk = g.books[0], po = [...g.posts].sort((x, y) => (y.words || 0) - (x.words || 0))[0], W = g.sum.write || 0, R = g.sum.review || 0;
    if (g.gala[0]) return { art: 'gala', t: `Cắt băng khánh thành “${g.gala[0].title}”`, s: `Cả phố kéo tới xem. Ban nhạc chơi sai một nốt, không ai phàn nàn.` };
    if (bk) return { art: 'book', t: g.books.length > 1 ? `${g.books.length} chuyến tàu về ga trong một ${w}` : `Chuyến tàu “${bk.title}” đã về ga`, s: `${bk.author && g.books.length === 1 ? 'Sách của ' + bk.author + '. ' : ''}${g.books.length > 1 ? 'Cập bến: ' + g.books.slice(0, 6).map(x => x.title).join(', ') + '.' : bk.pages ? `Hành khách duy nhất đã đi hết ${bk.pages} km và bước xuống lúc còn muốn đi tiếp.` : 'Hành khách bước xuống lúc còn muốn đi tiếp.'}` };
    if (g.less.length > 1) return { art: 'class', t: `${g.less.length} bài học xong trong một ${w}`, s: 'Bảng đen bị lau tới mỏng đi một lớp, theo lời bác bảo vệ Học viện.' };
    if (po && (po.words || 0) >= 300) return { art: 'pen', t: `“${po.title || 'Bài chưa đặt tên'}” ra đời`, s: `Bài dài ${num(po.words)} chữ. Lọ mực trong Phòng Viết vơi hẳn xuống.` };
    if (R >= 30) return { art: 'cards', t: `${num(R)} lượt chữ được gọi dậy`, s: `Có người ôn bài ${g.on} ngày trong ${w}. Quán Tỉnh Rượu than vắng khách.` };
    if (W >= 100) return { art: 'pen', t: `${num(W)} chữ được viết xuống`, s: 'Hãng mực gửi thư cảm ơn.' };
    if (g.on) return { art: 'cards', t: `Phố Tchi có người ghé ${g.on} ngày`, s: 'Không ồn ào. Mấy nhân vật ngoài ngõ vẫn kịp vẫy tay.' };
    return { art: 'sleep', t: `Một ${w} rất yên`, s: 'Không có tin gì. Cả toà soạn ngủ trưa, kể cả con mèo.' };
  }
  const ART = {
    gala: () => p('M150 250 V130 H550 V250Z', PAPER) + p('M126 132 L350 40 L574 132Z', PINK) + [190, 260, 440, 510].map(x => box(x - 12, 132, 24, 118, '#ffffff', 3)).join('') + p('M306 250 V178 Q350 136 394 178 V250Z', YEL) + p('M20 236 H680 V258 H20Z', PINK) + p('M350 246 C310 206 280 236 350 250 C420 236 390 206 350 246Z', YEL) + who('mascot', 100, 330, 1.05, { mood: 'joy' }) + who('star', 600, 330, 1, { mood: 'star' }) + who('note', 240, 332, .85, { mood: 'joy', color: PINK }) + who('booky', 470, 332, .85, { mood: 'joy' }),
    book: () => p('M-10 270 H710', 'none', 6) + many(18, i => box(i * 42, 276, 26, 9, BLUE, 3, 2.2)) + at(190, 266, box(-130, -128, 190, 100, PINK, 14) + [-112, -52, 8].map((x, i) => box(x, -108, 42, 44, PAPER, 7, 2.6) + (i === 1 ? '' : c(x + 21, -82, 11, i ? YEL : BLUE, 2.4))).join('') + [-96, -46, 10, 40].map(x => c(x, -14, 15, BLUE)).join('')) + at(390, 266, box(-100, -150, 90, 122, BLUE, 12) + box(-82, -128, 54, 44, PAPER, 7, 2.6) + p('M-10 -112 H84 C116 -112 118 -28 92 -28 H-10Z', BLUE) + p('M24 -112 L18 -156 H60 L54 -112Z', PINK) + c(78, -78, 3.6, K, 0) + c(98, -78, 3.6, K, 0) + p('M82 -66 q4 7 8 0', 'none', 2.4) + p('M92 -28 L124 0 H60Z', YEL) + [-78, -36, 14, 58].map(x => c(x, -16, 17, PINK)).join('')) + puff(400, 72, 34, 17, 8, '#ffffff') + puff(330, 46, 24, 12, 7, '#ffffff') + p('M560 270 V120', 'none', 6) + box(516, 84, 150, 52, YEL, 8) + hand(591, 119, 30, 'GA CUỐI') + who('fish', 620, 262, .9, { mood: 'joy', color: BLUE }),
    class: () => box(130, 30, 440, 190, '#3f5a78', 8, 5) + hand(350, 104, 46, 'hôm nay học', '#fffaf0') + p('M210 140 q70 -20 140 0 t140 0', 'none', 4).replace(/#2a2346/, '#fffaf0') + who('prof', 90, 330, 1.35, { mood: 'joy' }) + who('booky', 270, 332, .95, { mood: 'joy' }) + who('tomato', 400, 332, .95, { mood: 'wow', color: PINK }) + who('cloud', 540, 332, .95, { mood: 'joy', color: BLUE }) + star5(630, 80, 26, YEL),
    pen: () => p('M80 270 L200 60 H590 L640 270Z', '#ffffff') + many(6, i => p(`M${206 - i * 15} ${94 + i * 28} H${560 + i * 7 - (i === 5 ? 160 : 0)}`, 'none', 2.4)) + at(430, 210, p('M0 0 L20 -44 L150 -160 L182 -124 L48 -16Z', PINK) + p('M0 0 L20 -44 L48 -16Z', PAPER)) + at(90, 320, p('M-44 0 V-50 H44 V0Z', BLUE) + p('M-22 -50 V-66 H22 V-50', YEL)) + who('mascot', 620, 332, 1.2, { mood: 'joy' }),
    cards: () => [[150, -14, BLUE, '学'], [300, -4, PINK, '読'], [450, 6, YEL, '忘']].map(([x, r, f, t]) => at(x, 170, box(-62, -100, 124, 180, '#ffffff', 14) + box(-48, -86, 96, 152, f, 8, 2.4) + TK.kana(0, 16, 70, t), 1, r)).join('') + who('note', 590, 320, 1.35, { mood: 'joy', color: PINK }) + who('booky', 60, 330, .9, { mood: 'wink' }) + spark(560, 70, 20, YEL, 2) + spark(620, 120, 12, YEL, 2),
    sleep: () => p('M-10 270 H710', 'none', 4) + box(130, 170, 440, 22, YEL, 6) + p('M160 192 V280 M540 192 V280', 'none', 8) + who('mascot', 240, 172, 1.2, { mood: 'sleep' }) + who('cloud', 390, 172, 1.05, { mood: 'sleep', color: BLUE }) + box(470, 130, 70, 40, '#ffffff', 4) + hand(300, 60, 40, 'zzz') + hand(350, 34, 28, 'z') + at(600, 300, p('M-40 0 C-46 -34 36 -38 40 0Z', PINK) + p('M30 -14 C60 -10 56 14 20 4', 'none', 6) + p('M-38 -14 L-44 -36 L-30 -28 L-16 -36 L-14 -14', PINK, 2.6))
  };
  const pic = (k, l) => scene({ w: 700, h: 340, cls: 'gz-art', label: l, rough: 2.4, sky: [[0, '#fff3d0'], [1, '#ffffff']], back: many(24, i => `<path d="M${i * 34 - 60} 0 L${i * 34 + 20} 340" stroke="${K}" stroke-width="1" opacity=".07"/>`), front: ART[k]() });
  const sun = (x, y, r) => c(x, y, r, YEL, 2.8) + many(8, i => `<path d="M${x} ${y - r - 5} v-8" transform="rotate(${i * 45} ${x} ${y})" ${st(2.8)}/>`);
  const SKY = [['nắng to', () => sun(50, 46, 18)], ['nắng, ít mây', () => sun(36, 36, 13) + puff(58, 58, 26, 14, 8, '#ffffff', 2.6)], ['mưa rào', () => puff(50, 38, 32, 17, 9, BLUE, 2.6) + p('M34 64 l-6 14 M50 64 l-6 14 M66 64 l-6 14', 'none', 3)], ['bão chữ', () => puff(50, 34, 35, 18, 9, '#b9b3cf', 2.6) + p('M54 50 L40 72 H52 L46 90 L68 64 H56 L62 50Z', YEL, 2.4)]];
  const wx = n => SKY[n === 0 ? 0 : n < 10 ? 1 : n < 30 ? 2 : 3];
  const mini = f => `<svg viewBox="0 0 100 92" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"><g filter="url(#cz-m)">${f}</g></svg>`;
  function weather(g, live) {
    if (!live) return { t: 'Thời tiết tuần qua', s: 'Tính theo số chữ đã ôn mỗi ngày.', d: g.days.map(x => ({ d: x.d, n: x.v.review || 0, i: (x.v.review || 0) >= 30 ? 0 : x.v.review ? 1 : 2, u: 'lượt' })) };
    const t0 = new Date(); t0.setHours(0, 0, 0, 0); const q = Store.list('cards').filter(k => k.seen && k.due);
    return { t: 'Thời tiết bảy ngày tới', s: 'Mưa là thẻ tới hạn. Ra đường nhớ mang theo trí nhớ.', d: many2(7, i => { const a = +add(t0, i), b = +add(t0, i + 1), n = q.filter(k => (i ? k.due >= a : true) && k.due < b).length; return { d: new Date(a), n, i: SKY.indexOf(wx(n)), u: 'thẻ' }; }) };
  }
  const many2 = (n, f) => [...Array(n)].map((_, i) => f(i));
  const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  /* tuần đầu tiên có dữ liệu */
  function first() { const log = Object.keys(Store.get('log', {})).filter(k => /^\d{4}-\d\d-\d\d$/.test(k)).sort()[0]; return monday(log ? parse(log) : new Date()); }
  const no = m => Math.round((+m - +first()) / (7 * DAY)) + 1;
  function weeks() { const out = [], f = +first(); for (let m = monday(new Date()); +m >= f && out.length < 260; m = add(m, -7)) out.push(m); return out; }

  function paper(view, key) {
    const yr = /^nam-(\d{4})$/.exec(key)?.[1], now = new Date(), cur = monday(now); let a, b;
    if (yr) { a = new Date(+yr, 0, 1); b = new Date(+yr + 1, 0, 1); } else { a = key ? monday(parse(key)) : cur; if (isNaN(a) || +a > +cur) a = cur; b = add(a, 7); }
    const live = !yr && +a === +cur, g = gather(a, b), h = head(g, yr), W = weather(g, live), name = Store.settings().name || 'bạn', f = +first(), prev = !yr && +a > f ? iso(add(a, -7)) : '', next = !yr && !live ? iso(b) : '';
    const lost = g.lost.slice(0, yr ? 6 : 3), un = Store.list('books').filter(x => x.status === 'want'), ad = un.length && un[hashStr(iso(a)) % un.length], qs = g.quotes.length ? g.quotes : Store.list('quotes'), q = qs.length && qs[hashStr(iso(a) + 'q') % qs.length];
    const rd = Store.list('books').find(x => x.status === 'reading' && x.author), au = rd && Authors.list().find(x => x.books.includes(rd));
    const nums = [[g.sum.review, 'lượt ôn thẻ'], [g.sum.write, 'chữ đã viết'], [g.less.length, 'bài học xong'], [g.books.length, 'cuốn đã đọc'], [g.sum.note, 'ghi chú'], [g.sum.focus, 'phiên ấp trứng']].filter(x => x[0] > 0).slice(0, 5);
    const small = [...g.gala.slice(h.art === 'gala' ? 1 : 0).map(x => [`Cắt băng “${x.title}”`, 'Kéo vẫn còn bén.']), ...g.less.slice(0, 4).map(x => { const B = Academy.builtin.find(k => k.id === x.course); return [`Xong một bài ở ${B ? B.title : 'lớp giáo trình'}`, `Tan học ngày ${dm(+x.done)}.`]; }), ...g.posts.slice(0, 4).filter(x => !h.t.includes(x.title || '§')).map(x => [`Bài mới: “${x.title || 'chưa đặt tên'}”`, `${num(x.words || 0)} chữ, viết ngày ${dm(x.created)}.`]), ...(h.art === 'book' ? [] : g.books.slice(0, 3).map(x => [`Đọc xong “${x.title}”`, x.author || '']))].slice(0, 5);
    const max = Math.max(1, ...W.d.map(x => x.n));
    view.innerHTML = `<div class="gz-wrap"><nav class="gz-nav">${prev ? `<a class="btn" href="#/bao/${prev}">Số trước</a>` : '<span></span>'}<a class="btn" href="#gz-stack" id="gzS">Chồng báo cũ</a>${next ? `<a class="btn" href="#/bao/${next}">Số sau</a>` : '<span></span>'}</nav>
    <article class="gz"><header class="gz-top"><div class="gz-ear"><b>${yr ? 'Tập san năm' : `Số ${no(a)}`}</b><span>${yr || `${dm(a)} đến ${dm(add(a, 6))}`}</span></div><h1>Báo Tchi<br><em>Chủ nhật</em></h1><div class="gz-ear r"><b>Giá: một trang sách</b><span>${live && now.getDay() !== 0 ? 'bản in thử, Chủ nhật phát hành' : 'phát tận nhà ' + esc(name)}</span></div></header>
      <div class="gz-l"><section class="gz-main"><h2>${esc(h.t)}</h2><figure>${pic(h.art, h.t)}</figure><p class="gz-lead">${esc(h.s)}</p>
        <p>${g.on ? `Trong ${yr ? 'năm' : 'tuần'} này ${esc(name)} có mặt ${g.on} trên ${yr ? Math.min(g.days.length, Math.ceil((Math.min(+now, +b) - +a) / DAY)) : 7} ngày${g.on >= 7 && !yr ? ', không sót ngày nào' : ''}. ${nums.length ? `Sổ sách của toà soạn ghi được ${nums.slice(0, 3).map(x => `${num(x[0])} ${x[1]}`).join(', ')}.` : ''}` : 'Phóng viên đã gõ cửa nhiều lần. Trong nhà có tiếng thở đều.'}</p></section>
      <section class="gz-lost"><h3>Tìm trẻ lạc</h3>${lost.length ? `<div>${lost.map(({ k, f: n }) => `<figure><svg viewBox="-6 -8 112 110" aria-hidden="true" stroke-linejoin="round"><g filter="url(#cz-m)">${TAMA[TK.pick(k.id, TK.NAMES)]({ mood: 'sad', color: TK.pick(k.id + 'c', [PINK, BLUE, YEL]), free: 1 })}</g></svg><figcaption><b>${esc(k.word)}</b>${k.ipa && k.ipa !== k.word ? ` <i>${esc(k.ipa)}</i>` : ''}<br>Nghĩa là “${esc(k.meaning || k.def || '')}”. Bị quên ${n} lần${yr ? ' trong năm' : ''}.</figcaption></figure>`).join('')}</div><a href="#/quan">Ai thấy ở đâu xin tới Quán Tỉnh Rượu</a>` : `<p>${yr ? 'Cả năm' : 'Tuần này'} không chữ nào đi lạc. Đồn công an phường đóng cửa sớm.</p>`}</section>
      ${small.length ? `<section class="gz-news"><h3>Tin trong phố</h3>${small.map(x => `<p><b>${esc(x[0])}</b><br>${esc(x[1])}</p>`).join('')}</section>` : ''}
      ${q ? `<section class="gz-q"><blockquote>${esc(String(q.text).slice(0, 260))}</blockquote><cite>${esc(q.source || '')}</cite></section>` : ''}
</div>
      <div class="gz-r">${yr ? `<section class="gz-wx gz-year"><h3>Mười hai tháng</h3><div class="gz-bars">${many2(12, m => { const s = g.days.filter(x => x.d.getMonth() === m).filter(x => x.on).length; return `<span style="--v:${s / 31}"><i></i><b>${s}</b><small>Th${m + 1}</small></span>`; }).join('')}</div><p class="gz-n">Số ngày có mặt trong từng tháng.</p></section>`
        : `<section class="gz-wx"><h3>${W.t}</h3><div class="gz-days">${W.d.map(x => `<span title="${x.n} ${x.u}">${mini(SKY[x.i][1]())}<b>${DOW[x.d.getDay()]}</b><small>${x.n} ${x.u}</small></span>`).join('')}</div><p class="gz-n">${W.s}</p></section>`}
      ${au && !yr ? `<section class="gz-who"><h3>Khách trọ của tuần</h3>${Authors.front(au)}<p><b>${esc(au.name)}</b> đang ở nhà bạn cùng cuốn “${esc(rd.title)}”${rd.pages ? `, tới trang ${rd.page || 0}` : ''}.</p></section>` : ''}
      ${nums.length ? `<section class="gz-num"><h3>Sổ chợ</h3><dl>${nums.map(x => `<div><dt>${x[1]}</dt><dd>${num(x[0])}</dd></div>`).join('')}</dl></section>` : ''}
      ${ad && !yr ? `<section class="gz-ad"><h3>Rao vặt</h3><p>Một cuốn <b>${esc(ad.title)}</b> còn mới, nằm kệ đã lâu, tính hiền, cần người đọc. Không cần kinh nghiệm.</p><a href="#/sach/${ad.id}">Tới xem</a></section>` : ''}</div>
    </article>
    <section class="gz-stack" id="gz-stack"><h2>Chồng báo cũ</h2><div>${[...new Set(weeks().map(m => m.getFullYear()))].map(y => `<a class="gz-old yr ${yr == y ? 'on' : ''}" href="#/bao/nam-${y}"><b>Tập san ${y}</b><small>cả năm</small></a>`).join('')}${weeks().map(m => `<a class="gz-old ${!yr && +m === +a ? 'on' : ''}" href="#/bao/${iso(m)}"><b>Số ${no(m)}</b><small>${dm(m)} đến ${dm(add(m, 6))}</small></a>`).join('')}</div></section></div>`;
    $('#gzS', view).onclick = e => { e.preventDefault(); $('#gz-stack', view).scrollIntoView({ behavior: 'smooth' }); };
  }
  return { paper, gather, isDay: () => new Date().getDay() === 0 };
})();
