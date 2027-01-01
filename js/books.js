/* =========================================================
   THƯ VIỆN THẾ GIỚI — bản đồ vùng đất ↔ kệ sách vuốt + review
   ========================================================= */
const REGIONS = [
  { id: 'bac-my', name: 'Bắc Mỹ', color: '#ffb3dd', c: 'tomato', hint: 'Mỹ, Canada' },
  { id: 'my-latinh', name: 'Mỹ Latinh', color: '#ffd23f', c: 'star', hint: 'Mexico, Brazil, Argentina, Colombia…' },
  { id: 'bac-au', name: 'Bắc Âu', color: '#e6f6ff', c: 'cloud', hint: 'Na Uy, Thuỵ Điển, Đan Mạch, Phần Lan, Iceland' },
  { id: 'tay-au', name: 'Tây Âu', color: '#b48cff', c: 'note', hint: 'Anh, Pháp, Đức, Ý, Tây Ban Nha…' },
  { id: 'dong-au', name: 'Đông Âu & Nga', color: '#ffa05c', c: 'ghost', hint: 'Nga, Ba Lan, Séc, Hungary…' },
  { id: 'trung-dong', name: 'Trung Đông', color: '#ffe3b3', c: 'pencil', hint: 'Iran, Thổ Nhĩ Kỳ, Ả Rập, Israel…' },
  { id: 'chau-phi', name: 'Châu Phi', color: '#8fd16a', c: 'booky', hint: 'Nigeria, Ai Cập, Nam Phi, Kenya…' },
  { id: 'nam-a', name: 'Nam Á', color: '#ff94bd', c: 'fish', hint: 'Ấn Độ, Pakistan, Sri Lanka…' },
  { id: 'dong-a', name: 'Đông Á', color: '#ff7373', c: 'mascot', hint: 'Trung Quốc, Nhật Bản, Hàn Quốc' },
  { id: 'dong-nam-a', name: 'Đông Nam Á', color: '#35c4b4', c: 'prof', hint: 'Việt Nam, Thái Lan, Indonesia, Philippines…' },
  { id: 'dai-duong', name: 'Châu Đại Dương', color: '#cbe86b', c: 'cloud', hint: 'Úc, New Zealand, quần đảo TBD' },
];
const regOf = id => REGIONS.find(r => r.id === id);
const BSTATUS = [['want', '🌱 Muốn đọc'], ['reading', '📖 Đang đọc'], ['done', '✅ Đã đọc'], ['drop', '💤 Bỏ dở']];

const Books = {
  /* ảnh bìa thật nếu có, không thì bìa vẽ (covers.js); ảnh hỏng thì tự thay bằng bìa vẽ */
  coverHTML(b, cls = '') {
    return b.cover
      ? `<img class="cv-img ${cls}" src="${esc(b.cover)}" alt="${esc(b.title)}" loading="lazy" data-t="${esc(b.title || '')}" data-a="${esc(b.author || '')}" data-r="${esc(b.region || '')}" data-c="${esc(b.country || '')}" onerror="this.outerHTML=Covers.html({title:this.dataset.t,author:this.dataset.a,region:this.dataset.r,country:this.dataset.c},'${cls}')">`
      : Covers.html(b, cls);
  },
  /* bìa trên kệ: có bìa thật thì hiện bìa thật, chưa có (hoặc chọn dùng bìa vẽ) thì hiện bìa vẽ */
  shelfCover(b) { return b.cover && !b.drawn ? this.coverHTML(b) : Covers.html(b); },

  /* ảnh bìa: đường dẫn hoặc tệp ảnh → lưu vào sách */
  async setCover(b, src) {
    try {
      if (src instanceof Blob) { if (!src.type.startsWith('image/')) throw 0; src = await fileToDataURL(src, 420); }
      await new Promise((ok, no) => { const im = new Image(); im.onload = () => im.naturalWidth > 5 ? ok() : no(); im.onerror = no; im.src = src; });
    } catch (_) { toast('Không mở được ảnh này. Thử lưu ảnh về máy rồi tải lên nhé.', 'err'); return false; }
    b.cover = src; delete b.drawn; Store.upsert('books', b); toast('Đã thay bìa'); return true;
  },
  /* hộp thêm bìa: chọn tệp, thả ảnh, dán (Ctrl+V), dán đường dẫn, tìm Open Library */
  coverBox(b, after) {
    modal({
      title: 'Bìa của “' + esc(b.title) + '”', wide: true, cls: 'cvbox',
      body: `<div class="cvb"><div class="cvb-now">${this.shelfCover(b)}</div><div class="cvb-r">
        <button class="cvb-drop" id="cvFile"><b>Chọn ảnh bìa</b><span>hoặc thả ảnh vào đây, hoặc chép ảnh rồi dán (Ctrl + V)</span></button>
        <div class="row"><input class="inp grow" id="cvUrl" placeholder="Dán đường dẫn ảnh (https://…)"><button class="btn" id="cvUse">Dùng ảnh này</button></div>
        <div class="row"><button class="btn" id="cvOL">🔎 Tìm trên Open Library</button><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent('bìa sách ' + b.title + ' ' + (b.author || ''))}">Tìm ảnh trên Google ↗</a></div>
        <div class="ol-results" id="cvRes"></div>
        ${b.cover ? `<button class="btn sm" id="cvDraw">${b.drawn ? 'Dùng lại bìa thật' : 'Dùng bìa vẽ cho cuốn này'}</button>` : ''}
      </div></div>`,
      onOpen: (w, close) => {
        const use = async src => { if (src && await this.setCover(b, src)) { document.removeEventListener('paste', onPaste); close(); after && after(); } };
        const onPaste = e => {
          if (!w.isConnected) return document.removeEventListener('paste', onPaste);
          const im = [...(e.clipboardData?.files || [])].find(x => x.type.startsWith('image/')); if (im) { e.preventDefault(); use(im); }
        };
        document.addEventListener('paste', onPaste);
        $('#cvFile', w).onclick = async () => use(await pickFile());
        this.dropCover($('.cvb', w), use);
        $('#cvUse', w).onclick = () => use($('#cvUrl', w).value.trim());
        $('#cvUrl', w).onkeydown = e => { if (e.key === 'Enter') use(e.target.value.trim()); };
        $('#cvDraw', w) && ($('#cvDraw', w).onclick = () => { if (b.drawn) delete b.drawn; else b.drawn = 1; Store.upsert('books', b); close(); after && after(); });
        $('#cvOL', w).onclick = async e => {
          const btn = e.currentTarget, res = $('#cvRes', w); btn.disabled = true; res.innerHTML = '<span class="muted">Đang tìm…</span>';
          try {
            const r = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(b.title + ' ' + (b.author || ''))}&limit=16&fields=title,cover_i,first_publish_year`).then(r => r.json()), ds = (r.docs || []).filter(d => d.cover_i);
            res.innerHTML = ds.map(d => `<button class="olr" data-c="${+d.cover_i}"><img src="https://covers.openlibrary.org/b/id/${+d.cover_i}-M.jpg" loading="lazy" alt=""><small>${esc(d.title)} ${esc(d.first_publish_year || '')}</small></button>`).join('') || '<span class="muted">Không có bìa nào. Sách tiếng Việt thường phải tìm trên Google rồi chép ảnh dán vào đây.</span>';
            $$('.olr', res).forEach(x => x.onclick = () => use(`https://covers.openlibrary.org/b/id/${x.dataset.c}-L.jpg`));
          } catch (_) { res.innerHTML = '<span class="muted">Không kết nối được Open Library.</span>'; }
          btn.disabled = false;
        };
      }
    });
  },
  /* thả ảnh (từ máy hoặc từ trang khác) lên một phần tử; pick(e) trả phần tử được tô sáng */
  dropCover(el, use, pick = () => el) {
    const off = () => $$('.dropping', el.parentNode).forEach(x => x.classList.remove('dropping'));
    el.ondragover = e => { const t = pick(e); if (!t || ![...e.dataTransfer.types].some(x => /files|uri-list/i.test(x))) return; e.preventDefault(); if (!t.classList.contains('dropping')) { off(); t.classList.add('dropping'); } };
    el.ondragleave = e => { if (!el.contains(e.relatedTarget)) off(); };
    el.ondrop = e => { const t = pick(e); off(); if (!t) return; e.preventDefault(); const h = new DOMParser().parseFromString(e.dataTransfer.getData('text/html') || '', 'text/html').querySelector('img')?.src; use([...e.dataTransfer.files].find(x => x.type.startsWith('image/')) || h || e.dataTransfer.getData('text/uri-list'), t); };
  },

  /* ---------- bàn đọc: sách đang đọc nằm mở ---------- */
  deskHTML(bs) {
    return `<section class="rdesk"><h2>Đang đọc dở</h2><div class="rd-books">${bs.map(b => {
      const pg = +b.page || 0, all = +b.pages || 0, pc = all ? Math.min(100, Math.round(pg / all * 100)) : 0;
      return `<a class="openbk" href="#/sach/${b.id}"><span class="ob-l">${this.shelfCover(b)}</span><span class="ob-r"><b>${esc(b.title)}</b><small>${esc(b.author || '')}</small><span class="ob-pg">${all ? `Trang ${pg} / ${all}` : pg ? 'Trang ' + pg : 'Chưa ghi số trang'}</span>${all ? `<span class="ob-bar"><i style="width:${pc}%"></i></span>` : ''}<em>Mở sổ đọc ›</em></span></a>`;
    }).join('')}</div>
      <svg class="rd-cup" viewBox="0 0 150 130" width="150" aria-hidden="true"><g filter="url(#cz-l)" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"><circle cx="66" cy="66" r="54" fill="#fff"/><circle cx="66" cy="66" r="44" fill="none" stroke-width="1.8" opacity=".5"/><path d="M96 58 q26 -10 26 8 q0 18 -26 10" fill="#ff9fc8"/><circle cx="66" cy="66" r="34" fill="#ff9fc8"/><circle cx="66" cy="66" r="26" fill="#c98d5a"/><path d="M66 78 q-14 -10 -10 -18 q5 -6 10 1 q5 -7 10 -1 q4 8 -10 18z" fill="#ffe9cf" stroke-width="2"/></g></svg></section>`;
  },

  /* ---------- tủ sách: xếp liền các vùng, hết ngang thì xuống tầng ---------- */
  caseHTML(groups, width, spine) {
    const small = width < 560, bw = small ? 88 : 122, gap = small ? 9 : 13, segGap = small ? 14 : 24, room = width - (small ? 40 : 76);
    const rows = []; let row = { used: 0, segs: [] };
    const push = () => { if (row.segs.length) rows.push(row); row = { used: 0, segs: [] }; };
    groups.forEach(([r, bs]) => {
      const tagW = r.name.length * 9 + 52; let seg = null;
      bs.forEach(b => {
        const w = spine ? 32 + Math.min(26, (+b.pages || 250) / 26) : bw, g = spine ? 2 : gap;
        const need = seg ? Math.max(seg.w, seg.bw + g + w) - seg.w : (row.segs.length ? segGap : 0) + Math.max(tagW, w);
        if (row.segs.length && row.used + need > room) { push(); seg = null; }
        if (!seg) { seg = { r, items: [], bw: -g, w: tagW, n: bs.length }; row.used += (row.segs.length ? segGap : 0) + tagW; row.segs.push(seg); }
        seg.bw += g + w; if (seg.bw > seg.w) { row.used += seg.bw - seg.w; seg.w = seg.bw; }
        seg.items.push([b, w]);
      });
    });
    push(); if (rows.length === 1) rows.push(row);
    let d = 0;
    const book = ([b, w]) => {
      const st = BSTATUS.find(s => s[0] === b.status), tip = esc(`${b.title}${b.author ? ' · ' + b.author : ''}${st ? ' · ' + st[1].slice(st[1].indexOf(' ') + 1) : ''}`);
      if (!spine) return `<a class="bk-it st-${b.status}" href="#/sach/${b.id}" title="${tip}" style="width:${w}px"><span class="bk-cv">${this.shelfCover(b)}</span></a>`;
      const c = Covers.color(b);
      return `<a class="spine ${c.dark ? 'dark' : ''}" href="#/sach/${b.id}" title="${tip}" style="--bc:${c.sky};width:${w}px;height:${146 + hashStr(b.id) % 40}px"><span>${esc(b.title)}</span></a>`;
    };
    return `<div class="bcase ${small ? 'small' : ''} ${spine ? 'spines' : ''}" style="--gap:${spine ? 2 : gap}px;--sg:${segGap}px"><div class="bc-top"><span>${Art.creature('booky', { size: small ? 56 : 74, mood: 'joy' })}</span></div>${rows.map(rw => {
      let free = room - rw.used, dc = '';
      while (free > 150 && d < 60) { const x = Covers.deco(d); if (free < x.w + 30) break; dc += x.svg; free -= x.w + 26; d++; if (dc.split('<svg').length > 3) break; }
      return `<div class="bc-row">${rw.segs.map(sg => `<div class="bc-seg" style="--sc:${sg.r.color}"><div class="bc-bk">${sg.items.map(book).join('')}</div><h3 class="bc-tag">${esc(sg.r.name)} <i>${sg.n}</i></h3></div>`).join('')}${dc ? `<div class="bc-decos">${dc}</div>` : ''}</div>`;
    }).join('')}</div>`;
  },

  page(view) {
    const S = Store.settings(); S.shelfView = S.shelfView || 'shelf';
    let region = '', status = '', q = '';
    const books = () => Store.list('books');
    view.innerHTML = `
    <section class="atlas">
      <div class="atlas-top"><div><h1>Đi vòng quanh thế giới bằng sách</h1><p>Bấm một vùng đất để mở kệ sách của vùng ấy.</p></div>
        <div class="goal-egg" id="goalEgg"></div><button class="btn pri big" id="addBook">＋ Thêm sách</button></div>
      <div class="atlas-map" id="atlasMap">${WorldMap.svg(REGIONS)}</div>
      <div class="map-side" id="mapSide"></div>
    </section>
    <div class="page lib-page">
      <div class="filter-row">
        <input class="inp" id="bq" placeholder="🔍 Tìm sách, tác giả…">
        <select class="inp sel" id="bstatus"><option value="">Mọi trạng thái</option>${BSTATUS.map(s => `<option value="${s[0]}">${s[1]}</option>`).join('')}</select>
        <button class="btn" id="bcover" aria-pressed="false">🖼 Thêm bìa thật</button>
        <div class="seg" id="bview">${[['shelf', 'Bìa trước'], ['spine', 'Gáy sách'], ['grid', 'Lưới']].map(v => `<button data-v="${v[0]}" class="${S.shelfView === v[0] ? 'on' : ''}">${v[1]}</button>`).join('')}</div>
      </div>
      <div id="shelves"></div>
      <section class="passport"><h2>🛂 Hộ chiếu đọc sách</h2><div class="stamps" id="passport"></div></section>
    </div>`;

    const drawMap = () => {
      REGIONS.forEach(r => { $(`[data-cnt="${r.id}"]`).textContent = books().filter(b => b.region === r.id).length; });
      $$('.reg').forEach(g => g.classList.toggle('on', g.dataset.r === region));
      $('#wmap').classList.toggle('has-sel', !!region); $$('.reg').forEach(g => g.classList.toggle('has', +$('.reg-count', g).textContent > 0));
      const r = regOf(region);
      const bs = books().filter(b => !region || b.region === region);
      $('#mapSide').innerHTML = r
        ? `<div class="ms-cre bob">${Art.creature(r.c, { size: 90, mood: 'joy' })}</div><h3 style="--cc:${r.color}">${r.name}</h3><p class="muted">${r.hint}</p>
           <div class="ms-stats"><b>${bs.length}</b> cuốn · <b>${bs.filter(b => b.status === 'done').length}</b> đã đọc</div>
           <button class="btn sm" id="msAll">↩ Xem tất cả vùng</button> <button class="btn sm pri" id="msAdd">＋ Sách ${r.name}</button>`
        : `<div class="ms-cre bob">${Art.creature('mascot', { size: 90, mood: 'wink' })}</div><h3>Cả thế giới</h3><p class="muted">Chưa chọn vùng nào, kệ dưới đang bày hết.</p>
           <div class="ms-stats"><b>${bs.length}</b> cuốn từ <b>${new Set(bs.map(b => b.region).filter(Boolean)).size}</b>/11 vùng</div>`;
      $('#msAll') && ($('#msAll').onclick = () => { region = ''; drawAll(); });
      $('#msAdd') && ($('#msAdd').onclick = () => Books.form(null, drawAll, region));
      const done = books().filter(b => b.status === 'done' && (b.end || !b.old) && new Date(b.end || b.updated).getFullYear() === new Date().getFullYear()).length;
      const goal = S.yearGoal || 24;
      $('#goalEgg').innerHTML = `<svg viewBox="0 0 60 70" width="54"><path d="M30 4 C46 4 56 30 56 44 C56 58 44 66 30 66 C16 66 4 58 4 44 C4 30 14 4 30 4Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2"/><clipPath id="eggc"><path d="M30 4 C46 4 56 30 56 44 C56 58 44 66 30 66 C16 66 4 58 4 44 C4 30 14 4 30 4Z"/></clipPath><rect clip-path="url(#eggc)" x="0" y="${70 - 66 * Math.min(1, done / goal)}" width="60" height="70" fill="#ffd23f"/></svg><span><b>${done}/${goal}</b> cuốn năm nay<br><a href="javascript:void 0" id="setGoal">đặt mục tiêu</a></span>`;
      $('#setGoal').onclick = async () => { const v = await promptBox('Mục tiêu số sách năm nay', goal); if (v) { S.yearGoal = +v; Store.save('settings'); drawMap(); } };
      $('#passport').innerHTML = REGIONS.map(r => { const n = books().filter(b => b.region === r.id && b.status === 'done').length; return `<div class="pstamp ${n ? 'got' : ''}" title="${r.name}">${Art.deco.stamp(r.name.split(' ')[0].toUpperCase().slice(0, 7), n ? '#e8475f' : '#bbb', 76)}<small>${r.name}${n ? ' · ' + n : ''}</small></div>`; }).join('');
    };

    const drawShelves = () => {
      const list = books().filter(b => (!region || b.region === region) && (!status || b.status === status) && (!q || (b.title + ' ' + b.author).toLowerCase().includes(q)));
      const el = $('#shelves');
      if (!list.length) { el.innerHTML = `<div class="empty big">${Art.creature('booky', { size: 110, mood: 'sleep' })}<p>Kệ còn trống. Thêm cuốn sách đầu tiên nhé!</p></div>`; return; }
      const reading = list.filter(b => b.status === 'reading'), rest = list.filter(b => b.status !== 'reading');
      const groups = [...REGIONS.map(r => [r, rest.filter(b => b.region === r.id)]), [{ name: 'Chưa xếp vùng', color: '#e2d8ff' }, rest.filter(b => !regOf(b.region))]].filter(g => g[1].length);
      if (S.shelfView === 'grid') {
        el.innerHTML = `<div class="book-grid">${list.map(b => `<a class="bg-item" href="#/sach/${b.id}"><div class="bg-cv">${Books.shelfCover(b)}</div><b>${esc(b.title)}</b><small>${esc(b.author || '')}</small><span class="eggs">${'🥚'.repeat(b.rating || 0)}</span></a>`).join('')}</div>`;
        return;
      }
      el.innerHTML = (reading.length ? Books.deskHTML(reading) : '') + (groups.length ? Books.caseHTML(groups, el.clientWidth, S.shelfView === 'spine') : '');
    };
    const drawAll = () => { drawMap(); drawShelves(); };
    drawAll();
    let caseW = $('#shelves').clientWidth;
    new ResizeObserver(debounce(() => { const el = $('#shelves', view); if (el?.isConnected && el.clientWidth && el.clientWidth !== caseW) { caseW = el.clientWidth; drawShelves(); } }, 150)).observe($('#shelves'));
    const am = $('#atlasMap'); am.scrollLeft = (am.scrollWidth - am.clientWidth) * .5;   // điện thoại: bản đồ rộng hơn màn, vuốt ngang
    $('#wmap').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.target.closest('.reg')?.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
    $('#wmap').addEventListener('click', e => { const g = e.target.closest('.reg'); if (g) { region = region === g.dataset.r ? '' : g.dataset.r; Sfx.click(); drawAll(); $('#shelves').scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
    $('#bq').oninput = debounce(e => { q = e.target.value.toLowerCase(); drawShelves(); }, 200);
    $('#bstatus').onchange = e => { status = e.target.value; drawShelves(); };
    $$('#bview button').forEach(b => b.onclick = () => { S.shelfView = b.dataset.v; Store.save('settings'); $$('#bview button').forEach(x => x.classList.toggle('on', x === b)); drawShelves(); });
    /* chế độ thêm bìa: bấm cuốn nào thì mở hộp bìa cuốn đó; thả ảnh thẳng lên cuốn sách lúc nào cũng được */
    const sh = $('#shelves'), bookAt = e => e.target.closest('a[href^="#/sach/"]'), bookOf = a => Store.find('books', a.getAttribute('href').split('/').pop());
    $('#bcover').onclick = e => { const on = sh.classList.toggle('covering'); e.currentTarget.classList.toggle('pri', on); e.currentTarget.setAttribute('aria-pressed', on); e.currentTarget.textContent = on ? '✓ Xong' : '🖼 Thêm bìa thật'; if (on) toast('Bấm vào cuốn muốn thêm bìa'); };
    sh.addEventListener('click', e => { const a = bookAt(e); if (a && sh.classList.contains('covering')) { e.preventDefault(); Books.coverBox(bookOf(a), drawShelves); } });
    Books.dropCover(sh, async (src, a) => { if (src && await Books.setCover(bookOf(a), src)) drawShelves(); }, bookAt);
    $('#addBook').onclick = () => Books.form(null, drawAll, region);
  },

  form(book, after, region = '') {
    const b = book || { id: uid(), title: '', author: '', cover: '', region, country: '', year: '', genre: '', pages: '', page: 0, status: 'want', rating: 0, start: '', end: '', isbn: '', content: '', notes: [] };
    const cv0 = b.cover;
    modal({
      title: book ? '✎ Sửa thông tin sách' : '＋ Thêm sách vào kệ', wide: true,
      body: `<div class="bform">
        <div class="bf-cover" id="bfCover">${Books.coverHTML(b)}</div>
        <div class="bf-fields">
          <label class="lbl">Tên sách *</label><div class="row"><input class="inp grow" id="bTitle" value="${esc(b.title)}"><button class="btn" id="bSearch">🔎 Tìm bìa & thông tin</button></div>
          <div id="bResults" class="ol-results"></div>
          <div class="row2"><div><label class="lbl">Tác giả</label><input class="inp" id="bAuthor" value="${esc(b.author)}"></div><div><label class="lbl">Năm</label><input class="inp" id="bYear" value="${esc(b.year)}"></div></div>
          <div class="row2"><div><label class="lbl">Vùng đất</label><select class="inp" id="bRegion"><option value="">—</option>${REGIONS.map(r => `<option value="${r.id}" ${b.region === r.id ? 'selected' : ''}>${r.name}</option>`).join('')}</select></div>
          <div><label class="lbl">Quốc gia</label><div class="row"><input class="inp grow" id="bCountry" value="${esc(b.country)}"><button class="btn sm" id="bAiRegion" title="AI đoán vùng/quốc gia theo tác giả">✦</button></div></div></div>
          <div class="row2"><div><label class="lbl">Thể loại</label><input class="inp" id="bGenre" value="${esc(b.genre)}" placeholder="tiểu thuyết, triết học…"></div><div><label class="lbl">Số trang</label><input class="inp" type="number" id="bPages" value="${esc(b.pages)}"></div></div>
          <div class="row2"><div><label class="lbl">Trạng thái</label><select class="inp" id="bStatus">${BSTATUS.map(s => `<option value="${s[0]}" ${b.status === s[0] ? 'selected' : ''}>${s[1]}</option>`).join('')}</select></div><div><label class="lbl">ISBN</label><input class="inp" id="bIsbn" value="${esc(b.isbn)}"></div></div>
          <label class="lbl">Ảnh bìa</label><div class="row"><input class="inp grow" id="bCoverU" value="${b.cover && !b.cover.startsWith('data:') ? esc(b.cover) : ''}" placeholder="URL ảnh bìa"><button class="btn sm" id="bCoverF">📁 Tải lên</button></div>
        </div></div>`,
      onOpen: (w) => {
        const refreshCover = () => { $('#bfCover', w).innerHTML = Books.coverHTML({ ...b, title: $('#bTitle', w).value, author: $('#bAuthor', w).value }); };
        $('#bCoverU', w).onchange = e => { b.cover = e.target.value.trim(); refreshCover(); };
        $('#bCoverF', w).onclick = async () => { const f = await pickFile(); if (f) { b.cover = await fileToDataURL(f, 600); refreshCover(); } };
        $('#bSearch', w).onclick = async e => {
          const t = $('#bTitle', w).value.trim(); if (!t) return toast('Nhập tên sách trước', 'err');
          const btn = e.currentTarget; btn.disabled = true; btn.textContent = '⏳…';
          try {
            const r = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(t + ' ' + $('#bAuthor', w).value)}&limit=12&fields=title,author_name,first_publish_year,cover_i,isbn,number_of_pages_median,subject`).then(r => r.json());
            const docs = (r.docs || []).filter(d => d.cover_i);
            $('#bResults', w).innerHTML = docs.length ? `<div class="muted">Chọn một bìa:</div>` + docs.map((d, i) => `<button class="olr" data-i="${i}"><img src="https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg" loading="lazy"><small>${esc(d.title)}<br>${esc((d.author_name || [])[0] || '')} ${d.first_publish_year || ''}</small></button>`).join('') : '<p class="muted">Không tìm thấy bìa — thử thêm tên tác giả, hoặc dán URL ảnh.</p>';
            $$('.olr', w).forEach(x => x.onclick = () => {
              const d = docs[+x.dataset.i];
              b.cover = `https://covers.openlibrary.org/b/id/${d.cover_i}-L.jpg`;
              $('#bCoverU', w).value = b.cover;
              if (!$('#bAuthor', w).value) $('#bAuthor', w).value = (d.author_name || [])[0] || '';
              if (!$('#bYear', w).value) $('#bYear', w).value = d.first_publish_year || '';
              if (!$('#bPages', w).value && d.number_of_pages_median) $('#bPages', w).value = d.number_of_pages_median;
              if (!$('#bIsbn', w).value && d.isbn) $('#bIsbn', w).value = d.isbn[0];
              $$('.olr', w).forEach(y => y.classList.toggle('on', y === x)); refreshCover();
            });
          } catch (err) { toast('Không kết nối được Open Library', 'err'); }
          btn.disabled = false; btn.textContent = '🔎 Tìm bìa & thông tin';
        };
        $('#bAiRegion', w).onclick = async e => {
          const o = await AI.withSpinner(e.currentTarget, () => AI.json({ prompt: `Sách "${$('#bTitle', w).value}" của ${$('#bAuthor', w).value}. Tác giả thuộc quốc gia nào, và thuộc vùng nào trong danh sách id sau: ${REGIONS.map(r => r.id + '=' + r.name).join(', ')}. Đồng thời thể loại ngắn gọn. Trả về {"country":"","region":"<id>","genre":""}` }));
          if (o) { $('#bCountry', w).value = o.country || ''; $('#bRegion', w).value = o.region || ''; if (!$('#bGenre', w).value) $('#bGenre', w).value = o.genre || ''; }
        };
      },
      actions: [...(book ? [{ label: '🗑 Xoá', cls: 'danger', onClick: async () => { if (await confirmBox('Xoá sách khỏi kệ?')) { Store.remove('books', b.id); Router.go('/sach'); } } }] : []), { label: 'Huỷ' }, {
        label: '📚 Đặt lên kệ', cls: 'pri', onClick: w => {
          const t = $('#bTitle', w).value.trim(); if (!t) { toast('Cần tên sách', 'err'); return false; }
          const st = $('#bStatus', w).value;
          if (st === 'reading' && !b.start) b.start = today();
          if (st === 'done' && !b.end) { b.end = today(); Activity.add('book', 10); }
          Object.assign(b, { title: t, author: $('#bAuthor', w).value.trim(), year: $('#bYear', w).value, region: $('#bRegion', w).value, country: $('#bCountry', w).value, genre: $('#bGenre', w).value, pages: +$('#bPages', w).value || '', status: st, isbn: $('#bIsbn', w).value, cover: $('#bCoverU', w).value.trim() || (b.cover?.startsWith('data:') ? b.cover : '') });
          if (b.cover !== cv0) delete b.drawn;
          Store.upsert('books', b); toast('Đã đặt lên kệ 📚'); after && after();
        }
      }]
    });
  },

  detail(view, id) {
    const b = Store.find('books', id); if (!b) return Router.go('/sach');
    const r = regOf(b.region) || { name: 'Chưa xếp vùng', color: '#ddd', c: 'ghost' };
    b.quotes = b.quotes || [];
    view.innerHTML = `
    <div class="page book-page" style="--rc:${r.color}">
      <a class="back" href="#/sach">‹ Thư viện</a>
      <div class="bk-top">
        <div class="bk-cover tape">${Books.shelfCover(b)}<span class="bk-cre bob">${Art.creature(r.c, { size: 70, mood: 'joy' })}</span><button class="btn sm bk-chg" id="bkCover">🖼 Đổi bìa</button></div>
        <div class="bk-info">
          <div class="kicker">${r.name}${b.country ? ' · ' + esc(b.country) : ''}</div>
          <h1>${esc(b.title)}</h1>
          <p class="bk-author">${esc(b.author || '')} ${b.year ? '· ' + esc(b.year) : ''}</p>
          <div class="bk-tags">${b.genre ? `<span class="tag">${esc(b.genre)}</span>` : ''}${b.pages ? `<span class="tag">${b.pages} trang</span>` : ''}${b.isbn ? `<span class="tag">ISBN ${esc(b.isbn)}</span>` : ''}</div>
          <div class="seg" id="bkSt">${BSTATUS.map(s => `<button data-s="${s[0]}" class="${b.status === s[0] ? 'on' : ''}">${s[1]}</button>`).join('')}</div>
          <div class="egg-rate" id="bkRate" title="Chấm điểm bằng trứng">${[1, 2, 3, 4, 5].map(i => `<span data-v="${i}" class="${i <= (b.rating || 0) ? 'on' : ''}">🥚</span>`).join('')}</div>
          <div class="row2 bk-dates"><label>Bắt đầu <input type="date" class="inp sm" id="bkStart" value="${b.start || ''}"></label><label>Xong <input type="date" class="inp sm" id="bkEnd" value="${b.end || ''}"></label></div>
          ${b.pages ? `<div class="bk-prog"><label>Đang ở trang <input type="number" class="inp sm" id="bkPage" value="${b.page || 0}" min="0" max="${b.pages}"> / ${b.pages}</label><div class="goal"><i style="width:${Math.min(100, (b.page || 0) / b.pages * 100)}%"></i></div></div>` : ''}
          <div class="row"><a class="btn pri" href="#/tau/${b.id}">Lên chuyến tàu của cuốn này</a><button class="btn" id="bkEdit">✎ Sửa thông tin</button><a class="btn" href="#/doc/sach/${b.id}">👁 Đọc review (chế độ đọc)</a><button class="btn" id="bkAi">✦ AI gợi ý câu hỏi thảo luận</button></div>
        </div>
      </div>
      <div class="bk-cols">
        <section class="bk-review"><h2>✍️ Review của tôi</h2><div id="bkEd"></div></section>
        <aside class="bk-side">
          <h3>❝ Câu trích</h3>
          <div id="bkQuotes"></div>
          <textarea class="inp" id="bkQ" rows="3" placeholder="Chép một câu hay… (kèm số trang)"></textarea>
          <div class="row"><input class="inp sm" id="bkQp" placeholder="trang"><button class="btn sm pri" id="bkQadd">＋ Lưu câu</button></div>
          <h3>🔗 Sách cùng vùng</h3>
          <div class="mini-shelf">${Store.list('books').filter(x => x.region === b.region && x.id !== b.id).slice(0, 8).map(x => `<a href="#/sach/${x.id}" title="${esc(x.title)}">${Books.shelfCover(x)}</a>`).join('') || '<span class="muted">Chưa có.</span>'}</div>
        </aside>
      </div>
    </div>`;
    const save = () => Store.upsert('books', b);
    Editor.mount($('#bkEd'), {
      html: b.content || `<h3>Cảm nhận chung</h3><p>…</p><h3>Điều đọng lại</h3><p>…</p>${Blocks.rating()}`,
      onChange: h => { b.content = h; save(); }, context: () => `Review sách "${b.title}" của ${b.author}`
    });
    $$('#bkSt button').forEach(x => x.onclick = () => {
      b.status = x.dataset.s; $$('#bkSt button').forEach(y => y.classList.toggle('on', y === x));
      if (b.status === 'reading' && !b.start) { b.start = today(); $('#bkStart').value = b.start; }
      if (b.status === 'done' && !b.end) { b.end = today(); $('#bkEnd').value = b.end; Activity.add('book', 10); toast('Thêm một con tem vào hộ chiếu! 🛂'); }
      save();
    });
    $$('#bkRate span').forEach(s => s.onclick = () => { b.rating = +s.dataset.v; $$('#bkRate span').forEach(x => x.classList.toggle('on', +x.dataset.v <= b.rating)); save(); });
    $('#bkStart').onchange = e => { b.start = e.target.value; save(); };
    $('#bkEnd').onchange = e => { b.end = e.target.value; save(); };
    $('#bkPage') && ($('#bkPage').onchange = e => { b.page = +e.target.value; save(); Books.detail(view, id); });
    $('#bkCover').onclick = () => Books.coverBox(b, () => Books.detail(view, id));
    $('#bkEdit').onclick = () => Books.form(b, () => Books.detail(view, id));
    $('#bkAi').onclick = async e => {
      const o = await AI.withSpinner(e.currentTarget, () => AI.ask({ prompt: `Cuốn "${b.title}" của ${b.author}. Đưa ra: bối cảnh ngắn của tác phẩm, 6 câu hỏi thảo luận sâu (văn học, triết học, lịch sử), và 3 cuốn sách liên quan nên đọc tiếp (khác vùng văn hoá).`, effort: 'medium' }));
      if (o) modal({ title: '✦ Gợi ý thảo luận', wide: true, body: `<div class="ai-out">${esc(o).replace(/\n/g, '<br>')}</div>` });
    };
    const drawQ = () => { $('#bkQuotes').innerHTML = b.quotes.map((q, i) => `<blockquote class="bq">${esc(q.t)}${q.p ? `<small>tr. ${esc(q.p)}</small>` : ''}<button data-i="${i}">✕</button></blockquote>`).join(''); };
    drawQ();
    $('#bkQuotes').onclick = e => { const i = e.target.dataset.i; if (i !== undefined) { b.quotes.splice(+i, 1); save(); drawQ(); } };
    $('#bkQadd').onclick = () => {
      const t = $('#bkQ').value.trim(); if (!t) return;
      b.quotes.push({ t, p: $('#bkQp').value }); save(); drawQ();
      Store.upsert('quotes', { id: uid(), text: t, source: `${b.title} — ${b.author}${$('#bkQp').value ? ', tr.' + $('#bkQp').value : ''}`, ref: '#/sach/' + b.id });
      $('#bkQ').value = ''; $('#bkQp').value = '';
    };
  },

  read(view, id) {
    const b = Store.find('books', id); if (!b) return Router.go('/sach');
    return Reader.open(view, {
      doc: b, back: '#/sach/' + b.id, kind: 'book',
      meta: `<span class="chip-c">📚 Review sách</span> <span>${esc(b.author || '')}</span> <span class="eggs">${'🥚'.repeat(b.rating || 0)}</span>`,
      onSave: d => Store.upsert('books', d)
    });
  }
};
