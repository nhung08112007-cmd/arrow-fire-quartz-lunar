'use strict';
/* ===== Vụ 4: Miếng bánh biến mất (HSK 3) ===== cách viết xem case1.js */
Object.assign(WORD, {
  蛋糕: { py: 'dàn gāo', vi: 'bánh ngọt, bánh kem', art: 'dangao' }, 冰箱: { py: 'bīng xiāng', vi: 'tủ lạnh', art: 'bingxiang' }, 检查: { py: 'jiǎn chá', vi: 'kiểm tra; khám', art: 'jiancha' }, 饿: { py: 'è', vi: 'đói', art: 'eduzi' },
  办法: { py: 'bàn fǎ', vi: 'cách, biện pháp', art: 'banfa' }, 甜: { py: 'tián', vi: 'ngọt', art: 'tian' }, 牙: { py: 'yá', vi: 'răng', art: 'ya' }, 健康: { py: 'jiàn kāng', vi: 'khoẻ mạnh; sức khoẻ', art: 'jiankang' },
  注意: { py: 'zhù yì', vi: 'chú ý, để ý', art: 'zhuyi' }, 习惯: { py: 'xí guàn', vi: 'thói quen; quen với', art: 'xiguan' }, 衬衫: { py: 'chèn shān', vi: 'áo sơ mi', art: 'chenshan' }, 同意: { py: 'tóng yì', vi: 'đồng ý', art: 'tongyi' }
});
Object.assign(NAME, { bai: ['白医生', 'Bác sĩ Bạch'], liang: ['亮亮', 'Lượng Lượng'] });

CASES[4] = {
  title: '少了一块蛋糕', vi: 'Miếng bánh biến mất', day: 22, wd: 5, min: 230,
  words: ['蛋糕', '冰箱', '检查', '饿', '办法', '甜', '牙', '健康', '注意', '习惯', '衬衫', '同意'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], shop: ['面包店', 'Tiệm bánh', 'yuan', 'shop2'], hosp: ['医院', 'Bệnh viện', 'bai'], street: ['路口', 'Góc phố', 'liang'] },
  first: 'shop', unlock: 'yuan蛋糕', unlockVi: 'Mở thêm hai nơi: bệnh viện và góc phố', culprit: 'hosp', need: { f: ['bai甜', 'liang蛋糕', 'shopdangao', 'hospchenshan'], w: ['牙', '衬衫'] },
  intro: [
    ['xin', '下午好！圆圆又来信了。', 'Chào buổi chiều! Viên Viên lại gửi thư tới.', 'happy'],
    ['xin', '她好像很着急。我们快看看吧！', 'Hình như cô ấy sốt ruột lắm. Mình xem nhanh đi!', 'worry']
  ],
  letterFrom: 'yuan',
  letter: [
    ['yuan', '你好！我是面包店的圆圆。', 'Chào bạn! Tôi là Viên Viên ở tiệm bánh đây.'],
    ['yuan', '这个星期，每天早上都少一块蛋糕！', 'Tuần này, sáng nào cũng thiếu một miếng bánh kem!'],
    ['yuan', '我晚上检查过冰箱，十块都在。', 'Buổi tối tôi đã kiểm tra tủ lạnh, đủ cả mười miếng.'],
    ['yuan', '第二天只有九块了。是谁晚上这么饿？', 'Hôm sau chỉ còn chín. Ai mà tối đến đói dữ vậy?'],
    ['yuan', '我没有办法了，请你来帮帮我！', 'Tôi hết cách rồi, bạn tới giúp tôi với!']
  ],
  q1: { q: '圆圆的面包店怎么了？', vi: 'Tiệm bánh của Viên Viên bị làm sao?', a: ['每天早上都少一块蛋糕。', '冰箱坏了，蛋糕也坏了。', '圆圆很饿，吃了十块蛋糕。'] },
  go: [['xin', '有人晚上吃蛋糕！我们去面包店看看！', 'Có người ăn bánh ban đêm! Mình tới tiệm bánh xem sao!', 'shock']],

  shop: {
    hi: [['yuan', '你们来了！今天早上又少了一块！', 'Các bạn tới rồi! Sáng nay lại thiếu một miếng!', 'sad'], ['xin', '别着急，我们一定能找到他！', 'Đừng cuống, bọn mình nhất định tìm ra người đó!', 'happy']],
    again: ['yuan', '你发现什么了吗？', 'Bạn phát hiện ra gì chưa?', 'worry'],
    ask: {
      蛋糕: ['少了什么蛋糕？', 'Thiếu loại bánh nào?', [['yuan', '最甜的那种，上面有水果。', 'Loại ngọt nhất, bên trên có trái cây.', 'sad', 'dangao'], ['yuan', '路口的亮亮晚上不睡觉，他可能看见了什么。', 'Lượng Lượng ở góc phố ban đêm không ngủ, có khi anh ấy thấy gì đó.', 'idle'], ['yuan', '还有旁边医院的白医生，他每天很晚才下班。', 'Còn bác sĩ Bạch ở bệnh viện bên cạnh nữa, ngày nào cũng tan làm rất muộn.', 'idle']]],
      冰箱: ['冰箱里都有什么？', 'Trong tủ lạnh có những gì?', [['yuan', '牛奶、鸡蛋和蛋糕。每天只少蛋糕！', 'Sữa, trứng và bánh kem. Ngày nào cũng chỉ thiếu bánh kem!', 'worry']]],
      检查: ['晚上你检查门了吗？', 'Buổi tối bạn có kiểm tra cửa không?', [['yuan', '啊！我只检查蛋糕，忘记检查门了。', 'Á! Tôi chỉ kiểm tra bánh, quên kiểm tra cửa.', 'shock']]],
      饿: ['是不是你自己晚上饿了？', 'Có phải chính bạn đói lúc nửa đêm không?', [['yuan', '不是我！……我晚上只吃面包。', 'Không phải tôi! …Buổi tối tôi chỉ ăn bánh mì thôi.', 'shock']]],
      办法: ['你想过什么办法？', 'Bạn đã thử cách gì chưa?', [['yuan', '我在冰箱上写了“别吃我”，可是没有用。', 'Tôi viết “Đừng ăn tôi” lên tủ lạnh, mà chẳng ăn thua.', 'sad']]],
      甜: ['你也喜欢吃甜的吗？', 'Bạn cũng thích ăn ngọt à?', [['yuan', '当然！不喜欢甜的，怎么做蛋糕？', 'Tất nhiên! Không thích ngọt thì làm bánh kem sao được?', 'happy']]],
      牙: ['你的牙大吗？', 'Răng bạn có to không?', [['yuan', '你看，我的牙很小。吃一块要很久呢！', 'Bạn xem, răng tôi bé xíu. Ăn một miếng lâu lắm đấy!', 'happy']]],
      健康: ['每天吃蛋糕健康吗？', 'Ngày nào cũng ăn bánh kem có khoẻ không?', [['yuan', '白医生说不健康。他每次来都这么说！', 'Bác sĩ Bạch bảo không khoẻ. Lần nào tới ông ấy cũng nói thế!', 'worry']]],
      注意: ['你注意到什么了吗？', 'Bạn có để ý thấy gì không?', [['yuan', '有！每次少的都是最大的一块。', 'Có! Lần nào mất cũng là miếng to nhất.', 'shock']]],
      习惯: ['你习惯几点睡觉？', 'Bạn quen ngủ lúc mấy giờ?', [['yuan', '九点。早上四点我就要做面包了。', 'Chín giờ. Bốn giờ sáng tôi đã phải làm bánh rồi.', 'idle']]],
      衬衫: ['谁常常穿白衬衫？', 'Ai hay mặc áo sơ mi trắng?', [['yuan', '不知道。我只看蛋糕，不看衬衫。', 'Không biết. Tôi chỉ nhìn bánh, có nhìn áo đâu.', 'idle']]]
    },
    look: {
      zhi: { art: 'zhi', t: [['', '冰箱上写着：“别吃我！”', 'Trên tủ lạnh có viết: “Đừng ăn tôi!”'], ['xin', '他看见了，还是吃了！', 'Hắn thấy rồi mà vẫn ăn!', 'shock']] },
      dangao: { art: 'yikou', t: [['', '这块蛋糕有人吃了一口。', 'Miếng bánh này có người cắn một miếng.'], ['xin', '看，这个人有两颗大牙！', 'Nhìn này, người này có hai cái răng to!', 'shock']] },
      qian: { art: 'qian', t: [['', '冰箱下面有很多钱。', 'Dưới gầm tủ lạnh có rất nhiều tiền.'], ['xin', '奇怪！这是谁放的？', 'Lạ thật! Ai để ở đây nhỉ?', 'worry']] }
    }
  },
  hosp: {
    hi: [['bai', '请坐！我先给你们检查一下身体。', 'Mời ngồi! Để tôi khám cho các bạn trước đã.', 'idle'], ['bai', '注意，想要身体健康，就别吃糖，别吃蛋糕！', 'Chú ý, muốn cơ thể khoẻ mạnh thì đừng ăn kẹo, đừng ăn bánh kem!', 'happy']],
    again: ['bai', '你哪儿不舒服？', 'Bạn thấy khó chịu ở đâu?', 'idle'],
    ask: {
      甜: ['您喜欢吃甜的吗？', 'Bác sĩ có thích ăn ngọt không?', [['bai', '我？我从来不吃甜的东西！', 'Tôi á? Tôi chưa bao giờ ăn đồ ngọt!', 'shock']]],
      蛋糕: ['您吃过圆圆的蛋糕吗？', 'Bác sĩ từng ăn bánh kem của Viên Viên chưa?', [['bai', '没吃过。……上面的水果很新鲜。', 'Chưa ăn. …Trái cây bên trên tươi lắm.', 'idle'], ['xin', '没吃过，怎么知道水果很新鲜？', 'Chưa ăn sao biết trái cây tươi ạ?', 'worry']]],
      冰箱: ['医院的冰箱里有什么？', 'Trong tủ lạnh của bệnh viện có gì ạ?', [['bai', '只有药和水。没有蛋糕，真的没有！', 'Chỉ có thuốc và nước. Không có bánh kem, thật sự không có!', 'worry']]],
      检查: ['您每天检查很多病人吗？', 'Mỗi ngày bác sĩ khám nhiều bệnh nhân lắm ạ?', [['bai', '很多。检查完，外面已经黑了。', 'Nhiều lắm. Khám xong thì ngoài trời đã tối rồi.', 'sad']]],
      饿: ['晚上工作，您饿不饿？', 'Làm việc buổi tối bác sĩ có đói không?', [['bai', '很饿……不，不饿！医生不会饿！', 'Đói lắm… à không, không đói! Bác sĩ không biết đói!', 'shock']]],
      办法: ['想吃甜的，有什么办法？', 'Thèm đồ ngọt thì có cách gì ạ?', [['bai', '多喝水，早点儿睡觉。……这个办法没有用。', 'Uống nhiều nước, ngủ sớm một chút. …Cách này chẳng ăn thua.', 'sad']]],
      牙: ['您的牙真大！', 'Răng bác sĩ to thật!', [['bai', '我是兔子，牙当然大！……你问这个做什么？', 'Tôi là thỏ, răng tất nhiên to! …Bạn hỏi cái này làm gì?', 'worry']]],
      健康: ['怎么做才健康？', 'Làm thế nào mới khoẻ mạnh ạ?', [['bai', '多运动，多吃水果，少吃甜的。', 'Vận động nhiều, ăn nhiều trái cây, ăn ít đồ ngọt.', 'happy']]],
      注意: ['我们还要注意什么？', 'Bọn cháu còn phải chú ý gì nữa?', [['bai', '注意休息。还有，别去问亮亮！', 'Chú ý nghỉ ngơi. Còn nữa, đừng đi hỏi Lượng Lượng!', 'shock']]],
      习惯: ['您有什么坏习惯吗？', 'Bác sĩ có thói quen xấu nào không?', [['bai', '没有！……有一个，可是我不能说。', 'Không có! …Có một cái, nhưng tôi không nói được.', 'sad']]],
      衬衫: ['您的衬衫上是什么？', 'Trên áo sơ mi của bác sĩ là gì thế ạ?', [['bai', '这是……药！对，白色的药！', 'Đây là… thuốc! Đúng rồi, thuốc màu trắng!', 'shock']]]
    },
    look: {
      chenshan: { art: 'chenshan', t: [['', '那儿有一件白衬衫，上面有一点儿蛋糕。', 'Đằng kia có một cái áo sơ mi trắng, trên áo dính chút bánh kem.'], ['xin', '医院里怎么会有蛋糕？', 'Sao trong bệnh viện lại có bánh kem?', 'shock']] },
      pai: { art: 'jiankang', t: [['', '这儿写着：少吃甜的，身体健康！', 'Ở đây có viết: Ăn ít đồ ngọt, cơ thể khoẻ mạnh!'], ['xin', '我每天只吃三块糖……', 'Mỗi ngày tớ chỉ ăn có ba viên kẹo…', 'worry']] },
      ya: { art: 'ya', t: [['', '桌子上有一颗很大的牙。', 'Trên bàn có một cái răng rất to.'], ['bai', '别害怕，那不是真的。', 'Đừng sợ, cái đó không phải thật đâu.', 'happy']] }
    }
  },
  street: {
    hi: [['liang', '呼……呼……', 'Khò… khò…', 'blink'], ['xin', '亮亮！现在是下午！', 'Lượng Lượng ơi! Giờ là buổi chiều rồi!', 'shock'], ['liang', '我习惯白天睡觉，晚上工作。什么事？', 'Tôi quen ngủ ban ngày, làm việc ban đêm. Có chuyện gì?', 'idle']],
    again: ['liang', '呼……你说，我在听。', 'Khò… Bạn nói đi, tôi đang nghe.', 'blink'],
    ask: {
      蛋糕: ['你看见谁拿了蛋糕？', 'Anh có thấy ai lấy bánh kem không?', [['liang', '晚上十点，有人从面包店出来，一边走一边吃。', 'Mười giờ tối, có người từ tiệm bánh đi ra, vừa đi vừa ăn.', 'idle'], ['liang', '太黑了，我只看见他穿着白衬衫。', 'Tối quá, tôi chỉ thấy người đó mặc áo sơ mi trắng.', 'idle', 'chenshan']]],
      冰箱: ['你家有冰箱吗？', 'Nhà anh có tủ lạnh không?', [['liang', '没有。我住在树上，冰箱太大了。', 'Không. Tôi ở trên cây, tủ lạnh to quá.', 'sad']]],
      检查: ['你晚上检查什么？', 'Buổi tối anh kiểm tra gì?', [['liang', '检查每个店的门。面包店的门常常没关！', 'Kiểm tra cửa của từng tiệm. Cửa tiệm bánh hay quên đóng lắm!', 'worry']]],
      饿: ['你晚上饿了怎么办？', 'Buổi tối anh đói thì làm sao?', [['liang', '我喝咖啡。喝完就不饿了，也不想睡觉了。', 'Tôi uống cà phê. Uống xong là hết đói, cũng hết buồn ngủ.', 'happy']]],
      办法: ['有什么办法能找到他？', 'Có cách nào tìm ra người đó không?', [['liang', '看衣服，看牙。简单吧？', 'Nhìn áo, nhìn răng. Đơn giản nhỉ?', 'happy']]],
      甜: ['你喜欢吃甜的吗？', 'Anh có thích ăn ngọt không?', [['liang', '不喜欢。我连咖啡里都不放糖。', 'Không thích. Cà phê tôi còn chẳng bỏ đường.', 'idle']]],
      牙: ['你看见他的牙了吗？', 'Anh có thấy răng người đó không?', [['liang', '看见了！他吃得很高兴，一直在笑，牙很大。', 'Thấy! Người đó ăn vui lắm, cứ cười suốt, răng rất to.', 'happy']]],
      健康: ['晚上不睡觉，健康吗？', 'Buổi tối không ngủ thì có khoẻ không?', [['liang', '我白天睡得很好。你看，现在我也……呼……', 'Ban ngày tôi ngủ ngon lắm. Xem này, bây giờ tôi cũng… khò…', 'blink']]],
      注意: ['你还注意到什么了？', 'Anh còn để ý thấy gì nữa?', [['liang', '他每次去的时候，手里都拿着钱。', 'Lần nào tới, trong tay người đó cũng cầm tiền.', 'idle', 'qian']]],
      习惯: ['他习惯几点来？', 'Người đó quen tới lúc mấy giờ?', [['liang', '每天晚上十点，他下班以后。', 'Mười giờ mỗi tối, sau khi tan làm.', 'idle']]],
      衬衫: ['谁常常穿白衬衫？', 'Ai hay mặc áo sơ mi trắng?', [['liang', '很多人都穿。可是耳朵那么长的，只有一个。', 'Nhiều người mặc lắm. Nhưng tai dài như thế thì chỉ có một.', 'shock']]]
    },
    look: {
      deng: { art: 'deng', t: [['', '这儿的灯不太亮，晚上看不清楚。', 'Đèn ở đây không sáng lắm, buổi tối nhìn không rõ.'], ['liang', '没关系，我的眼睛很亮！', 'Không sao, mắt tôi sáng lắm!', 'happy']] },
      pai: { art: 'pai', t: [['', '左边是面包店，右边是医院。', 'Bên trái là tiệm bánh, bên phải là bệnh viện.'], ['xin', '真近！走两分钟就到了。', 'Gần thật! Đi hai phút là tới.', 'shock']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { yuan: [['这个我不知道。', 'Cái này tôi không biết.'], ['我现在只想着蛋糕！', 'Giờ tôi chỉ nghĩ tới bánh thôi!']], bai: [['这个不是病，我不知道。', 'Cái này không phải bệnh, tôi không biết.'], ['你先多喝水。', 'Bạn uống nhiều nước trước đã.']], liang: [['呼……', 'Khò…'], ['你晚上再来问我吧。', 'Tối bạn quay lại hỏi tôi nhé.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['yuan蛋糕', ['xin', '你问问圆圆，少了什么蛋糕。', 'Cậu hỏi Viên Viên xem thiếu loại bánh nào.', 'idle']],
    ['shopdangao', ['xin', '在面包店里看一看吧，冰箱里有什么？', 'Nhìn quanh tiệm bánh đi, trong tủ lạnh có gì nhỉ?', 'idle']],
    ['liang蛋糕', ['xin', '亮亮晚上不睡觉。你问问他看见了谁。', 'Lượng Lượng ban đêm không ngủ. Cậu hỏi xem anh ấy thấy ai.', 'idle']],
    ['bai甜', ['xin', '你问问白医生，他喜欢吃甜的吗？', 'Cậu hỏi bác sĩ Bạch xem ông ấy có thích ăn ngọt không.', 'idle']],
    ['hospchenshan', ['xin', '在医院里看一看吧，那儿有一件衣服。', 'Nhìn quanh bệnh viện đi, ở đó có một cái áo.', 'idle']]
  ],
  goTo: ['xin', '我们去医院找白医生吧！', 'Mình tới bệnh viện tìm bác sĩ Bạch đi!', 'happy'],
  think: {
    start: [['xin', '我们想一想。白医生说了什么？', 'Mình nghĩ thử nào. Bác sĩ Bạch đã nói gì?', 'idle']],
    a: ['白医生说：“我从来不吃{甜}的东西。”', 'Bác sĩ Bạch nói: “Tôi chưa bao giờ ăn đồ ngọt.”'],
    pick: { q: '真的吗？哪两个东西能告诉我们是谁？', vi: 'Thật không? Hai thứ nào cho mình biết đó là ai?', ok: ['牙', '衬衫'] },
    b: [['吃蛋糕的人有两颗大{牙}。', 'Người ăn bánh có hai cái răng to.'], ['他穿着白{衬衫}，上面还有蛋糕。', 'Người đó mặc áo sơ mi trắng, trên áo còn dính bánh.']],
    end: [['xin', '每天晚上吃蛋糕的人，就是白医生！', 'Người tối nào cũng ăn bánh chính là bác sĩ Bạch!', 'shock']]
  },
  truth: [
    ['ni', '白医生，蛋糕是您吃的吧？', 'Bác sĩ Bạch, bánh là bác sĩ ăn đúng không?'],
    ['bai', '……你们怎么知道的？', '…Sao các bạn biết?', 'shock'],
    ['xin', '您的衬衫上还有蛋糕呢！', 'Trên áo bác sĩ vẫn còn dính bánh kìa!', 'happy'],
    ['bai', '对不起！我每天都告诉别人，甜的不健康。', 'Xin lỗi! Ngày nào tôi cũng bảo người khác rằng đồ ngọt không tốt cho sức khoẻ.', 'sad'],
    ['bai', '可是我下班的时候又累又饿，太想吃了……', 'Nhưng lúc tan làm tôi vừa mệt vừa đói, thèm quá…', 'sad'],
    ['bai', '我每次都在冰箱旁边放了钱，可是不好意思说。', 'Lần nào tôi cũng để tiền cạnh tủ lạnh, nhưng ngại không dám nói.', 'worry'],
    ['xin', '钱都在冰箱下面！圆圆没看见！', 'Tiền rơi hết xuống gầm tủ lạnh rồi! Viên Viên không thấy!', 'shock'],
    ['ni', '医生也可以吃蛋糕。一个星期一块，您同意吗？', 'Bác sĩ cũng được ăn bánh mà. Mỗi tuần một miếng, bác sĩ đồng ý không?'],
    ['bai', '同意！这个办法太好了！', 'Đồng ý! Cách này hay quá!', 'happy']
  ],
  q2: { q: '圆圆为什么不知道有人放了钱？', vi: 'Vì sao Viên Viên không biết có người để tiền?', a: ['钱在冰箱下面，她没看见。', '白医生从来没放过钱。', '她把钱都买水果了。'] },
  write: [['xin', '圆圆还在着急呢。我们给她写信吧！', 'Viên Viên vẫn đang sốt ruột đấy. Mình viết thư cho cô ấy đi!', 'idle']],
  reply: { who: 'yuan', to: '圆圆：', from: '邮局', s: [['晚上吃{蛋糕}的人是白医生。', 'Người ăn bánh buổi tối là bác sĩ Bạch.'], ['他下班很晚，那时候特别{饿}。', 'Ông ấy tan làm rất muộn, lúc đó đói lắm.'], ['他每次都放了钱，钱在{冰箱}下面。', 'Lần nào ông ấy cũng để tiền, tiền ở dưới gầm tủ lạnh.'], ['他总是说{健康}最重要，所以不好意思告诉你。', 'Ông ấy luôn nói sức khoẻ là quan trọng nhất, nên ngại không dám nói với bạn.'], ['我们有个好{办法}：明天请他来店里吃吧！', 'Bọn mình có cách hay: mai mời ông ấy tới tiệm ăn nhé!']] },
  night: [['xin', '写到蛋糕，我也饿了……明天见！', 'Viết tới bánh kem, tớ cũng đói rồi… Mai gặp nhé!', 'worry']],
  recall: { hi: [['xin', '早上好！昨天的事，你还记得吗？', 'Chào buổi sáng! Chuyện hôm qua cậu còn nhớ không?', 'happy']], s: [['亮亮{习惯}晚上工作，他看见了那个人。', 'Lượng Lượng quen làm việc ban đêm, anh ấy đã thấy người đó.'], ['那个人穿着白{衬衫}，一边走一边吃。', 'Người đó mặc áo sơ mi trắng, vừa đi vừa ăn.'], ['其实，白医生最喜欢吃{甜}的。', 'Thật ra bác sĩ Bạch thích đồ ngọt nhất.'], ['一个星期吃一块，他{同意}了。', 'Mỗi tuần ăn một miếng, ông ấy đồng ý rồi.']], end: [['xin', '你都记得！走，我们去吃蛋糕！', 'Cậu nhớ hết luôn! Đi, mình đi ăn bánh thôi!', 'happy']] },
  party: { bg: 'shop3', min: 180, cast: [['liang', -1], ['bai', 1], ['yuan', 0]], s: [
    ['bai', '圆圆，对不起。以后我白天来买。', 'Viên Viên, tôi xin lỗi. Từ nay tôi sẽ tới mua ban ngày.', 'sad'],
    ['yuan', '您怎么不早说？有人这么喜欢我的蛋糕，我真高兴！', 'Sao bác sĩ không nói sớm? Có người thích bánh của tôi đến thế, tôi vui lắm!', 'happy'],
    ['bai', '可是我同意了，一个星期只能吃一块。', 'Nhưng tôi đồng ý rồi, mỗi tuần chỉ được ăn một miếng.', 'worry'],
    ['yuan', '没关系，我给您做了最大的一块！', 'Không sao, tôi làm cho bác sĩ miếng to nhất luôn!', 'happy', 'dangao'],
    ['bai', '这……这一块比我还大！', 'Cái… cái miếng này còn to hơn cả tôi!', 'shock'],
    ['liang', '呼……现在是白天……给我也来一块。', 'Khò… Giờ là ban ngày… Cho tôi một miếng với.', 'blink'],
    ['yuan', '吃完以后，大家一起去运动吧！', 'Ăn xong mọi người cùng đi vận động nhé!', 'happy']
  ] },
  mails: [
    { who: 'yuan', d: 1, s: [['今天早上我{检查}了，一块也没少！', 'Sáng nay tôi kiểm tra rồi, không thiếu miếng nào!'], ['{冰箱}下面的钱，我都拿出来了。', 'Tiền dưới gầm tủ lạnh, tôi lấy ra hết rồi.'], ['晚上{饿}了的人，可以来吃我的新面包。', 'Ai buổi tối đói có thể tới ăn bánh mì mới của tôi.'], ['新面包不太{甜}，白医生也可以吃！', 'Bánh mì mới không ngọt lắm, bác sĩ Bạch cũng ăn được!']] },
    { who: 'bai', d: 3, s: [['我现在有一个好{习惯}：下班以后去运动。', 'Giờ tôi có một thói quen tốt: tan làm thì đi vận động.'], ['今天我检查了自己，身体很{健康}！', 'Hôm nay tôi tự khám cho mình, cơ thể rất khoẻ mạnh!'], ['吃完{蛋糕}，要{注意}刷{牙}。', 'Ăn bánh xong phải chú ý làm sạch răng.'], ['圆圆说星期三也可以吃一块，我马上{同意}了！', 'Viên Viên bảo thứ tư cũng được ăn một miếng, tôi đồng ý ngay!']] },
    { who: 'liang', d: 7, s: [['昨天晚上，我{突然}听见一个{声音}。', 'Tối qua, tôi đột nhiên nghe thấy một tiếng động.'], ['有人穿着白{衬衫}，从{邻居}家出来。', 'Có người mặc áo sơ mi trắng, từ nhà hàng xóm đi ra.'], ['别{担心}，是白医生去看病人。', 'Đừng lo, là bác sĩ Bạch đi khám bệnh.'], ['我想了一个{办法}：送给他一个小{灯}。', 'Tôi nghĩ ra một cách: tặng ông ấy một cái đèn nhỏ.']] }
  ]
};
