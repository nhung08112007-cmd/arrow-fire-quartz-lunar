/* =====================================================================
   Khoá IELTS (IW) — Writing (sau này thêm Speaking dùng chung engine).
   Mỗi bài: 🎯 Mục tiêu → 📖 Bài giảng → 🔍 Bài mẫu mổ xẻ → ✏️ Bài tập → ✍️ Phòng viết → ✅ Tổng kết.
   Phòng viết: đồng hồ + đếm chữ + AI chấm 4 tiêu chí + vòng sửa–viết lại + sổ lỗi ôn giãn cách.
   Tiến độ: Store 'acad' (IW:<course>:<n>); sổ lỗi: IW:errors. Điểm AI chỉ là ước lượng.
   ===================================================================== */
const IW = {
  COURSES: { 'ielts-writing': { src: 'js/data/ielts-writing.js', name: 'IELTS_WRITING', ready: 10 } },
  _c: {},
  async load(id) { const m = this.COURSES[id]; if (!m) return null; if (this._c[id]) return this._c[id];
    const C = await Packs.loadBuiltin(m.src, m.name);
    C.lessons.forEach(L => { const X = C.extra?.[L.n]; if (!X || L._m) return; L._m = 1;
      Object.entries(X.lecEx || {}).forEach(([i, ex]) => { if (L.lec?.[i]) L.lec[i].ex = ex; });
      if (X.more) { L.sample = L.sample || { versions: [], notes: [] }; L.more = X.more; }
      if (X.drills) L.drills = [...(L.drills || []), ...X.drills];
      if (X.alt && L.task) L.task.alt = X.alt; });
    return (this._c[id] = C); },
  rec(id, n) { return Academy.rec(`IW:${id}:${n}`, { kind: 'iwlesson', course: id, lesson: +n, step: 0, ans: {}, n: {}, tries: [] }); },
  peek(id, n) { return Store.find('acad', `IW:${id}:${n}`); },
  save() { Academy.save(); },
  errs() { return Academy.rec('IW:errors', { kind: 'iwerr', items: [] }); },
  doneCount(id) { return Store.list('acad').filter(r => r.kind === 'iwlesson' && r.course === id && r.done).length; },
  nextReady(id) { const m = this.COURSES[id]; for (let n = 1; n <= m.ready; n++) if (!this.peek(id, n)?.done) return n; return 0; },
  inl(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>'); },
  norm(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); },
  words(t) { return (String(t || '').trim().match(/\S+/g) || []).length; },
  ready(L) { return !!(L.lec || L.task); },
  steps(L) {
    const s = [['goal', '🎯', 'Mục tiêu']];
    if (L.lec) s.push(['lec', '📖', 'Bài giảng']);
    if (L.sample) s.push(['sample', '🔍', 'Bài mẫu']);
    if (L.drills?.length) s.push(['drill', '✏️', 'Bài tập']);
    if (L.task) s.push(['room', '✍️', 'Phòng viết']);
    s.push(['sum', '✅', 'Tổng kết']); return s;
  },

  /* ---------- đề cương ---------- */
  async outline(view, id) {
    const m = this.COURSES[id]; if (!m) return Router.go('/ngoai-ngu');
    view.innerHTML = '<div class="page"><div class="empty">Đang mở khoá…</div></div>';
    const C = await this.load(id).catch(() => null); if (!C) { view.innerHTML = '<div class="page"><div class="empty">Không tải được khoá</div></div>'; return; }
    const done = this.doneCount(id), nx = this.nextReady(id);
    const er = this.errs().items, due = er.filter(e => (e.due || 0) <= Date.now()).length;
    const tries = Store.list('acad').filter(r => r.kind === 'iwlesson' && r.course === id).flatMap(r => (r.tries || []).filter(t => t.fb?.overall != null).map(t => ({ n: r.lesson, ts: t.ts, o: t.fb.overall, w: t.words }))).sort((a, b) => b.ts - a.ts).slice(0, 8);
    const parts = Object.keys(C.parts);
    view.innerHTML = `<div class="page acad tb">
      <div class="ac-crumb"><a href="#/ngoai-ngu">🌍 Ngoại ngữ</a> › ${esc(C.title)}</div>
      <header class="ac-chead" style="--cc:#ffd6e8"><div class="kicker">${esc(C.sub)}</div><h1>✍️ ${esc(C.title)}</h1><p class="muted">${esc(C.desc)}</p>
        <div class="row"><span class="tag ok">${done}/${C.lessons.length} bài · đã soạn ${m.ready}</span>${nx ? `<a class="btn pri" href="#/ngoai-ngu/ielts/${id}/${nx}">▶ Học tiếp: Bài ${nx}</a>` : '<span class="tag">🎉 Xong các bài đã soạn</span>'}
        <a class="btn" href="#/ngoai-ngu/ielts/${id}/so-loi">📕 Sổ lỗi (${er.length}${due ? ` · ⏰ ${due} đến hạn` : ''})</a></div></header>
      <details class="ac-intro"><summary>📌 Cách học khoá này</summary><div class="rich"><p>Vòng lặp: <b>viết → AI chấm → sửa → viết lại</b>. Làm lần lượt từng bài; bài 2 (chẩn đoán) làm sớm để có điểm xuất phát. Lỗi AI tìm ra tự vào <b>Sổ lỗi</b> để ôn 1 – 3 – 7 – 21 ngày. <b>Điểm AI chỉ là ước lượng</b>, thường nghiêm hơn người chấm; hãy nhìn xu hướng qua nhiều bài, đừng bám một con số.</p></div></details>
      ${tries.length ? `<section class="ac-part"><h2>📈 Nhật ký điểm</h2><div class="ac-table-wrap"><table class="ac-table"><tr><th>Ngày</th><th>Bài</th><th>Chữ</th><th>Điểm AI</th></tr>${tries.map(t => `<tr><td>${fmtDate(t.ts)}</td><td>Bài ${t.n}</td><td>${t.w}</td><td><b>${t.o}</b></td></tr>`).join('')}</table></div></section>` : ''}
      ${parts.map(P => `<section class="ac-part"><h2>${esc(C.parts[P])}</h2><div class="ac-lessons">${C.lessons.filter(l => l.part === P).map(l => {
        const r = this.peek(id, l.n), ok = this.ready(l);
        return `<a class="ac-lesson ${ok ? '' : 'soon'} ${r?.done ? 'done' : ''} ${r && !r.done ? 'go' : ''}" ${ok ? `href="#/ngoai-ngu/ielts/${id}/${l.n}"` : ''}><span class="ac-ln">${l.n}</span><div><b>${esc(l.title)}</b><small>${esc(l.sub || '')}</small></div><i>${r?.done ? '✓' : ok ? (r ? '…' : '') : 'sắp có'}</i></a>`;
      }).join('')}</div></section>`).join('')}
    </div>`;
  },

  /* ---------- trang bài ---------- */
  async lessonPage(view, id, n, step) {
    const m = this.COURSES[id]; if (!m) return Router.go('/ngoai-ngu');
    const C = await this.load(id).catch(() => null); if (!C) return Router.go('/ngoai-ngu');
    const L = C.lessons.find(x => x.n === +n); if (!L || !this.ready(L)) return Router.go(`/ngoai-ngu/ielts/${id}`);
    const r = this.rec(id, n); r.ans = r.ans || {}; r.n = r.n || {}; r.tries = r.tries || [];
    const steps = this.steps(L), LAST = steps.length - 1;
    if (step != null) r.step = step;
    const S = Math.min(r.step || 0, LAST), key = steps[S][0], nextL = C.lessons.find(x => x.n === L.n + 1 && this.ready(x));
    view.innerHTML = `<div class="page acad ac-lp tb gc iw">
      <div class="ac-crumb"><a href="#/ngoai-ngu">🌍 Ngoại ngữ</a> › <a href="#/ngoai-ngu/ielts/${id}">${esc(C.title)}</a> › Bài ${L.n}</div>
      <header class="ac-lhead"><div class="kicker">${esc(C.parts[L.part])}</div><h1>${esc(L.title)}</h1><p class="muted">${esc(L.sub || '')}</p>
        <div class="row" style="margin-top:8px"><button class="btn sm" id="iwReset">🔄 Học lại bài này</button></div></header>
      <nav class="ac-steps">${steps.map((s, i) => `<button data-s="${i}" class="${i === S ? 'on' : ''} ${(r.seen || []).includes(i) ? 'seen' : ''}"><span>${s[1]}</span><small>${s[2]}</small></button>`).join('')}</nav>
      <section class="ac-body" id="acBody"></section>
      <div class="ac-foot">${S > 0 ? '<button class="btn" id="acPrev">← Trước</button>' : ''}<span class="grow"></span>
        ${S < LAST ? `<button class="btn pri" id="acNext">Tiếp: ${steps[S + 1][2]} →</button>` : r.done ? `<span class="tag ok">✓ Đã xong ${fmtDate(r.done)}</span>${nextL ? `<a class="btn pri" href="#/ngoai-ngu/ielts/${id}/${nextL.n}">Bài ${nextL.n} →</a>` : ''}` : '<button class="btn pri" id="acDone">✓ Hoàn thành bài</button>'}</div></div>`;
    r.seen = [...new Set([...(r.seen || []), S])]; this.save();
    const go = i => { this.lessonPage(view, id, n, i); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    $$('.ac-steps button', view).forEach(b => b.onclick = () => go(+b.dataset.s));
    $('#acPrev') && ($('#acPrev').onclick = () => go(S - 1));
    $('#acNext') && ($('#acNext').onclick = () => go(S + 1));
    $('#acDone') && ($('#acDone').onclick = () => { r.done = Date.now(); this.save(); Activity.add('lang'); toast(`🎉 Xong Bài ${L.n}!`, 'ok'); Sfx.jingle && Sfx.jingle(); go(LAST); });
    $('#iwReset', view).onclick = async () => {
      if (!await confirmBox(`Học lại Bài ${L.n} từ đầu? Đáp án, bài viết và nhận xét của bài này sẽ bị xoá (Sổ lỗi giữ nguyên).`)) return;
      Object.keys(r).forEach(k => { if (!['id', 'kind', 'course', 'lesson'].includes(k)) r[k] = undefined; });
      Object.assign(r, { step: 0, ans: {}, n: {}, seen: [], tries: [] }); this.save(); go(0);
    };
    this['step_' + key]($('#acBody', view), id, L, r, C);
  },

  step_goal(body, id, L) {
    body.innerHTML = `<div class="ac-card"><h2>🎯 Sau bài này bạn sẽ…</h2><ul>${(L.goal || []).map(g => `<li>${this.inl(g)}</li>`).join('')}</ul>${L.task ? `<p class="muted">⏱ Phòng viết: ${esc(this.kindName(L.task.kind))}, ${L.task.min} phút${L.task.words ? `, ≥ ${L.task.words} chữ` : ''}.</p>` : ''}</div>`;
  },
  kindName(k) { return { t2: 'viết trọn bài Task 2', t2part: 'viết một phần bài Task 2', t1: 'viết trọn bài Task 1', free: 'bài viết ngắn theo yêu cầu' }[k] || 'bài viết'; },
  step_lec(body, id, L) {
    body.innerHTML = L.lec.map(s => `<article class="ac-card gc-pt"><h2>${esc(s.h)}</h2><div class="rich">${s.p.map(x => `<p>${this.inl(x)}</p>`).join('')}</div>${s.ex?.length ? `<div class="iw-ex"><b>📚 Ví dụ</b>${s.ex.map(e => `<div class="iw-exr"><span class="tag">${esc(e.m)}</span> <span>${this.inl(e.s)}${e.n ? `<br><small class="muted">${this.inl(e.n)}</small>` : ''}</span></div>`).join('')}</div>` : ''}</article>`).join('');
  },
  step_sample(body, id, L) {
    const S = L.sample;
    body.innerHTML = `${S.prompt ? `<div class="ac-card"><b>Đề:</b> <i>${esc(S.prompt)}</i></div>` : ''}${S.versions.map(v => `<article class="ac-card"><h3>${esc(v.label)} ${v.band ? `<span class="tag">${esc(v.band)}</span>` : ''}</h3>${v.text.map(t => `<p class="gc-md2">${this.inl(t)}</p>`).join('')}</article>`).join('')}
      ${(L.more || []).length ? `<details class="ac-card" open><summary><b>📚 Thêm ví dụ (${L.more.length})</b></summary>${L.more.map(v => `<div class="iw-more"><h4>${esc(v.label)}</h4>${v.text.map(t => `<p class="gc-md2">${this.inl(t)}</p>`).join('')}${v.note ? `<p class="muted">💬 ${this.inl(v.note)}</p>` : ''}</div>`).join('')}</details>` : ''}
      ${S.notes?.length ? `<article class="ac-card"><h3>🔎 Mổ xẻ</h3><ul>${S.notes.map(n => `<li><mark class="gc-hl">${esc(n.q)}</mark><br>${this.inl(n.n)}</li>`).join('')}</ul></article>` : ''}`;
  },

  /* ✏️ bài tập: mcq chấm tự động; rew (viết lại) tự đối chiếu mẫu */
  step_drill(body, id, L, r) {
    const D = L.drills;
    body.innerHTML = D.map((d, i) => d.t === 'mcq'
      ? `<div class="ac-card gc-q" data-i="${i}"><div class="tb-q">${i + 1}. ${this.inl(d.q)}</div><div class="gc-opts">${d.o.map((o, j) => `<button class="btn sm" data-j="${j}">${esc(o)}</button>`).join('')}</div><div class="gc-fb"></div></div>`
      : `<div class="ac-card gc-q" data-i="${i}"><div class="tb-q">${i + 1}. Viết lại cho tốt hơn: <i>${esc(d.bad)}</i></div><textarea class="gc-ta" rows="2" placeholder="Bản viết lại của bạn…">${esc(r.n['rw' + i] || '')}</textarea><div class="row"><button class="btn sm" data-md>Xem bản tham khảo</button></div><div class="gc-fb"></div></div>`).join('') + '<div class="ac-card" id="iwDs"></div>';
    const upd = () => { const mc = D.map((d, i) => d.t === 'mcq' ? i : -1).filter(i => i >= 0), ok = mc.filter(i => r.ans['d' + i] === D[i].a).length, tot = mc.filter(i => r.ans['d' + i] != null).length; $('#iwDs', body).innerHTML = `<b>Trắc nghiệm:</b> ${ok}/${tot} đúng (${mc.length} câu).`; };
    $$('.gc-q', body).forEach(q => {
      const i = +q.dataset.i, d = D[i], fb = $('.gc-fb', q);
      if (d.t === 'mcq') {
        const show = j => { $$('[data-j]', q).forEach(b => { b.disabled = true; if (+b.dataset.j === d.a) b.classList.add('pri'); else if (+b.dataset.j === j) b.classList.add('wrong'); }); fb.innerHTML = `<div class="ac-fb ${j === d.a ? '' : 'bad'}">${j === d.a ? '✅ Đúng!' : '❌ Chưa đúng.'} ${this.inl(d.why)}</div>`; };
        if (r.ans['d' + i] != null) show(r.ans['d' + i]);
        $$('[data-j]', q).forEach(b => b.onclick = () => { if (r.ans['d' + i] != null) return; r.ans['d' + i] = +b.dataset.j; this.save(); show(+b.dataset.j); upd(); });
      } else {
        const ta = $('.gc-ta', q); ta.oninput = () => { r.n['rw' + i] = ta.value; this.save(); };
        $('[data-md]', q).onclick = () => { fb.innerHTML = `<div class="ac-fb"><b>Tham khảo:</b> ${esc(d.ans[0])}<br><span class="muted">${this.inl(d.why)}</span></div>`; };
      }
    });
    upd();
  },

  /* ✍️ Phòng viết */
  step_room(body, id, L, r, C) {
    const T = L.task, tries = r.tries, last = tries[tries.length - 1];
    body.innerHTML = `<div class="ac-card"><h2>✍️ Phòng viết — ${esc(this.kindName(T.kind))}</h2>
        <div class="iw-prompt" id="iwPr"></div>${T.alt?.length ? '<button class="btn sm" id="iwAlt">🔀 Đề khác</button>' : ''}
        ${T.tips?.length ? `<ul class="muted">${T.tips.map(t => `<li>${this.inl(t)}</li>`).join('')}</ul>` : ''}
        <div class="iw-bar"><span class="iw-clock" id="iwClk">${String(T.min).padStart(2, '0')}:00</span><button class="btn sm" id="iwGo">▶ Bấm giờ</button><button class="btn sm" id="iwRs">⟲</button><span class="iw-wc" id="iwWc">0${T.words ? '/' + T.words : ''} chữ</span></div>
        <textarea id="iwTa" class="gc-ta iw-ta" rows="14" placeholder="Viết bài bằng tiếng Anh tại đây… (đồng hồ chỉ nhắc, không khoá bài)">${esc(r.n.draft || '')}</textarea>
        <div class="row"><button class="btn pri" id="iwSend">📤 Nộp để AI chấm</button>${last ? '<button class="btn" id="iwRev">✏️ Sửa từ bài trước</button>' : ''}</div></div>
      <div id="iwOut"></div>`;
    const prompts = [T.prompt, ...(T.alt || [])]; let pi = r.n.alt || 0; if (pi >= prompts.length) pi = 0;
    const showP = () => { $('#iwPr', body).innerHTML = esc(prompts[pi]).replace(/\n/g, '<br>'); }; showP();
    $('#iwAlt') && ($('#iwAlt').onclick = () => { pi = (pi + 1) % prompts.length; r.n.alt = pi; this.save(); showP(); });
    const ta = $('#iwTa', body), wc = $('#iwWc', body), clk = $('#iwClk', body);
    const upW = () => { const w = this.words(ta.value); wc.textContent = `${w}${T.words ? '/' + T.words : ''} chữ`; wc.classList.toggle('ok', !T.words || w >= T.words); };
    ta.oninput = () => { r.n.draft = ta.value; this.save(); upW(); }; upW();
    let t0 = 0, run = false, el = r.n.el || 0, tmr = null;
    const tick = () => { if (!document.body.contains(clk)) { clearInterval(tmr); return; } const left = T.min * 60 - el, a = Math.abs(left); clk.textContent = (left < 0 ? '+' : '') + String(Math.floor(a / 60)).padStart(2, '0') + ':' + String(a % 60).padStart(2, '0'); clk.classList.toggle('over', left < 0); };
    $('#iwGo', body).onclick = e => { run = !run; e.target.textContent = run ? '⏸ Tạm dừng' : '▶ Tiếp tục'; clearInterval(tmr); if (run) tmr = setInterval(() => { el++; r.n.el = el; tick(); }, 1000); };
    $('#iwRs', body).onclick = () => { run = false; clearInterval(tmr); el = 0; r.n.el = 0; $('#iwGo', body).textContent = '▶ Bấm giờ'; tick(); };
    tick();
    const showFb = (t, i) => { const f = t.fb; if (!f) return ''; const sc = f.overall != null ? `<div class="ac-lv">Ước lượng: <b>${f.overall}</b> · TR ${f.tr ?? '–'} · CC ${f.cc ?? '–'} · LR ${f.lr ?? '–'} · GRA ${f.gra ?? '–'}</div>` : ''; return `<div class="ac-fb rich"><b>Lần ${i + 1}</b> · ${t.words} chữ · ${Math.round((t.secs || 0) / 60)} phút${sc}<p>${this.inl(f.summary || '')}</p>${f.strengths?.length ? `<b>👍 Làm tốt</b><ul>${f.strengths.map(s => `<li>${this.inl(s)}</li>`).join('')}</ul>` : ''}${f.fixes?.length ? `<b>🔧 Cần sửa</b><ul>${f.fixes.map(x => `<li>[${esc(x.type || '')}] ❌ <i>${esc(x.wrong)}</i> → ✅ <b>${esc(x.better)}</b><br><span class="muted">${this.inl(x.why || '')}</span></li>`).join('')}</ul>` : ''}${f.next?.length ? `<b>🎯 Việc làm tiếp</b><ul>${f.next.map(s => `<li>${this.inl(s)}</li>`).join('')}</ul>` : ''}</div>`; };
    const out = () => { $('#iwOut', body).innerHTML = tries.length ? `<div class="ac-card"><h3>📝 Các lần nộp (${tries.length})</h3>${tries.slice().reverse().map((t, k) => showFb(t, tries.length - 1 - k)).join('')}</div>` : ''; };
    out();
    $('#iwRev') && ($('#iwRev').onclick = () => { ta.value = last.text; r.n.draft = last.text; this.save(); upW(); toast('Đã nạp bài trước — sửa theo nhận xét rồi nộp lại', 'ok'); ta.focus(); });
    $('#iwSend', body).onclick = e => AI.withSpinner(e.target, async () => {
      const text = ta.value.trim(), w = this.words(text); if (w < 15) { toast('Viết thêm chút nữa rồi hãy nộp nhé', 'err'); return; }
      const fb = await this.grade(L, text, w, el, prompts[pi]);
      const t = { ts: Date.now(), text, words: w, secs: el, fb }; tries.push(t);
      const added = this.logErrors(fb, L.n); this.save(); out(); Activity.add('lang');
      toast(`Đã chấm${added ? ` · ${added} lỗi mới vào Sổ lỗi` : ''}`, 'ok');
    });
  },
  async grade(L, text, w, secs, promptText) {
    const T = L.task, full = T.kind === 't2' || T.kind === 't1', part = T.kind === 't2part';
    const system = `Bạn là giám khảo IELTS Writing kỳ cựu, chấm cho người Việt đang ở khoảng band 6.5 muốn lên 7.5. Chấm nghiêm, KHÔNG nâng điểm để lấy lòng; nhưng công bằng và cụ thể. Tiêu chí: Task Response/Achievement (trả lời đủ, lập trường nhất quán, ý được triển khai có ví dụ), Coherence & Cohesion (mạch, chia đoạn, tham chiếu — từ nối dùng cơ học thì trừ), Lexical Resource (độ chính xác, collocation, lặp từ, chính tả), Grammatical Range & Accuracy (đa dạng VÀ chính xác). Điểm từng tiêu chí bước 0.5. ${full ? 'Đây là bài hoàn chỉnh: cho cả điểm tổng (trung bình, làm tròn 0.5).' : 'Đây chỉ là bài viết một phần/ngắn: chỉ cho điểm tiêu chí liên quan, tiêu chí không đánh giá được thì để null, và đừng trừ điểm vì thiếu độ dài.'} ${full && T.words && w < T.words ? `Bài thiếu chữ (${w}/${T.words}): nêu rõ và trừ TR/TA.` : ''} Trả về JSON đúng dạng: {"tr":number|null,"cc":number|null,"lr":number|null,"gra":number|null,"overall":number|null,"summary":"2-3 câu tiếng Việt","strengths":["…"],"fixes":[{"wrong":"cụm/câu sai nguyên văn từ bài","better":"bản sửa","type":"TR|CC|LR|GRA","why":"giải thích ngắn bằng tiếng Việt"}],"next":["2-3 việc cụ thể để làm ở lần viết sau"]}. Tối đa 8 mục fixes, chọn lỗi quan trọng/lặp lại nhất; "wrong" phải trích đúng từ bài học viên.`;
    const prompt = `Đề/yêu cầu:\n${promptText || T.prompt}\n\nBài của học viên (${w} chữ, ${Math.round(secs / 60)} phút):\n${text}`;
    const o = await AI.json({ system, prompt, maxTokens: 2500 });
    return o;
  },
  logErrors(fb, n) {
    const E = this.errs(); let k = 0;
    (fb?.fixes || []).forEach(x => {
      if (!x.wrong || !x.better || E.items.some(e => this.norm(e.wrong) === this.norm(x.wrong))) return;
      E.items.push({ id: uid(), wrong: x.wrong, better: x.better, type: x.type || '', why: x.why || '', lesson: n, box: 0, due: Date.now() + 864e5, ts: Date.now() }); k++;
    });
    return k;
  },

  step_sum(body, id, L, r) {
    const D = L.drills || [], mc = D.map((d, i) => d.t === 'mcq' ? i : -1).filter(i => i >= 0), ok = mc.filter(i => r.ans['d' + i] === D[i].a).length;
    const best = (r.tries || []).filter(t => t.fb?.overall != null).map(t => t.fb.overall);
    const ck = L.check || [];
    body.innerHTML = `<div class="ac-card"><h2>✅ Tổng kết Bài ${L.n}</h2>
      ${mc.length ? `<p>Trắc nghiệm: <b>${ok}/${mc.length}</b>.</p>` : ''}
      ${r.tries?.length ? `<p>Phòng viết: ${r.tries.length} lần nộp${best.length ? ` · điểm AI các lần: <b>${best.join(' → ')}</b>` : ''}. ${r.tries.length < 2 ? 'Gợi ý: sửa theo nhận xét rồi nộp lại một lần nữa — viết lại mới là lúc điểm tăng.' : ''}</p>` : (L.task ? '<p class="muted">Bạn chưa nộp bài ở Phòng viết.</p>' : '')}
      ${ck.length ? `<h3>Tự kiểm tra</h3>${ck.map((c, i) => `<label class="iw-ck"><input type="checkbox" data-c="${i}" ${r.n['c' + i] ? 'checked' : ''}> ${this.inl(c)}</label>`).join('')}` : ''}
      <p class="muted">Bấm <b>✓ Hoàn thành bài</b> khi đã tick đủ. Lỗi của bạn đang ở <a href="#/ngoai-ngu/ielts/${id}/so-loi">📕 Sổ lỗi</a>.</p></div>`;
    $$('[data-c]', body).forEach(c => c.onchange = () => { r.n['c' + c.dataset.c] = c.checked ? 1 : 0; this.save(); });
  },

  /* ---------- sổ lỗi: ôn giãn cách 1–3–7–21–60 ngày ---------- */
  async errorBook(view, id) {
    const E = this.errs(), now = Date.now(), due = E.items.filter(e => (e.due || 0) <= now);
    const draw = () => {
      const cur = E.items.filter(e => (e.due || 0) <= Date.now())[0];
      view.innerHTML = `<div class="page acad tb gc"><div class="ac-crumb"><a href="#/ngoai-ngu">🌍 Ngoại ngữ</a> › <a href="#/ngoai-ngu/ielts/${id}">IELTS Writing</a> › Sổ lỗi</div>
        <header class="ac-lhead"><h1>📕 Sổ lỗi</h1><p class="muted">${E.items.length} lỗi · ${E.items.filter(e => (e.due || 0) <= Date.now()).length} đến hạn ôn</p></header>
        ${cur ? `<div class="ac-card"><div class="tb-ctx">[${esc(cur.type)}] từ Bài ${cur.lesson}</div><div class="tb-q">❌ ${esc(cur.wrong)}</div><p class="muted">Sửa lại trong đầu (hoặc viết ra giấy), rồi bấm xem.</p><button class="btn" id="ebShow">Xem bản đúng</button><div id="ebAns" hidden><div class="ac-fb">✅ <b>${esc(cur.better)}</b><br><span class="muted">${this.inl(cur.why)}</span></div><div class="row"><button class="btn" data-q="0">Quên</button><button class="btn pri" data-q="1">Nhớ</button></div></div></div>` : '<div class="ac-card"><p>🎉 Hết lỗi đến hạn hôm nay.</p></div>'}
        ${E.items.length ? `<details class="ac-card"><summary>Toàn bộ sổ (${E.items.length})</summary><ul>${E.items.map(e => `<li>❌ ${esc(e.wrong)} → ✅ <b>${esc(e.better)}</b> <span class="muted">[${esc(e.type)}]</span></li>`).join('')}</ul></details>` : ''}</div>`;
      if (cur) {
        $('#ebShow', view).onclick = () => { $('#ebAns', view).hidden = false; $('#ebShow', view).hidden = true; };
        $$('[data-q]', view).forEach(b => b.onclick = () => { const ok = b.dataset.q === '1', IV = [1, 3, 7, 21, 60]; cur.box = ok ? Math.min((cur.box || 0) + 1, 4) : 0; cur.due = Date.now() + IV[cur.box] * 864e5; this.save(); draw(); });
      }
    };
    draw();
  }
};
