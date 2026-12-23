/* ================== NGÔN NGỮ KỊCH BẢN ==================
   Thời gian tính theo nhịp lời thoại: 2.3 = 30% của câu thuyết minh thứ ba.
   sec = mã mục trong c1/c2/c3.js; q = câu quiz của mục; k = câu tình huống (exam.js). */
const PP = (type, t0, t1, o) => [type + t0, type, Object.assign({ x: BOX.x, y: BOX.y, pop: false, t0, t1 }, o)];
const G = (t0, t1, items, o) => PP('grid', t0, t1, Object.assign({ items: items.map(i => Array.isArray(i) ? i : [i]) }, o));
const TR = (t0, t1, items) => G(t0, t1, items, { trap: 1, head: 'BẪY THI', hc: '#b45309', cols: 1, size: 29, maxh: 150 });
const TB = (t0, t1, cols, rows, o) => PP('tbl', t0, t1, Object.assign({ cols, rows }, o));
const QT = (t0, t1, who, text, o) => PP('quote', t0, t1, Object.assign({ x: 370, y: 130, who, text, pop: true }, o));
const CL = (t0, t1, items, o) => PP('climb', t0, t1, Object.assign({ items, y: 110 }, o));
const OB = (type, t0, t1, x, y, o) => PP(type, t0, t1, Object.assign({ x, y, pop: true }, o));
const co = (x = 150, o) => ['C', 'teacher', Object.assign({ x, label: 'Cô Mai', flip: x > 800 }, o)];
const thay = (x = 150, o) => ['H', 'teacherM', Object.assign({ x, label: 'Thầy Nam', flip: x > 800 }, o)];
const minh = (x = 1385, o) => ['M', 'student', Object.assign({ x, label: 'Minh', flip: x > 800 }, o)];
const lan = (x = 1510, o) => ['L', 'studentW', Object.assign({ x, label: 'Lan', flip: x > 800 }, o)];
const ai = (id, type, x, label, o) => [id, type, Object.assign({ x, label, flip: x > 800 }, o)];
const clean = s => s.replace(/\[\[/g, '{{').replace(/\]\]/g, '}}');
function sc(sec, title, o) {
  const s = [...C1, ...C2, ...C3].find(z => z.id === sec); if (!s) throw Error(sec);
  const cast = o.cast || [co(), minh(), lan()], n = o.subs.length;
  o.sets = (o.sets || [[0, 'classroom']]).map(z => typeof z === 'string' ? [0, z] : z);
  o.props.forEach(p => { const z = p[2]; if (z.y !== BOX.y || !/grid|tbl/.test(p[1])) return; let st = o.sets[0]; o.sets.forEach(q => { if (q[0] <= z.t0) st = q; }); if (st[1] === 'hall') { z.y = 172; z.h = Math.min(z.h || BOX.h, 505); } });
  if (!o.act) { const st = ['write', 'think', 'read', 'point', 'cheer'], ac = []; cast.forEach(([id, ty], j) => { for (let b = 0; b < n; b++) { if (/teacher/.test(ty)) ac.push([id, b + (b ? .05 : .3), b + .8, b % 3 === 2 ? 'point' : 'teach']); else if (b % 2 === j % 2) ac.push([id, b + .35, b + .9, st[(b + j) % 5]]); } }); o.act = ac; }
  if (!o.mv && !o.still) { o.mv = []; cast.forEach(([id, , z]) => { if (z.t0) return; const to = z.x; z.x = to < 800 ? -120 : 1720; o.mv.push([id, 0.02, .28, to]); }); }
  const qs = (o.q || []).map(i => s.quiz[i]).concat((o.k || []).map(i => CASES[i].slice(2)));
  return Object.assign(o, { sec: s, title, cast, period: `Mục ${s.num} · Giáo trình tr. ${s.pg}`, keys: (o.tr ? o.tr.map(i => s.traps[i]) : s.traps).map(clean), quiz: qs.map(q => ({ q: q[0], a: q.slice(1, 5), why: q[5] })) });
}
const CHAPTERS = [];
