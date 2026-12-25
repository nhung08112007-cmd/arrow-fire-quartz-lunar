/* Văn hoá Trung Hoa lồng vào từng khu: lịch âm, lễ tết, chuyện sau con chữ, thành ngữ, đố đèn, 12 bài đọc văn hoá. Lời văn tự soạn. */
/* ---------- lịch âm 1900–2049: mỗi năm một số, 4 bit cuối là tháng nhuận, 12 bit giữa là tháng đủ/thiếu ---------- */
const Lich = {
  T: '04bd8 04ae0 0a570 054d5 0d260 0d950 16554 056a0 09ad0 055d2 04ae0 0a5b6 0a4d0 0d250 1d255 0b540 0d6a0 0ada2 095b0 14977 04970 0a4b0 0b4b5 06a50 06d40 1ab54 02b60 09570 052f2 04970 06566 0d4a0 0ea50 16a95 05ad0 02b60 186e3 092e0 1c8d7 0c950 0d4a0 1d8a6 0b550 056a0 1a5b4 025d0 092d0 0d2b2 0a950 0b557 06ca0 0b550 15355 04da0 0a5b0 14573 052b0 0a9a8 0e950 06aa0 0aea6 0ab50 04b60 0aae4 0a570 05260 0f263 0d950 05b57 056a0 096d0 04dd5 04ad0 0a4d0 0d4d4 0d250 0d558 0b540 0b6a0 195a6 095b0 049b0 0a974 0a4b0 0b27a 06a50 06d40 0af46 0ab60 09570 04af5 04970 064b0 074a3 0ea50 06b58 05ac0 0ab60 096d5 092e0 0c960 0d954 0d4a0 0da50 07552 056a0 0abb7 025d0 092d0 0cab5 0a950 0b4a0 0baa4 0ad50 055d9 04ba0 0a5b0 15176 052b0 0a930 07954 06aa0 0ad50 05b52 04b60 0a6e6 0a4e0 0d260 0ea65 0d530 05aa0 076a3 096d0 04afb 04ad0 0a4d0 1d0b6 0d250 0d520 0dd45 0b5a0 056d0 055b2 049b0 0a577 0a4b0 0aa50 1b255 06d20 0ada0'.split(' ').map(x => parseInt(x, 16)),
  num: d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), B: Math.round(Date.UTC(1900, 0, 31) / 864e5),
  leap(y) { const i = this.T[y - 1900], m = i & 15; return m ? [m, i >> 16 ? 30 : 29] : [0, 0]; }, mon(y, m) { return this.T[y - 1900] & (0x10000 >> m) ? 30 : 29; },
  len(y) { let s = this.leap(y)[1]; for (let m = 1; m < 13; m++) s += this.mon(y, m); return s; },
  /* dương → âm: { y, m, d, leap } ; ngoài khoảng 1900–2049 trả về null */
  am(date) { let n = this.num(date) - this.B, y = 1900; if (n < 0) return null; for (; y < 2050; y++) { const L = this.len(y); if (n < L) break; n -= L; } if (y > 2049) return null; const [lm, ld] = this.leap(y); for (let m = 1; m < 13; m++) { const a = this.mon(y, m); if (n < a) return { y, m, d: n + 1, leap: false }; n -= a; if (m === lm) { if (n < ld) return { y, m, d: n + 1, leap: true }; n -= ld; } } return null; },
  duong(y, m, d) { let n = this.B; for (let i = 1900; i < y; i++) n += this.len(i); const [lm, ld] = this.leap(y); for (let i = 1; i < m; i++) n += this.mon(y, i) + (i === lm ? ld : 0); if (d < 0) d = this.mon(y, m) + (m === lm ? ld : 0) + 1 + d; const u = new Date((n + d - 1) * 864e5); return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate()); },
  /* tiết khí: kinh độ mặt trời (gần đúng tới vài phút), theo giờ Bắc Kinh */
  sun(ms) { const n = ms / 864e5 + 2440587.5 - 2451545, g = (357.528 + .9856003 * n) * Math.PI / 180; return ((280.46 + .9856474 * n + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g) - .0057) % 360 + 360) % 360; },
  tiet(date) { const a = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - 8 * 36e5, k = Math.floor(this.sun(a + 864e5 - 1) / 15), i = (k + 3) % 24; return { i, on: Math.floor(this.sun(a - 1) / 15) !== k }; },
  zh(l) { const D = '一二三四五六七八九十', M = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊']; return `${l.leap ? '闰' : ''}${M[l.m - 1]}月${l.d < 11 ? '初' + D[l.d - 1] : l.d < 20 ? '十' + D[l.d - 11] : l.d === 20 ? '二十' : l.d < 30 ? '廿' + D[l.d - 21] : '三十'}`; },
  can: y => '甲乙丙丁戊己庚辛壬癸'[(y - 4) % 10] + '子丑寅卯辰巳午未申酉戌亥'[(y - 4) % 12], canvi: y => ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'][(y - 4) % 10] + ' ' + ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'][(y - 4) % 12],
};
const TIET = [['立春', 'Lập xuân', 'xuân bắt đầu'], ['雨水', 'Vũ thuỷ', 'mưa xuân về'], ['惊蛰', 'Kinh trập', 'sấm gọi sâu bọ dậy'], ['春分', 'Xuân phân', 'ngày dài bằng đêm'], ['清明', 'Thanh minh', 'trời trong, đi tảo mộ'], ['谷雨', 'Cốc vũ', 'mưa nuôi mạ'], ['立夏', 'Lập hạ', 'hè bắt đầu'], ['小满', 'Tiểu mãn', 'hạt lúa mì bắt đầu mẩy'], ['芒种', 'Mang chủng', 'mùa gieo cấy'], ['夏至', 'Hạ chí', 'ngày dài nhất năm'], ['小暑', 'Tiểu thử', 'nóng vừa'], ['大暑', 'Đại thử', 'nóng nhất năm'], ['立秋', 'Lập thu', 'thu bắt đầu'], ['处暑', 'Xử thử', 'hết nóng'], ['白露', 'Bạch lộ', 'sương trắng buổi sớm'], ['秋分', 'Thu phân', 'đêm dài bằng ngày'], ['寒露', 'Hàn lộ', 'sương lạnh'], ['霜降', 'Sương giáng', 'sương muối đầu mùa'], ['立冬', 'Lập đông', 'đông bắt đầu'], ['小雪', 'Tiểu tuyết', 'tuyết nhẹ'], ['大雪', 'Đại tuyết', 'tuyết dày'], ['冬至', 'Đông chí', 'đêm dài nhất năm'], ['小寒', 'Tiểu hàn', 'rét vừa'], ['大寒', 'Đại hàn', 'rét nhất năm']];
/* lễ tết: [mã, chữ, pinyin, tên Việt, ngày âm [tháng, ngày] hoặc chỉ số tiết khí, món ăn, lời chúc, lời chúc dịch, sticker, bài đọc] */
const FEST = [
  ['xuan', '春节', 'Chūnjié', 'Tết Âm lịch', [1, 1], '饺子 sủi cảo, 年糕 bánh tổ', '新年快乐，恭喜发财！', 'Năm mới vui vẻ, chúc phát tài!', 'longden'],
  ['nguyen', '元宵节', 'Yuánxiāojié', 'Tết Nguyên tiêu', [1, 15], '汤圆 bánh trôi nhân ngọt', '元宵节快乐，团团圆圆！', 'Rằm tháng Giêng vui vẻ, cả nhà sum vầy!', 'tangyuan'],
  ['thanh', '清明节', 'Qīngmíngjié', 'Tết Thanh minh', 4, '青团 bánh nếp ngải xanh', '我们去看看爷爷奶奶。', 'Chúng mình đi thăm mộ ông bà.', 'dieu'],
  ['doan', '端午节', 'Duānwǔjié', 'Tết Đoan ngọ', [5, 5], '粽子 bánh chưng lá tre', '端午安康！', 'Đoan ngọ bình an!', 'zongzi'],
  ['that', '七夕节', 'Qīxījié', 'Lễ Thất tịch', [7, 7], '巧果 bánh khéo tay', '愿有情人在一起。', 'Mong những người thương nhau được ở bên nhau.', 'trang'],
  ['trung', '中秋节', 'Zhōngqiūjié', 'Tết Trung thu', [8, 15], '月饼 bánh trung thu', '中秋快乐，月圆人圆！', 'Trung thu vui vẻ, trăng tròn người sum họp!', 'trungthu'],
  ['cuu', '重阳节', 'Chóngyángjié', 'Tết Trùng cửu', [9, 9], '重阳糕 bánh Trùng dương, trà hoa cúc', '祝爷爷奶奶身体健康！', 'Chúc ông bà mạnh khoẻ!', 'quat'],
  ['dong', '冬至', 'Dōngzhì', 'Đông chí', 21, 'miền Bắc ăn 饺子, miền Nam ăn 汤圆', '冬至快乐，多吃饺子！', 'Đông chí vui vẻ, ăn nhiều sủi cảo nhé!', 'jiaozi'],
  ['lap', '腊八节', 'Làbājié', 'Lễ Lạp bát', [12, 8], '腊八粥 cháo tám thứ hạt', '过了腊八就是年。', 'Qua Lạp bát là đến Tết.', 'laba'],
  ['giao', '除夕', 'Chúxī', 'Giao thừa', [12, -1], '年夜饭 bữa cơm tất niên', '年年有余！', 'Năm nào cũng dư dả!', 'lixi'],
];
const Fest = {
  id: k => FEST.find(f => f[0] === k),
  in(f, y) { if (Array.isArray(f[4])) return Lich.duong(y, ...f[4]); const at = f[4] === 4 ? [3, 3] : [11, 20]; for (let i = 0; i < 5; i++) { const d = new Date(y, at[0], at[1] + i); const t = Lich.tiet(d); if (t.i === f[4] && t.on) return d; } return new Date(y, at[0], at[1] + 2); },
  /* các lễ sắp tới kể từ hôm nay, gần nhất đứng đầu */
  next(t = new Date()) { const a = new Date(t.getFullYear(), t.getMonth(), t.getDate()), out = []; FEST.forEach(f => { for (const y of [a.getFullYear() - 1, a.getFullYear(), a.getFullYear() + 1]) { const d = this.in(f, y), n = Lich.num(d) - Lich.num(a); if (n >= 0) { out.push({ f, d, n }); break; } } }); return out.sort((x, y) => x.n - y.n); },
  /* đang trong mùa lễ: trước lễ 10 ngày (Tết 20 ngày), sau Tết tới rằm */
  season(t = new Date()) { const l = Lich.am(t); if (l && l.m === 1 && l.d <= 15) return this.id(l.d < 9 ? 'xuan' : 'nguyen'); const x = this.next(t).find(e => e.n <= (e.f[0] === 'xuan' || e.f[0] === 'giao' ? 20 : 10)); return x ? x.f : null; },
};
const GIAP = [['鼠', 'shǔ', 'chuột', 'Tý', '聪明', 'thông minh'], ['牛', 'niú', 'bò', 'Sửu', '努力', 'chăm chỉ'], ['虎', 'hǔ', 'hổ', 'Dần', '勇敢', 'dũng cảm'], ['兔', 'tù', 'thỏ', 'Mão', '安静', 'dịu dàng, yên tĩnh'], ['龙', 'lóng', 'rồng', 'Thìn', '自信', 'tự tin'], ['蛇', 'shé', 'rắn', 'Tỵ', '细心', 'tỉ mỉ'], ['马', 'mǎ', 'ngựa', 'Ngọ', '热情', 'nhiệt tình'], ['羊', 'yáng', 'dê, cừu', 'Mùi', '善良', 'hiền lành'], ['猴', 'hóu', 'khỉ', 'Thân', '活泼', 'hoạt bát'], ['鸡', 'jī', 'gà', 'Dậu', '认真', 'nghiêm túc'], ['狗', 'gǒu', 'chó', 'Tuất', '可靠', 'đáng tin'], ['猪', 'zhū', 'lợn', 'Hợi', '乐观', 'lạc quan']];
/* ---------- chuyện sau con chữ: hiện ở mặt sau thẻ từ và giấy note tra từ ---------- */
const CHUYEN = Object.fromEntries(`
茶|Người Trung Quốc gõ nhẹ hai ngón tay xuống bàn khi được rót trà, thay lời cảm ơn.
筷子|Ngày xưa đũa gọi là 箸 (zhù), nghe giống 住 “dừng lại”. Dân đi thuyền kiêng chữ dừng nên đổi thành 快, nghĩa là nhanh. Đừng cắm đũa đứng trong bát cơm.
龙|Rồng Trung Hoa hiền và mang mưa đến cho mùa màng, khác con rồng phun lửa của phương Tây.
八|八 (bā) nghe gần 发 (fā) trong 发财 “phát tài”, nên số nhà, biển xe có số 8 rất được ưa.
四|四 (sì) nghe gần 死 (sǐ) “chết”, vì thế nhiều toà nhà không có tầng 4.
六|六 nghe gần 流 “trôi chảy”, mừng nhau thường chọn số 6 cho mọi việc suôn sẻ.
九|九 đồng âm với 久 “lâu dài”, hợp để chúc tình cảm bền lâu.
鱼|鱼 đồng âm với 余 “dư dả”. Bữa tất niên có cá và thường để lại một phần: 年年有余.
苹果|苹 đồng âm với 平 trong 平安 “bình an”, nên người ta tặng táo vào đêm Giáng sinh.
伞|伞 (sǎn) nghe gần 散 (sàn) “chia lìa”, nên ít ai tặng ô cho người yêu.
雨伞|伞 (sǎn) nghe gần 散 (sàn) “chia lìa”, nên ít ai tặng ô cho người yêu.
梨|分梨 “chia quả lê” nghe như 分离 “chia ly”, nên vợ chồng tránh bổ đôi quả lê.
鞋|鞋 (xié) đồng âm với 邪 “điều xấu”, lại dùng để bước đi, nên nhiều người ngại tặng giày.
手表|Tặng đồng hồ đeo tay thì được, nhưng đừng tặng đồng hồ treo tường: 送钟 nghe như 送终 “đưa tang”.
双|Quà cưới thường đi thành đôi, vì 好事成双: chuyện tốt đến có đôi.
月亮|Trong truyền thuyết, trên cung trăng có Hằng Nga và thỏ ngọc giã thuốc, chứ không có chú Cuội.
饺子|Sủi cảo giống thỏi bạc ngày xưa. Có nhà giấu một đồng xu trong đó, ai ăn trúng sẽ may mắn cả năm.
包子|Bánh bao có nhân gọi là 包子, còn 馒头 ở miền Bắc là bánh hấp không nhân.
面条|Sinh nhật người ta ăn 长寿面, sợi mì thật dài để chúc sống lâu. Cố đừng cắn đứt giữa chừng.
米饭|Trường Giang chia đôi mâm cơm: miền Nam ăn cơm gạo, miền Bắc chuộng mì, bánh bao, sủi cảo.
红色|Đỏ là màu của niềm vui: câu đối, bao lì xì, áo cưới. Nhưng tránh viết tên ai bằng mực đỏ.
红|Đỏ là màu của niềm vui: câu đối, bao lì xì, áo cưới. Nhưng tránh viết tên ai bằng mực đỏ.
白色|Trắng là màu tang trong truyền thống, nên phong bì mừng luôn màu đỏ.
白|Trắng là màu tang trong truyền thống, nên phong bì mừng luôn màu đỏ.
黄色|Vàng từng là màu của hoàng đế, vì vậy mái Cố Cung lợp ngói vàng.
马|马到成功 “ngựa đến là thắng”, câu chúc trước khi thi hoặc bắt đầu việc lớn.
马上|Nghĩa gốc là “trên lưng ngựa”: việc gấp đến mức chưa kịp xuống ngựa.
羊|Chữ 美 “đẹp” xưa vẽ một người đội sừng cừu; 鲜 “tươi ngon” ghép từ cá và cừu.
牛|Khen ai giỏi, giới trẻ nói 牛！ hoặc 真牛！
鸡|鸡 đồng âm với 吉 trong 大吉大利 ở nhiều vùng, nên gà là con vật mang may mắn.
猫|Mười hai con giáp Trung Quốc không có mèo, năm Mão là năm con thỏ.
狗|Cún con tên là 旺财 rất phổ biến, vì tiếng sủa 旺旺 nghe như “hưng vượng”.
兔子|Năm Mão ở Trung Quốc là năm con thỏ, ở Việt Nam là năm con mèo.
竹子|Trúc rỗng ruột mà thẳng, được ví với người khiêm tốn, ngay thẳng. Mai, lan, trúc, cúc gọi là 四君子.
大熊猫|Gấu trúc từng được tặng cho các nước như món quà ngoại giao. Ngày nay chúng đi theo diện cho mượn để nghiên cứu.
熊猫|Gấu trúc từng được tặng cho các nước như món quà ngoại giao. Ngày nay chúng đi theo diện cho mượn để nghiên cứu.
国宝|Ngoài gấu trúc, 国宝 còn chỉ các cổ vật quý trong bảo tàng.
礼物|Người lớn tuổi thường từ chối quà vài lần rồi mới nhận, và ít khi mở quà ngay trước mặt khách.
客气|Khách sáo là phép lịch sự, nhưng bạn thân mà khách sáo quá sẽ bị trách: 别客气！
客人|Rót trà cho khách chỉ rót bảy phần. Có câu 茶满欺客: trà đầy là bất kính.
请客|Cuối bữa, mọi người hay giành nhau trả tiền. Người mời trả, lần sau người kia mời lại.
邻居|远亲不如近邻: họ hàng xa không bằng láng giềng gần, giống hệt câu của người Việt.
酒|Khi cụng ly với người lớn tuổi, hạ miệng ly của mình thấp hơn một chút.
老师|Ngày Nhà giáo Trung Quốc là 10 tháng 9, còn Việt Nam là 20 tháng 11.
名字|Người Trung Quốc viết họ trước, tên sau như người Việt. Không gọi trống tên người lớn.
黄河|Hoàng Hà mang phù sa vàng. Lưu vực sông là một cái nôi của văn minh Trung Hoa, nên được gọi là 母亲河 “sông mẹ”.
南京|Nam Kinh từng là kinh đô của nhiều triều đại; tên thành phố nghĩa là “kinh đô phía nam”.
北京|Bắc Kinh là “kinh đô phía bắc”, nơi từng tổ chức Olympic mùa hè 2008 và mùa đông 2022.
春节|Dịp Tết có hàng trăm triệu người về quê. Cuộc đi lại lớn này có tên riêng là 春运.
打扫|Trước Tết phải quét sạch nhà để tiễn điều cũ, còn mùng Một thì kiêng quét kẻo mất lộc.
剪头发|Dân gian kiêng cắt tóc trong tháng Giêng.
春天|一年之计在于春: kế hoạch của một năm đặt vào mùa xuân.
秋天|Mùa thu ăn cua lông và ngắm lá đỏ ở Hương Sơn, Bắc Kinh.
碗|Bưng bát lên miệng ăn cơm là bình thường, cúi mặt xuống bát mới bị nhắc.
汤|Ở Quảng Đông, canh hầm hàng giờ được uống trước bữa cơm.
喝水|“Uống nhiều nước nóng” 多喝热水 là lời hỏi thăm quen thuộc nhất của người Trung Quốc.
水|“Uống nhiều nước nóng” 多喝热水 là lời hỏi thăm quen thuộc nhất của người Trung Quốc.
感冒|Hễ bị cảm, bạn sẽ được dặn 多喝热水: uống nhiều nước nóng vào.
自行车|Từng có thời Trung Quốc được gọi là “vương quốc xe đạp” vì phố nào cũng đầy xe đạp.
高铁|Mạng tàu cao tốc Trung Quốc dài nhất thế giới. Có tuyến chạy tới 350 km một giờ.
外卖|Người giao đồ ăn được gọi thân mật là 外卖小哥.
过节|Tết và lễ truyền thống tính theo lịch âm 农历, nên mỗi năm rơi vào một ngày dương khác nhau.
节日|Tết và lễ truyền thống tính theo lịch âm 农历, nên mỗi năm rơi vào một ngày dương khác nhau.
阿姨|Gọi người lạ là 阿姨 hay 叔叔 vẫn lịch sự, nhưng gọi nhầm một chị trẻ thì dễ bị giận.
下雪|瑞雪兆丰年: tuyết lành báo trước năm được mùa.
地图|La bàn 指南针 là một trong bốn phát minh lớn, cùng giấy, thuốc súng và kỹ thuật in.
纸|Giấy là một trong bốn phát minh lớn. Thái Luân cải tiến cách làm giấy từ thời Đông Hán.
毛笔|Bút, mực, giấy, nghiên gọi chung là 文房四宝, bốn món quý của phòng văn.
画画|Tranh thuỷ mặc để nhiều khoảng trắng. Chỗ trống gọi là 留白, cho người xem tự tưởng tượng.
医生|Đông y khám qua bốn bước 望闻问切: nhìn, nghe, hỏi, bắt mạch.
公园|Sáng sớm ở công viên, người lớn tuổi tập thái cực quyền, chiều tối nhảy 广场舞.
`.trim().split('\n').map(l => l.split('|')));
const chuyen = z => CHUYEN[z] ? `<p class="cult"><b>Chuyện văn hoá</b>${esc(CHUYEN[z])}</p>` : '';
/* ---------- thành ngữ: chữ | pinyin | Hán Việt | nghĩa | tích | câu dùng | dịch | câu Việt gần nghĩa ---------- */
const TNGU = `
画蛇添足|huà shé tiān zú|hoạ xà thiêm túc|làm thừa nên hỏng việc|Mấy người thi vẽ rắn để giành bình rượu. Một người vẽ xong trước, rảnh tay vẽ thêm chân cho rắn. Rắn làm gì có chân, thế là mất rượu.|这句话不用写，别画蛇添足。|Câu này không cần viết, đừng vẽ rắn thêm chân.|Vẽ rắn thêm chân
守株待兔|shǒu zhū dài tù|thủ chu đãi thố|ngồi chờ may mắn|Một nông dân thấy con thỏ đâm vào gốc cây chết. Từ đó ông bỏ ruộng, ngày ngày ngồi canh gốc cây chờ con thỏ thứ hai.|想考好就要努力，不能守株待兔。|Muốn thi tốt phải cố gắng, không thể ngồi chờ thỏ.|Há miệng chờ sung
井底之蛙|jǐng dǐ zhī wā|tỉnh để chi oa|người hiểu biết hẹp|Con ếch sống dưới đáy giếng khoe trời chỉ to bằng miệng giếng, cho tới khi rùa biển kể về đại dương.|多出去看看，别做井底之蛙。|Ra ngoài xem nhiều vào, đừng làm ếch ngồi đáy giếng.|Ếch ngồi đáy giếng
对牛弹琴|duì niú tán qín|đối ngưu đàn cầm|nói với người không hiểu|Nhạc sĩ Công Minh Nghi đánh một khúc đàn cao nhã cho trâu nghe, trâu vẫn cúi đầu gặm cỏ.|跟他讲音乐，真是对牛弹琴。|Nói chuyện âm nhạc với cậu ấy đúng là đàn gảy tai trâu.|Đàn gảy tai trâu
亡羊补牢|wáng yáng bǔ láo|vong dương bổ lao|sửa sai lúc này vẫn kịp|Người nuôi cừu mất cừu vì chuồng thủng. Hàng xóm khuyên vá lại, lần sau mất thêm con nữa ông mới vá, từ đó không mất con nào.|现在复习还不晚，亡羊补牢嘛。|Giờ ôn vẫn chưa muộn, sửa chuồng vẫn kịp mà.|Khác “mất bò mới lo làm chuồng”: câu Trung là lời động viên
塞翁失马|sài wēng shī mǎ|tái ông thất mã|trong rủi có may|Ông lão biên ải mất ngựa, ít lâu sau ngựa dẫn về một con tuấn mã. Con trai cưỡi ngựa ngã què, nhờ vậy khỏi phải ra trận.|别难过，塞翁失马，不一定是坏事。|Đừng buồn, Tái ông mất ngựa, chưa chắc là chuyện xấu.|Tái ông mất ngựa
愚公移山|yú gōng yí shān|Ngu Công di sơn|kiên trì thì việc khó cũng xong|Cụ già Ngu Công chín mươi tuổi quyết đào hai ngọn núi chắn trước nhà. Đời cháu chắt đào tiếp, rồi núi cũng dời đi.|学汉语要有愚公移山的精神。|Học tiếng Trung phải có tinh thần Ngu Công dời núi.|Có công mài sắt có ngày nên kim
胸有成竹|xiōng yǒu chéng zhú|hung hữu thành trúc|đã tính sẵn trong đầu|Hoạ sĩ Văn Đồng đời Tống ngắm trúc bốn mùa, nên trước khi đặt bút, cây trúc đã hiện sẵn trong lòng.|他准备得很好，胸有成竹。|Cậu ấy chuẩn bị rất kỹ, trong lòng đã có sẵn cây trúc.|Nắm chắc trong tay
入乡随俗|rù xiāng suí sú|nhập hương tuỳ tục|đến đâu theo phong tục nơi ấy|Sách xưa dạy: vào nước nào nên hỏi điều kiêng, vào làng nào nên theo lệ làng ấy.|到了中国，我也入乡随俗，喝热水。|Đến Trung Quốc, tôi cũng nhập gia tuỳ tục, uống nước nóng.|Nhập gia tuỳ tục
狐假虎威|hú jiǎ hǔ wēi|hồ giả hổ uy|mượn oai người khác|Cáo bị hổ bắt, liền bảo hổ đi sau mình xem muôn thú sợ ai. Thú vật chạy vì sợ hổ, hổ lại tưởng chúng sợ cáo.|他总是狐假虎威，大家都不喜欢他。|Cậu ta cứ cáo mượn oai hùm, chẳng ai ưa.|Cáo mượn oai hùm
自相矛盾|zì xiāng máo dùn|tự tương mâu thuẫn|nói trước chống lại nói sau|Người bán hàng khoe ngọn mâu đâm thủng mọi thứ, rồi khoe tấm thuẫn không gì đâm thủng. Có người hỏi: lấy mâu này đâm thuẫn này thì sao?|你说的话自相矛盾。|Lời bạn nói tự mâu thuẫn rồi.|Tự mâu thuẫn
水滴石穿|shuǐ dī shí chuān|thuỷ trích thạch xuyên|bền bỉ sẽ thành công|Giọt nước nhỏ mãi cũng xuyên thủng đá, không nhờ sức mạnh mà nhờ không ngừng.|每天学五个词，水滴石穿。|Mỗi ngày học năm từ, nước chảy đá mòn.|Nước chảy đá mòn
半途而废|bàn tú ér fèi|bán đồ nhi phế|bỏ dở giữa chừng|Nhạc Dương Tử đi học một năm đã về vì nhớ nhà. Vợ cầm kéo cắt tấm vải đang dệt: bỏ học giữa chừng cũng uổng như tấm vải này.|学了两年了，不要半途而废。|Học hai năm rồi, đừng bỏ dở giữa chừng.|Đứt gánh giữa đường
一举两得|yì jǔ liǎng dé|nhất cử lưỡng đắc|làm một được hai|Biện Trang Tử đợi hai con hổ đánh nhau, một chết một bị thương rồi mới ra tay, một lần được cả hai.|骑车上班能锻炼身体，一举两得。|Đạp xe đi làm lại rèn luyện được cơ thể, một công đôi việc.|Một công đôi việc
`.trim().split('\n').map(l => l.split('|'));
/* ---------- đố đèn 猜灯谜: câu đố | dịch | đáp án | các lựa chọn | vì sao ---------- */
const DENG = `
人在草木中|Người ở giữa cỏ và cây|茶|花 草 茶 休|Bộ 艹 (cỏ) ở trên, 人 (người) ở giữa, 木 (cây) ở dưới.
一家十一口|Một nhà mười một miệng|吉|吉 古 告 喜|十 và 一 ghép thành 士, thêm 口 thành 吉 “tốt lành”.
一口咬掉牛尾巴|Một miếng cắn mất đuôi bò|告|生 告 牛 午|牛 mất nét đuôi, thêm 口 “miệng” bên dưới thành 告.
半个月|Nửa tháng|胖|朋 明 胖 有|半 “nửa” đứng cạnh 月 “tháng” thành 胖 “béo”.
七十二小时|Bảy mươi hai tiếng|晶|晶 星 旧 时|72 tiếng là ba ngày, ba chữ 日 thành 晶.
三人同日来|Ba người đến cùng một ngày|春|看 春 香 暑|三 và 人 xếp trên 日 thành 春 “mùa xuân”.
一加一|Một cộng một|王|二 十 王 三|一, dấu cộng (十) và 一 xếp chồng thành 王 “vua”.
两个月亮一起走|Hai mặt trăng đi cùng nhau|朋|明 朋 从 比|Hai chữ 月 đứng cạnh nhau thành 朋 trong 朋友.
大口吃小口|Miệng to ăn miệng nhỏ|回|回 国 品 哥|口 nhỏ nằm trong 口 to thành 回 “trở về”.
你在我心上|Bạn ở trên tim tôi|您|想 您 忘 念|你 đặt trên 心 “tim” thành 您, cách gọi kính trọng.
十张口，一颗心|Mười cái miệng, một trái tim|思|思 想 恩 志|十 nằm trong 口 thành 田, thêm 心 thành 思 “nghĩ”.
有水能养鱼，有土能种花，有马走天下|Có nước nuôi được cá, có đất trồng được hoa, có ngựa đi khắp thiên hạ|也|也 又 己 地|Thêm 氵 thành 池 “ao”, thêm 土 thành 地 “đất”, thêm 马 thành 驰 “phi”.
太阳和月亮一起来|Mặt trời và mặt trăng cùng đến|明|朋 早 明 晴|日 cạnh 月 thành 明 “sáng”.
上下一起|Trên và dưới ở cùng nhau|卡|卡 止 正 下|上 và 下 dùng chung một nét ngang thành 卡 “thẻ”.
`.trim().split('\n').map(l => { const [q, vi, a, o, why] = l.split('|'); return { q, vi, a, o: o.split(' '), why }; });
const MAT = [['红', '#D9584E', 'Đỏ', '忠诚', 'zhōngchéng', 'trung thành', 'Quan Vũ'], ['黑', '#5B5350', 'Đen', '正直', 'zhèngzhí', 'ngay thẳng', 'Bao Công'], ['白', '#F6F1E6', 'Trắng', '狡猾', 'jiǎohuá', 'xảo quyệt', 'Tào Tháo'], ['蓝', '#6E9DC4', 'Lam', '勇猛', 'yǒngměng', 'dũng mãnh, nóng nảy', 'Đậu Nhĩ Đôn'], ['黄', '#F0C24B', 'Vàng', '凶猛', 'xiōngměng', 'dữ dằn', 'Điển Vi'], ['金', '#E3A93C', 'Kim', '神仙', 'shénxiān', 'thần tiên', 'Phật Như Lai, Nhị Lang Thần']];
/* ---------- bên ta, bên bạn ---------- */
const SOVN = { xuan: 'Người Việt gói bánh chưng, bánh tét; người Trung Quốc miền Bắc gói sủi cảo. Cả hai đều dán câu đối đỏ và mừng tuổi trẻ con.', nguyen: 'Rằm tháng Giêng người Việt hay đi chùa. Người Trung Quốc ăn 汤圆 và đi xem đèn lồng.', thanh: 'Cả hai nước đều đi tảo mộ. Bánh trôi bánh chay của ta thuộc về Tết Hàn thực mùng 3 tháng 3.', doan: 'Người Việt ăn rượu nếp để “giết sâu bọ”. Người Trung Quốc ăn bánh lá tre và đua thuyền rồng.', that: 'Người Việt kể chuyện Ông Ngâu Bà Ngâu và có mưa ngâu. Nhân vật giống nhau: Ngưu Lang, Chức Nữ.', trung: 'Ở Việt Nam đây là tết của trẻ con, có rước đèn, phá cỗ và chú Cuội. Ở Trung Quốc đây là ngày cả nhà đoàn viên ngắm trăng.', cuu: 'Người Việt ngày nay ít đón lễ này. Ở Trung Quốc đây còn là ngày của người cao tuổi.', dong: 'Ở Việt Nam đông chí thường chỉ là một tiết khí; cộng đồng người Hoa vẫn ăn chè trôi nước.', lap: 'Việt Nam không có lễ này; mốc gần Tết của ta là cúng ông Công ông Táo 23 tháng Chạp.', giao: 'Đêm giao thừa cả hai nước đều có bữa cơm sum họp và thức đợi năm mới. Người Trung Quốc gọi là 守岁.' };
/* ---------- 12 bài đọc văn hoá: nằm trên kệ như bài thường, học được ở mọi khu ---------- */
const VH = (id, level, no, zh, vi, k, words, title, tz, tv, qs, gr) => ({ id: 'vh-' + id, level, no, zh, vi, src: 'vh', k, words: W_(words), grammar: gr ? [gr] : [], texts: [{ title, zh: tz.trim(), vi: tv.trim(), qs: qs.map(([q, o, a, why]) => ({ q, o: o.split('/'), a, why })) }], ex: [] });
const VHOA = [
  VH('xuan', 2, 91, '春节', 'Tết Âm lịch', 'xuan', `
春节|Chūnjié|xuân tiết|danh từ|Tết Âm lịch|春节快到了。|Sắp đến Tết rồi.|春 mùa xuân + 节 ngày lễ
红包|hóngbāo|hồng bao|danh từ|bao lì xì|奶奶给我一个红包。|Bà cho tôi một bao lì xì.|红 đỏ + 包 gói
春联|chūnlián|xuân liên|danh từ|câu đối Tết|爸爸在门上贴春联。|Bố dán câu đối lên cửa.|
贴|tiē|thiếp|động từ|dán|请把这张纸贴在门上。|Hãy dán tờ giấy này lên cửa.|
年夜饭|niányèfàn|niên dạ phạn|danh từ|cơm tất niên|全家人一起吃年夜饭。|Cả nhà cùng ăn cơm tất niên.|
福|fú|phúc|danh từ|phúc, may mắn|门上有一个“福”字。|Trên cửa có một chữ “phúc”.|Dán ngược 倒 nghe như 到: phúc đến`, '过年', `
春节是中国最重要的节日。
春节以前，大家打扫房间，在门上贴红色的春联。
年夜饭要有鱼，因为“鱼”和“余”的发音一样。
孩子们最喜欢红包。
大家见面的时候说：“新年快乐！”`, `
Tết Âm lịch là ngày lễ quan trọng nhất của Trung Quốc.
Trước Tết, mọi người quét dọn nhà cửa, dán câu đối đỏ lên cửa.
Cơm tất niên phải có cá, vì chữ “cá” và chữ “dư dả” phát âm giống nhau.
Trẻ con thích nhất là bao lì xì.
Khi gặp nhau, mọi người nói: “Năm mới vui vẻ!”`, [['年夜饭为什么要有鱼？', '“鱼”和“余”发音一样/鱼很便宜/孩子喜欢鱼', 0, '因为“鱼”和“余”的发音一样。'], ['孩子们最喜欢什么？', '春联/红包/打扫房间', 1, '孩子们最喜欢红包。']]),
  VH('nguyen', 3, 92, '元宵节', 'Tết Nguyên tiêu', 'nguyen', `
元宵节|Yuánxiāojié|nguyên tiêu tiết|danh từ|Tết Nguyên tiêu, rằm tháng Giêng|元宵节那天的月亮很圆。|Trăng hôm Nguyên tiêu rất tròn.|
汤圆|tāngyuán|thang viên|danh từ|bánh trôi nhân ngọt|这碗汤圆又热又甜。|Bát bánh trôi này vừa nóng vừa ngọt.|圆 tròn, gợi 团圆 sum họp
灯笼|dēnglong|đăng lung|danh từ|đèn lồng|孩子们拿着小灯笼。|Bọn trẻ cầm đèn lồng nhỏ.|
猜|cāi|sai|động từ|đoán|你猜他今年多大？|Bạn đoán xem năm nay cậu ấy bao nhiêu tuổi?|
灯谜|dēngmí|đăng mê|danh từ|câu đố viết trên đèn lồng|这个灯谜太难了！|Câu đố đèn này khó quá!|
团圆|tuányuán|đoàn viên|động từ|sum họp|我们全家终于团圆了。|Cả nhà tôi cuối cùng cũng sum họp.|`, '猜灯谜', `
农历一月十五是元宵节。
晚上，街上到处都是漂亮的灯笼。
灯笼上写着灯谜，猜对了就有小礼物。
“人在草木中”是什么字？对，是“茶”！
回家以后，妈妈给我们做了一碗热热的汤圆。`, `
Rằm tháng Giêng âm lịch là Tết Nguyên tiêu.
Buổi tối, khắp phố đâu cũng có đèn lồng đẹp.
Trên đèn có viết câu đố, đoán đúng thì được món quà nhỏ.
“Người ở giữa cỏ và cây” là chữ gì? Đúng rồi, là chữ “trà”!
Về nhà, mẹ làm cho chúng tôi một bát bánh trôi nóng hổi.`, [['灯笼上写着什么？', '名字/灯谜/地址', 1, '灯笼上写着灯谜。'], ['“人在草木中”是哪个字？', '茶/花/春', 0, '对，是“茶”！']]),
  VH('thanh', 3, 93, '清明节', 'Tết Thanh minh', 'thanh', `
清明节|Qīngmíngjié|thanh minh tiết|danh từ|Tết Thanh minh|清明节一般在四月四号或者五号。|Thanh minh thường vào mùng 4 hoặc 5 tháng 4.|
扫墓|sǎomù|tảo mộ|động từ|tảo mộ|我们每年都回老家扫墓。|Năm nào chúng tôi cũng về quê tảo mộ.|
放风筝|fàng fēngzheng|phóng phong tranh|cụm từ|thả diều|今天有风，我们去放风筝吧。|Hôm nay có gió, mình đi thả diều đi.|
青团|qīngtuán|thanh đoàn|danh từ|bánh nếp ngải xanh|青团是绿色的，很软。|Bánh thanh đoàn màu xanh, rất mềm.|
祖先|zǔxiān|tổ tiên|danh từ|tổ tiên|我们不会忘记祖先。|Chúng tôi không quên tổ tiên.|`, '春天的一天', `
清明节的时候，天气暖和，花都开了。
早上，我们全家去给爷爷扫墓。
爸爸说：“我们来看您了。”
下午，我们在草地上放风筝，还吃了青团。
难过和快乐，都在这一天里。`, `
Dịp Thanh minh trời ấm, hoa nở khắp nơi.
Buổi sáng, cả nhà tôi đi tảo mộ ông.
Bố nói: “Cả nhà đến thăm bố đây.”
Buổi chiều, chúng tôi thả diều trên bãi cỏ và ăn bánh thanh đoàn.
Nỗi buồn và niềm vui đều ở trong ngày này.`, [['早上他们做什么？', '放风筝/扫墓/上课', 1, '早上，我们全家去给爷爷扫墓。'], ['清明节天气怎么样？', '很冷/下雪/暖和', 2, '天气暖和，花都开了。']]),
  VH('doan', 3, 94, '端午节', 'Tết Đoan ngọ', 'doan', `
端午节|Duānwǔjié|đoan ngọ tiết|danh từ|Tết Đoan ngọ, mùng 5 tháng 5|端午节是农历五月初五。|Tết Đoan ngọ là mùng 5 tháng 5 âm lịch.|
粽子|zòngzi|tống tử|danh từ|bánh nếp gói lá tre|你喜欢甜粽子还是咸粽子？|Bạn thích bánh ngọt hay bánh mặn?|Miền Bắc hay ăn ngọt, miền Nam hay ăn mặn
龙舟|lóngzhōu|long chu|danh từ|thuyền rồng|河上有很多龙舟。|Trên sông có rất nhiều thuyền rồng.|
诗人|shīrén|thi nhân|danh từ|nhà thơ|屈原是一位有名的诗人。|Khuất Nguyên là một nhà thơ nổi tiếng.|
河|hé|hà|danh từ|sông|这条河很长。|Con sông này rất dài.|`, '屈原的故事', `
两千多年前，有一位诗人叫屈原。
他很爱自己的国家，国家没有了，他就跳进了河里。
人们划着船去找他，还把米饭放进河里，不让鱼吃他。
后来，这就变成了赛龙舟和吃粽子。
所以，每个粽子里都有一个故事。`, `
Hơn hai nghìn năm trước có một nhà thơ tên là Khuất Nguyên.
Ông rất yêu nước, khi mất nước, ông gieo mình xuống sông.
Người dân chèo thuyền đi tìm ông, còn thả cơm xuống sông để cá không ăn ông.
Về sau, việc ấy trở thành tục đua thuyền rồng và ăn bánh tống.
Vì vậy, trong mỗi chiếc bánh đều có một câu chuyện.`, [['屈原是做什么的？', '医生/诗人/老师', 1, '有一位诗人叫屈原。'], ['人们为什么把米饭放进河里？', '不让鱼吃屈原/米饭坏了/想请客', 0, '不让鱼吃他。']]),
  VH('that', 4, 95, '七夕', 'Lễ Thất tịch', 'that', `
七夕|Qīxī|thất tịch|danh từ|đêm mùng 7 tháng 7 âm lịch|七夕是中国的情人节。|Thất tịch là ngày lễ tình nhân của Trung Quốc.|
织女|Zhīnǚ|Chức Nữ|danh từ|nàng tiên dệt vải, sao Vega|织女是天上的仙女。|Chức Nữ là tiên nữ trên trời.|
牛郎|Niúláng|Ngưu Lang|danh từ|chàng chăn trâu, sao Altair|牛郎有一头老牛。|Ngưu Lang có một con trâu già.|
喜鹊|xǐquè|hỉ thước|danh từ|chim khách|听见喜鹊叫，好事要来了。|Nghe chim khách kêu là sắp có chuyện vui.|
桥|qiáo|kiều|danh từ|cây cầu|他们在桥上见面。|Họ gặp nhau trên cầu.|
银河|yínhé|ngân hà|danh từ|dải Ngân Hà|夏天能看见银河。|Mùa hè nhìn thấy được dải Ngân Hà.|`, '桥上的一天', `
牛郎和织女是一对夫妻，可是他们被银河分开了。
一年里，只有七月初七才能见一次面。
那天晚上，很多喜鹊飞过来，变成一座桥。
他们就在桥上见面。
如果那天下雨，老人就说：“那是织女的眼泪。”`, `
Ngưu Lang và Chức Nữ là vợ chồng, nhưng bị dải Ngân Hà chia cắt.
Một năm, chỉ mùng 7 tháng 7 họ mới được gặp nhau một lần.
Đêm ấy, rất nhiều chim khách bay tới, kết thành một cây cầu.
Họ gặp nhau ngay trên cầu.
Nếu hôm đó mưa, các cụ bảo: “Đó là nước mắt của Chức Nữ.”`, [['他们一年见几次面？', '一次/七次/十二次', 0, '只有七月初七才能见一次面。'], ['桥是什么变的？', '云/喜鹊/老牛', 1, '很多喜鹊飞过来，变成一座桥。']]),
  VH('trung', 3, 96, '中秋节', 'Tết Trung thu', 'trung', `
中秋节|Zhōngqiūjié|trung thu tiết|danh từ|Tết Trung thu|中秋节快乐！|Trung thu vui vẻ!|
月饼|yuèbing|nguyệt bính|danh từ|bánh trung thu|我想吃一块月饼。|Tôi muốn ăn một miếng bánh trung thu.|
嫦娥|Cháng’é|Hằng Nga|danh từ|Hằng Nga|嫦娥住在月亮上。|Hằng Nga sống trên mặt trăng.|
圆|yuán|viên|tính từ|tròn|今天的月亮真圆。|Trăng hôm nay tròn thật.|
兔子|tùzi|thỏ tử|danh từ|con thỏ|月亮上有一只兔子。|Trên mặt trăng có một chú thỏ.|
想念|xiǎngniàn|tưởng niệm|động từ|nhớ mong|我很想念家人。|Tôi rất nhớ người nhà.|`, '月亮上的人', `
农历八月十五，月亮又大又圆。
奶奶一边切月饼，一边给我讲嫦娥的故事。
嫦娥吃了一种药，就飞到了月亮上，身边只有一只兔子。
“她想家吗？”我问。
奶奶说：“当然想，所以这一天大家都要回家。”`, `
Rằm tháng Tám âm lịch, trăng vừa to vừa tròn.
Bà vừa cắt bánh trung thu vừa kể cho tôi nghe chuyện Hằng Nga.
Hằng Nga uống một loại thuốc rồi bay lên cung trăng, bên cạnh chỉ có một chú thỏ.
“Bà ấy có nhớ nhà không ạ?” tôi hỏi.
Bà nói: “Nhớ chứ, vì thế ngày này ai cũng phải về nhà.”`, [['嫦娥身边有什么？', '一只兔子/一只猫/很多朋友', 0, '身边只有一只兔子。'], ['奶奶一边讲故事一边做什么？', '喝茶/切月饼/看电视', 1, '奶奶一边切月饼，一边给我讲嫦娥的故事。']]),
  VH('dong', 2, 97, '冬至', 'Đông chí', 'dong', `
冬至|Dōngzhì|đông chí|danh từ|ngày Đông chí|冬至是十二月二十一号或者二十二号。|Đông chí là ngày 21 hoặc 22 tháng 12.|
饺子|jiǎozi|giảo tử|danh từ|sủi cảo|妈妈包的饺子最好吃。|Sủi cảo mẹ gói ngon nhất.|
南方|nánfāng|nam phương|danh từ|miền Nam|南方的冬天不太冷。|Mùa đông miền Nam không lạnh lắm.|
北方|běifāng|bắc phương|danh từ|miền Bắc|北方冬天常常下雪。|Mùa đông miền Bắc hay có tuyết.|
耳朵|ěrduo|nhĩ đoá|danh từ|tai|我的耳朵很冷。|Tai tôi lạnh quá.|`, '小心你的耳朵', `
冬至是一年里晚上最长的一天。
这一天，北方人吃饺子，南方人吃汤圆。
奶奶说：“冬至不吃饺子，会冻掉耳朵！”
我马上吃了二十个。
现在，我的耳朵很好，但是肚子太饱了。`, `
Đông chí là ngày có đêm dài nhất trong năm.
Hôm ấy người miền Bắc ăn sủi cảo, người miền Nam ăn bánh trôi.
Bà nói: “Đông chí mà không ăn sủi cảo thì rét rụng tai đấy!”
Tôi ăn ngay hai mươi cái.
Giờ tai tôi rất ổn, nhưng bụng thì no quá.`, [['北方人冬至吃什么？', '汤圆/饺子/面条', 1, '北方人吃饺子。'], ['“我”吃了多少个？', '两个/十二个/二十个', 2, '我马上吃了二十个。']]),
  VH('lap', 3, 98, '腊八粥', 'Cháo Lạp bát', 'lap', `
腊八节|Làbājié|lạp bát tiết|danh từ|lễ Lạp bát, mùng 8 tháng Chạp|腊八节要喝腊八粥。|Lễ Lạp bát phải ăn cháo Lạp bát.|
粥|zhōu|chúc|danh từ|cháo|早上喝一碗热粥很舒服。|Sáng ăn một bát cháo nóng rất dễ chịu.|
红枣|hóngzǎo|hồng táo|danh từ|táo đỏ|粥里有红枣。|Trong cháo có táo đỏ.|
花生|huāshēng|hoa sinh|danh từ|lạc, đậu phộng|花生很香。|Lạc rất thơm.|
豆子|dòuzi|đậu tử|danh từ|đậu, đỗ|这些豆子要煮很久。|Chỗ đậu này phải ninh lâu.|`, '快过年了', `
农历十二月叫“腊月”，腊月初八就是腊八节。
这一天，家家都煮腊八粥。
粥里有米、豆子、花生和红枣，一共八种东西。
外面很冷，厨房里却很香。
喝完粥，奶奶笑着说：“过了腊八就是年！”`, `
Tháng Mười hai âm lịch gọi là tháng Chạp, mùng 8 tháng Chạp là lễ Lạp bát.
Hôm ấy nhà nào cũng nấu cháo Lạp bát.
Trong cháo có gạo, đậu, lạc và táo đỏ, tổng cộng tám thứ.
Bên ngoài rất lạnh, mà trong bếp thì thơm lừng.
Ăn cháo xong, bà cười bảo: “Qua Lạp bát là đến Tết!”`, [['粥里一共有几种东西？', '四种/八种/十种', 1, '一共八种东西。'], ['腊八节是哪天？', '腊月初八/一月初八/八月十五', 0, '腊月初八就是腊八节。']]),
  VH('tra', 4, 99, '喝茶', 'Uống trà', '', `
泡茶|pào chá|phao trà|động từ|pha trà|爷爷每天早上泡茶。|Sáng nào ông cũng pha trà.|
绿茶|lǜchá|lục trà|danh từ|trà xanh|杭州的绿茶很有名。|Trà xanh Hàng Châu rất nổi tiếng.|
茶馆|cháguǎn|trà quán|danh từ|quán trà|成都有很多茶馆。|Thành Đô có rất nhiều quán trà.|
手指|shǒuzhǐ|thủ chỉ|danh từ|ngón tay|他的手指很长。|Ngón tay anh ấy rất dài.|
敲|qiāo|xao|động từ|gõ|有人在敲门。|Có người đang gõ cửa.|
倒|dào|đảo|động từ|rót|请给客人倒茶。|Hãy rót trà mời khách.|`, '两根手指', `
第一次跟爷爷去茶馆，我发现一件奇怪的事。
别人给他倒茶，他不说话，只用两根手指敲桌子。
“爷爷，您生气了吗？”我小声问。
爷爷哈哈大笑：“这是‘谢谢’的意思！”
从那天起，我喝茶的时候也敲桌子了。`, `
Lần đầu theo ông đến quán trà, tôi phát hiện một chuyện lạ.
Người ta rót trà cho ông, ông không nói gì, chỉ gõ hai ngón tay xuống bàn.
“Ông ơi, ông giận ạ?” tôi hỏi khẽ.
Ông cười ha hả: “Thế nghĩa là ‘cảm ơn’ đấy!”
Từ hôm đó, lúc uống trà tôi cũng gõ bàn.`, [['敲桌子是什么意思？', '生气/谢谢/再来一杯', 1, '这是“谢谢”的意思！'], ['他们在哪儿？', '学校/家里/茶馆', 2, '第一次跟爷爷去茶馆。']]),
  VH('thu', 4, 100, '书法', 'Thư pháp', '', `
书法|shūfǎ|thư pháp|danh từ|thư pháp|她学了三年书法。|Cô ấy học thư pháp ba năm rồi.|
毛笔|máobǐ|mao bút|danh từ|bút lông|用毛笔写字不容易。|Viết chữ bằng bút lông không dễ.|
墨|mò|mặc|danh từ|mực tàu|小心，别把墨弄到衣服上。|Cẩn thận, đừng để mực dây ra áo.|
永|yǒng|vĩnh|tính từ|mãi mãi|“永”字有八种笔画。|Chữ 永 có tám loại nét.|
笔画|bǐhuà|bút hoạ|danh từ|nét chữ|这个字有几个笔画？|Chữ này có mấy nét?|`, '一个“永”字', `
书法课上，老师让我们写一个字：“永”。
“为什么只写这个字？”我问。
“因为汉字最重要的八种笔画，它都有。”
我写了一百遍，手上、脸上都是墨。
老师看了看，笑着说：“你的脸比纸更好看。”`, `
Trong giờ thư pháp, thầy bảo chúng tôi viết một chữ: “永”.
“Sao chỉ viết chữ này ạ?” tôi hỏi.
“Vì tám nét quan trọng nhất của chữ Hán, nó đều có.”
Tôi viết một trăm lần, tay với mặt dính đầy mực.
Thầy nhìn rồi cười bảo: “Mặt em còn đẹp hơn tờ giấy.”`, [['老师让他们写什么字？', '永/水/书', 0, '老师让我们写一个字：“永”。'], ['“永”字有多少种笔画？', '三种/五种/八种', 2, '汉字最重要的八种笔画，它都有。']]),
  VH('giap', 2, 101, '十二生肖', 'Mười hai con giáp', '', `
生肖|shēngxiào|sinh tiếu|danh từ|con giáp|你的生肖是什么？|Con giáp của bạn là gì?|
属|shǔ|thuộc|động từ|cầm tinh (con)|我属龙，你属什么？|Tôi tuổi rồng, bạn tuổi gì?|
老鼠|lǎoshǔ|lão thử|danh từ|con chuột|老鼠跑得很快。|Chuột chạy rất nhanh.|
第一|dì yī|đệ nhất|số từ|thứ nhất|他跑了第一。|Cậu ấy chạy về nhất.|
过河|guò hé|quá hà|cụm từ|qua sông|牛会游泳，能过河。|Trâu bò biết bơi, qua sông được.|`, '谁是第一？', `
很久以前，天上的王请动物们来比赛。
牛起得最早，也走得最快。
可是老鼠坐在牛的头上，和它一起过河。
快到的时候，老鼠跳下来，跑了第一！
所以，十二生肖里老鼠第一，牛第二。`, `
Ngày xửa ngày xưa, Ngọc Hoàng mời các loài vật đến thi tài.
Trâu dậy sớm nhất, cũng đi nhanh nhất.
Nhưng chuột ngồi trên đầu trâu, cùng nó qua sông.
Lúc sắp đến đích, chuột nhảy xuống và về nhất!
Vì thế trong mười hai con giáp, chuột đứng đầu, trâu thứ hai.`, [['谁是第一？', '牛/老鼠/龙', 1, '老鼠跳下来，跑了第一！'], ['老鼠怎么过河？', '坐在牛的头上/坐船/游泳', 0, '老鼠坐在牛的头上，和它一起过河。']]),
  VH('kinh', 4, 102, '京剧', 'Kinh kịch', '', `
京剧|jīngjù|kinh kịch|danh từ|Kinh kịch|爷爷喜欢听京剧。|Ông thích nghe Kinh kịch.|
脸谱|liǎnpǔ|kiểm phổ|danh từ|mặt vẽ Kinh kịch|红色的脸谱最好看。|Mặt vẽ màu đỏ đẹp nhất.|
演员|yǎnyuán|diễn viên|danh từ|diễn viên|他是一位京剧演员。|Ông ấy là diễn viên Kinh kịch.|
颜色|yánsè|nhan sắc|danh từ|màu sắc|每种颜色都有意思。|Màu nào cũng có ý nghĩa.|
坏人|huàirén|hoại nhân|danh từ|người xấu|电影里的坏人很聪明。|Kẻ xấu trong phim rất thông minh.|
勇敢|yǒnggǎn|dũng cảm|tính từ|dũng cảm|这个孩子很勇敢。|Đứa trẻ này rất dũng cảm.|`, '脸上的颜色', `
看京剧的时候，听不懂没关系，先看演员的脸。
红脸的人对朋友很好，黑脸的人很正直。
白脸的呢？要小心，他可能是坏人。
我问爷爷：“那熊猫是黑白的，它是好人还是坏人？”
爷爷想了想说：“它是国宝！”`, `
Khi xem Kinh kịch, nghe không hiểu cũng không sao, cứ nhìn mặt diễn viên trước.
Người mặt đỏ rất tốt với bạn bè, người mặt đen rất ngay thẳng.
Còn mặt trắng? Phải cẩn thận, có thể là kẻ xấu.
Tôi hỏi ông: “Thế gấu trúc vừa đen vừa trắng thì là người tốt hay kẻ xấu ạ?”
Ông nghĩ một lát rồi bảo: “Nó là quốc bảo!”`, [['白脸的人可能是什么人？', '好人/坏人/老人', 1, '白脸的呢？要小心，他可能是坏人。'], ['爷爷说熊猫是什么？', '国宝/演员/坏人', 0, '它是国宝！']]),
];
