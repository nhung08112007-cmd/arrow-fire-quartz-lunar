'use strict';
/* ===== Vụ 19: Học sinh kém nhất lớp ===== cách viết xem case1.js.
   Theo HSK Standard Course 3, bài 9: đủ 13 từ mới, tất cả đều là thẻ của vụ này. 7 từ khai báo dưới đây; 最后, 放心, 担心, 比较, 参加, 影响 đã khai báo ở các vụ trước.
   Ngữ pháp của bài lồng trong lời thoại: A 跟 B 一样 (+ tính từ), 越 A 越 B.
   Mấu chốt suy luận: bài đúng / sai, đoán bừa cũng đúng khoảng một nửa; sai hết cả hai mươi câu thì phải biết đáp án. */
Object.assign(WORD, {
  中文: { py: 'zhōng wén', vi: 'tiếng Trung', art: 'zhongwen' }, 班: { py: 'bān', vi: 'lớp', art: 'banji' }, 一样: { py: 'yí yàng', vi: 'giống nhau, như nhau', art: 'yiyang' },
  一定: { py: 'yí dìng', vi: 'nhất định, chắc chắn', art: 'yiding' }, 了解: { py: 'liǎo jiě', vi: 'hiểu rõ, tìm hiểu', art: 'liaojie' }, 先: { py: 'xiān', vi: 'trước', art: 'xianhou' }, 中间: { py: 'zhōng jiān', vi: 'ở giữa', art: 'zhongjian' }
});
Object.assign(NAME, { hel: ['鹤老师', 'Cô Hạc'], qie: ['小企', 'Tiểu Xí'], luo: ['驼大叔', 'Chú Lạc Đà'] });

CASES[19] = {
  title: '她的汉语说得跟中国人一样好', vi: 'Học sinh kém nhất lớp (Bài 9)', day: 138, wd: 2, min: 290,
  words: ['中文', '班', '担心', '影响', '最后', '一定', '了解', '先', '中间', '参加', '比较', '一样', '放心'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], jiao: ['教室', 'Lớp học', 'hel', 'hanban'], lou: ['走廊', 'Hành lang', 'qie', 'zoulang'], che: ['公共汽车', 'Xe buýt', 'luo', 'gongjiao'] },
  first: 'jiao', unlock: 'hel班', unlockVi: 'Mở thêm hai nơi: hành lang và xe buýt', culprit: 'che', need: { f: ['hel班', 'jiaojuan', 'jiaotu', 'louben', 'chebiao'], w: ['中间', '一样'] },
  intro: [
    ['xin', '这封信上有很多红色的“×”！', 'Lá thư này có nhiều dấu × đỏ quá!', 'shock'],
    ['ni', '写信的人是老师。她写错了，自己改的。', 'Người viết là cô giáo. Cô viết sai rồi tự sửa.']
  ],
  letterFrom: 'hel',
  letter: [
    ['hel', '我是中文班的老师。我最近很担心。', 'Tôi là cô giáo lớp tiếng Trung. Dạo này tôi rất lo.'],
    ['hel', '班里有一个学生，越学越差。上个星期考试，二十个题，他全错了。', 'Trong lớp có một học sinh càng học càng kém. Tuần trước kiểm tra hai mươi câu, người đó sai hết.'],
    ['hel', '他总是最后一名，我怕影响别人。', 'Lúc nào cũng đứng cuối, tôi sợ ảnh hưởng tới người khác.'],
    ['hel', '可是昨天晚上，我听见走廊里有人打电话。', 'Nhưng tối qua, tôi nghe có người gọi điện ở hành lang.'],
    ['hel', '那个人的中文，说得跟中国人一样好！我出去一看，只有他。', 'Tiếng Trung của người đó hay y như người Trung Quốc! Tôi ra xem thì chỉ có mình học sinh ấy.'],
    ['hel', '是我教得不好，还是我的耳朵坏了？', 'Là tôi dạy dở, hay tai tôi hỏng rồi?'],
    ['hel', '请来帮帮我，不然我不放心。', 'Xin hãy tới giúp, không thì tôi không yên tâm.']
  ],
  q1: { q: '鹤老师觉得什么很奇怪？', vi: 'Cô Hạc thấy điều gì lạ?', a: ['考试全错的学生，打电话的时候说得很好。', '有人拿走了考试的题。', '学生们都不来上课了。'] },
  go: [['xin', '我也全错过！那次我把名字也写错了。', 'Tớ cũng từng sai hết! Lần đó tớ viết sai cả tên mình.', 'happy']],

  jiao: {
    hi: [['hel', '请坐。……不对，先走进来，再坐。', 'Mời ngồi. …Nhầm, mời vào trước rồi hãy ngồi.', 'worry'], ['xin', '老师也会说错？', 'Cô giáo mà cũng nói sai ạ?', 'shock'], ['hel', '一担心就说错。你们一定要帮我。', 'Cứ lo là cô nói sai. Các em nhất định phải giúp cô.', 'worry'], ['hel', '他就坐在教室中间，可是我一点儿也不了解他。', 'Chú ấy ngồi ngay giữa lớp, vậy mà cô chẳng hiểu gì về chú ấy.', 'sad']],
    again: ['hel', '想好了再问，不急。', 'Nghĩ kỹ rồi hỏi, không vội.', 'idle'],
    ask: {
      中文: ['您教中文多久了？', 'Cô dạy tiếng Trung bao lâu rồi ạ?', [['hel', '十二年。学生来的时候只会说“你好”，走的时候会跟我吵架了。', 'Mười hai năm. Lúc tới học sinh chỉ biết nói “xin chào”, lúc đi thì biết cãi nhau với cô rồi.', 'happy']]],
      班: ['这个班有几个学生？', 'Lớp này có mấy học sinh ạ?', [['hel', '十一个，都是从很远的地方来的。全错的那个是驼大叔，他说他从沙漠来。', 'Mười một người, đều từ nơi rất xa tới. Người sai hết là chú Lạc Đà, chú ấy bảo mình từ sa mạc tới.', 'idle'], ['hel', '下课以后，小企总在走廊，驼大叔去坐公共汽车。', 'Tan học thì Tiểu Xí hay ở hành lang, còn chú Lạc Đà ra xe buýt.', 'idle']]],
      担心: ['您最担心什么？', 'Cô lo nhất điều gì ạ?', [['hel', '我怕他不学了。可是他每次都来，还来得最早，给大家开灯。', 'Cô sợ chú ấy bỏ học. Nhưng buổi nào chú cũng tới, lại tới sớm nhất, bật đèn cho cả lớp.', 'worry']]],
      影响: ['他学得这么差，影响别的学生吗？', 'Chú ấy học kém vậy có ảnh hưởng tới người khác không ạ?', [['hel', '影响很大。他来了以后，大家越来越爱说话了。', 'Ảnh hưởng lớn lắm. Từ lúc chú ấy tới, cả lớp càng ngày càng thích nói.', 'idle'], ['ni', '……是变好了？', '…Là tốt lên ạ?'], ['hel', '对啊。你这么一问，我也觉得奇怪。', 'Ừ nhỉ. Em hỏi vậy cô cũng thấy lạ.', 'shock']]],
      最后: ['他考试总是最后一名吗？', 'Kiểm tra lúc nào chú ấy cũng đứng cuối ạ?', [['hel', '总是。以前最后一名是小企，现在她第九了。', 'Lúc nào cũng vậy. Trước đây đứng cuối là Tiểu Xí, giờ em ấy đứng thứ chín rồi.', 'idle']]],
      一定: ['打电话的人一定是他吗？', 'Người gọi điện chắc chắn là chú ấy ạ?', [['hel', '一定是。走廊里没有别人，只有他跟一个杯子。杯子不会说话。', 'Chắc chắn. Hành lang không có ai khác, chỉ có chú ấy với một cái cốc. Cốc thì đâu biết nói.', 'idle']]],
      了解: ['您了解他吗？', 'Cô có hiểu rõ chú ấy không ạ?', [['hel', '不太了解。我问他住在哪儿，他说：“我，是，水。”', 'Không rõ lắm. Cô hỏi chú ấy sống ở đâu, chú ấy bảo: “Tôi, là, nước.”', 'worry']]],
      先: ['上课的时候，谁先说？', 'Trong giờ học, ai nói trước ạ?', [['hel', '以前谁都不先说，教室里只有我一个人。现在驼大叔每次都先说，每次都错。', 'Trước đây chẳng ai chịu nói trước, trong lớp chỉ có mình cô nói. Giờ lần nào chú Lạc Đà cũng nói trước, lần nào cũng sai.', 'idle']]],
      中间: ['他坐在哪儿？', 'Chú ấy ngồi ở đâu ạ?', [['hel', '最中间。左边是小企，右边是小企的书包。', 'Chính giữa. Bên trái là Tiểu Xí, bên phải là cặp của Tiểu Xí.', 'idle'], ['hel', '第一天他就坐在那儿，一直没换过。', 'Ngay hôm đầu chú ấy đã ngồi đó, chưa đổi chỗ bao giờ.', 'idle']]],
      参加: ['学校最近有什么活动吗？', 'Dạo này trường có hoạt động gì không ạ?', [['hel', '今天晚上有中文比赛。小企要参加，这是她第一次。', 'Tối nay có cuộc thi tiếng Trung. Tiểu Xí sẽ tham gia, lần đầu tiên của em ấy.', 'happy']]],
      比较: ['他什么地方比较差？', 'Chú ấy kém hơn ở phần nào ạ?', [['hel', '都差。可是他错得很整齐：我今天教什么，他今天就错什么。', 'Phần nào cũng kém. Nhưng chú ấy sai rất ngăn nắp: hôm nay cô dạy gì, hôm nay chú ấy sai đúng cái đó.', 'worry']]],
      一样: ['他的错跟别人一样吗？', 'Lỗi của chú ấy có giống người khác không ạ?', [['hel', '跟小企上个星期的错一样。她改好了一个，他就错一个。', 'Giống lỗi của Tiểu Xí tuần trước. Em ấy sửa được lỗi nào thì chú ấy mắc đúng lỗi đó.', 'shock']]],
      放心: ['您放心，我们去问问他。', 'Cô yên tâm, bọn em đi hỏi chú ấy.', [['hel', '别说是我说的。……写信的时候我也写了自己的名字。', 'Đừng bảo là cô nói nhé. …Mà lúc viết thư cô ký tên mất rồi.', 'worry']]]
    },
    look: {
      juan: { art: 'lingfen', t: [['', '驼大叔的考试：二十个题，只写“对”或者“不对”。他全错了，零分。', 'Bài kiểm tra của chú Lạc Đà: hai mươi câu, chỉ cần ghi “đúng” hoặc “sai”. Chú ấy sai hết, không điểm.'], ['xin', '我什么都不会，也能对十个！', 'Tớ chẳng biết gì mà cũng đúng được mười câu đấy!', 'idle'], ['ni', '……你再说一次？', '…Cậu nói lại xem?']] },
      tu: { art: 'qiditu', t: [['', '墙上的世界地图。每个学生都放了一个小旗子，写着“我的家”。驼大叔的旗子在中国，被别的旗子挡住了一半。', 'Bản đồ thế giới trên tường. Mỗi học sinh cắm một lá cờ nhỏ ghi “nhà tôi”. Cờ của chú Lạc Đà ở Trung Quốc, bị cờ khác che mất một nửa.'], ['xin', '他一定是放错了！他什么都错！', 'Chắc chắn chú ấy cắm sai rồi! Chú ấy cái gì cũng sai mà!', 'happy']] }
    }
  },
  lou: {
    hi: [['qie', '大、大家好。我叫……我叫……', 'Chào, chào mọi người. Em tên là… em tên là…', 'worry'], ['xin', '她在跟谁说话？', 'Bạn ấy nói chuyện với ai thế?', 'idle'], ['qie', '跟墙。墙比较安静，不会笑我。', 'Với bức tường. Tường khá yên lặng, không cười em.', 'sad']],
    again: ['qie', '我再练习一次。大家好……', 'Em tập lại lần nữa. Chào mọi người…', 'worry'],
    ask: {
      中文: ['你的中文说得很好啊。', 'Tiếng Trung của em nói tốt mà.', [['qie', '真的吗？三个月以前，我说“我想问你”，别人听成了“我想吻你”。', 'Thật ạ? Ba tháng trước em nói “em muốn hỏi bạn” mà người ta nghe thành “em muốn hôn bạn”.', 'shock']]],
      班: ['你喜欢你们班吗？', 'Em có thích lớp mình không?', [['qie', '喜欢！可是我差一点儿就不来了。那天晚上，我在车上哭了。', 'Thích ạ! Nhưng suýt nữa em bỏ học. Tối hôm đó em khóc trên xe buýt.', 'sad'], ['ni', '车上有别人吗？', 'Trên xe có ai khác không?'], ['qie', '没有，只有司机。我没看他，我在看窗户。', 'Không ạ, chỉ có bác tài. Em không nhìn bác ấy, em nhìn cửa sổ.', 'idle']]],
      担心: ['你担心今天的比赛吗？', 'Em có lo về cuộc thi hôm nay không?', [['qie', '担心。我怕我一开口，大家都笑。', 'Lo ạ. Em sợ vừa mở miệng là mọi người cười.', 'worry']]],
      影响: ['驼大叔影响你学习吗？', 'Chú Lạc Đà có ảnh hưởng tới việc học của em không?', [['qie', '影响！他越错，我越想告诉他对的。我昨天教了他一个小时。', 'Có ạ! Chú ấy càng sai, em càng muốn chỉ cho chú ấy cái đúng. Hôm qua em dạy chú ấy một tiếng liền.', 'happy']]],
      最后: ['以前你是最后一名？', 'Trước đây em đứng cuối lớp à?', [['qie', '对。最后一名很冷。我从南极来，我知道什么是冷。', 'Vâng. Đứng cuối lạnh lắm. Em từ Nam Cực tới, em biết thế nào là lạnh.', 'sad']]],
      一定: ['你今天一定能说好。', 'Hôm nay em nhất định nói tốt.', [['qie', '驼大叔也这么说。他说：“你，一定，很好吃。”', 'Chú Lạc Đà cũng bảo vậy. Chú nói: “Cháu, nhất định, rất ngon.”', 'happy'], ['xin', '……他想说“很好”吧？', '…Chắc chú ấy định nói “rất tốt” nhỉ?', 'worry']]],
      了解: ['你了解驼大叔吗？', 'Em có biết rõ chú Lạc Đà không?', [['qie', '他喝水很多，说话很少。还有，他什么车都认识，听声音就知道是几路。', 'Chú ấy uống nhiều nước, nói ít. Với lại xe nào chú ấy cũng biết, nghe tiếng là biết tuyến số mấy.', 'idle']]],
      先: ['上课的时候，你敢先说吗？', 'Trong giờ học em có dám nói trước không?', [['qie', '他先说，我就敢说。他已经错了，我再错也没关系。', 'Chú ấy nói trước thì em dám nói. Chú ấy sai rồi, em có sai nữa cũng không sao.', 'happy']]],
      中间: ['他为什么坐在中间？', 'Sao chú ấy ngồi ở giữa?', [['qie', '不知道。可是坐在他旁边，后面的人就看不见我了。他很大。', 'Em không biết. Nhưng ngồi cạnh chú ấy thì người phía sau không thấy em nữa. Chú ấy to lắm.', 'idle']]],
      参加: ['谁让你参加比赛的？', 'Ai bảo em tham gia cuộc thi?', [['qie', '有人帮我写了名字！我问了大家，都说不是自己。', 'Có người ghi tên giúp em! Em hỏi cả lớp, ai cũng bảo không phải mình.', 'worry']]],
      比较: ['比较一下，你们俩谁说得好？', 'So thử xem, hai chú cháu ai nói tốt hơn?', [['qie', '我！……这是我第一次说“我”。', 'Em ạ! …Đây là lần đầu tiên em nói được chữ “em”.', 'happy']]],
      一样: ['你听过他说得跟中国人一样好吗？', 'Em có nghe chú ấy nói hay như người Trung Quốc bao giờ chưa?', [['qie', '没有……等一下，有一次我睡着了，听见有人说：“孩子，到站了，慢点儿下。”', 'Chưa… khoan đã, có lần em ngủ gật, nghe có người nói: “Cháu ơi, tới bến rồi, xuống từ từ thôi.”', 'idle'], ['qie', '我醒来，只看见他。我以为是做梦。', 'Em tỉnh dậy chỉ thấy chú ấy. Em tưởng mình mơ.', 'worry']]],
      放心: ['别怕，放心说。', 'Đừng sợ, cứ yên tâm nói.', [['qie', '谢谢。你说话的时候，跟墙一样好。', 'Cảm ơn ạ. Anh chị nói chuyện cũng tốt như bức tường vậy.', 'happy']]]
    },
    look: {
      ben: { art: 'cabenzi', t: [['', '椅子下面有驼大叔的本子。每个答案都先写对了，又擦掉，再写一个错的。', 'Dưới ghế có quyển vở của chú Lạc Đà. Câu nào cũng viết đúng trước, rồi tẩy đi, viết lại thành câu sai.'], ['xin', '别人擦掉错的，他擦掉对的！', 'Người ta tẩy câu sai, chú ấy lại tẩy câu đúng!', 'shock']] },
      bao: { art: 'haibao', t: [['', '比赛的海报。下面写着参加的人：“小企”。字写得很大，很好看，旁边有一点儿沙子。', 'Áp phích cuộc thi. Bên dưới ghi người tham gia: “Tiểu Xí”. Chữ viết to, rất đẹp, cạnh đó có chút cát.'], ['ni', '小企从南极来，南极没有沙子。', 'Tiểu Xí từ Nam Cực tới, Nam Cực làm gì có cát.']] }
    }
  },
  che: {
    hi: [['', '驼大叔坐在司机的位子上。', 'Chú Lạc Đà đang ngồi ở ghế tài xế.'], ['luo', '你……好。我……坐……错。', 'Xin… chào. Tôi… ngồi… sai.', 'worry'], ['xin', '他连坐也会坐错！', 'Chú ấy ngồi mà cũng sai được!', 'shock']],
    again: ['luo', '你……说……慢。我……是……苹果。', 'Cậu… nói… chậm. Tôi… là… quả táo.', 'worry'],
    ask: {
      中文: ['您会说中文吗？', 'Chú biết nói tiếng Trung không ạ?', [['luo', '中文……很……难吃。', 'Tiếng Trung… rất… khó ăn.', 'idle'], ['xin', '……他饿了吗？', '…Chú ấy đói à?', 'worry']]],
      班: ['您为什么来这个班？', 'Sao chú vào lớp này ạ?', [['luo', '我……下班……上班……都在车。啊，不是这个班。', 'Tôi… tan ca… đi làm… đều ở xe. Á, không phải “ban” này.', 'shock'], ['ni', '您知道“班”有两个意思？', 'Chú biết chữ “班” có hai nghĩa ạ?'], ['luo', '……苹果。', '…Quả táo.', 'worry']]],
      担心: ['您担心考试吗？', 'Chú có lo chuyện kiểm tra không?', [['luo', '不……担心。考试……很……凉快。', 'Không… lo. Kiểm tra… rất… mát.', 'happy']]],
      影响: ['您学得这么差，不怕影响别人吗？', 'Chú học kém thế, không sợ ảnh hưởng người khác ạ?', [['luo', '她今天说了几句？', 'Hôm nay con bé nói được mấy câu?', 'idle'], ['ni', '……您这句说得很清楚。', '…Câu này chú nói rõ lắm.'], ['luo', '我……我……苹果！', 'Tôi… tôi… quả táo!', 'shock']]],
      最后: ['您总是最后一名，不难过吗？', 'Lúc nào cũng đứng cuối, chú không buồn ạ?', [['luo', '最后……很好。后面……没有人……推。', 'Cuối… rất tốt. Đằng sau… không ai… đẩy.', 'happy']]],
      一定: ['昨天打电话的人一定是您吧？', 'Người gọi điện hôm qua chắc chắn là chú nhỉ?', [['luo', '不……一定。', 'Không… chắc.', 'worry'], ['xin', '“不一定”用得真对！', 'Dùng “không chắc” đúng ghê!', 'shock']]],
      了解: ['您对这辆车很了解吗？', 'Chú rành chiếc xe này lắm ạ?', [['luo', '三十年……啊，三……十……苹果。', 'Ba mươi năm… á, ba… mươi… quả táo.', 'shock']]],
      先: ['上课的时候，您为什么总是先说？', 'Trong giờ học sao chú toàn nói trước ạ?', [['luo', '水……不深，我先走。后面的人……就不怕。', 'Nước… không sâu, tôi đi trước. Người sau… sẽ không sợ.', 'idle'], ['ni', '他说错了吗？', 'Chú ấy nói sai à?'], ['xin', '……我觉得没有。', '…Tớ thấy không sai đâu.', 'worry']]],
      中间: ['您为什么总坐在中间？', 'Sao chú toàn ngồi ở giữa ạ?', [['luo', '门口……有风。她……从很冷的地方来，可是……她也怕冷。', 'Cửa… có gió. Con bé… từ chỗ rất lạnh tới, nhưng… nó cũng sợ lạnh.', 'idle']]],
      参加: ['小企的名字是您写的吗？', 'Tên Tiểu Xí là chú ghi ạ?', [['luo', '我……不会……写字。', 'Tôi… không biết… viết chữ.', 'worry'], ['xin', '您手上有红色的笔。', 'Trên tay chú có cây bút đỏ kìa.', 'idle'], ['luo', '这是……胡萝卜。', 'Đây là… cà rốt.', 'shock']]],
      比较: ['比较一下，开车难还是中文难？', 'So thử xem, lái xe khó hơn hay tiếng Trung khó hơn ạ?', [['luo', '说错……最难。要先想对的，再想错的。……啊。', 'Nói sai… khó nhất. Phải nghĩ câu đúng trước, rồi mới nghĩ câu sai. …Á.', 'shock']]],
      一样: ['您的家也跟别的学生一样远吗？', 'Nhà chú cũng xa như các bạn khác ạ?', [['luo', '不一样。我家……坐火车……一天。', 'Không giống. Nhà tôi… đi tàu hoả… một ngày.', 'idle'], ['ni', '坐火车？别人都是坐飞机来的。', 'Tàu hoả ạ? Người khác toàn đi máy bay tới mà.']]],
      放心: ['您有什么不放心的事吗？', 'Chú có chuyện gì không yên tâm ạ?', [['luo', '晚上……她一个人……坐车。', 'Buổi tối… con bé một mình… đi xe.', 'sad']]]
    },
    look: {
      biao: { art: 'cuobiao', t: [['', '镜子旁边有一张纸：“星期二，错五个，她说了三句。星期四，错八个，她说了十句！”', 'Cạnh gương có mảnh giấy: “Thứ ba, sai năm câu, con bé nói ba câu. Thứ năm, sai tám câu, con bé nói mười câu!”'], ['xin', '他在数……自己的错？', 'Chú ấy đếm… lỗi của chính mình á?', 'shock']] },
      yi: { art: 'sijiyi', t: [['', '位子上有一件司机的衣服，很旧，很大，后面有两个高高的地方。', 'Trên ghế có một cái áo tài xế, cũ, rất to, sau lưng có hai chỗ nhô cao.'], ['ni', '这件衣服只有一个人能穿。', 'Cái áo này chỉ một người mặc vừa thôi.']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { hel: [['这个题我也不会。', 'Câu này cô cũng chịu.'], ['嗯……下次上课再说吧。', 'Ừm… để buổi sau nói nhé.']], qie: [['对不起，我没听懂……你能慢一点儿说吗？', 'Xin lỗi, em nghe không hiểu… anh chị nói chậm chút được không?'], ['这个我不知道。', 'Cái này em không biết.']], luo: [['苹果。', 'Quả táo.'], ['我……听……不……凉快。', 'Tôi… nghe… không… mát.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['hel班', ['xin', '问问老师，班里有什么人。', 'Hỏi cô giáo xem trong lớp có những ai.', 'idle']],
    ['jiaojuan', ['xin', '老师的桌子上有那张考试，我们看看。', 'Trên bàn cô có bài kiểm tra đó, mình xem đi.', 'idle']],
    ['jiaotu', ['xin', '教室的墙上有一张大地图！', 'Trên tường lớp có tấm bản đồ to!', 'idle']],
    ['louben', ['xin', '走廊的椅子下面好像有一个本子。', 'Hình như dưới ghế hành lang có quyển vở.', 'idle']],
    ['chebiao', ['xin', '去看看公共汽车的镜子旁边。', 'Xem thử cạnh gương xe buýt đi.', 'idle']]
  ],
  goTo: ['xin', '上车！……先买票，再上车！', 'Lên xe! …Mua vé trước rồi mới lên xe!', 'happy'],
  think: {
    start: [['ni', '二十个题，只写“对”或者“不对”。什么都不会的人，能对几个？', 'Hai mươi câu, chỉ ghi “đúng” hoặc “sai”. Người không biết gì thì đúng được mấy câu?'], ['xin', '差不多十个。……那全错的人……', 'Cỡ mười câu. …Vậy người sai hết thì…', 'worry']],
    a: ['全错的人，{一定}知道每个答案。', 'Người sai hết chắc chắn biết từng đáp án.'],
    pick: { q: '他在班里坐在哪儿？他的中文跟中国人比，怎么样？', vi: 'Trong lớp chú ấy ngồi ở đâu? Tiếng Trung của chú so với người Trung Quốc thì sao?', ok: ['中间', '一样'] },
    b: [['他每次都{先}说错，小企就不怕了。', 'Lần nào chú ấy cũng nói sai trước, thế là Tiểu Xí hết sợ.'], ['小企不是{最后}一名了，因为他在后面。', 'Tiểu Xí không còn đứng cuối nữa, vì đã có chú ấy ở phía sau.']],
    end: [['xin', '他考了零分，可是他是班里最好的学生！', 'Chú ấy được không điểm, mà lại là học sinh giỏi nhất lớp!', 'shock']]
  },
  truth: [
    ['ni', '大叔，您不用再说苹果了。', 'Chú ơi, chú không cần nói quả táo nữa đâu.'],
    ['luo', '……好吧。我开这辆车三十年了，中文也说了五十年。', '…Thôi được. Tôi lái chiếc xe này ba mươi năm, tiếng Trung cũng nói năm mươi năm rồi.', 'idle', 'chehou'],
    ['luo', '三个月以前，那个孩子在我车上哭。她说：“我是最差的，我不去了。”', 'Ba tháng trước, con bé khóc trên xe tôi. Nó bảo: “Mình kém nhất, mình không đi học nữa.”', 'sad'],
    ['luo', '我不会教书。我想，要是有一个人比她更差呢？', 'Tôi không biết dạy học. Tôi nghĩ, nếu có một người còn kém hơn nó thì sao?', 'idle'],
    ['', '车门开了。小企站在那儿，后面是鹤老师。', 'Cửa xe mở ra. Tiểu Xí đứng đó, phía sau là cô Hạc.'],
    ['qie', '……我教了您一个小时“苹果”。', '…Cháu dạy chú chữ “quả táo” cả một tiếng đồng hồ.', 'sad'],
    ['luo', '你教得很好。我五十年都没这么了解苹果。', 'Cháu dạy hay lắm. Năm mươi năm nay chú chưa bao giờ hiểu quả táo đến thế.', 'happy'],
    ['hel', '所以，我教得不差？', 'Vậy là cô dạy không dở?', 'worry'],
    ['luo', '老师，您的课比较难。我每天晚上都要复习，不复习就会说对。', 'Cô ơi, giờ của cô hơi khó đấy. Tối nào tôi cũng phải ôn, không ôn là lỡ nói đúng ngay.', 'happy'],
    ['qie', '那我……还是最后一名吗？', 'Vậy cháu… vẫn đứng cuối lớp ạ?', 'worry'],
    ['hel', '他不算学生，你是第九。……一共十个。', 'Chú ấy không tính là học sinh, em thứ chín. …Trên tổng số mười.', 'idle'],
    ['qie', '第九！比三个月以前好！', 'Thứ chín! Khá hơn ba tháng trước rồi!', 'happy']
  ],
  q2: { q: '驼大叔为什么全错？', vi: 'Vì sao chú Lạc Đà sai hết?', a: ['他想让小企不怕说错。', '他真的一点儿中文都不会。', '他不喜欢鹤老师的课。'] },
  write: [['hel', '帮我给驼大叔写几句话吧。这次我一个字都不改。', 'Giúp cô viết mấy câu cho chú Lạc Đà nhé. Lần này cô không sửa chữ nào.', 'happy']],
  reply: { who: 'hel', to: '驼大叔：', from: '鹤老师', s: [['请您{放心}，小企今天会说得很好。', 'Chú cứ yên tâm, hôm nay Tiểu Xí sẽ nói rất tốt.'], ['您对我们{班}的影响很大。', 'Chú có ảnh hưởng rất lớn tới lớp chúng tôi.'], ['以后我也会{先}说错一句。', 'Sau này tôi cũng sẽ nói sai trước một câu.'], ['教室{中间}的位子，一直是您的。', 'Chỗ ngồi chính giữa lớp mãi là của chú.']] },
  night: [['xin', '你学中文的时候，最怕什么？', 'Lúc học tiếng Trung cậu sợ nhất cái gì?', 'idle'], ['ni', '怕说错。', 'Sợ nói sai.'], ['xin', '那以后我先说错，你再说。我很会错的！', 'Vậy từ giờ tớ nói sai trước, rồi cậu nói. Tớ sai giỏi lắm!', 'happy']],
  recall: { hi: [['xin', '比赛要开始了！我给小企带了一条鱼！', 'Cuộc thi sắp bắt đầu rồi! Tớ mang cho Tiểu Xí một con cá!', 'happy'], ['ni', '是比赛以后吃的吧？', 'Để thi xong mới ăn chứ?'], ['xin', '……只有半条了。', '…Còn có nửa con thôi.', 'worry']], s: [['小企学{中文}三个月了。', 'Tiểu Xí học tiếng Trung ba tháng rồi.'], ['她说得跟我{一样}好。', 'Bạn ấy nói hay như tớ.'], ['我们想多{了解}驼大叔。', 'Chúng mình muốn hiểu chú Lạc Đà hơn.'], ['她今天{一定}能说好。', 'Hôm nay bạn ấy nhất định nói tốt.']], end: [['xin', '走！坐中间的位子！', 'Đi! Ngồi chỗ chính giữa!', 'happy']] },
  party: { bg: 'hanban2', min: 430, low: 1, cast: [['luo', 0, 38], ['hel', 1], ['qie', -1]], s: [
    ['hel', '下面请小企说话。大家请安、安、安静。', 'Sau đây mời Tiểu Xí nói. Mọi người xin trật, trật, trật tự.', 'worry'],
    ['qie', '大家好。我叫小企。我今天想……吻大家一个问题。', 'Chào mọi người. Em tên là Tiểu Xí. Hôm nay em muốn… hôn mọi người một câu.', 'shock'],
    ['', '教室里很安静。', 'Cả lớp im phăng phắc.'],
    ['luo', '我……也……苹果！', 'Tôi… cũng… quả táo!', 'happy'],
    ['', '大家都笑了。小企也笑了。', 'Mọi người cười ồ. Tiểu Xí cũng cười.'],
    ['qie', '我想问：你们第一次说错的时候，旁边有谁？', 'Em muốn hỏi: lần đầu mọi người nói sai, bên cạnh có ai?', 'idle'],
    ['qie', '我旁边有一个比我错得更多的人。我越说，他越错。他越错，我越不怕。', 'Bên cạnh em có một người sai nhiều hơn em. Em càng nói, chú ấy càng sai. Chú ấy càng sai, em càng không sợ.', 'happy'],
    ['hel', '……这是第几名，我不知道。我的眼镜湿了。', '…Xếp thứ mấy thì cô không biết. Kính cô ướt mất rồi.', 'sad'],
    ['xin', '老师，您没戴眼镜。', 'Cô ơi, cô có đeo kính đâu.', 'idle'],
    ['luo', '末班车九点开。今天，你们坐多久，我等多久。', 'Chuyến cuối chín giờ chạy. Hôm nay mọi người ngồi bao lâu, tôi chờ bấy lâu.', 'happy']
  ] },
  mails: [
    { who: 'qie', d: 1, s: [['我们{班}今天来了一个新学生，她不敢说话。', 'Hôm nay lớp em có một bạn mới, bạn ấy không dám nói.'], ['我坐到了她旁边，{先}说错了三句。', 'Em ngồi sang cạnh bạn ấy, nói sai trước ba câu.'], ['有两句是真的错了。', 'Trong đó hai câu là sai thật.'], ['老师说我的{中文}越来越好了。', 'Cô bảo tiếng Trung của em càng ngày càng tốt.']] },
    { who: 'luo', d: 3, s: [['现在我不用{担心}说对了，很舒服。', 'Giờ tôi không phải lo lỡ nói đúng nữa, thoải mái thật.'], ['可是昨天买水果的时候，我说：“我是苹果。”', 'Nhưng hôm qua mua hoa quả, tôi lại nói: “Tôi là quả táo.”'], ['卖水果的人跟你们{一样}，笑了很久。', 'Người bán hoa quả cũng như các cậu, cười mãi.'], ['学错的比较难，忘了它{一定}更难。', 'Học nói sai đã khó, quên nó chắc chắn còn khó hơn.']] },
    { who: 'hel', d: 7, s: [['我也去{参加}了一个班，学游泳。', 'Tôi cũng vừa tham gia một lớp, học bơi.'], ['我站在{中间}，水只到我的腿。', 'Tôi đứng chính giữa, nước chỉ tới chân.'], ['小企是我的老师，她很{了解}我，说：“您怕水。”', 'Tiểu Xí là cô giáo của tôi, em ấy rất hiểu tôi, bảo: “Cô sợ nước.”'], ['我是{最后}一名，可是我明天还去。', 'Tôi đứng cuối lớp, nhưng mai tôi vẫn đi.']] }
  ]
};
