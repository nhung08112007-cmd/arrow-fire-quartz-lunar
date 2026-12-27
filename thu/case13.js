'use strict';
/* ===== Vụ 13: Quầy nước trên núi ===== cách viết xem case1.js.
   Theo HSK Standard Course 3, bài 3: đủ 17 từ mới, tất cả đều là thẻ của vụ này. 13 từ thẻ mới khai báo dưới đây;
   小心 记得 衬衫 甜 đã khai báo ở vụ trước.
   Ngữ pháp của bài lồng trong lời thoại: 桌子上放着…, A 还是 B？, A 或者 B, 会…的 */
Object.assign(WORD, {
  饮料: { py: 'yǐn liào', vi: 'đồ uống', art: 'yinliao' }, 放: { py: 'fàng', vi: 'đặt, để', art: 'fangxia' }, 元: { py: 'yuán', vi: 'tệ, đồng (tiền Trung Quốc)', art: 'yiyuan' }, 只: { py: 'zhǐ', vi: 'chỉ', art: 'zhiyou' },
  还是: { py: 'hái shì', vi: 'hay là (trong câu hỏi); vẫn', art: 'haishi' }, 或者: { py: 'huò zhě', vi: 'hoặc (trong câu kể)', art: 'huozhe' }, 爬山: { py: 'pá shān', vi: 'leo núi', art: 'pashan' }, 条: { py: 'tiáo', vi: 'cái, chiếc, con (vật dài)', art: 'yitiao' },
  裤子: { py: 'kù zi', vi: 'cái quần', art: 'kuzi' }, 新鲜: { py: 'xīn xiān', vi: 'tươi', art: 'xinxian' }, 舒服: { py: 'shū fu', vi: 'dễ chịu, thoải mái', art: 'shufu' }, 花: { py: 'huā', vi: 'hoa', art: 'huaduo' }, 绿: { py: 'lǜ', vi: 'xanh lá', art: 'lvse' }
});
Object.assign(NAME, { hou: ['猴姐姐', 'Chị Khỉ'], zhu: ['猪大哥', 'Anh Heo'], mie: ['羊爷爷', 'Ông Dê'] });

CASES[13] = {
  title: '桌子上放着很多饮料', vi: 'Quầy nước trên núi (Bài 3)', day: 100, wd: 6, min: 120,
  words: ['饮料', '放', '元', '只', '还是', '或者', '爬山', '小心', '记得', '条', '裤子', '衬衫', '新鲜', '甜', '舒服', '花', '绿'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], top: ['山上', 'Trên đỉnh núi', 'hou', 'shanding'], mid: ['亭子', 'Đình nghỉ', 'zhu', 'tingzi'], foot: ['羊家', 'Nhà ông Dê', 'mie', 'yangjia'] },
  first: 'top', unlock: 'hou元', unlockVi: 'Mở thêm hai nơi: đình nghỉ và nhà ông Dê', culprit: 'foot', need: { f: ['hou元', 'tophe', 'midku', 'footpan', 'mie新鲜'], w: ['绿', '元'] },
  intro: [
    ['xin', '春天来了！今天是我们一起工作的第一百天！', 'Xuân về rồi! Hôm nay là ngày thứ một trăm bọn mình làm việc cùng nhau!', 'happy'],
    ['xin', '有一封信是从山上来的，闻起来像橘子水。', 'Có lá thư từ trên núi gửi xuống, ngửi như mùi nước cam.', 'idle']
  ],
  letterFrom: 'hou',
  letter: [
    ['hou', '我在山上卖饮料。桌子上放着很多饮料，旁边放着一个盒子。', 'Tôi bán đồ uống trên núi. Trên bàn bày nhiều đồ uống, bên cạnh đặt một cái hộp.'],
    ['hou', '一瓶一元，又新鲜又甜。我不在的时候，大家自己拿，自己放钱。', 'Một chai một tệ, vừa tươi vừa ngọt. Lúc tôi không có đó thì mọi người tự lấy, tự bỏ tiền.'],
    ['hou', '昨天卖了三十瓶，可是盒子里只有五元！', 'Hôm qua bán được ba mươi chai, mà trong hộp chỉ có năm tệ!'],
    ['hou', '我记得前天也是这样。是有人没给钱，还是有人拿了钱？', 'Tôi nhớ hôm kia cũng vậy. Có người không trả tiền, hay là có người lấy tiền?'],
    ['hou', '请上来看看。爬山很累，小心点儿，饮料我请客！', 'Mời lên xem giúp tôi. Leo núi mệt lắm, cẩn thận nhé, đồ uống tôi mời!']
  ],
  q1: { q: '猴姐姐的问题是什么？', vi: 'Chị Khỉ gặp chuyện gì?', a: ['卖了很多饮料，可是钱很少。', '她的饮料都坏了。', '没有人来爬山。'] },
  go: [['xin', '她请客！我一点儿也不累了，快走！', 'Chị ấy mời! Tớ hết mệt luôn rồi, đi mau!', 'happy']],

  top: {
    hi: [['xin', '到了……到了……我的腿还在山下……', 'Tới rồi… tới rồi… chân tớ vẫn còn ở dưới chân núi…', 'sad'], ['hou', '欢迎！坐这儿，舒服一点儿。喝茶还是喝橘子水？或者都喝？', 'Chào mừng! Ngồi đây cho dễ chịu. Uống trà hay nước cam? Hoặc uống cả hai nhé?', 'happy']],
    again: ['hou', '你们慢慢问，我去洗杯子。', 'Các bạn cứ hỏi từ từ, tôi đi rửa cốc.', 'idle'],
    ask: {
      饮料: ['您这儿有什么饮料？', 'Chỗ chị có những đồ uống gì?', [['hou', '茶、橘子水、苹果水，还有一种我自己做的，没有人敢喝。', 'Trà, nước cam, nước táo, còn một loại tôi tự làm, chưa ai dám uống.', 'happy']]],
      放: ['钱放在哪儿？', 'Tiền để ở đâu ạ?', [['hou', '放在桌子上那个盒子里。盒子没有盖，放钱很方便。', 'Để trong cái hộp trên bàn. Hộp không có nắp, bỏ tiền rất tiện.', 'idle'], ['ni', '拿钱也很方便。', 'Lấy tiền cũng tiện.'], ['hou', '……啊。', '…À.', 'shock']]],
      元: ['大家给的都是一元的吗？', 'Mọi người đều trả tờ một tệ ạ?', [['hou', '是。有的人给纸的，有的人给硬币。纸的多，硬币少。', 'Ừ. Có người trả tiền giấy, có người trả tiền xu. Giấy thì nhiều, xu thì ít.', 'idle'], ['hou', '每天都来的只有两个人：亭子里的猪大哥，还有半山的羊爷爷。你们去问问吧。', 'Ngày nào cũng tới thì chỉ có hai người: anh Heo ở đình nghỉ với ông Dê ở lưng núi. Các bạn đi hỏi thử xem.', 'idle']]],
      只: ['盒子里只有五元吗？', 'Trong hộp chỉ có năm tệ thôi ạ?', [['hou', '只有五元，都是硬币。纸的一张也没有。', 'Chỉ năm tệ, toàn là tiền xu. Tiền giấy thì không có lấy một tờ.', 'worry']]],
      还是: ['您觉得是客人还是风？', 'Chị nghĩ là do khách hay do gió?', [['hou', '风？风拿了钱，也得放在一个地方啊。我找过了，山上没有。', 'Gió á? Gió có lấy thì cũng phải thả xuống đâu đó chứ. Tôi tìm rồi, trên núi không có.', 'worry']]],
      或者: ['您可以请人看着，或者把盒子关上。', 'Chị có thể nhờ người trông, hoặc đậy cái hộp lại.', [['hou', '我想过。可是关上了，大家会觉得我不相信他们。', 'Tôi nghĩ rồi. Nhưng đậy lại thì mọi người sẽ thấy tôi không tin họ.', 'sad']]],
      爬山: ['您每天都爬山吗？', 'Ngày nào chị cũng leo núi ạ?', [['hou', '每天两次！早上拿着饮料上来，中午下去再拿一次。', 'Ngày hai lượt! Sáng vác đồ uống lên, trưa xuống vác thêm lượt nữa.', 'happy'], ['ni', '那中午没有人看着盒子。', 'Vậy buổi trưa không có ai trông cái hộp.']]],
      小心: ['您不怕有小偷吗？', 'Chị không sợ có trộm à?', [['hou', '我很小心的！我每天数三次钱。每次都更少。', 'Tôi cẩn thận lắm! Mỗi ngày đếm tiền ba lần. Lần nào cũng ít hơn.', 'worry']]],
      记得: ['您记得昨天谁来过吗？', 'Chị có nhớ hôm qua ai đã tới không?', [['hou', '记得。羊爷爷来了三次，一次喝茶，两次只是坐坐。', 'Nhớ chứ. Ông Dê tới ba lần, một lần uống trà, hai lần chỉ ngồi chơi.', 'idle']]],
      条: ['您的尾巴真长，是一条还是两条？', 'Đuôi chị dài thật, một cái hay hai cái vậy?', [['hou', '一条！不过它一个人能拿三瓶水。', 'Một cái thôi! Nhưng mình nó cầm được ba chai nước.', 'happy']]],
      裤子: ['您看见一条奇怪的裤子了吗？', 'Chị có thấy cái quần nào lạ không?', [['hou', '猪大哥的？看见了。早上是长裤，下午是短裤。', 'Của anh Heo à? Thấy rồi. Sáng là quần dài, chiều thành quần ngắn.', 'shock']]],
      衬衫: ['您的衬衫真漂亮！', 'Áo sơ mi của chị đẹp quá!', [['hou', '谢谢！橘子水洒在上面，就变成这个颜色了。', 'Cảm ơn! Nước cam đổ lên nên nó thành màu này đấy.', 'happy']]],
      新鲜: ['这些饮料新鲜吗？', 'Mấy đồ uống này có tươi không ạ?', [['hou', '都是今天早上做的，非常新鲜！', 'Đều làm sáng nay cả, tươi lắm!', 'happy']]],
      甜: ['橘子水甜不甜？', 'Nước cam có ngọt không ạ?', [['hou', '甜！羊爷爷说，还是我这儿的菜更甜。', 'Ngọt! Ông Dê thì bảo rau ở chỗ tôi còn ngọt hơn.', 'idle'], ['ni', '您也卖菜？', 'Chị bán cả rau nữa ạ?'], ['hou', '不卖啊。', 'Đâu có bán.', 'worry']]],
      舒服: ['这儿真舒服啊！', 'Ở đây dễ chịu thật!', [['hou', '是吧？有风，有花，还有我。', 'Đúng không? Có gió, có hoa, lại có cả tôi.', 'happy']]],
      花: ['这些花是您种的吗？', 'Mấy bông hoa này chị trồng ạ?', [['hou', '是我种的。可是最近很奇怪，花还在，叶子没有了。', 'Tôi trồng đấy. Nhưng dạo này lạ lắm, hoa thì còn mà lá thì mất.', 'worry']]],
      绿: ['这个盒子为什么是绿的？', 'Sao cái hộp này lại màu xanh lá?', [['hou', '以前放菜的，我洗了洗，就放钱了。', 'Trước đây là hộp đựng rau, tôi rửa đi rồi để tiền.', 'idle']]]
    },
    look: {
      he: { art: 'qianhe', t: [['', '一个绿色的盒子，没有盖。里面只有硬币，一张纸的钱也没有。', 'Một cái hộp màu xanh lá, không nắp. Bên trong chỉ có tiền xu, không có lấy một tờ tiền giấy.'], ['xin', '小偷不喜欢硬币吗？', 'Trộm mà chê tiền xu à?', 'worry']] },
      hua: { art: 'huapen', t: [['', '花都很漂亮，可是一片叶子也没有。', 'Hoa đều rất đẹp, nhưng không còn chiếc lá nào.'], ['xin', '有人只要叶子，不要花。', 'Có người chỉ lấy lá, không lấy hoa.', 'shock']] }
    }
  },
  mid: {
    hi: [['zhu', '别看我！……好吧，看吧，大家都看过了。', 'Đừng nhìn tôi! …Thôi được, nhìn đi, ai cũng nhìn rồi.', 'sad'], ['xin', '衬衫很好看，可是裤子一条腿长，一条腿短！', 'Áo sơ mi thì đẹp, nhưng quần một ống dài, một ống ngắn!', 'shock']],
    again: ['zhu', '我在这儿等太阳下山。天黑了，就没有人看见我的裤子了。', 'Tôi ngồi đây chờ mặt trời lặn. Trời tối thì chẳng ai thấy quần tôi nữa.', 'sad'],
    ask: {
      饮料: ['您今天喝了几瓶饮料？', 'Hôm nay anh uống mấy chai rồi?', [['zhu', '八瓶。爬山的时候出了很多汗，得喝回来。', 'Tám chai. Leo núi ra nhiều mồ hôi, phải uống bù lại.', 'happy']]],
      放: ['您每次都放钱了吗？', 'Lần nào anh cũng bỏ tiền chứ?', [['zhu', '当然！我放钱的时候还说：“我放了啊！”山都听见了。', 'Tất nhiên! Lúc bỏ tiền tôi còn hô: “Tôi bỏ rồi nhé!” Cả ngọn núi đều nghe.', 'happy']]],
      元: ['您给的是纸的还是硬币？', 'Anh trả tiền giấy hay tiền xu?', [['zhu', '纸的，新的，绿绿的，一元一张。我放了八张。', 'Tiền giấy, mới tinh, xanh mướt, một tệ một tờ. Tôi bỏ tám tờ.', 'idle']]],
      只: ['您只带了这一条裤子吗？', 'Anh chỉ mang mỗi cái quần này à?', [['zhu', '只带了这一条。谁爬山带两条啊？……下次我带两条。', 'Chỉ mang mỗi cái này. Ai leo núi mà mang hai cái? …Lần sau tôi mang hai cái.', 'sad']]],
      还是: ['裤子是坏了，还是被人剪了？', 'Quần bị rách hay bị ai cắt ạ?', [['zhu', '都不是。你看，这儿湿湿的，像是……被吃了。', 'Đều không phải. Bạn xem, chỗ này ươn ướt, cứ như là… bị ăn mất.', 'shock']]],
      或者: ['您可以在里面坐着，或者先回家。', 'Anh có thể ngồi trong này, hoặc về nhà trước.', [['zhu', '回家得经过学校，三百个孩子！我还是坐着吧。', 'Về nhà phải đi ngang trường học, ba trăm đứa trẻ! Tôi ngồi đây thì hơn.', 'worry']]],
      爬山: ['您喜欢爬山吗？', 'Anh thích leo núi à?', [['zhu', '不喜欢。医生让我爬。我喜欢的是山上的饮料。', 'Không thích. Bác sĩ bắt tôi leo. Cái tôi thích là đồ uống trên núi.', 'happy']]],
      小心: ['爬山要小心啊。', 'Leo núi phải cẩn thận đấy ạ.', [['zhu', '我对路很小心，对天气很小心，没想到裤子也要小心。', 'Tôi cẩn thận với đường, cẩn thận với thời tiết, không ngờ còn phải cẩn thận cả cái quần.', 'sad']]],
      记得: ['您记得那时候您在做什么吗？', 'Anh có nhớ lúc đó anh đang làm gì không?', [['zhu', '在睡觉。我只记得有人说：“这个不太新鲜。”', 'Đang ngủ. Tôi chỉ nhớ có ai đó nói: “Cái này không tươi lắm.”', 'worry'], ['xin', '说您的裤子？！', 'Nói cái quần của anh á?!', 'shock']]],
      条: ['您有几条绿色的裤子？', 'Anh có mấy cái quần xanh lá?', [['zhu', '以前有一条，现在有半条。', 'Trước có một cái, giờ còn nửa cái.', 'sad']]],
      裤子: ['您的裤子怎么了？', 'Quần của anh làm sao thế?', [['zhu', '中午我在这儿睡觉，醒来的时候，左边的腿没有了！', 'Buổi trưa tôi ngủ ở đây, lúc tỉnh dậy thì ống bên trái mất tiêu!', 'shock'], ['ni', '左边的……裤腿。', 'Ống… quần bên trái.'], ['zhu', '对，裤腿。我也吓了一跳。', 'Đúng, ống quần. Tôi cũng hết cả hồn.', 'worry']]],
      衬衫: ['您的衬衫没有坏吗？', 'Áo sơ mi của anh không bị gì ạ?', [['zhu', '没有。衬衫是红色的，一点儿也没坏。', 'Không. Áo màu đỏ, chẳng sứt mẻ tí nào.', 'idle']]],
      新鲜: ['山上的空气真新鲜！', 'Không khí trên núi trong lành thật!', [['zhu', '是啊，特别是左边的腿，特别新鲜。', 'Ừ, nhất là chân trái, mát lành vô cùng.', 'sad']]],
      甜: ['您喜欢甜的饮料吗？', 'Anh thích đồ uống ngọt à?', [['zhu', '喜欢！医生说不能喝甜的。你别告诉医生。', 'Thích! Bác sĩ bảo không được uống đồ ngọt. Bạn đừng mách bác sĩ nhé.', 'worry']]],
      舒服: ['您坐在这儿舒服吗？', 'Anh ngồi đây có dễ chịu không?', [['zhu', '右边很舒服，左边有点儿冷。', 'Bên phải thì dễ chịu, bên trái hơi lạnh.', 'sad']]],
      花: ['您拿着花做什么？', 'Anh cầm hoa làm gì thế ạ?', [['zhu', '放在腿前面，这样看起来……像画一样。', 'Để che trước chân, trông như vậy… giống một bức tranh.', 'happy']]],
      绿: ['您喜欢绿色吗？', 'Anh thích màu xanh lá à?', [['zhu', '以前喜欢。穿绿裤子坐在草上，没有人看得见我。', 'Trước thì thích. Mặc quần xanh ngồi trên cỏ, chẳng ai thấy tôi.', 'idle'], ['ni', '也许有人看见了……草。', 'Có lẽ có người đã nhìn thấy… cỏ.']]]
    },
    look: {
      ku: { art: 'bankuzi', t: [['', '亭子里挂着半条绿裤子的腿，边上有很多小小的牙印。', 'Trong đình treo mẩu ống quần xanh còn sót lại, mép vải có nhiều dấu răng nho nhỏ.'], ['xin', '是牙！不是剪刀！', 'Là răng! Không phải kéo!', 'shock']] },
      yin: { art: 'tiyin', t: [['', '地上有脚印，每个脚印都像两片小叶子。从山上下来，往半山去了。', 'Trên đất có dấu chân, dấu nào cũng giống hai chiếc lá nhỏ. Từ đỉnh núi xuống, đi về phía lưng núi.'], ['xin', '这个人爬山很快，走路很轻。', 'Người này leo núi nhanh, bước chân rất nhẹ.', 'idle']] }
    }
  },
  foot: {
    hi: [['mie', '啊，客人！请坐，请坐。椅子有点儿短，我饿的时候……没什么。', 'À, có khách! Mời ngồi, mời ngồi. Ghế hơi ngắn, lúc đói tôi… à không có gì.', 'happy'], ['xin', '爷爷，您的胡子上有东西，绿色的。', 'Ông ơi, trên râu ông dính cái gì, màu xanh lá ấy.', 'idle']],
    again: ['mie', '你们吃不吃草？今天早上的。', 'Các cháu ăn cỏ không? Cỏ sáng nay đấy.', 'happy'],
    ask: {
      饮料: ['您也喝猴姐姐的饮料吗？', 'Ông cũng uống nước của chị Khỉ ạ?', [['mie', '每天一瓶茶。喝茶不能只喝茶，得吃点儿东西。', 'Mỗi ngày một chai trà. Uống trà thì không thể uống suông, phải ăn chút gì chứ.', 'happy']]],
      放: ['您把钱放在盒子里了吗？', 'Ông có bỏ tiền vào hộp không ạ?', [['mie', '放了！一个硬币，我听见“当”的一声。我从来不白吃。', 'Bỏ rồi! Một đồng xu, tôi nghe kêu “keng” một tiếng. Tôi không bao giờ ăn không trả tiền.', 'happy'], ['ni', '白……吃？', 'Ăn… không trả?']]],
      元: ['您用纸的钱还是硬币？', 'Ông dùng tiền giấy hay tiền xu ạ?', [['mie', '我只有硬币。纸的钱？没见过，我眼睛不好。', 'Tôi chỉ có tiền xu. Tiền giấy á? Chưa thấy bao giờ, mắt tôi kém.', 'idle']]],
      只: ['您只去山上喝茶吗？', 'Ông lên núi chỉ để uống trà thôi ạ?', [['mie', '以前只喝茶。最近老板真好，桌子上还放着菜，不要钱！', 'Trước thì chỉ uống trà. Dạo này bà chủ tốt quá, trên bàn còn bày cả rau, không lấy tiền!', 'happy']]],
      还是: ['您喜欢吃草还是吃菜？', 'Ông thích ăn cỏ hay ăn rau ạ?', [['mie', '年轻的时候吃草，老了，还是吃软一点儿的菜。', 'Hồi trẻ thì ăn cỏ, già rồi thì ăn rau mềm mềm vẫn hơn.', 'idle']]],
      或者: ['您中午在家，或者在山上？', 'Buổi trưa ông ở nhà, hoặc ở trên núi ạ?', [['mie', '在山上。中午没有人，很安静，我慢慢吃，慢慢看山。', 'Trên núi. Buổi trưa không có ai, yên tĩnh, tôi ăn từ từ, ngắm núi từ từ.', 'happy']]],
      爬山: ['您这么老了，还爬山吗？', 'Ông lớn tuổi thế này mà vẫn leo núi ạ?', [['mie', '爬山对我来说，就像你们走路去买菜。我也是去……吃菜。', 'Với tôi leo núi cũng như các cháu đi bộ ra chợ mua rau. Tôi cũng là đi… ăn rau.', 'happy']]],
      小心: ['您眼睛不好，爬山要小心。', 'Mắt ông kém, leo núi phải cẩn thận ạ.', [['mie', '没关系，脚认识路，嘴认识菜。', 'Không sao, chân biết đường, miệng biết rau.', 'happy']]],
      记得: ['您记得昨天去过亭子吗？', 'Ông có nhớ hôm qua ghé đình nghỉ không ạ?', [['mie', '记得。椅子上长了一片草，我尝了一口，不好吃。', 'Nhớ. Trên ghế mọc một đám cỏ, tôi nếm một miếng, không ngon.', 'idle'], ['xin', '那不是草……', 'Đó đâu phải cỏ…', 'worry']]],
      条: ['这条路是去山上的吗？', 'Con đường này lên đỉnh núi phải không ạ?', [['mie', '是，只有这一条。以前两边都是草，现在……没有了。', 'Phải, chỉ có một đường này. Trước hai bên toàn cỏ, giờ thì… hết rồi.', 'idle']]],
      裤子: ['您穿裤子吗？', 'Ông có mặc quần không ạ?', [['mie', '不穿。以前有一条，冬天的时候没有菜，就……', 'Không. Trước có một cái, mùa đông không có rau, thế là…', 'sad'], ['xin', '爷爷！', 'Ông ơi!', 'shock']]],
      衬衫: ['您的衬衫少了一个口袋。', 'Áo sơ mi của ông thiếu mất một cái túi.', [['mie', '口袋上有一片叶子的画，画得太好了。', 'Trên túi có hình chiếc lá, vẽ giống quá.', 'worry']]],
      新鲜: ['山上的菜新鲜吗？', 'Rau trên núi có tươi không ạ?', [['mie', '新鲜！绿绿的，很薄，每片都一样大。奇怪的是，上面还有字。', 'Tươi! Xanh mướt, mỏng lắm, lá nào cũng to bằng nhau. Lạ là trên lá còn có chữ.', 'happy'], ['ni', '……什么字？', '…Chữ gì ạ?'], ['mie', '我眼睛不好，好像是“一”。', 'Mắt tôi kém, hình như là chữ “nhất”.', 'idle']]],
      甜: ['那些菜是甜的吗？', 'Rau đó có ngọt không ạ?', [['mie', '有一点儿甜，像橘子水。可能是老板的手拿过。', 'Hơi ngọt, giống nước cam. Chắc bà chủ cầm qua.', 'happy']]],
      舒服: ['您今天身体舒服吗？', 'Hôm nay ông thấy trong người dễ chịu không ạ?', [['mie', '肚子不太舒服。这几天菜吃多了。', 'Bụng không được dễ chịu lắm. Mấy hôm nay ăn nhiều rau quá.', 'sad']]],
      花: ['您不吃花吗？', 'Ông không ăn hoa ạ?', [['mie', '不吃。花是给眼睛的，叶子是给嘴的。', 'Không. Hoa là để cho mắt, lá mới là để cho miệng.', 'happy']]],
      绿: ['您最喜欢什么颜色？', 'Ông thích màu gì nhất ạ?', [['mie', '绿色。绿的都好吃，差不多都好吃。', 'Xanh lá. Cái gì xanh cũng ngon, gần như cái gì cũng ngon.', 'happy']]]
    },
    look: {
      pan: { art: 'caipan', t: [['', '盘子里有一小块绿色的纸，上面有半个数字。', 'Trên đĩa có một mẩu giấy nhỏ màu xanh, trên đó còn nửa con số.'], ['xin', '这片“菜”，我好像在邮局见过！', 'Miếng “rau” này hình như tớ thấy ở bưu cục rồi!', 'shock']] },
      ri: { art: 'chunli', t: [['', '墙上有一个日历。春天的三张没有了，别的都在。', 'Trên tường có quyển lịch. Ba tờ mùa xuân mất rồi, các tờ khác vẫn còn.'], ['xin', '春天的画都是绿色的吧？', 'Tranh mùa xuân chắc toàn màu xanh lá nhỉ?', 'worry']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { hou: [['不知道啊。再喝一瓶吧？', 'Không biết nữa. Uống thêm chai nữa nhé?'], ['这个我得想想。……想好了，我不知道。', 'Cái này để tôi nghĩ. …Nghĩ xong rồi, tôi không biết.']], zhu: [['我现在只能想裤子的事。', 'Giờ tôi chỉ nghĩ được chuyện cái quần thôi.'], ['你问我左边还是右边？', 'Bạn hỏi bên trái hay bên phải của tôi?']], mie: [['什么？你说菜？', 'Hả? Cháu nói rau à?'], ['这个能吃吗？', 'Cái đó ăn được không?']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['hou元', ['xin', '问问猴姐姐，大家给的一元是什么样子的。', 'Hỏi chị Khỉ xem mọi người trả một tệ kiểu gì.', 'idle']],
    ['tophe', ['xin', '桌子上放着钱盒子，我们看看里面吧。', 'Trên bàn có hộp tiền, mình nhìn vào trong xem.', 'idle']],
    ['midku', ['xin', '亭子里挂着一块绿色的布，是什么？', 'Trong đình treo miếng vải xanh, cái gì vậy nhỉ?', 'idle']],
    ['footpan', ['xin', '羊爷爷的盘子里还有一点儿“菜”。', 'Trên đĩa của ông Dê vẫn còn chút “rau”.', 'idle']],
    ['mie新鲜', ['xin', '问问羊爷爷，山上的菜新鲜不新鲜。', 'Hỏi ông Dê xem rau trên núi có tươi không.', 'idle']]
  ],
  goTo: ['xin', '走，去羊爷爷家！小心你的帽子，它也是绿的！', 'Đi, tới nhà ông Dê! Coi chừng cái mũ của cậu, nó cũng màu xanh đấy!', 'happy'],
  think: {
    start: [['xin', '小偷为什么不拿硬币？硬币也是钱啊。', 'Sao trộm lại không lấy tiền xu? Xu cũng là tiền mà.', 'worry'], ['ni', '因为他不知道那是钱。', 'Vì người đó không biết đó là tiền.']],
    a: ['盒子里{只}有硬币，没有纸的钱。', 'Trong hộp chỉ có tiền xu, không có tiền giấy.'],
    pick: { q: '羊爷爷吃的“菜”是什么？是什么颜色？', vi: '“Rau” ông Dê ăn thật ra là gì, màu gì?', ok: ['元', '绿'] },
    b: [['猪大哥的{裤子}也是一样的颜色。', 'Quần của anh Heo cũng cùng màu đó.'], ['桌子上{放}着一个以前装菜的盒子。', 'Trên bàn đặt cái hộp trước đây đựng rau.']],
    end: [['xin', '羊爷爷不是小偷……他把钱吃了！', 'Ông Dê không phải trộm… ông ăn mất tiền rồi!', 'shock']]
  },
  truth: [
    ['ni', '羊爷爷，您吃的菜，是不是这样的？', 'Ông Dê ơi, rau ông ăn có phải trông thế này không ạ?'],
    ['mie', '对对对，就是这个！真新鲜！……你为什么不让我吃？', 'Đúng đúng đúng, chính nó! Tươi thật! …Sao cháu không cho tôi ăn?', 'happy', 'yiyuan'],
    ['ni', '爷爷，这是钱。一元。', 'Ông ơi, đây là tiền. Một tệ ạ.'],
    ['mie', '……钱？', '…Tiền á?', 'shock'],
    ['mie', '那我昨天中午吃了……', 'Vậy trưa hôm qua tôi đã ăn…', 'worry'],
    ['hou', '二十五元。', 'Hai mươi lăm tệ.', 'shock'],
    ['mie', '我这一辈子，没吃过这么贵的菜！', 'Cả đời tôi chưa ăn món rau nào đắt như thế!', 'sad'],
    ['zhu', '那我的裤子呢？！', 'Thế còn cái quần của tôi?!', 'shock'],
    ['mie', '那个是你的？对不起。不过我得说真话：不太好吃。', 'Cái đó của cậu à? Xin lỗi nhé. Nhưng tôi phải nói thật: không ngon lắm.', 'worry'],
    ['hou', '爷爷，您为什么不问问我呢？', 'Ông ơi, sao ông không hỏi cháu một tiếng?', 'sad'],
    ['mie', '你每天爬山那么累，还请我吃菜。我怕你不好意思，就没说。', 'Cháu leo núi vất vả thế mà còn mời tôi ăn rau. Tôi sợ cháu ngại nên không nói.', 'sad'],
    ['hou', '……爷爷，明天我给您放一盘真的菜。', '…Ông ơi, mai cháu bày cho ông một đĩa rau thật.', 'happy']
  ],
  q2: { q: '羊爷爷为什么吃了钱？', vi: 'Vì sao ông Dê ăn mất tiền?', a: ['他眼睛不好，以为绿色的钱是新鲜的菜。', '他不想让猴姐姐卖饮料。', '他很饿，可是没有钱买饮料。'] },
  write: [['mie', '请帮我写封信给猴姐姐。写在白色的纸上，绿色的我不放心我自己。', 'Giúp tôi viết thư cho chị Khỉ. Viết trên giấy trắng nhé, giấy xanh thì tôi không tin nổi bản thân.', 'worry']],
  reply: { who: 'mie', to: '猴姐姐：', from: '吃了二十五元的羊爷爷', s: [['对不起，我以为桌子上的钱是{新鲜}的菜。', 'Xin lỗi cháu, tôi cứ tưởng tiền trên bàn là rau tươi.'], ['我只有硬币，先还你十{元}。', 'Tôi chỉ có tiền xu, trả trước cho cháu mười tệ.'], ['我家的草很多，可以做{饮料}。', 'Nhà tôi nhiều cỏ lắm, có thể làm đồ uống.'], ['请告诉猪大哥，我会给他买一条新{裤子}。', 'Nhắn anh Heo giúp tôi, tôi sẽ mua cho cậu ấy cái quần mới.'], ['别买{绿}的。', 'Đừng mua màu xanh lá.']] },
  night: [['xin', '今天爬了三次山，我的腿像面条一样。', 'Hôm nay leo núi ba lượt, chân tớ nhũn như sợi mì.', 'sad'], ['ni', '明天我们还上去吗？', 'Mai mình còn lên nữa không?'], ['xin', '橘子水不要钱的话，上去！', 'Nước cam miễn phí thì lên!', 'happy']],
  recall: { hi: [['xin', '猴姐姐请我们上山吃饭！', 'Chị Khỉ mời bọn mình lên núi ăn cơm!', 'happy'], ['ni', '吃饭？桌子上放的是菜还是钱？', 'Ăn cơm? Trên bàn bày rau hay bày tiền đấy?']], s: [['喝茶{或者}喝橘子水，都是一元。', 'Uống trà hoặc uống nước cam đều một tệ.'], ['猪大哥今天带了两{条}裤子。', 'Hôm nay anh Heo mang hai cái quần.'], ['山上有风，坐在那儿很{舒服}。', 'Trên núi có gió, ngồi đó rất dễ chịu.'], ['羊爷爷每天都去{爬山}。', 'Ngày nào ông Dê cũng leo núi.']], end: [['xin', '记得带硬币！', 'Nhớ mang tiền xu nhé!', 'happy']] },
  party: { bg: 'shanding2', min: -60, low: 1, cast: [['mie', 0, 38], ['hou', -1], ['zhu2', 1]], s: [
    ['hou', '今天桌子上放着真的菜！大家吃吧！', 'Hôm nay trên bàn bày rau thật! Mọi người ăn đi!', 'happy'],
    ['mie', '嗯……新鲜是新鲜，可是没有字，不习惯。', 'Ừm… tươi thì có tươi, nhưng không có chữ, thấy thiếu thiếu.', 'worry'],
    ['zhu', '看我的新裤子！红色的！安全！', 'Xem quần mới của tôi này! Màu đỏ! An toàn!', 'happy'],
    ['hou', '我的饮料也有新的了：草茶。羊爷爷做的，两元一瓶。', 'Đồ uống của tôi cũng có món mới: trà cỏ. Ông Dê làm, hai tệ một chai.', 'happy'],
    ['zhu', '我买一瓶！给，两元，不用找了。', 'Bán tôi một chai! Đây, hai tệ, khỏi thối.', 'happy'],
    ['mie', '谢谢！', 'Cảm ơn!', 'happy'],
    ['', '羊爷爷拿了钱，看了看，放进了嘴里。', 'Ông Dê cầm tờ tiền, ngắm nghía, rồi bỏ vào miệng.'],
    ['hou', '爷爷！！', 'Ông ơi!!', 'shock'],
    ['mie', '……这张，我自己的，可以吃吧？', '…Tờ này của tôi mà, ăn được chứ?', 'idle']
  ] },
  mails: [
    { who: 'hou', d: 1, s: [['盒子换成红色的了，今天三十瓶{饮料}，三十{元}！', 'Đổi sang hộp màu đỏ rồi, hôm nay ba mươi chai, ba mươi tệ!'], ['旁边我写了：“钱不能吃，请{小心}。”', 'Bên cạnh tôi viết: “Tiền không ăn được, xin cẩn thận.”'], ['客人都问，这是真的{还是}假的。', 'Khách nào cũng hỏi, chuyện này thật hay không thật.'], ['{花}的叶子也长出来了。', 'Lá của mấy cây hoa cũng mọc lại rồi.']] },
    { who: 'zhu', d: 3, s: [['我的新裤子很{舒服}，两条腿都有！', 'Quần mới của tôi rất dễ chịu, có đủ cả hai ống!'], ['我每天{爬山}，医生说我瘦了一公斤。', 'Ngày nào tôi cũng leo núi, bác sĩ bảo tôi giảm một ký rồi.'], ['我没告诉他，饮料还是很{甜}。', 'Tôi chưa kể với bác sĩ là đồ uống vẫn ngọt lắm.'], ['中午睡觉的时候，我穿红{衬衫}和红裤子。', 'Lúc ngủ trưa tôi mặc áo sơ mi đỏ với quần đỏ.']] },
    { who: 'mie', d: 7, s: [['我买了眼镜，现在看得很清楚。', 'Tôi mua kính rồi, giờ nhìn rõ lắm.'], ['原来那片草真的是一{条}裤子，我很不好意思。', 'Thì ra đám cỏ đó đúng là một cái quần thật, tôi ngại quá.'], ['我还{记得}那些“菜”，有点儿甜。', 'Tôi vẫn nhớ món “rau” đó, hơi ngọt.'], ['现在我{只}吃草，便宜。', 'Giờ tôi chỉ ăn cỏ, cho rẻ.']] }
  ]
};
