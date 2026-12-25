/* Ghép kho Minna của Chữ-tchi (js/data/minna-n5.js) với hội thoại, bài tập của Kotoba (kotoba/n5-grammar.js)
   thành MN: 26 bài, đúng thứ tự Minna no Nihongo I. Không có dữ liệu bài học ở đây, chỉ có tên món và phần xử lý chữ.
   Chữ dùng chung một kiểu viết với data.js: 食[た]べます */
const kata2hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));   // furigana.js cũng dùng
const MN = (() => {
  /* [biển gỗ, tên Việt, món, tên món] */
  const MENU = [
    ['始[はじ]めに', 'Khai vị', 'manju', 'Bánh bao hấp'], ['自己[じこ]紹介[しょうかい]', 'Giới thiệu', 'taiyaki', 'Bánh cá taiyaki'], ['持[も]ち物[もの]', 'Đồ vật', 'purin', 'Bánh flan purin'], ['場所[ばしょ]', 'Nơi chốn', 'soda', 'Soda kem dưa lưới'],
    ['時間[じかん]', 'Giờ giấc', 'matcha', 'Trà matcha'], ['交通[こうつう]', 'Đi lại', 'onigiri', 'Cơm nắm mang đi đường'], ['食事[しょくじ]', 'Ăn uống', 'ramen', 'Mì ramen'], ['贈[おく]り物[もの]', 'Cho và nhận', 'cake', 'Bánh kem dâu'],
    ['形容詞[けいようし]', 'Tính từ', 'sakuramochi', 'Bánh nếp lá anh đào'], ['好[す]きな物[もの]', 'Thích và giỏi', 'parfait', 'Kem ly parfait'], ['位置[いち]', 'Ở đâu', 'gyoza', 'Há cảo gyoza'], ['数[かず]', 'Đếm', 'dango', 'Bánh trôi xiên'],
    ['比[くら]べる', 'So sánh', 'sushi', 'Sushi cá hồi'], ['希望[きぼう]', 'Mong muốn', 'pancake', 'Bánh kếp mật ong'], ['お願[ねが]い', 'Nhờ vả, thể て', 'curry', 'Cơm cà ri'], ['許可[きょか]', 'Xin phép', 'dorayaki', 'Bánh rán dorayaki'],
    ['順番[じゅんばん]', 'Nối câu', 'takoyaki', 'Bánh bạch tuộc'], ['病気[びょうき]', 'Đi khám, thể ない', 'udon', 'Mì udon trứng'], ['趣味[しゅみ]', 'Khả năng, sở thích', 'omurice', 'Cơm cuộn trứng'], ['経験[けいけん]', 'Trải nghiệm, thể た', 'kakigori', 'Đá bào dâu'], ['会話[かいわ]', 'Nói thân mật', 'melonpan', 'Bánh dưa lưới'],
    ['意見[いけん]', 'Nêu ý kiến', 'tempura', 'Tôm tempura'], ['説明[せつめい]', 'Miêu tả kỹ hơn', 'castella', 'Bánh bông lan castella'], ['道案内[みちあんない]', 'Khi, hễ… thì', 'oden', 'Oden nóng'], ['手伝[てつだ]い', 'Giúp nhau', 'zenzai', 'Chè đậu đỏ'], ['また明日[あした]', 'Nếu… thì', 'daifuku', 'Bánh daifuku'],
  ];
  const HANR = /[一-鿿々]/;

  /* ---------- chia động từ, tính từ (theo kotoba/n5.js) ---------- */
  const ROW = { 'い': 'うわって', 'き': 'くかいて', 'ぎ': 'ぐがいで', 'し': 'すさして', 'ち': 'つたって', 'に': 'ぬなんで', 'び': 'ぶばんで', 'み': 'むまんで', 'り': 'るらって' };
  function conj(masu, pos) {
    if (!/ます$/.test(masu)) return null;
    const st = masu.slice(0, -2), last = st.slice(-1), b = st.slice(0, -1); let dic, nai, te;
    if (pos === 'v3') { if (/き$/.test(st)) { dic = b + 'くる'; nai = b + 'こない'; te = b + 'きて'; } else { dic = b + 'する'; nai = b + 'しない'; te = b + 'して'; } }
    else if (pos === 'v2') { dic = st + 'る'; nai = st + 'ない'; te = st + 'て'; }
    else { const r = ROW[last]; if (!r) return null; dic = b + r[0]; nai = b + r[1] + 'ない'; te = /いき$/.test(st) && !/(ひ|か|と)いき$/.test(st) ? b + 'って' : b + r.slice(2); if (st === 'あり') nai = 'ない'; }
    return { st, masu, dic, te, nai, ta: te.slice(0, -1) + (te.endsWith('で') ? 'だ' : 'た'), masen: st + 'ません', mashita: st + 'ました', masendeshita: st + 'ませんでした', tai: st + 'たいです' };
  }
  function conjA(a, pos) {
    if (pos === 'ana') return { neg: a + 'じゃ ありません', past: a + 'でした', pneg: a + 'じゃ ありませんでした', te: a + 'で' };
    const r = a === 'いい' ? 'よ' : a.endsWith('いい') && a !== 'いい' && /かっこいい$/.test(a) ? a.slice(0, -2) + 'よ' : a.slice(0, -1);
    return { neg: r + 'くないです', past: r + 'かったです', pneg: r + 'くなかったです', te: r + 'くて' };
  }

  /* ---------- kana + chữ Hán → 食[た]べます ---------- */
  const fromHTML = h => /<ruby>[^<]*[^一-鿿々<][^<]*<rt>/.test(h) ? null : h.replace(/<ruby>(.*?)<rt>(.*?)<\/rt><\/ruby>/g, '$1[$2]');
  const mark = (kana, kj) => !kj || !HANR.test(kj) ? kj || kana : fromHTML(rubyOf(kana, kj)) || kana;
  const clean = s => (s || '').replace(/［な］/g, '').replace(/［が］/g, '').replace(/（.*?）/g, '').replace(/[［］]/g, '');
  function split(s) { const m = (s || '').match(/^(.*?)［([^［］]*～[^［］]*)］$/); return m && m[1] ? [m[1].trim(), m[2]] : [(s || '').trim(), '']; }
  /* dạng đã chia: giữ phần chữ Hán của gốc, đổi đuôi */
  function form(kana, kj, f) {
    if (!kj || !HANR.test(kj)) return f;
    if (/来ます$/.test(kj) && !/出来/.test(kj)) { const n = kana.length - 3; return mark(kana.slice(0, n), kj.slice(0, -3)) + `来[${f[n]}]` + f.slice(n + 1); }
    let i = 0; while (i < Math.min(kana.length, kj.length) && kana[kana.length - 1 - i] === kj[kj.length - 1 - i] && !HANR.test(kj[kj.length - 1 - i])) i++;
    const pa = kana.slice(0, kana.length - i), pb = kj.slice(0, kj.length - i);
    return f.startsWith(pa) ? mark(pa, pb) + f.slice(pa.length) : f;
  }
  function forms(kana, kj, pos) {
    const out = [[kana, mark(kana, kj)]], add = f => out.push([f, form(kana, kj, f)]);
    if (/^v/.test(pos)) { const c = conj(kana, pos); if (c) { [c.dic, c.te, c.ta, c.nai, c.masen, c.mashita, c.masendeshita].forEach(add); const n = c.nai.slice(0, -2); ['ましょう', 'たい', 'たいです', 'ながら', 'に'].forEach(x => add(c.st + x)); ['なければ', 'なくて', 'ないで', 'なかった'].forEach(x => add(n + x)); add(c.ta + 'ら'); add(c.ta + 'り'); } }
    else if (pos === 'ai' && /い$/.test(kana)) { const r = kana.slice(0, -1); ['く', 'くて', 'くない', 'くなかった', 'かった', 'かったら'].forEach(x => add(r + x)); }
    return out;
  }

  /* ---------- từ điển kana → chữ Hán, dựng từ chính kho từ; kana nào có hai cách viết thì bỏ, để nguyên kana ---------- */
  const DICT = new Map(), put = (k, v) => { if (k.length < 2) return; if (!DICT.has(k)) DICT.set(k, v); else if (DICT.get(k) !== v) DICT.set(k, null); };
  const parse = r => { if (r[0].startsWith('トイレ（')) return { ka: 'トイレ', kj: '', ctx: '' }; const [k, ctx] = split(r[0]), [j0] = split(r[1]); const ka = clean(k.split('／')[0]), kj = clean(j0.split('／')[0]); return { ka, kj, ctx, two: /／/.test(j0) }; };
  const ROWS = MINNA_N5.lessons.flatMap(l => [...l.rows, ...(l.ref || [])]);
  ROWS.forEach(r => { const { ka, kj, two } = parse(r); if (/[\s～…。、]/.test(ka)) return; forms(ka, two ? '' : kj, r[2]).forEach(([k, v]) => put(k, two ? null : v)); });
  /* kana dễ nhầm với từ ngữ pháp hoặc từ khác không có trong kho */
  'した いる いた いて いない ある あって あった あり いって いった いい よく かた こと もの とき ところ うち ほう ため かいて かう かった きて きた きる きます きました きません いただきます はし かみ はな かえて かえる かわ あつい あつく さき かど もう あと ほか なん おく おき さん くん ばん ほど まま せい かい ごろ いま また まだ から まで より ください かけて かけます かける いれて おいて おく とって とった とる とります たって たつ つく ついて ついた つきます きって きった きります きれ かいに なか おくに かぜ かかります かかりますか つけて つけます ふります はやく あいません かく とまります とまりますか とまりません とまって とまった とまる する して します しない しました しません'.split(' ').forEach(k => DICT.set(k, null));
  [['いま', '今[いま]'], ['ほん', '本[ほん]']].forEach(([k, v]) => DICT.set(k, v));
  const TAIL = /^(は|が|を|に|で|へ|と|も|の|や|か|な|だ|じゃ|です|でした|でしょう|でしょうか|ですか|ですね|ですよ|から|からです|まで|より|には|では|でも|にも|とか|ね|よ|よね|ぐらい|だけ|ごろ|さん|なら|って|だった|と、|のを|のは|のが|んです|んですか|んですが|かもしれません)?[、。？！!?」』）)・…～]*$/;
  function kanji(sent, own) {
    const mine = own ? new Map(own) : null;
    return sent.replace(/[ぁ-ゖァ-ヶー]+/g, (t, at) => {
      const punct = sent.slice(at + t.length).match(/^[、。？！!?」』）)]*/)[0];
      for (let n = t.length; n > 1; n--) { const k = t.slice(0, n), v = mine?.get(k) || DICT.get(k); if (v && TAIL.test(t.slice(n) + punct)) return v + t.slice(n); }
      return t;
    });
  }
  const kfuri = s => fromHTML(furi(s)) || s;   // câu của Kotoba dùng bảng chữ riêng đã soát của nó

  /* ---------- romaji (Hepburn, kéo dài viết đủ chữ) ---------- */
  const RT = {}; 'あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ぁa ぃi ぅu ぇe ぉo ゔvu'.split(' ').forEach(x => RT[x[0]] = x.slice(1));
  function romaji(s) {
    s = kata2hira(s); let o = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i], y = { 'ゃ': 'a', 'ゅ': 'u', 'ょ': 'o' }[s[i + 1]], v = { 'ぁ': 'a', 'ぃ': 'i', 'ぇ': 'e', 'ぉ': 'o' }[s[i + 1]];
      if (c === 'っ') { const n = RT[s[i + 1]] || ''; o += n.startsWith('ch') ? 't' : n[0] || ''; } else if (c === 'ー') o += o.slice(-1);
      else if (y && RT[c]) { const h = RT[c].slice(0, -1); o += (/^(sh|ch|j)$/.test(h) ? h : h + 'y') + y; i++; }
      else if (v && RT[c]) { o += (c === 'て' ? 't' : c === 'で' ? 'd' : RT[c].replace(/[aiueo]$/, '')) + v; i++; }
      else o += RT[c] ?? c;
    }
    return o;
  }

  /* ---------- 26 bài ---------- */
  const POS = { n: 'Danh từ', v1: 'Động từ', v2: 'Động từ', v3: 'Động từ', ai: 'Tính từ', ana: 'Tính từ', ex: 'Câu nói' }, KIND = { v1: 'Động từ nhóm I', v2: 'Động từ nhóm II', v3: 'Động từ nhóm III', ai: 'Tính từ đuôi い', ana: 'Tính từ đuôi な' };
  const hv = kj => [...kj].filter(c => HV[c]).map(c => HV[c]).join(' ').toUpperCase();
  const word = (r, n, i, ref) => {
    const [kana, , pos, vi, , ex, note] = r, { ka, kj, ctx } = parse(r), [s, t] = ex.split('／');
    const na = pos === 'ana' ? '（な）' : '', alt = split(r[1])[0].split('／').slice(1).map(clean).map(x => mark(ka, x));
    return { id: `${ref ? 'mnr' : 'mn'}-${n}-${i}`, jp: [mark(ka, kj), ...alt].join('／') + na, kana: ka, kj, ro: romaji(ka.replace(/～/g, '~')), vi, own: forms(ka, kj, pos), ex: s ? kanji(s.trim(), forms(ka, kj, pos)).replace('本[ほん]の きもち', 'ほんの 気持[きも]ち') : '', exRaw: (s || '').trim(), exVi: (t || '').trim(), hv: hv(kj), pos, part: POS[pos] || 'Từ khác', kind: KIND[pos] || '', ctx, note: (note || '').replace(/^Nhóm I{1,3}\s*·\s*/, ''), n, ref };
  };
  const lessons = MINNA_N5.lessons.map(l => {
    const m = MENU[l.n], k = N5G[l.n];
    return { n: l.n, tate: m[0], vi: m[1], food: m[2], foodVi: m[3], sub: l.sub, refTitle: l.refTitle, words: l.rows.map((r, i) => word(r, l.n, i)), ref: (l.ref || []).map((r, i) => word(r, l.n, i, true)), gram: l.grammar || [], talk: k ? k.d : [], gaps: k ? k.q : [], kex: k ? k.g.flatMap(g => g[2]) : [] };
  });
  return { lessons, conj, conjA, form, kanji, kfuri, romaji, DICT };
})();
