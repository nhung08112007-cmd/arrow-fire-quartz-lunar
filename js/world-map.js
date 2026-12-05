/* =========================================================
   THẾ GIỚI CHỮ — bản đồ hòn đảo: đường đi qua 26 địa danh, 3 vùng,
   cây cối, núi, biển có sóng, mây trôi, thuyền, chim.
   WMap.render(el, { open, stats(n)->{pct,fog,know,tot}, go(n), locked(n) })
   ========================================================= */
const WMap = (() => {
  const K = '#2a2346';
  const W = 1400, H = 1000;
  const PTS = [[120, 800], [260, 735], [400, 790], [540, 725], [680, 785], [820, 725], [960, 785], [1100, 720], [1235, 650],
    [1170, 535], [1040, 595], [900, 520], [760, 575], [620, 500], [480, 555], [340, 480], [205, 430],
    [250, 320], [390, 365], [530, 300], [670, 350], [810, 290], [950, 340], [1090, 280], [1210, 205], [1090, 130]];
  const LM = ['gakkou', 'basu', 'hon', 'supa', 'ginkou', 'eki', 'resutoran', 'purezento', 'sakura', 'konsaato', 'kouen', 'yuubin', 'matsuri', 'depaato', 'taxi', 'daigaku', 'kuukou', 'uchi', 'kamera', 'yama', 'terebi', 'tegami', 'shatsu', 'hoteru', 'torii', 'yama'];
  const LMKEY = { konsaato: 'ongaku', matsuri: 'nigiyaka', yuubin: 'yuubin', basu: 'basu' };
  const ISLAND = 'M80 880C40 760 60 640 120 560C60 480 70 360 140 290C160 190 260 120 400 130C520 70 700 90 820 110C940 60 1120 80 1220 140C1330 190 1360 300 1320 380C1370 470 1350 570 1300 640C1340 740 1300 860 1200 900C1050 960 900 920 760 940C600 970 440 930 300 950C180 970 100 950 80 880Z';
  const ZONES = [{ name: 'Phố Khởi Đầu', n: [0, 8], x: 190, y: 905, c: '#ff8fc8' }, { name: 'Bờ Biển Vui', n: [9, 16], x: 1245, y: 440, c: '#4aa8ff' }, { name: 'Đỉnh Núi Tuyết', n: [17, 25], x: 330, y: 205, c: '#8fd16a' }];
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const st = (w = 4) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

  const smooth = pts => { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`; } return d; };
  const tree = (x, y, s, kind) => {
    const c = kind === 'sakura' ? ['#ffc2e1', '#ff9ec8'] : kind === 'pine' ? ['#6fc99a', '#3f9f6a'] : ['#8fe06a', '#5cbf45'];
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="16" ry="5" fill="${K}" opacity=".15"/><rect x="-3" y="-12" width="6" height="14" fill="#b07a4f" ${st(2.6)}/>` +
      (kind === 'pine' ? `<path d="M0 -50L-15 -20H15Z" fill="${c[0]}" ${st(3)}/><path d="M0 -38L-18 -8H18Z" fill="${c[1]}" ${st(3)}/>` : `<ellipse cx="0" cy="-24" rx="17" ry="15" fill="${c[0]}" ${st(3)}/><ellipse cx="-7" cy="-28" rx="6" ry="5" fill="${c[1]}" opacity=".7"/>`) + `</g>`;
  };
  const mount = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0L-10 -90L20 -50L40 -75L90 0Z" fill="#a9c9a0" ${st(4)}/><path d="M-10 -90L-30 -52L-14 -58L-4 -46L8 -60Z" fill="#fff" ${st(3)}/><path d="M40 -75L28 -52L40 -56L50 -46Z" fill="#fff" ${st(3)}/></g>`;
  const cloud = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><g class="wm-cloud" style="--d:${30 + (x % 20)}s;animation-delay:-${x % 17}s"><path d="M0 24C-8 24 -10 8 4 8C6 -6 26 -8 32 4C44 -4 62 4 58 18C68 18 68 34 56 34H8C-2 34 -4 26 0 24Z" fill="#fff" ${st(3)}/></g></g>`;
  const bird = (x, y, d) => `<g transform="translate(${x} ${y})"><g class="wm-bird" style="animation-delay:-${d}s"><path d="M-8 0q4 -6 8 0q4 -6 8 0" fill="none" ${st(2.6)}/></g></g>`;
  const boat = (x, y) => `<g transform="translate(${x} ${y})"><g class="wm-boat"><path d="M-26 0H26L18 14H-18Z" fill="#ff8fc8" ${st(3.4)}/><path d="M0 0V-34L20 -6Z" fill="#fff" ${st(3.4)}/><path d="M0 0V-26L-14 -6Z" fill="#ffe14d" ${st(3.4)}/></g></g>`;

  function render(el, o) {
    const open = Math.min(25, o.open), cur = PTS[open];
    const rand = rng(7), probe = document.createElementNS('http://www.w3.org/2000/svg', 'path'); probe.setAttribute('d', ISLAND);
    const svg0 = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg0.appendChild(probe); document.body.appendChild(svg0);
    const inside = (x, y) => probe.isPointInFill(new DOMPoint(x, y));
    const farFromNodes = (x, y, r) => PTS.every(p => Math.hypot(p[0] - x, p[1] - y) > r);
    const nearRoad = (x, y) => PTS.some((p, i) => { const q = PTS[i + 1]; if (!q) return false; for (let t = 0; t <= 1; t += .2) if (Math.hypot(p[0] + (q[0] - p[0]) * t - x, p[1] + (q[1] - p[1]) * t - y) < 55) return true; return false; });
    const decor = []; let tries = 0;
    while (decor.length < 120 && tries++ < 3000) {
      const x = 90 + rand() * 1240, y = 110 + rand() * 840;
      if (!inside(x, y) || !inside(x - 22, y) || !inside(x + 22, y) || !farFromNodes(x, y, 78) || nearRoad(x, y)) continue;
      const kind = y < 400 ? 'pine' : (x > 1000 && y < 800 && y > 400) ? 'tree' : (y > 650 && rand() < .45) ? 'sakura' : 'tree';
      decor.push([x, y, kind, .8 + rand() * .55]);
    }
    const mt = [[760, 190, 1.1], [880, 175, .9], [650, 175, .8], [1010, 190, .8], [470, 175, .8]].filter(m => inside(m[0], m[1]) && farFromNodes(m[0], m[1] - 40, 70));
    document.body.removeChild(svg0);
    decor.sort((a, b) => a[1] - b[1]);
    const road = smooth(PTS), doneRoad = smooth(PTS.slice(0, open + 1));
    const nodes = PTS.map((p, n) => {
      const key = (LMKEY[LM[n]] || LM[n]), lock = o.locked(n), s = o.stats(n), R = 36, circ = 2 * Math.PI * R;
      const ico = WArt.I[key] ? WArt.I[key]() : WArt.I.purezento();
      return `<g class="wm-node ${lock ? 'lock' : ''} ${n === open ? 'cur' : ''}" data-n="${n}" transform="translate(${p[0]} ${p[1]})" tabindex="0" role="button" aria-label="Bài ${n}">
        <ellipse cx="0" cy="34" rx="52" ry="14" fill="${K}" opacity=".18"/>
        <circle r="50" fill="#fff6d8" ${st(4.4)}/><circle r="${R + 7}" fill="none" stroke="#e8e0f8" stroke-width="6"/>
        <circle r="${R + 7}" fill="none" stroke="#8fd16a" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(s.pct / 100) * 2 * Math.PI * (R + 7)} 999" transform="rotate(-90)"/>
        <g class="wm-ico"><svg x="-34" y="-40" width="68" height="68" viewBox="0 0 100 100">${ico}</svg></g>
        <g transform="translate(0 52)"><rect x="-38" y="-12" width="76" height="26" rx="13" fill="${lock ? '#cfd1e6' : '#fff'}" ${st(3.4)}/><text y="6" text-anchor="middle" font-family="'Baloo 2','Nunito',sans-serif" font-weight="800" font-size="16" fill="${K}">${n === 0 ? 'Nhập môn' : 'Bài ' + n}</text></g>
        ${s.fog ? `<g transform="translate(34 -38)"><circle r="14" fill="#6a7dff" ${st(3)}/><text y="5" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">${s.fog}</text></g>` : ''}
        ${lock ? `<g transform="translate(34 -36)"><circle r="15" fill="#8a8aa8" ${st(3.4)}/><rect x="-7" y="-2" width="14" height="11" rx="2.5" fill="#fff" ${st(2.6)}/><path d="M-4 -2V-6C-4 -12 4 -12 4 -6V-2" fill="none" ${st(2.6)}/></g>` : ''}
      </g>`;
    }).join('');
    const walker = `<g class="wm-me" transform="translate(${cur[0] + 62} ${cur[1] + 10})"><ellipse cx="0" cy="36" rx="22" ry="6" fill="${K}" opacity=".2"/><g class="wm-me-in">${Art.creature('mascot', { size: 76, mood: 'joy' }).replace('<svg', '<svg x="-38" y="-38" width="76" height="76"')}</g>
      <g transform="translate(0 -52)"><rect x="-50" y="-16" width="100" height="26" rx="13" fill="#fff" ${st(3.4)}/><path d="M-6 10l6 8l6 -8" fill="#fff" ${st(3.4)}/><rect x="-8" y="8" width="16" height="4" fill="#fff"/><text y="2" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="13" fill="${K}">Bạn ở đây!</text></g></g>`;
    el.innerHTML = `<div class="wm-scroll" id="wmScroll"><svg class="wm" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="wmSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd0ff"/><stop offset="1" stop-color="#4aa8f0"/></linearGradient>
        <radialGradient id="wmGrass" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#d4f7b4"/><stop offset="1" stop-color="#a7e07f"/></radialGradient>
        <pattern id="wmDots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.2" fill="#fff" opacity=".35"/></pattern></defs>
      <rect width="${W}" height="${H}" fill="url(#wmSea)"/>
      ${[...Array(14)].map((_, i) => `<path class="wm-wave" style="animation-delay:-${i * .7}s" d="M${(i * 137) % 1300} ${40 + (i * 71) % 940}q14 -10 28 0t28 0t28 0" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>`).join('')}
      <path d="${ISLAND}" fill="#fff6d8" stroke="#fff" stroke-width="34" stroke-linejoin="round" opacity=".55"/>
      <path d="${ISLAND}" fill="#ffe9b8" stroke="${K}" stroke-width="5" stroke-linejoin="round" transform="translate(0 10)"/>
      <path d="${ISLAND}" fill="url(#wmGrass)" ${st(5)}/><path d="${ISLAND}" fill="url(#wmDots)"/>
      <ellipse cx="1010" cy="440" rx="62" ry="28" fill="#8fd8ff" ${st(4)}/><path d="M980 440q10 -6 20 0M1020 448q10 -6 20 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      ${mt.map(m => mount(...m)).join('')}
      <path d="${road}" fill="none" stroke="${K}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><path d="${road}" fill="none" stroke="#ffe9b8" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${road}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round" opacity=".8"/>
      <path d="${doneRoad}" fill="none" stroke="#ff9ec8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
      ${decor.map(d => tree(d[0], d[1], d[3], d[2])).join('')}
      ${ZONES.map(z => `<g transform="translate(${z.x} ${z.y})"><rect x="-96" y="-20" width="192" height="38" rx="19" fill="${z.c}" ${st(4)}/><text y="6" text-anchor="middle" font-family="'Hachi Maru Pop','Baloo 2',sans-serif" font-size="20" font-weight="700" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke">${z.name}</text></g>`).join('')}
      ${nodes}${walker}
      ${boat(1378, 880)}${boat(40, 480)}${bird(300, 90, 0)}${bird(340, 70, 1)}${bird(980, 60, 2)}${bird(1040, 90, 3)}
      ${cloud(120, 60, 1.4)}${cloud(560, 20, 1.1, .9)}${cloud(1200, 400, 1.5, .85)}${cloud(80, 340, 1)}${cloud(900, 940, 1.3, .9)}${cloud(380, 960, 1)}
    </svg></div>`;
    const sc = el.querySelector('#wmScroll');
    sc.scrollLeft = Math.max(0, cur[0] - sc.clientWidth / 2); sc.scrollTop = Math.max(0, cur[1] - sc.clientHeight / 2 - 40);
    let drag = null;
    sc.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { drag = { x: e.clientX, y: e.clientY, l: sc.scrollLeft, t: sc.scrollTop, m: false }; } });
    window.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 5) drag.m = true; if (drag.m) { sc.scrollLeft = drag.l - dx; sc.scrollTop = drag.t - dy; } });
    window.addEventListener('pointerup', () => { setTimeout(() => drag = null, 0); });
    el.querySelectorAll('.wm-node').forEach(g => { const act = () => { if (drag && drag.m) return; o.go(+g.dataset.n); }; g.addEventListener('click', act); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') act(); }); });
  }
  return { render, PTS };
})();
