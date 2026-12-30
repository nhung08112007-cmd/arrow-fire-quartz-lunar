/* =========================================================
   PHONG BÌ — mỗi loại thư một phong bì, một con tem (trang Thùng thư)
   Envelope.svg(kind, state) state: 'new' còn dán · 'read' đã mở · 'locked' niêm sáp
   Envelope.stamp(kind)      con tem nhỏ của loại thư
   ========================================================= */
const Envelope = (() => {
  const { p, f, c, at, each, stars, blossom } = Covers.draw;
  const heart = (x, y, k, col, w = 2.4) => at(x, y, `<path d="M0 12 Q-18 0 -13 -10 Q-6 -16 0 -6 Q6 -16 13 -10 Q18 0 0 12Z" fill="${col}" stroke="#2a2346" stroke-width="${w}" stroke-linejoin="round"/>`, k);
  /* c: màu bì · l: màu lót trong nắp · lot: hoạ tiết lót · deco: hình trên thân bì · tem: [nền, tranh 60×74] */
  const KIND = {
    'gop-y': { c: '#ffc9da', l: '#ff9fc0', lot: () => each([[110, 34], [150, 22], [190, 34], [130, 50], [170, 50], [80, 50], [220, 50]], ([x, y]) => heart(x, y, .42, '#fff', 0)), deco: () => '', tem: ['#ffe3ec', () => heart(30, 42, 1.25, '#f4646c')] },
    'tuong-lai': { c: '#6a72c9', l: '#3f4687', dark: 1, lot: () => stars([[110, 40, 2], [150, 20, 2.4], [186, 36, 2], [134, 54, 1.6], [170, 56, 1.8], [80, 54, 1.8], [222, 54, 1.8]]), deco: () => stars([[34, 128, 1.8], [62, 150, 1.4], [254, 116, 2], [274, 146, 1.4], [28, 176, 1.4]]), tem: ['#dfe2ff', () => p('M16 22 H44 M16 58 H44', 'none', 4) + p('M19 24 Q19 36 28 40 Q19 44 19 56 H41 Q41 44 32 40 Q41 36 41 24Z', '#fff', 2.2) + f('M23 31 H37 Q35 36 30 39 Q25 36 23 31Z M22 54 Q24 47 30 45 Q36 47 38 54Z', '#ffc94d')] },
    'nhat-ky': { c: '#ffe9b5', l: '#ffc877', lot: () => each([28, 38, 48, 58], y => `<path d="M60 ${y} H240" stroke="#fff" stroke-width="2.4" opacity=".7"/>`), deco: () => '', tem: ['#fff6de', () => p('M15 20 H42 Q46 20 46 24 V56 Q46 60 42 60 H15Z', '#ff9f80', 2.2) + p('M21 20 V60', 'none', 2) + p('M27 29 H40 V37 H27Z', '#fff', 1.8) + p('M34 60 V68 L37 65 L40 68 V60', '#f4646c', 1.8)] },
    'gui-ai': { c: '#fffaf0', l: '#a9d4ff', air: 1, lot: () => each([[96, 46], [150, 30], [204, 46]], ([x, y]) => p(`M${x - 13} ${y} L${x + 13} ${y - 9} L${x + 2} ${y + 9} L${x - 2} ${y + 2}Z`, '#fff', 1.6)), deco: () => '', tem: ['#d6ecff', () => at(30, 42, p('M-18 2 L20 -16 L6 16 L-2 6Z', '#fff', 2.2) + p('M20 -16 L-2 6 L-4 16 L1 9', 'none', 2)) + p('M8 62 q8 -8 14 -2', 'none', 1.8)] },
    'pet': { c: '#c6ecc0', l: '#8fd6a0', lot: () => each([[104, 44], [150, 26], [196, 44], [150, 54]], ([x, y]) => c(x, y + 3, 4.6, '#fff', 0) + c(x - 6, y - 4, 2.3, '#fff', 0) + c(x, y - 6, 2.3, '#fff', 0) + c(x + 6, y - 4, 2.3, '#fff', 0)), deco: () => '', tem: ['#fff3c4', () => `<g transform="translate(6 18) scale(.48)">${TAMA.mascot({ mood: 'joy' })}</g>`] }
  };
  const get = k => KIND[k] || KIND['gop-y'];
  const seal = {
    new: k => ({ 'gop-y': heart(150, 128, 1.25, '#f4646c'), 'nhat-ky': c(150, 127, 12, '#ff9f80', 2.4) + c(150, 127, 4, '#fff', 1.8) + p('M150 139 q-10 10 -4 20', 'none', 2), 'gui-ai': c(150, 127, 13, '#f4646c', 2.4) + p('M143 127 l5 5 l9 -10', 'none', 2.6), pet: c(150, 127, 14, '#ffe26b', 2.4) + p('M144 124 v2 M156 124 v2 M146 131 q4 4 8 0', 'none', 2.2) }[k] || heart(150, 128, 1.25, '#f4646c')),
    locked: () => p('M150 108 L166 111 L172 125 L168 141 L154 148 L138 145 L129 133 L131 117Z', '#d8394f', 2.6) + c(150, 128, 13, '#ef5d6f', 1.8) + p('M145 126 V122 Q145 117 150 117 Q155 117 155 122 V126', 'none', 2.4) + p('M142 126 H158 V137 H142Z', '#ffe26b', 2)
  };
  const svg = (kind, state) => {
    const k = get(kind), body = p('M10 62 Q10 58 14 58 H286 Q290 58 290 62 V214 Q290 220 284 220 H16 Q10 220 10 214Z', k.c, 2.8);
    const air = k.air ? `<path d="M15 214.5 H285 V63 M15 214.5 V63" fill="none" stroke="#f4646c" stroke-width="7"/><path d="M15 214.5 H285 V63 M15 214.5 V63" fill="none" stroke="#fffaf0" stroke-width="7" stroke-dasharray="12 24" stroke-dashoffset="12"/><path d="M15 214.5 H285 V63 M15 214.5 V63" fill="none" stroke="#5a8fe0" stroke-width="7" stroke-dasharray="12 24" stroke-dashoffset="-6"/>${p('M10 62 V214 Q10 220 16 220 H284 Q290 220 290 214 V62', 'none', 2.8)}` : '';
    const paper = p('M38 62 V22 Q38 17 43 17 H257 Q262 17 262 22 V120 H38Z', '#fffdf6', 2.4) + p('M58 36 H196 M58 50 H232 M58 64 H214', 'none', 2);
    const inner = state === 'read'
      ? p('M10 62 L142 6 Q150 2 158 6 L290 62Z', k.l, 2.8) + k.lot() + paper + p('M10 60 L142 124 Q150 128 158 124 L290 60 V214 Q290 220 284 220 H16 Q10 220 10 214Z', k.c, 2.8) + air + k.deco()
      : body + air + k.deco() + p('M11 60 H289 L161 107 Q150 113 139 107Z', k.c, 2.8) + `<g transform="translate(0 -24)">${state === 'locked' ? seal.locked() : seal.new(kind)}</g>`;
    return `<svg class="env-svg" viewBox="0 0 300 226" aria-hidden="true"><g filter="url(#cz-l)">${inner}</g></svg>`;
  };
  const EDGE = (() => { let d = 'M2 2'; const run = (n, len, ax, ay) => { const w = len / n; for (let i = 0; i < n; i++) d += `l${ax * (w / 2 - 2.2)} ${ay * (w / 2 - 2.2)}a2.2 2.2 0 0 0 ${ax * 4.4} ${ay * 4.4}l${ax * (w / 2 - 2.2)} ${ay * (w / 2 - 2.2)}`; }; run(7, 56, 1, 0); run(9, 72, 0, 1); run(7, 56, -1, 0); run(9, 72, 0, -1); return d + 'z'; })();
  const stamp = kind => { const [bg, art] = get(kind).tem; return `<svg class="env-tem" viewBox="0 0 60 76" aria-hidden="true"><path d="${EDGE}" fill="#fffdf6" stroke="#2a2346" stroke-width="1.5"/><rect x="7" y="7" width="46" height="62" fill="${bg}" stroke="#2a2346" stroke-width="1.5"/><g filter="url(#cz-m)">${art()}</g></svg>`; };
  /* đồ trên mặt bàn viết: ống bút, lọ mực, cục tẩy */
  const desk = () => `<svg viewBox="0 0 250 130" aria-hidden="true"><g filter="url(#cz-l)">${f('M14 122 H238 L230 128 H22Z', '#a9713f', .35)
    + at(44, 60, p('M-5 26 V-34 L0 -48 L5 -34 V26Z', '#ffd23f', 2.4) + p('M-5 -34 L0 -48 L5 -34 Q0 -30 -5 -34Z', '#fff3dc', 2) + p('M-1.5 -44 L0 -48 L1.5 -44Z', '#2a2346', 1.6), 1, -13)
    + at(62, 60, p('M-4.5 26 V-38 Q0 -44 4.5 -38 V26Z', '#ff8fc8', 2.4) + p('M-4 -24 H4', 'none', 2), 1, 3) + at(78, 62, p('M-5 26 V-26 L0 -40 L5 -26 V26Z', '#8fd3ff', 2.4) + p('M-5 -26 L0 -40 L5 -26 Q0 -22 -5 -26Z', '#fff3dc', 2), 1, 15)
    + p('M34 72 H88 L84 122 H38Z', '#b48cff', 2.8) + p('M35 84 H87', 'none', 2) + at(61, 103, p('M0 9 Q-13 0 -9 -7 Q-4 -11 0 -4 Q4 -11 9 -7 Q13 0 0 9Z', '#fff', 1.8))
    + p('M118 122 Q110 122 110 112 V100 Q110 90 120 88 V80 H148 V88 Q158 90 158 100 V112 Q158 122 150 122Z', '#e6f4ff', 2.8) + f('M113 102 H155 V113 Q155 119 149 119 H119 Q113 119 113 113Z', '#5a6fc0') + p('M115 70 H153 V81 H115Z', '#5a6fc0', 2.6)
    + p('M178 122 L186 98 H232 L226 122Z', '#ffb3d3', 2.6) + p('M196 122 L203 98 H232 L226 122Z', '#fffdf6', 2.4)}</g></svg>`;
  return { svg, desk, stamp, color: k => get(k).c, dark: k => !!get(k).dark };
})();
