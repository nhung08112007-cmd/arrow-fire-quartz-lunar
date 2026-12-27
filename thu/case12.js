'use strict';
/* ===== Vụ 12: Tấm bản đồ đi đâu ===== cách viết xem case1.js.
   Theo HSK Standard Course 3, bài 1: đủ 15 từ mới, tất cả đều là thẻ của vụ này. 8 từ thẻ mới khai báo dưới đây;
   打算 一直 作业 着急 复习 地图 搬 đã khai báo ở vụ trước, ai có thẻ rồi thì dùng luôn.
   Ngữ pháp của bài lồng trong lời thoại: V好了, 一…也/都 不/没…, 那… */
Object.assign(WORD, {
  周末: { py: 'zhōu mò', vi: 'cuối tuần', art: 'zhoumo' }, 南方: { py: 'nán fāng', vi: 'miền nam, phía nam', art: 'nanfang' }, 北方: { py: 'běi fāng', vi: 'miền bắc, phía bắc', art: 'beifang' }, 面包: { py: 'miàn bāo', vi: 'bánh mì', art: 'mianbao' },
  带: { py: 'dài', vi: 'mang theo; dẫn theo', art: 'daizhe' }, 跟: { py: 'gēn', vi: 'đi theo; với, cùng', art: 'genzhe' }, 游戏: { py: 'yóu xì', vi: 'trò chơi', art: 'youxi' }, 啊: { py: 'a', vi: 'a, à (từ cảm thán)', art: 'aya' }
});
Object.assign(NAME, { yan: ['雁妈妈', 'Mẹ Nhạn'], zai: ['小雁', 'Tiểu Nhạn'], die: ['雁爸爸', 'Bố Nhạn'] });

CASES[12] = {
  title: '周末你有什么打算？', vi: 'Tấm bản đồ đi đâu (Bài 1)', day: 78, wd: 5, min: 170,
  words: ['周末', '打算', '啊', '跟', '一直', '游戏', '作业', '着急', '复习', '南方', '北方', '面包', '带', '地图', '搬'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], home: ['雁家', 'Nhà Nhạn', 'yan', 'yanjia'], lake: ['湖边', 'Bờ hồ', 'zai', 'hubian'], shed: ['仓库', 'Nhà kho', 'die', 'cangku'] },
  first: 'home', unlock: 'yan周末', unlockVi: 'Mở thêm hai nơi: bờ hồ và nhà kho', culprit: 'shed', need: { f: ['yan周末', 'homeqiang', 'lakeben', 'shedxiang', 'die南方'], w: ['南方', '北方'] },
  intro: [
    ['xin', '下雪了！大雁早就飞走了吧？', 'Tuyết rơi rồi! Chắc đàn nhạn bay đi lâu rồi nhỉ?', 'happy'],
    ['xin', '等等，这封信是大雁写的。他们还在这儿！', 'Ơ, lá thư này là của nhà nhạn. Họ vẫn còn ở đây!', 'shock']
  ],
  letterFrom: 'yan',
  letter: [
    ['yan', '我们家打算这个周末飞去南方。', 'Nhà tôi định cuối tuần này bay về phương nam.'],
    ['yan', '东西准备好了，面包也买好了。', 'Đồ đạc chuẩn bị xong rồi, bánh mì cũng mua xong rồi.'],
    ['yan', '可是今天早上，墙上的地图不见了！', 'Thế mà sáng nay, tấm bản đồ trên tường biến mất!'],
    ['yan', '没有地图，怎么走？别的大雁都走了，我很着急。', 'Không có bản đồ thì đi sao được? Các nhà nhạn khác đi cả rồi, tôi sốt ruột lắm.'],
    ['yan', '请快来帮我们找找。明天就是周末了！', 'Xin đến tìm giúp chúng tôi ngay. Mai là cuối tuần rồi!']
  ],
  q1: { q: '雁妈妈为什么着急？', vi: 'Vì sao mẹ Nhạn sốt ruột?', a: ['明天要去南方，可是地图不见了。', '面包都坏了，不能吃了。', '她不想去南方。'] },
  go: [['xin', '那我们快走吧！明天他们就要飞了。', 'Vậy mình đi nhanh thôi! Mai họ phải bay rồi.', 'worry']],

  home: {
    hi: [['yan', '你们来了！小心，地上都是行李。', 'Các cháu tới rồi! Cẩn thận, dưới sàn toàn hành lý.', 'worry'], ['xin', '啊，这么多！你们要带多少东西啊？', 'A, nhiều thế! Nhà cô định mang bao nhiêu đồ vậy?', 'shock']],
    again: ['yan', '你们问吧，我一边说一边收拾。', 'Các cháu hỏi đi, cô vừa nói vừa dọn.', 'worry'],
    ask: {
      周末: ['你们为什么这个周末才走？', 'Sao cuối tuần này nhà cô mới đi?', [['yan', '上个周末，他说风太大。上上个周末，他说肚子疼。', 'Cuối tuần trước, ông ấy bảo gió to quá. Cuối tuần trước nữa thì bảo đau bụng.', 'worry'], ['yan', '小雁在湖边，他爸爸在仓库里搬东西。你们也去问问他们吧。', 'Tiểu Nhạn ở bờ hồ, bố nó đang chuyển đồ trong nhà kho. Các cháu cũng ra hỏi họ thử xem.', 'idle']]],
      打算: ['到了南方，您有什么打算？', 'Tới phương nam rồi cô định làm gì?', [['yan', '第一天，睡觉。第二天，也睡觉。', 'Ngày đầu tiên: ngủ. Ngày thứ hai: cũng ngủ.', 'happy']]],
      啊: ['啊，您的行李会动！', 'A, hành lý của cô biết cựa quậy kìa!', [['yan', '那不是行李，是我妹妹的帽子……啊，不对，是风。', 'Không phải hành lý đâu, là cái mũ của em gái cô… à không, là gió đấy.', 'shock']]],
      跟: ['以前你们跟谁一起飞？', 'Trước đây nhà cô bay cùng ai?', [['yan', '跟爷爷。他飞在第一个，我们都跟着他。', 'Cùng ông nội. Ông bay đầu tiên, cả nhà bay theo sau.', 'idle'], ['yan', '今年爷爷老了，留在南方了。该小雁的爸爸带我们飞了。', 'Năm nay ông già rồi, ở lại phương nam luôn. Tới lượt bố Tiểu Nhạn dẫn cả nhà bay.', 'happy']]],
      一直: ['地图一直在墙上吗？', 'Bản đồ vẫn luôn ở trên tường ạ?', [['yan', '一直在，十年了。昨天晚上还在，今天早上就没有了。', 'Vẫn luôn ở đó, mười năm rồi. Tối qua còn, sáng nay thì mất.', 'worry']]],
      游戏: ['小雁喜欢玩儿游戏吗？', 'Tiểu Nhạn có thích chơi game không ạ?', [['yan', '喜欢！他爸爸最近也喜欢，每天晚上去仓库玩儿，十二点才回来。', 'Thích! Dạo này bố nó cũng thích, tối nào cũng ra nhà kho chơi, mười hai giờ mới về.', 'worry']]],
      作业: ['小雁的作业写好了吗？', 'Tiểu Nhạn làm xong bài tập chưa ạ?', [['yan', '写好了，老师给了一百分。可是他的本子最近常常不见。', 'Xong rồi, cô giáo cho một trăm điểm. Nhưng dạo này vở của nó cứ hay biến mất.', 'idle']]],
      着急: ['雁爸爸着急吗？', 'Bố Nhạn có sốt ruột không ạ?', [['yan', '他一点儿也不着急！地图不见了，他还说：“那下个周末再走吧。”', 'Ông ấy chẳng sốt ruột tí nào! Mất bản đồ mà ông ấy còn bảo: “Vậy cuối tuần sau hãy đi.”', 'worry']]],
      复习: ['您想不想复习一下怎么飞？', 'Cô có cần ôn lại cách bay không ạ?', [['yan', '飞不用复习。收拾行李才要复习：上次我忘了带小雁的鞋。', 'Bay thì khỏi ôn. Xếp hành lý mới phải ôn: lần trước cô quên mang giày của Tiểu Nhạn.', 'happy']]],
      南方: ['南方好吗？', 'Phương nam có thích không ạ?', [['yan', '好啊！不下雪，草是软的，朋友都在那儿。', 'Thích chứ! Không có tuyết, cỏ thì mềm, bạn bè đều ở đó cả.', 'happy']]],
      北方: ['北方的冬天很冷吧？', 'Mùa đông phương bắc lạnh lắm phải không ạ?', [['yan', '冷！昨天我的茶，喝到一半就能站在上面了。', 'Lạnh! Hôm qua tách trà của cô, mới uống nửa chừng đã đứng lên mặt trà được rồi.', 'worry']]],
      面包: ['这些面包都要带走吗？', 'Chỗ bánh mì này mang đi hết ạ?', [['yan', '都带走。可是每天晚上都少一块。小雁说不是他。', 'Mang hết. Nhưng tối nào cũng thiếu mất một miếng. Tiểu Nhạn bảo không phải nó.', 'worry']]],
      带: ['您还打算带什么？', 'Cô còn định mang gì nữa ạ?', [['yan', '带锅，带椅子，带门……好，门不带。', 'Mang nồi, mang ghế, mang cửa… thôi được, cửa thì không mang.', 'happy']]],
      地图: ['没有地图，雁爸爸认识路吗？', 'Không có bản đồ, bố Nhạn có biết đường không ạ?', [['yan', '他说：“我一直都认识！”可是每次去买菜，他都走一个小时。', 'Ông ấy bảo: “Anh vẫn luôn biết đường!” Nhưng lần nào đi chợ ông ấy cũng đi mất một tiếng.', 'worry'], ['xin', '市场……不是就在旁边吗？', 'Chợ… chẳng phải ngay bên cạnh sao?', 'shock']]],
      搬: ['这些箱子谁搬？', 'Mấy cái thùng này ai chuyển ạ?', [['yan', '他搬。他已经搬了三天了，搬过来，又搬过去。', 'Ông ấy. Ông ấy chuyển ba ngày rồi, khiêng qua, rồi lại khiêng về.', 'worry']]]
    },
    look: {
      qiang: { art: 'kongqiang', t: [['', '墙上有一块是空的。四个钉子还在，放得很整齐。', 'Trên tường trống một mảng. Bốn cái đinh vẫn còn, để rất ngay ngắn.'], ['xin', '拿地图的人一点儿也不着急，好像打算以后再放回来。', 'Người lấy bản đồ chẳng vội tí nào, cứ như định trả lại chỗ cũ.', 'idle']] },
      bao: { art: 'mianbaoban', t: [['', '桌子上有很多面包，有一个被切走了一块。', 'Trên bàn có nhiều bánh mì, một ổ đã bị cắt mất một miếng.'], ['xin', '切得很厚。这个人晚上很饿啊。', 'Cắt dày thật. Người này ban đêm đói lắm đây.', 'happy']] }
    }
  },
  lake: {
    hi: [['zai', '等一下，等一下，这个游戏我快赢了！', 'Khoan, khoan đã, ván game này cháu sắp thắng rồi!', 'happy'], ['zai', '……啊，输了。你们跟我一起玩儿吧！', '…A, thua rồi. Các bạn chơi cùng tớ đi!', 'sad']],
    again: ['zai', '你们想玩儿游戏吗？我可以教你们。', 'Các bạn muốn chơi game không? Tớ dạy cho.', 'happy'],
    ask: {
      周末: ['你周末想做什么？', 'Cuối tuần cậu muốn làm gì?', [['zai', '想飞！别的同学上个月就走了，只有我还在这儿上学。', 'Muốn bay! Các bạn khác đi từ tháng trước rồi, còn mỗi tớ vẫn ở đây đi học.', 'sad']]],
      打算: ['你没打算留在这儿吗？', 'Cậu không định ở lại đây à?', [['zai', '没有啊！我的帽子都装好了，你看，头上这个是最后一个。', 'Không hề! Mũ của tớ xếp hết rồi, cậu xem, cái trên đầu là cái cuối cùng đấy.', 'happy']]],
      啊: ['啊，好冷！你不冷吗？', 'A, lạnh quá! Cậu không lạnh à?', [['zai', '我有毛啊。你没有毛，真可怜。', 'Tớ có lông mà. Cậu không có lông, tội ghê.', 'happy']]],
      跟: ['你爸爸跟你一起玩儿游戏吗？', 'Bố có chơi game cùng cậu không?', [['zai', '一次也没有！他说他晚上玩儿，可是他不认识我的游戏机。', 'Chưa một lần nào! Bố bảo tối nào cũng chơi, mà đến cái máy game của tớ bố còn chẳng biết là gì.', 'shock']]],
      一直: ['你一直在湖边吗？', 'Cậu ở bờ hồ suốt à?', [['zai', '放学以后一直在。家里都是行李，没有地方坐。', 'Tan học là ở đây suốt. Trong nhà toàn hành lý, chẳng có chỗ mà ngồi.', 'idle']]],
      游戏: ['这个游戏怎么玩儿？', 'Game này chơi thế nào?', [['zai', '一只鸟往南飞，不能撞到树。我爸爸试过，他往上飞了。', 'Một con chim bay về phía nam, không được đâm vào cây. Bố tớ thử rồi, bố bay lên trên.', 'happy']]],
      作业: ['我能看看你的作业吗？', 'Cho tớ xem bài tập của cậu được không?', [['zai', '看吧，就在椅子上。这个星期学的是怎么找南方。', 'Xem đi, ở ngay trên ghế ấy. Tuần này học cách tìm hướng nam.', 'happy']]],
      着急: ['你妈妈很着急，你呢？', 'Mẹ cậu sốt ruột lắm, còn cậu?', [['zai', '我也着急。我爸爸每次说“快了”，就去仓库了。', 'Tớ cũng sốt ruột. Lần nào bố nói “sắp rồi” xong là lại ra nhà kho.', 'worry']]],
      复习: ['你每天都复习吗？', 'Ngày nào cậu cũng ôn bài à?', [['zai', '不复习。可是昨天爸爸问我：“小雁，你想不想复习一下南方和北方？我听你说。”', 'Không. Nhưng hôm qua bố hỏi tớ: “Tiểu Nhạn, con có muốn ôn lại hướng nam với hướng bắc không? Bố nghe con nói.”', 'idle'], ['ni', '他听了吗？', 'Thế bố cậu có nghe không?'], ['zai', '听了三次，还写下来了。', 'Nghe ba lượt, còn chép lại nữa.', 'shock']]],
      南方: ['你知道南方在哪边吗？', 'Cậu có biết phương nam ở phía nào không?', [['zai', '知道！中午的时候，看着太阳，前面就是南方。', 'Biết! Buổi trưa, nhìn về phía mặt trời, trước mặt chính là phương nam.', 'happy']]],
      北方: ['那北方呢？', 'Thế còn phương bắc?', [['zai', '后面啊！没有太阳的那边，雪也最厚。这个太容易了。', 'Sau lưng chứ đâu! Phía không có nắng, tuyết cũng dày nhất. Cái này dễ ợt.', 'happy']]],
      面包: ['晚上的面包是你吃的吗？', 'Bánh mì ban đêm là cậu ăn à?', [['zai', '不是我！我晚上只吃糖。……你别告诉妈妈。', 'Không phải tớ! Ban đêm tớ chỉ ăn kẹo thôi. …Đừng mách mẹ tớ nhé.', 'worry']]],
      带: ['你打算带什么去南方？', 'Cậu định mang gì về phương nam?', [['zai', '带一个雪人。妈妈说可以，到了再看。', 'Mang một người tuyết. Mẹ bảo được, tới nơi rồi tính.', 'happy']]],
      地图: ['地图是你拿的吗？', 'Bản đồ là cậu lấy à?', [['zai', '我不用地图啊，路都在我头里。', 'Tớ có cần bản đồ đâu, đường đi ở trong đầu tớ hết rồi.', 'happy']]],
      搬: ['你帮爸爸搬箱子了吗？', 'Cậu có giúp bố chuyển thùng không?', [['zai', '我想帮，他不让我进仓库，一直说：“别进来，我在……玩儿游戏！”', 'Tớ muốn giúp mà bố không cho vào nhà kho, cứ nói mãi: “Đừng vào, bố đang… chơi game!”', 'worry']]]
    },
    look: {
      ben: { art: 'zuoyeben', t: [['', '小雁的作业写得很好。下面有人用很大的字又写了一次，写错了两个地方。', 'Bài của Tiểu Nhạn làm rất tốt. Bên dưới có người viết lại một lượt bằng chữ rất to, sai mất hai chỗ.'], ['xin', '这个大字不是孩子写的！谁在复习？', 'Chữ to này không phải của trẻ con! Ai đang ôn bài vậy?', 'shock']] },
      jiao: { art: 'xuejiao', t: [['', '雪地上有很多大脚印，往前走，停下来，又往回走。', 'Trên tuyết có nhiều dấu chân to, đi tới, dừng lại, rồi lại quay về.'], ['xin', '这个人找不到路吗？湖就在前面啊。', 'Người này không tìm được đường à? Hồ ngay trước mặt mà.', 'worry']] }
    }
  },
  shed: {
    hi: [['die', '谁？！……啊，是客人。我在搬箱子，没做别的！', 'Ai đó?! …À, là khách. Tôi đang chuyển thùng, có làm gì khác đâu!', 'shock'], ['xin', '我们一句话也没说啊。', 'Bọn cháu đã nói câu nào đâu.', 'worry']],
    again: ['die', '这个箱子放这边……还是那边？', 'Thùng này để bên này… hay bên kia nhỉ?', 'worry'],
    ask: {
      周末: ['这个周末能走吗？', 'Cuối tuần này đi được không ạ?', [['die', '能！……如果地图找不到，那就下个周末。下下个也不错。', 'Được! …Nếu không tìm thấy bản đồ thì để cuối tuần sau. Cuối tuần sau nữa cũng hay.', 'worry']]],
      打算: ['您打算怎么带大家飞？', 'Chú định dẫn cả nhà bay thế nào ạ?', [['die', '我飞第一个，大家看着我。所有人都看着我……', 'Chú bay đầu tiên, cả nhà nhìn vào chú. Mọi người đều nhìn vào chú…', 'sad']]],
      啊: ['啊，这个箱子好重！', 'A, thùng này nặng quá!', [['die', '别动那个！里面是……石头。我喜欢石头。', 'Đừng động vào cái đó! Bên trong là… đá. Chú thích đá.', 'shock']]],
      跟: ['您以前跟在谁后面？', 'Trước đây chú bay sau ai ạ?', [['die', '跟在我爸爸后面。我只看他的脚，没看过路。', 'Sau bố chú. Chú chỉ nhìn chân ông, chứ chưa từng nhìn đường.', 'sad']]],
      一直: ['您一直一个人在这儿吗？', 'Chú ở đây một mình suốt ạ?', [['die', '一直一个人。人多了，我就……玩儿不好。', 'Một mình suốt. Đông người là chú… chơi không hay được.', 'worry']]],
      游戏: ['您晚上玩儿什么游戏？', 'Buổi tối chú chơi game gì ạ?', [['die', '玩儿……一个很难的游戏。有山，有河，得找到路。', 'Chơi… một game khó lắm. Có núi, có sông, phải tìm ra đường.', 'worry'], ['xin', '叫什么名字？', 'Tên là gì ạ?', 'idle'], ['die', '叫……《中国》。', 'Tên là… “Trung Quốc”.', 'shock']]],
      作业: ['您看过小雁的作业吗？', 'Chú xem bài tập của Tiểu Nhạn chưa?', [['die', '看过。现在的作业真难！……我是说，对孩子来说。', 'Xem rồi. Bài tập bây giờ khó thật! …Ý chú là, khó với trẻ con.', 'worry']]],
      着急: ['您不着急吗？', 'Chú không sốt ruột ạ?', [['die', '我？一点儿也不着急。', 'Chú á? Chẳng sốt ruột tí nào.', 'happy'], ['', '他说完，把箱子放在了自己的脚上。', 'Nói xong, ông ấy đặt luôn cái thùng lên chân mình.']]],
      复习: ['您也在复习吗？', 'Chú cũng đang ôn bài ạ?', [['die', '大人不用复习！大人什么都知道！', 'Người lớn khỏi phải ôn! Người lớn cái gì cũng biết!', 'shock']]],
      南方: ['南方在哪边？', 'Phương nam ở phía nào ạ?', [['die', '那边！', 'Phía kia!', 'happy'], ['', '他指了指窗户。窗户外面没有太阳，雪很厚。', 'Ông ấy chỉ ra cửa sổ. Ngoài cửa sổ không có nắng, tuyết rất dày.']]],
      北方: ['那北方在哪边？', 'Thế phương bắc ở phía nào ạ?', [['die', '也……也在那边，远一点儿。', 'Cũng… cũng ở phía đó, xa hơn một chút.', 'worry']]],
      面包: ['您喜欢吃面包吗？', 'Chú có thích ăn bánh mì không ạ?', [['die', '喜欢。用脑子的时候容易饿。……搬箱子也用脑子！', 'Thích. Lúc động não thì dễ đói. …Chuyển thùng cũng phải động não chứ!', 'worry']]],
      带: ['您害怕带大家飞吗？', 'Chú có sợ phải dẫn cả nhà bay không ạ?', [['die', '不怕！……飞我不怕。', 'Không sợ! …Bay thì chú không sợ.', 'sad']]],
      地图: ['您看见地图了吗？', 'Chú có thấy bản đồ không ạ?', [['die', '没看见。你们看过那个游戏盒子吗？……别看！', 'Không thấy. Các cháu nhìn cái hộp trò chơi kia chưa? …Đừng nhìn!', 'shock']]],
      搬: ['您为什么把箱子搬来搬去？', 'Sao chú cứ khiêng thùng qua khiêng thùng lại thế ạ?', [['die', '要放在南边，明天好拿。可是南边……一直在变。', 'Phải để ở phía nam, mai lấy cho tiện. Nhưng phía nam… cứ đổi hoài.', 'worry']]]
    },
    look: {
      xiang: { art: 'nanxiang', t: [['', '箱子上写着“南”，都放在一个没有太阳的窗户下面。', 'Trên thùng viết chữ “Nam”, tất cả đặt dưới một ô cửa sổ không có nắng.'], ['xin', '没有太阳的那边……不是北方吗？', 'Phía không có nắng… chẳng phải là phương bắc sao?', 'shock']] },
      deng: { art: 'taideng', t: [['', '桌子上有一个灯，还是热的。旁边有一点儿面包，还有一个游戏盒子。', 'Trên bàn có cái đèn, vẫn còn ấm. Bên cạnh có mẩu bánh mì và một hộp trò chơi.'], ['xin', '玩儿游戏要用铅笔吗？', 'Chơi trò chơi mà cần bút chì à?', 'worry']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { yan: [['等一下，我在找袜子。', 'Chờ chút, cô đang tìm tất.'], ['这个你问我丈夫吧。……他也不知道。', 'Cái này cháu hỏi chồng cô đi. …Ông ấy cũng không biết đâu.']], zai: [['老师没教过这个。', 'Cô giáo chưa dạy cái này.'], ['不知道。玩儿游戏吗？', 'Không biết. Chơi game không?']], die: [['这个……我当然知道！明天告诉你。', 'Cái này… đương nhiên chú biết! Mai nói cho cháu.'], ['你先说，我看看你说得对不对。', 'Cháu nói trước đi, để chú xem cháu nói đúng không.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['yan周末', ['xin', '他们为什么每个周末都没走？问问雁妈妈。', 'Sao cuối tuần nào họ cũng không đi được? Hỏi mẹ Nhạn thử.', 'idle']],
    ['homeqiang', ['xin', '地图以前在雁家的墙上，我们看看那面墙吧。', 'Bản đồ trước ở trên tường nhà Nhạn, mình xem bức tường đó đi.', 'idle']],
    ['lakeben', ['xin', '湖边的椅子上有小雁的作业。', 'Trên ghế ở bờ hồ có bài tập của Tiểu Nhạn.', 'idle']],
    ['shedxiang', ['xin', '仓库里的箱子上写着字，你看见了吗？', 'Mấy cái thùng trong nhà kho có viết chữ, cậu thấy chưa?', 'idle']],
    ['die南方', ['xin', '你问问雁爸爸，南方在哪边。', 'Cậu hỏi bố Nhạn xem phương nam ở phía nào.', 'idle']]
  ],
  goTo: ['xin', '走，去仓库！我们去看看那个“游戏”。', 'Đi, ra nhà kho! Mình đi xem cái “trò chơi” đó.', 'happy'],
  think: {
    start: [['xin', '小雁想走，妈妈也想走。那谁不想走？', 'Tiểu Nhạn muốn đi, mẹ cũng muốn đi. Vậy ai không muốn đi?', 'worry'], ['ni', '他不是不想走，他是不敢走。', 'Không phải ông ấy không muốn đi, mà là không dám đi.']],
    a: ['有人每天晚上在仓库里吃{面包}。', 'Có người tối nào cũng ăn bánh mì trong nhà kho.'],
    pick: { q: '雁爸爸一直分不清哪两个词？', vi: 'Bố Nhạn trước giờ không phân biệt nổi hai từ nào?', ok: ['南方', '北方'] },
    b: [['他说在玩儿{游戏}，其实在写字。', 'Ông ấy bảo đang chơi game, thật ra là đang viết chữ.'], ['他拿走地图，是想一个人{复习}。', 'Ông ấy lấy bản đồ đi là để ôn bài một mình.']],
    end: [['xin', '地图在雁爸爸那儿！他不认识路！', 'Bản đồ ở chỗ bố Nhạn! Ông ấy không biết đường!', 'shock']]
  },
  truth: [
    ['ni', '雁爸爸，您的游戏，能让我们看看吗？', 'Chú Nhạn, cho bọn cháu xem trò chơi của chú được không ạ?'],
    ['die', '……好吧。', '…Thôi được.', 'sad', 'ditu'],
    ['die', '爷爷带了我们二十年，我一次也没看过路。', 'Ông nội dẫn cả nhà hai mươi năm, tôi chưa một lần nhìn đường.', 'sad'],
    ['die', '今年大家都要跟着我飞。我怕带错路，就每天晚上复习。', 'Năm nay cả nhà đều phải bay theo tôi. Tôi sợ dẫn nhầm đường, nên tối nào cũng ôn.', 'worry'],
    ['xin', '复习好了吗？', 'Chú ôn xong chưa ạ?', 'idle'],
    ['die', '山和河都会了。可是我不知道哪边是南。', 'Núi với sông thì thuộc hết rồi. Nhưng tôi không biết phía nào là nam.', 'sad'],
    ['zai', '爸爸！你为什么不问我？', 'Bố! Sao bố không hỏi con?', 'shock'],
    ['die', '爸爸怎么能问孩子作业呢？', 'Bố ai lại đi hỏi con chuyện bài tập?', 'worry'],
    ['zai', '那你当我的学生吧。第一个作业：找太阳！', 'Vậy bố làm học trò của con đi. Bài tập đầu tiên: tìm mặt trời!', 'happy'],
    ['yan', '等一下……那你们俩说的肚子疼、风太大，都是假的？', 'Khoan đã… vậy mấy vụ đau bụng, gió to, đều là giả hả?', 'shock'],
    ['die', '……面包是真的。', '…Bánh mì là thật.', 'sad']
  ],
  q2: { q: '雁爸爸为什么拿走地图？', vi: 'Vì sao bố Nhạn lấy bản đồ đi?', a: ['他怕带错路，想自己复习，又不好意思说。', '他想把地图卖给邻居。', '他喜欢北方的冬天，不想走。'] },
  write: [['die', '爷爷在南方等了我们很久。请帮我给他写封信，说真话。', 'Ông nội ở phương nam đợi cả nhà lâu lắm rồi. Giúp tôi viết thư cho ông nhé, viết thật lòng.', 'idle']],
  reply: { who: 'die', to: '爸爸：', from: '还在学习的儿子', s: [['我们这个{周末}就飞过去。', 'Cuối tuần này nhà con bay sang ngay.'], ['对不起，我以前只{跟}着您，没看路。', 'Con xin lỗi, trước giờ con chỉ bay theo bố, chẳng nhìn đường.'], ['我不知道{南方}在哪边，是小雁教我的。', 'Con không biết phương nam ở phía nào, là Tiểu Nhạn dạy con.'], ['我会{带}大家慢慢飞。', 'Con sẽ dẫn cả nhà bay từ từ.'], ['请准备好茶，{面包}我们有很多。', 'Bố pha sẵn trà nhé, bánh mì thì nhà con có nhiều lắm.']] },
  night: [['xin', '你知道哪边是南方吗？', 'Cậu có biết phía nào là phương nam không?', 'idle'], ['ni', '现在是晚上，没有太阳啊。', 'Giờ là ban đêm, làm gì có mặt trời.'], ['xin', '那明天早上再考你。晚安！', 'Vậy sáng mai tớ kiểm tra cậu sau. Ngủ ngon!', 'happy']],
  recall: { hi: [['xin', '快起床！大雁今天早上飞，我们去湖边送他们！', 'Dậy mau! Sáng nay nhà nhạn bay, mình ra bờ hồ tiễn họ!', 'happy'], ['ni', '啊，已经是周末了！', 'A, cuối tuần rồi!']], s: [['雁妈妈{着急}了五个星期。', 'Mẹ Nhạn sốt ruột suốt năm tuần.'], ['雁爸爸把箱子{搬}来搬去。', 'Bố Nhạn khiêng thùng qua rồi khiêng thùng lại.'], ['没有太阳的那边是{北方}。', 'Phía không có nắng là phương bắc.'], ['小雁的{作业}帮了爸爸。', 'Bài tập của Tiểu Nhạn đã giúp được bố.']], end: [['xin', '太阳出来了，走吧！', 'Mặt trời lên rồi, đi thôi!', 'happy']] },
  party: { bg: 'hubian2', min: -290, low: 1, cast: [['die', 0, 38], ['zai', -1], ['yan', 1]], s: [
    ['yan', '地图带了，面包带了，小雁的鞋也带了！', 'Bản đồ mang rồi, bánh mì mang rồi, giày của Tiểu Nhạn cũng mang rồi!', 'happy'],
    ['zai', '爸爸，早上的太阳在哪边？', 'Bố ơi, mặt trời buổi sáng ở phía nào?', 'idle'],
    ['die', '在东边！那南方就在……右边！', 'Ở phía đông! Vậy phương nam ở… bên phải!', 'happy'],
    ['zai', '一百分！', 'Một trăm điểm!', 'happy'],
    ['die', '好，大家都跟着我！一，二，三，飞！', 'Được rồi, cả nhà theo bố! Một, hai, ba, bay!', 'happy'],
    ['', '雁爸爸飞起来了，往左边。', 'Bố Nhạn bay lên, rẽ sang bên trái.'],
    ['yan', '……那边是湖里的鸭子家。', '…Đằng đó là nhà mấy con vịt trong hồ.', 'worry'],
    ['die', '我知道啊！我去跟他们说再见！', 'Anh biết mà! Anh sang chào tạm biệt họ thôi!', 'shock'],
    ['zai', '爸爸，没关系，路上我们一起复习。', 'Không sao đâu bố, dọc đường mình cùng ôn bài.', 'happy']
  ] },
  mails: [
    { who: 'zai', d: 1, s: [['我们已经飞了一天，我{跟}爸爸飞在最前面。', 'Nhà tớ bay được một ngày rồi, tớ với bố bay ở đầu đàn.'], ['他看{地图}，我看太阳。', 'Bố xem bản đồ, tớ xem mặt trời.'], ['我们在路上玩儿了一个新{游戏}：谁先看见河，谁吃糖。', 'Dọc đường nhà tớ chơi một trò mới: ai thấy sông trước thì được ăn kẹo.'], ['爸爸赢了三次，{啊}，我没有糖了！', 'Bố thắng ba lần, a, tớ hết kẹo rồi!']] },
    { who: 'die', d: 3, s: [['我们到{南方}了，只走错了一次。', 'Nhà tôi tới phương nam rồi, chỉ đi nhầm có một lần.'], ['爷爷问我：“你{一直}认识路吗？”', 'Ông nội hỏi tôi: “Con vẫn luôn biết đường đấy à?”'], ['我说：“不，我{复习}了很多个晚上。”', 'Tôi đáp: “Không ạ, con ôn bài nhiều đêm lắm.”'], ['他笑了，说他第一次{带}我们飞，也走错了路。', 'Ông cười, bảo lần đầu ông dẫn cả nhà bay cũng đi nhầm đường.']] },
    { who: 'yan', d: 7, s: [['这儿不冷，我{周末}在草地上睡觉。', 'Ở đây không lạnh, cuối tuần cô nằm ngủ trên bãi cỏ.'], ['{面包}吃完了，小雁的雪人也没有了。', 'Bánh mì ăn hết rồi, người tuyết của Tiểu Nhạn cũng không còn.'], ['春天我们{打算}飞回北方。', 'Mùa xuân nhà cô định bay về phương bắc.'], ['他已经开始找{北方}在哪边了。', 'Ông ấy đã bắt đầu đi tìm xem phương bắc ở phía nào rồi.']] }
  ]
};
