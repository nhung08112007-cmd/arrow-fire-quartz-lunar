'use strict';
/* ===== Vụ 17: Nửa tiếng đi đâu mất ===== cách viết xem case1.js.
   Theo HSK Standard Course 3, bài 7: đủ 12 từ mới, tất cả đều là thẻ của vụ này. 11 từ khai báo dưới đây; 迟到 đã khai báo ở vụ trước.
   Ngữ pháp của bài lồng trong lời thoại: V + khoảng thời gian + 了 (认识五年了), cách nói giờ 差一刻 / 半 / 刻, 对…感兴趣 */
Object.assign(WORD, {
  同事: { py: 'tóng shì', vi: 'đồng nghiệp', art: 'tongshi' }, 以前: { py: 'yǐ qián', vi: 'trước đây', art: 'yiqian' }, 银行: { py: 'yín háng', vi: 'ngân hàng', art: 'yinhang' },
  久: { py: 'jiǔ', vi: 'lâu', art: 'henjiu' }, 感兴趣: { py: 'gǎn xìng qù', vi: 'có hứng thú, quan tâm', art: 'ganxingqu' }, 结婚: { py: 'jié hūn', vi: 'kết hôn', art: 'jiehun' },
  欢迎: { py: 'huān yíng', vi: 'hoan nghênh, chào đón', art: 'huanying' }, 半: { py: 'bàn', vi: 'nửa, rưỡi', art: 'yiban' }, 接: { py: 'jiē', vi: 'đón', art: 'jieren' },
  刻: { py: 'kè', vi: 'khắc (15 phút)', art: 'yike' }, 差: { py: 'chà', vi: 'kém, thiếu', art: 'chayike' }
});
Object.assign(NAME, { hxg: ['海象行长', 'Giám đốc Moóc'], lul: ['露露', 'Lộ Lộ'], ahu: ['阿灰', 'A Hôi'] });

CASES[17] = {
  title: '我跟她都认识五年了', vi: 'Nửa tiếng đi đâu mất (Bài 7)', day: 124, wd: 2, min: 129,
  words: ['银行', '以前', '半', '接', '迟到', '久', '同事', '刻', '差', '欢迎', '感兴趣', '结婚'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], yin: ['银行', 'Ngân hàng', 'hxg', 'yinhang'], gui: ['柜台', 'Quầy giao dịch', 'lul', 'guitai'], cha: ['茶水间', 'Phòng trà', 'ahu', 'chashui'] },
  first: 'yin', unlock: 'hxg同事', unlockVi: 'Mở thêm hai nơi: quầy giao dịch và phòng trà', culprit: 'cha', need: { f: ['hxg同事', 'yinzhong', 'ahu刻', 'guirili', 'chabei'], w: ['刻', '半'] },
  intro: [
    ['xin', '银行来信了！我们有钱了吗？', 'Ngân hàng gửi thư! Mình có tiền rồi à?', 'happy'],
    ['ni', '不是钱的事，是时间的事。', 'Không phải chuyện tiền, mà là chuyện thời gian.']
  ],
  letterFrom: 'hxg',
  letter: [
    ['hxg', '我是银行的行长。我们的大钟最近很奇怪。', 'Tôi là giám đốc ngân hàng. Cái đồng hồ lớn của chúng tôi dạo này rất lạ.'],
    ['hxg', '每天早上我都把它调好，可是到了下午，它就慢了半个小时！', 'Sáng nào tôi cũng chỉnh cho đúng, vậy mà tới chiều nó chậm mất nửa tiếng!'],
    ['hxg', '我五点下班，要去学校接孙女。这个星期我天天迟到。', 'Năm giờ tôi tan làm, phải tới trường đón cháu gái. Tuần này ngày nào tôi cũng tới muộn.'],
    ['hxg', '她等了很久，说：“爷爷以前不是这样的。”', 'Con bé chờ rất lâu rồi nói: “Trước đây ông đâu có như vậy.”'],
    ['hxg', '修钟的人说，钟没有坏。我的同事也不知道为什么。欢迎你们来看看。', 'Thợ sửa đồng hồ bảo đồng hồ không hỏng. Đồng nghiệp của tôi cũng không biết vì sao. Mời các bạn tới xem giúp.']
  ],
  q1: { q: '行长为什么天天迟到？', vi: 'Vì sao ngày nào giám đốc cũng tới muộn?', a: ['银行的钟慢了半个小时。', '他早上起得太晚。', '学校离银行太远了。'] },
  go: [['xin', '有人拿走了半个小时！这是我见过的最小的小偷！', 'Có người lấy mất nửa tiếng! Đây là món đồ bị trộm nhỏ nhất tớ từng thấy!', 'shock']],

  yin: {
    hi: [['hxg', '欢迎。你们说两点来，现在差一刻两点。很好，没有迟到。', 'Mời vào. Các cháu hẹn hai giờ, giờ là hai giờ kém mười lăm. Tốt, không tới muộn.', 'idle'], ['xin', '我的表上是两点一刻……', 'Đồng hồ của cháu chỉ hai giờ mười lăm…', 'worry'], ['hxg', '你看！又慢了！', 'Thấy chưa! Lại chậm rồi!', 'shock']],
    again: ['hxg', '快问，快问。时间就是……我也不知道是几点。', 'Hỏi nhanh lên. Thời gian là… tôi cũng chẳng biết giờ là mấy giờ nữa.', 'worry'],
    ask: {
      银行: ['银行几点开门，几点关门？', 'Ngân hàng mấy giờ mở cửa, mấy giờ đóng cửa ạ?', [['hxg', '九点开门，五点关门。大家都看这个大钟，它说几点就是几点。', 'Chín giờ mở, năm giờ đóng. Ai cũng nhìn cái đồng hồ lớn này, nó chỉ mấy giờ là mấy giờ.', 'idle']]],
      以前: ['这个钟以前慢过吗？', 'Trước đây đồng hồ này có chậm bao giờ chưa ạ?', [['hxg', '没有。二十年，一分钟也没差过。上个星期一开始就变了。', 'Chưa. Hai mươi năm không sai một phút. Từ thứ hai tuần trước thì khác.', 'worry'], ['ni', '上个星期一有什么事吗？', 'Thứ hai tuần trước có chuyện gì không ạ?'], ['hxg', '没什么大事。我告诉大家，露露下个月要去南方的银行工作。', 'Chẳng có gì to tát. Tôi báo với mọi người là tháng sau Lộ Lộ chuyển tới ngân hàng ở miền Nam.', 'idle']]],
      半: ['每天都慢半个小时吗？', 'Ngày nào cũng chậm đúng nửa tiếng ạ?', [['hxg', '每天！不多不少，正好半个小时。坏了的钟不会这么认真。', 'Ngày nào cũng thế! Không hơn không kém, đúng nửa tiếng. Đồng hồ hỏng thì đâu có nghiêm túc vậy.', 'worry']]],
      接: ['您每天都去接孙女吗？', 'Ngày nào ông cũng đi đón cháu gái ạ?', [['hxg', '每天。她妈妈在海上工作。别的孩子都走了，她一个人坐在门口吃冰。', 'Ngày nào cũng đón. Mẹ nó làm việc ngoài biển. Bạn khác về hết, nó ngồi một mình trước cổng ăn đá lạnh.', 'sad']]],
      迟到: ['您以前迟到过吗？', 'Trước đây ông từng tới muộn chưa ạ?', [['hxg', '一次也没有。我结婚那天还早到了三个小时，坐在门口等开门。', 'Chưa một lần. Hôm cưới tôi còn tới sớm ba tiếng, ngồi trước cửa chờ người ta mở.', 'happy']]],
      久: ['您没有手表吗？', 'Ông không có đồng hồ đeo tay ạ?', [['hxg', '有，可是送给孙女了。她说：“戴着爷爷的表，等多久都不怕。”', 'Có, nhưng cho cháu gái rồi. Nó bảo: “Đeo đồng hồ của ông thì chờ bao lâu cũng không sợ.”', 'sad']]],
      同事: ['您有几个同事？', 'Ông có mấy đồng nghiệp ạ?', [['hxg', '两个：露露在柜台，阿灰常常在茶水间洗东西。他们坐在一起工作五年了。', 'Hai người: Lộ Lộ ngồi ở quầy, A Hôi thì hay rửa đồ trong phòng trà. Họ ngồi cạnh nhau làm việc năm năm rồi.', 'idle'], ['hxg', '两个人都很认真，不会做这种事。', 'Cả hai đều rất nghiêm túc, không làm chuyện này đâu.', 'idle']]],
      刻: ['您中午休息多长时间？', 'Buổi trưa ông nghỉ bao lâu ạ?', [['hxg', '一刻钟。差一刻十二点去吃一条鱼，十二点就回来。', 'Mười lăm phút. Mười hai giờ kém mười lăm đi ăn một con cá, mười hai giờ là quay lại.', 'idle'], ['ni', '那一刻钟，谁在大厅？', 'Mười lăm phút đó ai ở sảnh ạ?'], ['hxg', '没有人。', 'Không có ai.', 'worry']]],
      差: ['下午您有没有离开过大厅？', 'Buổi chiều ông có rời sảnh lúc nào không ạ?', [['hxg', '差一刻一点，我去数钱。数完回来，差不多一点。', 'Một giờ kém mười lăm tôi đi đếm tiền. Đếm xong quay lại thì cỡ một giờ.', 'idle'], ['ni', '所以，有两次没有人看着钟。', 'Vậy là có hai lần không ai trông đồng hồ.']]],
      欢迎: ['门口的“欢迎”是谁写的？', 'Chữ “Hoan nghênh” ngoài cửa là ai viết ạ?', [['hxg', '阿灰写的，露露挂的。她不用梯子。', 'A Hôi viết, Lộ Lộ treo. Cô ấy không cần thang.', 'idle']]],
      感兴趣: ['您对什么感兴趣？', 'Ông có hứng thú với cái gì ạ?', [['hxg', '对准时感兴趣。还有鱼。准时的鱼最好。', 'Với sự đúng giờ. Và cá. Cá mà đúng giờ thì tuyệt nhất.', 'happy']]],
      结婚: ['您的两个同事都结婚了吗？', 'Hai đồng nghiệp của ông kết hôn chưa ạ?', [['hxg', '都没有。我问过阿灰，他把一个杯子洗了十次。', 'Chưa ai cả. Tôi từng hỏi A Hôi, cậu ấy đem một cái cốc ra rửa mười lần.', 'idle']]]
    },
    look: {
      zhong: { art: 'dazhong', t: [['', '大钟很高。下面的椅子上有两个湿湿的小手印。', 'Đồng hồ treo rất cao. Trên cái ghế bên dưới có hai dấu tay nhỏ ướt nhẹp.'], ['xin', '有人站在椅子上动过钟！是个小个子，手很干净！', 'Có người đứng lên ghế động vào đồng hồ! Người thấp, tay rất sạch!', 'shock']] },
      men: { art: 'zhongding', t: [['', '钟的最上面放着一朵小黄花。椅子站上去也够不到。', 'Trên nóc đồng hồ có một bông hoa vàng nhỏ. Đứng lên ghế cũng không với tới.'], ['ni', '奇怪，小个子放不了这么高。', 'Lạ nhỉ, người thấp không đặt cao thế được.']] }
    }
  },
  gui: {
    hi: [['xin', '你好！……怎么只有衣服？头呢？', 'Chào chị! …Sao chỉ thấy áo? Đầu đâu rồi?', 'shock'], ['lul', '在上面。对不起，我常常忘了低头。', 'Ở trên này. Xin lỗi, tôi hay quên cúi xuống.', 'happy'], ['lul', '你们对存钱感兴趣吗？', 'Các bạn có hứng thú với việc gửi tiền không?', 'idle']],
    again: ['lul', '今天的时间过得……不快，不快。', 'Hôm nay thời gian trôi… không nhanh, không nhanh.', 'worry'],
    ask: {
      银行: ['你为什么来银行工作？', 'Sao chị vào ngân hàng làm?', [['lul', '我喜欢安静，也喜欢数东西。第一天，旁边坐着一个人，他也在数。', 'Tôi thích yên tĩnh, cũng thích đếm. Ngày đầu tiên, bên cạnh có một người cũng đang đếm.', 'happy']]],
      以前: ['以前你们常常聊天吗？', 'Trước đây hai người hay nói chuyện không?', [['lul', '不常。他说“早上好”，我说“早上好”。五年，说了一千多次。', 'Không hay lắm. Anh ấy nói “chào buổi sáng”, tôi nói “chào buổi sáng”. Năm năm, hơn một nghìn lần.', 'idle']]],
      半: ['你觉得最近下午长不长？', 'Chị có thấy buổi chiều dạo này dài không?', [['lul', '长一点儿……不是一点儿，好像长了半个小时。我以为是我算错了。', 'Dài hơn chút… không phải chút, hình như dài thêm nửa tiếng. Tôi tưởng mình tính nhầm.', 'worry'], ['xin', '算错了什么？', 'Tính nhầm cái gì cơ?', 'idle'], ['lul', '……钱！算错了钱！', '…Tiền! Tính nhầm tiền!', 'shock']]],
      接: ['下班以后有人来接你吗？', 'Tan làm có ai tới đón chị không?', [['lul', '没有。我跟阿灰一起走到车站。走路要五分钟，我走得很慢，就是八分钟。', 'Không. Tôi với A Hôi cùng đi bộ ra bến xe. Đi mất năm phút, tôi đi chậm lại thì thành tám phút.', 'happy']]],
      迟到: ['你上班迟到过吗？', 'Chị đi làm muộn bao giờ chưa?', [['lul', '没有。阿灰总是早到一刻钟，所以我也早到一刻钟。', 'Chưa. A Hôi lúc nào cũng tới sớm mười lăm phút, nên tôi cũng tới sớm mười lăm phút.', 'happy']]],
      久: ['你要去南方多久？', 'Chị đi miền Nam bao lâu?', [['lul', '很久。可能不回来了。', 'Lâu lắm. Có thể không về nữa.', 'sad']]],
      同事: ['阿灰是一个什么样的同事？', 'A Hôi là đồng nghiệp thế nào?', [['lul', '他把每个硬币都洗干净，再给客人。他说：“这样，拿到的人会高兴一点儿。”', 'Anh ấy rửa sạch từng đồng xu rồi mới đưa khách. Anh ấy bảo: “Như vậy người nhận sẽ vui hơn một chút.”', 'happy'], ['xin', '他在银行……洗钱？', 'Anh ấy… rửa tiền ở ngân hàng á?', 'shock'], ['lul', '用水洗。', 'Rửa bằng nước.', 'idle']]],
      刻: ['差一刻一点的时候，你在哪儿？', 'Lúc một giờ kém mười lăm chị ở đâu?', [['lul', '在……在大厅。我去看花。', 'Ở… ở sảnh. Tôi ra ngắm hoa.', 'worry'], ['ni', '大厅里没有花。', 'Trong sảnh không có hoa.'], ['lul', '我低头的时候，花掉了……我没说钟！', 'Lúc tôi cúi xuống thì hoa rơi… tôi đâu có nói tới đồng hồ!', 'shock']]],
      差: ['你跟阿灰差多高？', 'Chị với A Hôi chênh nhau bao nhiêu?', [['lul', '差三米。他说话的时候，我要把头放在桌子上听。', 'Chênh ba mét. Lúc anh ấy nói, tôi phải đặt đầu lên bàn mà nghe.', 'happy']]],
      欢迎: ['南方的同事欢迎你吗？', 'Đồng nghiệp miền Nam có chào đón chị không?', [['lul', '他们写信说“热烈欢迎”。我看了，没有高兴。', 'Họ viết thư bảo “nhiệt liệt hoan nghênh”. Tôi đọc mà không thấy vui.', 'sad']]],
      感兴趣: ['你对什么感兴趣？', 'Chị có hứng thú với cái gì?', [['lul', '对云感兴趣，它们离我很近。阿灰说他也感兴趣，买了三本云的书。', 'Với mây, mây ở gần tôi lắm. A Hôi bảo anh ấy cũng có hứng thú, còn mua ba quyển sách về mây.', 'happy']]],
      结婚: ['你想过结婚吗？', 'Chị từng nghĩ tới chuyện kết hôn chưa?', [['lul', '……你们想存钱吗？', '…Các bạn có muốn gửi tiền không?', 'shock']]]
    },
    look: {
      rili: { art: 'daorili', t: [['', '日历上写着：“还有十九天。”旁边的小字：“每天多一刻，就多……”后面没写完。', 'Trên lịch ghi: “Còn mười chín ngày.” Bên cạnh có dòng chữ nhỏ: “Mỗi ngày thêm một khắc, là thêm được…” phần sau chưa viết hết.'], ['xin', '十九个一刻是多少？我的手指不够了。', 'Mười chín khắc là bao nhiêu? Tớ không đủ ngón để đếm.', 'worry']] },
      hua: { art: 'xiaohuang', t: [['', '柜台上有一瓶小黄花，都很新鲜。好像少了一朵。', 'Trên quầy có một lọ hoa vàng nhỏ, đều rất tươi. Hình như thiếu một bông.'], ['ni', '我们见过那一朵。', 'Mình thấy bông đó rồi.']] }
    }
  },
  cha: {
    hi: [['', '哗啦哗啦……', 'Rào rào…'], ['ahu', '欢迎，欢迎！请先洗手。……洗过了？那再洗一次。', 'Mời vào, mời vào! Xin rửa tay trước. …Rửa rồi? Vậy rửa lần nữa.', 'happy'], ['xin', '这儿的硬币会发光！', 'Đồng xu ở đây phát sáng kìa!', 'shock']],
    again: ['ahu', '这个杯子还差一点儿……再洗一次。', 'Cái cốc này còn thiếu chút nữa… rửa thêm lần nữa.', 'worry'],
    ask: {
      银行: ['你在银行做什么工作？', 'Anh làm gì ở ngân hàng?', [['ahu', '坐在露露旁边。……我是说，数钱！数钱！', 'Ngồi cạnh Lộ Lộ. …Ý tôi là đếm tiền! Đếm tiền!', 'shock']]],
      以前: ['你以前动过那个大钟吗？', 'Trước đây anh động vào cái đồng hồ lớn bao giờ chưa?', [['ahu', '没有！我这么矮，怎么动？椅子也没有！椅子……也洗过了。', 'Chưa! Tôi thấp thế này thì động kiểu gì? Ghế cũng không có! Ghế… cũng rửa rồi.', 'shock']]],
      半: ['钟每天慢半个小时，你知道吗？', 'Đồng hồ ngày nào cũng chậm nửa tiếng, anh biết không?', [['ahu', '半个小时？！不对，应该是……', 'Nửa tiếng?! Không đúng, phải là…', 'shock'], ['ni', '应该是多少？', 'Phải là bao nhiêu?'], ['ahu', '……我什么都没说。', '…Tôi có nói gì đâu.', 'worry']]],
      接: ['你知道行长要去接孙女吗？', 'Anh có biết giám đốc phải đi đón cháu gái không?', [['ahu', '他每天都去……啊，他迟到了？她一个人等着？', 'Ngày nào ông ấy cũng đi… a, ông ấy tới muộn à? Con bé chờ một mình sao?', 'worry'], ['ahu', '我没想到……', 'Tôi không nghĩ tới…', 'sad']]],
      迟到: ['你为什么总是早到，不迟到？', 'Sao anh toàn tới sớm mà không tới muộn?', [['ahu', '早到一刻钟，门口就只有两个人。', 'Tới sớm mười lăm phút thì trước cửa chỉ có hai người.', 'happy']]],
      久: ['你们认识多久了？', 'Hai người quen nhau bao lâu rồi?', [['ahu', '我跟她都认识五年了。五年零三个月八天。', 'Tôi với cô ấy quen nhau năm năm rồi. Năm năm ba tháng tám ngày.', 'idle'], ['xin', '你数得真清楚。', 'Anh đếm kỹ thật.', 'idle'], ['ahu', '我在银行工作。', 'Tôi làm ở ngân hàng mà.', 'worry']]],
      同事: ['同事要离开，你难过吗？', 'Đồng nghiệp sắp đi, anh có buồn không?', [['ahu', '不难过。这是水，洗杯子的水。', 'Không buồn. Đây là nước, nước rửa cốc đấy.', 'sad']]],
      刻: ['中午那一刻钟，你在做什么？', 'Mười lăm phút buổi trưa anh làm gì?', [['ahu', '……我只动了一刻！一天一刻，真的！', '…Tôi chỉ chỉnh một khắc thôi! Mỗi ngày một khắc, thật đấy!', 'shock'], ['ni', '可是钟慢了半个小时。', 'Nhưng đồng hồ chậm tận nửa tiếng.'], ['ahu', '不可能！我数了三次！', 'Không thể nào! Tôi đếm ba lần rồi!', 'worry']]],
      差: ['一刻和半个小时，差多少？', 'Một khắc với nửa tiếng chênh nhau bao nhiêu?', [['ahu', '还差一刻。……那一刻是谁的？', 'Còn chênh một khắc. …Thế khắc đó là của ai?', 'worry']]],
      欢迎: ['你也给露露写了“欢迎”吗？', 'Anh cũng viết chữ “Hoan nghênh” cho Lộ Lộ à?', [['ahu', '五年前写的。现在要写“再见”，我写了一个星期，还没写好。', 'Viết từ năm năm trước. Giờ phải viết chữ “Tạm biệt”, tôi viết cả tuần rồi mà chưa xong.', 'sad']]],
      感兴趣: ['你对云真的感兴趣吗？', 'Anh có hứng thú với mây thật không?', [['ahu', '我对云不太懂。我对看云的人……感兴趣。', 'Tôi không rành về mây. Tôi có hứng thú với… người ngắm mây.', 'worry']]],
      结婚: ['你为什么还没结婚？', 'Sao anh vẫn chưa kết hôn?', [['ahu', '我准备了一句话，准备了三年。每次走到车站，车就来了。', 'Tôi chuẩn bị một câu nói, chuẩn bị ba năm rồi. Lần nào đi tới bến là xe cũng tới.', 'sad']]]
    },
    look: {
      bei: { art: 'liangbei', t: [['', '两个杯子，一个很高，一个很矮，放得很近。矮的下面有一张纸：“一天多一刻钟。”', 'Hai cái cốc, một cao một thấp, đặt sát nhau. Dưới cái thấp có mảnh giấy: “Mỗi ngày thêm mười lăm phút.”'], ['xin', '多一刻钟做什么？', 'Thêm mười lăm phút để làm gì?', 'idle']] },
      bi: { art: 'xiyingbi', t: [['', '一盆水，里面都是硬币。旁边写着：“等车用，不急。”', 'Một chậu nước toàn đồng xu. Bên cạnh ghi: “Để đi xe, không vội.”'], ['xin', '他真的不急吗？', 'Anh ấy không vội thật à?', 'worry']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { hxg: [['这个我不知道。下一个，快！', 'Cái này tôi không biết. Câu tiếp, nhanh!'], ['时间不多，问重要的。', 'Không có nhiều thời gian, hỏi cái quan trọng đi.']], lul: [['你说什么？我的耳朵太高了。', 'Bạn nói gì? Tai tôi ở cao quá.'], ['这个我也不清楚。', 'Cái này tôi cũng không rõ.']], ahu: [['这个……我去洗一下再回答。', 'Cái này… để tôi đi rửa chút rồi trả lời.'], ['我不知道，真的。我的手是干净的。', 'Tôi không biết thật. Tay tôi sạch mà.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['hxg同事', ['xin', '问问行长，银行里还有谁。', 'Hỏi giám đốc xem trong ngân hàng còn ai nữa.', 'idle']],
    ['yinzhong', ['xin', '去大厅看看那个大钟！', 'Ra sảnh xem cái đồng hồ lớn đi!', 'idle']],
    ['ahu刻', ['xin', '阿灰中午那一刻钟在做什么？', 'Mười lăm phút buổi trưa A Hôi làm gì nhỉ?', 'idle']],
    ['guirili', ['xin', '露露的柜台上有一个日历，我们去看看。', 'Trên quầy của Lộ Lộ có tờ lịch, mình tới xem đi.', 'idle']],
    ['chabei', ['xin', '茶水间里有两个杯子，放得很近。', 'Trong phòng trà có hai cái cốc đặt sát nhau.', 'idle']]
  ],
  goTo: ['xin', '去茶水间！我先洗手。', 'Tới phòng trà! Để tớ rửa tay trước.', 'happy'],
  think: {
    start: [['xin', '小手印是阿灰的，找到了！', 'Dấu tay nhỏ là của A Hôi, tìm ra rồi!', 'happy'], ['ni', '可是时间不对。你算一算。', 'Nhưng thời gian không khớp. Cậu tính thử đi.']],
    a: ['钟慢了，所以行长天天{迟到}。', 'Đồng hồ chậm nên ngày nào giám đốc cũng tới muộn.'],
    pick: { q: '阿灰一天动了多少？大钟一共慢了多少？', vi: 'A Hôi mỗi ngày chỉnh bao nhiêu? Đồng hồ chậm tổng cộng bao nhiêu?', ok: ['刻', '半'] },
    b: [['还{差}一刻，那是另一个人动的。', 'Còn thiếu một khắc, đó là do một người khác chỉnh.'], ['他们是五年的{同事}，谁也没告诉谁。', 'Họ là đồng nghiệp năm năm, chẳng ai nói cho ai biết.']],
    end: [['xin', '一刻加一刻……有两个人！', 'Một khắc cộng một khắc… có tới hai người!', 'shock']]
  },
  truth: [
    ['ni', '阿灰，你没有数错。你只动了一刻。', 'A Hôi, anh không đếm sai. Anh chỉ chỉnh một khắc thôi.'],
    ['ahu', '……对不起。她下个月就走了。钟慢一刻，她就能在我旁边多坐一刻。', '…Xin lỗi. Tháng sau cô ấy đi rồi. Đồng hồ chậm một khắc thì cô ấy ngồi cạnh tôi thêm được một khắc.', 'sad', 'duizhong'],
    ['hxg', '那还有一刻呢？', 'Thế còn một khắc nữa?', 'idle'],
    ['', '一个很长的影子从门外进来了。', 'Một cái bóng rất dài từ ngoài cửa bước vào.'],
    ['lul', '……那一刻，是我的。', '…Khắc đó là của tôi.', 'sad'],
    ['ahu', '你？！', 'Cô?!', 'shock'],
    ['lul', '我也想多坐一刻。我以为只有我这样想。', 'Tôi cũng muốn ngồi thêm một khắc. Tôi cứ tưởng chỉ có mình tôi nghĩ vậy.', 'worry'],
    ['xin', '两个人，每天，做了一样的事，都不知道！', 'Hai người, ngày nào cũng làm y hệt nhau mà không ai biết!', 'shock'],
    ['hxg', '你们多坐了半个小时，我孙女多等了半个小时。', 'Các cô cậu ngồi thêm nửa tiếng, còn cháu tôi phải chờ thêm nửa tiếng.', 'idle'],
    ['ahu', '对不起！今天我去接她！我给她洗冰！', 'Xin lỗi! Hôm nay để tôi đi đón con bé! Tôi rửa đá lạnh cho nó!', 'worry'],
    ['hxg', '冰不用洗。', 'Đá không cần rửa.', 'idle'],
    ['hxg', '从明天开始，五点关门。关了门，你们想坐多久就坐多久。灯我不关。', 'Từ mai, năm giờ đóng cửa. Đóng cửa rồi, hai người muốn ngồi bao lâu thì ngồi. Tôi để đèn cho.', 'happy']
  ],
  q2: { q: '大钟为什么慢了半个小时？', vi: 'Vì sao đồng hồ lớn chậm nửa tiếng?', a: ['两个人都动了一刻，可是谁也不知道。', '阿灰动了半个小时。', '钟太旧了，坏了。'] },
  write: [['hxg', '帮我给孙女写封信。爷爷要告诉她，时间找到了。', 'Giúp tôi viết thư cho cháu gái. Ông muốn báo với nó là đã tìm lại được thời gian.', 'idle']],
  reply: { who: 'hxg', to: '亲爱的孙女：', from: '爷爷', s: [['对不起，这个星期爷爷天天{迟到}。', 'Xin lỗi cháu, tuần này ngày nào ông cũng tới muộn.'], ['{银行}的钟没有坏，是两个人想在一起。', 'Đồng hồ ngân hàng không hỏng, là do hai người muốn được ở cạnh nhau.'], ['他们认识很{久}了，可是都不敢说。', 'Họ quen nhau đã lâu mà chẳng ai dám nói.'], ['明天五点，爷爷来{接}你。', 'Năm giờ mai ông tới đón cháu.'], ['不会{差}一分钟。', 'Không sai một phút.']] },
  night: [['xin', '要是你能让一天多一刻钟，你想做什么？', 'Nếu cậu làm cho một ngày dài thêm mười lăm phút thì cậu muốn làm gì?', 'idle'], ['ni', '睡觉。你呢？', 'Ngủ. Còn cậu?'], ['xin', '就这样，跟你说话。……还有吃面。', 'Thế này thôi, nói chuyện với cậu. …Với cả ăn mì.', 'happy']],
  recall: { hi: [['xin', '差五分五点！今天银行欢迎大家去！', 'Năm giờ kém năm! Hôm nay ngân hàng mời mọi người tới!', 'happy'], ['ni', '你的表对吗？', 'Đồng hồ cậu đúng không đấy?'], ['xin', '……我的表昨天掉进面里了。', '…Hôm qua đồng hồ tớ rơi vào bát mì rồi.', 'worry']], s: [['大钟慢了{半}个小时。', 'Đồng hồ lớn chậm nửa tiếng.'], ['行长要去学校{接}孙女。', 'Giám đốc phải tới trường đón cháu gái.'], ['露露对云{感兴趣}。', 'Lộ Lộ có hứng thú với mây.'], ['阿灰跟她是{同事}。', 'A Hôi với cô ấy là đồng nghiệp.']], end: [['xin', '走！别迟到！', 'Đi! Đừng tới muộn!', 'happy']] },
  party: { bg: 'yinhang2', min: 300, low: 1, cast: [['lul', 0, 38], ['hxg', -1], ['ahu', 1]], s: [
    ['hxg', '五点。关门！我去接孙女，一分钟也不差！', 'Năm giờ. Đóng cửa! Tôi đi đón cháu, không sai một phút!', 'happy'],
    ['ahu', '露露……今天……没有车。', 'Lộ Lộ… hôm nay… không có xe.', 'worry'],
    ['lul', '我知道。我们坐着呢。', 'Tôi biết. Mình đang ngồi mà.', 'happy'],
    ['ahu', '我有一句话，准备了三年。你愿意跟我结婚吗？', 'Anh có một câu, chuẩn bị ba năm rồi. Em có đồng ý lấy anh không?', 'worry'],
    ['lul', '什么？我的耳朵太高了，听不清楚。', 'Gì cơ? Tai em ở cao quá, nghe không rõ.', 'idle'],
    ['', '阿灰站到了椅子上。露露慢慢低头。', 'A Hôi đứng lên ghế. Lộ Lộ cúi đầu xuống.'],
    ['ahu', '你愿意……', 'Em có đồng ý…', 'worry'],
    ['lul', '愿意！我第一次就听清楚了，想再听一次。', 'Đồng ý! Em nghe rõ từ lần đầu rồi, chỉ muốn nghe lại lần nữa.', 'happy'],
    ['xin', '五点一刻！我写下来了！', 'Năm giờ mười lăm! Tớ ghi lại rồi!', 'happy'],
    ['hxg', '……我忘了拿伞。你们继续，继续。', '…Tôi quên cầm ô. Hai người cứ tiếp tục, tiếp tục đi.', 'shock']
  ] },
  mails: [
    { who: 'hxg', d: 1, s: [['今天四点{半}，我就把鞋穿好了。', 'Hôm nay mới bốn rưỡi tôi đã đi giày xong.'], ['五点一{刻}，我到了学校门口。', 'Năm giờ mười lăm, tôi tới cổng trường.'], ['孙女说：“爷爷，你跟{以前}一样了。”', 'Cháu gái bảo: “Ông lại giống như trước rồi.”'], ['她把冰给了我一{半}。', 'Nó chia cho tôi nửa cục đá.']] },
    { who: 'lul', d: 3, s: [['南方的{银行}说，他们也需要一个会洗硬币的人。', 'Ngân hàng miền Nam nói họ cũng cần một người biết rửa đồng xu.'], ['所以我们一起去，还是{同事}。', 'Nên chúng tôi cùng đi, vẫn là đồng nghiệp.'], ['他们写了两张“{欢迎}”。', 'Họ viết hai tấm “Hoan nghênh”.'], ['阿灰真的对云{感兴趣}了，可是他总是看我。', 'A Hôi giờ có hứng thú với mây thật, nhưng anh ấy toàn nhìn tôi.']] },
    { who: 'ahu', d: 7, s: [['我们下个月{结婚}，请你们来！', 'Tháng sau bọn tôi cưới, mời các bạn tới!'], ['时间是{差}一刻五点，千万别看大钟。', 'Lúc năm giờ kém mười lăm, nhớ đừng nhìn cái đồng hồ lớn.'], ['行长说他会早到三个小时，别人等多{久}都没关系。', 'Giám đốc bảo sẽ tới sớm ba tiếng, chờ bao lâu cũng không sao.'], ['硬币我都洗好了，一共一千零八个，我们认识的第一天就开始洗了。', 'Xu tôi rửa xong cả rồi, tổng cộng một nghìn lẻ tám đồng, bắt đầu rửa từ ngày đầu tiên quen nhau.']] }
  ]
};
