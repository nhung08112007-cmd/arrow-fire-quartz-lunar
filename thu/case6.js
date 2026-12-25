'use strict';
/* ===== Vụ 6: Lời giải trên bảng đen (HSK 3) ===== cách viết xem case1.js */
Object.assign(WORD, {
  数学: { py: 'shù xué', vi: 'môn toán', art: 'shuxue' }, 黑板: { py: 'hēi bǎn', vi: 'bảng đen', art: 'heiban' }, 难: { py: 'nán', vi: 'khó', art: 'nan' }, 年级: { py: 'nián jí', vi: 'khối lớp, lớp mấy', art: 'nianji' },
  聪明: { py: 'cōng ming', vi: 'thông minh', art: 'congming' }, 复习: { py: 'fù xí', vi: 'ôn tập', art: 'fuxi' }, 回答: { py: 'huí dá', vi: 'trả lời', art: 'huida' }, 作业: { py: 'zuò yè', vi: 'bài tập về nhà', art: 'zuoye' },
  笔记本: { py: 'bǐ jì běn', vi: 'quyển sổ, vở ghi', art: 'bijiben' }, 认真: { py: 'rèn zhēn', vi: 'chăm chú, nghiêm túc', art: 'renzhen' }, 成绩: { py: 'chéng jì', vi: 'điểm số, thành tích', art: 'chengji' }, 提高: { py: 'tí gāo', vi: 'nâng cao, tiến bộ', art: 'tigao' }
});
Object.assign(NAME, { song: ['宋老师', 'Cô Tống'], dian: ['点点', 'Điểm Điểm'] });

CASES[6] = {
  title: '黑板上的答案', vi: 'Lời giải trên bảng đen', day: 35, wd: 4, min: 215,
  words: ['数学', '黑板', '难', '年级', '聪明', '复习', '回答', '作业', '笔记本', '认真', '成绩', '提高'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], school: ['教室', 'Lớp học', 'song', 'class'], flower: ['花店', 'Tiệm hoa', 'qing', 'flower2'], gate: ['学校门口', 'Cổng trường', 'dian'] },
  first: 'school', unlock: 'song黑板', unlockVi: 'Mở thêm hai nơi: tiệm hoa và cổng trường', culprit: 'gate', need: { f: ['dian数学', 'qing黑板', 'schoolzuoye', 'schoolbijiben', 'gatebao'], w: ['作业', '笔记本'] },
  intro: [
    ['xin', '你看，外面下雪了！真漂亮！', 'Cậu xem, ngoài kia có tuyết rồi! Đẹp quá!', 'happy'],
    ['xin', '学校的宋老师来信了。我们看看吧！', 'Cô Tống ở trường gửi thư tới. Mình xem nhé!', 'idle']
  ],
  letterFrom: 'song',
  letter: [
    ['song', '你好！我姓宋，是学校的数学老师。', 'Chào bạn! Tôi họ Tống, là giáo viên toán ở trường.'],
    ['song', '每天下午，我都在黑板上写一道很难的题。', 'Chiều nào tôi cũng viết một bài toán rất khó lên bảng đen.'],
    ['song', '第二天早上，黑板上总是有答案。', 'Sáng hôm sau, trên bảng lúc nào cũng có sẵn lời giải.'],
    ['song', '我问了三年级的学生，没有人说话。', 'Tôi hỏi học sinh lớp ba, chẳng ai lên tiếng.'],
    ['song', '请你帮我找到这个聪明的学生，好吗？', 'Bạn giúp tôi tìm ra em học sinh thông minh này nhé?']
  ],
  q1: { q: '宋老师想找谁？', vi: 'Cô Tống muốn tìm ai?', a: ['在黑板上写答案的学生。', '不喜欢数学的学生。', '新来的数学老师。'] },
  go: [['xin', '这么难的题，是谁做的？我们去学校！', 'Bài khó thế này, ai giải nhỉ? Mình tới trường thôi!', 'shock']],

  school: {
    hi: [['song', '欢迎你们！请小声一点儿，还有学生在复习。', 'Chào mừng các bạn! Xin nói nhỏ thôi, vẫn còn học sinh đang ôn bài.', 'happy'], ['song', '你们看，今天早上又有答案了，都对！', 'Các bạn xem, sáng nay lại có lời giải, đúng hết!', 'shock']],
    again: ['song', '你们有什么问题吗？', 'Các bạn có câu hỏi gì không?', 'idle'],
    ask: {
      黑板: ['黑板上的字是谁写的？', 'Chữ trên bảng là ai viết ạ?', [['song', '不知道。字很小，都写在黑板下面。这个学生一定不高。', 'Tôi không biết. Chữ rất nhỏ, đều viết ở phần dưới bảng. Em này chắc chắn không cao.', 'idle'], ['song', '学生们都在学校门口玩儿雪。旁边的花店很晚才关门，你们都去问问吧。', 'Học sinh đang chơi tuyết ngoài cổng trường. Tiệm hoa bên cạnh đóng cửa muộn, các bạn tới cả hai chỗ hỏi thử nhé.', 'happy']]],
      数学: ['学生们喜欢数学吗？', 'Học sinh có thích toán không ạ?', [['song', '有的喜欢，有的一听见“数学”就跑！', 'Có em thích, có em vừa nghe chữ “toán” là chạy!', 'worry']]],
      难: ['这些题很难吗？', 'Mấy bài này khó lắm ạ?', [['song', '非常难！昨天那道题，我自己也想了很久。', 'Khó cực kỳ! Bài hôm qua, chính tôi cũng nghĩ mãi mới ra.', 'shock']]],
      年级: ['您教几年级？', 'Cô dạy lớp mấy ạ?', [['song', '三年级，一共二十个学生。', 'Lớp ba, tổng cộng hai mươi em.', 'idle']]],
      聪明: ['谁是班里最聪明的学生？', 'Ai là học sinh thông minh nhất lớp ạ?', [['song', '每个学生都很聪明，可是有的学生不爱说话。', 'Em nào cũng thông minh, nhưng có em không thích nói.', 'happy']]],
      复习: ['他们在复习什么？', 'Các em ấy đang ôn gì thế ạ?', [['song', '明天有数学考试，所以大家都在复习。', 'Mai có bài kiểm tra toán, nên ai cũng đang ôn.', 'idle']]],
      回答: ['您问学生们了吗？', 'Cô hỏi học sinh chưa ạ?', [['song', '问了。大家都看着我，没有人回答。', 'Hỏi rồi. Cả lớp cứ nhìn tôi, không ai trả lời.', 'sad']]],
      作业: ['谁的作业写得最好？', 'Bài tập của ai làm tốt nhất ạ?', [['song', '这一本最好，可是上面没有名字！', 'Quyển này tốt nhất, nhưng trên đó không ghi tên!', 'worry', 'zuoye']]],
      笔记本: ['这个笔记本是谁的？', 'Quyển sổ này của ai ạ?', [['song', '不知道。今天早上，我在黑板下面发现的。', 'Tôi không biết. Sáng nay tôi thấy nó ở dưới bảng.', 'idle', 'bijiben']]],
      认真: ['哪个学生最认真？', 'Học sinh nào chăm chú nhất ạ?', [['song', '点点。她每天第一个到，可是从来不说话。', 'Điểm Điểm. Ngày nào em ấy cũng tới đầu tiên, nhưng chẳng bao giờ nói gì.', 'idle']]],
      成绩: ['点点的成绩好吗？', 'Điểm của Điểm Điểm có tốt không ạ?', [['song', '不太好。考试的时候，她常常只写一半。', 'Không tốt lắm. Lúc kiểm tra em ấy hay chỉ làm một nửa.', 'sad']]],
      提高: ['怎么做才能提高成绩？', 'Làm sao để nâng điểm lên ạ?', [['song', '多练习，多问。不懂没关系，不问才有关系。', 'Luyện nhiều, hỏi nhiều. Không hiểu thì không sao, không hỏi mới đáng lo.', 'happy']]]
    },
    look: {
      heiban: { art: 'heiban', t: [['', '黑板上写着一道很难的数学题，还有答案。', 'Trên bảng viết một bài toán rất khó, kèm cả lời giải.'], ['xin', '答案的字真小！', 'Chữ phần lời giải nhỏ thật!', 'shock']] },
      zuoye: { art: 'zuoye', t: [['', '有一本作业没有名字。字很小，很漂亮。', 'Có một quyển bài tập không ghi tên. Chữ rất nhỏ, rất đẹp.'], ['xin', '跟黑板上的字一样！', 'Giống hệt chữ trên bảng!', 'shock']] },
      bijiben: { art: 'bijiben', t: [['', '黑板下面有一个笔记本，上面画着一朵小红花。', 'Dưới bảng có một quyển sổ, trên bìa vẽ một bông hoa đỏ nhỏ.'], ['xin', '里面都是数学题，写得真认真！', 'Bên trong toàn bài toán, viết chăm chú thật!', 'happy']] }
    }
  },
  flower: {
    hi: [['qing', '快进来！外面太冷了，我的花都不想出门。', 'Vào đi, vào đi! Ngoài kia lạnh quá, hoa của tôi chẳng muốn ra ngoài.', 'happy']],
    again: ['qing', '你想买一朵花吗？', 'Bạn muốn mua một bông hoa không?', 'happy'],
    ask: {
      黑板: ['晚上有人去教室写黑板，你看见了吗？', 'Buổi tối có người vào lớp viết lên bảng, bạn có thấy không?', [['qing', '看见了！昨天很晚了，教室的灯还开着。', 'Thấy! Hôm qua muộn lắm rồi mà đèn lớp học vẫn sáng.', 'shock'], ['qing', '后来，一个小小的学生跑出来了。她天天来我这儿。', 'Sau đó, một em học sinh bé xíu chạy ra. Ngày nào em ấy cũng ghé chỗ tôi.', 'idle']]],
      数学: ['你的数学好吗？', 'Bạn có giỏi toán không?', [['qing', '卖花的时候还可以。三朵加两朵……是五朵！', 'Lúc bán hoa thì cũng được. Ba bông cộng hai bông… là năm bông!', 'happy']]],
      难: ['唱歌难不难？', 'Hát có khó không?', [['qing', '唱歌不难。给大家唱，才难！', 'Hát không khó. Hát cho mọi người nghe mới khó!', 'worry']]],
      年级: ['那个学生几年级？', 'Em học sinh đó lớp mấy?', [['qing', '她说三年级，可是她太小了，我不相信！', 'Em ấy bảo lớp ba, nhưng em ấy bé quá, tôi không tin!', 'shock']]],
      聪明: ['她聪明吗？', 'Em ấy có thông minh không?', [['qing', '很聪明！她买花，我还没说，她就知道多少钱了。', 'Thông minh lắm! Em ấy mua hoa, tôi chưa nói mà em ấy đã biết hết bao nhiêu tiền.', 'happy']]],
      复习: ['她在哪儿复习？', 'Em ấy ôn bài ở đâu?', [['qing', '就在这儿。她说家里有十个弟弟，太热闹了。', 'Ngay ở đây. Em ấy bảo nhà có mười đứa em trai, ồn ào quá.', 'happy']]],
      回答: ['你问问题，她回答吗？', 'Bạn hỏi thì em ấy có trả lời không?', [['qing', '回答，可是声音特别小。我要站在她旁边才能听见。', 'Có, nhưng giọng nhỏ lắm. Tôi phải đứng ngay cạnh mới nghe được.', 'worry']]],
      作业: ['她在这儿写作业吗？', 'Em ấy làm bài tập ở đây à?', [['qing', '对，她十分钟就写完了，还常常忘记写名字。', 'Ừ, mười phút là em ấy làm xong, còn hay quên ghi tên nữa.', 'idle', 'zuoye']]],
      笔记本: ['笔记本上的小花是谁画的？', 'Bông hoa nhỏ trên quyển sổ là ai vẽ?', [['qing', '是我教她画的！她在书包上也画了一朵。', 'Là tôi dạy em ấy vẽ đấy! Trên cặp em ấy cũng vẽ một bông.', 'happy', 'bijiben']]],
      认真: ['她学习认真吗？', 'Em ấy học có chăm chú không?', [['qing', '很认真。下雪了，她还是每天都来。', 'Chăm lắm. Tuyết rơi mà ngày nào em ấy cũng tới.', 'happy']]],
      成绩: ['她的成绩怎么样？', 'Điểm của em ấy thế nào?', [['qing', '她说不好。真奇怪，她什么题都会啊！', 'Em ấy bảo không tốt. Lạ thật, bài nào em ấy cũng biết làm mà!', 'worry']]],
      提高: ['你唱歌提高得真快！', 'Bạn hát tiến bộ nhanh thật!', [['qing', '谢谢！因为我现在不害怕了。', 'Cảm ơn! Vì giờ tôi hết sợ rồi.', 'happy']]]
    },
    look: {
      zhi: { art: 'shuxue', t: [['', '桌子上有一张纸，上面都是数学题。', 'Trên bàn có một tờ giấy, trên đó toàn bài toán.'], ['xin', '花店里怎么会有数学题？', 'Sao trong tiệm hoa lại có bài toán nhỉ?', 'worry']] },
      hua: { art: 'xiaohua', t: [['', '外面很冷，花店里的花还开着。', 'Ngoài trời rất lạnh, hoa trong tiệm vẫn nở.'], ['qing', '它们也很认真！', 'Chúng nó cũng chăm lắm!', 'happy']] }
    }
  },
  gate: {
    hi: [['dian', '你……你们好……', 'Chào… chào các bạn…', 'worry'], ['xin', '你的声音真小！你在玩儿雪吗？', 'Giọng em nhỏ thật! Em đang chơi tuyết à?', 'happy'], ['dian', '我在找东西……没……没什么。', 'Em đang tìm đồ… không… không có gì ạ.', 'worry']],
    again: ['dian', '你……你们还在啊？', 'Các… các bạn vẫn ở đây ạ?', 'worry'],
    ask: {
      数学: ['你喜欢数学吗？', 'Em có thích toán không?', [['dian', '喜欢！……不，数学太难了，我不会。', 'Thích ạ! …Không, toán khó quá, em không biết làm.', 'shock']]],
      黑板: ['黑板上的答案是你写的吗？', 'Lời giải trên bảng là em viết à?', [['dian', '不……不是我！我很矮，写不到上面。', 'Không… không phải em! Em lùn lắm, không viết tới trên cao được.', 'shock'], ['xin', '我们还没说答案写在哪儿呢……', 'Bọn tớ đã nói lời giải viết ở đâu đâu…', 'worry']]],
      难: ['昨天那道题难不难？', 'Bài hôm qua có khó không?', [['dian', '不难，先加五，然后……啊！我不知道！', 'Không khó ạ, cộng năm trước, rồi sau đó… á! Em không biết!', 'shock']]],
      年级: ['你几年级了？', 'Em học lớp mấy rồi?', [['dian', '三年级。我是班里最小的。', 'Lớp ba ạ. Em bé nhất lớp.', 'idle']]],
      聪明: ['宋老师说，写答案的学生很聪明。', 'Cô Tống bảo em học sinh viết lời giải rất thông minh.', [['dian', '真的吗？！……我是说，他一定很高兴。', 'Thật ạ?! …Ý em là chắc bạn ấy vui lắm.', 'happy']]],
      复习: ['明天考试，你复习了吗？', 'Mai kiểm tra rồi, em ôn bài chưa?', [['dian', '复习了三次。可是一看见考试，我就害怕。', 'Em ôn ba lần rồi. Nhưng cứ thấy kiểm tra là em sợ.', 'sad']]],
      回答: ['上课的时候，你回答问题吗？', 'Trong giờ học em có trả lời câu hỏi không?', [['dian', '不回答。有一次我说错了，大家都笑了。', 'Không ạ. Có một lần em nói sai, cả lớp cười.', 'sad']]],
      作业: ['你的作业上写名字了吗？', 'Bài tập của em có ghi tên không?', [['dian', '写了！……好像没写。我不记得了。', 'Có ạ! …Hình như không. Em không nhớ nữa.', 'worry']]],
      笔记本: ['你在找笔记本吗？', 'Em đang tìm quyển sổ à?', [['dian', '对！你们看见了？……不对，我没有笔记本！', 'Vâng! Các bạn thấy rồi ạ? …Không phải, em không có sổ!', 'shock']]],
      认真: ['青青说你学习很认真。', 'Thanh Thanh bảo em học rất chăm.', [['dian', '我不会说话，只会认真写。', 'Em không biết nói, chỉ biết chăm chỉ viết thôi.', 'sad']]],
      成绩: ['你的考试成绩怎么样？', 'Điểm kiểm tra của em thế nào?', [['dian', '不好……写到一半，我的手就不听话了。', 'Không tốt ạ… viết tới một nửa là tay em không nghe lời nữa.', 'sad']]],
      提高: ['你想提高成绩吗？', 'Em có muốn nâng điểm lên không?', [['dian', '想。可是我更想让大家别笑我。', 'Có ạ. Nhưng em mong mọi người đừng cười em hơn.', 'sad']]]
    },
    look: {
      jiao: { art: 'jiaoyin', t: [['', '雪上有很多小小的脚印，一直到教室门口。', 'Trên tuyết có nhiều dấu chân bé xíu, kéo dài tới tận cửa lớp.'], ['xin', '真小！跟我的脚一样小！', 'Bé thật! Bé bằng chân tớ luôn!', 'shock']] },
      bao: { art: 'shubao', t: [['', '这个书包上也画着一朵小红花。', 'Trên chiếc cặp này cũng vẽ một bông hoa đỏ nhỏ.'], ['xin', '跟笔记本上的花一样！', 'Giống bông hoa trên quyển sổ!', 'shock']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { song: [['这个问题很好，可是我也不知道。', 'Câu hỏi hay đấy, nhưng tôi cũng không biết.'], ['你先想一想，明天告诉我。', 'Bạn cứ nghĩ đi, mai nói cho tôi biết.']], qing: [['这个我不知道。', 'Cái này tôi không biết.'], ['你问问我的花吧！', 'Bạn hỏi hoa của tôi thử xem!']], dian: [['……', '…'], ['我……我不知道……', 'Em… em không biết…']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['song黑板', ['xin', '你问问宋老师，黑板上的字是谁写的。', 'Cậu hỏi cô Tống xem chữ trên bảng là ai viết.', 'idle']],
    ['schoolzuoye', ['xin', '在教室里看一看吧，桌子上有一本作业。', 'Nhìn quanh lớp học đi, trên bàn có một quyển bài tập.', 'idle']],
    ['schoolbijiben', ['xin', '教室的黑板下面好像有什么东西。', 'Dưới bảng trong lớp hình như có thứ gì đó.', 'idle']],
    ['qing黑板', ['xin', '花店在学校旁边。你问问青青，晚上看见谁了。', 'Tiệm hoa ở cạnh trường. Cậu hỏi Thanh Thanh xem buổi tối thấy ai.', 'idle']],
    ['dian数学', ['xin', '你问问点点，她喜欢数学吗？', 'Cậu hỏi Điểm Điểm xem em ấy có thích toán không.', 'idle']],
    ['gatebao', ['xin', '在学校门口看一看吧，那儿有一个书包。', 'Nhìn quanh cổng trường đi, ở đó có một cái cặp.', 'idle']]
  ],
  goTo: ['xin', '我们去学校门口找点点吧！', 'Mình ra cổng trường tìm Điểm Điểm đi!', 'happy'],
  think: {
    start: [['xin', '我们想一想。点点说了什么？', 'Mình nghĩ thử nào. Điểm Điểm đã nói gì?', 'idle']],
    a: ['点点说：“数学太{难}了，我不会。”', 'Điểm Điểm nói: “Toán khó quá, em không biết làm.”'],
    pick: { q: '真的吗？教室里哪两个东西能告诉我们？', vi: 'Thật không? Hai thứ nào trong lớp học cho mình biết?', ok: ['作业', '笔记本'] },
    b: [['{作业}上的字，跟答案的字一样小。', 'Chữ trong bài tập nhỏ y như chữ lời giải.'], ['{笔记本}上的小花，点点的书包上也有。', 'Bông hoa nhỏ trên quyển sổ, trên cặp Điểm Điểm cũng có.']],
    end: [['xin', '晚上来写答案的学生，就是点点！', 'Em học sinh buổi tối tới viết lời giải chính là Điểm Điểm!', 'shock']]
  },
  truth: [
    ['ni', '点点，黑板上的答案是你写的吧？', 'Điểm Điểm, lời giải trên bảng là em viết đúng không?'],
    ['dian', '……我写错了吗？', '…Em viết sai ạ?', 'worry'],
    ['xin', '没有错，都对！宋老师说你非常聪明！', 'Không sai, đúng hết! Cô Tống bảo em cực kỳ thông minh!', 'happy'],
    ['dian', '我很害怕回答问题。我怕说错了，大家笑我。', 'Em rất sợ trả lời câu hỏi. Em sợ nói sai, mọi người cười em.', 'sad'],
    ['dian', '所以我等大家都回家了，再来写。黑板不会笑我。', 'Nên em đợi mọi người về hết rồi mới tới viết. Bảng đen không cười em.', 'sad'],
    ['ni', '说错没关系。你不说，大家就不知道你会。', 'Nói sai cũng không sao. Em không nói thì mọi người không biết là em làm được.'],
    ['xin', '青青以前也害怕。现在她唱得多好啊！', 'Thanh Thanh trước đây cũng sợ. Giờ cô ấy hát hay biết mấy!', 'happy'],
    ['dian', '那……明天我试一试。可是我的声音很小……', 'Vậy… mai em thử xem. Nhưng giọng em nhỏ lắm…', 'worry'],
    ['xin', '没关系，我们都会认真听！', 'Không sao, bọn tớ sẽ chăm chú nghe!', 'happy']
  ],
  q2: { q: '点点为什么晚上才来写答案？', vi: 'Vì sao Điểm Điểm đợi tới tối mới tới viết lời giải?', a: ['她怕说错了，大家笑她。', '她白天要卖花，很忙。', '她不想让弟弟知道。'] },
  write: [['xin', '宋老师还不知道呢。我们给她写信吧！', 'Cô Tống vẫn chưa biết đâu. Mình viết thư cho cô ấy đi!', 'idle']],
  reply: { who: 'song', to: '宋老师：', from: '邮局', s: [['写答案的{聪明}学生是点点。', 'Em học sinh thông minh viết lời giải là Điểm Điểm.'], ['{作业}和{笔记本}都是她的。', 'Bài tập và quyển sổ đều là của em ấy.'], ['她很{认真}，可是很害怕{回答}问题。', 'Em ấy rất chăm, nhưng rất sợ trả lời câu hỏi.'], ['有一次她说错了，大家都笑了。', 'Có một lần em ấy nói sai, cả lớp cười.'], ['明天请在{黑板}上写一道题，她想试一试！', 'Mai cô viết một bài lên bảng nhé, em ấy muốn thử!']] },
  night: [['xin', '雪还在下。明天点点一定没问题！晚安！', 'Tuyết vẫn đang rơi. Mai Điểm Điểm chắc chắn làm được! Ngủ ngon nhé!', 'happy']],
  recall: { hi: [['xin', '早上好！雪停了。昨天的事，你还记得吗？', 'Chào buổi sáng! Tuyết ngừng rồi. Chuyện hôm qua cậu còn nhớ không?', 'happy']], s: [['点点是三{年级}最小的学生。', 'Điểm Điểm là học sinh bé nhất lớp ba.'], ['她喜欢{数学}，可是害怕考试。', 'Em ấy thích toán, nhưng sợ kiểm tra.'], ['所以她的{成绩}不太好。', 'Nên điểm của em ấy không tốt lắm.'], ['她每天都认真{复习}，一定能{提高}！', 'Ngày nào em ấy cũng chăm chỉ ôn bài, nhất định sẽ tiến bộ!']], end: [['xin', '要上课了！走，我们去听点点回答问题！', 'Sắp vào học rồi! Đi, mình tới nghe Điểm Điểm trả lời thôi!', 'happy']] },
  party: { bg: 'class2', min: -150, cast: [['song', -1], ['qing', 1], ['dian', 0]], s: [
    ['song', '今天的题特别难。谁想回答？', 'Bài hôm nay khó đặc biệt. Ai muốn trả lời nào?', 'idle'],
    ['dian', '我……我想试一试。', 'Em… em muốn thử ạ.', 'worry'],
    ['qing', '慢慢说，我们都在听！', 'Cứ từ từ nói, mọi người đang nghe đây!', 'happy'],
    ['dian', '先加五，然后……答案是一百！', 'Cộng năm trước, rồi sau đó… đáp án là một trăm ạ!', 'shock', 'heiban'],
    ['song', '对了！一点儿也没错！', 'Đúng rồi! Không sai chút nào!', 'happy'],
    ['dian', '你们……没有笑我？', 'Mọi người… không cười em ạ?', 'worry'],
    ['qing', '没有！大家都想问你，能不能教教我们？', 'Không! Mọi người đều muốn hỏi, em dạy bọn mình được không?', 'happy'],
    ['dian', '能！我们一起复习吧！', 'Được ạ! Mình cùng ôn bài nhé!', 'happy']
  ] },
  mails: [
    { who: 'song', d: 1, s: [['昨天考试，大家的{成绩}都{提高}了！', 'Bài kiểm tra hôm qua, điểm của cả lớp đều lên!'], ['点点这次都写完了，她是最{聪明}的小老师。', 'Lần này Điểm Điểm làm hết bài, em ấy là cô giáo nhỏ thông minh nhất.'], ['她每天教同学写{作业}。', 'Ngày nào em ấy cũng chỉ các bạn làm bài tập.'], ['现在{黑板}上有很多人的字了！', 'Giờ trên bảng có chữ của rất nhiều người rồi!']] },
    { who: 'dian', d: 3, s: [['今天我{回答}了三个问题，说错了一个。', 'Hôm nay em trả lời ba câu, nói sai một câu.'], ['大家笑了，我也笑了。说话不太{难}！', 'Mọi người cười, em cũng cười. Nói chuyện không khó lắm!'], ['我又买了一个新{笔记本}。', 'Em lại mua một quyển sổ mới.'], ['我的弟弟们也想学{数学}，可是他们才一{年级}！', 'Mấy đứa em trai của em cũng muốn học toán, nhưng chúng mới lớp một!']] },
    { who: 'qing', d: 7, s: [['点点还是每天来花店{复习}。', 'Điểm Điểm vẫn ngày nào cũng tới tiệm hoa ôn bài.'], ['她的{声音}大了，也不{害怕}了。', 'Giọng em ấy to hơn rồi, cũng hết sợ rồi.'], ['我们{打算}一起{参加}唱歌{比赛}！', 'Bọn tôi định cùng tham gia cuộc thi hát!'], ['她{练习}得比我还{认真}！', 'Em ấy luyện tập còn chăm hơn cả tôi!']] }
  ]
};
