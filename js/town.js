/* =========================================================
   PHỐ TCHI — dãy phố dưới chân nhà ở Sảnh, mỗi căn dẫn tới một nơi.
   Town.html() trả tranh và các nút; Town.bind(view) đổi bản ngang, dọc.
   ========================================================= */
const Town = {
  /* [đường dẫn, tên, câu nhỏ, x% và y% của biển tên bản ngang, bản dọc] */
  LIST: [['#/bao', 'Toà báo Tchi', 'ra Chủ nhật hằng tuần', [29.4, 94], [27, 93]], ['#/vuon', 'Vườn chữ', 'Trung và Nhật chung gốc', [70.6, 94], [75, 93]]],
  scene(T) {
    const { K, st, p, c, e, at, many, box, hand, bold, kana, tate, puff, cloud, star5, spark, flower, lantern, swag, flag, who, scene, pine, HUE, rnd } = TK;
    const win = (x, y, w, h, f = '#fff0a8') => box(x, y, w, h, f, 4, 3) + p(`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`, 'none', 2);
    const bao = box(-108, -270, 216, 270, '#c5d6ff', 4, 3.6) + p('M-122 -270 H122 V-288 H-122Z', '#ffffff', 3.4) + box(-90, -340, 180, 50, '#ffe26b', 6, 3.4) + p('M-70 -290 V-288 M70 -290 V-288', 'none', 4) + hand(0, -303, 38, 'Báo Tchi') + [[-84, -246], [-24, -246], [36, -246], [-84, -180], [-24, -180], [36, -180]].map(([x, y]) => win(x, y, 46, 46)).join('') + p('M-30 0 V-84 H42 V0Z', '#5b63b8', 3.2) + c(32, -40, 3.4, '#ffd23f', 2) + p('M-124 -110 H124 V-96 H-124Z', '#ffffff', 3) + at(-72, 0, box(-28, -52, 56, 40, '#ffffff', 2, 2.8) + p('M-20 -42 H20 M-20 -34 H20 M-20 -26 H4', 'none', 2.2) + p('M-20 -12 V0 M20 -12 V0', 'none', 3.4)) + [[86, -30, -12], [150, -190, 14], [168, -120, -20]].map(([x, y, r]) => at(x, y, box(-17, -13, 34, 26, '#ffffff', 2, 2.4) + p('M-11 -5 H11 M-11 3 H6', 'none', 1.8), 1, r)).join('');
    const vuon = p('M-104 0 V-112 M104 0 V-112', 'none', 0) + at(0, 0, p('M-16 0 C-10 -60 -14 -110 -12 -160 H12 C14 -110 10 -60 16 0Z', '#a8714a', 3.4) + p('M-8 -120 C-40 -140 -60 -160 -74 -186 M8 -120 C40 -140 60 -160 74 -186', 'none', 13) + p('M-8 -120 C-40 -140 -60 -160 -74 -186 M8 -120 C40 -140 60 -160 74 -186', 'none', 7).replace(/#2a2346/, '#a8714a') + puff(-66, -208, 74, 56, 11, '#ffb8d6', 3.4) + puff(66, -208, 74, 56, 11, '#ffe88a', 3.4) + puff(0, -258, 56, 40, 10, '#ffd6e8', 3.4) + kana(-66, -194, 42, '花') + kana(66, -194, 42, 'はな').replace(/font-size="42"/, 'font-size="32"')) + p('M-140 0 V-34 L-131 -44 L-122 -34 V0Z M-112 0 V-34 L-103 -44 L-94 -34 V0Z M-84 0 V-34 L-75 -44 L-66 -34 V0Z M66 0 V-34 L75 -44 L84 -34 V0Z M94 0 V-34 L103 -44 L112 -34 V0Z M122 0 V-34 L131 -44 L140 -34 V0Z', '#ffffff', 2.8) + p('M-144 -24 H-62 M62 -24 H144', 'none', 3) + flower(-38, -6, 1.6, '#ff9fce') + flower(40, -4, 1.6, '#ffd23f');
    const tree = (x, y, s, f) => at(x, y, p('M-9 0 Q-5 -40 -8 -84 H8 Q5 -40 9 0Z', '#b57d55', 3) + puff(0, -124, 58, 54, 9, f, 3.2) + `<path d="M-28 -142 q10 -16 26 -18" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/>`, s);
    const lamp = (x, y) => at(x, y, p('M0 0 V-168', 'none', 8) + p('M-14 0 H14', 'none', 8) + TK.glow(0, -190, 46, .8) + p('M-17 -172 H17 L23 -212 H-23Z', '#fff0a8', 3) + p('M-28 -212 Q0 -240 28 -212Z', '#8b7cf5', 3));
    const bench = (x, y) => at(x, y, p('M-66 0 V-44 M66 0 V-44', 'none', 7) + box(-86, -94, 172, 17, '#ffb48c', 7, 3) + box(-86, -70, 172, 15, '#ffb48c', 7, 3) + box(-94, -46, 188, 17, '#ff9f73', 7, 3));
    const B = [bao, vuon], W = T ? 800 : 1600, H = T ? 720 : 590, gy = T ? 560 : 490;
    const pos = T ? [[215, gy], [600, gy]] : [[470, gy], [1130, gy]], rows = [gy], s = T ? 1.12 : 1.08;
    const row = (y, i) => p(`M-10 ${y - 70} ${many(Math.ceil(W / 160) + 1, () => 'q80 -46 160 0')} V${y + 40} H-10Z`, ['#a5d98a', '#b7e19a', '#a5d98a'][i % 3], 3) + p(`M-10 ${y - 8} H${W + 10} V${y + (T ? 62 : 110)} H-10Z`, '#f4e2c4', 3.4) + many(Math.floor(W / 90), k => `<path d="M${k * 90 + 30} ${y + 20 + (k % 2) * 16} h34" ${st(2)} opacity=".22"/>`);
    const back = cloud(110, 96, .9) + cloud(T ? 420 : 760, T ? 70 : 110, .7) + (T ? '' : cloud(1400, 92, .9));
    const park = T ? tree(405, gy - 14, .9, '#8fd58a') : tree(96, gy - 6, 1.25, '#8fd58a') + tree(232, gy - 14, .95, '#b9e59a') + tree(690, gy - 16, 1.05, '#b9e59a') + tree(900, gy - 14, .95, '#8fd58a') + tree(1384, gy - 14, 1, '#b9e59a') + tree(1512, gy - 6, 1.25, '#8fd58a') + lamp(318, gy + 6) + lamp(1290, gy + 6) + bench(796, gy + 12) + who('mascot', 764, gy - 26, .7, { mood: 'joy' }) + who('fish', 836, gy - 26, .7, { mood: 'joy', color: '#7ec8ff' }) + who('tomato', 932, gy + 36, .66, { mood: 'wink', color: '#ff7d7d' }) + who('booky', 655, gy + 32, .66, { mood: 'joy' });
    return scene({ w: W, h: H, sky: [[0, '#c9ecff'], [.85, '#fff3dc']], back, front: rows.map(row).join('') + (T ? '' : swag(-10, 30, 800, 18, 36, 13, (x, y, i) => flag(x, y, HUE[i % 9], .9)) + swag(800, 18, 1610, 30, 36, 13, (x, y, i) => flag(x, y, HUE[(i + 4) % 9], .9))) + park + pos.map(([x, y], i) => at(x, y, B[i], s)).join('') });
  },
  html() {
    const T = TK.tall();
    return `<section class="town ${T ? 'tall' : ''}" aria-label="Phố Tchi">${this.scene(T)}${this.LIST.map(([h, t, s, w, m]) => { const [x, y] = T ? m : w; return `<a href="${h}" style="left:${x}%;top:${y}%"><b>${t}</b><small>${h === '#/bao' && Gazette.isDay() ? 'số mới vừa ra' : s}</small></a>`; }).join('')}</section>`;
  },
  bind(view) { this.off && this.off(); const off = TK.onFlip(() => { const el = $('.town', view); el ? el.outerHTML = this.html() : off(); }); this.off = off; }
};
