/* ================== ART LIBRARY: characters, props, sets ================== */
const NS = "http://www.w3.org/2000/svg";
function E(tag, a, p) { const e = document.createElementNS(NS, tag); if (a) for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
function T(txt, a, p) { const e = E('text', a, p); e.textContent = txt; return e; }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const easeOutBack = k => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
function rnd(seed) { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
const FONT = "Lexend,'Be Vietnam Pro',Arial,sans-serif";

/* ---------- Characters ---------- */
const CH = {
  teacher: { shirt: '#4338ca', pants: '#f1e6d0', fem: 1, hat: 'bun', glasses: 1, dress: 1 },
  teacherM: { shirt: '#0b7a70', pants: '#2a2e37', tie: '#f5a81c', hat: 'hair', glasses: 1 },
  student: { shirt: '#ffffff', pants: '#2c3e70', hat: 'hair', bag: 1 },
  studentW: { shirt: '#ffffff', pants: '#2c3e70', fem: 1, hat: 'bun', bag: 1 },
  kid: { shirt: '#ffffff', pants: '#24306e', hat: 'hair', scarf: 1 },
  kidW: { shirt: '#ffffff', pants: '#24306e', hat: 'bun', fem: 1, scarf: 1 },
  principal: { shirt: '#353a46', pants: '#2a2e37', tie: '#b8283f', hat: 'hair', hairc: '#8a8a94' },
  boss: { shirt: '#7c3aed', pants: '#2e323b', fem: 1, hat: 'bun', dress: 1 },
  parent: { shirt: '#d97706', pants: '#3e3428', hat: 'hair' },
  parentW: { shirt: '#c2417a', pants: '#3e3428', hat: 'bun', fem: 1 },
  farmer: { shirt: '#8a5a3a', pants: '#2f2a2a', hat: 'non' },
  engineer: { shirt: '#e67e22', pants: '#34495e', hat: 'helmetw' },
  doctor: { shirt: '#ffffff', pants: '#c9d6df', hat: 'hair', dress: 1 },
  sport: { shirt: '#2563eb', pants: '#1c1b3f', hat: 'cap', capc: '#1e40af' },
};
let CHAR_ID = 0;
function makeChar(type, o = {}) {
  const c = Object.assign({ skin: '#f6cfa6', hairc: '#1d1b20', mood: 'happy' }, CH[type] || CH.farmer, o);
  const id = ++CHAR_ID;
  const g = E('g', { class: 'actor' });
  const flip = E('g', {}, g);
  const inner = E('g', {}, flip);
  const shadow = E('ellipse', { cx: 0, cy: 2, rx: 40, ry: 9, fill: 'rgba(0,0,0,.18)' }, inner);
  const legs = [];
  for (const x of [-13, 13]) {
    const lg = E('g', {}, inner);
    E('rect', { x: x - 9, y: -60, width: 18, height: 56, rx: 8, fill: c.pants }, lg);
    E('ellipse', { cx: x + 5, cy: -4, rx: 14, ry: 7, fill: '#231f25' }, lg);
    lg._x = x; legs.push(lg);
  }
  const body = E('g', {}, inner);
  if (c.dress) E('path', { d: 'M-28,-118 Q-38,-62 -42,-26 Q0,-18 42,-26 Q38,-62 28,-118 Z', fill: c.shirt }, body);
  else E('rect', { x: -32, y: -120, width: 64, height: 70, rx: 22, fill: c.shirt }, body);
  if (c.tie) { E('path', { d: 'M-12,-118 L0,-100 L12,-118 Z', fill: '#fff' }, body); E('path', { d: 'M0,-104 L-6,-88 L0,-62 L6,-88 Z', fill: c.tie }, body); }
  if (c.belt) E('rect', { x: -32, y: -62, width: 64, height: 8, fill: '#3b2f1e' }, body);
  if (c.scarf) E('path', { d: 'M-22,-118 L22,-118 L10,-100 L-10,-100 Z', fill: '#e23a3a' }, body), E('path', { d: 'M-4,-102 L-12,-72 L0,-78 L10,-70 L4,-102 Z', fill: '#e23a3a' }, body);
  if (type === 'farmer' || type === 'farmerW') E('path', { d: 'M0,-118 L0,-60', stroke: 'rgba(0,0,0,.25)', 'stroke-width': 2 }, body);
  if (c.bag) E('rect', { x: -40, y: -112, width: 14, height: 40, rx: 5, fill: '#e74c3c' }, body);
  if (type === 'teacher') { E('path', { d: 'M-28,-118 Q0,-105 28,-118', stroke: '#f4d03f', 'stroke-width': 4, fill: 'none' }, body); }
  if (type === 'soldier' || type === 'soldierW') { E('rect', { x: 12, y: -108, width: 12, height: 10, fill: '#c0392b' }, body); }
  const arms = [];
  for (const x of [-30, 30]) {
    const a = E('g', {}, inner);
    E('rect', { x: -8, y: -2, width: 16, height: 52, rx: 8, fill: c.shirt, stroke: 'rgba(0,0,0,.08)' }, a);
    E('circle', { cx: 0, cy: 54, r: 9, fill: c.skin }, a);
    const hand = E('g', { transform: 'translate(0,54)' }, a);
    a._x = x; a._hand = hand; arms.push(a);
  }
  // back arm drawn first: reorder left arm behind body
  inner.insertBefore(arms[0], body);
  const head = E('g', {}, inner);
  E('circle', { cx: -36, cy: 2, r: 8, fill: c.skin }, head);
  E('circle', { cx: 36, cy: 2, r: 8, fill: c.skin }, head);
  E('circle', { cx: 0, cy: 0, r: 38, fill: c.skin }, head);
  // hair
  if (c.hat === 'hair' || c.hat === 'bun' || c.fem) {
    E('path', { d: 'M-38,-2 Q-40,-40 0,-42 Q40,-40 38,-4 Q30,-26 8,-24 Q-20,-30 -38,-2 Z', fill: c.hairc }, head);
    if (c.hat === 'bun' || c.fem) E('circle', { cx: -30, cy: -30, r: 14, fill: c.hairc }, head);
    if (c.fem) E('path', { d: 'M-38,-4 Q-46,30 -30,40 L-28,6 Z', fill: c.hairc }, head);
  }
  const eyes = E('g', {}, head);
  for (const x of [-13, 13]) { E('ellipse', { cx: x + 6, cy: -2, rx: 4.6, ry: 6.5, fill: '#231f25' }, eyes); E('circle', { cx: x + 7.5, cy: -4.5, r: 1.6, fill: '#fff' }, eyes); }
  if (c.glasses) { const gl = E('g', { fill: 'none', stroke: '#333', 'stroke-width': 2.5 }, head); E('circle', { cx: -7, cy: -2, r: 10 }, gl); E('circle', { cx: 19, cy: -2, r: 10 }, gl); E('path', { d: 'M3,-2 L9,-2' }, gl); }
  const brows = E('g', { stroke: '#231f25', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, head);
  E('path', { d: 'M-12,-15 L-1,-12' }, brows); E('path', { d: 'M14,-12 L25,-15' }, brows);
  brows.style.display = c.mood === 'grumpy' ? '' : 'none';
  E('circle', { cx: -14, cy: 12, r: 6, fill: '#f19a9a', opacity: .55 }, head);
  E('circle', { cx: 28, cy: 12, r: 6, fill: '#f19a9a', opacity: .55 }, head);
  if (c.mustache) E('path', { d: 'M0,12 Q8,6 16,12 Q24,6 30,12 Q22,16 16,13 Q8,16 0,12Z', fill: '#6b4a2b' }, head);
  const mouthC = E('path', { d: c.mood === 'grumpy' ? 'M2,22 Q12,15 22,22' : 'M2,17 Q12,26 22,17', stroke: '#231f25', 'stroke-width': 3.2, fill: 'none', 'stroke-linecap': 'round' }, head);
  const mouthO = E('ellipse', { cx: 12, cy: 20, rx: 7, ry: 7, fill: '#6e2a2a' }, head); mouthO.style.display = 'none';
  const mouthS = E('path', { d: 'M2,24 Q12,15 22,24', stroke: '#231f25', 'stroke-width': 3.2, fill: 'none', 'stroke-linecap': 'round' }, head); mouthS.style.display = 'none';
  // hats
  const H = c.hat;
  if (H === 'non') { E('path', { d: 'M-66,-14 Q0,-30 66,-14 L4,-88 Z', fill: '#ead69a', stroke: '#b59a52', 'stroke-width': 2 }, head); for (let i = 1; i < 4; i++) E('path', { d: `M${-66 + i * 15},${-16 - i * 2} L4,-88`, stroke: '#c9b06a', 'stroke-width': 1.5 }, head); }
  if (H === 'cap') { E('path', { d: 'M-36,-12 Q-34,-46 0,-46 Q34,-46 36,-12 Z', fill: c.capc }, head); E('path', { d: 'M8,-14 Q40,-18 54,-8 L36,-8 Z', fill: '#1b2f52' }, head); }
  if (H === 'coi') { E('path', { d: 'M-46,-6 Q-44,-60 0,-60 Q44,-60 46,-6 Z', fill: '#6f8a3e', stroke: '#4d6328', 'stroke-width': 2 }, head); E('ellipse', { cx: 0, cy: -6, rx: 52, ry: 9, fill: '#5f7834' }, head); E('circle', { cx: 8, cy: -32, r: 11, fill: '#c0392b' }, head); E('path', { d: starPath(8, -32, 8, 3.4), fill: '#f4d03f' }, head); }
  if (H === 'taibeo') { E('path', { d: 'M-40,-16 Q-36,-50 0,-50 Q36,-50 40,-16 Z', fill: '#4b6b3a' }, head); E('ellipse', { cx: 0, cy: -16, rx: 58, ry: 10, fill: '#56783f' }, head); }
  if (H === 'calo') { E('path', { d: 'M-30,-30 L30,-30 L24,-48 L-24,-44 Z', fill: '#6d5e3d' }, head); E('circle', { cx: 10, cy: -38, r: 5, fill: '#c0392b' }, head); }
  if (H === 'kepi') { E('rect', { x: -26, y: -78, width: 52, height: 44, rx: 6, fill: '#c0392b' }, head); E('rect', { x: -27, y: -46, width: 54, height: 12, fill: '#1f3a8a' }, head); E('path', { d: 'M4,-36 Q34,-36 46,-26 L4,-28 Z', fill: '#111' }, head); }
  if (H === 'helmet') { E('path', { d: 'M-44,-6 Q-44,-58 0,-58 Q44,-58 44,-6 Z', fill: '#556b2f' }, head); E('path', { d: 'M-40,-30 L40,-30 M-30,-46 L30,-46', stroke: '#3f5222', 'stroke-width': 3 }, head); }
  if (H === 'jcap') { E('path', { d: 'M-36,-12 Q-34,-46 0,-46 Q34,-46 36,-12 Z', fill: '#8b7d4c' }, head); E('path', { d: 'M8,-14 Q40,-18 54,-8 L36,-8 Z', fill: '#3a3320' }, head); E('path', { d: starPath(0, -30, 7, 3), fill: '#f4d03f' }, head); }
  if (H === 'pcap') { E('path', { d: 'M-38,-16 Q-36,-52 0,-52 Q36,-52 38,-16 Z', fill: '#5f6771' }, head); E('path', { d: 'M8,-18 Q40,-20 54,-10 L36,-10 Z', fill: '#2c3136' }, head); E('circle', { cx: 4, cy: -34, r: 6, fill: '#1e5aa8' }, head); }
  if (H === 'canhchuon') { E('path', { d: 'M-30,-24 Q-30,-56 0,-56 Q30,-56 30,-24 Z', fill: '#222' }, head); E('ellipse', { cx: -44, cy: -34, rx: 20, ry: 7, fill: '#222' }, head); E('ellipse', { cx: 44, cy: -34, rx: 20, ry: 7, fill: '#222' }, head); }
  if (H === 'helmetw') { E('path', { d: 'M-40,-10 Q-40,-56 0,-56 Q40,-56 40,-10 Z', fill: '#f1c40f' }, head); E('rect', { x: -48, y: -14, width: 96, height: 8, rx: 4, fill: '#d4ac0d' }, head); }
  // accessories in right hand
  const tools = {};
  const hr = arms[1]._hand;
  tools.flag = E('g', { style: 'display:none' }, hr);
  E('rect', { x: -3, y: -20, width: 6, height: 170, fill: '#7a5230' }, tools.flag);
  tools.cloth = E('path', { d: '', fill: '#da251d' }, tools.flag);
  tools.star = E('path', { d: '', fill: '#ffde00' }, tools.flag);
  tools.rifle = E('g', { style: 'display:none' }, hr);
  E('rect', { x: -5, y: -30, width: 10, height: 110, rx: 3, fill: '#4a3424' }, tools.rifle); E('rect', { x: -3, y: 60, width: 6, height: 40, fill: '#333' }, tools.rifle);
  tools.paper = E('g', { style: 'display:none' }, hr);
  E('rect', { x: -26, y: -8, width: 52, height: 38, rx: 3, fill: '#fffbe9', stroke: '#c8b98a' }, tools.paper);
  for (let i = 0; i < 4; i++) E('rect', { x: -20, y: -1 + i * 8, width: 40 - (i % 2) * 10, height: 3, fill: '#9a8f72' }, tools.paper);
  tools.hammer = E('g', { style: 'display:none' }, hr); E('rect', { x: -3, y: -6, width: 6, height: 50, fill: '#7a5230' }, tools.hammer); E('rect', { x: -14, y: 36, width: 28, height: 14, rx: 3, fill: '#555' }, tools.hammer);
  tools.sickle = E('g', { style: 'display:none' }, hr); E('rect', { x: -3, y: -6, width: 6, height: 26, fill: '#7a5230' }, tools.sickle); E('path', { d: 'M0,18 Q30,30 22,62 Q14,40 0,34 Z', fill: '#bbb' }, tools.sickle);
  tools.pointer = E('g', { style: 'display:none' }, hr); E('rect', { x: -2, y: -4, width: 4, height: 90, fill: '#8e5a2b' }, tools.pointer);
  tools.sign = E('g', { style: 'display:none' }, g); // sign above head, in world group (not flipped)
  const signRect = E('rect', { x: -95, y: -300, width: 190, height: 60, rx: 8, fill: '#fff', stroke: '#4338ca', 'stroke-width': 4 }, tools.sign);
  E('rect', { x: -4, y: -242, width: 8, height: 90, fill: '#7a5230' }, tools.sign);
  tools.signText = T('', { x: 0, y: -262, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, fill: '#4338ca', 'font-family': FONT }, tools.sign);
  tools.signRect = signRect;
  const label = E('g', { style: 'display:none' }, g);
  const lr = E('rect', { x: -60, y: 10, width: 120, height: 30, rx: 15, fill: 'rgba(20,20,30,.78)' }, label);
  const lt = T('', { x: 0, y: 31, 'text-anchor': 'middle', 'font-size': 18, fill: '#fff', 'font-weight': 700, 'font-family': FONT }, label);
  return { id, type, c, g, flip, inner, legs, arms, head, eyes, brows, mouthC, mouthO, mouthS, tools, label, lr, lt, blinkOff: (id * 1.37) % 3.1 };
}
function starPath(cx, cy, R, r) { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const rr = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1); } return d + 'Z'; }
function wavePath(t, w, h, x0, y0, amp) { // waving flag cloth from pole
  let top = '', bot = ''; const n = 8;
  for (let i = 0; i <= n; i++) { const x = x0 + w * i / n; const dy = Math.sin(t * 6 - i * 0.8) * amp * (i / n); top += (i ? 'L' : 'M') + x.toFixed(1) + ',' + (y0 + dy).toFixed(1); }
  for (let i = n; i >= 0; i--) { const x = x0 + w * i / n; const dy = Math.sin(t * 6 - i * 0.8) * amp * (i / n); bot += 'L' + x.toFixed(1) + ',' + (y0 + h + dy).toFixed(1); }
  return top + bot + 'Z';
}
const FLAGS = {
  vn: { bg: '#da251d', star: '#ffde00' },
  party: { bg: '#da251d', hs: 1 },
  fr: { tri: ['#1f3a8a', '#fff', '#d0312d'] },
  mtgp: { split: ['#da251d', '#1e5aa8'], star: '#ffde00' },
  white: { bg: '#f4f4f4' },
  red: { bg: '#da251d' },
};

/* ---------- Flag prop drawing (standalone) ---------- */
function drawFlag(p, kind, w, h) { // returns updater(t)
  const g = E('g', {}, p);
  const f = FLAGS[kind] || FLAGS.vn;
  E('rect', { x: -4, y: -h - 140, width: 8, height: h + 140, fill: '#6d4a2a' }, g);
  E('circle', { cx: 0, cy: -h - 146, r: 8, fill: '#f4d03f' }, g);
  const parts = [];
  if (f.tri) for (let i = 0; i < 3; i++) parts.push(E('path', { fill: f.tri[i] }, g));
  else if (f.split) { parts.push(E('path', { fill: f.split[0] }, g)); parts.push(E('path', { fill: f.split[1] }, g)); }
  else parts.push(E('path', { fill: f.bg }, g));
  const deco = E('path', { fill: f.star || '#ffde00' }, g);
  return t => {
    const y0 = -h - 140;
    if (f.tri) for (let i = 0; i < 3; i++) parts[i].setAttribute('d', wavePathSeg(t, w, h, 4, y0, 10, i / 3, (i + 1) / 3));
    else if (f.split) { parts[0].setAttribute('d', wavePathH(t, w, h, 4, y0, 10, 0, .5)); parts[1].setAttribute('d', wavePathH(t, w, h, 4, y0, 10, .5, 1)); }
    else parts[0].setAttribute('d', wavePath(t, w, h, 4, y0, 10));
    const sx = 4 + w * (f.hs ? .3 : .45), sy = y0 + h / 2 + Math.sin(t * 6 - 4) * 10 * .45;
    if (f.star) deco.setAttribute('d', starPath(sx, sy, h * .3, h * .12));
    else if (f.hs) deco.setAttribute('d', hammerSickle(sx, sy, h * .32));
    else deco.setAttribute('d', '');
  };
}
function wavePathSeg(t, w, h, x0, y0, amp, a, b) { let top = '', bot = ''; const n = 4; for (let i = 0; i <= n; i++) { const k = a + (b - a) * i / n; const x = x0 + w * k; const dy = Math.sin(t * 6 - k * 6.4) * amp * k; top += (i ? 'L' : 'M') + x.toFixed(1) + ',' + (y0 + dy).toFixed(1); } for (let i = n; i >= 0; i--) { const k = a + (b - a) * i / n; const x = x0 + w * k; const dy = Math.sin(t * 6 - k * 6.4) * amp * k; bot += 'L' + x.toFixed(1) + ',' + (y0 + h + dy).toFixed(1); } return top + bot + 'Z'; }
function wavePathH(t, w, h, x0, y0, amp, a, b) { let top = '', bot = ''; const n = 8; for (let i = 0; i <= n; i++) { const k = i / n; const x = x0 + w * k; const dy = Math.sin(t * 6 - k * 6.4) * amp * k; top += (i ? 'L' : 'M') + x.toFixed(1) + ',' + (y0 + h * a + dy).toFixed(1); } for (let i = n; i >= 0; i--) { const k = i / n; const x = x0 + w * k; const dy = Math.sin(t * 6 - k * 6.4) * amp * k; bot += 'L' + x.toFixed(1) + ',' + (y0 + h * b + dy).toFixed(1); } return top + bot + 'Z'; }
function hammerSickle(cx, cy, r) {
  const s = r / 14; const P = (x, y) => (cx + x * s).toFixed(1) + ',' + (cy + y * s).toFixed(1);
  const R1 = (12 * s).toFixed(1), R2 = (8.2 * s).toFixed(1);
  return `M${P(-9.9, -6.8)} A${R1},${R1} 0 1 0 ${P(6.8, 9.9)} L${P(3.6, 7.4)} A${R2},${R2} 0 1 1 ${P(-7.4, -3.6)} Z M${P(-12, 12)} L${P(-9.6, 14.4)} L${P(5.4, -0.6)} L${P(7.6, 1.6)} L${P(12.6, -3.4)} L${P(5.4, -10.6)} L${P(0.4, -5.6)} L${P(2.6, -3.4)} Z`;
}

/* ---------- Text helpers ---------- */
function wrapText(s, max) { const words = s.split(' '); const lines = []; let cur = ''; for (const w of words) { if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); } if (cur) lines.push(cur); return lines; }
function multiText(p, lines, a, lh) { const t = E('text', a, p); lines.forEach((l, i) => { const ts = E('tspan', { x: a.x, dy: i ? lh : 0 }, t); ts.textContent = l; }); return t; }

/* ---------- Props ---------- */
const PROPS = {};
PROPS.flag = (g, o) => { const up = drawFlag(g, o.kind || 'vn', o.w || 120, o.h || 80); return { update: (lt, t) => up(t) }; };
PROPS.banner = (g, o) => { const w = o.w || 700, h = o.h || 80; E('rect', { x: -w / 2 - 10, y: -h - 160, width: 10, height: h + 160, fill: '#6d4a2a' }, g); E('rect', { x: w / 2, y: -h - 160, width: 10, height: h + 160, fill: '#6d4a2a' }, g); E('rect', { x: -w / 2, y: -h - 150, width: w, height: h, fill: o.bg || '#c0392b', stroke: '#922b21', 'stroke-width': 3 }, g); T(o.text || '', { x: 0, y: -150 - h / 2 + 11, 'text-anchor': 'middle', 'font-size': o.fs || 32, 'font-weight': 900, fill: o.fg || '#ffde00', 'font-family': FONT, 'letter-spacing': 1 }, g); return { update() { } }; };
PROPS.doc = (g, o) => { // scroll with title
  const w = o.w || 260, h = o.h || 320;
  const body = E('g', {}, g);
  E('rect', { x: -w / 2 + 8, y: 8, width: w, height: h, rx: 10, fill: 'rgba(0,0,0,.18)' }, body);
  E('rect', { x: -w / 2, y: 0, width: w, height: h, rx: 10, fill: o.bg || '#fffaf0', stroke: o.stroke || '#c9a86a', 'stroke-width': 4 }, body);
  E('rect', { x: -w / 2, y: 0, width: w, height: 16, rx: 8, fill: o.stroke || '#c9a86a' }, body);
  const lines = wrapText(o.title || '', o.wrap || 16);
  multiText(body, lines, { x: 0, y: 52, 'text-anchor': 'middle', 'font-size': o.fs || 24, 'font-weight': 900, fill: o.fg || '#a93226', 'font-family': FONT }, (o.fs || 24) * 1.15);
  const ly = 60 + lines.length * (o.fs || 24) * 1.15;
  for (let i = 0; i < Math.max(0, Math.floor((h - ly - 30) / 22)); i++) E('rect', { x: -w / 2 + 26, y: ly + i * 22, width: w - 52 - (i % 3) * 30, height: 6, rx: 3, fill: '#d8ccb0' }, body);
  if (o.seal) { E('circle', { cx: w / 2 - 44, cy: h - 44, r: 28, fill: 'none', stroke: '#c0392b', 'stroke-width': 5 }, body); E('path', { d: starPath(w / 2 - 44, h - 44, 16, 7), fill: '#c0392b' }, body); }
  return { update() { } };
};
PROPS.board = (g, o, S) => { // blackboard with lines appearing
  const w = o.w || 760, h = o.h || 360;
  E('rect', { x: -w / 2 - 14, y: -14, width: w + 28, height: h + 28, rx: 8, fill: '#8e5a2b' }, g);
  E('rect', { x: -w / 2, y: 0, width: w, height: h, rx: 4, fill: '#24503e' }, g);
  const items = (o.lines || []).map(([tt, txt, col], i) => { const tx = T(txt, { x: -w / 2 + 34, y: 58 + i * (o.lh || 58), 'font-size': o.fs || 32, fill: col || '#f4f6f0', 'font-family': FONT, 'font-weight': i ? 600 : 900, opacity: 0 }, g); return { tt: S.T(tt), tx }; });
  return { update: (lt, t) => items.forEach(it => { const k = clamp((t - it.tt) / .5, 0, 1); it.tx.setAttribute('opacity', k); it.tx.setAttribute('transform', `translate(${(1 - k) * -20},0)`); }) };
};
PROPS.chart = (g, o, S) => { // bar chart
  const W = o.w || 460, H = o.h || 260; const bars = o.bars || []; const max = o.max || Math.max(...bars.map(b => b[1]));
  E('rect', { x: -20, y: -H - 70, width: W + 40, height: H + 120, rx: 18, fill: 'rgba(255,255,255,.92)', stroke: '#2c3e50', 'stroke-width': 3 }, g);
  if (o.title) T(o.title, { x: W / 2, y: -H - 32, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 800, fill: '#2c3e50', 'font-family': FONT }, g);
  E('path', { d: `M0,0 L${W},0`, stroke: '#2c3e50', 'stroke-width': 3 }, g);
  const bw = W / bars.length;
  const els = bars.map(([lab, v, col], i) => { const r = E('rect', { x: i * bw + bw * .18, y: 0, width: bw * .64, height: 0, rx: 6, fill: col || '#e74c3c' }, g); T(lab, { x: i * bw + bw / 2, y: 30, 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 700, fill: '#2c3e50', 'font-family': FONT }, g); const vt = T(o.fmt ? o.fmt(v) : String(v), { x: i * bw + bw / 2, y: -10, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 900, fill: col || '#e74c3c', 'font-family': FONT, opacity: 0 }, g); return { r, vt, v, d: i * .35 }; });
  return { update: (lt) => els.forEach(e => { const k = ease(clamp((lt - .3 - e.d) / 1.2, 0, 1)); const hh = H * e.v / max * k; e.r.setAttribute('y', -hh); e.r.setAttribute('height', hh); e.vt.setAttribute('y', -hh - 10); e.vt.setAttribute('opacity', k); }) };
};
PROPS.house = (g, o) => { const c = o.wall || '#d9b38c'; E('rect', { x: -90, y: -110, width: 180, height: 110, fill: c, stroke: '#7a5a3a', 'stroke-width': 3 }, g); E('path', { d: 'M-120,-100 L0,-190 L120,-100 Z', fill: o.roof || '#b8913d', stroke: '#7a5a2a', 'stroke-width': 3 }, g); for (let i = 0; i < 6; i++) E('path', { d: `M${-110 + i * 40},-104 L${-5 + i * 2},-186`, stroke: '#9c7a2e', 'stroke-width': 2 }, g); E('rect', { x: -24, y: -70, width: 48, height: 70, fill: '#6d4c2e' }, g); E('rect', { x: 40, y: -80, width: 34, height: 30, fill: '#6d4c2e' }, g); return { update() { } }; };
PROPS.tree = (g, o) => { const s = o.size || 1; E('rect', { x: -12 * s, y: -110 * s, width: 24 * s, height: 110 * s, fill: '#7b5233' }, g); const col = o.color || '#3e8e41'; for (const [x, y, r] of [[0, -170, 70], [-60, -130, 52], [60, -130, 52], [-30, -210, 48], [36, -206, 46]]) E('circle', { cx: x * s, cy: y * s, r: r * s, fill: col }, g); E('circle', { cx: 18 * s, cy: -190 * s, r: 30 * s, fill: 'rgba(255,255,255,.12)' }, g); return { update() { } }; };
PROPS.palm = (g, o) => { E('path', { d: 'M0,0 Q-10,-120 10,-240', stroke: '#8b6b45', 'stroke-width': 16, fill: 'none' }, g); const lv = E('g', { transform: 'translate(10,-240)' }, g); for (let i = 0; i < 7; i++) E('path', { d: 'M0,0 Q60,-30 120,10 Q60,-10 0,0', fill: '#3f9b3f', transform: `rotate(${i * 51})` }, lv); return { update: (lt, t) => lv.setAttribute('transform', `translate(10,-240) rotate(${Math.sin(t * 1.3) * 4})`) }; };
PROPS.podium = (g, o) => { E('path', { d: 'M-80,0 L80,0 L66,-150 L-66,-150 Z', fill: '#8e2b22', stroke: '#5c1c16', 'stroke-width': 4 }, g); E('rect', { x: -84, y: -170, width: 168, height: 22, rx: 6, fill: '#a93226' }, g); E('path', { d: starPath(0, -80, 34, 14), fill: '#ffde00' }, g); E('path', { d: 'M-10,-170 L-20,-210', stroke: '#333', 'stroke-width': 4 }, g); E('circle', { cx: -22, cy: -214, r: 8, fill: '#333' }, g); return { update() { } }; };
PROPS.table = (g, o) => { const w = o.w || 600; E('rect', { x: -w / 2, y: -90, width: w, height: 90, fill: o.cloth || '#a93226', stroke: '#6e1f18', 'stroke-width': 4 }, g); E('rect', { x: -w / 2 - 10, y: -100, width: w + 20, height: 16, rx: 6, fill: o.top || '#c0392b' }, g); for (let i = 0; i < Math.floor(w / 140); i++) { E('path', { d: `M${-w / 2 + 70 + i * 140},-100 l-10,-26 l20,0 Z`, fill: '#ecf0f1' }, g); } return { update() { } }; };
PROPS.globe = (g, o) => { const r = o.r || 120; E('circle', { r, fill: '#5dade2', stroke: '#1f618d', 'stroke-width': 5 }, g); const land = E('g', { 'clip-path': 'none' }, g); const blobs = [[-40, -40, 50, 30], [40, 10, 40, 50], [-30, 50, 30, 22], [60, -60, 26, 18]]; const els = blobs.map(b => E('ellipse', { cx: b[0], cy: b[1], rx: b[2], ry: b[3], fill: '#58d68d' }, land)); E('path', { d: `M${-r},0 Q0,30 ${r},0 M0,${-r} Q30,0 0,${r}`, stroke: 'rgba(255,255,255,.5)', 'stroke-width': 2, fill: 'none' }, g); return { update: (lt, t) => els.forEach((e, i) => { const x = ((blobs[i][0] + t * 20 + r) % (2 * r)) - r; e.setAttribute('cx', x); e.setAttribute('rx', blobs[i][2] * Math.sqrt(Math.max(0.05, 1 - (x / r) ** 2))); }) }; };
PROPS.star = (g, o) => { const r = o.r || 80; const glow = E('circle', { r: r * 1.6, fill: o.color || '#e74c3c', opacity: .25 }, g); E('path', { d: starPath(0, 0, r, r * .42), fill: o.color || '#e74c3c', stroke: '#fff', 'stroke-width': 4 }, g); if (o.text) T(o.text, { y: r + 44, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 900, fill: '#fff', stroke: '#922b21', 'stroke-width': 6, 'paint-order': 'stroke', 'font-family': FONT }, g); return { update: (lt, t) => glow.setAttribute('r', r * (1.4 + .2 * Math.sin(t * 4))) }; };
PROPS.factory = (g, o) => { E('rect', { x: -260, y: -200, width: 520, height: 200, fill: '#a04a3a', stroke: '#5e2b22', 'stroke-width': 4 }, g); for (let i = 0; i < 4; i++) E('path', { d: `M${-260 + i * 130},-200 l65,-60 l65,60 Z`, fill: '#8c3d2f', stroke: '#5e2b22', 'stroke-width': 3 }, g); for (let i = 0; i < 6; i++) E('rect', { x: -230 + i * 80, y: -150, width: 44, height: 56, fill: '#f8e79a', stroke: '#5e2b22', 'stroke-width': 3 }, g); const ch = [[-180, -380], [150, -420]]; ch.forEach(([x, y]) => E('rect', { x: x - 22, y, width: 44, height: -y - 200, fill: '#7b3a2e', stroke: '#4a221a', 'stroke-width': 3 }, g)); const puffs = []; ch.forEach(([x, y]) => { for (let i = 0; i < 4; i++) puffs.push({ e: E('circle', { r: 20, fill: '#95a5a6', opacity: .5 }, g), x, y, i }); }); if (o.text) T(o.text, { x: 0, y: -220, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 900, fill: '#fff', stroke: '#5e2b22', 'stroke-width': 5, 'paint-order': 'stroke', 'font-family': FONT }, g); return { update: (lt, t) => puffs.forEach(p => { const k = (t * .35 + p.i / 4) % 1; p.e.setAttribute('cx', p.x + k * 90); p.e.setAttribute('cy', p.y - k * 160); p.e.setAttribute('r', 16 + k * 40); p.e.setAttribute('opacity', .55 * (1 - k)); }) }; };
PROPS.skyline = (g, o) => { const rr = rnd(7); for (let i = 0; i < 12; i++) { const w = 60 + rr() * 60, h = 180 + rr() * 330, x = -650 + i * 110; const c = ['#5d6d7e', '#34495e', '#2e86c1', '#48c9b0', '#85929e'][i % 5]; E('rect', { x, y: -h, width: w, height: h, fill: c, stroke: '#1b2631', 'stroke-width': 2 }, g); for (let yy = -h + 20; yy < -20; yy += 34) for (let xx = x + 10; xx < x + w - 14; xx += 22) E('rect', { x: xx, y: yy, width: 12, height: 18, fill: '#d6eaf8', opacity: .8 }, g); } return { update() { } }; };
PROPS.bridge = (g, o) => { E('rect', { x: -600, y: -40, width: 1200, height: 20, fill: '#7f8c8d' }, g); for (const x of [-250, 250]) { E('path', { d: `M${x - 20},-20 L${x},-300 L${x + 20},-20 Z`, fill: '#bdc3c7', stroke: '#7f8c8d', 'stroke-width': 3 }, g); for (let i = 1; i < 9; i++) { E('path', { d: `M${x},${-290 + i * 10} L${x - i * 40},-40 M${x},${-290 + i * 10} L${x + i * 40},-40`, stroke: '#ecf0f1', 'stroke-width': 2 }, g); } } return { update() { } }; };
PROPS.coins = (g, o) => { const cs = []; for (let i = 0; i < 8; i++) { const c = E('g', {}, g); E('circle', { r: 26, fill: '#f4d03f', stroke: '#b7950b', 'stroke-width': 4 }, c); T('₫', { y: 10, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 900, fill: '#9a7d0a', 'font-family': FONT }, c); cs.push(c); } return { update: (lt) => cs.forEach((c, i) => { const k = ((lt * .6 + i / 8) % 1); c.setAttribute('transform', `translate(${(i - 4) * 50 + Math.sin(i) * 20},${-k * 300}) scale(${1 - k * .3})`); c.setAttribute('opacity', 1 - k); }) }; };
PROPS.bigtext = (g, o) => { const tx = T('', { x: 0, y: 0, 'text-anchor': 'middle', 'font-size': o.size || 90, 'font-weight': 900, fill: o.color || '#ffde00', stroke: o.stroke || '#922b21', 'stroke-width': 10, 'paint-order': 'stroke', 'font-family': FONT }, g); if (o.sub) T(o.sub, { x: 0, y: (o.size || 90) * .6, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#fff', stroke: '#1b2631', 'stroke-width': 6, 'paint-order': 'stroke', 'font-family': FONT }, g); return { update: (lt) => { if (o.count) { const k = ease(clamp(lt / 1.6, 0, 1)); tx.textContent = (o.prefix || '') + Math.round(o.count * k).toLocaleString('vi-VN') + (o.suffix || ''); } else tx.textContent = o.text; const s = easeOutBack(clamp(lt / .5, 0, 1)); g.setAttribute('transform', `scale(${s})`); } }; };
PROPS.calendar = (g, o) => { E('rect', { x: -110, y: -150, width: 220, height: 200, rx: 14, fill: '#fff', stroke: '#c0392b', 'stroke-width': 5 }, g); E('rect', { x: -110, y: -150, width: 220, height: 56, rx: 14, fill: '#c0392b' }, g); T(o.top || '', { x: 0, y: -110, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 900, fill: '#fff', 'font-family': FONT }, g); T(o.big || '', { x: 0, y: -10, 'text-anchor': 'middle', 'font-size': 70, 'font-weight': 900, fill: '#c0392b', 'font-family': FONT }, g); if (o.sub) T(o.sub, { x: 0, y: 34, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: '#555', 'font-family': FONT }, g); return { update() { } }; };
PROPS.lamp = (g, o) => { E('path', { d: 'M0,-400 L0,-260', stroke: '#333', 'stroke-width': 3 }, g); E('path', { d: 'M-40,-230 L40,-230 L20,-262 L-20,-262 Z', fill: '#2c3e50' }, g); const l = E('path', { d: 'M-40,-230 L-160,40 L160,40 L40,-230 Z', fill: '#fff6a6', opacity: .18 }, g); return { update: (lt, t) => l.setAttribute('opacity', .14 + .05 * Math.sin(t * 3)) }; };
PROPS.crowd = (g, o) => { // rows of small people with flags
  const n = o.n || 14, rows = o.rows || 2; const ppl = []; const rr = rnd(o.seed || 3);
  const cols = ['#c0392b', '#2980b9', '#8a5a3a', '#f3f3ee', '#5e7a3a', '#e67e22', '#2d2d33'];
  for (let r = rows - 1; r >= 0; r--) for (let i = 0; i < n; i++) { const x = i * (o.gap || 64) + (r % 2) * 30, y = -r * 46; const pg = E('g', {}, g); E('rect', { x: x - 16, y: y - 70, width: 32, height: 50, rx: 12, fill: cols[Math.floor(rr() * cols.length)] }, pg); E('circle', { cx: x, cy: y - 88, r: 18, fill: '#f6cfa6' }, pg); if (rr() < .5) E('path', { d: `M${x - 24},${y - 92} Q${x},${y - 104} ${x + 24},${y - 92} L${x},${y - 124} Z`, fill: '#ead69a' }, pg); let fl = null; if (rr() < (o.flags ?? .45)) { E('rect', { x: x + 12, y: y - 160, width: 4, height: 100, fill: '#6d4a2a' }, pg); fl = E('path', { fill: o.flagc || '#da251d' }, pg); } ppl.push({ pg, x, y, fl, ph: rr() * 6 }); }
  return { update: (lt, t) => ppl.forEach(p => { p.pg.setAttribute('transform', `translate(0,${-Math.abs(Math.sin(t * 5 + p.ph)) * (o.jump ?? 6)})`); if (p.fl) p.fl.setAttribute('d', wavePath(t + p.ph, 46, 30, p.x + 16, p.y - 160, 5)); }) };
};
/* ================== SETS (backgrounds) ================== */
const SKY = {
  day: ['#7cc8f2', '#d9f1ff'], dusk: ['#f08a5d', '#ffd6a0'], night: ['#0a1433', '#28407a'], gray: ['#8d9aa8', '#dde3e9'], dawn: ['#f7a072', '#c8e6ff'], indoor: ['#5a1d1d', '#8b2b2b'], ocean: ['#1f5f8b', '#4aa3d8'], fire: ['#3a1020', '#a23b2a']
};
const SETS = {};
function ground(g, col, y = 760, col2) { E('rect', { x: -100, y, width: 1800, height: 300, fill: col }, g); if (col2) E('rect', { x: -100, y, width: 1800, height: 10, fill: col2 }, g); }
function hills(g, col, base, amp, seed, n = 6) { const r = rnd(seed); let d = `M-100,${base}`; for (let i = 0; i <= n; i++) { const x = -100 + i * 1800 / n; d += ` Q${x + 1800 / n / 2},${base - amp * (0.5 + r())} ${x + 1800 / n},${base - amp * r() * .4}`; } d += ` L1700,900 L-100,900 Z`; E('path', { d, fill: col }, g); }
function mountains(g, col, base, h, seed, n = 7) { const r = rnd(seed); let d = `M-100,${base}`; for (let i = 0; i < n; i++) { const x = -100 + (i + .5) * 1800 / n; d += ` L${x + (r() - .5) * 80},${base - h * (.5 + r() * .6)} L${-100 + (i + 1) * 1800 / n},${base - h * r() * .25}`; } d += ` L1700,900 L-100,900Z`; E('path', { d, fill: col }, g); }
function bamboo(g, x, y, s = 1) { for (let i = 0; i < 6; i++) { const bx = x + (i - 3) * 14 * s; const h = (220 + (i % 3) * 50) * s; E('path', { d: `M${bx},${y} Q${bx + (i - 3) * 8},${y - h / 2} ${bx + (i - 3) * 20},${y - h}`, stroke: '#5b8c3a', 'stroke-width': 7 * s, fill: 'none' }, g); for (let j = 0; j < 4; j++) E('ellipse', { cx: bx + (i - 3) * 20 * (j / 4) + 14, cy: y - h * (0.4 + j * .15), rx: 22 * s, ry: 6 * s, fill: '#6fae46', transform: `rotate(${-30 + j * 20},${bx + 14},${y - h * (0.4 + j * .15)})` }, g); } }
function paddies(g, y, col1, col2) { for (let i = 0; i < 5; i++) E('path', { d: `M-100,${y + i * 30} Q800,${y + i * 30 - 12} 1700,${y + i * 30}`, stroke: i % 2 ? col1 : col2, 'stroke-width': 18, fill: 'none', opacity: .7 }, g); }
function windowsRow(g, x, y, w, h, n, col) { for (let i = 0; i < n; i++) { E('rect', { x: x + i * (w / n) + 10, y, width: w / n - 20, height: h, fill: col || '#2c3e50' }, g); E('rect', { x: x + i * (w / n) + 4, y: y - 4, width: 6, height: h + 8, fill: '#2e7d4f' }, g); E('rect', { x: x + (i + 1) * (w / n) - 10, y: y - 4, width: 6, height: h + 8, fill: '#2e7d4f' }, g); } }
function colonial(g, x, w, h, col) { E('rect', { x, y: 760 - h, width: w, height: h, fill: col, stroke: '#a68a5b', 'stroke-width': 3 }, g); E('rect', { x: x - 8, y: 760 - h - 18, width: w + 16, height: 22, fill: '#e3c88f', stroke: '#a68a5b', 'stroke-width': 3 }, g); for (let r = 0; r < Math.floor((h - 40) / 110); r++) windowsRow(g, x + 6, 760 - h + 30 + r * 110, w - 12, 64, Math.max(2, Math.floor(w / 70)), '#5b4a3a'); }
SETS.village = (g, p) => { hills(g, '#9fd59a', 620, 120, 1); hills(g, '#7cc477', 680, 90, 2); ground(g, '#8fcf6f', 740); paddies(g, 790, '#a8de86', '#7cc35e'); bamboo(g, 120, 760, 1); bamboo(g, 1500, 760, .9); const h = E('g', { transform: 'translate(1260,740) scale(.9)' }, g); PROPS.house(h, {}); const h2 = E('g', { transform: 'translate(260,730) scale(.7)' }, g); PROPS.house(h2, {}); if (p.palms) for (const x of [80, 380, 1180, 1540]) { const pg = E('g', { transform: `translate(${x},760) scale(.9)` }, g); const u = PROPS.palm(pg, {}); g._ups = (g._ups || []).concat(u.update); } };
SETS.city = (g, p) => { const cols = ['#f3d28c', '#f0e0b0', '#e9c57e', '#f5d9a1', '#efcf96']; let x = -60; let i = 0; while (x < 1700) { const w = 200 + (i % 3) * 60, h = 300 + (i * 53 % 160); colonial(g, x, w, h, cols[i % 5]); x += w + 30; i++; } ground(g, '#9aa1a8', 760, '#c7ccd1'); E('rect', { x: -100, y: 820, width: 1800, height: 6, fill: '#e5e7e9', 'stroke-dasharray': '40 30' }, g); for (let k = 0; k < 6; k++) { const tg = E('g', { transform: `translate(${80 + k * 300},770) scale(.55)` }, g); PROPS.tree(tg, {}); } if (p.theater) { const th = E('g', { transform: 'translate(800,760) scale(.95)' }, g); PROPS.theater(th, {}); } if (p.palace) { } };
SETS.hall = (g, p) => { E('rect', { x: 0, y: 0, width: 1600, height: 900, fill: '#2d2a72' }, g); for (let i = 0; i < 24; i++) E('rect', { x: i * 70, y: 0, width: 34, height: 640, fill: 'rgba(0,0,0,.12)' }, g); E('rect', { x: 0, y: 620, width: 1600, height: 280, fill: '#8b5a2b' }, g); for (let i = 0; i < 12; i++) E('rect', { x: i * 140, y: 620, width: 4, height: 280, fill: 'rgba(0,0,0,.15)' }, g); const bn = p.text || 'HỘI NGHỊ', bf = PORT ? Math.min(40, 40 * 520 / meas(bn, 40, 900)) : p.fs || 40; E('rect', { x: PORT ? 500 : 140, y: 60, width: PORT ? 600 : 1320, height: PORT ? 74 : 92, rx: 8, fill: '#4338ca', stroke: '#ffc24a', 'stroke-width': 4 }, g); T(bn, { x: 800, y: PORT ? 110 : 122, 'text-anchor': 'middle', 'font-size': bf, 'font-weight': 900, fill: '#ffde00', 'font-family': FONT, 'letter-spacing': 1 }, g); if (p.emblem) { E('circle', { cx: 800, cy: 300, r: 92, fill: '#c0392b', stroke: '#f4d03f', 'stroke-width': 6 }, g); E('path', { d: starPath(800, 300, 60, 24), fill: '#ffde00' }, g); } const ups = []; for (const [x, k] of [[1270, 'vn']].slice(p.flag?0:1)) { const fg = E('g', { transform: `translate(${x},600) scale(1.1)` }, g); ups.push(drawFlag(fg, p.flags ? p.flags[x > 800 ? 1 : 0] : k, 150, 100)); } g._ups = ups; };
SETS.room = (g, p) => { E('rect', { x: 0, y: 0, width: 1600, height: 900, fill: '#e9dcc0' }, g); E('rect', { x: 0, y: 0, width: 1600, height: 60, fill: '#d2c19c' }, g); E('rect', { x: 1080, y: 150, width: 340, height: 280, fill: '#1c2b4a', stroke: '#7a5a3a', 'stroke-width': 14 }, g); for (let i = 0; i < 9; i++) E('rect', { x: 1100 + i * 36, y: 300 - (i * 37 % 120), width: 26, height: 140, fill: '#2f4a7a' }, g); for (let i = 0; i < 20; i++) E('rect', { x: 1104 + (i * 61 % 300), y: 310 + (i * 23 % 100), width: 5, height: 7, fill: '#f9e79f' }, g); E('path', { d: 'M1250,150 L1250,430 M1080,290 L1420,290', stroke: '#7a5a3a', 'stroke-width': 8 }, g); E('rect', { x: 0, y: 640, width: 1600, height: 260, fill: '#a57b4f' }, g); const lp = E('g', { transform: 'translate(600,300)' }, g); g._ups = [PROPS.lamp(lp, {}).update]; if (p.calendar) { const c = E('g', { transform: 'translate(250,360) scale(.8)' }, g); PROPS.calendar(c, p.calendar); } };
SETS.classroom = (g, p) => { E('rect', { x: 0, y: 0, width: 1600, height: 900, fill: '#f6e7c8' }, g); E('rect', { x: 0, y: 640, width: 1600, height: 260, fill: '#c79b6b' }, g); for (let i = 0; i < 12; i++) E('rect', { x: i * 140, y: 640, width: 4, height: 260, fill: 'rgba(0,0,0,.1)' }, g); E('rect', { x: 60, y: 120, width: 180, height: 240, fill: '#aed6f1', stroke: '#8e5a2b', 'stroke-width': 10 }, g); E('path', { d: 'M150,120 L150,360 M60,240 L240,240', stroke: '#8e5a2b', 'stroke-width': 6 }, g); for (const x of [1000, 1300]) { E('rect', { x, y: 690, width: 240, height: 24, fill: '#8e5a2b' }, g); E('rect', { x: x + 20, y: 714, width: 14, height: 80, fill: '#6d4a2a' }, g); E('rect', { x: x + 206, y: 714, width: 14, height: 80, fill: '#6d4a2a' }, g); } T('', { x: 800, y: 80, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#a0522d', 'font-family': FONT }, g); };
SETS.modern = (g, p) => { const sk = E('g', { transform: 'translate(800,700)' }, g); PROPS.skyline(sk, {}); ground(g, '#6c7a89', 700); E('rect', { x: -100, y: 700, width: 1800, height: 200, fill: '#5dade2' }, g); const b = E('g', { transform: 'translate(800,760)' }, g); PROPS.bridge(b, {}); E('rect', { x: -100, y: 790, width: 1800, height: 120, fill: '#58d68d' }, g); for (let i = 0; i < 7; i++) { const tg = E('g', { transform: `translate(${60 + i * 250},830) scale(.4)` }, g); PROPS.tree(tg, {}); } };
