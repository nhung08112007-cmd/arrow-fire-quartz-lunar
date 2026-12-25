'use strict';
/* ===== Vụ 5: Chiếc vali ở ga (HSK 3) ===== cách viết xem case1.js */
Object.assign(WORD, {
  箱子: { py: 'xiāng zi', vi: 'cái vali, cái hòm', art: 'xiangzi' }, 行李: { py: 'xíng li', vi: 'hành lý', art: 'xingli' }, 地图: { py: 'dì tú', vi: 'bản đồ', art: 'ditu' }, 护照: { py: 'hù zhào', vi: 'hộ chiếu', art: 'huzhao' },
  离开: { py: 'lí kāi', vi: 'rời đi, rời khỏi', art: 'likai' }, 迟到: { py: 'chí dào', vi: 'đến muộn', art: 'chidao' }, 放心: { py: 'fàng xīn', vi: 'yên tâm', art: 'fangxin' }, 城市: { py: 'chéng shì', vi: 'thành phố', art: 'chengshi' },
  难过: { py: 'nán guò', vi: 'buồn', art: 'nanguo' }, 世界: { py: 'shì jiè', vi: 'thế giới', art: 'shijie' }, 机会: { py: 'jī huì', vi: 'cơ hội', art: 'jihui' }, 打算: { py: 'dǎ suàn', vi: 'dự định, định', art: 'dasuan' }
});
Object.assign(NAME, { wang: ['旺旺', 'Vượng Vượng'] });

CASES[5] = {
  title: '车站的箱子', vi: 'Chiếc vali ở ga', day: 29, wd: 5, min: 70,
  words: ['箱子', '行李', '地图', '护照', '离开', '迟到', '放心', '城市', '难过', '世界', '机会', '打算'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], station: ['车站', 'Ga tàu', 'wang'], library: ['图书馆', 'Thư viện', 'mian', 'library2'], park: ['公园', 'Công viên', 'hei', 'park3'] },
  first: 'station', unlock: 'wang箱子', unlockVi: 'Mở thêm hai nơi: thư viện và công viên', culprit: 'park', need: { f: ['hei离开', 'mian地图', 'stationditu', 'stationhuzhao'], w: ['地图', '护照'] },
  intro: [
    ['xin', '你来了！今天的信是车站送来的。', 'Cậu tới rồi! Thư hôm nay là từ ga tàu gửi tới.', 'happy'],
    ['xin', '我们一起看看吧！', 'Mình cùng xem nhé!', 'idle']
  ],
  letterFrom: 'wang',
  letter: [
    ['wang', '你好！我叫旺旺，在车站工作。', 'Chào bạn! Tôi là Vượng Vượng, làm ở ga tàu.'],
    ['wang', '昨天晚上，我在车站发现了一个箱子。', 'Tối qua, tôi phát hiện một cái vali ở ga.'],
    ['wang', '箱子里有很多行李，可是没有名字。', 'Trong vali có rất nhiều hành lý, nhưng không có tên.'],
    ['wang', '我问了很多人，没有人知道是谁的。', 'Tôi hỏi nhiều người rồi, không ai biết là của ai.'],
    ['wang', '请你来帮我找一找，好吗？', 'Bạn tới giúp tôi tìm chủ của nó được không?']
  ],
  q1: { q: '旺旺想让我们做什么？', vi: 'Vượng Vượng muốn bọn mình làm gì?', a: ['找到箱子是谁的。', '帮他买一个新箱子。', '送他去坐火车。'] },
  go: [['xin', '没有名字的箱子？我们快去车站！', 'Vali không tên á? Mình ra ga nhanh thôi!', 'shock']],

  station: {
    hi: [['wang', '你们好！你们没迟到，我的火车也从来不迟到！', 'Chào các bạn! Các bạn không đến muộn, tàu của tôi cũng chưa bao giờ đến muộn!', 'happy'], ['wang', '放心，箱子就在这儿，我一直看着它。', 'Yên tâm, vali ở ngay đây, tôi trông nó suốt.', 'idle']],
    again: ['wang', '你们找到人了吗？', 'Các bạn tìm được người chưa?', 'idle'],
    ask: {
      箱子: ['你是怎么发现箱子的？', 'Anh phát hiện cái vali thế nào?', [['wang', '昨天晚上十点，有人拿着箱子跑过来。', 'Mười giờ tối qua, có người cầm vali chạy tới.', 'idle'], ['wang', '火车还没离开，他就放下箱子，跑回公园那边了。', 'Tàu còn chưa rời ga, người đó đã bỏ vali xuống, chạy về phía công viên.', 'worry'], ['wang', '对了，箱子里有一本图书馆的书。你们也可以去那儿问问。', 'À, trong vali có một cuốn sách của thư viện. Các bạn cũng có thể tới đó hỏi.', 'idle']]],
      行李: ['里面都有什么行李？', 'Trong đó có những hành lý gì?', [['wang', '衣服、牙刷、照片……还有三条鱼！', 'Quần áo, bàn chải, ảnh… và ba con cá!', 'shock']]],
      地图: ['这本地图是谁的？', 'Cuốn bản đồ này của ai?', [['wang', '你看，上面写着“图书馆”。', 'Bạn xem, trên đó ghi “thư viện”.', 'idle', 'ditu']]],
      护照: ['护照上没有名字吗？', 'Hộ chiếu không có tên à?', [['wang', '昨天下雨，上面都是水，名字看不清楚了。', 'Hôm qua trời mưa, ướt hết cả, tên không nhìn rõ nữa.', 'sad', 'huzhao']]],
      离开: ['那个人为什么没离开？', 'Sao người đó lại không đi?', [['wang', '我也不知道。他买了票，可是没上车。', 'Tôi cũng không biết. Người đó mua vé rồi mà không lên tàu.', 'worry']]],
      迟到: ['他是不是迟到了？', 'Có phải người đó đến muộn không?', [['wang', '没有！火车离开以前，他就跑了。', 'Không! Trước khi tàu chạy thì người đó đã chạy mất rồi.', 'idle']]],
      放心: ['你放心把箱子给我们吗？', 'Anh có yên tâm giao vali cho bọn tôi không?', [['wang', '放心！信信是我的好朋友。', 'Yên tâm! Tín Tín là bạn tốt của tôi mà.', 'happy']]],
      城市: ['火车去哪个城市？', 'Tàu đi thành phố nào?', [['wang', '去一个很远的大城市，要坐十个小时。', 'Đi một thành phố lớn rất xa, phải ngồi mười tiếng.', 'idle']]],
      难过: ['那个人看起来难过吗？', 'Trông người đó có buồn không?', [['wang', '很难过。他一边跑，一边看后面的火车。', 'Buồn lắm. Người đó vừa chạy vừa ngoái nhìn tàu.', 'sad']]],
      世界: ['你去过世界上很多地方吧？', 'Anh đi nhiều nơi trên thế giới rồi nhỉ?', [['wang', '没有。我不去看世界，世界每天来看我！', 'Không. Tôi không đi ngắm thế giới, thế giới ngày nào cũng tới ngắm tôi!', 'happy']]],
      机会: ['你常常有机会坐火车吗？', 'Anh có hay có cơ hội đi tàu không?', [['wang', '一次也没有！我在车站工作，可是没坐过火车。', 'Chưa một lần nào! Tôi làm ở ga mà chưa từng đi tàu.', 'sad']]],
      打算: ['找不到人，你打算怎么办？', 'Không tìm được người thì anh định làm sao?', [['wang', '我打算每天都在这儿等他。', 'Tôi định ngày nào cũng đợi người đó ở đây.', 'idle']]]
    },
    look: {
      xiang: { art: 'xiangzi', t: [['', '这是一个红色的箱子，不太大。', 'Đây là một cái vali màu đỏ, không to lắm.'], ['xin', '里面有三条鱼！真好闻……不，真奇怪！', 'Trong có ba con cá! Thơm quá… à không, lạ quá!', 'shock']] },
      ditu: { art: 'ditu', t: [['', '这是一本旧地图。有人在一个大城市上画了一颗心。', 'Đây là một cuốn bản đồ cũ. Có người vẽ một trái tim lên một thành phố lớn.'], ['xin', '他一定很想去那儿！', 'Chắc người đó muốn tới đấy lắm!', 'happy']] },
      huzhao: { art: 'huzhao', t: [['', '护照上的照片也看不清楚，只能看见黑色的耳朵。', 'Ảnh trên hộ chiếu cũng không rõ, chỉ thấy đôi tai màu đen.'], ['xin', '黑色的耳朵？我好像在哪儿见过……', 'Tai đen á? Hình như tớ gặp ở đâu rồi…', 'worry']] }
    }
  },
  library: {
    hi: [['mian', '你们来了！晚上没有奇怪的声音了，谢谢你们。', 'Các bạn tới rồi! Buổi tối hết tiếng lạ rồi, cảm ơn các bạn.', 'happy']],
    again: ['mian', '你们想借什么书？', 'Các bạn muốn mượn sách gì?', 'idle'],
    ask: {
      箱子: ['你见过一个红色的箱子吗？', 'Bạn từng thấy cái vali màu đỏ nào không?', [['mian', '没见过。我的箱子里都是书，没有鱼。', 'Chưa thấy. Vali của tôi toàn sách, không có cá.', 'idle']]],
      行李: ['你出去玩儿，带很多行李吗？', 'Bạn đi chơi có mang nhiều hành lý không?', [['mian', '不多，只带二十本书！', 'Không nhiều, chỉ mang hai mươi cuốn sách thôi!', 'happy']]],
      地图: ['这本地图是谁借的？', 'Cuốn bản đồ này ai mượn?', [['mian', '我看一下……是小黑！他三个星期以前借的。', 'Để tôi xem… là Tiểu Hắc! Cậu ấy mượn ba tuần trước.', 'shock', 'ditu'], ['mian', '他这几天看起来很难过。你们去看看他吧。', 'Mấy hôm nay trông cậu ấy buồn lắm. Các bạn tới thăm cậu ấy đi.', 'sad']]],
      护照: ['你有护照吗？', 'Bạn có hộ chiếu không?', [['mian', '有，可是我把它放在书里，找不到了。', 'Có, nhưng tôi kẹp nó trong sách, giờ tìm không ra.', 'worry']]],
      离开: ['你想离开这儿吗？', 'Bạn có muốn rời khỏi đây không?', [['mian', '不想。这儿有我的书，还有我的朋友。', 'Không. Ở đây có sách của tôi, còn có bạn bè tôi nữa.', 'happy']]],
      迟到: ['小黑还书的时候常常迟到吗？', 'Tiểu Hắc trả sách có hay bị muộn không?', [['mian', '每次都迟到！他说猫没有表。', 'Lần nào cũng muộn! Cậu ấy bảo mèo không có đồng hồ.', 'worry']]],
      放心: ['你放心小黑吗？', 'Bạn có yên tâm về Tiểu Hắc không?', [['mian', '不太放心。他昨天没吃饭，也没拍照。', 'Không yên tâm lắm. Hôm qua cậu ấy không ăn cơm, cũng không chụp ảnh.', 'sad']]],
      城市: ['小黑去过大城市吗？', 'Tiểu Hắc từng tới thành phố lớn chưa?', [['mian', '没去过。可是他问过我，大城市里有没有鱼。', 'Chưa. Nhưng cậu ấy từng hỏi tôi thành phố lớn có cá không.', 'idle']]],
      难过: ['小黑为什么难过？', 'Vì sao Tiểu Hắc buồn?', [['mian', '他没告诉我。他只说：“风太大了。”', 'Cậu ấy không nói với tôi. Chỉ bảo: “Gió to quá.”', 'worry']]],
      世界: ['小黑还借过什么书？', 'Tiểu Hắc còn mượn sách gì nữa?', [['mian', '他借过《世界上最好的照片》，看了一个下午。', 'Cậu ấy mượn “Những bức ảnh đẹp nhất thế giới”, xem cả buổi chiều.', 'idle']]],
      机会: ['小黑有什么好机会吗？', 'Tiểu Hắc có cơ hội gì tốt à?', [['mian', '一个大城市的学校给他写过信。', 'Một trường ở thành phố lớn từng viết thư cho cậu ấy.', 'idle']]],
      打算: ['小黑打算去那个学校吗？', 'Tiểu Hắc có định tới trường đó không?', [['mian', '我问了，他没回答，突然跑了。', 'Tôi có hỏi, cậu ấy không trả lời, đột nhiên chạy mất.', 'worry']]]
    },
    look: {
      shu: { art: 'shijie', t: [['', '这本书的名字是《世界上最好的照片》。', 'Cuốn sách này tên là “Những bức ảnh đẹp nhất thế giới”.'], ['xin', '真漂亮！小黑一定喜欢。', 'Đẹp thật! Tiểu Hắc chắc chắn thích.', 'happy']] },
      zhi: { art: 'xinfeng', t: [['', '书里有一封信：“这是一个很好的机会，欢迎你来学习！”', 'Trong sách có một lá thư: “Đây là một cơ hội rất tốt, chào mừng bạn tới học!”'], ['xin', '这封信是写给谁的？', 'Lá thư này viết cho ai nhỉ?', 'worry']] }
    }
  },
  park: {
    hi: [['hei', '是你们啊……你们找我有事吗？', 'Là các cậu à… Các cậu tìm tôi có việc gì không?', 'sad'], ['xin', '没什么事，我们来看看你。', 'Không có gì, bọn tớ tới thăm cậu thôi.', 'idle'], ['hei', '那个箱子不是我的！', 'Cái vali đó không phải của tôi!', 'shock'], ['xin', '我们还没说箱子呢……', 'Bọn tớ đã nói gì tới vali đâu…', 'worry']],
    again: ['hei', '我很好。什么事也没有。', 'Tôi ổn. Chẳng có chuyện gì cả.', 'sad'],
    ask: {
      箱子: ['那个箱子真的不是你的？', 'Cái vali đó không phải của cậu thật à?', [['hei', '不是！我的箱子是红色的……不，我没有箱子！', 'Không phải! Vali của tôi màu đỏ… à không, tôi làm gì có vali!', 'shock']]],
      行李: ['行李里有三条鱼。', 'Trong hành lý có ba con cá.', [['hei', '鱼？还新鲜吗？……我只是问问。', 'Cá á? Còn tươi không? …Tôi hỏi thế thôi.', 'shock']]],
      地图: ['你借的地图在哪儿？', 'Cuốn bản đồ cậu mượn đâu rồi?', [['hei', '地图……我好像忘在车站了。啊，忘在家里了！', 'Bản đồ… hình như tôi để quên ở ga. À, quên ở nhà!', 'worry']]],
      护照: ['你有护照吗？', 'Cậu có hộ chiếu không?', [['hei', '有，就在箱子……就在家里！', 'Có, ở ngay trong va… ở ngay trong nhà!', 'shock']]],
      离开: ['你要离开这儿吗？', 'Cậu sắp rời khỏi đây à?', [['hei', '我？……我不打算离开。', 'Tôi á? …Tôi không định rời đi.', 'sad']]],
      迟到: ['昨天晚上你迟到了吗？', 'Tối qua cậu có đến muộn không?', [['hei', '没有！我很早就到车站了。……我是说，公园！', 'Không! Tôi tới ga từ sớm rồi. …Ý tôi là công viên!', 'shock']]],
      放心: ['你有什么不放心的事吗？', 'Cậu có chuyện gì không yên tâm à?', [['hei', '以后谁给你们拍照呢？……我只是想想。', 'Sau này ai chụp ảnh cho các cậu? …Tôi nghĩ vu vơ thôi.', 'sad']]],
      城市: ['你喜欢大城市吗？', 'Cậu có thích thành phố lớn không?', [['hei', '喜欢。可是那儿没有你们。', 'Thích. Nhưng ở đó không có các cậu.', 'sad']]],
      难过: ['你是不是很难过？', 'Cậu đang buồn phải không?', [['hei', '猫不难过。是风太大了。', 'Mèo không buồn. Tại gió to quá thôi.', 'sad']]],
      世界: ['你想去看看世界吗？', 'Cậu có muốn đi ngắm thế giới không?', [['hei', '想！……不想。我的世界就是这个公园。', 'Muốn! …Không muốn. Thế giới của tôi là cái công viên này.', 'worry']]],
      机会: ['有好机会，你会去吗？', 'Có cơ hội tốt thì cậu có đi không?', [['hei', '机会很好，可是太远了。……我说的是别人！', 'Cơ hội tốt lắm, nhưng xa quá. …Tôi đang nói người khác!', 'shock']]],
      打算: ['你明天打算做什么？', 'Mai cậu định làm gì?', [['hei', '明天上午十点，我打算……睡觉！', 'Mười giờ sáng mai, tôi định… ngủ!', 'worry']]]
    },
    look: {
      zhao: { art: 'zhao', t: [['', '这儿都是小黑拍的照片：圆圆、老高、绵绵、青青……', 'Ở đây toàn ảnh Tiểu Hắc chụp: Viên Viên, Lão Cao, Miên Miên, Thanh Thanh…'], ['xin', '照片上都是他的朋友！', 'Trong ảnh toàn là bạn bè của cậu ấy!', 'happy']] },
      bao: { art: 'huochepiao', t: [['', '红色的包里有一张火车票，是明天上午十点的。', 'Trong cái túi đỏ có một tấm vé tàu, mười giờ sáng mai.'], ['hei', '别看！那是……那是旧票！', 'Đừng nhìn! Đó là… đó là vé cũ!', 'shock']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { wang: [['这个我不知道，我只知道火车几点来。', 'Cái này tôi không biết, tôi chỉ biết mấy giờ tàu tới.'], ['等一下，火车来了！……没来。你说什么？', 'Khoan, tàu tới! …Chưa tới. Bạn nói gì cơ?']], mian: [['这个我不知道。', 'Cái này tôi không biết.'], ['你可以在书里找一找。', 'Bạn thử tìm trong sách xem.']], hei: [['……', '…'], ['我不想说这个。', 'Tôi không muốn nói chuyện này.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['wang箱子', ['xin', '你问问旺旺，他是怎么发现箱子的。', 'Cậu hỏi Vượng Vượng xem anh ấy phát hiện cái vali thế nào.', 'idle']],
    ['stationditu', ['xin', '在车站看一看吧，箱子里有一本地图。', 'Nhìn quanh ga đi, trong vali có một cuốn bản đồ.', 'idle']],
    ['stationhuzhao', ['xin', '车站里还有一本护照，我们看看吧。', 'Ở ga còn một cuốn hộ chiếu nữa, mình xem đi.', 'idle']],
    ['mian地图', ['xin', '地图是图书馆的。你问问绵绵，是谁借的。', 'Bản đồ là của thư viện. Cậu hỏi Miên Miên xem ai mượn.', 'idle']],
    ['hei离开', ['xin', '你问问小黑，他是不是要离开这儿。', 'Cậu hỏi Tiểu Hắc xem có phải cậu ấy sắp rời khỏi đây không.', 'idle']]
  ],
  goTo: ['xin', '我们拿着箱子去公园找小黑吧！', 'Mình cầm vali ra công viên tìm Tiểu Hắc đi!', 'happy'],
  think: {
    start: [['xin', '我们想一想。小黑说了什么？', 'Mình nghĩ thử nào. Tiểu Hắc đã nói gì?', 'idle']],
    a: ['小黑说：“我不打算{离开}。”', 'Tiểu Hắc nói: “Tôi không định rời đi.”'],
    pick: { q: '真的吗？箱子里哪两个东西能告诉我们？', vi: 'Thật không? Hai thứ nào trong vali cho mình biết?', ok: ['地图', '护照'] },
    b: [['箱子里的{地图}是小黑借的。', 'Bản đồ trong vali là Tiểu Hắc mượn.'], ['{护照}上的人有黑色的耳朵。', 'Người trong hộ chiếu có đôi tai đen.']],
    end: [['xin', '箱子是小黑的！他……他要离开我们了？', 'Vali là của Tiểu Hắc! Cậu ấy… cậu ấy sắp rời xa bọn mình à?', 'sad']]
  },
  truth: [
    ['ni', '小黑，这是你的箱子吧？', 'Tiểu Hắc, đây là vali của cậu đúng không?'],
    ['hei', '……对不起。是我的。', '…Xin lỗi. Là của tôi.', 'sad'],
    ['hei', '一个大城市的学校写信来，让我去学习拍照。', 'Một trường ở thành phố lớn viết thư, mời tôi tới học chụp ảnh.', 'idle'],
    ['xin', '真的吗？这是多好的机会啊！', 'Thật á? Cơ hội tốt quá còn gì!', 'happy'],
    ['hei', '昨天我到了车站，可是一想到你们，就跑回来了。', 'Hôm qua tôi tới ga rồi, nhưng cứ nghĩ tới các cậu là lại chạy về.', 'sad'],
    ['hei', '我担心你们难过，所以什么也没说。', 'Tôi sợ các cậu buồn, nên chẳng nói gì.', 'sad'],
    ['ni', '你什么也不说，我们才难过。', 'Cậu không nói gì, bọn tôi mới buồn.'],
    ['xin', '去吧！我们给你写信。信很慢，可是一定会到！', 'Đi đi! Bọn tớ sẽ viết thư cho cậu. Thư chậm lắm, nhưng nhất định sẽ tới!', 'happy'],
    ['hei', '好。明天上午十点……这次我不跑了！', 'Được. Mười giờ sáng mai… lần này tôi không chạy nữa!', 'happy']
  ],
  q2: { q: '小黑昨天为什么跑回来了？', vi: 'Vì sao hôm qua Tiểu Hắc lại chạy về?', a: ['他不想离开朋友。', '他忘记带护照了。', '他不喜欢拍照了。'] },
  write: [['xin', '旺旺还在车站等着呢。我们给他写信吧！', 'Vượng Vượng vẫn đang đợi ở ga đấy. Mình viết thư cho anh ấy đi!', 'idle']],
  reply: { who: 'wang', to: '旺旺：', from: '邮局', s: [['我们找到了，{箱子}是小黑的。', 'Bọn mình tìm ra rồi, vali là của Tiểu Hắc.'], ['请你看好他的{行李}，他明天来拿。', 'Nhờ anh trông giúp hành lý, mai cậu ấy tới lấy.'], ['他要去一个大{城市}学习，这个{机会}很好。', 'Cậu ấy sắp tới một thành phố lớn học, cơ hội này rất tốt.'], ['请{放心}，这次他不会跑了。', 'Anh yên tâm, lần này cậu ấy sẽ không chạy nữa.'], ['火车十点走，我们都不会{迟到}！', 'Tàu chạy lúc mười giờ, bọn mình sẽ không ai đến muộn!']] },
  night: [['xin', '明天我们去送小黑。我不难过，是风太大了……', 'Mai mình đi tiễn Tiểu Hắc. Tớ không buồn đâu, tại gió to quá…', 'sad']],
  recall: { hi: [['xin', '早上好！我昨天没睡好。你还记得昨天的事吗？', 'Chào buổi sáng! Tối qua tớ ngủ không ngon. Chuyện hôm qua cậu còn nhớ không?', 'idle']], s: [['小黑{打算}去大城市学习拍照。', 'Tiểu Hắc định tới thành phố lớn học chụp ảnh.'], ['他没告诉我们，因为他担心我们{难过}。', 'Cậu ấy không nói với bọn mình, vì sợ bọn mình buồn.'], ['其实，他很想去看看{世界}。', 'Thật ra cậu ấy rất muốn đi ngắm thế giới.'], ['今天上午，他就要{离开}了。', 'Sáng nay cậu ấy sẽ rời đi.']], end: [['xin', '快十点了！走，我们去车站！', 'Sắp mười giờ rồi! Đi, mình ra ga thôi!', 'shock']] },
  party: { bg: 'station2', min: -130, cast: [['mian', -1], ['wang', 1], ['hei', 0]], s: [
    ['wang', '火车要走了！票、护照、三条鱼，都带了吗？', 'Tàu sắp chạy rồi! Vé, hộ chiếu, ba con cá, mang đủ chưa?', 'happy'],
    ['hei', '都带了。绵绵，对不起，地图我忘记还给你了。', 'Đủ rồi. Miên Miên, xin lỗi nhé, tôi quên trả bản đồ cho cậu rồi.', 'worry'],
    ['mian', '送给你吧！看着它，别忘记怎么回来。', 'Tặng cậu đấy! Nhìn nó, đừng quên đường về nhé.', 'happy', 'ditu'],
    ['hei', '你们别哭。猫也不哭……是风太大了。', 'Mọi người đừng khóc. Mèo cũng không khóc… tại gió to quá.', 'sad'],
    ['mian', '去看看世界吧！然后写信告诉我们。', 'Đi ngắm thế giới đi! Rồi viết thư kể cho bọn tôi.', 'happy'],
    ['hei', '一定！最后一张照片，大家笑一笑！', 'Nhất định! Tấm ảnh cuối, mọi người cười lên nào!', 'happy'],
    ['wang', '放心走吧！火车不迟到，朋友也不会忘记你。', 'Yên tâm đi nhé! Tàu không đến muộn, bạn bè cũng không quên cậu đâu.', 'happy']
  ] },
  mails: [
    { who: 'wang', d: 1, s: [['昨天小黑{离开}以后，车站很安静。', 'Hôm qua sau khi Tiểu Hắc đi, ga yên ắng hẳn.'], ['他上车的时候，{箱子}里又多了三条鱼。', 'Lúc cậu ấy lên tàu, trong vali lại thêm ba con cá.'], ['我有点儿{难过}，可是我也很高兴。', 'Tôi hơi buồn, nhưng tôi cũng rất vui.'], ['我{打算}明年也坐一次火车！', 'Tôi định sang năm cũng đi tàu một lần!']] },
    { who: 'hei', d: 3, s: [['我到了！这个{城市}真大！', 'Tôi tới nơi rồi! Thành phố này to thật!'], ['第一天，我看错了{地图}，{迟到}了。', 'Ngày đầu tôi xem nhầm bản đồ, đến muộn.'], ['老师说，下个月有{机会}参加{比赛}。', 'Thầy bảo tháng sau có cơ hội tham gia cuộc thi.'], ['请大家{放心}，这儿也有鱼！', 'Mọi người yên tâm, ở đây cũng có cá!']] },
    { who: 'mian', d: 7, s: [['小黑送给我一张{照片}，真漂亮！', 'Tiểu Hắc tặng tôi một tấm ảnh, đẹp thật!'], ['我终于找到了我的{护照}，它在一本{旧}书里。', 'Cuối cùng tôi cũng tìm thấy hộ chiếu, nó ở trong một cuốn sách cũ.'], ['我{决定}冬天去看小黑。', 'Tôi quyết định mùa đông đi thăm Tiểu Hắc.'], ['这次的{行李}不多，只有十本书！', 'Hành lý lần này không nhiều, chỉ có mười cuốn sách!'], ['{世界}很大，可是朋友不远。', 'Thế giới rất lớn, nhưng bạn bè không ở xa.']] }
  ]
};
