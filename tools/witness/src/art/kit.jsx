/* Drawing kit: one ink line, flat colour, scalloped shapes. */
import React from 'react';

export const INK = '#1E1E1E';
export const C = {
  sky: '#9BD9FF', g1: '#8CD452', g2: '#A6E06A', g3: '#BDE985', cream: '#FFF8E8', coral: '#F8A387', butter: '#FFE066',
  peri: '#D6E5FF', lilac: '#C9A8FF', brook: '#82D0FC', leaf: '#5DBB63', leaf2: '#35A56B', leaf3: '#8FCBA0', leaf4: '#7CC4B4',
  bark: '#F5C3AE', bark2: '#C98F74', wood: '#E9B98A', wood2: '#C98A5E', skin: '#FFE3D3', white: '#FFFFFF', stone: '#D9D9E3', amber: '#F5A63C', wine: '#B2455E',
};

export function rng(seed) {
  let a = seed * 2654435761 >>> 0;
  return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const f = n => Math.round(n * 10) / 10;

/* Outward scallops through a clockwise list of points. */
export function scallops(pts, close = true, bulge = 0.62) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const n = pts.length;
  for (let i = 1; i <= (close ? n : n - 1); i++) {
    const p = pts[i - 1], q = pts[i % n], r = Math.hypot(q[0] - p[0], q[1] - p[1]) * bulge;
    d += `A${f(r)} ${f(r)} 0 0 1 ${f(q[0])} ${f(q[1])}`;
  }
  return d + (close ? 'Z' : '');
}
export function blob(cx, cy, rx, ry, n, seed = 1, bulge) {
  const r = rng(seed);
  return scallops(Array.from({ length: n }, (_, i) => {
    const a = (i + (r() - 0.5) * 0.45) / n * Math.PI * 2 - Math.PI / 2, k = 0.95 + r() * 0.1;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  }), true, bulge);
}
function pear(cx, cy, rx, ry, n, seed) {
  const r = rng(seed);
  return scallops(Array.from({ length: n }, (_, i) => {
    const a = (i + (r() - 0.5) * 0.3) / n * Math.PI * 2, c = Math.cos(a);
    return [cx + rx * Math.sin(a) * (0.6 + 0.4 * (1 - c) / 2), cy - ry * c];
  }));
}
function ticks(cx, cy, rx, ry, n, seed) {
  const r = rng(seed + 99); let d = '';
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, k = Math.sqrt(r()) * 0.7;
    d += `M${f(cx + Math.cos(a) * rx * k)} ${f(cy + Math.sin(a) * ry * k)}q3.500 4.500 7 0`;
  }
  return d;
}

export const P = ({ d, c = 'none', ...o }) => <path d={d} fill={c} {...o} />;
/* A limb: a fat ink stroke with a slightly thinner coloured one inside. */
export const Limb = ({ d, w = 12, c, line = 2 }) => <><path d={d} fill="none" stroke={INK} strokeWidth={w + line} /><path d={d} fill="none" stroke={c} strokeWidth={w - line} /></>;
export const Dot = ({ x, y, r = 2, c = INK }) => <circle cx={x} cy={y} r={r} fill={c} stroke="none" />;

export function Cone({ x, y, s = 1, c = C.leaf, seed = 1, trunk = C.bark }) {
  const w = 34 * s, h = 48 * s;
  return <g>
    <P c={trunk} d={`M${x - 7 * s} ${y - 34 * s}C${x - 7 * s} ${y - 14 * s} ${x - 9 * s} ${y - 5 * s} ${x - 17 * s} ${y}q${8 * s} ${1 * s} ${11 * s} ${-3 * s}q${3 * s} ${7 * s} ${7 * s} ${1 * s}q${5 * s} ${5 * s} ${15 * s} ${1 * s}C${x + 8 * s} ${y - 6 * s} ${x + 7 * s} ${y - 14 * s} ${x + 7 * s} ${y - 34 * s}Z`} />
    <P c={c} d={pear(x, y - 26 * s - h, w, h, Math.round(13 + s * 2), seed)} />
    <P d={ticks(x, y - 22 * s - h, w * 0.8, h * 0.9, Math.round(8 * s + 3), seed)} />
  </g>;
}
export function Broad({ x, y, s = 1, c = C.leaf, c2 = C.leaf3, seed = 1, trunk = C.bark }) {
  return <g>
    <P c={trunk} d={`M${x - 9 * s} ${y - 66 * s}Q${x - 6 * s} ${y - 14 * s} ${x - 20 * s} ${y}q${10 * s} ${2 * s} ${14 * s} ${-3 * s}q${5 * s} ${7 * s} ${9 * s} ${1 * s}q${7 * s} ${5 * s} ${18 * s} ${1 * s}Q${x + 6 * s} ${y - 14 * s} ${x + 9 * s} ${y - 52 * s}L${x + 26 * s} ${y - 78 * s}L${x + 18 * s} ${y - 82 * s}L${x + 3 * s} ${y - 64 * s}L${x} ${y - 84 * s}Z`} />
    <P c={c2} d={blob(x + 26 * s, y - 96 * s, 32 * s, 28 * s, 10, seed + 5)} />
    <P c={c} d={blob(x - 12 * s, y - 106 * s, 42 * s, 36 * s, 12, seed)} />
    <P d={ticks(x - 12 * s, y - 106 * s, 40 * s, 34 * s, Math.round(9 * s + 2), seed) + ticks(x + 32 * s, y - 94 * s, 20 * s, 20 * s, 3, seed + 2)} />
  </g>;
}
export function Bush({ x, y, w = 60, h = 34, c = C.leaf2, seed = 1 }) {
  const n = Math.max(5, Math.round(w / 13)), r = rng(seed);
  const pts = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI + i / n * Math.PI, k = 0.93 + r() * 0.12; return [x + Math.cos(a) * w / 2 * k, y + Math.sin(a) * h * k]; });
  return <g><P c={c} d={scallops(pts, false) + `Q${x} ${y + 5} ${f(pts[0][0])} ${f(pts[0][1])}Z`} /><P d={ticks(x, y - h * 0.42, w * 0.42, h * 0.42, Math.round(w / 22) + 1, seed)} /></g>;
}
/* Fronds rising from one root. */
export function Fern({ x, y, s = 1, c = C.leaf2, n = 5 }) {
  return <g>{Array.from({ length: n }, (_, i) => {
    const a = (i - (n - 1) / 2) * (120 / n);
    return <path key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeWidth={2 / s} fill={c} d="M0 0C-9 -10 -8 -26 0 -36C8 -26 9 -10 0 0ZM0 -4V-24" />;
  })}</g>;
}
export const Tuft = ({ x, y, s = 1 }) => <P d={`M${x - 9 * s} ${y}q${1 * s} ${-6 * s} ${5 * s} ${-8 * s}q${0} ${4 * s} ${1 * s} ${6 * s}q${2 * s} ${-7 * s} ${5 * s} ${-9 * s}q${0} ${5 * s} ${1 * s} ${9 * s}q${2 * s} ${-5 * s} ${6 * s} ${-6 * s}q${-1 * s} ${4 * s} ${0} ${8 * s}`} />;
export const Daisy = ({ x, y, s = 1, c = '#fff' }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>
  <P d="M0 0V-24" /><P c={C.leaf3} d="M0 -2C-4 -12 -14 -12 -15 -9C-14 -3 -6 0 0 -2C4 -12 13 -13 15 -10C14 -4 6 0 0 -2Z" />
  {[0, 45, 90, 135, 180, 225, 270, 315].map(a => <ellipse key={a} cx="0" cy="-9.500" rx="3.800" ry="6.500" fill={c} transform={`translate(0 -30) rotate(${a})`} />)}
  <circle cx="0" cy="-30" r="4.500" fill={C.butter} /></g>;
export const Allium = ({ x, y, s = 1, c = C.lilac }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>
  <P d="M0 0V-26" /><P c={C.leaf} d="M0 -3Q-12 -5 -14 -15Q-3 -14 0 -3Q12 -5 14 -15Q3 -14 0 -3Z" /><P c={c} d={blob(0, -36, 13, 12, 9, 3)} /><P d="M-5 -40l3 3m6 -6l-2 4m-7 6l4 -1m4 1l3 -3" /></g>;
export const Shroom = ({ x, y, s = 1, c = C.coral }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>
  <P c="#fff" d="M-5 -14Q-3 -4 -6 0Q0 3 6 0Q3 -4 5 -14Z" /><P c={c} d="M-17 -13C-15 -30 15 -30 17 -13Q0 -7 -17 -13Z" /><circle cx="-6" cy="-19" r="2.500" fill="#fff" strokeWidth="1.500" /><circle cx="5" cy="-21" r="2" fill="#fff" strokeWidth="1.500" /></g>;
export const Stone = ({ x, y, s = 1, c = C.stone }) => <P c={c} d={`M${x - 13 * s} ${y}C${x - 14 * s} ${y - 9 * s} ${x - 6 * s} ${y - 13 * s} ${x} ${y - 12 * s}C${x + 9 * s} ${y - 13 * s} ${x + 14 * s} ${y - 6 * s} ${x + 12 * s} ${y}Q${x} ${y + 3 * s} ${x - 13 * s} ${y}Z`} />;
export const Pot = ({ x, y, s = 1, c = C.coral }) => <P c={c} d={`M${x - 13 * s} ${y - 22 * s}h${26 * s}v${6 * s}h${-3 * s}l${-3 * s} ${16 * s}h${-14 * s}l${-3 * s} ${-16 * s}h${-3 * s}ZM${x - 10 * s} ${y - 16 * s}h${20 * s}`} />;
export const Cloud = ({ x, y, s = 1, seed = 2 }) => <P c="#fff" d={blob(x, y, 62 * s, 20 * s, 11, seed, 0.6)} />;
export const Drop = ({ x, y, s = 1 }) => <path d={`M${x} ${y}c${-1 * s} ${5 * s} ${-6 * s} ${8 * s} ${-5 * s} ${13 * s}c${1 * s} ${5 * s} ${8 * s} ${5 * s} ${9 * s} 0c${1 * s} ${-5 * s} ${-3 * s} ${-8 * s} ${-4 * s} ${-13 * s}Z`} fill={C.brook} />;

export function Star({ r = 14, c = C.butter }) {
  const k = r * 0.24;
  return <path d={`M0 ${-r}Q${k} ${-k} ${r} 0Q${k} ${k} 0 ${r}Q${-k} ${k} ${-r} 0Q${-k} ${-k} 0 ${-r}Z`} fill={c} />;
}
export const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
