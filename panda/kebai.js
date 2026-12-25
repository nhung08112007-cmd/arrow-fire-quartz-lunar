/* Kệ bài: bài khoá và sách bài tập ở dạng chữ bấm được, không phải ảnh trang.
   l.kt = [{ n, at, atv, a: băng, w: băng từ mới, L: [{ s: người nói, z, v, t: [từ, đến] }], qs: [{ q, o, a, why }], oq: [{ q, a: câu mẫu, k: 'từ khoá/từ khoá' }] }]
   l.wb.sec = [{ k: kiểu, r, T: đề thi, h: phần, a: băng, bank: { A: 'chữ' | '@tranh' }, it: [{ n, s: [dòng, chỗ trống là （）], o, p: đoạn đọc, w: từ cho sẵn, im, a, tr, t: [từ, đến] }] }] */
const Ke = {
  pg: false, k: 0, s: -1, q: 0, ui: { vi: false, hide: false, role: '' }, au: null, run: 0,
  /* ---------- băng: phát đúng một đoạn trong băng gốc ---------- */
  stop() { this.run++; clearTimeout(this.tm); if (this.au) this.au.pause(); this.lit(); },
  lit(i = -1) { $$('.kl.on').forEach(x => x.classList.remove('on')); if (i >= 0) { const e = $(`.kl[data-i="${i}"]`); if (e) { e.classList.add('on'); const r = e.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 90) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); } } $$('[data-clip].on,[data-all].on').forEach(b => { b.classList.remove('on'); const s = $('.ic', b); if (s) s.outerHTML = ic('play'); }); },
  async clip(f, a, b) {
    const me = this.run, A = this.au ||= new Audio(); Sach.stop(); try { speechSynthesis.cancel(); } catch (_) { }
    const u = await Sach.aud(f); if (me !== this.run) return false; if (this.cur !== u) { A.src = u; this.cur = u; } A.playbackRate = Sach.slow ? .75 : 1;
    if (A.readyState < 1) await new Promise((ok, no) => { A.addEventListener('loadedmetadata', ok, { once: true }); A.addEventListener('error', () => no(new Error('audio')), { once: true }); A.load(); });
    if (me !== this.run) return false; A.currentTime = Math.max(0, a - .15); await A.play();
    return new Promise(ok => { const t = setInterval(() => { if (me !== this.run) { clearInterval(t); ok(false); } else if (A.ended || A.currentTime >= b + .25) { clearInterval(t); A.pause(); ok(true); } }, 40); });
  },
  async play(btn, f, a, b, quiet) { const on = btn?.classList.contains('on'); this.stop(); if (on) return; const me = this.run; if (btn) { btn.classList.add('on'); const s = $('.ic', btn); if (s) s.outerHTML = ic('pause'); } try { await this.clip(f, a, b); } catch (e) { if (!quiet) toast(e.name === 'NotAllowedError' ? 'Băng đã sẵn sàng, bạn bấm nghe lần nữa nhé.' : 'Không mở được đoạn băng này. Bạn kiểm tra mạng rồi thử lại.'); } if (me === this.run) this.lit(); },
  /* ---------- tranh trong gói ---------- */
  fill(root, l) { $$('img[data-k]', root).forEach(m => { const k = m.dataset.k; m.removeAttribute('data-k'); Sach.img(l, k).then(u => { m.src = u; }).catch(() => { m.alt = 'Không tải được tranh'; }); }); },
  im: (k, alt = '') => `<img data-k="${esc(k)}" alt="${esc(alt)}">`,
  has: l => !Ke.pg && Sach.i >= 0 && (l.isWb ? !!l.sec?.length : !!l.kt?.length),
  /* chuyển giữa dạng chữ và ảnh trang gốc */
  sw: l => (l.isWb ? l.sec?.length : l.kt?.length) && l.pages?.length ? `<button class="btn s kgoc" data-goc>${Ke.pg ? 'Về dạng tương tác' : 'Xem trang sách gốc'}</button>` : '',
  bindSw(root, again) { const b = $('[data-goc]', root); if (b) b.onclick = () => { this.pg = !this.pg; Sach.i = Math.max(0, Sach.i); this.stop(); Sach.stop(); again(); }; },
  spk(name) { const m = { 老师: 'cat' }, sp = ['rabbit', 'calico', 'ginger', 'grey', 'dog', 'panda']; let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 9973; return kd({ sp: m[name] && FUR[m[name]] ? m[name] : sp[h % sp.length], nobody: 1, arms: [], glasses: /老师|经理|医生/.test(name) ? '#6B5243' : undefined }, 1.12, 214); },

  /* ================= Bài khoá ================= */
  ktTabs(l) { return `<div class="tabs">${l.kt.map((t, i) => `<button class="tab${Sach.i >= 0 && i === this.k ? ' on' : ''}" data-kt="${i}" lang="zh-CN">${esc(t.n)}</button>`).join('')}${l.texts.length ? `<button class="tab${Sach.i < 0 ? ' on' : ''}" data-kt="-1">Đọc thêm</button>` : ''}</div>`; },
  ktTabsBind(root, again) { $$('[data-kt]', root).forEach(b => b.onclick = () => { const i = +b.dataset.kt; this.stop(); if (i < 0) Sach.i = -1; else { Sach.i = 0; this.k = i; } this.ui.role = ''; again(); }); },
  kt(root, l, again) {
    if (this.lid !== l.id) { this.lid = l.id; this.k = 0; this.ui.role = ''; } const t = l.kt[this.k] || l.kt[this.k = 0], u = this.ui, who = [...new Set(t.L.map(x => x.s).filter(Boolean))], side = n => who.indexOf(n) % 2 ? ' r' : '', clip = x => t.a && x.t;
    const line = (x, i) => `<div class="kl${x.s ? side(x.s) : ' n'}${u.role && u.role === x.s ? ' me' : ''}" data-i="${i}">${x.s ? `<div class="kw">${svg('0 0 160 160', this.spk(x.s))}<b lang="zh-CN">${esc(x.s)}</b></div>` : ''}<div class="kb"><div class="kz">${wordy(x.z)}</div>${x.v ? `<p class="tr"${u.vi ? '' : ' hidden'}>${esc(x.v)}</p>` : ''}</div>${clip(x) ? `<button class="say kp" data-clip="${i}" aria-label="Nghe câu này">${ic('play')}</button>` : sayB(x.z)}</div>`;
    const L = $('.rd-l', root); L.insertAdjacentHTML('beforeend', `${t.at ? `<p class="kat"><span lang="zh-CN">${esc(t.at)}</span>${t.atv ? `<small>${esc(t.atv)}</small>` : ''}</p>` : ''}<div class="kbar" role="group" aria-label="Công cụ đọc"><button class="btn s red" data-all>${ic('play')}Nghe cả bài</button><button class="btn s" data-u="vi" aria-pressed="${u.vi}">Dịch</button><button class="btn s" data-u="hide" aria-pressed="${u.hide}">Ẩn chữ</button><button class="btn s" data-slow2 aria-pressed="${!!Sach.slow}">${ic('slow')}Chậm</button>${t.w ? `<button class="btn s" data-new>${ic('play')}Từ mới</button>` : ''}</div>${who.length > 1 ? `<div class="kbar kr"><span>Đóng vai</span>${['', ...who].map(w => `<button class="btn s${u.role === w ? ' on' : ''}" data-role="${esc(w)}"${w ? ' lang="zh-CN"' : ''} aria-pressed="${u.role === w}">${w ? esc(w) : 'Không'}</button>`).join('')}</div>${u.role ? `<p class="sm">Câu của bạn đang che lại. Bấm "Nghe cả bài": tới lượt mình, băng dừng cho bạn nói rồi mới lật chữ.</p>` : ''}` : ''}<div class="kd${u.hide ? ' an' : ''}">${t.L.map(line).join('')}</div>${u.hide ? '<p class="sm">Chữ đang che. Bấm vào câu nào để mở câu đó.</p>' : ''}`);
    $$('.tr', L).forEach(p => p.hidden = !u.vi);
    $$('[data-clip]', L).forEach(b => b.onclick = async () => { const i = +b.dataset.clip, x = t.L[i], on = b.classList.contains('on'); if (!on) setTimeout(() => $(`.kl[data-i="${i}"]`)?.classList.add('on')); await this.play(b, t.a, x.t[0], x.t[1]); });
    $('[data-all]', L).onclick = async e => {
      const b = e.currentTarget, on = b.classList.contains('on'); this.stop(); if (on) return; const me = this.run; b.classList.add('on'); $('.ic', b).outerHTML = ic('pause'); $$('.kl.me.op', L).forEach(x => x.classList.remove('op'));
      try { for (let i = 0; i < t.L.length; i++) { const x = t.L[i]; $$('.kl.on', L).forEach(y => y.classList.remove('on')); $(`.kl[data-i="${i}"]`, L)?.classList.add('on'); this.see(i); if (u.role && x.s === u.role) { const d = x.t ? (x.t[1] - x.t[0]) * 1500 + 900 : 900 + han(x.z).length * 330; await new Promise(ok => { this.tm = setTimeout(ok, d); }); if (me !== this.run) return; $(`.kl[data-i="${i}"]`, L)?.classList.add('op'); } if (clip(x)) { if (!await this.clip(t.a, x.t[0], x.t[1])) return; } else { Say.go(x.z); await new Promise(ok => { this.tm = setTimeout(ok, 900 + han(x.z).length * 280); }); if (me !== this.run) return; } } } catch (_) { toast('Không mở được đoạn băng này. Bạn kiểm tra mạng rồi thử lại.'); } if (me === this.run) this.lit();
    };
    $$('[data-u]', L).forEach(b => b.onclick = () => { const k = b.dataset.u; u[k] = !u[k]; if (k === 'vi') { b.setAttribute('aria-pressed', u.vi); $$('.tr', L).forEach(p => p.hidden = !u.vi); } else again(); });
    $('[data-slow2]', L).onclick = e => { Sach.slow = !Sach.slow; e.currentTarget.setAttribute('aria-pressed', Sach.slow); if (this.au) this.au.playbackRate = Sach.slow ? .75 : 1; };
    const nw = $('[data-new]', L); if (nw) nw.onclick = () => this.play(nw, t.w, 0, 1e4); nw?.setAttribute('data-clip', 'w');
    $$('[data-role]', L).forEach(b => b.onclick = () => { u.role = b.dataset.role; this.stop(); again(); });
    $$('.kd.an .kl,.kl.me', L).forEach(x => x.addEventListener('click', e => { if (!x.classList.contains('op') && !e.target.closest('.kp,.say')) { e.stopPropagation(); e.preventDefault(); x.classList.add('op'); } }, true));
    const its = [...(t.qs || []).map(q => Q.pick(`<p class="qh"><small lang="zh-CN">${q.o[0] === '对' && q.o.length === 2 ? '判断</small>Câu này đúng hay sai so với bài?' : '选择</small>Đọc hoặc nghe rồi chọn câu đúng'}</p><p class="qz">${rb(q.q)}</p>`, q.o.map(o => rb(o)), q.a, q.why ? `<div class="ans">${rb(q.why)}</div>` : '', { rev: `${rb(q.q)}<br>${rb(q.o[q.a] || '')}` })), ...(t.oq || []).map(q => this.open(q))];
    const R = $('#rq'); if (its.length) runner(R, its, { key: `kt-${l.id}-${this.k}`, again, back: this.k + 1 < l.kt.length ? () => { this.k++; again(); scrollTo(0, 0); } : null }); else R.innerHTML = Sach.side(l);
    if (l.kt[this.k + 1]) { const o = new MutationObserver(() => { const b = $('#bk2', R); if (b && !b.dataset.x) { b.dataset.x = 1; b.textContent = `Sang ${l.kt[this.k + 1]?.n || 'bài sau'}`; } }); o.observe(R, { childList: true, subtree: true }); }
    if (t.a?.includes('#')) Sach.get(t.a.split('#')[0]).catch(() => { });
  },
  see(i) { const e = $(`.kl[data-i="${i}"]`); if (!e) return; const r = e.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 90) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); },
  /* câu hỏi mở: gõ câu trả lời, máy dò từ khoá; không chắc thì để người học tự đối chiếu câu mẫu */
  open: q => ({
    rev: `${rb(q.q)}<br>${rb(q.a)}`, draw(b, done) {
      b.innerHTML = `<p class="qh"><small lang="zh-CN">回答</small>Đọc bài rồi trả lời</p><p class="qz">${rb(q.q)}</p><form class="ty"><input class="inp zhin" lang="zh-CN" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu trả lời, hoặc nói thành tiếng" aria-label="Câu trả lời"><button class="btn red">Trả lời</button></form><div class="slf"></div>`; const inp = $('.zhin', b), z = $('.slf', b), num = s => han(s) + (String(s).match(/\d+/g) || []).join('');
      $('form', b).onsubmit = e => { e.preventDefault(); const u = inp.value.trim(), smp = `<div class="ans">${rb(q.a)}${sayB(q.a)}</div>`; inp.disabled = true; $('form button', b).remove(); const K = (q.k || '').split('/').filter(Boolean); if (u && (num(u) === num(q.a) || K.length && K.some(k => k.split('+').every(p => u.includes(p))))) return done(1, `<p>Câu mẫu:</p>${smp}`);
        z.innerHTML = `<p>${u ? 'So với câu mẫu:' : 'Câu mẫu:'}</p>${smp}<p class="sm">Ý của bạn có giống câu mẫu không?</p><div class="row"><button class="btn s" data-g="1">Giống ý</button><button class="btn s" data-g="0">Chưa giống</button></div>`; $$('[data-g]', z).forEach(g => g.onclick = () => { $('.row', z).remove(); done(+g.dataset.g, g.dataset.g === '1' ? '' : `<p>Đọc lại bài, tìm câu có ý này nhé.</p>`); }); };
    }
  }),

  /* ================= Sách bài tập ================= */
  G: { tab: ['Nghe, chọn tranh', '看图'], pics: ['Chọn tranh hợp với câu', '看图'], mcq: ['Nghe, chọn câu trả lời', '听力'], match: ['Ghép câu hỏi với câu đáp', '配对'], fill: ['Chọn từ điền vào chỗ trống', '选词填空'], mcqp: ['Đọc đoạn văn, trả lời câu hỏi', '阅读'], comp: ['Chọn bộ còn thiếu của chữ', '部件'], han: ['Viết chữ Hán vào chỗ trống', '写汉字'], sent: ['Nhìn tranh, viết câu với từ cho sẵn', '造句'], warm: ['Khởi động: điền từ mới', '热身'] },
  title(s) { return s.a && s.k === 'pics' ? 'Nghe, chọn tranh' : this.G[s.k][0]; },
  st: l => (S.wb ||= {})[l.id] ||= { a: {}, d: {} },
  opt: (s, x) => s.bank || x.o, exam: (l, s) => !!s.T && !Ke.st(l).d.T,
  ok: (s, x, u) => x.self ? han(u).length > 1 && (!x.key || u.includes(x.key)) : Ke.opt(s, x) ? u === x.a : x.a.split('|').some(a => nz(a) === nz(u)),
  /* câu đã làm: với câu chọn thì đáp án lưu phải nằm trong các lựa chọn */
  dn(l, s, x) { const u = this.st(l).a[x.n]; return !!u && (!this.opt(s, x) || u in this.opt(s, x)); },
  go(l, s) { this.s = s; const S1 = l.sec[s], i = S1.it.findIndex(x => !this.dn(l, S1, x)); this.q = i < 0 ? S1.it.length : i; },
  wb(root, l, again) {
    if (this.wid !== l.id + '|' + !!this.test) { this.wid = l.id + '|' + !!this.test; this.s = -1; } const T = !!this.test, V = l.sec.map((s, i) => i).filter(i => !!l.sec[i].T === T); if (!V.length) { this.test = !T; return this.wb(root, l, again); }
    if (!V.includes(this.s)) { const f = V.find(i => l.sec[i].it.some(x => !this.dn(l, l.sec[i], x))); this.go(l, f ?? V[0]); }
    const L = $('.rd-l', root), hasT = l.sec.some(s => s.T) && l.sec.some(s => !s.T); L.insertAdjacentHTML('beforeend', `${hasT ? `<div class="kbar kr">${[[0, 'Bài tập của bài'], [1, 'Đề thi thử']].map(([k, n]) => `<button class="btn s${!!k === T ? ' on' : ''}" data-tt="${k}" aria-pressed="${!!k === T}">${n}</button>`).join('')}</div>` : ''}<div class="ks" role="group" aria-label="Các phần bài tập"></div><div class="kq"></div>`);
    $$('[data-tt]', L).forEach(b => b.onclick = () => { this.test = b.dataset.tt === '1'; this.stop(); again(); }); this.V = V; this.steps(L, l, again); this.ask(L, l, again); const mp = l.sec[this.s].a; if (mp) Sach.get(mp.split('#')[0]).catch(() => { });
  },
  steps(L, l, again) { const e = $('.ks', L); e.innerHTML = this.V.map(i => { const s = l.sec[i], n = s.it.filter(x => this.dn(l, s, x)).length; return `<button class="kst${i === this.s ? ' on' : ''}${n === s.it.length ? ' ok' : ''}" data-s="${i}" aria-pressed="${i === this.s}"><b lang="zh-CN">${this.G[s.k][1]}</b><span>${n}/${s.it.length}</span></button>`; }).join(''); $$('[data-s]', e).forEach(b => b.onclick = () => { this.stop(); this.go(l, +b.dataset.s); this.steps(L, l, again); this.ask(L, l, again); }); const on = $('.kst.on', e); if (on) e.scrollLeft = on.offsetLeft - 60; },
  /* dòng đề: 男/女 thành bong bóng, （） thành ô trống nhận từ */
  stem(x, val, tip) {
    const bl = `<span class="kbl${val ? ' f' : ''}">${val ? rb(val) : tip && x.s ? `<i lang="zh-CN">${esc(this.hint(x))}</i>` : '　'}</span>`, w = s => s.split('（）').map(p => wordy(p)).join(bl);
    return (x.s || []).map(s => { const m = s.match(/^([男女AB])[：:](.*)$/); return m ? `<div class="kl${/[女B]/.test(m[1]) ? ' r' : ''}"><div class="kw"><b lang="zh-CN">${m[1]}</b></div><div class="kb"><div class="kz">${w(m[2])}</div></div></div>` : `<p class="qz">${w(s)}</p>`; }).join('');
  },
  hint(x) { const a = x.a.split('|')[0], full = x.s.join(''), i = full.indexOf('（）'); const p = pyOf(full.slice(0, i).replace(/[^\p{Script=Han}]/gu, '') + a, 1); return [...p].slice(-[...a].length).join(' '); },
  card: (l, v, z) => v?.[0] === '@' ? Ke.im(v.slice(1), `Tranh ${z}`) : `<div>${rb(v || '')}</div>`,
  ask(L, l, again, auto) {
    const s = l.sec[this.s], box = $('.kq', L), st = this.st(l), O = this.opt(s, s.it[0]), ex = this.exam(l, s); if (this.q >= s.it.length) return this.end(L, l, again);
    const x = s.it[this.q], o = this.opt(s, x), u = this.dn(l, s, x) ? st.a[x.n] : '', show = !!u && !ex, good = show && this.ok(s, x, u), pic = o && Object.values(o)[0]?.[0] === '@', big = o && !pic && Object.values(o).some(v => v.length > 6);
    const used = s.bank ? new Set(s.it.filter(y => y !== x && this.dn(l, s, y)).map(y => st.a[y.n])) : new Set(), it = s.it;
    box.innerHTML = `<div class="kh"><h3>${this.title(s)}</h3><div class="dots">${it.map((y, i) => { const v = this.dn(l, s, y); return `<button data-j="${i}" class="${i === this.q ? 'c ' : ''}${v ? (ex ? 'h' : this.ok(s, y, st.a[y.n]) ? 'y' : 'n') : ''}" aria-label="Câu ${esc(y.n.replace('T', ''))}">${esc(y.n.replace(/[T()]/g, ''))}</button>`; }).join('')}</div></div>
      ${x.t ? `<div class="kn"><button class="btn red" data-clip>${ic('play')}Nghe câu ${esc(x.n.replace('T', ''))}</button><button class="btn s" data-slow2 aria-pressed="${!!Sach.slow}">${ic('slow')}Chậm</button></div>` : ''}
      ${x.p ? `<div class="kdoc"><div class="kz">${wordy(x.p)}</div>${sayB(x.p)}</div>` : ''}${x.im ? `<div class="kim">${this.im(x.im, 'Tranh của đề')}</div>` : ''}${x.w ? `<p class="kgw">Dùng từ <b lang="zh-CN">${wordy(x.w)}</b></p>` : ''}
      <div class="kstem">${this.stem(x, s.k === 'fill' || s.k === 'warm' ? (u && o[u]) || '' : s.k === 'han' && show ? x.a.split('|')[0] : '', s.k === 'han')}</div>
      ${o ? `<div class="ko${pic ? ' pic' : big ? ' big' : ' small'}${s.k === 'comp' ? ' cmp' : ''}">${Object.entries(o).map(([k, v]) => `<button class="kc${u === k ? ' on' : ''}${show && k === x.a ? ' y' : show && u === k ? ' n' : ''}${!u && used.has(k) ? ' us' : ''}" data-o="${k}" aria-pressed="${u === k}"${show ? ' disabled' : ''}><span>${k}</span>${this.card(l, v, k)}</button>`).join('')}</div>` : `<form class="ty"><input class="inp zhin" lang="zh-CN" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${s.k === 'sent' ? 'Viết một câu' : 'Gõ chữ Hán'}" aria-label="Câu trả lời" value="${esc(u)}"${show ? ' disabled' : ''}>${show ? '' : `<button class="btn red">${ex ? 'Lưu' : 'Kiểm tra'}</button>`}</form>${s.k === 'han' && !show ? '<button class="btn s" data-tip>Chọn chữ thay vì gõ</button><div class="ktip"></div>' : ''}`}
      ${show ? `<div class="fb ${good ? 'y' : 'n'}" role="status"><div class="fb-i">${svg('0 0 160 160', kd(good ? { patch: 1, eyes: 'joy', mouth: 'open', arms: [[-48, -92], [48, -92]] } : { patch: 1, eyes: 'down', mouth: 'o' }))}</div><div><b>${good ? 'Đúng rồi!' : 'Chưa đúng'}</b>${this.why(s, x, o, good)}</div></div>` : ''}
      <div class="kfoot">${this.q ? `<button class="btn s" data-mv="-1">${ic('left')}Trước</button>` : ''}<span class="sp"></span>${show && !good ? '<button class="btn s" data-re>Làm lại câu này</button>' : ''}<button class="btn ${u ? 'red' : 's'}" data-mv="1">${this.q + 1 < it.length ? (u ? 'Câu tiếp' : 'Bỏ qua') : u ? 'Xong phần này' : 'Bỏ qua'}${ic('right')}</button></div>`;
    this.fill(box, l); const re = a => { this.steps(L, l, again); this.ask(L, l, again, a); }, set = v => { st.a[x.n] = v; this.stop(); save(); re(); $('.kfoot', box)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    $$('[data-o]', box).forEach(b => b.onclick = () => set(b.dataset.o)); $$('[data-j]', box).forEach(b => b.onclick = () => { this.stop(); this.q = +b.dataset.j; re(1); });
    $$('[data-mv]', box).forEach(b => b.onclick = () => { this.stop(); this.q += +b.dataset.mv; re(1); const t = box.getBoundingClientRect().top; if (t < 0) box.scrollIntoView(); });
    const r = $('[data-re]', box); if (r) r.onclick = () => { delete st.a[x.n]; save(); re(); }; const f = $('form', box); if (f) f.onsubmit = e => { e.preventDefault(); const v = $('input', f).value.trim(); if (!v) return toast('Bạn chưa viết gì.'); set(v); };
    const tp = $('[data-tip]', box); if (tp) tp.onclick = () => { const a = x.a.split('|')[0], pool = shuf([...new Set(l.words.flatMap(w => [...w.zh]))].filter(c => isHan(c) && !x.a.includes(c))), n = [...a].length, opts = shuf([a, ...[0, 1, 2].map(i => pool.slice(i * n, i * n + n).join('')).filter(Boolean)]); tp.remove(); $('.ktip', box).innerHTML = opts.map(c => `<button class="chip" lang="zh-CN">${esc(c)}</button>`).join(''); $$('.ktip button', box).forEach(b => b.onclick = () => set(b.textContent)); };
    const c = $('[data-clip]', box); if (c) { const go = q => { const t = x.t; this.play(c, s.a, t[0], t[1], q); }; c.onclick = () => go(); if (auto && !u) go(true); } const sl = $('[data-slow2]', box); if (sl) sl.onclick = () => { Sach.slow = !Sach.slow; sl.setAttribute('aria-pressed', Sach.slow); if (this.au) this.au.playbackRate = Sach.slow ? .75 : 1; };
  },
  why(s, x, o, good) {
    const v = o?.[x.a], a = good && (o || !x.self) ? '' : o ? (v?.[0] === '@' ? `<p>Đáp án: ${x.a}</p>` : `<p>Đáp án: ${x.a}. ${rb(v || '')}</p>`) : `<div class="ans">${x.self ? 'Câu mẫu: ' : ''}${rb(x.a.split('|')[0])}${sayB(x.a.split('|')[0])}</div>`, full = /^(fill|warm|han)$/.test(s.k) && x.s ? x.s.join('').replace('（）', o ? v : x.a.split('|')[0]).replace(/[男女][：:]/g, '') : '';
    return `${a}${full ? `<div class="ans">${rb(full)}${sayB(full)}</div>` : ''}${x.tr ? `<div class="ktr"><small>${s.a ? 'Lời băng' : 'Lời giải'}</small><div>${wordy(x.tr)}</div></div>` : ''}`;
  },
  end(L, l, again) {
    const box = $('.kq', L), s = l.sec[this.s], st = this.st(l), ex = this.exam(l, s), all = this.V.flatMap(i => l.sec[i].it.map(x => [l.sec[i], x])), left = all.filter(([a, x]) => !this.dn(l, a, x)).length, nx = this.V.find(i => i > this.s && l.sec[i].it.some(x => !this.dn(l, l.sec[i], x))) ?? this.V.find(i => l.sec[i].it.some(x => !this.dn(l, l.sec[i], x)));
    const go = i => { this.go(l, i); this.steps(L, l, again); this.ask(L, l, again, 1); }, score = A => A.filter(([a, x]) => this.dn(l, a, x) && this.ok(a, x, st.a[x.n])).length;
    if (ex) {
      box.innerHTML = `<div class="kend"><h3>${left ? `Còn ${left} câu chưa làm` : 'Bạn đã làm hết đề'}</h3><p>Đề thi chỉ chấm khi bạn nộp bài. Nộp rồi mới thấy đáp án và lời băng.</p><div class="row">${nx !== undefined ? '<button class="btn red" data-nx>Làm tiếp</button>' : ''}<button class="btn${left ? '' : ' red'}" data-nop>Nộp bài</button></div></div>`; const n = $('[data-nx]', box); if (n) n.onclick = () => go(nx);
      $('[data-nop]', box).onclick = async () => { if (left && !await ask(`Còn ${left} câu chưa làm. Nộp luôn chứ?`, 'Nộp bài')) return; st.d.T = 1; const k = score(all); Prize.done(`wb-${l.id}-T`, k / all.length, all.length); save(); this.steps(L, l, again); this.end(L, l, again); }; return;
    }
    const A = s.T ? all : s.it.map(x => [s, x]), k = score(A), miss = A.filter(([a, x]) => !this.dn(l, a, x) || !this.ok(a, x, st.a[x.n])), key = 's' + this.s, full = !s.it.some(x => !this.dn(l, s, x)); if (full && !s.T && !st.d[key]) { st.d[key] = 1; Prize.done(`wb-${l.id}-${key}`, k / A.length, A.length); save(); }
    box.innerHTML = `<div class="kend">${stamp(k / A.length, 'pop')}<div><h3>Đúng ${k}/${A.length} câu</h3>${miss.length ? `<p>Bấm vào câu sai để xem lại:</p><div class="dots">${miss.map(([a, x]) => `<button class="n" data-back="${l.sec.indexOf(a)}|${a.it.indexOf(x)}">${esc(x.n.replace(/[T()]/g, ''))}</button>`).join('')}</div>` : '<p>Trọn vẹn, giỏi quá!</p>'}<div class="row">${nx !== undefined && !s.T ? '<button class="btn red" data-nx>Phần tiếp theo</button>' : ''}<button class="btn" data-rs>${s.T ? 'Thi lại' : 'Làm lại phần này'}</button></div></div></div>`;
    $$('[data-back]', box).forEach(b => b.onclick = () => { const [i, j] = b.dataset.back.split('|'); this.s = +i; this.q = +j; this.steps(L, l, again); this.ask(L, l, again); }); const n = $('[data-nx]', box); if (n) n.onclick = () => go(nx);
    $('[data-rs]', box).onclick = () => { A.forEach(([, x]) => delete st.a[x.n]); if (s.T) delete st.d.T; else delete st.d[key]; save(); go(s.T ? this.V[0] : this.s); };
  },
};
addEventListener('hashchange', () => Ke.stop());
