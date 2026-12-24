'use strict';
/* ===== Hình của Thị Trấn Thư Chậm: vẽ bằng lệnh, kiểu máy cầm tay 8-bit màu ===== */
const K = '#1c1f5e';   // màu viền
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const memo = {}, keep = (k, f) => memo[k] || (memo[k] = f());
const rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
/* Tranh: mỗi mảng là một hình SVG, cắt gọn theo điểm ảnh, tự có viền và bóng */
class Pix {
  constructor(w, h) { this.w = w; this.h = h; this.c = mk(w, h); this.x = this.c.getContext('2d', { willReadFrequently: true }); this.im = this.x.createImageData(w, h); this.t = mk(w, h).getContext('2d', { willReadFrequently: true }); }
  mask(p, [x0, y0, x1, y1]) { const t = this.t, q = this.q; t.setTransform(1, 0, 0, 1, 0, 0); t.clearRect(x0, y0, x1 - x0, y1 - y0); if (q) t.setTransform(q[0], 0, 0, q[0], q[1], q[2]); t.fillStyle = '#000'; t.fill(typeof p === 'string' ? new Path2D(p) : p); const d = t.getImageData(x0, y0, x1 - x0, y1 - y0).data, m = new Uint8Array((x1 - x0) * (y1 - y0)); for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > 120 ? 1 : 0; return m; }
  set(i, c) { const d = this.im.data; d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = 255; }
  /* sh: [màu, dx, dy] mảng tối; hi: [màu, dx, dy] mảng sáng; ol: viền; dt: [màu, y0, y1] chuyển sắc chấm ô; bb: hộp bao */
  f(col, p, { sh, hi, ol = K, dt, bb } = {}) {
    /* bb: hộp bao, để khỏi quét cả khung hình */
    if (!bb && typeof p === 'string') { const n = p.match(/-?[\d.]+(e-?\d+)?/g).map(Number), X = n.filter((_, i) => !(i % 2)), Y = n.filter((_, i) => i % 2); bb = [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; }
    const q = this.q || [1, 0, 0], B = bb ? [Math.max(0, Math.floor(bb[0] * q[0] + q[1]) - 2), Math.max(0, Math.floor(bb[1] * q[0] + q[2]) - 2), Math.min(this.w, Math.ceil(bb[2] * q[0] + q[1]) + 2), Math.min(this.h, Math.ceil(bb[3] * q[0] + q[2]) + 2)] : [0, 0, this.w, this.h], [x0, y0, x1, y1] = B, bw = x1 - x0; if (bw < 1 || y1 - y0 < 1) return this;
    const w = this.w, m = this.mask(p, B), a = rgb(col), at = (x, y) => x >= x0 && y >= y0 && x < x1 && y < y1 && m[(y - y0) * bw + x - x0], s = sh && rgb(sh[0]), g = hi && rgb(hi[0]), o = ol && rgb(ol), dc = dt && rgb(dt[0]);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = y * w + x; if (m[(y - y0) * bw + x - x0]) { let c = a; if (dt) { const v = (y - dt[1]) / (dt[2] - dt[1]) * 5 - .5, b = (x + y) % 2 ? .25 : (x % 2 ? .75 : 0); if (Math.floor(v / 5 * 4 + b) >= 2) c = dc; } if (s && !at(x + sh[1], y + sh[2])) c = s; else if (g && !at(x + hi[1], y + hi[2])) c = g; this.set(i, c); } else if (o && (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1))) this.set(i, o); }
    return this;
  }
  r(col, x, y, w, h, o = { ol: null }) { const p = new Path2D(); p.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); return this.f(col, p, { ...o, bb: [x - 1, y - 1, x + w + 1, y + h + 1] }); }
  e(col, x, y, rx, ry = rx, o = {}) { const p = new Path2D(); p.ellipse(x, y, rx, ry, 0, 0, 7); return this.f(col, p, { ...o, bb: [x - rx, y - ry, x + rx, y + ry] }); }
  /* ảnh chữ: mỗi ký tự một điểm */
  m(x, y, rows, pal) { rows.forEach((r, j) => [...r].forEach((ch, i) => { const c = pal[ch]; if (c && x + i >= 0 && x + i < this.w && y + j >= 0 && y + j < this.h) this.set((y + j) * this.w + x + i, rgb(c)); })); return this; }
  at(s, dx, dy) { this.q = s && [s, dx, dy]; return this; }
  line(col, pts, w = 1) { const q = this.q; if (q) { pts = pts.map(([a, b]) => [a * q[0] + q[1], b * q[0] + q[2]]); w = Math.max(1, Math.round(w * q[0])); } for (let k = 1; k < pts.length; k++) { const [a, b] = pts[k - 1], [c, d] = pts[k], n = Math.max(Math.abs(c - a), Math.abs(d - b), 1); for (let i = 0; i <= n; i++) { const X = Math.round(a + (c - a) * i / n), Y = Math.round(b + (d - b) * i / n); for (let p = 0; p < w; p++) for (let q = 0; q < w; q++) if (X + p >= 0 && X + p < this.w && Y + q >= 0 && Y + q < this.h) this.set((Y + q) * this.w + X + p, rgb(col)); } } return this; }
  end() { this.x.putImageData(this.im, 0, 0); return this.c; }
}

/* ---------- mắt, miệng dùng chung ---------- */
function eyes(p, xs, y, mood, col = K, o = {}) {
  xs.forEach((x, i) => {
    if (mood === 'blink') return p.line(col, [[x - 5, y + 2], [x + 5, y + 2]], 2);
    if (mood === 'happy') return p.line(col, [[x - 6, y + 3], [x - 3, y - 2], [x, y - 3], [x + 3, y - 2], [x + 6, y + 3]], 2);
    p.e(o.ball || col, x, y, 6, mood === 'shock' ? 9 : 8, { ol: o.ball ? K : null }); if (o.ball) p.e(K, x, y, 2.6, mood === 'shock' ? 3 : 6, { ol: null });
    p.r('#ffffff', x - 4, y - 6, 4, 4).r('#ffffff', x + 2, y + 2, 2, 2);
    if (mood === 'sad' || mood === 'worry') p.line(K, i ? [[x + 8, y - 9], [x - 3, y - 14]] : [[x - 8, y - 9], [x + 3, y - 14]], 2);
  });
}
function lips(p, x, y, m, open) {
  if (open) p.f('#c72b57', `M${x - 5} ${y} L${x + 6} ${y} C${x + 6} ${y + 9} ${x - 5} ${y + 9} ${x - 5} ${y}Z`).r('#ff8fa8', x - 2, y + 4, 5, 2);
  else if (m === 'sad' || m === 'worry') p.line(K, [[x - 4, y + 4], [x - 2, y + 2], [x + 2, y + 2], [x + 4, y + 4]], 1);
  else p.line(K, [[x - 6, y], [x - 4, y + 3], [x - 1, y + 3], [x, y + 1], [x + 1, y + 3], [x + 4, y + 3], [x + 6, y]], 1);
}
const sweat = (p, x, y) => p.f('#8fe0ff', `M${x} ${y} C${x + 6} ${y + 8} ${x + 5} ${y + 13} ${x} ${y + 13} C${x - 5} ${y + 13} ${x - 6} ${y + 8} ${x} ${y}Z`, { hi: ['#ffffff', -2, -2] });

/* ---------- nhân vật, bán thân 124×150 ---------- */
const CAST = {
  /* Viên Viên: chuột hamster bán bánh */
  yuan(p, m, o, full) {
    if (!full) { p.f('#ff6f9c', 'M12 150 C12 116 34 104 62 104 C90 104 112 116 112 150Z', { sh: ['#d43f74', -5, 0], hi: ['#ffa3c0', 4, 3] });
    p.f('#ffffff', 'M40 150 L43 112 C52 120 72 120 81 112 L84 150Z', { sh: ['#cfd8f7', -4, 0] }).f('#ffe14d', 'M52 134 C52 128 72 128 72 134 L72 150 L52 150Z', { ol: '#e09a1e' }); }
    [[26, 40], [98, 40]].forEach(([x, y]) => p.e('#f7a04b', x, y, 14, 14, { sh: ['#d3702a', -3, -3] }).e('#ff9fb4', x, y + 1, 8, 8, { ol: null }));
    p.f('#ffb45e', 'M62 28 C96 28 113 50 112 76 C111 102 90 112 62 112 C34 112 13 102 12 76 C11 50 28 28 62 28Z', { sh: ['#e0843a', -5, -4], hi: ['#ffd593', 5, 5] });
    p.f('#fff6e4', 'M62 52 C68 66 74 66 88 68 C106 72 104 98 90 105 C80 110 44 110 34 105 C20 98 18 72 36 68 C50 66 56 66 62 52Z', { ol: null, sh: ['#f3d9bd', -3, -3] });
    p.e('#ff8f9f', 24, 89, 8, 5, { ol: null }).e('#ff8f9f', 100, 89, 8, 5, { ol: null }); eyes(p, [42, 82], 74, m); p.f('#a63a4c', 'M57 84 L67 84 L62 89Z'); lips(p, 62, 92, m, o);
    p.f('#ffffff', 'M34 36 C18 30 22 8 42 12 C46 -2 78 -2 82 12 C102 8 106 30 90 36 L88 46 C72 40 52 40 36 46Z', { sh: ['#c3cdf2', -4, -4] }).line('#c3cdf2', [[50, 20], [52, 34]]).line('#c3cdf2', [[74, 20], [72, 34]]);
    if (m === 'sad') p.f('#8fe0ff', 'M34 84 C38 90 37 95 33 95 C29 95 29 90 34 84Z').f('#8fe0ff', 'M90 84 C94 90 93 95 89 95 C85 95 85 90 90 84Z');
  },
  /* Lão Cao: hươu cao cổ sửa đồng hồ */
  gao(p, m, o, full) {
    if (!full) { p.f('#2f7f8f', 'M8 150 C10 128 34 120 62 120 C90 120 114 128 116 150Z', { sh: ['#1d5870', -5, 0], hi: ['#57b3b8', 4, 3] }); }
    p.f('#ffd45c', 'M46 132 C48 110 46 96 48 76 L78 76 C78 96 78 110 82 132 C76 142 52 142 46 132Z', { sh: ['#dc9b2c', -5, 0] });
    [[52, 98, 5, 6], [68, 104, 6, 5], [55, 116, 6, 5], [73, 121, 4, 5], [73, 91, 4, 5]].forEach(a => p.e('#c4702c', ...a, { ol: null }));
    if (!full) { p.f('#ffffff', 'M44 126 L62 134 L80 126 L84 138 L62 146 L40 138Z', { sh: ['#cfd8f7', 0, -3] }).f('#e8344e', 'M62 136 L48 129 L48 145Z').f('#e8344e', 'M62 136 L76 129 L76 145Z').e('#ff7a86', 62, 137, 3.5); }
    [[48, 8], [76, 8]].forEach(([x, y]) => p.f('#ffd45c', `M${x - 3} ${y} L${x + 3} ${y} L${x + 3} 26 L${x - 3} 26Z`).e('#8a4a2a', x, y, 6, 5, { hi: ['#c4702c', 2, 2] }));
    p.f('#ffd45c', 'M38 34 C24 22 10 26 8 34 C14 44 28 46 40 44Z', { sh: ['#dc9b2c', 0, -3] }).f('#ffd45c', 'M86 34 C100 22 114 26 116 34 C110 44 96 46 84 44Z', { sh: ['#dc9b2c', 0, -3] }).f('#ff9fb4', 'M34 36 C26 30 18 30 15 34 C20 39 28 40 35 40Z', { ol: null }).f('#ff9fb4', 'M90 36 C98 30 106 30 109 34 C104 39 96 40 89 40Z', { ol: null });
    p.f('#ffd45c', 'M62 18 C82 18 92 30 91 48 C90 64 88 74 86 84 C82 98 42 98 38 84 C36 74 34 64 33 48 C32 30 42 18 62 18Z', { sh: ['#dc9b2c', -5, -3], hi: ['#ffeb9e', 4, 4] });
    p.f('#c4702c', 'M54 20 L70 20 C74 28 68 34 62 34 C56 34 50 28 54 20Z', { ol: null }); p.f('#ffefc4', 'M62 66 C82 62 92 74 89 86 C85 101 39 101 35 86 C32 74 42 62 62 66Z', { sh: ['#e9c48c', -3, -3] });
    p.e('#8a4a2a', 52, 77, 2.4, 3, { ol: null }).e('#8a4a2a', 72, 77, 2.4, 3, { ol: null }); eyes(p, [47, 77], 50, m); [47, 77].forEach(x => { for (let a = 0; a < 44; a++) { const t = a / 44 * 6.283, X = Math.round(x + Math.cos(t) * 12), Y = Math.round(50 + Math.sin(t) * 12); p.r('#7a2f6b', X, Y, 2, 2); } }); p.r('#7a2f6b', 59, 49, 7, 2); lips(p, 62, 86, m, o);
    if (m === 'worry' || m === 'shock') sweat(p, 101, 48);
  },
  /* Tiểu Hắc: mèo chụp ảnh */
  hei(p, m, o, full) {
    if (!full) { p.f('#f0e6d2', 'M14 150 C14 120 34 110 62 110 C90 110 110 120 110 150Z', { sh: ['#c9b494', -5, 0] }); }
    p.f('#46509e', 'M16 58 L14 10 C24 12 38 24 46 34Z', { sh: ['#2c3272', -3, 0] }).f('#46509e', 'M108 58 L110 10 C100 12 86 24 78 34Z', { sh: ['#2c3272', -3, 0] }).f('#ff8fb0', 'M22 42 L20 21 C27 24 33 30 37 35Z', { ol: null }).f('#ff8fb0', 'M102 42 L104 21 C97 24 91 30 87 35Z', { ol: null });
    p.f('#46509e', 'M62 28 C96 28 114 48 113 74 C112 100 90 112 62 112 C34 112 12 100 11 74 C10 48 28 28 62 28Z', { sh: ['#2c3272', -5, -4], hi: ['#6f7bcb', 5, 5] });
    [[0, 0], [10, -2], [-10, -2]].forEach(([d, e]) => p.f('#2c3272', `M${59 + d} ${30 - e} L${65 + d} ${30 - e} L${62 + d} ${44 + e}Z`, { ol: null }));
    p.f('#dfe4ff', 'M62 80 C76 76 88 84 84 96 C80 107 44 107 40 96 C36 84 48 76 62 80Z', { ol: null, sh: ['#aab4ea', -3, -3] }); eyes(p, [38, 86], 68, m, m === 'happy' || m === 'blink' ? '#ffe14d' : K, { ball: '#ffe14d' });
    p.f('#ff8fb0', 'M57 83 L67 83 L62 88Z'); lips(p, 62, 91, m, o); [[30, 90, 6, 87], [30, 95, 6, 97], [94, 90, 118, 87], [94, 95, 118, 97]].forEach(a => p.line('#dfe4ff', [[a[0], a[1]], [a[2], a[3]]]));
    if (!full) { p.f('#2fb6a8', 'M26 114 C44 124 80 124 98 114 L102 126 C82 138 42 138 22 126Z', { sh: ['#1b7f86', 0, -4], hi: ['#78e0cf', 0, 3] }); p.f('#30344f', 'M44 134 L80 134 L80 150 L44 150Z', { hi: ['#6a7098', 0, 2] }).e('#8fd3ff', 62, 144, 7, 7, { hi: ['#ffffff', 3, 3] }).r('#e8344e', 72, 137, 4, 3); }
  },
  /* Tín Tín: chim thư, bạn đồng hành */
  xin(p, m, o, full) {
    p.f('#5aa8ff', 'M22 96 C2 92 0 116 10 132 C20 130 28 122 30 112Z', { sh: ['#2f6fd6', 0, -4] }).f('#5aa8ff', 'M102 96 C122 92 124 116 114 132 C104 130 96 122 94 112Z', { sh: ['#2f6fd6', 0, -4] });
    p.f('#ffffff', 'M62 34 C92 34 106 56 106 92 C106 128 92 142 62 142 C32 142 18 128 18 92 C18 56 32 34 62 34Z', { sh: ['#bccaf5', -5, -4] });
    p.f('#fff1c9', 'M30 100 L94 100 L94 136 L30 136Z', { sh: ['#e8c987', -3, -3] }).line('#c99a4c', [[30, 100], [62, 122], [94, 100]], 2).e('#e8344e', 62, 122, 6, 6, { hi: ['#ff8f96', 2, 2] });
    p.e('#ff9fb4', 32, 86, 7, 4, { ol: null }).e('#ff9fb4', 92, 86, 7, 4, { ol: null }); eyes(p, [44, 80], 74, m); p.f('#ffb02e', o ? 'M54 80 L70 80 L62 95Z' : 'M55 81 L69 81 L62 89Z', { sh: ['#d9781c', 0, -3] });
    p.f('#2b62c9', 'M30 46 C30 24 94 24 94 46 L98 52 C80 44 44 44 26 52Z', { sh: ['#1d4396', -4, -3], hi: ['#6d9cf2', 3, 3] }).f('#ffe14d', 'M55 32 L69 32 L69 42 L55 42Z').line('#c98a1c', [[55, 32], [62, 38], [69, 32]]);
  }
};
const bust = (k, mood = 'idle', open = false) => keep('b' + k + mood + open, () => { const p = new Pix(124, 152); CAST[k](p, mood, open); return p.end(); });

/* ---------- toàn thân 130×176, chân ở y=170 ---------- */
const cap = (x, y, X, Y, r) => { const p = new Path2D(), a = Math.atan2(Y - y, X - x), h = Math.PI / 2; p.arc(x, y, r, a + h, a - h); p.arc(X, Y, r, a - h, a + h); p.closePath(); return p; };
const pose = m => m === 'happy' || m === 'shock' ? 'up' : m === 'sad' || m === 'worry' ? 'in' : 'down';
/* hai tay: vai ở (65±sx, sy) */
function arms(p, m, sx, sy, r, col, sh, hand, only) {
  const P = { up: [[15, -13], 0], down: [[7, 23], 0], in: [[-9, 17], 1] }[pose(m)]; if (only !== undefined && only !== P[1]) return;
  for (const d of [-1, 1]) { const x = 65 + d * sx, X = x + d * P[0][0], Y = sy + P[0][1]; p.e(hand, X + d * (P[0][0] > 0 ? 2 : -2), Y + (P[0][1] > 0 ? 4 : -4), r, r).f(col, cap(x, sy, X, Y, r), { sh: [sh, -2, -2] }); }
}
const FULL = {
  yuan(p, m, o) {
    p.e('#f7a04b', 94, 150, 6, 5); for (const d of [-13, 13]) p.f('#ffb45e', cap(65 + d, 150, 65 + d, 160, 7), { sh: ['#e0843a', -3, 0] }).f('#c23a6b', `M${54 + d} 170 C${53 + d} 159 ${76 + d} 159 ${76 + d} 170Z`, { hi: ['#ff8fb0', 2, 2] }); arms(p, m, 25, 122, 6, '#ff6f9c', '#d43f74', '#ffb45e', 0);
    p.f('#ff6f9c', 'M42 112 L88 112 C96 126 99 142 98 155 L32 155 C31 142 34 126 42 112Z', { sh: ['#d43f74', -5, -2], hi: ['#ffa3c0', 3, 0] }).f('#ffffff', 'M49 112 C55 121 75 121 81 112 L88 157 L42 157Z', { sh: ['#cfd8f7', -4, -4] }).f('#ffe14d', 'M55 139 C55 133 75 133 75 139 L75 150 L55 150Z', { ol: '#e09a1e' });
    arms(p, m, 25, 122, 6, '#ff6f9c', '#d43f74', '#ffb45e', 1); p.at(.78, 17, 31); CAST.yuan(p, m, o, true); p.at();
  },
  gao(p, m, o) {
    p.line('#8a4a2a', [[88, 140], [100, 146], [103, 154]], 2).e('#8a4a2a', 104, 157, 4, 5); for (const d of [-9, 9]) p.f('#ffd45c', cap(65 + d, 146, 65 + d, 162, 6), { sh: ['#dc9b2c', -3, 0] }).f('#7a3f2a', `M${56 + d} 170 C${55 + d} 161 ${75 + d} 161 ${75 + d} 170Z`, { hi: ['#b5703f', 2, 2] }); arms(p, m, 20, 112, 5, '#2f7f8f', '#1d5870', '#ffd45c', 0);
    p.f('#2a3468', 'M46 136 L84 136 L86 158 L68 158 L65 148 L62 158 L44 158Z', { sh: ['#1c2350', -3, 0] }).f('#2f7f8f', 'M48 103 L82 103 C89 114 90 132 88 146 L42 146 C40 132 41 114 48 103Z', { sh: ['#1d5870', -5, -3], hi: ['#57b3b8', 3, 0] }).f('#ffffff', 'M56 103 L74 103 L65 124Z').r('#ffe14d', 64, 129, 3, 3).r('#ffe14d', 64, 137, 3, 3).line('#ffe14d', [[70, 124], [76, 130], [82, 127]]);
    p.at(.72, 20, 10); CAST.gao(p, m, o, true); p.at(); p.f('#e8344e', 'M65 108 L54 102 L54 115Z').f('#e8344e', 'M65 108 L76 102 L76 115Z').e('#ff7a86', 65, 108, 3); arms(p, m, 20, 114, 5, '#2f7f8f', '#1d5870', '#ffd45c', 1);
  },
  hei(p, m, o) {
    p.f('#46509e', 'M84 148 C104 152 112 138 107 122 C105 114 114 111 117 119 C124 142 110 163 84 158Z', { sh: ['#2c3272', -3, -2], hi: ['#6f7bcb', 2, 2] }); for (const d of [-11, 11]) p.f('#46509e', cap(65 + d, 148, 65 + d, 163, 6.5), { sh: ['#2c3272', -3, 0] }).e('#dfe4ff', 65 + d, 167, 10, 4); arms(p, m, 22, 121, 5.5, '#f0e6d2', '#c9b494', '#46509e', 0);
    p.f('#f0e6d2', 'M45 112 L85 112 C92 124 94 140 92 153 L38 153 C36 140 38 124 45 112Z', { sh: ['#c9b494', -5, -3] }).r('#c9b494', 42, 141, 46, 2); arms(p, m, 22, 121, 5.5, '#f0e6d2', '#c9b494', '#46509e', 1);
    p.at(.76, 18, 29); CAST.hei(p, m, o, true); p.at(); p.f('#2fb6a8', 'M42 112 C54 119 76 119 88 112 L91 120 C78 128 52 128 39 120Z', { sh: ['#1b7f86', 0, -3], hi: ['#78e0cf', 0, 2] }).f('#30344f', 'M52 129 L78 129 L78 144 L52 144Z', { hi: ['#6a7098', 0, 2] }).e('#8fd3ff', 65, 137, 5, 5, { hi: ['#ffffff', 2, 2] }).r('#e8344e', 73, 131, 3, 2);
  },
  xin(p, m, o, s = .56) { const y = 166 - 142 * s; for (const d of [-14, 14]) p.f('#ffb02e', `M${65 + (d - 9) * s} 170 L${65 + d * s} ${170 - 11 * s} L${65 + (d + 9) * s} 170Z`, { sh: ['#d9781c', -1, -1] }); p.at(s, 65 - 62 * s, y); CAST.xin(p, m, o, true); if (pose(m) === 'up') p.f('#5aa8ff', 'M20 98 C-2 90 -4 66 4 56 C16 64 26 78 28 92Z', { sh: ['#2f6fd6', -4, 0] }).f('#5aa8ff', 'M104 98 C126 90 128 66 120 56 C108 64 98 78 96 92Z', { sh: ['#2f6fd6', -4, 0] }); p.at(); },
  xinb(p, m, o) { FULL.xin(p, m, o, .86); }
};
const full = (k, mood = 'idle', open = false) => keep('f' + k + mood + open, () => { const p = new Pix(130, 176); FULL[k](p, mood, open); return p.end(); });

/* ---------- đồ vật 40×40 ---------- */
const THING = {
  san: p => p.f('#ff4d5e', 'M4 20 C6 6 34 6 36 20 C32 16 28 16 26 20 C24 16 16 16 14 20 C12 16 8 16 4 20Z', { sh: ['#c21f45', -3, 0], hi: ['#ff97a0', 2, 3] }).line(K, [[20, 18], [20, 33], [22, 35], [25, 34]], 2).line(K, [[20, 4], [20, 8]], 2),
  men: p => p.f('#c8743c', 'M10 36 L10 8 C10 2 30 2 30 8 L30 36Z', { sh: ['#93462a', -3, 0] }).f('#8fd3ff', 'M15 10 L25 10 L25 19 L15 19Z', { hi: ['#ffffff', 2, 2] }).e('#ffe14d', 25, 25, 2),
  gangcai: p => p.e('#ffffff', 20, 20, 16, 16, { sh: ['#bccaf5', -3, -3] }).line(K, [[20, 10], [20, 21], [28, 25]], 2).r('#e8344e', 19, 6, 3, 3),
  yizhi: p => p.f('#5fd08a', 'M3 16 L24 16 L24 8 L37 20 L24 32 L24 24 L3 24Z', { sh: ['#2f9a63', 0, -3] }),
  xie: p => p.f('#a4562f', 'M6 14 L18 14 C20 22 32 20 35 28 L35 32 L6 32Z', { sh: ['#743520', 0, -4], hi: ['#d98a56', 2, 2] }).f('#5ac4ff', 'M9 36 C9 33 33 33 34 36 C33 39 10 39 9 36Z', { ol: null }).f('#5ac4ff', 'M29 6 C33 11 32 15 29 15 C26 15 25 11 29 6Z'),
  zhao: p => p.r('#ffffff', 4, 5, 32, 31, { ol: K }).r('#7fc6ff', 8, 9, 24, 18).f('#5fbf6a', 'M8 22 L32 20 L32 27 L8 27Z', { ol: null }).f('#ff4d5e', 'M13 14 C14 8 26 8 27 14Z', { ol: null }).r('#ffd45c', 19, 14, 3, 13),
  huai: p => p.f('#c9d1e6', 'M8 8 L14 6 L22 20 L17 23Z', { sh: ['#8b95b8', -2, 0] }).f('#c9d1e6', 'M23 24 L28 20 L34 32 L29 35Z', { sh: ['#8b95b8', -2, 0] }).line('#ffb02e', [[24, 12], [29, 9]], 2).line('#ffb02e', [[26, 17], [32, 17]], 2),
  shengri: p => p.f('#ffffff', 'M6 20 L34 20 L34 34 L6 34Z', { sh: ['#ffc4d2', 0, -5] }).f('#ff6f9c', 'M6 17 L34 17 L34 23 C30 27 27 21 23 25 C19 28 16 21 13 25 C10 27 8 24 6 23Z').line('#5aa8ff', [[20, 8], [20, 16]], 2).e('#ffb02e', 20, 6, 2, 3),
  jie: p => p.f('#ffcf9e', 'M3 24 L18 18 L35 24 L30 32 L12 34 L3 32Z', { sh: ['#e09a62', 0, -3] }).r('#ff6f9c', 14, 6, 13, 11, { ol: K }).r('#ffe14d', 19, 6, 3, 11),
  wangji: p => p.f('#dfe4ff', 'M6 18 C2 6 20 2 24 8 C36 4 40 18 31 24 C28 30 12 30 6 18Z', { sh: ['#a9b5e8', -3, -3] }).e('#dfe4ff', 12, 33, 3).line('#e8344e', [[14, 12], [23, 21]], 2).line('#e8344e', [[23, 12], [14, 21]], 2),
  liwu: p => p.f('#5aa8ff', 'M6 16 L34 16 L34 35 L6 35Z', { sh: ['#2f6fd6', -4, 0] }).r('#ffe14d', 18, 16, 5, 19).f('#ffe14d', 'M20 15 C8 14 10 3 20 13 C30 3 32 14 20 15Z'),
  qishi: p => p.e('#ffe14d', 20, 16, 12, 12, { sh: ['#e09a1e', -3, -3], hi: ['#fff6b8', 3, 3] }).r('#c9d1e6', 15, 28, 11, 7, { ol: K }).line('#e09a1e', [[16, 16], [20, 20], [24, 16]], 1),
  piao: p => p.f('#ffffff', 'M9 3 L31 3 L31 36 L27 33 L24 36 L20 33 L16 36 L13 33 L9 36Z', { sh: ['#cfd8f7', -3, 0] }).line('#5b62a6', [[13, 9], [27, 9]]).line('#5b62a6', [[13, 14], [24, 14]]).line('#5b62a6', [[13, 19], [26, 19]]).line('#e8344e', [[13, 26], [27, 26]], 2),
  rili: p => p.f('#ffffff', 'M5 8 L35 8 L35 35 L5 35Z', { sh: ['#cfd8f7', -3, -3] }).r('#e8344e', 5, 8, 30, 8).r(K, 12, 4, 2, 7).r(K, 26, 4, 2, 7).f('#ff6f9c', 'M20 32 C8 24 13 18 20 23 C27 18 32 24 20 32Z', { ol: null }),
  bao: p => p.f('#ff4d5e', 'M6 14 L34 14 L36 35 L4 35Z', { sh: ['#c21f45', -4, -3] }).line(K, [[13, 14], [14, 6], [26, 6], [27, 14]], 2).e('#ffe14d', 20, 22, 3),
  shui: p => p.e('#5ac4ff', 20, 26, 17, 8, { hi: ['#c9f0ff', 0, 3] }).line('#ffffff', [[12, 26], [20, 28]], 1),
  biao: p => p.e('#ffe14d', 20, 20, 15, 15, { sh: ['#d99a24', -3, -3] }).e('#ffffff', 20, 20, 10, 10).line(K, [[20, 13], [20, 20], [25, 22]], 2),
  xinfeng: p => p.f('#fff6dc', 'M3 9 L37 9 L37 32 L3 32Z', { sh: ['#e3c99a', -3, -3] }).line('#c99a4c', [[3, 9], [20, 23], [37, 9]], 2).e('#e8344e', 20, 22, 4)
};
const thing = k => keep('t' + k, () => { const p = new Pix(41, 41); THING[k](p); return p.end(); });

/* ---------- biểu tượng thanh dưới, 24×22 ---------- */
const ICON = {
  talk: p => p.f('#ffffff', 'M3 4 C3 2 21 2 21 4 L21 14 C21 16 12 16 11 16 L6 20 L7 16 C3 16 3 15 3 14Z').r(K, 7, 8, 2, 2).r(K, 11, 8, 2, 2).r(K, 15, 8, 2, 2),
  look: p => p.e('#bdf0ff', 10, 9, 6.5, 6.5, { hi: ['#ffffff', 2, 2] }).line(K, [[15, 14], [20, 19]], 3),
  go: p => [[7, 14, 4, 5], [16, 7, 4, 5]].forEach(a => p.e('#ffe14d', ...a)) || p.e('#ffe14d', 7, 5.5, 2, 2).e('#ffe14d', 17, 17, 2, 2),
  bag: p => p.f('#ff8fb0', 'M4 3 L20 3 L20 20 L4 20Z', { sh: ['#d94f7f', -2, -2] }).r('#ffffff', 8, 7, 9, 5, { ol: K }).r(K, 4, 3, 2, 17),
  think: p => p.e('#ffe14d', 12, 9, 7, 7, { hi: ['#fff6b8', 2, 2] }).r('#c9d1e6', 9, 16, 6, 4, { ol: K }),
  mail: p => p.f('#ffffff', 'M2 4 L22 4 L22 18 L2 18Z').line(K, [[2, 4], [12, 12], [22, 4]]).e('#e8344e', 12, 12, 2, 2)
};
const icon = k => keep('i' + k, () => { const p = new Pix(25, 23); ICON[k](p); return p.end(); });
const imgOf = c => c._u || (c._u = c.toDataURL());

/* ---------- phông nền, vẽ theo cỡ màn (W×H điểm ảnh) ----------
   Trả về ảnh; HOT[k](W, H) cho toạ độ các chỗ xem được. gnd: mép sàn */
const gnd = H => Math.round(H * .66);
const cloud = (p, x, y, s = 1, c = '#ffffff', d = '#cfe6ff') => p.f(c, `M${x - 34 * s} ${y + 12 * s} C${x - 44 * s} ${y - 4 * s} ${x - 26 * s} ${y - 12 * s} ${x - 18 * s} ${y - 8 * s} C${x - 12 * s} ${y - 28 * s} ${x + 12 * s} ${y - 26 * s} ${x + 14 * s} ${y - 8 * s} C${x + 28 * s} ${y - 14 * s} ${x + 44 * s} ${y - 2 * s} ${x + 34 * s} ${y + 12 * s}Z`, { ol: null, sh: [d, 0, -4 * s] });
const tree = (p, x, y, s = 1) => p.f('#a85a34', `M${x - 5 * s} ${y} L${x - 3 * s} ${y - 30 * s} L${x + 3 * s} ${y - 30 * s} L${x + 5 * s} ${y}Z`, { sh: ['#743520', -2, 0] }).f('#35b566', `M${x} ${y - 78 * s} C${x + 22 * s} ${y - 80 * s} ${x + 36 * s} ${y - 56 * s} ${x + 26 * s} ${y - 40 * s} C${x + 20 * s} ${y - 24 * s} ${x - 20 * s} ${y - 24 * s} ${x - 26 * s} ${y - 40 * s} C${x - 36 * s} ${y - 56 * s} ${x - 22 * s} ${y - 80 * s} ${x} ${y - 78 * s}Z`, { sh: ['#1d8055', -7 * s, -6 * s], hi: ['#83e07a', 6 * s, 6 * s] });
const fence = (p, W, y) => { p.r('#ffffff', 0, y + 7, W, 4, { ol: K }).r('#ffffff', 0, y + 17, W, 4, { ol: K }); for (let x = 5; x < W; x += 20) p.f('#ffffff', `M${x} ${y + 27} L${x} ${y + 4} L${x + 4} ${y} L${x + 8} ${y + 4} L${x + 8} ${y + 27}Z`, { sh: ['#b9c8f0', -2, 0] }); };
const grass = (p, W, y0, H) => { p.r('#62c94f', 0, y0, W, H - y0); for (let i = 0; i < W * (H - y0) / 260; i++) { const x = (i * 97 + 13) % W, y = y0 + 6 + (i * 53 + i * i * 7) % Math.max(1, H - y0 - 8); p.line('#2f9e4a', [[x, y], [x + 1, y + 2]]).line('#2f9e4a', [[x + 4, y + 1], [x + 4, y + 2]]); } };
function sky(p, W, y, a = '#3f8cf0', b = '#8fd0ff') { p.r(a, 0, 0, W, y, { ol: null, dt: [b, y * .1, y] }); }
/* nhà bưu cục mái phong bì */
function office(p, x, y) {
  p.f('#fff3d6', `M${x - 46} ${y} L${x - 46} ${y - 48} L${x + 46} ${y - 48} L${x + 46} ${y}Z`, { sh: ['#e3c99a', -5, 0] }); p.f('#ffffff', `M${x - 60} ${y - 46} L${x - 60} ${y - 92} L${x + 60} ${y - 92} L${x + 60} ${y - 46}Z`, { sh: ['#c3cdf2', -5, -5] }).f('#e8344e', `M${x - 60} ${y - 92} L${x} ${y - 56} L${x + 60} ${y - 92}Z`, { hi: ['#ff7a86', 0, 4], sh: ['#b01c44', -6, 4] }).e('#ffe14d', x, y - 60, 9, 9, { sh: ['#d99a24', -2, -2] }).f('#e8344e', `M${x} ${y - 56} C${x - 7} ${y - 61} ${x - 3} ${y - 66} ${x} ${y - 62} C${x + 3} ${y - 66} ${x + 7} ${y - 61} ${x} ${y - 56}Z`, { ol: null });
  p.f('#c8743c', `M${x - 11} ${y} L${x - 11} ${y - 26} C${x - 11} ${y - 38} ${x + 11} ${y - 38} ${x + 11} ${y - 26} L${x + 11} ${y}Z`, { sh: ['#93462a', -3, 0] }).e('#ffe14d', x + 6, y - 14, 2); [[x - 30, y - 26], [x + 30, y - 26]].forEach(([a, b]) => p.e('#5ac4ff', a, b, 10, 10, { hi: ['#e2f8ff', 4, 4] }).line(K, [[a, b - 9], [a, b + 9]]).line(K, [[a - 9, b], [a + 9, b]]));
}
const loaf = (p, x, y, i) => i % 3 === 0 ? p.f('#e09a4c', `M${x} ${y} C${x - 2} ${y - 13} ${x + 22} ${y - 13} ${x + 20} ${y}Z`, { hi: ['#ffcf8a', 2, 3], sh: ['#b5682a', -3, 0] }) : i % 3 === 1 ? p.e('#f0b45c', x + 10, y - 6, 10, 6, { hi: ['#ffdf9e', 2, 2] }).e('#a34b2a', x + 10, y - 6, 3, 2) : p.f('#d98440', `M${x} ${y} L${x + 3} ${y - 10} C${x + 10} ${y - 15} ${x + 14} ${y - 12} ${x + 18} ${y - 10} L${x + 20} ${y}Z`, { hi: ['#ffc27a', 2, 2] });
const plank = (p, W, y0, H, a, b, l) => { p.r(a, 0, y0, W, H - y0); for (let y = y0, i = 0; y < H; y += 12, i++) { p.r(l, 0, y, W, 1); for (let x = (i % 2) * 30 - 10; x < W; x += 60) p.r(l, x, y, 1, 12); p.r(b, 0, y + 1, W, 1); } };
const HOT = {
  shop: (W, H) => { const g = gnd(H), c = W >> 1; return { men: [c - 66, g - 16], piao: [c + 52, g + 10], rili: [c + 60, g - 92] }; },
  clock: (W, H) => { const g = gnd(H), c = W >> 1; return { xie: [c - 64, g + 26], shui: [c - 24, g + 44], bao2: [c + 56, g + 4] }; },
  park: (W, H) => { const g = gnd(H), c = W >> 1; return { bao: [c + 48, g - 2], shui: [c - 46, g + 38] }; }
};
const SCENE = {
  title(p, W, H) { const y = Math.round(H * .7); sky(p, W, y, '#2f7bea', '#7cc4ff'); cloud(p, W * .1, y - 34, 1.5); cloud(p, W * .92, y - 48, 1.7); cloud(p, W * .5, y - 24, 1.2); p.f('#a6df5a', `M0 ${y + 2} C${W * .2} ${y - 16} ${W * .4} ${y - 12} ${W * .55} ${y - 6} C${W * .75} ${y - 18} ${W * .9} ${y - 14} ${W} ${y - 4} L${W} ${y + 6} L0 ${y + 6}Z`, { ol: null }); grass(p, W, y, H); fence(p, W, y - 16); office(p, W >> 1, y + 22); p.f('#f3d79a', `M${W / 2 - 11} ${y + 23} L${W / 2 + 11} ${y + 23} L${W / 2 + 36} ${H} L${W / 2 - 36} ${H}Z`, { ol: null }); },
  post(p, W, H) {
    const g = gnd(H), c = W >> 1; p.r('#ffd98f', 0, 0, W, g); for (let x = c % 16 - 16; x < W; x += 16) p.r('#ffcb70', x, 0, 8, g);
    for (let i = -Math.ceil(c / 34); i < Math.ceil(c / 34); i++) for (let j = 0; j < 7; j++) { const x = c + i * 34 + 2, y = g - 60 - j * 28; if (y < 20) continue; p.r('#a65a34', x - 2, y - 2, 34, 28, { ol: K }).r('#6d3526', x + 1, y + 1, 28, 22); const n = (i * 5 + j * 3 + 3000) % 4; for (let q = 0; q < n; q++) p.r(['#ffffff', '#ffd9e3', '#d9ecff'][(q + i + 3000) % 3], x + 3 + q * 8, y + 7 + q % 2 * 3, 6, 16 - q % 2 * 3, { ol: K }); }
    plank(p, W, g, H, '#c98050', '#dd9a68', '#93502f'); p.r('#e8344e', 0, g - 30, W, 30, { ol: K }).r('#ff7a86', 0, g - 29, W, 5).r('#fff3d6', 0, g - 36, W, 7, { ol: K });
  },
  shop(p, W, H) {
    const g = gnd(H), c = W >> 1; p.r('#ffe9b8', 0, 0, W, g); for (let x = c % 14 - 14; x < W; x += 14) p.r('#ffd98f', x, 0, 5, g); for (let y = 30; y < g; y += 26) for (let x = c % 28 - 28 + (y / 26 & 1) * 14; x < W; x += 28) p.f('#ffb3c4', `M${x + 9} ${y + 5} C${x + 5} ${y + 2} ${x + 7} ${y - 1} ${x + 9} ${y + 1} C${x + 11} ${y - 1} ${x + 13} ${y + 2} ${x + 9} ${y + 5}Z`, { ol: null });
    [[c - 40, g - 128], [c + 40, g - 128]].forEach(([x], k) => { for (const j of [0, 1]) { const y = g - 62 - j * 36, a = k ? c + 30 : c - 100; if (k && !j) continue; if (!k && !j) continue; for (let i = 0; i < 3; i++) loaf(p, a + 4 + i * 24, y, i + j + k); p.r('#b5653a', a - 4, y, 82, 6, { ol: K }); } });
    /* cửa ra vào bên trái có giá ô */
    p.r('#8a4a2a', c - 92, g - 78, 50, 78, { ol: K }).r('#7cc4ff', c - 86, g - 72, 38, 44, { ol: K }).r('#c8743c', c - 88, g - 22, 42, 20, { ol: K }).e('#ffe14d', c - 50, g - 18, 2);
    p.f('#5b62a6', `M${c - 40} ${g + 12} L${c - 38} ${g - 16} L${c - 22} ${g - 16} L${c - 20} ${g + 12}Z`, { sh: ['#3a3f7e', -3, 0], hi: ['#8b93d6', 2, 2] }).e('#2a2e60', c - 30, g - 16, 8, 2.5);
    p.r('#ffffff', c + 48, g - 106, 26, 28, { ol: K }).r('#e8344e', c + 48, g - 106, 26, 7).f('#ff6f9c', `M${c + 61} ${g - 82} C${c + 53} ${g - 88} ${c + 57} ${g - 95} ${c + 61} ${g - 90} C${c + 65} ${g - 95} ${c + 69} ${g - 88} ${c + 61} ${g - 82}Z`, { ol: null });
    p.r('#ff9db5', 0, g, W, H - g); for (let y = g, j = 0; y < H; y += 16, j++) for (let x = (j % 2) * 16 - 16; x < W; x += 32) p.r('#ffc9d6', x, y, 16, 16); p.r('#c25a7c', 0, g, W, 1);
    p.f('#c8743c', `M${c + 14} ${g + 40} L${c + 14} ${g + 4} L${W} ${g + 4} L${W} ${g + 40}Z`, { hi: ['#f0a870', 0, 4], sh: ['#93462a', 0, -5] }).r('#fff3d6', c + 10, g - 2, W, 7, { ol: K }); loaf(p, c + 72, g - 3, 0); p.f('#ffffff', `M${c + 46} ${g + 2} L${c + 50} ${g - 5} L${c + 60} ${g - 5} L${c + 57} ${g + 2}Z`);
  },
  clock(p, W, H) {
    const g = gnd(H), c = W >> 1; p.r('#3f8f8c', 0, 0, W, g); for (let y = 12; y < g; y += 24) for (let x = c % 24 - 24 + (y / 24 & 1) * 12; x < W; x += 24) p.e('#54a8a0', x + 6, y, 3, 3, { ol: null }); p.r('#8a4a2a', 0, g - 46, W, 46, { ol: K }).r('#b5703f', 0, g - 46, W, 5); for (let x = c % 26 - 26; x < W; x += 26) p.r('#6d3526', x, g - 40, 1, 38);
    [[-78, -96, 15], [-48, -134, 11], [66, -120, 17], [36, -146, 9], [84, -76, 10], [-84, -150, 10]].forEach(([x, y, r], i) => { p.e(['#ffe14d', '#ff8fb0', '#e8344e', '#5ac4ff', '#ffffff', '#ffb02e'][i], c + x, g + y, r, r, { sh: ['#a8662a', -2, -2] }).e('#fffaf0', c + x, g + y, r - 4, r - 4).line(K, [[c + x, g + y - r + 6], [c + x, g + y], [c + x + r - 7, g + y + 2]]); });
    plank(p, W, g, H, '#b06a48', '#c98462', '#7c4230'); p.f('#e8344e', `M${c - 96} ${g + 20} L${c - 30} ${g + 20} L${c - 26} ${g + 40} L${c - 100} ${g + 40}Z`, { hi: ['#ffb02e', 0, 3], sh: ['#b01c44', 0, -3] });
    p.r('#c8743c', c + 24, g - 26, W, 8, { ol: K }).r('#93462a', c + 30, g - 18, 7, 48, { ol: K }).r('#6d3526', c + 38, g - 18, W, 44); p.e('#ffe14d', c + 50, g - 34, 7, 7).line('#8b95b8', [[c + 64, g - 29], [c + 78, g - 33]], 2);
    p.f('#a4562f', `M${c - 76} ${g + 16} L${c - 66} ${g + 16} C${c - 64} ${g + 24} ${c - 54} ${g + 22} ${c - 52} ${g + 30} L${c - 76} ${g + 30}Z`, { sh: ['#743520', 0, -3] }).f('#a4562f', `M${c - 70} ${g + 22} L${c - 60} ${g + 22} C${c - 58} ${g + 30} ${c - 48} ${g + 28} ${c - 46} ${g + 36} L${c - 70} ${g + 36}Z`, { sh: ['#743520', 0, -3], hi: ['#d98a56', 2, 2] }); [[-24, 46, 13, 4], [2, 54, 8, 3], [-46, 42, 7, 2]].forEach(([x, y, a, b]) => p.e('#6fd0ff', c + x, g + y, a, b, { ol: '#2f6fd6' }));
    p.f('#ff4d5e', `M${c + 44} ${g + 12} L${c + 66} ${g - 6} L${c + 70} ${g} L${c + 50} ${g + 20}Z`, { sh: ['#c21f45', 0, -3] }).line(K, [[c + 66, g - 4], [c + 72, g - 10]], 2);
  },
  park(p, W, H) {
    const g = gnd(H), c = W >> 1; sky(p, W, g, '#6d86b8', '#b9cfe6'); cloud(p, c - 60, g - 150, 1.3, '#dfe8f5', '#9fb2d0'); cloud(p, c + 50, g - 176, 1.5, '#dfe8f5', '#9fb2d0'); cloud(p, c + 10, g - 116, 1, '#eef3fa', '#b5c5de');
    p.f('#4fa588', `M0 ${g + 4} L0 ${g - 40} C${W * .3} ${g - 76} ${W * .5} ${g - 30} ${W * .66} ${g - 44} C${W * .85} ${g - 62} ${W} ${g - 40} ${W} ${g - 34} L${W} ${g + 4}Z`, { ol: null, hi: ['#7fcaa4', 0, 4] }); tree(p, c - 78, g + 8, 1.35); tree(p, c + 88, g + 2, 1.15); grass(p, W, g, H); fence(p, W, g - 18);
    p.f('#f3d79a', `M${c - 30} ${H} C${c - 10} ${g + 60} ${c + 30} ${g + 40} ${c + 6} ${g + 1} L${c + 22} ${g + 1} C${c + 60} ${g + 40} ${c + 40} ${g + 70} ${c + 50} ${H}Z`, { ol: null });
    p.r('#93462a', c + 26, g + 14, 5, 14, { ol: K }).r('#93462a', c + 74, g + 14, 5, 14, { ol: K }).r('#c8743c', c + 20, g - 8, 64, 7, { ol: K }).r('#c8743c', c + 18, g + 6, 68, 8, { ol: K, hi: ['#f0a870', 0, 2] }); p.f('#ff4d5e', `M${c + 38} ${g - 10} L${c + 58} ${g - 10} L${c + 61} ${g + 6} L${c + 35} ${g + 6}Z`, { sh: ['#c21f45', -3, -3] }).line(K, [[c + 43, g - 10], [c + 44, g - 16], [c + 52, g - 16], [c + 53, g - 10]], 2);
    p.e('#7fb6e6', c - 46, g + 42, 30, 9, { ol: '#2f6fd6', hi: ['#d6efff', 0, 3] });
  },
  party(p, W, H) { SCENE.shop(p, W, H); const g = gnd(H), c = W >> 1; for (let i = 0; i < W / 18; i++) { const x = i * 18, y = 110 + Math.round(Math.sin(i / (W / 18) * 3.14 * 2) * 8); p.f(['#e8344e', '#5aa8ff', '#ffe14d', '#5fd08a'][i % 4], `M${x} ${y} L${x + 14} ${y} L${x + 7} ${y + 16}Z`); } p.f('#ff4d5e', `M${c - 60} ${g + 26} C${c - 54} ${g - 6} ${c - 6} ${g - 6} ${c} ${g + 26} C${c - 8} ${g + 19} ${c - 14} ${g + 19} ${c - 20} ${g + 26} C${c - 26} ${g + 19} ${c - 34} ${g + 19} ${c - 40} ${g + 26} C${c - 46} ${g + 19} ${c - 54} ${g + 19} ${c - 60} ${g + 26}Z`, { sh: ['#c21f45', -4, 0], hi: ['#ff97a0', 3, 3] }); }
};
const scenery = (k, W, H) => keep('s' + k + W + 'x' + H, () => { const p = new Pix(W, H); SCENE[k](p, W, H); return p.end(); });
