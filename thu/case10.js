'use strict';
/* ===== Vụ 10: Mười bước tới kho báu (HSK 3) ===== cách viết xem case1.js. Không có thủ phạm: đây là bài toán đo bước chân, tự tính ra được */
Object.assign(WORD, {
  花园: { py: 'huā yuán', vi: 'vườn hoa', art: 'huayuan' }, 简单: { py: 'jiǎn dān', vi: 'đơn giản', art: 'jiandan' }, 然后: { py: 'rán hòu', vi: 'sau đó, rồi', art: 'ranhou' }, 解决: { py: 'jiě jué', vi: 'giải quyết', art: 'jiejue' },
  努力: { py: 'nǔ lì', vi: 'cố gắng, chăm chỉ', art: 'nuli' }, 腿: { py: 'tuǐ', vi: 'chân (cả cẳng chân)', art: 'tui' }, 矮: { py: 'ǎi', vi: 'thấp, lùn', art: 'ai' }, 后来: { py: 'hòu lái', vi: 'về sau, sau này', art: 'houlai' },
  米: { py: 'mǐ', vi: 'mét; gạo', art: 'mi' }, 认为: { py: 'rèn wéi', vi: 'cho rằng', art: 'renwei' }, 过去: { py: 'guò qù', vi: 'quá khứ, ngày trước', art: 'guoqu' }, 完成: { py: 'wán chéng', vi: 'hoàn thành', art: 'wancheng' }
});
Object.assign(NAME, { fei: ['小飞', 'Tiểu Phi'], ma: ['飞妈妈', 'Mẹ Tiểu Phi'], dong: ['洞洞', 'Động Động'] });

CASES[10] = {
  title: '盒子在哪儿？', vi: 'Mười bước tới kho báu', day: 66, wd: 0, min: 125,
  words: ['花园', '简单', '然后', '解决', '努力', '腿', '矮', '后来', '米', '认为', '过去', '完成'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], garden: ['花园', 'Vườn hoa', 'fei', 'yard'], home: ['小飞家', 'Nhà Tiểu Phi', 'ma', 'nest'], hole: ['地下', 'Dưới lòng đất', 'dong', 'burrow'] },
  first: 'garden', unlock: 'fei花园', unlockVi: 'Mở thêm hai nơi: nhà Tiểu Phi và dưới lòng đất', culprit: 'garden', need: { f: ['fei花园', 'gardenzhi', 'ma腿', 'homeqiang', 'dong米'], w: ['腿', '矮'] },
  intro: [
    ['xin', '这封信上都是土！', 'Lá thư này dính toàn đất!', 'shock'],
    ['xin', '写信的人叫小飞。他一定很小吧？', 'Người viết tên là Tiểu Phi. Chắc là bé lắm nhỉ?', 'happy']
  ],
  letterFrom: 'fei',
  letter: [
    ['fei', '二十年以前，我六岁，在花园里埋了一个盒子。', 'Hai mươi năm trước, tôi sáu tuổi, đã chôn một cái hộp trong vườn hoa.'],
    ['fei', '我还写了一张纸：“从大树开始，往右走十步。”', 'Tôi còn viết một tờ giấy: “Bắt đầu từ cây to, đi sang phải mười bước.”'],
    ['fei', '很简单吧？我走了十步，然后挖了一个大坑。没有盒子。', 'Đơn giản nhỉ? Tôi đi mười bước, rồi đào một cái hố to. Không có hộp.'],
    ['fei', '我又走了两次，又挖了两个坑。还是没有！', 'Tôi đi lại hai lần nữa, đào thêm hai hố nữa. Vẫn không có!'],
    ['fei', '树没有动，纸也没有错。你们能帮我解决这个问题吗？', 'Cây không hề dời chỗ, giấy cũng không sai. Các bạn giải quyết giúp tôi được không?']
  ],
  q1: { q: '小飞有什么问题？', vi: 'Tiểu Phi gặp chuyện gì?', a: ['他找不到以前的盒子。', '他找不到那棵大树。', '他不知道纸在哪儿。'] },
  go: [['xin', '十步……一、二、三……我也会走十步！', 'Mười bước… một, hai, ba… tớ cũng đi được mười bước!', 'happy']],

  garden: {
    hi: [['xin', '小飞在哪儿？我只看见两条很长的腿。', 'Tiểu Phi đâu nhỉ? Tớ chỉ thấy hai cái chân dài ngoằng.', 'worry'], ['fei', '我在上面！你好！', 'Tôi ở trên này! Chào bạn!', 'happy'], ['fei', '我很努力，挖了三天了。你们小心，别掉进坑里。', 'Tôi cố gắng lắm, đào ba ngày rồi. Các bạn cẩn thận kẻo rơi xuống hố.', 'sad']],
    again: ['fei', '我再挖一个，好吗？', 'Hay để tôi đào thêm một cái nữa nhé?', 'idle'],
    ask: {
      花园: ['这个花园是谁的？', 'Khu vườn này của ai?', [['fei', '是我妈妈的。她还不知道花园里有三个坑，请你们慢慢地告诉她。', 'Của mẹ tôi. Mẹ chưa biết trong vườn có ba cái hố, nhờ các bạn nói với mẹ từ từ thôi nhé.', 'worry'], ['fei', '地下还住着一个人，叫洞洞。他有点儿生气。', 'Dưới đất còn có một người ở nữa, tên là Động Động. Cậu ấy hơi giận.', 'sad']]],
      简单: ['这件事为什么不简单？', 'Sao việc này lại không đơn giản?', [['fei', '是啊，为什么？我数学不好，可是十我会数！', 'Ừ, sao thế nhỉ? Tôi kém toán, nhưng đếm tới mười thì tôi biết!', 'worry']]],
      然后: ['你走了十步，然后呢？', 'Bạn đi mười bước, rồi sao nữa?', [['fei', '然后我把头放进土里看了看。', 'Rồi tôi cắm đầu xuống đất ngó thử.', 'idle'], ['xin', '看见什么了？', 'Thấy gì không?', 'idle'], ['fei', '看见洞洞在吃早饭。', 'Thấy Động Động đang ăn sáng.', 'shock']]],
      解决: ['你想怎么解决？', 'Bạn định giải quyết thế nào?', [['fei', '再挖四十个坑，一定能找到！', 'Đào thêm bốn mươi hố nữa, kiểu gì cũng ra!', 'happy']]],
      努力: ['你以前也这么努力吗？', 'Hồi trước bạn cũng cố gắng thế này à?', [['fei', '对！小时候我每天练习飞，从椅子上往下跳。这件事还没完成。', 'Đúng! Hồi bé ngày nào tôi cũng tập bay, nhảy từ trên ghế xuống. Việc này vẫn chưa hoàn thành.', 'happy']]],
      腿: ['你的腿真长！', 'Chân bạn dài thật!', [['fei', '谢谢！我买裤子的时候，都要买两条，接在一起。', 'Cảm ơn nhé! Mỗi lần mua quần tôi phải mua hai cái rồi nối lại.', 'happy']]],
      矮: ['你以前很矮吗？', 'Hồi trước bạn thấp lắm à?', [['fei', '不知道，我那时候没看见我自己。', 'Không biết, hồi đó tôi có nhìn thấy mình đâu.', 'idle']]],
      后来: ['后来你为什么没来找盒子？', 'Về sau sao bạn không ra tìm hộp?', [['fei', '我忘了。上个星期我在书里看见了这张纸。', 'Tôi quên mất. Tuần trước tôi thấy tờ giấy này kẹp trong sách.', 'sad']]],
      米: ['第一个坑离大树多少米？', 'Hố đầu tiên cách cây to bao nhiêu mét?', [['fei', '我不用米，我用步。十步就是十步！', 'Tôi không dùng mét, tôi dùng bước. Mười bước là mười bước!', 'happy']]],
      认为: ['你认为盒子在哪儿？', 'Bạn cho rằng cái hộp ở đâu?', [['fei', '我认为大树自己走了几步。', 'Tôi cho rằng cái cây tự đi mấy bước.', 'worry']]],
      过去: ['你常常想过去的事吗？', 'Bạn có hay nghĩ chuyện ngày trước không?', [['fei', '有时候。六岁的我认识很多云。', 'Thỉnh thoảng. Tôi hồi sáu tuổi quen nhiều đám mây lắm.', 'idle']]],
      完成: ['盒子里有什么？', 'Trong hộp có gì?', [['fei', '我只记得我写了一件事，说长大以后一定要完成。', 'Tôi chỉ nhớ mình viết ra một việc, nói là lớn lên nhất định phải hoàn thành.', 'sad']]]
    },
    look: {
      zhi: { art: 'shizhi', t: [['', '树上有一张旧纸：“从大树开始，往右走十步。小飞，六岁。”', 'Trên cây có một tờ giấy cũ: “Bắt đầu từ cây to, đi sang phải mười bước. Tiểu Phi, sáu tuổi.”'], ['xin', '字写得比我好。', 'Chữ viết đẹp hơn tớ.', 'sad']] },
      keng: { art: 'dakeng', t: [['', '三个大坑，离大树都很远。地上的脚印也离得很远。', 'Ba cái hố to, đều cách xa cây. Các dấu chân trên đất cũng cách nhau rất xa.'], ['xin', '我从这个脚印走到那个脚印，要走很多步！', 'Đi từ dấu chân này tới dấu chân kia, tớ phải đi bao nhiêu là bước!', 'shock']] }
    }
  },
  home: {
    hi: [['ma', '你们是小飞的朋友？快进来，快进来！', 'Các cháu là bạn của Tiểu Phi à? Vào đi, vào đi!', 'happy'], ['ma', '他小时候可矮了，跟这个杯子一样！后来一天比一天高。', 'Hồi bé nó thấp lắm, bằng cái cốc này thôi! Về sau thì mỗi ngày một cao.', 'happy'], ['ni', '阿姨，花园里……有一点儿变化。', 'Cô ơi, vườn hoa… có chút thay đổi ạ.']],
    again: ['ma', '吃水果吗？吃一点儿吧。吃吧！', 'Ăn hoa quả không? Ăn một ít đi. Ăn đi!', 'happy'],
    ask: {
      花园: ['您最近去过花园吗？', 'Dạo này cô có ra vườn không ạ?', [['ma', '没有。小飞说花在睡觉，让我别去。', 'Không. Tiểu Phi bảo hoa đang ngủ, dặn cô đừng ra.', 'idle']]],
      简单: ['小飞小时候喜欢什么？', 'Hồi bé Tiểu Phi thích gì ạ?', [['ma', '很简单：糖，云，还有从高的地方跳下来。', 'Đơn giản lắm: kẹo, mây, với nhảy từ trên cao xuống.', 'happy']]],
      然后: ['他埋了盒子，然后呢？', 'Bạn ấy chôn hộp xong, rồi sao ạ?', [['ma', '然后他累了，走不动了，是我抱他回家的。大树离家才这么近！', 'Rồi nó mệt, đi không nổi, cô phải bế về. Cây to cách nhà có mấy bước!', 'happy']]],
      解决: ['他小时候有问题，自己解决吗？', 'Hồi bé có chuyện gì, bạn ấy tự giải quyết à?', [['ma', '他把头放进沙子里，等问题自己走。', 'Nó cắm đầu vào cát, chờ vấn đề tự bỏ đi.', 'idle']]],
      努力: ['他学习努力吗？', 'Bạn ấy học có chăm không ạ?', [['ma', '学飞最努力。别的……还可以吧。', 'Học bay thì chăm nhất. Mấy thứ khác… cũng tạm.', 'worry']]],
      腿: ['他六岁的时候，腿也这么长吗？', 'Hồi sáu tuổi chân bạn ấy cũng dài thế ạ?', [['ma', '哪儿啊！过去他的腿就这么一点儿，一步只有二十厘米！', 'Làm gì có! Ngày trước chân nó có một mẩu, một bước chỉ hai mươi xăng-ti-mét!', 'happy'], ['ma', '你们看墙上，我每年都画。', 'Các cháu nhìn lên tường kìa, năm nào cô cũng vạch.', 'happy']]],
      矮: ['他是什么时候不矮的？', 'Bạn ấy hết thấp từ bao giờ ạ?', [['ma', '九岁那年夏天。早上穿的裤子，晚上就短了。', 'Mùa hè năm chín tuổi. Quần mặc buổi sáng, tối đã ngắn.', 'shock']]],
      后来: ['后来他还练习飞吗？', 'Về sau bạn ấy còn tập bay không ạ?', [['ma', '后来他太高了，跳下来，腿还站在地上。', 'Về sau nó cao quá, nhảy xuống mà chân vẫn đứng dưới đất.', 'sad']]],
      米: ['小飞现在多高？', 'Bây giờ Tiểu Phi cao bao nhiêu ạ?', [['ma', '两米七！我们家的灯，他坏了五个。', 'Hai mét bảy! Đèn nhà cô nó làm hỏng năm cái rồi.', 'worry']]],
      认为: ['您认为他会飞吗？', 'Cô có cho là bạn ấy bay được không ạ?', [['ma', '不会。可是这句话，我从来没跟他说过。', 'Không. Nhưng câu đó cô chưa bao giờ nói với nó.', 'sad']]],
      过去: ['您常常看过去的照片吗？', 'Cô có hay xem ảnh ngày trước không ạ?', [['ma', '天天看！可是照片里只有他的脚，人已经跳出去了。', 'Ngày nào cũng xem! Mà trong ảnh chỉ có mỗi bàn chân, người thì nhảy ra ngoài mất rồi.', 'happy']]],
      完成: ['他想完成什么事？', 'Bạn ấy muốn hoàn thành việc gì ạ?', [['ma', '飞一次。一次就行。', 'Bay một lần. Một lần thôi là được.', 'idle']]]
    },
    look: {
      qiang: { art: 'shengao', t: [['', '墙上画着小飞每年的身高。六岁：半米。二十六岁：两米七。', 'Trên tường vạch chiều cao từng năm của Tiểu Phi. Sáu tuổi: nửa mét. Hai mươi sáu tuổi: hai mét bảy.'], ['xin', '六岁的小飞比我还矮！', 'Tiểu Phi sáu tuổi còn thấp hơn cả tớ!', 'shock']] },
      xie: { art: 'xiaoxie', t: [['', '一双很小的鞋，跟鸡蛋一样大。旁边那双新鞋像两条船。', 'Một đôi giày tí xíu, chỉ bằng quả trứng. Đôi mới bên cạnh thì như hai con thuyền.'], ['xin', '这双我能穿！', 'Đôi này tớ đi vừa!', 'happy']] }
    }
  },
  hole: {
    hi: [['dong', '谁？！请从门进来！别再从上面进来了！', 'Ai đấy?! Mời vào bằng cửa! Đừng chui từ trên xuống nữa!', 'shock'], ['xin', '我们走的是门……', 'Bọn tớ đi cửa mà…', 'worry'], ['dong', '啊，对不起。我认为你们是那个头。', 'À, xin lỗi. Tôi cứ cho rằng các cậu là cái đầu kia.', 'sad']],
    again: ['dong', '小声点儿，我在听上面有没有人挖。', 'Khẽ thôi, tôi đang nghe xem bên trên có ai đào không.', 'worry'],
    ask: {
      花园: ['您常常去花园吗？', 'Anh có hay lên vườn hoa không?', [['dong', '不去。太亮了，还有风，还有花，太可怕了。', 'Không. Sáng quá, lại có gió, lại có hoa, sợ lắm.', 'worry']]],
      简单: ['找一个盒子很简单吧？', 'Tìm một cái hộp thì đơn giản nhỉ?', [['dong', '简单！先问地下的人，再挖。没有人问我！', 'Đơn giản! Hỏi người dưới đất trước, rồi hẵng đào. Chẳng ai hỏi tôi cả!', 'sad']]],
      然后: ['小飞的头进来了，然后呢？', 'Đầu Tiểu Phi chui vào, rồi sao?', [['dong', '然后他说：“你好，你看见我的盒子了吗？”我的面包掉进茶里了。', 'Rồi cậu ta nói: “Chào anh, anh có thấy cái hộp của tôi không?” Bánh mì của tôi rơi tõm vào trà.', 'shock']]],
      解决: ['您的房顶怎么解决？', 'Mái nhà anh giải quyết thế nào?', [['dong', '我放了一把伞。下雨的时候还可以。', 'Tôi che một cái ô. Trời mưa cũng tạm được.', 'idle']]],
      努力: ['您工作很努力吧？', 'Anh làm việc chăm chỉ lắm nhỉ?', [['dong', '我挖一年，才有这个家。他挖三天，家就没了。', 'Tôi đào một năm mới có cái nhà này. Cậu ta đào ba ngày là hết nhà.', 'sad']]],
      腿: ['您看见过小飞的腿吗？', 'Anh thấy chân Tiểu Phi bao giờ chưa?', [['dong', '没看见，我听见过。咚！……很久……咚！一步走那么远！', 'Chưa thấy, tôi nghe thấy rồi. Thình!… rõ lâu… Thình! Một bước đi xa thế cơ mà!', 'worry']]],
      矮: ['您家的门真矮。', 'Cửa nhà anh thấp thật.', [['dong', '不矮，是你们太高了。', 'Không thấp, tại các cậu cao quá.', 'idle']]],
      后来: ['后来你们见面了吗？', 'Về sau hai người có gặp nhau không?', [['dong', '他的头和我见过面。别的地方还没有。', 'Đầu cậu ta gặp tôi rồi. Mấy chỗ khác thì chưa.', 'idle']]],
      米: ['那三个坑离大树多少米？', 'Ba cái hố đó cách cây to bao nhiêu mét?', [['dong', '我都量过了！都是二十米。他一步有两米！', 'Tôi đo cả rồi! Đều là hai mươi mét. Một bước của cậu ta tới hai mét!', 'shock'], ['ni', '十步，二十米……', 'Mười bước, hai mươi mét…']]],
      认为: ['您认为盒子在哪儿？', 'Anh cho rằng cái hộp ở đâu?', [['dong', '我看不清楚，只会听。大树旁边的土，声音不一样。', 'Tôi nhìn không rõ, chỉ biết nghe thôi. Đất cạnh cây to có tiếng khác.', 'idle']]],
      过去: ['过去这儿安静吗？', 'Ngày trước ở đây yên tĩnh không?', [['dong', '过去只有一个小孩儿，走路很轻，一边走一边数：一，二，三……', 'Ngày trước chỉ có một đứa bé, bước rất nhẹ, vừa đi vừa đếm: một, hai, ba…', 'happy']]],
      完成: ['您的房子完成了吗？', 'Nhà anh xong chưa?', [['dong', '上个星期完成的。完成了一天。', 'Tuần trước thì xong. Xong được một ngày.', 'sad']]]
    },
    look: {
      ding: { art: 'fangding', t: [['', '房顶上有一个大洞，下面放着一把伞。', 'Trên mái có một lỗ to, bên dưới che một cái ô.'], ['xin', '能看见天，挺好的……我不说了。', 'Nhìn thấy trời, cũng hay mà… thôi tớ không nói nữa.', 'worry']] },
      jiao: { art: 'hongjiao', t: [['', '大树的根旁边，土里有一个红色的东西，只能看见一个角。', 'Cạnh rễ cây to, trong đất có một thứ màu đỏ, chỉ thấy một góc.'], ['dong', '那个啊？二十年了。我在上面挂帽子。', 'Cái đó á? Hai mươi năm rồi. Tôi dùng để treo mũ.', 'idle']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { fei: [['等一下，我的头在土里，听不见。', 'Chờ chút, đầu tôi đang ở trong đất, không nghe thấy.'], ['这个……要不我再挖一个坑？', 'Cái này… hay tôi đào thêm một hố nhé?']], ma: [['这个我不知道。吃水果吗？', 'Cái này cô không biết. Ăn hoa quả không?'], ['你问小飞吧，他在上面。', 'Cháu hỏi Tiểu Phi đi, nó ở trên cao ấy.']], dong: [['这是地上的事，我不懂。', 'Đó là chuyện trên mặt đất, tôi không rành.'], ['嘘！……啊，没事，是我的肚子。', 'Suỵt!… À không sao, bụng tôi kêu đấy.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['fei花园', ['xin', '你问问小飞，这个花园是谁的。', 'Cậu hỏi Tiểu Phi xem khu vườn này của ai.', 'idle']],
    ['gardenzhi', ['xin', '树上的那张纸，我们还没看呢。', 'Tờ giấy trên cây, mình còn chưa đọc đâu.', 'idle']],
    ['ma腿', ['xin', '小飞六岁的时候什么样子？他妈妈一定知道。你问问他的腿。', 'Hồi sáu tuổi Tiểu Phi trông thế nào nhỉ? Mẹ bạn ấy chắc biết. Cậu hỏi về chân bạn ấy đi.', 'idle']],
    ['homeqiang', ['xin', '小飞家的墙上画着很多线，我们去看看吧。', 'Tường nhà Tiểu Phi có nhiều vạch lắm, mình ra xem đi.', 'idle']],
    ['dong米', ['xin', '洞洞什么都量。你问问他，坑离大树多少米。', 'Động Động cái gì cũng đo. Cậu hỏi xem hố cách cây to bao nhiêu mét.', 'idle']]
  ],
  goTo: ['xin', '走，去花园！这次不用挖四十个坑了！', 'Đi, ra vườn thôi! Lần này khỏi phải đào bốn mươi hố!', 'happy'],
  think: {
    start: [['xin', '树没有动，纸也没有错，可是盒子不在那儿。', 'Cây không dời, giấy không sai, mà hộp lại không ở đó.', 'worry'], ['ni', '有一个东西变了。', 'Có một thứ đã thay đổi.']],
    a: ['墙上写着：小飞六岁的时候很{矮}，只有半米。', 'Trên tường ghi: hồi sáu tuổi Tiểu Phi rất thấp, chỉ có nửa mét.'],
    pick: { q: '六岁的小飞和现在的小飞，哪儿不一样？', vi: 'Tiểu Phi sáu tuổi và Tiểu Phi bây giờ khác nhau ở đâu? Chọn hai thẻ', ok: ['矮', '腿'] },
    b: [['那时候他的{腿}很短，一步只有二十厘米。十步就是两米。', 'Hồi đó chân cậu ấy ngắn, một bước chỉ hai mươi xăng-ti-mét. Mười bước là hai mét.'], ['现在他一步有两{米}，十步就是二十米！', 'Bây giờ một bước là hai mét, mười bước thành hai mươi mét!']],
    end: [['xin', '他走得太远了！盒子就在大树旁边！', 'Bạn ấy đi xa quá! Cái hộp ở ngay cạnh cây to!', 'shock']]
  },
  truth: [
    ['ni', '小飞，请你再走十步。可是要走得跟六岁一样。', 'Tiểu Phi, bạn đi lại mười bước đi. Nhưng phải đi như hồi sáu tuổi.'],
    ['fei', '跟六岁一样？……一，二，三……这么小的步，真累！', 'Như hồi sáu tuổi á?… Một, hai, ba… bước bé thế này mệt thật!', 'worry'],
    ['fei', '……八，九，十。啊？我还在大树旁边！', '…Tám, chín, mười. Ơ? Tôi vẫn ở ngay cạnh cây!', 'shock'],
    ['ni', '纸没有错，是你长大了。', 'Tờ giấy không sai, là bạn lớn lên thôi.'],
    ['dong', '别挖！我来！……给你。我的帽子以后挂哪儿？', 'Đừng đào! Để tôi!… Đây. Từ nay tôi biết treo mũ vào đâu?', 'sad', 'hezi'],
    ['fei', '是我的盒子！有一块糖，还有一封信……', 'Đúng hộp của tôi rồi! Có một viên kẹo, với một lá thư…', 'happy'],
    ['fei', '“大小飞，你好！你会飞了吗？”', '“Chào Tiểu Phi lớn! Bạn biết bay chưa?”', 'sad'],
    ['fei', '……我怎么回答他呢？', '…Tôi trả lời cậu ấy sao đây?', 'sad'],
    ['xin', '我也是鸟，我也不会飞。我每天走路送信。', 'Tớ cũng là chim, tớ cũng không biết bay. Ngày nào tớ cũng đi bộ đưa thư.', 'idle'],
    ['fei', '你不难过吗？', 'Bạn không buồn à?', 'worry'],
    ['xin', '走路能看见更多的狗。', 'Đi bộ thì gặp được nhiều chó hơn.', 'happy']
  ],
  q2: { q: '小飞为什么找不到盒子？', vi: 'Vì sao Tiểu Phi không tìm thấy hộp?', a: ['他现在一步比以前远得多。', '他忘了纸上写的是什么。', '洞洞把盒子拿走了。'] },
  write: [['fei', '你们帮我给六岁的小飞写一封信，好吗？我的手在抖。', 'Các bạn giúp tôi viết thư cho Tiểu Phi sáu tuổi nhé? Tay tôi run quá.', 'sad']],
  reply: { who: 'fei', to: '六岁的小飞：', from: '二十六岁的小飞', s: [['你的信我收到了，盒子在{花园}里等了我二十年。', 'Tôi nhận được thư của cậu rồi, cái hộp đã đợi tôi hai mươi năm trong vườn.'], ['你的字很{简单}，可是我走错了。', 'Chữ của cậu rất đơn giản, vậy mà tôi đi nhầm.'], ['我还不会飞，可是我一直很{努力}。', 'Tôi vẫn chưa biết bay, nhưng tôi vẫn luôn cố gắng.'], ['{后来}我长高了，能看见很远的地方。', 'Về sau tôi cao lên, nhìn được những nơi rất xa.'], ['那件事，我一定会{完成}。', 'Việc đó, tôi nhất định sẽ hoàn thành.']] },
  night: [['xin', '不会飞，也可以在天上。你认识有很大很大的布的人吗？', 'Không biết bay thì vẫn lên trời được mà. Cậu có quen ai có tấm vải thật to không?', 'idle'], ['ni', '……老高。', '…Lão Cao.']],
  recall: { hi: [['xin', '老高和剧场的人做了一晚上。他们说这次没有人剪！', 'Lão Cao với người ở nhà hát làm cả đêm. Họ bảo lần này không ai cắt!', 'happy']], s: [['小飞六岁的时候很{矮}，跟杯子一样。', 'Hồi sáu tuổi Tiểu Phi thấp lắm, bằng cái cốc.'], ['现在他一步有两{米}。', 'Bây giờ một bước của cậu ấy tới hai mét.'], ['先走十步，{然后}再挖。', 'Đi mười bước trước, rồi hẵng đào.'], ['我们把盒子的问题{解决}了。', 'Mình đã giải quyết xong chuyện cái hộp.']], end: [['xin', '快来！大家都在等小飞！', 'Nhanh lên! Mọi người đang đợi Tiểu Phi!', 'happy']] },
  party: { bg: 'balloon', min: 425, low: 1, cast: [['fei', 0, 8], ['dong', -1], ['ma', 1]], s: [
    ['fei', '我在天上！妈妈，我在天上！', 'Con ở trên trời! Mẹ ơi, con ở trên trời!', 'happy'],
    ['ma', '看见了，看见了！帽子戴好，上面冷！', 'Thấy rồi, thấy rồi! Đội mũ vào, trên này lạnh!', 'happy'],
    ['dong', '我们到了吗？为什么这么亮？', 'Mình tới chưa? Sao sáng thế?', 'worry'],
    ['fei', '洞洞，你看，那是我们的花园！', 'Động Động, nhìn kìa, vườn hoa của bọn mình đấy!', 'happy'],
    ['dong', '我看不见。可是……上面真安静，没有人挖。', 'Tôi có thấy đâu. Nhưng mà… trên này yên tĩnh thật, chẳng ai đào.', 'happy'],
    ['fei', '过去我认为要自己飞才行。', 'Ngày trước con cứ cho là phải tự mình bay mới được.', 'idle'],
    ['ma', '现在呢？', 'Còn bây giờ?', 'idle'],
    ['fei', '现在我认为，有人一起更好。……这块糖，二十年了，谁吃？', 'Bây giờ con cho là có người cùng đi thì hơn. …Viên kẹo này hai mươi năm rồi, ai ăn không?', 'happy'],
    ['dong', '……已经完成了。', '…Hoàn thành rồi.', 'shock']
  ] },
  mails: [
    { who: 'fei', d: 1, s: [['我又在{花园}里埋了一个盒子，给四十六岁的小飞。', 'Tôi lại chôn một cái hộp trong vườn, cho Tiểu Phi bốn mươi sáu tuổi.'], ['这次我没写“步”，我写了“{米}”。', 'Lần này tôi không viết “bước”, tôi viết “mét”.'], ['我的{腿}可能还会变长。', 'Chân tôi có khi còn dài thêm.'], ['妈妈知道坑的事了。我要{努力}种花。', 'Mẹ biết chuyện mấy cái hố rồi. Tôi phải chăm chỉ trồng hoa.']] },
    { who: 'dong', d: 3, s: [['房顶的问题{解决}了，小飞帮我做了一个窗户。', 'Chuyện mái nhà giải quyết xong rồi, Tiểu Phi làm giúp tôi một cái cửa sổ.'], ['他{认为}我需要光。', 'Cậu ấy cho rằng tôi cần ánh sáng.'], ['一开始我很生气，{然后}在窗户下面睡着了。', 'Lúc đầu tôi giận lắm, rồi ngủ quên dưới cửa sổ.'], ['现在我的房子真的{完成}了。', 'Bây giờ nhà tôi xong thật rồi.']] },
    { who: 'ma', d: 7, s: [['我看{过去}的照片，发现一件事。', 'Cô xem ảnh ngày trước, phát hiện ra một chuyện.'], ['那时候他很{矮}，可是跳得真高！', 'Hồi đó nó thấp lắm, vậy mà nhảy cao thật!'], ['{后来}他不跳了，我有点儿难过。', 'Về sau nó không nhảy nữa, cô hơi buồn.'], ['昨天他又从椅子上跳下来了。灯坏了，很{简单}，再买一个。', 'Hôm qua nó lại nhảy từ trên ghế xuống. Đèn hỏng, đơn giản thôi, mua cái khác.']] }
  ]
};
