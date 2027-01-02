/* =========================================================
   TRANH BÀN VIẾT và TỦ HỒ SƠ. Chức năng nằm ở js/write.js và js/archive.js.
   Desk.scene(tall): bàn viết, máy đánh chữ có tờ giấy trống để HTML đặt bài đang viết dở lên.
   Vault.scene(tall, counts, open): tám ngăn tủ; ngăn đang mở kéo ra và lộ bìa hồ sơ.
   ========================================================= */
const Desk = (() => {
  const { K, p, c, e, at, many, box, puff, cloud, who, glow, shade } = TK;
  const stripes = (w, h, f) => `<rect width="${w}" height="${h}" fill="${f}"/>${many(Math.ceil(w / 80), i => `<rect x="${i * 80}" width="40" height="${h}" fill="#ffffff" opacity=".28"/>`)}`;
  /* máy đánh chữ, gốc là chân giữa; (w) bề rộng tờ giấy, (ph) giấy cao bao nhiêu trên trục */
  const machine = (x, y, w, ph, s) => at(x, y, shade(0, 4, 290, '#8a5a3a') +
    p(`M${-w / 2} -238 V${-238 - ph} Q${-w / 4} ${-246 - ph} 0 ${-239 - ph} T${w / 2} ${-238 - ph} V-238Z`, '#fffefa', 3) +
    box(-252, -262, 504, 46, '#4b4a78', 20) + box(-282, -258, 36, 38, '#ffd23f', 10) + box(246, -258, 36, 38, '#ffd23f', 10) + p('M-280 -246 q-40 -14 -52 -42', 'none', 9) + p('M-280 -246 q-40 -14 -52 -42', 'none', 4.5).replace(K, '#c4c9dd') + c(-334, -292, 9, '#ff6fae', 2.6) +
    p('M-226 -222 H226 Q250 -218 254 -170 L292 -34 Q298 0 266 0 H-266 Q-298 0 -292 -34 L-254 -170 Q-250 -218 -226 -222Z', '#7cc6f5', 3.4) + p('M-206 -204 H206 L222 -150 H-222Z', '#a9dcff', 2.6) + box(-74, -196, 148, 34, '#fffdf5', 9, 2.6) + TK.bold(0, -171, 25, 'Tchi 08') +
    p('M-232 -132 H232 L262 -22 H-262Z', '#5aaee6', 2.8) + [[9, -112, 47], [9, -80, 51], [8, -48, 53]].map(([n, yy, g], r) => many(n, i => { const a = (i - (n - 1) / 2) * g; return c(a, yy + 4, 17, '#3f7fb5', 0) + c(a, yy, 17, (i + r * 4) % 11 === 5 ? '#ffb3dd' : '#fffdf5', 2.6); })).join('') + box(-122, -34, 244, 14, '#fffdf5', 7, 2.4) + `<path d="M-236 -196 q-10 30 -14 52" stroke="#ffffff" stroke-width="7" fill="none" opacity=".7"/>`, s);
  const mug = (x, y, s) => at(x, y, p('M34 -58 q34 -2 28 26 q-6 20 -34 16', 'none', 9) + p('M34 -58 q34 -2 28 26 q-6 20 -34 16', 'none', 4).replace(K, '#ff9fc8') + p('M-38 -72 H38 L32 0 H-32Z', '#ff9fc8', 3) + e(0, -72, 38, 9, '#8a5236', 2.8) + p('M-12 -34 q12 -14 12 2 q0 -16 12 -2 q0 12 -12 20 q-12 -8 -12 -20Z', '#ffffff', 0) + `<path d="M-10 -92 q-9 -12 0 -24 t0 -22 M14 -94 q-9 -12 0 -24" fill="none" stroke="#ffffff" stroke-width="6" opacity=".9"/>`, s);
  const jar = (x, y, s) => at(x, y, [['#ff8fc8', -22, -9], ['#ffd23f', -4, 2], ['#5cb8ff', 16, 9], ['#7fd36a', 28, 16]].map(([f, a, r]) => at(a, -66, box(-7, -88, 14, 92, f, 3, 2.6) + p('M-7 -88 L0 -110 L7 -88Z', '#ffe9c4', 2.6) + p('M-2.500 -102 L0 -110 L2.500 -102Z', K, 0), 1, r)).join('') + p('M-42 -76 H42 L34 0 H-34Z', '#a98bf0', 3) + p('M-42 -76 H42 L40 -56 H-40Z', '#c4b0ff', 2.6), s);
  const pile = (x, y, s) => at(x, y, many(5, i => p(`M${-106 + i % 2 * 5} ${-i * 9} H${106 + i % 2 * 5} L${88 + i % 2 * 5} ${-22 - i * 9} H${-88 + i % 2 * 5}Z`, '#fffefa', 2.4)) + at(6, -58, box(-70, -7, 122, 14, '#ffd23f', 3, 2.6) + p('M52 -7 L76 0 L52 7Z', '#ffe9c4', 2.6) + box(-86, -7, 18, 14, '#ff8fc8', 3, 2.6), 1, -8), s);
  const lamp = (x, y, s) => at(x, y, glow(-96, -110, 190, .95) + p('M-52 0 Q0 -26 52 0Z', '#ff6b7e', 3) + p('M0 -14 L34 -140 L-46 -236', 'none', 11) + p('M0 -14 L34 -140 L-46 -236', 'none', 5.500).replace(K, '#ffd23f') + c(34, -140, 10, '#ffd23f', 2.8) + p('M-132 -170 Q-118 -260 -36 -262 L-20 -236 Q-54 -200 -132 -170Z', '#ff6b7e', 3) + e(-88, -190, 16, 10, '#fff2b8', 2, 'transform="rotate(-26 -88 -190)"'), s);
  const pane = (x, y, w, h) => box(x - 12, y - 12, w + 24, h + 24, '#fffdf5', 14) + box(x, y, w, h, '#ffcfb0', 6, 2.8) + c(x + w * .7, y + h * .42, 34, '#fff0b8', 0) + cloud(x + w * .3, y + h * .3, .9) + p(`M${x + 2} ${y + h * .8} q${w * .24} -46 ${w * .5} -14 t${w * .5 - 4} -10 V${y + h - 2} H${x + 2}Z`, '#b79af0', 0) + p(`M${x + w / 2} ${y} V${y + h} M${x} ${y + h * .5} H${x + w}`, 'none', 7) + `<path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h * .5} H${x + w}" stroke="#fffdf5" stroke-width="3.400"/>`;
  const curtain = (x, y, w, h) => [[x - 34, 1], [x + w + 34, -1]].map(([a, k]) => p(`M${a} ${y - 24} Q${a + 84 * k} ${y + h * .4} ${a + 10 * k} ${y + h * .66} Q${a + 30 * k} ${y + h * .9} ${a + 34 * k} ${y + h + 30} H${a - 10 * k} Q${a - 6 * k} ${y + h * .5} ${a} ${y - 24}Z`, '#ff8fc8', 3)).join('') + p(`M${x - 56} ${y - 26} H${x + w + 56}`, 'none', 11) + `<path d="M${x - 56} ${y - 26} H${x + w + 56}" stroke="#ffc27a" stroke-width="5"/>`;
  const top = (w, y, h) => `<rect y="${y}" width="${w}" height="${h - y}" fill="#f2bb80"/>`;
  const grain = (w, y, h) => p(`M-5 ${y} H${w + 5}`, 'none', 3.4) + `<path d="M0 ${y + 40} q200 -10 420 4 t500 -4 t700 4 M0 ${y + 92} q300 12 620 0 t980 4" fill="none" stroke="#b8763e" stroke-width="3" opacity=".35"/>` + box(-6, h - 22, w + 12, 30, '#e39f62', 0, 3);
  function scene(tall) {
    return tall ? TK.scene({ w: 800, h: 1020, label: 'Bàn viết bên cửa sổ', back: stripes(800, 760, '#ffd3e4'), front: pane(74, 330, 220, 250) + curtain(74, 330, 220, 250) + who('mascot', 668, 750, 2.5, { mood: 'joy' }) + top(800, 720, 1020) + grain(800, 720, 1020) + machine(400, 900, 512, 330, .8) + mug(716, 930, .95) + jar(92, 912, .9) })
      : TK.scene({ w: 1600, h: 600, label: 'Bàn viết bên cửa sổ', back: stripes(1600, 440, '#ffd3e4'), front: pane(1210, 62, 300, 270) + curtain(1210, 62, 300, 270) + who('mascot', 1300, 474, 2.9, { mood: 'joy' }) + top(1600, 430, 600) + grain(1600, 430, 600) + c(1246, 432, 15, '#fff0bd', 2.8) + c(1354, 432, 15, '#fff0bd', 2.8) + pile(330, 540, 1.15) + jar(560, 530, 1) + machine(832, 556, 384, 256, .96) + mug(1204, 548, .95) + lamp(1530, 556, 1) });
  }
  /* cuốn sổ đứng trong ngăn bàn */
  const book = (f, creature) => `<svg viewBox="0 0 150 148" aria-hidden="true"><g stroke="${K}" stroke-width="3" stroke-linejoin="round"><path d="M12 6 H132 Q142 6 142 16 V170 H12Z" fill="${f}"/><path d="M12 6 H25 V170 H12Z" fill="#fffdf5" opacity=".55"/><path d="M25 6 V170" fill="none" stroke-width="2.4"/><rect x="31" y="15" width="104" height="60" rx="7" fill="#fffdf5" stroke-width="2.4"/></g>${creature ? `<g transform="translate(56 82) scale(.62)">${TAMA[creature]({ mood: 'joy' })}</g>` : ''}</svg>`;
  return { scene, book };
})();

const Vault = (() => {
  const { K, p, c, e, at, many, box, who, shade } = TK;
  const COL = { article: '#ff9fc8', paper: '#8fc9ff', book: '#ffd76a', video: '#c4b0ff', podcast: '#a5dd92', social: '#ffb98a', note: '#ffe9a0', other: '#9fe0d3' };
  const ids = ARC_TYPES.map(t => t[0]);
  /* ô tủ: [x, y, rộng, cao] */
  const cell = (i, tall) => tall ? [64 + i % 2 * 340, 396 + Math.floor(i / 2) * 196, 332, 188] : [548 + i % 4 * 250, 118 + Math.floor(i / 4) * 226, 242, 216];
  const sheets = (x, y, w, n, col) => many(Math.min(6, n), i => { const s = w / Math.min(6, n), a = x + i * s, h = 40 + (i * 17) % 16; return p(`M${a} ${y} V${y - h} H${a + s * .44} L${a + s * .56} ${y - h + 13} H${a + s + 12} V${y}Z`, i % 2 ? '#fffdf5' : col, 2.6); });
  function drawer(i, tall, n, open) {
    const [x, y, w, h] = cell(i, tall), col = COL[ids[i]], pull = b => p(`M${x + w / 2 - 38} ${b} v7 q0 15 15 15 h46 q15 0 15 -15 v-7`, 'none', 9) + p(`M${x + w / 2 - 38} ${b} v7 q0 15 15 15 h46 q15 0 15 -15 v-7`, 'none', 4.2).replace(K, '#ffd23f');
    if (open) return box(x, y, w, h, '#3f6f9c', 8, 3) + (n ? sheets(x + 18, y + 92, w - 48, Math.max(n, 3), col) : '') + p(`M${x - 10} ${y + 76} H${x + w + 10} L${x + w + 16} ${y + h + 10} H${x - 16}Z`, '#c9e9ff', 3.4) + box(x + 18, y + 88, w - 36, 70, '#fffdf5', 9, 2.8) + `<rect x="${x + 21}" y="${y + 91}" width="12" height="64" rx="5" fill="${col}"/>` + pull(y + 170 - (tall ? 6 : 0));
    return box(x, y, w, h, '#8fccf5', 8, 3) + box(x + 9, y + 9, w - 18, h - 18, '#b4dffb', 8, 2.4) + box(x + 24, y + 24, w - 48, 74, '#fffdf5', 9, 2.8) + `<rect x="${x + 27}" y="${y + 27}" width="12" height="68" rx="5" fill="${col}"/>` + (n ? '' : '') + pull(y + (tall ? 122 : 134)) + `<path d="M${x + 18} ${y + h - 34} v14 h14" fill="none" stroke="#ffffff" stroke-width="5" opacity=".7"/>`;
  }
  const paper = (x, y, r) => at(x, y, box(-22, -29, 44, 58, '#fffefa', 3, 2.6) + '<path d="M-12 -14 H12 M-12 -3 H10 M-12 8 H12" stroke="#a9a3cc" stroke-width="3" fill="none"/>', 1, r);
  const crate = (x, y, w, h, f, n) => sheets(x + 8, y - h + 4, w - 30, n, '#ffb3dd') + box(x, y - h, w, h, f, 5) + box(x + w / 2 - 26, y - h + 18, 52, 18, '#fffdf5', 9, 2.6);
  function scene(tall, count, open) {
    const w = tall ? 800 : 1600, h = tall ? 1300 : 680, fl = tall ? 1160 : 548, wall = `<rect width="${w}" height="${fl}" fill="#d3ecff"/>${many(Math.ceil(w / 80), i => `<rect x="${i * 80}" width="40" height="${fl}" fill="#ffffff" opacity=".3"/>`)}<rect y="${fl}" width="${w}" height="${h - fl}" fill="#a7d3f3"/>`;
    const X = tall ? 50 : 534, Y = tall ? 382 : 104, W = tall ? 700 : 1020, H = tall ? 812 : 480, order = ids.map((_, i) => i).sort((a, b) => (ids[a] === open) - (ids[b] === open));
    return TK.scene({ w, h, label: 'Tủ hồ sơ tám ngăn', back: wall, front: box(-6, fl - 18, w + 12, 22, '#fffdf5', 0, 3) + shade(X + W / 2, Y + H + 14, W * .54, '#4a7fb0') + p(`M${X + 30} ${Y + H} v18 M${X + W - 30} ${Y + H} v18`, 'none', 16) + box(X, Y, W, H, '#6bb2e4', 16, 3.4) + box(X - 14, Y - 24, W + 28, 30, '#a4d8fb', 10, 3.2) +
      order.map(i => drawer(i, tall, count[ids[i]] || 0, ids[i] === open)).join('') +
      (tall ? who('ghost', 676, 364, .85, { mood: 'joy' }) + crate(66, 1284, 150, 74, '#ffd39a', 4) + who('tomato', 292, 1286, 1.05, { mood: 'joy' }) + who('booky', 640, 1288, 1.2, { mood: 'star' })
        : who('ghost', 1370, 84, .84, { mood: 'joy' }) + crate(724, 82, 130, 56, '#ffd39a', 0) + crate(876, 82, 96, 42, '#ffb3dd', 0) + who('booky', 456, 644, 1.5, { mood: 'star' }) + crate(74, 640, 190, 96, '#ffd39a', 0) + crate(98, 544, 140, 66, '#ffb3dd', 4) + who('tomato', 330, 644, 1.45, { mood: 'joy' }) + paper(292, 520, 14)) });
  }
  const btns = (tall, count, open) => { const w = tall ? 800 : 1600, h = tall ? 1300 : 680; return ids.map((id, i) => { const [x, y, a, b] = cell(i, tall), on = id === open; return `<button class="ks-d ${on ? 'on' : ''}" data-type="${id}" aria-pressed="${on}" style="left:${x / w * 100}%;top:${y / h * 100}%;width:${a / w * 100}%;height:${b / h * 100}%;--ty:${(on ? 123 : 61) / b * 100}%"><span>${typeName(id)}<small>${count[id] ? count[id] + ' tài liệu' : 'còn trống'}</small></span></button>`; }).join(''); };
  return { scene, btns, COL };
})();
