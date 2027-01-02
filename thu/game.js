'use strict';
/* ===== Thư Chậm – máy chơi =====
   Cách học: gặp từ trong lời thoại → nhặt thành thẻ → dùng thẻ để hỏi (nhớ mặt chữ, nghĩa) → gõ pinyin + chọn thanh khi suy luận, viết thư
   → sáng hôm sau trong truyện nhớ lại → thư ôn tới sau 1, 3, 7 ngày thật với câu mới. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], DAY = 864e5, wait = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- lưu ---------- */
/* c: vụ đang chơi; step, at, min, day, f: tiến độ vụ đó; cs: tiến độ các vụ khác; w: từ (chung); fin: vụ đã xong {end, mail: số thư ôn đã làm} */
const KEY = 'thu-cham-v1', part = n => ({ step: 'new', at: 'post', min: CASES[n].min, day: CASES[n].day, f: {} }), fresh = () => ({ v: 1, c: 1, ...part(1), w: {}, py: false, snd: true, cs: {}, fin: {} });
let S = fresh(); try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1 && o.w && o.f) S = { ...S, ...o }; if (S.end) S.fin[1] = { end: S.end, mail: S.mail || 0 }; delete S.end; delete S.mail; if (!CASES[S.c]) S = { ...S, c: 1, ...part(1) }; } catch (_) { }
let CASE = CASES[S.c], PLACE = CASE.place; const bgOf = k => PLACE[k][3] || k;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) { } };
function openCase(n) { const { step, at, min, day, f } = S; S.cs[S.c] = { step, at, min, day, f }; S.c = n; Object.assign(S, S.cs[n] || part(n)); CASE = CASES[n]; PLACE = CASE.place; save(); }
const has = w => !!S.w[w], note = (w, ok) => { const r = S.w[w] = S.w[w] || { n: 0, bad: 0 }; ok ? r.n = Math.min(5, r.n + 1) : r.bad++; save(); };

/* ---------- âm thanh ---------- */
let AC; const beep = (ns, d = .07, v = .035) => { if (!S.snd) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); ns.forEach((n, i) => { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * d; o.type = 'square'; o.frequency.value = n; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d * 1.6); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d * 1.7); }); } catch (_) { } };
const tick = () => beep([660]), yay = () => beep([523, 659, 784, 1047]), nope = () => beep([200, 150], .1);
const PITCH = { xin: 1.35, yuan: 1.2, mian: .95, qing: 1.3, nai: .85, gui: .6, bai: 1.12, liang: .8, wang: 1.05, song: 1.1, dian: 1.5, xiong: .7, lu: 1.08, niu: .55, tuan: 1.4, xiang: .5, li: 1.15, fei: .9, ma: 1, dong: .7, hux: 1.35, lin: .55, kej: 1.65, hel: 1.3, qie: 1.75, luo: .6, xmn: .85, lan: .5, hoh: 1.7, hxg: .55, lul: 1.25, ahu: 1.4, mto: .6, yad: 1.1, cis: 1.6, dai: 1.1, hem: .65, dou: 1.8, hud: .8, gua: 1.4, xmi: 1.6, hou: 1.25, zhu: .8, mie: .6, yan: 1.1, zai: 1.45, die: .7, xtu: 1.35, shou: .85, mao: .65, tai: 1.05, gao: .75, hei: 1, ni: 1.05 };
function say(t, who = 'xin', rate = .85) { if (!('speechSynthesis' in window)) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/[{}…]/g, '')), v = speechSynthesis.getVoices().find(v => /^(zh|cmn)/i.test(v.lang) && !/HK|yue/i.test(v.lang)); u.lang = 'zh-CN'; u.rate = rate; u.pitch = PITCH[who] || 1; if (v) u.voice = v; speechSynthesis.speak(u); } catch (_) { } }

/* ---------- khung hình tràn màn ---------- */
const cv = $('#cv'), X = cv.getContext('2d'); let U = 2, W = 195, H = 422, bg = 'title', who = '', mood = 'idle', talk = 0, prop = '', night = false, near = false, enter = 0; const moods = {};
function size() { U = Math.max(2, Math.round(Math.min(innerWidth / 195, innerHeight / 390))); W = Math.ceil(innerWidth / U); H = Math.ceil(innerHeight / U); cv.width = W; cv.height = H; document.documentElement.style.setProperty('--s', U + 'px'); }
size(); let rs; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { size(); if (looking) spots(); }, 120); });
const wet = { title: 0, park: 1, shop: .5, clock: 0, post: 0, party: 0 };
/* cảnh thường: nhân vật đứng toàn thân. Cắt cảnh (near, hoặc đang soi đồ): bán thân */
const close = () => near || !!prop || (bg === 'post' && who !== 'xin'), floorY = () => Math.min(H - (bg === CASE.party.bg && CASE.party.low ? 42 : 68), gnd(H) + 72);
/* bưu cục có thể khoác áo khác theo vụ (place.post[3]) */
const skin = () => bg === 'post' && S && S.step !== 'done' ? bgOf('post') : bg;
const actors = () => { const c = W / 2; return bg === CASE.party.bg ? CASE.party.cast.map(([k, d, up]) => [k, c + d * Math.min(W * .3, 90), up]) : bg === 'post' ? [['xinb', c]] : [[PLACE[S.at][2], c + 28], ['xin', c - 56]]; };
function body(k, x, y, f, t, md) {
  const id = k === 'xinb' ? 'xin' : k.replace(/2$/, ''), on = who === id, m0 = md || moods[id] || 'idle', m = m0 === 'idle' && (t + k.length * 900) % 3800 < 180 ? 'blink' : m0, c = full(k, m, !!(on && talk > performance.now() && f)), b = calm ? 0 : (f + (id === 'xin')) % 2; y = Math.round(y);
  if (id === 'xin' && enter && !md) { const q = (performance.now() - enter) / 700; if (q < 1) { x += (q - 1) * 90; y -= Math.abs(Math.sin(q * 12)) * 7; } else enter = 0; } x = Math.round(x); y = Math.round(y);
  X.fillStyle = 'rgba(28,31,94,.28)'; const w = id === 'xin' ? (k === 'xin' ? 22 : 34) : 32; X.fillRect(x - w, y - 2, w * 2, 3); X.fillRect(x - w + 4, y + 1, w * 2 - 8, 2); X.fillRect(x - w + 4, y - 4, w * 2 - 8, 2);
  X.drawImage(c, 0, 156, 130, 20, x - 65, y - 14, 130, 20); X.drawImage(c, 0, 0, 130, 156, x - 65, y - 170 + b, 130, 156);
}
let T0 = 0; function frame(t) {
  requestAnimationFrame(frame); if (t - T0 < 100) return; T0 = t; const f = Math.floor(t / 420) % 2; X.imageSmoothingEnabled = false; X.drawImage(scenery(skin(), W, H), 0, 0);
  const low = $('#low').hidden ? 0 : Math.round($('#bar').offsetHeight / U);
  if (bg === 'title') body('xin', Math.round(W / 2 - 62), Math.round(H * .7) + 34, f, t, 'happy');
  if (bg === 'louxia') { X.fillStyle = '#e4f2ff'; for (let i = 0, n = W * H / 700; i < n; i++) { const k = calm ? 0 : t / 1000, y = (i * 137 + k * (150 + i % 4 * 30)) % H, x = (i * 71 - y * .2 + W * 2) % W; X.fillRect(Math.round(x), Math.round(y), 1, 5); } }
  if (bg === 'gate' || bg === 'hubian') { X.fillStyle = '#ffffff'; for (let i = 0, n = W * H / 1100; i < n; i++) { const k = calm ? 0 : t / 1000, z = i % 5 ? 1 : 2, y = (i * 137 + k * (9 + i % 4 * 4)) % H, x = (i * 71 + Math.sin(k * .7 + i) * 5 + W) % W; X.fillRect(Math.round(x), Math.round(y), z, z); } }
  if (wet[bg]) { X.fillStyle = bg === 'park' ? '#dcefff' : '#ffffff'; const g = gnd(H), c = W >> 1, box = bg === 'park' ? [0, 0, W, H] : [c - 86, g - 72, 38, 44]; for (let i = 0; i < (bg === 'park' ? W * H / 900 : 8); i++) { const x = box[0] + (i * 71 + (calm ? 0 : Math.floor(t / 100) * 3)) % box[2], y = box[1] + (i * 137 + (calm ? 0 : Math.floor(t / 100) * 13)) % (box[3] - 4); X.fillRect(x, y, 1, 4); } }
  if (night) { X.globalAlpha = .55; X.fillStyle = '#151a5a'; X.fillRect(0, 0, W, H); X.globalAlpha = 1; }
  if (who && close()) { const m = mood === 'idle' && t % 3800 < 180 ? 'blink' : mood, o = talk > performance.now() && f; X.drawImage(bust(who, m, !!o), Math.round(W / 2 - 62 - (prop ? 24 : 0)), H - low - 150 + (o ? -1 : 0) + (calm ? 0 : f)); }
  else if (who) { if (bg === CASE.party.bg && CASE.party.crowd) { const q = CASE.party.crowd, n = Math.min(q.length, 1 + 2 * Math.round(W / 130)), d = Math.min(W / n, 84); q.slice(0, n).forEach((k, i) => body(k, W / 2 + (i - (n - 1) / 2) * d, floorY() - (W < 260 ? 66 : 44) - i % 2 * 12, (f + i) % 2, t, 'happy')); } for (const [k, x, up] of actors()) body(k, x, floorY() - (up || 0), f, t); }
  if (prop) { const c = thing(prop), z = who ? 2 : 3, x = who ? Math.min(W - 92, W / 2 + 34) : W / 2 - 61, y = who ? Math.max(H - low - 236, $('#bub').getBoundingClientRect().bottom / U + 12) : Math.max(H * .42, 120); X.fillStyle = K; X.fillRect(Math.round(x) - 5, Math.round(y) - 5, 41 * z + 10, 41 * z + 10); X.fillStyle = '#d9ecff'; X.fillRect(Math.round(x) - 4, Math.round(y) - 4, 41 * z + 8, 41 * z + 8); X.fillStyle = '#ffffff'; X.fillRect(Math.round(x) - 4, Math.round(y) - 4, 41 * z + 8, 2); X.drawImage(c, Math.round(x), Math.round(y), 41 * z, 41 * z); }
}
async function cut(f) { $('#wipe').className = 'on'; await wait(260); f(); await wait(60); $('#wipe').className = ''; await wait(180); }

/* ---------- chữ: tách từ, chạm để xem nghĩa ---------- */
function cutWords(s) { const o = []; for (const part of s.split(/([\u4e00-\u9fff]+)/)) { if (!/[\u4e00-\u9fff]/.test(part)) { part && o.push([part]); continue; } for (let i = 0; i < part.length;) { let n = 6; for (; n > 1; n--) { const w = part.slice(i, i + n); if (w.length === n && GLOSS[w]) break; } o.push([part.slice(i, i + n), 1]); i += n; } } return o; }
/* 把 và 只 có hai vai: chỉ đúng vai mới là thẻ từ (一把伞 | 把门关上; 只有 | 一只鸟) */
const ALT = { 把: ['bǎ', '(đưa vật chịu tác động lên trước động từ)'], 只: ['zhī', 'con, chiếc (lượng từ)'] }, other = (w, b) => ALT[w] && (w === '只') === /[一二两三四五六七八九十百几这那哪每半]$/.test(b);
const target = w => WORD[w] ? w : null;
function words(s) { let b = ''; return cutWords(s).map(([w, z]) => { const a = other(w, b); b += w; if (!z) return esc(w); const t = !a && target(w), g = a ? ALT[w] : GLOSS[w]; const inner = S.py && g ? `<ruby>${w}<rt>${esc(g[0])}</rt></ruby>` : w; return `<span role="button" tabindex="0" class="w ${t ? 't' : ''} ${t && !has(w) ? 'new' : ''}" data-w="${w}"${a ? ' data-a="1"' : ''}>${inner}</span>`; }).join(''); }
/* phiếu nghĩa; từ chính gặp lần đầu thì nhặt thành thẻ */
function pop(w, a) {
  return new Promise(done => {
    const t = !a && WORD[w], g = a ? ALT[w] : t ? [t.py.replace(/ /g, ''), t.vi] : GLOSS[w]; if (!g) return done(); const first = t && !has(w); tick(); say(w); const keepHtml = $('#pan').innerHTML; if (keepHtml) return toast(`<span class="big">${w}</span><br><span class="py">${esc(g[0])}</span><br>${esc(g[1])}`, 2200), done();
    $('#pan').className = ''; $('#pan').innerHTML = `<div class="card">${t ? `<img alt="" class="px" src="${imgOf(thing(t.art))}">` : ''}<div><div class="big">${w}</div><div class="py zh">${esc(g[0])}</div><div>${esc(g[1])}</div></div></div>${first ? `<p class="sm" style="margin-top:calc(var(--s)*5)">Đọc to theo một lần, rồi nhặt từ này. Có thẻ rồi thì đem đi hỏi người ta được.</p>` : ''}<div class="row"><button class="btn" id="ps">Nghe</button><button class="btn go" id="po">${first ? 'Nhặt từ' : 'Đóng'}</button></div>`;
    $('#ps').onclick = () => say(w, 'xin', .65); $('#po').onclick = () => { $('#pan').innerHTML = ''; if (first) { S.w[w] = { n: 0, bad: 0 }; save(); yay(); $$(`#bub .new[data-w="${w}"]`).forEach(e => e.classList.remove('new')); hud(); } done(); };
  });
}
let tt; function toast(h, ms = 1700) { clearTimeout(tt); $('#toast').innerHTML = h; $('#toast').className = 'px ' + ($('#pan').innerHTML ? '' : 'lo'); tt = setTimeout(() => $('#toast').innerHTML = '', ms); }
document.addEventListener('click', e => { const w = e.target.closest('.w'); if (w) { e.stopPropagation(); pop(w.dataset.w, w.dataset.a); } }, true);
document.addEventListener('keydown', e => { const a = document.activeElement; if ((e.key === 'Enter' || e.key === ' ') && a && a.classList.contains('w')) { e.preventDefault(); pop(a.dataset.w, a.dataset.a); } else if ((e.key === 'Enter' || e.key === ' ') && a === document.body && $('#nx') && !$('#pan').innerHTML) $('#nx').click(); });

/* ---------- lời thoại ---------- */
let L = 0;
function bubble([k, zh, vi, m, art], btn = '▼') {
  const id = ++L; who = k === 'ni' ? who : k; if (k && k !== 'ni') mood = m || 'idle'; else if (!k) mood = 'idle'; prop = art || (k ? '' : prop); if (k && k !== 'ni') moods[k] = mood; talk = k && k !== 'ni' ? performance.now() + Math.min(2600, 300 + zh.length * 130) : 0;
  const b = $('#bub'); b.hidden = false; b.className = k && k !== 'ni' ? '' : 'no'; b.style.background = k === 'ni' ? '#d9ecff' : '';
  b.innerHTML = `${k ? `<span class="nm px">${NAME[k][0]}</span>` : ''}<div class="zh">${words(zh)}</div><div class="vi" hidden>${esc(vi)}</div><div class="ft"><button class="mini px" id="hr" aria-label="Nghe lại">Nghe</button><button class="mini px" id="tr">Dịch</button>${btn ? `<button id="nx" aria-label="Tiếp">${btn}</button>` : ''}</div>`;
  $('#hr').onclick = () => say(zh, k, .65); $('#tr').onclick = () => { const v = $('#bub .vi'); v.hidden = !v.hidden; }; const a = close() ? 0 : actors().find(a => a[0].slice(0, 3) === (k || '').slice(0, 3)), q = b.getBoundingClientRect(); b.style.setProperty('--tx', a ? Math.max(24, Math.min(q.width - 24, a[1] * U - q.left)) + 'px' : '50%'); say(zh, k); return id;
}
/* nói lần lượt; phải nhặt hết từ mới trong câu thì mới sang câu sau */
async function speak(lines, last = '▼') { for (const l of lines) { bubble(l, last); await new Promise(r => { const go = () => { const n = $('#bub .new'); if (n) { toast('Chạm vào chữ đang nhấp nháy để nhặt từ mới'); return pop(n.dataset.w); } if ($('#pan').innerHTML) return; tick(); r(); }; $('#nx').onclick = go; }); } }
/* câu hỏi hiểu bài, trả lời bằng tiếng Trung */
function quiz(q) {
  return new Promise(done => { bubble([who || 'xin', q.q, q.vi, 'idle'], ''); const o = mix(q.a); $('#pan').className = ''; $('#pan').innerHTML = o.map((a, i) => `<button class="btn zh" data-i="${i}">${esc(a)}</button>`).join('') + '<p class="sm c" style="margin-top:calc(var(--s)*4)">Chưa hiểu câu hỏi thì bấm Dịch ở trên.</p>'; $$('#pan [data-i]').forEach(b => b.onclick = async () => { if (o[b.dataset.i] !== q.a[0]) { nope(); b.classList.add('bad'); b.disabled = true; return; } b.classList.add('ok'); yay(); say(q.a[0]); await wait(1100); $('#pan').innerHTML = ''; done(); }); });
}

/* ---------- gõ pinyin rồi chọn thanh ---------- */
const TM = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' }, flat = p => p.normalize('NFD').replace(/u[\u0300-\u036f]*\u0308/g, 'v').replace(/[\u0300-\u036f\s]/g, '');
const split1 = y => { for (const v in TM) for (let i = 0; i < 4; i++) if (y.includes(TM[v][i])) return [y.replace(TM[v][i], v), TM[v][i], v, i]; return null; };
function toneSet(py) { const ys = py.split(' '), out = new Set([ys.join('')]); for (let g = 0; g < 200 && out.size < 4; g++) { out.add(ys.map(y => { const s = split1(y); return s && (ys.length === 1 || Math.random() < .6) ? y.replace(s[1], TM[s[2]][Math.floor(Math.random() * 4)]) : y; }).join('')); if (py === 'yì zhí') out.delete('yīzhí'); /* từ điển ghi yīzhí, đọc biến điệu yìzhí: không bẫy */ } return mix([...out]); }
/* một câu có {từ}; done: các chỗ đã điền. Trả về khi điền xong */
async function fill([src, vi], head = '', cls = '') {
  const parts = src.split(/[{}]/), done = []; const all = parts.filter((_, i) => i % 2);
  for (let k = 0; k < all.length; k++) {
    const w = all[k], t = WORD[w], key = flat(t.py); let s = '', miss = 0, tip = 0;
    const line = () => `<p class="zh">${parts.map((p, i) => i % 2 ? `<span class="gap ${(i - 1) / 2 === k ? 'cur' : ''}">${done[(i - 1) / 2] || ((i - 1) / 2 === k && tip > 1 ? w : '　')}</span>` : esc(p)).join('')}</p><p class="sm">${esc(vi)}</p>`;
    await new Promise(next => {
      const kb = () => {
        $('#pan').className = cls; $('#pan').innerHTML = `${head}${line()}<div id="ty">${s}</div><div class="kb">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r, i) => `<div>${[...r].map(c => `<button data-k="${c}">${c}</button>`).join('')}${i > 1 ? '<button class="x" data-k="<" aria-label="Xoá">xoá</button>' : ''}</div>`).join('')}</div><div class="row"><button class="btn" id="ht">Gợi ý</button><button class="btn go" id="en">Xong</button></div>`;
        $$('[data-k]').forEach(b => b.onclick = () => key1(b.dataset.k)); $('#en').onclick = enter; $('#ht').onclick = hint;
      };
      const key1 = c => { if (c === '<') s = s.slice(0, -1); else if (s.length < 14) s += c; beep([880], .03, .02); $('#ty').textContent = s; if (s === key) enter(); };
      const hint = () => { tip++; if (tip === 1) toast(`Nghĩa: ${esc(t.vi)}<br>${[...w].length} chữ, bắt đầu bằng “${key[0]}”`, 2600); else { note(w, false); miss = 9; toast(`<span class="big">${w}</span><br><span class="py">${t.py.replace(/ /g, '')}</span>`, 2600); say(w); kb(); } };
      const enter = () => { if (!s) return; if (s !== key) { nope(); miss++; note(w, false); toast(miss > 1 ? `Đáp án: <span class="big">${w}</span> <span class="py">${t.py.replace(/ /g, '')}</span>` : 'Chưa đúng. Nhớ lại xem câu này thiếu gì?', 2200); s = ''; $('#ty').textContent = ''; return; } window.onkeydown = null; tones(); };
      const tones = () => {
        const r = t.py.replace(/ /g, ''); $('#pan').innerHTML = `${head}${line()}<div id="ty" class="np">${w}: đọc thế nào mới đúng thanh?</div><div class="tones">${toneSet(t.py).map(p => `<button class="btn py zh" data-p="${p}">${p}</button>`).join('')}</div><button class="btn" id="sy">Nghe</button>`; $('#sy').onclick = () => { miss = miss || 1; say(w, 'xin', .6); };
        $$('[data-p]').forEach(b => b.onclick = async () => { if (b.dataset.p !== r) { nope(); miss++; b.classList.add('bad'); b.disabled = true; say(w, 'xin', .6); return; } b.classList.add('ok'); yay(); if (!miss) note(w, true); done[k] = w; say(w); await wait(650); next(); });
      };
      window.onkeydown = e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (/^[a-z]$/.test(e.key)) key1(e.key); else if (e.key === 'Backspace') key1('<'); else if (e.key === 'Enter') enter(); else return; e.preventDefault(); }; kb();
    });
  }
  window.onkeydown = null; const full = src.replace(/[{}]/g, ''); $('#pan').innerHTML = `${head}<p class="zh">${words(full)}</p><p class="sm">${esc(vi)}</p><div class="row"><button class="btn" id="fs">Nghe cả câu</button><button class="btn go" id="fo">Tiếp</button></div>`; say(full); $('#fs').onclick = () => say(full, 'xin', .65); await new Promise(r => $('#fo').onclick = r); tick(); $('#pan').innerHTML = '';
}

/* ---------- thanh dưới ---------- */
const TOOLS = [['talk', 'Nói chuyện'], ['look', 'Nhìn quanh'], ['go', 'Đi nơi khác'], ['bag', 'Sổ từ'], ['think', 'Suy nghĩ'], ['mail', 'Hộp thư']]; let busy = true, looking = false, mode = 'talk';
const clockTxt = () => { const h = 12 * 60 + S.min, hh = Math.floor(h / 60) % 24; return `${hh < 12 ? 'AM' : 'PM'} ${String(hh % 12 || 12).padStart(2, '0')}:${String(h % 60).padStart(2, '0')}`; };
const ready = () => CASE.need.f.every(k => S.f[k]) && CASE.need.w.every(has) && !S.f.solved;
/* thư ôn kế tiếp của các vụ đã xong: [vụ, lúc tới], gần nhất trước */
const nextMail = () => Object.entries(S.fin).filter(([n, r]) => CASES[n] && r.mail < CASES[n].mails.length).map(([n, r]) => [+n, r.end + CASES[n].mails[r.mail].d * DAY]).sort((a, b) => a[1] - b[1])[0], due = () => { const m = nextMail(); return m && Date.now() >= m[1] ? m[0] : 0; };
function hud(on = true) {
  $('#top').hidden = $('#low').hidden = !on; if (!on) return;
  $('#top').innerHTML = `<span>第${S.day}天（${'日一二三四五六'[(CASE.wd + S.day - CASE.day) % 7]}）</span><span>${clockTxt()}</span><button id="set" aria-label="Cài đặt">≡</button>`; $('#set').onclick = () => busy ? 0 : settings();
  const dot = { think: ready(), go: S.f.solved && !S.f.truth, mail: due() || (S.f.truth && S.step === 'play') };
  $('#bar').innerHTML = TOOLS.map(([k, n]) => `<button data-t="${k}" class="${mode === k && !busy ? 'on' : ''} ${busy ? 'off' : ''}" aria-label="${n}"><img alt="" src="${imgOf(icon(k))}">${dot[k] && !busy ? '<i class="dot"></i>' : ''}</button>`).join('');
  $$('#bar [data-t]').forEach(b => b.onclick = () => { if (busy) return; if ($('#pan').innerHTML) $('#pan').innerHTML = ''; tick(); toast(''); ({ talk: () => stay(), look, go: travel, bag, think, mail })[b.dataset.t](); });
  const pl = CASE[S.at], ask = pl && Object.keys(pl.ask || {}).length; $('#strip').innerHTML = !busy && mode === 'talk' && ask ? CASE.words.filter(has).map(w => `<button class="chip ${S.f[PLACE[S.at][2] + w] ? 'old' : ''}" data-c="${w}">${w}</button>`).join('') : '';
  $$('#strip [data-c]').forEach(b => b.onclick = () => askWith(b.dataset.c));
}
const lock = v => { busy = v; hud(); };
/* đứng ở một nơi, chờ bạn chọn thẻ để hỏi */
function stay() { looking = near = false; $('#hot').innerHTML = ''; prop = ''; mode = 'talk'; bubble(CASE[S.at].again, ''); lock(false); const n = Object.keys(CASE[S.at].ask).length; if (n && !S.tip1) { S.tip1 = 1; save(); toast('Chạm một thẻ chữ ở dưới để hỏi về chuyện đó', 3000); } }
async function askWith(w) {
  if (busy) return; lock(true); tick(); $('#pan').innerHTML = ''; const k = PLACE[S.at][2], a = CASE[S.at].ask[w]; S.min += 4;
  if (!a) { const d = CASE.dunno[k][Math.floor(Math.random() * 2)]; await speak([['ni', `${w}……`, WORD[w].vi + '…'], [k, d[0], d[1], 'worry']]); return stay(); }
  await speak([['ni', a[0], a[1]]]); await speak(a[2]); S.f[k + w] = 1; if (!S.f['use' + w]) { S.f['use' + w] = 1; note(w, true); } save();
  if (k + w === CASE.unlock && !S.f.map) { S.f.map = 1; save(); toast(CASE.unlockVi, 2800); }
  if (ready() && !S.f.told) { S.f.told = 1; save(); toast('Đủ manh mối rồi! Bấm hình bóng đèn để suy luận', 3200); } stay();
}
function spots() { const hs = (HOT[skin()] || (() => ({})))(W, H), min = Math.ceil(($('#bub').getBoundingClientRect().bottom) / U) + 14, max = Math.floor($('#bar').getBoundingClientRect().top / U) - 16; $('#hot').innerHTML = Object.entries(hs).map(([k, [x, y]]) => `<button data-h="${k}" class="${S.f[S.at + k] ? 'done' : ''}" style="left:${Math.min(W - 18, Math.max(18, x)) * U}px;top:${Math.max(min, Math.min(max, y)) * U}px" aria-label="Xem chỗ này"></button>`).join(''); $$('[data-h]').forEach(b => b.onclick = () => peek(b.dataset.h)); }
function look() { mode = 'look'; const ks = Object.keys(CASE[S.at].look); prop = ''; bubble(['', ks.length ? '看一看，这儿有什么？' : '这儿没有奇怪的东西。', ks.length ? 'Nhìn thử xem, ở đây có gì? (chạm vào khung nhấp nháy)' : 'Ở đây không có gì lạ.'], ''); who = ''; hud(); looking = true; spots(); }
async function peek(k) { if (busy) return; const o = CASE[S.at].look[k]; $('#hot').innerHTML = ''; looking = false; lock(true); tick(); S.min += 3; prop = o.art; await speak(o.t.map(l => l[0] ? l : [...l.slice(0, 3), '', o.art])); S.f[S.at + k] = 1; save(); if (ready() && !S.f.told) { S.f.told = 1; save(); toast('Đủ manh mối rồi! Bấm hình bóng đèn để suy luận', 3200); } busy = false; look(); }
function travel() {
  mode = 'go'; hud(); const open = k => k === 'post' || k === CASE.first || S.f.map; $('#pan').className = ''; $('#pan').innerHTML = `<p class="zh c">你想去哪儿？</p><div class="places">${Object.entries(PLACE).map(([k, p]) => `<button class="px" data-g="${k}" ${k === S.at || !open(k) ? 'disabled' : ''}><canvas width="90" height="46"></canvas><span class="zh">${open(k) ? p[0] : '？？？'}</span></button>`).join('')}</div><button class="btn" id="cl">Ở lại đây</button>`;
  $$('[data-g]').forEach(b => { const x = b.querySelector('canvas').getContext('2d'), s = scenery(bgOf(b.dataset.g), 195, 422); x.imageSmoothingEnabled = false; x.drawImage(s, 30, 200, 135, 69, 0, 0, 90, 46); b.onclick = () => { tick(); $('#pan').innerHTML = ''; arrive(b.dataset.g); }; }); $('#cl').onclick = () => { $('#pan').innerHTML = ''; stay(); };
}
async function arrive(k) {
  lock(true); looking = false; $('#hot').innerHTML = ''; mode = 'talk'; S.min += 6; await cut(() => { S.at = k; bg = k === 'post' ? k : bgOf(k); who = PLACE[k][2]; mood = 'idle'; delete moods[who]; moods.xin = 'idle'; near = false; prop = ''; enter = k === 'post' ? 0 : performance.now() + 250; $('#bub').hidden = true; }); save(); hud(); toast(`<span class="big">${PLACE[k][0]}</span><br>${PLACE[k][1]}`, 1100); await wait(calm ? 100 : 700);
  if (k === CASE.culprit && S.f.solved && !S.f.truth) return truth();
  if (CASE[k].hi && !S.f['hi' + k]) { await speak(CASE[k].hi); S.f['hi' + k] = 1; save(); } stay();
}
function bag() {
  mode = 'bag'; hud(); const ws = Object.keys(WORD).filter(has); $('#pan').className = 'full'; $('#pan').innerHTML = `<p class="zh">我的词：${ws.length}</p><p class="sm">Tự nhớ nghĩa trước, rồi chạm để kiểm tra. Ô xanh là số lần bạn nhớ đúng.</p><div class="nb">${ws.map(w => `<button class="px" data-n="${w}"><span class="zh">${w}</span><span class="sm">？</span><span class="pip">${[1, 2, 3, 4, 5].map(i => `<i class="${S.w[w].n >= i ? 'y' : ''}"></i>`).join('')}</span></button>`).join('') || '<p class="sm">Chưa có từ nào.</p>'}</div><button class="btn go" id="cl">Đóng sổ</button>`;
  $$('[data-n]').forEach(b => b.onclick = () => { const t = WORD[b.dataset.n]; say(b.dataset.n); b.querySelector('.sm').innerHTML = `<span class="py">${t.py.replace(/ /g, '')}</span> ${esc(t.vi)}`; }); $('#cl').onclick = () => { $('#pan').innerHTML = ''; back(); };
}
const back = () => S.step === 'done' ? epilogue() : stay();
async function think() {
  mode = 'think'; if (S.step === 'done') return epilogue();
  if (!ready()) { lock(true); const miss = CASE.hint.find(([k]) => k[0] === 'w' ? !has(k.slice(1)) : !S.f[k]); const l = S.f.truth ? ['xin', '我们回邮局写信吧。', 'Mình viết thư đi. Bấm hình lá thư nhé.', 'happy'] : S.f.solved ? CASE.goTo : miss ? miss[1] : ['xin', '我们再看一看吧。', 'Mình nhìn thêm chút nữa đi.', 'idle']; await speak([l]); return stay(); }
  lock(true); const T = CASE.think; await speak(T.start); $('#bub').hidden = true; await fill(T.a); bubble(['xin', T.pick.q, T.pick.vi, 'idle'], '');
  await new Promise(done => { const on = new Set(), ws = CASE.words.filter(has); $('#pan').className = ''; $('#pan').innerHTML = `<p class="sm c">Chọn hai thẻ làm bằng chứng</p><div style="display:flex;flex-wrap:wrap;gap:calc(var(--s)*6);justify-content:center;margin-top:calc(var(--s)*6)">${ws.map(w => `<button class="chip" data-p="${w}">${w}</button>`).join('')}</div><button class="btn go" id="pk" disabled>Đưa ra</button>`; $$('[data-p]').forEach(b => b.onclick = () => { tick(); const w = b.dataset.p; on.has(w) ? on.delete(w) : on.size < 2 && on.add(w); b.classList.toggle('on', on.has(w)); $('#pk').disabled = on.size !== 2; }); $('#pk').onclick = async () => { if (T.pick.ok.every(w => on.has(w))) { yay(); $('#pan').innerHTML = ''; return done(); } nope(); toast(T.pick.ok.some(w => on.has(w)) ? 'Đúng một thứ rồi. Thứ còn lại là gì?' : 'Hai thứ này chưa chứng minh được gì', 2200); }; });
  $('#bub').hidden = true; for (const b of T.b) await fill(b); near = true; await speak(T.end); near = false; S.f.solved = 1; save(); who = PLACE[S.at][2]; if (S.at === CASE.culprit) return truth(); stay();
}
async function truth() { lock(true); who = PLACE[CASE.culprit][2]; mood = 'worry'; near = true; await speak(CASE.truth); near = false; who = 'xin'; await quiz(CASE.q2); await speak(CASE.write); S.f.truth = 1; S.step = 'play'; save(); await cut(() => { S.at = bg = 'post'; who = 'xin'; $('#bub').hidden = true; }); return writeLetter(); }
async function writeLetter() {
  lock(true); const R = CASE.reply, done = []; for (const s of R.s) { await fill(s, `<p class="sm c">Viết thư cho ${NAME[R.who][1]} (${done.length + 1}/${R.s.length})</p>`); done.push(s); }
  await paper([[R.to], ...R.s.map(([a, b]) => [a.replace(/[{}]/g, ''), b]), ['', ''], [R.from]], 'Dán tem, gửi đi'); yay(); await speak(CASE.night); S.day = CASE.day + 1; S.min = -170; S.step = 'morning'; save(); $('#bub').hidden = true; night = true; await wait(1100); await cut(() => { night = false; }); morning();
}
async function morning() { bg = S.at = 'post'; who = 'xin'; lock(true); await speak(CASE.recall.hi); for (const s of CASE.recall.s) await fill(s); await speak(CASE.recall.end); const Y = CASE.party; await cut(() => { Y.cast.forEach(([k]) => moods[k] = 'happy'); bg = Y.bg; who = Y.s[0][0]; mood = Y.s[0][3]; $('#bub').hidden = true; if (Y.min) { S.min = Y.min; hud(); } }); await speak(Y.s); S.fin[S.c] = S.fin[S.c] || { end: Date.now(), mail: 0 }; S.step = 'done'; save(); epilogue(true); }
/* tờ thư: chạm từ để xem nghĩa */
function paper(ls, btn, vi = true) { return new Promise(r => { $('#pan').className = 'full'; $('#pan').innerHTML = `<div class="paper px">${ls.map(([a, b]) => a ? `<p class="zh">${words(a)}</p>${b ? `<p class="vi" hidden>${esc(b)}</p>` : ''}` : '<p class="zh">　</p>').join('')}</div><div class="row"><button class="btn" id="ph">Nghe</button>${vi ? '<button class="btn" id="pt">Dịch</button>' : ''}</div><button class="btn go" id="pn">${btn}</button>`; $('#ph').onclick = () => say(ls.map(l => l[0]).join(''), 'yuan', .8); if (vi) $('#pt').onclick = () => $$('#pan .vi').forEach(v => v.hidden = !v.hidden); $('#pn').onclick = () => { const n = $('#pan .new'); if (n) return collect(n.dataset.w); tick(); $('#pan').innerHTML = ''; r(); }; }); }
/* nhặt từ ngay trên tờ thư */
function collect(w) { const t = WORD[w]; S.w[w] = S.w[w] || { n: 0, bad: 0 }; save(); yay(); say(w); $$(`.new[data-w="${w}"]`).forEach(e => e.classList.remove('new')); toast(`Nhặt được từ mới<br><span class="big">${w}</span><br><span class="py">${t.py.replace(/ /g, '')}</span><br>${esc(t.vi)}`, 2400); }
document.addEventListener('click', e => { const w = e.target.closest('.paper .new'); if (w) { e.stopImmediatePropagation(); collect(w.dataset.w); } }, true);

/* ---------- hộp thư: thư ôn theo ngày thật ---------- */
async function mail() {
  mode = 'mail'; if (S.f.truth && S.step === 'play') return writeLetter(); if (due()) return review(); if (S.step !== 'done') { hud(); await paper([[NAME[CASE.letterFrom][0] + '的信'], ...CASE.letter.map(l => [l[1], l[2]])], 'Cất thư'); return stay(); }
  epilogue();
}
async function review() {
  const n = due(), M = CASES[n].mails[S.fin[n].mail]; lock(true); near = false; bg = 'post'; who = M.who; mood = 'happy'; $('#bub').hidden = true; const s0 = S.w, bad = new Set(); for (const [i, s] of M.s.entries()) { const ws = [...s[0].matchAll(/{(.+?)}/g)].map(m => m[1]), was = ws.map(w => s0[w] ? s0[w].bad : 0); await fill(s, `<p class="sm c">Thư của ${NAME[M.who][1]} bị ướt, mất vài chữ (${i + 1}/${M.s.length})</p>`); ws.forEach((w, j) => { if ((S.w[w] ? S.w[w].bad : 0) > was[j]) bad.add(s); }); }
  for (const s of bad) await fill(s, '<p class="sm c">Làm lại câu lúc nãy còn quên</p>'); S.fin[n].mail++; save(); await paper([[NAME[M.who][0] + '的信'], ...M.s.map(([a, b]) => [a.replace(/[{}]/g, ''), b])], 'Cất thư'); if (S.step !== 'done') return arrive(S.at); epilogue();
}
function epilogue(first) {
  busy = false; mode = 'mail'; bg = 'post'; S.at = 'post'; who = 'xin'; near = false; mood = moods.xin = 'happy'; prop = ''; hud(); $('#strip').innerHTML = ''; const n = nextMail(), d = due(), nx = Object.keys(CASES).map(Number).find(k => !S.fin[k]), ok = Object.values(S.w).filter(r => r.n >= 3).length; if (d) bubble(['xin', '有你的信！', 'Có thư của cậu này!', 'happy'], ''); else bubble(['xin', n ? '信还没来。明天见！' : '你都记得，太好了！', n ? 'Thư chưa tới. Mai gặp nhé!' : 'Cậu nhớ hết rồi, giỏi quá!', 'happy'], '');
  $('#pan').className = ''; $('#pan').innerHTML = `<p class="big c">${first ? '案子结束！' : CASE.title}</p><p class="c">${first ? `Xong vụ ${S.c}: ${CASE.vi}. ` : ''}Đã nhặt ${Object.keys(S.w).length} từ, ${ok} từ nhớ vững.</p><p class="sm c">${d ? 'Thư ôn đã tới, chỉ mất khoảng hai phút.' : n ? `Thư ôn kế tiếp tới sau ${Math.max(1, Math.ceil((n[1] - Date.now()) / 36e5))} giờ. Lúc đó thử xem còn nhớ bao nhiêu.` : 'Bạn đã làm hết thư ôn.'}</p>${d ? '<button class="btn go" id="rv">Mở thư</button>' : ''}${nx ? `<button class="btn ${d ? '' : 'go'}" id="nc">Vụ ${nx}: ${CASES[nx].vi}</button>` : ''}<div class="row"><button class="btn" id="bk">Sổ từ</button><button class="btn" id="hm">Màn đầu</button></div>`; $('#rv') && ($('#rv').onclick = () => { $('#pan').innerHTML = ''; review(); }); $('#nc') && ($('#nc').onclick = () => { $('#pan').innerHTML = ''; openCase(nx); begin(); }); $('#bk').onclick = bag; $('#hm').onclick = () => { $('#pan').innerHTML = ''; home(); };
}
function settings() {
  tick(); $('#pan').className = ''; $('#pan').innerHTML = `<button class="btn" id="a">Pinyin trên chữ: ${S.py ? 'bật' : 'tắt'}</button><button class="btn" id="b">Tiếng bíp: ${S.snd ? 'bật' : 'tắt'}</button><button class="btn" id="c">Về màn đầu</button><button class="btn" id="d">Chơi lại vụ này</button><button class="btn go" id="e">Đóng</button>`; let sure = 0;
  $('#a').onclick = () => { S.py = !S.py; save(); settings(); }; $('#b').onclick = () => { S.snd = !S.snd; save(); settings(); }; $('#c').onclick = () => { $('#pan').innerHTML = ''; home(); }; $('#d').onclick = e => { if (!sure++) return e.target.textContent = 'Bấm lần nữa để chơi lại (giữ sổ từ)'; Object.assign(S, part(S.c)); save(); $('#pan').innerHTML = ''; home(); }; $('#e').onclick = () => { $('#pan').innerHTML = ''; back(); };
}

/* ---------- màn đầu ---------- */
const logo = () => keep('logo', () => {
  const c = mk(200, 104), p = new Pix(200, 104); p.f('#7fd4ff', 'M150 26 C132 12 144 0 152 9 C160 0 172 12 150 26Z', { ol: null }).f('#ffb0cf', 'M172 34 C160 24 168 16 173 22 C178 16 186 24 172 34Z', { ol: null }).e('#ff5f93', 100, 56, 92, 40, { ol: '#d43f74' }).e('#ffe88a', 100, 56, 78, 31, { ol: null }).f('#ff9a3c', 'M44 84 L156 84 C162 84 162 101 156 101 L44 101 C38 101 38 84 44 84Z', { hi: ['#ffc27a', 0, 2] });
  const x = c.getContext('2d'); x.drawImage(p.end(), 0, 0);
  /* chữ to: phóng font 12px lên ba lần cho ra khối vuông */
  const big = (t, cx, cy, z, fg, ol, f) => { const a = mk(90, 16), g = a.getContext('2d', { willReadFrequently: true }); g.font = f || '12px Fusion'; g.textBaseline = 'top'; g.fillText(t, 1, 1); const w = Math.ceil(g.measureText(t).width) + 2, d = g.getImageData(0, 0, w, 16).data, at = (i, j) => i >= 0 && j >= 0 && i < w && j < 16 && d[(j * w + i) * 4 + 3] > 110, ox = Math.round(cx - w * z / 2), oy = Math.round(cy - 7 * z); for (const [col, pad] of [[ol, 2], ['#ffffff', ol === K ? 1 : 0], [fg, 0]]) { x.fillStyle = col; for (let j = 0; j < 16; j++) for (let i = 0; i < w; i++) if (at(i, j)) x.fillRect(ox + i * z - pad, oy + j * z - pad, z + pad * 2, z + pad * 2); } };
  big('慢慢来信', 100, 55, 3, '#3f8cf0', K); big('THU CHAM', 100, 93, 1, '#fffdf5', '#c2541c'); return c;
});
async function home() {
  busy = true; hud(false); looking = false; $('#hot').innerHTML = ''; $('#bub').hidden = true; bg = 'title'; who = ''; prop = ''; const on = S.step !== 'new'; $('#home').hidden = false; $('#home').style.display = '';
  const app = top === self && /\/thu\//.test(location.pathname), st = n => (n === S.c ? S : S.cs[n] || part(n)).step, d = due();
  $('#home').innerHTML = `<img id="logo" alt="慢慢来信, Thư Chậm" src="${imgOf(logo())}"><div class="c" style="width:100%">${d ? '<p class="px" style="background:var(--ye)">Có thư ôn mới tới!</p>' : ''}<button class="btn go zh" id="st">${on ? '继续 · Chơi tiếp' : '开始 · Bắt đầu'}</button><div class="css">${Object.keys(CASES).map(n => `<button class="btn cs ${+n === S.c ? 'on' : ''}" data-v="${n}">${S.fin[n] ? '✓ ' : ''}Vụ ${n}: ${CASES[n].vi}</button>`).join('')}</div>${app ? '<a class="btn" href="../index.html#/ngoai-ngu">← Về Ngoại ngữ</a>' : ''}</div>`; { const l = $('#home .css'), c = l.querySelector('.on'); if (l.scrollHeight > l.clientHeight + 2) l.insertAdjacentHTML('afterend', `<p class="sm">Vuốt danh sách để xem đủ ${Object.keys(CASES).length} vụ</p>`); if (c) l.scrollTop = c.offsetTop - l.offsetTop - l.clientHeight / 2 + c.offsetHeight / 2; } $('#st').onclick = () => { tick(); begin(); };
  $$('[data-v]').forEach(b => b.onclick = () => { tick(); if (+b.dataset.v !== S.c) openCase(+b.dataset.v); home(); });
}
async function begin() {
  await cut(() => { $('#home').innerHTML = ''; $('#home').style.display = 'none'; bg = bgOf(S.at); who = PLACE[S.at][2]; hud(); });
  if (S.step === 'done') return epilogue(); if (S.step === 'morning') return morning(); if (S.step === 'play') { if (S.f.truth) return writeLetter(); return stay(); }
  S.at = bg = 'post'; who = 'xin'; hud(); if (!S.tip0) { S.tip0 = 1; toast('Chạm vào chữ nào chưa biết để xem nghĩa', 3200); }
  await speak(CASE.intro); await paper([['邮局：'], ...CASE.letter.map(l => [l[1], l[2]]), [NAME[CASE.letterFrom][0]]], 'Đọc xong rồi'); await quiz(CASE.q1); await speak(CASE.go); S.step = 'play'; save(); arrive(CASE.first);
}
if ('speechSynthesis' in window) speechSynthesis.getVoices();
document.fonts.load('12px Fusion', '慢慢来信').then(() => { delete memo.logo; requestAnimationFrame(frame); home(); });
