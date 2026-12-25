/* Tranh màu nước & chì màu của Trường Gấu Trúc. Mọi hình đều vẽ tay bằng SVG, nhân vật gốc.
   P = mảng màu + viền chì · W = vệt màu loang không viền · K = chỉ nét chì · kid() = một bạn học sinh */
const INK = '#6B5243', BLK = '#4A4340', MILK = '#FFFDF8';
const mixc = (h, t, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - k) + parseInt(t.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const dk = (h, k = .3) => mixc(h, '#7A4A34', k);
const P = (d, f = MILK, w = 1.7, x = '') => `<g ${x}><path d="${d}" fill="${f}" ${f[0] === '#' ? `stroke="${dk(f, .45)}" stroke-width="6" stroke-opacity=".17"` : ''}/><path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const W = (d, f, o = .4) => `<path d="${d}" fill="${f}" opacity="${o}"/>`;
const K = (d, w = 1.6, c = INK, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const el = (x, y, a, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`;
const rc = (x, y, w, h, r = 4) => `M${x + r} ${y + .6}H${x + w - r}Q${x + w} ${y} ${x + w + .5} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x - .4} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y + .6}Z`;
const T = (x, y, s, t, c = INK, x2 = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-family="'ZCOOL XiaoWei','LXGW WenKai',serif" ${x2}>${t}</text>`;
const at = (x, y, s, g, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s * f} ${s})">${g}</g>`;
/* số ngẫu nhiên cố định để tranh lần nào vẽ cũng giống nhau */
const rnd = seed => { seed = seed * 48271 % 2147483647; seed = seed * 48271 % 2147483647; return () => (seed = (seed * 16807) % 2147483647) / 2147483647; };
const blob = (x, y, r, n, seed, k = .22) => { const R = rnd(seed), p = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, q = r * (1 - k / 2 + R() * k); p.push([x + Math.cos(a) * q, y + Math.sin(a) * q * .86]); } const f = v => v.toFixed(1); let d = ''; p.forEach((a, i) => { const b = p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const o = Math.hypot(m[0] - x, m[1] - y) || 1, u = r * .34; if (!i) d = `M${f(a[0])} ${f(a[1])}`; d += `Q${f(m[0] + (m[0] - x) / o * u)} ${f(m[1] + (m[1] - y) / o * u)} ${f(b[0])} ${f(b[1])}`; }); return d + 'Z'; };
const bush = (x, y, r, c = '#8AB573', s = 7) => P(blob(x, y, r, 9, s * 131 + 7), c, 1.5) + W(blob(x - r * .25, y - r * .25, r * .5, 7, s * 17 + 3), '#F7E38C', .28) + W(blob(x + r * .3, y + r * .3, r * .5, 7, s * 19 + 3), '#4A6B53', .2) + K(`M${x - r * .5} ${y}q4 -7 9 -1M${x + r * .1} ${y + r * .3}q4 -7 9 -1M${x + r * .15} ${y - r * .4}q4 -6 8 0`, 1.2, '#5E7F4C', .7);

const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="wc" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="3" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency=".011 .017" numOctaves="4" seed="11" result="m"/>
 <feColorMatrix in="m" values="0 0 0 0 1  0 0 0 0 .985  0 0 0 0 .94  2.6 0 0 0 -1.12" result="hi"/><feComposite in="hi" in2="d" operator="in" result="hi2"/><feComponentTransfer in="hi2" result="hi3"><feFuncA type="linear" slope=".4"/></feComponentTransfer>
 <feColorMatrix in="m" values="0 0 0 0 .55  0 0 0 0 .34  0 0 0 0 .22  0 -3 0 0 1.32" result="lo"/><feComposite in="lo" in2="d" operator="in" result="lo2"/><feComponentTransfer in="lo2" result="lo3"><feFuncA type="linear" slope=".09"/></feComponentTransfer>
 <feTurbulence type="fractalNoise" baseFrequency=".5 .62" numOctaves="2" seed="5" result="g"/><feColorMatrix in="g" values="0 0 0 0 1  0 0 0 0 .98  0 0 0 0 .93  0 0 0 -7 3.5" result="gr"/><feComposite in="gr" in2="d" operator="in" result="gr2"/><feComponentTransfer in="gr2" result="gr3"><feFuncA type="linear" slope=".27"/></feComponentTransfer>
 <feMerge><feMergeNode in="d"/><feMergeNode in="hi3"/><feMergeNode in="lo3"/><feMergeNode in="gr3"/></feMerge></filter>
<filter id="wcs" x="-8%" y="-8%" width="116%" height="118%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency=".03 .04" numOctaves="3" seed="8" result="m"/><feColorMatrix in="m" values="0 0 0 0 1  0 0 0 0 .985  0 0 0 0 .94  2.6 0 0 0 -1.15" result="hi"/><feComposite in="hi" in2="d" operator="in" result="hi2"/><feComponentTransfer in="hi2" result="hi3"><feFuncA type="linear" slope=".42"/></feComponentTransfer>
 <feMerge><feMergeNode in="d"/><feMergeNode in="hi3"/></feMerge></filter>
<filter id="cut" x="-12%" y="-12%" width="124%" height="130%"><feMorphology in="SourceAlpha" operator="dilate" radius="3.4" result="m"/><feGaussianBlur in="m" stdDeviation=".7" result="mb"/><feComponentTransfer in="mb" result="ms"><feFuncA type="linear" slope="3" intercept="-1"/></feComponentTransfer><feFlood flood-color="#FFFDF8"/><feComposite in2="ms" operator="in" result="w"/><feGaussianBlur in="ms" stdDeviation="1.6" result="b"/><feOffset in="b" dy="2.4" result="o"/><feFlood flood-color="#8B6244" flood-opacity=".34"/><feComposite in2="o" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="edge" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".021" numOctaves="1" seed="6" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation=".55"/></filter>
<pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 2H7M0 5.4H5" stroke="#8B6244" stroke-width="1" opacity=".5"/></pattern>
<pattern id="hatchw" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M0 2H8M1 6H7" stroke="#fff" stroke-width="1.3" opacity=".6"/></pattern>
<pattern id="brick" width="34" height="18" patternUnits="userSpaceOnUse"><path d="M2 4h11M20 4.6h9M10 13h12M28 13.4h5" stroke="#A85F40" stroke-width="2.4" stroke-linecap="round" opacity=".33"/></pattern>
<pattern id="speck" width="46" height="38" patternUnits="userSpaceOnUse"><path d="M5 6h.1M18 14h.1M33 5h.1M41 22h.1M10 27h.1M26 31h.1M37 34h.1M22 22h.1" stroke="#6F7480" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></pattern>
</defs></svg>`;

/* ---------- nhân vật: đầu bè như kẹo dẻo, mắt chấm, đồng phục thuỷ thủ. Chân chạm y=0, cao ~150 ---------- */
const FUR = { panda: MILK, cat: MILK, grey: '#C9CDD2', ginger: '#E9A97C', calico: MILK, pink: '#F4B9C4', blue: '#A5D3E2', rabbit: '#FBEFEA', dog: '#DDA574', bun: MILK, ghost: MILK, black: '#6A615D' };
const limb = (x0, y0, x1, y1, c, w = 13, b = 5) => { const mx = (x0 + x1) / 2 + (x0 < 0 ? -b : b), my = (y0 + y1) / 2 + 2, d = `M${x0} ${y0}Q${mx} ${my} ${x1} ${y1}`; return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 3}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
function kid(o = {}) {
  const { sp = 'panda', arms = [[-40, -36], [40, -36]], eyes = 'dot', mouth = 'w', glasses, patch, back, hold = '', skirt = '#8FAECB', bag, hat = '', sit, tilt = 0, nobody, cheeks = 1 } = o;
  const fur = o.fur || FUR[sp], limbC = sp === 'panda' ? BLK : fur, faceInk = sp === 'black' ? '#FFF6E8' : '#3D3835';
  
  const ears = {
    panda: P(el(-45, -137, 17, 16), BLK) + P(el(45, -137, 17, 16), BLK) + W(el(-49, -142, 7, 6), '#9A8E86', .4) + W(el(41, -142, 7, 6), '#9A8E86', .4),
    rabbit: P('M-30 -132C-52 -168 -48 -196 -36 -196C-22 -196 -14 -166 -14 -136Z', fur) + P('M30 -132C52 -168 62 -186 50 -194C36 -200 14 -166 14 -136Z', fur) + W('M-28 -140C-42 -168 -40 -186 -35 -186C-28 -186 -22 -162 -20 -140Z', '#F2B5A7', .7) + W('M28 -140C44 -168 52 -182 46 -186C38 -188 22 -162 20 -140Z', '#F2B5A7', .7),
    dog: '', bun: P('M-12 -138C-14 -152 -4 -150 0 -158C4 -150 14 -152 12 -138Z', fur), ghost: ''
  }[sp] ?? (P('M-54 -118C-60 -146 -54 -160 -47 -158C-38 -155 -26 -146 -20 -138Z', sp === 'calico' ? '#E9A97C' : fur) + P('M54 -118C60 -146 54 -160 47 -158C38 -155 26 -146 20 -138Z', sp === 'calico' ? BLK : fur) + W('M-49 -130C-52 -146 -50 -152 -46 -151C-41 -148 -36 -144 -32 -140Z', '#F2B5A7', .75) + W('M49 -130C52 -146 50 -152 46 -151C41 -148 36 -144 32 -140Z', '#F2B5A7', .75));
  const head = 'M-61 -101C-63 -130 -38 -143 0 -143C38 -143 63 -130 61 -101C60 -77 37 -69 0 -69C-37 -69 -60 -77 -61 -101Z';
  let f = '';
  if (sp === 'calico') f += W('M14 -142C44 -140 61 -128 60 -104C46 -98 34 -108 32 -118C22 -118 12 -130 14 -142Z', BLK, .85) + W('M-22 -142C-46 -138 -60 -128 -60 -110C-48 -106 -38 -114 -36 -122C-28 -124 -22 -132 -22 -142Z', '#E9A97C', .9);
  if (sp === 'grey' || sp === 'ginger') f += K('M-9 -142v9M0 -143v12M9 -142v9', 3, dk(fur, .55), .55) + W('M-30 -84C-30 -96 30 -96 30 -84C30 -72 -30 -70 -30 -84Z', MILK, .75);
  f += W('M-58 -92C-52 -76 -30 -71 0 -71C30 -71 52 -76 58 -92C50 -82 30 -78 0 -78C-30 -78 -50 -82 -58 -92Z', '#C88B5E', .2);
  if (!back) {
    if (patch) f += P('M-41 -103C-41 -114 -27 -119 -19 -112C-12 -105 -18 -93 -28 -91C-37 -90 -41 -95 -41 -103Z', BLK, 1) + P('M41 -103C41 -114 27 -119 19 -112C12 -105 18 -93 28 -91C37 -90 41 -95 41 -103Z', BLK, 1);
    const ec = patch ? '#FFF6E8' : faceInk, ex = patch ? 26 : 25;
    f += { dot: `<ellipse cx="${-ex}" cy="-104" rx="${patch ? 2.6 : 3}" ry="${patch ? 3 : 4.2}" fill="${ec}"/><ellipse cx="${ex}" cy="-104" rx="${patch ? 2.6 : 3}" ry="${patch ? 3 : 4.2}" fill="${ec}"/>`, joy: K(`M${-ex - 6} -102q6 -7 12 0M${ex - 6} -102q6 -7 12 0`, 2.2, ec), sleep: K(`M${-ex - 6} -105q6 6 12 0M${ex - 6} -105q6 6 12 0`, 2.2, ec), wink: `<ellipse cx="${-ex}" cy="-104" rx="3" ry="4.2" fill="${ec}"/>` + K(`M${ex - 6} -102q6 -6 12 0`, 2.2, ec), down: K(`M${-ex - 6} -101q6 4 12 0M${ex - 6} -101q6 4 12 0`, 2.2, ec) }[eyes];
    if (cheeks && sp !== "ghost") f += W(el(-43, -91, 8, 5), '#F2A79C', .5) + W(el(43, -91, 8, 5), '#F2A79C', .5);
    f += { w: K('M-7 -96q3 5 7 .5q4 4.500 7 -.5', 1.8, faceInk), smile: K('M-6 -96q6 6 12 0', 1.8, faceInk), open: P('M-7 -97Q0 -99 7 -97Q6 -85 0 -85Q-6 -85 -7 -97Z', '#E58F84', 1.4), o: P(el(0, -92, 3.4, 4), '#E58F84', 1.3), '': '' }[mouth];
    if (glasses) f += `<g fill="${MILK}" fill-opacity=".28" stroke="${glasses}" stroke-width="4.6" stroke-linejoin="round"><path d="${rc(-45, -117, 38, 25, 8)}"/><path d="${rc(7, -117, 38, 25, 8)}"/><path d="M-7 -107q7 -5 14 0M-45 -108l-14 -4M45 -108l14 -4" fill="none"/></g>` + K('M-39 -112q5 -2 9 -2M13 -112q5 -2 9 -2', 1.4, '#fff', .8);
  }
  if (sp === 'dog') f += P('M-50 -131C-70 -134 -76 -108 -68 -88C-60 -82 -50 -96 -46 -116Z', '#B87C54') + P('M50 -131C70 -134 76 -108 68 -88C60 -82 50 -96 46 -116Z', '#B87C54');
  const { bust, feet = 1, grip = 21 } = o, up = h => h && h[1] < -62, paw = (x, y, r = 8.6) => P(el(x, y, r, r * .94), limbC, 1.6);
  /* chân: ống ngắn, giày trắng bè; ngồi thì thấy hai đế giày */
  const legs = nobody || bust || sit ? '' : [-1, 1].map(k => limb(k * 13, -18, k * 13, -8, limbC, 11, 0) + P(`M${k * 5} -2C${k * 3} -11 ${k * 20} -12 ${k * 27} -5C${k * 29} 1 ${k * 24} 2 ${k * 16} 2C${k * 9} 2 ${k * 6} 2 ${k * 5} -2Z`, MILK, 1.5)).join('');
  const soles = sit && feet && !nobody && !bust ? [-1, 1].map(k => P(el(k * 13, -11, 9, 8), MILK, 1.5)).join('') : '';
  const tail = nobody || bust || !['grey', 'ginger', 'calico', 'pink', 'blue', 'black', 'cat'].includes(sp) ? '' : limb(26, -24, 47, -34, fur, 7, 10);
  const torso = P('M-22 -80C-33 -68 -37 -52 -35 -38Q0 -32 35 -38C37 -52 33 -68 22 -80Z', MILK);
  const skirtG = P('M-34 -40C-37 -31 -40 -23 -42 -15Q0 -6 42 -15C40 -23 37 -31 34 -40Q0 -34 -34 -40Z', skirt) + K('M-23 -37l-4 24M-9 -35l-1 25M9 -35l1 25M23 -37l4 24', 1.2, dk(skirt, .5), .7);
  const front = back ? K('M-24 -62Q0 -54 24 -62', 1.4, '#7C9CC0') : K('M-17 -70L0 -58L17 -70', 1.4) + P('M0 -58C-10 -65 -13 -53 0 -57C13 -53 10 -65 0 -58Z', '#8FAECB', 1.1) + K('M-1 -56l-4 9M1 -56l4 9', 1.4, '#7C9CC0') + (hold ? '' : P(rc(7, -49, 10, 7, 1.5), '#F7D75E', 1));
  const pack = bag ? (back ? P(rc(-23, -70, 46, 40, 11), bag) + P(rc(-14, -48, 28, 15, 5), mixc(bag, '#ffffff', .25), 1.3) + K('M-6 -70q6 -10 12 0M-14 -60h28', 1.5) : K('M-19 -72q-5 16 -4 33M19 -72q5 16 4 33', 4.2, bag)) : '';
  /* tay áo ngắn, tròn, liền với thân (hở nét ở vai); chỉ ló ra bàn tay mũm mĩm */
  const sleeve = (k, x0, y0, x1, y1, w0 = 9, w1 = 10) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, u = dx / L, v = dy / L, p = (t, w) => `${(x0 + u * t - v * w).toFixed(1)} ${(y0 + v * t + u * w).toFixed(1)}`;
    const cuff = `${p(L - 1, -k * w1)}Q${p(L + 3.5, 0)} ${p(L - 1, k * w1)}`;
    return `<path d="M${p(-7, -k * w0)}L${cuff}L${p(-7, k * w0)}Z" fill="${MILK}"/>` + K(`M${p(-6, -k * w0)}Q${p(L * .5, -k * (w1 + 1.5))} ${cuff}Q${p(L * .6, k * w1)} ${p(L * .42, k * w0)}`, 1.6);
  };
  const lim = (x, y, h, m) => { const a = h[0] - x, b = h[1] - y, L = Math.hypot(a, b) || 1, t = Math.min(1, m / L); return [x + a * t, y + b * t]; };
  const lo = [], hi = [], top = [];
  arms.forEach((h, i) => {
    if (!h) return; const k = i ? 1 : -1;
    if (nobody) return void lo.push(limb(h[0], h[1] - 9, h[0], h[1] - 5, limbC, 17, 0));
    if (up(h) && Math.abs(h[0]) >= 36) { /* giơ tay bên má */
      const a = [k * 69, Math.max(-98, Math.min(-80, h[1]))]; lo.push(limb(k * 48, -68, a[0], a[1], limbC, 15, 2) + sleeve(k, k * 27, -58, k * 51, -71)); if (hold && k > 0) top.push(paw(...a, 8)); return;
    }
    if (up(h)) { hi.push(limb(k * 39, -52, h[0], h[1], limbC, 15, 5) + sleeve(k, k * 26, -57, k * 41, -50, 8)); if (hold) top.push(paw(h[0], h[1], 8)); return; } /* đưa lên mặt */
    if (Math.abs(h[0]) < 24 && !back) { /* hai tay ôm vật trước bụng */
      lo.push(limb(k * 35, -47, k * (grip + 3), h[1], limbC, 14, 3) + sleeve(k, k * 25, -64, k * 37, -46)); top.push(paw(k * (hold ? grip : 9), h[1] + 1)); return;
    }
    const a = lim(k * 25, -62, h, 33), c = lim(k * 25, -62, h, 18);
    lo.push(limb(c[0], c[1], a[0], a[1], limbC, 15, 0) + sleeve(k, k * 25, -62, c[0], c[1]));
  });
  const hd = `<g ${tilt ? `transform="rotate(${tilt} 0 -72)"` : ''}>${ears}${P(head, fur)}${f}${hat}</g>`, L0 = lo.join(''), H = hi.join('') + hold + top.join('');
  if (sp === 'ghost') return arms.map((h, i) => h ? limb((i ? 1 : -1) * 28, -60, (i ? 1 : -1) * 49, Math.max(-74, Math.min(-52, h[1])), limbC, 12, 0) : '').join('') + P('M-34 0C-40 -60 -44 -140 0 -142C44 -140 40 -60 34 0Q26 -10 17 0Q8 -10 0 0Q-8 -10 -17 0Q-26 -10 -34 0Z', MILK) + W('M14 -10C24 -60 26 -100 16 -130C40 -110 38 -50 32 -6Z', '#BBDFF0', .4) + `<g transform="translate(0 8)">${f.replace(/<path d="M-58[^>]*>/, '')}</g>` + hold;
  if (nobody) return L0 + hd + hold;
  const low = bust ? '' : skirtG;
  return back ? tail + legs + L0 + low + torso + front + pack + hd : tail + legs + low + torso + front + pack + soles + L0 + hd + H;
}
const svg = (vb, g, x = '', f = 'wcs') => `<svg viewBox="${vb}" ${x || 'aria-hidden="true"'}><g filter="url(#${f})">${g}</g></svg>`;

/* ---------- đồ vật ---------- */
const O = {
  book: P('M-26 -8L0 -2L26 -8L26 20L0 27L-26 20Z', '#D9584E') + P('M-23 -11Q-10 -14 0 -5Q10 -14 23 -11L23 16Q10 13 0 22Q-10 13 -23 16Z', MILK, 1.4) + K('M0 -4V21M-18 -4q8 -2 13 2M-18 3q8 -2 13 2M6 -2q6 -4 13 -2M6 5q6 -4 13 -2', 1.1, '#8B7A6C'),
  closed: (c = '#8AB573') => P('M-20 -14L16 -18L20 14L-16 18Z', c) + P('M-16 18L20 14L20 18L-15 22Z', MILK, 1.2) + P('M-10 -8L10 -10L11 -2L-9 0Z', '#FDF6E3', 1),
  bao: P('M-24 12C-28 -8 -10 -22 0 -22C10 -22 28 -8 24 12Q0 20 -24 12Z', '#FFF8EC') + K('M0 -21q-2 8 -10 12M0 -21q2 9 11 12M0 -21v11', 1.4) + W('M8 14C22 10 24 0 18 -10C28 0 28 14 8 17Z', '#DDA574', .35),
  boba: P('M-15 -22L15 -22L10 26Q0 30 -10 26Z', '#E8C19A') + W('M-12 4L12 4L10 25Q0 29 -10 25Z', '#C88B5E', .5) + [-6, 1, 7, -3, 4].map((x, i) => `<circle cx="${x}" cy="${20 - (i > 2 ? 7 : 0)}" r="2.9" fill="#5B4238"/>`).join('') + P('M-17 -22Q0 -38 17 -22Z', '#FDF6E3', 1.5) + K('M4 -30L10 -48', 5, '#D9584E') + K('M1.500 -30L7.500 -49M6.500 -30L12.500 -47', 1),
  lantern: K('M0 -44V-30', 1.6) + P(rc(-11, -32, 22, 7, 2), '#F7D75E', 1.4) + P('M-10 -26C-36 -22 -36 20 -10 23L10 23C36 20 36 -22 10 -26Z', '#E0685C') + K('M-5 -25C-16 -10 -16 10 -5 22M5 -25C16 -10 16 10 5 22', 1.3, '#A8433A') + W('M-24 -6C-24 -16 -16 -21 -12 -21C-18 -12 -19 0 -17 10C-22 8 -24 0 -24 -6Z', '#fff', .35) + P(rc(-11, 21, 22, 7, 2), '#F7D75E', 1.4) + K('M-6 29v15M0 29v18M6 29v15', 1.8, '#E3A93C') + T(0, 6, 20, '福', '#FCE38A'),
  fan: P('M0 26L-42 -12Q-28 -36 0 -37Q28 -36 42 -12Z', '#FBE3DC') + K('M0 26L-29 -25M0 26L-15 -34M0 26L0 -37M0 26L15 -34M0 26L29 -25', 1.2) + P(el(-14, -20, 5), '#E58F84', 1.1) + P(el(10, -22, 6), '#E58F84', 1.1) + P(el(-2, -10, 4), '#F2B5A7', 1) + K('M-20 -8q12 -8 24 -2q10 2 18 -6', 1.4, '#7F9E68') + P('M0 26L-9 17L0 12L9 17Z', '#C88B5E', 1.3) + K('M0 26v12', 2.4, '#D9584E'),
  flower: (c = '#D9584E') => K('M0 8C2 22 0 32 -4 44', 3, '#8AB573') + P('M-2 30C-20 30 -22 18 -20 16C-8 16 -3 22 -2 30Z', '#8AB573', 1.3) + P('M0 26C14 26 20 16 18 12C8 12 2 18 0 26Z', '#8AB573', 1.3) + [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})">${P('M0 -2C-14 -8 -12 -26 0 -24C12 -26 14 -8 0 -2Z', c, 1.4)}</g>`).join('') + P(el(0, 0, 7.500), '#F7D75E', 1.3),
  xlb: P('M-40 4L-36 28Q0 36 36 28L40 4Z', '#DDA574') + K('M-38 14Q0 22 38 14M-37 22Q0 30 37 22', 1.4, '#A56E46') + P(el(0, 4, 40, 10), '#F3D9B2') + [[-19, 0], [19, 0], [0, 5], [0, -7]].map(([x, y]) => P(`M${x - 13} ${y + 4}C${x - 14} ${y - 10} ${x - 4} ${y - 13} ${x} ${y - 15}C${x + 4} ${y - 13} ${x + 14} ${y - 10} ${x + 13} ${y + 4}Q${x} ${y + 9} ${x - 13} ${y + 4}Z`, '#FFF8EC', 1.4) + K(`M${x} ${y - 14}l-5 8M${x} ${y - 14}v8M${x} ${y - 14}l5 8`, 1.1)).join('') + K('M-10 -28q-5 -6 0 -11q5 -5 0 -10M10 -28q-5 -6 0 -11q5 -5 0 -10', 2, '#C9B8A6', .8),
  tea: P('M-28 -8H24C24 14 14 24 -2 24C-18 24 -28 14 -28 -8Z', '#BBDFF0') + K('M24 -2C42 -6 40 16 18 14', 5) + K('M24 -2C42 -6 40 16 18 14', 2.6, '#BBDFF0') + P(el(-2, -8, 26, 6), '#B5794A', 1.4) + P('M-34 26Q-2 36 30 26Q-2 30 -34 26Z', MILK, 1.3) + K('M-18 4q6 8 12 0q6 8 12 0', 1.5, '#6D9DB8') + K('M-10 -20q-5 -6 0 -11q5 -5 0 -10M6 -20q-5 -6 0 -11q5 -5 0 -10', 2, '#C9B8A6', .8),
  bike: K('M-34 16L-14 -10H18L34 16M-14 -10L2 16L18 -10M2 16H-34M18 -10L14 -24H24M-14 -10L-18 -20', 5.5) + K('M-34 16L-14 -10H18L34 16M-14 -10L2 16L18 -10M2 16H-34M18 -10L14 -24H24M-14 -10L-18 -20', 3, '#F2C84B') + [-34, 34].map(x => K(el(x, 16, 17), 5) + K(el(x, 16, 17), 2, '#A9A3A0') + K(`M${x} 0V32M${x - 16} 16H${x + 16}M${x - 11} 5L${x + 11} 27M${x + 11} 5L${x - 11} 27`, .8)).join('') + P('M-27 -20Q-18 -27 -9 -20Q-18 -16 -27 -20Z', '#A8674A', 1.4) + P('M18 -14h20l-3 14h-14Z', '#DDA574', 1.3) + K('M19 -9h18M20 -4h16', 1),
  board: P(rc(-40, -28, 80, 54, 4), '#C88B5E') + P(rc(-34, -22, 68, 42, 2), '#5B7C62', 1.2) + T(0, 2, 20, '你好', '#FAF7EF') + K('M-22 10q10 -4 20 0t22 -1', 1.8, '#FCE38A') + P(rc(-20, 26, 40, 5, 2), '#DDA574', 1.2) + K('M-8 25h9', 3, '#F7B7B7') + K('M-30 28l-6 16M30 28l6 16', 4, '#A56E46'),
  bamboo: [[-12, -4], [10, 6]].map(([x, r]) => `<g transform="translate(${x} 0) rotate(${r})">${[-40, -16, 8].map(y => P(rc(-6, y, 12, 24, 3), '#A9C987', 1.4)).join('')}</g>`).join('') + P('M-14 -26C-34 -34 -42 -26 -44 -20C-32 -16 -20 -18 -14 -26Z', '#8AB573', 1.3) + P('M14 -10C32 -26 42 -20 46 -14C36 -6 22 -4 14 -10Z', '#8AB573', 1.3) + P('M10 -34C18 -50 30 -50 36 -46C32 -36 20 -30 10 -34Z', '#A9C987', 1.3),
  plane: P('M-42 -6L40 -28L-6 26L-12 6Z', MILK) + P('M-12 6L40 -28L-20 0Z', '#E4EEF2', 1.4) + P('M-12 6L-6 26L2 12Z', '#C9DCE4', 1.4) + K('M-50 14q-12 4 -8 12M-38 24q-8 4 -6 10', 1.6, '#9DBFCF'),
  bag: K('M-10 -28q10 -14 20 0', 4) + P(rc(-28, -28, 56, 58, 16), '#D9584E') + P('M-28 -8Q0 8 28 -8L27 -20Q22 -28 12 -28H-12Q-22 -28 -27 -20Z', '#E68579') + P(rc(-16, 4, 32, 20, 6), '#E68579', 1.4) + P(rc(-5, -4, 10, 12, 2), '#F7D75E', 1.2) + K('M-28 -2q-10 4 -7 20M28 -2q10 4 7 20', 3.4, '#A8433A'),
  tanghulu: K('M0 -44V46', 3.4, '#C88B5E') + [-34, -16, 2, 20].map(y => P(el(0, y, 12, 10.500), '#E0584C') + W(el(-4, y - 4, 4, 2.6), '#fff', .7)).join('') + P(blob(0, 36, 0, 3, 5), '#fff', 0),
  kite: P('M-6 -34C18 -34 26 -8 14 8C8 18 -2 22 -10 18C-30 8 -28 -32 -6 -34Z', '#F0956C') + P('M4 16C20 14 34 22 40 40C28 36 22 40 14 44C16 32 8 26 4 16Z', '#F6C27A') + P('M14 -14C30 -20 38 -12 42 -4C32 0 22 0 14 -4Z', '#F6C27A', 1.4) + P(el(-12, -20, 6), MILK, 1.3) + `<circle cx="-13" cy="-20" r="2.500" fill="#3D3835"/>` + K('M-4 -8q6 4 12 0M-6 0q6 4 12 0M-4 8q5 3 10 0', 1.5, '#C0603C') + K('M-26 -14C-40 0 -36 20 -46 40', 1.2),
  brush: `<g transform="rotate(24)">${P(rc(-5, -46, 10, 58, 4), '#C88B5E')}${P(rc(-6.500, 8, 13, 9, 2), '#D9584E', 1.3)}${P('M-7 17C-12 30 -4 38 0 48C4 38 12 30 7 17Z', '#4A4340')}</g>` + P(rc(-44, 28, 34, 16, 5), '#6A615D') + P(el(-27, 32, 11, 4), '#3D3835', 1),
  envelope: `<g transform="rotate(-8)">${P(rc(-25, -36, 50, 72, 5), '#D9584E')}${P('M-25 -34Q0 0 25 -34Z', '#C24A41', 1.4)}${P(el(0, -10, 10), '#F7D75E', 1.3)}${T(0, 24, 24, '福', '#FCE38A')}</g>`,
  mooncake: P('M-34 -2C-34 24 34 24 34 -2Z', '#C88B5E') + P([...Array(10)].map((_, i) => { const a = i / 10 * 6.283, b = (i + 1) / 10 * 6.283, m = (a + b) / 2; return (i ? '' : `M${(34 * Math.cos(a)).toFixed(1)} ${(-4 + 17 * Math.sin(a)).toFixed(1)}`) + `Q${(41 * Math.cos(m)).toFixed(1)} ${(-4 + 21 * Math.sin(m)).toFixed(1)} ${(34 * Math.cos(b)).toFixed(1)} ${(-4 + 17 * Math.sin(b)).toFixed(1)}`; }).join('') + 'Z', '#E3AC6D') + K(el(0, -4, 25, 11), 1.3, '#A56E46') + T(0, 2, 16, '月', '#8B5A36'),
  umbrella: K('M0 -30V34q0 10 9 8', 4.4) + K('M0 -30V34q0 10 9 8', 2.2, '#C88B5E') + P('M-44 4C-42 -26 -16 -36 0 -38C16 -36 42 -26 44 4Q34 -6 23 3Q12 -6 0 3Q-12 -6 -23 3Q-34 -6 -44 4Z', '#F2B5A7') + K('M0 -37C-14 -24 -22 -8 -23 2M0 -37C14 -24 22 -8 23 2M0 -37V2', 1.2) + P(el(-26, -14, 5), '#D9584E', 1) + P(el(12, -22, 4.500), '#D9584E', 1) + P(el(29, -10, 4), '#F7E38C', 1),
  dragon: P('M-46 30C-60 26 -58 12 -48 14C-52 20 -44 24 -38 20Z', '#E68A4F', 1.3) + K('M-42 24C-30 -16 -16 32 -4 6C6 -16 14 14 26 -4', 19) + K('M-42 24C-30 -16 -16 32 -4 6C6 -16 14 14 26 -4', 16, '#F0C24B') + K('M-38 28C-28 -6 -16 38 -2 12C6 -6 14 20 24 4', 4, '#FBE7A6') + [[-37, 6, -20], [-27, 1, 5], [-9, 3, -25], [1, -7, -5], [9, -4, 20]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${P('M-5 3L0 -7L5 3Z', '#E68A4F', 1.1)}</g>`).join('') + [[-24, 22], [6, 14]].map(([x, y]) => K(`M${x} ${y}v9m-4 1h8`, 4.6) + K(`M${x} ${y}v9`, 2.6, '#F0C24B')).join('') + P('M12 -10C2 -14 2 -26 10 -26C6 -36 18 -44 24 -38C30 -46 42 -42 42 -36L34 -8Z', '#E68A4F', 1.4) + K('M24 -38C20 -46 22 -52 18 -56M21 -48l-7 -1M38 -38C40 -46 46 -48 46 -54M42 -46l7 2', 4) + K('M24 -38C20 -46 22 -52 18 -56M21 -48l-7 -1M38 -38C40 -46 46 -48 46 -54M42 -46l7 2', 2, '#C88B5E') + P('M14 -20C14 -36 40 -40 46 -28C60 -30 66 -20 60 -12C50 -4 14 -4 14 -20Z', '#F0C24B') + `<ellipse cx="29" cy="-22" rx="2.4" ry="3.4" fill="#3D3835"/><ellipse cx="44" cy="-24" rx="2.4" ry="3.4" fill="#3D3835"/>` + K('M36 -11q8 5 18 0M55 -21h.1M60 -20h.1', 1.8) + K('M62 -16C72 -18 74 -8 82 -10M58 -9C64 -4 70 -4 74 2', 1.5) + W(el(26, -14, 4, 2.6), '#F2A79C', .9),
  hotpot: P('M-40 -4C-40 24 -26 32 0 32C26 32 40 24 40 -4Z', '#C88B5E') + P(el(0, -4, 40, 11), '#F3D9B2') + P('M-34 -4a34 8.500 0 0 1 68 0q-17 -7 -34 0t-34 0Z', '#E0685C', 1) + P('M-34 -4a34 8.500 0 0 0 68 0q-17 -7 -34 0t-34 0Z', '#FBEFD5', 1) + P(el(-14, -8, 5, 3), '#8AB573', 1) + P(el(6, -9, 5, 3), '#B5794A', 1) + P(el(14, -1, 6, 3), '#F7B7B7', 1) + P(el(-10, 1, 5, 2.600), '#F7E38C', 1) + K('M-12 -20q-5 -6 0 -11q5 -5 0 -10M8 -20q-5 -6 0 -11q5 -5 0 -10', 2, '#C9B8A6', .8) + K('M-46 -2q-8 6 0 14M46 -2q8 6 0 14', 3),
  pencil: `<g transform="rotate(38)">${P('M-7 -40H7V24L0 42L-7 24Z', '#F7D75E')}${P('M-7 -40v-9q7 -6 14 0v9Z', '#F2A7A7', 1.4)}${P('M-7 24H7L0 42Z', '#F6D7B0', 1.3)}<path d="M-2.500 36h5L0 42Z" fill="#4A4340"/>${K('M-2 -38V23', 1, '#C99A2E')}</g>` + P('M10 20L36 14L42 32L16 38Z', '#F6C8C8') + P('M10 20L22 17L28 35L16 38Z', '#8FAECB', 1.3),
  moon: P('M10 -36C-20 -34 -34 -6 -22 16C-12 36 14 38 28 24C4 24 -10 -6 10 -36Z', '#F7E38C') + `<ellipse cx="-14" cy="-2" rx="2" ry="3" fill="#3D3835"/>` + K('M-12 10q5 4 9 0', 1.5) + P('M26 -20l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1Z', '#F7D75E', 1.3),
  zongzi: P('M0 -34C12 -26 42 14 40 24Q0 38 -40 24C-42 14 -12 -26 0 -34Z', '#8AB573') + W('M0 -30C10 -20 34 14 34 22Q18 28 8 28Z', '#4A6B53', .22) + K('M-8 -24C-14 -4 -22 14 -34 24M8 -24C14 -4 22 14 34 24', 1.2, '#5E7F4C', .7) + K('M-20 -4Q0 6 20 -4M-31 13Q0 24 31 13', 3, '#E3AC6D') + K('M0 4q-12 -12 -14 -2t14 2q12 -12 14 -2t-14 2M0 4l-8 12M0 4l9 11', 2, '#D9584E') + `<ellipse cx="-9" cy="20" rx="2" ry="3" fill="#3D3835"/><ellipse cx="9" cy="20" rx="2" ry="3" fill="#3D3835"/>` + K('M-3 24q3 3 6 0', 1.5),
  tangyuan: [[-17, -10], [15, -11], [0, -17]].map(([x, y]) => P(el(x, y, 13, 12), MILK, 1.4)).join('') + P('M-40 -8C-38 20 -22 30 0 30C22 30 38 20 40 -8Q0 8 -40 -8Z', '#8FC7E0') + P('M-40 -8Q0 10 40 -8Q36 -2 34 0Q0 14 -34 0Z', '#FBEFD5', 1.2) + P(el(-14, -4, 12, 10), MILK, 1.4) + P(el(12, -4, 12, 10), MILK, 1.4) + `<circle cx="-18" cy="-5" r="1.600" fill="#3D3835"/><circle cx="-10" cy="-5" r="1.600" fill="#3D3835"/><circle cx="8" cy="-5" r="1.600" fill="#3D3835"/><circle cx="16" cy="-5" r="1.600" fill="#3D3835"/>` + K('M-16 -1q2 2 4 0M10 -1q2 2 4 0', 1.3) + K('M-26 16q26 12 52 0', 1.6, '#FFFDF8', .9) + K('M-8 -34q-5 -6 0 -11M8 -36q-5 -6 0 -11', 1.8, '#B9A898', .8),
  jiaozi: P(el(0, 22, 42, 12), '#BBDFF0') + P(el(0, 19, 32, 8), MILK, 1.1) + [[-15, 8, -8], [16, 9, 8], [0, -7, 0]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${P('M-21 8C-22 -8 -10 -15 0 -15C10 -15 22 -8 21 8Q0 15 -21 8Z', '#FFF8EC') + K('M-17 -5l5 5M-9 -12l3 7M0 -15v7M9 -12l-3 7M17 -5l-5 5', 1.3) + W('M4 11C16 9 21 4 19 -4C24 8 16 13 4 11Z', '#DDA574', .4)}</g>`).join(''),
  knot: K('M0 -46V-32', 2.4, '#D9584E') + [[0, -20], [-13, -7], [13, -7], [0, 6], [0, -7]].map(([x, y]) => P(`M${x} ${y - 13}L${x + 13} ${y}L${x} ${y + 13}L${x - 13} ${y}Z`, '#E0685C', 1.4) + K(`M${x} ${y - 7}L${x + 7} ${y}L${x} ${y + 7}L${x - 7} ${y}Z`, 1.3, '#FCE38A')).join('') + K('M-26 -7q-12 -10 -3 -14t12 8M26 -7q12 -10 3 -14t-12 8', 2.6, '#D9584E') + P(el(0, 22, 5), '#F7D75E', 1.2) + P('M-6 26H6L9 50H-9Z', '#D9584E', 1.3) + K('M-4 28L-5 49M0 28V50M4 28L5 49', 1.1, '#A8433A'),
  mask: (c = '#D9584E') => { const L = c === '#F6F1E6', d = L ? '#5B5350' : MILK; return P('M-32 -30C-34 -44 34 -44 32 -30C38 0 26 36 0 42C-26 36 -38 0 -32 -30Z', c) + P('M0 -40C-9 -30 -5 -18 0 -10C5 -18 9 -30 0 -40Z', L ? '#D9584E' : '#F7D75E', 1.1) + P('M-28 -14C-22 -26 -8 -20 -5 -7C-12 0 -24 -1 -28 -14Z', d, 1.2) + P('M28 -14C22 -26 8 -20 5 -7C12 0 24 -1 28 -14Z', d, 1.2) + K('M-29 -27Q-17 -36 -6 -24M29 -27Q17 -36 6 -24', 4, '#4A4340') + `<ellipse cx="-15" cy="-10" rx="3.200" ry="4" fill="${L ? '#FFFDF8' : '#3D3835'}"/><ellipse cx="15" cy="-10" rx="3.200" ry="4" fill="${L ? '#FFFDF8' : '#3D3835'}"/>` + K('M0 -4C-3 6 -7 8 -4 11Q0 13 4 11C7 8 3 6 0 -4', 1.5, L ? INK : MILK) + K('M-26 6Q-15 6 -12 17M26 6Q15 6 12 17', 3, d, .8) + P('M-9 21Q0 17 9 21Q0 30 -9 21Z', L ? '#D9584E' : '#4A4340', 1.2); },
  crackers: K('M0 -46V34', 2.4, '#C88B5E') + [-34, -20, -6, 8, 22].map((y, i) => [-1, 1].map(k => `<g transform="translate(${k * 3} ${y}) rotate(${k * 58})">${P(rc(-4.500, -20, 9, 19, 2), '#E0584C', 1.3)}${P(rc(-4.500, -20, 9, 4, 1), '#F7D75E', .9)}</g>`).join('')).join('') + K('M0 34l-7 9M0 34v12M0 34l8 8', 2, '#F0956C') + P('M0 38l4 8 8 -2 -5 7 5 7 -9 -2 -3 8 -4 -8 -8 2 4 -7 -4 -6 8 1Z', '#F7D75E', 1.1),
  dragonboat: P('M-46 6C-34 14 24 16 36 4C42 -6 34 -20 44 -26C52 -24 54 -14 50 -10L58 -8C56 0 50 0 48 0C46 22 20 30 -8 28C-34 28 -48 18 -46 6Z', '#F0C24B') + K('M-40 12Q0 24 40 8', 2, '#D9584E') + K('M-34 18q6 5 12 1q6 5 12 1q6 5 12 1q6 4 12 -1', 1.4, '#D08A3A') + K('M43 -26l-6 -8M48 -25l2 -9', 2.4, '#D9584E') + `<circle cx="48" cy="-17" r="2" fill="#3D3835"/>` + [-28, -8, 12].map(x => at(x, 18, .25, kid({ bust: 1, patch: 1, arms: [[-20, -40], [20, -40]] }))).join('') + K('M-24 0L-34 34M-4 2L-14 36M16 0L6 34', 2.6, '#8B5F48') + K('M-56 34q8 -6 16 0t16 0t16 0t16 0t16 0t16 0', 2.4, '#8FC7E0'),
  laba: P('M-38 -6C-36 20 -20 30 0 30C20 30 36 20 38 -6Z', '#D9584E') + P(el(0, -6, 38, 11), '#B87C6A') + [[-22, -7, '#8B3A34', 6], [-8, -11, '#F7E3A8', 4], [4, -4, '#8B3A34', 6], [18, -9, '#8AB573', 4], [-12, -2, '#E3AC6D', 5], [24, -4, '#F7E3A8', 4], [10, -12, '#E3AC6D', 4]].map(([x, y, c, r]) => P(el(x, y, r, r * .7), c, 1)).join('') + T(0, 21, 20, '腊', '#FCE38A') + K('M-12 -24q-5 -6 0 -11q5 -5 0 -11M8 -24q-5 -6 0 -11q5 -5 0 -11', 1.8, '#B9A898', .8),
  lion: P('M-40 34C-48 8 -44 -30 -22 -38C-8 -43 8 -43 22 -38C44 -30 48 8 40 34Q0 44 -40 34Z', '#E0584C') + P('M-26 -34C-36 -44 -30 -52 -20 -46C-16 -52 -6 -50 -6 -42Z', '#F7D75E', 1.3) + P('M26 -34C36 -44 30 -52 20 -46C16 -52 6 -50 6 -42Z', '#F7D75E', 1.3) + P(el(0, -36, 7), '#8AB573', 1.3) + P(el(-19, -14, 14, 13), MILK, 1.4) + P(el(19, -14, 14, 13), MILK, 1.4) + `<circle cx="-17" cy="-12" r="6" fill="#4A4340"/><circle cx="17" cy="-12" r="6" fill="#4A4340"/><circle cx="-15" cy="-14" r="1.800" fill="#fff"/><circle cx="19" cy="-14" r="1.800" fill="#fff"/>` + K('M-34 -28q8 -7 18 -3M34 -28q-8 -7 -18 -3', 5, '#F7D75E') + P(el(0, 0, 9, 6), '#F0956C', 1.3) + P('M-30 10Q0 0 30 10Q28 30 0 32Q-28 30 -30 10Z', '#8B3A34', 1.4) + at(0, 41, .24, kid({ bust: 1, patch: 1, eyes: 'joy' })) + P('M-34 9Q0 -3 34 9L31 15Q0 5 -31 15Z', MILK, 1.3) + K('M-36 24l-6 14M-26 32l-3 12M36 24l6 14M26 32l3 12M-10 34v10M10 34v10', 4, '#FCE38A'),
};
const FLAG = K('M0 0V-52', 2.6, '#C88B5E') + P('M0 -52L30 -44L0 -34Z', '#D9584E', 1.3);

/* ---------- 38 sticker sưu tầm: [mã, tên Trung, pinyin, tên Việt, độ hiếm 1-3, hình (khung 160×160)] ---------- */
const st = (g, s = 1.45, y = 80) => at(80, y, s, g);
const kd = (o, s = .92, y = 152) => at(80, y, s, kid(o));
const STICKERS = [
  ['kinh', '眼镜熊猫', 'yǎnjìng xióngmāo', 'Gấu trúc đeo kính đỏ', 2, kd({ glasses: '#D0453C', arms: [[-18, -34], [18, -34]], hold: at(0, -40, .9, O.book) })],
  ['lau', '火锅熊猫', 'huǒguō xióngmāo', 'Gấu trúc ăn lẩu', 3, kd({ patch: 1, eyes: 'joy', mouth: 'open', arms: [[-36, -30], [30, -72]], hold: K('M28 -74L6 -36M34 -72L14 -34', 2.4, '#C88B5E') + at(0, -26, .8, O.hotpot) })],
  ['bao', '包子熊猫', 'bāozi xióngmāo', 'Gấu trúc cầm bánh bao', 1, kd({ patch: 1, arms: [[-17, -52], [17, -52]], hold: at(0, -56, .8, O.bao) })],
  ['trasua', '珍珠奶茶', 'zhēnzhū nǎichá', 'Trà sữa trân châu', 1, st(O.boba, 1.6, 92)],
  ['longden', '红灯笼', 'hóng dēnglong', 'Đèn lồng đỏ', 1, st(O.lantern, 1.45, 78)],
  ['quat', '纸扇', 'zhǐshàn', 'Quạt giấy', 1, st(O.fan, 1.5, 82)],
  ['meo', '小猫同学', 'xiǎomāo tóngxué', 'Mèo học sinh', 1, kd({ sp: 'calico', bag: '#D9584E', arms: [[-40, -36], [46, -78]] })],
  ['xedap', '上学自行车', 'shàngxué zìxíngchē', 'Xe đạp đến trường', 2, st(O.bike, 1.3, 78)],
  ['bang', '小黑板', 'xiǎo hēibǎn', 'Bảng đen mini', 1, st(O.board, 1.4, 74)],
  ['hoado', '小红花', 'xiǎo hónghuā', 'Hoa đỏ bé ngoan', 1, st(O.flower(), 1.5, 66)],
  ['xlb', '小笼包', 'xiǎolóngbāo', 'Xửng tiểu long bao', 1, st(O.xlb, 1.45, 88)],
  ['tach', '热茶', 'rè chá', 'Tách trà nóng', 1, st(O.tea, 1.5, 88)],
  ['tho', '玉兔', 'yùtù', 'Thỏ con ôm bánh trung thu', 2, at(80, 154, .78, kid({ sp: 'rabbit', skirt: '#F2B5A7', arms: [[-18, -44], [18, -44]], hold: at(0, -44, .62, O.mooncake) }))],
  ['cun', '小狗同学', 'xiǎogǒu tóngxué', 'Cún con vẫy tay', 1, kd({ sp: 'dog', mouth: 'open', arms: [[-44, -80], [38, -36]] })],
  ['truc', '竹子', 'zhúzi', 'Bó trúc tươi', 1, st(O.bamboo, 1.45, 84)],
  ['maybay', '纸飞机', 'zhǐ fēijī', 'Máy bay giấy', 1, st(O.plane, 1.35, 80)],
  ['cap', '红书包', 'hóng shūbāo', 'Cặp sách đỏ', 1, st(O.bag, 1.6, 82)],
  ['kholo', '糖葫芦', 'tánghúlu', 'Kẹo hồ lô', 1, st(O.tanghulu, 1.45, 78)],
  ['dieu', '金鱼风筝', 'jīnyú fēngzheng', 'Diều cá vàng', 2, st(O.kite, 1.45, 76)],
  ['but', '毛笔', 'máobǐ', 'Bút lông và nghiên mực', 1, st(O.brush, 1.4, 78)],
  ['lixi', '红包', 'hóngbāo', 'Bao lì xì', 2, st(O.envelope, 1.6, 80)],
  ['trungthu', '月饼', 'yuèbing', 'Bánh trung thu', 1, st(O.mooncake, 1.6, 78)],
  ['o', '油纸伞', 'yóuzhǐsǎn', 'Ô giấy dầu', 2, st(O.umbrella, 1.5, 80)],
  ['rong', '金龙', 'jīnlóng', 'Rồng vàng cổng trường', 3, at(66, 94, 1.12, O.dragon)],
  ['ma', '幽灵同学', 'yōulíng tóngxué', 'Bạn ma lớp bên', 2, kd({ sp: 'ghost', mouth: 'smile', arms: [[-46, -70], [44, -50]] })],
  ['butchi', '铅笔橡皮', 'qiānbǐ xiàngpí', 'Bút chì và cục tẩy', 1, st(O.pencil, 1.45, 80)],
  ['ngu', '睡觉熊猫', 'shuìjiào xióngmāo', 'Gấu trúc ngủ gật', 2, at(80, 172, .98, kid({ patch: 1, eyes: 'sleep', mouth: 'o', nobody: 1, arms: [[-34, -62], [34, -62]] })) + P('M8 118Q80 106 152 118L152 134Q80 124 8 134Z', '#DDA574') + T(134, 36, 24, 'z', '#8FAECB') + T(148, 20, 17, 'z', '#8FAECB')],
  ['trang', '月亮船', 'yuèliang chuán', 'Trăng và gấu trúc mơ', 3, st(O.moon, 1.7, 78) + at(92, 104, .4, kid({ eyes: 'sleep', sit: 1 }))],
  ['zongzi', '粽子', 'zòngzi', 'Bánh tống lá tre', 1, st(O.zongzi, 1.55, 78)],
  ['tangyuan', '汤圆', 'tāngyuán', 'Bát bánh trôi nóng', 1, st(O.tangyuan, 1.5, 92)],
  ['jiaozi', '饺子', 'jiǎozi', 'Đĩa sủi cảo', 1, st(O.jiaozi, 1.55, 76)],
  ['laba', '腊八粥', 'làbāzhōu', 'Cháo Lạp bát', 1, st(O.laba, 1.55, 90)],
  ['nutthat', '中国结', 'zhōngguójié', 'Nút thắt đỏ', 1, st(O.knot, 1.4, 78)],
  ['phao', '鞭炮', 'biānpào', 'Dây pháo Tết', 1, st(O.crackers, 1.3, 72)],
  ['matna', '京剧脸谱', 'jīngjù liǎnpǔ', 'Mặt vẽ Kinh kịch', 2, st(O.mask(), 1.6, 80)],
  ['thuyen', '龙舟熊猫', 'lóngzhōu xióngmāo', 'Gấu trúc đua thuyền rồng', 3, st(O.dragonboat, 1.3, 84)],
  ['lan', '舞狮熊猫', 'wǔshī xióngmāo', 'Gấu trúc múa lân', 3, st(O.lion, 1.45, 84)],
  ['muaquat', '扇舞熊猫', 'shànwǔ xióngmāo', 'Gấu trúc múa quạt', 2, kd({ patch: 1, skirt: '#E8A0A8', arms: [[-18, -44], [18, -44]], hold: at(0, -46, .5, O.fan), hat: P(el(-28, -140, 9), '#E8A0A8', 1.2) + P(el(-28, -140, 3.500), '#F7D75E', 1) + K('M-36 -132l-6 14', 2, '#D9584E') })],
];
const stickerG = id => STICKERS.find(s => s[0] === id)?.[5] || '';
const sticker = (id, x = '') => `<svg viewBox="0 0 160 160" ${x || 'aria-hidden="true"'}><g filter="url(#cut)"><g filter="url(#wcs)">${stickerG(id)}</g></g></svg>`;
