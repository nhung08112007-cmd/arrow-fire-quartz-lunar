/* Cảnh Giáng Sinh cho Sảnh, khung 1600×640. BẢN THỬ chờ duyệt: chưa nạp trong index.html. Cần Cozy (art.js) và TAMA. */
const Noel = (() => {
  const K = '#2a2346', st = (w = 3) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const p = (d, f = 'none', w = 3, x = '') => `<path d="${d}" fill="${f}" ${w ? st(w) : ''} ${x}/>`;
  const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77);
  /* nhân vật: chân ở (x,y) */
  const who = (n, x, y, s, o, extra = '', flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(-50 -95)">${TAMA[n](o)}${extra}</g>`;
  const pine = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -100 C8 -84 16 -74 26 -66 Q20 -62 14 -63 C22 -46 30 -38 40 -32 Q30 -27 22 -29 C30 -14 40 -6 50 0 Q0 10 -50 0 C-40 -6 -30 -14 -22 -29 Q-30 -27 -40 -32 C-30 -38 -22 -46 -14 -63 Q-20 -62 -26 -66 C-16 -74 -8 -84 0 -100Z" fill="${c}"/>`;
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

  /* cây thông: 4 tầng tán xoè, mép phồng, tuyết đọng */
  const tier = (cy, w, h, c, c2) => { const n = 5, a = []; let d = `M0 ${cy - h} C${w * .16} ${cy - h * .6} ${w * .34} ${cy - h * .3} ${w} ${cy}`; for (let i = 0; i < n; i++) d += ` q${-w * .1} ${h * .17} ${-w * 2 / n} ${i < n / 2 - .5 ? h * .045 : i > n / 2 ? -h * .045 : 0}`; d += ` C${-w * .34} ${cy - h * .3} ${-w * .16} ${cy - h * .6} 0 ${cy - h}Z`;
    return p(d, c) + `<path d="M${w * .12} ${cy - h * .62} C${w * .3} ${cy - h * .32} ${w * .55} ${cy - h * .12} ${w * .86} ${cy - 1} Q${w * .5} ${cy + h * .04} ${w * .22} ${cy - 2} Q${w * .3} ${cy - h * .3} ${w * .12} ${cy - h * .62}Z" fill="${c2}" opacity=".5"/>`
      + p(`M${-w * .99} ${cy} C${-w * .6} ${cy - h * .16} ${-w * .36} ${cy - h * .32} ${-w * .2} ${cy - h * .56} C${-w * .22} ${cy - h * .3} ${-w * .4} ${cy - h * .1} ${-w * .52} ${cy - h * .02} Q${-w * .66} ${cy - h * .1} ${-w * .74} ${cy + h * .02} Q${-w * .86} ${cy - h * .04} ${-w * .99} ${cy}Z`, '#ffffff', 0, 'opacity=".92"'); };
  const tree = (x, y) => { const T = [[-34, 172, 176, '#2f9e78', '#1f7f66'], [-128, 142, 160, '#38ab80', '#24896c'], [-214, 110, 142, '#45b98a', '#2c9674'], [-290, 78, 120, '#55c795', '#37a37d']];
    const L = ['#ffd84d', '#ff6b7e', '#7ec8ff', '#ff9fce', '#fff0a0'];
    return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="-170" rx="330" ry="290" fill="url(#n-glow)" opacity=".75"/><ellipse cx="0" cy="4" rx="230" ry="30" fill="#ffd98a" opacity=".5" filter="url(#n-blur2)"/>
      ${p('M-24 -40 L-28 6 Q0 14 28 6 L24 -40Z', '#a86a4c')}
      ${T.map(([cy, w, h, c, c2], k) => tier(cy, w, h, c, c2)).join('')}
      ${T.map(([cy, w], k) => { const yy = cy - 26, ww = w * .5, n = 5 - (k > 1) - (k > 2); const at = t => [-ww + 2 * ww * t, yy - 12 + 34 * 4 * t * (1 - t) * .9 - (1 - t) * 4]; const pts = [...Array(9)].map((_, i) => at(i / 8)); return p('M' + pts.map(q => q.map(v => v.toFixed(1)).join(' ')).join(' L'), 'none', 2) + [...Array(n)].map((_, i) => { const [a, b] = at((i + .5) / n); return lamp(a, b + 7, L[(i + k * 2) % 5], 7.5 - k * .6); }).join(''); }).join('')}
      ${[[-92, -62, '#ff6b7e'], [58, -52, '#b9a2ff'], [106, -46, '#ffd84d'], [-40, -140, '#7ec8ff'], [66, -146, '#ff9fce'], [-22, -224, '#ffd84d'], [38, -226, '#ff6b7e'], [-22, -50, '#ff9fce']].map(([a, b, c]) => `<path d="M${a} ${b - 16} v-7" ${st(2)}/><circle cx="${a}" cy="${b}" r="14" fill="${c}" ${st(2.6)}/><path d="M${a - 8} ${b - 3} q2 -7 8 -8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>`).join('')}
      <circle cx="0" cy="-424" r="120" fill="url(#n-glow)"/>${who('star', 0, -374, .98, { mood: 'joy' })}</g>`; };

  const fur = 'fill="#ffffff"';
  const santa = `${`<path d="M21 34 C32 41 68 41 79 34 Q84 30 80 26 C66 32 34 32 20 26 Q16 30 21 34Z" ${fur} ${st(1.9)}/><circle cx="52" cy="4" r="6.5" ${fur} ${st(1.9)}/>`}`;
  const scarf = (c, y = 66) => `<path d="M21 ${y} C36 ${y + 8} 64 ${y + 8} 79 ${y} Q83 ${y + 5} 79 ${y + 9} C62 ${y + 17} 38 ${y + 17} 21 ${y + 9} Q17 ${y + 5} 21 ${y}Z" fill="${c}" ${st(1.9)}/><path d="M60 ${y + 12} L64 ${y + 28} L74 ${y + 26} L70 ${y + 10}Z" fill="${c}" ${st(1.9)}/><path d="M63 ${y + 22} l9 -2" stroke="#fff" stroke-width="2.4"/>`;
  const antler = `<g fill="none"><path d="M34 26 C28 18 28 10 24 4 M29 15 L19 14 M66 26 C72 18 72 10 76 4 M71 15 L81 14" stroke="${K}" stroke-width="7.4" stroke-linecap="round"/><path d="M34 26 C28 18 28 10 24 4 M29 15 L19 14 M66 26 C72 18 72 10 76 4 M71 15 L81 14" stroke="#c98a5a" stroke-width="3.8" stroke-linecap="round"/></g>`;
  const muffs = (c, y = 52, x = 13) => `<path d="M${x + 3} ${y} C${x + 2} 6 ${97 - x} 6 ${97 - x} ${y}" fill="none" ${st(4.6)}/><path d="M${x + 3} ${y} C${x + 2} 6 ${97 - x} 6 ${97 - x} ${y}" fill="none" stroke="${c}" stroke-width="2"/><ellipse cx="${x + 1}" cy="${y}" rx="7" ry="9.5" fill="${c}" ${st(1.9)}/><ellipse cx="${99 - x}" cy="${y}" rx="7" ry="9.5" fill="${c}" ${st(1.9)}/>`;

  const defs = `<defs><linearGradient id="n-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3a86"/><stop offset=".42" stop-color="#7a6fcb"/><stop offset=".74" stop-color="#d9b2ea"/><stop offset="1" stop-color="#ffdfe2"/></linearGradient>
    <radialGradient id="n-glow"><stop offset="0" stop-color="#fff2b8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffdf9a" stop-opacity=".35"/><stop offset="1" stop-color="#ffdf9a" stop-opacity="0"/></radialGradient>
    <linearGradient id="n-s1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3aaf0"/><stop offset="1" stop-color="#d9c9f7"/></linearGradient>
    <linearGradient id="n-s2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcdcff"/><stop offset="1" stop-color="#f0e8ff"/></linearGradient>
    <linearGradient id="n-s3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe2ff"/></linearGradient>
    <filter id="n-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter><filter id="n-blur2" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="n-cr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.8" xChannelSelector="R" yChannelSelector="G" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .92  0 0 0 -5 2.45" result="s"/><feComponentTransfer in="s" result="s2"><feFuncA type="linear" slope=".3"/></feComponentTransfer><feComposite in="s2" in2="d" operator="in" result="g"/><feMerge><feMergeNode in="d"/><feMergeNode in="g"/></feMerge></filter></defs>`;

  const scene = () => {
    const stars = [...Array(46)].map(() => { const x = rnd() * 1600, y = rnd() * 300, r = 1.2 + rnd() * 2.2; return `<circle cx="${x.toFixed()}" cy="${y.toFixed()}" r="${r.toFixed(1)}" fill="#fff6cf" opacity="${(.35 + rnd() * .6).toFixed(2)}"/>`; }).join('');
    const back = `<rect width="1600" height="640" fill="url(#n-sky)"/>${stars}
      <circle cx="1400" cy="120" r="230" fill="url(#n-glow)" opacity=".5"/><circle cx="1400" cy="120" r="54" fill="#fff6d2"/><circle cx="1384" cy="106" r="9" fill="#ffe6a6" opacity=".7"/><circle cx="1418" cy="136" r="6" fill="#ffe6a6" opacity=".7"/>
      <path d="M0 402 C160 330 300 352 440 384 C600 420 720 330 900 346 C1080 362 1180 316 1330 340 C1450 358 1540 336 1600 326 V640 H0Z" fill="url(#n-s1)"/>
      ${[[40, 398, .7], [84, 384, .95], [140, 374, .75], [330, 372, .8], [380, 384, 1.05], [690, 372, .8], [735, 366, 1], [1190, 348, .8], [1240, 350, 1.05], [1470, 356, .9], [1520, 352, 1.15], [1572, 346, .85]].map(([x, y, s]) => pine(x, y, s, '#8d86d8')).join('')}`;
    const mid = Cozy.soft(`<path d="M-10 468 C120 408 300 418 470 446 C620 470 760 424 900 432 C1100 444 1300 408 1610 440 V650 H-10Z" fill="url(#n-s2)"/>
      ${house(212, 440, .98, '#ffc9d9', '#ff7a8a')}${house(560, 462, .8, '#cfe6ff', '#8b7cf5')}${house(356, 452, .7, '#fff0c2', '#5cb8ff')}
      ${[[92, 452, 1.05], [292, 436, .8], [456, 456, 1], [652, 460, .85]].map(([x, y, s]) => pine(x, y, s, '#5f9fb8')).join('')}
      ${house(1500, 446, .92, '#ffd9b8', '#ff8fc8')}${[[1400, 440, 1.1], [1586, 452, 1]].map(([x, y, s]) => pine(x, y, s, '#5f9fb8')).join('')}`);
    const front = Cozy.soft(`<path d="M-10 540 C160 486 340 500 520 520 C700 540 860 502 1060 506 C1260 510 1430 486 1610 516 V650 H-10Z" fill="url(#n-s3)"/>
      ${tree(1090, 552)}
      ${gift(956, 588, 66, 52, '#7ec8ff', '#ffd84d', -3)}${gift(1218, 584, 80, 62, '#ff6b7e', '#fff0a0', 2)}${gift(1012, 604, 52, 38, '#b9a2ff', '#ff9fce', 4)}`)
      + Cozy.soft(`<g>${[[806, 604, 70], [1340, 604, 62], [1148, 618, 58], [648, 600, 54], [1470, 606, 56]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="9" fill="#8f8ad6" opacity=".35"/>`).join('')}
      ${who('mascot', 806, 604, 1.95, { mood: 'joy', hat: '#ff5468' }, santa)}
      ${who('ghost', 648, 600, 1.35, { mood: 'happy' }, scarf('#5cb8ff', 60))}
      ${who('prof', 1340, 604, 1.75, { mood: 'star' }, muffs('#ff9fce', 50, 9))}
      ${who('tomato', 1148, 622, 1.2, { mood: 'joy' }, antler)}
      ${who('booky', 1470, 606, 1.25, { mood: 'joy' }, `<g transform="translate(50 18) rotate(-10)">${p('M-22 2 C-18 -20 0 -30 20 -26 Q14 -14 22 0Z', '#ff5468', 1.9)}${p('M-26 5 Q0 -4 26 2 Q28 -5 24 -7 Q0 -12 -25 -4 Q-30 0 -26 5Z', '#ffffff', 1.9)}<circle cx="21" cy="-27" r="6" fill="#ffffff" ${st(1.9)}/></g>`)}</g>
      <path d="M-10 622 C120 586 260 604 420 616 C620 630 760 606 900 618 C1060 632 1240 606 1400 616 C1500 622 1560 606 1610 610 V650 H-10Z" fill="#ffffff"/>`);
    const snow = [...Array(70)].map((_, i) => { const x = rnd() * 1600, y = rnd() * 600, r = 2 + rnd() * (i % 9 ? 3.4 : 8); return `<circle cx="${x.toFixed()}" cy="${y.toFixed()}" r="${r.toFixed(1)}" fill="#fff" opacity="${(i % 9 ? .85 : .5)}"/>`; }).join('');
    return `<svg viewBox="0 0 1600 640" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round" style="display:block;width:100%">${defs}<g>${back}</g><g filter="url(#n-cr)">${mid}${front}</g>${snow}</svg>`;
  };
  return { scene };
})();
