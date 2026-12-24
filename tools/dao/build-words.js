/* Sinh dao/words.js từ gói js/data/hsk3.js + phần soạn thêm dưới đây.  Chạy: node tools/dao/build-words.js */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '../..');
const P = new Function(fs.readFileSync(root + '/js/data/hsk3.js', 'utf8') + ';return HSK3_PACK')();
const skipped = [], nomean = [];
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

/* ---------- phần mở rộng HSK 1–9 ----------
   Nguồn mở, tải từ npm vào thư mục SRC (tham số 1): hsk3.1-syllabus (MIT), hanviet-pinyin-words (MIT), opencc-js (MIT),
   cedict-json (CC BY-SA 4.0), hsk-sentences-audio (dữ liệu CC BY-SA 4.0), cldr-annotations-full (Unicode).
   Tham số 2 (tuỳ chọn): từ điển Trung–Việt dạng CEDICT; có thì nghĩa Việt thay cho nghĩa Anh ở HSK 5–9. */
const SRC = process.argv[2], VI = process.argv[3]; if (!SRC) throw 'Thiếu thư mục nguồn npm';
const js = f => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));
const OpenCC = require(path.join(SRC, 'opencc/package/dist/umd/full.js')), toT = OpenCC.Converter({ from: 'cn', to: 't' });
const HV = new Function(fs.readFileSync(path.join(SRC, 'hanviet-pinyin-words/package/src/hanvietData.js'), 'utf8').replace(/export const hanvietData\s*=/, 'return '))();
const bare = p => p.toLowerCase().normalize('NFD').replace(/u[\u0300-\u036f]*\u0308[\u0300-\u036f]*/g, 'v').replace(/[^a-z]/g, '');
const TONE = { '\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4 };
const SYL = new Set(Object.values(HV).flatMap(o => Object.keys(o)).filter(k => k !== '*').map(k => k.replace(/u:|ü/g, 'v').replace(/\d/, '')));
/* tách pinyin liền thành từng âm theo cách đọc đã biết của từng chữ, rồi tra Hán Việt */
/* dữ liệu soạn trong app: tools/dao/data/ (dạng từng tệp ghi trong dao/NGUON.md) */
const lines = f => fs.readFileSync(path.join(__dirname, 'data', f), 'utf8').split('\n').filter(Boolean), pairs = f => Object.fromEntries(lines(f).map(l => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1)]; }));
const HVX = Object.fromEntries(lines('hv.txt').map(l => l.split(' ')));
const MEAN = { ...pairs('langle.txt'), ...pairs('mean.txt') }, TR = {}, OWN = {}, MYEMO = {}, HOMO = lines('homo.txt').map(l => l.split('|'));
for (const l of lines('sent.txt')) { const [c, t, ws] = l.split('|'); for (const w of ws.split(' ')) TR[w] = [c, t]; }
for (const l of lines('own.txt')) { const [w, c, t, m] = l.split('|'); OWN[w] = [c, t]; if (m) MEAN[w] = m; }
for (const l of lines('emo.txt')) { const [e, ...ws] = l.trim().split(/\s+/); for (const w of ws) MYEMO[w] = MYEMO[w] || e; }
function hanviet(w, py) {
  const flat = []; for (const c of py.toLowerCase().normalize('NFD')) { if (/[a-z]/.test(c)) flat.push([c, 0]); else if (TONE[c] && flat.length) flat[flat.length - 1][1] = TONE[c]; else if (c === '\u0308' && flat.length) flat[flat.length - 1][0] = 'v'; }
  const T = [...toT(w)], S = [...w]; if (T.length !== S.length) return '';
  const go = (i, p) => {
    if (i === S.length) return p === flat.length ? [] : null;
    const tab = HVX[S[i]] ? { '*': [HVX[S[i]]] } : HV[T[i]] || HV[S[i]] || {}, cand = [];
    for (const k in tab) { const m = k.match(/^([a-zü:]+)(\d)$/); if (!m) continue; const b = m[1].replace(/u:|ü/g, 'v'); if (flat.slice(p, p + b.length).map(x => x[0]).join('') !== b) continue; const t = flat.slice(p, p + b.length).reduce((a, x) => a || x[1], 0); cand.push([+m[2] === (t || 5) ? 0 : t ? 2 : 1, b.length, (tab[k][0] || '')]); }
    /* '*': chữ chỉ có một âm Hán Việt, dữ liệu không ghi cách đọc */
    if (tab['*'] || !Object.keys(tab).length) for (let n = Math.min(6, flat.length - p); n; n--) if ((HVX[S[i]] || SYL.has(flat.slice(p, p + n).map(x => x[0]).join(''))) && !flat.slice(p, p + n - 1).some((x, i) => x[1] && flat.slice(p + i + 1, p + n).some(y => y[1]))) cand.push([3, n, (tab['*'] || ['?'])[0]]);
    cand.sort((a, b) => a[0] - b[0]); for (const c of cand) { if (!c[2]) continue; const r = go(i + 1, p + c[1]); if (r) return [c[2], ...r]; }
    if (S[i] === '儿' && flat[p] && flat[p][0] === 'r') { const r = go(i + 1, p + 1); if (r) return ['nhi', ...r]; } return null;
  };
  const o = (go(0, 0) || []).join(' '); return o.includes('?') ? '' : o;
}
/* nghĩa: bỏ chú thích lượng từ, dạng khác, họ người */
const JUNK = /^(CL:|variant of|old variant|see |also written|also pr|surname|abbr\. for|used in |\(old\)|erhua|họ )/i;
const cut = (a, n) => { let o = ''; for (let d of a) { d = d.replace(/\[[^\]]*\]/g, '').replace(/[\u4e00-\u9fff]+\|/g, '').replace(/\s*\([^)]{26,}\)/g, '').trim(); if (!d || JUNK.test(d)) continue; if (!o) o = d; else if ((o + '; ' + d).length <= n) o += '; ' + d; else break; } return o.length > n + 14 ? o.slice(0, n + 10).replace(/[\s,;(][^\s,;(]*$/, '') + '…' : o; };
const EN = {}; { const raw = js('cedj/package/cedict.json'); for (const e of Array.isArray(raw) ? raw : Object.values(raw)) (EN[e.simplified] = EN[e.simplified] || []).push([bare([].concat(e.pinyin).join('').replace(/u:/g, 'ü')), [].concat(e.english)]); }
const VN = {}; if (VI) for (const l of fs.readFileSync(VI, 'utf8').split('\n')) { const m = l.match(/^\S+ (\S+) \[([^\]]+)\] \/(.+)\/\s*$/); if (m) (VN[m[1]] = VN[m[1]] || []).push([bare(m[2].replace(/u:/g, 'ü')), m[3].split('/')]); }
/* lọc nghĩa Việt: bỏ lượng từ, dị thể, ghi chú cách đọc, chữ Hán lẫn trong nghĩa (lộ đáp án); họ người xếp cuối */
const JV = /^(\(?(LT|CL|lượng từ)\s*:|\(?họ [A-ZĐ]|họ$|(một )?biến thể|dạng biến thể|(cũng|còn) (được )?(đọc|viết|phát âm|gọi)|xem |xem:|phát âm|cách (đọc|viết)|dùng trong|được dùng trong|viết tắt (của|cho)|chữ viết tắt)/i;
const clean = a => { const o = a.map(d => d.replace(/\s*\((LT|CL|lượng từ)\s*:[^)]*\)/gi, '').replace(/;?\s*(LT|CL|lượng từ)\s*:.*$/i, '').replace(/\(([^()]*[\u4e00-\u9fff][^()]*)\)/g, '').replace(/[\u4e00-\u9fff|]+/g, '').replace(/\s*\((thành ngữ|toán học|toán|đại từ|khẩu ngữ|từ mượn|nghĩa bóng|nghĩa đen|dạng ràng buộc|hình thái ràng buộc|hình thức ràng buộc|hình thức kết hợp|dạng kết hợp|định ngữ|văn học|thân mật|thông tục|trang trọng|thán từ|tượng thanh|bound form)\)\s*/gi, ' ').replace(/\s+([,;.])/g, '$1').replace(/\s+/g, ' ').trim()).filter(Boolean); const g = o.filter(d => !JV.test(d)); const nx = g.map(d => d.replace(/^nghĩa bóng:?\s*/i, '')), lit = d => /^nghĩa đen/i.test(d); return [...new Set([...nx.filter(d => !lit(d)), ...nx.filter(lit)])]; };
if (VI) { for (const w in VN) VN[w] = VN[w].map(x => [x[0], clean(x[1])]).filter(x => x[1].length); }
const gloss = (D, w, py, n) => { const l = D[w] || D[w.replace(/儿$/, '')] || [], b = bare(py), hit = l.filter(x => x[0] === b); return cut((hit.length ? hit : l).flatMap(x => x[1]), n); };
/* hình: tên biểu tượng trong CLDR tiếng Trung trùng khớp với từ */
const EMO = {}; for (const f of ['cldr/package/annotations/zh/annotations.json']) { const a = js(f).annotations.annotations; for (const e in a) { if (/[\u{1F1E6}-\u{1F1FF}\u200d]/u.test(e) || !/\p{Extended_Pictographic}/u.test(e) || !/\p{Emoji_Presentation}|\ufe0f|[\u2600-\u27bf]/u.test(e)) continue; const t = (a[e].tts || [])[0]; for (const k of a[e].default || []) { const sc = k === t ? 0 : t && t.endsWith(k) && k.length > 1 ? 1 + t.length - k.length : 99; if (sc < 4 && (!EMO[k] || sc < EMO[k][1])) EMO[k] = [e, sc]; } if (t && !EMO[t]) EMO[t] = [e, 0]; } }
const NOEMO = new Set((process.env.NOEMO || fs.readFileSync(path.join(__dirname, 'noemo.txt'), 'utf8')).split(/\s+/));

/* nghĩa viết tay cho các từ không có trong từ điển nguồn */
const FILL = Object.fromEntries(`收看=xem (chương trình TV)|啰唆=dài dòng, lắm lời; phiền phức|审视=xem xét kỹ, soi xét|嫌弃=chê, ghét bỏ|姓氏=họ (tên họ)|抢=cướp, giành, tranh|环节=khâu, mắt xích|较=tương đối, khá; so với|呀=a, à (ngạc nhiên; trợ từ cuối câu)|上半场=hiệp một|下半场=hiệp hai|顺差=xuất siêu, thặng dư|方=vuông; phía, bên; phương|清=trong, trong vắt; rõ ràng|占=chiếm, chiếm giữ|念=đọc to; học; nhớ nhung|合=đóng, khép; hợp lại; phù hợp|族=dân tộc; tộc, nhóm người|客房=phòng khách sạn, phòng cho khách|即=tức là; ngay, liền|人间=nhân gian, cõi đời|纪录=kỷ lục; ghi chép|大伙儿=mọi người|下功夫=bỏ công sức|小偷儿=kẻ trộm|新媒体=truyền thông mới|新能源=năng lượng mới|标识=ký hiệu, dấu nhận biết|不予=không cho, không chấp thuận|纯朴=chất phác|此致=kính thư (cuối thư)|打盹儿=ngủ gật|得意扬扬=dương dương tự đắc|精彩纷呈=đặc sắc muôn vẻ|居于=ở vào (vị trí)|来之不易=khó khăn lắm mới có được|老伴儿=bạn đời lúc già|离谱儿=quá đáng, vô lý|两翼=hai cánh|没准儿=không chừng, có thể|磨炼=tôi luyện, rèn giũa|纳闷儿=thắc mắc, khó hiểu|人缘儿=được lòng người, nhân duyên|泰斗=bậc thầy hàng đầu|玩意儿=đồ chơi; thứ, món|无可厚非=không đáng trách nhiều|效仿=bắt chước, noi theo|心急如焚=lòng nóng như lửa đốt|星系=thiên hà|压轴=tiết mục áp chót, tiết mục đinh|揠苗助长=nóng vội hỏng việc (kéo mạ cho mau lớn)|抑扬顿挫=trầm bổng nhịp nhàng|致力于=dốc sức vào|做证=làm chứng|做主=làm chủ, tự quyết`.split('|').map(x => x.split('=')));
const rows = js('hsk3.1-syllabus/package/vocabulary.json').flatMap(e => typeof e[0] === 'number' ? [e] : [e[0]]), done = new Map();
const hand = {}; for (const kind in T) for (const [w, art, vi, tip, s, t, sit] of T[kind]) { if (!s.includes(w)) throw 'Câu không chứa từ: ' + w; hand[w] = { kind, art, vi, tip, s, t, sit }; }
const POS = { 名: 'n', 动: 'v', 形: 'a' };
for (const [, L, w0, py0, pos] of rows) {
  const w = w0.replace(/（.*?）|\(.*?\)/g, '').split(/[|/｜]/)[0].trim(); if (!/^[\u4e00-\u9fff]+$/.test(w)) { skipped.push(w0); continue; }
  const lv = L === '7-9' ? 7 : +L, c = all.find(c => c.word === w), h = hand[w] || {}; let py = (c ? c.ipa.split(/[/,;]/)[0] : py0.split(/[/,;（(]/)[0]).trim();
  const p0 = POS[pos[0]];
  if (done.has(w)) {   // cùng mặt chữ, khác âm hoặc khác nghĩa: thành từ riêng, id = chữ + số
    const o = done.get(w), i = HOMO.findIndex(h => h[0] === w && h[1] === py0); if (i < 0) throw 'Thiếu trong homo.txt: ' + w + ' ' + py0;
    const [[, hp, hm, hs, ht, hh]] = HOMO.splice(i, 1); if (bare(py0) !== bare(o.py) && !o.tip) o.tip = `Còn đọc là ${py0}.`;
    let n = 2; while (done.has(w + n)) n++; done.set(w + n, { w, id: w + n, py: hp, hv: hh || hanviet(w, hp), hsk: lv, kind: p0 === 'n' ? 'hon' : p0 === 'v' ? 'viec' : p0 === 'a' ? 'cam' : 'cau', art: '', emo: '', vi: hm, en: 0, tip: hp === o.py ? 'Cùng cách đọc, khác nghĩa.' : `Khi đọc là ${o.py} thì nghĩa khác.`, s: hs, t: ht, sit: '' }); continue;
  }
  const p = POS[pos[0]] || (c ? { 'Danh từ': 'n', 'Động từ': 'v', 'Tính từ': 'a' }[c.part] : '') || (pos.length ? 'x' : w.length > 3 ? 'i' : 'x');
  const emo = MYEMO[w] || (!NOEMO.has(w) && EMO[w] ? EMO[w][0] : ''), x = OWN[w] || TR[w], ex = c && c.examples.find(e => e.s.includes(w));
  const kind = h.kind || (p === 'n' ? emo ? 'do' : 'hon' : p === 'v' ? 'viec' : p === 'a' ? 'cam' : p === 'i' ? 'hon' : 'cau');
  const vi = h.vi || (c ? c.meaning : MEAN[w] || FILL[w] || gloss(VN, w, py, 44)), en = vi ? '' : gloss(EN, w, py, 44);
  const o = { w, py, hv: c ? ((c.usage.match(/Hán Việt:\s*([^·;.]+)/) || [])[1] || '').trim() : hanviet(w, py), hsk: lv, kind, art: h.art || '', emo: h.art ? '' : emo, vi: vi || en, en: vi ? 0 : 1, tip: h.tip || (c && c.note) || '', s: h.s || (ex ? ex.s : x ? x[0] : ''), t: h.t || (ex ? ex.t : x ? x[1] : ''), sit: h.sit || '' };
  if (o.s && !o.s.includes(w)) o.s = o.t = ''; if (!o.vi) { nomean.push(w); o.vi = o.hv; } done.set(w, o);
}
/* mỗi cấp chia thành chặng ~40 từ, trải đều các loại; các từ soạn tay nằm ở chặng đầu của HSK 3 */
const out = []; for (let l = 1; l <= 7; l++) {
  const ws = [...done.values()].filter(o => o.hsk === l), n = Math.round(ws.length / 40), bag = Array.from({ length: n }, () => []), first = l === 3 ? ws.filter(o => hand[o.w]) : []; first.forEach(o => bag[0].push(o));
  for (const k of ['do', 'viec', 'cam', 'cau', 'hon']) { const g = ws.filter(o => o.kind === k && !first.includes(o)), from = first.length ? 1 : 0; g.forEach((o, i) => bag[from + Math.floor(i * (n - from) / g.length)].push(o)); }
  bag.forEach((b, i) => b.forEach(o => { o.ch = i; out.push(o); }));
}
const F = ['w', 'py', 'hv', 'hsk', 'ch', 'kind', 'vi', 'en', 's', 't', 'art', 'emo', 'tip', 'sit', 'id'];
const pack = a => a.map(o => { const r = F.map(f => o[f]); while (r[r.length - 1] === '') r.pop(); return JSON.stringify(r); }).join(',\n');
const head = '/* Sinh tự động bởi tools/dao/build-words.js, đừng sửa tay. Nguồn & giấy phép: dao/NGUON.md */\n';
fs.rmSync(root + '/dao/words.js', { force: true });
fs.writeFileSync(root + '/dao/words1.js', head + `const WF = ${JSON.stringify(F)};\nconst W1 = [\n${pack(out.filter(o => o.hsk < 5))}\n];\n`);
fs.writeFileSync(root + '/dao/words2.js', head + `const W2 = [\n${pack(out.filter(o => o.hsk > 4))}\n];\n`);
const cnt = (f, a = out) => a.reduce((m, o) => (m[f(o)] = (m[f(o)] || 0) + 1, m), {});
console.log(out.length, 'từ', cnt(o => o.hsk), cnt(o => o.kind), 'bỏ', skipped.length, skipped.slice(0, 20).join(' '));
console.log('không nghĩa', nomean.length, nomean.join(' '), '| thiếu HV', out.filter(o => !o.hv).length, out.filter(o => !o.hv).slice(0, 25).map(o => o.w + o.py).join(' '), '| thiếu câu', cnt(o => o.hsk, out.filter(o => !o.s)));
console.log('soạn tay', out.filter(o => o.art).length, '/', Object.keys(hand).length); if (process.env.EMOLIST) console.log(out.filter(o => o.emo).map(o => o.w + o.emo).join(' '));
