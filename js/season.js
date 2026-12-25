/* =========================================================
   MÙA — bốn bộ trang trí theo mùa: trời, đất, dây treo mái, bạn ngồi trên nóc,
   cảnh ngoài cửa sổ, vật rơi. Cài đặt: settings.season = auto | xuan | ha | thu | dong | off
   Màu theo mùa nằm ở cuối css/cozy.css (body[data-season]); tranh nằm ở đây.
   ========================================================= */
const Season = (() => {
  const K = INK, st = (w = 2) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const at = (x, y, t, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${t}</g>`;
  const pic = (t, vb, w, h = w) => `<svg class="art" viewBox="${vb}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">${Cozy.wrap(Cozy.soft(t))}</svg>`;
  /* mặt cười dùng chung, tâm (0,0) */
  const face = `<ellipse cx="-13" cy="4" rx="4.5" ry="2.8" fill="#ff8fbe" opacity=".7"/><ellipse cx="13" cy="4" rx="4.5" ry="2.8" fill="#ff8fbe" opacity=".7"/><path d="M-10 0 q2.5 -4 5 0 M5 0 q2.5 -4 5 0" fill="none" ${st(2)}/><path d="M-3.4 3 q1.7 3 3.4 0 q1.7 3 3.4 0" fill="none" ${st(1.7)}/>`;
  /* hình nhỏ, tâm (0,0), rộng chừng 24 */
  const blossom = (c = '#ffa9cf') => `${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-6.4" rx="4.8" ry="5.8" fill="${c}" ${st(1.3)} transform="rotate(${a})"/>`).join('')}<circle r="3" fill="#ffd23f"/>`;
  const leaf = (c = '#ff8a3d') => `<path d="M0 12 V4 M0 7 L-4 8 L-11 3 L-8 1 L-11 -5 L-5 -3 L-4 -8 L0 -12 L4 -8 L5 -3 L11 -5 L8 1 L11 3 L4 8Z" fill="${c}" ${st(1.4)}/><path d="M0 6 V-6" ${st(1)} opacity=".5"/>`;
  const flake = (c = '#5cb8ff') => `<g stroke="${c}" stroke-width="2.2" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 -10 V10 M-3 -8 L0 -5 L3 -8 M-3 8 L0 5 L3 8"/>`).join('')}</g>`;
  const sun = `${[...Array(8)].map((_, i) => `<path d="M0 -10.5 V-13" ${st(2)} transform="rotate(${i * 45})"/>`).join('')}<circle r="8.5" fill="#ffd23f" ${st(1.5)}/>`;
  const lantern = c => `<path d="M0 -14 V-10 M0 10 V16 M-3 11 V15 M3 11 V15" ${st(1.4)}/><ellipse rx="11" ry="9.5" fill="${c}" ${st(1.6)}/><path d="M-4 -9 Q-7 0 -4 9 M4 -9 Q7 0 4 9" fill="none" ${st(1)} opacity=".45"/><rect x="-5" y="-11.5" width="10" height="3.5" rx="1.5" fill="#ffd23f" ${st(1.3)}/><rect x="-5" y="8" width="10" height="3.5" rx="1.5" fill="#ffd23f" ${st(1.3)}/>`;
  const star5 = c => `<path d="M0 -12 L3.4 -4 L12 -3.4 L5.4 2.2 L7.6 10.6 L0 6 L-7.6 10.6 L-5.4 2.2 L-12 -3.4 L-3.4 -4Z" fill="${c}" ${st(1.5)}/><circle r="3.4" fill="#fff6b0"/>`;
  const melon = `<path d="M-12 -6 H12 A12 12 0 0 1 -12 -6Z" fill="#5cc46a" ${st(1.5)}/><path d="M-9.4 -6 H9.4 A9.4 9.4 0 0 1 -9.4 -6Z" fill="#ff6b6b"/><path d="M-4 -2 v1.6 M0 -1 v1.6 M4 -2 v1.6" ${st(1.5)}/>`;
  const shell = `<path d="M0 9 L-11 -1 Q-10 -10 0 -10 Q10 -10 11 -1Z" fill="#ffc9a8" ${st(1.5)}/><path d="M0 8 L-5 -8 M0 8 V-9 M0 8 L5 -8" ${st(1)} opacity=".5"/>`;
  const bulb = c => `<rect x="-3.5" y="-11" width="7" height="5" rx="1.5" fill="#b9a2ff" ${st(1.3)}/><path d="M-3.5 -6 C-10 0 -6 10 0 10 C6 10 10 0 3.5 -6Z" fill="${c}" ${st(1.5)}/>`;

  const DEF = {
    xuan: {
      name: 'Mùa xuân', icon: blossom(), hello: 'hoa đào, đèn lồng, cánh hoa bay',
      fall: [`<path d="M0 -8 C7 -5 6 5 0 8 C-6 5 -7 -5 0 -8Z" fill="#ffb3d3" stroke="#f07fb0" stroke-width="1.2"/>`, blossom('#ffc4de')],
      hang: [lantern('#ff5a5a'), blossom(), lantern('#ff7a6b'), blossom('#ffd23f')],
      win: (x, y, w, h) => `<path d="M${x} ${y + h} v-16 q${w * .3} -14 ${w * .55} -2 q${w * .25} -8 ${w * .45} 2 v16z" fill="#a5dc7a"/><path d="M${x + w} ${y + 8} q${-w * .25} 2 ${-w * .5} 16" fill="none" ${st(2)}/>${at(x + w * .82, y + 12, blossom(), .55)}${at(x + w * .66, y + 17, blossom('#ffc4de'), .6)}${at(x + w * .52, y + 26, blossom(), .5)}`,
      /* chậu hoa đào */
      friend: `<path d="M50 78 C50 62 42 56 34 46 M50 70 C52 56 62 52 68 40 M49 60 C48 46 52 36 50 24" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M50 78 C50 62 42 56 34 46 M50 70 C52 56 62 52 68 40 M49 60 C48 46 52 36 50 24" fill="none" stroke="#b97a4e" stroke-width="3.6" stroke-linecap="round"/>
        ${[[34, 44, 1], [22, 50, .75], [44, 30, .8], [52, 18, 1], [64, 26, .8], [70, 38, 1.05], [80, 48, .75], [58, 46, .75], [36, 28, .7]].map(([x, y, s], i) => at(x, y, blossom(i % 3 ? '#ffa9cf' : '#ffc4de'), s, i * 25)).join('')}
        <path d="M30 70 H70 L65 97 H35Z" fill="#ff7a6b" ${st(2.2)}/><rect x="27" y="66" width="46" height="9" rx="4" fill="#ffd23f" ${st(2.2)}/>${at(50, 84, face, .85)}`,
    },
    ha: {
      name: 'Mùa hạ', icon: sun, hello: 'nắng vàng, dưa hấu, bong bóng nước',
      fall: [`<circle r="7" fill="#ffffff" fill-opacity=".45" stroke="#5cb8ff" stroke-width="1.4"/><path d="M-3.5 -2 Q-2 -4.5 0 -4.6" stroke="#fff" stroke-width="1.8" fill="none"/>`, `<path d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4Z" fill="#ffd23f" stroke="#e8a92a" stroke-width="1"/>`],
      up: true,
      hang: [melon, sun, shell, star5('#5cb8ff')],
      win: (x, y, w, h) => `<path d="M${x} ${y + h} v-${h * .34} h${w} v${h * .34}z" fill="#5cb8ff"/><path d="M${x + 6} ${y + h * .8} q5 -4 10 0 t10 0 M${x + w - 34} ${y + h * .88} q5 -4 10 0 t10 0" fill="none" stroke="#fff" stroke-width="2"/>${at(x + w * .74, y + h * .28, sun, .95)}`,
      /* mặt trời đeo kính ngồi phao */
      friend: `${[...Array(10)].map((_, i) => `<path d="M-5 -31 L0 -41 L5 -31Z" fill="#ffad4d" ${st(2)} transform="translate(50 46) rotate(${i * 36})"/>`).join('')}<circle cx="50" cy="46" r="30" fill="#ffe14d" ${st(2.4)}/>
        <ellipse cx="29" cy="55" rx="5" ry="3" fill="#ff8fbe" opacity=".7"/><ellipse cx="71" cy="55" rx="5" ry="3" fill="#ff8fbe" opacity=".7"/><path d="M31 41 H69" ${st(2.4)}/><path d="M32 41 h15 v4 a7.5 7.5 0 0 1 -15 0z M53 41 h15 v4 a7.5 7.5 0 0 1 -15 0z" fill="${K}"/><path d="M36 44 l4 4 M57 44 l4 4" stroke="#fff" stroke-width="1.8"/><path d="M45 58 q5 6 10 0" fill="none" ${st(2.2)}/>
        <ellipse cx="50" cy="84" rx="40" ry="12.5" fill="#ff7a6b" ${st(2.4)}/><path d="M22 75 L18 92 M42 72 L41 97 M60 72 L61 97 M78 75 L82 92" stroke="#ffffff" stroke-width="7"/><ellipse cx="50" cy="84" rx="40" ry="12.5" fill="none" ${st(2.4)}/>`,
    },
    thu: {
      name: 'Mùa thu', icon: leaf(), hello: 'lá phong, bí ngô, đèn ông sao',
      fall: [leaf('#ff8a3d'), leaf('#ffc23d'), leaf('#ff6b5a')],
      hang: [star5('#ff5a5a'), leaf('#ffc23d'), star5('#ffad4d'), leaf('#ff8a3d')],
      win: (x, y, w, h) => `<path d="M${x} ${y + h} v-14 q${w * .28} -12 ${w * .5} -2 q${w * .3} -10 ${w * .5} 2 v14z" fill="#e5b45a"/><path d="M${x + w * .24} ${y + h - 8} v-22" ${st(2.4)}/><circle cx="${x + w * .24}" cy="${y + h * .46}" r="${w * .15}" fill="#ff9a4d" ${st(1.6)}/>${at(x + w * .72, y + h * .3, leaf('#ff6b5a'), .6, 25)}${at(x + w * .84, y + h * .66, leaf('#ffc23d'), .5, -30)}`,
      /* bí ngô quàng khăn lá */
      friend: `<path d="M50 34 C48 24 52 20 60 17" fill="none" stroke="${K}" stroke-width="8.5"/><path d="M50 34 C48 24 52 20 60 17" fill="none" stroke="#5cae52" stroke-width="4.6"/>
        <ellipse cx="27" cy="66" rx="20" ry="27" fill="#ff9a3d" ${st(2.4)}/><ellipse cx="73" cy="66" rx="20" ry="27" fill="#ff9a3d" ${st(2.4)}/><ellipse cx="50" cy="65" rx="25" ry="30" fill="#ffad4d" ${st(2.4)}/><path d="M40 39 Q36 44 34 50 M60 39 Q64 44 66 50" fill="none" ${st(1.4)} opacity=".4"/>${at(50, 66, face, 1.35)}${at(33, 34, leaf('#ff6b5a'), 1, -35)}${at(88, 90, leaf('#ffc23d'), .8, 40)}`,
    },
    dong: {
      name: 'Mùa đông', icon: flake(), sprig: flake('#8b7cf5'), hello: 'tuyết rơi, đèn màu, người tuyết',
      fall: [`<circle r="6" fill="#ffffff" stroke="#b5d8f2" stroke-width="1.2"/>`, flake('#a9d8fb'), `<circle r="4" fill="#ffffff" stroke="#b5d8f2" stroke-width="1.2"/>`],
      hang: [bulb('#ff6b6b'), bulb('#ffd23f'), bulb('#6fd08a'), bulb('#5cb8ff')],
      win: (x, y, w, h) => `<path d="M${x} ${y + h} v-15 q${w * .25} -12 ${w * .5} -1 q${w * .3} -11 ${w * .5} 1 v15z" fill="#ffffff"/><path d="M${x + w * .76} ${y + h * .34} l11 16 h-6 l8 13 h-26 l8 -13 h-6z" fill="#5cae7a" ${st(1.6)}/>${[[.15, .2], [.35, .35], [.12, .55], [.4, .12], [.62, .22], [.9, .18], [.3, .62]].map(([a, b]) => `<circle cx="${x + w * a}" cy="${y + h * b}" r="2.2" fill="#ffffff"/>`).join('')}`,
      roof: `<path d="M106 26 L120 4 Q500 -4 880 4 L894 26 ${[...Array(20)].map((_, i) => `q-9.8 ${i % 3 ? 12 : 22} -19.7 0 t-19.7 0`).join(' ')}Z" fill="#fff" stroke="${K}" stroke-width="2" vector-effect="non-scaling-stroke"/>`,
      /* người tuyết */
      friend: `<path d="M22 66 L8 54 M12 58 L6 60 M78 66 L92 54 M88 58 L94 60" fill="none" ${st(3)}/><ellipse cx="50" cy="76" rx="29" ry="22" fill="#ffffff" ${st(2.4)}/><circle cx="50" cy="42" r="21" fill="#ffffff" ${st(2.4)}/><circle cx="50" cy="76" r="2.3" fill="${K}"/><circle cx="50" cy="86" r="2.3" fill="${K}"/>
        <path d="M30 55 Q50 68 70 55 L71 62 Q50 74 29 62Z" fill="#ff6b6b" ${st(2)}/><path d="M62 63 l5 17 9 -3 -5 -17z" fill="#ff6b6b" ${st(2)}/>${at(50, 42, face, 1.15)}<path d="M49 43 L62 46 L49 48Z" fill="#ff9a3d" ${st(1.4)}/>
        <path d="M33 27 Q34 8 52 6 Q68 8 67 27Z" fill="#8b7cf5" ${st(2.2)}/><rect x="29" y="22" width="42" height="9" rx="4.5" fill="#ffffff" ${st(2.2)}/><circle cx="52" cy="5" r="5.5" fill="#ffffff" ${st(2)}/>`,
    },
  };

  const auto = (m = new Date().getMonth() + 1) => m >= 2 && m <= 4 ? 'xuan' : m <= 7 && m >= 5 ? 'ha' : m >= 8 && m <= 10 ? 'thu' : 'dong';
  const pick = () => { const s = Store.settings().season; return s === 'off' || DEF[s] ? s : 'auto'; };
  const cur = () => { const p = pick(); return p === 'auto' ? auto() : p === 'off' ? '' : p; };
  const icon = (k, w = 40) => pic(DEF[k].icon, '-15 -15 30 30', w);

  /* 14 vật rơi, chỉ chạy transform nên nhẹ; ở trang khác Sảnh thì nằm sau nội dung (css) */
  function drawFall(d) {
    $('#season-fall')?.remove(); if (!d) return;
    const el = document.createElement('div'); el.id = 'season-fall'; el.setAttribute('aria-hidden', 'true'); if (d.up) el.className = 'up';
    el.innerHTML = [...Array(14)].map((_, i) => { const t = 13 + (i * 5) % 9; return `<i style="left:${(i * 37 + 4) % 100}%;--t:${t}s;--d:-${(i * 4.7 % t).toFixed(1)}s;--x:${(i % 2 ? 1 : -1) * (30 + i * 7 % 50)}px;--r:${i % 2 ? 300 : -240}deg"><svg viewBox="-14 -14 28 28" width="${15 + i * 5 % 12}">${d.fall[i % d.fall.length]}</svg></i>`; }).join('');
    document.body.appendChild(el);
  }
  function apply() {
    const k = cur(), d = DEF[k];
    if (k) document.body.dataset.season = k; else delete document.body.dataset.season;
    /* nhánh nhỏ ở góc đầu trang */
    if (d) { const a = d.sprig || d.hang[1], b = d.icon;
      const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">${at(92, 52, b, 1.9, -12)}${at(52, 62, a, 1.15, 14)}${at(104, 16, a, .8, -20)}</svg>`;
      document.body.style.setProperty('--sprig', `url("data:image/svg+xml,${encodeURIComponent(s).replace(/'/g, '%27')}")`);
    } else document.body.style.removeProperty('--sprig');
    drawFall(d);
  }
  function set(v) { const S = Store.settings(); S.season = v; Store.save('settings'); apply(); }

  /* trang trí mái nhà ở Sảnh */
  const roofTop = () => DEF[cur()]?.roof || '';
  function roof() {
    const d = DEF[cur()]; if (!d) return '';
    const n = 10;
    return `<div class="sn-friend">${pic(d.friend, '0 0 100 100', 104)}</div>
      <div class="sn-hang"><svg viewBox="0 0 ${n * 10} 10" preserveAspectRatio="none"><path d="M0 0 ${'q5 14 10 0 '.repeat(n)}" fill="none" stroke="${K}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
        ${[...Array(n)].map((_, i) => `<span style="left:${(i + .5) * 100 / n}%">${pic(d.hang[i % d.hang.length], '-15 -15 30 32', 32)}</span>`).join('')}</div>`;
  }
  const chip = () => { const k = cur(); return `<button class="todo sn-chip" onclick="Season.open()" title="Đổi mùa">${k ? icon(k, 18) + DEF[k].name : '🍃 Đổi mùa'}</button>`; };

  /* bảng chọn mùa: dùng ở Cài đặt và ở Sảnh */
  function options() {
    const p = pick(), a = auto();
    const row = (v, ic, t, s) => `<button class="sn-opt ${p === v ? 'on' : ''}" data-season-v="${v}" aria-pressed="${p === v}"><span class="sn-ic sn-${v}">${ic}</span><b>${t}</b><small>${s}</small></button>`;
    return `<div class="sn-opts">${row('auto', icon(a, 46), 'Theo lịch', `đang là ${DEF[a].name.toLowerCase()}`)}${Object.keys(DEF).map(k => row(k, pic(DEF[k].friend, '0 0 100 100', 58), DEF[k].name, DEF[k].hello)).join('')}${row('off', Art.creature('mascot', { size: 54, mood: 'joy' }), 'Không theo mùa', 'giao diện gốc')}</div>`;
  }
  function bind(box, after) {
    box.onclick = e => { const b = e.target.closest('[data-season-v]'); if (!b) return; set(b.dataset.seasonV); box.innerHTML = options(); $(`[data-season-v="${b.dataset.seasonV}"]`, box)?.focus(); after?.(); };
  }
  function open() {
    modal({ title: 'Chọn mùa', body: `<div id="snBox">${options()}</div>`, onOpen: w => bind($('#snBox', w), () => { if ($('#house')) Router.resolve(); }) });
  }
  const section = () => `<section class="set-sec"><h2>🍃 Mùa</h2><p class="muted">Đổi trời, đất, mái nhà, cảnh ngoài cửa sổ và thứ bay trong gió. “Theo lịch”: xuân tháng 2–4, hạ 5–7, thu 8–10, đông 11–1.</p><div id="snSet">${options()}</div></section>`;
  const win = (x, y, w, h) => DEF[cur()]?.win(x, y, w, h) || '';
  return { apply, cur, roof, roofTop, chip, open, section, bind, win };
})();
