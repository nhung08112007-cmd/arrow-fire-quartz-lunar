'use strict';
/* ===== Vụ 16: Chuyện kể không có đoạn kết ===== cách viết xem case1.js.
   Theo HSK Standard Course 3, bài 6: đủ 15 từ mới, tất cả đều là thẻ của vụ này. 9 từ thẻ mới khai báo dưới đây;
   突然 离开 清楚 刚才 明白 音乐 đã khai báo ở vụ trước. Ngữ pháp của bài lồng trong lời thoại: 看得清楚 / 看不清楚, 找不到, 刚才 */
Object.assign(WORD, {
  眼镜: { py: 'yǎn jìng', vi: 'mắt kính', art: 'yanjing' }, 帮忙: { py: 'bāng máng', vi: 'giúp đỡ', art: 'bangmang' }, 特别: { py: 'tè bié', vi: 'đặc biệt', art: 'tebie' },
  讲: { py: 'jiǎng', vi: 'kể, giảng', art: 'jianggu' }, 锻炼: { py: 'duàn liàn', vi: 'tập thể dục, rèn luyện', art: 'duanlian' }, 公园: { py: 'gōng yuán', vi: 'công viên', art: 'gongyuan' },
  聊天: { py: 'liáo tiān', vi: 'trò chuyện', art: 'liaotian' }, 睡着: { py: 'shuì zháo', vi: 'ngủ thiếp đi', art: 'shuizhao' }, 更: { py: 'gèng', vi: 'càng, hơn nữa', art: 'gengduo' }
});
Object.assign(NAME, { mto: ['猫头鹰爷爷', 'Ông Cú'], yad: ['鸭大妈', 'Bác Vịt'], cis: ['小刺', 'Tiểu Thích'] });

CASES[16] = {
  title: '怎么突然找不到了', vi: 'Chuyện kể không có đoạn kết (Bài 6)', day: 118, wd: 3, min: 150,
  words: ['眼镜', '突然', '公园', '讲', '睡着', '刚才', '帮忙', '清楚', '特别', '锻炼', '音乐', '聊天', '离开', '更', '明白'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], ben: ['大树下', 'Dưới cây to', 'mto', 'gongyuan'], wu: ['广场', 'Quảng trường', 'yad', 'guangchang'], dong: ['树洞', 'Hốc cây', 'cis', 'shudong'] },
  first: 'ben', unlock: 'mto睡着', unlockVi: 'Mở thêm hai nơi: quảng trường và hốc cây', culprit: 'dong', need: { f: ['mto睡着', 'benshu', 'yad睡着', 'cis明白', 'donghua'], w: ['睡着', '眼镜'] },
  intro: [
    ['xin', '奇怪，这封信是猫头鹰爷爷的，可是字上有鸭子的脚印。', 'Lạ nhỉ, thư này của ông Cú mà trên chữ lại có dấu chân vịt.', 'idle'],
    ['ni', '可能是请人写的。', 'Chắc là nhờ người viết hộ.']
  ],
  letterFrom: 'mto',
  letter: [
    ['mto', '每天晚上，我在公园跟孩子们聊天，给他们讲故事。', 'Tối nào tôi cũng ra công viên trò chuyện với bọn trẻ, kể chuyện cho chúng nghe.'],
    ['mto', '昨天讲着讲着，我睡着了。醒的时候，孩子们都离开了，眼镜怎么突然找不到了！', 'Hôm qua đang kể thì tôi ngủ thiếp đi. Lúc tỉnh dậy, bọn trẻ đã về hết, sao tự nhiên không tìm thấy kính đâu nữa!'],
    ['mto', '这副眼镜特别重要。没有它，我什么都看不清楚。', 'Cái kính này đặc biệt quan trọng. Không có nó, tôi chẳng nhìn rõ gì cả.'],
    ['mto', '今天晚上孩子们还要来，请帮忙找一找。', 'Tối nay bọn trẻ lại tới, xin giúp tôi tìm với.'],
    ['mto', '这封信是鸭大妈帮我写的。', 'Lá thư này là bác Vịt viết giúp tôi.']
  ],
  q1: { q: '爷爷的眼镜是什么时候不见的？', vi: 'Kính của ông Cú mất lúc nào?', a: ['他在公园睡着的时候。', '他在家看书的时候。', '他跟鸭大妈写信的时候。'] },
  go: [['xin', '明白！晚上有故事听，那更要快点儿找到！', 'Rõ! Buổi tối được nghe kể chuyện, thế thì càng phải tìm cho nhanh!', 'happy']],

  ben: {
    hi: [['mto', '是谁？……是一棵蓝色的小树吗？', 'Ai đấy? …Là một cái cây nhỏ màu xanh dương à?', 'worry'], ['xin', '我是信信！', 'Cháu là Tín Tín!', 'sad'], ['mto', '哦，会说话的树。坐吧。刚才我又找了一次，还是找不到。', 'Ồ, cái cây biết nói. Ngồi đi. Vừa nãy ông lại tìm lần nữa, vẫn không thấy.', 'sad']],
    again: ['mto', '白天我总是很困。……你说到哪儿了？', 'Ban ngày ông buồn ngủ lắm. …Cháu nói tới đâu rồi?', 'sad'],
    ask: {
      眼镜: ['您的眼镜是什么样的？', 'Kính của ông trông thế nào ạ?', [['mto', '圆的，红色的，很旧。是我太太留给我的。', 'Tròn, màu đỏ, cũ lắm rồi. Của bà nhà ông để lại.', 'sad'], ['ni', '那是她的眼镜？', 'Vậy là kính của bà ạ?'], ['mto', '……嗯。我戴着正好。', '…Ừ. Ông đeo vừa khít.', 'worry']]],
      突然: ['您突然醒了吗？', 'Ông tỉnh dậy đột ngột ạ?', [['mto', '对，有人给我盖了一件小衣服，衣服上都是洞。', 'Ừ, có ai đắp cho ông một cái áo nhỏ, trên áo toàn là lỗ.', 'idle']]],
      公园: ['您为什么在公园讲故事？', 'Sao ông lại kể chuyện ở công viên ạ?', [['mto', '以前我太太在这儿给孩子们读书。她不在了，孩子们还来，坐着等。', 'Ngày trước bà nhà ông đọc sách cho bọn trẻ ở đây. Bà mất rồi, bọn trẻ vẫn tới, ngồi chờ.', 'sad'], ['mto', '我就拿了一本书，也坐下来了。', 'Ông bèn cầm một quyển sách rồi cũng ngồi xuống.', 'idle']]],
      讲: ['您昨天讲了什么故事？', 'Hôm qua ông kể chuyện gì ạ?', [['mto', '一条小鱼，想去看月亮。它越游越高……', 'Một chú cá nhỏ muốn đi ngắm trăng. Nó càng bơi càng cao…', 'happy'], ['xin', '然后呢？', 'Rồi sao nữa ạ?', 'happy'], ['mto', '然后我睡着了。', 'Rồi ông ngủ mất.', 'worry']]],
      睡着: ['您常常讲着讲着就睡着吗？', 'Ông hay đang kể thì ngủ mất ạ?', [['mto', '每次。不知道为什么，一讲到最后就困。', 'Lần nào cũng thế. Chẳng hiểu sao cứ tới đoạn cuối là buồn ngủ.', 'sad'], ['mto', '那时候鸭大妈在广场上，小刺坐得最近。你们问问她们吧。', 'Lúc đó bác Vịt ở quảng trường, còn Tiểu Thích ngồi gần nhất. Các cháu hỏi họ xem.', 'idle']]],
      刚才: ['刚才有人来过吗？', 'Vừa nãy có ai tới không ạ?', [['mto', '有一个小小的影子。它走近，又走了，走的时候还说“对不起”。', 'Có một cái bóng bé tí. Nó lại gần rồi lại đi, lúc đi còn nói “xin lỗi”.', 'idle'], ['mto', '我以为是我在做梦。', 'Ông tưởng mình nằm mơ.', 'worry']]],
      帮忙: ['您请谁帮忙写的信？', 'Ông nhờ ai viết thư giúp ạ?', [['mto', '鸭大妈。没有眼镜，我写不了字。', 'Bác Vịt. Không có kính, ông không viết chữ được.', 'idle'], ['ni', '有眼镜的时候，您自己写吗？', 'Lúc có kính thì ông tự viết ạ?'], ['mto', '……今天天气真好。', '…Hôm nay trời đẹp thật.', 'worry']]],
      清楚: ['您现在看得清楚我吗？', 'Giờ ông nhìn rõ cháu không ạ?', [['mto', '近的看不清楚，远的看得很清楚。河那边有一只虫子在洗脸。', 'Gần thì không rõ, xa thì rõ lắm. Bên kia sông có con bọ đang rửa mặt.', 'idle']]],
      特别: ['这本书特别吗？', 'Quyển sách này đặc biệt lắm ạ?', [['mto', '特别……特别厚。别打开！我是说，风大，别打开。', 'Đặc biệt… đặc biệt dày. Đừng mở! Ý ông là, gió to, đừng mở.', 'shock']]],
      锻炼: ['您也在公园锻炼吗？', 'Ông cũng tập thể dục ở công viên ạ?', [['mto', '我锻炼脖子。你看，可以转一圈。', 'Ông tập cổ. Cháu xem, xoay được cả một vòng.', 'happy'], ['xin', '别转了！我害怕！', 'Ông đừng xoay nữa! Cháu sợ!', 'shock']]],
      音乐: ['广场上的音乐吵不吵？', 'Nhạc ngoài quảng trường có ồn không ạ?', [['mto', '不吵。有音乐，我就不困。音乐一停，我的眼睛就关了。', 'Không ồn. Có nhạc thì ông không buồn ngủ. Nhạc vừa dừng là mắt ông nhắm lại.', 'idle']]],
      聊天: ['您喜欢跟谁聊天？', 'Ông thích trò chuyện với ai ạ?', [['mto', '跟孩子们。他们问的问题都很好：“鱼上了月亮，喝什么？”', 'Với bọn trẻ. Chúng nó hỏi toàn câu hay: “Cá lên trăng rồi thì uống gì ạ?”', 'happy']]],
      离开: ['昨天谁最后离开？', 'Hôm qua ai về sau cùng ạ?', [['mto', '我睡着了，不知道。每次醒，椅子前面都是空的。', 'Ông ngủ mất rồi, không biết. Lần nào tỉnh dậy, trước ghế cũng trống không.', 'sad']]],
      更: ['没有眼镜，讲故事更难吗？', 'Không có kính thì kể chuyện khó hơn ạ?', [['mto', '难多了！没有眼镜，孩子们就……就不相信我在看书了。', 'Khó hơn nhiều! Không có kính thì bọn trẻ… không tin là ông đang đọc sách nữa.', 'worry'], ['xin', '“在看书”？', '“Đang đọc sách” á?', 'idle']]],
      明白: ['书里的字您都明白吗？', 'Chữ trong sách ông hiểu hết ạ?', [['mto', '我……我小时候家里人多，我要照顾弟弟。没有时间上学。', 'Ông… hồi nhỏ nhà đông người, ông phải trông em. Không có thời gian đi học.', 'sad']]]
    },
    look: {
      shu: { art: 'caishu', t: [['', '椅子上放着一本厚书。打开一看：“白菜一斤，盐一点儿，做十分钟。”', 'Trên ghế có một quyển sách dày. Mở ra xem: “Cải thảo một cân, muối một chút, nấu mười phút.”'], ['xin', '小鱼和月亮在哪儿？这里只有白菜！', 'Cá nhỏ với mặt trăng đâu? Ở đây chỉ có cải thảo!', 'shock']] },
      yin: { art: 'zuoyin', t: [['', '椅子前面有很多小孩子坐过的地方。最近的一个，草上都是小洞。', 'Trước ghế có nhiều chỗ bọn trẻ từng ngồi. Chỗ gần nhất thì cỏ thủng toàn lỗ nhỏ.'], ['xin', '坐在这儿的人，后面是尖的！', 'Người ngồi đây có cái lưng nhọn!', 'worry']] }
    }
  },
  wu: {
    hi: [['yad', '一、二，左边！三、四，右边！……你们也来锻炼？', 'Một, hai, bên trái! Ba, bốn, bên phải! …Các cháu cũng tới tập à?', 'happy'], ['xin', '我、我只会左边！', 'Cháu, cháu chỉ biết bên trái thôi!', 'worry']],
    again: ['yad', '休息五分钟！不对，五分钟太长了，两分钟！', 'Nghỉ năm phút! Không được, năm phút lâu quá, hai phút thôi!', 'happy'],
    ask: {
      眼镜: ['您见过爷爷的红眼镜吗？', 'Bác thấy cái kính đỏ của ông Cú chưa ạ?', [['yad', '当然见过。他太太戴了三十年。她走了以后，他就戴上了，一天也没拿下来。', 'Thấy rồi chứ. Bà nhà ông ấy đeo ba mươi năm. Bà đi rồi thì ông ấy đeo, chưa tháo ra ngày nào.', 'idle']]],
      突然: ['昨天音乐突然停了吗？', 'Hôm qua nhạc dừng đột ngột ạ?', [['yad', '对！七点半，音响没电了。我去买电池，回来的时候孩子们都走了。', 'Ừ! Bảy rưỡi, loa hết pin. Bác đi mua pin, lúc về thì bọn trẻ đã đi hết.', 'worry']]],
      公园: ['您每天都来公园吗？', 'Ngày nào bác cũng ra công viên ạ?', [['yad', '每天！下雨更好，我是鸭子！', 'Ngày nào cũng ra! Trời mưa càng tốt, bác là vịt mà!', 'happy']]],
      讲: ['爷爷讲的故事好听吗？', 'Ông Cú kể chuyện có hay không ạ?', [['yad', '好听得很！有一次我听着听着，跳错了方向，掉进了河里。', 'Hay lắm! Có lần bác mải nghe, nhảy nhầm hướng, rơi luôn xuống sông.', 'happy'], ['ni', '他每次都看着书讲吗？', 'Lần nào ông cũng nhìn sách mà kể ạ?'], ['yad', '看着书。可是他三年没换过书了，故事每天不一样。', 'Có nhìn sách. Nhưng ba năm nay ông ấy chưa đổi sách, mà chuyện thì mỗi ngày một khác.', 'idle']]],
      睡着: ['爷爷睡着以后，您看见谁了？', 'Sau khi ông Cú ngủ, bác thấy ai ạ?', [['yad', '小刺。别的孩子都回家了，只有她站在椅子前面，看着爷爷。', 'Tiểu Thích. Bọn trẻ khác về cả rồi, chỉ có con bé đứng trước ghế, nhìn ông Cú.', 'idle'], ['yad', '她把自己的衣服盖在他身上，然后往树洞那边跑了。', 'Nó lấy áo của mình đắp cho ông rồi chạy về phía hốc cây.', 'idle']]],
      刚才: ['小刺刚才来过吗？', 'Vừa nãy Tiểu Thích có tới không ạ?', [['yad', '来过，问我一个很奇怪的问题：“大妈，故事是不是藏在眼镜里？”', 'Có, nó hỏi bác một câu lạ lắm: “Bác ơi, có phải chuyện nằm trong mắt kính không?”', 'worry']]],
      帮忙: ['您常常帮忙写信吗？', 'Bác hay viết thư giúp ông ạ?', [['yad', '三年了，都是我写，也都是我读。他说他眼睛不好。', 'Ba năm rồi, thư toàn bác viết, cũng toàn bác đọc. Ông ấy bảo mắt kém.', 'idle'], ['yad', '可是他能看见河那边的虫子！', 'Nhưng ông ấy nhìn thấy cả con bọ bên kia sông!', 'worry']]],
      清楚: ['那时候天黑了，您看得清楚吗？', 'Lúc đó trời tối rồi, bác nhìn rõ không ạ?', [['yad', '看得清楚。她手里有一个红色的东西，圆圆的。我以为是苹果。', 'Rõ. Tay nó cầm cái gì màu đỏ, tròn tròn. Bác tưởng là quả táo.', 'idle']]],
      特别: ['小刺是一个特别的孩子吗？', 'Tiểu Thích là đứa bé đặc biệt ạ?', [['yad', '特别爱听故事。她坐第一个，背上的刺都站起来听。', 'Đặc biệt mê nghe chuyện. Nó ngồi đầu tiên, gai trên lưng cũng dựng lên mà nghe.', 'happy']]],
      锻炼: ['您锻炼多久了？', 'Bác tập bao lâu rồi ạ?', [['yad', '十年了。以前走路左右摇，现在……还是左右摇，可是有音乐！', 'Mười năm rồi. Trước đi lắc qua lắc lại, giờ… vẫn lắc qua lắc lại, nhưng có nhạc!', 'happy']]],
      音乐: ['您为什么每天放音乐？', 'Sao ngày nào bác cũng mở nhạc ạ?', [['yad', '为大家，也为他。他太太走了以后，公园太安静了。', 'Vì mọi người, cũng vì ông ấy. Bà nhà ông ấy đi rồi, công viên vắng lặng quá.', 'sad']]],
      聊天: ['您跟爷爷聊天的时候，聊什么？', 'Bác với ông Cú hay chuyện gì ạ?', [['yad', '他说得多，我听得多。他能把一碗面讲成一个故事。', 'Ông ấy nói nhiều, bác nghe nhiều. Một bát mì ông ấy cũng kể thành chuyện được.', 'happy']]],
      离开: ['您离开了多久？', 'Bác đi mất bao lâu ạ?', [['yad', '二十分钟。五分钟买电池，十五分钟聊天。', 'Hai mươi phút. Năm phút mua pin, mười lăm phút tán chuyện.', 'happy']]],
      更: ['为什么小刺比别的孩子更着急？', 'Sao Tiểu Thích sốt ruột hơn mấy đứa khác ạ?', [['yad', '她这个星期六要搬家了，搬到很远的城市。', 'Thứ bảy này nó chuyển nhà rồi, chuyển tới thành phố xa lắm.', 'sad'], ['xin', '啊……', 'A…', 'sad']]],
      明白: ['您明白她的意思吗？', 'Bác hiểu ý con bé không ạ?', [['yad', '不明白。眼镜里怎么会有故事？我的音响里也只有电池。', 'Không hiểu. Trong kính làm sao có chuyện được? Trong loa của bác cũng chỉ có pin.', 'idle']]]
    },
    look: {
      xiang: { art: 'yinxiang', t: [['', '一个很大的音响，旁边有两个旧电池。上面写着：“七点半，没电。”', 'Một cái loa to, bên cạnh có hai cục pin cũ. Trên đó ghi: “Bảy rưỡi, hết pin.”'], ['ni', '音乐一停，爷爷就睡着了。', 'Nhạc vừa dừng là ông ngủ luôn.']] },
      biao: { art: 'mubiao', t: [['', '一张纸：“每天晚上七点，猫头鹰爷爷讲故事。”下面有孩子写的小字：“请讲完！”', 'Một tờ giấy: “Bảy giờ mỗi tối, ông Cú kể chuyện.” Bên dưới có dòng chữ nhỏ của trẻ con: “Xin hãy kể cho hết!”'], ['xin', '写了三个“请”。', 'Viết tới ba chữ “xin”.', 'idle']] }
    }
  },
  dong: {
    hi: [['xin', '树洞里有灯！', 'Trong hốc cây có đèn!', 'idle'], ['cis', '别进来！我在看书！……没有在看书！', 'Đừng vào! Em đang đọc sách! …Không có đọc sách!', 'shock'], ['xin', '哎呀，好疼！', 'Ái chà, đau quá!', 'shock'], ['cis', '对不起，我一紧张就变成球。', 'Xin lỗi, em cứ hồi hộp là cuộn thành quả bóng.', 'worry']],
    again: ['cis', '你们……今天晚上也去听故事吗？', 'Các anh… tối nay cũng đi nghe chuyện ạ?', 'sad'],
    ask: {
      眼镜: ['你见过爷爷的眼镜吗？', 'Em thấy kính của ông Cú chưa?', [['cis', '没、没有！眼镜是什么？是吃的吗？', 'Chưa, chưa ạ! Kính là gì? Ăn được không?', 'shock'], ['xin', '好吃吗？', 'Ngon không?', 'happy'], ['ni', '信信。', 'Tín Tín.']]],
      突然: ['你为什么突然哭了？', 'Sao tự nhiên em khóc?', [['cis', '我没哭，是刺……刺到眼睛了。', 'Em không khóc, là gai… gai đâm vào mắt.', 'sad']]],
      公园: ['你天天来公园吗？', 'Ngày nào em cũng ra công viên à?', [['cis', '天天来。下个星期就不能来了。', 'Ngày nào cũng ra. Tuần sau là không ra được nữa.', 'sad']]],
      讲: ['你最喜欢爷爷讲的哪个故事？', 'Em thích chuyện nào ông Cú kể nhất?', [['cis', '小鱼去看月亮！它游啊游，游到最高的地方，看见……', 'Cá nhỏ đi ngắm trăng! Nó bơi mãi, bơi tới chỗ cao nhất, nhìn thấy…', 'happy'], ['xin', '看见什么？！', 'Thấy gì?!', 'shock'], ['cis', '不知道！爷爷睡着了！', 'Không biết! Ông ngủ mất rồi!', 'sad']]],
      睡着: ['爷爷睡着的时候，你在哪儿？', 'Lúc ông ngủ thì em ở đâu?', [['cis', '在……在家。也睡着了。', 'Ở… ở nhà ạ. Cũng ngủ rồi.', 'worry'], ['ni', '爷爷身上的小衣服，也在你家睡着了吗？', 'Thế cái áo nhỏ đắp trên người ông cũng ngủ ở nhà em à?'], ['cis', '……', '…', 'shock']]],
      刚才: ['刚才你去找爷爷了吗？', 'Vừa nãy em tới tìm ông Cú à?', [['cis', '我想说一句话，可是他看不见我，还叫我“小草”。我更难过了。', 'Em muốn nói một câu, nhưng ông không nhìn ra em, còn gọi em là “cọng cỏ”. Em càng buồn hơn.', 'sad']]],
      帮忙: ['你需要帮忙吗？', 'Em có cần giúp không?', [['cis', '需要……你会看书吗？“白菜”跟鱼有什么关系？', 'Cần ạ… Anh biết đọc sách không? “Cải thảo” thì liên quan gì tới cá?', 'worry']]],
      清楚: ['这里这么黑，你看得清楚字吗？', 'Ở đây tối thế, em nhìn rõ chữ không?', [['cis', '看不清楚。戴上……不戴……都看不清楚！头还很疼。', 'Không rõ. Đeo vào… không đeo… đều không rõ! Còn nhức cả đầu.', 'sad'], ['xin', '戴上什么？', 'Đeo cái gì cơ?', 'idle']]],
      特别: ['为什么这个故事对你特别重要？', 'Sao chuyện này lại đặc biệt quan trọng với em?', [['cis', '因为小鱼也离开了家。我想知道，它在新的地方高兴不高兴。', 'Vì cá nhỏ cũng rời nhà. Em muốn biết ở chỗ mới nó có vui không.', 'sad']]],
      锻炼: ['你跟鸭大妈锻炼吗？', 'Em có tập với bác Vịt không?', [['cis', '试过一次。大家手拉手，然后都说“疼”。', 'Thử một lần rồi. Mọi người nắm tay nhau, rồi ai cũng kêu “đau”.', 'sad']]],
      音乐: ['音乐停的时候，你听见什么了？', 'Lúc nhạc dừng, em nghe thấy gì?', [['cis', '爷爷说：“小鱼看见了……呼……呼……”', 'Ông nói: “Cá nhỏ nhìn thấy… khò… khò…”', 'idle']]],
      聊天: ['你跟爷爷聊天的时候，说过搬家的事吗？', 'Lúc trò chuyện với ông, em có kể chuyện chuyển nhà không?', [['cis', '没有。我怕他难过。他已经送走过一个人了。', 'Không ạ. Em sợ ông buồn. Ông từng phải tiễn một người rồi.', 'sad']]],
      离开: ['你什么时候离开这儿？', 'Khi nào em rời khỏi đây?', [['cis', '星期六早上。还有三天，三个晚上，三个没讲完的故事。', 'Sáng thứ bảy. Còn ba ngày, ba buổi tối, ba câu chuyện chưa kể hết.', 'sad']]],
      更: ['你不能请爷爷讲得更快一点儿吗？', 'Em không nhờ ông kể nhanh hơn một chút được à?', [['cis', '我说过。他讲得更快，也睡得更快了。', 'Em nói rồi. Ông kể nhanh hơn, ngủ cũng nhanh hơn luôn.', 'worry']]],
      明白: ['书里有什么不明白的地方？', 'Trong sách có chỗ nào em không hiểu à?', [['cis', '我都不明白！爷爷一戴上就看见小鱼，我一戴上只看见两个白菜！', 'Em chẳng hiểu gì hết! Ông vừa đeo vào là thấy cá nhỏ, em vừa đeo vào chỉ thấy hai cây cải thảo!', 'sad'], ['cis', '……我是说，我一戴上……帽子！', '…Ý em là, vừa đội… mũ vào!', 'shock']]]
    },
    look: {
      hua: { art: 'xuhua', t: [['', '墙上有五张画：小鱼、小熊、老船、红伞、星星。每张的最后都是空的，只有一个“？”。', 'Trên vách có năm bức tranh: cá nhỏ, gấu con, con thuyền cũ, cái ô đỏ, ngôi sao. Phần cuối bức nào cũng để trống, chỉ có một dấu “?”.'], ['ni', '五个没有结尾的故事。', 'Năm câu chuyện không có đoạn kết.']] },
      xiang: { art: 'gougou', t: [['', '搬家的箱子，上面写着：“别忘了：小鱼怎么了？”', 'Thùng đồ chuyển nhà, bên trên ghi: “Đừng quên: cá nhỏ sao rồi?”'], ['xin', '我也想知道啊……', 'Tớ cũng muốn biết mà…', 'sad']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { mto: [['呼……啊？你问什么？', 'Khò… hả? Cháu hỏi gì?'], ['这个问题，要讲一个晚上。', 'Câu này phải kể cả đêm mới hết.']], yad: [['这个我不知道，来，跟我跳！', 'Cái này bác không biết, nào, nhảy với bác!'], ['声音太大，听不清楚！', 'Ồn quá, nghe không rõ!']], cis: [['我不知道……', 'Em không biết…'], ['别问了，我又要变成球了。', 'Đừng hỏi nữa, em lại sắp cuộn thành quả bóng rồi.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['mto睡着', ['xin', '问问爷爷睡着的事。', 'Hỏi ông Cú chuyện ngủ quên đi.', 'idle']],
    ['benshu', ['xin', '椅子上有一本书，我想看小鱼的故事！', 'Trên ghế có quyển sách, tớ muốn xem chuyện cá nhỏ!', 'happy']],
    ['yad睡着', ['xin', '爷爷睡着以后，鸭大妈看见谁了？', 'Sau khi ông Cú ngủ, bác Vịt thấy ai nhỉ?', 'idle']],
    ['cis明白', ['xin', '小刺在看书，她看得明白吗？', 'Tiểu Thích đang đọc sách, em ấy có hiểu không nhỉ?', 'idle']],
    ['donghua', ['xin', '树洞的墙上有画，我们去看看。', 'Vách hốc cây có tranh, mình tới xem đi.', 'idle']]
  ],
  goTo: ['xin', '去树洞！这次我不坐她旁边。', 'Tới hốc cây! Lần này tớ không ngồi cạnh em ấy đâu.', 'worry'],
  think: {
    start: [['xin', '书里只有白菜，那小鱼的故事是从哪儿来的？', 'Trong sách chỉ có cải thảo, vậy chuyện cá nhỏ ở đâu ra?', 'worry'], ['ni', '有一个人也在找这个答案。', 'Có một người cũng đang đi tìm câu trả lời đó.']],
    a: ['爷爷看着白菜，能{讲}月亮的故事。', 'Ông nhìn cải thảo mà kể được chuyện mặt trăng.'],
    pick: { q: '为什么故事没有结尾？小刺以为结尾在什么里面？', vi: 'Vì sao chuyện không có đoạn kết, và Tiểu Thích tưởng đoạn kết nằm trong cái gì?', ok: ['睡着', '眼镜'] },
    b: [['小刺戴上眼镜，还是看不{明白}。', 'Tiểu Thích đeo kính vào mà vẫn xem không hiểu.'], ['她要{离开}了，没有时间等了。', 'Em ấy sắp đi xa, không còn thời gian chờ nữa.']],
    end: [['xin', '故事不在眼镜里，也不在书里！', 'Câu chuyện không nằm trong kính, cũng không nằm trong sách!', 'shock']]
  },
  truth: [
    ['ni', '小刺，小鱼看见了什么，你在眼镜里找到了吗？', 'Tiểu Thích, cá nhỏ nhìn thấy gì, em có tìm được trong kính không?'],
    ['cis', '……没有。只有白菜。', '…Không ạ. Chỉ có cải thảo.', 'sad', 'jiandie'],
    ['cis', '我以为戴上它，就能看见故事。看完最后一句，我马上还给爷爷。', 'Em tưởng đeo vào là thấy được câu chuyện. Đọc xong câu cuối là em trả ông ngay.', 'sad'],
    ['cis', '爷爷，对不起！我星期六就要走了……', 'Ông ơi, cháu xin lỗi! Thứ bảy là cháu phải đi rồi…', 'sad'],
    ['mto', '是我对不起你。书里没有小鱼。', 'Ông mới là người có lỗi. Trong sách không có cá nhỏ đâu.', 'sad'],
    ['mto', '我不认识字。书是做菜的，眼镜是我太太的。故事……是我自己想的。', 'Ông không biết chữ. Sách là sách nấu ăn, kính là của bà nhà ông. Còn chuyện… là ông tự nghĩ ra.', 'worry'],
    ['cis', '都是您自己想的？！', 'Đều do ông tự nghĩ ra ạ?!', 'shock'],
    ['mto', '我怕你们知道了，就不来了。', 'Ông sợ các cháu biết rồi sẽ không tới nữa.', 'sad'],
    ['cis', '那更厉害啊！', 'Thế thì càng giỏi chứ ạ!', 'happy'],
    ['yad', '三年了，我说他怎么不换书！', 'Ba năm nay, bảo sao ông ấy không đổi sách!', 'shock'],
    ['cis', '那小鱼最后看见了什么？', 'Thế cuối cùng cá nhỏ nhìn thấy gì ạ?', 'idle'],
    ['mto', '……我也不知道。我每次都不敢想最后，因为讲完了，你们就回家了。', '…Ông cũng không biết. Lần nào ông cũng không dám nghĩ tới đoạn cuối, vì kể xong là các cháu về nhà.', 'sad']
  ],
  q2: { q: '小刺为什么拿走眼镜？', vi: 'Vì sao Tiểu Thích lấy cái kính?', a: ['她以为戴上眼镜，就能看见故事的结尾。', '她喜欢红色的眼镜。', '她不想让爷爷讲故事。'] },
  write: [['mto', '帮我写封信给孩子们吧。这次，我要说真的。', 'Giúp ông viết thư cho bọn trẻ nhé. Lần này ông muốn nói thật.', 'idle']],
  reply: { who: 'mto', to: '亲爱的孩子们：', from: '猫头鹰爷爷', s: [['{眼镜}找到了，可是我不用它看书。', 'Tìm thấy kính rồi, nhưng ông không dùng nó để đọc sách.'], ['我不认识字，故事都是我{讲}出来的。', 'Ông không biết chữ, chuyện đều do ông kể ra.'], ['今天晚上，请你们来{帮忙}。', 'Tối nay, nhờ các cháu tới giúp.'], ['我们一起想，小鱼{离开}家以后看见了什么。', 'Mình cùng nghĩ xem, sau khi rời nhà cá nhỏ nhìn thấy gì.'], ['这次我不会{睡着}。', 'Lần này ông sẽ không ngủ quên đâu.']] },
  night: [['xin', '你说，小鱼看见了什么？', 'Cậu nghĩ xem, cá nhỏ nhìn thấy gì?', 'idle'], ['ni', '你觉得呢？', 'Cậu thấy sao?'], ['xin', '一个很大的……鱼饼。啊，不对，太可怕了。', 'Một cái… chả cá thật to. Á, không được, đáng sợ quá.', 'shock']],
  recall: { hi: [['xin', '快七点了！今天要听完一个故事！', 'Sắp bảy giờ rồi! Hôm nay sẽ được nghe trọn một câu chuyện!', 'happy'], ['ni', '你带了什么？', 'Cậu mang gì thế?'], ['xin', '电池。二十个。', 'Pin. Hai mươi cục.', 'happy']], s: [['爷爷在{公园}讲故事。', 'Ông Cú kể chuyện ở công viên.'], ['音乐{突然}停了，他就睡着了。', 'Nhạc đột nhiên dừng, thế là ông ngủ mất.'], ['小刺把爷爷的{眼镜}拿走了。', 'Tiểu Thích đã lấy kính của ông.'], ['鸭大妈每天在广场{锻炼}。', 'Bác Vịt ngày nào cũng tập thể dục ở quảng trường.']], end: [['xin', '走，坐第一个！……坐第二个，第一个有刺。', 'Đi, ngồi hàng đầu! …Ngồi thứ hai thôi, đầu tiên có gai.', 'happy']] },
  party: { bg: 'gongyuan2', min: 420, low: 1, cast: [['mto2', 0, 38], ['yad', -1], ['cis', 1]], s: [
    ['mto', '小鱼游到最高的地方，看见……', 'Cá nhỏ bơi tới chỗ cao nhất, và nhìn thấy…', 'idle'],
    ['yad', '音乐别停！他眼睛要关了！', 'Đừng tắt nhạc! Mắt ông ấy sắp nhắm rồi!', 'shock'],
    ['cis', '爷爷，我来帮忙！它看见月亮在水里！', 'Ông ơi, để cháu giúp! Nó thấy mặt trăng ở trong nước!', 'happy'],
    ['mto', '对！它一直往高的地方游，可是月亮一直在它家里。', 'Đúng! Nó cứ bơi lên mãi, mà mặt trăng thì vẫn luôn ở nhà nó.', 'happy'],
    ['cis', '那它回家了吗？', 'Thế nó có về nhà không ạ?', 'idle'],
    ['mto', '它去了新的大海。那里的水里，也有一个月亮。是同一个。', 'Nó tới một vùng biển mới. Trong nước ở đó cũng có một mặt trăng. Vẫn là mặt trăng ấy.', 'happy'],
    ['', '讲完了。没有一个孩子离开。', 'Kể xong rồi. Không một đứa trẻ nào ra về.'],
    ['mto', '……你们怎么不走？', '…Sao các cháu không về?', 'worry'],
    ['cis', '等下一个啊！', 'Chờ chuyện tiếp theo chứ ạ!', 'happy'],
    ['xin', '讲鱼饼的！', 'Chuyện chả cá đi ạ!', 'happy']
  ] },
  mails: [
    { who: 'yad', d: 1, s: [['昨天的结尾{特别}好，我哭湿了三块毛巾。', 'Đoạn kết hôm qua đặc biệt hay, bác khóc ướt ba cái khăn.'], ['现在爷爷先跟我{锻炼}，再讲故事。', 'Giờ ông Cú tập thể dục với bác trước rồi mới kể chuyện.'], ['他跳得很慢，可是头转得{更}快。', 'Ông ấy nhảy chậm lắm, nhưng đầu thì xoay nhanh hơn.'], ['{音乐}我放到九点，电池买了一箱。', 'Nhạc bác mở tới chín giờ, pin mua cả thùng.']] },
    { who: 'cis', d: 3, s: [['我{离开}那天，爷爷送我一副没有镜片的眼镜。', 'Hôm em đi, ông tặng em một cái kính không có tròng.'], ['他说：“戴上它，你就能{讲}故事了。”', 'Ông bảo: “Đeo vào là cháu kể chuyện được.”'], ['昨天在新家楼下，我{突然}站起来讲了小鱼。', 'Hôm qua ở dưới lầu nhà mới, em bỗng đứng dậy kể chuyện cá nhỏ.'], ['讲完以后，有人来找我{聊天}了！', 'Kể xong thì có bạn tới trò chuyện với em!']] },
    { who: 'mto', d: 7, s: [['这封信是我自己写的，请{帮忙}看看，有没有错的字。', 'Thư này ông tự viết, nhờ các cháu xem giúp có sai chữ nào không.'], ['鸭大妈教我写字，我每天学五个，现在能看{清楚}菜单了。', 'Bác Vịt dạy ông viết chữ, mỗi ngày học năm chữ, giờ ông đọc rõ thực đơn rồi.'], ['我终于{明白}了：那本书里写的真的是白菜。', 'Cuối cùng ông cũng hiểu ra: quyển sách đó viết về cải thảo thật.'], ['我太太在最后一页写着：“讲你自己的故事吧。”她早就知道了。', 'Ở trang cuối, bà nhà ông viết: “Hãy kể câu chuyện của chính ông.” Bà biết từ lâu rồi.']] }
  ]
};
