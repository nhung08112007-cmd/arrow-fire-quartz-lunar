/* =========================================================
   TEM — 19 con tem vẽ riêng cho Sổ tem
   StampArt.svg(id, value, got) : tranh trong khung 120×150, viền răng cưa.
   value là số in ở góc tem (chính là mốc phải đạt). got thì có dấu bưu điện.
   Hình nhỏ dùng chung lấy từ Covers.draw.
   ========================================================= */
const StampArt = (() => {
  const K = '#2a2346';
  const { p, f, c, at, each, stars, cloud, leaf, blossom } = Covers.draw;
  const txt = (x, y, t, size = 16, col = K, r = 0) => `<text x="${x}" y="${y}" text-anchor="middle" transform="rotate(${r} ${x} ${y})" font-family="Baloo 2, Nunito, sans-serif" font-weight="700" font-size="${size}" fill="${col}">${t}</text>`;
  const who = (name, x, y, k, mood = 'joy') => TAMA[name] ? `<g transform="translate(${x - 50 * k} ${y - 95 * k}) scale(${k})">${TAMA[name]({ mood })}</g>` : '';
  const ground = (y, col) => p(`M0 ${y} Q30 ${y - 6} 60 ${y} T120 ${y - 2} V150 H0Z`, col, 2.4);
  const star = (x, y, k, col = '#ffd23f') => at(x, y, p('M0 -15 L4.5 -5 L15 -4 L7 3.5 L9.5 14 L0 8.5 L-9.5 14 L-7 3.5 L-15 -4 L-4.5 -5Z', col, 2.6), k);
  const book = (x, y, w, h, col, r = 0) => at(x, y, p(`M0 0 H${w} V${h} H0Z`, col, 2.4) + p(`M7 0 V${h}`, 'none', 1.8), 1, r);

  /* [màu nền, tranh] */
  const A = {
    /* --- viết --- */
    'first-post': ['#ffd3e6', () => p('M14 118 q10 -16 20 -2 t20 0 q8 -8 6 -18', 'none', 3) + at(62, 98, p('M0 0 L-13 -24 Q-10 -40 -9 -44 H9 Q10 -40 13 -24Z', '#ffe08a') + p('M0 0 V-20', 'none', 2) + c(0, -23, 3, '#fff', 2) + p('M-11 -44 H11 V-54 H-11Z', '#fff6e0') + p('M-11 -54 H11 L9 -78 Q0 -84 -9 -78Z', '#ff8fc8') + f('M-6 -57 h3.5 v-18 h-3.5z', '#fff', .6), 1, 28) + c(20, 128, 2.4, K, 0)],
    'ten-posts': ['#ffe9b0', () => p('M60 122 Q38 108 16 116 V84 Q38 76 60 90 Q82 76 104 84 V116 Q82 108 60 122Z', '#fff') + p('M60 90 V122 M24 92 q14 -4 27 4 M24 101 q14 -4 27 4 M96 92 q-14 -4 -27 4 M96 101 q-14 -4 -27 4', 'none', 1.9) + p('M60 90 Q58 74 60 60 M60 82 Q50 72 40 74 M60 76 Q70 66 80 68', 'none', 2.8) + at(40, 74, p('M0 0 Q-10 -10 -2 -16 Q8 -10 0 0Z', '#8fd6a0', 2.2), 1.05, -30) + at(80, 68, p('M0 0 Q10 -10 2 -16 Q-8 -10 0 0Z', '#8fd6a0', 2.2), 1.05, 30) + blossom(60, 54, 1.25)],
    '10k': ['#ffc4d6', () => p('M34 122 Q24 122 24 110 V96 Q24 84 38 84 H82 Q96 84 96 96 V110 Q96 122 86 122Z', '#6b74c8') + p('M42 84 V74 H78 V84', '#8f98e2') + p('M38 74 H82 V66 H38Z', K, 2.4) + p('M36 96 H84 V113 H36Z', '#fff6e0', 2.2) + txt(60, 110, '万', 14) + txt(38, 58, 'ă', 21, K, -12) + txt(62, 48, 'ch', 19, K, 4) + txt(86, 60, 'ư', 21, K, 12)],
    'all-cats': ['#d3ebff', () => each([[46, '#ff8f9c'], [38, '#ffb86b'], [30, '#ffe26b'], [22, '#8fd6a0'], [14, '#a9b2ff']], ([r, col]) => p(`M${60 - r} 104 A${r} ${r} 0 0 1 ${60 + r} 104Z`, col, 2.2)) + f('M52.5 105.5 A7 7 0 0 1 67.5 105.5Z', '#d3ebff') + ground(116, '#8fd6a0') + cloud(18, 114, .82) + cloud(98, 114, .82) + star(60, 48, .62)],
    /* --- cất giữ --- */
    'first-arc': ['#cfe6ff', () => p('M26 122 V58 H94 V122Z', '#8fc4f4') + p('M32 64 H88 V80 H32Z M32 104 H88 V118 H32Z', '#fff6e0', 2.2) + p('M54 71 h12 M54 110 h12', 'none', 3.4) + p('M40 90 L38 68 L58 62 L60 88Z', '#fff', 2.2) + p('M44 72 l10 -3 M45 78 l10 -3', 'none', 1.7) + p('M60 88 L62 66 H80 L82 90Z', '#ffd98a', 2.2) + p('M26 84 H94 V101 H26Z', '#ffc4de', 2.6) + p('M53 92 h14', 'none', 3.6)],
    'fifty-arc': ['#dfe0ff', () => book(24, 110, 72, 12, '#ff9fc8') + book(30, 98, 62, 12, '#8fd6a0') + book(22, 86, 68, 12, '#ffd98a') + book(34, 74, 58, 12, '#8fc4f4') + who('booky', 62, 76, .42) + p('M10 122 L18 60 M22 122 L30 60 M12 108 H24 M14 93 H26 M16 78 H28', 'none', 2.6)],
    'notes-100': ['#fff0c4', () => p('M22 122 V56 H98 V122Z', '#fff') + f('M28 74 H78 V84 H28Z', '#ffe14d') + f('M28 92 H62 V102 H28Z', '#ffb3dd') + p('M30 68 H88 M30 79 H88 M30 97 H88 M30 112 H70', 'none', 2.2) + at(80, 86, p('M-4 0 L-2 -9 H6 L7 0Z', '#ffe14d', 2.2) + p('M-7 -9 H11 V-20 H-7Z', '#fff6e0', 2.4) + p('M-9 -20 H13 V-52 H-9Z', '#ffc933') + f('M-5 -24 h4 v-24 h-4z', '#fff', .65), 1, 34)],
    'quote-10': ['#ffdcc4', () => ground(116, '#ffe9b8') + p('M20 88 Q30 54 60 52 Q90 54 100 88 Q84 80 60 82 Q36 80 20 88Z', '#ff9fc8') + p('M60 52 V80 M44 55 L38 80 M76 55 L82 80 M31 65 L26 82 M89 65 L94 82', 'none', 2) + p('M20 98 Q30 124 60 124 Q90 124 100 98 Q84 106 60 104 Q36 106 20 98Z', '#ff9fc8') + p('M44 122 L40 106 M60 124 V106 M76 122 L80 106', 'none', 2) + c(60, 95, 11, '#fff') + f('M54 90 q4 -5 9 -2 q-6 0 -9 2z', '#b9a4ff', .8) + star(98, 46, .4, '#fff')],
    /* --- đọc sách --- */
    'first-book': ['#d3f0d0', () => c(60, 82, 20, '#ffd23f') + each([-75, -45, -15, 15, 45, 75], a => `<path d="M0 -27 V-37" transform="translate(60 82) rotate(${a})" fill="none" stroke="${K}" stroke-width="2.8" stroke-linecap="round"/>`) + p('M54 78 v3 M66 78 v3 M56 86 q4 4 8 0', 'none', 2.2) + p('M60 124 Q38 108 12 116 V88 Q38 80 60 96 Q82 80 108 88 V116 Q82 108 60 124Z', '#fff') + p('M60 96 V124 M20 97 q17 -4 32 5 M20 106 q17 -4 32 5 M100 97 q-17 -4 -32 5 M100 106 q-17 -4 -32 5', 'none', 1.9)],
    '5-regions': ['#c8efec', () => p('M44 76 V64 Q44 58 50 58 H70 Q76 58 76 64 V76', 'none', 3.6) + p('M20 122 Q16 122 16 116 V82 Q16 76 22 76 H98 Q104 76 104 82 V116 Q104 122 98 122Z', '#e8a566') + p('M30 76 V122 M90 76 V122', 'none', 2.4) + c(48, 92, 9, '#8fd3ff', 2.2) + p('M41 94 q7 -7 14 0', 'none', 1.8) + p('M62 84 H82 V97 H62Z', '#ff9fc8', 2.2) + star(72, 90.5, .32, '#fff') + at(60, 109, p('M-16 0 q16 -9 32 0 q-16 9 -32 0z', '#ffe26b', 2.2), 1, -8) + at(86, 60, p('M-16 6 H16 M-10 6 Q-9 -8 0 -8 Q9 -8 10 6Z', '#ffe9b0', 2.4) + p('M-10 3 H10', 'none', 3), .95, 12)],
    '11-regions': ['#bfe3ff', () => c(60, 88, 30, '#8fd3ff') + p('M42 66 q10 -8 19 -3 q3 8 -6 12 q0 9 -9 10 q-11 -8 -4 -19z M64 88 q13 -6 20 2 q-2 16 -14 20 q-9 -9 -6 -22z M36 98 q8 -2 10 5 q-3 6 -5 6 q-5 -5 -5 -11z', '#8fd6a0', 2.2) + p('M22 108 Q4 118 14 122 Q40 126 84 96 Q112 74 106 62 Q102 56 90 62', 'none', 2.4) + at(92, 60, p('M0 0 L-24 -7 L-20 -11 L-3 -10 L-12 -24 H-7 L6 -10 H15 Q22 -8 16 -4 L6 -2 L-2 10 H-7 L-5 0Z', '#fff', 2.2), .95, -22)],
    /* --- thẻ từ --- */
    'cards-100': ['#e2d8ff', () => at(60, 128, at(0, 0, p('M-17 -66 Q-17 -70 -13 -70 H13 Q17 -70 17 -66 V-24 Q17 -20 13 -20 H-13 Q-17 -20 -17 -24Z', '#8fd6a0') + txt(0, -38, 'Aa', 17), 1, -30) + at(0, 0, p('M-17 -66 Q-17 -70 -13 -70 H13 Q17 -70 17 -66 V-24 Q17 -20 13 -20 H-13 Q-17 -20 -17 -24Z', '#ffb3dd') + txt(0, -38, 'あ', 18), 1, 30) + p('M-18 -72 Q-18 -76 -14 -76 H14 Q18 -76 18 -72 V-26 Q18 -22 14 -22 H-14 Q-18 -22 -18 -26Z', '#fff') + txt(0, -42, '中', 20)) + star(22, 50, .4) + star(98, 50, .4)],
    'rev-1000': ['#d8f0c8', () => ground(114, '#a6dc8a') + p('M16 112 Q22 118 40 117 H84 Q100 116 98 96 Q97 84 91 86 Q84 88 86 96 Q86 104 76 105 H30 Q20 106 16 112Z', '#ffe0b0') + p('M89 86 L85 72 M95 86 L99 73', 'none', 2.4) + c(85, 70, 2.6, K, 0) + c(99, 71, 2.6, K, 0) + p('M91 97 q3 2 5 -1', 'none', 2) + c(52, 86, 24, '#c9a4ff') + p('M52 86 q0 -7 7 -6 q8 3 4 12 q-7 9 -18 3 q-10 -9 -2 -20 q12 -12 26 -1', 'none', 2.8) + blossom(18, 128, .45) + blossom(106, 126, .5)],
    'mature-50': ['#ffeeb0', () => p('M26 100 Q22 122 60 124 Q98 122 94 100 L85 108 L75 99 L65 108 L55 99 L45 108 L35 99Z', '#fff') + f('M44 114 a3 3 0 1 0 .1 0z M74 115 a3.5 3.5 0 1 0 .1 0z', '#ff9fc8') + p('M36 102 Q30 66 60 64 Q90 66 84 102 L75 99 L65 108 L55 99 L45 108Z', '#ffd23f') + c(50, 84, 2.6, K, 0) + c(70, 84, 2.6, K, 0) + p('M55 90 L60 86 L65 90 L60 95Z', '#ff8a3d', 2) + f('M39 90 a4 3 0 1 0 .1 0z M81 90 a4 3 0 1 0 .1 0z', '#ff9f9f', .8) + p('M60 44 L94 57 L60 70 L26 57Z', '#5a5fb0') + p('M88 59 V76', 'none', 2.4) + c(88, 78, 3.2, '#ff8fc8', 2)],
    'polyglot': ['#ffd9c4', () => p('M16 46 H54 Q60 46 60 52 V70 Q60 76 54 76 H34 L24 85 V76 H16 Q10 76 10 70 V52 Q10 46 16 46Z', '#fff') + txt(35, 68, 'Aa', 18) + p('M68 56 H104 Q110 56 110 62 V80 Q110 86 104 86 H98 V95 L88 86 H68 Q62 86 62 80 V62 Q62 56 68 56Z', '#ffe26b') + txt(86, 78, '中', 18) + who('prof', 50, 130, .46) + p('M80 98 H104 Q109 98 109 103 V117 Q109 122 104 122 H86 L77 127 L78 121 Q75 119 75 115 V103 Q75 98 80 98Z', '#ffb3dd') + txt(92, 116, 'あ', 15)],
    /* --- mỗi ngày --- */
    'streak-7': ['#4a4f9c', () => stars([[24, 50, 1.6], [92, 46, 1.8], [102, 74, 1.4], [18, 80, 1.4], [70, 40, 1.4]]) + ground(114, '#3b6f7c') + p('M60 48 Q66 62 80 74 Q90 94 78 108 Q60 120 42 108 Q30 94 40 78 Q46 82 48 86 Q48 64 60 48Z', '#ff8a4d') + p('M61 74 Q72 88 70 100 Q60 112 50 102 Q47 94 53 88 Q56 92 57 93 Q56 82 61 74Z', '#ffe26b', 2.2) + p('M30 108 L88 122 M90 108 L32 122', 'none', 9) + `<path d="M30 108 L88 122 M90 108 L32 122" fill="none" stroke="#c98d5a" stroke-width="4.6" stroke-linecap="round"/>`, 1],
    'streak-30': ['#ffd0cc', () => p('M20 122 V56 H100 V122Z', '#fff') + p('M20 72 V56 H100 V72Z', '#f4646c') + p('M38 62 V48 M82 62 V48', 'none', 4) + each([0, 1, 2, 3, 4], i => each([0, 1, 2], j => i === 4 && j === 2 ? '' : c(31 + i * 14.5, 83 + j * 14, 4.6, ['#ffd23f', '#ffb3dd'][(i + j) % 2], 1.9))) + star(89, 111, .5)],
    'letter': ['#c9ecff', () => cloud(20, 58, .7) + cloud(96, 124, .7) + p('M30 78 Q14 58 4 66 Q8 72 6 78 Q12 80 12 86 Q18 86 20 92 Q26 90 32 92Z', '#fff') + p('M90 78 Q106 58 116 66 Q112 72 114 78 Q108 80 108 86 Q102 86 100 92 Q94 90 88 92Z', '#fff') + p('M28 68 H92 V110 H28Z', '#fff6e0') + p('M28 68 L60 92 L92 68 M28 110 L50 86 M92 110 L70 86', 'none', 2.4) + p('M60 100 q-13 -9 -9 -17 q5 -5 9 1 q4 -6 9 -1 q4 8 -9 17z', '#f4646c', 2.2)],
    'evolve': ['#d9ccff', () => each([0, 40, 80, 120, 160, 200, 240, 280, 320], a => `<path d="M0 -34 L-7 -78 H7Z" transform="translate(60 88) rotate(${a})" fill="#fff3b0" opacity=".75"/>`) + ground(118, '#b9a4ff') + who(EVOLVE(), 60, 126, .74) + star(24, 56, .46) + star(98, 60, .4)]
  };
  function EVOLVE() { const s = typeof STAGES !== 'undefined' && STAGES.find(x => x[0] === 1500); return s ? s[2] : 'mascot'; }

  /* viền răng cưa: các nửa hình tròn khoét đều quanh khung */
  const EDGE = (() => {
    const n = 10, m = 12, w = 116 / n, h = 146 / m, r = 3.3; let d = 'M2 2';
    const run = (k, step, ax, ay) => { for (let i = 0; i < k; i++) { const a = step / 2 - r, b = step / 2 + r; d += `l${ax * a} ${ay * a}a${r} ${r} 0 0 0 ${ax * (b - a)} ${ay * (b - a)}l${ax * a} ${ay * a}`; } };
    run(n, w, 1, 0); run(m, h, 0, 1); run(n, w, -1, 0); run(m, h, 0, -1); return d + 'z';
  })();
  const POST = `<g transform="translate(95 126) rotate(-14) scale(.74)" fill="none" stroke="#3b3f8f" stroke-width="1.9" opacity=".8"><circle r="17"/><circle r="12.5" stroke-width="1.3"/><path d="M-7 0 L-2 5 L7 -5" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-19 -9 q-6 -5 -12 0 t-12 0 t-12 0 M-21 -2 q-6 -5 -12 0 t-12 0 t-12 0 M-20 5 q-6 -5 -12 0 t-12 0 t-12 0"/></g>`;

  const svg = (id, value, got) => {
    const [bg, art, dark] = A[id]; const col = dark ? '#fff' : K;
    return `<svg class="stamp-svg" viewBox="0 0 120 150" aria-hidden="true"><path d="${EDGE}" fill="#fffdf6" stroke="${K}" stroke-width="1.7"/>
      <clipPath id="stc-${id}"><rect x="9" y="9" width="102" height="132" rx="2"/></clipPath>
      <g clip-path="url(#stc-${id})"><rect x="9" y="9" width="102" height="132" fill="${bg}"/><g filter="url(#cz-l)">${art()}</g></g>
      <rect x="9" y="9" width="102" height="132" rx="2" fill="none" stroke="${K}" stroke-width="1.8"/>
      <text x="16" y="30" font-family="Baloo 2, Nunito, sans-serif" font-weight="700" font-size="${value.length > 3 ? 15 : 19}" fill="${col}">${value}</text>
      <text x="105" y="22" text-anchor="end" font-family="Nunito, sans-serif" font-weight="800" font-size="7.5" fill="${col}">CHỮ-TCHI</text>${got ? POST : ''}</svg>`;
  };
  return { svg, ids: Object.keys(A) };
})();
