'use strict';
/* ===== Vụ 7: Mười lăm món quà (HSK 3) ===== cách viết xem case1.js. Vụ này thủ phạm là Tín Tín, nên hỏi chuyện được cả ở bưu cục */
Object.assign(WORD, {
  新年: { py: 'xīn nián', vi: 'năm mới', art: 'xinnian' }, 客人: { py: 'kè rén', vi: 'khách', art: 'keren' }, 经理: { py: 'jīng lǐ', vi: 'quản lý, giám đốc', art: 'jingli' }, 报纸: { py: 'bào zhǐ', vi: 'báo giấy, tờ báo', art: 'baozhi' },
  收到: { py: 'shōu dào', vi: 'nhận được', art: 'shoudao' }, 电梯: { py: 'diàn tī', vi: 'thang máy', art: 'dianti' }, 瓶子: { py: 'píng zi', vi: 'cái lọ, cái chai', art: 'pingzi' }, 除了: { py: 'chú le', vi: 'ngoài… ra, trừ', art: 'chule' },
  需要: { py: 'xū yào', vi: 'cần', art: 'xuyao' }, 经过: { py: 'jīng guò', vi: 'đi ngang qua', art: 'jingguo' }, 关心: { py: 'guān xīn', vi: 'quan tâm', art: 'guanxin' }, 愿意: { py: 'yuàn yì', vi: 'bằng lòng, sẵn lòng', art: 'yuanyi' }
});
Object.assign(NAME, { xiong: ['熊经理', 'Quản lý Hùng'], lu: ['鹿阿姨', 'Cô Lộc'] });

CASES[7] = {
  title: '十五个礼物', vi: 'Mười lăm món quà', day: 42, wd: 4, min: 130,
  words: ['新年', '客人', '经理', '报纸', '收到', '电梯', '瓶子', '除了', '需要', '经过', '关心', '愿意'],
  place: { post: ['邮局', 'Bưu cục', 'xin', 'post2'], hotel: ['宾馆', 'Khách sạn', 'xiong'], gift: ['礼物店', 'Tiệm quà', 'lu'] },
  first: 'hotel', unlock: 'xiong报纸', unlockVi: 'Mở thêm tiệm quà. Bưu cục cũng có chuyện để hỏi', culprit: 'post', need: { f: ['xiong除了', 'hotelyumao', 'lu瓶子', 'xin经过', 'postkong'], w: ['电梯', '报纸'] },
  intro: [
    ['xin', '明天就是新年了！', 'Mai là năm mới rồi!', 'happy'],
    ['xin', '宾馆的熊经理来信了。嗯……我们看看吧。', 'Quản lý Hùng ở khách sạn gửi thư tới. Ừm… mình xem thử nhé.', 'worry']
  ],
  letterFrom: 'xiong',
  letter: [
    ['xiong', '你好！我姓熊，是宾馆的经理。', 'Chào bạn! Tôi họ Hùng, là quản lý khách sạn.'],
    ['xiong', '新年那天，我请大家来宾馆吃饭，客人都是你的邻居。', 'Hôm năm mới tôi mời mọi người tới khách sạn ăn cơm, khách đều là hàng xóm của bạn.'],
    ['xiong', '今天早上，桌子上突然多了十五个礼物！', 'Sáng nay, trên bàn bỗng dưng có thêm mười lăm món quà!'],
    ['xiong', '礼物都用旧报纸包着，没有写是谁送的。', 'Quà đều gói bằng báo cũ, không ghi ai tặng.'],
    ['xiong', '收到礼物的人都想说谢谢。请你帮我找到这个人！', 'Ai nhận được quà cũng muốn nói cảm ơn. Bạn giúp tôi tìm ra người này nhé!']
  ],
  q1: { q: '熊经理想找谁？', vi: 'Quản lý Hùng muốn tìm ai?', a: ['送礼物的人。', '没来吃饭的客人。', '卖报纸的人。'] },
  go: [['xin', '一……一定要找吗？好吧，我们去宾馆。', 'Nhất… nhất định phải tìm à? Thôi được, mình tới khách sạn.', 'worry']],

  hotel: {
    hi: [['xiong', '欢迎，欢迎！外面冷，快进来！', 'Chào mừng, chào mừng! Ngoài kia lạnh, vào nhanh đi!', 'happy'], ['xiong', '你看，一共十五个礼物，也有你的！', 'Bạn xem, tổng cộng mười lăm món quà, có cả của bạn nữa!', 'shock']],
    again: ['xiong', '你还想知道什么？', 'Bạn còn muốn biết gì nữa?', 'happy'],
    ask: {
      报纸: ['宾馆里有这种报纸吗？', 'Trong khách sạn có loại báo này không ạ?', [['xiong', '没有，我们只看手机。这些报纸是从哪儿来的呢？', 'Không, chúng tôi chỉ xem điện thoại. Chỗ báo này từ đâu ra nhỉ?', 'worry'], ['xiong', '旁边的礼物店可能知道，你去问问鹿阿姨吧。', 'Tiệm quà bên cạnh có thể biết đấy, bạn tới hỏi cô Lộc đi.', 'idle']]],
      新年: ['新年那天有什么好吃的？', 'Hôm năm mới có gì ngon ạ?', [['xiong', '有面条儿，有蛋糕，还有一百个包子！', 'Có mì, có bánh ngọt, còn có một trăm cái bánh bao!', 'happy']]],
      客人: ['新年有多少客人来？', 'Năm mới có bao nhiêu khách tới ạ?', [['xiong', '邻居们都愿意来！最远的客人坐了三个小时火车。', 'Hàng xóm ai cũng sẵn lòng tới! Vị khách xa nhất đi tàu mất ba tiếng.', 'happy']]],
      经理: ['经理的工作忙吗？', 'Công việc quản lý có bận không ạ?', [['xiong', '很忙！可是昨天晚上我睡着了，什么都没听见。', 'Bận lắm! Nhưng tối qua tôi ngủ quên mất, chẳng nghe thấy gì.', 'sad']]],
      收到: ['您收到了什么礼物？', 'Anh nhận được quà gì ạ?', [['xiong', '一个新杯子！我的旧杯子上个星期坏了。', 'Một cái cốc mới! Cốc cũ của tôi tuần trước vỡ rồi.', 'happy']]],
      电梯: ['昨天晚上有人坐电梯吗？', 'Tối qua có ai đi thang máy không ạ?', [['xiong', '有！晚上十点，电梯自己开了，里面好像没有人。', 'Có! Mười giờ tối, thang máy tự mở, bên trong hình như không có ai.', 'shock'], ['xiong', '也可能是他太矮了，我没看见。', 'Cũng có thể vì người đó lùn quá, tôi không thấy.', 'worry']]],
      瓶子: ['您见过一个装钱的瓶子吗？', 'Anh có thấy cái lọ đựng tiền nào không ạ?', [['xiong', '没见过。我的瓶子里只有糖。', 'Không thấy. Trong lọ của tôi chỉ có kẹo.', 'happy']]],
      除了: ['每个人都有礼物吗？', 'Ai cũng có quà ạ?', [['xiong', '我看看……除了信信，每个人都有。', 'Để tôi xem… ngoài Tín Tín ra, ai cũng có.', 'shock'], ['xin', '没……没关系！我不需要礼物！', 'Không… không sao! Tớ không cần quà đâu!', 'worry']]],
      需要: ['这些礼物都有用吗？', 'Mấy món quà này đều có ích ạ?', [['xiong', '非常有用！都是大家最需要的东西。', 'Cực kỳ có ích! Toàn là thứ mọi người cần nhất.', 'happy']]],
      经过: ['昨天谁经过这儿？', 'Hôm qua ai đi ngang qua đây ạ?', [['xiong', '很多人经过。信信也来过，送完信就走了。', 'Nhiều người đi ngang lắm. Tín Tín cũng có tới, đưa thư xong là đi.', 'idle']]],
      关心: ['送礼物的人很关心大家吧？', 'Người tặng quà chắc quan tâm mọi người lắm nhỉ?', [['xiong', '对！我的杯子坏了，我只跟一个人说过……是谁呢？', 'Đúng! Chuyện cốc vỡ tôi chỉ nói với một người… là ai nhỉ?', 'worry']]],
      愿意: ['您愿意再等一天吗？', 'Anh có bằng lòng đợi thêm một ngày không ạ?', [['xiong', '愿意。可是我真想早点儿说谢谢！', 'Được chứ. Nhưng tôi muốn nói cảm ơn sớm thật!', 'happy']]]
    },
    look: {
      yumao: { art: 'yumao', t: [['', '电梯里有一根蓝色的羽毛，很小，很软。', 'Trong thang máy có một chiếc lông vũ màu xanh, nhỏ xíu, mềm mại.'], ['xin', '羽……羽毛？我什么都没看见！', 'Lông… lông vũ á? Tớ chẳng thấy gì hết!', 'shock']] },
      liwu: { art: 'baoliwu', t: [['', '礼物都是用旧报纸包的，包得很认真。', 'Quà đều gói bằng báo cũ, gói rất cẩn thận.'], ['xin', '不太好看，是不是？', 'Không đẹp lắm, đúng không?', 'worry']] },
      ming: { art: 'mingpian', t: [['', '每个礼物上都写着名字：圆圆、老高、点点……', 'Trên mỗi món quà đều có tên: Viên Viên, Lão Cao, Điểm Điểm…'], ['', '除了名字，什么都没写。', 'Ngoài cái tên ra, không viết gì thêm.'], ['xin', '你看，这个是你的！', 'Cậu xem, cái này của cậu này!', 'happy']] }
    }
  },
  gift: {
    hi: [['lu', '新年好！你们想买点儿什么？', 'Chúc mừng năm mới! Các bạn muốn mua gì nào?', 'happy'], ['lu', '啊，信信！你又来……我什么都没说！', 'A, Tín Tín! Cháu lại tới… cô chưa nói gì hết nhé!', 'shock']],
    again: ['lu', '慢慢看，不买也没关系。', 'Cứ từ từ xem, không mua cũng không sao.', 'happy'],
    ask: {
      报纸: ['您用报纸包礼物吗？', 'Cô có gói quà bằng báo không ạ?', [['lu', '不用。那个客人说，漂亮的纸太贵了，他有很多旧报纸。', 'Không. Vị khách đó bảo giấy đẹp đắt quá, mà mình thì có nhiều báo cũ.', 'idle']]],
      新年: ['新年的时候，店里忙吗？', 'Dịp năm mới, tiệm có bận không ạ?', [['lu', '忙极了！昨天一个客人经过这儿，买了十五个礼物！', 'Bận vô cùng! Hôm qua có một vị khách đi ngang đây, mua hẳn mười lăm món quà!', 'shock']]],
      客人: ['那个客人是谁？', 'Vị khách đó là ai ạ?', [['lu', '他不让我说。我说过不告诉别人，就不能说。', 'Người đó không cho cô nói. Cô đã hứa không kể với ai thì không thể kể.', 'worry']]],
      经理: ['您认识熊经理吗？', 'Cô có quen quản lý Hùng không ạ?', [['lu', '认识。他很热情，可是总是睡不够！', 'Có chứ. Anh ấy rất nhiệt tình, nhưng lúc nào cũng thiếu ngủ!', 'happy']]],
      收到: ['您也收到礼物了吗？', 'Cô cũng nhận được quà ạ?', [['lu', '收到了，是一盒茶。他在我这儿买，然后又送给我！', 'Nhận rồi, một hộp trà. Mua ở chỗ cô, rồi lại đem tặng cô!', 'happy']]],
      电梯: ['那个客人为什么要坐电梯？', 'Sao vị khách đó phải đi thang máy ạ?', [['lu', '十五个礼物，比他还高呢！他怎么走楼梯啊？', 'Mười lăm món quà, còn cao hơn cả người ta! Đi thang bộ sao nổi?', 'happy']]],
      瓶子: ['他怎么给您钱的？', 'Người đó trả tiền cho cô thế nào ạ?', [['lu', '他拿来一个瓶子，里面都是一块钱。我数了一个小时！', 'Người đó mang tới một cái lọ, bên trong toàn tiền một đồng. Cô đếm mất một tiếng!', 'shock', 'pingzi'], ['lu', '他说，那是他一年的钱。', 'Người đó bảo, đấy là tiền dành dụm cả năm.', 'sad']]],
      除了: ['除了礼物，他还买了什么？', 'Ngoài quà ra, người đó còn mua gì không ạ?', [['lu', '什么都没买。我问他：“你自己的呢？”他就笑了。', 'Không mua gì hết. Cô hỏi: “Thế phần của mình đâu?”, người ta chỉ cười.', 'sad']]],
      需要: ['他怎么知道大家需要什么？', 'Sao người đó biết mọi người cần gì ạ?', [['lu', '他很关心大家，谁说过什么，他都记得。', 'Người đó rất quan tâm mọi người, ai từng nói gì cũng nhớ.', 'happy']]],
      经过: ['他常常经过您的店吗？', 'Người đó hay đi ngang tiệm cô không ạ?', [['lu', '每天早上都经过，跑得很快，包里都是……啊，我不说了！', 'Sáng nào cũng đi ngang, chạy nhanh lắm, trong túi toàn là… á, cô không nói nữa!', 'shock']]],
      关心: ['他真关心大家啊。', 'Người đó quan tâm mọi người thật.', [['lu', '是啊。可是谁关心他呢？', 'Ừ. Nhưng ai quan tâm người đó đây?', 'sad']]],
      愿意: ['您愿意告诉我一点点吗？', 'Cô có bằng lòng kể cho cháu một chút không ạ?', [['lu', '好吧，就一句：你天天都看见他！', 'Thôi được, một câu thôi: ngày nào cháu cũng thấy người đó!', 'happy']]]
    },
    look: {
      jia: { art: 'weijin', t: [['', '这儿少了很多东西：手套、围巾、杯子……', 'Chỗ này vơi đi nhiều thứ: găng tay, khăn quàng, cốc…'], ['lu', '都是昨天卖的！', 'Đều bán hôm qua cả đấy!', 'happy']] },
      qian: { art: 'qian', t: [['', '桌子上放着很多一块钱。', 'Trên bàn để rất nhiều đồng một tệ.'], ['xin', '我们……我们走吧，好不好？', 'Mình… mình đi thôi, được không?', 'worry']] }
    }
  },
  post: {
    hi: [['xin', '我们怎么回来了？这儿没有什么好看的！', 'Sao mình lại về đây? Ở đây có gì đáng xem đâu!', 'worry']],
    again: ['xin', '你……你想问我吗？', 'Cậu… cậu muốn hỏi tớ à?', 'worry'],
    ask: {
      报纸: ['邮局有报纸吗？', 'Bưu cục có báo không?', [['xin', '每天都有。旧的……旧的我都吃了！', 'Ngày nào cũng có. Báo cũ… báo cũ tớ ăn hết rồi!', 'shock']]],
      新年: ['新年你想做什么？', 'Năm mới cậu muốn làm gì?', [['xin', '送信！新年的信特别多，我最喜欢了。', 'Đưa thư! Thư năm mới nhiều lắm, tớ thích nhất.', 'happy']]],
      客人: ['你也是新年的客人吗？', 'Cậu cũng là khách dịp năm mới chứ?', [['xin', '我可能没有时间。我要先把信送完。', 'Chắc tớ không có thời gian. Tớ phải đưa xong thư đã.', 'idle']]],
      经理: ['熊经理跟你说过杯子的事吗？', 'Quản lý Hùng có kể với cậu chuyện cái cốc không?', [['xin', '说过，那天他真难过……啊，我是说，没有！', 'Có, hôm đó anh ấy buồn lắm… á, ý tớ là, không có!', 'shock']]],
      收到: ['你收到过信吗？', 'Cậu từng nhận được thư chưa?', [['xin', '我？我是送信的。没有人给我写信。', 'Tớ á? Tớ là người đưa thư mà. Chẳng ai viết thư cho tớ cả.', 'sad']]],
      电梯: ['你坐过宾馆的电梯吗？', 'Cậu từng đi thang máy khách sạn chưa?', [['xin', '没有！我有翅膀，坐电梯做什么？', 'Chưa! Tớ có cánh mà, đi thang máy làm gì?', 'shock']]],
      瓶子: ['你的瓶子怎么空了？', 'Lọ của cậu sao trống rỗng rồi?', [['xin', '我……我买糖了！买了很多很多糖！', 'Tớ… tớ mua kẹo rồi! Mua rất rất nhiều kẹo!', 'worry', 'kongping']]],
      除了: ['除了你，大家都有礼物。', 'Ngoài cậu ra, ai cũng có quà.', [['xin', '真的没关系。大家高兴，我就高兴。', 'Không sao thật mà. Mọi người vui là tớ vui.', 'happy']]],
      需要: ['你需要什么？', 'Cậu cần gì?', [['xin', '我什么都不需要。有你跟我一起送信，就很好了。', 'Tớ chẳng cần gì cả. Có cậu cùng đưa thư là tốt lắm rồi.', 'happy']]],
      经过: ['昨天晚上你经过宾馆了吗？', 'Tối qua cậu có đi ngang khách sạn không?', [['xin', '没有！我昨天晚上没经过宾馆，我在睡觉！', 'Không! Tối qua tớ không đi ngang khách sạn, tớ đang ngủ!', 'shock']]],
      关心: ['你很关心大家。', 'Cậu rất quan tâm mọi người.', [['xin', '他们每天都对我笑，问我累不累。', 'Ngày nào họ cũng cười với tớ, hỏi tớ có mệt không.', 'happy']]],
      愿意: ['你愿意告诉我一件事吗？', 'Cậu có bằng lòng kể tớ nghe một chuyện không?', [['xin', '明……明天再说吧！', 'Mai… mai hẵng nói đi!', 'worry']]]
    },
    look: {
      kong: { art: 'kongping', t: [['', '这个瓶子是空的，上面写着“信信的钱”。', 'Cái lọ này trống không, bên trên viết “Tiền của Tín Tín”.'], ['xin', '别……别看那个！', 'Đừng… đừng nhìn cái đó!', 'shock']] },
      jiubao: { art: 'baozhi', t: [['', '这儿有很多旧报纸，跟包礼物的报纸一样。', 'Ở đây có nhiều báo cũ, giống hệt báo gói quà.'], ['xin', '报……报纸都是一样的！', 'Báo… báo nào chẳng giống nhau!', 'worry']] }
    }
  },
  dunno: { xiong: [['我不知道。我昨天睡着了……', 'Tôi không biết. Hôm qua tôi ngủ quên mất…'], ['你先吃个包子，慢慢想。', 'Bạn ăn cái bánh bao đã, rồi từ từ nghĩ.']], lu: [['这个我不能说！', 'Cái này cô không nói được!'], ['你问问别人吧。', 'Cháu hỏi người khác đi.']], xin: [['我不知道！', 'Tớ không biết!'], ['你……你问别人吧！', 'Cậu… cậu hỏi người khác đi!']] },
  hint: [
    ['xiong报纸', ['xin', '嗯……你可以问问熊经理，那些报纸是哪儿来的。', 'Ừm… cậu có thể hỏi quản lý Hùng, chỗ báo đó từ đâu ra.', 'worry']],
    ['xiong除了', ['ni', '是不是每个人都有礼物呢？我去问问熊经理：除了谁？', 'Có phải ai cũng có quà không nhỉ? Mình đi hỏi quản lý Hùng xem: trừ ai ra?']],
    ['hotelyumao', ['ni', '宾馆的电梯里好像有东西，我要看一看。', 'Trong thang máy khách sạn hình như có gì đó, mình phải nhìn thử.']],
    ['postkong', ['ni', '信信今天很奇怪。我回邮局看一看吧。', 'Hôm nay Tín Tín lạ lắm. Mình về bưu cục nhìn thử xem.']],
    ['lu瓶子', ['ni', '那个客人怎么给钱的？我去礼物店问问瓶子的事。', 'Vị khách đó trả tiền kiểu gì nhỉ? Mình tới tiệm quà hỏi chuyện cái lọ.']],
    ['xin经过', ['ni', '我想在邮局问问信信，昨天晚上经过宾馆了没有。', 'Mình muốn hỏi Tín Tín ở bưu cục xem tối qua có đi ngang khách sạn không.']]
  ],
  goTo: ['ni', '信信，我们回邮局吧，我想跟你说说话。', 'Tín Tín, mình về bưu cục đi, tớ muốn nói chuyện với cậu.'],
  think: {
    start: [['xin', '你……你想到了吗？', 'Cậu… cậu nghĩ ra rồi à?', 'worry'], ['ni', '信信，我们一起想一想吧。', 'Tín Tín, mình cùng nghĩ thử nhé.']],
    a: ['信信说：“我昨天晚上没{经过}宾馆。”', 'Tín Tín nói: “Tối qua tớ không đi ngang khách sạn.”'],
    pick: { q: '真……真的没有！哪两个东西能告诉你？', vi: 'Thật… thật là không có mà! Hai thứ nào cho cậu biết chứ?', ok: ['电梯', '报纸'] },
    b: [['{电梯}里的蓝羽毛，跟信信的一样。', 'Chiếc lông xanh trong thang máy giống hệt lông của Tín Tín.'], ['包礼物的旧{报纸}，只有邮局才有。', 'Báo cũ gói quà thì chỉ bưu cục mới có.']],
    end: [['ni', '送礼物的人，就是你，信信！', 'Người tặng quà chính là cậu, Tín Tín!'], ['xin', '啊……你真的很会找……', 'A… cậu giỏi tìm thật đấy…', 'shock']]
  },
  truth: [
    ['ni', '你用一年的钱给大家买了礼物，为什么不说呢？', 'Cậu dùng tiền dành cả năm mua quà cho mọi người, sao lại không nói?'],
    ['xin', '我每天送信，大家都对我很好。', 'Ngày nào tớ cũng đi đưa thư, ai cũng tốt với tớ.', 'happy'],
    ['xin', '老高的手很冷，点点的铅笔太短了……我都记得。', 'Tay Lão Cao lạnh lắm, bút chì của Điểm Điểm ngắn quá rồi… tớ nhớ hết.', 'idle'],
    ['xin', '可是我怕大家说：“信信，你别花钱！”', 'Nhưng tớ sợ mọi người bảo: “Tín Tín, đừng tiêu tiền!”', 'worry'],
    ['ni', '你自己为什么没有礼物？', 'Sao cậu lại không có quà cho mình?'],
    ['xin', '瓶子空了……没关系，我习惯了。', 'Lọ hết tiền rồi… không sao, tớ quen rồi.', 'sad'],
    ['xin', '我送过很多很多信，可是从来没收到过一封。', 'Tớ đã đưa rất rất nhiều thư, nhưng chưa từng nhận được một lá nào.', 'sad'],
    ['ni', '……信信，谢谢你。', '…Tín Tín, cảm ơn cậu.'],
    ['xin', '你告诉熊经理吧，他一直在找。我……我不好意思说。', 'Cậu nói với quản lý Hùng đi, anh ấy tìm mãi. Tớ… tớ ngại nói lắm.', 'worry']
  ],
  q2: { q: '信信为什么不说礼物是自己送的？', vi: 'Vì sao Tín Tín không nói quà là do mình tặng?', a: ['怕大家不让他花钱。', '他忘记写名字了。', '他不喜欢熊经理。'] },
  write: [['xin', '我有点儿累了，先睡一会儿……', 'Tớ hơi mệt, ngủ một lát đã…', 'blink'], ['ni', '你睡吧，这封信我自己写。我有一个好办法！', 'Cậu ngủ đi, lá thư này để tớ tự viết. Tớ có một cách hay!']],
  reply: { who: 'xiong', to: '熊经理：', from: '邮局', s: [['送礼物的人是信信，您别告诉别人是我说的。', 'Người tặng quà là Tín Tín, anh đừng kể với ai là em nói nhé.'], ['信信每天{经过}大家的门口，知道大家{需要}什么。', 'Ngày nào Tín Tín cũng đi ngang cửa nhà mọi người, biết mọi người cần gì.'], ['买礼物的钱，是一块一块放进{瓶子}里的。', 'Tiền mua quà là bỏ từng đồng một vào lọ mà có.'], ['信信很{关心}我们，可是从来没{收到}过信。', 'Tín Tín rất quan tâm chúng ta, nhưng chưa từng nhận được thư.'], ['{新年}那天，请大家都给信信写一封信，好吗？', 'Hôm năm mới, mong mọi người đều viết cho Tín Tín một lá thư, được không ạ?']] },
  night: [['ni', '信写好了。信信已经睡着了，还在笑呢。', 'Viết xong thư rồi. Tín Tín đã ngủ, còn đang cười nữa.'], ['ni', '晚安，信信。明年见！', 'Ngủ ngon nhé, Tín Tín. Hẹn sang năm!']],
  recall: { hi: [['xin', '新年快乐！昨天的事，你都记得吗？', 'Chúc mừng năm mới! Chuyện hôm qua cậu còn nhớ hết không?', 'happy']], s: [['熊{经理}有一个新杯子了。', 'Quản lý Hùng có cốc mới rồi.'], ['{除了}信信，每个{客人}都有礼物。', 'Ngoài Tín Tín ra, vị khách nào cũng có quà.'], ['晚上十点，信信坐了{电梯}。', 'Mười giờ tối, Tín Tín đã đi thang máy.'], ['旧{报纸}包着漂亮的礼物。', 'Báo cũ gói những món quà xinh đẹp.'], ['信信{愿意}用一年的钱给大家买礼物。', 'Tín Tín sẵn lòng dùng tiền cả năm mua quà cho mọi người.']], end: [['ni', '信信，今天先不送信。你跟我去宾馆！', 'Tín Tín, hôm nay khoan đưa thư đã. Cậu đi với tớ tới khách sạn!'], ['xin', '啊？为什么？', 'Hả? Sao thế?', 'shock']] },
  party: { bg: 'hall', min: -90, cast: [['xiong', -1], ['lu', 1], ['xin', 0]], crowd: ['yuan', 'dian', 'mian', 'hei', 'nai', 'gao', 'qing', 'song', 'bai'], s: [
    ['xiong', '信信来了！大家准备好了吗？', 'Tín Tín tới rồi! Mọi người sẵn sàng chưa?', 'happy'],
    ['xin', '怎么了？有信要送吗？', 'Sao thế? Có thư cần đưa ạ?', 'shock'],
    ['lu', '有，十五封！可是不用送，都是给你的。', 'Có, mười lăm lá! Nhưng không cần đưa đâu, đều là gửi cho cháu.', 'happy', 'xinfeng'],
    ['xin', '给……给我的？我也能收到信？', 'Gửi… gửi cho tớ? Tớ cũng nhận được thư ư?', 'worry'],
    ['xiong', '你每天关心我们，我们也关心你啊！', 'Ngày nào em cũng quan tâm bọn anh, bọn anh cũng quan tâm em chứ!', 'happy'],
    ['ni', '最上面的那封是我写的。', 'Lá trên cùng là tớ viết đấy.'],
    ['xin', '我不知道说什么好……我可以慢慢看吗？', 'Tớ không biết nói gì nữa… Tớ từ từ đọc được không?', 'sad'],
    ['lu', '慢慢看，不着急。以后每年都有！', 'Cứ từ từ đọc, không vội. Sau này năm nào cũng có!', 'happy'],
    ['xin', '谢谢大家！新年快乐！', 'Cảm ơn mọi người! Chúc mừng năm mới!', 'happy']
  ] },
  mails: [
    { who: 'xiong', d: 1, s: [['{新年}的包子，{客人}们都吃完了！', 'Bánh bao năm mới, khách ăn hết sạch rồi!'], ['我每天都用那个新杯子，谢谢你们{关心}我。', 'Ngày nào tôi cũng dùng cái cốc mới, cảm ơn các bạn đã quan tâm tôi.'], ['现在信信一来，{电梯}就开着等他。', 'Giờ Tín Tín vừa tới là thang máy đã mở sẵn chờ rồi.'], ['我这个{经理}也不再睡着了！', 'Quản lý như tôi cũng không ngủ quên nữa!']] },
    { who: 'lu', d: 3, s: [['信信每天{经过}这儿，都进来喝一杯茶。', 'Ngày nào Tín Tín đi ngang đây cũng vào uống một tách trà.'], ['我送给他一个新{瓶子}，大家都往里面放钱。', 'Cô tặng Tín Tín một cái lọ mới, ai cũng bỏ tiền vào đó.'], ['{除了}钱，里面还有很多小纸条。', 'Ngoài tiền ra, bên trong còn nhiều mẩu giấy nhỏ.'], ['你{需要}什么，也来告诉我吧！', 'Cháu cần gì cũng tới nói với cô nhé!']] },
    { who: 'xin', d: 7, s: [['这是我第一次写信，有点儿{害怕}写错。', 'Đây là lần đầu tớ viết thư, hơi sợ viết sai.'], ['我{收到}的信，每天晚上都看一封。', 'Thư tớ nhận được, tối nào tớ cũng đọc một lá.'], ['我不再用{报纸}包{礼物}了，鹿阿姨给了我漂亮的纸。', 'Tớ không gói quà bằng báo nữa, cô Lộc cho tớ giấy đẹp rồi.'], ['新的一年，你{愿意}跟我一起送信吗？', 'Năm mới, cậu có sẵn lòng cùng tớ đi đưa thư không?']] }
  ]
};
