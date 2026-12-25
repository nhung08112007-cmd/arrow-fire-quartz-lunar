/* Gói sách riêng (.gautruc): người dùng tự chọn tệp, sách chỉ cất trong IndexedDB của trình duyệt này, không tải lên đâu cả.
   Tệp = 'GTP1' + độ dài đầu mục (uint32 LE) + đầu mục JSON { id, title, sub, books: [cuốn], files: [[tên, số byte]] } + các tệp nối liền theo thứ tự.
   Tên 'sach/1-01.mp3' là băng; 'sach/1-01/tên' là một ảnh trang của gói 'sach/1-01.json'. Đóng gói bằng tools/panda/pack-books.js. */
const Goi = {
  own: true, list: [], busy: '',
  tx(fn, mode = 'readwrite') { return new Promise((ok, no) => { const t = DB.db.transaction('kv', mode), r = fn(t.objectStore('kv')); t.oncomplete = () => ok(r); t.onerror = t.onabort = () => no(t.error || new Error('abort')); }); },
  /* nạp các cuốn đã cất vào window.BOOKS trước khi Hoi.boot xếp kệ */
  async boot(first) {
    if (first) this.own = !(window.BOOKS || []).length && !window.PRIVATE_BOOK; /* bản riêng đã có sẵn sách thì không cần gói */ if (!this.own || !DB.db) return; try { this.list = await DB.get(DB.db, 'goi') || []; } catch (_) { return; }
    const B = window.BOOKS = []; for (const id of new Set(this.list.flatMap(g => g.books))) { const b = await DB.get(DB.db, 'goi:' + id).catch(() => null); if (b) B.push(b); }
  },
  /* tệp trong gói; ảnh trả về { tên: ArrayBuffer } của cả bài */
  async file(f) {
    if (!this.list.length) return; if (!f.endsWith('.json')) return this.list.some(g => g.files.includes(f)) ? DB.get(DB.db, f) : undefined;
    const p = f.replace(/\.json$/, '/'); if (!this.list.some(g => g.files.some(x => x.startsWith(p)))) return;
    let k, v; await this.tx(s => { const r = IDBKeyRange.bound(p, p + '\uffff'); k = s.getAllKeys(r); v = s.getAll(r); }, 'readonly'); return Object.fromEntries(k.result.map((x, i) => [x.slice(p.length), v.result[i]]));
  },
  err: () => Goi.own && window.BOOKS?.length ? 'Phần này nằm trong gói sách bạn chưa nạp. Bạn vào Cổng trường để nạp thêm.' : 'Không mở được phần này. Bạn kiểm tra mạng rồi thử lại.',
  async head(f) {
    const a = await f.slice(0, 8).arrayBuffer(), n = a.byteLength === 8 ? new DataView(a).getUint32(4, true) : 0; if (new TextDecoder().decode(a.slice(0, 4)) !== 'GTP1' || n > f.size) throw new Error('Đây không phải gói sách của trường.');
    const h = JSON.parse(await f.slice(8, 8 + n).text()), size = h.files.reduce((s, x) => s + x[1], 0); if (8 + n + size !== f.size) throw new Error('Tệp bị thiếu, có thể chưa tải xong. Bạn tải lại rồi nạp lần nữa.'); h.at = 8 + n; h.size = size; return h;
  },
  async put(f, say) {
    const h = await this.head(f), old = new Set(this.list.flatMap(g => g.files)), mine = []; let at = h.at, done = 0;
    try {
      for (let i = 0; i < h.files.length;) { const lot = []; let n = 0; while (i < h.files.length && (!n || n + h.files[i][1] < 4e6)) { lot.push(h.files[i]); n += h.files[i++][1]; } const buf = await f.slice(at, at + n).arrayBuffer(); await this.tx(s => { let p = 0; lot.forEach(([k, z]) => { s.put(buf.slice(p, p + z), k); p += z; }); }); mine.push(...lot.map(x => x[0])); at += n; done += n; say(h, done / h.size); }
      const L = [...this.list.filter(g => g.id !== h.id), { id: h.id, title: h.title, sub: h.sub, size: h.size, books: h.books.map(b => b.id), files: h.files.map(x => x[0]) }].sort((a, b) => a.id < b.id ? -1 : 1);
      await this.tx(s => { h.books.forEach(b => s.put(b, 'goi:' + b.id)); s.put(L, 'goi'); }); this.list = L;
    } catch (e) { await this.tx(s => mine.filter(k => !old.has(k)).forEach(k => s.delete(k))).catch(() => { }); throw e.name === 'QuotaExceededError' ? new Error('Máy không còn đủ chỗ trống cho gói này.') : e; }
    h.books.forEach(b => { if (b.lessons.some(l => !lesson(l.id))) delete S['bk_' + b.id]; }); return h;
  },
  async add(fs) {
    if (this.busy) return toast('Đang nạp gói trước, bạn chờ một chút.'); if (!DB.db) return toast('Trình duyệt này không cho cất sách, thường do đang mở ẩn danh.');
    const ok = [], bad = []; fs = [...fs]; const say = (h, p, i) => { this.busy = `Đang nạp ${h.title}${h.sub ? ', ' + h.sub : ''}: ${Math.round(p * 100)}%${fs.length > 1 ? ` (tệp ${i + 1}/${fs.length})` : ''}`; const e = $('#goi-p'); if (e) { e.textContent = this.busy; e.hidden = false; } };
    for (let i = 0; i < fs.length; i++) { this.busy = 'Đang đọc tệp…'; try { ok.push(await this.put(fs[i], (h, p) => say(h, p, i))); } catch (e) { bad.push(`${fs[i].name}: ${e instanceof SyntaxError ? 'tệp bị hỏng.' : e.message}`); } }
    if (ok.length) { await this.boot(); await Hoi.boot(); Gate.lv = ok[0].books[0].lessons[0].level; Sach.F.clear(); } this.busy = '';
    if (location.hash === '' || location.hash === '#cong-truong' || $('#goi')) route(1); this.bad = bad; this.draw(); if (ok.length) toast(`Đã xếp ${ok.length} gói sách lên kệ.`);
  },
  async del(id) {
    const g = this.list.find(x => x.id === id); if (!g || !await ask(`Gỡ “${g.title}${g.sub ? ', ' + g.sub : ''}” khỏi máy này? Tiến độ học vẫn được giữ, muốn học lại thì nạp lại tệp.`, 'Gỡ gói')) return;
    const L = this.list.filter(x => x !== g), keep = new Set(L.flatMap(x => x.files)), out = g.books.filter(b => !L.some(x => x.books.includes(b)));
    const ids = new Set((window.BOOKS || []).filter(b => out.includes(b.id)).flatMap(b => b.lessons.map(l => l.id)));
    await this.tx(s => { g.files.forEach(k => keep.has(k) || s.delete(k)); out.forEach(b => s.delete('goi:' + b)); s.put(L, 'goi'); }); out.forEach(b => delete S['bk_' + b]); LS = LS.filter(l => !ids.has(l.id)); await DB.lessons(); save(); await this.boot(); Sach.F.clear(); route(1); toast('Đã gỡ gói sách.');
  },
  /* đủ bộ gồm những tệp nào: [mã gói, tên dễ đọc, tên tệp] */
  ALL: [...['1', '2', '3'].flatMap(k => [[k, `HSK ${k}, giáo trình`, `hsk${k}-giao-trinh`], [k + 'w1', `HSK ${k}, sách bài tập phần 1`, `hsk${k}-bai-tap-1`], [k + 'w2', `HSK ${k}, sách bài tập phần 2`, `hsk${k}-bai-tap-2`]]), ['4a', 'HSK 4上, giáo trình', 'hsk4a-giao-trinh'], ['4b', 'HSK 4下, giáo trình', 'hsk4b-giao-trinh']],
  miss() { const m = this.ALL.filter(a => !this.list.some(g => g.id === a[0])), n = this.ALL.length; return m.length ? `<h3>Đã nạp ${n - m.length}/${n} tệp, còn thiếu ${m.length}</h3><ul class="goi-l">${m.map(a => `<li><div><b>${a[1]}</b><small>${a[2]}.gautruc</small></div><small>Chưa nạp</small></li>`).join('')}</ul>` : `<h3>Đã nạp đủ ${n}/${n} tệp</h3>`; },
  html: () => Goi.own ? `<h2 class="h" id="goi-h"><span lang="zh-CN">教材包</span>Gói giáo trình của bạn</h2><section class="paper" id="goi"></section>` : '',
  draw() {
    const e = $('#goi'); if (!e) return; const mb = n => (n / 1048576).toFixed(0) + ' MB';
    e.innerHTML = `<p>Chọn các tệp <b>.gautruc</b> đã tải về máy để có bài khoá, băng nghe và sách bài tập. Sách chỉ cất trong trình duyệt này, không gửi đi đâu. Học được cả khi mất mạng.</p><div class="row"><label class="btn red">${ic('up')}Nạp gói sách<input type="file" id="goi-f" multiple hidden></label></div><p id="goi-p" role="status"${this.busy ? '' : ' hidden'}>${esc(this.busy)}</p>${this.bad?.length ? `<ul class="goi-bad" role="alert">${this.bad.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${this.miss()}${this.list.length ? `<h3>Đang có trong máy</h3><ul class="goi-l">${this.list.map(g => `<li><div><b lang="zh-CN">${esc(g.title)}</b><small>${esc(g.sub || '')}${g.sub ? ', ' : ''}${mb(g.size)}</small></div><button class="btn s" data-goi="${esc(g.id)}">Gỡ</button></li>`).join('')}</ul>` : ''}`;
    $('#goi-f').onchange = x => { const a = [...x.target.files]; x.target.value = ''; if (a.length) this.add(a); }; $$('[data-goi]', e).forEach(b => b.onclick = () => this.busy ? toast('Đang nạp sách, bạn chờ xong đã.') : this.del(b.dataset.goi));
  },
};
