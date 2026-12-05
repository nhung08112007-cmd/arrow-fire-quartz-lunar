'use strict';
/* ===== Tiện ích, lưu trữ, sprite, nền cảnh, vòng lặp vẽ ===== */
const $ = s => document.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const rng = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- Lưu trữ ---------- */
const KEY = 'kotoba_machi_v1';
const DEF = () => ({ xp: 0, words: {}, done: {}, opened: { bus: 1 }, place: 'bus', seen: false, set: { romaji: false, vi: true, voice: true, sfx: true, music: false, labels: true } });
let SAVE = (() => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.words) { const d = DEF(); return Object.assign(d, s, { set: Object.assign(d.set, s.set || {}), opened: Object.assign({ bus: 1 }, s.opened || {}) }); }
  } catch (e) { }
  return DEF();
})();
function save() { try { localStorage.setItem(KEY, JSON.stringify(SAVE)); } catch (e) { } }

/* Lặp lại ngắt quãng giấu trong game: hộp 1→6, tới hạn thì từ bị "sương mù" */
const INTV = [0, 10 * 60e3, 864e5, 3 * 864e5, 7 * 864e5, 16 * 864e5, 35 * 864e5];
const isLearned = id => !!SAVE.words[id];
const isDue = id => { const s = SAVE.words[id]; return !!s && Date.now() >= s.due; };
const dueList = () => W.filter(w => isDue(w.id)).sort((a, b) => SAVE.words[a.id].due - SAVE.words[b.id].due);
function learnWord(id) { SAVE.words[id] = { box: 1, due: Date.now() + INTV[1], at: Date.now(), ok: 0, no: 0 }; save(); }
function grade(id, ok) {
  const s = SAVE.words[id]; if (!s) return;
  const due = Date.now() >= s.due;
  if (ok) { s.ok++; if (due) { s.box = Math.min(6, s.box + 1); s.due = Date.now() + INTV[s.box]; } }
  else { s.no++; s.box = Math.max(1, s.box - 1); s.due = Date.now() + 60e3; }
  save();
}

/* ---------- Sprite → canvas ---------- */
const SPR = {}, SIL = {}, URLS = {};
function sprCanvas(id) {
  if (SPR[id]) return SPR[id];
  const rows = S[id], c = document.createElement('canvas'); c.width = rows[0].length; c.height = rows.length;
  const g = c.getContext('2d');
  rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) { const ch = r[x]; if (ch !== '.' && PAL[ch]) { g.fillStyle = PAL[ch]; g.fillRect(x, y, 1, 1); } } });
  return SPR[id] = c;
}
function silCanvas(id, col) {
  const k = id + col; if (SIL[k]) return SIL[k];
  const s = sprCanvas(id), c = document.createElement('canvas'); c.width = s.width; c.height = s.height;
  const g = c.getContext('2d'); g.drawImage(s, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height);
  return SIL[k] = c;
}
function sprURL(id, scale, sil) {
  const k = id + '|' + scale + '|' + (sil || ''); if (URLS[k]) return URLS[k];
  const s = sil ? silCanvas(id, sil) : sprCanvas(id), c = document.createElement('canvas'); c.width = s.width * scale; c.height = s.height * scale;
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(s, 0, 0, c.width, c.height);
  return URLS[k] = c.toDataURL();
}
function drawSpr(g, id, x, y, s, alpha, sil) {
  const c = sil ? silCanvas(id, sil) : sprCanvas(id), w = c.width * s, h = c.height * s;
  if (alpha != null) g.globalAlpha = alpha;
  g.drawImage(c, Math.round(x - w / 2), Math.round(y - h), w, h);
  g.globalAlpha = 1;
}

/* ---------- Công cụ vẽ nền ---------- */
function tools(b) {
  const col = c => PAL[c] || c;
  const R = (c, x, y, w, h) => { b.fillStyle = col(c); b.fillRect(x, y, w, h); };
  const E = (c, cx, cy, rx, ry) => { b.fillStyle = col(c); for (let j = -ry; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j * j) / (ry * ry)))); b.fillRect(cx - w, cy + j, w * 2 + 1, 1); } };
  const O = (c, cx, cy, rx, ry) => { E('k', cx, cy, rx + 1, ry + 1); E(c, cx, cy, rx, ry); };
  const B = (c, x, y, w, h) => { R('k', x, y, w, h); R(c, x + 1, y + 1, w - 2, h - 2); };
  const dith = (x, y, w, h, c1, c2, lvl) => {
    R(c1, x, y, w, h); b.fillStyle = col(c2);
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) {
      const on = lvl === 1 ? (i % 2 === 0 && j % 2 === 0) : lvl === 2 ? (i + j) % 2 === 0 : !(i % 2 === 0 && j % 2 === 0);
      if (on) b.fillRect(i, j, 1, 1);
    }
  };
  return { R, E, O, B, dith };
}
function plus(b, x, y, c) { b.fillStyle = c; b.fillRect(x - 1, y, 3, 1); b.fillRect(x, y - 1, 1, 3); }

const BG = {};
BG.bus = b => {
  const { R, E, O, B, dith } = tools(b), r = rng(7);
  R('d', 0, 0, 320, 34); dith(0, 34, 320, 8, 'd', 'b', 1); dith(0, 42, 320, 8, 'd', 'b', 2); dith(0, 50, 320, 8, 'd', 'b', 3); R('b', 0, 58, 320, 52);
  dith(0, 76, 320, 10, 'b', 'm', 1); dith(0, 86, 320, 10, 'b', 'm', 2); dith(0, 96, 320, 14, 'b', 'm', 3);
  for (let i = 0; i < 46; i++) R('w', Math.floor(r() * 320), Math.floor(r() * 90), 1, 1);
  R('m', 0, 110, 320, 20);
  for (let x = 0; x < 320; x += 3) { const h = 2 + Math.floor(r() * 9); R('m', x, 110 - h, 3, h + 1); }
  for (let i = 0; i < 26; i++) { const x = 4 + Math.floor(r() * 310), y = 112 + Math.floor(r() * 14); R('b', x, y, 1, 1); R('b', x - 1, y + 1, 1, 1); R('b', x + 1, y + 1, 1, 1); }
  R('d', 0, 111, 320, 1); // đường ray xa
  // biển báo trạm
  R('k', 36, 56, 5, 76); R('p', 37, 56, 3, 76); R('k', 24, 124, 28, 6); R('q', 25, 125, 26, 4);
  const sx = 38, sy = 44;
  for (let j = -13; j <= 13; j++) { const w = Math.round(12 * Math.sqrt(Math.max(0, 1 - j * j / 169))); R('k', sx - w - 1, sy + j, w * 2 + 3, 1); }
  for (let j = -12; j <= 12; j++) { const w = Math.round(11 * Math.sqrt(Math.max(0, 1 - j * j / 144))); R(j < -7 || j > 7 ? 'p' : 'w', sx - w, sy + j, w * 2 + 1, 1); }
  B('l', 31, 38, 15, 9); R('d', 33, 46, 4, 2); R('d', 41, 46, 4, 2); R('w', 33, 40, 11, 1);
  B('w', 27, 68, 22, 18); [71, 75, 79, 83].forEach(y => { R('k', 30, y, 12, 1); R('p', 44, y, 2, 1); });
  // cột đồng hồ
  R('k', 175, 100, 5, 30); R('d', 176, 100, 3, 30); R('k', 170, 126, 15, 4);
  // vỉa hè + đường
  R('k', 0, 130, 320, 1); R('p', 0, 131, 320, 4); R('k', 0, 135, 320, 1); R('q', 0, 136, 320, 56);
  for (let i = 0; i < 60; i++) R('p', Math.floor(r() * 316), 140 + Math.floor(r() * 50), 3, 1);
  [[56, 156, 22, 5], [190, 166, 28, 6], [292, 178, 20, 5], [18, 184, 16, 4], [120, 176, 14, 3]].forEach(([cx, cy, rx, ry]) => {
    E('b', cx, cy, rx + 1, ry + 1); E('l', cx, cy, rx, ry); R('w', cx - 4, cy - 1, 5, 1); R('w', cx - 6, cy, 5, 1); R('w', cx + 3, cy - 1, 3, 1);
  });
};
BG.konbini = b => {
  const { R, E, O, B, dith } = tools(b), r = rng(11);
  R('w', 0, 0, 320, 192);
  for (let y = 26; y < 146; y += 12) R('q', 0, y, 320, 1);
  R('p', 0, 0, 320, 22); for (let x = 0; x < 320; x += 16) R('y', x, 18, 8, 4); R('k', 0, 22, 320, 2);
  b.font = '14px DotGothic16, sans-serif'; b.textAlign = 'center'; b.fillStyle = '#fff'; b.strokeStyle = PAL.k; b.lineWidth = 3;
  b.strokeText('コンビニ', 160, 16); b.fillText('コンビニ', 160, 16);
  // sàn caro
  R('k', 0, 145, 320, 1);
  for (let y = 146; y < 192; y += 12) for (let x = 0; x < 320; x += 12) R(((x / 12 + (y - 146) / 12) % 2) ? 'q' : 'w', x, y, 12, 12);
  // tủ lạnh
  B('b', 8, 30, 92, 108); R('l', 12, 34, 84, 100); R('w', 12, 77, 84, 3); R('w', 12, 109, 84, 3); R('w', 16, 38, 2, 22); R('w', 16, 64, 2, 6); R('k', 96, 70, 2, 14);
  R('m', 12, 112, 84, 22); for (let i = 0; i < 6; i++) { R('l', 16 + i * 14, 116, 8, 14); R('w', 18 + i * 14, 118, 4, 3); }
  // kệ
  R('n', 106, 38, 134, 4); R('k', 106, 42, 134, 1); R('q', 108, 43, 130, 98); R('k', 106, 43, 2, 98); R('k', 238, 43, 2, 98);
  [77, 109, 141].forEach(y => { R('k', 106, y, 134, 1); R('n', 106, y + 1, 134, 4); R('k', 106, y + 5, 134, 1); });
  // quầy + poster
  R('y', 252, 44, 52, 34); R('k', 252, 44, 52, 1); R('k', 252, 77, 52, 1); R('k', 252, 44, 1, 34); R('k', 303, 44, 1, 34);
  b.font = '9px DotGothic16, sans-serif'; b.fillStyle = PAL.k; b.fillText('おでん', 278, 58); b.fillText('あったか', 278, 70);
};
BG.konbini.fg = g => {
  const { R, B } = tools(g);
  B('N', 244, 122, 76, 44); R('p', 245, 123, 74, 5); R('n', 245, 150, 74, 15); R('k', 244, 150, 76, 1); B('e', 288, 112, 22, 11); R('l', 291, 114, 16, 6);
};
BG.school = b => {
  const { R, E, O, B, dith } = tools(b), r = rng(5);
  R('w', 0, 0, 320, 192); R('q', 0, 108, 320, 32); R('k', 0, 108, 320, 1);
  for (let x = 0; x < 320; x += 20) R('w', x, 112, 2, 26);
  R('N', 0, 140, 320, 52); R('k', 0, 140, 320, 1);
  for (let y = 152; y < 192; y += 12) R('n', 0, y, 320, 1);
  for (let y = 140; y < 192; y += 12) for (let x = ((y / 12) % 2) * 26; x < 320; x += 52) R('n', x, y, 1, 12);
  // bảng đen
  B('N', 10, 12, 168, 70); R('G', 14, 16, 160, 62); R('N', 10, 80, 168, 5); R('k', 10, 85, 168, 1);
  b.font = '16px DotGothic16, sans-serif'; b.textAlign = 'left'; b.fillStyle = '#fff'; b.fillText('あ い う え お', 24, 42); b.font = '11px DotGothic16, sans-serif'; b.fillText('これは ほん です。', 24, 64);
  R('w', 150, 76, 8, 3); R('q', 160, 77, 6, 2);
  // cửa sổ đêm
  B('N', 196, 12, 112, 56); R('d', 200, 16, 48, 48); R('d', 252, 16, 52, 48); R('N', 248, 16, 4, 48);
  for (let i = 0; i < 14; i++) R('w', 200 + Math.floor(r() * 104), 16 + Math.floor(r() * 46), 1, 1);
  E('y', 276, 30, 7, 7); E('d', 280, 28, 6, 6);
  // kệ
  R('k', 186, 84, 130, 1); R('n', 186, 85, 130, 4); R('k', 186, 89, 130, 1); R('k', 192, 90, 3, 8); R('k', 304, 90, 3, 8);
};
BG.home = b => {
  const { R, E, O, B, dith } = tools(b), r = rng(3);
  R('q', 0, 0, 320, 192);
  for (let x = 0; x < 320; x += 20) R('w', x, 0, 10, 128);
  R('k', 0, 127, 320, 1); R('p', 0, 128, 320, 6); R('k', 0, 134, 320, 1);
  R('N', 0, 135, 320, 57); for (let y = 147; y < 192; y += 12) R('n', 0, y, 320, 1);
  for (let y = 135; y < 192; y += 12) for (let x = ((y / 12) % 2) * 30; x < 320; x += 60) R('n', x, y, 1, 12);
  E('p', 160, 178, 82, 12); E('q', 160, 178, 70, 9); E('w', 160, 178, 52, 6);
  // cửa sổ
  B('N', 18, 12, 74, 56); R('d', 22, 16, 66, 48); R('N', 54, 16, 3, 48); R('N', 22, 38, 66, 3);
  R('p', 10, 8, 10, 64); R('k', 10, 8, 1, 64); R('p', 90, 8, 10, 64); R('k', 99, 8, 1, 64); R('k', 8, 6, 94, 3);
  for (let i = 0; i < 6; i++) R('w', 24 + Math.floor(r() * 62), 18 + Math.floor(r() * 20), 1, 1);
  // kệ treo
  R('k', 150, 60, 118, 1); R('n', 150, 61, 118, 4); R('k', 150, 65, 118, 1); R('k', 156, 66, 3, 8); R('k', 260, 66, 3, 8);
  // thanh móc chìa khóa
  R('n', 108, 88, 40, 4); R('k', 108, 92, 40, 1); R('k', 128, 92, 1, 2);
  // tủ tivi + bàn
  B('n', 24, 112, 64, 30); R('N', 26, 114, 60, 4); R('k', 56, 118, 1, 22); P2(b, 40, 128); P2(b, 70, 128);
  B('N', 230, 112, 86, 6); R('n', 236, 118, 4, 30); R('n', 306, 118, 4, 30); R('k', 235, 118, 1, 30); R('k', 310, 118, 1, 30);
};
function P2(b, x, y) { b.fillStyle = PAL.y; b.fillRect(x, y, 3, 3); }

/* ---------- Bản đồ + màn hình tiêu đề ---------- */
const MAPPOS = { bus: [56, 140], konbini: [112, 76], school: [232, 64], home: [262, 140] };
function drawMap(cv) {
  const b = cv.getContext('2d'); b.imageSmoothingEnabled = false;
  const { R, E, O, B } = tools(b), r = rng(9);
  R('#8fe3b0', 0, 0, 320, 192);
  for (let i = 0; i < 80; i++) { const x = Math.floor(r() * 318), y = Math.floor(r() * 190); R(r() > .5 ? '#fff0f5' : '#ffd86b', x, y, 1, 1); }
  // đường
  R('k', 36, 114, 250, 12); R('q', 37, 115, 248, 10);
  [[56, 126, 140], [112, 90, 114], [232, 78, 114], [262, 126, 140]].forEach(([x, y0, y1]) => { const a = Math.min(y0, y1), h = Math.abs(y1 - y0); R('k', x - 5, a, 10, h); R('q', x - 4, a, 8, h); });
  for (let x = 40; x < 284; x += 12) R('w', x, 119, 6, 1);
  E('b', 170, 164, 31, 11); E('l', 170, 164, 29, 9); R('w', 160, 162, 10, 1); R('w', 164, 165, 8, 1);
  [[20, 40], [60, 30], [28, 90], [180, 30], [300, 30], [300, 100], [20, 170], [300, 176], [100, 150], [210, 170]].forEach(([x, y]) => { O('G', x, y, 8, 7); E('g', x - 2, y - 2, 3, 2); R('n', x - 1, y + 8, 3, 4); });
  // trạm xe buýt
  R('k', 52, 108, 3, -28); R('p', 53, 80, 1, 28); O('w', 54, 78, 6, 7); R('p', 49, 72, 11, 3);
  // konbini
  B('w', 98, 52, 30, 24); R('p', 96, 44, 34, 9); R('k', 96, 52, 34, 1); for (let x = 98; x < 128; x += 8) R('y', x, 48, 4, 4); B('l', 104, 60, 10, 10); B('q', 118, 62, 7, 14);
  // trường
  B('w', 200, 46, 64, 28); R('m', 196, 38, 72, 9); R('k', 196, 46, 72, 1); B('y', 224, 24, 16, 16); R('k', 231, 28, 1, 6); R('k', 231, 33, 4, 1);
  for (let i = 0; i < 4; i++) B('l', 206 + i * 14, 54, 8, 8); B('p', 228, 62, 8, 12);
  // nhà
  B('q', 244, 118 + 0, 38, 20); for (let i = 0; i < 12; i++) R('p', 244 - 4 + i * 2 + (i > 5 ? (i - 5) * 0 : 0), 100 + 0, 0, 0);
  R('k', 240, 118, 46, 1); for (let j = 0; j < 14; j++) { R('k', 243 + j * 1, 118 - j - 0, 40 - 2 * j, 1); }
  for (let j = 0; j < 13; j++) R('p', 244 + j, 117 - j, 38 - 2 * j, 1);
  B('l', 250, 124, 9, 9); B('p', 268, 124, 9, 14);
}
function drawTitle(cv) {
  const b = cv.getContext('2d'); b.imageSmoothingEnabled = false;
  const { R, E, O, B, dith } = tools(b), r = rng(21);
  R('d', 0, 0, 160, 80); dith(0, 16, 160, 8, 'd', 'b', 2); R('b', 0, 24, 160, 28); R('m', 0, 52, 160, 8); R('p', 0, 60, 160, 2); R('q', 0, 62, 160, 18);
  for (let i = 0; i < 24; i++) { const x = Math.floor(r() * 160), y = Math.floor(r() * 40); if (i % 4 === 0) plus(b, x, y, '#fff'); else R('w', x, y, 1, 1); }
  [[20, 70, 14, 3], [100, 72, 22, 3]].forEach(([cx, cy, rx, ry]) => { E('b', cx, cy, rx + 1, ry + 1); E('l', cx, cy, rx, ry); R('w', cx - 3, cy - 1, 4, 1); });
  const spr = sprCanvas('koto'), s = 3; b.drawImage(spr, 80 - spr.width * s / 2, 66 - spr.height * s, spr.width * s, spr.height * s);
  const me = sprCanvas('npc_me'); b.drawImage(me, 42, 66 - me.height * 2, me.width * 2, me.height * 2);
  const hn = sprCanvas('npc_hana'); b.drawImage(hn, 106, 66 - hn.height * 2, hn.width * 2, hn.height * 2);
  const ks = sprCanvas('kasa'); b.drawImage(ks, 112, 66 - hn.height * 2 - ks.height * 1, ks.width, ks.height);
}

/* ---------- Cảnh đang chơi ---------- */
const cv = $('#cv'), gx = cv.getContext('2d'); gx.imageSmoothingEnabled = false;
let CUR = SAVE.place in PLACES ? SAVE.place : 'bus', SC = null, HOVER = null, SPEAKER = null;
const MODE = { lock: false, reveal: false, pick: null };
const HOOK = { hit: () => { } };
let FX = [], T = 0, LAST = 0, LABELS = [];
const lab = $('#lab'), lg = lab.getContext('2d');
function flushLabels() {
  const dpr = window.devicePixelRatio || 1, w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
  if (lab.width !== w || lab.height !== h) { lab.width = w; lab.height = h; }
  lg.clearRect(0, 0, w, h); const sc = w / 320; lg.textAlign = 'center'; lg.lineJoin = 'round';
  for (const L of LABELS) {
    lg.font = `${L.bold ? 800 : 400} ${Math.max(11 * dpr, L.size * sc)}px ${L.font}`; lg.lineWidth = Math.max(3, 1.1 * sc);
    lg.strokeStyle = PAL.k; lg.fillStyle = L.fill || PAL.w; lg.strokeText(L.t, L.x * sc, L.y * sc); lg.fillText(L.t, L.x * sc, L.y * sc);
  }
  LABELS = [];
}
const JPF = 'DotGothic16, "Hiragino Kaku Gothic ProN", "Noto Sans JP", sans-serif', UIF = 'Nunito, system-ui, sans-serif';

function buildScene(id) {
  const bg = document.createElement('canvas'); bg.width = 320; bg.height = 192;
  const b = bg.getContext('2d'); b.imageSmoothingEnabled = false; BG[id](b);
  const r = rng(id.length * 31);
  return {
    id, P: PLACES[id], bg, rip: [],
    drops: Array.from({ length: id === 'bus' ? 46 : 30 }, () => ({ x: rnd(320), y: rnd(192), l: 6 + rnd(8), v: 2 + Math.random() * 2, ph: Math.random() * 6 })),
    stars: Array.from({ length: 12 }, () => ({ x: 8 + Math.floor(r() * 300), y: 6 + Math.floor(r() * 80), ph: r() * 6 }))
  };
}
function stageIdx() { const n = Object.keys(SAVE.words).length; return n < 1 ? 0 : n < 12 ? 1 : n < 24 ? 2 : 3; }
const KOTO_SPR = ['egg', 'koto', 'koto2', 'koto3'];
function rectOf(o) { const sp = S[o.id]; const w = sp[0].length * o.s, h = sp.length * o.s; return { x: o.x - w / 2, y: o.y - h, w, h }; }
function npcRect() { const n = SC.P.npc, sp = S[WHO[n.who].spr]; const w = sp[0].length * 2, h = sp.length * 2; return { x: n.x - w / 2, y: n.y - h, w, h }; }
function kotoPos() { const m = SC.P.me; return { x: m.x + 30, y: m.y - 44 + Math.sin(T * 2) * 3 }; }
function kotoRect() { const k = kotoPos(), sp = S[KOTO_SPR[stageIdx()]]; const w = sp[0].length * 2, h = sp.length * 2; return { x: k.x - w / 2, y: k.y - h, w, h }; }
const inR = (p, r, pad = 3) => p.x >= r.x - pad && p.x <= r.x + r.w + pad && p.y >= r.y - pad && p.y <= r.y + r.h + pad;
function hit(p) {
  if (!SC) return null;
  const objs = SC.P.objs.slice().reverse();
  for (const o of objs) if (inR(p, rectOf(o), 4)) return { type: 'obj', o, key: o.id };
  if (inR(p, npcRect())) return { type: 'npc', key: 'npc' };
  if (inR(p, kotoRect())) return { type: 'koto', key: 'koto' };
  return null;
}
function toLogical(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * 320, y: (e.clientY - r.top) / r.height * 192 }; }
cv.addEventListener('pointermove', e => { const h = hit(toLogical(e)); HOVER = h ? h.key : null; cv.style.cursor = h ? 'pointer' : 'default'; });
cv.addEventListener('pointerleave', () => { HOVER = null; });
cv.addEventListener('click', e => { const h = hit(toLogical(e)); if (h) HOOK.hit(h); });

function burst(x, y, n = 14, cols = ['#ffd86b', '#ff3fa4', '#fff0f5', '#9ecbff']) {
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = .6 + Math.random() * 1.8; FX.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .8, life: 1, c: cols[rnd(cols.length)], t: rnd(2) }); }
}
function burstObj(id) { const o = SC.P.objs.find(o => o.id === id); if (!o) return; const r = rectOf(o); burst(r.x + r.w / 2, r.y + r.h / 2, 18); }

function weather(g, dt) {
  const petals = !!SAVE.done.home;
  if (SC.id === 'bus') {
    if (petals) { g.fillStyle = '#ffb3f0'; SC.drops.forEach(d => { d.y += d.v * .5 * dt * 60; d.x += Math.sin(T * 2 + d.ph) * .4; if (d.y > 196) { d.y = -4; d.x = rnd(320); } g.fillRect(Math.round(d.x), Math.round(d.y), 2, 1); g.fillRect(Math.round(d.x) + 1, Math.round(d.y) + 1, 1, 1); }); return; }
    g.fillStyle = 'rgba(158,203,255,.85)';
    SC.drops.forEach(d => { d.y += d.v * 3 * dt * 60 / 2; if (d.y > 192 + d.l) { d.y = -d.l; d.x = rnd(320); if (d.y < 0 && Math.random() < .35) SC.rip.push({ x: d.x, y: 140 + rnd(48), a: 0 }); } g.fillRect(Math.round(d.x), Math.round(d.y), 1, d.l); });
    SC.rip = SC.rip.filter(r => (r.a += dt * 1.6) < 1);
    SC.rip.forEach(r => { const rx = 2 + Math.round(r.a * 7); g.fillStyle = `rgba(59,59,220,${1 - r.a})`; g.fillRect(Math.round(r.x - rx), Math.round(r.y), rx * 2 + 1, 1); });
  } else if (SC.id === 'home') {
    g.save(); g.beginPath(); g.rect(22, 16, 66, 48); g.clip();
    if (petals) { g.fillStyle = '#ffb3f0'; SC.drops.forEach(d => { d.y += d.v * .4 * dt * 60; if (d.y > 70) d.y = 10; g.fillRect(22 + (d.x % 66), Math.round(d.y), 2, 1); }); }
    else { g.fillStyle = 'rgba(158,203,255,.8)'; SC.drops.forEach(d => { d.y += d.v * 1.5 * dt * 60; if (d.y > 70) d.y = 8; g.fillRect(22 + (d.x % 66), Math.round(d.y), 1, 5); }); }
    g.restore();
  }
}

function drawObj(g, o) {
  const id = o.id, st = SAVE.words[id], full = MODE.reveal;
  const r = rectOf(o), cx = r.x + r.w / 2, bob = Math.round(Math.sin(T * 2.2 + o.x) * 1);
  const state = full ? 'full' : !st ? 'unk' : (Date.now() >= st.due ? 'due' : 'ok');
  if (state === 'unk') {
    drawSpr(g, id, o.x, o.y + bob * 0, o.s, null, SC.P.sil);
    LABELS.push({ t: '?', x: cx, y: r.y - 1 + Math.round(Math.sin(T * 3 + o.x) * 2), size: 8, font: UIF, bold: 1, fill: PAL.y });
  } else if (state === 'due') {
    drawSpr(g, id, o.x, o.y, o.s, .55);
    g.fillStyle = 'rgba(255,240,245,.55)';
    for (let i = 0; i < 4; i++) { const px = r.x + (i * 7 + T * 6) % (r.w + 4), py = r.y + 3 + i * (r.h / 4); g.fillRect(Math.round(px), Math.round(py), 8, 2); }
    LABELS.push({ t: '〜', x: cx, y: r.y - 1, size: 7, font: JPF, fill: PAL.q });
  } else {
    drawSpr(g, id, o.x, o.y, o.s, null);
    if (state === 'ok' && Math.sin(T * 1.7 + o.x) > .985) burst(r.x + Math.random() * r.w, r.y + Math.random() * r.h, 1, ['#fff']);
  }
  if (SAVE.set.labels && (state === 'ok' || state === 'due')) {
    LABELS.push({ t: WORD[id].kana, x: cx, y: o.y + 9, size: 5.6, font: JPF });
  }
  if (HOVER === id || (MODE.hint === id && Math.floor(T * 3) % 2 === 0)) {
    g.fillStyle = '#fff'; const x = r.x - 3, y = r.y - 3, w = r.w + 6, h = r.h + 6;
    [[x, y], [x + w - 3, y], [x, y + h - 3], [x + w - 3, y + h - 3]].forEach(([a, b2], i) => { g.fillRect(a, b2, 3, 1); g.fillRect(a + (i % 2 ? 2 : 0), b2, 1, 3); if (i > 1) { g.fillRect(a, b2 + 2, 3, 1); } });
  }
}

function draw(dt) {
  if (!SC) return;
  const g = gx; g.globalAlpha = 1; g.drawImage(SC.bg, 0, 0);
  if (SC.id === 'bus') SC.stars.forEach(s => { if (Math.sin(T * 2 + s.ph) > .1) plus(g, s.x, s.y, '#fff'); });
  const items = [];
  SC.P.objs.forEach(o => items.push({ y: o.y, f: () => drawObj(g, o) }));
  const n = SC.P.npc, ns = WHO[n.who].spr, me = SC.P.me;
  items.push({ y: n.y, f: () => drawSpr(g, ns, n.x, n.y - (SPEAKER === n.who ? Math.floor(T * 5) % 2 : 0), 2) });
  items.push({ y: me.y, f: () => drawSpr(g, 'npc_me', me.x, me.y - (SPEAKER === 'me' ? Math.floor(T * 5) % 2 : 0), 2) });
  if (SC.id === 'bus') items.push({ y: n.y + .5, f: () => drawSpr(g, 'kasa', n.x + 22, n.y - 8, 1) });
  items.sort((a, b) => a.y - b.y).forEach(i => i.f());
  if (BG[SC.id].fg) BG[SC.id].fg(g);
  // Koto
  const k = kotoPos(); drawSpr(g, KOTO_SPR[stageIdx()], k.x, k.y, 2);
  if (HOVER === 'koto') { g.fillStyle = '#fff'; const r = kotoRect(); g.fillRect(r.x - 2, r.y - 2, 3, 1); g.fillRect(r.x + r.w - 1, r.y - 2, 3, 1); }
  if (HOVER === 'npc') { const r = npcRect(); g.fillStyle = '#fff'; g.fillRect(r.x - 2, r.y - 2, 3, 1); g.fillRect(r.x + r.w - 1, r.y - 2, 3, 1); }
  if (SPEAKER && SPEAKER !== 'koto') { const w = SPEAKER === 'me' ? me : n; g.fillStyle = PAL.w; g.fillRect(w.x - 6, w.y - 46, 13, 7); g.fillStyle = PAL.k; g.fillRect(w.x - 4, w.y - 43, 2, 2); g.fillRect(w.x - 1, w.y - 43, 2, 2); g.fillRect(w.x + 2, w.y - 43, 2, 2); }
  weather(g, dt);
  FX = FX.filter(p => (p.life -= dt * 1.2) > 0);
  FX.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .03; g.globalAlpha = Math.max(0, p.life); if (p.t) plus(g, Math.round(p.x), Math.round(p.y), p.c); else { g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); } });
  g.globalAlpha = 1; flushLabels();
}
function frame(ts) { T = ts / 1000; const dt = Math.min(.05, T - LAST || .016); LAST = T; try { draw(dt); } catch (e) { console.error(e); } requestAnimationFrame(frame); }
function setScene(id) { CUR = id; SAVE.place = id; save(); SC = buildScene(id); FX = []; }
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (SC) SC = buildScene(CUR); });
