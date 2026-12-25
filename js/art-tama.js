/* =========================================================
   NHÂN VẬT — vẽ mềm theo kiểu Toasty: viền sáp mảnh,
   màu kẹo loang nhẹ, mặt bè, mắt chấm cách xa, má ửng.
   Toàn bộ là nhân vật gốc của app (không dùng nhân vật có bản quyền).
   Mỗi hàm trả về nội dung SVG cho viewBox 0 0 100 100, chân ở y ≈ 95.
   Màu cứ viết màu gốc: Cozy.soft() tự loang nhẹ khi xuất hình.
   ========================================================= */
const TAMA = (() => {
  const K = '#2a2346', W = 1.9;
  const st = (w = W) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const p = (d, f = 'none', w = W, x = '') => `<path d="${d}" fill="${f}" ${st(w)} ${x}/>`;
  const el = (x, y, a, b, f, w = W, x2 = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${w ? st(w) : ''} ${x2}/>`;
  const shadow = (rx = 24) => `<ellipse cx="50" cy="95" rx="${rx}" ry="3" fill="${K}" opacity=".13"/>`;
  const blush = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${6 * s}" ry="${3.6 * s}" fill="url(#cz-blush)"/>`;
  function eyes(L, R, y, mood, s) {
    const dot = x => `<ellipse cx="${x}" cy="${y}" rx="${2.1 * s}" ry="${2.4 * s}" fill="${K}"/>`;
    const arc = (x, up) => p(`M${x - 3.6 * s} ${y + up * 1.2 * s} q${3.6 * s} ${-4.6 * up * s} ${7.2 * s} 0`, 'none', 1.9 * s);
    const star = x => `<path d="M${x} ${y - 4.6 * s} q${.8 * s} ${3.8 * s} ${4.4 * s} ${4.6 * s} q${-3.6 * s} ${.8 * s} ${-4.4 * s} ${4.6 * s} q${-.8 * s} ${-3.8 * s} ${-4.4 * s} ${-4.6 * s} q${3.6 * s} ${-.8 * s} ${4.4 * s} ${-4.6 * s}z" fill="${K}"/>`;
    switch (mood) {
      case 'joy': return arc(L, 1) + arc(R, 1);
      case 'sleep': return arc(L, -1) + arc(R, -1);
      case 'wink': return dot(L) + arc(R, 1);
      case 'star': return star(L) + star(R);
      case 'sad': return dot(L) + dot(R) + p(`M${L - 3.5 * s} ${y - 5.5 * s} l${5 * s} ${-2 * s} M${R + 3.5 * s} ${y - 5.5 * s} l${-5 * s} ${-2 * s}`, 'none', 1.5 * s);
      default: return dot(L) + dot(R);
    }
  }
  function mouth(x, y, mood, s) {
    switch (mood) {
      case 'sleep': return el(x, y + 1.5 * s, 1.6 * s, 1.3 * s, K, 0) + `<text x="${x + 22 * s}" y="${y - 14 * s}" font-size="${10 * s}" font-family="Patrick Hand,Baloo 2,sans-serif" fill="${K}">z</text>`;
      case 'sad': return p(`M${x - 3 * s} ${y + 3 * s} q${3 * s} ${-3.6 * s} ${6 * s} 0`, 'none', 1.7 * s);
      case 'wow': return el(x, y + 2 * s, 2.4 * s, 3 * s, '#e0567f', 1.5 * s);
      default: return p(`M${x - 5 * s} ${y} q${.4 * s} ${3.8 * s} ${3 * s} ${3.6 * s} q${2 * s} ${-.2 * s} ${2 * s} ${-3 * s} q0 ${2.8 * s} ${2 * s} ${3 * s} q${2.6 * s} ${.2 * s} ${3 * s} ${-3.6 * s}`, 'none', 1.7 * s);
    }
  }
  /* gap: nửa khoảng cách hai mắt. Mắt xa, miệng nhỏ thì trông mềm */
  const face = (x, y, mood = 'happy', s = 1, gap = 14) =>
    blush(x - (gap + 8) * s, y + 6 * s, s) + blush(x + (gap + 8) * s, y + 6 * s, s) + eyes(x - gap * s, x + gap * s, y, mood, s) + mouth(x, y + 4.5 * s, mood, s);
  const feet = (c, y = 91, gap = 11) => el(50 - gap, y, 7, 4.4, c) + el(50 + gap, y, 7, 4.4, c);
  const hands = (c, y = 74, x = 22) => el(x, y, 5.4, 4.8, c, W, `transform="rotate(-24 ${x} ${y})"`) + el(100 - x, y, 5.4, 4.8, c, W, `transform="rotate(24 ${100 - x} ${y})"`);
  const leaf = (x, y, r, c = '#8fd16a', s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p('M0 0 C-8 -5 -8 -15 0 -20 C8 -15 8 -5 0 0Z', c)}${p('M0 -3 V-14', 'none', 1.1)}</g>`;

  return {
    /* Mực-tchi: linh vật — bánh bao kem đội mũ giọt mực, ôm bút lông */
    mascot(o) {
      const c = o.color || '#fff0bd', h = o.hat || '#8b7cf5';   // bare: bỏ mũ · free: tay không cầm bút · coat: màu áo
      return `${shadow(26)}${feet(c, 91, 12)}
      ${p('M27 92 C22 74 34 64 50 64 C66 64 78 74 73 92 Q50 96 27 92Z', o.coat || h)}
      <path d="M36 80 q14 7 28 0" fill="none" stroke="#fffdf8" stroke-width="2" stroke-dasharray="1 4.5" stroke-linecap="round"/>
      ${p('M50 26 C78 24 91 38 90 53 C89 69 72 75 50 75 C28 75 11 69 10 53 C9 38 22 24 50 26Z', c)}
      ${o.bare ? '' : `${p('M49 3 C46 13 27 18 24 30 C23 38 36 39 50 39 C64 39 77 38 76 30 C73 18 56 15 55 4 Q52 1 49 3Z', h)}
      <path d="M36 27 q3 -6 9 -9" fill="none" stroke="#fffdf8" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>`}
      ${face(50, 54, o.mood)}
      ${o.free ? '' : p('M76 88 L85 60', 'none', 3) + p('M83 61 C81 50 86 44 93 40 C95 49 93 57 88 63Z', '#ffd84d')}
      ${el(29, 81, 5.4, 4.6, c)}${el(77, 81, 5.4, 4.6, c)}`;
    },
    /* Nốt-tchi: mochi hồng, ăng-ten nốt nhạc */
    note(o) {
      const c = o.color || '#ff8fc8';
      return `${shadow(26)}${feet(c, 91, 13)}
      ${p('M52 34 C50 24 53 14 53 7 C60 8 68 11 68 20', 'none', 2.4)}${el(49, 32, 6.4, 4.6, '#2a2346', W, 'transform="rotate(-18 49 32)"')}
      ${p('M50 34 C76 32 91 50 90 68 C89 84 72 91 50 91 C28 91 11 84 10 68 C9 50 24 32 50 34Z', c)}
      ${hands(c, 78, 13)}${face(50, 62, o.mood)}`;
    },
    /* Trang-tchi: quyển sách bìa vải */
    booky(o) {
      const c = o.color || '#8fd16a';
      return `${shadow(28)}${feet('#ffcf4d', 91, 13)}${hands('#ffe9b0', 68, 11)}
      ${p('M22 18 C34 15 66 15 78 18 Q85 19 85 27 L86 80 Q86 88 78 89 C62 91 38 91 22 89 Q14 88 14 80 L15 27 Q15 19 22 18Z', c)}
      ${p('M25 25 C40 22 60 22 75 25 Q79 26 79 31 L79 77 Q79 82 75 83 C60 85 40 85 25 83 Q21 82 21 77 L21 31 Q21 26 25 25Z', '#fffdf8', 1.4)}
      ${p('M61 17 L61 37 L66.500 32 L72 37 L72 17', '#ff5a6e', 1.6)}
      ${face(50, 57, o.mood, .95, 13)}`;
    },
    /* Mây-tchi: mây sữa có vầng nắng */
    cloud(o) {
      const c = o.color || '#ffffff';
      return `<ellipse cx="50" cy="20" rx="15" ry="4.600" fill="none" stroke="#ffd23f" stroke-width="3"/>
      ${p('M22 84 C3 84 1 62 17 58 C14 40 34 31 44 41 C52 25 78 29 77 48 C97 46 101 78 80 84 Q50 88 22 84Z', c)}
      ${face(49, 63, o.mood, 1, 14)}`;
    },
    /* Cà-tchi: cà chua chín */
    tomato(o) {
      const c = o.color || '#ff6464';
      return `${shadow(25)}${feet('#ffe9b0', 91, 11)}
      ${p('M50 32 C72 22 91 38 90 60 C89 81 72 91 50 91 C28 91 11 81 10 60 C9 38 28 22 50 32Z', c)}
      ${p('M50 32 C44 36 36 38 30 35 C33 31 37 28 42 27 C37 24 34 20 34 17 C41 17 46 20 49 25 C51 19 56 15 63 15 C63 20 60 24 57 27 C63 27 67 30 70 34 C63 38 56 37 50 32Z', '#8fd16a')}
      ${p('M50 26 C50 19 52 14 57 11', 'none', 2.4)}
      <path d="M22 50 q3 -7 9 -10" fill="none" stroke="#fffdf8" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>
      ${hands(c, 76, 14)}${face(50, 60, o.mood)}`;
    },
    /* Bóng-tchi: con ma chăn bông */
    ghost(o) {
      const c = o.color || '#e9e4ff';
      return `${shadow(24)}${p('M14 88 C17 74 13 60 17 45 C21 25 36 15 50 15 C64 15 79 25 83 45 C87 60 83 74 86 88 C81 94 75 91 72 87 C68 94 60 94 57 88 C54 94 46 94 43 88 C40 94 32 94 28 87 C25 91 19 94 14 88Z', c)}
      ${hands(c, 66, 13)}${face(50, 49, o.mood || 'wow')}
      ${leaf(50, 17, -28, '#8fd16a', .55)}${leaf(51, 17, 34, '#8fd16a', .55)}`;
    },
    /* Bút-tchi: cây bút chì lùn */
    pencil(o) {
      const c = o.color || '#ffe14d';
      return `${shadow(16)}
      ${p('M26 30 C40 27 60 27 74 30 L73 68 C68 78 59 87 52 93 Q50 95 48 93 C41 87 32 78 27 68Z', c)}
      ${p('M27 68 C32 78 41 87 48 93 Q50 95 52 93 C59 87 68 78 73 68 Q66 73 60 68 Q50 74 41 68 Q34 73 27 68Z', '#FFEBD0')}
      <path d="M45 90 Q50 87 55 90 L52 93 Q50 95 48 93Z" fill="${K}"/>
      ${p('M27 21 C26 10 36 8 50 8 C64 8 74 10 73 21 L74 31 C60 28 40 28 26 31Z', '#ff9fce')}
      ${p('M27 22 C40 19 60 19 73 22', 'none', 1.5)}
      ${hands(c, 60, 23)}${face(50, 48, o.mood, .85, 13)}`;
    },
    /* Sao-tchi: bánh quy hình sao */
    star(o) {
      const c = o.color || '#ffe14d';
      return `${shadow(22)}
      ${p('M50 7 C57 7 59 25 65 30 C72 34 91 31 94 39 C96 47 79 55 77 63 C75 71 85 86 78 91 C71 96 59 83 50 83 C41 83 29 96 22 91 C15 86 25 71 23 63 C21 55 4 47 6 39 C9 31 28 34 35 30 C41 25 43 7 50 7Z', c)}
      ${face(50, 53, o.mood, .92, 13)}`;
    },
    /* Cá-tchi: cá vàng đuôi quạt */
    fish(o) {
      const c = o.color || '#5cb8ff';
      return `${p('M70 52 C78 38 88 32 95 34 C92 44 92 60 95 71 C87 73 77 66 70 54Z', '#ffd84d')}
      ${p('M36 28 C40 16 54 15 60 24 C58 28 56 31 55 34', c)}
      ${p('M42 25 C66 25 80 40 79 54 C78 70 62 80 42 80 C20 80 6 68 6 53 C6 37 20 25 42 25Z', c)}
      <path d="M62 44 q5 4 0 9 M68 50 q4 4 0 8" fill="none" stroke="#fffdf8" stroke-width="2.200" stroke-linecap="round" opacity=".8"/>
      ${face(37, 52, o.mood, .88, 13)}`;
    },
    /* Ếch Kính: thầy giáo — mặt ếch bè, kính tròn, khăn quàng */
    prof(o) {
      const c = o.color || '#93dc70', m = o.mood;
      return `${shadow(27)}${feet(c, 92, 13)}
      ${p('M26 93 C21 76 34 67 50 67 C66 67 79 76 74 93 Q50 97 26 93Z', '#ffffff')}
      ${el(28, 27, 13, 12.5, c)}${el(72, 27, 13, 12.5, c)}
      ${p('M50 26 C80 23 93 40 92 53 C90 70 72 76 50 76 C28 76 10 70 8 53 C7 40 20 23 50 26Z', c)}
      <path d="M18 28 C20 18 34 17 37 27 M63 27 C66 17 80 18 82 28" fill="none" stroke="#fffdf8" stroke-width="2" stroke-linecap="round" opacity=".55"/>
      ${blush(17, 60)}${blush(83, 60)}
      ${el(33, 48, 11.5, 11, '#fffdf8', 1.8, 'fill-opacity=".55"')}${el(67, 48, 11.5, 11, '#fffdf8', 1.8, 'fill-opacity=".55"')}${p('M44.500 47 Q50 43 55.500 47', 'none', 1.8)}
      ${eyes(34, 66, 48, m, 1.05)}
      ${m === 'sad' || m === 'wow' || m === 'sleep' ? mouth(50, 60, m, 1) : p('M41 61 Q50 69 59 61', 'none', 1.9)}
      ${p('M29 75 C40 80 60 80 71 75 C74 78 73 82 70 83 C58 87 42 87 30 83 C27 82 26 78 29 75Z', '#ff5a6e')}
      ${p('M60 84 L63 93 L70 92 L68 83', '#ff5a6e', 1.6)}
      ${el(25, 86, 5, 4.4, c)}${el(77, 86, 5, 4.4, c)}`;
    },
    /* Trứng: vỏ kem chấm phấn */
    egg(o) {
      const c = o.color || '#fffaf0';
      return `${shadow(22)}
      ${p('M50 7 C72 7 86 40 86 60 C86 81 70 93 50 93 C30 93 14 81 14 60 C14 40 28 7 50 7Z', c)}
      ${el(34, 35, 6, 5.4, '#ff9fce', 0)}${el(61, 24, 5, 4.6, '#7ec8ff', 0)}${el(72, 48, 6.400, 6, '#ffd84d', 0)}${el(26, 66, 5.200, 5, '#8fd16a', 0)}${el(68, 78, 5.600, 5, '#b9a2ff', 0)}${el(43, 84, 4, 3.600, '#ff6b6b', 0)}
      ${face(50, 59, o.mood || 'happy', .9, 12)}
      ${o.crack ? p('M16 50 l10 -6 l8 7 l10 -9 l8 7 l10 -7 l8 5 l13 -4', 'none', 2) : ''}`;
    }
  };
})();
