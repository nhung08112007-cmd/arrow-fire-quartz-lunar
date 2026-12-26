'use strict';
/* ===== Vụ 8: Ai ăn mất bát mì (HSK 3) ===== cách viết xem case1.js. Không có thủ phạm: biển số 6 rơi đinh, lộn ngược thành 9, nên phố có hai nhà số 9 (nhìn cảnh là thấy) */
Object.assign(WORD, {
  外卖: { py: 'wài mài', vi: 'đồ ăn gọi về', art: 'waimai' }, 号码: { py: 'hào mǎ', vi: 'con số, số (nhà, điện thoại)', art: 'haoma' }, 附近: { py: 'fù jìn', vi: 'gần đây, quanh đây', art: 'fujin' }, 别人: { py: 'bié rén', vi: 'người khác', art: 'bieren' },
  着急: { py: 'zháo jí', vi: 'sốt ruột', art: 'zhaoji' }, 自行车: { py: 'zì xíng chē', vi: 'xe đạp', art: 'zixingche' }, 叔叔: { py: 'shū shu', vi: 'chú', art: 'shushu' }, 清楚: { py: 'qīng chu', vi: 'rõ ràng', art: 'qingchu' },
  明白: { py: 'míng bai', vi: 'hiểu ra', art: 'mingbai' }, 应该: { py: 'yīng gāi', vi: 'nên, đáng lẽ', art: 'yinggai' }, 发生: { py: 'fā shēng', vi: 'xảy ra', art: 'fasheng' }, 小心: { py: 'xiǎo xīn', vi: 'cẩn thận', art: 'xiaoxin' }
});
Object.assign(NAME, { niu: ['牛叔叔', 'Chú Ngưu'], tuan: ['团团', 'Đoàn Đoàn'] });

CASES[8] = {
  title: '谁吃了我的面？', vi: 'Ai ăn mất bát mì', day: 50, wd: 5, min: 75,
  words: ['外卖', '号码', '附近', '别人', '着急', '自行车', '叔叔', '清楚', '明白', '应该', '发生', '小心'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], green: ['绿门', 'Nhà cửa xanh', 'niu'], red: ['红门', 'Nhà cửa đỏ', 'tuan'], noodle: ['面馆', 'Quán mì', 'nai', 'noodle2'] },
  first: 'green', unlock: 'niu外卖', unlockVi: 'Mở thêm hai nơi: nhà cửa đỏ và quán mì', culprit: 'red', need: { f: ['niu外卖', 'greenwan', 'redhao', 'tuan外卖', 'nai外卖', 'noodlezhao'], w: ['外卖', '号码'] },
  intro: [
    ['xin', '快来！牛叔叔的信写得很大，他一定生气了！', 'Nhanh lên! Thư chú Ngưu viết chữ to đùng, chắc chú ấy đang giận!', 'shock'],
    ['xin', '你看，信上还有面汤！', 'Cậu xem, trên thư còn dính cả nước mì!', 'worry']
  ],
  letterFrom: 'niu',
  letter: [
    ['niu', '我姓牛，住在9号，大家都叫我牛叔叔。', 'Tôi họ Ngưu, ở nhà số 9, mọi người đều gọi tôi là chú Ngưu.'],
    ['niu', '我三天都叫了外卖，三天都没吃到！', 'Ba ngày liền tôi gọi đồ ăn, ba ngày liền không được ăn!'],
    ['niu', '每天晚上，门口只有一个空碗，碗里放着一块糖！', 'Tối nào trước cửa cũng chỉ có một cái bát không, trong bát để một viên kẹo!'],
    ['niu', '附近一定有别人吃了我的面。', 'Quanh đây chắc chắn có người khác ăn mì của tôi.'],
    ['niu', '我很饿，也很着急！', 'Tôi đói lắm, cũng sốt ruột lắm!']
  ],
  q1: { q: '牛叔叔为什么生气？', vi: 'Vì sao chú Ngưu giận?', a: ['他的外卖不见了。', '他的碗坏了。', '面馆的面不好吃。'] },
  go: [['xin', '吃了面，还送一块糖？我不明白。我们去看看！', 'Ăn mì rồi còn tặng một viên kẹo? Tớ không hiểu. Mình đi xem nào!', 'worry']],

  green: {
    hi: [['niu', '你们来了！听，我的肚子在说话！', 'Các cháu tới rồi! Nghe này, bụng chú đang nói chuyện đấy!', 'worry'], ['xin', '啊，我以为是打雷……', 'Ôi, cháu tưởng sấm…', 'shock']],
    again: ['niu', '快问吧，我饿极了。', 'Hỏi nhanh đi, chú đói lả rồi.', 'worry'],
    ask: {
      外卖: ['您在哪儿叫的外卖？', 'Chú gọi đồ ăn ở đâu ạ?', [['niu', '豆奶奶的面馆。她说每天都送到了，可是我没看见！', 'Quán mì của bà Đậu. Bà ấy bảo ngày nào cũng giao rồi, nhưng chú có thấy đâu!', 'worry'], ['niu', '旁边红门新来了一个邻居。你们去问问吧！', 'Nhà cửa đỏ bên cạnh mới có hàng xóm dọn tới. Các cháu qua hỏi thử đi!', 'idle']]],
      号码: ['您家的号码是多少？', 'Nhà chú số mấy ạ?', [['niu', '9号！门上写着呢，我住了二十年了。', 'Số 9! Ghi trên cửa kia kìa, chú ở đây hai mươi năm rồi.', 'happy']]],
      附近: ['附近还有谁家？', 'Quanh đây còn nhà ai nữa ạ?', [['niu', '这条路上，红门是6号，绿门是9号，就我们两家。', 'Trên con đường này, cửa đỏ là số 6, cửa xanh là số 9, chỉ có hai nhà thôi.', 'idle']]],
      别人: ['可能是别人拿错了吧？', 'Có thể là người khác cầm nhầm chăng?', [['niu', '一次是拿错，三次呢？', 'Một lần là cầm nhầm, còn ba lần thì sao?', 'worry']]],
      着急: ['您别着急，先吃点儿东西吧。', 'Chú đừng sốt ruột, ăn tạm gì đó đã ạ.', [['niu', '我只有那三块糖，都吃完了。糖很好吃，可是我还是很生气！', 'Chú chỉ có ba viên kẹo đó, ăn hết rồi. Kẹo ngon lắm, nhưng chú vẫn giận!', 'sad']]],
      自行车: ['您看见豆奶奶的自行车了吗？', 'Chú có thấy xe đạp của bà Đậu không ạ?', [['niu', '听见了，没看见。我一开门，她已经骑远了。', 'Nghe thấy chứ không thấy. Chú vừa mở cửa thì bà ấy đã đạp đi xa rồi.', 'worry']]],
      叔叔: ['牛叔叔，您为什么不自己做饭？', 'Chú Ngưu ơi, sao chú không tự nấu cơm ạ?', [['niu', '我做过一次。那天，消防车都来了。', 'Chú nấu một lần rồi. Hôm đó, xe cứu hoả cũng tới.', 'sad']]],
      清楚: ['您说清楚地址了吗？', 'Chú đã nói rõ địa chỉ chưa ạ?', [['niu', '说得很清楚！“9号，大碗，多放肉！”', 'Nói rõ lắm! “Số 9, bát to, cho nhiều thịt!”', 'happy']]],
      明白: ['那三个空碗，您明白是什么意思吗？', 'Ba cái bát không đó, chú có hiểu là ý gì không ạ?', [['niu', '不明白！吃了我的面，碗还洗得那么干净！', 'Không hiểu! Ăn mì của chú, mà bát lại rửa sạch thế kia!', 'shock', 'kongwan']]],
      应该: ['您应该去问问新邻居。', 'Chú nên qua hỏi hàng xóm mới ạ.', [['niu', '我去过！我一说话，她就变成了一个球……', 'Chú qua rồi! Chú vừa mở miệng thì cô bé biến thành một quả bóng…', 'shock']]],
      发生: ['上个星期这儿发生了什么？', 'Tuần trước ở đây xảy ra chuyện gì ạ?', [['niu', '刮大风了！我的帽子都飞走了。', 'Gió to lắm! Mũ của chú bay mất luôn.', 'shock']]],
      小心: ['小心，您坐在碗上了！', 'Cẩn thận, chú ngồi lên bát rồi!', [['niu', '啊！……没关系，碗里没有面。', 'Á! …Không sao, trong bát có mì đâu.', 'sad']]]
    },
    look: {
      hao: { art: 'jiuhao', t: [['', '绿门的号码是“9”，上面和下面都有钉子。', 'Số nhà cửa xanh là “9”, trên dưới đều có đinh.']] },
      wan: { art: 'kongwan', t: [['', '三个空碗，洗得非常干净。', 'Ba cái bát không, rửa sạch bong.'], ['xin', '下面有一张小纸条：“谢谢，很好吃！”', 'Bên dưới có mẩu giấy nhỏ: “Cảm ơn, ngon lắm!”', 'shock']] }
    }
  },
  red: {
    hi: [['', '门口有一个圆圆的球。球动了一下。', 'Trước cửa có một quả bóng tròn xoe. Quả bóng nhúc nhích.'], ['tuan', '你们好……我一紧张，就会变成球。', 'Chào các bạn… Tớ cứ căng thẳng là biến thành quả bóng.', 'worry']],
    again: ['tuan', '你们想吃糖吗？', 'Các bạn ăn kẹo không?', 'happy'],
    ask: {
      外卖: ['你叫过外卖吗？', 'Bạn có gọi đồ ăn về không?', [['tuan', '没有。可是每天晚上，门口都有一碗面！', 'Không. Nhưng tối nào trước cửa cũng có một bát mì!', 'happy'], ['tuan', '这儿的邻居真热情，知道我刚搬来，天天送我吃的。', 'Hàng xóm ở đây nhiệt tình thật, biết tớ mới dọn tới nên ngày nào cũng cho đồ ăn.', 'happy']]],
      号码: ['你家的号码是多少？', 'Nhà bạn số mấy?', [['tuan', '6号啊。搬来的那天，我看得很清楚。', 'Số 6 mà. Hôm dọn tới tớ nhìn rõ lắm.', 'idle'], ['xin', '6号？我这几天一直找不到6号……', 'Số 6? Mấy hôm nay tớ tìm mãi không ra số 6…', 'worry']]],
      附近: ['你认识附近的人吗？', 'Bạn có quen ai quanh đây không?', [['tuan', '认识一个很高的叔叔。他的声音像火车一样大。', 'Tớ biết một chú rất cao. Giọng chú to như tàu hoả.', 'shock']]],
      别人: ['面会不会是别人的？', 'Mì có khi nào là của người khác không?', [['tuan', '别人的？可是都放在我家门口啊……', 'Của người khác á? Nhưng đều để trước cửa nhà tớ mà…', 'worry']]],
      着急: ['你在着急什么？', 'Bạn đang sốt ruột chuyện gì thế?', [['tuan', '妈妈说给我写信了，可是两个星期了，一封也没收到。', 'Mẹ bảo đã viết thư cho tớ, thế mà hai tuần rồi chưa nhận được lá nào.', 'sad']]],
      自行车: ['你会骑自行车吗？', 'Bạn biết đi xe đạp không?', [['tuan', '会，可是一害怕就变成球，自行车就自己走了。', 'Biết, nhưng cứ sợ là tớ thành quả bóng, xe đạp tự đi luôn.', 'worry']]],
      叔叔: ['你怕牛叔叔吗？', 'Bạn sợ chú Ngưu à?', [['tuan', '有点儿。他站在门口大声说：“我的面呢？”我以为他请我吃面。', 'Hơi hơi. Chú ấy đứng trước cửa nói to: “Mì của tôi đâu?”. Tớ tưởng chú mời tớ ăn mì.', 'worry']]],
      清楚: ['你看清楚是谁送的了吗？', 'Bạn có nhìn rõ ai mang tới không?', [['tuan', '没有，只听见自行车的声音。', 'Không, chỉ nghe tiếng xe đạp thôi.', 'idle']]],
      明白: ['碗里的糖是你放的？我明白了！', 'Kẹo trong bát là bạn để à? Tớ hiểu rồi!', [['tuan', '对！我把碗洗干净，放一块糖，送回9号。碗上写着“9号”呢。', 'Ừ! Tớ rửa sạch bát, để một viên kẹo rồi trả về nhà số 9. Trên bát ghi “số 9” mà.', 'happy', 'kongwan']]],
      应该: ['你应该告诉牛叔叔。', 'Bạn nên nói với chú Ngưu.', [['tuan', '告诉他什么？说谢谢吗？', 'Nói gì với chú ấy? Nói cảm ơn à?', 'idle']]],
      发生: ['刮大风那天，你家发生什么事了？', 'Hôm gió to, nhà bạn xảy ra chuyện gì?', [['tuan', '晚上门外“咚”的一声，我马上变成了球，没出去看。', 'Buổi tối ngoài cửa “cộp” một tiếng, tớ biến thành quả bóng ngay, không ra xem.', 'shock']]],
      小心: ['小心，地上有东西！', 'Cẩn thận, dưới đất có gì kìa!', [['tuan', '真的！谢谢，我差点儿滚过去了。', 'Thật này! Cảm ơn, suýt nữa tớ lăn qua rồi.', 'shock']]]
    },
    look: {
      hao: { art: 'jiuhao1', t: [['', '红门的号码也是“9”！有点儿歪，只有上面有钉子。', 'Số nhà cửa đỏ cũng là “9”! Hơi lệch, chỉ phía trên có đinh.'], ['xin', '一条路上，怎么会有两个9号？', 'Một con đường mà sao lại có hai nhà số 9?', 'shock']] },
      ding: { art: 'dingzi', t: [['', '地上有一个小钉子。', 'Dưới đất có một cái đinh nhỏ.'], ['xin', '是从哪儿掉下来的呢？', 'Rơi từ đâu xuống nhỉ?', 'worry']] }
    }
  },
  noodle: {
    hi: [['nai', '来吃面吗？今天不送外卖，自行车累了。', 'Tới ăn mì à? Hôm nay bà không giao hàng, xe đạp mệt rồi.', 'happy'], ['xin', '是自行车累了，还是您累了？', 'Xe đạp mệt hay bà mệt ạ?', 'happy']],
    again: ['nai', '问吧，面还要等三分钟。', 'Hỏi đi, mì còn phải chờ ba phút.', 'idle'],
    ask: {
      外卖: ['牛叔叔的外卖，您送到哪儿了？', 'Đồ ăn của chú Ngưu, bà giao tới đâu ạ?', [['nai', '送到9号了！我骑进那条路，第一个9号就是。', 'Giao tới số 9 rồi! Bà đạp vào con đường đó, nhà số 9 đầu tiên chính là nó.', 'happy'], ['xin', '第一个？还有第二个吗？', 'Đầu tiên? Còn cái thứ hai ạ?', 'shock']]],
      号码: ['您看清楚号码了吗？', 'Bà có nhìn rõ số nhà không ạ?', [['nai', '我老了，眼睛可没老！门上就是9。', 'Bà già rồi, chứ mắt đã già đâu! Trên cửa đúng là số 9.', 'worry']]],
      附近: ['您常去那附近吗？', 'Bà có hay tới quanh đó không ạ?', [['nai', '以前不常去。上个星期他才开始叫外卖。', 'Trước đây không hay. Tuần trước cậu ấy mới bắt đầu gọi đồ ăn.', 'idle']]],
      别人: ['这三天，别人叫外卖了吗？', 'Ba ngày nay có người khác gọi đồ ăn không ạ?', [['nai', '下雨的时候多，这几天就他一个人。', 'Trời mưa mới nhiều, mấy hôm nay chỉ có mỗi cậu ấy.', 'idle']]],
      着急: ['牛叔叔着急了。', 'Chú Ngưu sốt ruột rồi ạ.', [['nai', '他昨天打了八次电话！我说：“碗都空了，你还说没吃？”', 'Hôm qua cậu ấy gọi tám cuộc! Bà bảo: “Bát sạch trơn rồi mà cậu còn nói chưa ăn?”', 'worry']]],
      自行车: ['您骑自行车送面，汤不会出来吗？', 'Bà đạp xe giao mì, nước không sánh ra ạ?', [['nai', '不会！我年轻的时候，自行车比赛拿过第一。', 'Không! Hồi trẻ bà từng giành giải nhất đua xe đạp đấy.', 'happy']]],
      叔叔: ['牛叔叔每次吃多少？', 'Mỗi lần chú Ngưu ăn bao nhiêu ạ?', [['nai', '他叫一大碗，然后问我：“有没有更大的？”', 'Cậu ấy gọi một bát to, rồi hỏi bà: “Có bát nào to hơn không?”', 'happy']]],
      清楚: ['那天晚上，路上看得清楚吗？', 'Tối hôm đó đường có nhìn rõ không ạ?', [['nai', '清楚。红门前面有灯，绿门前面没有。', 'Rõ. Trước cửa đỏ có đèn, trước cửa xanh thì không.', 'idle']]],
      明白: ['您送到了红门？我有点儿明白了……', 'Bà giao tới cửa đỏ ạ? Cháu hơi hiểu ra rồi…', [['nai', '红门，绿门，我不管。我只看号码。', 'Cửa đỏ cửa xanh bà không quan tâm. Bà chỉ nhìn số nhà.', 'idle']]],
      应该: ['这面钱应该谁给？', 'Tiền mì này ai nên trả ạ?', [['nai', '谁吃了谁给！……可是吃的人还写了“很好吃”，我不好意思要。', 'Ai ăn người ấy trả! …Nhưng người ăn còn viết “ngon lắm”, bà ngại đòi.', 'happy']]],
      发生: ['以前发生过这样的事吗？', 'Trước đây từng xảy ra chuyện thế này chưa ạ?', [['nai', '没有。以前那条路上，只有一个9号。', 'Chưa. Trước đây trên con đường đó chỉ có một nhà số 9.', 'shock']]],
      小心: ['小心，面汤很热！', 'Cẩn thận, nước mì nóng lắm ạ!', [['nai', '我做了五十年面，是汤怕我。', 'Bà nấu mì năm mươi năm rồi, nước mì phải sợ bà.', 'happy']]]
    },
    look: {
      zhao: { art: 'liuzhao', t: [['', '墙上有一张旧照片：红门的号码是“6”！', 'Trên tường có một tấm ảnh cũ: số nhà cửa đỏ là “6”!'], ['nai', '这是去年照的。怎么了？', 'Ảnh chụp năm ngoái đấy. Sao thế?', 'idle']] },
      che: { art: 'zixingche', t: [['', '自行车上放着一个外卖箱子，上面写着“9号，大碗”。', 'Trên xe đạp có thùng giao đồ ăn, ghi “số 9, bát to”.'], ['xin', '号码没写错啊。', 'Số có ghi sai đâu nhỉ.', 'worry']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { niu: [['我饿得想不出来了。', 'Chú đói quá không nghĩ nổi nữa.'], ['这个能吃吗？', 'Cái này ăn được không?']], tuan: [['我不太清楚……', 'Tớ không rõ lắm…'], ['别……别问了，我要变球了！', 'Đừng… đừng hỏi nữa, tớ sắp thành quả bóng rồi!']], nai: [['先吃面，再说话。', 'Ăn mì đã rồi hẵng nói.'], ['这个我不懂，我只懂面。', 'Cái này bà không rành, bà chỉ rành mì.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['niu外卖', ['xin', '你问问牛叔叔，外卖是哪儿的。', 'Cậu hỏi chú Ngưu xem đồ ăn gọi ở đâu.', 'idle']],
    ['greenwan', ['xin', '绿门前面的空碗，我们还没看呢。', 'Mấy cái bát không trước cửa xanh mình chưa xem.', 'idle']],
    ['tuan外卖', ['xin', '你问问红门的新邻居，她叫没叫外卖。', 'Cậu hỏi hàng xóm mới ở cửa đỏ xem có gọi đồ ăn không.', 'idle']],
    ['redhao', ['xin', '红门上有什么？我好像看见了一个号码。', 'Trên cửa đỏ có gì nhỉ? Hình như tớ thấy một con số.', 'worry']],
    ['nai外卖', ['xin', '你问问豆奶奶，外卖送到哪儿了。', 'Cậu hỏi bà Đậu xem đồ ăn giao tới đâu.', 'idle']],
    ['noodlezhao', ['xin', '面馆的墙上有一张照片，你看见了吗？', 'Trên tường quán mì có một tấm ảnh, cậu thấy chưa?', 'idle']]
  ],
  goTo: ['xin', '我们去红门，再看看那个号码！', 'Mình tới cửa đỏ, nhìn lại con số đó đi!', 'shock'],
  think: {
    start: [['xin', '牛叔叔、团团、豆奶奶，三个人说的都不一样。谁说错了？', 'Chú Ngưu, Đoàn Đoàn, bà Đậu, ba người nói ba kiểu. Ai nói sai?', 'worry'], ['ni', '他们都没说错。', 'Không ai nói sai cả.']],
    a: ['豆奶奶看得很{清楚}：门上是“9”。', 'Bà Đậu nhìn rất rõ: trên cửa là số “9”.'],
    pick: { q: '都没说错？那问题在哪儿？给我看两个东西！', vi: 'Không ai sai? Vậy trục trặc ở đâu? Cho tớ xem hai thứ đi!', ok: ['外卖', '号码'] },
    b: [['牛叔叔的{外卖}，送到了红门。', 'Đồ ăn của chú Ngưu bị giao tới cửa đỏ.'], ['两个门上的{号码}，现在都是“9”。', 'Số trên hai cánh cửa giờ đều là “9”.']],
    end: [['xin', '可是照片上，红门是6号啊！6怎么会变成9？', 'Nhưng trong ảnh, cửa đỏ là số 6 mà! 6 sao biến thành 9 được?', 'shock'], ['ni', '你把头倒过来看看。', 'Cậu lộn đầu xuống nhìn thử xem.']]
  },
  truth: [
    ['ni', '团团，你看看你家的号码。', 'Đoàn Đoàn, bạn nhìn số nhà mình đi.'],
    ['tuan', '9？！我家什么时候变成9号了？', '9 á?! Nhà tớ thành số 9 từ bao giờ thế?', 'shock', 'jiuhao1'],
    ['ni', '刮大风那天，下面的钉子掉了，号码倒过来了。', 'Hôm gió to, cái đinh bên dưới rơi mất, con số bị lộn ngược.'],
    ['xin', '转一下……是6！', 'Xoay một cái… là 6!', 'happy', 'liuhao'],
    ['tuan', '那……我吃的面，都是牛叔叔的？！', 'Vậy… mì tớ ăn toàn là của chú Ngưu?!', 'shock'],
    ['xin', '你吃了他三碗面，送了他三个空碗。', 'Bạn ăn của chú ba bát mì, tặng lại chú ba cái bát không.', 'worry'],
    ['tuan', '还有三块糖……我应该怎么办？我要变球了！', 'Còn ba viên kẹo nữa… Tớ nên làm sao đây? Tớ sắp thành quả bóng rồi!', 'worry'],
    ['ni', '别着急，牛叔叔还不明白发生了什么。我来告诉他。', 'Đừng sốt ruột, chú Ngưu còn chưa hiểu chuyện gì xảy ra. Để tớ nói với chú.'],
    ['xin', '等一下！6号……6号！我包里有你妈妈的三封信！', 'Khoan! Số 6… số 6! Trong túi tớ có ba lá thư của mẹ bạn!', 'shock', 'xinfeng']
  ],
  q2: { q: '面为什么送到了红门？', vi: 'Vì sao mì bị giao tới cửa đỏ?', a: ['号码倒了，6看起来像9。', '团团写错了号码。', '豆奶奶的眼睛不好。'] },
  write: [['xin', '快给牛叔叔写信吧，他的肚子又打雷了。', 'Viết thư cho chú Ngưu nhanh đi, bụng chú lại nổi sấm rồi.', 'happy']],
  reply: { who: 'niu', to: '牛叔叔：', from: '邮局', s: [['您别{着急}，没有人要拿您的面。', 'Chú đừng sốt ruột, không ai định lấy mì của chú đâu.'], ['红门的{号码}倒了，6变成了9。', 'Số nhà cửa đỏ bị lộn ngược, 6 thành 9.'], ['所以您的{外卖}都送到了那儿。', 'Nên đồ ăn của chú đều bị giao tới đó.'], ['新邻居不{明白}，以为是您请客，也送了您三块糖。', 'Hàng xóm mới không hiểu, tưởng chú mời, cũng biếu lại chú ba viên kẹo.'], ['晚上{应该}有面吃了，这次您在门口等吧！', 'Tối nay chắc là có mì ăn rồi, lần này chú ra cửa đợi nhé!']] },
  night: [['xin', '6、9、6、9……我倒着睡，会不会变成别人？', '6, 9, 6, 9… Tớ ngủ lộn ngược thì có biến thành người khác không?', 'worry']],
  recall: { hi: [['xin', '早！我没变。昨天的事，你还记得吗？', 'Chào buổi sáng! Tớ không biến thành ai cả. Chuyện hôm qua cậu còn nhớ không?', 'happy']], s: [['{附近}的路上只有两个门。', 'Trên con đường gần đây chỉ có hai cánh cửa.'], ['那天{发生}了什么？刮大风了。', 'Hôm đó đã xảy ra chuyện gì? Gió to.'], ['豆奶奶骑着{自行车}送面。', 'Bà Đậu đạp xe đi giao mì.'], ['{叔叔}的声音很大，可是对人很好。', 'Giọng chú to lắm, nhưng chú đối tốt với mọi người.'], ['面太热了，吃的时候要{小心}。', 'Mì nóng lắm, lúc ăn phải cẩn thận.']], end: [['xin', '晚上豆奶奶送面，我们也去看看！', 'Tối nay bà Đậu giao mì, mình cũng tới xem nhé!', 'happy']] },
  party: { bg: 'lane', min: 390, cast: [['niu', -1], ['tuan', 1], ['nai', 0]], s: [
    ['nai', '外卖来了！这次是哪个9号？', 'Đồ ăn tới đây! Lần này là số 9 nào?', 'happy'],
    ['niu', '我！我在这儿！等了四天了！', 'Tôi! Tôi ở đây! Đợi bốn ngày rồi!', 'shock', 'waimai'],
    ['tuan', '牛叔叔，对不起……我吃了您三碗面。', 'Chú Ngưu ơi, cháu xin lỗi… cháu ăn mất ba bát mì của chú.', 'worry'],
    ['niu', '好吃吗？', 'Ngon không?', 'idle'],
    ['tuan', '非……非常好吃。', 'Cực… cực kỳ ngon ạ.', 'worry'],
    ['niu', '那就对了！明天我们一起吃。你带糖！', 'Thế mới phải chứ! Mai chú cháu mình ăn chung. Cháu mang kẹo nhé!', 'happy'],
    ['nai', '可是今天有四碗面，第四碗是谁的？', 'Nhưng hôm nay có bốn bát mì, bát thứ tư là của ai?', 'worry'],
    ['niu', '……也是我的。', '…Cũng là của tôi.', 'happy']
  ] },
  mails: [
    { who: 'niu', d: 1, s: [['我帮团团修好了{号码}，用了八个钉子。', 'Chú sửa số nhà giúp Đoàn Đoàn rồi, dùng tám cái đinh.'], ['现在{外卖}一到，我们两家一起吃。', 'Giờ đồ ăn vừa tới là hai nhà ăn chung.'], ['{附近}又有人搬来了，我先看了看他家的门。', 'Quanh đây lại có người dọn tới, chú ngó cửa nhà họ trước đã.'], ['我不{着急}了，可是我还是很饿。', 'Chú hết sốt ruột rồi, nhưng vẫn đói.']] },
    { who: 'tuan', d: 3, s: [['妈妈的信都收到了，她问我{应该}带什么来。', 'Thư của mẹ tớ nhận được hết rồi, mẹ hỏi nên mang gì tới.'], ['我写得很{清楚}：“带一个大碗！”', 'Tớ viết rất rõ: “Mang một cái bát to!”'], ['牛{叔叔}教我修东西，我教他做饭。', 'Chú Ngưu dạy tớ sửa đồ, tớ dạy chú nấu cơm.'], ['昨天{发生}了一件大事：消防车没来！', 'Hôm qua xảy ra một chuyện lớn: xe cứu hoả không tới!']] },
    { who: 'nai', d: 7, s: [['我的{自行车}坏了，慢爷爷帮我修。', 'Xe đạp của bà hỏng, ông Mạn sửa giúp bà.'], ['他修了三天，我才{明白}，他{其实}不会修。', 'Ông ấy sửa ba ngày bà mới hiểu ra, thật ra ông ấy không biết sửa.'], ['{别人}都笑他，我没{生气}。', 'Người khác đều cười ông ấy, bà thì không giận.'], ['你们来吃面吧！路上{小心}，{记得}带伞。', 'Các cháu tới ăn mì đi! Đi đường cẩn thận, nhớ mang ô.']] }
  ]
};
