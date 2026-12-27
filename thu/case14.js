'use strict';
/* ===== Vụ 14: Cô gái đứng ở cửa ===== cách viết xem case1.js.
   Theo HSK Standard Course 3, bài 4: đủ 16 từ mới, tất cả đều là thẻ của vụ này. 5 từ thẻ mới khai báo dưới đây;
   11 từ còn lại (比赛 照片 年级 聪明 努力 回答 饿 蛋糕 年轻 认真 客人) đã khai báo ở vụ trước.
   Ngữ pháp của bài lồng trong lời thoại: 又…又…, V着 + V (笑着说, 站着吃) */
Object.assign(WORD, {
  超市: { py: 'chāo shì', vi: 'siêu thị', art: 'chaoshitu' }, 总是: { py: 'zǒng shì', vi: 'luôn luôn, lúc nào cũng', art: 'zongshi' }, 站: { py: 'zhàn', vi: 'đứng', art: 'zhanzhe' },
  热情: { py: 'rè qíng', vi: 'nhiệt tình, niềm nở', art: 'reqing' }, 又: { py: 'yòu', vi: 'lại; (又…又…) vừa… vừa…', art: 'youyou' }
});
Object.assign(NAME, { hud: ['虎店长', 'Cô Hổ'], gua: ['小青蛙', 'Ếch Con'], xmi: ['小米', 'Tiểu Mễ'] });

CASES[14] = {
  title: '她总是笑着跟客人说话', vi: 'Cô gái đứng ở cửa (Bài 4)', day: 106, wd: 5, min: 130,
  words: ['超市', '比赛', '客人', '总是', '站', '热情', '又', '照片', '年轻', '年级', '聪明', '努力', '认真', '回答', '饿', '蛋糕'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], shop: ['超市', 'Siêu thị', 'hud', 'chaoshi'], gate: ['门口', 'Trước cửa', 'gua', 'menkou'], back: ['库房', 'Kho hàng', 'xmi', 'kufang'] },
  first: 'shop', unlock: 'hud客人', unlockVi: 'Mở thêm hai nơi: trước cửa siêu thị và kho hàng', culprit: 'back', need: { f: ['hud客人', 'shoppiao', 'gateyin', 'gua回答', 'backbu'], w: ['照片', '年轻'] },
  intro: [
    ['xin', '今天的信里有一张票！是请我们看电影吗？', 'Trong thư hôm nay có một tấm phiếu! Mời mình đi xem phim à?', 'happy'],
    ['ni', '不是电影票，是比赛的票。', 'Không phải vé xem phim, là phiếu bầu của một cuộc thi.']
  ],
  letterFrom: 'hud',
  letter: [
    ['hud', '我是超市的店长。我们有一个比赛：客人觉得谁最热情，就写谁的名字。', 'Tôi là cửa hàng trưởng của siêu thị. Chỗ tôi có một cuộc thi: khách thấy ai niềm nở nhất thì viết tên người đó.'],
    ['hud', '七十八个客人写了一样的话：“站在门口的那个姐姐。”', 'Bảy mươi tám vị khách viết cùng một câu: “Chị gái đứng ở cửa.”'],
    ['hud', '他们说，她又年轻又漂亮，总是笑着跟客人说话。', 'Họ bảo cô ấy vừa trẻ vừa xinh, lúc nào cũng cười nói với khách.'],
    ['hud', '可是我们超市没有这个人！', 'Nhưng siêu thị chúng tôi làm gì có người này!'],
    ['hud', '明天早上要给她蛋糕，请帮我找到她。', 'Sáng mai phải trao bánh kem cho cô ấy, xin tìm giúp tôi.']
  ],
  q1: { q: '店长想找谁？', vi: 'Cô cửa hàng trưởng muốn tìm ai?', a: ['站在门口、总是笑着的那个姐姐。', '拿走蛋糕的客人。', '写错名字的七十八个人。'] },
  go: [['xin', '有蛋糕的事，我总是很认真，很努力！……我饿了。', 'Chuyện gì có bánh kem là tớ luôn rất nghiêm túc, rất chăm chỉ! …Tớ đói rồi.', 'happy']],

  shop: {
    hi: [['hud', '你们来了。坐。', 'Đến rồi à. Ngồi đi.', 'idle'], ['xin', '（她不笑的时候，我的毛都站起来了……）', '(Lúc cô ấy không cười, lông tớ dựng hết cả lên…)', 'worry']],
    again: ['hud', '问吧。我很忙。', 'Hỏi đi. Tôi bận lắm.', 'idle'],
    ask: {
      超市: ['这个超市开了多久了？', 'Siêu thị này mở bao lâu rồi ạ?', [['hud', '二十年了。我第一天就在这儿工作。', 'Hai mươi năm rồi. Tôi làm ở đây từ ngày đầu tiên.', 'idle']]],
      比赛: ['为什么要办这个比赛？', 'Sao lại tổ chức cuộc thi này ạ?', [['hud', '最近客人越来越多，我想知道是谁的功劳。反正不是我。', 'Dạo này khách ngày càng đông, tôi muốn biết là công của ai. Dù sao cũng không phải tôi.', 'sad']]],
      客人: ['哪个客人见过她？', 'Vị khách nào từng gặp cô ấy ạ?', [['hud', '门口那个小青蛙，每天放学都来。库房的小米也说见过她。', 'Bé ếch ngoài cửa kia, ngày nào tan học cũng tới. Tiểu Mễ trong kho cũng bảo từng gặp.', 'idle'], ['hud', '可是我一问小米，他就不回答。你们去问问吧。', 'Nhưng cứ hỏi Tiểu Mễ là cậu ấy không trả lời. Các cháu đi hỏi xem.', 'idle']]],
      总是: ['您总是在办公室里吗？', 'Lúc nào cô cũng ở trong văn phòng ạ?', [['hud', '总是。早上进去，晚上出来。门口什么样，我都忘了。', 'Lúc nào cũng vậy. Sáng vào, tối ra. Cửa trước trông thế nào tôi cũng quên rồi.', 'sad']]],
      站: ['谁应该站在门口？', 'Ai có nhiệm vụ đứng ở cửa ạ?', [['hud', '小米。可是没有一个客人写他的名字。奇怪。', 'Tiểu Mễ. Nhưng không một vị khách nào viết tên cậu ấy. Lạ thật.', 'worry']]],
      热情: ['您对客人热情吗？', 'Cô có niềm nở với khách không ạ?', [['hud', '我一笑，客人就跑。所以我不笑了。', 'Tôi mà cười là khách chạy. Nên tôi không cười nữa.', 'sad']]],
      又: ['您又要数票又要写信，累不累？', 'Cô vừa phải đếm phiếu vừa phải viết thư, có mệt không ạ?', [['hud', '又累又烦。数了三次，都是七十八。', 'Vừa mệt vừa bực. Đếm ba lần, lần nào cũng bảy mươi tám.', 'worry']]],
      照片: ['您有她的照片吗？', 'Cô có ảnh của cô ấy không ạ?', [['hud', '没有。墙上是我们每个人的照片，你看，没有一个是笑着的。', 'Không. Trên tường là ảnh từng người ở đây, cháu xem, chẳng có ai cười cả.', 'idle']]],
      年轻: ['您年轻的时候做什么工作？', 'Hồi trẻ cô làm việc gì ạ?', [['hud', '也站在门口。那时候超市很小，只有我一个人。', 'Cũng đứng ở cửa. Hồi đó siêu thị nhỏ xíu, chỉ có mình tôi.', 'idle'], ['hud', '有一天，老板给我照了一张很大的照片……不说了，太久了。', 'Có một hôm, ông chủ chụp cho tôi một tấm ảnh rất to… thôi, chuyện lâu rồi.', 'sad']]],
      年级: ['您的孩子上几年级？', 'Con cô học lớp mấy rồi ạ?', [['hud', '我没有孩子。这个超市就是我的孩子，今年二十年级。', 'Tôi không có con. Siêu thị này là con tôi, năm nay học lớp hai mươi.', 'idle']]],
      聪明: ['客人会不会写错了？', 'Có khi nào khách viết nhầm không ạ?', [['hud', '一个人写错，有可能。七十八个聪明的客人都写错，不可能。', 'Một người viết nhầm thì có thể. Bảy mươi tám vị khách thông minh cùng viết nhầm thì không thể.', 'idle']]],
      努力: ['您工作真努力！', 'Cô làm việc chăm chỉ thật!', [['hud', '努力了二十年，努力得忘了怎么笑。', 'Chăm chỉ hai mươi năm, chăm tới mức quên cả cách cười.', 'sad']]],
      认真: ['您认真地找过了吗？', 'Cô đã tìm kỹ chưa ạ?', [['hud', '早上我去门口看，门口一个人也没有。', 'Buổi sáng tôi ra cửa xem, ngoài cửa không có lấy một ai.', 'worry'], ['ni', '是昨天早上，还是今天早上？', 'Là sáng hôm qua hay sáng nay ạ?'], ['hud', '今天早上。昨天我说了，要请她来拿蛋糕。', 'Sáng nay. Hôm qua tôi có nói là sẽ mời cô ấy tới nhận bánh.', 'idle']]],
      回答: ['小米没有回答您吗？', 'Tiểu Mễ không trả lời cô ạ?', [['hud', '他只说：“她、她、她回家了。”说完就跑了。', 'Cậu ấy chỉ nói: “Cô, cô, cô ấy về nhà rồi.” Nói xong thì chạy mất.', 'worry']]],
      饿: ['您吃午饭了吗？看起来很饿。', 'Cô ăn trưa chưa ạ? Trông cô đói lắm.', [['hud', '我看起来总是很饿。这是我的脸，没办法。', 'Trông tôi lúc nào cũng như đang đói. Mặt tôi nó thế, đành chịu.', 'sad']]],
      蛋糕: ['蛋糕是什么样的？', 'Bánh kem trông thế nào ạ?', [['hud', '又大又甜，上面写着：“谢谢你站在这儿。”', 'Vừa to vừa ngọt, bên trên viết: “Cảm ơn bạn đã đứng ở đây.”', 'idle'], ['xin', '……我也站在这儿呢。', '…Tớ cũng đang đứng ở đây mà.', 'happy']]]
    },
    look: {
      piao: { art: 'xuanpiao', t: [['', '一个大盒子，里面都是票。有人写：“她从来不坐，也从来不生气！”', 'Một cái hộp to, bên trong toàn phiếu. Có người viết: “Chị ấy không bao giờ ngồi, cũng không bao giờ giận!”'], ['xin', '从来不坐？腿不疼吗？', 'Không bao giờ ngồi á? Chân không đau sao?', 'worry']] },
      qiang: { art: 'zhaopianqiang', t: [['', '墙上有很多照片。第一张的地方是空的，下面写着“二十年前”。', 'Trên tường có nhiều ảnh. Chỗ của tấm đầu tiên thì trống, bên dưới ghi “hai mươi năm trước”.'], ['xin', '第一张照片去哪儿了？', 'Tấm ảnh đầu tiên đi đâu mất rồi?', 'idle']] }
    }
  },
  gate: {
    hi: [['gua', '姐姐！……啊，不是姐姐。', 'Chị ơi! …A, không phải chị ấy.', 'sad'], ['xin', '你在等站在门口的那个姐姐吗？', 'Bạn đang chờ chị gái đứng ở cửa à?', 'idle'], ['gua', '对。我上三年级，姐姐又聪明又热情，我有问题都问她。', 'Vâng. Em học lớp ba, chị ấy vừa thông minh vừa niềm nở, có gì em cũng hỏi chị.', 'happy']],
    again: ['gua', '我再等五分钟。……再等十分钟。', 'Em chờ năm phút nữa. …Mười phút nữa.', 'sad'],
    ask: {
      超市: ['你每天都来超市吗？', 'Ngày nào em cũng tới siêu thị à?', [['gua', '每天！我不买东西，我来跟姐姐说话。', 'Ngày nào cũng tới! Em không mua gì đâu, em tới nói chuyện với chị.', 'happy']]],
      比赛: ['你写票了吗？', 'Em có viết phiếu không?', [['gua', '写了！我还画了她。你看，她的手总是这样。', 'Có! Em còn vẽ chị ấy nữa. Anh xem, tay chị ấy lúc nào cũng thế này.', 'happy'], ['ni', '……每天都一样？', '…Ngày nào cũng y hệt à?']]],
      客人: ['别的客人也喜欢她吗？', 'Khách khác cũng thích chị ấy à?', [['gua', '都喜欢！有一个爷爷每天跟她说半个小时的话，她一次也没走开。', 'Ai cũng thích! Có một ông ngày nào cũng nói chuyện với chị nửa tiếng, chị chưa bỏ đi lần nào.', 'happy']]],
      总是: ['她总是在门口吗？', 'Chị ấy lúc nào cũng ở cửa à?', [['gua', '总是在。下雨在，刮风也在。有一次风太大，她倒了，还笑着呢！', 'Lúc nào cũng ở. Mưa cũng ở, gió cũng ở. Có lần gió to quá, chị ngã ra mà vẫn cười!', 'happy'], ['xin', '倒了还笑着？！', 'Ngã mà vẫn cười á?!', 'shock']]],
      站: ['她站在哪儿？', 'Chị ấy đứng ở đâu?', [['gua', '就站在这儿，门的左边。我站在她前面，只到她的手。', 'Đứng ngay đây, bên trái cửa. Em đứng trước chị thì chỉ cao tới tay chị.', 'idle']]],
      热情: ['她真的那么热情吗？', 'Chị ấy niềm nở thế thật à?', [['gua', '真的！她记得每个人：“小青蛙，今天考试怎么样？”', 'Thật! Chị nhớ từng người một: “Ếch Con, hôm nay thi thế nào?”', 'happy']]],
      又: ['她今天又没来吗？', 'Hôm nay chị ấy lại không tới à?', [['gua', '不是“又”，是第一次！以前她一天也没休息过。', 'Không phải “lại”, là lần đầu tiên! Trước giờ chị chưa nghỉ ngày nào.', 'sad']]],
      照片: ['你跟她照过照片吗？', 'Em chụp ảnh với chị ấy bao giờ chưa?', [['gua', '照过。奇怪的是，照片里我很清楚，她有点儿……平。', 'Rồi. Lạ là trong ảnh em thì rõ, còn chị ấy trông hơi… phẳng.', 'worry']]],
      年轻: ['她多大了？', 'Chị ấy bao nhiêu tuổi?', [['gua', '很年轻！我妈妈说，她小时候见过这个姐姐，一点儿也没变。', 'Trẻ lắm! Mẹ em bảo hồi nhỏ mẹ từng gặp chị này rồi, chẳng thay đổi tí nào.', 'happy'], ['ni', '……你妈妈小时候？', '…Mẹ em hồi nhỏ á?']]],
      年级: ['你上几年级？', 'Em học lớp mấy?', [['gua', '三年级。去年我也是三年级。', 'Lớp ba. Năm ngoái em cũng lớp ba.', 'idle']]],
      聪明: ['她聪明吗？', 'Chị ấy có thông minh không?', [['gua', '很聪明！数学题她都会。可是她的声音太小，我总要请她再说一次。', 'Thông minh lắm! Toán bài nào chị cũng biết. Nhưng chị nói bé xíu, em phải bảo chị nói lại.', 'happy']]],
      努力: ['你学习努力吗？', 'Em học có chăm không?', [['gua', '姐姐说：“每天努力一点儿，就能跳得更高。”所以我每天努力一点儿。就一点儿。', 'Chị bảo: “Mỗi ngày cố một chút thì sẽ nhảy cao hơn.” Nên ngày nào em cũng cố một chút. Đúng một chút.', 'happy']]],
      认真: ['你认真看过她的脸吗？', 'Em có nhìn kỹ mặt chị ấy bao giờ chưa?', [['gua', '看过。她从来不眨眼睛，太厉害了！我只能坚持十秒。', 'Rồi. Chị ấy không bao giờ chớp mắt, giỏi cực! Em chỉ nhịn được mười giây.', 'happy']]],
      回答: ['你问她问题，她都回答吗？', 'Em hỏi thì chị ấy có trả lời không?', [['gua', '都回答！声音又小又可爱，像从很低的地方来的。', 'Trả lời hết! Giọng vừa nhỏ vừa dễ thương, như phát ra từ chỗ nào thấp lắm.', 'idle'], ['ni', '她说话的时候，嘴动吗？', 'Lúc chị ấy nói, miệng có động đậy không?'], ['gua', '嗯……我没看过。', 'Ừm… em không để ý.', 'worry']]],
      饿: ['她站一天，不饿吗？', 'Chị ấy đứng cả ngày mà không đói à?', [['gua', '她说不饿。可是我常常听见吃瓜子的声音。', 'Chị bảo không đói. Nhưng em hay nghe tiếng cắn hạt dưa.', 'worry']]],
      蛋糕: ['你想吃蛋糕吗？', 'Em có muốn ăn bánh kem không?', [['gua', '蛋糕是姐姐的！……她要是吃不完，我可以帮她。', 'Bánh là của chị ấy! …Nếu chị ăn không hết thì em giúp được.', 'happy']]]
    },
    look: {
      yin: { art: 'xiyin', t: [['', '门的左边，地上没有脚印，只有一条又直又细的印子。', 'Bên trái cửa, dưới đất không có dấu chân, chỉ có một vệt vừa thẳng vừa mảnh.'], ['xin', '站了那么久，没有脚印？她没有脚吗？', 'Đứng lâu như thế mà không có dấu chân? Chị ấy không có chân à?', 'shock']] },
      deng: { art: 'guazi', t: [['', '花盆后面有一个小箱子，高十厘米。旁边有很多瓜子皮。', 'Sau chậu hoa có một cái hộp nhỏ, cao mười phân. Bên cạnh có rất nhiều vỏ hạt dưa.'], ['xin', '有人站在这个箱子上吃东西！', 'Có ai đó đứng trên cái hộp này ăn vặt!', 'idle']] }
    }
  },
  back: {
    hi: [['xin', '有人吗？……没有人啊。', 'Có ai không? …Không có ai cả.', 'idle'], ['xmi', '有！我在下面！请低头！', 'Có! Tôi ở dưới này! Làm ơn cúi xuống!', 'worry'], ['xin', '啊！对不起，我差点儿站在你身上！', 'A! Xin lỗi, suýt nữa tớ đứng lên người cậu!', 'shock']],
    again: ['xmi', '我、我、我很忙。这个箱子……我一个人搬不动。', 'Tôi, tôi, tôi bận lắm. Cái thùng này… một mình tôi bê không nổi.', 'worry'],
    ask: {
      超市: ['你在超市工作多久了？', 'Cậu làm ở siêu thị bao lâu rồi?', [['xmi', '三年了。有的客人今天才知道有我。……就是你们。', 'Ba năm rồi. Có khách tới hôm nay mới biết là có tôi. …Chính là các bạn đấy.', 'sad']]],
      比赛: ['你知道比赛的事吗？', 'Cậu biết chuyện cuộc thi chứ?', [['xmi', '我、我知道。没有人写我，对吧？没关系，我习惯了。', 'Tôi, tôi biết. Không ai viết tên tôi, đúng không? Không sao, tôi quen rồi.', 'sad']]],
      客人: ['你喜欢跟客人说话吗？', 'Cậu có thích nói chuyện với khách không?', [['xmi', '很喜欢！我知道每个客人的名字，也知道他们家的狗叫什么。', 'Thích lắm! Tôi biết tên từng vị khách, biết cả chó nhà họ tên gì.', 'happy'], ['ni', '可是他们不知道你？', 'Nhưng họ lại không biết cậu?'], ['xmi', '……他们很高。', '…Họ cao lắm.', 'sad']]],
      总是: ['那个姐姐总是跟你在一起吗？', 'Chị gái đó lúc nào cũng ở cùng cậu à?', [['xmi', '总是！……我是说，有时候！我们、我们是同事！', 'Lúc nào cũng vậy! …Ý tôi là, thỉnh thoảng! Bọn tôi, bọn tôi là đồng nghiệp!', 'shock']]],
      站: ['你不是应该站在门口吗？', 'Chẳng phải cậu có nhiệm vụ đứng ở cửa sao?', [['xmi', '我站着啊！我站着跟坐着一样高，你们看不出来。', 'Tôi có đứng mà! Tôi đứng với ngồi cao như nhau, các bạn không nhìn ra thôi.', 'sad']]],
      热情: ['客人说你热情吗？', 'Khách có khen cậu niềm nở không?', [['xmi', '第一年，我每天说一百次“欢迎光临”。客人都看上面，说：“谁在说话？”', 'Năm đầu, ngày nào tôi cũng nói “xin chào quý khách” một trăm lần. Khách toàn nhìn lên trên rồi bảo: “Ai nói đấy nhỉ?”', 'sad']]],
      又: ['你为什么又搬箱子又擦汗？', 'Sao cậu vừa bê thùng vừa lau mồ hôi thế?', [['xmi', '又热又……怕。不是怕！是热！', 'Vừa nóng vừa… sợ. Không phải sợ! Là nóng!', 'worry']]],
      照片: ['你见过墙上第一张照片吗？', 'Cậu có thấy tấm ảnh đầu tiên trên tường không?', [['xmi', '那张太大了，墙上放不下，所以一直在库房里。……我说得太多了。', 'Tấm đó to quá, treo trên tường không vừa, nên vẫn để trong kho. …Tôi nói nhiều quá rồi.', 'shock']]],
      年轻: ['她为什么一直那么年轻？', 'Sao chị ấy cứ trẻ mãi thế?', [['xmi', '她……她不晒太阳！晚上都在库房睡觉！', 'Chị ấy… chị ấy không phơi nắng! Tối nào cũng ngủ trong kho!', 'worry'], ['xin', '她住在库房？！', 'Chị ấy sống trong kho á?!', 'shock']]],
      年级: ['你也会三年级的数学吗？', 'Cậu cũng biết làm toán lớp ba à?', [['xmi', '会啊，我教小青蛙……没有！我没教过谁！', 'Biết chứ, tôi dạy bé ếch… không! Tôi có dạy ai đâu!', 'shock']]],
      聪明: ['你很聪明，你觉得她在哪儿？', 'Cậu thông minh lắm, cậu nghĩ chị ấy ở đâu?', [['xmi', '她回、回老家了。老家很远。没有电话，也没有路。', 'Chị ấy về, về quê rồi. Quê xa lắm. Không có điện thoại, cũng không có đường.', 'worry']]],
      努力: ['这些都是你一个人做的？', 'Chỗ này đều một mình cậu làm à?', [['xmi', '是。早上搬她出去……搬它们，搬它们出去！箱子！', 'Ừ. Sáng bê chị ấy ra… bê chúng nó, bê chúng nó ra! Mấy cái thùng ấy!', 'shock']]],
      认真: ['你在本子上认真地写什么？', 'Cậu cặm cụi viết gì trong sổ thế?', [['xmi', '客人的事。王奶奶腿疼，李叔叔不吃甜的，小青蛙星期三考试。', 'Chuyện của khách. Bà Vương đau chân, chú Lý không ăn ngọt, bé ếch thứ tư thi.', 'idle']]],
      回答: ['你能回答一个问题吗？她在哪儿？', 'Cậu trả lời một câu được không? Chị ấy ở đâu?', [['', '小米没有回答。他站到了一块大布的前面。', 'Tiểu Mễ không trả lời. Cậu ấy đứng chắn trước một tấm vải lớn.'], ['xmi', '后面什么也没有。', 'Đằng sau không có gì hết.', 'worry']]],
      饿: ['你饿不饿？', 'Cậu có đói không?', [['xmi', '不饿，我有瓜子。站在外面的时候，我一边说话一边吃。', 'Không, tôi có hạt dưa. Lúc đứng ngoài kia tôi vừa nói chuyện vừa ăn.', 'happy']]],
      蛋糕: ['明天的蛋糕，她会来拿吗？', 'Bánh kem ngày mai, chị ấy có tới nhận không?', [['xmi', '她不能来。她要是来了，店长会看见她的脸。', 'Chị ấy không tới được. Chị ấy mà tới thì cô cửa hàng trưởng sẽ nhìn thấy mặt mất.', 'sad'], ['ni', '店长认识她？', 'Cô cửa hàng trưởng quen chị ấy à?'], ['xmi', '……', '…', 'shock']]]
    },
    look: {
      bu: { art: 'dabu', t: [['', '一块布盖着一个又高又薄的东西。下面看得见两只鞋，是画的。', 'Một tấm vải phủ lên vật gì vừa cao vừa mỏng. Bên dưới lộ ra hai chiếc giày, là giày vẽ.'], ['xin', '鞋是平的！', 'Giày phẳng lì!', 'shock']] },
      ben: { art: 'xiaoben', t: [['', '一个很小的本子，写着每个客人的名字和生日，写得很认真。', 'Một quyển sổ bé xíu, ghi tên và sinh nhật của từng vị khách, viết rất cẩn thận.'], ['xin', '也有我的名字！“信信，喜欢鱼。”', 'Có cả tên tớ này! “Tín Tín, thích cá.”', 'happy']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { hud: [['这不是我的工作。', 'Cái đó không phải việc của tôi.'], ['下一个问题。', 'Câu tiếp theo.']], gua: [['老师说，不知道就说不知道。我不知道。', 'Cô giáo bảo không biết thì nói không biết. Em không biết.'], ['这个要问姐姐，姐姐什么都知道。', 'Cái này phải hỏi chị ấy, chị ấy cái gì cũng biết.']], xmi: [['我、我、我不知道。', 'Tôi, tôi, tôi không biết.'], ['你说什么？你的嘴太高了，我听不清楚。', 'Bạn nói gì cơ? Miệng bạn cao quá, tôi nghe không rõ.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['hud客人', ['xin', '问问店长，哪个客人见过那个姐姐。', 'Hỏi cô cửa hàng trưởng xem khách nào từng gặp chị ấy.', 'idle']],
    ['shoppiao', ['xin', '超市里放着一个装票的盒子，我们看看。', 'Trong siêu thị có hộp đựng phiếu, mình xem thử đi.', 'idle']],
    ['gateyin', ['xin', '去门口看看她站过的地方。', 'Ra cửa xem chỗ chị ấy từng đứng đi.', 'idle']],
    ['gua回答', ['xin', '小青蛙常常问她问题。她是怎么回答的？', 'Ếch Con hay hỏi chị ấy lắm. Chị ấy trả lời thế nào nhỉ?', 'idle']],
    ['backbu', ['xin', '库房里有一块大布，后面有什么？', 'Trong kho có tấm vải lớn, đằng sau có gì nhỉ?', 'idle']]
  ],
  goTo: ['xin', '走，去库房！这次我会低头看路！', 'Đi, vào kho! Lần này tớ sẽ cúi xuống nhìn đường!', 'happy'],
  think: {
    start: [['xin', '她不坐，不累，不眨眼睛，倒了还笑着。她是谁啊？', 'Chị ấy không ngồi, không mệt, không chớp mắt, ngã mà vẫn cười. Chị ấy là ai vậy?', 'worry'], ['ni', '应该问：她是什么？', 'Phải hỏi là: chị ấy là cái gì?']],
    a: ['她站了一天，也从来不{饿}。', 'Chị ấy đứng cả ngày mà cũng chẳng bao giờ đói.'],
    pick: { q: '“姐姐”其实是什么？是店长什么时候的样子？', vi: '“Chị gái” thật ra là cái gì, và là cô Hổ vào thời nào?', ok: ['照片', '年轻'] },
    b: [['照片不会说话，那是谁{回答}客人的？', 'Ảnh đâu biết nói, vậy ai đã trả lời khách?'], ['那个人很小，{站}在照片的后面。', 'Người đó rất nhỏ, đứng ở phía sau tấm ảnh.']],
    end: [['xin', '脸是店长的，声音是小米的！', 'Khuôn mặt là của cô Hổ, giọng nói là của Tiểu Mễ!', 'shock']]
  },
  truth: [
    ['ni', '小米，我们可以看看布的后面吗？', 'Tiểu Mễ, bọn tớ xem đằng sau tấm vải được không?'],
    ['xmi', '……可以。她站了三年，也该休息了。', '…Được. Chị ấy đứng ba năm rồi, cũng nên nghỉ thôi.', 'sad', 'zhiban'],
    ['xin', '又大又薄！是一张照片！', 'Vừa to vừa mỏng! Là một tấm ảnh!', 'shock', 'zhiban'],
    ['xmi', '客人看不见我。我站在她后面说话，他们就听见了，还笑着回答我。', 'Khách không nhìn thấy tôi. Tôi đứng sau chị ấy mà nói thì họ nghe thấy, còn cười đáp lại tôi.', 'sad'],
    ['xmi', '我没想到他们会写她的名字。我怕店长生气，就把她搬回来了。', 'Tôi không ngờ họ lại bầu cho chị ấy. Tôi sợ cô cửa hàng trưởng giận nên bê chị ấy về đây.', 'worry'],
    ['hud', '……这是我。', '…Đây là tôi.', 'shock'],
    ['hud', '二十年前，我第一天上班。那时候我总是笑着。', 'Hai mươi năm trước, ngày đầu tiên tôi đi làm. Hồi đó tôi lúc nào cũng cười.', 'sad'],
    ['xmi', '店长，对不起！我用了您的脸！', 'Cô ơi, cháu xin lỗi! Cháu đã mượn mặt của cô!', 'worry'],
    ['hud', '七十八个人喜欢这张脸？', 'Bảy mươi tám người thích khuôn mặt này à?', 'idle'],
    ['xmi', '是！他们都说，看见她笑，就想进来。', 'Vâng! Họ đều bảo, thấy chị ấy cười là muốn bước vào.', 'happy'],
    ['hud', '脸是旧的，话是你说的。小米，蛋糕是你的。', 'Khuôn mặt thì cũ rồi, còn lời là do cháu nói. Tiểu Mễ, bánh kem là của cháu.', 'happy'],
    ['xin', '店长笑了！……我的毛又站起来了。', 'Cô ấy cười rồi! …Lông tớ lại dựng lên rồi.', 'shock']
  ],
  q2: { q: '小米为什么站在照片后面？', vi: 'Vì sao Tiểu Mễ đứng sau tấm ảnh?', a: ['他太小了，客人看不见他，也不知道谁在说话。', '他不喜欢跟客人说话。', '他想一个人吃蛋糕。'] },
  write: [['hud', '客人都在等那个姐姐。帮我写封信，放在门口吧。', 'Khách đều đang chờ chị gái đó. Giúp tôi viết lá thư đặt ở cửa nhé.', 'idle']],
  reply: { who: 'hud', to: '亲爱的客人们：', from: '站在门口的两个人', s: [['谢谢你们{认真}地写了七十八张票。', 'Cảm ơn quý khách đã nghiêm túc viết bảy mươi tám lá phiếu.'], ['那个姐姐是一张二十年前的{照片}。', 'Chị gái đó là một tấm ảnh từ hai mươi năm trước.'], ['跟你们说话的是小米，他最{热情}。', 'Người trò chuyện với quý khách là Tiểu Mễ, cậu ấy niềm nở nhất.'], ['来{超市}的时候，请低头看看。', 'Khi tới siêu thị, xin hãy cúi xuống nhìn một chút.'], ['我也会{努力}学习怎么笑。', 'Tôi cũng sẽ cố gắng học cách cười.']] },
  night: [['xin', '你说，要是我站着不动，也会有人给我蛋糕吗？', 'Cậu nghĩ xem, nếu tớ đứng yên một chỗ thì có ai cho bánh kem không?', 'idle'], ['ni', '你试试。', 'Cậu thử đi.'], ['xin', '……不行，我饿了。', '…Không được, tớ đói rồi.', 'sad']],
  recall: { hi: [['xin', '今天小米拿蛋糕！快点儿，好吃的不等人！', 'Hôm nay Tiểu Mễ nhận bánh kem! Nhanh lên, đồ ngon không chờ ai đâu!', 'happy'], ['ni', '你昨天晚上不是吃了两碗面吗？', 'Tối qua cậu chẳng ăn hai bát mì rồi sao?']], s: [['那个姐姐{总是}笑着。', 'Chị gái đó lúc nào cũng cười.'], ['小青蛙上三{年级}。', 'Ếch Con học lớp ba.'], ['小米记得每个{客人}的名字。', 'Tiểu Mễ nhớ tên từng vị khách.'], ['店长{年轻}的时候很爱笑。', 'Hồi trẻ cô Hổ rất hay cười.']], end: [['xin', '走吧！记得低头！', 'Đi thôi! Nhớ cúi xuống nhìn nhé!', 'happy']] },
  party: { bg: 'menkou2', min: -170, low: 1, cast: [['hud', 0, 38], ['xmi', -1], ['gua', 1]], s: [
    ['hud', '欢迎……光临。', 'Xin chào… quý khách.', 'happy'],
    ['gua', '啊！老虎要吃人了！', 'Á! Hổ sắp ăn thịt người!', 'shock'],
    ['xmi', '店长，嘴别张那么大。眼睛也要笑。', 'Cô ơi, miệng đừng há to thế. Mắt cũng phải cười nữa.', 'worry'],
    ['hud', '这样？', 'Thế này à?', 'happy'],
    ['gua', '……有点儿像姐姐了！', '…Hơi giống chị ấy rồi đấy!', 'happy'],
    ['xmi', '小青蛙，考试怎么样？', 'Ếch Con, thi cử thế nào rồi?', 'happy'],
    ['gua', '这个声音！是你？你这么小！', 'Giọng này! Là anh à? Anh bé thế!', 'shock'],
    ['gua', '太好了，你跟我一样高！', 'Hay quá, anh cao bằng em!', 'happy'],
    ['', '一个爷爷走过来，对着照片说：“姐姐，早上好！”', 'Một ông cụ đi tới, nhìn tấm ảnh rồi nói: “Chào buổi sáng, cô gái!”'],
    ['hud', '……爷爷，我在这儿。', '…Ông ơi, cháu ở đây.', 'worry']
  ] },
  mails: [
    { who: 'xmi', d: 1, s: [['店长给我买了一把很高的椅子。', 'Cô cửa hàng trưởng mua cho tôi một cái ghế rất cao.'], ['现在我{站}在椅子上，客人都看得见我！', 'Giờ tôi đứng trên ghế, khách ai cũng thấy tôi!'], ['我{又}高兴又害怕，不敢看下面。', 'Tôi vừa vui vừa sợ, không dám nhìn xuống dưới.'], ['{蛋糕}我跟大家一起吃了，我只要一点儿。', 'Bánh kem tôi chia cho mọi người cùng ăn, tôi chỉ lấy một chút.']] },
    { who: 'gua', d: 3, s: [['小米又教我数学了，他真{聪明}。', 'Anh Tiểu Mễ lại dạy em học toán, anh ấy thông minh thật.'], ['老师问的问题，我都能{回答}了。', 'Câu nào cô giáo hỏi em cũng trả lời được rồi.'], ['我要上四{年级}了！', 'Em sắp lên lớp bốn rồi!'], ['姐姐还{站}在门口，我每天都跟她说早上好。', 'Chị gái vẫn đứng ở cửa, ngày nào em cũng chào chị.']] },
    { who: 'hud', d: 7, s: [['我们又办了一次{比赛}，这次比谁笑得最好看。', 'Chúng tôi lại tổ chức một cuộc thi nữa, lần này thi xem ai cười đẹp nhất.'], ['我是最后一个，可是有一个{客人}写了我的名字。', 'Tôi đứng cuối, nhưng có một vị khách viết tên tôi.'], ['字很小很小，写得很{认真}。', 'Chữ bé tí ti, viết rất nắn nót.'], ['我知道是谁写的。那天我{总是}想笑。', 'Tôi biết ai viết. Hôm đó lúc nào tôi cũng muốn cười.']] }
  ]
};
