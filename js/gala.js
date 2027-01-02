/* =========================================================
   LỄ KHAI TRƯƠNG — học xong cả một khoá Học viện hay một giáo trình thì cắt băng.
   Gala.open({ key, title, sub }) mở lễ và ghi vào Store 'acad' (bản ghi GL:<key>); xem lại trong Sổ tem.
   ========================================================= */
const Gala = {
  has(key) { return Store.find('acad', 'GL:' + key); },
  all() { return Store.list('acad').filter(r => r.kind === 'gala').sort((a, b) => b.at - a.at); },
  /* đủ điều kiện: mọi bài đã soạn của khoá đều xong */
  courseDone(c, cid) { const ls = Academy.lessons(c).filter(l => l.concepts); return ls.length > 0 && ls.every(l => Academy.lessonDone(cid, l.id)); },
  scene(o, T) {
    const { K, st, p, c, e, at, many, box, bold, hand, puff, cloud, star5, who, scene, flag, swag, rnd, HUE } = TK, W = T ? 800 : 1600, H = T ? 1240 : 820, cx = W / 2, gy = T ? 850 : 560, B = T ? .92 : 1.12;
    const col = (x, h) => p(`M${x - 17} 0 V${-h} H${x + 17} V0Z`, '#ffffff', 3.4) + p(`M${x - 25} 0 H${x + 25} V-15 H${x - 25}Z M${x - 25} ${-h} H${x + 25} V${-h - 15} H${x - 25}Z`, '#ffe9b0', 3) + p(`M${x - 6} -20 V${-h + 6} M${x + 6} -20 V${-h + 6}`, 'none', 1.6);
    const hall = p('M-330 0 V-250 H330 V0Z', '#ffd0e6', 4) + many(4, i => { const x = [-270, -180, 180, 270][i]; return p(`M${x - 25} -60 V-160 Q${x} -196 ${x + 25} -160 V-60Z`, '#bfe6ff', 3) + p(`M${x} -186 V-60 M${x - 25} -120 H${x + 25}`, 'none', 2.2); }) + p('M-366 -250 L0 -410 L366 -250Z', '#8b7cf5', 4.4) + p('M-300 -266 L0 -390 L300 -266Z', '#a99bff', 2.6) + c(0, -312, 34, '#ffe26b', 3.6) + star5(0, -311, 21, '#ff6b7e', 2.6) + p('M-92 0 V-150 C-88 -206 88 -206 92 -150 V0Z', '#fff3c0', 3.8) + p('M0 -190 V0 M-92 -110 H92', 'none', 2.6) + [-225, -122, 122, 225].map(x => col(x, 236)).join('') + p('M-350 0 H350 V18 H-350Z', '#ffe9b0', 3.4) + p('M-372 18 H372 V38 H-372Z', '#ffffff', 3.4) + p('M-344 -250 H344 V-268 H-344Z', '#ffe9b0', 3);
    const wall = (x, w, h, f) => box(x, -h, w, h + 40, f, 4, 3) + many(Math.floor(h / 52) * 3, i => box(x + 14 + (i % 3) * (w - 28) / 3, -h + 18 + Math.floor(i / 3) * 50, 20, 28, i % 4 ? '#fff3c0' : '#8f9fe8', 3, 2));
    const city = T ? wall(-420, 130, 330, '#a9b8ff') + wall(300, 130, 370, '#ffb3dd') : wall(-790, 130, 300, '#a9b8ff') + wall(-650, 110, 400, '#c9b6ff') + wall(-530, 130, 270, '#ffb3dd') + wall(400, 120, 290, '#ffb3dd') + wall(530, 120, 410, '#a9b8ff') + wall(660, 140, 310, '#c9b6ff');
    const balloon = (x, y, f, t) => p(`M${x} ${y + 50} Q${x + 8} ${y + 92} ${x - 3} ${y + 130}`, 'none', 2.4) + p(`M${x - 40} ${y} C${x - 40} ${y - 56} ${x + 40} ${y - 56} ${x + 40} ${y} C${x + 40} ${y + 30} ${x + 12} ${y + 48} ${x} ${y + 50} C${x - 12} ${y + 48} ${x - 40} ${y + 30} ${x - 40} ${y}Z`, f) + `<path d="M${x - 24} ${y - 8} Q${x - 22} ${y - 26} ${x - 8} ${y - 32}" fill="none" stroke="#ffffff" stroke-width="5"/>` + (t ? box(x - 21, y + 126, 40, 30 + t.length * 31, '#ffffff', 3, 3) + [...t].map((h, i) => bold(x - 1, y + 160 + i * 31, 27, h, '#e0397e')).join('') : '');
    const base = gy + 190, crowd = (y, s, n, off, sd) => { const q = rnd(sd); return many(n, i => { const x = off + i * (W - off * 2) / (n - 1), k = TK.NAMES[Math.floor(q() * 9)], up = i % 3 === 1; if (Math.abs(x - cx) < (T ? 120 : 150) && y < base + 120) return ''; return who(k, x, y + q() * 14, s * (.92 + q() * .16), { mood: ['joy', 'joy', 'star', 'wink'][i % 4], color: ['booky', 'mascot'].includes(k) ? undefined : HUE[(i * 4 + sd) % 9], free: 1 }, up ? FK.W.party(HUE[(i + 2) % 9], '#fffdf8', 50, k === 'cloud' ? 36 : 28) : ''); }); };
    const carpet = p(`M${cx - 86} ${gy + 38} H${cx + 86} L${cx + (T ? 170 : 210)} ${H + 10} H${cx - (T ? 170 : 210)}Z`, '#ff5f7e', 3.6) + p(`M${cx - 70} ${gy + 38} L${cx - (T ? 140 : 176)} ${H + 10} M${cx + 70} ${gy + 38} L${cx + (T ? 140 : 176)} ${H + 10}`, 'none', 2.4).replace(/#2a2346/, '#ffd23f');
    return scene({ w: W, h: H, fit: 'xMidYMid slice', label: 'Lễ khai trương', sky: [[0, '#b58cf5'], [.45, '#ffb0dc'], [.75, '#ffe6b8']],
      back: many(16, i => `<path d="M${cx} ${gy - 180} L${cx + Math.cos(i * Math.PI / 8) * 1500} ${gy - 180 + Math.sin(i * Math.PI / 8) * 1500} L${cx + Math.cos(i * Math.PI / 8 + .19) * 1500} ${gy - 180 + Math.sin(i * Math.PI / 8 + .19) * 1500}Z" fill="#ffffff" opacity=".2"/>`),
      front: at(cx, gy, city, B) + p(`M-10 ${gy + 30} H${W + 10} V${H + 10} H-10Z`, '#c9b6ff', 3.4) + many(5, i => `<path d="M0 ${gy + 76 + i * 48} H${W}" stroke="${K}" stroke-width="1.8" opacity=".12"/>`) + at(cx, gy, hall, B) + carpet +
        balloon(T ? 92 : 190, T ? 210 : 140, '#ff6b7e', 'MỞ') + balloon(T ? 708 : 1410, T ? 210 : 140, '#5cb8ff', 'CỬA') + (T ? '' : balloon(90, 230, '#ffd23f') + balloon(1510, 220, '#8fd16a')) + swag(-10, T ? 60 : 30, cx, T ? 40 : 14, 40, 9, (x, y, i) => flag(x, y, HUE[i % 9])) + swag(cx, T ? 40 : 14, W + 10, T ? 60 : 30, 40, 9, (x, y, i) => flag(x, y, HUE[(i + 4) % 9])) +
        crowd(gy + 112, T ? 1.05 : 1.15, T ? 6 : 12, T ? 50 : 60, 5) + crowd(gy + 196, T ? 1.25 : 1.35, T ? 6 : 11, T ? 60 : 90, 23) + (T ? crowd(gy + 300, 1.4, 5, 60, 31) : '') });
  },
  bow: `<svg viewBox="0 0 120 90" aria-hidden="true" stroke-linejoin="round"><g filter="url(#cz-m)" stroke="#2a2346" stroke-width="3" fill="#ff5f7e"><path d="M54 40 L34 86 L48 80 L58 88 L66 46Z M66 40 L86 86 L72 80 L62 88 L54 46Z"/><path d="M60 38 C36 2 2 8 8 36 C12 62 42 56 60 38Z M60 38 C84 2 118 8 112 36 C108 62 78 56 60 38Z"/><circle cx="60" cy="38" r="12" fill="#ffd23f"/></g></svg>`,
  /* quả cầu giấy: hai nửa mở ra, dải lụa có chữ rơi xuống */
  ball: (a) => `<svg class="gl-half ${a}" viewBox="0 0 100 200" aria-hidden="true"><g ${a === 'r' ? 'transform="translate(100) scale(-1 1)"' : ''}><path d="M100 10 A90 90 0 0 0 100 190Z" fill="#ffd23f" stroke="#2a2346" stroke-width="4" stroke-linejoin="round"/><path d="M100 20 C60 60 60 140 100 180 M100 50 C84 80 84 120 100 150" fill="none" stroke="#2a2346" stroke-width="2.6" opacity=".6"/><path d="M36 60 Q28 90 32 116" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/></g></svg>`,
  open(o, replay) {
    if (!replay && !this.has(o.key)) { Store.list('acad').push({ id: 'GL:' + o.key, kind: 'gala', key: o.key, title: o.title, sub: o.sub || '', at: Date.now() }); Store.save('acad'); }
    const el = document.createElement('div'), name = Store.settings().name || 'bạn', at = this.has(o.key)?.at || Date.now(); el.className = 'gl'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Lễ khai trương ' + o.title);
    const paint = () => {
      const cut = el.classList.contains('cut'); el.innerHTML = `<div class="gl-bg">${this.scene(o, innerHeight > innerWidth)}</div><div class="gl-ball">${this.ball('l')}${this.ball('r')}<div class="gl-roll"><b>Chúc mừng ${esc(name)}</b></div></div>
        <div class="gl-ban"><small>Khai trương</small><h1>${esc(o.title)}</h1><p>${esc(o.sub || '')}</p></div><div class="gl-rib"><i class="a"></i><i class="b"></i><span>${this.bow}</span></div>
        <div class="gl-conf">${cut ? this.paper() : ''}</div><div class="gl-act"><button class="btn pri big" id="glCut">Cắt băng</button><button class="btn big" id="glX">Đóng</button></div><p class="gl-date">${new Date(at).toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>`;
      $('#glCut', el).onclick = () => { if (el.classList.contains('cut')) return; el.classList.add('cut'); $('.gl-conf', el).innerHTML = this.paper(); Sfx.jingle && Sfx.jingle([523, 659, 784, 1047, 1319]); $('#glX', el).focus(); };
      $('#glX', el).onclick = close; $(cut ? '#glX' : '#glCut', el).focus({ preventScroll: true });
    };
    const key = e => { if (e.key === 'Escape') close(); }, close = () => { el.remove(); removeEventListener('keydown', key); removeEventListener('resize', rs); document.body.style.overflow = ''; }; let v = innerHeight > innerWidth; const rs = () => { if (v !== innerHeight > innerWidth) { v = !v; paint(); } };
    addEventListener('keydown', key); addEventListener('resize', rs); document.body.style.overflow = 'hidden'; document.body.appendChild(el); paint(); return el;
  },
  paper() { return [...Array(70)].map((_, i) => `<i style="left:${(i * 61) % 101}%;background:${TK.HUE[i % 9]};--d:${(i * .13) % 3}s;--t:${3 + i % 5 * .5}s;--x:${(i * 37) % 120 - 60}px;--w:${9 + i % 4 * 3}px;--h:${i % 3 ? 16 : 8}px"></i>`).join(''); },
  /* hàng kỷ niệm trong Sổ tem */
  shelf() { const g = this.all(); return g.length ? `<section class="gl-shelf"><h2>Những lần cắt băng</h2><div class="au-row">${g.map(r => `<button class="gl-mem" data-gl="${esc(r.key)}"><span>${this.bow}</span><b>${esc(r.title)}</b><small>${new Date(r.at).toLocaleDateString('vi-VN')}</small></button>`).join('')}</div></section>` : ''; },
  bind(view) { $$('[data-gl]', view).forEach(b => b.onclick = () => this.open(this.has(b.dataset.gl), true)); }
};
