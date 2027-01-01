/* =========================================================
   VƯỜN CHỮ CHUNG GỐC (#/vuon, #/vuon/<chữ>) — mỗi chữ Hán là một gốc cây: cành trái nở từ tiếng Trung, cành phải nở từ tiếng Nhật.
   Dữ liệu js/data/roots.js (sinh bằng tools/vuon/build.js). Từ đã học thì nở hoa, đang học thì hé, chưa học là nụ.
   ========================================================= */
const Garden = {
  /* tiến độ của trang con (Trường Gấu Trúc, Quán trà): lấy bản mới hơn giữa localStorage và kho chung */
  saved(key, id) { let a = null; try { a = JSON.parse(localStorage.getItem(key)); } catch (_) { } const b = Store.find('acad', id)?.s; return !a ? b : !b || (a.at || 0) >= (b.at || 0) ? a : b; },
  async known() {
    const M = new Map(), put = (w, v) => w && M.set(w, Math.max(M.get(w) || 0, v)), S = (k, id) => this.saved(k, id), C = Object.fromEntries(Store.list('courses').map(c => [c.id, (c.lang || '').slice(0, 2)]));
    Store.list('cards').forEach(k => { if (k.seen && /zh|ja/.test(C[k.courseId])) put(C[k.courseId] + k.word, (k.interval || 0) >= 7 ? 2 : 1); });
    Object.entries(S('panda-hsk-v1', 'PANDA')?.srs || {}).forEach(([w, v]) => put('zh' + w, v.i >= 7 ? 2 : 1));
    const H = Object.entries(S('nyanko-chaya-v1', 'CHAYA')?.w || {}).filter(([k]) => /^mnr?-/.test(k));
    if (H.length) try { const m = await Packs.loadBuiltin('js/data/minna-n5.js', 'MINNA_N5'); H.forEach(([id, v]) => { const [t, n, i] = id.split('-'), L = m.lessons.find(l => l.n === +n), r = L && (t === 'mnr' ? L.ref : L.rows)?.[+i]; if (r) put('ja' + (r[1] || r[0]), v.lv >= 3 ? 2 : 1); }); } catch (_) { }
    return M;
  },
  /* chỗ hoa nở, tính theo % của tranh: năm cho cành Trung, năm cho cành Nhật */
  POS: { W: [[[30, 20], [15, 28], [28, 47], [11, 55], [38, 67]].map(x => x), [[70, 20], [85, 28], [72, 47], [89, 55], [62, 67]]], T: [[[27, 13], [22, 26], [25, 39], [20, 52], [26, 65]], [[73, 13], [78, 26], [75, 39], [80, 52], [74, 65]]] },
  scene(T) {
    const { K, st, p, c, e, at, many, puff, cloud, grass, flower, who, scene, glow, rnd } = TK, W = T ? 800 : 1600, H = T ? 1300 : 820, cx = W / 2, g = T ? 1130 : 700, P = this.POS[T ? 'T' : 'W'], q = rnd(4);
    const P0 = [cx, g - (T ? 760 : 420)], tr = T ? 34 : 46;
    const limb = (x, y, s) => { const X = x * W / 100, Y = y * H / 100, sy = Math.min(g - 130, Math.max(P0[1] + 40, Y + (T ? 70 : 90))), mx = cx + (X - cx) * .45, w = T ? 15 : 20; return `<path d="M${cx + s * tr * .3} ${sy + 40} C${cx + s * 40} ${sy} ${mx} ${sy - 6} ${X} ${Y}" fill="none" stroke="${K}" stroke-width="${w + 7}"/>`; };
    const limb2 = (x, y, s) => limb(x, y, s).replace(K, '#a8714a').replace(/stroke-width="(\d+)"/, (_, n) => `stroke-width="${n - 7}"`);
    const all = P.flatMap((a, i) => a.map(([x, y]) => [x, y, i ? 1 : -1]));
    const crown = (s, f, f2) => P[s < 0 ? 0 : 1].map(([x, y], i) => puff(x * W / 100, y * H / 100 - 6, T ? 160 : 196, T ? 92 : 96, 12, i % 2 ? f : f2, 3)).join('');
    const trunk = p(`M${cx - tr * 1.9} ${g + 16} C${cx - tr} ${g - 60} ${cx - tr * .9} ${g - 190} ${cx - tr * .6} ${P0[1]} H${cx + tr * .6} C${cx + tr * .9} ${g - 190} ${cx + tr} ${g - 60} ${cx + tr * 1.9} ${g + 16} Q${cx} ${g + 34} ${cx - tr * 1.9} ${g + 16}Z`, '#a8714a', 3.8);
    const roots = [[-1, 170, 60], [-1, 260, 34], [-1, 90, 84], [1, 170, 60], [1, 260, 34], [1, 90, 84]].map(([s, x, y]) => p(`M${cx + s * 50} ${g + 6} Q${cx + s * x * .6} ${g + 14} ${cx + s * x} ${g + y} Q${cx + s * x * .5} ${g + 40} ${cx + s * 16} ${g + 26}Z`, '#a8714a', 3)).join('');
    return scene({ w: W, h: H, label: 'Cây chữ', sky: [[0, '#bfe3ff'], [.55, '#fff6e6']], back: cloud(W * .5, T ? 60 : 70, 1) + cloud(W * .07, T ? 100 : 80, .9) + cloud(W * .95, T ? 60 : 90, 1),
      front: p(`M-10 ${g - 30} Q${W * .25} ${g - 90} ${W * .5} ${g - 34} T${W + 10} ${g - 50} V${H + 10} H-10Z`, '#d3efae', 3) + p(`M-10 ${g} Q${W * .25} ${g - 20} ${W * .5} ${g} T${W + 10} ${g} V${H + 10} H-10Z`, '#a8dc86', 3.4) + roots + crown(-1, '#ffc2dc', '#ffd6e8') + crown(1, '#fff0b0', '#fff7d6') + all.map(a => limb(...a)).join('') + trunk + all.map(a => limb2(...a)).join('') +
        many(T ? 5 : 12, i => flower(40 + q() * (W - 80), g + 40 + q() * (H - g - 50), 1.1 + q() * .8, ['#ff9fce', '#ffd23f', '#ffffff'][i % 3])) + many(T ? 8 : 16, i => (x => (y => `<path d="M${x} ${y} q-3 -12 -8 -15 M${x} ${y} v-18 M${x} ${y} q3 -11 8 -14" fill="none" stroke="#6fb84f" stroke-width="3"/>`)(g + 34 + q() * (H - g - 44)))(q() * W)) + who('prof', W * (T ? .13 : .16), g + (T ? 130 : 88), T ? 1.25 : 1.35, { mood: 'joy' }) + who('mascot', W * (T ? .88 : .84), g + (T ? 130 : 88), T ? 1.25 : 1.35, { mood: 'joy' }) });
  },
  FLOWER: { 2: '<path d="M60 6C74 6 80 18 78 26 90 20 104 24 106 38 108 50 98 58 88 58 96 68 94 82 82 86 70 90 62 80 60 72 58 80 50 90 38 86 26 82 24 68 32 58 22 58 12 50 14 38 16 24 30 20 42 26 40 18 46 6 60 6Z" fill="var(--f)"/>', 1: '<path d="M60 10C78 14 96 30 92 54 88 78 74 86 60 86 46 86 32 78 28 54 24 30 42 14 60 10Z" fill="var(--f)"/><path d="M60 12C52 34 52 60 60 84M42 24C38 46 44 68 52 82M78 24C82 46 76 68 68 82" fill="none" opacity=".45"/>', 0: '<path d="M60 16C74 26 80 40 78 56 76 72 68 80 60 80 52 80 44 72 42 56 40 40 46 26 60 16Z" fill="#cdeaa8"/><path d="M60 16C66 28 66 38 60 46 54 38 54 28 60 16Z" fill="var(--f)"/>' },
  async page(view, ch) {
    view.innerHTML = '<div class="page"><p class="muted">Đang tưới vườn…</p></div>';
    const [R, known] = await Promise.all([Packs.loadBuiltin('js/data/roots.js', 'ROOTS'), this.known()]).catch(() => []);
    if (!R) { view.innerHTML = '<div class="page"><p>Chưa tải được vườn chữ. Kiểm tra mạng rồi mở lại nhé.</p></div>'; return; }
    if (!view.isConnected || !location.hash.startsWith('#/vuon')) return;
    const lv = r => { const v = [...r[3].map(w => known.get('zh' + w[0]) || 0), ...r[4].map(w => known.get('ja' + w[0]) || 0)], n = v.filter(Boolean).length; return n === 0 ? 0 : n === v.length ? 3 : n >= v.length / 2 ? 2 : 1; };
    const L = R.map((r, i) => ({ r, i, lv: lv(r) })), by = n => L.filter(x => x.lv === n).length, dayPick = () => { const m = L.filter(x => x.lv === 1 || x.lv === 2), a = m.length ? m : L.filter(x => x.r[3].length > 2 && x.r[4].length > 2); return a[hashStr(today()) % a.length].r; };
    let r = R.find(x => x[0] === ch || x[1] === ch) || dayPick();
    const hero = () => {
      const T = TK.tall(), P = this.POS[T ? 'T' : 'W'], el = $('.gd-hero', view); el.classList.toggle('tall', T);
      const fl = (w, lang, i) => { const s = known.get(lang + w[0]) || 0, [x, y] = P[lang === 'zh' ? 0 : 1][i]; return `<button class="gd-f s${s}" data-l="${lang}" data-i="${i}" style="left:${x}%;top:${y}%;--f:${lang === 'zh' ? '#ff9fc8' : '#ffd84f'}"><svg viewBox="0 0 120 96" aria-hidden="true" stroke="#2a2346" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><g filter="url(#cz-m)">${this.FLOWER[s]}</g></svg><b lang="${lang}">${esc(w[0])}</b><small>${esc(w[1])}</small></button>`; };
      el.innerHTML = `${this.scene(T)}<div class="gd-side l">tiếng Trung</div><div class="gd-side r">tiếng Nhật</div>${r[3].map((w, i) => fl(w, 'zh', i)).join('')}${r[4].map((w, i) => fl(w, 'ja', i)).join('')}<div class="gd-root"><b lang="zh">${r[0]}</b>${r[1] ? `<i lang="ja">${r[1]}</i>` : ''}<span>${esc(r[2])}</span></div>`;
      $$('.gd-f', el).forEach(b => b.onclick = () => say(b.dataset.l, +b.dataset.i));
    };
    const say = (l, i) => {
      const w = r[l === 'zh' ? 3 : 4][i], s = known.get(l + w[0]) || 0; $$('.gd-f', view).forEach(b => b.classList.toggle('on', b.dataset.l === l && +b.dataset.i === i));
      $('.gd-say', view).innerHTML = `<b lang="${l}">${esc(w[0])}</b><span>${esc(w[1])}</span><p>${esc(w[2])}</p><small>${l === 'zh' ? `HSK ${w[3]}` : w[3] ? `Minna bài ${w[3]}` : 'Minna, phần mở đầu'} · ${['chưa học, còn là nụ', 'đang học, hoa mới hé', 'đã thuộc, hoa nở'][s]}</small>`; Speech.speak(w[0], l === 'zh' ? 'zh-CN' : 'ja-JP');
    };
    const intro = () => { $('.gd-say', view).innerHTML = `<b lang="zh">${r[0]}</b><span>${esc(r[2])}</span><p>Cùng một gốc${r[1] ? ` (tiếng Nhật viết ${r[1]})` : ''}: ${r[3].length} hoa bên Trung, ${r[4].length} hoa bên Nhật. Bấm vào hoa để nghe.</p>`; };
    const POT = ['<ellipse cx="30" cy="52" rx="7" ry="5" fill="#c9935a"/>', '<path d="M30 54V38" /><path d="M30 42C18 42 14 34 14 28 24 28 30 34 30 42Z M30 38C42 38 46 30 46 24 36 24 30 30 30 38Z" fill="#8fd16a"/>', '<path d="M30 54V30"/><path d="M30 34C14 36 8 22 16 14 24 4 40 6 44 14 54 24 44 36 30 34Z" fill="#8fd16a"/>', '<path d="M30 54V30"/><path d="M30 34C14 36 8 22 16 14 24 4 40 6 44 14 54 24 44 36 30 34Z" fill="#ffc2dc"/><circle cx="22" cy="20" r="3.6" fill="#ff6b9a"/><circle cx="36" cy="15" r="3.6" fill="#ffd23f"/><circle cx="37" cy="27" r="3.6" fill="#ff6b9a"/>'];
    let q = '', f = -1, max = 84;
    const bed = () => {
      const n = q.trim().toLowerCase(), flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'), m = L.filter(x => (f < 0 || x.lv === f) && (!n || n.includes(x.r[0]) || (x.r[1] && n.includes(x.r[1])) || flat(x.r[2].toLowerCase()).split(/[\s,\/]+/).some(t => t.startsWith(flat(n))))).sort((a, b) => b.lv - a.lv || a.i - b.i);
      $('.gd-bed', view).innerHTML = m.slice(0, max).map(x => `<a class="gd-p l${x.lv} ${x.r === r ? 'on' : ''}" href="#/vuon/${encodeURIComponent(x.r[0])}" data-i="${x.i}"><svg viewBox="${x.lv ? '0 0 60 62' : '0 38 60 24'}" aria-hidden="true" stroke="#2a2346" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none">${POT[x.lv]}<path d="M8 56Q30 46 52 56" fill="#c9935a"/></svg><b lang="zh">${x.r[0]}</b><small>${esc(x.r[2])}</small></a>`).join('') || '<p class="muted">Không có cây nào như vậy trong vườn.</p>';
      $('#gdMore', view).hidden = m.length <= max;
    };
    view.innerHTML = `<div class="gd"><div class="gd-hero"></div><div class="gd-say" aria-live="polite"></div><div class="page gd-page"><header class="au-head"><h1>Vườn chữ chung gốc</h1><p>${R.length} chữ Hán có mặt trong cả từ vựng HSK lẫn Minna. Học một chữ ở bên này là bên kia cũng đâm chồi.</p></header>
      <div class="gd-tools"><input class="inp" id="gdQ" type="search" placeholder="Tìm chữ hoặc âm Hán Việt" aria-label="Tìm chữ"><div class="seg">${[[-1, 'Cả vườn', R.length], [3, 'Nở rộ', by(3)], [2, 'Sum suê', by(2)], [1, 'Vừa nảy', by(1)], [0, 'Còn là hạt', by(0)]].map(x => `<button data-f="${x[0]}" class="${x[0] < 0 ? 'on' : ''}">${x[1]} ${x[2]}</button>`).join('')}</div></div><div class="gd-bed"></div><button class="btn big" id="gdMore">Xem thêm cây</button></div></div>`;
    hero(); intro(); bed();
    $('#gdQ', view).oninput = e => { q = e.target.value; max = 84; bed(); }; $('#gdMore', view).onclick = () => { max += 120; bed(); };
    $$('.gd-tools .seg button', view).forEach(b => b.onclick = () => { f = +b.dataset.f; max = 84; $$('.gd-tools .seg button', view).forEach(x => x.classList.toggle('on', x === b)); bed(); });
    $('.gd-bed', view).onclick = e => { const a = e.target.closest('.gd-p'); if (!a || e.ctrlKey || e.metaKey) return; e.preventDefault(); r = R[+a.dataset.i]; history.replaceState(null, '', '#/vuon/' + encodeURIComponent(r[0])); hero(); intro(); $$('.gd-p', view).forEach(x => x.classList.toggle('on', x === a)); $('.gd-hero', view).scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    Garden.off && Garden.off(); const off = TK.onFlip(() => $('.gd-hero', view) ? hero() : Garden.off()); Garden.off = off;
  }
};
