'use strict';
/* ===== Vụ 1: Cái ô đỏ (HSK 3) =====
   Câu: [người nói, tiếng Trung, dịch, nét mặt]. Người: xin, yuan, gao, hei, ni (bạn), '' (kể).
   WORD: 12 từ chính + vài thẻ phụ; py tách từng âm bằng dấu cách. art: hình trong art.js */
const WORD = {
  伞: { py: 'sǎn', vi: 'cái ô, cái dù', art: 'san' }, 刚才: { py: 'gāng cái', vi: 'vừa nãy, lúc nãy', art: 'gangcai' }, 担心: { py: 'dān xīn', vi: 'lo lắng', art: 'wangji' },
  一直: { py: 'yì zhí', vi: 'suốt, liên tục từ nãy tới giờ', art: 'yizhi' }, 鞋: { py: 'xié', vi: 'giày', art: 'xie' }, 照片: { py: 'zhào piàn', vi: 'tấm ảnh', art: 'zhao' }, 坏: { py: 'huài', vi: 'hỏng; xấu', art: 'huai' },
  忘记: { py: 'wàng jì', vi: 'quên', art: 'rili' }, 奇怪: { py: 'qí guài', vi: 'kỳ lạ', art: 'shui' }, 其实: { py: 'qí shí', vi: 'thật ra', art: 'qishi' }, 礼物: { py: 'lǐ wù', vi: 'món quà', art: 'liwu' }, 发现: { py: 'fā xiàn', vi: 'phát hiện, nhận ra', art: 'qishi' }
};
const NAME = { xin: ['信信', 'Tín Tín'], yuan: ['圆圆', 'Viên Viên'], gao: ['老高', 'Lão Cao'], hei: ['小黑', 'Tiểu Hắc'], ni: ['你', 'Bạn'] };
const CASES = {};

CASES[1] = {
  /* day, wd: ngày thứ mấy trong truyện, thứ mấy trong tuần; min: phút tính từ 12 giờ trưa
     unlock: hỏi xong thẻ này thì mở hết bản đồ; need: đủ cờ và từ thì được suy luận; culprit: nơi kết luận vụ án */
  title: '红伞不见了', vi: 'Cái ô đỏ biến mất', day: 1, wd: 5, min: 245,
  words: ['伞', '刚才', '担心', '一直', '鞋', '照片', '坏', '忘记', '奇怪', '其实', '礼物', '发现'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], shop: ['面包店', 'Tiệm bánh', 'yuan'], clock: ['钟表店', 'Tiệm đồng hồ', 'gao'], park: ['公园', 'Công viên', 'hei'] },
  first: 'shop', unlock: 'yuan刚才', unlockVi: 'Mở thêm hai nơi: tiệm đồng hồ và công viên', culprit: 'clock', need: { f: ['gao刚才'], w: ['照片', '鞋'] }, letterFrom: 'yuan',
  goTo: ['xin', '我们去钟表店问老高吧！', 'Mình tới tiệm đồng hồ hỏi Lão Cao đi!', 'happy'],
  intro: [
    ['xin', '你好！我叫信信。', 'Xin chào! Tớ tên là Tín Tín.', 'happy'],
    ['xin', '这儿是邮局。大家有问题，就给我们写信。', 'Đây là bưu cục. Ai có chuyện gì thì viết thư cho mình.', 'idle'],
    ['xin', '今天来了一封信。你看！', 'Hôm nay có một lá thư tới. Cậu xem này!', 'shock']
  ],
  letter: [
    ['yuan', '你好！我是面包店的圆圆。', 'Xin chào! Tôi là Viên Viên ở tiệm bánh.'],
    ['yuan', '我的红伞不见了！', 'Cái ô đỏ của tôi biến mất rồi!'],
    ['yuan', '刚才下大雨，我的伞就在门口。', 'Vừa nãy mưa to, cái ô của tôi để ngay ở cửa.'],
    ['yuan', '我去里面拿面包，回来的时候，伞没了。', 'Tôi vào trong lấy bánh, lúc quay ra thì ô không còn.'],
    ['yuan', '那是妈妈送给我的。请帮帮我！', 'Đó là đồ mẹ tặng tôi. Xin hãy giúp tôi!']
  ],
  q1: { q: '圆圆怎么了？', vi: 'Viên Viên bị làm sao?', a: ['她的伞不见了。', '她生病了。', '她想买一把伞。'] },
  go: [['xin', '我们去面包店看看吧！', 'Mình tới tiệm bánh xem thử đi!', 'happy']],

  /* lời chào khi tới; ask: thẻ → [câu hỏi của bạn, dịch, các câu trả lời]; look: chỗ xem */
  shop: {
    hi: [['yuan', '你来了，太好了！', 'Bạn tới rồi, may quá!', 'sad'], ['yuan', '我找了一个小时，还是没找到。我很担心。', 'Tôi tìm cả tiếng rồi mà vẫn chưa thấy. Tôi lo lắm.', 'sad']],
    again: ['yuan', '你发现什么了吗？', 'Bạn có phát hiện ra gì chưa?', 'worry'],
    ask: {
      伞: ['你的伞是什么样的？', 'Ô của bạn trông thế nào?', [['yuan', '红色的，有点儿旧。妈妈送给我的。', 'Màu đỏ, hơi cũ. Mẹ tôi tặng đấy.', 'sad']]],
      刚才: ['刚才谁来过？', 'Vừa nãy có ai tới không?', [['yuan', '刚才老高来买面包，他很高。', 'Vừa nãy Lão Cao tới mua bánh, ông ấy cao lắm.', 'idle'], ['yuan', '小黑也来过。他现在在公园。', 'Tiểu Hắc cũng tới. Giờ cậu ấy ở công viên.', 'idle']]],
      担心: ['别担心，我会帮你找到伞。', 'Đừng lo, tôi sẽ giúp bạn tìm ra cái ô.', [['yuan', '谢谢你！听你这么说，我不担心了。', 'Cảm ơn bạn! Nghe bạn nói vậy tôi hết lo rồi.', 'happy']]],
      坏: ['你的伞坏了吗？', 'Ô của bạn bị hỏng à?', [['yuan', '对，上个星期坏了。', 'Ừ, hỏng từ tuần trước.', 'sad'], ['yuan', '坏了我也喜欢它。', 'Hỏng thì tôi vẫn thích nó.', 'idle']]],
      忘记: ['大家忘记了什么？', 'Mọi người quên gì thế?', [['yuan', '明天是我的生日，可是大家好像都忘记了。', 'Mai là sinh nhật tôi, mà hình như ai cũng quên rồi.', 'sad']]],
      照片: ['你看看这张照片。', 'Bạn xem tấm ảnh này đi.', [['yuan', '这是我的伞！可是，照片上的人是谁？', 'Đây là ô của tôi! Nhưng người trong ảnh là ai?', 'shock']]],
      鞋: ['老高的鞋上都是水。', 'Giày Lão Cao toàn là nước.', [['yuan', '真奇怪，他说他没出去啊。', 'Lạ thật, ông ấy bảo không ra ngoài mà.', 'worry']]],
      一直: ['伞一直在门口吗？', 'Ô để ở cửa suốt à?', [['yuan', '对，下雨的时候，伞一直在门口。', 'Ừ, lúc mưa thì ô vẫn ở cửa suốt.', 'idle']]],
      奇怪: ['你觉得老高奇怪吗？', 'Bạn thấy Lão Cao có lạ không?', [['yuan', '有一点儿奇怪。他今天没跟我说话。', 'Hơi lạ. Hôm nay ông ấy chẳng nói gì với tôi.', 'worry']]]
    },
    look: {
      men: { art: 'huai', get: '坏', t: [['', '伞不在这儿。地上有一个小东西。', 'Ô không ở đây. Dưới đất có một thứ nho nhỏ.'], ['xin', '这是伞上的东西。伞坏了！', 'Cái này rơi từ ô ra. Ô bị hỏng rồi!', 'shock']] },
      piao: { art: 'piao', t: [['', '老高，两个面包，两点五十五分。', 'Lão Cao, hai cái bánh, 2 giờ 55 phút.'], ['xin', '刚才老高来过这儿。', 'Vừa nãy Lão Cao có tới đây.', 'idle']] },
      rili: { art: 'rili', get: '忘记', t: [['', '星期六：我的生日！不要忘记！', 'Thứ bảy: sinh nhật tôi! Đừng quên!'], ['xin', '明天就是星期六！', 'Mai là thứ bảy rồi!', 'shock']] }
    }
  },
  clock: {
    hi: [['gao', '你好！你想看什么表？', 'Xin chào! Cậu muốn xem đồng hồ nào?', 'idle']],
    again: ['gao', '你怎么又来了？', 'Sao cậu lại tới nữa?', 'worry'],
    ask: {
      刚才: ['你刚才在哪儿？', 'Vừa nãy ông ở đâu?', [['gao', '我……我一直在店里，没出去过。', 'Tôi… tôi ở trong tiệm suốt, không ra ngoài.', 'worry']]],
      一直: ['你一直在店里吗？', 'Ông ở trong tiệm suốt à?', [['gao', '对，一直在！外面下雨，我不想出去。', 'Đúng, ở suốt! Ngoài trời mưa, tôi chẳng muốn ra.', 'worry']]],
      伞: ['你看见一把红伞了吗？', 'Ông có thấy một cái ô đỏ không?', [['gao', '伞？什么伞？我没看见！', 'Ô? Ô nào? Tôi không thấy!', 'shock']]],
      担心: ['圆圆很担心。', 'Viên Viên đang lo lắm.', [['gao', '她很担心吗？真对不起……啊，没什么！', 'Cô ấy lo lắm à? Thật có lỗi… à, không có gì!', 'sad']]],
      坏: ['圆圆的伞坏了，你知道吗？', 'Ô của Viên Viên bị hỏng, ông biết không?', [['gao', '我知道……不，不，我不知道！', 'Tôi biết… không, không, tôi không biết!', 'shock']]],
      忘记: ['你忘记圆圆的生日了吗？', 'Ông quên sinh nhật Viên Viên rồi à?', [['gao', '没忘记！我……我去喝点儿水。', 'Không quên! Tôi… tôi đi uống ngụm nước.', 'worry']]],
      鞋: ['你的鞋上怎么都是水？', 'Sao giày ông toàn nước thế?', [['gao', '鞋？啊……我刚才洗鞋了。', 'Giày à? À… tôi vừa giặt giày.', 'worry']]],
      照片: ['照片上的人是你吗？', 'Người trong ảnh là ông à?', [['gao', '不是我！高的人很多！', 'Không phải tôi! Người cao thiếu gì!', 'shock']]],
      奇怪: ['你今天有点儿奇怪。', 'Hôm nay ông hơi lạ đấy.', [['gao', '不奇怪，不奇怪……', 'Lạ gì đâu, lạ gì đâu…', 'worry']]]
    },
    look: {
      xie: { art: 'xie', get: '鞋', t: [['', '这儿有一双鞋。鞋上都是水。', 'Ở đây có một đôi giày. Trên giày toàn là nước.'], ['xin', '真奇怪！外面下雨，他的鞋怎么会有水？', 'Lạ thật! Ngoài trời mưa, sao giày ông ấy lại có nước?', 'shock']] },
      shui: { art: 'shui', t: [['', '地上也有水。', 'Dưới đất cũng có nước.'], ['xin', '他刚才一定出去过！', 'Vừa nãy chắc chắn ông ấy có ra ngoài!', 'idle']] },
      bao2: { art: 'biao', t: [['', '桌子下面有一个红色的东西。', 'Dưới bàn có một thứ màu đỏ.'], ['gao', '别看！那个……那个坏了！', 'Đừng xem! Cái đó… cái đó hỏng rồi!', 'shock']] }
    }
  },
  park: {
    hi: [['hei', '别动！……好了。我在拍照。', 'Đứng yên! …Xong rồi. Tôi đang chụp ảnh.', 'idle'], ['hei', '我是小黑。你找我有事吗？', 'Tôi là Tiểu Hắc. Cậu tìm tôi có việc gì à?', 'happy']],
    again: ['hei', '下雨的公园，真漂亮。', 'Công viên lúc mưa đẹp thật.', 'happy'],
    ask: {
      伞: ['你看见一把红伞了吗？', 'Cậu có thấy một cái ô đỏ không?', [['hei', '看见了！有一个人拿着红伞，走得很快。', 'Có thấy! Có người cầm ô đỏ, đi nhanh lắm.', 'shock'], ['hei', '你看，这是我拍的照片。', 'Xem này, đây là tấm ảnh tôi chụp.', 'happy', 'zhao'], ['hei', '照片上的人很高，可是看不见他的脸。', 'Người trong ảnh rất cao, nhưng không thấy mặt.', 'worry', 'zhao']]],
      刚才: ['你刚才做什么了？', 'Vừa nãy cậu làm gì?', [['hei', '我去买了一个面包，就来公园了。', 'Tôi đi mua một cái bánh rồi ra công viên.', 'idle']]],
      一直: ['你一直在公园吗？', 'Cậu ở công viên suốt à?', [['hei', '对，我一直在这儿拍照。', 'Ừ, tôi ở đây chụp ảnh suốt.', 'happy']]],
      照片: ['照片上的人是谁？', 'Người trong ảnh là ai?', [['hei', '我不知道。他太高了，照片里没有他的头！', 'Tôi không biết. Ông ấy cao quá, ảnh không có đầu!', 'shock', 'zhao']]],
      鞋: ['你的鞋呢？', 'Giày của cậu đâu?', [['hei', '我是猫。猫不穿鞋。', 'Tôi là mèo. Mèo không đi giày.', 'blink']]],
      忘记: ['你忘记圆圆的生日了吗？', 'Cậu quên sinh nhật Viên Viên rồi à?', [['hei', '没忘记！你别告诉她，好吗？', 'Không quên! Cậu đừng nói với cô ấy nhé?', 'happy']]],
      担心: ['圆圆很担心她的伞。', 'Viên Viên rất lo cho cái ô.', [['hei', '别担心，伞不会自己走。', 'Đừng lo, ô đâu có tự đi được.', 'happy']]],
      坏: ['那把伞坏了。', 'Cái ô đó bị hỏng.', [['hei', '坏了？那谁会拿一把坏伞呢？真奇怪。', 'Hỏng à? Thế thì ai lại lấy một cái ô hỏng? Lạ thật.', 'worry']]],
      奇怪: ['你觉得谁很奇怪？', 'Cậu thấy ai lạ?', [['hei', '下雨天，老高也出去了。他不喜欢下雨啊。', 'Trời mưa mà Lão Cao cũng ra ngoài. Ông ấy có thích mưa đâu.', 'worry']]]
    },
    look: {
      bao: { art: 'bao', t: [['', '椅子上有一个红色的包，不是伞。', 'Trên ghế có một cái túi đỏ, không phải ô.'], ['hei', '那是我的包！', 'Đó là túi của tôi!', 'idle']] },
      shui: { art: 'shui', t: [['', '刚才的雨很大，地上都是水。', 'Mưa vừa nãy to quá, dưới đất toàn nước.'], ['xin', '走过这儿，鞋上一定会有水。', 'Đi qua đây thì giày chắc chắn dính nước.', 'idle']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { yuan: [['嗯？我不明白。', 'Hả? Tôi không hiểu.'], ['你问我这个？', 'Bạn hỏi tôi chuyện này á?']], gao: [['这个我不知道。', 'Cái này tôi không biết.'], ['我很忙，你看，这么多表！', 'Tôi bận lắm, xem này, bao nhiêu là đồng hồ!']], hei: [['什么？我只会拍照。', 'Gì cơ? Tôi chỉ biết chụp ảnh thôi.'], ['你说的话真有意思。', 'Cậu nói chuyện thú vị thật.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },

  /* gợi ý khi chưa đủ manh mối: [cờ còn thiếu, câu] */
  hint: [
    ['yuan刚才', ['xin', '你问问圆圆，刚才谁来过。', 'Cậu hỏi Viên Viên xem vừa nãy có ai tới.', 'idle']],
    ['gao刚才', ['xin', '你问问老高，他刚才在哪儿。', 'Cậu hỏi Lão Cao xem vừa nãy ông ấy ở đâu.', 'idle']],
    ['hei伞', ['xin', '你问问小黑，他看见伞了吗？', 'Cậu hỏi Tiểu Hắc xem có thấy cái ô không?', 'idle']],
    ['w鞋', ['xin', '在老高的店里看一看吧。', 'Nhìn quanh tiệm của Lão Cao thử xem.', 'idle']]
  ],
  /* suy luận: s = [câu có {từ}, dịch] */
  think: {
    start: [['xin', '我们想一想。老高说了什么？', 'Mình nghĩ thử nào. Lão Cao đã nói gì?', 'idle']],
    a: ['老高说：“我{一直}在店里，没出去过。”', 'Lão Cao nói: “Tôi ở trong tiệm suốt, không ra ngoài.”'],
    pick: { q: '他说得不对。哪两个东西能告诉我们？', vi: 'Ông ấy nói không đúng. Hai thứ nào cho mình biết điều đó?', ok: ['鞋', '照片'] },
    b: [['他的{鞋}上都是水。', 'Giày của ông ấy toàn là nước.'], ['{照片}上的人很高，拿着红伞。', 'Người trong ảnh rất cao, cầm cái ô đỏ.']],
    end: [['xin', '照片上的人就是老高！我们去问他吧。', 'Người trong ảnh chính là Lão Cao! Mình đi hỏi ông ấy thôi.', 'shock']]
  },
  truth: [
    ['ni', '老高，你的鞋上有水，照片上的人也是你。', 'Lão Cao, giày ông dính nước, người trong ảnh cũng là ông.'],
    ['gao', '……对不起。其实，伞是我拿走的。', '…Xin lỗi. Thật ra cái ô là tôi lấy.', 'sad'],
    ['gao', '圆圆的伞坏了，我想帮她修好。', 'Ô của Viên Viên hỏng, tôi muốn sửa giúp cô ấy.', 'idle'],
    ['gao', '明天是她的生日，这是我给她的礼物。', 'Mai là sinh nhật cô ấy, đây là món quà của tôi.', 'happy'],
    ['gao', '其实大家都没忘记。请先别告诉她！', 'Thật ra chẳng ai quên cả. Xin đừng nói cho cô ấy vội!', 'worry'],
    ['xin', '原来是这样！我们发现了一个好人。', 'Hoá ra là vậy! Mình vừa phát hiện một người tốt.', 'happy']
  ],
  q2: { q: '老高为什么拿走伞？', vi: 'Vì sao Lão Cao lấy cái ô?', a: ['他想把伞修好，送给圆圆。', '他忘记带伞了。', '他觉得红色很好看。'] },
  write: [['xin', '可是圆圆还在担心。我们给她写一封信吧！', 'Nhưng Viên Viên vẫn đang lo. Mình viết thư cho cô ấy đi!', 'idle']],
  reply: { who: 'yuan', to: '圆圆：', from: '邮局', s: [['别{担心}，你的{伞}没丢。', 'Đừng lo, ô của bạn không mất đâu.'], ['我们已经{发现}它在哪儿了。', 'Bọn mình đã phát hiện ra nó ở đâu rồi.'], ['有一件{奇怪}的事，明天你就明白了。', 'Có một chuyện kỳ lạ, mai bạn sẽ hiểu.'], ['还有，没有人{忘记}你的生日。', 'Còn nữa, không ai quên sinh nhật bạn đâu.']] },
  night: [['xin', '信写好了！今天很累吧？明天见！', 'Viết xong thư rồi! Hôm nay mệt nhỉ? Mai gặp nhé!', 'happy']],
  /* sáng hôm sau: nhớ lại, không có gợi ý sẵn */
  recall: { hi: [['xin', '早上好！昨天的事，你还记得吗？', 'Chào buổi sáng! Chuyện hôm qua cậu còn nhớ không?', 'idle']], s: [['老高说：“我{刚才}洗鞋了。”', 'Lão Cao nói: “Tôi vừa giặt giày.”'], ['那把伞已经{坏}了。', 'Cái ô đó đã bị hỏng rồi.'], ['{其实}，是老高拿走的。', 'Thật ra là Lão Cao lấy.'], ['他想送给圆圆一件{礼物}。', 'Ông ấy muốn tặng Viên Viên một món quà.']], end: [['xin', '你都记得！走，去面包店！', 'Cậu nhớ hết luôn! Đi, tới tiệm bánh thôi!', 'happy']] },
  party: { bg: 'party', cast: [['gao', -1], ['hei', 1], ['yuan', 0]], s: [
    ['yuan', '我的伞！它不坏了！', 'Ô của tôi! Nó hết hỏng rồi!', 'shock'],
    ['gao', '其实是我拿走的。这是我的礼物，生日快乐！', 'Thật ra là tôi lấy đấy. Đây là quà của tôi, chúc mừng sinh nhật!', 'happy'],
    ['yuan', '谢谢！我一直很担心，没想到是礼物！', 'Cảm ơn ông! Tôi cứ lo mãi, không ngờ lại là quà!', 'happy'],
    ['hei', '大家别动！我给你们拍一张照片。', 'Mọi người đứng yên! Để tôi chụp cho một tấm.', 'happy'],
    ['yuan', '我不会忘记今天。谢谢你，邮局的朋友！', 'Tôi sẽ không quên hôm nay. Cảm ơn bạn, người bạn ở bưu cục!', 'happy']
  ] },
  /* thư ôn: gửi tới sau 1, 3, 7 ngày; câu mới, từ cũ */
  mails: [
    { who: 'yuan', d: 1, s: [['今天又下雨了，可是我不{担心}。', 'Hôm nay lại mưa, nhưng tôi không lo.'], ['我有{伞}！它一点儿也没{坏}。', 'Tôi có ô mà! Nó chẳng hỏng chút nào.'], ['{其实}，我想请你来吃面包。', 'Thật ra tôi muốn mời bạn tới ăn bánh.'], ['别{忘记}了，下午三点！', 'Đừng quên nhé, ba giờ chiều!']] },
    { who: 'hei', d: 3, s: [['我{刚才}去了公园。', 'Tôi vừa mới ra công viên.'], ['我{发现}了一件很{奇怪}的事。', 'Tôi phát hiện một chuyện rất lạ.'], ['椅子上有一双{鞋}，可是没有人。', 'Trên ghế có một đôi giày, mà không có ai.'], ['我拍了一张{照片}，送给你。', 'Tôi chụp một tấm ảnh, tặng cậu.']] },
    { who: 'gao', d: 7, s: [['谢谢你的{礼物}，我很喜欢。', 'Cảm ơn món quà của cậu, tôi thích lắm.'], ['{刚才}有人来修表，他的表{坏}了。', 'Vừa nãy có người tới sửa đồng hồ, đồng hồ của anh ấy hỏng.'], ['我{一直}修到晚上九点。', 'Tôi sửa suốt tới chín giờ tối.'], ['{其实}我不累，别{担心}。', 'Thật ra tôi không mệt, đừng lo.'], ['下雨了，出门别{忘记}带{伞}！', 'Mưa rồi, ra ngoài đừng quên mang ô!']] }
  ]
};
