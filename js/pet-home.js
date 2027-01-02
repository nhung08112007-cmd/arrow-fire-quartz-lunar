/* =========================================================
   NHÀ THÚ CƯNG — căn phòng vẽ liền, mỗi chỉ số là một đồ vật:
   no bụng = số nắm cơm, vui = số hoa nở, hiểu biết = số sách trên kệ. Dưới nhà là con đường lớn lên.
   Pet.page (js/extras.js) gọi PetHome.page. Cảnh ngang 1600×800, cảnh dọc (điện thoại) 800×1220.
   ========================================================= */
const PetHome = (() => {
  const { K, st, p, c, e, at, many, box, hand, puff, cloud, flower, swag, star5, spark, shade, glow, who } = TK;
  const n5 = v => Math.max(0, Math.min(5, Math.round(v / 20)));
  const hour = () => new Date().getHours();

  /* ---- đồ đạc, mỗi món vẽ quanh gốc (0,0) là chân đồ ---- */
  const rice = (x, y, s = 1) => at(x, y, p('M0 -40 Q9 -41 27 -9 Q33 4 20 5 H-20 Q-33 4 -27 -9 Q-9 -41 0 -40Z', '#fffdf5', 2.8) + p('M-10 -14 H10 V5 H-10Z', '#4b4a78', 2.2), s);
  const kitchen = (x, y, n) => at(x, y, shade(0, 4, 200) + p('M-168 0 v14 M168 0 v14', 'none', 12) + box(-180, -168, 360, 170, '#a9e0cf', 14) + [-168, 6].map(a => box(a, -138, 162, 128, '#c6eee0', 10, 2.6)).join('') + c(-22, -76, 6, '#ffd23f', 2.4) + c(24, -76, 6, '#ffd23f', 2.4) + box(-194, -186, 388, 26, '#ffc98a', 10) +
    /* nồi cơm */
    at(-104, -186, p('M-62 -58 H62 Q66 -10 46 0 H-46 Q-66 -10 -62 -58Z', '#ff9fc8', 3) + p('M-66 -58 Q0 -112 66 -58 Q0 -46 -66 -58Z', '#fff6f0', 3) + box(-13, -96, 26, 11, '#ffd23f', 5, 2.4) + box(-22, -38, 44, 22, '#fff6f0', 8, 2.4) + c(0, -27, 5, '#ff6b7e', 0) + `<path d="M-46 -48 q-3 22 7 34" fill="none" stroke="#ffffff" stroke-width="5" opacity=".7"/>` + (n ? `<path d="M-18 -112 q-9 -12 0 -23 t0 -23 M12 -114 q-9 -12 0 -23 t0 -23" fill="none" stroke="#ffffff" stroke-width="6" opacity=".85"/>` : '')) +
    /* đĩa cơm nắm */
    at(82, -186, e(0, -6, 92, 12, '#8fd3ff', 3) + e(0, -10, 74, 7, '#d9f1ff', 0) + (n ? [[-46, -14], [0, -14], [46, -14], [-23, -50], [23, -50]].slice(0, n).map(([a, b]) => rice(a, b)).join('') : hand(0, -26, 26, 'hết cơm rồi'))));
  const planter = (x, y, w, n) => at(x, y, many(5, i => { const a = -w / 2 + w * (i + .5) / 5, on = i < n, h = 62 + (i * 13) % 26; return p(`M${a} -28 q${i % 2 ? 6 : -6} -${h / 2} 0 -${h}`, 'none', 4.5).replace(K, '#4fa85a') + p(`M${a} -44 q18 -16 24 -2 q-10 10 -24 2Z`, '#7fd36a', 2.4) + (on ? flower(a, -30 - h, 2.9, ['#ff8fc8', '#ffffff', '#ff9d6b', '#c9b3ff', '#ffb3dd'][i]) : p(`M${a - 9} ${-26 - h} Q${a} ${-54 - h} ${a + 9} ${-26 - h} Q${a} ${-16 - h} ${a - 9} ${-26 - h}Z`, '#a8dfa0', 2.6)); }) +
    p(`M${-w / 2 - 12} -34 H${w / 2 + 12} L${w / 2} 12 H${-w / 2}Z`, '#ff9f73', 3) + box(-w / 2 - 20, -42, w + 40, 17, '#ffb48c', 7));
  const shelf = (x, y, v) => { const C = ['#ff8fc8', '#5cb8ff', '#ffd23f', '#7fd36a', '#a98bf0', '#ff8a5c'], N = Math.round(v / 100 * 24);
    return at(x, y, shade(0, 4, 150) + box(-138, -470, 276, 470, '#e39a5c', 14) + [-452, -306, -160].map((t, r) => box(-122, t, 244, 132, '#a9683f', 6, 2.6) + many(8, i => { const k = (2 - r) * 8 + i; if (k >= N) return ''; const h = 88 + (k * 29) % 34, lean = i === 7 && k % 3 === 0; return `<g ${lean ? `transform="rotate(-8 ${-114 + i * 29} ${t + 130})"` : ''}>${box(-116 + i * 29, t + 131 - h, 27, h, C[(k * 5 + r) % 6], 4, 2.6)}<path d="M${-110 + i * 29} ${t + 131 - h + 14} h15 M${-110 + i * 29} ${t + 131 - 15} h15" stroke="#ffffff" stroke-width="3.4" opacity=".8"/></g>`; })).join('') +
      box(-150, -486, 300, 24, '#ffc27a', 9) + at(72, -486, p('M-16 0 H16 M0 0 V-10', 'none', 5) + c(0, -44, 32, '#8fd3ff', 3) + p('M-20 -56 q12 4 12 16 q-12 5 -17 -5z M4 -68 q17 5 19 19 q-9 9 -17 2z M-7 -26 q10 -7 17 0 q-5 10 -12 9z', '#7fd36a', 2) + p('M-38 -44 a38 38 0 0 0 68 22', 'none', 3)) + at(-70, -486, puff(0, -58, 34, 30, 8, '#6cc979', 2.8) + p('M-24 -32 H24 L17 0 H-17Z', '#ff8fc8', 2.8))); };
  const gramo = (x, y) => at(x, y, shade(0, 4, 96) + p('M-66 -8 L-74 12 M66 -8 L74 12', 'none', 9) + box(-86, -132, 172, 126, '#c4b0ff', 14) + box(-70, -112, 140, 86, '#a98bf0', 8, 2.6) + many(5, i => p(`M${-52 + i * 26} -102 V-36`, 'none', 2.4)) +
    box(-74, -168, 148, 40, '#ffc27a', 10) + e(-8, -171, 60, 15, '#3a3560', 3) + e(-8, -172, 20, 5, '#ff8fc8', 2.2) +
    p('M50 -160 V-206 Q50 -226 30 -230', 'none', 9) + p('M50 -160 V-206 Q50 -226 30 -230', 'none', 4.5).replace(K, '#ffd23f') + p('M34 -224 C4 -232 -18 -254 -44 -304 Q-4 -340 44 -318 C48 -276 50 -248 40 -224Z', '#ffd23f', 3) + e(0, -312, 46, 19, '#fff0b0', 3, 'transform="rotate(-8 0 -312)"') + e(0, -311, 24, 9, '#e8a83a', 0, 'transform="rotate(-8 0 -311)"'));
  const poopArt = `<svg viewBox="0 0 60 56" aria-hidden="true"><g ${st(3)}><path d="M12 50 C2 50 2 36 13 35 C9 26 17 22 23 22 C20 14 28 12 30 5 C39 10 40 17 37 22 C45 22 50 28 47 35 C58 36 58 50 48 50Z" fill="#c98a5a"/><path d="M18 35 H40 M25 22 H36" fill="none" opacity=".4"/></g><circle cx="25" cy="42" r="2.6" fill="${K}"/><circle cx="36" cy="42" r="2.6" fill="${K}"/></svg>`;

  /* cửa sổ tròn nhìn ra vườn, trời theo giờ thật */
  const windowArt = (x, y, r) => { const h = hour(), T = h >= 6 && h < 16 ? 0 : h >= 16 && h < 19 ? 1 : 2, sky = ['#a9dcff', '#ffc7a6', '#5a5aa8'][T], id = 'phw' + r;
    return c(x, y, r + 16, '#fffdf5', 3.4) + `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${c(x, y, r, sky, 0)}${T === 2 ? c(x + r * .4, y - r * .42, r * .2, '#fff3c0', 0) + [[-.6, -.4], [-.25, -.65], [.05, -.3], [.7, -.05], [-.45, -.05]].map(([a, b]) => spark(x + a * r, y + b * r, 8)).join('') : c(x + r * .42, y - r * .4, r * .2, T ? '#fff0b8' : '#ffe26b', 0) + cloud(x - r * .4, y - r * .3, r / 150, '#ffffff', .95) + cloud(x + r * .5, y + r * .02, r / 210, '#ffffff', .8)}
      ${p(`M${x - r} ${y + r * .4} q${r * .5} -${r * .34} ${r} -${r * .06} t${r} -${r * .08} V${y + r} H${x - r}Z`, ['#a8e29a', '#c9a6e8', '#4a5a98'][T], 0)}${p(`M${x - r} ${y + r * .66} q${r * .6} -${r * .22} ${r * 1.1} 0 t${r} -${r * .06} V${y + r} H${x - r}Z`, ['#7fd08a', '#a98bd8', '#3b477e'][T], 0)}</g>` + c(x, y, r, 'none', 3) + p(`M${x} ${y - r} V${y + r} M${x - r} ${y} H${x + r}`, 'none', 8) + `<path d="M${x} ${y - r} V${y + r} M${x - r} ${y} H${x + r}" stroke="#fffdf5" stroke-width="4"/>`; };
  const walls = (w, fl, h) => `<rect width="${w}" height="${fl}" fill="#ffdcea"/>${many(Math.ceil(w / 80), i => `<rect x="${i * 80}" width="40" height="${fl}" fill="#ffffff" opacity=".28"/>`)}<rect y="${fl}" width="${w}" height="${h - fl}" fill="#f6c48e"/>`;
  const boards = (w, fl, h) => many(4, r => { const y = fl + 26 + r * r * 14 + r * 34; return y > h - 10 ? '' : `<path d="M0 ${y} H${w}" stroke="${K}" stroke-width="2" opacity=".14"/>` + many(9, i => `<path d="M${(i * 210 + r * 95) % w} ${y} v${34 + r * 24}" stroke="${K}" stroke-width="2" opacity=".14"/>`); }) + box(-6, fl - 20, w + 12, 24, '#fffdf5', 0, 3);
  const rug = (x, y, a, b) => e(x, y, a, b, '#8fd3ff', 3.4) + `<ellipse cx="${x}" cy="${y}" rx="${a - 22}" ry="${b - 10}" fill="none" stroke="#ffffff" stroke-width="5" stroke-dasharray="16 13"/>` + e(x, y, a * .66, b * .62, '#c3e8ff', 0);
  const paperNote = (x, y, w, h, r) => at(x, y, box(-w / 2, 0, w, h, '#fff7c9', 5, 2.8) + `<rect x="-34" y="-13" width="68" height="25" fill="#ff9fce" opacity=".9" transform="rotate(-3)"/>`, 1, r);

  function room(d, tall) {
    const L = n5(d.hunger), F = n5(d.happy);
    return tall ? TK.scene({ w: 800, h: 1220, cls: 'pt-svg', label: 'Phòng của thú cưng', back: walls(800, 770, 1220),
      front: boards(800, 770, 1220) + windowArt(212, 338, 122) + planter(212, 524, 250, F) + shelf(620, 796, d.smart) + rug(420, 1096, 330, 72) + G(kitchen(0, 0, L), 190, 888, .86) + G(gramo(0, 0), 690, 1012, .72) })
      : TK.scene({ w: 1600, h: 800, cls: 'pt-svg', label: 'Phòng của thú cưng', back: walls(1600, 540, 800),
        front: boards(1600, 540, 800) + windowArt(790, 206, 158) + planter(790, 440, 330, F) + kitchen(262, 588, L) + paperNote(1108, 74, 208, 196, 2) + shelf(1418, 590, d.smart) + gramo(1140, 622) + rug(790, 706, 400, 66) });
  }
  const G = (s, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;

  /* con đường lớn lên */
  const spots = tall => tall ? [[150, 250], [420, 330], [630, 470], [400, 610], [170, 770], [540, 900]] : [[150, 372], [420, 300], [690, 366], [960, 280], [1220, 344], [1460, 238]];
  function road(d, tall) {
    const P = spots(tall), w = tall ? 800 : 1600, h = tall ? 1010 : 470, cur = STAGES.filter(s => d.xp >= s[0]).length - 1, nx = STAGES[cur + 1], fr = nx ? (d.xp - STAGES[cur][0]) / (nx[0] - STAGES[cur][0]) : 0;
    const seg = i => { const [a, b] = P[i], [x, y] = P[i + 1], mx = (a + x) / 2; return tall ? [a, b, (a + x) / 2 + 30, (b + y) / 2 - 34, x, y] : [a, b, mx, Math.max(b, y) + 30, x, y]; };
    const pt = (s, t) => { const u = 1 - t; return [u * u * s[0] + 2 * u * t * s[2] + t * t * s[4], u * u * s[1] + 2 * u * t * s[3] + t * t * s[5]]; };
    const way = P.slice(1).map((_, i) => { const s = seg(i); return `M${s[0]} ${s[1]} Q${s[2]} ${s[3]} ${s[4]} ${s[5]}`; }).join(' ');
    const steps = P.slice(1).map((_, i) => many(7, k => { const t = (k + 1) / 8, [x, y] = pt(seg(i), t), on = i < cur || (i === cur && t <= fr); return e(x, y, 11, 7, on ? '#ff8fc8' : '#ffffff', 2.4, on ? '' : 'opacity=".7"'); })).join('');
    const hills = tall ? p('M0 190 Q200 90 420 170 T800 130 V1010 H0Z', '#c4ecb0', 0) + p('M0 520 Q260 420 500 520 T800 480 V1010 H0Z', '#aee29c', 0) + p('M0 830 Q300 740 560 830 T800 800 V1010 H0Z', '#97d68a', 0)
      : p('M0 250 Q260 150 560 226 T1100 176 T1600 130 V470 H0Z', '#c4ecb0', 0) + p('M0 350 Q300 270 640 350 T1240 300 T1600 280 V470 H0Z', '#aee29c', 0);
    return TK.scene({ w, h, cls: 'pt-svg', label: 'Đường lớn lên của thú cưng', sky: [[0, '#bfe6ff'], [.5, '#e9f7ff'], [1, '#e9f7ff']],
      back: `<filter id="ptSil" x="-20%" y="-20%" width="140%" height="140%"><feFlood flood-color="#8fbf8f"/><feComposite in2="SourceAlpha" operator="in"/></filter>` + cloud(w * .62, 66, 1.1) + cloud(w * .86, 44, .7) + hills,
      front: `<path d="${way}" fill="none" stroke="#fff3cf" stroke-width="34" stroke-linecap="round"/>` + steps +
        (tall ? [[.62, .2], [.12, .46], [.9, .72], [.42, .82], [.2, .95]] : [[.03, .62], [.27, .92], [.52, .93], [.7, .92], [.97, .86]]).map(([a, b], i) => flower(w * a, h * b, 2, ['#ff8fc8', '#ffffff', '#ffd9ec', '#c9b3ff', '#ffffff'][i])).join('') +
        P.map(([x, y], i) => { const got = i <= cur; return e(x, y + 8, 66, 20, got ? '#ffe9a8' : '#d9f0c9', 3) + (i === cur ? glow(x, y - 60, 120, .9) : '') + (got ? who(STAGES[i][2], x, y + 4, i === cur ? 1.42 : 1.12, { mood: i === cur ? 'joy' : 'happy' }) : `<g filter="url(#ptSil)">${who(STAGES[i][2], x, y + 4, 1.06, { mood: 'happy' })}</g>` + TK.bold(x, y - 34, 44, '?', '#ffffff')) + (i === cur ? at(x + 78, y + 6, p('M0 0 V-104', 'none', 5) + p('M2 -104 Q30 -112 54 -98 Q40 -84 54 -68 Q28 -78 2 -70Z', '#ff6fae', 3)) : ''); }).join('') });
  }

  function page(view) {
    const d = Pet.tick(), s = Pet.stage(), nx = STAGES[STAGES.indexOf(s) + 1], tall = TK.tall(), log = Store.get('log', {})[today()] || {}, r = v => Math.round(v), n = v => Math.round(v || 0).toLocaleString('vi');
    const cur = STAGES.indexOf(s), P = spots(tall), W = tall ? 800 : 1600, H = tall ? 1010 : 470;
    const did = [[log.review, 'lượt ôn thẻ'], [log.write, 'chữ đã viết'], [log.read, 'trang sách'], [log.note, 'ghi chú']].filter(x => x[0] >= 1);
    view.innerHTML = `<div class="pt">
      <section class="pt-room ${tall ? 'tall' : ''}">${room(d, tall)}
        <div class="pt-name"><h1>Nhà của ${esc(d.name)}</h1><p>${s[1]}, ${n(d.xp)} điểm. ${nx ? `Còn ${n(Math.ceil(nx[0] - d.xp))} điểm nữa là thành ${nx[1]}.` : 'Đã lớn hết cỡ rồi!'}</p><button class="btn sm" id="petRen">Đổi tên</button></div>
        <a class="pt-tag food" href="#/ngoai-ngu" title="Ôn thẻ từ vựng để nấu thêm cơm"><b>No bụng ${r(d.hunger)}</b><span>Ôn thẻ để nấu cơm</span></a>
        <a class="pt-tag joy" href="#/viet" title="Viết bài để hoa nở thêm"><b>Vui vẻ ${r(d.happy)}</b><span>Viết bài cho hoa nở</span></a>
        <a class="pt-tag wit" href="#/luu-tru" title="Đọc và ghi chú để thêm sách"><b>Hiểu biết ${r(d.smart)}</b><span>Đọc, ghi chú thêm sách</span></a>
        <button class="pt-tag mus" id="petDance"><b>Máy hát</b><span>Bật nhạc cho bé nhảy</span></button>
        <div class="pt-today"><b>Hôm nay</b>${did.length ? did.slice(0, 3).map(x => `<span>${n(x[0])} ${x[1]}</span>`).join('') : '<span>Chưa làm gì cả, mình đợi bạn nè.</span>'}</div>
        <button class="pt-pet" id="prPet" aria-label="Xoa đầu ${esc(d.name)}">${Art.creature(s[2], { size: 300, mood: Pet.mood() })}</button>
        <div class="pt-say" id="prBub" aria-live="polite">${Pet.say()}</div>
        <div class="pt-poops">${`<button class="poop" aria-label="Dọn phân">${poopArt}</button>`.repeat(d.poop)}</div>
      </section>
      <section class="pt-road ${tall ? 'tall' : ''}"><h2>Đường lớn lên</h2>${road(d, tall)}
        ${STAGES.map((x, i) => `<div class="pt-st ${i === cur ? 'cur' : ''}" style="left:${P[i][0] / W * 100}%;top:${(P[i][1] + 34) / H * 100}%"><b>${i <= cur ? x[1] : i === cur + 1 ? 'Sắp gặp' : 'Bí mật'}</b><span>${n(x[0])} điểm</span></div>`).join('')}
      </section></div>`;
    const bub = $('#prBub'), pet = $('#prPet');
    $('#petRen').onclick = async () => { const v = await promptBox('Đặt tên cho thú cưng', d.name); if (v) { d.name = v; Store.save('pet'); page(view); Pet.dock(); } };
    pet.onclick = () => {
      d.happy = clamp(d.happy + 1, 0, 100); Store.save('pet'); Sfx.jingle([784, 988]);
      bub.textContent = ['Hì hì~', 'Thích quá!', 'Nữa đi, nữa đi!', 'Tay bạn ấm ghê.'][Math.floor(Math.random() * 4)];
      $('.pt-tag.joy b').textContent = 'Vui vẻ ' + r(d.happy);
      const h = document.createElement('i'); h.className = 'pt-heart'; h.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px'); h.innerHTML = `<svg viewBox="0 0 40 36"><path d="M20 33 C4 22 2 12 8 6 Q15 1 20 9 Q25 1 32 6 C38 12 36 22 20 33Z" fill="#ff6fae" ${st(2.6)}/></svg>`; pet.append(h); setTimeout(() => h.remove(), 1100);
      pet.classList.add('jump'); setTimeout(() => pet.classList.remove('jump'), 600); Pet.dock();
    };
    $('#petDance').onclick = () => { const on = pet.classList.toggle('dance'); $('#petDance span').textContent = on ? 'Dừng nhảy' : 'Bật nhạc cho bé nhảy'; if (on) Music.play(Math.floor(Math.random() * TUNES.length)); else Music.stop?.(); };
    $$('.poop', view).forEach(b => b.onclick = () => { b.remove(); d.poop = Math.max(0, d.poop - 1); Store.save('pet'); Sfx.beep(660); bub.textContent = 'Sạch sẽ rồi! Cảm ơn bạn nha.'; Pet.dock(); });
    return TK.onFlip(() => { if ($('.pt', view)) page(view); });
  }
  return { page };
})();
