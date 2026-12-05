/* =====================================================================
   Khoá ngữ pháp theo bài (GC) — trình bày như giáo trình HSK / Hán văn:
   danh sách bài + tiến độ + các bước trong bài + "tiếp: …".
   Dữ liệu lấy từ gói ngữ pháp dựng sẵn (Packs.builtin): mỗi unit = một bài.
   Các bước thiết kế riêng cho tự học ngữ pháp:
   🎯 Khởi động → 📖 Bài giảng → 🔍 Quan sát → ✏️ Luyện tập → ✍️ Tự viết → ✅ Tổng kết
   Tiến độ lưu ở Store 'acad' (id GC:<pack>:<n>). Hoàn thành bài → đẩy điểm ngữ pháp vào ôn giãn cách.
   ===================================================================== */
const GC = {
  _cache: {},
  meta(id) { return (Lang.SHELF_PACKS || []).find(x => x.pack === id); },
  async load(id) {
    if (this._cache[id]) return this._cache[id];
    const x = this.meta(id); if (!x) return null;
    return (this._cache[id] = await Packs.loadBuiltin(x.src, x.name));
  },
  rec(id, n) { return Academy.rec(`GC:${id}:${n}`, { kind: 'gclesson', pack: id, lesson: +n, step: 0, ans: {}, n: {} }); },
  peek(id, n) { return Store.find('acad', `GC:${id}:${n}`); },
  save() { Academy.save(); },
  doneCount(id) { return Store.list('acad').filter(r => r.kind === 'gclesson' && r.pack === id && r.done).length; },
  hash(s) { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; },
  /* trộn ổn định theo khoá, để tải lại trang không đổi thứ tự lựa chọn */
  mix(arr, key) { return arr.map((x, i) => [this.hash(key + '|' + x + '|' + i), x]).sort((a, b) => a[0] - b[0]).map(p => p[1]); },
  stage(s) { const m = s.match(/\s*[–—-]\s*/); return m ? s.slice(0, m.index) : s; },

  steps() { return [['warm', '🎯', 'Khởi động'], ['lec', '📖', 'Bài giảng'], ['obs', '🔍', 'Quan sát'], ['prac', '✏️', 'Luyện tập'], ['prod', '✍️', 'Tự viết'], ['sum', '✅', 'Tổng kết']]; },

  /* ---------- đề cương khoá ---------- */
  async outline(view, id) {
    const x = this.meta(id); if (!x) return Router.go('/ngoai-ngu');
    view.innerHTML = '<div class="page"><div class="empty">Đang mở khoá…</div></div>';
    const P = await this.load(id).catch(() => null);
    if (!P) { view.innerHTML = '<div class="page"><div class="empty">Không tải được khoá học</div></div>'; return; }
    const units = P.units, done = this.doneCount(id);
    const next = units.findIndex((_, i) => !this.peek(id, i + 1)?.done);
    const nPts = units.reduce((s, u) => s + u.grammar.length, 0);
    view.innerHTML = `<div class="page acad tb">
      <div class="ac-crumb"><a href="#/ngoai-ngu">🌍 Ngoại ngữ</a> › ${esc(P.title)}</div>
      <header class="ac-chead" style="--cc:#bfe3ff"><div class="kicker">${esc(x.sub || '')}</div><h1>${esc(x.flag)} ${esc(P.title)}</h1><p class="muted">${esc(P.desc || '')}</p>
        <div class="row"><span class="tag ok">${done}/${units.length} bài · ${nPts} chủ điểm</span>${next >= 0 ? `<a class="btn pri" href="#/ngoai-ngu/khoa/${esc(id)}/${next + 1}">▶ Học tiếp: Bài ${next + 1}</a>` : '<span class="tag">🎉 Đã học hết các bài hiện có</span>'}
        <button class="btn" id="gcSrs">🔁 Ôn giãn cách (thẻ đục lỗ)</button></div></header>
      <details class="ac-intro"><summary>📌 Cách học một bài</summary><div class="rich"><p>Mỗi bài đi theo 6 bước: <b>🎯 Khởi động</b> (thử sức trước khi học, đừng ngại sai) → <b>📖 Bài giảng</b> (công thức, giải thích, lỗi hay gặp) → <b>🔍 Quan sát</b> (đọc câu mẫu có dịch, soi chỗ cấu trúc xuất hiện) → <b>✏️ Luyện tập</b> (chọn đáp án, sửa lỗi) → <b>✍️ Tự viết</b> (dịch và tự đặt câu, AI chấm nếu bạn đã nhập khoá) → <b>✅ Tổng kết</b> (điểm, điểm yếu, đưa vào ôn giãn cách). Làm bài 25–40 phút; sai nhiều thì đọc lại Bài giảng rồi làm lại.</p></div></details>
      <section class="ac-part"><div class="ac-lessons">${units.map((u, i) => {
        const r = this.peek(id, i + 1);
        return `<a class="ac-lesson ${r?.done ? 'done' : ''} ${r && !r.done ? 'go' : ''}" href="#/ngoai-ngu/khoa/${esc(id)}/${i + 1}"><span class="ac-ln">${i + 1}</span><div><b>${esc(u.title.replace(/^Bài \d+\s*[·.:–-]\s*/, ''))}</b><small>${esc(u.sub || '')}</small><small class="muted">📐 ${u.grammar.map(g => esc(this.stage(g.title))).join(' · ')}</small></div><i>${r?.done ? '✓' : r ? '…' : ''}</i></a>`;
      }).join('')}</div></section>
    </div>`;
    $('#gcSrs', view).onclick = () => Lang.openPackCourse(id);
  },

  /* ---------- dựng câu hỏi từ ví dụ ---------- */
  cloze(e) { const at = e.s.indexOf(e.k); return { before: e.s.slice(0, at), after: e.s.slice(at + e.k.length), ans: e.k }; },
  qMcq(key, e) {
    const c = this.cloze(e), opts = this.mix([e.k, ...e.d], key);
    return `<div class="gc-q" data-key="${key}" data-ans="${esc(e.k)}"><div class="tb-q">${esc(c.before)}<span class="gc-gap">＿＿＿</span>${esc(c.after)}</div><div class="gc-opts">${opts.map(o => `<button class="btn sm" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="gc-fb"></div></div>`;
  },
  qFix(key, e) {   // câu bị cài lỗi: thay chỗ đúng bằng đáp án nhiễu; học viên gõ lại cho đúng
    const bad = e.s.replace(e.k, e.d[0]);
    return `<div class="gc-q fix" data-key="${key}" data-ans="${esc(e.k)}"><div class="tb-q">❌ ${esc(bad)}</div><div class="tb-ctx">Có một chỗ sai: “<b>${esc(e.d[0])}</b>”. Gõ lại từ/cụm đúng thay vào chỗ đó.</div><div class="row"><input class="gc-in" placeholder="từ/cụm đúng…" autocomplete="off" autocapitalize="off"><button class="btn sm pri" data-chk>Kiểm tra</button></div><div class="gc-fb"></div></div>`;
  },
  norm(s) { return String(s || '').trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' '); },

  /* ---------- trang bài ---------- */
  async lessonPage(view, id, n, step) {
    const x = this.meta(id); if (!x) return Router.go('/ngoai-ngu');
    const P = await this.load(id).catch(() => null); if (!P) return Router.go('/ngoai-ngu/khoa/' + id);
    const U = P.units[n - 1]; if (!U) return Router.go('/ngoai-ngu/khoa/' + id);
    const r = this.rec(id, n); r.ans = r.ans || {}; r.n = r.n || {};
    const steps = this.steps(), LAST = steps.length - 1;
    if (step != null) r.step = step;
    const S = Math.min(r.step || 0, LAST), key = steps[S][0];
    const nextU = P.units[n];
    view.innerHTML = `<div class="page acad ac-lp tb gc">
      <div class="ac-crumb"><a href="#/ngoai-ngu">🌍 Ngoại ngữ</a> › <a href="#/ngoai-ngu/khoa/${esc(id)}">${esc(P.title)}</a> › Bài ${n}</div>
      <header class="ac-lhead"><div class="kicker">Bài ${n}/${P.units.length}</div><h1>${esc(U.title.replace(/^Bài \d+\s*[·.:–-]\s*/, ''))}</h1><p class="muted">${esc(U.sub || '')}</p>
        <div class="row" style="margin-top:8px"><button class="btn sm" id="gcReset">🔄 Học lại bài này</button></div></header>
      <nav class="ac-steps">${steps.map((s, i) => `<button data-s="${i}" class="${i === S ? 'on' : ''} ${(r.seen || []).includes(i) ? 'seen' : ''}"><span>${s[1]}</span><small>${s[2]}</small></button>`).join('')}</nav>
      <section class="ac-body" id="acBody"></section>
      <div class="ac-foot">${S > 0 ? '<button class="btn" id="acPrev">← Trước</button>' : ''}<span class="grow"></span>
        ${S < LAST ? `<button class="btn pri" id="acNext">Tiếp: ${steps[S + 1][2]} →</button>` : r.done ? `<span class="tag ok">✓ Đã học xong ${fmtDate(r.done)}</span>${nextU ? `<a class="btn pri" href="#/ngoai-ngu/khoa/${esc(id)}/${n + 1}">Bài ${n + 1} →</a>` : ''}` : '<button class="btn pri" id="acDone">✓ Hoàn thành bài</button>'}</div></div>`;
    r.seen = [...new Set([...(r.seen || []), S])]; this.save();
    const go = i => { this.lessonPage(view, id, n, i); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    $$('.ac-steps button', view).forEach(b => b.onclick = () => go(+b.dataset.s));
    $('#acPrev') && ($('#acPrev').onclick = () => go(S - 1));
    $('#acNext') && ($('#acNext').onclick = () => go(S + 1));
    $('#acDone') && ($('#acDone').onclick = async () => {
      r.done = Date.now(); this.save(); Activity.add('lang');
      const k = await this.feedSrs(id, n, U, r).catch(() => 0);
      toast(`🎉 Xong Bài ${n}!${k ? ` Đã đưa ${k} chủ điểm vào ôn giãn cách` : ''}`, 'ok'); Sfx.jingle && Sfx.jingle(); go(LAST);
    });
    $('#gcReset', view).onclick = async () => {
      if (!await confirmBox(`Học lại Bài ${n} từ đầu? Đáp án và bài tự viết của bài này sẽ bị xoá (thẻ ôn giãn cách đã có không bị ảnh hưởng).`)) return;
      Object.keys(r).forEach(k => { if (!['id', 'kind', 'pack', 'lesson'].includes(k)) r[k] = undefined; });
      Object.assign(r, { step: 0, ans: {}, n: {}, seen: [] }); this.save(); go(0);
    };
    const body = $('#acBody', view);
    this['step_' + key](body, id, n, U, r);
  },

  /* chấm + lưu một câu trắc nghiệm / sửa lỗi; cb khi đã có kết quả */
  bindQs(body, r, ctx) {
    $$('.gc-q', body).forEach(q => {
      const k = q.dataset.key, ans = q.dataset.ans, fb = $('.gc-fb', q);
      const show = (v) => {
        const ok = this.norm(v) === this.norm(ans);
        q.classList.add(ok ? 'ok' : 'bad');
        $$('[data-o]', q).forEach(b => { b.disabled = true; if (this.norm(b.dataset.o) === this.norm(ans)) b.classList.add('pri'); else if (b.dataset.o === v) b.classList.add('wrong'); });
        const inp = $('.gc-in', q); if (inp) inp.disabled = true; const c = $('[data-chk]', q); if (c) c.hidden = true;
        const src = ctx.find(k); fb.innerHTML = `<div class="ac-fb ${ok ? '' : 'bad'}">${ok ? '✅ Đúng!' : `❌ Đáp án: <b>${esc(ans)}</b>`}${src ? `<br><span class="muted">${esc(src.s)} — ${esc(src.t)}</span>` : ''}${!ok && src?.tip ? `<br>💡 ${esc(src.tip)}` : ''}</div>`;
      };
      if (r.ans[k] != null) show(r.ans[k]);
      $$('[data-o]', q).forEach(b => b.onclick = () => { if (r.ans[k] != null) return; r.ans[k] = b.dataset.o; this.save(); show(r.ans[k]); });
      const chk = $('[data-chk]', q);
      if (chk) { const inp = $('.gc-in', q), go = () => { const v = inp.value.trim(); if (!v || r.ans[k] != null) return; r.ans[k] = v; this.save(); show(v); }; chk.onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); }; }
    });
  },
  score(r, U) {
    let ok = 0, tot = 0; const weak = [];
    U.grammar.forEach((g, gi) => {
      let gOk = 0, gTot = 0;
      [['w', 0], ['p', 1], ['f', 2]].forEach(([pre, ei]) => {
        const e = g.examples[ei]; if (!e) return; const k = `${pre}${gi}`;
        if (r.ans[k] == null) return; gTot++; tot++;
        if (this.norm(r.ans[k]) === this.norm(e.k)) { gOk++; ok++; }
      });
      if (gTot && gOk < gTot) weak.push(gi);
    });
    return { ok, tot, weak };
  },

  /* 🎯 Khởi động: mỗi chủ điểm 1 câu, chưa học mà đã thử */
  step_warm(body, id, n, U, r) {
    body.innerHTML = `<div class="ac-card"><h2>🎯 Khởi động — thử trước khi học</h2><p class="muted">${U.grammar.length} câu, mỗi chủ điểm một câu. Chưa học thì đoán cũng được — sai ở đây không bị tính điểm xấu; nó chỉ giúp bạn biết chỗ nào cần chú ý ở Bài giảng.</p></div>
      ${U.grammar.map((g, gi) => `<div class="ac-card"><div class="tb-ctx">📐 ${esc(this.stage(g.title))}</div>${this.qMcq('w' + gi, g.examples[0])}</div>`).join('')}`;
    this.bindQs(body, r, { find: k => { const g = U.grammar[+k.slice(1)]; return g && { s: g.examples[0].s, t: g.examples[0].t, tip: g.tip }; } });
  },

  /* 📖 Bài giảng: công thức + giải thích + mẹo */
  step_lec(body, id, n, U) {
    body.innerHTML = U.grammar.map((g, gi) => `<article class="ac-card gc-pt"><h2>${gi + 1}. ${esc(g.title)}</h2>
      <div class="gc-form">${esc(g.form)}</div>
      <div class="rich">${String(g.explain).split(/\n\n+/).map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="ac-fb">💡 <b>Mẹo / lỗi hay gặp:</b> ${esc(g.tip)}</div></article>`).join('');
  },

  /* 🔍 Quan sát: câu mẫu có dịch, chỗ cấu trúc in đậm; ẩn/hiện dịch */
  step_obs(body, id, n, U, r) {
    body.innerHTML = `<div class="ac-card"><p class="muted">Đọc từng câu, đoán nghĩa trước rồi mới bấm “Xem dịch”. Phần <b class="gc-hl">tô vàng</b> là chỗ cấu trúc của chủ điểm xuất hiện — thử nói to cả câu một lần.</p></div>
      ${U.grammar.map((g, gi) => `<section class="ac-card"><h3>${gi + 1}. ${esc(this.stage(g.title))}</h3><div class="gc-form sm">${esc(g.form)}</div>${g.examples.map((e, ei) => `<div class="gc-ex"><div class="tb-q">${esc(e.s.slice(0, e.s.indexOf(e.k)))}<mark class="gc-hl">${esc(e.k)}</mark>${esc(e.s.slice(e.s.indexOf(e.k) + e.k.length))} <button class="btn sm" data-say="${esc(e.s)}" title="Nghe">🔊</button></div><button class="btn sm" data-tr>Xem dịch</button><div class="gc-tr" hidden>${esc(e.t)}</div></div>`).join('')}</section>`).join('')}`;
    $$('[data-tr]', body).forEach(b => b.onclick = () => { const d = b.nextElementSibling; d.hidden = !d.hidden; b.textContent = d.hidden ? 'Xem dịch' : 'Ẩn dịch'; });
    $$('[data-say]', body).forEach(b => b.onclick = () => window.Speech && Speech.speak(b.dataset.say, 'en-GB'));
  },

  /* ✏️ Luyện tập: chọn đáp án (ví dụ 2) + sửa lỗi (ví dụ 3) */
  step_prac(body, id, n, U, r) {
    body.innerHTML = `<div class="ac-card"><p class="muted">Hai dạng bài cho mỗi chủ điểm: <b>chọn đáp án</b> điền chỗ trống và <b>sửa lỗi</b> trong câu sai. Sai thì đọc ngay lời giải ở dưới câu.</p></div>
      ${U.grammar.map((g, gi) => `<section class="ac-card"><h3>📐 ${esc(this.stage(g.title))}</h3>${g.examples[1] ? this.qMcq('p' + gi, g.examples[1]) : ''}${g.examples[2] ? this.qFix('f' + gi, g.examples[2]) : ''}</section>`).join('')}
      <div class="ac-card" id="gcScore"></div>`;
    const upd = () => { const sc = this.score(r, U); $('#gcScore', body).innerHTML = `<b>Điểm luyện tập (cả khởi động):</b> ${sc.ok}/${sc.tot}${sc.weak.length ? ` · cần xem lại: ${sc.weak.map(i => esc(this.stage(U.grammar[i].title))).join(', ')}` : sc.tot ? ' · 👏 Chưa sai chủ điểm nào' : ''}`; };
    this.bindQs(body, r, { find: k => { const g = U.grammar[+k.slice(1)], e = g && g.examples[k[0] === 'p' ? 1 : 2]; return e && { s: e.s, t: e.t, tip: g.tip }; } });
    body.addEventListener('click', () => setTimeout(upd, 0)); upd();
  },

  /* ✍️ Tự viết: dịch Việt→Anh + tự đặt câu, AI chấm (hoặc tự so đáp án mẫu) */
  step_prod(body, id, n, U, r) {
    const blk = (k, head, prompt, model) => `<div class="gc-wr" data-k="${k}"><div class="tb-q">${head}</div><textarea class="gc-ta" rows="2" placeholder="Viết bằng tiếng Anh…">${esc(r.n[k] || '')}</textarea><div class="row"><button class="btn sm pri" data-ai>🤖 AI chấm</button>${model ? '<button class="btn sm" data-md>Xem câu mẫu</button>' : ''}</div>${model ? `<div class="gc-md" hidden><b>Câu mẫu:</b> ${esc(model)}</div>` : ''}<div class="gc-ai">${r.n['AI' + k] ? `<div class="ac-fb rich">${Academy.md(r.n['AI' + k])}</div>` : ''}</div></div>`;
    body.innerHTML = `<div class="ac-card"><p class="muted">Phần này không tính điểm — mục đích là <b>tự tạo ra câu</b>. Viết xong bấm “AI chấm” (cần khoá AI trong Cài đặt) hoặc bấm “Xem câu mẫu” để so. Câu của bạn tự lưu.</p></div>
      ${U.grammar.map((g, gi) => { const e = g.examples[0]; return `<section class="ac-card"><h3>📐 ${esc(this.stage(g.title))}</h3>
        ${blk('T' + gi, `<b>Dịch sang tiếng Anh</b> (dùng đúng cấu trúc của chủ điểm): <i>${esc(e.t)}</i>`, '', e.s)}
        ${blk('M' + gi, `<b>Tự đặt một câu</b> về cuộc sống/học tập của bạn, dùng cấu trúc: <code>${esc(g.form.split('\n')[0])}</code>`, '', '')}</section>`; }).join('')}`;
    $$('.gc-wr', body).forEach(w => {
      const k = w.dataset.k, gi = +k.slice(1), g = U.grammar[gi], ta = $('.gc-ta', w), isT = k[0] === 'T';
      ta.oninput = () => { r.n[k] = ta.value; this.save(); };
      const md = $('[data-md]', w); if (md) md.onclick = () => { const d = $('.gc-md', w); d.hidden = !d.hidden; };
      $('[data-ai]', w).onclick = e => AI.withSpinner(e.target, async () => {
        const v = ta.value.trim(); if (!v) { toast('Viết câu trước đã nhé', 'err'); return; }
        const fb = await AI.ask({ system: 'Bạn là giáo viên ngữ pháp tiếng Anh dạy người Việt trình độ A2–B1 đang ôn lại ngữ pháp. Chấm câu của học viên bằng tiếng Việt, ngắn gọn: (1) đúng/sai về cấu trúc của chủ điểm được yêu cầu; (2) liệt kê lỗi ngữ pháp/từ vựng nếu có và giải thích ngắn vì sao; (3) đưa câu sửa lại tự nhiên. Nếu câu đã đúng thì khen ngắn và có thể gợi ý một cách diễn đạt hay hơn. Không dài dòng.', prompt: `Chủ điểm: ${g.title}\nCông thức: ${g.form}\n${isT ? 'Câu tiếng Việt cần dịch: ' + g.examples[0].t + '\n' : 'Học viên tự đặt câu.\n'}Câu của học viên: ${v}` });
        r.n['AI' + k] = fb; this.save(); $('.gc-ai', w).innerHTML = `<div class="ac-fb rich">${Academy.md(fb)}</div>`;
      });
    });
  },

  /* ✅ Tổng kết */
  step_sum(body, id, n, U, r) {
    const sc = this.score(r, U), pct = sc.tot ? Math.round(sc.ok / sc.tot * 100) : 0;
    body.innerHTML = `<div class="ac-card"><h2>✅ Tổng kết Bài ${n}</h2>
      <p>${sc.tot ? `Điểm: <b>${sc.ok}/${sc.tot}</b> (${pct}%).` : 'Bạn chưa làm bài luyện tập nào — quay lại bước 🎯 / ✏️ nhé.'} ${pct >= 80 ? '👏 Vững rồi, sang bài tiếp được.' : sc.tot ? '📚 Nên đọc lại Bài giảng ở các điểm bên dưới rồi làm lại trước khi sang bài.' : ''}</p>
      ${sc.weak.length ? `<h3>Cần xem lại</h3><ul>${sc.weak.map(i => `<li><b>${esc(U.grammar[i].title)}</b><br><span class="muted">${esc(U.grammar[i].form.split('\n')[0])}</span></li>`).join('')}</ul>` : ''}
      <h3>Bảng nhớ nhanh</h3><div class="ac-table-wrap"><table class="ac-table"><tr><th>Chủ điểm</th><th>Công thức</th></tr>${U.grammar.map(g => `<tr><td>${esc(this.stage(g.title))}</td><td>${esc(g.form.split('\n')[0])}</td></tr>`).join('')}</table></div>
      <p class="muted">Bấm <b>✓ Hoàn thành bài</b> để đẩy các chủ điểm vào <b>ôn giãn cách</b> (thẻ đục lỗ): chủ điểm làm đúng hết sẽ được xếp lịch xa hơn, chủ điểm còn sai sẽ quay lại sớm.</p></div>`;
  },

  /* hoàn thành bài → các chủ điểm vào lịch ôn (chỉ chủ điểm chưa từng học) */
  async feedSrs(id, n, U, r) {
    const { book } = await Lang.packBook(id); if (!book) return 0;
    const sc = this.score(r, U); let k = 0;
    const gs = Store.list('grammar').filter(g => g.bookId === book.id);
    U.grammar.forEach((g, gi) => {
      const it = gs.find(x => x.title === g.title); if (!it || it.srs?.seen) return;
      it.srs = it.srs || {}; SRS.grade(it.srs, sc.weak.includes(gi) ? 3 : 4); k++;
    });
    Store.save('grammar'); return k;
  }
};
