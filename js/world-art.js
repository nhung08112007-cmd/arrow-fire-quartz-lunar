/* =========================================================
   THẾ GIỚI CHỮ — đồ họa kiểu Tchi (nét mực dày, màu kẹo, má hồng, bóng sáng)
   WArt.item(key)    → SVG đồ vật (viewBox 100×100)
   WArt.spirit(...)  → "linh hồn chữ" cho từ chưa có hình
   WArt.theme(name)  → { svg, items[], spirits[], me, npc } cảnh nền 640×400
   ========================================================= */
const WArt = (() => {
  const K = '#2a2346';
  const st = (w = 4) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const P = (d, f, w = 4) => `<path d="${d}" fill="${f}" ${st(w)}/>`;
  const R = (x, y, w, h, f, rx = 6, sw = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${st(sw)}/>`;
  const C = (x, y, r, f, sw = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${st(sw)}/>`;
  const E = (x, y, rx, ry, f, sw = 4) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${st(sw)}/>`;
  const L = (d, w = 3, c = K, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
  const SH = (x, y, l = 10, r = 0) => `<path d="M${x} ${y} q3 -6 ${l} -7" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".9" transform="rotate(${r} ${x} ${y})"/>`;
  const face = (x, y, s = 1) => `<ellipse cx="${x - 9 * s}" cy="${y}" rx="${2.3 * s}" ry="${3.2 * s}" fill="${K}"/><ellipse cx="${x + 9 * s}" cy="${y}" rx="${2.3 * s}" ry="${3.2 * s}" fill="${K}"/>
    <path d="M${x - 3 * s} ${y + 4 * s} q${3 * s} ${3 * s} ${6 * s} 0" fill="none" stroke="${K}" stroke-width="${2.2 * s}" stroke-linecap="round"/>
    <ellipse cx="${x - 15 * s}" cy="${y + 4 * s}" rx="${4 * s}" ry="${2.5 * s}" fill="#ff9ec8"/><ellipse cx="${x + 15 * s}" cy="${y + 4 * s}" rx="${4 * s}" ry="${2.5 * s}" fill="#ff9ec8"/>`;
  const steam = (x, y) => L(`M${x} ${y} q-5 -7 0 -13 q5 -6 0 -12`, 3, '#b6aedb') + L(`M${x + 12} ${y + 2} q-5 -7 0 -13 q5 -6 0 -12`, 3, '#b6aedb');

  const I = {
    onigiri: () => P('M50 14C60 14 90 66 90 77C90 86 84 88 76 88H24C16 88 10 86 10 77C10 66 40 14 50 14Z', '#fff') + P('M32 62H68L74 88H26Z', '#33405a', 3.4) + face(50, 46, .9) + SH(33, 40, 9, -50),
    pan: () => P('M12 64C8 42 28 28 50 28C72 28 92 42 88 64C88 76 82 82 74 82H26C18 82 12 76 12 64Z', '#f6b863') + L('M32 42l7 15M50 37l7 15M68 42l7 15', 3.4, '#c47f2c') + face(50, 66, .8) + SH(24, 46, 10, -40),
    tamago: () => P('M16 52C14 30 36 18 54 22C78 14 92 38 86 58C84 80 60 88 40 84C22 82 16 68 16 52Z', '#fff') + C(52, 52, 17, '#ffc933') + SH(42, 46, 8, -30) + L('M60 60q4 2 6 -2', 2.6, '#c78a00'),
    sakana: () => P('M12 50C28 26 62 26 76 50C62 74 28 74 12 50Z', '#6fc4ff') + P('M74 50L94 32V68Z', '#4aa8ff') + C(28, 46, 3, K, 1) + L('M40 36q10 14 0 28M52 34q10 16 0 32', 2.6, '#2c7fc7') + P('M44 62q10 14 20 4', '#6fc4ff', 3) + SH(24, 40, 10, -20),
    niku: () => P('M20 42C24 22 54 14 72 26C90 38 84 66 66 74C46 84 16 72 20 42Z', '#ff7a8a') + P('M32 40C40 32 54 32 60 38', 'none', 3) + L('M34 52q10 6 22 -2M44 64q10 4 20 -4', 3, '#fff', .9) + R(70, 60, 22, 10, '#fff', 5, 3.6) + C(94, 62, 5, '#fff', 3.4) + C(94, 72, 5, '#fff', 3.4) + SH(28, 38, 9, -30),
    yasai: () => P('M50 18C74 14 90 34 86 56C82 78 62 88 46 86C24 84 10 66 14 44C18 26 34 20 50 18Z', '#8fe06a') + L('M50 24C46 44 46 66 48 84M50 40C36 42 28 50 24 62M50 44C62 44 72 52 76 64', 3.2, '#3f9f3a') + SH(24, 42, 9, -35),
    mizu: () => R(34, 8, 32, 12, '#4aa8ff', 5) + P('M36 22H64C72 36 72 60 70 84C70 90 66 92 60 92H40C34 92 30 90 30 84C28 60 28 36 36 22Z', '#c6ecff') + P('M31 58C40 52 48 62 58 56C64 54 68 56 69.5 58L70 84C70 90 66 92 60 92H40C34 92 30 90 30 84Z', '#6fc4ff', 3) + SH(38, 36, 8, -80),
    ocha: () => steam(40, 34) + P('M16 44H78C78 70 70 86 46 86C24 86 16 70 16 44Z', '#fff') + E(47, 44, 31, 7, '#9ad76b', 3.6) + P('M78 50C94 48 94 72 74 72', 'none', 5) + SH(24, 58, 9, -60),
    coffee: () => steam(40, 34) + P('M16 44H78C78 70 70 86 46 86C24 86 16 70 16 44Z', '#ffb3dd') + E(47, 44, 31, 7, '#8a5a3c', 3.6) + P('M78 50C94 48 94 72 74 72', 'none', 5) + SH(24, 58, 9, -60),
    kudamono: () => P('M50 30C64 22 90 30 88 56C86 78 68 90 50 86C32 90 14 78 12 56C10 30 36 22 50 30Z', '#ff6678') + P('M50 30C52 20 56 14 62 12', 'none', 4.6) + P('M56 20C64 8 78 10 80 16C72 24 62 24 56 20Z', '#6fd36a', 3.6) + SH(24, 52, 10, -50) + face(52, 60, .7),
    basu: () => R(6, 22, 88, 52, '#ff8fc8', 12) + R(14, 30, 18, 18, '#c6ecff', 4, 3.4) + R(36, 30, 18, 18, '#c6ecff', 4, 3.4) + R(58, 30, 18, 18, '#c6ecff', 4, 3.4) + R(78, 30, 10, 30, '#c6ecff', 4, 3.4) + L('M10 58H90', 3.4) + C(28, 76, 10, '#555a7a') + C(28, 76, 4, '#fff', 2) + C(72, 76, 10, '#555a7a') + C(72, 76, 4, '#fff', 2) + P('M88 60h6v6h-6z', '#ffe14d', 2.6) + SH(16, 28, 10, 0),
    kasa: () => P('M8 52C8 24 30 10 50 10C70 10 92 24 92 52C84 44 76 46 68 52C60 44 54 44 50 52C46 44 40 44 32 52C24 46 16 44 8 52Z', '#ff8fc8') + L('M50 10V52M30 20C26 32 26 42 32 52M70 20C74 32 74 42 68 52', 2.8) + P('M50 50V80C50 90 36 90 36 80', 'none', 4.6) + SH(24, 28, 10, -30),
    tokei: () => C(50, 52, 38, '#fff') + C(50, 52, 29, '#fffbe6', 2.6) + L('M50 28v7M50 69v7M26 52h7M67 52h7', 3.4) + L('M50 52V34M50 52l14 8', 4) + C(50, 52, 3.5, '#ff5a6e', 2.4) + P('M20 20q-8 -8 -2 -14q8 -4 14 4', '#ffd23f', 3.4) + P('M80 20q8 -8 2 -14q-8 -4 -14 4', '#ffd23f', 3.4) + SH(24, 38, 9, -50),
    jitensha: () => C(24, 68, 18, 'none') + C(76, 68, 18, 'none') + L('M24 68L40 40H64L76 68M40 40L50 68H24M50 68L64 40', 4.6, '#ff5a8e') + L('M34 36h14M62 32h12', 5) + C(24, 68, 3, K, 1) + C(76, 68, 3, K, 1),
    taxi: () => P('M12 56L24 34C26 30 30 28 34 28H66C70 28 74 30 76 34L88 56V72H12Z', '#ffd23f') + P('M30 34H48V50H22Z', '#c6ecff', 3.4) + P('M54 34H70L78 50H54Z', '#c6ecff', 3.4) + R(38, 18, 24, 10, '#fff', 3, 3.4) + L('M12 62H88', 3, K, .5) + C(28, 74, 10, '#555a7a') + C(28, 74, 4, '#fff', 2) + C(72, 74, 10, '#555a7a') + C(72, 74, 4, '#fff', 2),
    densha: () => R(6, 20, 88, 56, '#fff', 12) + R(6, 52, 88, 14, '#6a7dff', 2, 4) + R(14, 28, 16, 18, '#c6ecff', 4, 3.4) + R(36, 28, 16, 18, '#c6ecff', 4, 3.4) + R(58, 28, 16, 18, '#c6ecff', 4, 3.4) + R(80, 28, 8, 18, '#c6ecff', 3, 3.4) + C(26, 80, 8, '#555a7a') + C(74, 80, 8, '#555a7a') + L('M34 12h32M50 12v8', 3.6),
    sakura: () => R(42, 56, 16, 40, '#b07a4f', 4, 4) + E(50, 36, 40, 28, '#ffc2e1') + E(28, 40, 16, 14, '#ff9ec8', 3) + E(66, 26, 14, 12, '#ff9ec8', 3) + E(70, 46, 12, 10, '#ff9ec8', 3) + SH(30, 22, 12, -20),
    hon: () => R(18, 12, 64, 78, '#4aa8ff', 6) + R(18, 12, 12, 78, '#2c7fc7', 4, 4) + R(40, 26, 32, 20, '#fff', 3, 3.4) + L('M42 58h28M42 68h20', 3.4, '#fff') + SH(36, 20, 8, -10),
    noto: () => R(20, 10, 62, 82, '#ffe14d', 6) + L('M20 24h-6M20 40h-6M20 56h-6M20 72h-6', 4.6) + R(32, 22, 40, 20, '#fff', 3, 3) + L('M34 56h36M34 66h36M34 76h24', 2.8, '#c9a200') + SH(40, 18, 8, -10),
    enpitsu: () => P('M10 56L22 44H80V68H22Z', '#ffd23f') + P('M10 56L22 44V68Z', '#f2c9a0', 3.4) + P('M10 56L15 52V60Z', K, 2) + R(80, 44, 14, 24, '#ff8fc8', 5, 4) + L('M34 44V68M46 44V68', 2.6, '#c9a200') + SH(28, 50, 12, 0),
    kaban: () => R(14, 30, 72, 56, '#ff9a4d', 10) + L('M36 30V22C36 16 64 16 64 22V30', 5) + R(14, 50, 72, 8, '#ffd23f', 0, 3.6) + R(42, 46, 16, 16, '#ffe14d', 4, 3.4) + SH(24, 40, 10, -10),
    tsukue: () => R(8, 28, 84, 12, '#f2b56b', 5) + L('M18 40V90M82 40V90', 5.4) + R(30, 42, 40, 22, '#e39a4d', 4, 3.6) + L('M44 53h12', 4) + SH(18, 34, 10, 0),
    isu: () => R(26, 8, 48, 34, '#f2b56b', 8) + R(18, 42, 64, 12, '#e39a4d', 5) + L('M26 54V92M74 54V92', 5.4) + SH(34, 20, 10, -10),
    hasami: () => P('M44 52L18 10C14 4 24 -2 30 6L56 46Z', '#cfd6ee', 3.6) + P('M56 52L82 10C86 4 76 -2 70 6L44 46Z', '#cfd6ee', 3.6) + C(34, 74, 14, '#ff8fc8') + C(66, 74, 14, '#ff8fc8') + C(34, 74, 6, '#fff', 3) + C(66, 74, 6, '#fff', 3),
    jisho: () => R(16, 8, 68, 84, '#8a5a3c', 6) + R(24, 8, 60, 84, '#ffd2a1', 4, 3.6) + R(28, 22, 44, 18, '#ffe14d', 3, 3.4) + L('M32 54h36M32 64h36M32 74h24', 3.2, '#8a5a3c') + SH(30, 18, 8, -10),
    keshigomu: () => R(14, 34, 72, 34, '#fff', 8) + R(14, 34, 36, 34, '#4aa8ff', 8) + L('M24 44h14', 3, '#fff') + SH(60, 44, 10, 0),
    terebi: () => R(8, 18, 84, 60, '#ffb3dd', 10) + R(16, 26, 56, 44, '#c6ecff', 6, 3.6) + C(82, 40, 4, '#ffe14d', 3) + C(82, 56, 4, '#9ad76b', 3) + L('M36 18L28 6M64 18L72 6', 3.6) + L('M20 78v8M80 78v8', 5) + SH(24, 38, 12, -10),
    pasokon: () => R(16, 14, 68, 46, '#cfd6ee', 7) + R(23, 21, 54, 32, '#bfe6ff', 3, 3.4) + P('M6 64H94L88 80H12Z', '#a79bff') + L('M30 70h40', 3, '#fff') + face(50, 38, .55),
    denwa: () => P('M14 32C14 20 30 14 50 14C70 14 86 20 86 32C86 38 80 38 76 36L68 30H32L24 36C20 38 14 38 14 32Z', '#ff5a6e') + R(14, 48, 72, 38, '#ff8a96', 10) + C(50, 66, 14, '#fff') + C(50, 66, 5, '#ffd2d8', 2.6) + SH(24, 56, 9, -20),
    kamera: () => R(8, 30, 84, 54, '#cfd6ee', 10) + R(26, 20, 22, 12, '#ff8fc8', 3) + C(50, 58, 20, '#4b4672') + C(50, 58, 12, '#6a7dff', 3.4) + C(46, 54, 3.4, '#fff', 0) + C(80, 42, 4, '#ffe14d', 3) + SH(16, 44, 9, -20),
    kutsu: () => P('M14 22H44V44L72 52C90 56 92 72 92 80H12C10 52 14 36 14 22Z', '#fff') + P('M12 80H92V90H12Z', '#ff8fc8', 4) + L('M22 52h20M24 62h24', 3.4, '#ff8fc8') + SH(20, 30, 10, 20),
    kagi: () => C(26, 38, 20, '#ffd23f') + C(26, 38, 8, '#fffbe6', 3) + P('M44 40H92V54H82V64H72V54H60V64H50V54H44Z', '#ffd23f', 3.8) + SH(14, 28, 9, -30),
    tegami: () => R(8, 22, 84, 58, '#fff', 8) + L('M10 28L50 58L90 28', 4) + P('M44 62q6 6 12 0q6 -8 0 -12q-6 4 -12 12', '#ff5a8e', 2.6) + SH(18, 34, 8, 20),
    purezento: () => R(14, 40, 72, 48, '#ff8fc8', 8) + R(8, 30, 84, 18, '#ffb3dd', 6) + R(44, 30, 12, 58, '#ffe14d', 0, 3.6) + P('M50 28C36 4 22 18 36 28Z', '#ffe14d', 3.6) + P('M50 28C64 4 78 18 64 28Z', '#ffe14d', 3.6) + SH(22, 58, 9, -10)
  };
  /* từ có hình: đọc theo kana của thẻ */
  const MAP = {
    'おにぎり': 'onigiri', 'パン': 'pan', 'たまご': 'tamago', 'さかな': 'sakana', 'にく': 'niku', 'やさい': 'yasai', 'みず': 'mizu', 'おちゃ': 'ocha', 'コーヒー': 'coffee', 'くだもの': 'kudamono',
    'バス': 'basu', 'かさ': 'kasa', 'とけい': 'tokei', 'じてんしゃ': 'jitensha', 'タクシー': 'taxi', 'でんしゃ': 'densha', 'さくら': 'sakura', 'ほん': 'hon', 'ノート': 'noto', 'えんぴつ': 'enpitsu',
    'かばん': 'kaban', 'つくえ': 'tsukue', 'いす': 'isu', 'はさみ': 'hasami', 'じしょ': 'jisho', 'けしゴム': 'keshigomu', 'テレビ': 'terebi', 'パソコン': 'pasokon', 'でんわ': 'denwa', 'カメラ': 'kamera',
    'くつ': 'kutsu', 'かぎ': 'kagi', 'てがみ': 'tegami', 'プレゼント': 'purezento'
  };
  const keyOf = kana => MAP[kana] || null;
  const item = (key, size = 84, cls = '') => `<svg class="wa-item ${cls}" viewBox="0 0 100 100" width="${size}" height="${size}">${(I[key] || I.purezento)()}</svg>`;

  /* "linh hồn chữ": giọt chữ có mặt, dành cho từ không có hình (động từ, tính từ…) */
  const HUES = { noun: ['#ffd2ec', '#ff8fc8'], verb: ['#c6ecff', '#4aa8ff'], adjective: ['#fff2a8', '#ffc933'], adverb: ['#d9f7c4', '#8fd16a'], other: ['#e5dcff', '#b48cff'] };
  const spirit = (label, pos = 'other', size = 84) => {
    const h = HUES[pos] || HUES.other, fs = label.length > 5 ? 15 : label.length > 3 ? 18 : 22;
    return `<svg class="wa-item wa-spirit" viewBox="0 0 100 100" width="${size}" height="${size}">
      <path d="M50 10C74 10 90 28 88 54C88 74 80 84 70 86C66 92 58 88 50 88C42 88 34 92 30 86C20 84 12 74 12 54C10 28 26 10 50 10Z" fill="${h[0]}" ${st(4)}/>
      <path d="M24 34q6 -14 20 -16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>
      <ellipse cx="30" cy="64" rx="5" ry="3" fill="${h[1]}" opacity=".7"/><ellipse cx="70" cy="64" rx="5" ry="3" fill="${h[1]}" opacity=".7"/>
      <text x="50" y="${50 + fs * .12}" text-anchor="middle" font-family="'Hachi Maru Pop','Baloo 2',sans-serif" font-size="${fs}" font-weight="700" fill="${K}">${label.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>
      <path d="M42 68q8 7 16 0" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/></svg>`;
  };

  /* ---------------- BỐI CẢNH 640×400 ---------------- */
  const cloud = (x, y, s = 1, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 24C-8 24 -10 8 4 8C6 -6 26 -8 32 4C44 -4 62 4 58 18C68 18 68 34 56 34H8C-2 34 -4 26 0 24Z" fill="${c}" ${st(3)}/></g>`;
  const T = {};
  /* đêm mưa, trạm xe buýt */
  T.rain = () => ({
    svg: `<defs><linearGradient id="gr1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1a5c"/><stop offset=".55" stop-color="#4a4bd8"/><stop offset="1" stop-color="#8a9cff"/></linearGradient>
      <radialGradient id="lg1"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>
      <rect width="640" height="400" fill="url(#gr1)"/>
      ${[[60, 40], [150, 90], [240, 30], [330, 70], [420, 36], [520, 80], [590, 30], [110, 140], [480, 150]].map(([x, y], i) => `<path d="M${x} ${y - 5}v10M${x - 5} ${y}h10" stroke="#fff" stroke-width="2.4" stroke-linecap="round" class="wa-tw" style="animation-delay:${i * .4}s"/>`).join('')}
      <circle cx="540" cy="70" r="30" fill="#fff6c2" ${st(4)}/><circle cx="552" cy="62" r="26" fill="#4a4bd8" opacity=".0"/>
      <path d="M0 250C60 230 100 246 160 236C240 222 300 244 380 232C460 220 540 244 640 230V300H0Z" fill="#6a7dff" ${st(4)}/>
      <path d="M0 270C80 256 150 270 230 262C330 252 420 272 520 262C570 258 610 264 640 262V300H0Z" fill="#8a9cff" opacity=".8"/>
      <rect x="0" y="296" width="640" height="14" fill="#ff6fae" ${st(4)}/><rect x="0" y="310" width="640" height="90" fill="#ffc6f0"/>
      <path d="M0 310H640" ${st(4)}/>
      ${[[120, 360, 46], [330, 372, 60], [520, 350, 40], [40, 388, 30]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w / 5}" fill="#bfe6ff" ${st(3)}/><path d="M${x - w / 2} ${y - 2}h${w / 3}M${x} ${y + 2}h${w / 3}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join('')}
      <rect x="78" y="116" width="10" height="186" fill="#ff6fae" ${st(4)}/><ellipse cx="83" cy="106" rx="26" ry="28" fill="#fff" ${st(4)}/><path d="M57 98a26 18 0 0 1 52 0z" fill="#ff6fae" ${st(3.6)}/><path d="M57 114a26 18 0 0 0 52 0z" fill="#ff6fae" ${st(3.6)}/><rect x="70" y="100" width="26" height="14" rx="4" fill="#9fdcff" ${st(3)}/>
      <rect x="66" y="150" width="36" height="46" fill="#fff" ${st(3.6)}/><path d="M72 160h24M72 170h24M72 180h16" stroke="${K}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="83" cy="302" rx="30" ry="7" fill="#ffb3dd" ${st(3.6)}/>
      <circle cx="300" cy="150" r="90" fill="url(#lg1)"/><rect x="296" y="130" width="8" height="170" fill="#3b3a78" ${st(4)}/><path d="M276 134a24 18 0 0 1 48 0z" fill="#ffe9a8" ${st(4)}/>`,
    items: [[170, 318], [250, 330], [350, 322], [430, 336], [520, 322], [220, 380], [410, 384], [570, 378]], spirits: [[120, 60], [220, 100], [330, 50], [430, 100], [530, 150], [180, 190], [470, 200]],
    me: [74, 372], npc: ['tomato', 596, 372], rain: 'rain', mood: 'night'
  });
  /* lớp học */
  T.school = () => ({
    svg: `<rect width="640" height="400" fill="#fff0d8"/><rect y="0" width="640" height="250" fill="#ffe3c2"/>${[...Array(16)].map((_, i) => `<rect x="${i * 40 + 8}" y="0" width="14" height="250" fill="#fff6e8" opacity=".7"/>`).join('')}
      <rect y="250" width="640" height="150" fill="#f2b56b"/><path d="M0 250H640" ${st(4)}/>${[...Array(5)].map((_, i) => `<path d="M0 ${278 + i * 28}H640" stroke="#c98a4b" stroke-width="2.4" opacity=".6"/>`).join('')}
      <rect x="28" y="30" width="330" height="170" rx="10" fill="#c98a4b" ${st(5)}/><rect x="42" y="44" width="302" height="142" fill="#2f9e6b" ${st(3.6)}/>
      <text x="66" y="104" font-family="'Hachi Maru Pop','Baloo 2'" font-size="40" fill="#fff" opacity=".92">あいうえお</text><text x="66" y="156" font-family="'Hachi Maru Pop','Baloo 2'" font-size="22" fill="#fff" opacity=".85">これは ほんです。</text>
      <rect x="280" y="196" width="46" height="8" rx="3" fill="#fff" ${st(3)}/><rect x="330" y="198" width="24" height="6" rx="3" fill="#ff8fc8" ${st(3)}/>
      <rect x="402" y="40" width="200" height="124" rx="8" fill="#fff" ${st(5)}/><rect x="414" y="52" width="82" height="100" fill="#1d1a5c" ${st(3.6)}/><rect x="508" y="52" width="82" height="100" fill="#1d1a5c" ${st(3.6)}/><circle cx="552" cy="86" r="16" fill="#ffd23f" ${st(3)}/><path d="M424 76v8M420 80h8M470 112v8M466 116h8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M392 36q10 60 -4 136" fill="none"/><rect x="396" y="226" width="226" height="10" rx="3" fill="#e39a4d" ${st(4)}/><path d="M412 236v26M606 236v26" ${st(4)}/>`,
    items: [[430, 224], [478, 224], [526, 224], [574, 224], [170, 340], [260, 340], [350, 346], [440, 350]], spirits: [[100, 232], [200, 232], [330, 236], [390, 90], [150, 12], [520, 190], [610, 330]],
    me: [74, 372], npc: ['prof', 560, 372], mood: 'day'
  });
  /* cửa hàng tiện lợi */
  T.shop = () => ({
    svg: `<rect width="640" height="400" fill="#fff3e6"/><rect width="640" height="56" fill="#ff6fae" ${st(4)}/>${[...Array(16)].map((_, i) => `<path d="M${i * 40} 56a20 18 0 0 0 40 0z" fill="${i % 2 ? '#fff' : '#ffe14d'}" ${st(3.6)}/>`).join('')}
      <text x="320" y="38" text-anchor="middle" font-family="'Hachi Maru Pop','Baloo 2'" font-size="30" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke">コンビニ</text>
      <rect y="300" width="640" height="100" fill="#ffe0f0"/>${[...Array(20)].map((_, i) => [...Array(3)].map((__, j) => ((i + j) % 2 ? `<rect x="${i * 32}" y="${300 + j * 34}" width="32" height="34" fill="#fff"/>` : '')).join('')).join('')}<path d="M0 300H640" ${st(4)}/>
      <rect x="20" y="90" width="190" height="206" rx="12" fill="#6fc4ff" ${st(5)}/><rect x="32" y="102" width="166" height="182" rx="6" fill="#dff4ff" ${st(3.6)}/><path d="M32 162H198M32 222H198" ${st(4)}/><path d="M44 112v36M44 172v12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <rect x="240" y="100" width="250" height="196" rx="8" fill="#ffd2ec" ${st(5)}/><path d="M240 170H490M240 236H490" stroke="${K}" stroke-width="5"/><rect x="236" y="170" width="258" height="8" fill="#c98a4b" ${st(3.6)}/><rect x="236" y="236" width="258" height="8" fill="#c98a4b" ${st(3.6)}/><rect x="236" y="296" width="258" height="8" fill="#c98a4b" ${st(3.6)}/>
      <rect x="510" y="100" width="110" height="64" rx="8" fill="#ffe14d" ${st(4)}/><text x="565" y="128" text-anchor="middle" font-family="'Hachi Maru Pop'" font-size="20" fill="${K}">おでん</text><text x="565" y="152" text-anchor="middle" font-family="'Hachi Maru Pop'" font-size="16" fill="${K}">あったか</text>`,
    items: [[58, 160], [110, 160], [162, 160], [280, 168], [350, 168], [420, 168], [280, 234], [350, 234], [420, 234], [150, 224]], spirits: [[290, 88], [440, 90], [200, 330], [330, 340], [430, 330], [520, 200]],
    me: [90, 376], npc: ['note', 570, 376], mood: 'day'
  });
  /* ga tàu */
  T.station = () => ({
    svg: `<defs><linearGradient id="gr2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb199"/><stop offset=".6" stop-color="#ffd9a8"/><stop offset="1" stop-color="#fff0c8"/></linearGradient></defs><rect width="640" height="400" fill="url(#gr2)"/>
      <circle cx="120" cy="120" r="46" fill="#fff6c2" ${st(4)}/>${cloud(300, 60, 1.4)}${cloud(500, 110, 1)}
      <path d="M0 220L60 150L110 200L190 130L260 210L330 150L420 220L500 140L580 210L640 170V250H0Z" fill="#ffc6a8" ${st(4)}/><path d="M0 250H640V400H0Z" fill="#cfd6ee"/><path d="M0 250H640" ${st(4)}/>
      <rect y="300" width="640" height="14" fill="#ffe14d" ${st(4)}/><path d="M0 320H640V400H0Z" fill="#a79bff" opacity=".5"/>${[...Array(12)].map((_, i) => `<path d="M${i * 56} 330v30" stroke="${K}" stroke-width="5"/>`).join('')}<path d="M0 340H640M0 358H640" stroke="${K}" stroke-width="4"/>
      <rect x="60" y="64" width="140" height="44" rx="8" fill="#fff" ${st(4)}/><text x="130" y="95" text-anchor="middle" font-family="'Hachi Maru Pop'" font-size="24" fill="${K}">えき</text><path d="M130 108v140" ${st(5)}/>
      <rect x="440" y="70" width="170" height="26" rx="8" fill="#4aa8ff" ${st(4)}/><path d="M460 96v150M590 96v150" ${st(5)}/>`,
    items: [[160, 296], [250, 296], [340, 296], [430, 296], [520, 296], [210, 392], [380, 392], [560, 392]], spirits: [[240, 150], [340, 200], [430, 150], [540, 190], [150, 200], [60, 300], [600, 280]],
    me: [70, 372], npc: ['star', 590, 372], mood: 'day'
  });
  /* phòng của bạn */
  T.home = () => ({
    svg: `<rect width="640" height="400" fill="#ffd2ec"/>${[...Array(16)].map((_, i) => `<rect x="${i * 40}" y="0" width="20" height="260" fill="#fff0f8"/>`).join('')}
      <rect y="250" width="640" height="14" fill="#ff6fae" ${st(4)}/><rect y="264" width="640" height="136" fill="#f2b56b"/>${[...Array(4)].map((_, i) => `<path d="M0 ${290 + i * 30}H640" stroke="#c98a4b" stroke-width="2.4" opacity=".6"/>`).join('')}
      <ellipse cx="320" cy="350" rx="190" ry="34" fill="#ff8fc8" ${st(4)}/><ellipse cx="320" cy="350" rx="150" ry="26" fill="#ffd2ec"/><ellipse cx="320" cy="350" rx="100" ry="16" fill="#fff"/>
      <rect x="40" y="40" width="170" height="130" rx="10" fill="#fff" ${st(5)}/><rect x="52" y="52" width="146" height="106" fill="#1d1a5c" ${st(3.6)}/><path d="M125 52V158M52 105H198" ${st(4)}/><path d="M24 30q16 70 -4 150h26q-14 -70 6 -150z" fill="#ff6fae" ${st(4)}/><path d="M226 30q-16 70 4 150h-26q14 -70 -6 -150z" fill="#ff6fae" ${st(4)}/>
      <rect x="260" y="130" width="250" height="10" rx="3" fill="#e39a4d" ${st(4)}/><path d="M280 140v14M490 140v14" ${st(4)}/><rect x="40" y="206" width="170" height="60" rx="6" fill="#e39a4d" ${st(4)}/><path d="M125 206v60" ${st(4)}/>
      <rect x="470" y="236" width="150" height="14" rx="5" fill="#f2b56b" ${st(4)}/><path d="M486 250v70M604 250v70" ${st(5)}/>`,
    items: [[110, 206], [300, 128], [350, 128], [400, 128], [450, 128], [520, 232], [590, 232], [170, 372]], spirits: [[260, 60], [360, 70], [470, 60], [570, 130], [250, 210], [430, 200], [60, 330]],
    me: [250, 360], npc: ['mascot', 430, 366], rain: 'rain-in', mood: 'night'
  });
  /* phố hoa anh đào */
  T.sakura = () => ({
    svg: `<defs><linearGradient id="gr3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdcff"/><stop offset="1" stop-color="#fff3f8"/></linearGradient></defs><rect width="640" height="400" fill="url(#gr3)"/>${cloud(80, 50, 1.3)}${cloud(420, 36, 1.7)}${cloud(300, 120, 1)}
      <path d="M0 200C80 170 150 196 230 180C320 160 420 196 520 178C570 170 610 180 640 176V260H0Z" fill="#bff0a8" ${st(4)}/>
      <g>${[[90, 210, 1.3], [520, 214, 1.5], [330, 200, 1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="0" width="16" height="60" fill="#b07a4f" ${st(4)}/><ellipse cx="0" cy="-10" rx="64" ry="44" fill="#ffc2e1" ${st(4)}/><ellipse cx="-34" cy="-2" rx="22" ry="18" fill="#ff9ec8" ${st(3)}/><ellipse cx="30" cy="-26" rx="20" ry="16" fill="#ff9ec8" ${st(3)}/></g>`).join('')}</g>
      <rect y="260" width="640" height="140" fill="#ffe9c2"/><path d="M0 260H640" ${st(4)}/><path d="M0 330C160 300 480 300 640 330V400H0Z" fill="#fff3d6" ${st(4)}/><path d="M60 330q10 -6 20 0M300 356q10 -6 20 0M520 340q10 -6 20 0" stroke="#e39a4d" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    items: [[150, 300], [230, 310], [420, 306], [500, 300], [180, 380], [300, 384], [420, 384], [560, 380]], spirits: [[200, 70], [320, 150], [440, 70], [560, 130], [120, 150], [250, 230], [380, 230]],
    me: [74, 366], npc: ['note', 590, 366], rain: 'petal', mood: 'day'
  });
  const THEMES = ['rain', 'school', 'shop', 'station', 'home', 'sakura'];
  const LESSON_THEME = { 0: 'school', 1: 'rain', 2: 'school', 3: 'shop', 4: 'station', 5: 'station', 6: 'shop', 7: 'home', 8: 'sakura' };
  const themeOf = n => LESSON_THEME[n] || THEMES[n % THEMES.length];
  const theme = name => T[name]();
  const GLYPH = { rain: 'kasa', school: 'hon', shop: 'onigiri', station: 'densha', home: 'terebi', sakura: 'sakura' };

  return { item, spirit, theme, themeOf, keyOf, I, MAP, GLYPH, THEMES };
})();
