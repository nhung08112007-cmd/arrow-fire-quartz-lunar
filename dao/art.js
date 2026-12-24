'use strict';
/* ===== Đảo Gọi Tên – hình pixel gốc, vẽ bằng lệnh hình khối ===== */
const C = { k: '#553058', w: '#fffaf0', cr: '#ffe9c9', vi: '#a98be8', vd: '#7f5fc7', vl: '#cdb8ff', gr: '#58c48a', gd: '#2f8f6b', gl: '#a5e887',
  re: '#f0506e', rd: '#b52f55', or: '#ff9a4d', od: '#d9682c', ye: '#ffd34d', yd: '#e0a02a', bl: '#5aa9f0', bd: '#3a6fc4', ll: '#b8e4ff', pk: '#ff9ebb', pl: '#ffd0dc', br: '#a8683f', bn: '#74432f', gy: '#b9b3c9', gg: '#827a9c' };
const W = 240, H = 216, TOP = 40;   // cảnh cao 216: 40 dòng trời + 176 dòng sân khấu
const MH = 270;                    // bản đồ cao hơn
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
/* vỏ sò giữ những danh từ không có hình; biểu tượng của máy được thu nhỏ thành hình pixel */
const HUE = ['#ff9ebb', '#ffd34d', '#7dd3c0', '#8ec5ff', '#cdb8ff', '#ffb366'];
const shell = (n, open) => once('sh' + n + open, () => outlined(26, 26, ({ E, L, R }) => { const c = HUE[n % 6]; if (open) { E(c, 13, 7, 10, 6, 0, 10); E('#fffaf0', 13, 13, 9, 3); E(C.w, 13, 12, 4); R('#e8defd', 14, 13, 2, 2); E(c, 13, 20, 11, 5, 15); } else { E(c, 13, 17, 11, 13, 0, 19); [-8, -4, 0, 4, 8].forEach(d => L('#ffffff', 13, 19, 13 + d, 7 + Math.abs(d) * .7)); E(c, 13, 20, 7, 3); } }));
function emoji(e) {
  return once('em' + e, () => { const b = mkc(120, 120), y = b.getContext('2d'); y.font = '88px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; y.textAlign = 'center'; y.textBaseline = 'middle'; y.fillText(e.replace(/\ufe0f/g, '') + '\ufe0f', 60, 64);
    const s = mkc(26, 26), x = s.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, 26, 26); const im = x.getImageData(0, 0, 26, 26), a = im.data; for (let i = 0; i < a.length; i += 4) { a[i + 3] = a[i + 3] > 110 ? 255 : 0; for (let j = 0; j < 3; j++) a[i + j] = Math.min(255, Math.round(a[i + j] / 24) * 24); } x.putImageData(im, 0, 0);
    return outlined(26, 26, g => g.x.drawImage(s, 0, 0)); });
}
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
const seed = n => () => (n = (n * 16807) % 2147483647) / 2147483647;
/* chuyển màu bằng chấm xen kẽ */
function grad({ R }, cols, y0, y1, x0 = 0, x1 = W) { const n = cols.length, h = (y1 - y0) / n; cols.forEach((c, i) => { R(c, x0, y0 + i * h, x1 - x0, h + 1); if (i) for (let r = 0; r < 3; r++) for (let x = x0 + (r % 2) * 2; x < x1; x += r === 2 ? 8 : 4) R(c, x, y0 + i * h - 2 - r * 2, 2, 1); }); }
function cloud({ E, R }, x, y, s = 1, lo = '#d9ecff') { [[0, 0, 13, 6], [-11, 3, 8, 5], [12, 3, 9, 5], [-4, -5, 8, 7], [6, -7, 8, 8]].forEach(p => E(lo, x + p[0] * s, y + (p[1] + 2) * s, p[2] * s, p[3] * s)); [[0, -1, 12, 5], [-11, 2, 7, 4], [12, 2, 8, 4], [-4, -6, 7, 6], [6, -8, 7, 7]].forEach(p => E('#ffffff', x + p[0] * s, y + p[1] * s, p[2] * s, p[3] * s)); }
function tree({ E, R }, x, y, s = 1, tone = 0) { const t = [['#2f8a78', '#4fb58c', '#86d99a', '#c6f2b0'], ['#d9688a', '#f591a9', '#ffb9c6', '#ffe0e2'], ['#d98a3f', '#f5b055', '#ffd27d', '#fff0b8']][tone]; R('#6b4157', x - 2 * s, y - 2, 4 * s + 1, 8 * s + 2); R('#a06a62', x - 1 * s, y - 2, 1.5 * s, 8 * s); [[0, -9, 11, 10], [-6, -5, 7, 7], [6, -5, 7, 7]].forEach(p => E('#553058', x + p[0] * s, y + p[1] * s, p[2] * s + 1, p[3] * s + 1)); [[0, -9, 11, 10], [-6, -5, 7, 7], [6, -5, 7, 7]].forEach(p => E(t[0], x + p[0] * s, y + p[1] * s, p[2] * s, p[3] * s)); [[-1, -11, 9, 8], [-6, -7, 5, 5], [5, -7, 6, 5]].forEach(p => E(t[1], x + p[0] * s, y + p[1] * s, p[2] * s, p[3] * s)); E(t[2], x - 3 * s, y - 14 * s, 5 * s, 4 * s); E(t[3], x - 4 * s, y - 16 * s, 2 * s, 1.4 * s); }
function bush({ E }, x, y, s = 1) { [[-7, 0, 6], [7, 0, 6], [0, -3, 8]].forEach(p => E('#553058', x + p[0] * s, y + p[1] * s, p[2] * s + 1, p[2] * .8 * s + 1)); [[-7, 0, 6], [7, 0, 6], [0, -3, 8]].forEach(p => E('#4fb58c', x + p[0] * s, y + p[1] * s, p[2] * s, p[2] * .8 * s)); E('#86d99a', x - 2 * s, y - 6 * s, 4 * s, 2 * s); }
function flower({ R }, x, y, c) { R('#3f9d78', x, y + 2, 1, 4); R('#3f9d78', x + 1, y + 4, 2, 1); R(c, x - 2, y - 1, 5, 3); R(c, x - 1, y - 2, 3, 5); R('#ffe27a', x, y, 1, 1); }
function tufts({ R }, x, y, w, h, n, col = '#62b87c', k = 5) { const r = seed(k + 3); for (let i = 0; i < n; i++) { const a = x + r() * w, b = y + r() * h; R(col, a, b, 1, 2); R(col, a + 2, b - 1, 1, 3); R(col, a + 4, b, 1, 2); } }
function mush({ E, R }, x, y, c, s = 1) { R('#fff3dc', x - 2 * s, y - 4 * s, 4 * s, 7 * s); E('#553058', x, y - 5 * s, 8 * s + 1, 6 * s + 1, 0, y - 3 * s); E(c, x, y - 5 * s, 8 * s, 6 * s, 0, y - 4 * s); E('#fff', x - 3 * s, y - 7 * s, 1.5 * s, 1 * s); E('#fff', x + 3 * s, y - 6 * s, 1 * s); }
function water({ R }, x, y, w, h, n, col = '#d5f7f4', k = 9) { const r = seed(k); for (let i = 0; i < n; i++) { const a = x + r() * w, b = y + r() * h, l = 4 + r() * 9; R(col, a, b, l, 1); R(col, a + l, b - 1, 3, 1); } }
const BG = {
  map(g) {
    const { R, E, P, L } = g; grad(g, ['#8fe0e0', '#7dd3dc', '#6cc5d8', '#62b8d4'], 0, MH); water(g, 0, 0, W, MH, 80, '#b5efec');
    const land = [[118, 92, 98, 66], [92, 160, 80, 70], [156, 176, 72, 66], [186, 110, 44, 56], [60, 106, 44, 48]], blob = (c, d, dy = 0) => land.forEach(e => E(c, e[0], e[1] + dy, e[2] + d, e[3] + d));
    blob('#d9fbf4', 9, 5); blob('#a4e8e6', 6, 5); blob('#553058', 1, 10); blob('#c98f6b', 0, 9); blob('#e8b583', 0, 5); blob('#553058', 1); blob('#ffeab8', 0); blob('#7ccf88', -6); blob('#a3e495', -8, -2);
    const r = seed(77); for (let i = 0; i < 26; i++) E('#94db8d', 40 + r() * 160, 60 + r() * 150, 5 + r() * 9, 2 + r() * 3); tufts(g, 34, 50, 170, 160, 70, '#6fc281', 4);
    // vịnh
    E('#ffeab8', 24, 196, 54, 38); E('#e9fff9', 16, 202, 48, 33); E('#7dd3dc', 13, 204, 45, 31); water(g, 0, 184, 46, 40, 10, '#d5f7f4', 3);
    // sông và thác
    [['#553058', 12], ['#e9fff9', 10], ['#74cbe0', 7]].forEach(([c, t]) => { L(c, 160 - t / 2, 34, 146 - t / 2, 76, t); L(c, 146 - t / 2, 76, 178 - t / 2, 128, t); L(c, 178 - t / 2, 128, 164 - t / 2, 236, t); }); water(g, 150, 60, 20, 60, 5, '#fff');
    // đường
    [['#d9ab78', 7], ['#ffeab8', 5]].forEach(([c, t]) => [[52, 170, 96, 150], [96, 150, 84, 84], [96, 150, 126, 176], [96, 150, 154, 112], [174, 110, 208, 86]].forEach(a => L(c, a[0], a[1], a[2], a[3], t)));
    // đồi hồng
    E('#553058', 78, 72, 35, 27, 0, 78); E('#6fc281', 78, 72, 34, 26, 0, 78); E('#a3e495', 74, 66, 26, 18, 0, 78); E('#cdf5ae', 68, 56, 13, 5); [[52, 68], [58, 80], [102, 74]].forEach(p => tree(g, p[0], p[1], .75, 1));
    // rừng
    [[118, 42], [134, 50], [106, 54], [122, 60], [136, 68], [184, 58], [196, 134], [208, 146], [194, 152], [206, 164], [40, 118], [30, 130], [46, 132], [66, 114], [186, 198], [198, 188], [110, 214], [92, 206], [76, 216]].forEach((p, i) => tree(g, p[0], p[1], .72, i % 7 === 3 ? 2 : 0));
    // cầu
    R('#553058', 148, 100, 32, 13); R('#d08a5e', 149, 101, 30, 11); for (let i = 0; i < 6; i++) R('#a86550', 153 + i * 5, 101, 1, 11); R('#f4bd86', 149, 101, 30, 2);
    // hang
    E('#553058', 206, 78, 23, 22, 0, 88); E('#9a83c9', 206, 78, 22, 21, 0, 87); E('#bfa8e8', 200, 68, 13, 9); E('#553058', 207, 86, 10, 13, 0, 87); E('#ff9fc8', 207, 88, 3, 5, 0, 87); [[186, 86, '#8ef0dc'], [226, 87, '#ff9fc8']].forEach(p => P(p[2], [[p[0] - 3, p[1]], [p[0], p[1] - 11], [p[0] + 3, p[1]]]));
    // nhà mây
    R('#553058', 107, 166, 40, 27); R('#fff3dc', 108, 167, 38, 25); R('#f2d3b8', 108, 188, 38, 4); [[108, 162, 9], [120, 155, 11], [134, 155, 11], [146, 162, 9]].forEach(p => E('#553058', p[0], p[1], p[2] + 1, p[2] * .8 + 1)); [[108, 162, 9], [120, 155, 11], [134, 155, 11], [146, 162, 9], [127, 161, 14]].forEach(p => E('#ffc2cf', p[0], p[1], p[2], p[2] * .8)); [[118, 151, 6], [133, 151, 6]].forEach(p => E('#ffe0e4', p[0], p[1], p[2], 3)); R('#9b5f86', 122, 177, 10, 15); R('#ffe27a', 129, 184, 1, 2); [[112, 173], [136, 173]].forEach(p => { R('#553058', p[0], p[1], 8, 8); R('#a8ecf2', p[0] + 1, p[1] + 1, 6, 6); }); for (let i = 0; i < 6; i++) flower(g, 104 + i * 9 + (i > 1 ? 6 : 0), 197 + i % 2 * 2, i % 2 ? '#ff9fb5' : '#fff');
    mush(g, 140, 216, '#f5788c', .8); mush(g, 150, 220, '#ffb45c', .6); [[60, 186], [70, 194], [150, 142], [100, 122], [120, 104], [64, 146]].forEach((p, i) => flower(g, p[0], p[1], ['#ff9fb5', '#fff', '#c6a8f5'][i % 3]));
    // thuyền ngoài khơi, đảo đá, mây
    P('#553058', [[8, 240], [36, 240], [30, 250], [13, 250]]); P('#e0876a', [[10, 241], [34, 241], [29, 248], [14, 248]]); P('#fff8ea', [[22, 218], [22, 238], [34, 238]]); P('#ffc2cf', [[19, 222], [19, 238], [9, 238]]); cloud(g, 24, 26, .9); cloud(g, 214, 24, .8); cloud(g, 216, 250, 1);
  },
  do(g) {
    const { R, E, P, L } = g; grad(g, ['#8fd3f5', '#a9e0f7', '#c4ecf6', '#e2f7f0', '#fff3dc'], 0, 120); cloud(g, 118, 34, 1.4); cloud(g, 52, 88, .9); cloud(g, 176, 96, .8);
    E('#a5d9d0', 178, 120, 34, 12, 0, 120); E('#8accc6', 200, 120, 26, 18, 0, 120); grad(g, ['#58bcd6', '#6dcbdb', '#8bdadf', '#b0ebe4'], 118, 150); water(g, 0, 121, W, 26, 34, '#e9fffb');
    for (let x = 0; x < W; x += 2) { const y = 149 + Math.sin(x / 13) * 2; R('#ffffff', x, y - 1, 2, 4); R('#f2cf95', x, y + 3, 2, 3); } for (let x = 0; x < W; x += 2) R('#ffe6b0', x, 155 + Math.sin(x / 13) * 2, 2, 64); const r = seed(5); for (let i = 0; i < 90; i++) R(i % 3 ? '#f5d192' : '#fff5d2', r() * W, 158 + r() * 58, 2, 1);
    // cây dừa hai bên
    [[232, 1, 160], [8, -1, 158]].forEach(([x, d, y]) => { for (let i = 0; i < 70; i++) { const a = x + d * Math.sin(i / 32) * 5; R('#553058', a - 4, y - i, 8, 1); R(i % 7 < 2 ? '#a86550' : '#d08a5e', a - 3, y - i, 6, 1); } const tx = x + d * 4, ty = y - 71; [[-30, 8], [-24, -9], [-8, -16], [10, -16], [24, -8], [30, 8]].forEach(v => { for (const [c, o] of [['#553058', 2], ['#3f9d78', 0], ['#79d08f', -2]]) for (let i = 0; i <= 14; i++) { const u = i / 14; E(c, tx + v[0] * u, ty + v[1] * u + u * u * 9 + (o < 0 ? -1 : 0), Math.max(.5, 4 * (1 - u) + 1 + o * .5), Math.max(.5, 2.4 * (1 - u) + 1 + o * .5)); } }); E('#a86550', tx - 3, ty + 4, 3); E('#a86550', tx + 4, ty + 5, 3); });
    // khăn dã ngoại
    R('#d99a86', 56, 164, 130, 50); R('#fffaf0', 54, 162, 130, 50); for (let i = 0; i < 13; i++) for (let j = 0; j < 5; j++) { if (i % 2) R('#ffb9c640', 54 + i * 10, 162 + j * 10, 10, 10); if (j % 2) R('#ffb9c680', 54 + i * 10, 162 + j * 10, 10, 10); if (i % 2 && j % 2) R('#ff9fb5', 54 + i * 10, 162 + j * 10, 10, 10); } for (let i = 0; i < 26; i++) R('#ff9fb5', 54 + i * 5, 211, 3, 3);
    [[16, 208], [226, 210], [194, 206]].forEach((p, i) => { E('#553058', p[0], p[1], 5, 4); E(i % 2 ? '#c6a8f5' : '#ffb9c6', p[0], p[1], 4, 3); R('#fff', p[0] - 1, p[1] - 2, 1, 4); });
  },
  viec(g) {
    const { R, E, L } = g; grad(g, ['#ffc6b8', '#ffd6bd', '#ffe6c4', '#fff3d2'], 0, 116); cloud(g, 44, 46, 1.3, '#ffe0d6'); cloud(g, 190, 30, 1.6, '#ffe0d6'); cloud(g, 128, 74, .7, '#ffe0d6');
    E('#bfe3cf', 60, 132, 90, 36); E('#a8dcc0', 190, 134, 100, 44); E('#8fd6a5', 110, 150, 120, 34); E('#cdf5c0', 96, 140, 60, 14); [[96, 118], [110, 114], [150, 118], [162, 122]].forEach((p, i) => tree(g, p[0], p[1], .5, i % 2));
    grad(g, ['#8fdb8c', '#9ee38f', '#b3ec9a'], 136, H); tufts(g, 0, 142, W, 70, 80);
    // hàng rào
    for (let i = 0; i < 16; i++) { if (i > 5 && i < 10) continue; const x = i * 16; R('#553058', x, 128, 8, 20); R('#fffaf0', x + 1, 129, 6, 18); R('#ead9d0', x + 5, 129, 2, 18); R('#553058', x + 8, 134, 8, 5); R('#fffaf0', x + 8, 135, 8, 3); }
    tree(g, 26, 140, 2.1, 1); tree(g, 216, 138, 2.3); bush(g, 60, 146); bush(g, 184, 146, .9); const r = seed(31); for (let i = 0; i < 30; i++) { const x = r() * W, y = 156 + r() * 54; if (Math.abs(x - 120) > 56 || y > 204) flower(g, x, y, ['#ff9fb5', '#fff', '#c6a8f5', '#ffb45c'][i % 4]); }
    E('#7ccf83', 120, 194, 50, 10); E('#c8f3a8', 120, 193, 44, 7); mush(g, 202, 186, '#f5788c', 1.1); mush(g, 40, 196, '#ffb45c', .9);
  },
  cam(g) {
    const { R, E, P } = g; R('#ffe9d6', 0, 0, W, 150); for (let i = 0; i < 20; i++) { R('#ffdcc8', i * 24, 0, 12, 150); for (let j = 0; j < 7; j++) { R('#ff9fb5', i * 24 + 5, 24 + j * 20, 3, 1); R('#ff9fb5', i * 24 + 6, 23 + j * 20, 1, 3); } }
    R('#553058', 0, 0, W, 13); R('#b9745c', 0, 0, W, 11); R('#d8966f', 0, 0, W, 3); [0, 78, 156, 234].forEach(x => { R('#553058', x - 5, 0, 12, 150); R('#b9745c', x - 4, 0, 10, 150); R('#d8966f', x - 4, 0, 3, 150); });
    // chân tường gỗ
    R('#553058', 0, 122, W, 1); R('#d8966f', 0, 123, W, 27); for (let i = 0; i < 16; i++) { R('#b9745c', i * 16, 123, 1, 27); R('#f0bb8c', i * 16 + 1, 125, 2, 22); } R('#f0bb8c', 0, 123, W, 3); R('#553058', 0, 149, W, 2);
    // sàn
    for (let j = 0; j < 5; j++) { R(j % 2 ? '#f2c79a' : '#edbd8e', 0, 151 + j * 13, W, 13); R('#cf9670', 0, 163 + j * 13, W, 1); for (let i = 0; i < 5; i++) R('#cf9670', i * 56 + (j % 2) * 28, 151 + j * 13, 1, 12); }
    // cửa sổ
    R('#553058', 86, 56, 66, 54); R('#d8966f', 87, 57, 64, 52); R('#553058', 91, 61, 56, 44); grad(g, ['#8fd3f5', '#b5e6f7', '#def6ee'], 62, 104, 92, 146); cloud(g, 108, 78, .7); E('#8fd6a5', 130, 106, 20, 12, 0, 103); E('#b3ec9a', 104, 108, 18, 12, 0, 103); R('#d8966f', 117, 61, 4, 44); R('#d8966f', 91, 81, 56, 4); R('#553058', 82, 108, 74, 6); R('#f0bb8c', 83, 109, 72, 4); [94, 104, 136, 144].forEach((x, i) => flower(g, x, 102, i % 2 ? '#fff' : '#ff9fb5'));
    // tranh lá, giá treo
    R('#553058', 10, 66, 26, 22); R('#ffe27a', 11, 67, 24, 20); R('#fffaf0', 14, 70, 18, 14); E('#86d99a', 20, 76, 4, 3); E('#4fb58c', 26, 77, 4, 3); R('#3f9d78', 23, 77, 1, 6);
  },
  cau(g) {
    const { R, E, P, L } = g; grad(g, ['#a6dcf7', '#c0e9f7', '#dcf5ee', '#fff6dd'], 0, 128); cloud(g, 60, 34, 1.5); cloud(g, 186, 54, 1.1); P('#c9c0ec', [[64, 130], [104, 62], [144, 130]]); P('#e3dcfa', [[92, 82], [104, 62], [117, 83], [108, 80], [102, 87]]); P('#d8d0f3', [[112, 130], [150, 78], [190, 130]]); E('#a8dcc0', 120, 136, 120, 18);
    [70, 84, 100, 116, 132, 148, 166].forEach((x, i) => tree(g, x, 134 + i % 2 * 3, .7, i === 3 ? 1 : 0));
    grad(g, ['#66c0dc', '#79cde0', '#94dce4', '#b0e9e6'], 138, H); water(g, 40, 142, 160, 70, 36, '#eafffb');
    [[0, 1], [W, -1]].forEach(([x, d]) => { E('#553058', x, 200, 63, 63); E('#c98f6b', x, 200, 62, 62); E('#e8b583', x - d * 3, 196, 60, 58); E('#553058', x - d * 3, 183, 61, 50); E('#7ccf88', x - d * 3, 182, 60, 49); E('#a3e495', x - d * 6, 178, 56, 44); });
    tufts(g, 0, 150, 42, 60, 16); tufts(g, 196, 150, 42, 60, 16); tree(g, 16, 138, 1.7, 1); tree(g, 226, 138, 1.7); flower(g, 20, 176, '#fff'); flower(g, 34, 190, '#ff9fb5'); flower(g, 214, 180, '#c6a8f5'); mush(g, 222, 200, '#f5788c');
    [[86, 204], [104, 208], [158, 206]].forEach((p, i) => { E('#3f9d78', p[0], p[1] + 1, 9, 3); E('#86d99a', p[0], p[1], 8, 2); if (i) { E('#ff9fb5', p[0], p[1] - 2, 3, 2); E('#ffe0e2', p[0], p[1] - 3, 1); } }); [[68, 178], [174, 176]].forEach(p => [0, 4, 8].forEach((d, i) => { R('#3f9d78', p[0] + d, p[1] - i % 2 * 5, 1, 24); R('#a86550', p[0] + d - 1, p[1] - i % 2 * 5 - 5, 3, 7); }));
  },
  hon(g) {
    const { R, E, P } = g; grad(g, ['#5b4391', '#7354a8', '#9168bd', '#b57fcb', '#d79ad2'], 0, 196); E('#e8b4dc', 120, 150, 70, 40); E('#f6cfe6', 120, 156, 46, 26);
    [[-6, 60, 46], [26, 34, 26], [58, 20, 20], [186, 22, 22], [216, 36, 26], [246, 60, 46]].forEach(p => { E('#3d2b68', p[0], p[1] - 10, p[2], p[1] * 1.1); }); for (let i = 0; i < 11; i++) { const x = i * 24, h = 26 + (i * 17) % 24; P('#3d2b68', [[x - 10, 0], [x + 12, 0], [x + 1, h]]); P('#5b4391', [[x - 4, 0], [x + 1, 0], [x, h - 8]]); }
    E('#3d2b68', 20, 214, 80, 26); E('#3d2b68', 220, 214, 80, 26); R('#4d377f', 0, 200, W, 16); E('#6a4fa0', 120, 206, 90, 10);
    const cr = (x, y, h, a, b) => { P('#553058', [[x - 7, y + 1], [x - 6, y - h * .6], [x, y - h - 2], [x + 6, y - h * .6], [x + 7, y + 1]]); P(a, [[x - 5, y], [x - 5, y - h * .6], [x, y - h], [x + 5, y - h * .6], [x + 5, y]]); P(b, [[x - 4, y], [x - 4, y - h * .6], [x, y - h], [x, y]]); R('#fff', x - 3, y - h * .5, 1, h * .3); };
    cr(20, 196, 34, '#58cfc0', '#a5f5e4'); cr(33, 200, 20, '#f585b5', '#ffc4dc'); cr(8, 202, 22, '#f585b5', '#ffc4dc'); cr(222, 196, 36, '#f585b5', '#ffc4dc'); cr(208, 201, 20, '#58cfc0', '#a5f5e4'); cr(235, 203, 20, '#ffc65c', '#fff0b0'); mush(g, 52, 204, '#8ef0dc', .9); mush(g, 188, 206, '#ffc65c', .9);
    const r = seed(12); for (let i = 0; i < 36; i++) { const x = r() * W, y = 30 + r() * 150; R('#fff', x, y, 1, 1); if (i % 5 === 0) { R('#fff3b8', x - 1, y, 3, 1); R('#fff3b8', x, y - 1, 1, 3); } }
  },
  dem(g) {
    const { R, E, P } = g; grad(g, ['#3c3274', '#4b3f8a', '#6250a0', '#8064b0', '#a57bbb'], 0, 160); const r = seed(8); for (let i = 0; i < 60; i++) R(i % 4 ? '#c9bdf0' : '#fff', r() * W, r() * 110, 1, 1); [[60, 60], [150, 30], [204, 84]].forEach(p => { R('#fff', p[0] - 2, p[1], 5, 1); R('#fff', p[0], p[1] - 2, 1, 5); });
    E('#7765b3', 188, 40, 27); E('#fff3b8', 188, 40, 19); E('#ffe08a', 193, 45, 6, 5); E('#ffe08a', 181, 34, 3); E('#ffe08a', 184, 49, 2);
    E('#54478f', 50, 164, 90, 38); E('#5f509c', 200, 164, 96, 42); [[16, 144], [32, 138], [76, 142], [168, 140], [200, 136], [226, 142]].forEach(p => { P('#453a7c', [[p[0] - 9, p[1] + 14], [p[0], p[1] - 14], [p[0] + 9, p[1] + 14]]); });
    grad(g, ['#47668c', '#4d7590', '#568595'], 156, H); tufts(g, 0, 160, W, 52, 60, '#6fa3a4'); const q = seed(3); for (let i = 0; i < 12; i++) flower(g, q() * W, 166 + q() * 40, i % 2 ? '#b9a5e8' : '#e8a5c8');
  }
};
const bg = id => once('b' + id, () => { const c = mkc(W, id === 'map' ? MH : H); BG[id](pen(c.getContext('2d'))); return c; });

/* ---------- đồ trang trí nhà ---------- */
const DECO = {
  tham: { n: 'Thảm mây', p: 8, d: g => { g.E('#49b6a6', 120, 152, 62, 15); g.E('#bfeee2', 120, 152, 54, 11); g.E('#49b6a6', 120, 152, 40, 7); } },
  rem: { n: 'Rèm cửa', p: 10, d: g => { g.R(C.vd, 80, 11, 78, 4); g.P(C.pk, [[84, 15], [106, 15], [91, 44], [95, 68], [84, 68]]); g.P(C.pk, [[154, 15], [132, 15], [147, 44], [143, 68], [154, 68]]); g.R(C.ye, 84, 44, 8, 3); g.R(C.ye, 146, 44, 8, 3); } },
  cay: { n: 'Cây dừa cạn', p: 12, d: g => { g.R(C.or, 14, 122, 22, 20); g.R(C.od, 12, 119, 26, 5); g.E(C.gd, 25, 102, 14, 16); g.E(C.gr, 23, 99, 11, 12); [[18, 94], [30, 98], [22, 108]].forEach(p => g.E(C.pk, p[0], p[1], 2)); } },
  ke: { n: 'Kệ sách', p: 14, d: g => { g.R(C.bn, 170, 60, 60, 4); [C.re, C.bl, C.ye, C.gr, C.vi, C.pk, C.or].forEach((c, i) => g.R(c, 174 + i * 7, 42 + i % 3 * 2, 6, 18 - i % 3 * 2)); } },
  den: { n: 'Đèn sứa', p: 16, d: g => { g.R(C.k, 60, 0, 1, 22); g.E(C.vl, 60, 34, 12, 11, 0, 36); g.E(C.w, 56, 29, 3, 2); [51, 57, 63, 68].forEach((a, i) => g.L(C.pk, a, 37, a + (i % 2 ? 2 : -2), 49)); } },
  giuong: { n: 'Giường vỏ sò', p: 22, d: g => { g.E('#ff9ebb', 202, 112, 30, 26, 0, 124); for (let i = -2; i < 3; i++) g.L('#e0708f', 202, 122, 202 + i * 12, 90); g.R(C.w, 172, 120, 62, 14); g.R(C.vl, 190, 120, 44, 16); g.R(C.bn, 172, 136, 62, 5); } }
};
const deco = id => once('d' + id, () => outlined(W, 176, g => DECO[id].d(g)));
const url = c => once('u' + (c._id = c._id || Math.random()), () => c.toDataURL());
/* ảnh nhỏ của món trang trí: cắt sát phần có hình */
const thumb = id => once('t' + id, () => { const c = deco(id), a = c.getContext('2d').getImageData(0, 0, W, 176).data; let x0 = W, y0 = 176, x1 = 0, y1 = 0; for (let y = 0; y < 176; y++) for (let x = 0; x < W; x++) if (a[(y * W + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const o = mkc(x1 - x0 + 1, y1 - y0 + 1); o.getContext('2d').drawImage(c, -x0, -y0); return o; });
/* khung pixel bo góc cho nút và hộp: viền, sáng trên, tối dưới */
function frameImg(fill, hi, lo, line = C.k) { const c = mkc(18, 18), { R } = pen(c.getContext('2d')); R(line, 2, 0, 14, 18); R(line, 0, 2, 18, 14); R(line, 1, 1, 16, 16); R(fill, 2, 1, 14, 16); R(fill, 1, 2, 16, 14); R(hi, 3, 1, 12, 1); R(hi, 1, 3, 1, 6); R(hi, 2, 2, 1, 1); R(lo, 2, 14, 14, 3); R(lo, 1, 13, 16, 3); R(fill, 3, 13, 12, 1); return `url(${c.toDataURL()})`; }
