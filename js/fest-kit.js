/* =========================================================
   LỄ HỘI — bộ đồ vẽ dùng chung cho các cảnh lớn trên đầu Sảnh (khung 1600×640).
   Bố cục: khung chào che vùng x 190–900, y 50–410, nên điểm nhấn nằm bên phải (x 800–1550),
   nhân vật đứng ở y ≈ 600. Cảnh cụ thể ở js/fest-scenes.js; ngày lễ, cài đặt ở js/fest.js.
   ========================================================= */
const FK = (() => {
  const K = '#2a2346', st = (w = 3) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const p = (d, f = 'none', w = 3, x = '') => `<path d="${d}" fill="${f}" ${w ? st(w) : ''} ${x}/>`;
  const c = (x, y, r, f, w = 3, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${w ? st(w) : ''} ${x2}/>`;
  const e = (x, y, a, b, f, w = 3, x2 = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${w ? st(w) : ''} ${x2}/>`;
  const at = (x, y, t, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${t}</g>`;
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const many = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  /* nhân vật: chân ở (x,y); extra là đồ mặc, vẽ trong khung 100×100 của nhân vật */
  const who = (n, x, y, s, o, extra = '', behind = '') => `<g transform="translate(${x} ${y}) scale(${s}) translate(-50 -95)">${behind}${TAMA[n](o)}${extra}</g>`;
  const shade = (x, y, r, f = '#6a63b8') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="9" fill="${f}" opacity=".3"/>`;
  const glow = (x, y, r, o = 1, r2 = r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r2}" fill="url(#n-glow)" opacity="${o}"/>`;
  /* khối bồng: mây, tán lá, bụi cây */
  const puff = (x, y, a, b, k, f, w = 3, x2 = '', seed = 5) => { const q = rnd(seed + k), v = [...Array(k)].map((_, i) => { const t = i / k * Math.PI * 2 + q() * .25, m = .92 + q() * .14; return [x + Math.cos(t) * a * m, y + Math.sin(t) * b * m]; });
    return p('M' + v[0].map(n => n.toFixed(1)).join(' ') + v.map((_, i) => { const A = v[i], B = v[(i + 1) % k], r = Math.hypot(B[0] - A[0], B[1] - A[1]) * .56; return ` A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${B[0].toFixed(1)} ${B[1].toFixed(1)}`; }).join('') + 'Z', f, w, x2); };
  const cloud = (x, y, s, f = '#ffffff', o = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-60 20 C-86 20 -84 -10 -58 -10 C-56 -38 -18 -44 -8 -22 C6 -46 48 -38 44 -10 C72 -14 80 20 54 20Z" fill="${f}" opacity="${o}"/>`;
  const flower = (x, y, s, f, core = '#ffd23f', r = 0) => at(x, y, [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-6.6" rx="5" ry="6" fill="${f}" ${st(1.4)} transform="rotate(${a})"/>`).join('') + `<circle r="3" fill="${core}"/>`, s, r);
  const petal = (x, y, s, f, r) => at(x, y, `<path d="M0 -7 C6 -4 5 4 0 7 C-5 4 -6 -4 0 -7Z" fill="${f}"/>`, s, r);
  /* dây võng: gọi fn(x, y, i) tại n điểm */
  const swag = (x1, y1, x2, y2, sag, n, fn, w = 2.4) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + sag * 2; return p(`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`, 'none', w) + many(n, i => { const t = (i + .5) / n, u = 1 - t; return fn(u * u * x1 + 2 * u * t * mx + t * t * x2, u * u * y1 + 2 * u * t * my + t * t * y2, i); }); };
  /* đèn lồng tròn, treo tại (x,y) */
  const lantern = (x, y, s, f, lit = .6) => at(x, y, `${lit ? glow(0, 30, 62, lit) : ''}${p('M0 0 V10 M0 52 V74 M-5 54 V70 M5 54 V70', 'none', 2.2)}${e(0, 31, 27, 21, f, 2.8)}<path d="M-10 11 Q-19 31 -10 51 M10 11 Q19 31 10 51 M0 10 V52" fill="none" ${st(1.5)} opacity=".35"/><path d="M-19 24 q3 -8 9 -10" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".75"/>${p('M-11 7 H11 V13 H-11Z M-11 49 H11 V55 H-11Z', '#ffd84d', 2.2)}`, s);
  const flag = (x, y, f, r = 0) => at(x, y, p('M-12 0 H12 L0 24Z', f, 2.4), 1, r);
  const star5 = (x, y, r, f, w = 3, rot = 0) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; d += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(1) + ' ' + (Math.sin(a) * q).toFixed(1); } return at(x, y, p(d + 'Z', f, w), 1, rot); };
  const spark = (x, y, r, f = '#fff6cf', o = 1) => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0 -10 Q1.4 -1.4 10 0 Q1.4 1.4 0 10 Q-1.4 1.4 -10 0 Q-1.4 -1.4 0 -10Z" fill="${f}" opacity="${o}"/>`;
  const stars = (n, h, seed = 77, f = '#fff6cf') => { const q = rnd(seed); return many(n, () => c((q() * 1600).toFixed(), (q() * h).toFixed(), (1.2 + q() * 2.2).toFixed(1), f, 0, `opacity="${(.35 + q() * .6).toFixed(2)}"`)); };
  const grass = (n, x1, x2, y, f, seed = 9) => { const q = rnd(seed); return many(n, () => { const x = x1 + q() * (x2 - x1), yy = y + q() * 60; return `<path d="M${x.toFixed()} ${yy.toFixed()} q-3 -10 -7 -13 M${x.toFixed()} ${yy.toFixed()} q0 -10 1 -16 M${x.toFixed()} ${yy.toFixed()} q3 -9 8 -12" fill="none" stroke="${f}" stroke-width="3" stroke-linecap="round"/>`; }); };
  const pine = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -100 C8 -84 16 -74 26 -66 Q20 -62 14 -63 C22 -46 30 -38 40 -32 Q30 -27 22 -29 C30 -14 40 -6 50 0 Q0 10 -50 0 C-40 -6 -30 -14 -22 -29 Q-30 -27 -40 -32 C-30 -38 -22 -46 -14 -63 Q-20 -62 -26 -66 C-16 -74 -8 -84 0 -100Z" fill="${c}"/>`;
  /* nhà mái ngói cong kiểu làng quê */
  const tileHouse = (x, y, s, wall, roof, lit = 1) => at(x, y, `${lit ? glow(0, -30, 130, .5, 80) : ''}${p('M-66 0 V-52 H66 V0Z', wall)}${p('M-92 -46 Q-74 -50 -64 -88 Q0 -98 64 -88 Q74 -50 92 -46 Q0 -60 -92 -46Z', roof)}<path d="M-44 -89 Q-50 -66 -58 -52 M-18 -93 Q-20 -72 -24 -56 M18 -93 Q20 -72 24 -56 M44 -89 Q50 -66 58 -52" fill="none" ${st(2)} opacity=".35"/>${p('M-15 0 V-34 H15 V0Z', '#a86a4c')}${p('M0 0 V-34', 'none', 2)}${[-42, 42].map(a => p(`M${a - 12} -14 V-34 H${a + 12} V-14Z`, '#ffe28a', 2.4) + p(`M${a} -34 V-14`, 'none', 1.8)).join('')}`, s);
  const house = (x, y, s, wall, roof) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-30" rx="120" ry="80" fill="url(#n-glow)" opacity=".55"/>
    ${p('M32 -92 V-122 H50 V-76Z', '#c97a5a')}${p('M29 -122 q12 -12 24 0 q3 8 -4 8 h-16 q-7 0 -4 -8z', '#ffffff', 2.5)}
    ${p('M-52 0 V-58 L0 -104 L52 -58 V0Z', wall)}${p('M-68 -50 C-40 -72 -20 -92 0 -112 C20 -92 40 -72 68 -50 Q60 -38 50 -46 Q0 -92 -50 -46 Q-60 -38 -68 -50Z', roof)}
    ${p('M-60 -57 C-38 -76 -18 -96 0 -118 C18 -96 38 -76 60 -57 Q52 -48 44 -57 Q36 -50 28 -66 Q18 -62 14 -78 Q0 -86 -12 -77 Q-20 -62 -30 -66 Q-36 -50 -46 -56 Q-54 -48 -60 -57Z', '#ffffff', 2.5)}
    ${p('M-13 0 V-26 Q0 -42 13 -26 V0Z', '#8b5a4a')}<circle cx="7" cy="-13" r="2" fill="#ffd84d"/>
    ${[-34, 34].map(a => p(`M${a - 11} -18 V-38 Q${a} -48 ${a + 11} -38 V-18Z`, '#ffe28a', 2.5) + p(`M${a} -42 V-18 M${a - 11} -29 H${a + 11}`, 'none', 2)).join('')}<circle cx="0" cy="-66" r="9" fill="#ffe28a" ${st(2.5)}/></g>`;
  const gift = (x, y, w, h, c, r, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">${p(`M${-w / 2} ${-h} H${w / 2} L${w / 2 - 3} 0 Q0 5 ${-w / 2 + 3} 0Z`, c)}
    ${p(`M-8 ${-h} H8 V2 H-8Z`, r, 2)}${p(`M${-w / 2 - 5} ${-h - 14} Q0 ${-h - 18} ${w / 2 + 5} ${-h - 14} V${-h + 4} Q0 ${-h + 8} ${-w / 2 - 5} ${-h + 4}Z`, c)}${p(`M-8 ${-h - 16} H8 V${-h + 5} H-8Z`, r, 2)}
    ${p(`M0 ${-h - 16} C-30 ${-h - 48} -44 ${-h - 18} 0 ${-h - 16} C44 ${-h - 18} 30 ${-h - 48} 0 ${-h - 16}Z`, r, 2.6)}<circle cx="0" cy="${-h - 17}" r="6" fill="${r}" ${st(2.4)}/></g>`;
  /* bóng đèn có quầng sáng */
  const lamp = (x, y, c, r = 7) => `<circle cx="${x}" cy="${y}" r="${r * 3.4}" fill="${c}" opacity=".32" filter="url(#n-blur)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${st(2.2)}/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .3}" fill="#fff"/>`;


  /* ---- đồ mặc, trong khung 100×100 của nhân vật ---- */
  const hand = (x = 77, y = 81, f = '#fff0bd') => e(x, y, 5.4, 4.8, f, 1.9);
  const W = {
    /* Giáng Sinh: viền lông + quả bông cho mũ giọt mực, khăn, sừng, bịt tai */
    santa: () => `${`<path d="M21 34 C32 41 68 41 79 34 Q84 30 80 26 C66 32 34 32 20 26 Q16 30 21 34Z" fill="#ffffff" ${st(1.9)}/><circle cx="52" cy="4" r="6.5" fill="#ffffff" ${st(1.9)}/>`}`,
    scarf: (c, y = 66) => `<path d="M21 ${y} C36 ${y + 8} 64 ${y + 8} 79 ${y} Q83 ${y + 5} 79 ${y + 9} C62 ${y + 17} 38 ${y + 17} 21 ${y + 9} Q17 ${y + 5} 21 ${y}Z" fill="${c}" ${st(1.9)}/><path d="M60 ${y + 12} L64 ${y + 28} L74 ${y + 26} L70 ${y + 10}Z" fill="${c}" ${st(1.9)}/><path d="M63 ${y + 22} l9 -2" stroke="#fff" stroke-width="2.4"/>`,
    antler: () => `<g fill="none"><path d="M34 26 C28 18 28 10 24 4 M29 15 L19 14 M66 26 C72 18 72 10 76 4 M71 15 L81 14" stroke="${K}" stroke-width="7.4" stroke-linecap="round"/><path d="M34 26 C28 18 28 10 24 4 M29 15 L19 14 M66 26 C72 18 72 10 76 4 M71 15 L81 14" stroke="#c98a5a" stroke-width="3.8" stroke-linecap="round"/></g>`,
    muffs: (c, y = 52, x = 13) => `<path d="M${x + 3} ${y} C${x + 2} 6 ${97 - x} 6 ${97 - x} ${y}" fill="none" ${st(4.6)}/><path d="M${x + 3} ${y} C${x + 2} 6 ${97 - x} 6 ${97 - x} ${y}" fill="none" stroke="${c}" stroke-width="2"/><ellipse cx="${x + 1}" cy="${y}" rx="7" ry="9.5" fill="${c}" ${st(1.9)}/><ellipse cx="${99 - x}" cy="${y}" rx="7" ry="9.5" fill="${c}" ${st(1.9)}/>`,
    /* khăn đóng */
    turban: (f = '#ff5468', y = 0) => at(0, y, `<ellipse cx="50" cy="19" rx="25" ry="7" fill="#2a2346"/>${p('M15 38 C12 26 20 15 28 14 Q50 27 72 14 C80 15 88 26 85 38 Q50 22 15 38Z', f, 1.9)}<path d="M18 30 Q34 23 50 30 Q66 23 82 30 M22 22 Q38 21 50 29 Q62 21 78 22" fill="none" ${st(1.3)} opacity=".45"/>`),
    /* áo dài gấm */
    gam: (g = '#ffd84d') => `${[[40, 80], [60, 80], [50, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="none" stroke="${g}" stroke-width="1.7"/><circle cx="${x}" cy="${y}" r="1.1" fill="${g}"/>`).join('')}`,
    /* áo kimono: cổ chéo, đai */
    kimono: (obi = '#ffd84d', col = '#ffffff') => `${p('M37 66 L52 81 L49 84 L33 69Z M63 66 L46 84', col, 1.6)}${p('M63 66 L67 69 L51 85 L47 82Z', col, 1.6)}${p('M34 83 Q50 89 68 83 L68 90 Q50 95 34 90Z', obi, 1.7)}`,
    nonla: (y = 0, r = 0) => `<g transform="rotate(${r} 50 30) translate(0 ${y})">${p('M8 37 Q28 20 50 -2 Q72 20 92 37 Q50 50 8 37Z', '#ffe9b8', 1.9)}<path d="M20 31 Q50 41 80 31 M31 21 Q50 28 69 21 M41 11 Q50 15 59 11" fill="none" ${st(1.2)} opacity=".4"/></g>`,
    party: (f = '#7ec8ff', g = '#ffd84d', x = 50, y = 30, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${p('M-17 0 L0 -34 L17 0 Q0 7 -17 0Z', f, 1.9)}<path d="M-12.500 -9 Q0 -4 12.500 -9 M-7.500 -19 Q0 -15 7.500 -19" fill="none" stroke="${g}" stroke-width="3.6"/>${c(0, -36, 5, g, 1.7)}</g>`,
    bunny: (y = 0) => at(0, y, `${p('M32 28 C20 10 22 -14 31 -15 C41 -15 43 8 43 25Z', '#ffffff', 1.9)}${p('M68 28 C80 10 78 -14 69 -15 C59 -15 57 8 57 25Z', '#ffffff', 1.9)}<path d="M33 18 C28 6 29 -7 32 -8 C37 -7 38 8 38 18Z M67 18 C72 6 71 -7 68 -8 C63 -7 62 8 62 18Z" fill="#ffb3dd"/>`),
    witch: (f = '#6b5bd6', b = '#ffad4d') => `${p('M4 36 C22 25 78 25 96 36 C84 47 16 47 4 36Z', f, 1.9)}${p('M24 34 C34 20 36 4 54 -14 Q66 -20 74 -10 Q62 -8 62 0 C64 14 68 24 76 34 Q50 41 24 34Z', f, 1.9)}${p('M26 31 Q50 39 74 31 L72 24 Q50 31 30 24Z', b, 1.6)}${p('M45 27 h10 v8 h-10Z', '#ffe14d', 1.5)}`,
    crown: () => flower(26, 33, .85, '#ff9fce') + flower(38, 27, .95, '#ffffff') + flower(51, 25, 1, '#ffd84d', '#ff8a3d') + flower(64, 27, .95, '#ff9fce') + flower(76, 33, .85, '#ffffff'),
    fan: (x, y, f, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${p('M0 14 V28', 'none', 3.4)}${p('M-17 0 A17 17 0 1 1 17 0 Q14 14 0 15 Q-14 14 -17 0Z', f, 1.9)}</g>`,
  };
  const DEFS = `<radialGradient id="n-glow"><stop offset="0" stop-color="#fff2b8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffdf9a" stop-opacity=".35"/><stop offset="1" stop-color="#ffdf9a" stop-opacity="0"/></radialGradient>
    <filter id="n-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter><filter id="n-blur2" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="n-cr" filterUnits="userSpaceOnUse" x="0" y="0" width="1600" height="640"><feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.8" xChannelSelector="R" yChannelSelector="G" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .92  0 0 0 -5 2.45" result="s"/><feComponentTransfer in="s" result="s2"><feFuncA type="linear" slope=".3"/></feComponentTransfer><feComposite in="s2" in2="d" operator="in" result="g"/><feMerge><feMergeNode in="d"/><feMergeNode in="g"/></feMerge></filter>`;
  /* cảnh = { sky: [[vị trí, màu]…], grads: {id: [màu trên, màu dưới]}, back, front, over } · back, over không qua nét sáp */
  const draw = s => { const lg = (id, a) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${a.map(([o, k]) => `<stop offset="${o}" stop-color="${k}"/>`).join('')}</linearGradient>`;
    return `<svg class="${s.cls || 'fest-svg'}" viewBox="${s.box || '0 0 1600 640'}" preserveAspectRatio="${s.fit || 'xMidYMid meet'}" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><defs>${DEFS}${lg(s.id || 'n-sky', s.sky)}${Object.entries(s.grads || {}).map(([k, v]) => lg(k, [[0, v[0]], [1, v[1]]])).join('')}</defs>
      <rect width="1600" height="1600" fill="url(#${s.id || 'n-sky'})"/>${s.back}<g filter="url(#n-cr)">${Cozy.soft(s.front)}</g>${s.over || ''}</svg>`; };
  return { K, st, p, c, e, at, rnd, many, who, shade, glow, puff, cloud, flower, petal, swag, lantern, flag, star5, spark, stars, grass, pine, house, tileHouse, gift, lamp, hand, W, draw };
})();
