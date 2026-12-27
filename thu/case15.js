'use strict';
/* ===== Vụ 15: Cái bụng biết hắt hơi ===== cách viết xem case1.js.
   Theo HSK Standard Course 3, bài 5: đủ 13 từ mới, tất cả đều là thẻ của vụ này. 12 từ khai báo dưới đây; 裙子 đã khai báo ở vụ trước.
   Ngữ pháp của bài lồng trong lời thoại: …了 (thay đổi), 越来越…, 越…越… */
Object.assign(WORD, {
  发烧: { py: 'fā shāo', vi: 'sốt', art: 'fashao' }, 为: { py: 'wèi', vi: 'vì, cho (ai đó)', art: 'weile' }, 照顾: { py: 'zhào gù', vi: 'chăm sóc', art: 'zhaogu' },
  用: { py: 'yòng', vi: 'dùng', art: 'yongshou' }, 感冒: { py: 'gǎn mào', vi: 'cảm lạnh', art: 'ganmao' }, 季节: { py: 'jì jié', vi: 'mùa (trong năm)', art: 'jijie' },
  当然: { py: 'dāng rán', vi: 'đương nhiên', art: 'dangran' }, 春天: { py: 'chūn tiān', vi: 'mùa xuân', art: 'chuntian' }, 夏天: { py: 'xià tiān', vi: 'mùa hè', art: 'xiatian' },
  草: { py: 'cǎo', vi: 'cỏ', art: 'xiaocao' }, 最近: { py: 'zuì jìn', vi: 'gần đây, dạo này', art: 'zuijin' }, 越: { py: 'yuè', vi: '(越…越…) càng… càng…', art: 'yueyue' }
});
Object.assign(NAME, { dai: ['袋鼠阿姨', 'Cô Chuột Túi'], hem: ['河马老师', 'Thầy Hà Mã'], dou: ['豆豆', 'Đậu Đậu'] });

CASES[15] = {
  title: '我最近越来越胖了', vi: 'Cái bụng biết hắt hơi (Bài 5)', day: 112, wd: 4, min: 125,
  words: ['最近', '越', '裙子', '发烧', '感冒', '照顾', '用', '为', '当然', '草', '季节', '春天', '夏天'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], home: ['阿姨家', 'Nhà cô Chuột Túi', 'dai', 'daijia'], ban: ['幼儿园', 'Nhà trẻ', 'hem', 'youer'], cao: ['草地', 'Bãi cỏ', 'dou', 'caodi'] },
  first: 'home', unlock: 'dai照顾', unlockVi: 'Mở thêm hai nơi: nhà trẻ và bãi cỏ', culprit: 'cao', need: { f: ['dai照顾', 'homecheng', 'banxin', 'hem感冒', 'caolan'], w: ['照顾', '感冒'] },
  intro: [
    ['xin', '这封信上有鼻涕……', 'Lá thư này dính nước mũi…', 'worry'],
    ['ni', '那是汤。', 'Đó là nước canh.'],
    ['xin', '汤我就不怕了！', 'Canh thì tớ không sợ!', 'happy']
  ],
  letterFrom: 'dai',
  letter: [
    ['dai', '我最近越来越胖了！', 'Dạo này tôi càng ngày càng béo!'],
    ['dai', '星期一我发烧了，一直在家睡觉。我越吃越少，可是每天重一斤！', 'Thứ hai tôi bị sốt, cứ ở nhà ngủ suốt. Tôi càng ăn càng ít, vậy mà mỗi ngày nặng thêm một cân ta!'],
    ['dai', '夏天的裙子也穿不上了。', 'Váy mùa hè cũng mặc không vừa nữa.'],
    ['dai', '还有一件奇怪的事：我的肚子会打喷嚏。春天都过去了，这个季节不应该这样啊。', 'Còn một chuyện lạ nữa: bụng tôi biết hắt hơi. Mùa xuân qua rồi, mùa này đâu thể như thế.'],
    ['dai', '我一个人能照顾自己，可是请来看看：我是不是病得很重？', 'Tôi tự chăm mình được, nhưng xin tới xem giúp: có phải tôi bệnh nặng lắm không?']
  ],
  q1: { q: '袋鼠阿姨觉得什么很奇怪？', vi: 'Cô Chuột Túi thấy điều gì kỳ lạ?', a: ['她吃得很少，可是越来越重。', '她吃得很多，可是越来越瘦。', '她的裙子不见了。'] },
  go: [['xin', '当然要去看看！我的肚子只会叫，不会打喷嚏。', 'Đương nhiên phải tới xem! Bụng tớ chỉ biết kêu chứ không biết hắt hơi.', 'happy']],

  home: {
    hi: [['dai', '请进……别离我太近，我还在发烧。', 'Mời vào… đừng lại gần tôi quá, tôi vẫn đang sốt.', 'sad'], ['', '阿嚏！', 'Hắt xì!'], ['xin', '刚才是谁？！', 'Vừa rồi là ai thế?!', 'shock'], ['dai', '是我的肚子。你看，它也感冒了。我用被子盖着它，它还是打喷嚏。', 'Là bụng tôi đấy. Thấy chưa, nó cũng bị cảm rồi. Tôi dùng chăn đắp cho nó mà nó vẫn hắt hơi.', 'worry']],
    again: ['dai', '你们随便坐。我……我又困了。', 'Các cháu cứ ngồi tự nhiên. Tôi… tôi lại buồn ngủ rồi.', 'sad'],
    ask: {
      最近: ['您最近吃了什么？', 'Dạo này cô ăn gì ạ?', [['dai', '只喝了点儿汤。奇怪，我每次醒，汤都是热的。', 'Chỉ uống chút canh. Lạ là lần nào tỉnh dậy canh cũng nóng.', 'idle'], ['ni', '是谁做的？', 'Ai nấu ạ?'], ['dai', '……我以为是我自己做的。发烧的时候，记不清楚。', '…Tôi cứ nghĩ là mình tự nấu. Lúc sốt thì nhớ không rõ.', 'worry']]],
      越: ['越来越重？每天都重一样多吗？', 'Càng ngày càng nặng? Ngày nào cũng tăng như nhau ạ?', [['dai', '星期一重一斤，星期二两斤，星期三三斤。今天早上是四斤！', 'Thứ hai nặng thêm một cân, thứ ba hai cân, thứ tư ba cân. Sáng nay là bốn cân!', 'worry'], ['dai', '可是刚才又只有三斤了。', 'Nhưng vừa nãy lại chỉ còn ba cân.', 'idle'], ['xin', '半天瘦了一斤？教教我！', 'Nửa ngày gầy đi một cân? Dạy tớ với!', 'shock']]],
      裙子: ['这条裙子您什么时候买的？', 'Cái váy này cô mua lúc nào ạ?', [['dai', '去年夏天，幼儿园的孩子们选的。上个星期还能穿呢。', 'Hè năm ngoái, bọn trẻ ở nhà trẻ chọn cho. Tuần trước còn mặc vừa cơ mà.', 'sad']]],
      发烧: ['您现在还发烧吗？', 'Giờ cô còn sốt không ạ?', [['dai', '好一点儿了。我头上总是有一块凉毛巾，一直是凉的。', 'Đỡ nhiều rồi. Trên trán tôi lúc nào cũng có cái khăn mát, mát suốt.', 'idle'], ['xin', '五分钟就热了，怎么会一直是凉的？', 'Năm phút là nó nóng lên rồi, sao mát suốt được?', 'worry']]],
      感冒: ['肚子真的会感冒吗？', 'Bụng cũng bị cảm được thật ạ?', [['dai', '以前不会。可是现在它会打喷嚏，晚上还会笑。', 'Trước thì không. Nhưng giờ nó biết hắt hơi, ban đêm còn biết cười nữa.', 'worry'], ['xin', '会笑？！', 'Biết cười á?!', 'shock']]],
      照顾: ['有人照顾您吗？', 'Có ai chăm sóc cô không ạ?', [['dai', '没有。我在幼儿园工作，每天照顾孩子们。大家很忙，不用为我担心。', 'Không có. Tôi làm ở nhà trẻ, ngày nào cũng chăm bọn trẻ. Mọi người bận lắm, không cần lo cho tôi.', 'idle'], ['dai', '你们可以去问问河马老师。豆豆最近常常在草地上，也可以问问他。', 'Các cháu có thể hỏi thầy Hà Mã. Đậu Đậu dạo này hay ở bãi cỏ, hỏi em ấy cũng được.', 'idle']]],
      用: ['您用这个大口袋做什么？', 'Cô dùng cái túi to này làm gì ạ?', [['dai', '以前用来放我儿子。他长大了，去别的城市工作了，现在是空的。', 'Trước kia dùng để đựng con trai tôi. Nó lớn rồi, đi thành phố khác làm, giờ thì trống.', 'sad'], ['ni', '您最近看过里面吗？', 'Dạo này cô có nhìn vào trong không ạ?'], ['dai', '没有。医生让我盖好肚子，别打开。', 'Không. Bác sĩ dặn phải đắp bụng cho kín, đừng mở ra.', 'idle']]],
      为: ['您为谁做了这么多小帽子？', 'Cô làm nhiều mũ nhỏ thế này cho ai ạ?', [['dai', '为孩子们。夏天太阳大，他们的头又小又热。', 'Cho bọn trẻ. Mùa hè nắng gắt, đầu chúng nó vừa nhỏ vừa nóng.', 'happy']]],
      当然: ['您想孩子们吗？', 'Cô có nhớ bọn trẻ không?', [['dai', '当然想！可是我不能去，他们会感冒的。', 'Đương nhiên là nhớ! Nhưng tôi không tới được, chúng nó sẽ lây cảm mất.', 'sad']]],
      草: ['您的床上怎么有草？', 'Sao trên giường cô có cỏ ạ?', [['dai', '草？我四天没出去了……', 'Cỏ á? Bốn hôm nay tôi có ra ngoài đâu…', 'worry']]],
      季节: ['您每个季节都会生病吗？', 'Mùa nào cô cũng ốm ạ?', [['dai', '不会。我十年没生病了，孩子们都说我是铁做的。', 'Không. Mười năm nay tôi chưa ốm lần nào, bọn trẻ bảo tôi làm bằng sắt.', 'happy']]],
      春天: ['春天的时候幼儿园忙吗？', 'Mùa xuân nhà trẻ có bận không ạ?', [['dai', '很忙。春天来了五只小鸡，每天哭着找妈妈。我就把他们放在口袋里，走来走去。', 'Bận lắm. Mùa xuân có năm bé gà con mới tới, ngày nào cũng khóc đòi mẹ. Tôi bèn cho chúng vào túi rồi đi đi lại lại.', 'happy']]],
      夏天: ['夏天您想做什么？', 'Mùa hè cô muốn làm gì ạ?', [['dai', '穿上裙子，带孩子们去草地上吃西瓜。可是现在……', 'Mặc váy vào, dẫn bọn trẻ ra bãi cỏ ăn dưa hấu. Nhưng giờ thì…', 'sad']]]
    },
    look: {
      cheng: { art: 'tizhong', t: [['', '墙上写着：一、二、三、四。旁边有一个新的“三”。', 'Trên tường ghi: một, hai, ba, bốn. Bên cạnh có một số “ba” mới viết.'], ['ni', '刚才有一斤出去了。', 'Vừa nãy có một cân đi ra ngoài.'], ['xin', '一斤自己会走路？', 'Một cân mà tự biết đi á?', 'shock']] },
      tang: { art: 'maojin', t: [['', '桌子上有一碗热的草汤和一块湿毛巾。碗的旁边有一根很小的黄色羽毛。', 'Trên bàn có bát canh cỏ nóng và một cái khăn ướt. Cạnh bát có một sợi lông vũ màu vàng bé xíu.'], ['xin', '不是我的，我是蓝色的！', 'Không phải của tớ, tớ màu xanh cơ!', 'worry']] }
    }
  },
  ban: {
    hi: [['hem', '小点儿声，孩子们在睡觉。……其实只有一个孩子了。', 'Nói khẽ thôi, bọn trẻ đang ngủ. …Thật ra chỉ còn một bé.', 'sad'], ['hem', '最近是感冒的季节，每天少一个。', 'Dạo này là mùa cảm cúm, mỗi ngày vắng thêm một bé.', 'worry']],
    again: ['hem', '五张小床，四张是空的。', 'Năm cái giường nhỏ, bốn cái trống.', 'sad'],
    ask: {
      最近: ['最近哪些孩子没来？', 'Dạo này những bé nào nghỉ ạ?', [['hem', '星期一豆豆没来，星期二又少了一个，今天四个都没来。都是小鸡。', 'Thứ hai Đậu Đậu nghỉ, thứ ba vắng thêm một bé, hôm nay cả bốn bé đều nghỉ. Toàn là gà con.', 'worry']]],
      越: ['孩子越少，您越轻松吧？', 'Càng ít trẻ thì thầy càng nhàn chứ ạ?', [['hem', '不，越安静我越难过。我昨天给椅子讲了一个小时的故事。', 'Không, càng yên tĩnh thầy càng buồn. Hôm qua thầy kể chuyện cho mấy cái ghế nghe suốt một tiếng.', 'sad']]],
      裙子: ['您见过袋鼠阿姨的裙子吗？', 'Thầy thấy cái váy của cô Chuột Túi chưa ạ?', [['hem', '黄色的那条？孩子们说像太阳。他们一看见就跑过去。', 'Cái màu vàng ấy hả? Bọn trẻ bảo giống mặt trời. Cứ thấy là chạy ào tới.', 'happy']]],
      发烧: ['您去看过发烧的阿姨吗？', 'Thầy tới thăm cô đang sốt chưa ạ?', [['hem', '我去过，可是门太小，我进不去。我就在外面唱了一首歌。', 'Thầy có tới, nhưng cửa nhỏ quá, thầy vào không lọt. Thầy bèn đứng ngoài hát một bài.', 'sad']]],
      感冒: ['小鸡们真的感冒了吗？', 'Bọn gà con cảm thật ạ?', [['hem', '信上是这么写的：“我感冒了，不能来。”四封信，都是一样的字。', 'Trong thư viết thế: “Em bị cảm, không tới được.” Bốn lá thư, chữ giống hệt nhau.', 'idle'], ['ni', '妈妈们知道吗？', 'Các mẹ có biết không ạ?'], ['hem', '他们是一个妈妈。她说：“他们每天早上都去幼儿园啊！”', 'Chúng nó cùng một mẹ. Chị ấy bảo: “Sáng nào chúng nó cũng đi nhà trẻ mà!”', 'shock']]],
      照顾: ['以前谁照顾这些孩子？', 'Trước đây ai chăm các bé ạ?', [['hem', '袋鼠阿姨。她病了，孩子们都问：“现在谁照顾阿姨？”', 'Cô Chuột Túi. Cô ấy ốm, bọn trẻ đều hỏi: “Giờ ai chăm cô ạ?”', 'idle'], ['hem', '我说：“大人不用照顾。”……他们都不说话了。', 'Thầy bảo: “Người lớn không cần chăm đâu.” …Thế là chúng nó im hết.', 'worry']]],
      用: ['您用这个铃做什么？', 'Thầy dùng cái chuông này làm gì ạ?', [['hem', '用它叫孩子们吃饭。以前一响，五只小鸡就排成一条线。', 'Dùng để gọi bọn trẻ ăn cơm. Trước đây cứ rung là năm bé gà xếp thành một hàng.', 'happy']]],
      为: ['您为什么事这么担心？', 'Thầy lo chuyện gì thế ạ?', [['hem', '为每个空椅子担心。你看，它们也很想孩子。', 'Lo cho từng cái ghế trống. Em xem, chúng nó cũng nhớ bọn trẻ lắm.', 'sad']]],
      当然: ['小鸡们喜欢袋鼠阿姨吗？', 'Bọn gà con có thích cô Chuột Túi không ạ?', [['hem', '当然！他们叫我“老师”，叫她“家”。', 'Đương nhiên! Chúng nó gọi thầy là “thầy”, còn gọi cô ấy là “nhà”.', 'idle']]],
      草: ['孩子们学过草的名字吗？', 'Bọn trẻ học tên các loại cỏ chưa ạ?', [['hem', '学过。上个月我教他们：“这种草，发烧的时候可以喝。”', 'Học rồi. Tháng trước thầy dạy: “Loại cỏ này, lúc sốt có thể nấu nước uống.”', 'happy'], ['xin', '……上个月的课，他们记得很清楚。', '…Bài tháng trước mà chúng nó nhớ kỹ thật.', 'idle']]],
      季节: ['您最喜欢哪个季节？', 'Thầy thích mùa nào nhất ạ?', [['hem', '下雨的季节。水越多，我越漂亮。', 'Mùa mưa. Nước càng nhiều thầy càng đẹp.', 'happy']]],
      春天: ['春天的时候，小鸡们是什么样的？', 'Hồi mùa xuân bọn gà con thế nào ạ?', [['hem', '刚来的时候都在哭。只有在袋鼠阿姨的口袋里，他们才不哭。', 'Lúc mới tới đứa nào cũng khóc. Chỉ khi ở trong túi của cô Chuột Túi chúng nó mới nín.', 'idle']]],
      夏天: ['夏天幼儿园有什么活动？', 'Mùa hè nhà trẻ có hoạt động gì ạ?', [['hem', '去草地吃西瓜。袋鼠阿姨要是不来，我一个人拿不了五只小鸡。', 'Ra bãi cỏ ăn dưa hấu. Cô Chuột Túi mà không tới thì một mình thầy không trông nổi năm bé gà.', 'worry']]]
    },
    look: {
      xin: { art: 'qingjia', t: [['', '四封信，都写着“我感冒了”。字的样子很奇怪，像是用脚写的。', 'Bốn lá thư, lá nào cũng viết “Em bị cảm”. Nét chữ rất lạ, như viết bằng chân.'], ['xin', '我也是用脚写字的，可是我写得好看。', 'Tớ cũng viết bằng chân, nhưng tớ viết đẹp hơn.', 'happy']] },
      gou: { art: 'guagou', t: [['', '墙上有五个小包的位置，只有一个包在。', 'Trên tường có chỗ treo năm cái cặp nhỏ, chỉ còn một cái.'], ['ni', '星期一少一个，今天少四个。一、二、三、四……', 'Thứ hai thiếu một, hôm nay thiếu bốn. Một, hai, ba, bốn…']] }
    }
  },
  cao: {
    hi: [['dou', '这棵不是，这棵也不是……啊！', 'Cây này không phải, cây này cũng không phải… Á!', 'worry'], ['xin', '豆豆？你不是感冒了吗？', 'Đậu Đậu? Không phải em đang bị cảm à?', 'idle'], ['dou', '对！我、我用草擦鼻子！', 'Đúng ạ! Em, em dùng cỏ lau mũi!', 'shock']],
    again: ['dou', '我很忙，他们在等……没有人在等！', 'Em bận lắm, các bạn đang chờ… không có ai chờ hết!', 'worry'],
    ask: {
      最近: ['你最近每天都来这儿吗？', 'Dạo này ngày nào em cũng tới đây à?', [['dou', '不是每天！我们一人一天，今天是我。……我是说，今天我是我！', 'Không phải ngày nào cũng tới! Mỗi đứa một ngày, hôm nay là em. …Ý em là, hôm nay em là em!', 'shock']]],
      越: ['你怎么越说越快？', 'Sao em càng nói càng nhanh thế?', [['dou', '因为我、我越着急越快，汤要凉了……没有汤！', 'Tại em, em càng cuống càng nhanh, canh sắp nguội rồi… không có canh nào hết!', 'worry']]],
      裙子: ['你见过那条黄裙子吗？', 'Em thấy cái váy vàng đó chưa?', [['dou', '是我选的！跟我一个颜色！阿姨穿上，我就找得到她。', 'Em chọn đấy! Cùng màu với em! Cô mặc vào là em tìm thấy cô ngay.', 'happy']]],
      发烧: ['你怎么知道阿姨发烧了？', 'Sao em biết cô bị sốt?', [['dou', '她的肚子里很热……不是！是我想的！', 'Trong bụng cô nóng lắm… không phải! Là em đoán!', 'shock']]],
      感冒: ['你感冒几天了？', 'Em cảm mấy ngày rồi?', [['dou', '四天！……三天？你说几天好？', 'Bốn ngày! …Ba ngày? Anh bảo mấy ngày thì được?', 'worry']]],
      照顾: ['谁在照顾你？', 'Ai đang chăm em?', [['dou', '我不用照顾！我已经五个月大了，是我照顾……', 'Em không cần ai chăm! Em năm tháng tuổi rồi, là em chăm…', 'happy'], ['ni', '你照顾谁？', 'Em chăm ai?'], ['dou', '……照顾草。', '…Chăm cỏ ạ.', 'shock']]],
      用: ['你用这些草做什么？', 'Em dùng chỗ cỏ này làm gì?', [['dou', '做汤！老师说……老师没说！', 'Nấu canh! Thầy bảo… thầy không bảo gì hết!', 'worry']]],
      为: ['你为谁做汤？', 'Em nấu canh cho ai?', [['dou', '为……为我的肚子。', 'Cho… cho cái bụng của em.', 'worry'], ['xin', '他的肚子还没有我的脚大。', 'Bụng em ấy còn chưa to bằng chân tớ.', 'idle']]],
      当然: ['你会一个人回家吗？', 'Em có biết tự về nhà không?', [['dou', '当然会！跳上窗户，走过桌子，再跳进……家里。', 'Đương nhiên là biết! Nhảy lên cửa sổ, đi qua cái bàn, rồi nhảy vào… nhà.', 'idle'], ['ni', '你家的门在窗户上？', 'Cửa nhà em nằm trên cửa sổ à?']]],
      草: ['这是什么草？', 'Đây là cỏ gì?', [['dou', '发烧的时候喝的！很苦，所以要放一点儿糖。阿姨怕苦。', 'Loại để uống lúc sốt ạ! Đắng lắm nên phải cho chút đường. Cô sợ đắng.', 'happy'], ['dou', '……我不认识阿姨。', '…Em không quen cô nào hết.', 'shock']]],
      季节: ['这个季节草多吗？', 'Mùa này cỏ có nhiều không?', [['dou', '很多！草比我高，没有人看得见我。你们怎么看见的？', 'Nhiều lắm! Cỏ cao hơn em, chẳng ai thấy em. Sao các anh thấy được?', 'worry']]],
      春天: ['春天你刚来幼儿园，对吗？', 'Mùa xuân em mới vào nhà trẻ đúng không?', [['dou', '对，我每天都哭。阿姨把我放在口袋里，说：“听，这是我的心。”', 'Vâng, ngày nào em cũng khóc. Cô cho em vào túi rồi bảo: “Nghe này, đây là tim cô.”', 'sad'], ['dou', '我听着听着，就不哭了。', 'Em nghe một lúc là hết khóc.', 'idle']]],
      夏天: ['夏天你想跟谁去玩儿？', 'Mùa hè em muốn đi chơi với ai?', [['dou', '跟阿姨！所以她要快点儿好！', 'Với cô ạ! Nên cô phải mau khỏi!', 'sad']]]
    },
    look: {
      lan: { art: 'lanzi', t: [['', '一个小篮子，里面放着草、糖和一块干净的毛巾。', 'Một cái giỏ nhỏ, bên trong có cỏ, đường và một cái khăn sạch.'], ['xin', '感冒的人带这么多东西？', 'Người bị cảm mà mang theo nhiều đồ thế này á?', 'worry']] },
      yin: { art: 'zhuayin', t: [['', '地上有很小的脚印，从草地一直到袋鼠阿姨家的窗户。', 'Dưới đất có dấu chân rất nhỏ, đi từ bãi cỏ thẳng tới cửa sổ nhà cô Chuột Túi.'], ['xin', '这条小路真忙！', 'Con đường nhỏ này bận rộn thật!', 'shock']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { dai: [['我头疼，想不起来。', 'Tôi nhức đầu, nghĩ không ra.'], ['这个我不知道。你喝汤吗？', 'Cái này tôi không biết. Cháu uống canh không?']], hem: [['这个我没教过。', 'Cái này thầy chưa dạy.'], ['我也不清楚，孩子们可能知道。', 'Thầy cũng không rõ, có khi bọn trẻ lại biết.']], dou: [['我才五个月！', 'Em mới năm tháng tuổi thôi!'], ['我不知道！真的不知道！这个是真的！', 'Em không biết! Không biết thật! Cái này là thật!']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['dai照顾', ['xin', '问问阿姨，有没有人照顾她。', 'Hỏi cô xem có ai chăm sóc cô không.', 'idle']],
    ['homecheng', ['xin', '阿姨家的墙上写着数字，我们去看看。', 'Trên tường nhà cô có ghi mấy con số, mình tới xem đi.', 'idle']],
    ['banxin', ['xin', '幼儿园的墙上有几封信，看看谁写的。', 'Trên tường nhà trẻ có mấy lá thư, xem ai viết đi.', 'idle']],
    ['hem感冒', ['xin', '小鸡们真的感冒了吗？问问河马老师。', 'Bọn gà con cảm thật không nhỉ? Hỏi thầy Hà Mã xem.', 'idle']],
    ['caolan', ['xin', '豆豆的篮子里放着什么？去草地看看。', 'Trong giỏ của Đậu Đậu có gì nhỉ? Ra bãi cỏ xem đi.', 'idle']]
  ],
  goTo: ['xin', '去找豆豆！慢慢走，别踩到他！', 'Đi tìm Đậu Đậu! Đi chậm thôi, kẻo giẫm phải em ấy!', 'happy'],
  think: {
    start: [['xin', '阿姨不吃东西也变重，小鸡一天比一天少。这是两件事吧？', 'Cô không ăn mà vẫn nặng thêm, gà con thì mỗi ngày một vắng. Đây là hai chuyện khác nhau nhỉ?', 'worry'], ['ni', '是一件事。', 'Là một chuyện thôi.']],
    a: ['没来的小鸡越多，阿姨就{越}重。', 'Gà con nghỉ càng nhiều thì cô càng nặng.'],
    pick: { q: '小鸡们的信上写的是什么？他们其实去做什么了？', vi: 'Thư của bọn gà con viết là bị gì, và thật ra các bé đi làm gì?', ok: ['感冒', '照顾'] },
    b: [['信不是妈妈写的，是小鸡{用}脚写的。', 'Thư không phải mẹ viết, mà gà con viết bằng chân.'], ['阿姨{发烧}了，一直在睡觉，什么也不知道。', 'Cô bị sốt, cứ ngủ suốt nên chẳng biết gì.']],
    end: [['xin', '一只小鸡一斤，四只就是四斤！口袋不是空的！', 'Một bé gà một cân, bốn bé là bốn cân! Cái túi không hề trống!', 'shock']]
  },
  truth: [
    ['ni', '豆豆，汤要凉了。我们一起回“家”吧。', 'Đậu Đậu, canh sắp nguội rồi. Mình cùng về “nhà” nhé.'],
    ['dou', '……你们都知道了？', '…Các anh biết hết rồi ạ?', 'sad'],
    ['', '他们回到阿姨家。口袋动了一下，三个黄色的小头出来了。', 'Họ về tới nhà cô. Cái túi động đậy, ba cái đầu nhỏ màu vàng ló ra.', '', 'xiaoji'],
    ['dai', '啊？！我的肚子有眼睛！', 'Hả?! Bụng tôi có mắt!', 'shock'],
    ['dou', '老师说大人不用照顾。可是阿姨一个人在家，谁为她做汤？', 'Thầy bảo người lớn không cần chăm. Nhưng cô ở nhà một mình, ai nấu canh cho cô ạ?', 'sad'],
    ['dou', '第一天只有我。毛巾太大，我一个人拿不动。第二天就来了两个……', 'Ngày đầu chỉ có em. Khăn to quá, một mình em bê không nổi. Ngày thứ hai thì có hai đứa…', 'worry'],
    ['dou', '你一醒，我们就跳到口袋里。里面跟春天的时候一样，听得见你的心。', 'Cứ lúc cô tỉnh là bọn em nhảy vào túi. Trong đó vẫn như hồi mùa xuân, nghe được tim cô.', 'idle'],
    ['dai', '所以汤是热的，毛巾是凉的……', 'Thảo nào canh thì nóng, khăn thì mát…', 'sad'],
    ['hem', '孩子们，我说错了。大人当然也要人照顾。', 'Các em, thầy nói sai rồi. Người lớn đương nhiên cũng cần được chăm.', 'sad'],
    ['dai', '我没有胖！', 'Tôi không béo!', 'happy'],
    ['', '阿嚏！阿嚏！阿嚏！', 'Hắt xì! Hắt xì! Hắt xì!'],
    ['xin', '……现在他们真的感冒了。', '…Giờ thì chúng nó bị cảm thật rồi.', 'worry']
  ],
  q2: { q: '阿姨为什么越来越重？', vi: 'Vì sao cô ngày càng nặng?', a: ['每天多一只小鸡在她的口袋里照顾她。', '她晚上起来吃了很多东西。', '她的裙子越来越重。'] },
  write: [['dai', '四只小鸡都病了，在家里哭呢。帮我给他们写封信吧。', 'Bốn bé gà ốm cả rồi, đang khóc ở nhà. Giúp tôi viết thư cho các bé nhé.', 'sad']],
  reply: { who: 'dai', to: '亲爱的小鸡们：', from: '袋鼠阿姨', s: [['谢谢你们{为}我做的草汤。', 'Cảm ơn các con đã nấu canh cỏ cho cô.'], ['我不{发烧}了，也不胖。', 'Cô hết sốt rồi, cũng không béo.'], ['现在你们{感冒}了，要多喝水。', 'Giờ các con bị cảm, phải uống nhiều nước.'], ['下次别{用}脚写信，老师看得出来。', 'Lần sau đừng viết thư bằng chân, thầy nhìn ra đấy.'], ['这次{当然}是我来照顾你们。', 'Lần này đương nhiên là cô chăm các con.']] },
  night: [['xin', '要是我病了，你会照顾我吗？', 'Nếu tớ ốm, cậu có chăm tớ không?', 'idle'], ['ni', '当然。', 'Đương nhiên.'], ['xin', '阿嚏！……我是不是病了？有没有蛋糕？', 'Hắt xì! …Có phải tớ ốm rồi không? Có bánh kem không?', 'happy']],
  recall: { hi: [['xin', '快点儿！今天大家都去草地吃西瓜！', 'Nhanh lên! Hôm nay mọi người ra bãi cỏ ăn dưa hấu!', 'happy'], ['ni', '小鸡们都好了？', 'Bọn gà con khỏi hết rồi à?'], ['xin', '听见“西瓜”就好了。', 'Nghe thấy “dưa hấu” là khỏi luôn.', 'happy']], s: [['阿姨{最近}没有胖。', 'Dạo này cô không hề béo lên.'], ['小鸡们在口袋里{照顾}她。', 'Bọn gà con ở trong túi chăm sóc cô.'], ['豆豆用{草}做汤。', 'Đậu Đậu dùng cỏ nấu canh.'], ['{春天}的时候，豆豆每天都哭。', 'Hồi mùa xuân, ngày nào Đậu Đậu cũng khóc.']], end: [['xin', '走！我要最大的那块！', 'Đi! Tớ muốn miếng to nhất!', 'happy']] },
  party: { bg: 'caodi2', min: 60, low: 1, cast: [['hem', 0, 38], ['dai2', -1], ['dou', 1]], s: [
    ['dai', '裙子穿上了！夏天来了！', 'Mặc vừa váy rồi! Mùa hè tới rồi!', 'happy'],
    ['dou', '阿姨像太阳！', 'Cô giống mặt trời!', 'happy'],
    ['hem', '来，排好！一、二、三、四……还有一个呢？', 'Nào, xếp hàng! Một, hai, ba, bốn… còn một bé nữa đâu?', 'worry'],
    ['dai', '……我怎么又重了一斤？', '…Sao tôi lại nặng thêm một cân thế này?', 'shock'],
    ['', '阿嚏！', 'Hắt xì!'],
    ['hem', '第五只！你又没感冒，在里面做什么？', 'Bé thứ năm! Con có bị cảm đâu, vào trong đó làm gì?', 'idle'],
    ['', '小鸡说：“他们都进去过，我也要去！”', 'Bé gà nói: “Các bạn ấy đều được vào rồi, con cũng muốn!”'],
    ['dai', '好，一人十分钟。', 'Được, mỗi bạn mười phút.', 'happy'],
    ['xin', '我呢？我也要！', 'Còn tớ? Tớ cũng muốn!', 'happy'],
    ['ni', '你太重了。', 'Cậu nặng quá rồi.']
  ] },
  mails: [
    { who: 'dou', d: 1, s: [['我不{感冒}了，今天是真的来幼儿园了。', 'Em hết cảm rồi, hôm nay em tới nhà trẻ thật đấy.'], ['老师教我{用}手写字，可是我没有手。', 'Thầy dạy em viết bằng tay, nhưng em có tay đâu.'], ['我们还是用脚写，{越}写越好看。', 'Bọn em vẫn viết bằng chân, càng viết càng đẹp.'], ['我{为}阿姨写了一张卡：“你是家。”', 'Em viết cho cô một tấm thiệp: “Cô là nhà.”']] },
    { who: 'hem', d: 3, s: [['{最近}五个孩子都来了，声音很大，我很高兴。', 'Dạo này cả năm bé đều tới, ồn ào lắm, thầy rất vui.'], ['我教了他们一课：大人也要{照顾}。', 'Thầy dạy các em một bài: người lớn cũng cần được chăm sóc.'], ['昨天我说有点儿累，五杯{草}茶就来了。', 'Hôm qua thầy bảo hơi mệt, thế là năm cốc trà cỏ tới liền.'], ['很苦，可是我{当然}都喝完了。', 'Đắng lắm, nhưng đương nhiên là thầy uống hết.']] },
    { who: 'dai', d: 7, s: [['我儿子听说我{发烧}，坐了一夜的火车回来了。', 'Con trai tôi nghe tin tôi sốt, đi tàu cả đêm về.'], ['他说：“妈妈，下个{季节}我还回来。”', 'Nó bảo: “Mẹ ơi, mùa sau con lại về.”'], ['{夏天}很热，我每天都穿那条裙子。', 'Mùa hè nóng lắm, ngày nào tôi cũng mặc cái váy đó.'], ['口袋里最近没有人，可是有一根黄色的羽毛。我没拿出来。', 'Trong túi dạo này không có ai, nhưng có một sợi lông vũ màu vàng. Tôi không lấy ra.']] }
  ]
};
