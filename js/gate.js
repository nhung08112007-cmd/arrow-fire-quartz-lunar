/* =========================================================
   CỔNG VÀO — bìa tạp chí vẽ tay: quả trứng khổng lồ vỡ vỏ, mỗi phòng của app nằm bên trong,
   chú thích bút sáp chỉ vào từng chỗ. Bấm chú thích là vào thẳng phòng đó, bấm trứng thì trứng nở.
   ========================================================= */
const Sfx = {
  ctx: null,
  ac() { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); return this.ctx; },
  beep(f = 880, d = .08, type = 'square', vol = .05, when = 0) {
    try {
      const a = this.ac(), o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.value = f;
      const t = a.currentTime + when;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .02);
    } catch (_) { }
  },
  jingle(notes = [523, 659, 784, 1047], step = .09) { notes.forEach((n, i) => this.beep(n, .12, 'square', .045, i * step)); },
  click() { this.beep(1200, .03, 'square', .03); }
};

/* Bìa tạp chí vẽ tay. Mỗi bố cục là một khung nội dung w×h luôn nằm trọn trong màn; phần dư là giấy và hình vẽ lề.
   co: chú thích [x, y, canh lề, điểm mũi tên đi, điểm mũi tên tới, độ cong]; toạ độ trứng tính từ tâm egg. */
const GATE_LAY = {
  W: { w: 1600, h: 900, egg: [800, 518, .92], head: [800, 34, 25], title: [800, 200, 184], sub: [800, 268, 58], chain: [866, 238, 366, 72],
    girl: [402, 796, 2.6], prof: [1198, 796, 2.6], go: [800, 853, .96], sz: [37, 25],
    co: { pet: [150, 322, 'start', [366, 332], [520, 384], -16], arc: [44, 440, 'start', [268, 432], [553, 474], -30], write: [300, 850, 'start', [474, 844], [628, 752], 30],
      acad: [1122, 366, 'start', [1112, 354], [1006, 336], 12], lib: [1556, 440, 'end', [1282, 432], [1047, 474], 30], lang: [1096, 850, 'start', [1086, 844], [972, 752], -24],
      girl: [44, 610, 'start', [200, 692], [282, 712], 14], prof: [1556, 610, 'end', [1400, 692], [1316, 712], -14],
      stamp: [122, 800, 'start'], mail: [1556, 850, 'end'], plan: [1556, 284, 'end', [1386, 276], [1250, 256], 14] },
    doo: { ufo: [120, 130, 1], seal: [1392, 170, 1], stamp: [74, 800, .8], mail: [1478, 762, .85], hi: [306, 520, 44], wow: [1326, 508, -36] } },
  P: { w: 760, h: 1640, egg: [380, 742, 1], head: [380, 122, 25], title: [380, 264, 150], sub: [380, 330, 47], chain: [400, 306, 330, 64],
    girl: [142, 1456, 2.3], prof: [618, 1456, 2.3], go: [380, 1262, 1.08], sz: [37, 28],
    co: { pet: [18, 408, 'start', [84, 486], [92, 578], 10], arc: [18, 1084, 'start', [60, 1034], [104, 834], -22], write: [18, 1190, 'start', [262, 1160], [256, 1012], 14],
      acad: [744, 408, 'end', [664, 486], [600, 506], -14], lib: [744, 1084, 'end', [700, 1034], [656, 834], 22], lang: [744, 1190, 'end', [488, 1160], [504, 1012], -14],
      stamp: [18, 1572, 'start'], plan: [380, 1572, 'middle'], mail: [744, 1572, 'end'] },
    doo: { ufo: [92, 62, .8], stamp: [62, 1500, .7], mail: [676, 1500, .7], hi: [382, 1372, -50] } },
};
const GATE_NOTES = {
  pet: ['Cửa thú cưng', ['sáng nào cũng', 'có đứa trốn ra'], '/thu-cung'],
  arc: ['Kho lưu trữ', ['ngăn kéo không đáy,', 'nuốt mọi bài báo'], '/luu-tru'],
  write: ['Phòng viết', ['giấy vo không tính tiền'], '/viet'],
  acad: ['Học viện', ['ngắm sao rồi hỏi', 'vì sao?'], '/hoc-vien'],
  lib: ['Thư viện thế giới', ['11 vùng đất,', 'một cái thang'], '/sach'],
  lang: ['Lớp ngoại ngữ', ['nói sai cũng được vỗ tay'], '/ngoai-ngu'],
  girl: ['Mực-tchi', ['giọt mực trợ lý,', 'hay quên đậy nắp bút'], ''],
  prof: ['Thầy Ếch Kính', ['biết rất nhiều tiếng,', 'trừ tiếng gà'], ''],
  stamp: ['Sổ tem', ['chăm thì có dấu'], '/so-tem'],
  mail: ['Thư phản lực', ['bay tới tương lai'], '/thu'],
  plan: ['Lịch học', ['mỗi ngày một hạt'], '/lich'],
};

const Gate = {
  scene(m) {
    const { p, e, c, at, many, who, puff, cloud, rnd, star5 } = FK, K = '#2a2346', L = GATE_LAY[m], P = m === 'P';
    const ink = (d, f = 'none', w = 4.6) => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}"/>`;
    const dot = (x, y, r, f, w = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${w ? `stroke="${K}" stroke-width="${w}"` : ''}/>`;
    const bx = (x, y, w, h, f, sw = 3.4, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${K}" stroke-width="${sw}"/>`;
    /* mép vỡ: chia cạnh đa giác thành răng cưa không đều */
    const jag = (pts, amp, step, seed) => { const q = rnd(seed), o = []; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / step)), nx = (b[1] - a[1]) / d, ny = (a[0] - b[0]) / d;
      for (let k = 0; k < n; k++) { const t = (k + (k ? q() * .4 - .2 : 0)) / n, h = k ? (k % 2 ? 1 : -.35) * amp * (.6 + q() * .6) : 0; o.push([a[0] + (b[0] - a[0]) * t + nx * h, a[1] + (b[1] - a[1]) * t + ny * h].map(v => v.toFixed(1)).join(' ')); } }); return 'M' + o.join('L') + 'Z'; };
    /* phòng nhìn qua lỗ vỡ: viền dày là bề dày vỏ */
    const room = (id, pts, seed, bg, inside) => { const d = jag(pts, 9, 30, seed); return `<clipPath id="gr-${id}"><path d="${d}"/></clipPath><g class="gt-room" data-r="${id}"><path d="${d}" fill="${bg}" stroke="${K}" stroke-width="17"/><path d="${d}" fill="${bg}" stroke="#62b3e0" stroke-width="9.5"/><g clip-path="url(#gr-${id})">${inside}</g>${ink(d, 'none', 4)}</g>`; };
    const shelf = (x, y, w, seed, h = 34) => { const q = rnd(seed); let s = '', cx = x; while (cx < x + w - 8) { const bw = 8 + q() * 9, bh = h * (.68 + q() * .32); s += bx(cx.toFixed(1), (y - bh).toFixed(1), bw.toFixed(1), bh.toFixed(1), ['#ff9fd0', '#ffe26b', '#8ed3f5', '#cfc3fb', '#ffd3e8', '#fff', '#ffe26b'][Math.floor(q() * 7)], 2.6, 1); cx += bw; } return s + ink(`M${x - 20} ${y} H${x + w + 20}`, 'none', 6); };
    const sheet = (x, y, r, s = 1) => at(x, y, bx(-13, -17, 26, 34, '#fff', 2.8, 1) + ink('M-7 -9 H7 M-7 -2 H6 M-7 5 H3', 'none', 2), s, r);
    const ball = (x, y, r) => puff(x, y, r, r * .85, 6, '#fff', 2.8);
    const ch = (n, x, y, s, o) => who(n, x, y, s, { mood: 'joy', ...o });

    /* ---------- quả trứng, tâm (0,0), cao 650 ---------- */
    const EGG = 'M0 -330 C150 -330 290 -130 290 50 C290 215 160 320 0 320 C-160 320 -290 215 -290 50 C-290 -130 -150 -330 0 -330Z';
    const acad = room('acad', [[-78, -250], [-10, -288], [78, -272], [142, -212], [186, -150], [-74, -146]], 11, '#ece6ff',
      ink('M-90 -168 H200 V-130 H-90Z', '#cfc3fb', 3) + [[-52, -232], [-26, -262], [60, -250], [116, -212]].map(([x, y], i) => star5(x, y, i % 2 ? 6 : 9, '#ffe14d', 2)).join('') + ch('booky', 0, -152, .98, { mood: 'star' }) + bx(-72, -166, 40, 11, '#ff9fd0', 2.8) + bx(-68, -177, 34, 11, '#8ed3f5', 2.8) + bx(-71, -188, 36, 11, '#ffe26b', 2.8));
    const scope = ink('M88 -148 L104 -196 L122 -148 M104 -196 V-150', 'none', 5) + at(112, -204, ink('M-44 -11 H12 V11 H-44Z', '#ffe26b') + ink('M12 -16 H60 V16 H12Z', '#ff9fd0') + ink('M60 -21 H76 V21 H60Z', '#fff') + ink('M-56 -8 H-44 V8 H-56Z', '#fff', 3.6), 1, -44);
    const lib = room('lib', [[168, -112], [226, -112], [258, -40], [272, 40], [256, 104], [170, 110]], 23, '#fff6dd', shelf(160, -62, 120, 5) + shelf(160, -14, 120, 9) + shelf(160, 36, 120, 14) + ink('M166 116 L186 -120 M196 116 L210 -120', 'none', 5) + many(6, i => ink(`M${168 + i * 3.6} ${90 - i * 36} H${198 + i * 2.4}`, 'none', 4)) + ch('ghost', 226, 108, .76));
    const arc = room('arc', [[-168, -112], [-170, 110], [-256, 104], [-272, 40], [-258, -40], [-226, -112]], 31, '#fff6dd', many(4, i => many(2, j => bx(-278 + j * 57, -118 + i * 52, 53, 47, ['#fff0bf', '#ffffff'][(i + j) % 2], 3.4) + bx(-262 + j * 57, -100 + i * 52, 22, 9, '#fff', 2.6))) + sheet(-238, -36, -16) + sheet(-214, -42, 6) + sheet(-192, -34, 18) + ink('M-262 -26 H-172 L-178 14 H-256Z', '#ffb3da', 4) + bx(-230, -14, 26, 10, '#fff', 2.8) + ch('tomato', -212, 110, .72, { mood: 'star' }));
    const write = room('write', [[-240, 156], [-42, 150], [-26, 236], [-96, 262], [-176, 248]], 43, '#ffeaf4', ink('M-250 232 H0 V280 H-250Z', '#ffc9e3', 3) + bx(-222, 160, 44, 36, '#bfe8fb', 3.4) + ink('M-200 160 V196 M-222 178 H-178', 'none', 2.6) + ch('pencil', -126, 236, .74) + bx(-104, 206, 74, 9, '#fff3c4', 3.4) + ink('M-94 215 V240 M-42 215 V240', 'none', 4) + sheet(-66, 192, 12, .8) + sheet(-92, 176, -20, .7) + ball(-186, 236, 9) + ball(-168, 241, 8) + ball(-178, 226, 8));
    const lang = room('lang', [[42, 150], [240, 156], [176, 248], [96, 262], [26, 236]], 57, '#eef8ff', ink('M0 236 H250 V280 H0Z', '#ffe9a8', 3) + bx(62, 160, 94, 52, '#6f62c9', 4.4) + `<text x="109" y="199" font-family="Baloo 2,sans-serif" font-weight="800" font-size="32" text-anchor="middle" fill="#fff">あ A 字</text>` + ch('star', 176, 240, .72, { mood: 'wink' }) + ch('cloud', 64, 248, .56));
    const burst = jag([[-140, -122], [140, -122], [140, 132], [-140, 132]], 17, 37, 8);
    const ico = [
      [-84, -84, 'M-8 9 L-5 0 L7 -12 L12 -7 L0 5Z'], [-28, -84, 'M0 -8 Q-7 -12 -13 -9 V8 Q-6 5 0 9 Q6 5 13 8 V-9 Q7 -12 0 -8Z'], [28, -84, 'M-4 8 a5 4.5 0 1 1 -1 -5 V-12 L9 -15 V4 a5 4.5 0 1 1 -3 -3 V-9 L-4 -7Z'], [84, -84, 'M0 -13 L4 -4 L13 -3 L6 3 L8 12 L0 7 L-8 12 L-6 3 L-13 -3 L-4 -4Z'],
      [-84, 96, 'M-13 -9 H13 L0 2Z M-13 -5 L0 6 L13 -5 V10 H-13Z'], [-28, 96, 'M0 12 C-20 -2 -10 -14 0 -5 C10 -14 20 -2 0 12Z'], [28, 96, 'M0 -12 a12 12 0 1 0 .1 0Z M0 -6 V1 L6 4'], [84, 96, 'M-12 -10 H8 L12 -6 V10 H-12Z M-6 -10 V-3 H5 V-10Z']].map(([x, y, d], i) => `<path transform="translate(${x} ${y})" d="${d}" fill="${K}" stroke="${i === 6 ? '#ffe26b' : K}" stroke-width="${i === 6 ? 2.6 : 1.6}"/>`).join('');
    const egg = `<ellipse cx="0" cy="324" rx="170" ry="12" fill="${K}" opacity=".12"/>` + dot(0, -352, 24, '#cfd6dc', 0) + `<circle cx="0" cy="-352" r="22" fill="none" stroke="${K}" stroke-width="17"/><circle cx="0" cy="-352" r="22" fill="none" stroke="#93d6f6" stroke-width="8"/>` +
      ink(EGG, '#93d6f6', 6.5) + `<path d="M0 320 C160 320 290 215 290 50 C290 4 281 -44 266 -90 C268 90 180 236 -20 256 C-110 262 -190 232 -240 186 C-190 270 -100 320 0 320Z" fill="url(#gt-ht)"/>` + `<path d="M-196 214 Q-160 260 -118 282" fill="none" stroke="#fff" stroke-width="10" opacity=".9"/>` +
      `<g fill="none" stroke="${K}" stroke-width="3">${['M-262 128 q18 -4 26 8 q14 -2 18 12', 'M262 124 q-16 0 -22 12 q-14 0 -16 10', 'M-108 -146 l-14 -16 l4 -14 l-16 -10', 'M196 -156 l12 12 l-2 14 l12 8'].map(d => `<path d="${d}"/>`).join('')}</g>` +
      `<path d="${burst}" fill="#62b3e0" stroke="${K}" stroke-width="5" transform="translate(5 8)"/>` + ink(burst, '#ffe26b', 5) + bx(-124, -108, 248, 226, '#fff6c9', 4.6, 14) + bx(-113, -58, 226, 124, '#fff', 4.6, 6) + ico +
      acad + scope + lib + arc + write + lang +
      /* cửa thú cưng: nắp bật, cầu thang, quả trứng con đi ra */
      at(-184, -178, ink('M-34 -30 L26 -38 L34 26 L-24 36Z', '#62b3e0', 5) + ink('M-20 -18 L18 -24 L23 18 L-14 25Z', K, 0) + ink('M-34 -30 L-52 -78 L4 -88 L26 -38Z', '#c4ebfc', 5) + dot(-14, -62, 8, '#ffe26b')) +
      at(4, 28, ink('M-212 -176 L-306 -130 M-204 -160 L-296 -112', 'none', 5.5) + many(5, i => ink(`M${-228 - i * 18} ${-168 + i * 9} L${-220 - i * 18} ${-152 + i * 9}`, 'none', 4.4))) + ch('egg', -258, -112, .78) +
      [[-78, '#ffe26b'], [0, '#ff9fd0'], [78, '#ffe26b']].map(([x, f]) => ink(`M${x - 23} 284 v8 a23 19 0 0 0 46 0 v-8Z`, x ? '#e3b93a' : '#e07ab4', 4) + e(x, 283, 23, 19, f, 0) + `<ellipse cx="${x}" cy="283" rx="23" ry="19" fill="none" stroke="${K}" stroke-width="4"/><path d="M${x - 12} 277 q4 -7 12 -7" fill="none" stroke="#fff" stroke-width="4"/>`).join('');

    /* ---------- chữ ---------- */
    const [ox, oy, k] = L.egg;
    const cut = (t, x, y, s, f, w, rots, id = '') => `<text ${id} x="${x}" y="${y}" font-size="${s}" fill="${f}" stroke="${K}" stroke-width="${w}" paint-order="stroke" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800">${(() => { let last = 0; return [...t].map((a, i) => { const d = a === ' ' ? 0 : (rots[i % rots.length] || 0), dy = d - last; last = d; return `<tspan dy="${(dy * s / 170).toFixed(1)}" rotate="${(-d * .8).toFixed(1)}" font-size="${(s * (1 + ((i * 7) % 5 - 2) * .03)).toFixed(1)}">${a}</tspan>`; }).join(''); })()}</text>`;
    const R = [5, -6, 4, -3, 7, -5, 3, -7];
    const [tx, ty, ts] = L.title, [sx, sy, ss] = L.sub, [hx, hy, hs] = L.head;
    const title = `<g transform="translate(5 8)">${cut('Chữ-tchi', tx, ty, ts, K, ts * .1, R)}</g>` + cut('Chữ-tchi', tx, ty, ts, '#ff9fd0', ts * .1, R);
    const sub = cut('hành tinh của những con chữ', sx, sy, ss, '#ffffff', ss * .22, [3, -4, 5, -3]);
    const nl = P ? 14 : 17, scr = `M${hx - nl * 17} ${hy + 10}` + many(nl, () => 'c14 -44 34 -34 26 -2 c-6 24 -26 16 -14 -6 c8 -12 14 0 22 6');
    const head = `<path d="${scr}" fill="none" stroke="#ffd84d" stroke-width="4.4"/><text x="${hx}" y="${hy + 9}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${hs}" fill="${K}" stroke="#fffdf4" stroke-width="7" paint-order="stroke">TẠP CHÍ HỌC MỖI NGÀY · SỐ ĐẶC BIỆT</text>`;
    const [cx, cy, ca, cb] = L.chain, N = P ? 50 : 56;
    const chain = many(N, i => { const t = Math.PI * 2 * i / N; return dot((cx + Math.cos(t) * ca).toFixed(1), (cy + Math.sin(t) * cb).toFixed(1), 15.5, i % 7 === 3 ? '#ffd3e8' : '#dfe6f2', 4) + `<circle cx="${(cx + Math.cos(t) * ca - 4).toFixed(1)}" cy="${(cy + Math.sin(t) * cb - 5).toFixed(1)}" r="3.6" fill="#fff"/>`; });

    /* ---------- chú thích và mũi tên ---------- */
    const [z1, z2] = L.sz;
    const arrow = ([ax, ay], [bx2, by], bend) => { const mx = (ax + bx2) / 2, my = (ay + by) / 2, d = Math.hypot(bx2 - ax, by - ay) || 1, qx = mx + (by - ay) / d * bend, qy = my - (bx2 - ax) / d * bend, a = Math.atan2(by - qy, bx2 - qx), h = s => `${(bx2 - Math.cos(a + s) * 17).toFixed(1)} ${(by - Math.sin(a + s) * 17).toFixed(1)}`;
      const D = `M${ax} ${ay} Q${qx.toFixed(1)} ${qy.toFixed(1)} ${bx2} ${by} M${h(.55)} L${bx2} ${by} L${h(-.55)}`; return `<path d="${D}" fill="none" stroke="#fffdf4" stroke-width="12"/><path d="${D}" fill="none" stroke="${K}" stroke-width="4.2"/>`; };
    const notes = Object.entries(L.co).map(([id, [x, y, an, a, b, bend]]) => { const [t, d, go] = GATE_NOTES[id];
      return (a ? arrow(a, b, bend) : '') + `<g class="gt-note" data-r="${id}" ${go ? `data-go="${go}" role="button" tabindex="0" aria-label="${t}"` : ''} text-anchor="${an}" font-family="Itim,Patrick Hand,cursive"><text x="${x}" y="${y}" font-size="${z1}" class="gt-h" filter="url(#gt-cr)">${t}</text>${d.map((l, i) => `<text x="${x}" y="${y + z1 * .8 + i * z2 * 1.13}" font-size="${z2}" fill="${K}" stroke="#fffdf4" stroke-width="6" paint-order="stroke">${l}</text>`).join('')}</g>`; }).join('');

    /* ---------- hình vẽ chen lề ---------- */
    const D = L.doo, curl = (x, y, f = K, s = 1, r = 0) => at(x, y, `<path d="M0 0 C16 -10 26 6 14 14 C2 20 -8 6 4 -4 C16 -16 40 -8 44 10" fill="none" stroke="${f}" stroke-width="4.5"/>`, s, r);
    const word = (x, y, t, f, s, r) => at(x, y, `<text font-family="Itim,cursive" font-size="${s}" fill="${f}" stroke="${f}" stroke-width="1.2" text-anchor="middle">${t}</text>`, 1, r);
    const ufo = at(...D.ufo.slice(0, 2), ink('M-30 -14 Q-28 -46 0 -46 Q28 -46 30 -14Z', '#d8f3ff') + who('ghost', 0, -10, .36, { mood: 'joy' }) + ink('M-66 2 Q-60 -18 0 -18 Q60 -18 66 2 Q40 20 0 20 Q-40 20 -66 2Z', '#ffb9dc') + many(4, i => dot(-39 + i * 26, 2, 6, '#ffe26b', 3)) + ink('M72 -10 l22 -8 M76 4 l26 0 M70 16 l20 9', 'none', 4), D.ufo[2], -8);
    const seal = !D.seal ? '' : at(...D.seal.slice(0, 2), `<g fill="none" stroke="#ef5f9f" stroke-width="6"><circle r="56"/></g><g font-family="Baloo 2,sans-serif" font-weight="800" fill="#ef5f9f" text-anchor="middle"><text y="-5" font-size="22">Chữ-tchi</text><text y="20" font-size="21">giám sát</text></g>`, 1, -12);
    const stamp = at(...D.stamp.slice(0, 2), bx(-30, -34, 60, 68, '#fff', 4, 2).replace('/>', ' stroke-dasharray="7 5"/>') + bx(-20, -24, 40, 48, '#ff9fd0', 3.4, 2) + star5(0, 0, 15, '#ffe26b', 3), D.stamp[2] * 1.15, 10);
    const mail = at(...D.mail.slice(0, 2), ink('M-40 26 l-34 30 M-22 34 l-20 38 M-52 8 l-34 14', 'none', 4) + ink('M-34 22 L-52 54 L-14 36Z', '#ffe26b') + ink('M-40 26 V-16 Q-40 -44 -10 -44 H14 Q42 -44 42 -16 V26Z', '#ff9fd0') + ink('M-22 -24 H22', 'none', 6) + dot(-13, -5, 4, K, 0) + dot(15, -5, 4, K, 0) + ink('M-6 4 Q1 12 8 4', 'none', 3.4) + ink('M42 -4 H56 V-30 H76 V-14 H56', '#ffe26b'), D.mail[2] * 1.1, 14);
    const lx = L.w, side = [-1, 1].map(s => { const X = s < 0 ? -90 : lx + 90; return ch('tomato', X, L.h * .24, .95) + curl(X - 20, L.h * .4, '#ff9fd0', 1.2) + star5(X, L.h * .56, 24, '#ffe26b', 4, 12) + ch(s < 0 ? 'cloud' : 'pencil', X, L.h * .8, .95) + ch(s < 0 ? 'star' : 'ghost', X + s * 170, L.h * .5, 1.1) + curl(X + s * 180, L.h * .7, '#7cc6ee', 1.2); }).join('');
    const [gx, gy, gs] = L.girl, [fx, fy, fs] = L.prof, [bX, bY, bs] = L.go;
    const say = ([x, y, tail], t, f) => at(x, y, ink(`M-62 -30 Q0 -44 62 -30 Q76 0 60 22 Q30 32 ${tail + 14} 28 L${tail} 54 L${tail - 12} 29 Q-40 32 -60 22 Q-76 0 -62 -30Z`, f, 4) + `<text y="7" font-family="Itim,cursive" font-size="31" text-anchor="middle" fill="${K}">${t}</text>`);
    const cast = who('mascot', gx, gy, gs, { mood: 'wink' }) + who('prof', fx, fy, fs, { mood: 'star' }) + (P ? '' : ink('M1108 688 L1040 628', 'none', 9) + `<path d="M1108 688 L1044 632" stroke="#c98a5a" stroke-width="4"/>` + dot(1108, 690, 13, '#7fd36a', 4.6)) + say(D.hi, 'Vào chơi!', '#fff6c9') + (P ? '' : say(D.wow, 'Ồ hay!', '#e2f5fe'));
    const over = P ? curl(300, 1462, '#ff9fd0', 1.1) + star5(452, 1456, 18, '#ffe26b', 4, 10) + many(3, i => dot(352 + i * 28, 1512, 13, ['#dfe6f2', '#ffd3e8', '#dfe6f2'][i]))
      : curl(66, 262, '#ff9fd0', 1.1) + star5(1088, 412, 15, '#ffe26b', 4, 14) + star5(500, 560, 12, '#ffe26b', 3.4) + ch('cloud', 296, 196, .8) + word(262, 100, 'vù vù~', '#7cc6ee', 30, -8) + star5(1552, 700, 14, '#ffb9dc', 3.6, -10) + curl(80, 716, '#7cc6ee', 1);
    const go = `<g id="gGo" class="gt-go" role="button" tabindex="0" aria-label="Mở trứng"><g transform="translate(${bX} ${bY}) scale(${bs})">${ink('M-152 -28 L-128 -38 L-60 -37 L0 -43 L62 -37 L130 -38 L154 -27 L160 2 L152 28 L122 37 L58 36 L0 41 L-62 36 L-124 38 L-154 28 L-162 0Z', K, 5).replace('<path', '<path transform="translate(4 7)"')}${ink('M-152 -28 L-128 -38 L-60 -37 L0 -43 L62 -37 L130 -38 L154 -27 L160 2 L152 28 L122 37 L58 36 L0 41 L-62 36 L-124 38 L-154 28 L-162 0Z', '#ff9fd0', 5)}<text y="12" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="35" fill="${K}">Bấm mở trứng!</text></g></g>`;

    const svg = `<svg class="gt-svg" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">
      <defs><pattern id="gt-ht" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="9" height="9" fill="#7fc9ee"/><circle cx="4.5" cy="4.5" r="2.7" fill="#69b7e2"/></pattern>
        <filter id="gt-wb" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>
        <filter id="gt-cr" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G" result="d"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 5.6" result="h"/><feComposite in="d" in2="h" operator="in"/></filter></defs>
      ${side}${ufo}${seal}${head}<g filter="url(#gt-wb)">${chain}${at(ox, oy, egg, k)}</g>${title}${sub}<g filter="url(#gt-wb)">${stamp}${mail}${over}</g>${cast}${notes}${go}</svg>`;
    return { svg, lcd: [ox - 110 * k, oy - 52 * k, 220 * k, 112 * k] };
  },
  show(onDone) {
    const g = $('#gate');
    g.hidden = false;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    g.innerHTML = `
    <div class="g4-scene" id="gZoom"><div class="g4-host" id="g4Host"></div><canvas id="lcd" width="320" height="160"></canvas></div>
    <button class="g3-skip" id="gSkip">Bỏ qua</button>
    <div class="g3-flash" id="gFlash"></div>`;
    const host = $('#g4Host'), cv = $('#lcd');
    let L, mode = '';
    /* màn hình trứng là canvas HTML, đặt khớp lên tranh (tranh phủ kín kiểu "slice") */
    /* vùng bấm phủ cả khối chú thích, không chỉ nét chữ */
    const hit = () => $$('.gt-note[data-go]', host).forEach(n => {
      let r = $('.gt-hit', n); if (r) r.setAttribute('width', 0);
      const b = n.getBBox(); if (!r) { r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); r.setAttribute('class', 'gt-hit'); r.setAttribute('fill', 'transparent'); n.prepend(r); }
      Object.entries({ x: b.x - 8, y: b.y - 4, width: b.width + 16, height: b.height + 8 }).forEach(([k, v]) => r.setAttribute(k, v));
    });
    document.fonts?.ready.then(() => mode && hit());
    const build = () => {
      const m = innerWidth / innerHeight < .9 ? 'P' : 'W';
      if (m !== mode) { mode = m; L = Gate.scene(m); host.innerHTML = L.svg; hit(); }
      /* khung nội dung luôn nằm trọn trong màn, phần dư nới đều hai bên */
      const { w, h } = GATE_LAY[m], s = Math.min(innerWidth / w, innerHeight / h), vw = innerWidth / s, vh = innerHeight / s, x0 = (w - vw) / 2, y0 = (h - vh) / 2, [x, y, a, b] = L.lcd;
      $('.gt-svg', host).setAttribute('viewBox', `${x0} ${y0} ${vw} ${vh}`);
      Object.assign(cv.style, { left: (x - x0) * s + 'px', top: (y - y0) * s + 'px', width: a * s + 'px', height: b * s + 'px' });
    };
    build();
    const onResize = () => { if (state === 'idle') build(); };
    addEventListener('resize', onResize);

    /* ----- màn LCD ma trận điểm ----- */
    const ctx = cv.getContext('2d');
    const W = 32, Hh = 16, cs = 10;
    let frame = 0, state = 'idle', t0 = 0, raf;
    const grid = () => Array.from({ length: Hh }, () => new Array(W).fill(0));
    const blit = (gr, spr, ox, oy) => spr.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '#' && gr[oy + y] && ox + x >= 0 && ox + x < W) gr[oy + y][ox + x] = 1; }));
    const draw = gr => {
      ctx.fillStyle = '#f6fbf2'; ctx.fillRect(0, 0, cv.width, cv.height);
      for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { ctx.fillStyle = gr[y][x] ? '#2a2346' : 'rgba(42,35,70,.05)'; ctx.fillRect(x * cs + 1, y * cs + 1, cs - 2, cs - 2); }
    };
    const SP = Art.SPR;
    const loop = ts => {
      frame++;
      const gr = grid(); const el = ts - t0;
      if (state === 'idle') { blit(gr, SP.egg, 10 + (Math.floor(frame / 32) % 2 ? 1 : -1), 2); if (Math.floor(frame / 48) % 2) blit(gr, SP.heart, 25, 3); }
      else if (state === 'shake') {
        const off = frame % 6 < 3 ? 2 : -2; blit(gr, SP.egg, 10 + off, 2);
        if (el > 600) blit(gr, ['#.....#', '.#...#.', '..#.#..'], 12 + off, 6);
        if (el > 1300) { state = 'hatch'; t0 = ts; Sfx.jingle([392, 523, 659, 784, 1047]); }
      } else {
        const jump = Math.floor(el / 250) % 2 ? 0 : 2;
        blit(gr, el % 800 < 400 ? SP.blob : SP.blob2, 9, 5 - jump); blit(gr, SP.heart, 24, 2 + (jump ? 1 : 0)); blit(gr, SP.heart, 1, 7 - (jump ? 1 : 0));
        if (el > 1100 && state === 'hatch') { state = 'zoom'; zoom(); }
      }
      draw(gr); raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    /* ----- mở trứng, phóng vào màn hình ----- */
    let done = false, target = '';
    const finish = () => {
      if (done) return; done = true;
      cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey); removeEventListener('resize', onResize);
      g.classList.add('leave');
      setTimeout(() => { g.hidden = true; g.innerHTML = ''; g.className = 'gate'; if (target) location.hash = '#' + target; onDone(); }, 550);
    };
    const zoom = () => {
      if (reduce) return setTimeout(finish, 250);
      g.classList.add('zooming');
      requestAnimationFrame(() => {
        const z = $('#gZoom'), r = cv.getBoundingClientRect();
        const ox = r.left + r.width / 2, oy = r.top + r.height / 2;
        const s = Math.max(innerWidth / r.width, innerHeight / r.height) * 1.08;
        z.style.transformOrigin = `${ox}px ${oy}px`;
        z.style.transform = `translate(${innerWidth / 2 - ox}px, ${innerHeight / 2 - oy}px) scale(${s})`;
        setTimeout(() => $('#gFlash').classList.add('on'), 720);
        setTimeout(finish, 1050);
      });
    };
    const open = () => {
      if (state !== 'idle') return;
      Sfx.click(); state = 'shake'; t0 = performance.now(); g.classList.add('opening');
    };
    /* chú thích có phòng: trứng nở rồi vào thẳng phòng ấy */
    host.onclick = e => { const n = e.target.closest('.gt-note[data-go]'), r = e.target.closest('.gt-room'); if (state === 'idle') target = n ? n.dataset.go : r ? GATE_NOTES[r.dataset.r][2] : ''; open(); };
    cv.onclick = open;
    const onKey = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.id !== 'gSkip') { e.preventDefault(); if (state === 'idle') target = e.target.dataset?.go || ''; open(); } if (e.key === 'Escape') finish(); };
    document.addEventListener('keydown', onKey);
    $('#gSkip').onclick = finish;
  }
};
