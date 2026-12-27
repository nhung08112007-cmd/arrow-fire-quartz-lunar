/* Toasty — Reading nook (góc văn chương, đọc .epub của người dùng), lộ trình 12 tuần. Nạp cuối cùng, gọi Toasty.boot(). */
(() => {
'use strict';
const { $, $$, esc, app, S, SK, dayKey, save, done, toast, quiz, stopAll, speak, canTalk, inspect, Rec, AIx, PAGES, files, qOk, hash } = Toasty, K = Toasty.kit;

/* ---------- tranh nhỏ cho từng trang sách ---------- */
const P = c => `fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, W = `fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
const PIC = {
  candle: ['#8E93B8', `<path ${P('#5E6390')} d="M26 14h68v84H26Z"/><path ${P('#FBE18F')} d="M34 22h52v68H34Z"/><path ${W} d="M60 22v68M34 56h52"/><path ${P('#fffdf8')} d="M42 72h9v18h-9ZM69 72h9v18h-9Z"/><path ${P('#E8A87C')} d="M46 70q-6 -8 0 -14q7 6 0 14ZM73 70q-6 -8 0 -14q7 6 0 14Z"/>`],
  lamp: ['#A9A7CC', `<path ${P('#8A6A52')} d="M57 46h7v58h-7Z"/><path ${P('#8A6A52')} d="M48 102h25v8H48Z"/><path ${P('#FBE18F')} d="M46 22h28l-5 26H51Z"/><path ${P('#8A6A52')} d="M43 22l17 -12l17 12Z"/><path fill="#FBE18F" opacity=".35" d="M51 48L20 104h80L69 48Z"/><path ${P('#E3C3B0')} d="M2 60h26v48H2ZM94 52h26v56H94Z"/><path ${P('#FBE18F')} d="M10 72h9v11h-9ZM102 66h9v11h-9Z"/>`],
  cup: ['#F5D0D5', `<path ${P('#FBE18F')} d="M36 26h48q2 34 -24 38q-26 -4 -24 -38Z"/><path ${W} d="M60 64v26M44 96q16 -10 32 0"/><path ${P('#FBE18F')} d="M42 92h36v9H42Z"/><path ${P('#D9826B')} d="M60 50q-14 -9 -8 -16q5 -4 8 2q3 -6 8 -2q6 7 -8 16Z"/><path ${W} d="M20 30l6 4M100 30l-6 4M16 52h7M104 52h-7"/>`],
  jar: ['#8E93B8', `<path ${P('#C4D1BC')} d="M42 40q-16 34 4 60h28q20 -26 4 -60Z"/><path ${P('#F5D0D5')} d="M40 30h40v11H40Z"/><path ${W} d="M40 62q10 -8 20 0t21 0M41 76q10 -8 20 0t20 0"/><path ${P('#FBE18F')} d="M94 20q4 9 12 10q-8 3 -12 12q-4 -9 -12 -12q8 -1 12 -10Z"/>`],
  window: ['#F6CFA6', `<path ${P('#fffdf8')} d="M24 12h72v84H24Z"/><path ${P('#C7B5D6')} d="M32 20h56v68H32Z"/><path ${W} d="M60 20v68M32 52h56"/><path ${P('#F5D0D5')} d="M20 10h30q2 46 -22 62h-8ZM100 10H70q-2 46 22 62h8Z"/><path ${P('#8A6A52')} d="M16 96h88v9H16Z"/>`],
  boat: ['#B9CBD6', `<path ${P('#8A6A52')} d="M18 66h86l-14 26H32Z"/><path ${P('#fffdf8')} d="M36 46h46v20H36Z"/><path ${P('#D9826B')} d="M50 22h15v24H50Z"/><circle cx="46" cy="56" r="4" ${P('#FBE18F')}/><circle cx="60" cy="56" r="4" ${P('#FBE18F')}/><circle cx="74" cy="56" r="4" ${P('#FBE18F')}/><path ${W} d="M8 98q9 -8 18 0t18 0t18 0t18 0t18 0t16 0M70 18q8 -10 18 -4q10 -4 14 5"/>`],
  leaf: ['#F3C09B', `<path ${P('#FBE18F')} d="M60 14c30 14 34 50 0 78c-34 -28 -30 -64 0 -78Z"/><path ${W} d="M60 26v82M60 48l14 -10M60 48L46 38M60 68l17 -12M60 68L43 56"/>`],
  apple: ['#DDE3C8', `<path ${P('#D9826B')} d="M60 40c-34 -18 -46 20 -28 48c10 14 20 12 28 7c8 5 18 7 28 -7c18 -28 6 -66 -28 -48Z"/><path ${W} d="M60 40q-2 -14 6 -22"/><path ${P('#9DB18F')} d="M66 24q14 -12 24 -2q-12 10 -24 2Z"/><path ${W} d="M48 66v2M72 66v2M55 75q5 5 10 0"/>`],
  train: ['#8E93B8', `<path ${P('#4E5478')} d="M-4 92q60 -34 130 -10v40H-4Z"/><path ${P('#8A6A52')} d="M16 58h22v22H16ZM42 58h22v22H42Z"/><path ${P('#D9826B')} d="M68 58h26q12 2 12 22H68Z"/><circle cx="102" cy="70" r="7" ${P('#FBE18F')}/><path ${P('#8A6A52')} d="M78 42h9v16h-9Z"/><path ${W} d="M82 34q-12 -10 -24 -4q-12 -8 -22 0M12 84h98"/>`],
  snow: ['#9AA6C8', `<path ${P('#fffdf8')} d="M-4 84q30 -18 60 -4q34 -16 70 2v40H-4Z"/><path ${W} stroke-width="4" d="M34 88V62M24 70h20M84 86V58M74 68h20"/><g fill="#fffdf8">${[[14, 18], [38, 32], [62, 14], [88, 30], [106, 14], [22, 50], [58, 48], [104, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500"/>`).join('')}</g>`],
  flame: ['#F5D0D5', `<path ${P('#fffdf8')} d="M12 84q24 -14 48 0q24 -14 48 0v18q-24 -12 -48 0q-24 -12 -48 0Z"/><path ${W} d="M60 84v18"/><path ${P('#E8A87C')} d="M60 78c-30 -10 -18 -38 -4 -62c2 12 8 14 12 18c18 20 14 38 -8 44Z"/><path ${P('#FBE18F')} d="M60 76c-14 -8 -8 -20 0 -30c10 12 14 22 0 30Z"/>`],
  tree: ['#C7B5D6', `<path ${P('#9DB18F')} d="M-4 90q50 -26 130 -6v40H-4Z"/><path ${P('#8A6A52')} d="M52 90q4 -26 -2 -44l10 -6q4 24 3 48Z"/><path ${P('#7F8C7B')} d="M50 50c-22 2 -22 -22 -4 -24c2 -18 34 -18 38 -4c22 0 24 20 6 24c-8 8 -24 8 -40 4Z"/><circle cx="24" cy="22" r="9" ${P('#FBE18F')}/>`],
  tiger: ['#7F8C7B', `<path ${P('#E8A87C')} d="M30 34q-8 -20 10 -14l8 6q12 -4 24 0l8 -6q18 -6 10 14q10 14 6 32q-10 26 -36 26t-36 -26q-4 -18 6 -32Z"/><path ${P('#fffdf8')} d="M46 66q14 -8 28 0q4 18 -14 20q-18 -2 -14 -20Z"/><path ${W} stroke-width="4" d="M60 24v12M50 26l2 9M70 26l-2 9M27 52l10 3M27 63l10 0M93 52l-10 3M93 63l-10 0"/><circle cx="46" cy="52" r="4" fill="${INK}"/><circle cx="74" cy="52" r="4" fill="${INK}"/><path ${W} d="M56 68h8M60 68v5q-5 6 -9 2M60 73q5 6 9 2"/>`],
  letter: ['#DDE3C8', `<path ${P('#fffdf8')} d="M20 34h72v50H20Z"/><path ${W} d="M20 36l36 28l36 -28"/><path ${P('#E8A87C')} d="M88 100c-22 -6 -14 -28 -4 -44c2 9 6 10 9 13c13 14 10 27 -5 31Z"/><path ${P('#FBE18F')} d="M88 98c-9 -5 -5 -13 0 -19c7 7 9 14 0 19Z"/>`],
  book: ['#FBE18F', `<path ${P('#fffdf8')} d="M12 34q24 -12 48 0q24 -12 48 0v56q-24 -12 -48 0q-24 -12 -48 0Z"/><path ${W} d="M60 34v56M24 46q12 -4 24 0M24 58q12 -4 24 0M72 46q12 -4 24 0M72 58q12 -4 24 0"/>`]
};
const pic = k => { const [bg, g] = PIC[k] || PIC.book; return `<svg viewBox="0 0 120 112" aria-hidden="true"><rect width="120" height="112" fill="${bg}"/><g filter="url(#crayon)">${g}</g></svg>`; };

/* ---------- đọc .epub ngay trong trình duyệt ---------- */
async function unzip(file) {
  const buf = await file.arrayBuffer(), v = new DataView(buf), u8 = new Uint8Array(buf); let e = buf.byteLength - 22;
  while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw 'tệp .epub bị hỏng';
  const map = new Map(); let p = v.getUint32(e + 16, true);
  for (let i = v.getUint16(e + 10, true); i > 0; i--) { if (v.getUint32(p, true) !== 0x02014b50) throw 'tệp .epub bị hỏng'; const nl = v.getUint16(p + 28, true); map.set(new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl)), { m: v.getUint16(p + 10, true), z: v.getUint32(p + 20, true), o: v.getUint32(p + 42, true) }); p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
  return async name => { const f = map.get(name) || map.get(decodeURIComponent(name)); if (!f) return ''; const s = f.o + 30 + v.getUint16(f.o + 26, true) + v.getUint16(f.o + 28, true), d = u8.subarray(s, s + f.z); return f.m === 0 ? new TextDecoder().decode(d) : new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(); };
}
const xml = t => { const d = new DOMParser().parseFromString(t, 'application/xhtml+xml'); return d.getElementsByTagName('parsererror').length ? new DOMParser().parseFromString(t, 'text/html') : d; };
const tags = (d, n) => [...d.getElementsByTagNameNS('*', n)];
K.epub = async file => {
  if (!window.DecompressionStream) throw 'trình duyệt này quá cũ để mở .epub';
  const get = await unzip(file), opfPath = tags(xml(await get('META-INF/container.xml')), 'rootfile')[0]?.getAttribute('full-path'); if (!opfPath) throw 'không thấy nội dung sách';
  const opf = xml(await get(opfPath)), base = opfPath.replace(/[^/]*$/, ''), man = new Map(tags(opf, 'item').map(i => [i.getAttribute('id'), i.getAttribute('href')])), pages = [];
  for (const r of tags(opf, 'itemref')) {
    const href = man.get(r.getAttribute('idref')); if (!href) continue; const path = new URL(base + href.split('#')[0], 'http://x/').pathname.slice(1), d = xml(await get(path)), B = ['p', 'h1', 'h2', 'h3', 'h4', 'li', 'blockquote', 'div'];
    const els = B.flatMap(n => tags(d, n)).filter(x => !B.some(n => x.getElementsByTagNameNS('*', n).length)), set = new Set(els), all = [...d.getElementsByTagName('*')].filter(x => set.has(x));
    let title = '', cur = [], n = 0; const flush = () => { if (n > 40) pages.push({ t: title, p: cur }); cur = []; n = 0; };
    for (const x of all) { const t = x.textContent.replace(/\s+/g, ' ').trim(); if (!t || /^\S+\.(com|org|net)$/i.test(t)) continue; if (!title && t.length < 90 && !cur.length) { title = t; continue; } cur.push(t); n += t.split(' ').length; if (n > 650) flush(); }
    flush();
  }
  if (!pages.length) throw 'không đọc được chữ trong sách (có thể sách bị khoá)';
  return { kind: 'book', title: tags(opf, 'title')[0]?.textContent.trim() || file.name.replace(/\.\w+$/, ''), by: tags(opf, 'creator')[0]?.textContent.trim() || '', pages };
};

/* ---------- đọc thành tiếng cả bài ---------- */
let reading = 0; const hush = () => { reading++; if (canTalk) speechSynthesis.cancel(); };
async function readAloud(btn, ps) {
  if (btn.dataset.on) { hush(); return; }
  const me = ++reading; btn.dataset.on = 1; btn.textContent = 'Stop reading';
  for (const p of ps) { for (const s of p.textContent.match(/[^.!?;]+[.!?;]*[”’]?\s*/g) || []) { if (me !== reading || !btn.isConnected) break; p.classList.add('now'); if (!/\w/.test(s)) continue; if (!await speak(s.trim().replace(/^—/, ''), 'B', .85) && me === reading) { toast('Trình duyệt này không có giọng đọc'); reading++; break; } } p.classList.remove('now'); if (me !== reading) break; }
  delete btn.dataset.on; btn.textContent = 'Read aloud';
}

/* ---------- trang đọc dùng chung ---------- */
const words = (t, hl, c) => esc(t).split(/(\s+)/).map(w => /\S/.test(w) ? `<w data-n="${c.n}" class="${hl.has(c.n++) ? 'hl' : ''}">${w}</w>` : w).join('');
function wire(id) {
  const art = $('.passage'), hl = new Set(S.hl[id] || []);
  K.tapWords(art, e => { const w = e.target.closest('w'); if (!w) return; const k = +w.dataset.n; w.classList.toggle('hl') ? hl.add(k) : hl.delete(k); S.hl[id] = [...hl]; save(); });
  $('#ra').onclick = e => readAloud(e.target, $$('.lit > p', art));
}
const STORIES = [...new Set(LIBRARY.filter(x => x.st).map(x => x.st))].map(k => ({ k, parts: LIBRARY.filter(x => x.st === k) })), isRead = x => !!Rec.get('TS:lib:' + x.id)?.done, wc = x => x.text.join(' ').split(' ').length, mins = x => Math.max(2, Math.round(wc(x) / 110)), workOf = x => x.st ? `${x.work}, part ${x.n} of ${x.of}` : x.work;
const lrec = id => Rec.get('TS:lib:' + id, { kind: 'tslib', n: {} });
/* đang đọc dở truyện nào thì mời phần kế của truyện đó */
const nextPage = () => LIBRARY.find(x => x.st && x.st === S.last.lit && !isRead(x)) || LIBRARY.find(x => !Rec.get('TS:lib:' + x.id)?.done) || LIBRARY[new Date().getDate() % LIBRARY.length];
const shelfCard = x => `<a class="leafc" href="#library-${x.id}"><span class="leafp">${pic(x.pic)}</span><span class="leaft"><b>${esc(x.title)}</b><small>${esc(x.work)}</small><em>${isRead(x) ? 'read' : mins(x) + ' min'}</em></span></a>`;
const partChips = (ps, now) => `<nav class="parts" aria-label="Parts">${ps.map(x => `<a href="#library-${x.id}" class="${isRead(x) ? 'on' : ''}" ${x === now ? 'aria-current="page"' : ''} title="${esc(x.title)}" aria-label="Part ${x.n}: ${esc(x.title)}${isRead(x) ? ', read' : ''}">${x.n}</a>`).join('')}</nav>`;
const SAY = { sisters: 'Một cậu bé, một vị linh mục vừa mất, và những lời thì thầm.', araby: 'Mối tình đầu và một hội chợ sắp đóng cửa.', eveline: 'Đi hay ở lại, trong một buổi tối.', cloud: 'Người mơ làm thi sĩ gặp lại bạn cũ thành đạt.', case: 'Người đàn ông ngăn nắp và cái giá của sự ngăn nắp.', dead: 'Một bữa tiệc đêm đông, một bài hát cũ. Truyện dài và đẹp nhất của tập.' };
const storyCard = ({ k, parts }) => { const n = parts.filter(isRead).length, go = parts.find(x => !isRead(x)) || parts[0], m = parts.reduce((s, x) => s + mins(x), 0); return `<article class="card storyc"><span class="leafp">${pic(parts[0].pic)}</span><div><h3>${esc(parts[0].work)}</h3><p>${SAY[k]}</p><p class="small mute">${parts.length} parts, about ${m < 60 ? m + ' min' : (m / 60).toFixed(1) + ' hours'} in all</p>${partChips(parts)}<p class="row"><a class="btn go" href="#library-${go.id}">${n === parts.length ? 'Read it again' : n ? 'Go on, part ' + go.n : 'Start reading'}</a></p></div></article>`; };
const nookArt = () => roomArt([...new Set([...S.own, 'room:lamp', 'room:books', 'room:tea', 'room:rug'])], { hat: 'night', neck: S.wear.neck, off: [] }, 21);

async function shelf() {
  const mine = (await files()).filter(f => f.kind === 'book'), rest = LIBRARY.filter(x => !x.st);
  app.innerHTML = `<section class="nookh"><div class="wrap"><div><h1>The reading nook</h1><p>Sáu truyện trọn vẹn, chia thành từng phần đọc trong 5–10 phút. Phần nào cũng có chú giải, câu hỏi và ghi chú về cách viết.</p><p class="row" style="margin-top:18px"><a class="btn go" href="#library-${nextPage().id}">Read tonight’s page</a><a class="btn" href="#materials">Add my own .epub</a></p></div><div class="room">${nookArt()}</div></div></section>
  <div class="wrap" style="padding-bottom:60px">${mine.length ? `<h2 class="shelfh">My books</h2><div class="leaves">${mine.map(f => `<a class="leafc" href="#library-b${f.id}-${S.last['b' + f.id] || 1}"><span class="leafp">${pic('book')}</span><span class="leaft"><b>${esc(f.title)}</b><small>${esc(f.by)}</small><em>page ${S.last['b' + f.id] || 1} of ${f.pages.length}</em></span></a>`).join('')}</div>` : ''}
   <h2 class="shelfh">Dubliners, James Joyce</h2><p class="mute">Trọn truyện, nguyên văn tiếng Anh, không cắt.</p><div class="stories">${STORIES.map(storyCard).join('')}</div>
   <h2 class="shelfh">Around Literature and Evil</h2><p class="mute">Bài đọc viết mới về Bataille và những nhà văn trong sách của ông. Bản dịch còn bản quyền nên không chép vào đây; muốn đọc trọn, thêm file .epub của bạn.</p><div class="leaves">${rest.map(shelfCard).join('')}</div></div>`;
}
const head = (t, sub, p) => `<section class="lead slim" style="--c:#C7B5D6"><div class="wrap"><div class="lead-t"><a href="#library">Back to the nook</a><h1 style="font-size:clamp(28px,4.200vw,44px)">${esc(t)}</h1><p>${esc(sub)}</p></div><div class="lead-a pagepic">${pic(p)}</div></div></section>`;
function story(x) {
  const key = (x.st ? 'st' : 'lib') + x.id, sibs = x.st ? LIBRARY.filter(y => y.st === x.st) : [], ask = x.write || 'Chép lại một câu bạn thích trong phần này, rồi viết 3–4 câu tiếng Anh nói vì sao bạn thích nó.'; if (x.st) { S.last.lit = x.st; save(); }
  const r = lrec(x.id), hl = new Set(S.hl[key] || []), c = { n: 0 }, i = LIBRARY.indexOf(x), nx = LIBRARY[i + 1], more = !!nx && !!x.st && nx.st === x.st; r.n = r.n || {}; K.gl = Object.fromEntries(x.gloss.map(([w, m]) => [Toasty.norm(w), { word: w, meaning: m }]));
  const para = (t, j) => { const verse = x.orig && t.includes(' / ') && (x.st || j < 3), m = !x.orig && t.match(/^([A-H]) (?=\S)/); return `<p class="${verse ? 'verse' : ''}">${m ? `<b class="ltr">${m[1]}</b>` : ''}${verse ? t.split(' / ').map(l => words(l, hl, c)).join('<br>') : words(m ? t.slice(2) : t, hl, c)}</p>`; };
  app.innerHTML = head(x.title, `${workOf(x)}. ${x.by === 'Toasty' ? x.src : x.by + ', ' + x.src}`, x.pic) + (sibs.length ? `<div class="wrap" style="padding-top:22px">${partChips(sibs, x)}</div>` : '') + `<div class="wrap work" style="padding-top:${sibs.length ? 16 : 26}px"><div class="stack"><p class="card introc">${esc(x.intro)}</p>
    <article class="card passage"><div class="lit ${x.orig && /^[A-Z]/.test(x.text[0]) && x.id !== 'tiger' ? 'cap' : ''}">${x.text.map(para).join('')}</div><p class="row" style="padding:0;margin-top:18px"><button class="btn sage" id="ra">Read aloud</button><span class="small mute">Chạm vào từ để tra, tô màu hoặc cất vào hũ.</span></p></article></div>
   <div class="stack"><details class="card" open><summary><b class="sumh">Words to know</b></summary><dl class="gl">${x.gloss.map(([w, m]) => `<div><dt>${esc(w)}</dt><dd>${esc(m)}</dd></div>`).join('')}</dl></details>
    <section class="card dots"><h2>Questions</h2><div id="qz"></div></section></div></div>
   <div class="wrap work" style="padding-bottom:60px"><section class="card" style="background:var(--butter)"><h2>How it is written</h2><p style="margin-top:10px">${esc(x.note)}</p>${x.talk ? `<h3 style="margin-top:22px">Talk about it</h3><ul class="list">${x.talk.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</section>
    <section class="card"><h2>${x.write ? 'Write after it' : 'Keep a line'}</h2><p style="margin-top:10px">${esc(ask)}</p><textarea class="sheet" id="own" style="min-height:${x.write ? 220 : 130}px;margin-top:14px" aria-label="Your writing">${esc(r.n.text || '')}</textarea><p class="row" style="margin-top:12px"><button class="btn sage" id="fb">Ask Bơ (AI)</button><span class="hand"><span id="owc">0</span> words</span></p><div id="fbo">${r.n.fb ? `<p class="why">${AIx.md(r.n.fb)}</p>` : ''}</div>
     <p class="row" style="margin-top:18px"><button class="btn go" id="fin">${more ? `Done, on to part ${x.n + 1}` : r.done ? 'Read again, done' : x.st ? 'The end, close the book' : 'Turn the page'}</button>${nx && !more ? `<a class="btn" href="#library-${nx.id}">Next: ${esc(nx.title)}</a>` : ''}</p></section></div>`;
  wire(key); quiz($('#qz'), (x.st ? 'st-' : 'lib-') + x.id, x.qs, 'reading');
  const ta = $('#own'), cnt = () => $('#owc').textContent = inspect(ta.value).n; cnt(); ta.oninput = () => { r.n.text = ta.value; Rec.put(r); cnt(); };
  $('#fb').onclick = e => { const v = ta.value.trim(); if (inspect(v).n < 15) return toast('Viết thêm chút nữa rồi hãy hỏi Bơ nhé'); AIx.run(e.target, async A => { const t = await A.ask({ system: 'Bạn là giáo viên viết tiếng Anh, dạy người Việt trình độ B2–C1, yêu văn học. Góp ý bằng tiếng Việt, ấm áp và cụ thể: 1) một điểm hay, trích nguyên câu; 2) tối đa 4 lỗi ngôn ngữ kèm bản sửa; 3) một gợi ý về nhịp hoặc hình ảnh, liên hệ với đoạn văn vừa đọc. Dưới 200 từ.', prompt: `Vừa đọc: ${x.title} (${x.work}).\nĐề: ${ask}\n\nBài viết: ${v}` }); r.n.fb = t; Rec.put(r); if ($('#fbo')) $('#fbo').innerHTML = `<p class="why">${AIx.md(t)}</p>`; }); };
  $('#fin').onclick = () => { const first = !r.done; r.done = Date.now(); Rec.put(r); done('reading', first ? 20 : 5); if (first && !more) K.party(); location.hash = more ? 'library-' + nx.id : 'library'; };
}
function bookPage(f, n) {
  n = Math.min(Math.max(1, n || 1), f.pages.length); K.gl = null; const g = f.pages[n - 1], id = `b${f.id}-${n}`, qid = 'bk' + hash(g.p.join('')), hl = new Set(S.hl[id] || []), c = { n: 0 }; S.last['b' + f.id] = n; save();
  const turn = `<p class="row" style="justify-content:space-between;margin:18px 0 0">${n > 1 ? `<a class="btn" href="#library-b${f.id}-${n - 1}">Previous page</a>` : '<span></span>'}<label class="row" for="jump">Page <input class="inp jump" id="jump" type="number" min="1" max="${f.pages.length}" value="${n}"> of ${f.pages.length}</label>${n < f.pages.length ? `<a class="btn go" href="#library-b${f.id}-${n + 1}">Next page</a>` : '<span class="hand">the end~</span>'}</p>`;
  app.innerHTML = head(g.t || f.title, `${f.title}${f.by ? ', ' + f.by : ''}`, 'book') + `<div class="wrap work" style="padding-top:26px;padding-bottom:60px"><div><article class="card passage"><div class="lit">${g.p.map(t => `<p>${words(t, hl, c)}</p>`).join('')}</div><p class="row" style="padding:0;margin-top:18px"><button class="btn sage" id="ra">Read aloud</button></p></article>${turn}</div>
   <section class="card dots"><h2>Questions</h2><div id="qz"><p style="margin-top:12px">Sách nằm trong trình duyệt của bạn. Nhờ AI soạn câu hỏi thì trang này được gửi tới dịch vụ AI bạn đã chọn trong Cài đặt.</p><p class="row" style="margin-top:14px"><button class="btn sage" id="bake">Bake questions (AI)</button><button class="btn go" id="rd">Mark as read</button></p></div></section></div>`;
  wire(id); $('#jump').onchange = e => location.hash = `library-b${f.id}-${Math.min(Math.max(1, +e.target.value || 1), f.pages.length)}`;
  const show = () => { $('#qz').innerHTML = ''; quiz($('#qz'), qid, S.baked[qid], 'reading'); };
  if (S.baked[qid]) return show(); $('#rd').onclick = () => done('reading', 5);
  $('#bake').onclick = e => AIx.run(e.target, async A => { const o = await A.json({ system: 'Bạn soạn câu hỏi đọc hiểu văn học cho người Việt học tiếng Anh C1. Dựa CHỈ vào đoạn văn, soạn 6 câu bằng tiếng Anh: 2 "tfng", 3 "mcq" (4 lựa chọn; có câu về giọng văn hoặc hàm ý), 1 "gap" (1 từ lấy nguyên văn, câu có ___). "why" bằng tiếng Việt, trích cụm từ làm bằng chứng. Trả JSON: {"qs":[{"t":"tfng","q":"…","a":"T|F|NG","why":"…"},{"t":"mcq","q":"…","o":["…"],"a":0,"why":"…"},{"t":"gap","q":"… ___ …","a":["…"],"why":"…"}]}', prompt: g.p.join('\n\n').slice(0, 14000), maxTokens: 3000 }); const qs = K.arr(o.qs).filter(qOk); if (!qs.length) throw new Error('AI chưa soạn được câu hợp lệ, thử lại nhé'); S.baked[qid] = qs; save(); if ($('#bake')) show(); });
}
PAGES.library = async (id, n) => {
  hush(); if (!id) return shelf(); const x = LIBRARY.find(y => y.id === id); if (x) return story(x);
  const f = (await files()).find(y => y.kind === 'book' && 'b' + y.id === id); return f ? bookPage(f, +n) : shelf();
};
addEventListener('hashchange', hush);

/* ---------- lộ trình 12 tuần: ghép unit trong sách của người học với bài ở đây ---------- */
const GR = ['Present tenses', 'Past tenses 1', 'Present perfect', 'Past tenses 2', 'Future 1', 'Future 2', 'Countable and uncountable nouns', 'Referring to nouns', 'Pronouns and referencing', 'Adjectives and adverbs', 'Comparing things', 'The noun phrase', 'Modals 1', 'Modals 2', 'Reported speech', 'Verb + verb patterns', 'Conditionals 1', 'Conditionals 2', 'Prepositions', 'Relative clauses', 'Ways of organising texts', 'The passive', 'Linking ideas', 'Showing your position', 'Nominalisation'];
/* [unit Grammar for IELTS, bài ngữ pháp ở đây, bài văn: 'truyện từ-phần tới-phần' hoặc id]; chủ đề và unit từ vựng lấy từ TOPICS cùng số thứ tự */
const WEEKS = [
  [[1, 2], ['workshop-4', 'foundation-3'], ['sisters 1 4']], [[3, 4], ['workshop-7', 'b2c1-1'], ['cloud 1 6']], [[5, 6], ['workshop-3'], ['araby 1 3']], [[7, 8], ['workshop-1', 'workshop-2'], ['eveline 1 2']],
  [[9, 10], ['workshop-6', 'workshop-16'], ['innocent', 'tiger']], [[11, 12], ['workshop-12', 'workshop-15'], ['case 1 5']], [[13, 14], ['workshop-14'], ['heath']], [[15, 16], ['workshop-17', 'b2c1-5'], ['dead 1 5']],
  [[17, 18], ['workshop-10'], ['dead 6 9']], [[19, 20], ['workshop-5', 'workshop-9', 'workshop-11'], ['kafka', 'dead 10 12']], [[21, 22], ['workshop-13'], ['dead 13 16']], [[23, 24, 25], ['workshop-8', 'workshop-18', 'exam-3'], ['dead 17 19']]
];
/* các unit không gắn với một chủ đề đời sống: vẫn ghép hai cuốn theo điểm chung */
const DRAWER = [
  ['How words combine', [85, 86, 87, 88, 92], [1, 2, 3]], ['Metaphor, idioms, phrasal verbs', [93, 94, 95], [6, 10]], ['Formal or friendly', [84, 97, 98], [5]], ['Space, time and sound', [59, 60, 63], [46, 47]],
  ['Weight, number and quantity', [64, 71], [50, 54]], ['Easy and difficult', [69], [48, 49]], ['Making, starting, stopping', [], [8, 52]], ['Stronger, softer, vaguer', [82, 83, 96], [7]],
  ['Everyday conversation', [72, 73, 74, 75, 76, 77], [57]], ['Tricky words', [90, 91], []]
];
PAGES.plan = () => {
  const r = Rec.get('TS:plan', { kind: 'tsplan', n: {} }); r.n = r.n || {};
  const gl = x => { const [b, n] = x.split('-'); return [`GC:${K.BOOKS[b].pack}:${n}`, `${K.BOOKS[b].title}, lesson ${n}`]; };
  const items = (w, i) => [...w[0].map(u => 'g' + u), ...K.TOPICS[i].v.map(u => 'V' + u), ...K.TOPICS[i].c.map(u => 'C' + u)];
  const auto = (w, i) => [...w[1].map(x => { const [k, t] = gl(x); return [!!Rec.get(k)?.done, t, '#grammar-' + x]; }), [null, `Word jar: ${K.TOPICS[i].t}`, '#vocabulary', 'topic:' + i], ...w[2].map(x => { const [st, a, b] = x.split(' '), ps = a ? LIBRARY.filter(y => y.st === st && y.n >= a && y.n <= b) : [LIBRARY.find(y => y.id === st)], go = ps.find(y => !isRead(y)); return [!go, a ? `${ps[0].work}, ${a === '1' && +b === ps[0].of ? 'the whole story' : `parts ${a}–${b}`}` : ps[0].title, '#library-' + (go || ps[0]).id]; })];
  const chips = (p, us, i, l) => us.length ? `<div class="ub"><b>${l}</b><span>${us.map(u => `<label class="uc"><input type="checkbox" data-k="${p + u}" data-i="${i}" ${r.n[p + u] ? 'checked' : ''} aria-label="${l}, unit ${u}"><i>${u}</i></label>`).join('')}</span></div>` : '';
  const pair = (v, c, i) => `<div class="pairb">${chips('V', v, i, 'Vocabulary in Use')}${chips('C', c, i, 'Collocations in Use')}</div>`;
  const score = (w, i) => { const a = items(w, i).map(k => !!r.n[k]), b = auto(w, i).filter(x => x[0] !== null).map(x => x[0]), all = [...a, ...b]; return all.filter(Boolean).length / all.length; };
  const cur = Math.max(0, WEEKS.findIndex((w, i) => score(w, i) < 1));
  app.innerHTML = `<section class="lead" style="--c:#FBE18F"><div class="wrap"><div class="lead-t"><h1>Twelve slow weeks</h1><p>Mỗi tuần một chủ đề. Unit cùng chủ đề của Vocabulary và Collocations nằm chung một ô, học liền nhau; bên cạnh là phần luyện ở Toasty. Lệch tuần cũng không sao.</p><span class="bub">one week, one pot of soup~</span></div><div class="lead-a">${cat({ hat: S.wear.hat || 'chef', neck: S.wear.neck, wear: '#C4D1BC', prop: 'pencil' })}</div></div></section>
  <div class="wrap" style="padding-top:28px;padding-bottom:60px"><div class="stack">${WEEKS.map((w, i) => `<details class="card wkc" ${i === cur ? 'open' : ''}><summary><span class="num" style="--c:${['#F5D0D5', '#C4D1BC', '#FBE18F', '#F6CFA6'][i % 4]}">${i + 1}</span><span class="wkt"><b class="sumh">${K.TOPICS[i].t}</b><span class="bar" style="--c:#C4D1BC"><i data-w="${i}" style="width:${score(w, i) * 100}%"></i></span></span></summary>
    <div class="wk"><div><h3>In your books</h3>${w[0].map(u => `<label class="tickl" for="pg${u}"><input type="checkbox" id="pg${u}" data-k="g${u}" data-i="${i}" ${r.n['g' + u] ? 'checked' : ''}><span>Unit ${u}: ${GR[u - 1]}<small>Grammar for IELTS</small></span></label>`).join('')}${pair(K.TOPICS[i].v, K.TOPICS[i].c, i)}</div>
    <div><h3>In this kitchen</h3>${auto(w, i).map(([d, t, h, deck]) => `<a class="tickl" href="${h}" ${deck ? `data-deck="${deck}"` : ''}><span class="tick ${d ? 'on' : ''}"></span><span>${esc(t)}<small>${h.startsWith('#library') ? 'Reading nook' : deck ? 'Từ đơn, kết hợp từ, cụm nói' : 'Ngữ pháp'}</small></span></a>`).join('')}</div></div></details>`).join('')}
   <details class="card wkc"><summary><span class="num" style="--c:#C7B5D6">+</span><b class="sumh">Any time drawer</b></summary><p class="mute" style="margin-top:12px">Những unit không thuộc riêng chủ đề nào, ghép theo điểm chung của hai cuốn. Rảnh lúc nào học lúc đó.</p><div class="drawer">${DRAWER.map(([t, v, c]) => `<div><h3>${t}</h3>${pair(v, c, '')}</div>`).join('')}</div></details></div></div>`;
  $$('[data-k]').forEach(c => c.onchange = () => { r.n[c.dataset.k] = c.checked ? 1 : 0; Rec.put(r); if (!c.dataset.i) return; const i = +c.dataset.i, s = score(WEEKS[i], i); $(`[data-w="${i}"]`).style.width = s * 100 + '%'; if (s === 1) { toast('A whole week, simmered!'); K.party(); } });
  $$('[data-deck]').forEach(a => a.onclick = () => { S.deck = a.dataset.deck; save(); });
};

/* ---------- trang chủ và Reading: thỉnh thoảng mời một trang văn ---------- */
const home1 = PAGES.home, read1 = PAGES.reading;
PAGES.home = () => {
  home1(); const x = nextPage(), lit = [0, 3, 6].includes(new Date().getDay());
  if (lit) { const ok = LIBRARY.some(y => { const t = Rec.get('TS:lib:' + y.id)?.done; return t && dayKey(new Date(t)) === dayKey(); }); $('.todo').insertAdjacentHTML('beforeend', `<li class="${ok ? 'done' : ''}"><a href="#library-${x.id}"><span class="tick" role="img" aria-label="${ok ? 'done' : 'to do'}"></span><span>Dessert: ${esc(x.title)}<small>${esc(workOf(x))}</small></span></a></li>`); }
  $('.butterband').insertAdjacentHTML('afterend', `<section class="nookh"><div class="wrap"><div><h2>The reading nook</h2><p>Tonight’s page: <b>${esc(x.title)}</b> (${esc(workOf(x))}). ${esc(x.intro)}</p><p class="row" style="margin-top:16px"><a class="btn go" href="#library-${x.id}">Read tonight’s page</a><a class="btn" href="#library">Open the nook</a><a class="btn" href="#plan">See the 12-week plan</a></p></div><a class="room" href="#library" tabindex="-1" aria-hidden="true">${nookArt()}</a></div></section>`);
};
PAGES.reading = async w => {
  await read1(w); const put = () => { if ($('.dessert') || !$('.lead')) return; const x = nextPage(); $('.lead').insertAdjacentHTML('afterend', `<div class="wrap"><a class="dessert" href="#library-${x.id}"><span class="leafp">${pic(x.pic)}</span><span><b>From the bookshelf: ${esc(x.title)}</b><small>${esc(workOf(x))}. Đổi vị bằng vài trang văn, khoảng ${mins(x)} phút.</small></span></a></div>`); };
  put(); new MutationObserver((_, o) => { if (!location.hash.startsWith('#reading')) return o.disconnect(); put(); }).observe(app, { childList: true });
};
Toasty.boot();
})();
