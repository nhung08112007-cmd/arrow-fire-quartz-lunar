/* Sinh dao/words.js từ gói js/data/hsk3.js + phần soạn thêm dưới đây.  Chạy: node tools/dao/build-words.js */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '../..');
const P = new Function(fs.readFileSync(root + '/js/data/hsk3.js', 'utf8') + ';return HSK3_PACK')();
const all = P.units.flatMap((u, i) => u.cards.map(c => ({ ...c, lv: i + 1 })));
/* kind: do = đồ vật · viec = động từ · cam = trạng thái · cau = từ nối, phó từ · hon = trừu tượng
   [từ, id hình, nghĩa ngắn, mẹo, câu ví dụ, dịch, tình huống] */
const T = {
  do: [
    ['苹果', 'apple', 'quả táo', '果 là “quả”, thấy 果 ở cuối thì thường là trái cây.', '这个苹果很甜。', 'Quả táo này rất ngọt.'],
    ['香蕉', 'banana', 'quả chuối', '香 = thơm (hương), 蕉 = cây chuối, có bộ thảo 艹 trên đầu.', '猴子喜欢吃香蕉。', 'Khỉ thích ăn chuối.'],
    ['西瓜', 'melon', 'dưa hấu', '西 = phía tây, 瓜 = dưa: “quả dưa đến từ phía tây”.', '夏天吃西瓜很凉快。', 'Mùa hè ăn dưa hấu rất mát.'],
    ['蛋糕', 'cake', 'bánh ngọt', '蛋 = trứng, 糕 = bánh: bánh làm từ trứng.', '生日的时候我们吃蛋糕。', 'Lúc sinh nhật chúng tôi ăn bánh ngọt.'],
    ['糖', 'candy', 'kẹo; đường', 'Bộ 米 (gạo) + 唐 gợi âm. Hán Việt đọc luôn là “đường”.', '孩子们都爱吃糖。', 'Bọn trẻ đều thích ăn kẹo.'],
    ['冰激凌', 'ice', 'kem', '冰 = băng. 激凌 phiên âm chữ “cream”.', '天太热了，我想吃冰激凌。', 'Trời nóng quá, tôi muốn ăn kem.'],
    ['鱼', 'fish', 'con cá', 'Đầu cá ở trên, thân có vảy ở giữa, nét ngang dưới là đuôi.', '河里有很多鱼。', 'Dưới sông có rất nhiều cá.'],
    ['伞', 'umbrella', 'cái ô (dù)', 'Nhìn y như chiếc ô đang mở: có mái, có nan, có cán.', '下雨了，你带伞了吗？', 'Mưa rồi, bạn có mang ô không?'],
    ['鞋', 'shoe', 'giày', 'Bộ 革 = da thuộc: giày làm bằng da.', '这双鞋有点儿大。', 'Đôi giày này hơi rộng.'],
    ['灯', 'lamp', 'đèn', '火 = lửa bên trái, 丁 gợi âm: ngọn lửa để soi sáng.', '房间里的灯还开着。', 'Đèn trong phòng vẫn đang bật.'],
    ['船', 'boat', 'thuyền', '舟 bên trái chính là chiếc thuyền.', '我们坐船去吧。', 'Chúng ta đi thuyền nhé.'],
    ['礼物', 'gift', 'quà tặng', 'Hán Việt “lễ vật”: đồ vật mang theo lễ nghĩa.', '谢谢你的礼物！', 'Cảm ơn món quà của bạn!'],
    ['月亮', 'moon', 'mặt trăng', '月 = trăng, 亮 = sáng.', '今晚的月亮真大。', 'Mặt trăng tối nay to thật.'],
    ['太阳', 'sun', 'mặt trời', 'Hán Việt “thái dương”. Chữ 阳 có 日 (mặt trời) bên phải.', '太阳出来了。', 'Mặt trời mọc rồi.']],
  viec: [
    ['跳', 'jump', 'nhảy', 'Bộ 足 (chân) bên trái: dùng chân để nhảy.', '小狗高兴得跳了起来。', 'Chú chó vui quá nhảy cẫng lên.'],
    ['哭', 'cry', 'khóc', 'Hai cái miệng 口口 mở to, dấu chấm là giọt nước mắt.', '别哭了，没事儿。', 'Đừng khóc nữa, không sao đâu.'],
    ['洗澡', 'bath', 'tắm', 'Cả hai chữ đều có ba chấm thuỷ 氵: toàn nước là nước.', '我每天晚上洗澡。', 'Tối nào tôi cũng tắm.'],
    ['爬', 'climb', 'leo, trèo; bò', 'Bộ 爪 = móng vuốt: bám móng mà leo.', '周末我们去爬山。', 'Cuối tuần chúng tôi đi leo núi.'],
    ['骑', 'ride', 'cưỡi, đi (xe đạp)', 'Bộ 马 = ngựa. Ngồi dạng chân hai bên thì dùng 骑, kể cả xe đạp.', '我骑自行车去学校。', 'Tôi đi xe đạp đến trường.'],
    ['拍照', 'photo', 'chụp ảnh', '拍 = vỗ, bấm (bộ 扌 tay), 照 = chiếu sáng, tấm ảnh.', '这里不能拍照。', 'Ở đây không được chụp ảnh.'],
    ['锻炼', 'gym', 'rèn luyện, tập thể dục', '钅 kim loại + 火 lửa: rèn sắt, rồi thành rèn người.', '他每天早上锻炼身体。', 'Sáng nào anh ấy cũng tập thể dục.'],
    ['睡觉', 'sleep', 'ngủ', '目 mắt + 垂 rũ xuống. Chú ý 觉 ở đây đọc jiào, không đọc jué.', '太晚了，快睡觉吧。', 'Muộn quá rồi, mau ngủ đi.']],
  cam: [
    ['饿', 'hungry', 'đói', '饣 (đồ ăn) + 我 (tôi): tôi cần ăn!', '我饿了，我们吃饭吧。', 'Tôi đói rồi, chúng ta ăn cơm đi.', 'Từ sáng đến giờ Mầm chưa ăn gì, bụng kêu ọt ọt.'],
    ['渴', 'thirsty', 'khát', 'Có 氵 (nước) vì đang cần nước. Đừng lẫn với 喝 (uống), có 口 (miệng).', '我渴了，想喝水。', 'Tôi khát rồi, muốn uống nước.', 'Chạy một vòng dưới nắng xong, cổ họng Mầm khô rang.'],
    ['饱', 'full', 'no', '饣 (đồ ăn) + 包 (gói): bụng căng như cái bánh bao.', '我吃饱了，谢谢。', 'Tôi ăn no rồi, cảm ơn.', 'Mầm vừa ăn hết hai mươi giọt sao, bụng tròn vo.'],
    ['开心', 'happy', 'vui vẻ', '开 = mở, 心 = tim: mở cờ trong bụng.', '今天我玩儿得很开心。', 'Hôm nay tôi chơi rất vui.', 'Mầm được cô Bông tặng quà, cười tít cả mắt.'],
    ['难过', 'sad', 'buồn', '难 = khó, 过 = qua: có chuyện khó mà vượt qua.', '听到这件事，他很难过。', 'Nghe chuyện này, anh ấy rất buồn.', 'Bạn thân chuyển nhà đi xa, Mầm ngồi cúi mặt.'],
    ['生气', 'angry', 'tức giận', '生 = sinh ra, 气 = khí: bốc hơi lên đầu.', '妈妈生气了。', 'Mẹ giận rồi.', 'Có kẻ lấy trộm giọt sao, mặt Mầm đỏ bừng.'],
    ['着急', 'worry', 'sốt ruột, lo cuống', 'Ở đây 着 đọc zháo. 急 = “cấp” trong cấp bách.', '别着急，还有时间。', 'Đừng sốt ruột, vẫn còn thời gian.', 'Sắp trễ giờ mà tìm mãi không thấy giày, Mầm cuống cuồng.'],
    ['脏', 'dirty', 'bẩn', 'Ở nghĩa “bẩn” đọc zāng. Trái nghĩa là 干净.', '你的手太脏了，去洗洗吧。', 'Tay bạn bẩn quá, đi rửa đi.', 'Mầm vừa ngã vào vũng bùn, lấm lem từ đầu tới chân.']],
  cau: [
    ['如果', '', 'nếu', 'Hay đi với 就: 如果…, …就…', '如果明天下雨，我们就不去公园了。', 'Nếu ngày mai mưa thì chúng ta không đi công viên nữa.'],
    ['不但', '', 'không những', 'Đi cặp với 而且: 不但…，而且…', '她不但会唱歌，而且会跳舞。', 'Cô ấy không những biết hát mà còn biết nhảy.'],
    ['其实', '', 'thật ra', 'Hán Việt “kỳ thực”: mở ra sự thật khác với vẻ ngoài.', '他看起来很年轻，其实已经五十岁了。', 'Ông ấy trông rất trẻ, thật ra đã năm mươi tuổi rồi.'],
    ['终于', '', 'cuối cùng (cũng)', '终 = “chung” trong chung kết. Dùng khi chờ lâu mới được.', '等了两个小时，他终于来了。', 'Đợi hai tiếng, cuối cùng anh ấy cũng đến.'],
    ['一直', '', 'suốt, liên tục', '直 = thẳng: kéo một đường thẳng không ngắt.', '昨天下午一直在下雨。', 'Chiều hôm qua mưa suốt.'],
    ['或者', '', 'hoặc, hoặc là', 'Câu kể dùng 或者, câu hỏi chọn A hay B dùng 还是.', '周末我想看书或者看电影。', 'Cuối tuần tôi muốn đọc sách hoặc xem phim.']],
  hon: [
    ['机会', '#ffd34d', 'cơ hội', 'Đọc theo Hán Việt là ra ngay: cơ hội.', '这是一个好机会。', 'Đây là một cơ hội tốt.', 'Có người mời bạn lên hát trên đài. Cả đời mới có một lần, phải nắm lấy thứ này!'],
    ['影响', '#a78bfa', 'ảnh hưởng', '影 = bóng (ảnh), 响 = tiếng vang (hưởng): bóng và tiếng lan ra chỗ khác.', '玩手机会影响学习。', 'Chơi điện thoại sẽ ảnh hưởng việc học.', 'Hàng xóm mở nhạc to cả đêm, sáng ra bạn ngủ gật trong lớp. Tiếng nhạc đã làm gì tới việc học?'],
    ['习惯', '#7dd3c0', 'thói quen; quen', 'Hán Việt “tập quán”: làm đi làm lại thành nếp.', '早睡早起是个好习惯。', 'Ngủ sớm dậy sớm là một thói quen tốt.', 'Sáng nào bạn cũng uống một cốc nước, hôm nào quên là thấy thiếu.'],
    ['关系', '#ff9ebb', 'quan hệ', '系 có sợi tơ 糸 ở dưới: sợi dây nối người với người.', '我们的关系很好。', 'Quan hệ của chúng tôi rất tốt.', 'Giữa Mầm và cô Bông có một sợi dây vô hình, càng thân càng chặt.'],
    ['变化', '#8ec5ff', 'sự thay đổi', 'Hán Việt “biến hoá”.', '这个城市的变化很大。', 'Thành phố này thay đổi rất nhiều.', 'Đi xa mười năm mới về, con phố cũ đã khác hẳn. Bạn đang nhìn thấy điều gì?'],
    ['办法', '#ffb366', 'cách, biện pháp', '办 = làm (biện), 法 = phép: phép để làm cho xong việc.', '我有一个好办法。', 'Tôi có một cách hay.', 'Mất chìa khoá! Nghĩ mãi… à, nhờ thợ mở. Bạn vừa nghĩ ra thứ gì?']]
};
const words = [];
for (const kind in T) for (const [w, art, vi, tip, s, t, sit] of T[kind]) {
  const c = all.find(c => c.word === w);
  if (!c) throw 'Không có trong gói HSK: ' + w;
  if (!s.includes(w)) throw 'Câu không chứa từ: ' + w;
  const hv = (c.usage.match(/Hán Việt:\s*([^·;.]+)/) || [])[1] || '';
  words.push({ w, py: c.ipa, hv: hv.trim(), hsk: c.lv, kind, art, vi, tip, s, t, sit });
}
const seen = {}, dict = all.filter(c => /^[\u4e00-\u9fff]+$/.test(c.word) && !seen[c.word] && (seen[c.word] = 1)).map(c => c.word + ' ' + c.ipa.split(/[\/,;(（]/)[0].trim());
fs.writeFileSync(root + '/dao/words.js', '/* Tệp sinh tự động bởi tools/dao/build-words.js, đừng sửa tay. */\nconst WORDS = [\n' + words.map(x => JSON.stringify(x)).join(',\n') + '\n];\n/* từ điển nhỏ cho bàn phím pinyin (HSK 1–4) */\nconst DICT = ' + JSON.stringify(dict.join('|')) + '.split("|");\n');
words.forEach(x => console.log(x.w, x.py, x.hv, 'HSK' + x.hsk));
