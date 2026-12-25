/* Bộ đọc tài liệu: JSON / CSV / bảng (|, tab, Markdown) / văn bản thường → danh sách bài học chuẩn
   Bài: { id, level, no, zh, vi, words[], grammar[], texts[], ex[] } */
const Parser = (() => {
  const plain = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[*_#`:：()（）.]/g, ' ').replace(/\s+/g, ' ').trim();
  const F = {
    zh: 'han tu|chu han|hanzi|tu|tu vung|tu moi|word|words|chinese|zh|chu|汉字|生词|词语|词汇|单词|中文|tieng trung|tu tieng trung|tu ngu|w', py: 'pinyin|phien am|拼音|py|ipa|cach doc', hv: 'han viet|am han viet|hv|hanviet|am hv', pos: 'tu loai|loai tu|词性|pos|part of speech', vi: 'nghia|nghia viet|nghia tieng viet|nghia cua tu|meaning|vietnamese|tieng viet|vi|意思|definition|越南语|dich nghia|nghia vn',
    ex: 'vi du|example|examples|例句|cau vi du|ex|vd|dat cau|vi du 1', exVi: 'dich vi du|nghia vi du|dich cau|ban dich vi du|dich vd|exvi|example translation|nghia cau|nghia cau vi du|dich nghia vi du', note: 'ghi chu|note|notes|meo nho|luu y|注意|tip|chu y',
    form: 'cau truc|cong thuc|结构|form|mau cau|structure|pattern', title: 'ngu phap|diem ngu phap|ten|tieu de|title|语法|ten ngu phap|chu diem|标题|ten bai khoa', explain: 'giai thich|cach dung|explanation|explain|用法|解释|y nghia|chuc nang',
    text: 'doan van|noi dung|bai khoa|课文|text|van ban|noi dung bai khoa|content|bai doc', trans: 'ban dich|dich|translation|翻译|ban dich tieng viet|ban dich viet', q: 'cau hoi|de bai|question|问题|q|题目|de', a: 'dap an|dap an dung|answer|答案|key', A: 'a|dap an a|lua chon a|选项a', B: 'b|dap an b|lua chon b', C: 'c|dap an c|lua chon c', D: 'd|dap an d|lua chon d', o: 'lua chon|options|cac lua chon|选项',
    level: 'cap|cap do|level|hsk|cap hsk|等级', no: 'bai|so bai|lesson|课|bai so|bai hoc', lt: 'ten bai|chu de|topic|lesson title', kind: 'loai|dang|type|muc|kind|dang bai',
  };
  const FM = {}; for (const k in F) F[k].split('|').forEach(x => FM[x] = k);
  const field = c => { const p = plain(c); return FM[p] || FM[p.replace(/ /g, '')] || FM[p.replace(/^\d+ /, '')] || null; };
  const VN = /[đơưăắằẳẵặấầẩẫậạảẹẻẽếềểễệịỉĩọỏốồổỗộớờởỡợụủũứừửữựỳỵỷỹâêôãõñ]/i;
  const isPy = s => { s = String(s || '').trim().replace(/[()\[\]/（）]/g, ''); if (!s || HAN.test(s) || VN.test(s)) return false; const t = s.split(/[\s'’·,\-/…]+/).filter(Boolean); return t.length > 0 && t.every(w => { let b = bare(w), g = 0; if (!b) return false; while (b && g++ < 8) { const m = b.match(SYL); if (!m) return false; b = b.slice(m[0].length); } return !b; }); };
  const marked = s => /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/i.test(String(s).normalize('NFC'));
  const POSM = { n: 'danh từ', dt: 'danh từ', 'danh tu': 'danh từ', noun: 'danh từ', 名: 'danh từ', 名词: 'danh từ', v: 'động từ', 'đt': 'động từ', 'dong tu': 'động từ', verb: 'động từ', 动: 'động từ', 动词: 'động từ', adj: 'tính từ', tt: 'tính từ', 'tinh tu': 'tính từ', adjective: 'tính từ', 形: 'tính từ', 形容词: 'tính từ', adv: 'phó từ', 'pho tu': 'phó từ', adverb: 'phó từ', 副: 'phó từ', 副词: 'phó từ', 'trang tu': 'phó từ', pron: 'đại từ', 'dai tu': 'đại từ', pronoun: 'đại từ', 代: 'đại từ', 代词: 'đại từ', num: 'số từ', 'so tu': 'số từ', 数: 'số từ', 数词: 'số từ', m: 'lượng từ', mw: 'lượng từ', 'luong tu': 'lượng từ', counter: 'lượng từ', 量: 'lượng từ', 量词: 'lượng từ', prep: 'giới từ', 'gioi tu': 'giới từ', preposition: 'giới từ', 介: 'giới từ', 介词: 'giới từ', conj: 'liên từ', 'lien tu': 'liên từ', conjunction: 'liên từ', 连: 'liên từ', 连词: 'liên từ', part: 'trợ từ', 'tro tu': 'trợ từ', particle: 'trợ từ', 助: 'trợ từ', 助词: 'trợ từ', int: 'thán từ', 'than tu': 'thán từ', interjection: 'thán từ', phrase: 'cụm từ', 'cum tu': 'cụm từ', 'thanh ngu': 'cụm từ', pn: 'danh từ riêng', 'danh tu rieng': 'danh từ riêng', mod: 'động từ', 'dong tu nang nguyen': 'động từ' };
  const pos = s => { s = String(s || '').trim(); if (!s) return ''; if (POS.includes(s.toLowerCase())) return s.toLowerCase(); const p = plain(s.split(/[,/、;]/)[0]); return POSM[s.toLowerCase().replace(/\./g, '')] || POSM[p] || s; };
  const isPos = s => { const x = String(s || '').trim(); return !!x && x.length < 22 && (POS.includes(pos(x)) || false); };
  /* “我是学生。(Wǒ shì xuéshēng.) - Tôi là học sinh.” → câu Hán + bản dịch */
  function splitEx(s) {
    s = String(s || '').trim(); if (!HAN.test(s)) return { zh: '', vi: s }; const a = [...s]; let i = a.length - 1; while (i >= 0 && !isHan(a[i])) i--; while (i + 1 < a.length && /[。！？…”’」!?]/.test(a[i + 1])) i++;
    const zh = a.slice(0, i + 1).join('').replace(/^[\-•–*\d.)\s]+(?=\p{Script=Han}|[“"])/u, '').trim(); let r = a.slice(i + 1).join('').replace(/^[\s.，,]+/, ''), py = '';
    const m = r.match(/^[(（\[]([^)）\]]*)[)）\]]\s*/); if (m) { if (isPy(m[1].replace(/[.,!?;:。]/g, ' '))) { py = m[1]; r = r.slice(m[0].length); } else if (m[0].length === r.length) r = m[1]; }
    r = r.replace(/^[\s\-–—=:：>→]+/, ''); const d = r.split(/\s+[\-–—=:：→]+\s+/); if (d.length > 1 && isPy(d[0].replace(/[.,!?;:]/g, ' ')) && marked(d[0])) r = d.slice(1).join(' - '); else if (isPy(r.replace(/[.,!?;:]/g, ' ')) && marked(r)) r = '';
    return { zh, vi: r.trim() };
  }
  const word = o => { const e = Array.isArray(o.ex) ? o.ex[0] : o.ex, x = e && typeof e === 'object' ? { zh: e.zh || e.s || '', vi: e.vi || e.t || '' } : splitEx(e); return { zh: String(o.zh || '').trim(), py: String(o.py || '').trim().replace(/^[\[(/]|[\])/]$/g, ''), hv: String(o.hv || '').trim().toLowerCase(), pos: pos(o.pos), vi: String(o.vi || '').trim(), ex: x.zh, exVi: String(o.exVi || x.vi || '').trim(), note: String(o.note || '').trim() }; };
  const exs = v => (Array.isArray(v) ? v : String(v || '').split(/\n|<br\s*\/?>|\s*;\s*(?=\p{Script=Han})/u)).map(e => typeof e === 'object' && e ? { zh: e.zh || e.s || '', vi: e.vi || e.t || '' } : splitEx(e)).filter(e => e.zh);
  const gram = o => ({ title: String(o.title || o.form || '').trim(), form: String(o.form || o.title || '').trim().replace(/<br\s*\/?>/g, '|'), explain: String(o.explain || o.vi || '').replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').trim(), tip: String(o.tip || o.note || '').trim(), ex: [...exs(o.ex), ...(o.exVi ? [] : [])].map((e, i) => i || !o.exVi ? e : { ...e, vi: e.vi || o.exVi }) });
  const ansIdx = (a, o) => { if (typeof a === 'number') return a; const s = String(a ?? '').trim(), m = s.match(/^([A-Ha-h])(?:[.)、\s]|$)/); if (m) { const i = m[1].toUpperCase().charCodeAt(0) - 65; if (i < o.length) return i; } const j = o.findIndex(x => x.trim() === s); return j >= 0 ? j : /^\d+$/.test(s) && +s >= 1 && +s <= o.length ? +s - 1 : -1; };
  function exer(o) {
    let q = String(o.q || '').trim(), op = Array.isArray(o.o) ? o.o.map(String) : [o.A, o.B, o.C, o.D].map(x => String(x || '').trim()).filter(Boolean); if (!op.length && o.o) op = String(o.o).split(/\s*[|/;；、]\s*/).filter(Boolean); const a = o.a, k = plain(o.t || o.kind || '');
    if (op.length > 1) { const i = ansIdx(a, op), blank = /_{2,}|（\s*）|\(\s*\)/.test(q); q = q.replace(/_{2,}|（\s*）|\(\s*\)/, '___'); return blank ? { t: 'fill', q, o: op, a: op[i] ?? String(a ?? ''), vi: o.vi || '' } : { t: 'mcq', q, o: op, a: i, why: o.why || o.note || '' }; }
    const tok = /order|sap xep|ghep cau|连词/.test(k) || (q.match(/\//g) || []).length > 1; if (tok) { const src = (String(a || '').match(/\//g) || []).length ? a : null, toks = (src || q).split('/').map(x => x.trim()).filter(Boolean); if (!src && a) { const full = han(a), ord = [], pool = [...toks]; let r = full; while (r && pool.length) { const i = pool.map((t, i) => [han(t).length, i]).sort((x, y) => y[0] - x[0]).map(x => x[1]).find(i => han(pool[i]) && r.startsWith(han(pool[i]))); if (i == null) break; r = r.slice(han(pool[i]).length); ord.push(pool.splice(i, 1)[0]); } if (!pool.length && !r) return { t: 'order', q: o.vi || '', a: ord.join('/') }; } return { t: 'order', q: src ? q : o.vi || '', a: toks.join('/'), bad: !src }; }
    return { t: 'tr', q, a: String(a ?? '').trim() };
  }
  const text = o => ({ title: String(o.title || '').trim(), zh: String(o.text || o.zh || '').replace(/<br\s*\/?>/g, '\n').trim(), vi: String(o.trans || o.vi || '').replace(/<br\s*\/?>/g, '\n').trim(), qs: (o.qs || o.questions || []).map(q => { const e = exer(mapKeys(q)); return e.t === 'mcq' ? { q: e.q, o: e.o, a: e.a, why: e.why } : null; }).filter(Boolean) });
  const mapKeys = o => { const r = {}; for (const k in o) { const f = ['qs', 'questions', 't', 'why', 'form', 'explain', 'tip', 'zh', 'vi', 'py', 'hv', 'ex', 'exVi', 'q', 'a', 'o', 'title'].includes(k) ? k : /^[A-D]$/.test(k) ? k : field(k) || k; if (r[f] == null || r[f] === '') r[f] = o[k]; } return r; };
  const blank = (level = 1, no = 1) => ({ id: uid(), level, no, zh: '', vi: '', src: 'toi', words: [], grammar: [], texts: [], ex: [] });
  const num = s => { s = String(s); if (/^\d+$/.test(s)) return +s; const D = '零一二三四五六七八九', [a, b] = s.split('十'); return s.includes('十') ? (a ? D.indexOf(a) : 1) * 10 + (b ? D.indexOf(b) : 0) : Math.max(1, D.indexOf(s)); };
  const kindOf = m => { const h = Object.values(m); return h.includes('q') ? 'ex' : h.includes('text') || h.includes('trans') && !h.includes('py') ? 'texts' : h.includes('form') || h.includes('explain') || h.includes('title') && !h.includes('zh') ? 'grammar' : 'words'; };

  /* ---------- JSON ---------- */
  function json(d, def) {
    if (Array.isArray(d)) { if (d[0] && (d[0].words || d[0].lessons || d[0].grammar || d[0].texts || d[0].tu_vung)) return d.flatMap(x => json(x, def)); const l = blank(def.level, def.no); d.forEach(x => { const o = mapKeys(x), k = kindOf(Object.fromEntries(Object.keys(o).map(k => [k, k]))); if (k === 'words') l.words.push(word(o)); else if (k === 'grammar') l.grammar.push(gram(o)); else if (k === 'texts') l.texts.push(text(o)); else l.ex.push(exer(o)); }); return [l]; }
    if (d.format === 'chutchi-textbook@1') { const lv = +(String(d.id + d.title).match(/hsk\D{0,8}([1-9])/i) || [])[1] || def.level; return d.lessons.filter(L => L.texts?.length).map(L => { const l = blank(lv, L.n); Object.assign(l, { id: `tb-${d.id}-${L.n}`, zh: L.zh || '', vi: L.vi || '' }); L.texts.forEach((T, i) => { (T.words || []).forEach(w => l.words.push(word({ zh: w.w, py: w.py, hv: w.hv, pos: w.pos, vi: w.vi, ex: (w.ex || [])[0], note: w.note }))); const ln = T.lines || []; if (ln.length) l.texts.push({ title: T.zh || T.title || `课文${i + 1}`, zh: ln.map(x => (x.who ? x.who + '：' : '') + x.zh).join('\n'), vi: ln.map(x => x.vi || '').join('\n'), qs: (T.listen || []).filter(q => Array.isArray(q.o) && q.a != null).map(q => ({ q: q.q || q.zh || '', o: q.o.map(x => typeof x === 'string' ? x : x.zh || ''), a: q.a, why: '' })).filter(q => q.q) }); }); (L.points || []).forEach(p => l.grammar.push({ title: [p.zh, p.vi].filter(Boolean).join(' · '), form: p.form || p.zh || '', explain: String(p.html || '').replace(/<li>/g, '• ').replace(/<\/(p|li|h\d|tr)>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim(), tip: '', ex: exs(p.ex) })); return l; }); }
    if (d.format === 'chutchi-pack@1' || d.units) return (d.units || []).flatMap((u, i) => { const lv = +(String(u.title).match(/HSK\s*(\d)/i) || [])[1] || def.level; return pack(u, lv, def.no + i); });
    if (d.lessons) return d.lessons.flatMap(x => json(x, def));
    const g = (...k) => { for (const x of k) if (Array.isArray(d[x])) return d[x]; return []; }, l = blank(+d.level || +d.cap || def.level, +d.no || +d.bai || def.no);
    const au = x => /^(nghe|sach)\/[\w-]+\.mp3(#\d+-\d+)?$/.test(x) ? x : '';
    if (d.id) l.id = String(d.id).replace(/[^\w-]/g, ''); if (['mau', 'goi', 'vh', 'bs'].includes(d.src)) l.src = d.src; if (Array.isArray(d.pages)) l.pages = d.pages.filter(x => typeof x === 'string' && /^book\/[\w-]+\.(jpg|png|webp)$/.test(x)); if (/^sach\/[\w-]+\.json$/.test(d.pack || '')) l.pack = d.pack; if (d.wb && Array.isArray(d.wb.pages) && Array.isArray(d.wb.qs) && /^sach\/[\w-]+\.json$/.test(d.wb.pack || '')) { l.wb = { ...d.wb }; if (Array.isArray(d.wb.sec)) l.wb.sec = d.wb.sec.filter(x => x && typeof x.k === 'string' && Array.isArray(x.it) && x.it.length); } if (Array.isArray(d.kt)) l.kt = d.kt.filter(t => t && Array.isArray(t.L) && t.L.length).map(t => ({ ...t, n: String(t.n || ''), a: au(t.a), w: au(t.w) })); if (Array.isArray(d.track)) { const f = au; l.track = d.track.filter(t => t && f(t.a)).map(t => ({ p: Math.max(0, t.p | 0), n: String(t.n || ''), a: f(t.a), w: f(t.w) })); } l.zh = String(d.zh || d.title || d.ten || ''); l.vi = String(d.vi || d.subtitle || '');
    l.words = g('words', 'tu_vung', 'vocabulary', 'vocab', 'tuvung').map(x => word(Array.isArray(x) ? { zh: x[0], py: x[1], hv: x[2], pos: x[3], vi: x[4], ex: x[5], exVi: x[6] } : mapKeys(x))); l.grammar = g('grammar', 'ngu_phap', 'nguphap').map(x => gram(mapKeys(x))); l.texts = g('texts', 'bai_khoa', 'baikhoa', 'readings').map(x => text(mapKeys(x))); l.ex = g('ex', 'exercises', 'bai_tap', 'baitap').map(x => x.t ? x : exer(mapKeys(x))); return [l];
  }
  /* gói từ vựng dựng sẵn → các bài 20–25 từ */
  function pack(u, level, no0 = 1, size = 20) { const c = u.cards.map(Dict.conv), g = u.grammar || [], n = Math.max(1, Math.ceil(c.length / size)), out = []; for (let i = 0; i < n; i++) { const l = blank(level, no0 + i), w = c.slice(i * size, (i + 1) * size); l.src = 'goi'; l.words = w; l.zh = w.length ? `${w[0].zh} … ${w[w.length - 1].zh}` : ''; l.vi = `Từ vựng chuẩn, phần ${no0 + i}`; l.grammar = g.slice(Math.round(i * g.length / n), Math.round((i + 1) * g.length / n)).map(x => gram({ title: x.title, form: x.form.replace(/ · /g, '|'), explain: x.explain, tip: x.tip, ex: x.examples })); out.push(l); } return out; }

  /* ---------- bảng ---------- */
  function csv(t, d) { const R = []; let r = [], c = '', q = false; for (let i = 0; i < t.length; i++) { const ch = t[i]; if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; } else if (ch === '"' && !c.trim()) { q = true; c = ''; } else if (ch === d) { r.push(c.trim()); c = ''; } else if (ch === '\n') { r.push(c.trim()); R.push(r); r = []; c = ''; } else if (ch !== '\r') c += ch; } r.push(c.trim()); R.push(r); return R.filter(x => x.some(Boolean)); }
  const pipe = l => l.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map(x => x.trim().replace(/^\*\*|\*\*$/g, ''));
  function delim(lines) { const n = lines.length, r = d => lines.filter(l => l.split(d).length > 2 || (d !== ',' && l.includes(d))).length / n; if (r('|') >= .6) return '|'; if (r('\t') >= .6) return '\t'; if (r(';') >= .8 && r(',') < .8) return ';'; const q = csv(lines.join('\n'), ','); if (q.length && q.filter(x => x.length > 2).length / q.length >= .8 && (q[0].filter(field).length >= 2 || q.filter(x => HAN.test(x[0]) && [...x[0]].length <= 8).length / q.length > .7)) return ','; return null; }
  function guess(R) {
    const n = Math.max(...R.map(r => r.length)), m = {}, col = i => R.map(r => r[i] || '').filter(Boolean), share = (i, f) => { const c = col(i); return c.length ? c.filter(f).length / c.length : 0; }, left = []; let exC = null;
    for (let i = 0; i < n; i++) { if (!col(i).length || share(i, x => /^\d+\.?$/.test(x)) > .8) continue; const h = share(i, x => HAN.test(x)); if (h > .6 && !Object.values(m).includes('zh')) { m[i] = 'zh'; continue; } if (h > .6 && share(i, isPos) < .6) { if (exC == null) { m[i] = 'ex'; exC = i; } continue; } if (!Object.values(m).includes('pos') && share(i, isPos) > .6) { m[i] = 'pos'; continue; } if (!Object.values(m).includes('py') && share(i, x => isPy(x)) > .7 && share(i, marked) > .3) { m[i] = 'py'; continue; } left.push(i); }
    const zi = +Object.keys(m).find(k => m[k] === 'zh'), zl = R.reduce((s, r) => s + han(r[zi]).length, 0) / R.length;
    const pre = left.filter(i => exC == null || i < exC), post = left.filter(i => exC != null && i > exC); if (pre.length > 1 && R.filter(r => (r[pre[0]] || '').split(/\s+/).length === han(r[zi]).length).length / R.length > .6) m[pre.shift()] = 'hv'; if (pre.length) m[pre.shift()] = 'vi'; if (post.length) m[post.shift()] = 'exVi'; if (pre.length) m[pre.shift()] = exC == null ? 'exVi' : 'note'; if (post.length) m[post.shift()] = 'note';
    return { m, long: zl > 12 };
  }
  function table(lines, d, kind) {
    let R = d === '|' ? lines.filter(l => !/^\s*\|?[\s:|\-]+\|?\s*$/.test(l) || !/-/.test(l)).map(pipe) : csv(lines.join('\n'), d); if (!R.length) return [];
    const hd = R[0].map(field), nh = hd.filter(Boolean).length; let m, k = kind;
    if (nh >= 2 || (nh === 1 && R[0].length === 1)) { m = {}; hd.forEach((f, i) => { if (f && !Object.values(m).includes(f)) m[i] = f; }); const kk = kindOf(m); if (kk !== 'words' || !k) k = kk; if (k === 'grammar') for (const i in m) if (m[i] === 'zh') m[i] = 'title'; if (k === 'texts') for (const i in m) if (m[i] === 'vi') m[i] = 'trans'; R = R.slice(1); }
    else { const W = R[0].length; if (k === 'grammar') m = W > 3 ? { 0: 'title', 1: 'form', 2: 'explain', 3: 'ex' } : { 0: 'form', 1: 'explain', 2: 'ex' }; else if (k === 'texts') m = { 0: 'title', 1: 'text', 2: 'trans' }; else if (k === 'ex') m = W >= 5 ? Object.fromEntries(R[0].map((_, i) => [i, i === 0 ? 'q' : i === W - 1 ? 'a' : 'ABCD'[i - 1]])) : W === 3 ? { 0: 'q', 1: 'o', 2: 'a' } : { 0: 'q', 1: 'a' }; else { const g = guess(R); if (g.long && !k && W <= 3) { k = 'texts'; m = { 0: 'title', 1: 'text', 2: 'trans' }; } else { k = 'words'; m = g.m; } } }
    return R.map(r => { const o = {}; for (const i in m) o[m[i]] = r[i] || ''; const kd = plain(o.kind || ''), kk = /tu vung|word|生词/.test(kd) ? 'words' : /ngu phap|grammar|语法/.test(kd) ? 'grammar' : /bai khoa|text|课文/.test(kd) ? 'texts' : k; const v = kk === 'words' ? word(o) : kk === 'grammar' ? gram(o) : kk === 'texts' ? text(o) : exer({ ...o, t: o.kind }); return { k: kk, v, level: +(String(o.level || '').match(/\d/) || [])[0] || 0, no: +(String(o.no || '').match(/\d+/) || [])[0] || 0, lt: o.lt || '' }; }).filter(x => x.k !== 'words' || HAN.test(x.v.zh));
  }

  /* ---------- văn bản thường ---------- */
  const LW = /^\s*(?:[-•*]\s*)?(?:\d+\s*[.)、]\s*)?([\p{Script=Han}…（）()/·]+)\s*(.*)$/u;
  function freeWord(line) {
    const m = line.match(LW); if (!m) return null; const zh = m[1].replace(/[（(]+$/, ''); if ([...zh].length > 9 || /[。！？]/.test(line.slice(0, 14))) return null; let r = m[2].replace(/^[（(\[【/]*/, ''); const o = { zh };
    const pm = r.match(/^([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüńňǹ'’\- ]+)/i); if (pm) { let run = pm[1].split(/\s+-/)[0]; if (run.length === pm[1].length && /\p{L}/u.test(r[run.length] || '')) run = run.replace(/\S*$/, ''); const t = run.split(/(\s+)/); let k = t.length; for (; k > 0; k--) { const c = t.slice(0, k).join('').trim(); if (c && isPy(c) && marked(c) && !/[\-]$/.test(c)) break; } if (k > 0) { const c = t.slice(0, k).join(''); o.py = c.trim().replace(/[\s\-]+$/, ''); r = r.slice(c.length); } }
    r = r.replace(/^[\s)）\]】/:：\-–—=,]+/, ''); const pm2 = r.match(/^[（(\[]?\s*([^\s()（）\[\].:：]{1,12}(?:\s(?:từ|tu)(?:\s(?:riêng))?)?)\s*[.)）\]:：]+\s*/); if (pm2 && isPos(pm2[1])) { o.pos = pm2[1]; r = r.slice(pm2[0].length); }
    const hm = r.match(/(?:HV|Hán Việt|âm HV)\s*[:：]?\s*([^\-–—,;|()\]]+)/i); if (hm) { o.hv = hm[1].trim(); r = r.replace(hm[0], ''); } r = r.replace(/^[\s)）\]\[(:：\-–—=,;]+/, '');
    const i = [...r].findIndex(isHan); if (i > 0) { const e = splitEx([...r].slice(i).join('')); o.ex = e.zh; o.exVi = e.vi; r = [...r].slice(0, i).join('').replace(/(ví dụ|vd|例)?\s*[.:：\-–—(;]*\s*$/i, ''); }
    const p = r.split(/\s+[\-–—|]\s+/); if (!o.hv && p.length > 1 && p[0].trim().split(/\s+/).length === han(zh).length && p[0].length < 30) { o.hv = p[0]; r = p.slice(1).join(' - '); }
    o.vi = r.trim().replace(/[;,]\s*$/, ''); return o.vi || o.py ? word(o) : null;
  }
  const RX = { form: /^\s*[-•*]*\s*\**(cấu trúc|công thức|mẫu câu|结构)\**\s*[:：]\s*/i, explain: /^\s*[-•*]*\s*\**(giải thích|cách dùng|ý nghĩa|用法|解释)\**\s*[:：]\s*/i, ex: /^\s*[-•*]*\s*\**(ví dụ|vd|例句|例)\s*\d*\**\s*[:：]\s*/i, tip: /^\s*[-•*]*\s*\**(lưu ý|chú ý|ghi chú|phân biệt|注意)\**\s*[:：]\s*/i, title: /^\s*(?:#{2,5}\s+|\*\*|\d+\s*[.)、]\s*)/ };
  function freeGram(lines) {
    const out = []; let g = null; const nu = t => { g = { title: t, form: '', explain: '', tip: '', ex: [] }; out.push(g); }; let last = '';
    for (const l of lines) { const t = l.replace(/\*\*/g, '').trim(); if (!t) continue; if (RX.form.test(l)) { const v = t.replace(RX.form, ''); if (!g || g.form) nu(v); g.form = v; last = 'form'; } else if (RX.explain.test(l)) { if (!g) nu(''); g.explain = t.replace(RX.explain, ''); last = 'explain'; } else if (RX.tip.test(l)) { if (!g) nu(''); g.tip = t.replace(RX.tip, ''); last = 'tip'; } else if (RX.ex.test(l)) { if (!g) nu(''); const e = splitEx(t.replace(RX.ex, '')); if (e.zh) g.ex.push(e); last = 'ex'; } else if (RX.title.test(l) && !/[。？！]/.test(t)) { nu(t.replace(/^(#{2,5}\s+|\d+\s*[.)、]\s*)/, '')); last = 'title'; } else if (g && han(t).length > 3 && (han(t).length / t.replace(/\s/g, '').length > .5 || /[。？！]/.test(t))) { const e = splitEx(t); if (e.zh) g.ex.push(e); last = 'ex'; } else if (!g) { nu(t); last = 'title'; } else if (last === 'ex' && g.ex.length && !g.ex[g.ex.length - 1].vi) g.ex[g.ex.length - 1].vi = isPy(t.replace(/[.,!?]/g, ' ')) && marked(t) ? '' : t.replace(/^[-–—→(]+\s*|\)$/g, ''); else g.explain += (g.explain ? '\n' : '') + t; }
    out.forEach(x => { if (!x.form) x.form = x.title; if (!x.title) x.title = x.form; }); return out.filter(x => x.title);
  }
  function freeEx(lines) {
    const out = []; let c = null; const fl = () => { if (c && c.q) { const o = { q: c.q, o: c.o, a: c.a, vi: c.vi }; if (!c.o.length) delete o.o; const e = exer(o); if (e.t !== 'tr' || e.a) out.push(e); } c = null; };
    for (const l0 of lines) { let l = l0.replace(/\*\*/g, '').trim(); if (!l) continue; const am = l.match(/(?:^|\s)(?:đáp án|đ\.?a|answer|答案)\s*(?:đúng)?\s*[:：]\s*(.+)$/i); if (am && c) { c.a = am[1].trim(); l = l.slice(0, am.index).trim(); if (!l) { fl(); continue; } }
      const ops = [...l.matchAll(/(?:^|\s)([A-H])\s*[.)、:：]\s*(.+?)(?=\s+[A-H]\s*[.)、:：]|$)/g)]; if (ops.length && c && ops[0].index < 2) { ops.forEach(m => c.o.push(m[2].trim())); if (c.a) fl(); continue; }
      fl(); l = l.replace(/^[-•*]\s*/, '').replace(/^\d+\s*[.)、]\s*/, '').replace(/^(dịch|翻译)\s*[:：]\s*/i, ''); const ar = l.split(/\s*(?:=>|→|=)\s*/); c = { q: ar[0], o: [], a: ar[1] || (am && am[1]) || '', vi: '' }; if (ops.length > 1) { c.q = l.slice(0, l.search(/\s[A-H]\s*[.)、:：]/)).trim(); c.o = ops.map(m => m[2].trim()); }
    } fl(); return out;
  }
  function freeText(lines) {
    const out = []; let t = null, md = 'zh'; const nu = s => { t = { title: s, zh: [], vi: [], q: [] }; out.push(t); md = 'zh'; };
    for (const l0 of lines) { const l = l0.replace(/\*\*/g, '').trim(); if (!l) continue; let m; if (/^#{2,5}\s/.test(l) || (m = l.match(/^(?:tiêu đề|题目|标题|bài khóa|bài khoá|课文)\s*\d*\s*[:：]\s*(.+)$/i))) { const s = m ? m[1] : l.replace(/^#+\s*/, ''); if (/^(bản dịch|dịch|翻译)/i.test(s)) { md = 'vi'; continue; } if (/^(câu hỏi|问题)/i.test(s)) { md = 'q'; continue; } nu(s); continue; } if (/^(bản dịch|dịch nghĩa|dịch|翻译)\s*[:：]?\s*/i.test(l) && !HAN.test(l.slice(0, 8).replace('翻译', ''))) { md = 'vi'; const r = l.replace(/^(bản dịch|dịch nghĩa|dịch|翻译)\s*[:：]?\s*/i, ''); if (r && t) t.vi.push(r); continue; } if (/^(câu hỏi|问题)[^:：]*[:：]?\s*$/i.test(l)) { md = 'q'; continue; }
      if (!t) { if (HAN.test(l) && [...l].length <= 16 && !/[。！？：:，]/.test(l)) { nu(l); continue; } nu(''); } if (md === 'q') { t.q.push(l0); continue; } const h = han(l).length / l.replace(/\s/g, '').length; if (h > .4) { if (md === 'vi' && t.vi.length) nu(''); t.zh.push(l); md = 'zh'; } else if (!(isPy(l.replace(/[.,!?:;“”"]/g, ' ')) && marked(l))) t.vi.push(l); }
    return out.map(t => ({ title: t.title || [...(t.zh[0] || '')].slice(0, 8).join(''), zh: t.zh.join('\n'), vi: t.vi.join('\n'), qs: freeEx(t.q).filter(e => e.t === 'mcq').map(({ q, o, a, why }) => ({ q, o, a, why })) })).filter(t => t.zh);
  }
  const HEAD = [['words', /^(từ vựng|từ mới|生词|词汇|词语|vocabulary|vocab)/i], ['grammar', /^(ngữ pháp|语法|grammar|điểm ngữ pháp)/i], ['texts', /^(bài khóa|bài khoá|bài đọc|đọc hiểu|hội thoại|课文|阅读|对话|text|reading)/i], ['ex', /^(bài tập|luyện tập|练习|exercise)/i]];
  function parse(src, def = { level: 1, no: 1 }) {
    src = String(src || '').replace(/^\ufeff/, '').replace(/\r\n?/g, '\n').trim(); const warn = []; if (!src) return { lessons: [], warn: ['Chưa có nội dung nào để đọc.'] };
    if (/^[\[{]/.test(src)) try { const d = JSON.parse(src), ls = json(d, def); return { lessons: tidy(ls, warn), warn, backup: d.format === 'panda-hsk@1' ? d : null }; } catch (e) { if (/^[{]|^\[\s*[{\["]/.test(src)) return { lessons: [], warn: ['Tệp JSON bị lỗi cú pháp: ' + e.message] }; }
    const map = new Map(), order = []; let lv = def.level, no = def.no, cur = null, sec = null, buf = []; const L = (a = lv, b = no) => { const k = a + '-' + b; if (!map.has(k)) { const l = blank(a, b); map.set(k, l); order.push(l); } return map.get(k); };
    const put = (l, k, v) => l[k].push(v);
    const block = (lines, k) => {
      lines = lines.filter((l, i) => l.trim() || (k === 'texts' && i)); const real = lines.filter(l => l.trim()); if (!real.length) return; const d = k === 'ex' && !real.every(l => l.includes('|')) ? null : delim(real);
      if (d) { /* bảng có thể xen vài dòng chữ thường */ const rows = d === '|' || d === '\t' ? real.filter(l => l.includes(d)) : real; table(rows, d, k).forEach(x => { const l = L(x.level || lv, x.no || no); if (x.lt && !l.zh) HAN.test(x.lt) ? l.zh = x.lt : l.vi = l.vi || x.lt; put(l, x.k, x.v); }); if (rows.length < real.length) { const r = real.filter(l => !l.includes(d)); if (r.some(l => HAN.test(l))) warn.push(`Bỏ qua ${r.length} dòng nằm ngoài bảng.`); } return; }
      const l = L(); if (!k) { const w = real.map(freeWord).filter(Boolean).length, long = real.filter(x => han(x).length > 12 || /[。！？]/.test(x)).length; k = real.some(x => RX.form.test(x)) ? 'grammar' : real.some(x => /_{2,}|^\s*[A-D][.)、]/.test(x)) ? 'ex' : w / real.length > .5 && long / real.length < .5 ? 'words' : real.some(x => HAN.test(x)) ? 'texts' : null; if (!k) { warn.push(`Không nhận ra ${real.length} dòng, ví dụ: “${real[0].slice(0, 40)}”.`); return; } }
      if (k === 'words') { let miss = 0; real.forEach(x => { const w = freeWord(x); if (w) l.words.push(w); else { const p = l.words[l.words.length - 1], e = splitEx(x.replace(RX.ex, '')); if (p && e.zh && !p.ex) { p.ex = e.zh; p.exVi = e.vi; } else if (p && !HAN.test(x) && p.ex && !p.exVi) p.exVi = x.trim().replace(/^[-–—→]\s*/, ''); else miss++; } }); if (miss) warn.push(`${miss} dòng trong phần từ vựng không đọc được.`); }
      if (k === 'grammar') l.grammar.push(...freeGram(real)); if (k === 'texts') l.texts.push(...freeText(lines)); if (k === 'ex') l.ex.push(...freeEx(real));
    };
    const fl = () => { block(buf, sec); buf = []; };
    for (const line of src.split('\n')) {
      const t = line.trim(), bare_ = t.replace(/^[#*=\s\-【\[]+|[*=\]】\s]+$/g, ''), tab = /\||\t/.test(t); if (!tab && t.length < 90) {
        const hl = bare_.match(/HSK\s*(?:3\.0)?\s*[-–:·]?\s*(?:cấp|cap|level)?\s*([1-9])(?!\.\d)/i) || bare_.match(/^cấp\s*([1-9])\b/i), hb = bare_.match(/第\s*(\d+|[一二三四五六七八九十]+)\s*课\s*[:：.\-–]*\s*(.*)$/) || bare_.match(/(?:^|[\s·\-–,])(?:bài|lesson|unit)\s*(\d+)\s*[:：.\-–]*\s*(.*)$/i);
        if (hb && !/^(bài tập|bài khóa|bài khoá)/i.test(bare_)) { fl(); if (hl) lv = +hl[1]; no = num(hb[1]); sec = null; const l = L(); let nm = hb[2].replace(/\(?HSK\s*[1-9]\)?/i, '').replace(/[（(]\s*[)）]/, '').trim(); if (nm) { if (HAN.test(nm)) { const e = splitEx(nm); l.zh = l.zh || e.zh; l.vi = l.vi || e.vi.replace(/^[(（]|[)）]$/g, ''); } else l.vi = l.vi || nm; } continue; }
        if (hl && (/^#/.test(t) || bare_.length < 24) && han(bare_).length < 4) { fl(); lv = +hl[1]; sec = null; continue; }
        const nb = bare_.replace(/^(\d+|[IVX]+|[一二三四五])\s*[.)、]\s*/, ''), hs = HEAD.find(([, r]) => r.test(nb)); if (hs && !RX.form.test(t) && (nb.length < 32 || /^#/.test(t))) { const rest = nb.replace(hs[1], '').replace(/^[\s\d:：.\-–(（]*/, ''); fl(); sec = hs[0]; if (hs[0] === 'texts' && rest && HAN.test(rest)) buf.push('### ' + rest.replace(/[)）]$/, '')); continue; }
      }
      buf.push(line);
    } fl(); return { lessons: tidy(order, warn), warn };
  }
  function tidy(ls, warn) { ls = ls.filter(l => l.words.length + l.grammar.length + l.texts.length + l.ex.length); let dup = 0; ls.forEach(l => { const s = new Set(); l.words = l.words.filter(w => { const k = w.zh + w.py; if (!w.zh || s.has(k)) { dup++; return false; } s.add(k); return true; }); l.level = Math.min(9, Math.max(1, l.level | 0 || 1)); l.no = Math.max(1, l.no | 0 || 1); }); if (dup) warn.push(`Đã gộp ${dup} từ bị lặp.`); if (!ls.length && !warn.length) warn.push('Không tìm thấy từ, ngữ pháp hay bài khoá nào trong nội dung này.'); return ls; }
  /* điền chỗ trống bằng pinyin tự sinh và từ điển HSK có sẵn */
  function fill(l) { let n = 0; l.words.forEach(w => { const d = Dict.pack?.get(w.zh) || Dict.get(w.zh); const s = (k, v) => { if (!w[k] && v) { w[k] = v; n++; } }; s('py', d?.py || pyOf(han(w.zh)).replace(/ /g, '')); s('hv', d?.hv || Dict.hv(w.zh)); s('pos', d?.pos); s('vi', d?.vi); if (!w.ex && d?.ex) { w.ex = d.ex; w.exVi = d.exVi; n++; } }); return n; }
  return { parse, pack, fill, blank, exer };
})();
const TPL = {
  csv: 'Cấp,Bài,Tên bài,Hán tự,Pinyin,Hán Việt,Từ loại,Nghĩa Việt,Ví dụ,Dịch ví dụ,Ghi chú\n1,1,你好,你好,nǐ hǎo,nhĩ hảo,cụm từ,xin chào,你好，我是小竹。,"Xin chào, mình là Tiểu Trúc.",\n1,1,你好,谢谢,xièxie,tạ tạ,động từ,cảm ơn,谢谢你的茶。,Cảm ơn tách trà của bạn.,谢 cũng là họ Tạ\n1,2,我的家,家,jiā,gia,danh từ,nhà; gia đình,我家有四口人。,Nhà tôi có bốn người.,',
  json: () => JSON.stringify({ format: 'panda-hsk@1', lessons: [{ level: 1, no: 1, zh: '你好', vi: 'Xin chào', words: [{ zh: '你好', py: 'nǐ hǎo', hv: 'nhĩ hảo', pos: 'cụm từ', vi: 'xin chào', ex: '你好，我是小竹。', exVi: 'Xin chào, mình là Tiểu Trúc.', note: '' }], grammar: [{ title: 'Câu hỏi với 吗', form: 'Câu kể + 吗？', explain: 'Thêm 吗 vào cuối câu kể để hỏi có hay không.', tip: '', ex: [{ zh: '你好吗？', vi: 'Bạn khoẻ không?' }] }], texts: [{ title: '第一天', zh: '你好！我叫小竹。\n你叫什么名字？', vi: 'Xin chào! Mình tên là Tiểu Trúc.\nBạn tên là gì?', qs: [{ q: '她叫什么？', o: ['小竹', '小美'], a: 0 }] }], ex: [{ t: 'order', q: 'Mình tên là Tiểu Trúc.', a: '我/叫/小竹' }, { t: 'fill', q: '你叫___名字？', o: ['什么', '谁'], a: '什么', vi: 'Bạn tên là gì?' }, { t: 'tr', q: 'Xin chào!', a: '你好！' }, { t: 'mcq', q: '“谢谢” nghĩa là gì?', o: ['cảm ơn', 'xin lỗi'], a: 0 }] }] }, null, 2),
  text: `HSK 2 · 第3课 我们去吃火锅 (Mình đi ăn lẩu)

## Từ vựng
Hán tự | Pinyin | Hán Việt | Từ loại | Nghĩa Việt | Ví dụ
火锅 | huǒguō | hoả oa | danh từ | lẩu | 我们去吃火锅吧！ (Mình đi ăn lẩu nhé!)
辣 | là | lạt | tính từ | cay | 这个菜太辣了。 (Món này cay quá.)

## Ngữ pháp
Cấu trúc | Giải thích | Ví dụ
太 + tính từ + 了 | Nói mức độ vượt quá, “… quá” | 太好了！ (Tốt quá!)

## Bài khóa: 吃火锅
今天很冷，我们去吃火锅。
火锅很辣，可是大家都很高兴。
Bản dịch:
Hôm nay rất lạnh, chúng mình đi ăn lẩu.
Lẩu rất cay, nhưng ai cũng vui.
Câu hỏi:
1. 今天天气怎么样？
A. 很冷 B. 很热 C. 下雨
Đáp án: A

## Bài tập
1. 火锅太___了。
A. 辣 B. 高 C. 远
Đáp án: A
2. 我们 / 去 / 吃 / 火锅 => 我们去吃火锅
3. Dịch: Món này cay quá. => 这个菜太辣了。`,
};
