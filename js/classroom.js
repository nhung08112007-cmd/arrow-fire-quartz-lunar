/* =========================================================
   LỚP HỌC NGƯỢC — trong bước "Tự giảng lại" của Học viện: người dùng đứng bảng, năm học trò tchi ngồi nghe.
   Không có AI: phản ứng tính từ chính bài giảng (khái niệm đã nhắc, độ dài câu, có ví dụ chưa). Có AI: hỏi theo nội dung thật.
   Lưu ở r.cls = { says: { <mã trò>: { t, ok, quiz? } }, ai, at }.
   ========================================================= */
const Classroom = {
  /* [mã, nhân vật, tên, tật, màu] */
  KIDS: [['why', 'tomato', 'Sao Thế', 'hỏi tại sao', '#ff7d7d'], ['mix', 'ghost', 'Hiểu Lộn', 'hay nhớ nhầm', '#b9a2ff'], ['nap', 'cloud', 'Buồn Ngủ', 'nghe dài là gục', '#7ec8ff'], ['pen', 'booky', 'Chép Bài', 'soi ý còn thiếu', '#8fd16a'], ['eg', 'star', 'Ví Dụ Đâu', 'đòi ví dụ', '#ffd23f']],
  scene(l, says, T) {
    const { K, st, p, c, e, at, many, box, hand, who, scene, flower, swag, flag, HUE } = TK, W = T ? 800 : 1600, H = T ? 1080 : 720, FL = T ? 470 : 400, words = l.title.split(/\s+/), lines = []; words.forEach(w => { const a = lines[lines.length - 1]; if (a && (a + ' ' + w).length <= (T ? 20 : 30)) lines[lines.length - 1] = a + ' ' + w; else lines.push(w); });
    const bx = T ? 190 : 400, bw = T ? 560 : 800, fs = Math.min(T ? 48 : 58, (bw - 80) / Math.max(...lines.map(x => x.length)) * 2.1);
    const win = (x, y) => box(x, y, 150, 170, '#bfe6ff', 8, 4) + p(`M${x + 75} ${y} V${y + 170} M${x} ${y + 85} H${x + 150}`, 'none', 3.4) + TK.puff(x + 42, y + 46, 24, 12, 7, '#ffffff', 2) + p(`M${x - 12} ${y + 170} H${x + 162} V${y + 184} H${x - 12}Z`, '#ffffff', 3);
    const front = (T ? '' : win(90, 90) + win(1360, 90)) + box(bx - 14, 50, bw + 28, T ? 288 : 268, '#d99a5c', 10, 4) + box(bx, 64, bw, T ? 260 : 240, '#3f7a68', 6, 3.4) + lines.slice(0, 3).map((t, i) => hand(bx + bw / 2, (T ? 200 : 190) + (i - (Math.min(3, lines.length) - 1) / 2) * fs * 1.12, fs, esc(t), '#fffaf0')).join('') + p(`M${bx + 30} ${T ? 324 : 304} h70 v-9 h-70z M${bx + 120} ${T ? 324 : 304} h34 v-9 h-34z`, '#fffaf0', 2.2) + swag(-10, 16, W / 2, 8, 30, T ? 6 : 10, (x, y, i) => flag(x, y, HUE[i % 9])) + swag(W / 2, 8, W + 10, 16, 30, T ? 6 : 10, (x, y, i) => flag(x, y, HUE[(i + 3) % 9])) +
      who('mascot', T ? 100 : 318, FL + (T ? 64 : 22), T ? 1.7 : 1.6, { mood: 'joy' }) + (T ? '' : at(1310, FL + 40, box(-60, -70, 120, 76, '#ffb46b', 6) + p('M-70 -70 H70 V-84 H-70Z', '#ffd9a0') + p('M-34 -84 V-104 H26 V-84Z', '#ff8fc8', 2.8) + p('M-26 -104 V-120 H34 V-104Z', '#7ec8ff', 2.8)));
    return scene({ w: W, h: H, sky: [[0, '#ffe9c4'], [1, '#ffe0b0']], back: `<rect y="${FL}" width="${W}" height="${H - FL}" fill="#f0bd84"/>${many(6, i => `<path d="M0 ${FL + i * i * 13} H${W}" stroke="${K}" stroke-width="1.8" opacity=".14"/>`)}<path d="M0 ${FL} H${W}" stroke="${K}" stroke-width="3.4"/>`, front, label: 'Lớp học: ' + l.title });
  },
  /* chỗ ngồi theo %: x, y chân bàn */
  SEAT: { W: [[12, 97], [31, 97], [50, 97], [69, 97], [88, 97]], T: [[20, 75], [50, 75], [80, 75], [32, 98], [68, 98]] },
  /* học trò nhìn thẳng ra người đọc, ngồi sau bàn */
  kid(k, s, T, i) {
    const { p, box } = TK, [x, y] = this.SEAT[T ? 'T' : 'W'][i], mood = !s ? 'joy' : s.ok ? (k[0] === 'eg' ? 'star' : 'joy') : { why: 'wow', mix: 'wow', nap: 'sleep', pen: 'sad', eg: 'wow' }[k[0]];
    return `<button type="button" class="cr-k ${s ? (s.ok ? 'ok' : 'ask') : ''}" data-k="${k[0]}" style="left:${x}%;top:${y}%" aria-label="${k[2]}, ${k[3]}"><svg viewBox="-20 -14 140 134" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"><g filter="url(#cz-m)">${TAMA[k[1]]({ mood, color: k[4], free: 1 })}${p('M-14 82 H114 V96 H-14Z', '#e9a864', 3) + p('M-6 96 V118 M106 96 V118', 'none', 5)}${box(38, 74, 26, 8, '#ffffff', 2, 2)}${s && !s.ok && k[0] !== 'nap' ? p('M92 60 L104 20 L112 24 L102 64Z', k[4], 2.6) : ''}</g>${s && !s.ok && k[0] === 'nap' ? TK.hand(98, 20, 28, 'zz') : ''}</svg><b>${k[2]}</b><small>${k[3]}</small></button>`;
  },
  /* phản ứng không cần AI */
  think(l, text) {
    const low = text.toLowerCase(), cs = l.concepts || [], sen = text.split(/[.!?…\n]+/).map(s => s.trim()).filter(Boolean), W = s => s.split(/\s+/).filter(Boolean).length, long = sen.map(s => [W(s), s]).sort((a, b) => b[0] - a[0])[0] || [0, ''];
    const key = k => k.term.replace(/\(.*?\)/g, '').split(/[\/·,–]/)[0].trim().toLowerCase(), said = cs.filter(k => key(k) && low.includes(key(k))), miss = cs.filter(k => !said.includes(k)), short = d => { d = String(d || '').split(/(?<=[.;])\s/)[0]; return d.length > 130 ? d.slice(0, 127).replace(/\s\S*$/, '') + '…' : d; }, seed = hashStr(text), S = {};
    const why = /(vì|bởi|do đó|nên|cho nên|lý do|nguyên nhân|nhờ)/i.test(text);
    S.why = why && W(text) >= 60 ? { ok: 1, t: 'À, có “vì” nên em hiểu rồi. Để em về hỏi mẹ thử coi mẹ biết không.' } : { t: l.socra?.length ? 'Em có câu này: ' + l.socra[seed % l.socra.length] : `Nhưng mà tại sao lại như vậy ạ? ${said[0] ? `Tại sao người ta phải cần tới “${said[0].term}”?` : ''}` };
    const a = said.length ? said[seed % said.length] : cs[seed % (cs.length || 1)], o = cs.filter(k => k !== a);
    if (a && o.length) { const wrong = seed % 3 !== 0, d = wrong ? o[(seed >> 3) % o.length] : a; S.mix = { t: `Vậy “${a.term}” nghĩa là: ${short(d.def)} Đúng không ạ?`, quiz: { a: wrong ? 0 : 1, term: a.term, def: a.def } }; } else S.mix = { ok: 1, t: 'Lần này em nhớ đúng hết. Chắc vậy.' };
    S.nap = W(text) < 25 ? { t: 'Giảng xong rồi hả? Em mới kịp nhắm một mắt.' } : long[0] > 32 ? { t: `Zzz… câu này dài ${long[0]} chữ: “${long[1].slice(0, 80)}…” Cắt đôi ra là em tỉnh.` } : W(text) > 420 ? { t: `Zzz… ${W(text)} chữ rồi đó. Kể lại trong nửa trang được không ạ?` } : { ok: 1, t: 'Em thức nguyên buổi! Lần đầu tiên trong đời.' };
    S.pen = !cs.length || miss.length <= Math.floor(cs.length / 3) ? { ok: 1, t: `Em chép đủ ${said.length ? said.length + ' ý chính' : 'bài'} rồi, vở đẹp lắm.` } : { t: `Vở em còn trống chỗ ${miss.slice(0, 3).map(k => `“${k.term}”`).join(', ')}. Cái đó là gì ạ?` };
    S.eg = /(ví dụ|chẳng hạn|thí dụ|giống như|tưởng tượng|như khi|như là|hãy hình dung)/i.test(text) ? { ok: 1, t: 'Ví dụ hay! Em thấy nó hiện ra trước mặt luôn.' } : { t: 'Có ví dụ nào không ạ? Chuyện ngoài chợ, chuyện trong nhà cũng được.' };
    return S;
  },
  async ask(l, text, old) {
    const o = await AI.json({ system: 'Bạn đóng vai năm học trò nhỏ dễ thương nghe người học giảng bài (kỹ thuật Feynman). Mỗi trò nói tiếng Việt, 1–2 câu ngắn, xưng em, không gọi người giảng bằng danh xưng nào có giới tính. Phản ứng phải bám sát điều người giảng thật sự viết; nếu bài giảng sai kiến thức thì trò phải lộ ra chỗ sai đó bằng câu hỏi. ok = true chỉ khi trò đó hết thắc mắc.', prompt: `Bài học: ${l.title}\nCâu hỏi lớn: ${l.q || ''}\nKhái niệm: ${(l.concepts || []).map(k => `${k.term}: ${k.def}`).join(' || ')}\n\nBài giảng:\n${text}\n${old ? `\nLần trước các trò đã nói: ${Object.entries(old).map(([k, v]) => k + ': ' + v.t).join(' | ')}\n` : ''}\nNăm trò: why = luôn hỏi "tại sao" vào chỗ lập luận yếu nhất; mix = hiểu lầm một khái niệm rồi nói lại sai, để người giảng sửa; nap = ngủ gục khi câu dài hoặc lan man, trích câu làm trò buồn ngủ; pen = chép bài, chỉ ra ý quan trọng còn thiếu; eg = đòi ví dụ cụ thể hoặc chê ví dụ chưa khớp.\nTrả về JSON: {"why":{"t":"…","ok":false},"mix":{"t":"…","ok":false},"nap":{"t":"…","ok":true},"pen":{"t":"…","ok":false},"eg":{"t":"…","ok":false}}` });
    const S = {}; this.KIDS.forEach(([k]) => { if (o?.[k]?.t) S[k] = { t: String(o[k].t), ok: o[k].ok === true ? 1 : 0 }; }); if (Object.keys(S).length < 5) throw new Error('thiếu câu trả lời'); return S;
  },
  /* gắn lớp học vào el; get() trả bài giảng, save() lưu r */
  mount(el, l, r, get, save) {
    const draw = sel => {
      const T = TK.tall(), S = r.cls?.says, ok = S ? this.KIDS.filter(k => S[k[0]]?.ok).length : 0, k = S && this.KIDS.find(x => x[0] === sel) || S && this.KIDS.find(x => !S[x[0]]?.ok) || this.KIDS[0], s = S?.[k[0]];
      el.innerHTML = `<div class="cr ${T ? 'tall' : ''}">${this.scene(l, S, T)}${this.KIDS.map((x, i) => this.kid(x, S?.[x[0]], T, i)).join('')}</div>
        <div class="cr-say">${s ? `<p><b>${k[2]}:</b> ${esc(s.t)}</p>${s.quiz && !s.done ? '<div class="row"><button type="button" class="btn" data-a="1">Đúng rồi</button><button type="button" class="btn" data-a="0">Không phải vậy</button></div>' : ''}<small>${ok === 5 ? 'Cả lớp hiểu bài. Tan trường!' : `${ok} trên 5 trò đã hiểu. Viết thêm vào bài giảng rồi giảng lại, hoặc bấm vào từng trò để nghe.`}</small>` : '<p>Cả lớp đang nhìn lên bảng. Viết bài giảng ở ô bên dưới rồi bấm “Giảng cho lớp nghe”.</p>'}</div>`;
      $$('.cr-k', el).forEach(b => b.onclick = () => S ? draw(b.dataset.k) : toast('Viết bài giảng trước đã nhé'));
      if (S && sel) $(`.cr-k[data-k="${sel}"]`, el)?.classList.add('on');
      $$('[data-a]', el).forEach(b => b.onclick = () => { const good = +b.dataset.a === s.quiz.a; s.done = 1; s.ok = good ? 1 : 0; s.t = good ? (s.quiz.a ? 'Trời, em nhớ đúng thiệt nè!' : `À, em lộn. “${s.quiz.term}” là: ${s.quiz.def}`) : `Em mở sách ra coi lại thì thấy ghi: “${s.quiz.term}” là ${s.quiz.def}`; save(); draw(k[0]); });
    };
    draw(); this.off && this.off(); const off = TK.onFlip(() => el.isConnected ? draw() : off()); this.off = off;
    return async btn => {
      const t = get().trim(); if (t.split(/\s+/).length < 8) return toast('Giảng dài hơn một chút, ít nhất một hai câu', 'err'); let S, ai = 0;
      if (typeof AI !== 'undefined' && AI.ready()) { const lb = btn.innerHTML; btn.disabled = true; btn.textContent = 'Cả lớp đang nghĩ…'; try { S = await this.ask(l, t, r.cls?.says); ai = 1; } catch (_) { toast('AI chưa trả lời được, lớp tự phản ứng vậy'); } btn.disabled = false; btn.innerHTML = lb; }
      r.cls = { says: S || this.think(l, t), ai, at: Date.now() }; save(); if (!el.isConnected) return; draw(); el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }
};
