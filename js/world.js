/* =========================================================
   THẾ GIỚI CHỮ — học từ & ngữ pháp Minna trong một thế giới hoạt hình
   Bài N = một địa điểm. Từ chưa học = "linh hồn" xám; đã học = hiện màu;
   đến hạn ôn = bị sương phủ. Mọi câu trả lời đều ghi vào SRS thật.
   ========================================================= */
const World = (() => {
  /* ---------- romaji → kana ---------- */
  const RM = { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お', ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ', sa: 'さ', shi: 'し', si: 'し', su: 'す', se: 'せ', so: 'そ', ta: 'た', chi: 'ち', ti: 'ち', tsu: 'つ', tu: 'つ', te: 'て', to: 'と', na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の', ha: 'は', hi: 'ひ', fu: 'ふ', hu: 'ふ', he: 'へ', ho: 'ほ', ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も', ya: 'や', yu: 'ゆ', yo: 'よ', ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ', wa: 'わ', wo: 'を', ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご', za: 'ざ', ji: 'じ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ', da: 'だ', de: 'で', do: 'ど', ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ', pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
    kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ', sha: 'しゃ', shu: 'しゅ', sho: 'しょ', sya: 'しゃ', syu: 'しゅ', syo: 'しょ', cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ', nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ', hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ', mya: 'みゃ', myu: 'みゅ', myo: 'みょ', rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ', gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ', ja: 'じゃ', ju: 'じゅ', jo: 'じょ', jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ', bya: 'びゃ', byu: 'びゅ', byo: 'びょ', pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ', '-': 'ー', ',': '、', '.': '。', '?': '？', '!': '！' };
  const toKana = (s, fin) => {
    s = s.toLowerCase(); let o = '', i = 0;
    while (i < s.length) {
      const c = s[i], n1 = s[i + 1];
      if (!/[a-z\-]/.test(c)) { o += c; i++; continue; }
      if (c === 'n') {
        if (n1 === 'n') { const n2 = s[i + 2]; if (n2 && /[aiueoy]/.test(n2)) { o += 'ん'; i++; continue; } o += 'ん'; i += 2; continue; }
        if (n1 && !/[aiueoy]/.test(n1)) { o += 'ん'; i++; continue; }
        if (!n1) { if (fin) { o += 'ん'; i++; continue; } o += c; break; }
      }
      if (n1 === c && /[kstpcgzdbfhjmr]/.test(c)) { o += 'っ'; i++; continue; }
      let hit = null;
      for (const L of [3, 2, 1]) { const t = s.substr(i, L); if (t.length === L && RM[t]) { hit = t; break; } }
      if (hit) { o += RM[hit]; i += hit.length; continue; }
      const rest = s.slice(i);
      if (!fin && rest.length <= 3 && /^(k|s|t|h|m|y|r|w|g|z|d|b|p|c|j|f|sh|ch|ts|ky|sy|ty|ny|hy|my|ry|gy|by|py|jy)$/.test(rest)) { o += rest; break; }
      i++;
    }
    return o;
  };
  const kataToHira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
  const canon = s => kataToHira((s || '').replace(/[\s　、。？！?!.,~～「」]/g, '')).replace(/ー/g, '').replace(/([おこそとのほもよろをごぞどぼぽょ])う/g, '$1お').replace(/([えけせてねへめれげぜでべぺ])い/g, '$1え');
  const bindKana = (inp, onEnter) => {
    inp.addEventListener('input', () => { const v = toKana(inp.value, false); if (v !== inp.value) inp.value = v; });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { inp.value = toKana(inp.value, true); onEnter && onEnter(); } });
  };

  /* ---------- dữ liệu ---------- */
  const OPEN_DEFAULT = 8;                       // bài đã mở sẵn: tới bài 8
  const st = () => Store.get('world', { open: OPEN_DEFAULT, coins: 0, gates: {}, best: 0, batch: {} });
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const NUM = (n) => n === 0 ? 'Nhập môn' : 'Bài ' + n;
  const lessons = () => MINNA_N5.lessons;
  const L = n => lessons().find(l => l.n === n);
  const store = () => Store.list('cards');
  const byId = id => store().find(c => c.id === id);

  /* thẻ của bài n — nếu chưa nạp thì nạp vào lớp tiếng Nhật có sẵn (hoặc tạo lớp mới) */
  const courseId = () => {
    const b = Store.list('tbooks').find(b => b.src === 'minna-n5'); if (b) return b.courseId;
    const c0 = Store.list('courses').find(c => isJa(c)); if (c0) return c0.id;
    const c = { id: uid(), name: 'Tiếng Nhật N5', lang: 'ja-JP', flag: '🇯🇵', color: '#ffb3c8', native: 'vi' };
    Store.upsert('courses', c); return c.id;
  };
  const ensureLesson = n => { const l = L(n); if (!l) return []; const miss = l.rows.some((_, i) => !byId(`mn5-${n}-${i}`)); if (miss) Minna.load(courseId(), [n]); return l.rows.map((_, i) => byId(`mn5-${n}-${i}`)).filter(Boolean); };
  const lessonCards = n => { const l = L(n); return l ? l.rows.map((_, i) => byId(`mn5-${n}-${i}`)).filter(Boolean) : []; };
  const status = c => !c || !c.seen ? 'new' : (SRS.recall(c) < .75 || (c.due && c.due < Date.now() - 6 * 3600e3)) ? 'fog' : 'know';
  const kanaOf = c => (c.ipa || c.word).split('／')[0];
  const isSimple = c => kanaOf(c).length <= 8;
  const grade = (c, q) => { SRS.grade(c, q); Pet.gain(q >= 4 ? 'card' : 'review', q >= 4 ? 1 : .5); };
  const say = t => { try { Speech.speak(t, 'ja-JP', .85); } catch (_) { } };

  /* ---------- trang bản đồ ---------- */
  function page(v) {
    Minna.ensure().then(() => draw(v)).catch(() => { v.innerHTML = '<div class="wd-wrap"><p>Không tải được dữ liệu Minna.</p></div>'; });
    const draw = () => {
      const s = st(), ls = lessons().filter(l => l.n <= 25);
      v.innerHTML = `<div class="wd-wrap"><div class="wd-head"><div>${Art.creature('ghost', { size: 70, mood: 'joy' })}</div><div><h1>Thế giới Chữ <small>言葉の町</small></h1>
        <p>Mỗi bài Minna là một nơi trong thế giới. Từ chưa học là <b>linh hồn xám</b> — học xong nó hiện màu. Từ sắp quên bị <b>sương</b> phủ. Cứu hết sương mỗi ngày nhé!</p></div></div>
        <div class="wd-map">${ls.map(l => {
          const th = WArt.themeOf(l.n), cs = lessonCards(l.n), tot = l.rows.length, know = cs.filter(c => status(c) === 'know').length, fog = cs.filter(c => status(c) === 'fog').length;
          const locked = l.n > s.open, pct = tot ? Math.round(know / tot * 100) : 0;
          return `<a class="wd-node ${locked ? 'lock' : ''} th-${th}" href="${locked ? '#/the-gioi' : '#/the-gioi/' + l.n}" data-n="${l.n}" ${locked ? 'data-lock="1"' : ''}>
            <span class="wd-ic">${WArt.item(WArt.GLYPH[th], 52)}</span><b>${NUM(l.n)}</b><em>${esc(l.jp)}</em><small>${esc(l.sub)}</small>
            <span class="wd-bar"><i style="width:${pct}%"></i></span>
            <span class="wd-meta">${locked ? '🔒 chưa mở' : `${know}/${tot} đã nhớ${fog ? ` · <u>🌫 ${fog}</u>` : ''}`}</span></a>`;
        }).join('')}</div>
        <p class="muted" style="text-align:center;margin-top:14px">Bài ${s.open} trở xuống đã mở sẵn. Học xong “cổng ngữ pháp” của một bài để mở bài kế tiếp.</p></div>`;
      $$('.wd-node[data-lock]', v).forEach(a => a.onclick = e => { e.preventDefault(); toast('🔒 Học xong cổng ngữ pháp bài ' + s.open + ' để mở bài này'); });
    };
  }

  /* ---------- cảnh của một bài ---------- */
  function lesson(v, n) {
    n = +n;
    Minna.ensure().then(() => build(v, n)).catch(() => { v.innerHTML = '<div class="wd-wrap"><p>Không tải được dữ liệu Minna.</p></div>'; });
  }
  let FX = null;
  function stopFX() { if (FX) { cancelAnimationFrame(FX.raf); FX = null; } }
  function startFX(cv, kind) {
    stopFX(); if (!kind) return;
    const g = cv.getContext('2d'), W = cv.width = 640, H = cv.height = 400, P = [];
    const mk = () => kind === 'petal' ? { x: Math.random() * W, y: -10, v: 18 + Math.random() * 20, dx: 10 + Math.random() * 16, r: 3 + Math.random() * 3, a: Math.random() * 6 } : { x: Math.random() * W, y: -10, v: 260 + Math.random() * 120, dx: -40, r: 1, a: 0 };
    for (let i = 0; i < (kind === 'petal' ? 26 : 90); i++) { const p = mk(); p.y = Math.random() * H; P.push(p); }
    let last = performance.now();
    const tick = t => {
      if (!cv.isConnected) { FX = null; return; }
      const dt = Math.min(.05, (t - last) / 1000); last = t; g.clearRect(0, 0, W, H);
      P.forEach(p => {
        p.y += p.v * dt; p.x += p.dx * dt; p.a += dt * 3;
        if (p.y > H) Object.assign(p, mk());
        if (kind === 'petal') { g.fillStyle = '#ff9ec8'; g.strokeStyle = '#2a2346'; g.lineWidth = 1; g.beginPath(); g.ellipse(p.x, p.y, p.r * 1.4, p.r, p.a, 0, 7); g.fill(); g.stroke(); }
        else { g.strokeStyle = 'rgba(200,225,255,.55)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + 3, p.y + 14); g.stroke(); }
      });
      FX.raf = requestAnimationFrame(tick);
    };
    FX = { raf: requestAnimationFrame(tick) };
  }

  const picKey = c => WArt.keyOf(kanaOf(c)) || WArt.keyOf(c.word);
  const itemOrSpirit = (c, size, hide) => { const k = picKey(c); return k ? WArt.item(k, size) : WArt.spirit(hide && !c.seen ? '？' : kanaOf(c), c.pos, size); };

  function build(v, n) {
    const l = L(n); if (!l) { v.innerHTML = '<div class="wd-wrap"><p>Không có bài này.</p></div>'; return; }
    if (n > st().open) { Router.go('/the-gioi'); return; }
    const all = ensureLesson(n), th = WArt.theme(WArt.themeOf(n));
    const order = all.slice().sort((a, b) => (!!picKey(b) - !!picKey(a)) || (isSimple(b) - isSimple(a)) || (kanaOf(a).length - kanaOf(b).length));
    const shown = order.slice(0, Math.min(10, th.items.length + 3));
    const things = shown.map((c, i) => ({ c, pos: i < th.items.length ? th.items[i] : th.spirits[i - th.items.length] }));
    const known = all.filter(c => status(c) === 'know').length, fog = all.filter(c => status(c) === 'fog').length, fresh = all.filter(c => status(c) === 'new').length;
    v.innerHTML = `<div class="wd-wrap"><div class="wd-top"><a class="btn sm" href="#/the-gioi">← Bản đồ</a><h2>${NUM(n)} · ${esc(l.jp)} <small>${esc(l.sub)}</small></h2></div>
      <div class="wd-stage th-${WArt.themeOf(n)}" id="wdStage"><svg class="wd-bg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice">${th.svg}</svg>
        <canvas class="wd-fx" id="wdFx"></canvas>
        <div class="wd-things">${things.map(({ c, pos }, i) => `<button class="wd-th s-${status(c)}" data-id="${c.id}" style="left:${pos[0] / 6.4}%;top:${pos[1] / 4}%;animation-delay:${(i % 6) * .35}s" aria-label="${esc(c.word)}">${itemOrSpirit(c, 84, true)}<span class="wd-lab">${status(c) === 'new' ? '?' : esc(kanaOf(c))}</span></button>`).join('')}</div>
        <div class="wd-me" style="left:${th.me[0] / 6.4}%;top:${th.me[1] / 4}%">${Art.creature('mascot', { size: 72, mood: 'joy' })}</div>
        <div class="wd-npc" style="left:${th.npc[1] / 6.4}%;top:${th.npc[2] / 4}%">${Art.creature(th.npc[0], { size: 72, mood: 'happy' })}</div>
        <div class="wd-say" id="wdSay">Chạm vào một thứ trong cảnh để gặp nó nhé!</div></div>
      <div class="wd-bar2"><span>✨ <b>${known}</b> đã nhớ</span><span>🌫 <b>${fog}</b> sương</span><span>❔ <b>${fresh}</b> chưa gặp</span></div>
      <div class="wd-act"><button class="btn pri" id="wdLearn">🌱 Học ${Math.min(5, fresh) || 0} từ mới</button><button class="btn" id="wdFog" ${fog ? '' : 'disabled'}>🌫 Quét sương (${fog})</button><button class="btn" id="wdRain">🌧 Mưa từ</button><button class="btn" id="wdGate">⛩ Cổng ngữ pháp</button></div></div>`;
    startFX($('#wdFx', v), th.rain === 'rain' ? 'rain' : th.rain === 'petal' ? 'petal' : null);
    const sayEl = $('#wdSay', v), setSay = t => sayEl.textContent = t;
    $$('.wd-th', v).forEach(b => b.onclick = () => {
      const c = byId(b.dataset.id); if (!c) return;
      say(kanaOf(c));
      if (status(c) === 'new') setSay('Linh hồn lạ… bấm “Học từ mới” để làm quen với nó nhé!'); else setSay(`${kanaOf(c)} — ${c.meaning}`);
    });
    $('#wdLearn', v).onclick = () => learnBatch(v, n, () => build(v, n));
    $('#wdFog', v).onclick = () => quizRun(v, n, all.filter(c => status(c) === 'fog'), () => build(v, n), 'Quét sương');
    $('#wdRain', v).onclick = () => rainGame(v, n, all.filter(c => c.seen).length ? all.filter(c => c.seen) : all, () => build(v, n));
    $('#wdGate', v).onclick = () => gate(v, n, () => build(v, n));
  }

  /* ---------- học từ mới ---------- */
  function learnBatch(v, n, done) {
    const all = lessonCards(n), fresh = all.filter(c => !c.seen).slice(0, 5);
    if (!fresh.length) { toast('Bài này đã gặp hết từ rồi — thử “Mưa từ” hoặc “Quét sương”!'); return; }
    let i = 0;
    const step = () => {
      if (i >= fresh.length) return quizRun(v, n, fresh, done, 'Kiểm tra nhanh', true);
      const c = fresh[i];
      v.innerHTML = `<div class="wd-wrap"><div class="wd-top"><b>Gặp từ mới ${i + 1}/${fresh.length}</b></div><div class="wd-card">
        <div class="wd-pic">${itemOrSpirit(c, 150)}</div><div class="wd-jp">${esc(kanaOf(c))}</div><div class="wd-sub">${c.word !== kanaOf(c) ? esc(c.word) + ' · ' : ''}${esc(c.meaning)}</div>
        ${c.examples?.[0]?.s ? `<div class="wd-ex"><span>${esc(c.examples[0].s)}</span><i>${esc(c.examples[0].t || '')}</i></div>` : ''}
        ${c.usage ? `<div class="wd-us">${esc(c.usage)}</div>` : ''}
        <div class="wd-act"><button class="btn" id="wdHear">🔊 Nghe</button><button class="btn pri" id="wdNext">${i + 1 === fresh.length ? 'Kiểm tra ➜' : 'Tiếp ➜'}</button></div></div></div>`;
      $('#wdHear', v).onclick = () => say(kanaOf(c)); say(kanaOf(c));
      $('#wdNext', v).onclick = () => { i++; step(); };
    };
    step();
  }

  /* ---------- quiz (ghi SRS thật) ---------- */
  function quizRun(v, n, cards, done, title, isNew) {
    const pool = lessonCards(n), q = shuffle(cards); let i = 0, ok = 0, bad = [];
    if (!q.length) { done(); return; }
    const round = () => {
      if (i >= q.length) return finish();
      const c = q[i], kinds = ['pick', 'listen', 'kana', 'type']; let kind = kinds[(i + (isNew ? 0 : 1)) % (c.seen && !isNew ? 4 : 2)] || 'pick'; if (kind === 'pick' && !picKey(c)) kind = 'kana';
      const pic = (c, z) => picKey(c) ? WArt.item(picKey(c), z) : '';
      const decoy = shuffle(pool.filter(x => x.id !== c.id)).slice(0, 3);
      const opts = shuffle([c, ...decoy]);
      let body = '';
      if (kind === 'pick') body = `<p class="wd-q">Đây là gì?</p><div class="wd-pic">${pic(c, 120)}</div><div class="wd-opts">${opts.map(o => `<button class="wd-o" data-id="${o.id}">${esc(kanaOf(o))}</button>`).join('')}</div>`;
      else if (kind === 'listen') { body = `<p class="wd-q">Nghe và chọn nghĩa <button class="btn sm" id="wdH">🔊</button></p><div class="wd-opts">${opts.map(o => `<button class="wd-o" data-id="${o.id}">${esc(o.meaning)}</button>`).join('')}</div>`; }
      else if (kind === 'kana') body = `<p class="wd-q">“${esc(c.meaning)}” đọc là gì?</p><div class="wd-opts">${opts.map(o => `<button class="wd-o" data-id="${o.id}">${esc(kanaOf(o))}</button>`).join('')}</div>`;
      else body = `<p class="wd-q">Gõ romaji: “${esc(c.meaning)}”</p><div class="wd-pic">${pic(c, 90)}</div><div class="wd-type"><input class="inp wd-in" id="wdIn" autocomplete="off" autocapitalize="off" placeholder="vd: mizu"><button class="btn pri" id="wdGo">OK</button></div>`;
      v.innerHTML = `<div class="wd-wrap"><div class="wd-top"><b>${title}</b><span>${i + 1}/${q.length}</span></div><div class="wd-card">${body}<div class="wd-fb" id="wdFb"></div></div></div>`;
      if (kind === 'listen') { $('#wdH', v).onclick = () => say(kanaOf(c)); setTimeout(() => say(kanaOf(c)), 150); }
      const answer = good => {
        const fb = $('#wdFb', v);
        fb.innerHTML = good ? `<b class="ok">✓ Đúng rồi!</b> ${esc(kanaOf(c))} = ${esc(c.meaning)}` : `<b class="no">✗ Chưa đúng.</b> ${esc(kanaOf(c))} = ${esc(c.meaning)}`;
        if (good) { ok++; Sfx.beep && Sfx.beep(880); grade(c, kind === 'type' ? 5 : 4); } else { bad.push(c); Sfx.beep && Sfx.beep(220); grade(c, 0); }
        say(kanaOf(c));
        $$('.wd-o', v).forEach(b => b.disabled = true);
        const nx = document.createElement('button'); nx.className = 'btn pri'; nx.textContent = 'Tiếp ➜'; nx.onclick = () => { i++; round(); }; fb.appendChild(nx); nx.focus();
      };
      $$('.wd-o', v).forEach(b => b.onclick = () => { const good = b.dataset.id === c.id; b.classList.add(good ? 'good' : 'bad'); answer(good); });
      if (kind === 'type') { const inp = $('#wdIn', v); bindKana(inp, go); $('#wdGo', v).onclick = go; inp.focus(); function go() { if ($('#wdFb', v).children.length) return; const a = canon(toKana(inp.value, true) || inp.value); answer(a && a === canon(kanaOf(c))); } }
    };
    const finish = () => {
      const s = st(); s.coins += ok; Store.save('world');
      v.innerHTML = `<div class="wd-wrap"><div class="wd-card"><div class="wd-pic">${Art.creature('mascot', { size: 110, mood: ok === q.length ? 'star' : 'joy' })}</div><h2>${ok}/${q.length} đúng</h2>
        <p>${bad.length ? 'Cần ôn lại: ' + bad.map(b => esc(kanaOf(b))).join('、') : 'Hoàn hảo! Từ nào cũng đã hiện màu.'}</p><p class="muted">+${ok} 🪙 · mọi câu trả lời đã ghi vào lịch ôn (SRS)</p>
        <div class="wd-act"><button class="btn pri" id="wdBack">Về cảnh ➜</button></div></div></div>`;
      $('#wdBack', v).onclick = done;
    };
    round();
  }

  /* ---------- mưa từ ---------- */
  function rainGame(v, n, cards, done) {
    if (cards.length < 3) { toast('Cần học ít nhất vài từ trước đã'); return; }
    v.innerHTML = `<div class="wd-wrap"><div class="wd-top"><b>🌧 Mưa từ</b><span id="rS">0</span><span id="rL">❤❤❤</span></div>
      <div class="wd-rain" id="rArea"><div class="wd-ground"></div></div><div class="wd-type"><input class="inp wd-in" id="rIn" autocomplete="off" autocapitalize="off" placeholder="gõ romaji của từ đang rơi, Enter"></div><div class="wd-act"><button class="btn" id="rEnd">Dừng</button></div></div>`;
    const area = $('#rArea', v), inp = $('#rIn', v); let drops = [], score = 0, life = 3, t0 = performance.now(), last = t0, spawn = 0, over = false, raf;
    const pool = cards.filter(isSimple);
    bindKana(inp, () => { const a = canon(toKana(inp.value, true) || inp.value); const d = drops.find(d => canon(kanaOf(d.c)) === a); inp.value = ''; if (d) { score += 10; $('#rS', v).textContent = score; d.el.classList.add('pop'); setTimeout(() => d.el.remove(), 250); drops = drops.filter(x => x !== d); grade(d.c, 4); Sfx.beep && Sfx.beep(990); } });
    const end = () => { over = true; cancelAnimationFrame(raf); const s = st(); s.coins += Math.floor(score / 10); s.best = Math.max(s.best || 0, score); Store.save('world'); Pet.gain('game', 1); v.innerHTML = `<div class="wd-wrap"><div class="wd-card"><h2>${score} điểm</h2><p class="muted">Kỷ lục ${s.best} · +${Math.floor(score / 10)} 🪙</p><div class="wd-act"><button class="btn pri" id="rB">Về cảnh</button></div></div></div>`; $('#rB', v).onclick = done; };
    $('#rEnd', v).onclick = end; inp.focus();
    const tick = t => {
      if (over || !area.isConnected) return;
      const dt = Math.min(.05, (t - last) / 1000); last = t; spawn -= dt;
      if (spawn <= 0 && drops.length < 5) { const c = rnd(pool), el = document.createElement('div'); el.className = 'wd-drop'; el.innerHTML = `${itemOrSpirit(c, 56)}<b>${esc(c.meaning)}</b>`; const x = 6 + Math.random() * 78; el.style.left = x + '%'; area.appendChild(el); drops.push({ c, el, y: 0, v: 9 + (t - t0) / 6000 }); spawn = 2.2 - Math.min(1.2, (t - t0) / 40000); }
      drops.slice().forEach(d => { d.y += d.v * dt; d.el.style.top = d.y + '%'; if (d.y > 82) { d.el.remove(); drops = drops.filter(x => x !== d); life--; $('#rL', v).textContent = '❤'.repeat(Math.max(0, life)) + '🖤'.repeat(3 - Math.max(0, life)); grade(d.c, 0); if (life <= 0) end(); } });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  /* ---------- cổng ngữ pháp: xếp câu ví dụ của bài ---------- */
  const joinJP = a => a.join('');
  function gate(v, n, done) {
    const l = L(n), exs = [];
    (l.grammar || []).forEach(g => (g.examples || []).forEach(e => { const toks = e.s.split(/\s+/).filter(Boolean); if (toks.length >= 3 && toks.length <= 9) exs.push({ toks, s: e.s.replace(/\s+/g, ''), t: e.t, gt: g.title }); }));
    if (!exs.length) { toast('Bài này chưa có câu mẫu để xếp'); done(); return; }
    const q = shuffle(exs).slice(0, 5); let i = 0, ok = 0;
    const round = () => {
      if (i >= q.length) return fin();
      const e = q[i]; let pick = []; const bank = shuffle(e.toks.map((t, k) => ({ t, k })));
      const paint = () => {
        $('#gAns', v).innerHTML = pick.map(p => `<button class="wd-tile on" data-k="${p.k}">${esc(p.t)}</button>`).join('') || '<i class="muted">chạm từ bên dưới để xếp câu</i>';
        $('#gBank', v).innerHTML = bank.filter(b => !pick.includes(b)).map(b => `<button class="wd-tile" data-k="${b.k}">${esc(b.t)}</button>`).join('');
        $$('#gBank .wd-tile', v).forEach(el => el.onclick = () => { pick.push(bank.find(b => b.k === +el.dataset.k)); paint(); });
        $$('#gAns .wd-tile', v).forEach(el => el.onclick = () => { pick = pick.filter(p => p.k !== +el.dataset.k); paint(); });
      };
      v.innerHTML = `<div class="wd-wrap"><div class="wd-top"><b>⛩ Cổng ngữ pháp</b><span>${i + 1}/${q.length}</span></div><div class="wd-card"><p class="wd-q">Xếp thành câu: <i>“${esc(e.t || '')}”</i></p><small class="muted">${esc(e.gt)}</small>
        <div class="wd-ans" id="gAns"></div><div class="wd-bank" id="gBank"></div><div class="wd-fb" id="gFb"></div><div class="wd-act"><button class="btn pri" id="gOk">Kiểm tra</button></div></div></div>`;
      paint();
      $('#gOk', v).onclick = () => {
        if ($('#gOk', v).dataset.d) { i++; round(); return; }
        const good = joinJP(pick.map(p => p.t)) === e.s; if (good) { ok++; Pet.gain('grammar', 1); Sfx.beep && Sfx.beep(880); } else Sfx.beep && Sfx.beep(220);
        $('#gFb', v).innerHTML = good ? '<b class="ok">✓ Chính xác!</b>' : `<b class="no">✗ Đáp án:</b> ${esc(e.s)}`; say(e.s); const b = $('#gOk', v); b.dataset.d = 1; b.textContent = 'Tiếp ➜';
      };
    };
    const fin = () => {
      const s = st(), pass = ok >= Math.ceil(q.length * .6); let msg = '';
      if (pass) { s.gates[n] = true; if (n === s.open && s.open < 25) { s.open = n + 1; msg = `🎉 Đã mở ${NUM(s.open)}!`; } s.coins += ok * 2; }
      Store.save('world');
      v.innerHTML = `<div class="wd-wrap"><div class="wd-card"><div class="wd-pic">${Art.creature(pass ? 'mascot' : 'ghost', { size: 110, mood: pass ? 'star' : 'sad' })}</div><h2>${ok}/${q.length} câu đúng</h2><p>${pass ? 'Cổng đã mở! ' + msg : 'Chưa đủ 60% — thử lại nhé, sai là chỗ học được nhiều nhất.'}</p><div class="wd-act"><button class="btn pri" id="gB">Về cảnh</button></div></div></div>`;
      $('#gB', v).onclick = done;
    };
    round();
  }

  return { page, lesson, toKana, canon, stop: stopFX };
})();
