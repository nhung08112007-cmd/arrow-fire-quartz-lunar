/* =========================================================
   CỔNG VÀO — hành tinh Chữ-tchi: một cảnh tràn màn hình, quả trứng ở giữa, bấm để vào.
   Trời đổi theo giờ thật (sáng sớm, ban ngày, hoàng hôn, đêm).
   ========================================================= */
const Sfx = {
  ctx: null,
  ac() { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); return this.ctx; },
  beep(f = 880, d = .08, type = 'square', vol = .05, when = 0) {
    try {
      const a = this.ac(), o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.value = f;
      const t = a.currentTime + when;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .02);
    } catch (_) { }
  },
  jingle(notes = [523, 659, 784, 1047], step = .09) { notes.forEach((n, i) => this.beep(n, .12, 'square', .045, i * step)); },
  click() { this.beep(1200, .03, 'square', .03); }
};

const GATE_SKY = {
  dawn: { sky: [[0, '#7f9cf0'], [.45, '#ffc3d8'], [1, '#ffe9b8']], land: ['#a4e08e', '#5fc07a'], far: '#a7cfe0', cloud: '#fff3f6', orb: '#fff0b8', star: 0 },
  day: { sky: [[0, '#58b8ff'], [.6, '#a9e2ff'], [1, '#e6f9ff']], land: ['#a6e67c', '#58bd68'], far: '#8fd0d8', cloud: '#ffffff', orb: '#ffe26b', star: 0 },
  dusk: { sky: [[0, '#5b56b8'], [.45, '#f08fb4'], [1, '#ffcf8f']], land: ['#a9d886', '#5aa878'], far: '#c08fc4', cloud: '#ffd9dc', orb: '#ffd98a', star: 14 },
  night: { sky: [[0, '#25235c'], [.5, '#4b469e'], [1, '#9a86d8']], land: ['#86c79a', '#3f8f86'], far: '#5f5ab0', cloud: '#8580cc', orb: '#fff2c4', star: 80 },
};
/* W: màn ngang 1600×900 · P: màn dọc 900×1600. egg: tâm và cỡ quả trứng; land: đỉnh và bán kính hành tinh */
const GATE_LAY = {
  W: { w: 1600, h: 900, egg: [800, 772, 1], land: [690, 1500], title: [800, 172, 168], sub: [800, 226, 30], orb: [1330, 170] },
  P: { w: 900, h: 1600, egg: [450, 1210, 1.18], land: [1120, 1000], title: [450, 318, 142], sub: [450, 376, 34], orb: [640, 130] },
};

const Gate = {
  when(h = new Date().getHours()) { return h >= 5 && h < 8 ? 'dawn' : h >= 8 && h < 16 ? 'day' : h >= 16 && h < 19 ? 'dusk' : 'night'; },
  /* tranh; trả {svg, lcd: ô màn hình trên trứng theo toạ độ tranh} */
  scene(m, tod) {
    const { K, st, p, c, e, at, many, who, shade, glow, puff, cloud, flower, spark, stars, tileHouse, pine, rnd } = FK, L = GATE_LAY[m], T = GATE_SKY[tod], P = m === 'P';
    const [ex, ey, ez] = L.egg, [top, R] = L.land, cx = L.w / 2, cy = top + R, night = tod === 'night' || tod === 'dusk';
    /* đứng trên mặt cầu: x bất kỳ → [y, góc nghiêng] */
    const on = (x, d = 0) => { const s = (x - cx) / (R - d); return [cy - Math.sqrt(1 - s * s) * (R - d), Math.asin(s) * 57.3]; };
    const put = (x, d, t) => { const [y, a] = on(x, d); return at(x, y, t, 1, a * .8); };
    const pal = (n, x, d, s, o, extra = '') => put(x, d, shade(0, 0, 36 * s, '#2f6f5a') + who(n, 0, 0, s, { mood: 'joy', ...o }, extra));
    const q = rnd(31), X = P ? [142, 232, 690, 768] : [250, 408, 1172, 1330];
    const lcd = [-86, -262, 172, 86];
    /* quả trứng đồ chơi: móc khoá, khung vàng, màn hình, ba nút */
    const egg = `${glow(0, -210, 330, night ? 1 : .75, 300)}<ellipse cx="0" cy="4" rx="150" ry="17" fill="#2f6f5a" opacity=".35"/>` +
      `<g fill="none"><circle cx="0" cy="-452" r="24" stroke="${K}" stroke-width="12"/><circle cx="0" cy="-452" r="24" stroke="#ffd23f" stroke-width="6"/></g>` + p('M-20 -418 H20 V-436 H-20Z', '#ffffff', 4) +
      p('M0 -424 C108 -424 168 -268 168 -158 C168 -52 92 4 0 4 C-92 4 -168 -52 -168 -158 C-168 -268 -108 -424 0 -424Z', '#6cc3ff', 5.4) + `<path d="M0 4 C92 4 168 -52 168 -158 C168 -190 163 -226 152 -262 C156 -120 92 -36 -28 -30 C-86 -27 -130 -50 -152 -80 C-126 -22 -66 4 0 4Z" fill="#3f98ec" opacity=".55"/>` + `<path d="M-120 -262 C-104 -326 -72 -372 -34 -388" fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="round" opacity=".85"/><circle cx="-128" cy="-230" r="7" fill="#fff" opacity=".85"/>` +
      `${[[-60, -330, 15, '#ff9fce'], [66, -346, 19, '#fff3a8'], [112, -128, 16, '#ff9fce'], [-128, -118, 13, '#fff3a8'], [20, -388, 9, '#ffffff']].map(([x, y, r, f]) => c(x, y, r, f, 3)).join('')}` +
      p('M-104 -290 H104 Q122 -290 122 -272 V-166 Q122 -148 104 -148 H-104 Q-122 -148 -122 -166 V-272 Q-122 -290 -104 -290Z', '#ffe14d', 5) + `<rect x="${lcd[0] - 9}" y="${lcd[1] - 9}" width="${lcd[2] + 18}" height="${lcd[3] + 18}" rx="12" fill="#f6fbf2" ${st(4)}/>` +
      `${[-1, 1].map(s => c(s * 60, -96, 17, '#ffffff', 4.4)).join('')}` + `<g class="gt-b">${c(0, -78, 27, '#ff6fae', 5)}<ellipse cx="-8" cy="-87" rx="9" ry="5.5" fill="#fff" opacity=".8"/></g>` + e(-104, -122, 13, 8, '#ff9fc4', 0) + e(104, -122, 13, 8, '#ff9fc4', 0);
    /* chữ cái trôi quanh hành tinh */
    const GL = P ? [['あ', 170, 540, 88, '#ff8fc8', -10], ['字', 722, 530, 94, '#ffd23f', 10], ['A', 150, 740, 80, '#7fd36a', 8], ['한', 750, 750, 82, '#ff8a5c', -8], ['é', 164, 920, 64, '#ffffff', -12], ['ñ', 752, 930, 64, '#b9a2ff', 12]]
      : [['あ', 398, 330, 92, '#ff8fc8', -10], ['字', 1214, 330, 96, '#ffd23f', 9], ['A', 226, 440, 78, '#7fd36a', -6], ['한', 1398, 452, 80, '#ff8a5c', 8], ['é', 538, 462, 62, '#ffffff', 10], ['ñ', 1070, 456, 62, '#b9a2ff', -10], ['ư', 150, 280, 66, '#ff8a5c', 12], ['文', 1466, 300, 66, '#ff8fc8', -8]];
    const [tx, ty, ts] = L.title;
    const title = `<g font-family="Baloo 2,sans-serif" font-weight="800" text-anchor="middle" stroke-linejoin="round"><g font-size="${ts}"><text x="${tx + 5}" y="${ty + 9}" fill="${K}" stroke="${K}" stroke-width="22">Chữ-tchi</text><text x="${tx}" y="${ty}" fill="#ffffff" stroke="${K}" stroke-width="16" paint-order="stroke">Chữ-tchi</text><text x="${tx}" y="${ty}" fill="url(#gt-t)">Chữ-tchi</text></g>
      <text x="${L.sub[0]}" y="${L.sub[1]}" font-size="${L.sub[2]}" fill="#ffffff" stroke="${K}" stroke-width="7" paint-order="stroke">hành tinh của những con chữ</text></g>`;
    const sky = [...Array(P ? 9 : 7)].map((_, i) => cloud(q() * L.w, (P ? 460 : 300) + q() * (P ? 560 : 300), .7 + q() * .9, T.cloud, .75)).join('');
    const svg = FK.draw({ id: 'gt-sky', cls: 'gt-svg', box: `0 0 ${L.w} ${L.h}`, fit: 'xMidYMid slice', sky: T.sky.map(([o, k]) => [o * L.h / 1600, k]), grads: { 'gt-l': T.land, 'gt-t': ['#ffffff', '#ffc4e4'] },
      back: `${T.star ? stars(T.star, P ? 1100 : 560, 90) : ''}${glow(L.orb[0], L.orb[1], 210, .9)}<circle cx="${L.orb[0]}" cy="${L.orb[1]}" r="54" fill="${T.orb}"/>${tod === 'night' ? `<circle cx="${L.orb[0] - 16}" cy="${L.orb[1] - 10}" r="9" fill="#ffe0a0" opacity=".8"/><circle cx="${L.orb[0] + 18}" cy="${L.orb[1] + 16}" r="6" fill="#ffe0a0" opacity=".8"/>` : ''}${sky}
        <circle cx="${cx}" cy="${cy + 18}" r="${R + 46}" fill="${T.far}" opacity=".55"/>${many(P ? 12 : 21, i => { const x = (P ? -210 : -300) + i * (P ? 120 : 110), [y, a] = on(x, 0); return `<g transform="rotate(${a * .8} ${x} ${y})">${pine(x, y + 8, .7 + (i * 7 % 5) * .12, T.far)}</g>`; })}`,
      front: `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#gt-l)" ${st(3.4)}/>` +
        (P ? '' : put(120, -2, tileHouse(0, 0, .95, '#fff4d6', '#ff7a6e', night ? 1 : 0)) + put(1474, -2, tileHouse(0, 0, .9, '#ffe3f0', '#8b7cf5', night ? 1 : 0))) + [P ? 30 : 230, P ? 876 : 1380, P ? 330 : 520, P ? 600 : 1090].map((x, i) => put(x, -4, puff(0, -18, 36 + i * 2, 28, 9, i % 2 ? '#7fd97a' : '#5cc26a', 3))).join('') +
        [...Array(P ? 16 : 26)].map((_, i) => { const x = 20 + q() * (L.w - 40), d = 34 + q() * (P ? 330 : 130), [y] = on(x, d); return Math.abs(x - ex) < 175 * ez && y < ey + 30 ? '' : i % 3 ? `<path d="M${x.toFixed()} ${y.toFixed()} q-3 -11 -8 -14 M${x.toFixed()} ${y.toFixed()} q0 -11 1 -18 M${x.toFixed()} ${y.toFixed()} q3 -10 9 -13" fill="none" stroke="#3f9d66" stroke-width="3"/>` : flower(x, y, 1.3 + q() * .5, ['#ff9fce', '#ffffff', '#ffe26b', '#b9a2ff'][i % 4], '#ff8a3d'); }).join('') +
        pal('ghost', X[0], P ? 60 : 42, P ? 1.35 : 1.45, {}) + pal('booky', X[3], P ? 60 : 42, P ? 1.3 : 1.4, { mood: 'star' }) + at(ex, ey, egg, ez) +
        pal('mascot', X[1], P ? 170 : 92, P ? 1.9 : 1.85, {}) + pal('prof', X[2], P ? 170 : 92, P ? 1.8 : 1.75, { mood: 'happy' }) + (P ? pal('tomato', 360, 270, 1.35, { mood: 'star' }) + pal('star', 566, 280, 1.4, { mood: 'wink' }) : pal('tomato', 566, 120, 1.2, { mood: 'star' }) + pal('star', 1036, 122, 1.25, { mood: 'wink' })),
      over: `${GL.map(([t, x, y, s, f, r], i) => `<g class="gt-ch" style="animation-delay:${-i * .7}s"><text x="${x}" y="${y}" font-family="Baloo 2,'Noto Sans SC',sans-serif" font-weight="800" font-size="${s}" text-anchor="middle" fill="${f}" stroke="${K}" stroke-width="9" stroke-linejoin="round" paint-order="stroke" transform="rotate(${r} ${x} ${y})">${t}</text></g>`).join('')}${spark(tx - ts * 2.35, ty - ts * .55, 20)}${spark(tx + ts * 2.3, ty - ts * .1, 15)}${title}` });
    return { svg: svg.replace('x="0" y="0" width="1600" height="640"', 'x="-400" y="0" width="2400" height="1600"').replace('<rect width="1600" height="1600"', '<rect x="-400" width="2400" height="1600"'), lcd: [ex + lcd[0] * ez, ey + lcd[1] * ez, lcd[2] * ez, lcd[3] * ez] };
  },
  show(onDone) {
    const g = $('#gate');
    g.hidden = false;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    g.innerHTML = `
    <div class="g4-scene" id="gZoom"><div class="g4-host" id="g4Host"></div><canvas id="lcd" width="320" height="160"></canvas></div>
    <button class="g3-skip" id="gSkip">Bỏ qua</button>
    <button class="gt-go" id="gGo">Vào hành tinh</button>
    <div class="g3-flash" id="gFlash"></div>`;
    const host = $('#g4Host'), cv = $('#lcd'), tod = Gate.when();
    let L, mode = '';
    /* màn hình trứng là canvas HTML, đặt khớp lên tranh (tranh phủ kín kiểu "slice") */
    const build = () => {
      const m = innerWidth / innerHeight < .9 ? 'P' : 'W';
      if (m !== mode) { mode = m; L = Gate.scene(m, tod); host.innerHTML = L.svg; }
      /* khung tranh cao cố định, rộng theo tỉ lệ màn để không cắt mất tên */
      const { w: w0, h } = GATE_LAY[m], w = Math.min(h * innerWidth / innerHeight, m === 'P' ? 1440 : 2300), x0 = (w0 - w) / 2;
      $('.gt-svg', host).setAttribute('viewBox', `${x0} 0 ${w} ${h}`);
      const s = Math.max(innerWidth / w, innerHeight / h), ox = (innerWidth - w * s) / 2 - x0 * s, oy = (innerHeight - h * s) / 2, [x, y, a, b] = L.lcd;
      Object.assign(cv.style, { left: ox + x * s + 'px', top: oy + y * s + 'px', width: a * s + 'px', height: b * s + 'px' });
    };
    build();
    const onResize = () => { if (state === 'idle') build(); };
    addEventListener('resize', onResize);

    /* ----- màn LCD ma trận điểm ----- */
    const ctx = cv.getContext('2d');
    const W = 32, Hh = 16, cs = 10;
    let frame = 0, state = 'idle', t0 = 0, raf;
    const grid = () => Array.from({ length: Hh }, () => new Array(W).fill(0));
    const blit = (gr, spr, ox, oy) => spr.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '#' && gr[oy + y] && ox + x >= 0 && ox + x < W) gr[oy + y][ox + x] = 1; }));
    const draw = gr => {
      ctx.fillStyle = '#f6fbf2'; ctx.fillRect(0, 0, cv.width, cv.height);
      for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { ctx.fillStyle = gr[y][x] ? '#2a2346' : 'rgba(42,35,70,.05)'; ctx.fillRect(x * cs + 1, y * cs + 1, cs - 2, cs - 2); }
    };
    const SP = Art.SPR;
    const loop = ts => {
      frame++;
      const gr = grid(); const el = ts - t0;
      if (state === 'idle') { blit(gr, SP.egg, 10 + (Math.floor(frame / 32) % 2 ? 1 : -1), 2); if (Math.floor(frame / 48) % 2) blit(gr, SP.heart, 25, 3); }
      else if (state === 'shake') {
        const off = frame % 6 < 3 ? 2 : -2; blit(gr, SP.egg, 10 + off, 2);
        if (el > 600) blit(gr, ['#.....#', '.#...#.', '..#.#..'], 12 + off, 6);
        if (el > 1300) { state = 'hatch'; t0 = ts; Sfx.jingle([392, 523, 659, 784, 1047]); }
      } else {
        const jump = Math.floor(el / 250) % 2 ? 0 : 2;
        blit(gr, el % 800 < 400 ? SP.blob : SP.blob2, 9, 5 - jump); blit(gr, SP.heart, 24, 2 + (jump ? 1 : 0)); blit(gr, SP.heart, 1, 7 - (jump ? 1 : 0));
        if (el > 1100 && state === 'hatch') { state = 'zoom'; zoom(); }
      }
      draw(gr); raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    /* ----- mở trứng, phóng vào màn hình ----- */
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey); removeEventListener('resize', onResize);
      g.classList.add('leave');
      setTimeout(() => { g.hidden = true; g.innerHTML = ''; g.className = 'gate'; onDone(); }, 550);
    };
    const zoom = () => {
      if (reduce) return setTimeout(finish, 250);
      g.classList.add('zooming');
      requestAnimationFrame(() => {
        const z = $('#gZoom'), r = cv.getBoundingClientRect();
        const ox = r.left + r.width / 2, oy = r.top + r.height / 2;
        const s = Math.max(innerWidth / r.width, innerHeight / r.height) * 1.08;
        z.style.transformOrigin = `${ox}px ${oy}px`;
        z.style.transform = `translate(${innerWidth / 2 - ox}px, ${innerHeight / 2 - oy}px) scale(${s})`;
        setTimeout(() => $('#gFlash').classList.add('on'), 720);
        setTimeout(finish, 1050);
      });
    };
    const open = () => {
      if (state !== 'idle') return;
      Sfx.click(); state = 'shake'; t0 = performance.now(); g.classList.add('opening'); $('#gGo').textContent = 'Trứng đang nở…';
    };
    host.onclick = cv.onclick = $('#gGo').onclick = open;
    const onKey = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.id !== 'gSkip') { e.preventDefault(); open(); } if (e.key === 'Escape') finish(); };
    document.addEventListener('keydown', onKey);
    $('#gSkip').onclick = finish;
  }
};
