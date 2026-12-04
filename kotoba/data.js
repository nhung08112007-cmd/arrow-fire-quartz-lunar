'use strict';
/* ===== 言葉の町 – dữ liệu: bảng màu, sprite pixel, từ vựng, địa điểm, kịch bản ===== */

const PAL = {
  k: '#1b1464', d: '#25217a', b: '#3b3bdc', m: '#6a7dff', l: '#9ecbff',
  w: '#fff0f5', q: '#ffb3f0', p: '#ff3fa4', y: '#ffd86b', o: '#ff9a5a',
  g: '#6fd48f', G: '#2f9e6b', r: '#ff5a6e', n: '#8a5a44', N: '#e0b080', e: '#b0b0d8'
};

/* mk: dựng sprite bằng các lệnh hình khối. B = khung viền + ruột, O = elip có viền */
function mk(w, h, f) {
  const g = Array.from({ length: h }, () => Array(w).fill('.'));
  const R = (c, x, y, ww, hh) => { for (let j = y; j < y + hh; j++) for (let i = x; i < x + ww; i++) if (j >= 0 && j < h && i >= 0 && i < w) g[j][i] = c; };
  const B = (c, x, y, ww, hh) => { R('k', x, y, ww, hh); R(c, x + 1, y + 1, ww - 2, hh - 2); };
  const P = (c, x, y) => R(c, x, y, 1, 1);
  const E = (c, cx, cy, rx, ry) => { for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if ((i * i) / (rx * rx) + (j * j) / (ry * ry) <= 1.05) P(c, cx + i, cy + j); };
  const O = (c, cx, cy, rx, ry) => { E('k', cx, cy, rx + 1, ry + 1); E(c, cx, cy, rx, ry); };
  const L = (c, x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) P(c, Math.round(x0 + (x1 - x0) * i / (n || 1)), Math.round(y0 + (y1 - y0) * i / (n || 1))); };
  f({ R, B, P, E, O, L });
  return g.map(r => r.join(''));
}
const recolor = (rows, map) => rows.map(r => [...r].map(c => map[c] || c).join(''));

const S = {};
/* ---------- Konbini ---------- */
S.onigiri = [
  "............", ".....kk.....", "....kwwk....", "...kwwwwk...", "..kwwwwwwk..", "..kwwwwwwk..",
  ".kwwwwwwwwk.", ".kwkkkkkkwk.", ".kwkkkkkkwk.", ".kwkkkkkkwk.", ".kkkkkkkkkk.", "............"];
S.pan = [
  "............", "............", "...kkkkkk...", "..kNNNNNNk..", ".kNNNoNNNNk.", ".kNNNNNoNNk.",
  ".kNoNNNNNNk.", ".kNNNNNNNNk.", ".kNNNNNNNNk.", "..kkkkkkkk.."];
S.tamago = [
  "............", "...kkkk.....", "..kwwwwkkk..", ".kwwwwwwwwk.", ".kwwyyywwwk.", ".kwwyyywwwk.",
  ".kwwwwwwwwk.", "..kwwwwwwk..", "...kkkkkk..."];
S.sakana = [
  "....kkkk....", "..kkllllkk.k", ".kllklllllkk", ".kllllllllkk", ".kwwwwwwwkk.", "..kkwwwwk.kk", "....kkkk...."];
S.niku = mk(14, 11, ({ O, R }) => { O('r', 6, 5, 5, 4); R('p', 3, 4, 4, 1); R('p', 6, 6, 5, 1); R('w', 8, 3, 3, 1); R('w', 4, 7, 2, 1); });
S.yasai = [
  "..........", "...kkkk...", "..kggggk..", ".kggwgggk.", ".kgwgggGgk", "kggggGgggk", "kgGggggGgk", "kggGgggggk", ".kggggggk.", "..kkkkkk.."];
S.mizu = [
  "...kkkk...", "...kbbk...", "..kkkkkk..", ".kllllllk.", ".kllwlllk.", ".kllwlllk.", ".kllllllk.", ".kmmmmmmk.", ".kmmmmmmk.", ".kmmmmmmk.", "..kkkkkk.."];
S.ocha = [
  "..e..e.....", "...e..e....", ".kkkkkkkk..", ".kggggggkkk", ".kwwwwwwk.k", ".kwwwwwwk.k", ".kwwwwwwkkk", "..kwwwwwk..", "...kkkkkk.."];
S.coffee = recolor(S.ocha, { g: 'n', w: 'q' });
S.kudamono = [
  "....kg....", "...kgg....", "..kkkkkk..", ".krrrrrrk.", "krrwrrrrrk", "krwrrrrrrk", "krrrrrrrrk", "krrrrrrrrk", ".krrrrrrk.", "..kkrrkk..", "....kk...."];

/* ---------- Trạm xe buýt ---------- */
S.basu = mk(30, 16, ({ B, R, P }) => {
  B('p', 0, 2, 30, 11); R('q', 1, 3, 28, 1); R('l', 2, 5, 5, 4); R('l', 8, 5, 5, 4); R('l', 14, 5, 5, 4); R('l', 20, 5, 4, 4);
  R('l', 25, 5, 4, 6); R('q', 1, 10, 23, 1); B('d', 4, 12, 6, 4); B('d', 21, 12, 6, 4); P('e', 7, 14); P('e', 24, 14); P('y', 28, 11); R('y', 1, 1, 6, 1);
});
S.taxi = mk(24, 13, ({ B, R, P }) => {
  B('y', 5, 1, 13, 5); B('y', 0, 5, 24, 6); R('l', 7, 2, 4, 3); R('l', 12, 2, 4, 3); R('r', 9, 0, 5, 1);
  for (let i = 1; i < 23; i += 2) P('k', i, 7);
  B('d', 3, 9, 6, 4); B('d', 15, 9, 6, 4); P('e', 6, 11); P('e', 18, 11);
});
S.densha = mk(34, 15, ({ B, R, P }) => {
  R('k', 13, 0, 8, 1); B('w', 0, 1, 34, 11); R('m', 1, 8, 32, 2);
  for (let i = 0; i < 5; i++) R('l', 2 + i * 6, 3, 4, 4);
  R('k', 31, 3, 1, 6); B('d', 3, 11, 6, 4); B('d', 25, 11, 6, 4);
});
S.jitensha = mk(20, 12, ({ R, P, L }) => {
  const ring = (x, y) => { R('k', x + 1, y, 4, 1); R('k', x + 1, y + 5, 4, 1); R('k', x, y + 1, 1, 4); R('k', x + 5, y + 1, 1, 4); };
  ring(0, 6); ring(14, 6);
  L('p', 3, 9, 7, 4); L('p', 7, 4, 9, 9); L('p', 3, 9, 9, 9); L('p', 7, 4, 14, 5); L('p', 9, 9, 14, 5); L('p', 14, 5, 17, 9);
  R('k', 5, 3, 4, 1); R('k', 13, 3, 4, 1); L('k', 14, 3, 14, 5); P('k', 3, 9); P('k', 17, 9); P('y', 9, 9);
});
S.kasa = [
  "....kkkkkk....", "..kkppqqppkk..", ".kppqqppqqppk.", "kppqppppppqppk", "kkpkkpkkpkkpkk",
  ".......k......", ".......k......", ".......k......", ".......k......", ".....kkk......", ".....k........"];
S.tokei = [
  "...kkkkkk...", "..kwwwwwwk..", ".kwwwwkwwwk.", "kwwwwwkwwwwk", "kwwwwwkwwwwk", "kwwwwwkkkwwk",
  "kwwwwwwwwwwk", ".kwwwwwwwwk.", "..kwwwwwwk..", "...kkkkkk..."];
S.sakura = mk(26, 30, ({ R, E, O }) => {
  R('k', 11, 16, 5, 13); R('n', 12, 16, 3, 13); R('k', 9, 27, 9, 2); O('q', 13, 10, 11, 8);
  E('p', 8, 10, 3, 2); E('p', 17, 7, 3, 2); E('p', 17, 13, 2, 2); E('w', 9, 6, 2, 1); E('w', 20, 10, 1, 1); E('p', 12, 14, 2, 1);
});

/* ---------- Lớp học ---------- */
S.hon = mk(12, 12, ({ B, R, P }) => { B('b', 1, 0, 10, 12); R('d', 2, 1, 1, 10); R('w', 4, 2, 5, 3); R('l', 4, 6, 5, 1); R('l', 4, 8, 3, 1); P('y', 8, 9); });
S.noto = mk(12, 14, ({ B, R }) => { B('q', 1, 0, 10, 13); [2, 5, 8, 11].forEach(y => R('e', 0, y, 3, 1)); R('w', 4, 2, 5, 3); R('p', 5, 3, 3, 1); R('b', 4, 7, 5, 1); R('b', 4, 9, 5, 1); });
S.enpitsu = [
  ".kkkkkkkkkkkkkk.", "kNNyyyyyyyyyqqpk", "kddyyoyyoyyyqqpk", "kNNyyyyyyyyyqqpk", ".kkkkkkkkkkkkkk."];
S.kaban = mk(14, 12, ({ B, R, P }) => { B('o', 0, 3, 14, 9); R('k', 4, 0, 6, 1); R('k', 4, 1, 1, 2); R('k', 9, 1, 1, 2); R('y', 1, 4, 12, 2); B('y', 5, 6, 4, 3); P('k', 7, 7); });
S.tsukue = mk(22, 15, ({ B, R, P }) => { B('N', 0, 0, 22, 3); R('k', 1, 3, 1, 12); R('n', 2, 3, 2, 12); R('k', 4, 3, 1, 12); R('k', 17, 3, 1, 12); R('n', 18, 3, 2, 12); R('k', 20, 3, 1, 12); B('N', 6, 3, 10, 6); P('k', 11, 6); });
S.isu = mk(12, 16, ({ B, R }) => { B('N', 1, 0, 9, 7); B('n', 0, 7, 12, 3); R('k', 1, 10, 2, 6); R('k', 9, 10, 2, 6); });
S.hasami = [
  "ee........ee", ".ee......ee.", "..ee....ee..", "...ee..ee...", "....eeee....", "....eeee....", "...ee..ee...",
  ".kkkk..kkkk.", "kppppkkppppk", "kp..pkkp..pk", "kppppkkppppk", ".kkkk..kkkk."];
S.jisho = mk(12, 13, ({ B, R, P }) => { B('n', 0, 0, 12, 13); R('y', 3, 2, 6, 3); R('w', 1, 10, 10, 2); R('k', 3, 7, 6, 1); P('y', 5, 8); });
S.keshigomu = mk(12, 8, ({ B, R }) => { B('w', 0, 1, 12, 7); R('b', 1, 2, 6, 5); R('l', 2, 3, 4, 1); });

/* ---------- Phòng ---------- */
S.terebi = mk(16, 14, ({ B, R, P }) => { B('d', 0, 0, 16, 11); R('l', 2, 2, 12, 7); R('w', 3, 3, 3, 1); R('w', 3, 4, 1, 1); R('k', 3, 11, 2, 3); R('k', 11, 11, 2, 3); P('p', 14, 9); });
S.pasokon = mk(18, 12, ({ B, R }) => { B('e', 2, 0, 14, 9); R('l', 4, 2, 10, 5); R('w', 5, 3, 3, 1); B('m', 0, 9, 18, 3); R('d', 6, 10, 6, 1); });
S.denwa = mk(14, 11, ({ B, R, P }) => { B('r', 0, 0, 14, 4); B('r', 1, 4, 12, 7); B('w', 4, 6, 6, 4); P('k', 5, 7); P('k', 7, 7); P('k', 9, 7); P('k', 6, 8); P('k', 8, 8); });
S.kamera = mk(14, 11, ({ B, R, P }) => { B('e', 0, 2, 14, 9); R('y', 9, 0, 3, 2); B('d', 4, 4, 6, 6); R('l', 6, 6, 2, 2); P('p', 1, 4); R('k', 1, 3, 2, 1); });
S.kutsu = [
  "...kkkk.......", "...kwwk.......", "...kwwk.......", "...kwwwkkk....", "...kwwwwwwkk..", "..kwwwwwwwwwk.",
  ".kwwwwwwwwwwwk", ".kppppppppppk.", "..kkkkkkkkkk.."];
S.kagi = [
  ".kkk........", "kyyykkkkkkkk", "kykyyyyyykyk", "kyyykkkkkkyk", ".kkk......kk"];
S.tegami = mk(14, 10, ({ B, P, L }) => { B('w', 0, 0, 14, 10); L('k', 1, 1, 6, 6); L('k', 12, 1, 7, 6); P('p', 6, 7); P('p', 7, 7); P('p', 6, 6); P('p', 7, 6); });
S.purezento = mk(12, 12, ({ B, R, P }) => { B('p', 0, 3, 12, 9); R('y', 5, 3, 2, 9); R('y', 1, 6, 10, 2); R('y', 3, 1, 3, 2); R('y', 7, 1, 3, 2); P('k', 6, 2); });

/* ---------- Nhân vật ---------- */
const TPL = [
  "....kkkkkk....", "...khhhhhhk...", "..khhhhhhhhk..", "..kHHHHHHHHk..", ".kkkkkkkkkkkk.",
  "kaaksssssskaak", "kaksskssksskak", ".kaksqssqskak.", "..kkkkkkkkkk..", "..kcccccccck..",
  ".kccccwwcccck.", ".kcccccccccck.", ".kcccccccccck.", "..kkcccccckk..", "...ksk..ksk...",
  "...ksk..ksk...", "..kkxk..kxkk.."];
S.npc_me = recolor(TPL, { h: 'l', H: 'm', c: 'l', a: 'p', s: 'w', x: 'p' });
S.npc_hana = recolor(TPL, { h: 'p', H: 'q', c: 'y', a: 'd', s: 'w', x: 'r' });
S.npc_clerk = recolor(TPL, { h: 'G', H: 'g', c: 'g', a: 'n', s: 'w', x: 'd' });
S.npc_sensei = recolor(TPL, { h: 'd', H: 'd', c: 'e', a: 'd', s: 'w', x: 'n' });
S.koto = [
  ".....gg.....", "....gGg.....", "...kkkkkk...", "..kwwwwwwk..", ".kwwwwwwwwk.", ".kwkwwwwkwk.",
  ".kwqwwwwqwk.", ".kwwwwwwwwk.", ".kwwwwwwwwk.", ".kwwkwwkwwk.", "..kk.kk.kk.."];
S.koto2 = S.koto.map((r, i) => i === 8 ? '.kppppppppk.' : r);
S.koto3 = recolor(S.koto2, { g: 'y', G: 'o' });
S.egg = [
  "....kk....", "...kwwk...", "..kwwwwk..", ".kwwpwwwk.", ".kwwwwwwk.", "kwwwwwqwwk", "kwqwwwwwwk", "kwwwwwwpwk", ".kwwwwwwk.", "..kkkkkk.."];

for (const k in S) { const w = S[k][0].length; S[k].forEach((r, i) => { if (r.length !== w) console.warn('sprite width', k, i, r.length, '!=', w); }); }

/* ===== Từ vựng (34 từ, bám bài 1–8 Minna no Nihongo; L=0: từ bổ sung) ===== */
const W = [
  // Konbini
  { id: 'onigiri', kana: 'おにぎり', kj: 'お握り', hv: '握 = ác (nắm)', rm: 'onigiri', vi: 'cơm nắm', p: 'konbini', L: 0, ex: ['おにぎりを たべます。', 'Tôi ăn cơm nắm.'], mn: 'にぎる = nắm. Cơm được "nắm" lại → おにぎり.' },
  { id: 'pan', kana: 'パン', rm: 'pan', vi: 'bánh mì', p: 'konbini', L: 6, ex: ['あさ、パンを たべます。', 'Buổi sáng tôi ăn bánh mì.'], mn: 'Từ tiếng Bồ Đào Nha "pão" → "pan". Nghe như "băng" → ổ bánh mì dài.' },
  { id: 'tamago', kana: 'たまご', kj: '卵', hv: '卵 = noãn', rm: 'tamago', vi: 'trứng', p: 'konbini', L: 6, ex: ['これは たまごです。', 'Đây là quả trứng.'], mn: 'Tamagotchi = たまご (trứng) + watch! Con thú nở ra từ quả trứng.' },
  { id: 'sakana', kana: 'さかな', kj: '魚', hv: '魚 = ngư', rm: 'sakana', vi: 'cá', p: 'konbini', L: 6, ex: ['さかなを たべます。', 'Tôi ăn cá.'], mn: 'さか(酒 = rượu) + な (món) = món nhắm rượu = cá. Ngư (ngư dân) = cá.' },
  { id: 'niku', kana: 'にく', kj: '肉', hv: '肉 = nhục', rm: 'niku', vi: 'thịt', p: 'konbini', L: 6, ex: ['にくは おいしいです。', 'Thịt thì ngon.'], mn: 'Nhục (nhục đậu khấu, nhục thể) → thịt. "Ních" bụng đầy thịt: に-く.' },
  { id: 'yasai', kana: 'やさい', kj: '野菜', hv: '野菜 = dã thái', rm: 'yasai', vi: 'rau', p: 'konbini', L: 6, ex: ['やさいを かいます。', 'Tôi mua rau.'], mn: 'Dã thái = rau dại. "Ya-sai" ~ "dã-thái" → rau.' },
  { id: 'mizu', kana: 'みず', kj: '水', hv: '水 = thủy', rm: 'mizu', vi: 'nước', p: 'konbini', L: 6, ex: ['みずを のみます。', 'Tôi uống nước.'], mn: 'Thủy (thủy triều, thủy điện) → nước. Chữ 水 nhìn như dòng nước chảy.' },
  { id: 'ocha', kana: 'おちゃ', kj: 'お茶', hv: '茶 = trà', rm: 'ocha', vi: 'trà', p: 'konbini', L: 6, ex: ['おちゃを のみます。', 'Tôi uống trà.'], mn: '"Ô-cha" ~ "trà" (茶 = trà, cùng gốc Hán). お = tiền tố lịch sự.' },
  { id: 'coffee', kana: 'コーヒー', rm: 'koohii', vi: 'cà phê', p: 'konbini', L: 2, ex: ['コーヒーは あついです。', 'Cà phê thì nóng.'], mn: 'Coffee → "cô-hi" → nghe gần giống "cà phê". Nhớ kéo dài ー: koo-hii.' },
  { id: 'kudamono', kana: 'くだもの', kj: '果物', hv: '果物 = quả vật', rm: 'kudamono', vi: 'trái cây', p: 'konbini', L: 6, ex: ['くだものは たかいです。', 'Trái cây thì đắt.'], mn: 'Quả vật = vật là quả. "Ku-da" ~ "củ dá"? → nhớ: 物 (mono) = đồ vật.' },
  // Trạm xe buýt
  { id: 'basu', kana: 'バス', rm: 'basu', vi: 'xe buýt', p: 'bus', L: 5, ex: ['バスで いきます。', 'Tôi đi bằng xe buýt.'], mn: 'Bus + u = バス. Mẫu L5: [phương tiện] + で いきます.' },
  { id: 'kasa', kana: 'かさ', kj: '傘', hv: '傘 = tản', rm: 'kasa', vi: 'cái ô', p: 'bus', L: 2, ex: ['これは わたしの かさです。', 'Đây là ô của tôi.'], mn: 'Chữ 傘 trông như cái ô có 4 người chui dưới. Tản (tản ra che).' },
  { id: 'tokei', kana: 'とけい', kj: '時計', hv: '時計 = thời kế', rm: 'tokei', vi: 'đồng hồ', p: 'bus', L: 2, ex: ['あれは とけいです。', 'Kia là cái đồng hồ.'], mn: 'Thời kế = đo thời gian. "Tô-kê" → tick-tock.' },
  { id: 'jitensha', kana: 'じてんしゃ', kj: '自転車', hv: '自転車 = tự chuyển xa', rm: 'jitensha', vi: 'xe đạp', p: 'bus', L: 5, ex: ['じてんしゃで いきます。', 'Tôi đi bằng xe đạp.'], mn: 'Tự chuyển xa = xe tự chuyển bánh (bằng sức mình). Như "xe đạp" tự đạp.' },
  { id: 'taxi', kana: 'タクシー', rm: 'takushii', vi: 'taxi', p: 'bus', L: 5, ex: ['タクシーは たかいです。', 'Taxi thì đắt.'], mn: 'Taxi → ta-ku-shii. Nhớ kéo dài シー.' },
  { id: 'densha', kana: 'でんしゃ', kj: '電車', hv: '電車 = điện xa', rm: 'densha', vi: 'tàu điện', p: 'bus', L: 5, ex: ['でんしゃで かいしゃへ いきます。', 'Tôi đi làm bằng tàu điện.'], mn: 'Điện xa = xe chạy điện. Ghép với じてんしゃ (tự chuyển xa) → cả hai có 車 = xe.' },
  { id: 'sakura', kana: 'さくら', kj: '桜', hv: '桜 = anh', rm: 'sakura', vi: 'hoa anh đào', p: 'bus', L: 8, ex: ['さくらは きれいです。', 'Hoa anh đào thì đẹp.'], mn: 'Anh đào = sakura. "Xa-cu-ra" → hoa rơi xa-xa.' },
  // Lớp học
  { id: 'hon', kana: 'ほん', kj: '本', hv: '本 = bản', rm: 'hon', vi: 'sách', p: 'school', L: 2, ex: ['これは ほんです。', 'Đây là quyển sách.'], mn: '"Bản" (nguyên bản, bản in) → sách. "Hon" ~ "bản".' },
  { id: 'noto', kana: 'ノート', rm: 'nooto', vi: 'vở / sổ ghi', p: 'school', L: 2, ex: ['それは わたしの ノートです。', 'Đó là vở của tôi.'], mn: 'Note → ノート (ghi chú). Kéo dài ノー.' },
  { id: 'enpitsu', kana: 'えんぴつ', kj: '鉛筆', hv: '鉛筆 = duyên bút', rm: 'enpitsu', vi: 'bút chì', p: 'school', L: 2, ex: ['これは えんぴつです。', 'Đây là bút chì.'], mn: 'Duyên (chì) + bút → bút chì. Nghe như "em-pít" → pencil.' },
  { id: 'kaban', kana: 'かばん', kj: '鞄', rm: 'kaban', vi: 'cặp / túi', p: 'school', L: 2, ex: ['かばんは あそこです。', 'Cái cặp ở đằng kia.'], mn: '"Ka-ban" → "cái bao nặng" → cặp đeo. Chữ 鞄 có bộ da 革.' },
  { id: 'tsukue', kana: 'つくえ', kj: '机', hv: '机 = kỉ', rm: 'tsukue', vi: 'bàn học', p: 'school', L: 2, ex: ['つくえは あたらしいです。', 'Cái bàn thì mới.'], mn: 'Kỉ (几 = cái bàn nhỏ). "Tsu-ku-e": ngồi "tụ" học ở bàn.' },
  { id: 'isu', kana: 'いす', kj: '椅子', hv: '椅子 = ỷ tử', rm: 'isu', vi: 'cái ghế', p: 'school', L: 2, ex: ['いすは ここです。', 'Cái ghế ở đây.'], mn: 'Ỷ (dựa) → ghế để dựa. "I-su" ~ "ì xuống" ngồi ghế.' },
  { id: 'hasami', kana: 'はさみ', rm: 'hasami', vi: 'cái kéo', p: 'school', L: 7, ex: ['はさみで かみを きります。', 'Tôi cắt giấy bằng kéo.'], mn: 'はさむ = kẹp. Kéo = hai lưỡi kẹp lại. Mẫu L7: [dụng cụ] + で.' },
  { id: 'jisho', kana: 'じしょ', kj: '辞書', hv: '辞書 = từ thư', rm: 'jisho', vi: 'từ điển', p: 'school', L: 2, ex: ['じしょは たかいです。', 'Từ điển thì đắt.'], mn: 'Từ thư = sách từ → từ điển. Cùng gốc với "từ điển" tiếng Việt.' },
  { id: 'keshigomu', kana: 'けしゴム', kj: '消しゴム', hv: '消 = tiêu (xóa)', rm: 'keshigomu', vi: 'cục tẩy', p: 'school', L: 7, ex: ['けしゴムは ちいさいです。', 'Cục tẩy thì nhỏ.'], mn: 'けす (tiêu = xóa) + ゴム (gomme = cao su) = cục tẩy.' },
  // Phòng
  { id: 'terebi', kana: 'テレビ', rm: 'terebi', vi: 'ti vi', p: 'home', L: 2, ex: ['テレビは おおきいです。', 'Cái ti vi thì to.'], mn: 'Television → テレ+ビ (rút gọn). "Tê-lê-bi".' },
  { id: 'pasokon', kana: 'パソコン', rm: 'pasokon', vi: 'máy tính cá nhân', p: 'home', L: 7, ex: ['パソコンは べんりです。', 'Máy tính thì tiện.'], mn: 'パーソナル・コンピューター rút gọn = パソコン. Personal Computer = PC.' },
  { id: 'denwa', kana: 'でんわ', kj: '電話', hv: '電話 = điện thoại', rm: 'denwa', vi: 'điện thoại', p: 'home', L: 3, ex: ['でんわは どこですか。', 'Điện thoại ở đâu?'], mn: 'Hán Việt y hệt tiếng Việt: điện thoại!' },
  { id: 'kamera', kana: 'カメラ', rm: 'kamera', vi: 'máy ảnh', p: 'home', L: 2, ex: ['カメラは あたらしいです。', 'Máy ảnh thì mới.'], mn: 'Camera → ka-me-ra.' },
  { id: 'kutsu', kana: 'くつ', kj: '靴', rm: 'kutsu', vi: 'giày', p: 'home', L: 3, ex: ['くつは しろいです。', 'Đôi giày màu trắng.'], mn: '"Cú-tsu" → đá cú vào bằng giày! Chữ 靴 có bộ da 革.' },
  { id: 'kagi', kana: 'かぎ', kj: '鍵', hv: '鍵 = kiện', rm: 'kagi', vi: 'chìa khóa', p: 'home', L: 2, ex: ['これは わたしの かぎです。', 'Đây là chìa khóa của tôi.'], mn: 'Kiện (như phím/bàn phím "鍵盤") → chìa. "Ka-gi" ~ "cái gì mở cửa?" → chìa.' },
  { id: 'tegami', kana: 'てがみ', kj: '手紙', hv: '手紙 = thủ chỉ', rm: 'tegami', vi: 'lá thư', p: 'home', L: 6, ex: ['てがみを かきます。', 'Tôi viết thư.'], mn: 'Thủ (tay) + chỉ (giấy) = giấy viết bằng tay = thư. 手 = tay (て).' },
  { id: 'purezento', kana: 'プレゼント', rm: 'purezento', vi: 'món quà', p: 'home', L: 7, ex: ['はなに プレゼントを あげます。', 'Tôi tặng Hana món quà.'], mn: 'Present → pu-re-zen-to. Mẫu L7: [người] に [quà] を あげます.' },
];
const WORD = Object.fromEntries(W.map(w => [w.id, w]));

/* ===== Địa điểm ===== */
const PLACES = {
  bus: {
    jp: 'バスてい', vi: 'Trạm xe buýt trong mưa', icon: '🚏', sil: '#4d4fc0', story: 'bus', next: 'konbini',
    me: { x: 78, y: 168 }, npc: { who: 'hana', x: 114, y: 166 },
    objs: [
      { id: 'sakura', x: 292, y: 132, s: 2 }, { id: 'kasa', x: 146, y: 130, s: 2 }, { id: 'tokei', x: 178, y: 100, s: 2 },
      { id: 'jitensha', x: 214, y: 132, s: 2 }, { id: 'basu', x: 250, y: 178, s: 2 }, { id: 'taxi', x: 130, y: 188, s: 2 }, { id: 'densha', x: 226, y: 110, s: 1 }
    ]
  },
  konbini: {
    jp: 'コンビニ', vi: 'Cửa hàng tiện lợi', icon: '🏪', sil: '#9c9ccf', story: 'konbini', next: 'school',
    me: { x: 44, y: 178 }, npc: { who: 'clerk', x: 282, y: 130 },
    objs: [
      { id: 'mizu', x: 30, y: 77, s: 2 }, { id: 'ocha', x: 54, y: 77, s: 2 }, { id: 'coffee', x: 78, y: 77, s: 2 },
      { id: 'onigiri', x: 128, y: 77, s: 2 }, { id: 'pan', x: 160, y: 77, s: 2 }, { id: 'tamago', x: 192, y: 77, s: 2 },
      { id: 'sakana', x: 128, y: 109, s: 2 }, { id: 'niku', x: 160, y: 109, s: 2 }, { id: 'yasai', x: 192, y: 109, s: 2 }, { id: 'kudamono', x: 222, y: 109, s: 2 }
    ]
  },
  school: {
    jp: 'きょうしつ', vi: 'Lớp học', icon: '🏫', sil: '#8f8fc8', story: 'school', next: 'home',
    me: { x: 88, y: 176 }, npc: { who: 'sensei', x: 44, y: 158 },
    objs: [
      { id: 'hon', x: 206, y: 84, s: 2 }, { id: 'jisho', x: 236, y: 84, s: 2 }, { id: 'noto', x: 266, y: 84, s: 2 }, { id: 'keshigomu', x: 296, y: 84, s: 2 },
      { id: 'tsukue', x: 148, y: 168, s: 2 }, { id: 'enpitsu', x: 136, y: 136, s: 2 }, { id: 'hasami', x: 166, y: 136, s: 2 },
      { id: 'kaban', x: 208, y: 172, s: 2 }, { id: 'isu', x: 258, y: 176, s: 2 }
    ]
  },
  home: {
    jp: 'うち', vi: 'Căn phòng của bạn', icon: '🏠', sil: '#c98ec0', story: 'home', next: null,
    me: { x: 120, y: 172 }, npc: { who: 'hana', x: 176, y: 170 },
    objs: [
      { id: 'terebi', x: 54, y: 112, s: 2 }, { id: 'kamera', x: 176, y: 60, s: 2 }, { id: 'denwa', x: 208, y: 60, s: 2 }, { id: 'purezento', x: 238, y: 60, s: 2 },
      { id: 'pasokon', x: 296, y: 112, s: 2 }, { id: 'tegami', x: 256, y: 112, s: 2 }, { id: 'kutsu', x: 100, y: 186, s: 2 }, { id: 'kagi', x: 128, y: 104, s: 2 }
    ]
  }
};
const ORDER = ['bus', 'konbini', 'school', 'home'];
const WHO = {
  hana: { n: 'ハナ', vi: 'Hana', spr: 'npc_hana' },
  clerk: { n: 'てんいん', vi: 'Nhân viên', spr: 'npc_clerk' },
  sensei: { n: 'やまだ せんせい', vi: 'Cô Yamada', spr: 'npc_sensei' },
  koto: { n: 'コト', vi: 'Koto', spr: 'koto' },
  me: { n: 'あなた', vi: 'Bạn', spr: 'npc_me' }
};
const L = (id) => WORD[id].kana;

/* ===== Kịch bản cốt truyện (chương 1) ===== */
const STORY = {
  bus: [
    { t: 'narr', vi: 'Đêm mưa. Bạn đứng một mình ở trạm xe buýt, tay ôm quyển sổ trắng tinh. Koto – tinh linh của ngôn từ – thì thầm: “Tên của mọi thứ ở thị trấn này bị cơn mưa cuốn mất rồi… giúp tớ nhặt lại nhé!”' },
    { t: 'say', who: 'hana', jp: 'こんばんは。', rm: 'konbanwa.', vi: 'Chào buổi tối.' },
    { t: 'say', who: 'hana', jp: 'わたしは はなです。あなたは？', rm: 'watashi wa Hana desu. anata wa?', vi: 'Tôi là Hana. Còn bạn?' },
    {
      t: 'choice', q: 'Tự giới thiệu với Hana:', opts: [
        { jp: 'はじめまして。わたしは がくせいです。', rm: 'hajimemashite. watashi wa gakusei desu.', vi: 'Rất vui được gặp. Tôi là học sinh.', ok: true },
        { jp: 'はじめまして。あなたは がくせいです。', rm: 'hajimemashite. anata wa gakusei desu.', vi: 'Rất vui được gặp. BẠN là học sinh.', reply: { who: 'hana', jp: 'え？わたしは かいしゃいんです。', rm: 'e? watashi wa kaishain desu.', vi: 'Hả? Tôi là nhân viên công ty mà.' }, tip: 'Nói về MÌNH dùng わたし. あなた = bạn (người đối diện).' },
        { jp: 'さようなら。', rm: 'sayounara.', vi: 'Tạm biệt.', reply: { who: 'hana', jp: 'まだ バスが きません よ。', rm: 'mada basu ga kimasen yo.', vi: 'Xe buýt vẫn chưa đến đâu.' }, tip: 'Vừa gặp đã chào tạm biệt rồi 😅' }
      ]
    },
    { t: 'say', who: 'hana', jp: 'これは かさです。どうぞ。', rm: 'kore wa kasa desu. douzo.', vi: 'Đây là cái ô. Mời bạn.' },
    {
      t: 'choice', q: 'Cảm ơn Hana:', opts: [
        { jp: 'どうも ありがとう ございます。', rm: 'doumo arigatou gozaimasu.', vi: 'Cảm ơn bạn rất nhiều.', ok: true },
        { jp: 'いただきます。', rm: 'itadakimasu.', vi: 'Xin mời (nói trước khi ăn).', reply: { who: 'hana', jp: 'ふふ。かさは たべものじゃ ありません。', rm: 'fufu. kasa wa tabemono ja arimasen.', vi: 'Hihi. Ô đâu phải đồ ăn.' }, tip: 'いただきます chỉ nói trước khi ăn.' },
        { jp: 'ごめんください。', rm: 'gomen kudasai.', vi: 'Xin phép (khi đến nhà ai đó).', reply: { who: 'hana', jp: 'ここは わたしの うちじゃ ありません よ。', rm: 'koko wa watashi no uchi ja arimasen yo.', vi: 'Đây đâu phải nhà tôi.' }, tip: 'ごめんください dùng khi ĐẾN NHÀ người khác.' }
      ]
    },
    { t: 'say', who: 'hana', jp: 'バスが きました！', rm: 'basu ga kimashita!', vi: 'Xe buýt đến rồi!' },
    { t: 'say', who: 'hana', jp: 'あした、なんで がっこうへ いきますか。', rm: 'ashita, nan de gakkou e ikimasu ka.', vi: 'Ngày mai bạn đi học bằng gì?' },
    { t: 'build', vi: 'Trả lời: “Tôi đi đến trường bằng xe buýt.”', tokens: ['バス', 'で', 'がっこう', 'へ', 'いきます'], extra: ['を', 'に', 'たべます'], rm: 'basu de gakkou e ikimasu.' },
    { t: 'say', who: 'hana', jp: 'じゃあ、また あした！', rm: 'jaa, mata ashita!', vi: 'Vậy hẹn mai gặp lại nhé!' },
    { t: 'narr', vi: 'Hana lên xe. Trên bầu trời đêm, một vì sao rơi xuống góc phố… “Cửa hàng tiện lợi sáng đèn rồi kìa!” – Koto reo lên.' },
    { t: 'unlock', place: 'konbini' }
  ],
  konbini: [
    { t: 'narr', vi: 'Bụng bạn reo ọc ọc. Cửa hàng tiện lợi sáng đèn giữa trời mưa, mùi cơm nắm thơm lừng.' },
    { t: 'say', who: 'clerk', jp: 'いらっしゃいませ！', rm: 'irasshaimase!', vi: 'Xin mời quý khách!' },
    { t: 'say', who: 'clerk', jp: 'なにを たべますか。', rm: 'nani o tabemasu ka.', vi: 'Quý khách ăn gì ạ?' },
    { t: 'shop' },
    { t: 'say', who: 'clerk', jp: 'ありがとう ございました。', rm: 'arigatou gozaimashita.', vi: 'Cảm ơn quý khách.' },
    { t: 'narr', vi: 'Bụng no, tim ấm. Ở cuối phố, cửa lớp học đang hé mở – cô Yamada vẫy tay gọi bạn.' },
    { t: 'unlock', place: 'school' }
  ],
  school: [
    { t: 'narr', vi: 'Lớp học nhỏ phía sau cơn mưa, bảng đen còn dính phấn. Cô Yamada đang đợi bạn.' },
    { t: 'say', who: 'sensei', jp: 'こんにちは。わたしは やまだです。せんせいです。', rm: 'konnichiwa. watashi wa Yamada desu. sensei desu.', vi: 'Xin chào. Tôi là Yamada. Tôi là giáo viên.' },
    { t: 'ask', pool: 'school', who: 'sensei', jp: 'これは なんですか。', rm: 'kore wa nan desu ka.', vi: 'Đây là cái gì?', tmpl: 'これは ＿＿ です。', rounds: 2 },
    { t: 'say', who: 'sensei', jp: 'いいですね！', rm: 'ii desu ne!', vi: 'Tuyệt lắm!' },
    { t: 'find', pool: 'school', who: 'sensei', rounds: 4, tmpl: id => ({ jp: `${L(id)}は どこですか。`, rm: `${WORD[id].rm} wa doko desu ka.`, vi: `${WORD[id].vi} ở đâu? (bấm vào đúng đồ vật)`, reply: 'あそこです。', replyRm: 'asoko desu.', replyVi: 'Ở đằng kia.' }) },
    { t: 'say', who: 'sensei', jp: 'よくできました。また あした。', rm: 'yoku dekimashita. mata ashita.', vi: 'Em làm tốt lắm. Hẹn mai gặp lại.' },
    { t: 'narr', vi: 'Cô Yamada mỉm cười. Ngoài kia, mưa nhỏ dần. Về nhà thôi – ở đó có người đang gõ cửa.' },
    { t: 'unlock', place: 'home' }
  ],
  home: [
    { t: 'narr', vi: 'Căn phòng nhỏ của bạn. Cửa sổ nhòe nước mưa. Cốc cốc… có tiếng gõ cửa.' },
    { t: 'say', who: 'hana', jp: 'ごめんください。', rm: 'gomen kudasai.', vi: 'Xin phép cho tôi vào.' },
    {
      t: 'choice', q: 'Trả lời Hana:', opts: [
        { jp: 'はい、どうぞ。', rm: 'hai, douzo.', vi: 'Vâng, mời vào.', ok: true },
        { jp: 'いただきます。', rm: 'itadakimasu.', vi: 'Xin mời (trước bữa ăn).', reply: { who: 'hana', jp: 'え？ごはんじゃ ありません よ。', rm: 'e? gohan ja arimasen yo.', vi: 'Hả? Đâu phải bữa ăn.' }, tip: 'Khách đến nhà: はい、どうぞ.' },
        { jp: 'さようなら。', rm: 'sayounara.', vi: 'Tạm biệt.', reply: { who: 'hana', jp: 'まだ かえりません よ。', rm: 'mada kaerimasen yo.', vi: 'Tôi chưa về đâu.' }, tip: 'Người ta mới tới mà đã chào tạm biệt 😅' }
      ]
    },
    { t: 'say', who: 'hana', jp: 'これは プレゼントです。', rm: 'kore wa purezento desu.', vi: 'Đây là quà.' },
    { t: 'say', who: 'hana', jp: 'わたしは あなたに プレゼントを あげます。', rm: 'watashi wa anata ni purezento o agemasu.', vi: 'Tôi tặng bạn món quà này.' },
    { t: 'build', vi: 'Bạn nhận quà: “Tôi nhận quà.” (dùng もらいます = nhận)', tokens: ['わたし', 'は', 'プレゼント', 'を', 'もらいます'], extra: ['あげます', 'に'], rm: 'watashi wa purezento o moraimasu.' },
    { t: 'find', pool: 'home', who: 'hana', rounds: 3, tmpl: id => ({ jp: `${L(id)}は どこですか。`, rm: `${WORD[id].rm} wa doko desu ka.`, vi: `${WORD[id].vi} ở đâu? (bấm vào đúng đồ vật)`, reply: 'あそこです。', replyRm: 'asoko desu.', replyVi: 'Ở đằng kia.' }) },
    { t: 'say', who: 'hana', jp: 'あなたも なにか あげますか。', rm: 'anata mo nanika agemasu ka.', vi: 'Bạn cũng tặng gì đó chứ?' },
    { t: 'build', vi: 'Bạn tặng lại: “Tôi tặng Hana lá thư.”', tokens: ['わたし', 'は', 'はな', 'に', 'てがみ', 'を', 'あげます'], extra: ['もらいます', 'で'], rm: 'watashi wa hana ni tegami o agemasu.' },
    { t: 'say', who: 'hana', jp: 'ありがとう！うれしいです。', rm: 'arigatou! ureshii desu.', vi: 'Cảm ơn! Tôi vui lắm.' },
    { t: 'finale' }
  ]
};
