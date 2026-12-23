'use strict';
/* ===== Đảo Gọi Tên – hình pixel gốc, vẽ bằng lệnh hình khối ===== */
const C = { k: '#3a1f4d', w: '#fffaf0', cr: '#ffe9c9', vi: '#a98be8', vd: '#7f5fc7', vl: '#cdb8ff', gr: '#58c48a', gd: '#2f8f6b', gl: '#a5e887',
  re: '#f0506e', rd: '#b52f55', or: '#ff9a4d', od: '#d9682c', ye: '#ffd34d', yd: '#e0a02a', bl: '#5aa9f0', bd: '#3a6fc4', ll: '#b8e4ff', pk: '#ff9ebb', pl: '#ffd0dc', br: '#a8683f', bn: '#74432f', gy: '#b9b3c9', gg: '#827a9c' };
const W = 240, H = 176;
const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
/* bộ cọ: mọi thứ làm tròn về điểm ảnh */
function pen(x) {
  const R = (c, a, b, w = 1, h = 1) => { x.fillStyle = c; x.fillRect(Math.round(a), Math.round(b), Math.round(w), Math.round(h)); };
  const E = (c, cx, cy, rx, ry = rx, from = -1e9, to = 1e9) => { for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) { if (y < from || y > to) continue; const d = (y - cy) / (ry + .4), hw = (rx + .4) * Math.sqrt(Math.max(0, 1 - d * d)), a = Math.ceil(cx - hw), b = Math.floor(cx + hw); if (b >= a) R(c, a, y, b - a + 1, 1); } };
  const L = (c, a, b, d, e, t = 1) => { const n = Math.max(Math.abs(d - a), Math.abs(e - b), 1); for (let i = 0; i <= n; i++) R(c, a + (d - a) * i / n, b + (e - b) * i / n, t, t); };
  const P = (c, pts) => { const ys = pts.map(p => p[1]); for (let y = Math.min(...ys); y <= Math.max(...ys); y++) { const xs = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; if ((p[1] <= y + .5) !== (q[1] <= y + .5)) xs.push(p[0] + (y + .5 - p[1]) * (q[0] - p[0]) / (q[1] - p[1])); }); xs.sort((m, n) => m - n); for (let i = 0; i + 1 < xs.length; i += 2) R(c, xs[i], y, xs[i + 1] - xs[i] + 1, 1); } };
  return { R, E, L, P, x };
}
/* vẽ phẳng rồi tự viền: mỗi hình có một nét tối bao quanh */
function outlined(w, h, draw, line = C.k) {
  const c = mkc(w, h), x = c.getContext('2d', { willReadFrequently: true }); draw(pen(x));
  const im = x.getImageData(0, 0, w, h), a = im.data, on = (i, j) => i >= 0 && j >= 0 && i < w && j < h && a[(j * w + i) * 4 + 3] > 0, put = [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!on(i, j) && (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1))) put.push([i, j]);
  x.fillStyle = line; put.forEach(([i, j]) => x.fillRect(i, j, 1, 1)); return c;
}
const memo = {}, once = (k, f) => memo[k] || (memo[k] = f());
function shade(c, col) { const o = mkc(c.width, c.height), x = o.getContext('2d'); x.drawImage(c, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, o.width, o.height); return o; }

/* ---------- đồ vật 26×26 ---------- */
const ITEM = {
  apple: ({ R, E, L }) => { E(C.re, 9, 15, 6, 7); E(C.re, 16, 15, 6, 7); E(C.rd, 17, 18, 4, 3); L(C.bn, 13, 9, 14, 4, 2); E(C.gr, 18, 5, 3, 1); E(C.w, 7, 12, 1, 2); },
  banana: ({ E, R, P }) => { P(C.ye, [[5, 4], [9, 4], [11, 12], [22, 17], [20, 22], [11, 21], [5, 14]]); P(C.yd, [[6, 13], [12, 18], [21, 20], [19, 22], [11, 21]]); R(C.bn, 5, 2, 3, 3); R(C.bn, 20, 17, 3, 3); },
  melon: ({ P, R, E }) => { E(C.gd, 13, 8, 11, 14, 8); E(C.gl, 13, 8, 10, 12, 8); E(C.re, 13, 8, 9, 10, 8); [[8, 11], [13, 10], [18, 11], [10, 14], [15, 14]].forEach(p => R(C.k, p[0], p[1], 1, 2)); },
  cake: ({ R, E }) => { R(C.cr, 4, 13, 18, 9); R(C.pk, 4, 17, 18, 2); R(C.w, 4, 11, 18, 3); [5, 10, 15, 20].forEach(i => R(C.w, i, 14, 2, 2)); E(C.re, 8, 9, 2); E(C.re, 18, 9, 2); R(C.bl, 12, 5, 2, 6); R(C.ye, 12, 2, 2, 3); },
  candy: ({ E, P, R }) => { P(C.pk, [[1, 8], [8, 13], [1, 19]]); P(C.pk, [[24, 8], [17, 13], [24, 19]]); E(C.bl, 13, 13, 6); E(C.w, 11, 11, 1, 3); E(C.w, 15, 15, 1, 3); },
  ice: ({ P, E, R }) => { P(C.or, [[7, 13], [19, 13], [13, 24]]); R(C.od, 10, 15); R(C.od, 14, 15); R(C.od, 12, 18); R(C.od, 14, 20); E(C.pk, 13, 9, 7, 5); E(C.w, 13, 5, 5, 3); E(C.re, 13, 2, 1); },
  fish: ({ E, P, R }) => { P(C.or, [[17, 13], [24, 7], [24, 20]]); E(C.or, 11, 13, 9, 6); E(C.ye, 10, 16, 6, 2); R(C.od, 12, 10, 1, 6); R(C.od, 15, 11, 1, 5); E(C.w, 6, 11, 1); R(C.k, 6, 11); },
  umbrella: ({ E, R }) => { E(C.bl, 13, 12, 11, 9, 0, 12); E(C.ll, 13, 12, 4, 9, 0, 12); R(C.bn, 12, 13, 2, 9); R(C.bn, 9, 21, 4, 2); R(C.bn, 8, 19, 2, 3); R(C.re, 12, 2, 2, 2); },
  shoe: ({ R, E, P }) => { P(C.re, [[4, 6], [12, 6], [13, 12], [22, 15], [23, 19], [4, 19]]); R(C.w, 3, 19, 21, 3); R(C.rd, 4, 6, 8, 2); [0, 1, 2].forEach(i => R(C.w, 11 + i * 3, 11 + i, 3, 1)); },
  lamp: ({ P, R, E }) => { P(C.ye, [[8, 3], [17, 3], [21, 13], [4, 13]]); P(C.w, [[10, 4], [13, 4], [12, 12], [7, 12]]); R(C.br, 12, 14, 2, 7); E(C.br, 13, 22, 6, 1); },
  boat: ({ P, R }) => { P(C.br, [[2, 17], [24, 17], [20, 23], [6, 23]]); R(C.bn, 4, 19, 18, 1); R(C.bn, 12, 2, 2, 15); P(C.w, [[15, 3], [15, 15], [23, 15]]); P(C.pk, [[11, 6], [11, 15], [4, 15]]); },
  gift: ({ R, E }) => { R(C.vi, 4, 11, 18, 12); R(C.vl, 3, 8, 20, 4); R(C.ye, 11, 8, 4, 15); E(C.ye, 9, 5, 3, 2); E(C.ye, 17, 5, 3, 2); },
  moon: ({ x, E }) => { E(C.ye, 13, 13, 10); x.globalCompositeOperation = 'destination-out'; E('#000', 18, 10, 8); x.globalCompositeOperation = 'source-over'; },
  sun: ({ E, L }) => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; L(C.or, 13 + Math.cos(a) * 7, 13 + Math.sin(a) * 7, 13 + Math.cos(a) * 11, 13 + Math.sin(a) * 11, 2); } E(C.ye, 13, 13, 6); E(C.w, 11, 11, 1); },
  star: ({ P, R }) => { P(C.ye, [[13, 2], [16, 10], [24, 10], [18, 15], [20, 23], [13, 18], [6, 23], [8, 15], [2, 10], [10, 10]]); R(C.w, 11, 9, 2, 3); },
  heart: ({ E, P }) => { E(C.re, 8, 9, 5); E(C.re, 18, 9, 5); P(C.re, [[3, 11], [23, 11], [13, 23]]); E(C.w, 7, 8, 1); }
};
const item = id => once('i' + id, () => outlined(26, 26, ITEM[id]));
/* hồn chữ: giọt khói có bụng ghi chữ */
const ghost = col => once('g' + col, () => outlined(44, 44, ({ E, P, R }) => { E(col, 22, 20, 15, 15); P(col, [[7, 20], [37, 20], [37, 37], [32, 33], [27, 40], [22, 34], [17, 40], [12, 33], [7, 37]]); P(col, [[24, 6], [34, 1], [30, 10]]); E(C.w, 22, 26, 9, 7); R(C.k, 16, 13, 2, 4); R(C.k, 26, 13, 2, 4); R(C.pk, 12, 17, 3, 2); R(C.pk, 29, 17, 3, 2); }));

/* ---------- Mầm (thú nuôi) 56×56 · pose: mặt + đồ đi kèm ---------- */
function mam(pose = 'idle', f = 0, st = 1, acc = '') {
  return once(['m', pose, f, st, acc], () => outlined(56, 56, g => {
    const { R, E, L, P } = g, dirty = pose === 'dirty', red = pose === 'angry';
    const b = red ? '#e88aa0' : C.vi, d = red ? '#c25f80' : C.vd, l = C.vl;
    let y = pose === 'jump' && f ? -8 : pose === 'happy' && f ? -2 : pose === 'gym' && f ? 1 : 0; y += 2;
    const lying = pose === 'sleep', fat = pose === 'full' ? 3 : 0, s = st ? 0 : 3;
    if (pose === 'climb') { R(C.br, 40, 0, 9, 56); R(C.bn, 46, 0, 3, 56); R(C.bn, 42, 12, 3, 1); R(C.bn, 42, 34, 3, 1); y = f ? 0 : 4; }
    if (pose === 'ride') { E(C.k, 12, 46, 7); E(C.w, 12, 46, 5); E(C.k, 44, 46, 7); E(C.w, 44, 46, 5); L(C.k, f ? 8 : 12, f ? 46 : 42, f ? 16 : 12, f ? 46 : 50); L(C.k, f ? 40 : 44, f ? 46 : 42, f ? 48 : 44, f ? 46 : 50); L(C.re, 12, 45, 26, 40, 2); L(C.re, 26, 40, 44, 45, 2); L(C.re, 44, 45, 42, 30, 2); R(C.k, 38, 29, 8, 2); y = -6; }
    // lá non trên đầu: héo khi buồn, dựng khi vui
    const droop = /sad|cry|hungry|thirsty|sleep/.test(pose), lx = 28, ly = 14 + y + s + (lying ? 8 : 0);
    if (droop) { L(C.gd, lx, ly, lx, ly - 4, 2); E(C.gr, lx - 6, ly - 2, 5, 2); E(C.gl, lx + 8, ly - 1, 5, 2); }
    else { L(C.gd, lx, ly, lx, ly - 5, 2); P(C.gr, [[lx, ly - 4], [lx - 11, ly - 11], [lx - 9, ly - 4]]); P(C.gl, [[lx + 1, ly - 4], [lx + 13, ly - 11], [lx + 10, ly - 4]]); if (st > 1) { E(C.pk, lx, ly - 8, 3); E(C.ye, lx, ly - 8, 1); } }
    // đuôi, thân giọt nước, chân
    const cy = 31 + y + s + (lying ? 5 : 0), rx = 16 + fat - s + (lying ? 3 : 0), ry = 16 - s - (lying ? 4 : 0);
    if (!lying) E(d, 28 + rx, cy + 8, 3);
    E(b, 28, cy, rx, ry); E(l, 28, cy + 6, rx - 6 + fat, ry - 8 + fat);
    E(l, 28 - rx + 5, cy - 7, 2, 3);
    if (pose !== 'bath' && !lying) { E(d, 21, cy + ry, 4, 2); E(d, 35, cy + ry, 4, 2); }
    // tay
    const up = /jump|happy|gym/.test(pose), AY = up ? cy - 8 : cy + 4;
    if (pose === 'photo') { E(d, 22, cy + 5, 2); E(d, 34, cy + 5, 2); } else if (pose === 'climb') { E(d, 40, cy - 6, 3); E(d, 40, cy + 6, 3); } else if (!lying) { E(d, 28 - rx, AY, 3); E(d, 28 + rx, AY, 3); }
    // mặt
    const ey = cy - 2, el = 21, er = 35;
    const dot = (a) => { E(C.k, a, ey, 2, 3); R(C.w, a - 1, ey - 2, 2, 2); }, arc = a => { L(C.k, a - 3, ey + 1, a, ey - 2); L(C.k, a, ey - 2, a + 3, ey + 1); }, shut = a => { L(C.k, a - 3, ey, a, ey + 2); L(C.k, a, ey + 2, a + 3, ey); };
    if (/happy|full|jump|bath/.test(pose)) { arc(el); arc(er); } else if (/sleep/.test(pose)) { shut(el); shut(er); } else if (pose === 'cry') { shut(el); shut(er); R(C.bl, el - 1, ey + 3, 2, f ? 8 : 5); R(C.bl, er - 1, ey + 3, 2, f ? 5 : 8); E(C.bl, el, ey + (f ? 13 : 10), 2); E(C.bl, er, ey + (f ? 10 : 13), 2); }
    else if (red) { dot(el); dot(er); L(C.k, el - 4, ey - 6, el + 2, ey - 3, 2); L(C.k, er + 3, ey - 6, er - 2, ey - 3, 2); } else if (pose === 'worry') { E(C.w, el, ey, 3, 4); E(C.w, er, ey, 3, 4); R(C.k, el + (f ? 1 : -1), ey, 2, 2); R(C.k, er + (f ? 1 : -1), ey, 2, 2); E(C.ll, 45, cy - 12, 2, 3); }
    else if (pose === 'sad') { dot(el); dot(er); L(C.k, el - 3, ey - 4, el + 1, ey - 6); L(C.k, er - 1, ey - 6, er + 3, ey - 4); } else { dot(el); dot(er); }
    R(C.pk, el - 6, ey + 4, 4, 2); R(C.pk, er + 3, ey + 4, 4, 2);
    const my = ey + 5;
    if (/happy|jump|full/.test(pose)) { E(C.rd, 28, my, 3, 3, my); } else if (/sad|angry|cry/.test(pose)) { L(C.k, 25, my + 2, 28, my); L(C.k, 28, my, 31, my + 2); } else if (/hungry|worry/.test(pose)) E(C.rd, 28, my + 1, 2, f ? 2 : 1); else if (pose === 'thirsty') { E(C.rd, 28, my, 3, 2); R(C.pk, 27, my + 1, 3, 5); } else { R(C.k, 26, my, 1, 1); R(C.k, 27, my + 1, 3, 1); R(C.k, 30, my, 1, 1); }
    if (dirty) [[18, 24], [37, 36], [22, 40], [33, 20], [41, 30]].forEach(p => E(C.bn, p[0], p[1] + 2, 3, 2));
    if (pose === 'bath') { E(C.w, 28, 40, 19, 3); R(C.ll, 8, 42, 41, 11); R(C.bl, 8, 48, 41, 5); R(C.w, 6, 40, 45, 3); [[12, 36], [44, 35], [20, 38], [36, 38]].forEach((p, i) => E(C.w, p[0], p[1] - (f ? i % 2 : 0), 3)); }
    if (pose === 'photo') { R(C.gg, 20, cy + 2, 17, 11); R(C.gy, 25, cy, 6, 3); E(C.w, 28, cy + 7, 3); E(C.bd, 28, cy + 7, 2); if (f) { E(C.ye, 45, cy - 10, 5); E(C.w, 45, cy - 10, 3); } }
    if (pose === 'gym') { const by = cy - 13 - (f ? 0 : 3); R(C.gg, 6, by, 44, 2); R(C.k, 4, by - 5, 5, 12); R(C.k, 47, by - 5, 5, 12); }
    if (pose === 'sleep') { L(C.w, 44, 12, 49, 12); L(C.w, 49, 12, 44, 17); L(C.w, 44, 17, 49, 17); if (f) { L(C.w, 51, 4, 54, 4); L(C.w, 54, 4, 51, 8); L(C.w, 51, 8, 54, 8); } }
    if (pose === 'hungry') { R(C.k, 24, cy + 9, 2, 1); R(C.k, 26, cy + 8 + f, 3, 1); R(C.k, 29, cy + 9, 3, 1); }
    if (red) { E(C.w, 14 - f, 10, 2); E(C.w, 42 + f, 10, 2); }
    if (acc === 'viet') { E(C.w, el, ey, 5); E(C.w, er, ey, 5); E(b, el, ey, 4); E(b, er, ey, 4); R(C.w, 26, ey, 4, 1); dot(el); dot(er); }
    if (acc === 'nghe') { E(C.re, 28 - rx, cy - 5, 3, 4); E(C.re, 28 + rx, cy - 5, 3, 4); }
    if (acc === 'cau') { R(C.re, 28 - rx + 3, cy + 7, rx * 2 - 6, 3); R(C.rd, 36, cy + 8, 4, 8); }
  }));
}
/* Cô Bông: cừu mây */
const bong = f => once('bong' + f, () => outlined(48, 48, ({ E, R, L }) => { R(C.bn, 17, 38, 4, 8); R(C.bn, 28, 38, 4, 8); [[14, 32], [24, 35], [34, 32], [12, 25], [37, 25], [24, 27]].forEach(p => E(C.cr, p[0], p[1], 8)); E('#9a5a7a', 24, 19, 10, 10); [[15, 9], [21, 6], [28, 6], [34, 10]].forEach(p => E(C.w, p[0], p[1], 5)); E('#9a5a7a', 10, 17, 4, 2); E('#9a5a7a', 38, 17, 4, 2); R(C.w, 18, 17, 3, f ? 1 : 4); R(C.w, 28, 17, 3, f ? 1 : 4); R(C.k, 19, 18, 2, f ? 0 : 3); R(C.k, 28, 18, 2, f ? 0 : 3); R(C.pk, 15, 22, 3, 2); R(C.pk, 31, 22, 3, 2); R(C.k, 23, 23, 3, 1); R('#49b6a6', 14, 28, 21, 4); R('#2f8577', 30, 30, 4, 8); }));
/* Chú Cộc: cua thợ xây */
const coc = f => once('coc' + f, () => outlined(48, 40, ({ E, R, L, P }) => { [12, 17, 31, 36].forEach((a, i) => L(C.rd, a, 30, a + (a < 24 ? -4 : 4), 37, 2)); L(C.re, 10, 24, 6, 17, 3); L(C.re, 37, 24, 41, 17, 3); E(C.re, 6, 13 - f, 5); E(C.re, 42, 13 - 1 + f, 5); P(C.rd, [[4, 7 - f], [8, 7 - f], [6, 13 - f]]); P(C.rd, [[40, 6 + f], [44, 6 + f], [42, 12 + f]]); E(C.re, 24, 26, 14, 9); E(C.or, 24, 30, 9, 4); E(C.w, 19, 18, 4); E(C.w, 29, 18, 4); R(C.k, 19, 17, 2, 4); R(C.k, 28, 17, 2, 4); E(C.ye, 24, 12, 10, 8, 0, 12); R(C.yd, 12, 12, 25, 2); L(C.k, 21, 27, 27, 27); }));
const fogSp = f => once('fog' + f, () => outlined(60, 46, ({ E, R }) => { [[14, 28, 12], [30, 20, 16], [46, 28, 12], [22, 34, 10], [38, 34, 10]].forEach(p => E('#5b4a80', p[0], p[1] + (f && p[2] > 11 ? 1 : 0), p[2] - 1)); E('#7a68a3', 27, 14, 8, 5); R(C.ye, 20, 20, 5, f ? 1 : 4); R(C.ye, 34, 20, 5, f ? 1 : 4); R('#2a1b45', 25, 29, 9, 2); }, '#2a1b45'));

/* ---------- nền cảnh ---------- */
const tree = (g, x, y, s = 1) => { g.R(C.bn, x - 2, y, 4, 9 * s); g.E(C.gd, x, y - 5 * s, 10 * s, 9 * s); g.E(C.gr, x - 1, y - 7 * s, 8 * s, 7 * s); g.E(C.gl, x - 3 * s, y - 9 * s, 3 * s, 2 * s); };
const puff = (g, x, y) => { g.E(C.w, x, y, 9, 4); g.E(C.w, x - 4, y - 3, 5, 4); g.E(C.w, x + 4, y - 4, 6, 5); };
const speck = (g, col, x, y, w, h, n) => { let s = 7 + x + y; for (let i = 0; i < n; i++) { s = (s * 73 + 41) % 9973; const a = x + s % w; s = (s * 73 + 41) % 9973; g.R(col, a, y + s % h, 2, 1); } };
const BG = {
  map(g) {
    const { R, E, P, L } = g; R('#2b8fa8', 0, 0, W, H); for (let i = 0; i < 60; i++) R('#5cc0cf', (i * 67) % W, (i * 41) % H, 7, 1);
    E('#1f7590', 120, 94, 108, 76); E('#ffe2a3', 120, 90, 104, 74); E('#8fdc8a', 120, 87, 96, 66); E('#6cc878', 150, 72, 58, 38); speck(g, '#5bb56c', 40, 40, 160, 100, 80);
    // vịnh khoét, sông, đường mòn
    E('#ffe2a3', 46, 140, 44, 28); E('#2b8fa8', 38, 148, 38, 25); R('#5cc0cf', 20, 140, 12, 1); R('#5cc0cf', 42, 150, 10, 1);
    L('#4fb3d9', 158, 20, 150, 60, 9); L('#4fb3d9', 150, 60, 176, 100, 9); L('#4fb3d9', 176, 100, 172, 162, 9);
    [[66, 116, 100, 96], [100, 96, 86, 58], [100, 96, 128, 126], [100, 96, 150, 84], [168, 82, 206, 68]].forEach(a => { L('#fff0bf', ...a, 4); });
    R(C.br, 144, 80, 24, 8); [0, 1, 2, 3].forEach(i => R(C.bn, 146 + i * 6, 80, 1, 8));
    [[60, 40], [44, 58], [112, 34], [132, 46], [104, 70], [196, 104], [210, 90], [190, 126]].forEach(p => tree(g, p[0], p[1], .8));
    // hang tím
    E('#6d5a96', 206, 56, 20, 17, 0, 62); E('#8a76b5', 202, 50, 12, 9); E(C.k, 206, 60, 8, 9, 0, 62);
    // nhà mây
    R(C.cr, 114, 118, 28, 18); P('#49b6a6', [[108, 119], [148, 119], [136, 104], [120, 104]]); R('#9a5a7a', 124, 125, 8, 11); E(C.w, 144, 104, 6, 4); E(C.w, 149, 101, 4, 3);
    // tháp đá phủ sương (vùng sau)
    [[84, 22], [96, 18], [90, 28]].forEach(p => E('#e7f1f2', p[0], p[1], 14, 5));
  },
  do(g) {
    const { R, E, P } = g; R('#7ad0e8', 0, 0, W, 78); R('#a7e4ee', 0, 50, W, 28); puff(g, 96, 22); puff(g, 168, 34); R('#2b9bb8', 0, 78, W, 30); for (let i = 0; i < 30; i++) R('#7fd4e0', (i * 53) % W, 80 + (i * 7) % 26, 9, 1);
    R('#fff7da', 0, 107, W, 3); R('#ffdf9c', 0, 110, W, 66); speck(g, '#eebf73', 0, 112, W, 62, 70); g.L(C.bn, 214, 112, 220, 58, 4);
    [[-16, -4], [16, -2], [-10, 8], [12, 9]].forEach(d => { P(C.gd, [[221, 58], [221 + d[0], 58 + d[1] - 4], [221 + d[0] * 1.4, 62 + d[1]]]); });
    R('#f7a6b8', 58, 124, 124, 46); for (let i = 0; i < 12; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) R('#ffe3e6', 60 + i * 10, 126 + j * 9, 10, 9);
  },
  viec(g) { const { R, E } = g; R('#ffd9b8', 0, 0, W, 96); R('#ffc4b0', 0, 60, W, 36); E('#8fd6a8', 40, 104, 80, 30); E('#6cc89a', 190, 106, 90, 36); R('#8fdc7a', 0, 98, W, 78); speck(g, '#5fbf62', 0, 104, W, 70, 110); puff(g, 50, 26); puff(g, 190, 20); tree(g, 26, 98, 1.5); tree(g, 216, 94, 1.8); [[60, 150], [184, 140], [46, 126], [204, 164]].forEach((p, i) => { E(i % 2 ? C.pk : C.w, p[0], p[1], 3); R(C.ye, p[0], p[1], 1, 1); R(C.gd, p[0], p[1] + 4, 1, 4); }); E('#7ccc6b', 120, 156, 46, 8); },
  cam(g) { const { R, E } = g; R('#ffe6cf', 0, 0, W, 112); for (let i = 0; i < 20; i++) R('#ffd8bd', i * 13, 0, 5, 112); R('#49b6a6', 0, 108, W, 5); R('#d99a6c', 0, 113, W, 63); for (let i = 0; i < 5; i++) R('#b97a50', 0, 113 + i * 13, W, 1); R(C.bn, 88, 20, 64, 48); R('#8fd6ee', 91, 23, 58, 42); E(C.w, 108, 40, 9, 4); E(C.w, 132, 50, 8, 3); R(C.bn, 119, 23, 2, 42); R(C.bn, 91, 43, 58, 2); },
  cau(g) { const { R, E, L } = g; R('#bfe8f5', 0, 0, W, 90); puff(g, 60, 24); puff(g, 150, 16); E('#7cc9a0', 120, 96, 110, 26); R('#3fa7cf', 0, 98, W, 78); for (let i = 0; i < 40; i++) R('#8fdcf0', (i * 59) % W, 100 + (i * 13) % 74, 10, 1); E('#6cc878', 8, 150, 62, 60); E('#6cc878', 234, 150, 62, 60); E('#a5e887', 4, 146, 54, 50); E('#a5e887', 238, 146, 54, 50); tree(g, 20, 88, 1.3); tree(g, 222, 90, 1.3); },
  hon(g) { const { R, E, P } = g; R('#241640', 0, 0, W, H); E('#38255e', 120, 92, 112, 78); E('#4a3378', 120, 104, 88, 58); for (let i = 0; i < 9; i++) P('#1a0f30', [[i * 28 - 6, 0], [i * 28 + 16, 0], [i * 28 + 5, 18 + (i * 17) % 22]]); R('#2c1b4d', 0, 152, W, 24); [[30, 146, '#58e0c8'], [206, 148, '#ff8fd0'], [54, 154, '#ff8fd0'], [184, 156, '#58e0c8']].forEach(p => { P(p[2], [[p[0] - 5, p[1] + 10], [p[0], p[1] - 12], [p[0] + 5, p[1] + 10]]); R(C.w, p[0] - 1, p[1] - 4, 1, 6); }); for (let i = 0; i < 22; i++) R('#c9b6ff', (i * 71) % W, 24 + (i * 37) % 110, 1, 1); },
  dem(g) { const { R, E } = g; R('#1b1238', 0, 0, W, H); R('#261a4d', 0, 50, W, 60); for (let i = 0; i < 40; i++) R(i % 5 ? '#8a7ac0' : C.w, (i * 73) % W, (i * 29) % 84, 1, 1); E('#2d2358', 50, 120, 80, 30); E('#2d2358', 200, 118, 90, 34); R('#2f4a5e', 0, 118, W, 58); speck(g, '#3e6070', 0, 122, W, 52, 80); }
};
const bg = id => once('b' + id, () => { const c = mkc(W, H); BG[id](pen(c.getContext('2d'))); return c; });

/* ---------- đồ trang trí nhà ---------- */
const DECO = {
  tham: { n: 'Thảm mây', p: 8, d: g => { g.E('#49b6a6', 120, 152, 62, 15); g.E('#bfeee2', 120, 152, 54, 11); g.E('#49b6a6', 120, 152, 40, 7); } },
  rem: { n: 'Rèm cửa', p: 10, d: g => { g.R(C.vd, 80, 15, 80, 4); g.P(C.pk, [[84, 19], [104, 19], [90, 46], [94, 70], [84, 70]]); g.P(C.pk, [[156, 19], [136, 19], [150, 46], [146, 70], [156, 70]]); } },
  cay: { n: 'Cây dừa cạn', p: 12, d: g => { g.R(C.or, 14, 122, 22, 20); g.R(C.od, 12, 119, 26, 5); g.E(C.gd, 25, 102, 14, 16); g.E(C.gr, 23, 99, 11, 12); [[18, 94], [30, 98], [22, 108]].forEach(p => g.E(C.pk, p[0], p[1], 2)); } },
  ke: { n: 'Kệ sách', p: 14, d: g => { g.R(C.bn, 170, 60, 60, 4); [C.re, C.bl, C.ye, C.gr, C.vi, C.pk, C.or].forEach((c, i) => g.R(c, 174 + i * 7, 42 + i % 3 * 2, 6, 18 - i % 3 * 2)); } },
  den: { n: 'Đèn sứa', p: 16, d: g => { g.R(C.k, 40, 0, 1, 26); g.E(C.vl, 40, 38, 14, 12, 0, 40); g.E(C.w, 36, 33, 3, 2); [30, 36, 42, 48].forEach((a, i) => g.L(C.pk, a, 41, a + (i % 2 ? 2 : -2), 54)); } },
  giuong: { n: 'Giường vỏ sò', p: 22, d: g => { g.E('#ff9ebb', 202, 112, 30, 26, 0, 124); for (let i = -2; i < 3; i++) g.L('#e0708f', 202, 122, 202 + i * 12, 90); g.R(C.w, 172, 120, 62, 14); g.R(C.vl, 190, 120, 44, 16); g.R(C.bn, 172, 136, 62, 5); } }
};
const deco = id => once('d' + id, () => outlined(W, H, g => DECO[id].d(g)));
const url = c => once('u' + (c._id = c._id || Math.random()), () => c.toDataURL());
