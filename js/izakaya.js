/* =========================================================
   QUÁN TỈNH RƯỢU (#/quan) — những chữ hay quên ngồi nhậu; nhớ đúng thì chữ tỉnh rượu đi về.
   Khách lấy từ: thẻ trong lớp (cards), Trường Gấu Trúc (panda), Quán trà (chaya). Chấm khách nào thì ghi vào đúng lịch ôn của nơi đó.
   Hũ rượu giữa quán vơi dần theo số khách còn lại.
   ========================================================= */
const Izakaya = {
  read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } },
  /* ghi lại tiến độ của trang con: localStorage và bản sao trong kho chung */
  write(key, id, s) {
    s.at = Date.now(); try { localStorage.setItem(key, JSON.stringify(s)); } catch (_) { }
    const r = Store.find('acad', id); if (r) { r.s = structuredClone(s); r.updated = Date.now(); Store.save('acad'); }
  },
  state(key, id) { const a = this.read(key), b = Store.find('acad', id)?.s; return !a ? b && structuredClone(b) : !b || (a.at || 0) >= (b.at || 0) ? a : structuredClone(b); },
  async guests(max) {
    const now = Date.now(), out = [], C = Object.fromEntries(Store.list('courses').map(c => [c.id, c]));
    Store.list('cards').forEach(x => {
      if (!x.seen || !x.word || !C[x.courseId]) return; const due = (x.due || 0) <= now, lp = x.lapses || 0;
      if (!due && lp < 3) return; if (!due && (x.interval || 0) >= 7) return;
      out.push({ id: 'k:' + x.id, word: x.word, read: x.ipa && x.ipa !== x.word ? x.ipa : '', mean: x.meaning || x.def || '', ex: x.examples?.[0], note: x.note, lang: C[x.courseId].lang, from: C[x.courseId].name, drunk: lp, due,
        grade: ok => { if (due || !ok) SRS.grade(x, ok ? 4 : 0); } });
    });
    const P = this.state('panda-hsk-v1', 'PANDA'), pw = Object.entries(P?.srs || {}).filter(([, v]) => v.d <= now || v.r === 0);
    if (pw.length) try {
      const [a, b] = await Promise.all([Packs.loadBuiltin('js/data/hsk3.js', 'HSK3_PACK'), Packs.loadBuiltin('js/data/hsk59.js', 'HSK59_UNITS')]), M = new Map([...a.units, ...b].flatMap(u => u.cards).map(k => [k.word, k]));
      pw.forEach(([w, v]) => { const k = M.get(w); if (!k) return;
        out.push({ id: 'p:' + w, word: w, read: k.ipa, mean: k.meaning, ex: k.examples?.[0], note: k.usage, lang: 'zh-CN', from: 'Trường Gấu Trúc', drunk: v.l || 0, due: true, grade: ok => {
          const s = this.state('panda-hsk-v1', 'PANDA'), o = s.srs[w] || { i: 0, n: 0, l: 0 }, t = Date.now();
          if (ok) { o.i = o.i < 1 ? 2 : Math.min(240, Math.round(o.i * 2.4)); o.d = t + o.i * DAY; } else { o.l = (o.l || 0) + 1; o.i = 0; o.d = t + 6e5; }
          o.r = ok ? 2 : 0; o.n = (o.n || 0) + 1; o.t = t; s.srs[w] = o; this.write('panda-hsk-v1', 'PANDA', s); Activity.add('review');
        } }); });
    } catch (_) { }
    const H = this.state('nyanko-chaya-v1', 'CHAYA'), hw = Object.entries(H?.w || {}).filter(([k, v]) => /^mnr?-/.test(k) && (v.due <= now || v.r === 0));
    if (hw.length) try {
      const m = await Packs.loadBuiltin('js/data/minna-n5.js', 'MINNA_N5');
      hw.forEach(([id, v]) => { const [t, n, i] = id.split('-'), L = m.lessons.find(l => l.n === +n), r = L && (t === 'mnr' ? L.ref : L.rows)?.[+i]; if (!r) return; const [s, tr] = (r[5] || '').split('／');
        out.push({ id: 'c:' + id, word: r[1] || r[0], read: r[1] ? r[0] : '', mean: r[3], ex: s ? { s, t: tr } : null, note: r[6], lang: 'ja-JP', from: 'Quán trà', drunk: v.r === 0 ? 3 : 1, due: true, grade: ok => {
          const S = this.state('nyanko-chaya-v1', 'CHAYA'), o = S.w[id] || { lv: 0 }, lv = ok ? Math.min((o.lv || 0) + 1, 5) : 0;
          S.w[id] = { r: ok ? 2 : 0, lv, due: Date.now() + (ok ? [1, 3, 7, 21, 60][lv - 1] * DAY : 0) }; this.write('nyanko-chaya-v1', 'CHAYA', S); Activity.add('review');
        } }); });
    } catch (_) { }
    out.sort((a, b) => b.drunk - a.drunk || hashStr(a.id) - hashStr(b.id));
    return { list: out.slice(0, max), total: out.length };
  },
  lv(g) { return g.drunk >= 6 ? 3 : g.drunk >= 3 ? 2 : 1; },   // 1 lâng lâng · 2 say · 3 nằm gầm bàn
  SAY: [['Bạn… bạn quen tui mà, đúng hông?', 'Hôm qua còn nhớ tên tui đó nha.', 'Rót thêm ly nữa rồi tui đi về…'], ['Ai cũng quên tui hết. Hức.', 'Tui nói rồi mà! Nói ba lần rồi mà!', 'Cái bàn này… sao nó quay dữ vậy?'], ['Zzz… nghĩa của tui là… zzz…', 'Tui ở dưới này mát lắm, đừng kéo.', 'Bạn quên tui nhiều lần quá… tui quên luôn tui rồi.']],

  /* ---------- tranh quán ---------- */
  jar(x, y, s, f) {
    const { p, c, e, at, many, glow } = TK, top = 128 + (1 - f) * 250;
    return at(x, y, glow(0, -190, 330, .75) + p('M-128 -396 C-128 -372 -168 -352 -186 -306 C-206 -250 -204 -80 -190 -34 Q-184 -2 -150 0 H150 Q184 -2 190 -34 C204 -80 206 -250 186 -306 C168 -352 128 -372 128 -396Z', '#dff3ff', 5) +
      (f > 0 ? `<clipPath id="jarc"><path d="M-118 -388 C-118 -366 -156 -346 -174 -302 C-193 -248 -191 -84 -178 -38 Q-172 -14 -146 -12 H146 Q172 -14 178 -38 C191 -84 193 -248 174 -302 C156 -346 118 -366 118 -388Z"/></clipPath><g clip-path="url(#jarc)">${p(`M-210 ${-440 + top} q35 -14 70 0 t70 0 t70 0 t70 0 t70 0 t70 0 V10 H-210Z`, '#ff5f9e', 3)}
        ${many(9, i => c([-120, -70, 20, 96, 130, -30, 60, -140, -4][i], -30 - (i * 37) % Math.max(40, 300 * f), 3 + i % 3 * 2, '#ffd0e4', 0))}${f > .2 ? [[-96, -44], [-34, -34], [34, -42], [98, -36], [-64, -84], [6, -86], [70, -88]].map(([a, b], i) => c(a, b, 25, i % 2 ? '#9ccf5a' : '#c4d95e', 3) + p(`M${a} ${b - 24} q-5 14 0 22`, 'none', 2)).join('') : ''}</g>` : '') +
      `<path d="M-160 -276 C-176 -220 -174 -150 -170 -110" fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="round" opacity=".9"/><circle cx="-163" cy="-80" r="7" fill="#ffffff" opacity=".9"/>` +
      p('M-140 -440 Q0 -462 140 -440 V-392 Q0 -372 -140 -392Z', '#ff9d3c', 4) + p('M-140 -428 Q0 -448 140 -428', 'none', 2.4) + p('M-26 -452 V-478 H26 V-452', '#ffc56e', 3.6) + p('M-46 -480 H46', 'none', 9) + p('M-46 -480 H46', 'none', 5).replace(/stroke="#2a2346"/, 'stroke="#ffd23f"') +
      box0(-86, -258, 172, 108) + TK.hand(0, -214, 38, 'rượu') + TK.hand(0, -176, 38, 'quên chữ', '#e0397e') +
      p('M186 -120 H246 V-96 H186Z', '#ffd23f', 3.6) + p('M232 -98 V-64 H256 V-104', '#ffd23f', 3.6) + p('M214 -122 V-142 M196 -144 H232', 'none', 7), s);
    function box0(a, b, w, h) { return TK.box(a, b, w, h, '#fffaf0', 8, 3) + p(`M${a + 12} ${b + 12} H${a + w - 12} M${a + 12} ${b + h - 10} H${a + w - 12}`, 'none', 1.6); }
  },
  table(x, y, w, food) {
    const { p, e } = TK; return e(x, y + 66, w * .52, 16, '#8a4a8f', 0, 'opacity=".25"') + p(`M${x - w * .36} ${y} L${x - w * .4} ${y + 62} M${x + w * .36} ${y} L${x + w * .4} ${y + 62}`, 'none', 9) + e(x, y + 9, w / 2, 36, '#c97a3f', 3.4) + e(x, y, w / 2, 36, '#f6b45e', 3.4) + `<path d="M${x - w * .36} ${y - 6} q${w * .2} -14 ${w * .4} -8 M${x - w * .1} ${y + 18} q${w * .2} 6 ${w * .36} -8" fill="none" stroke="#d98f3f" stroke-width="2.4"/>` + food;
  },
  bottle(x, y, f, s = 1, r = 0) { const { p, at } = TK; return at(x, y, p('M-8 -58 H8 V-42 C8 -34 15 -32 15 -20 V0 Q0 4 -15 0 V-20 C-15 -32 -8 -34 -8 -42Z', f, 2.6) + p('M-9 -58 H9 V-66 H-9Z', '#fff6d8', 2.2) + p('M-15 -18 H15 V-5 H-15Z', '#fffaf0', 2), s, r); },
  cup(x, y, f = '#ffffff', s = 1) { const { p, e, at } = TK; return at(x, y, p('M-11 -18 H11 L8 0 H-8Z', f, 2.4) + e(0, -18, 11, 3.6, '#fff3b8', 2.2), s); },
  boat(x, y, s = 1) { const { p, e, c, at } = TK; return at(x, y, p('M-62 -20 Q0 -8 62 -20 L48 4 H-48Z', '#d98a4a', 3) + p('M44 -22 V-40 H58 L62 -20', '#d98a4a', 3) + [[-40, '#ff7d6b'], [-22, '#ff9d7a'], [-4, '#ffffff'], [14, '#ff7d6b'], [32, '#ffc0a0']].map(([a, f]) => p(`M${a - 10} -16 Q${a - 8} -34 ${a + 6} -32 Q${a + 12} -26 ${a + 8} -15Z`, f, 2.2)).join('') + `<path d="M-52 -18 q-6 -14 2 -22 q8 8 4 20z" fill="#7fc45a" ${TK.st(2.2)}/>`, s); },
  skew(x, y, s = 1) { const { p, e, c, at } = TK; return at(x, y, e(0, 0, 44, 13, '#ffffff', 2.8) + [-16, 0, 16].map(a => p(`M${a - 22} -2 L${a + 22} -20`, 'none', 2.4) + [0, 1, 2].map(i => c(a - 10 + i * 11, -7 - i * 4.500, 6, i === 1 ? '#8fd16a' : '#c9743f', 2)).join('')).join(''), s); },
  beans(x, y, s = 1) { const { p, e, at } = TK; return at(x, y, p('M-30 -14 Q0 -4 30 -14 Q26 6 0 6 Q-26 6 -30 -14Z', '#8fd3ff', 2.6) + [[-16, -16, -20], [0, -20, 10], [15, -16, 30], [-4, -12, 60]].map(([a, b, r]) => `<g transform="translate(${a} ${b}) rotate(${r})">${p('M-13 0 Q-7 -8 0 -5 Q8 -8 13 0 Q7 7 0 4 Q-8 7 -13 0Z', '#8fce58', 2)}</g>`).join(''), s); },
  scene(f, T) {
    const { p, c, e, at, box, hand, tate, bold, many, lantern, swag, who, scene, st, glow, K } = TK, W = T ? 800 : 1600, H = T ? 1240 : 820, FL = T ? 500 : 430;
    const boards = many(T ? 6 : 5, i => { const y = FL + (H - FL) * [.09, .22, .39, .6, .83, 1][i]; return `<path d="M0 ${y} H${W}" stroke="${K}" stroke-width="1.8" opacity=".12"/>`; });
    const back = `<rect width="${W}" height="${FL}" fill="#e6b5ee"/>${many(W / 40, i => `<rect x="${i * 40}" width="20" height="${FL}" fill="#ffffff" opacity=".13"/>`)}<rect y="${FL}" width="${W}" height="${H - FL}" fill="#c98fdc"/>${boards}`;
    const strip = (x, y, t, f) => box(x, y, 38, 34 + t.length * 34, f, 3, 2.6) + tate(x + 19, y + 36, 28, t) + c(x + 19, y + 7, 3, '#ff6b7e', 1.6);
    const shelf = (x, y, w, cs) => p(`M${x} ${y} H${x + w} V${y + 12} H${x}Z`, '#d98f4f', 3) + p(`M${x + 18} ${y + 12} v14 l14 -14 M${x + w - 18} ${y + 12} v14 l-14 -14`, 'none', 2.6) + cs.map((k, i) => this.bottle(x + 26 + i * 44, y - 2, k, .95 + (i % 3) * .08)).join('');
    const beam = p(`M-10 -10 H${W + 10} V34 H-10Z`, '#a8663a', 4) + `<path d="M0 12 H${W}" stroke="#8a4f2a" stroke-width="2" opacity=".6"/>`;
    const lan = xs => xs.map((x, i) => lantern(x, 30, T ? 1.05 : 1.15, ['#ff6b6b', '#ffd23f', '#ff8f4d'][i % 3], .8)).join('');
    /* quầy của chủ quán: Mực-tchi quấn khăn */
    const bar = (x, y, w) => who('mascot', x + w * .42, y + 26, 1.75, { mood: 'joy', bare: true, free: true, coat: '#4aa8ff' }, p('M12 44 C20 34 80 34 88 44 L88 36 C78 25 22 25 12 36Z', '#ffffff', 1.9) + p('M86 36 L99 28 L96 40 L102 46 L88 43Z', '#ffffff', 1.9) + c(50, 34.5, 4.6, '#ff5468', 0)) +
      p(`M${x} ${y} Q${x + w / 2} ${y - 18} ${x + w + 30} ${y} V${y + 40} Q${x + w / 2} ${y + 22} ${x} ${y + 40}Z`, '#ffd23f', 3.8) + p(`M${x + 14} ${y + 38} Q${x + w / 2} ${y + 22} ${x + w + 30} ${y + 38} V${y + 150} H${x + 22}Z`, '#f2a93b', 3.8) + many(Math.floor(w / 62), i => `<path d="M${x + 62 + i * 62} ${y + 32} V${y + 146}" ${st(2)} opacity=".45"/>`) +
      this.bottle(x + w * .72, y + 2, '#7ec8ff') + this.bottle(x + w * .82, y + 3, '#8fd16a') + this.cup(x + w * .16, y + 8) + this.cup(x + w * .24, y + 6) + this.beans(x + w * .62, y + 10, .9);
    const mess = (a) => a.map(([x, y, k, r]) => k === 'b' ? this.bottle(x, y, ['#8fd16a', '#7ec8ff', '#ffb3dd'][Math.abs(x) % 3], .85, r) : e(x, y, 30, 9, '#ff9fce', 2, 'opacity=".8"') + e(x + 22, y + 9, 9, 4, '#ff9fce', 0, 'opacity=".8"')).join('');
    const front = T ? beam + lan([70, 400, 730]) + shelf(40, 200, 220, ['#8fd16a', '#ff8fc8', '#7ec8ff', '#ffd23f', '#b9a2ff']) + strip(300, 96, '焼き鳥', '#fff6a0') + strip(346, 104, '枝豆', '#ffffff') + strip(392, 96, 'お茶', '#d6f5c6') + bar(470, 330, 330) + this.jar(196, 742, .82, f) +
      this.table(580, 730, 300, this.boat(560, 728, 1) + this.cup(660, 730) + this.bottle(690, 728, '#ff8fc8', .8)) + this.table(230, 960, 320, this.skew(210, 962) + this.beans(300, 958) + this.cup(130, 960)) + mess([[430, 850, 'p'], [470, 1190, 'b', 80], [60, 1130, 'b', -70], [700, 1000, 'p']])
      : beam + lan([90, 330, 960, 1540]) + shelf(60, 196, 260, ['#8fd16a', '#ff8fc8', '#7ec8ff', '#ffd23f', '#b9a2ff', '#ff8f5c']) + strip(896, 116, '焼き鳥', '#fff6a0') + strip(944, 126, '枝豆', '#ffffff') + strip(992, 112, '刺身', '#ffd0e6') + strip(1040, 128, 'お茶', '#d6f5c6') + bar(1130, 330, 450) + this.jar(620, 596, 1.08, f) +
      this.table(240, 520, 330, this.boat(220, 520, 1.05) + this.cup(320, 524) + this.bottle(130, 520, '#7ec8ff', .85)) + this.table(1010, 610, 320, this.skew(1000, 612) + this.beans(1090, 608) + this.cup(910, 612)) + this.table(330, 730, 300, this.beans(300, 730) + this.bottle(380, 730, '#ffd23f', .85) + this.cup(250, 734)) +
      mess([[620, 700, 'p'], [760, 760, 'b', 84], [1300, 740, 'p'], [560, 790, 'b', -75], [1500, 690, 'b', 78]]);
    return scene({ w: W, h: H, back, front });
  },
  /* chỗ ngồi: [x%, chân y%, nằm?] */
  SEAT: {
    W: [[7, 67], [21, 63], [55, 80], [72, 76], [12.5, 95], [31, 94], [87, 66], [96, 67], [45, 90, 1], [84, 90, 1], [59, 97, 1], [71.5, 97, 1]],
    T: [[57, 64], [86, 63], [16, 84], [46, 82], [81, 90, 1], [24, 96, 1], [55, 97, 1], [84, 77]]
  },
  sprite(g, size, sober) {
    const n = TK.pick(g.id, TK.NAMES), col = TK.pick(g.id + 'c', TK.HUE), lv = this.lv(g), y = TK.EYE[n], m = sober ? 'joy' : lv === 3 ? 'sleep' : lv === 2 ? 'wow' : 'joy', { p, e } = TK;
    const tie = `<g transform="translate(0 ${y - 26})">${p('M14 6 C24 -5 76 -5 86 6 L85 -1 C74 -12 26 -12 15 -1Z', '#ff5468', 1.8)}${p('M84 0 L97 -8 L95 4 L100 11 L86 7Z', '#ff5468', 1.8)}</g>`;
    const red = `<ellipse cx="50" cy="${y + 6}" rx="31" ry="10" fill="#ff4f7d" opacity="${sober ? 0 : [0, .22, .38, .45][lv]}"/>`;
    const swirl = lv === 2 && !sober ? [36, 64].map(x => `<circle cx="${x}" cy="${y}" r="7.500" fill="#fffdf8" ${TK.st(1.5)}/><path d="M${x} ${y} q2.500 -2.500 3.400 .5 q0 4 -4.200 3.800 q-4.500 -1 -3.800 -5.200 q2 -4.600 6.400 -3.200" fill="none" ${TK.st(1.4)}/>`).join('') : '';
    return `<svg viewBox="-4 -8 108 108" width="${size}" height="${size}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${Cozy.wrap(Cozy.soft(TAMA[n]({ mood: m, color: n === 'booky' || n === 'mascot' ? undefined : col, bare: n === 'mascot', free: n === 'mascot' }) + (sober ? '' : tie)))}${red}${swirl}</svg>`;
  },
  async page(view) {
    view.innerHTML = `<div class="iz"><div class="iz-stage"></div></div>`;
    const T0 = TK.tall(), first = await this.guests(12); if (!view.isConnected || !location.hash.startsWith('#/quan')) return;
    let here = first.list.slice(0, T0 ? 8 : 12).map((g, i) => ({ g, i })), all = here.length, gone = 0, cur = null, open = false;
    const box = $('.iz', view); if (!box) return;
    const more = first.total - all;
    /* chữ say nặng được xếp vào chỗ nằm trước */
    const seat = () => { const S = this.SEAT[TK.tall() ? 'T' : 'W'], lie = S.filter(s => s[2]), sit = S.filter(s => !s[2]); here.forEach(h => { const l = this.lv(h.g) === 3; h.s = (l ? lie.shift() || sit.shift() : sit.shift() || lie.shift()) || [50, 90]; h.lie = !!h.s[2] || l; }); };
    seat();
    const draw = () => {
      const T = TK.tall(), left = here.length;
      box.innerHTML = `<div class="iz-stage ${T ? 'tall' : ''}">${this.scene(all ? left / all : 0, T)}
        <div class="iz-sign"><h1>Quán Tỉnh Rượu</h1><p>${left ? `${left} chữ đang say. Bấm vào một chữ, nhớ ra nghĩa thì chữ đó tỉnh rồi về.` : all ? 'Quán sạch bóng. Chữ nào cũng tỉnh cả rồi.' : 'Tối nay quán vắng, không có chữ nào bị quên.'}</p></div>
        ${here.map(h => `<button class="iz-g lv${this.lv(h.g)} ${h.lie ? 'lie' : ''}" data-i="${h.i}" style="left:${h.s[0]}%;top:${h.s[1]}%;--d:${(h.i * .37) % 2}s" aria-label="Chữ ${esc(h.g.word)}, đã quên ${h.g.drunk} lần"><span class="iz-c">${this.sprite(h.g, '100%')}</span><b lang="${esc(h.g.lang || '')}">${esc(h.g.word)}</b></button>`).join('')}</div>
        ${left ? '' : `<div class="iz-end">${all ? `<p><b>${gone} chữ</b> đã về nhà an toàn.${more > 0 ? ` Ngoài cửa còn ${more} chữ nữa.` : ''}</p>${more > 0 ? '<button class="btn pri big" id="izMore">Mở cửa đón tiếp</button>' : ''}` : '<p>Khi bạn ôn thẻ mà quên, hoặc để thẻ quá hạn, chữ đó sẽ mò tới đây ngồi.</p>'}<a class="btn big" href="#/ngoai-ngu">Qua lớp Ngoại ngữ</a></div>`}
        <div class="iz-panel" id="izP" hidden></div>`;
      $$('.iz-g', box).forEach(b => b.onclick = () => ask(here.find(h => h.i === +b.dataset.i)));
      $('#izMore', box) && ($('#izMore', box).onclick = () => this.page(view));
    };
    const say = h => { const a = this.SAY[this.lv(h.g) - 1]; return a[hashStr(h.g.id) % a.length]; };
    const ask = h => {
      if (!h) return; cur = h; open = false; const g = h.g, P = $('#izP', box); P.hidden = false;
      $$('.iz-g', box).forEach(b => b.classList.toggle('on', +b.dataset.i === h.i));
      P.innerHTML = `<button class="iz-x" aria-label="Để chữ này ngồi thêm">✕</button><div class="iz-who">${this.sprite(g, 128)}</div>
        <div class="iz-say"><p class="iz-line">“${say(h)}”</p><div class="iz-word" lang="${esc(g.lang || '')}">${esc(g.word)}</div><small>${esc(g.from)}${g.drunk ? ` · bạn đã quên ${g.drunk} lần` : ''}</small>
        <div class="iz-ans" hidden>${g.read ? `<p class="iz-read" lang="${esc(g.lang || '')}">${esc(g.read)}</p>` : ''}<p class="iz-mean">${esc(g.mean)}</p>${g.ex?.s ? `<p class="iz-ex"><span lang="${esc(g.lang || '')}">${esc(g.ex.s)}</span>${g.ex.t ? `<br>${esc(g.ex.t)}` : ''}</p>` : ''}</div>
        <div class="iz-act"><button class="btn" data-a="say">Nghe đọc</button><button class="btn pri" data-a="show">Lật nghĩa</button></div></div>`;
      $('.iz-x', P).onclick = close; $('[data-a="say"]', P).onclick = () => Speech.speak(g.word, g.lang); $('[data-a="show"]', P).onclick = show;
      $('[data-a="show"]', P).focus({ preventScroll: true });
    };
    const show = () => { if (open || !cur) return; open = true; const P = $('#izP', box); $('.iz-ans', P).hidden = false;
      $('.iz-act', P).innerHTML = '<button class="btn" data-a="0">Quên mất, rót thêm ly</button><button class="btn pri" data-a="1">Nhớ, cho uống trà gừng</button>';
      $$('.iz-act button', P).forEach(b => b.onclick = () => done(b.dataset.a === '1')); Speech.speak && Store.settings().izSay !== false && Speech.speak(cur.g.word, cur.g.lang); };
    const close = () => { cur = null; const P = $('#izP', box); if (P) P.hidden = true; $$('.iz-g.on', box).forEach(b => b.classList.remove('on')); };
    const done = ok => {
      const h = cur; if (!h) return; h.g.grade(ok); const el = $(`.iz-g[data-i="${h.i}"]`, box); close();
      if (ok) {
        gone++; here = here.filter(x => x !== h); Sfx.coin ? Sfx.coin() : Sfx.jingle && Sfx.jingle([660, 880]);
        if (el) { el.querySelector('.iz-c').innerHTML = this.sprite(h.g, '100%', true); el.classList.remove('lie'); el.classList.add('bye'); }
        setTimeout(() => { if (box.isConnected) { draw(); if (!here.length && all > 3) { Sfx.jingle && Sfx.jingle(); } } }, 1250);
      } else { h.g.drunk++; toast('Chữ này ngồi lại quán. Lát nữa hỏi lại nhé.'); here = [...here.filter(x => x !== h), h]; seat(); draw(); }
    };
    const key = e => { if (e.target.matches('input,textarea') || !cur) return; if (e.key === 'Escape') close(); else if (e.key === ' ' && !open) { e.preventDefault(); show(); } else if (open && (e.key === '1' || e.key === '2')) done(e.key === '2'); };
    addEventListener('keydown', key); const off = TK.onFlip(() => { seat(); draw(); }); draw();
    const old = Router.cleanup; Router.cleanup = () => { old && old(); removeEventListener('keydown', key); off(); };
  }
};
