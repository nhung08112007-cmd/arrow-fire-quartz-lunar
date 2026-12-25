/* =========================================================
   BẢN ĐỒ THƯ VIỆN — bờ biển thật (js/world-data.js, khung 1600×740), mỗi vùng một hình riêng.
   WorldMap.svg(REGIONS) trả tranh; vùng bấm được là g.reg[data-r], số sách ở [data-cnt].
   ========================================================= */
const WorldMap = (() => {
  const { K, st, p, c, e, at, many, puff, pine, spark, star5, who } = FK;
  /* chỗ đặt nhãn tên (tâm nhãn) */
  const TAG = { 'bac-my': [300, 232], 'my-latinh': [505, 560], 'bac-au': [700, 62], 'tay-au': [610, 216], 'dong-au': [1200, 122], 'trung-dong': [990, 380], 'chau-phi': [806, 452], 'nam-a': [1092, 462], 'dong-a': [1212, 306], 'dong-nam-a': [1398, 398], 'dai-duong': [1346, 604] };
  const leaf = (x, y, r, f = '#4fb06a') => p(`M${x} ${y} q${10 * Math.cos(r)} ${-16 + 8 * Math.sin(r)} ${30 * Math.cos(r)} ${-10 + 20 * Math.sin(r)} q${-12 * Math.cos(r)} ${2} ${-30 * Math.cos(r)} ${10 - 20 * Math.sin(r)}Z`, f, 2);
  const ICON = {
    /* núi tuyết và rừng thông */
    'bac-my': () => at(262, 196, p('M-62 0 L-26 -58 L-8 -34 L12 -72 L58 0Z', '#a99be8', 2.6) + p('M-37 -40 L-26 -58 L-14 -42 L-22 -34 L-28 -40Z M-2 -47 L12 -72 L28 -47 L18 -38 L10 -46 L4 -38Z', '#ffffff', 2)) + pine(182, 196, .46, '#3f9d78') + pine(340, 200, .54, '#3f9d78') + pine(368, 196, .4, '#4fb58c'),
    /* kim tự tháp bậc thang trong rừng */
    'my-latinh': () => puff(462, 512, 26, 18, 8, '#4fb06a', 2.4) + puff(552, 512, 28, 20, 8, '#4fb06a', 2.4) + at(506, 526, p('M-44 0 V-13 H44 V0Z M-34 -13 V-26 H34 V-13Z M-24 -26 V-39 H24 V-26Z', '#ffe9b8', 2.4) + p('M-14 -39 V-56 H14 V-39Z M-18 -56 H18 L14 -63 H-14Z', '#ffcf7a', 2.4) + p('M-7 0 L-4 -39 H4 L7 0Z', '#e8a860', 2) + p('M-4 -41 v-9 h8 v9Z', K, 0)),
    /* thuyền Viking */
    'bac-au': () => at(700, 122, p('M0 -8 V-54', 'none', 3.4) + p('M-24 -50 Q0 -56 24 -50 Q30 -32 22 -16 Q0 -10 -22 -16 Q-30 -32 -24 -50Z', '#ffffff', 2.4) + p('M-13 -53 Q-19 -33 -11 -13 L-3 -12 Q-9 -33 -4 -53Z M7 -53 Q12 -33 6 -12 L14 -13 Q21 -33 16 -52Z', '#ff6b7e', 0) + p('M-46 -26 q-8 2 -6 10 Q-34 16 0 16 Q34 16 50 -16 q8 -14 -2 -18 q-8 0 -6 8 Q32 -8 0 -8 Q-30 -8 -40 -20Z', '#c98a5a', 2.6) + [-18, 0, 18].map((x, i) => c(x, 2, 6, ['#ffd23f', '#5cb8ff', '#ffd23f'][i], 2)).join('') + '<path d="M-54 22 q10 -7 20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#ffffff" stroke-width="3"/>'),
    /* tháp sắt */
    'tay-au': () => at(746, 244, p('M-23 0 Q-7 -26 -4 -72 H4 Q7 -26 23 0 H11 Q0 -16 -11 0Z', '#fff0d6', 2.4) + p('M-15 -14 H15 M-8 -36 H8 M0 -72 V-84', 'none', 2.6)),
    /* nhà thờ mái củ hành */
    'dong-au': () => pine(1090, 178, .5, '#3f9d78') + pine(906, 176, .42, '#3f9d78') + at(1000, 182, p('M-42 0 V-30 H42 V0Z', '#fff4e0', 2.6) + p('M-13 0 V-52 H13 V0Z', '#ffffff', 2.6) + [[-29, -30, .8, '#5cb8ff'], [29, -30, .8, '#7fd36a'], [0, -52, 1.15, '#ff5a6e']].map(([x, y, s, f]) => at(x, y, p('M-10 0 C-22 -14 -6 -22 0 -36 C6 -22 22 -14 10 0Z', f, 2.4) + `<path d="M-6 -3 Q-10 -13 0 -26 M6 -3 Q10 -13 1 -26" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>` + c(0, -39, 3, '#ffd23f', 1.8), s)).join('') + p('M-6 0 V-13 Q0 -20 6 -13 V0Z', '#c98a5a', 2)) + pine(1130, 186, .42, '#4fb58c'),
    /* lạc đà bên đụn cát */
    'trung-dong': () => at(956, 336, p('M-16 0 L-18 -20 Q-26 -22 -24 -32 Q-14 -34 -8 -32 Q-2 -48 6 -32 Q14 -32 16 -28 Q24 -30 24 -46 Q24 -56 34 -54 Q44 -52 42 -46 L33 -44 Q34 -22 20 -16 L20 0 H14 L12 -14 H-8 L-10 0Z', '#e8a860', 2.4) + p('M-7 -33 Q-1 -47 6 -33 L9 -21 Q0 -17 -10 -21Z', '#ff6b7e', 2) + c(34, -49, 1.7, K, 0)),
    /* cây bao báp và hươu cao cổ */
    'chau-phi': () => at(770, 398, p('M-11 0 Q-6 -26 -16 -44 L-6 -40 L0 -50 L6 -40 L16 -44 Q6 -26 11 0Z', '#c98a5a', 2.4) + puff(-20, -50, 20, 11, 7, '#3f9d58', 2.4) + puff(18, -52, 22, 12, 7, '#3f9d58', 2.4) + puff(0, -62, 22, 12, 7, '#5cc26a', 2.4)) + at(892, 520, p('M-18 0 L-17 -26 Q-16 -34 -6 -34 L8 -34 L15 -74 Q14 -84 23 -84 L36 -79 Q38 -73 33 -71 L24 -71 L18 -26 L18 0 H12 L10 -18 H-9 L-12 0Z', '#ffd98a', 2.4) + [[-8, -27, 3.6], [3, -25, 3.6], [13, -40, 3], [16, -54, 2.8], [12, -28, 3]].map(([x, y, r]) => c(x, y, r, '#c97f45', 0)).join('') + p('M18 -84 V-91 M24 -84 V-91', 'none', 2.4) + c(26, -78, 1.8, K, 0)),
    /* voi */
    'nam-a': () => at(1096, 356, p('M-28 0 V-22 Q-28 -46 -2 -46 Q8 -46 12 -40 Q22 -52 34 -42 Q42 -34 38 -16 Q37 -4 46 -6 L47 0 Q32 6 30 -12 Q24 -12 20 -18 L18 0 H7 V-12 H-13 V0Z', '#b9b6d8', 2.4) + p('M10 -40 Q0 -34 5 -20 Q15 -14 20 -24 Q22 -36 10 -40Z', '#d8d4ee', 2) + p('M-20 -43 Q-6 -50 4 -45 L4 -28 Q-8 -24 -20 -28Z', '#ff7fb0', 2) + `<path d="M-18 -31 Q-8 -28 3 -31" stroke="#ffe14d" stroke-width="3" fill="none"/>` + c(29, -32, 2, K, 0)),
    /* chùa tháp; núi Phú Sĩ ngoài khơi */
    'dong-a': () => at(1180, 278, [[0, 26], [-20, 21], [-38, 16]].map(([y, w]) => p(`M${-w + 8} ${y} V${y - 14} H${w - 8} V${y}Z`, '#fff4e0', 2.2) + p(`M${-w - 5} ${y - 11} Q${-w + 4} ${y - 15} ${-w + 8} ${y - 21} H${w - 8} Q${w - 4} ${y - 15} ${w + 5} ${y - 11} Q0 ${y - 16} ${-w - 5} ${y - 11}Z`, '#c8374c', 2.2)).join('') + p('M0 -59 V-72', 'none', 3) + p('M-5 0 V-9 H5 V0Z', '#8b5a4a', 1.8)) + at(1446, 296, p('M-40 0 Q-16 -14 -9 -40 H9 Q16 -14 40 0Z', '#8f9be8', 2.4) + p('M-14 -26 L-9 -40 H9 L14 -26 L7 -31 L1 -24 L-6 -31Z', '#ffffff', 2) + '<path d="M-48 6 q10 -7 20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#ffffff" stroke-width="3"/>'),
    /* thuyền buồm và dừa */
    'dong-nam-a': () => at(1398, 366, p('M-2 -8 V-58', 'none', 3) + p('M3 -54 Q32 -36 28 -12 L3 -11Z', '#ff8a5c', 2.4) + p('M-6 -48 Q-26 -30 -23 -12 L-6 -11Z', '#ffd23f', 2.4) + p('M-34 -7 H36 Q28 11 14 11 H-14 Q-28 10 -34 -7Z', '#b8763e', 2.6) + '<path d="M-46 16 q10 -7 20 0 t20 0 t20 0 t20 0 t10 0" fill="none" stroke="#ffffff" stroke-width="3"/>'),
    /* gấu túi */
    'dai-duong': () => at(1346, 562, c(-24, -26, 14, '#b9b6d8', 2.4) + c(24, -26, 14, '#b9b6d8', 2.4) + c(-24, -26, 7, '#ffc9dd', 0) + c(24, -26, 7, '#ffc9dd', 0) + e(0, -10, 28, 25, '#cfccea', 2.4) + e(0, -8, 6.5, 9, '#4a4270', 0) + c(-13, -13, 2.6, K, 0) + c(13, -13, 2.6, K, 0) + e(-18, -3, 5, 3, '#ff9fc4', 0) + e(18, -3, 5, 3, '#ff9fc4', 0) + p('M-5 6 Q0 10 5 6', 'none', 2)),
  };
  const wave = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 q9 -8 18 0 t18 0 t18 0" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity=".75"/>`;
  const whale = at(640, 640, p('M-62 4 Q-60 -36 -10 -38 Q38 -38 52 -10 Q60 -14 58 -30 Q46 -36 48 -46 Q60 -46 66 -38 Q74 -48 86 -44 Q86 -32 74 -28 Q76 10 40 18 H-40 Q-60 18 -62 4Z', '#5c8ff0', 2.8) + p('M-60 6 Q-30 -4 10 12 Q26 18 34 19 H-40 Q-58 18 -60 6Z', '#e8f4ff', 0) + c(-36, -8, 3, K, 0) + e(-44, 0, 6, 3.4, '#ff9fc4', 0) + p('M-16 -40 V-54 M-16 -54 Q-18 -66 -30 -64 M-16 -54 Q-14 -66 -2 -64', 'none', 3, 'stroke-opacity=".7"'));
  const compass = at(1500, 480, c(0, 0, 40, '#fff6d8', 2.8) + `<circle r="31" fill="none" stroke="${K}" stroke-width="1.4" stroke-dasharray="2 5"/>` + p('M0 -28 L7 0 H-7Z', '#ff5a6e', 2) + p('M0 28 L7 0 H-7Z', '#ffffff', 2) + p('M-28 0 L0 -5 V5Z M28 0 L0 -5 V5Z', '#ffd23f', 1.8) + c(0, 0, 4, K, 0));

  function svg(regions) {
    const land = Object.values(WORLD).join('');
    const tags = r => { const [x, y] = TAG[r.id], w = r.name.length * 10.6 + 58; return `<g class="reg-tag" transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-17" width="${w}" height="34" rx="17" fill="#fffdf8" ${st(2.4)}/><text x="${-w / 2 + 14}" y="6.5" class="reg-name">${r.name}</text><circle cx="${w / 2 - 17}" r="12" class="reg-dot"/><text x="${w / 2 - 17}" y="5.5" text-anchor="middle" class="reg-count" data-cnt="${r.id}">0</text></g>`; };
    return `<svg class="wmap" id="wmap" viewBox="0 -50 1600 790" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round" role="group" aria-label="Bản đồ sách">
      <defs><filter id="wm-cr" filterUnits="userSpaceOnUse" x="0" y="0" width="1600" height="740"><feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter><clipPath id="wm-top"><rect y="0" width="1600" height="760"/></clipPath></defs>
      <g clip-path="url(#wm-top)"><path d="${land}" fill="none" stroke="#bfeaff" stroke-width="34"/><path d="${land}" fill="none" stroke="#d9f4ff" stroke-width="15"/></g>
      ${[[90, 330], [180, 420, .8], [560, 330], [620, 460, .9], [690, 560, .8], [1010, 520], [1060, 640, .9], [1150, 560, .8], [1500, 230, .9], [1470, 330, .7], [1530, 400], [600, 90, .8], [250, 660], [60, 560, .8], [720, 700]].map(a => wave(...a)).join('')}
      <g filter="url(#wm-cr)">${Cozy.soft(regions.map(r => `<path d="${WORLD[r.id]}" fill="${r.color}" stroke="${K}" stroke-width="2.6"/>`).join('') + Object.values(ICON).map(f => f()).join('') + whale + compass)}</g>
      ${regions.map(r => `<g class="reg" data-r="${r.id}" tabindex="0" role="button" aria-label="${r.name}"><path class="reg-hit" d="${WORLD[r.id]}"/>${tags(r)}</g>`).join('')}
      <g pointer-events="none">${many(29, i => FK.cloud(-590 + i * 100, (i * 37) % 12 - 4, (.8 + (i * 13) % 5 * .09), '#ffffff'))}</g>
    </svg>`;
  }
  return { svg };
})();
