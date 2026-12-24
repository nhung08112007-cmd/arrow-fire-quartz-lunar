'use strict';
/* ===== Chương 2: bốn khu phố mới. Đồ vật dùng hình pixel hóa từ emoji ===== */
const EMO = {};
/* Vẽ emoji nhỏ rồi thêm viền tím để hợp với sprite pixel của game */
function emojiSprite(ch, n = 22) {
  const c = document.createElement('canvas'); c.width = c.height = n + 2; const g = c.getContext('2d', { willReadFrequently: true });
  g.font = `${n - 4}px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1b1464'; g.fillText(ch, n / 2 + 1, n / 2 + 2);
  const im = g.getImageData(0, 0, n + 2, n + 2), a = im.data, w = n + 2, on = new Uint8Array(w * w);
  for (let i = 0; i < w * w; i++) { on[i] = a[i * 4 + 3] > 110 ? 1 : 0; if (on[i]) for (let k = 0; k < 3; k++) a[i * 4 + k] = Math.min(255, Math.round(a[i * 4 + k] / 24) * 24); a[i * 4 + 3] = on[i] ? 255 : 0; }
  for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (on[i]) continue;
    if ((x && on[i - 1]) || (x < w - 1 && on[i + 1]) || (y && on[i - w]) || (y < w - 1 && on[i + w])) { a[i * 4] = 27; a[i * 4 + 1] = 20; a[i * 4 + 2] = 100; a[i * 4 + 3] = 255; }
  }
  g.putImageData(im, 0, 0); return c;
}
function addEmoji(id, ch) { EMO[id] = ch; SPR[id] = emojiSprite(ch); S[id] = Array(24).fill('.'.repeat(24)); }

S.npc_ekiin = recolor(TPL, { h: 'b', H: 'm', c: 'b', a: 'n', s: 'w', x: 'k' });
S.npc_cook = recolor(TPL, { h: 'w', H: 'w', c: 'r', a: 'd', s: 'w', x: 'd' });
S.npc_kid = recolor(TPL, { h: 'y', H: 'o', c: 'g', a: 'n', s: 'w', x: 'r' });
S.npc_doctor = recolor(TPL, { h: 'e', H: 'e', c: 'w', a: 'n', s: 'w', x: 'd' });
Object.assign(WHO, {
  ekiin: { n: 'えきいん', vi: 'Nhân viên ga', spr: 'npc_ekiin' }, cook: { n: 'てんちょう', vi: 'Chủ quán', spr: 'npc_cook' },
  kid: { n: 'ソラ', vi: 'Bé Sora', spr: 'npc_kid' }, doctor: { n: 'もり せんせい', vi: 'Bác sĩ Mori', spr: 'npc_doctor' }
});

/* id | hình | kana | kanji | romaji | nghĩa | khu | ga N5 | ví dụ | nghĩa ví dụ | mẹo nhớ */
`kippu|🎫|きっぷ|切符|kippu|vé|station|5|きっぷを にまい かいます。|Tôi mua hai tấm vé.|Có っ nên ngắt một nhịp trước ぷ, như tiếng máy bấm lỗ vé.
shinkansen|🚄|しんかんせん|新幹線|shinkansen|tàu Shinkansen|station|5|しんかんせんは はやいです。|Tàu Shinkansen thì nhanh.|Tân cán tuyến: tuyến đường chính mới.
nimotsu|🧳|にもつ|荷物|nimotsu|hành lý|station|14|この にもつは おもいです。|Hành lý này nặng.|物 (vật) đọc là もつ. Vật phải mang vác là hành lý.
chizu|🗺️|ちず|地図|chizu|bản đồ|station|14|ちずを みせて ください。|Cho tôi xem bản đồ.|Địa đồ: tranh vẽ mặt đất.
bentou|🍱|おべんとう|お弁当|obentou|cơm hộp|station|6|でんしゃで おべんとうを たべます。|Tôi ăn cơm hộp trên tàu.|Nghe gần giống “bento” trên biển hiệu quán Nhật.
shinbun|🗞️|しんぶん|新聞|shinbun|báo|station|2|まいあさ しんぶんを よみます。|Sáng nào tôi cũng đọc báo.|Tân văn: điều mới nghe được là tin báo.
hikouki|✈️|ひこうき|飛行機|hikouki|máy bay|station|5|ひこうきで かえります。|Tôi về bằng máy bay.|Phi hành cơ: máy biết bay đi.
shingou|🚦|しんごう|信号|shingou|đèn giao thông|station|14|しんごうを みぎへ まがって ください。|Rẽ phải ở đèn giao thông.|Tín hiệu bằng đèn: 信号 đọc Hán Việt là tín hiệu.
raamen|🍜|ラーメン||raamen|mì ramen|restaurant|13|ラーメンが たべたいです。|Tôi muốn ăn ramen.|Kéo dài ラー như lúc húp một sợi mì dài.
sushi|🍣|すし|寿司|sushi|sushi|restaurant|13|すしを たべた ことが あります。|Tôi từng ăn sushi rồi.|Thọ ti: món viết bằng chữ thọ, may mắn.
karee|🍛|カレーライス||karee raisu|cơm cà ri|restaurant|13|カレーライスを ひとつ ください。|Cho tôi một suất cơm cà ri.|Curry + rice.
keeki|🍰|ケーキ||keeki|bánh ngọt|restaurant|13|ケーキを ふたつ かいました。|Tôi đã mua hai cái bánh.|Cake thành ケーキ, nhớ kéo dài ケー.
gohan|🍚|ごはん|ご飯|gohan|cơm|restaurant|6|ごはんを たべましょう。|Ăn cơm nào.|飯 là phạn, cơm. Cũng dùng để gọi chung bữa ăn.
hashi|🥢|はし|箸|hashi|đũa|restaurant|6|はしで たべます。|Tôi ăn bằng đũa.|Đừng nhầm 橋 (cầu) cũng đọc はし. Đũa có bộ trúc 竹 ở trên.
supuun|🥄|スプーン||supuun|thìa|restaurant|6|スプーンを ください。|Cho tôi cái thìa.|Spoon thành スプーン.
gyuunyuu|🥛|ぎゅうにゅう|牛乳|gyuunyuu|sữa bò|restaurant|6|まいあさ ぎゅうにゅうを のみます。|Sáng nào tôi cũng uống sữa.|Ngưu nhũ: sữa của bò.
biiru|🍺|ビール||biiru|bia|restaurant|6|ビールは つめたいです。|Bia thì lạnh.|ビール (bia) kéo dài, ビル (tòa nhà) thì ngắn.
inu|🐕|いぬ|犬|inu|con chó|park|12|いぬが はしって います。|Con chó đang chạy.|犬 là chữ 大 (to) thêm một dấu chấm, như cái tai vểnh.
neko|🐈|ねこ|猫|neko|con mèo|park|12|ねこは きの したに います。|Con mèo ở dưới gốc cây.|ね trong ねます (ngủ): con vật ngủ cả ngày.
tori|🐦|とり|鳥|tori|con chim|park|12|とりが とんで います。|Con chim đang bay.|鳥 là điểu, bốn chấm bên dưới như móng chân chim.
ki|🌳|き|木|ki|cái cây|park|12|おおきい きが あります。|Có một cái cây to.|木 là mộc, hình thân cây với cành và rễ.
hana|🌷|はな|花|hana|hoa|park|7|きれいな はなですね。|Hoa đẹp nhỉ.|Trùng âm với tên bạn Hana.
yama|⛰️|やま|山|yama|núi|park|12|やまに のぼった ことが あります。|Tôi từng leo núi.|山 là sơn, ba đỉnh nhọn.
aisu|🍦|アイスクリーム||aisu kuriimu|kem|park|13|アイスクリームが ほしいです。|Tôi muốn ăn kem.|Ice cream đọc theo kiểu Nhật.
ike|🦆|いけ|池|ike|cái ao|park|12|いけに とりが います。|Trong ao có con chim.|池 là trì: ba chấm thủy bên trái là nước.
kusuri|💊|くすり|薬|kusuri|thuốc|hospital|17|くすりを のんで ください。|Hãy uống thuốc.|Dược, có bộ thảo 艹 trên đầu. Uống thuốc dùng のみます.
me|👁️|め|目|me|mắt|hospital|16|ハナさんは めが おおきいです。|Hana có đôi mắt to.|目 là mục, con mắt dựng đứng.
mimi|👂|みみ|耳|mimi|tai|hospital|16|みみが いたいです。|Tôi đau tai.|Hai tai nên hai lần み.
te|✋|て|手|te|tay|hospital|16|てを あらって ください。|Hãy rửa tay.|手 là thủ, có trong 手紙 (lá thư).
ha|🦷|は|歯|ha|răng|hospital|16|ねる まえに はを みがきます。|Trước khi ngủ tôi đánh răng.|歯 là xỉ: phía dưới trông như hàm răng trong miệng.
taionkei|🌡️|たいおんけい|体温計|taionkei|nhiệt kế|hospital|17|たいおんけいは どこですか。|Nhiệt kế ở đâu?|Thể ôn kế: đo độ ấm cơ thể.
beddo|🛏️|ベッド||beddo|giường|hospital|10|ベッドで やすんで ください。|Hãy nằm nghỉ trên giường.|Bed thành ベッド.
masuku|😷|マスク||masuku|khẩu trang|hospital|17|マスクを して います。|Tôi đang đeo khẩu trang.|Mask. Đeo khẩu trang dùng します.`.split('\n').forEach(l => {
  const [id, e, kana, kj, rm, vi, p, L, jp, ex, mn] = l.split('|'), w = { id, kana, kj: kj || undefined, rm, vi, p, L: 0, ga: +L, ex: [jp, ex], mn };
  const hv = [...kj].filter(c => HV[c]).map(c => HV[c]).join(' '); if (hv) w.hv = hv;
  addEmoji(id, e); W.push(w); WORD[id] = w;
});

const at = (ids, xs, y) => ids.map((id, i) => ({ id, x: xs[i], y, s: 1 }));
Object.assign(PLACES, {
  station: { jp: 'えき', vi: 'Nhà ga trung tâm', icon: '🚉', sil: '#8f8fc8', me: { x: 70, y: 176 }, npc: { who: 'ekiin', x: 290, y: 164 },
    objs: [...at(['kippu', 'chizu', 'shinbun', 'bentou'], [128, 166, 204, 242], 90), ...at(['shinkansen', 'hikouki'], [44, 82], 74), ...at(['nimotsu', 'shingou'], [150, 226], 176)] },
  restaurant: { jp: 'しょくどう', vi: 'Quán ăn góc phố', icon: '🍜', sil: '#b48a9c', me: { x: 40, y: 178 }, npc: { who: 'cook', x: 286, y: 116 },
    objs: [...at(['raamen', 'sushi', 'karee', 'keeki'], [40, 84, 128, 172], 78), ...at(['gohan', 'hashi', 'supuun', 'gyuunyuu', 'biiru'], [100, 138, 176, 214, 252], 148)] },
  park: { jp: 'こうえん', vi: 'Công viên sau mưa', icon: '🌳', sil: '#4f9f86', me: { x: 122, y: 178 }, npc: { who: 'kid', x: 188, y: 176 },
    objs: [...at(['yama', 'tori'], [60, 130], 76), ...at(['ki', 'hana'], [34, 78], 134), ...at(['ike'], [262], 142), ...at(['neko', 'inu', 'aisu'], [50, 236, 290], 182)] },
  hospital: { jp: 'びょういん', vi: 'Phòng khám nhỏ', icon: '🏥', sil: '#93a6cf', me: { x: 104, y: 178 }, npc: { who: 'doctor', x: 272, y: 172 },
    objs: [...at(['me', 'mimi', 'te', 'ha'], [36, 74, 112, 150], 72), ...at(['kusuri', 'taionkei', 'masuku'], [204, 244, 284], 88), ...at(['beddo'], [40], 164)] }
});
ORDER.push('station', 'restaurant', 'park', 'hospital');

/* ---------- Nền ---------- */
BG.station = b => {
  const { R, B, E } = tools(b);
  R('l', 0, 0, 320, 192); R('w', 0, 20, 320, 104); R('b', 0, 0, 320, 16); R('k', 0, 16, 320, 2); for (let x = 0; x < 320; x += 40) R('m', x, 0, 4, 16);
  B('d', 22, 44, 82, 36); R('p', 24, 46, 78, 3); R('y', 24, 76, 78, 2);
  R('q', 108, 40, 156, 56); R('k', 108, 92, 156, 1); R('n', 108, 93, 156, 5); R('k', 108, 98, 156, 1); B('p', 108, 34, 156, 16);
  b.font = '12px DotGothic16, sans-serif'; b.textAlign = 'center'; b.fillStyle = '#fff'; b.fillText('えき の ばいてん', 186, 46);
  for (let i = 0; i < 5; i++) { B('e', 118 + i * 28, 102, 18, 22); R('g', 124 + i * 28, 106, 6, 4); }
  R('k', 0, 124, 320, 1); R('e', 0, 125, 320, 67); R('y', 0, 132, 320, 5); for (let x = 0; x < 320; x += 6) R('o', x, 134, 3, 1);
  for (let x = 0; x < 320; x += 32) R('m', x, 138, 1, 54); for (let y = 154; y < 192; y += 16) R('m', 0, y, 320, 1);
  B('w', 268, 30, 44, 28); R('b', 272, 34, 36, 8); R('p', 272, 46, 24, 2); R('b', 272, 50, 30, 2);
};
BG.restaurant = b => {
  const { R, B, E, O } = tools(b);
  R('N', 0, 0, 320, 192); for (let x = 0; x < 320; x += 24) R('n', x, 0, 1, 124); R('r', 0, 0, 320, 18); R('k', 0, 18, 320, 2);
  for (let x = 12; x < 320; x += 42) { O('p', x + 8, 30, 8, 9); R('y', x + 2, 22, 13, 2); R('w', x + 5, 28, 6, 4); }
  R('w', 18, 50, 178, 32); R('k', 18, 80, 178, 1); R('n', 18, 81, 178, 5); R('k', 18, 86, 178, 1);
  B('w', 210, 48, 44, 40); b.fillStyle = PAL.k; b.font = '10px DotGothic16, sans-serif'; b.textAlign = 'center'; b.fillText('メニュー', 232, 60); R('p', 216, 66, 30, 2); R('p', 216, 72, 24, 2); R('p', 216, 78, 28, 2);
  R('k', 78, 148, 242, 1); R('o', 78, 149, 242, 6); R('n', 78, 155, 242, 18); R('k', 78, 173, 242, 1); R('n', 0, 124, 78, 68); R('n', 78, 174, 242, 18); for (let x = 0; x < 320; x += 20) R('k', x, 176, 1, 16);
  R('k', 0, 124, 78, 1); R('w', 270, 118, 50, 30); R('k', 270, 117, 50, 1);
};
BG.park = b => {
  const { R, E, B, O } = tools(b), r = rng(17);
  R('l', 0, 0, 320, 110); R('m', 0, 0, 320, 12); E('y', 286, 24, 11, 11); [[180, 22, 20, 6], [226, 40, 24, 6], [20, 24, 18, 5]].forEach(c => E('w', ...c));
  E('G', 60, 112, 90, 34); E('G', 240, 116, 110, 30); R('g', 0, 104, 320, 88); R('G', 0, 104, 320, 1);
  for (let i = 0; i < 90; i++) R(r() > .5 ? 'G' : 'y', Math.floor(r() * 320), 108 + Math.floor(r() * 82), 2, 1);
  E('k', 262, 144, 47, 13); E('m', 262, 144, 45, 11); E('l', 258, 142, 34, 6); for (let i = 0; i < 130; i++) E('N', Math.round(90 + i * 1), 158 + Math.round(Math.sin(i / 22) * 6), 5, 6);
};
BG.hospital = b => {
  const { R, B } = tools(b);
  R('w', 0, 0, 320, 192); R('l', 0, 92, 320, 36); R('k', 0, 92, 320, 1); R('k', 0, 128, 320, 1); R('e', 0, 129, 320, 63); for (let y = 129; y < 192; y += 14) for (let x = ((y - 129) % 28 ? 14 : 0); x < 320; x += 28) R('w', x, y, 14, 14);
  B('q', 12, 26, 162, 52); b.fillStyle = PAL.k; b.font = '11px DotGothic16, sans-serif'; b.textAlign = 'center'; b.fillText('からだの なまえ', 93, 40);
  R('k', 186, 90, 122, 1); R('m', 186, 91, 122, 4); R('k', 186, 95, 122, 1); B('w', 228, 20, 36, 36); R('r', 242, 25, 8, 26); R('r', 233, 34, 26, 8);
};

/* ---------- Cốt truyện chương 2 (tự viết) ---------- */
const findStepOf = (pool, who, rounds) => ({ t: 'find', pool, who, rounds, tmpl: id => ({ jp: `${L(id)}は どれですか。`, rm: `${WORD[id].rm} wa dore desu ka.`, vi: `${WORD[id].vi} là cái nào? (bấm vào đúng hình)`, reply: 'はい、それです。', replyRm: 'hai, sore desu.', replyVi: 'Đúng, cái đó.' }) });
const say = (who, jp, vi) => ({ t: 'say', who, jp, rm: toRomaji(jp), vi });
const opt = (jp, vi, o) => Object.assign({ jp, rm: toRomaji(jp), vi }, o);
const build = (vi, s, extra) => ({ t: 'build', vi, tokens: s.split(' '), extra, rm: toRomaji(s.replace(/ (は|が|を|に|で|へ|と|も)(?= )/g, '$1')) + '.' });
Object.assign(STORY, {
  station: [
    { t: 'narr', vi: 'Mưa đã tạnh hẳn. Hana kể rằng phía bên kia đường ray còn bốn khu phố chưa có tên. Bạn và Koto ra nhà ga trung tâm, bảng giờ tàu trống trơn.' },
    say('ekiin', 'おはよう ございます。どこへ いきますか。', 'Chào buổi sáng. Bạn đi đâu?'),
    build('Trả lời: “Tôi đi đến công viên cùng bạn.”', 'ともだち と こうえん へ いきます', ['を', 'で', 'きました']),
    say('ekiin', 'じゃ、この きっぷを かって ください。', 'Vậy hãy mua vé này.'),
    { t: 'choice', q: 'Hỏi giá vé:', opts: [opt('いくらですか。', 'Bao nhiêu tiền ạ?', { ok: true }), opt('なんじですか。', 'Mấy giờ ạ?', { reply: say('ekiin', 'いま くじですよ。', 'Bây giờ là 9 giờ đấy.'), tip: 'Hỏi giá dùng いくら. なんじ là hỏi giờ.' }), opt('だれですか。', 'Ai vậy ạ?', { reply: say('ekiin', 'え？わたしは えきいんです。', 'Hả? Tôi là nhân viên ga.'), tip: 'だれ hỏi người.' })] },
    say('ekiin', 'にひゃくえんです。', '200 yên.'), findStepOf('station', 'ekiin', 3),
    { t: 'choice', q: 'Bà cụ bên cạnh xách túi rất nặng. Bạn nói:', opts: [opt('もちましょうか。', 'Để cháu xách giúp nhé?', { ok: true }), opt('もっては いけません。', 'Không được xách.', { tip: 'V ては いけません là cấm. Đề nghị giúp thì dùng V ましょうか.' }), opt('もちたくないです。', 'Cháu không muốn xách.', { tip: 'V たくないです = không muốn làm. Muốn giúp thì dùng V ましょうか.' })] },
    { t: 'narr', vi: 'Bà cụ cười và chỉ sang quán ăn đang bốc khói: “Quán đó ngon lắm, cháu ghé đi.”' }, { t: 'unlock', place: 'restaurant' }],
  restaurant: [
    { t: 'narr', vi: 'Quán ăn nhỏ treo đèn lồng hồng. Ông chủ quán quên sạch tên các món mình nấu.' },
    say('cook', 'いらっしゃい！なにが たべたいですか。', 'Mời vào! Bạn muốn ăn gì?'),
    build('Trả lời: “Tôi muốn ăn ramen.”', 'ラーメン が たべたい です', ['ほしい', 'へ', 'たべます']),
    say('cook', 'すしと ラーメンと どちらが すきですか。', 'Sushi và ramen, bạn thích món nào hơn?'),
    { t: 'choice', q: 'Chọn câu trả lời đúng ngữ pháp:', opts: [opt('ラーメンの ほうが すきです。', 'Tôi thích ramen hơn.', { ok: true }), opt('ラーメンより すきです。', 'Thích hơn ramen.', { tip: 'より đứng sau món bị so sánh. Trả lời どちら thì dùng N の ほうが.' }), opt('ラーメンを すきです。', '(sai trợ từ)', { tip: 'すき đi với が, không đi với を.' })] },
    findStepOf('restaurant', 'cook', 4),
    say('cook', 'どうですか。', 'Thấy thế nào?'),
    { t: 'choice', q: 'Khen món vừa ăn xong:', opts: [opt('とても おいしかったです。', 'Rất ngon ạ.', { ok: true }), opt('とても おいしいでした。', '(chia sai)', { tip: 'Tính từ い sang quá khứ: bỏ い, thêm かったです → おいしかったです.' }), opt('ぜんぜん おいしかったです。', '(sai phó từ)', { tip: 'ぜんぜん đi với phủ định ở trình độ này.' })] },
    say('me', 'ごちそうさまでした。', 'Cảm ơn vì bữa ăn.'), { t: 'narr', vi: 'No bụng rồi. Từ ngoài công viên vọng lại tiếng trẻ con gọi mèo.' }, { t: 'unlock', place: 'park' }],
  park: [
    { t: 'narr', vi: 'Cỏ còn đọng nước. Một cậu bé đang ngó dưới từng gốc cây.' },
    say('kid', 'ねこが いない！いっしょに さがして！', 'Mèo biến mất rồi! Tìm cùng em với!'),
    { t: 'choice', q: 'Sora nói kiểu thân mật. Trả lời “Ừ, được”:', opts: [opt('うん、いいよ。', 'Ừ, được chứ.', { ok: true }), opt('ううん、いいよ。', 'Không, được.', { tip: 'うん = ừ, ううん = không. Khác nhau một âm う.' }), opt('いいえ、さがしません。', 'Không, tôi không tìm.', { reply: say('kid', 'えー！', 'Ơ kìa!'), tip: 'Từ chối thế này hơi lạnh lùng với trẻ con.' })] },
    findStepOf('park', 'kid', 4),
    build('Nói với Sora: “Con mèo ở dưới cái cây.”', 'ねこ は き の した に います', ['あります', 'うえ', 'を']),
    say('kid', 'あ、いた！ありがとう！', 'A, đây rồi! Cảm ơn!'),
    { t: 'choice', q: 'Sora hỏi 「ふじさんを みた ことが ある？」. Trả lời “Chưa từng”:', opts: [opt('ううん、ない。', 'Chưa, chưa từng.', { ok: true }), opt('ううん、みない。', 'Không, không xem.', { tip: 'Câu hỏi là ことが ある？ nên phủ định bằng ない.' }), opt('うん、ない。', 'Ừ, không có.', { tip: 'Phủ định thì mở đầu bằng ううん.' })] },
    { t: 'narr', vi: 'Hắt xì! Chạy dưới cỏ ướt nãy giờ, bạn thấy đầu nóng ran. Koto kéo tay bạn về phía phòng khám.' }, { t: 'unlock', place: 'hospital' }],
  hospital: [
    { t: 'narr', vi: 'Phòng khám nhỏ sạch bong. Bác sĩ Mori cầm nhiệt kế nhưng không nhớ nó tên gì.' },
    say('doctor', 'どう しましたか。', 'Bạn bị sao?'),
    build('Trả lời: “Tôi đau đầu.”', 'あたま が いたい です', ['を', 'ほしい', 'に']),
    findStepOf('hospital', 'doctor', 4),
    say('doctor', 'かぜですね。くすりを のまなければ なりません。', 'Bạn bị cảm rồi. Phải uống thuốc.'),
    { t: 'choice', q: 'Hỏi xem có được tắm bồn không:', opts: [opt('おふろに はいっても いいですか。', 'Tôi tắm bồn được không?', { ok: true }), opt('おふろに はいって ください。', 'Mời bác tắm bồn.', { reply: say('doctor', 'え？わたしが？', 'Hả? Tôi á?'), tip: 'V て ください là nhờ người khác làm. Xin phép dùng V ても いいですか.' }), opt('おふろに はいりましょう。', 'Cùng tắm bồn nào.', { reply: say('doctor', 'いいえ、けっこうです。', 'Không, cảm ơn.'), tip: 'V ましょう là rủ cùng làm.' })] },
    say('doctor', 'きょうは はいらないで ください。', 'Hôm nay xin đừng tắm bồn.'),
    say('doctor', 'げんきに なったら、また あそびに きて ください。', 'Khi nào khỏe thì lại đến chơi nhé.'),
    build('Đáp lại: “Dù bận tôi cũng sẽ đến.”', 'いそがしくても きます', ['いそがしかったら', 'きません']),
    say('doctor', 'おだいじに。', 'Chóng khỏe nhé.'), { t: 'finale2' }]
});
['station', 'restaurant', 'park', 'hospital'].forEach(id => { REPLAY[id] = () => [STORY[id].find(s => s.t === 'find')]; });
STEP.finale2 = async () => {
  SAVE.done.chapter2 = true; save(); sfx('up'); burst(160, 90, 60);
  await new Promise(res => {
    const box = openModal(`<h2>🌈 Chương 2 hoàn thành!</h2><p>Tám khu phố đã có tên trở lại. Giờ con tàu N5 đang chờ ở sân ga: 25 ga, mỗi ga một túi từ và ngữ pháp mới.</p><div class="row"><button class="btn pri" id="f-ok">Tuyệt!</button></div>`, { lock: true });
    box.querySelector('#f-ok').onclick = () => { modalClose = null; closeModal(); res(); };
  });
};
STORY.home.push({ t: 'unlock', place: 'station' });
if (SAVE.done.home) SAVE.opened.station = 1;

/* ---------- Bản đồ phía nam ---------- */
Object.assign(MAPPOS, { station: [52, 236], restaurant: [128, 222], park: [200, 250], hospital: [270, 222] });
function drawMapSouth(cv) {
  const b = cv.getContext('2d'), { R, B, O } = tools(b), r = rng(33);
  R('#8fe3b0', 0, 192, 320, 118); for (let i = 0; i < 60; i++) R(r() > .5 ? '#fff0f5' : '#ffd86b', Math.floor(r() * 318), 194 + Math.floor(r() * 112), 1, 1);
  R('k', 0, 194, 320, 8); R('n', 0, 195, 320, 6); for (let x = 0; x < 320; x += 8) R('N', x, 194, 3, 8); R('e', 0, 196, 320, 1); R('e', 0, 199, 320, 1);
  R('k', 30, 290, 262, 12); R('q', 31, 291, 260, 10); for (let x = 36; x < 288; x += 12) R('w', x, 295, 6, 1);
  [[14, 270], [92, 280], [164, 214], [306, 270], [236, 274]].forEach(([x, y]) => { O('G', x, y, 8, 7); R('n', x - 1, y + 8, 3, 4); });
  b.imageSmoothingEnabled = false; [['station', '🚉'], ['restaurant', '🍜'], ['park', '🌳'], ['hospital', '🏥']].forEach(([id, e]) => { const s = emojiSprite(e, 34), p = MAPPOS[id]; b.drawImage(s, p[0] - 18, p[1] - 22); });
}
