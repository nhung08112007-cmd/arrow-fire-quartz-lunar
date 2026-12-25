'use strict';
/* ===== Vụ 3: Lá thư chậm hai mươi năm (HSK 3) ===== cách viết xem case1.js */
Object.assign(WORD, {
  旧: { py: 'jiù', vi: 'cũ', art: 'jiu' }, 搬: { py: 'bān', vi: 'dọn đi, chuyển nhà; khuân', art: 'ban' }, 邻居: { py: 'lín jū', vi: 'hàng xóm', art: 'linju' }, 画: { py: 'huà', vi: 'vẽ; bức tranh', art: 'hua' },
  生气: { py: 'shēng qì', vi: 'giận, tức giận', art: 'shengqi' }, 见面: { py: 'jiàn miàn', vi: 'gặp mặt', art: 'jianmian' }, 重要: { py: 'zhòng yào', vi: 'quan trọng', art: 'zhongyao' }, 碗: { py: 'wǎn', vi: 'cái bát, cái tô', art: 'wan' },
  年轻: { py: 'nián qīng', vi: 'trẻ, trẻ tuổi', art: 'nianqing' }, 以为: { py: 'yǐ wéi', vi: 'tưởng là (mà không phải)', art: 'yiwei' }, 记得: { py: 'jì de', vi: 'nhớ, còn nhớ', art: 'jide' }, 终于: { py: 'zhōng yú', vi: 'cuối cùng cũng', art: 'zhongyu' }
});
Object.assign(NAME, { nai: ['豆奶奶', 'Bà Đậu'], gui: ['慢爷爷', 'Ông Mạn'], lao: ['老朋友', 'Người bạn cũ'] });

CASES[3] = {
  title: '一封旧信', vi: 'Lá thư chậm 20 năm', day: 15, wd: 5, min: -110,
  words: ['旧', '搬', '邻居', '画', '生气', '见面', '重要', '碗', '年轻', '以为', '记得', '终于'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], noodle: ['面馆', 'Quán mì', 'nai'], river: ['河边', 'Bờ sông', 'gui'], clock: ['钟表店', 'Tiệm đồng hồ', 'gao', 'clock2'] },
  first: 'noodle', unlock: 'nai邻居', unlockVi: 'Mở thêm hai nơi: bờ sông và tiệm đồng hồ', culprit: 'river', need: { f: ['gui邻居', 'gao年轻', 'noodlehua', 'riverwan'], w: ['画', '碗'] },
  intro: [
    ['xin', '早上好！我刚才打扫邮局，发现了一封旧信。', 'Chào buổi sáng! Tớ vừa dọn bưu cục, phát hiện ra một lá thư cũ.', 'shock'],
    ['xin', '信在桌子后面，一直没有送到。', 'Thư nằm sau cái bàn, mãi chưa được đưa tới nơi.', 'sad'],
    ['xin', '上面的名字看不清楚了。我们一起看看吧！', 'Tên ghi trên đó không nhìn rõ nữa. Mình cùng xem nhé!', 'idle']
  ],
  letterFrom: 'lao',
  letter: [
    ['lao', '你好吗？你搬走以后，我每天都想你。', 'Bạn khoẻ không? Từ khi bạn dọn đi, ngày nào tôi cũng nhớ bạn.'],
    ['lao', '以前我们是邻居，我画画，你做面条。', 'Hồi trước mình là hàng xóm, tôi vẽ tranh, bạn nấu mì.'],
    ['lao', '你还在生气吗？我想跟你见面。', 'Bạn còn giận không? Tôi muốn gặp bạn.'],
    ['lao', '星期六下午五点，我在河边等你。', 'Năm giờ chiều thứ bảy, tôi đợi bạn ở bờ sông.'],
    ['lao', '这件事很重要，你一定要来！', 'Việc này rất quan trọng, bạn nhất định phải tới nhé!']
  ],
  q1: { q: '写信的人想做什么？', vi: 'Người viết thư muốn làm gì?', a: ['他想跟老朋友见面。', '他想买一碗面条。', '他想搬到邮局旁边。'] },
  go: [['xin', '信里的朋友会做面条。我们去面馆问问吧！', 'Người bạn trong thư biết nấu mì. Mình tới quán mì hỏi thử đi!', 'happy']],

  noodle: {
    hi: [['nai', '快坐，快坐！你们想吃什么面条？', 'Ngồi đi, ngồi đi! Các cháu muốn ăn mì gì?', 'happy'], ['xin', '我们在找一个人。她以前的邻居会画画。', 'Bọn cháu đang tìm một người. Hàng xóm cũ của người đó biết vẽ.', 'idle'], ['nai', '画画的邻居？……我不想说他。', 'Hàng xóm biết vẽ? …Bà không muốn nhắc tới ông ta.', 'worry']],
    again: ['nai', '你们还想吃点儿什么？', 'Các cháu muốn ăn thêm gì không?', 'idle'],
    ask: {
      邻居: ['您以前的邻居是谁？', 'Hàng xóm cũ của bà là ai ạ?', [['nai', '他姓慢。那时候我们都很年轻，天天见面。', 'Ông ta họ Mạn. Hồi đó bọn bà còn trẻ, ngày nào cũng gặp nhau.', 'idle'], ['nai', '现在他住在河边。钟表店的老高也认识我们。', 'Giờ ông ta sống ở bờ sông. Lão Cao ở tiệm đồng hồ cũng quen bọn bà.', 'idle']]],
      搬: ['您为什么搬到这儿？', 'Sao bà lại dọn tới đây ạ?', [['nai', '因为我想开一家面馆。', 'Vì bà muốn mở một quán mì.', 'happy']]],
      生气: ['您还在生气吗？', 'Bà vẫn còn giận ạ?', [['nai', '当然生气！我搬走以后，他没来看过我。', 'Giận chứ! Từ khi bà dọn đi, ông ta chưa từng tới thăm.', 'worry'], ['nai', '一封信也没有！我以为他忘记我了。', 'Một lá thư cũng không! Bà cứ tưởng ông ta quên bà rồi.', 'sad']]],
      画: ['他画得好吗？', 'Ông ấy vẽ đẹp không ạ?', [['nai', '好！他最喜欢画我做的面条。', 'Đẹp! Ông ta thích nhất là vẽ mì bà nấu.', 'happy']]],
      见面: ['您想跟他见面吗？', 'Bà có muốn gặp ông ấy không?', [['nai', '……不想！他也不想见我。', '…Không! Ông ta cũng có muốn gặp bà đâu.', 'sad']]],
      旧: ['这把旧椅子是谁的？', 'Cái ghế cũ này của ai ạ?', [['nai', '是他的。我搬家的时候带来了。', 'Của ông ta. Lúc chuyển nhà bà mang theo.', 'sad']]],
      重要: ['什么事对您最重要？', 'Với bà điều gì quan trọng nhất?', [['nai', '客人吃饱最重要！', 'Khách ăn no là quan trọng nhất!', 'happy']]],
      碗: ['这些碗真漂亮！', 'Mấy cái bát này đẹp quá!', [['nai', '是我自己做的。上面都有一朵小红花。', 'Bà tự làm đấy. Trên bát nào cũng có một bông hoa đỏ nhỏ.', 'happy']]],
      年轻: ['您年轻的时候什么样？', 'Hồi trẻ bà trông thế nào ạ?', [['nai', '比现在瘦多了！', 'Gầy hơn bây giờ nhiều!', 'happy']]],
      以为: ['您以为他忘记您了？', 'Bà tưởng ông ấy quên bà rồi ạ?', [['nai', '二十年了，一封信也没有。你说呢？', 'Hai mươi năm rồi, không một lá thư. Cháu nghĩ xem?', 'sad']]],
      记得: ['您还记得他吗？', 'Bà còn nhớ ông ấy không?', [['nai', '每天都记得！……我什么也没说！', 'Ngày nào cũng nhớ! …Bà chưa nói gì hết nhé!', 'shock']]]
    },
    look: {
      hua: { art: 'hua', t: [['', '这儿有一张旧画，画的是一碗面条。', 'Ở đây có một bức tranh cũ, vẽ một bát mì.'], ['xin', '画得真好！是谁画的？', 'Vẽ đẹp thật! Ai vẽ thế nhỉ?', 'happy']] },
      yizi: { art: 'yizi', t: [['', '那儿有一把旧椅子，没有人坐。', 'Đằng kia có một cái ghế cũ, không ai ngồi.'], ['nai', '别坐！那是……那是别人的。', 'Đừng ngồi! Cái đó… cái đó của người khác.', 'worry']] },
      mian: { art: 'wan', t: [['', '桌子上有一碗面条。碗上有一朵小红花。', 'Trên bàn có một bát mì. Trên bát có bông hoa đỏ nhỏ.'], ['xin', '看起来真好吃！', 'Trông ngon quá!', 'happy']] }
    }
  },
  river: {
    hi: [['gui', '别……说……话。我在画画。', 'Đừng… nói… chuyện. Ông đang vẽ.', 'blink'], ['gui', '你们走得太快了。慢一点儿，好。', 'Các cháu đi nhanh quá. Chậm một chút, tốt.', 'idle']],
    again: ['gui', '你们……还没走啊？', 'Các cháu… vẫn chưa đi à?', 'blink'],
    ask: {
      邻居: ['您以前的邻居是谁？', 'Hàng xóm cũ của ông là ai ạ?', [['gui', '邻居？我……我没有邻居。', 'Hàng xóm? Ông… ông không có hàng xóm.', 'shock']]],
      搬: ['您的朋友搬走了吗？', 'Bạn của ông dọn đi rồi ạ?', [['gui', '她搬走很久了……啊，我没有朋友！', 'Bà ấy dọn đi lâu rồi… à, ông làm gì có bạn!', 'worry']]],
      画: ['您在画什么？', 'Ông đang vẽ gì ạ?', [['gui', '画河，画船，画……面条。', 'Vẽ sông, vẽ thuyền, vẽ… mì.', 'idle'], ['xin', '面条？这儿没有面条啊。', 'Mì ạ? Ở đây làm gì có mì.', 'worry']]],
      生气: ['您跟朋友生气了吗？', 'Ông giận bạn ạ?', [['gui', '我没生气。是她生气了。', 'Ông không giận. Là bà ấy giận.', 'sad']]],
      见面: ['您在等人见面吗？', 'Ông đang đợi gặp ai ạ?', [['gui', '没有！我只是喜欢星期六坐在这儿。', 'Không! Ông chỉ thích ngồi đây mỗi thứ bảy thôi.', 'shock']]],
      旧: ['这个船很旧了。', 'Cái thuyền này cũ lắm rồi ạ.', [['gui', '旧的好。我不喜欢换新的。', 'Đồ cũ tốt. Ông không thích đổi đồ mới.', 'happy']]],
      重要: ['什么事对您最重要？', 'Với ông điều gì quan trọng nhất?', [['gui', '慢慢走，慢慢画，慢慢等。', 'Đi từ từ, vẽ từ từ, đợi từ từ.', 'happy']]],
      碗: ['这个碗是谁送的？', 'Cái bát này ai tặng ông ạ?', [['gui', '一个朋友……我忘记是谁了。', 'Một người bạn… Ông quên là ai rồi.', 'worry']]],
      年轻: ['您年轻的时候也在这儿画画吗？', 'Hồi trẻ ông cũng vẽ ở đây ạ?', [['gui', '那时候我住在她家旁边……在别的地方！', 'Hồi đó ông ở cạnh nhà bà ấy… à, ở chỗ khác!', 'shock']]],
      以为: ['您以为我们不知道吗？', 'Ông tưởng bọn cháu không biết ạ?', [['gui', '你们知道什么？我什么也没说！', 'Các cháu biết cái gì? Ông có nói gì đâu!', 'shock']]],
      记得: ['您记得做面条的朋友吗？', 'Ông có nhớ người bạn nấu mì không?', [['gui', '不记得……她的面条很好吃。', 'Không nhớ… Mì của bà ấy ngon lắm.', 'sad']]]
    },
    look: {
      hua: { art: 'hua', t: [['', '他画了很多画，画的都是面条。', 'Ông vẽ rất nhiều tranh, toàn vẽ mì.'], ['xin', '跟面馆里的画一样！', 'Giống hệt bức tranh trong quán mì!', 'shock']] },
      wan: { art: 'wan', t: [['', '船上有一个旧碗，碗上有一朵小红花。', 'Trên thuyền có một cái bát cũ, trên bát có bông hoa đỏ nhỏ.'], ['xin', '我记得这个碗！面馆里也有！', 'Tớ nhớ cái bát này! Trong quán mì cũng có!', 'shock']] },
      yizi: { art: 'biao', t: [['', '椅子上写着：星期六，下午五点。', 'Trên ghế có viết: thứ bảy, năm giờ chiều.'], ['xin', '信里也写着五点！', 'Trong thư cũng ghi năm giờ!', 'shock']] }
    }
  },
  clock: {
    hi: [['gao', '你们来了！圆圆的伞还好吗？', 'Các cậu tới rồi! Ô của Viên Viên vẫn tốt chứ?', 'happy'], ['gao', '豆奶奶和慢爷爷？我当然认识！', 'Bà Đậu với ông Mạn á? Tôi quen chứ!', 'happy']],
    again: ['gao', '你想问以前的事吗？', 'Cậu muốn hỏi chuyện ngày xưa à?', 'idle'],
    ask: {
      年轻: ['他们年轻的时候是朋友吗？', 'Hồi trẻ họ là bạn của nhau à?', [['gao', '是最好的朋友！你看这张旧照片。', 'Bạn thân nhất ấy chứ! Cậu xem tấm ảnh cũ này.', 'happy', 'jiuzhao'], ['gao', '他们那时候是邻居，天天一起吃面条。', 'Hồi đó họ là hàng xóm, ngày nào cũng ăn mì cùng nhau.', 'happy', 'jiuzhao']]],
      邻居: ['他们以前是邻居吗？', 'Trước đây họ là hàng xóm à?', [['gao', '对，他们的家离得很近。', 'Ừ, nhà họ sát nhau.', 'idle']]],
      搬: ['豆奶奶搬走以后呢？', 'Sau khi bà Đậu dọn đi thì sao?', [['gao', '慢爷爷每个星期六都去河边等人。', 'Thứ bảy nào ông Mạn cũng ra bờ sông đợi người.', 'sad']]],
      画: ['慢爷爷给你画过画吗？', 'Ông Mạn từng vẽ tranh cho ông chưa?', [['gao', '画过一张。他画了三个月！', 'Vẽ một bức rồi. Ông ấy vẽ mất ba tháng!', 'shock']]],
      生气: ['豆奶奶为什么生气？', 'Vì sao bà Đậu giận?', [['gao', '她搬走以后，没有收到他的信。', 'Sau khi dọn đi, bà ấy không nhận được thư của ông ấy.', 'worry']]],
      见面: ['他们见过面吗？', 'Họ có gặp lại nhau không?', [['gao', '二十年没见面了。离得这么近！', 'Hai mươi năm chưa gặp rồi. Ở gần nhau thế mà!', 'sad']]],
      旧: ['你喜欢旧东西吗？', 'Ông thích đồ cũ à?', [['gao', '喜欢！旧表有点儿慢，可是一直在走。', 'Thích chứ! Đồng hồ cũ hơi chậm, nhưng vẫn chạy suốt.', 'happy']]],
      重要: ['时间最重要，对吗？', 'Thời gian là quan trọng nhất, đúng không?', [['gao', '不，朋友更重要。', 'Không, bạn bè còn quan trọng hơn.', 'happy']]],
      碗: ['你见过有小红花的碗吗？', 'Ông từng thấy cái bát có hoa đỏ nhỏ chưa?', [['gao', '那是豆奶奶做的，她只送给好朋友。', 'Bát bà Đậu làm đấy, bà ấy chỉ tặng bạn thân.', 'idle']]],
      以为: ['他们为什么不见面？', 'Sao họ không gặp nhau?', [['gao', '她以为他忘记了，他以为她不想来。', 'Bà ấy tưởng ông ấy quên, ông ấy tưởng bà ấy không muốn tới.', 'sad']]],
      记得: ['你还记得慢爷爷写信的事吗？', 'Ông còn nhớ chuyện ông Mạn viết thư không?', [['gao', '记得！他写了一个星期，然后送到了邮局。', 'Nhớ chứ! Ông ấy viết mất một tuần, rồi mang tới bưu cục.', 'happy']]]
    },
    look: {
      zhong: { art: 'gangcai', t: [['', '这个钟很旧，可是还在走。', 'Cái đồng hồ này rất cũ, nhưng vẫn chạy.'], ['gao', '慢了三分钟。没关系，慢一点儿也很好。', 'Chậm ba phút. Không sao, chậm một chút cũng hay.', 'happy']] },
      zhao: { art: 'jiuzhao', t: [['', '桌子上有一张旧照片，照片上有两个人。', 'Trên bàn có một tấm ảnh cũ, trong ảnh có hai người.'], ['xin', '他们那时候真年轻！', 'Hồi đó họ trẻ thật!', 'happy']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { nai: [['什么？先吃面条，再说话！', 'Gì cơ? Ăn mì trước đã, nói chuyện sau!'], ['这个奶奶不知道。', 'Cái này bà không biết.']], gui: [['你……慢慢说。', 'Cháu… nói từ từ thôi.'], ['让我想一想……想不到。', 'Để ông nghĩ xem… nghĩ không ra.']], gao: [['这个我不知道。', 'Cái này tôi không biết.'], ['我很忙，你看，这么多表！', 'Tôi bận lắm, xem này, bao nhiêu là đồng hồ!']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['nai邻居', ['xin', '你问问豆奶奶，她以前的邻居是谁。', 'Cậu hỏi bà Đậu xem hàng xóm cũ của bà là ai.', 'idle']],
    ['noodlehua', ['xin', '在面馆里看一看吧，那儿有一张画。', 'Nhìn quanh quán mì đi, ở đó có một bức tranh.', 'idle']],
    ['gui邻居', ['xin', '你问问慢爷爷，他以前的邻居是谁。', 'Cậu hỏi ông Mạn xem hàng xóm cũ của ông là ai.', 'idle']],
    ['riverwan', ['xin', '去河边看一看吧，船上有什么？', 'Ra bờ sông xem thử, trên thuyền có gì nhỉ?', 'idle']],
    ['gao年轻', ['xin', '老高认识他们。你问问他们年轻时候的事。', 'Lão Cao quen họ. Cậu hỏi chuyện hồi họ còn trẻ xem.', 'idle']]
  ],
  goTo: ['xin', '我们拿着信去河边吧！', 'Mình cầm lá thư ra bờ sông đi!', 'happy'],
  think: {
    start: [['xin', '我们想一想。慢爷爷说了什么？', 'Mình nghĩ thử nào. Ông Mạn đã nói gì?', 'idle']],
    a: ['慢爷爷说：“我没有{邻居}。”', 'Ông Mạn nói: “Ông không có hàng xóm.”'],
    pick: { q: '他说得不对。面馆和河边都有哪两个东西？', vi: 'Ông nói không đúng. Hai thứ nào có ở cả quán mì lẫn bờ sông?', ok: ['画', '碗'] },
    b: [['面馆里的{画}是慢爷爷画的。', 'Bức tranh trong quán mì là ông Mạn vẽ.'], ['他船上的{碗}是豆奶奶做的。', 'Cái bát trên thuyền ông là bà Đậu làm.']],
    end: [['xin', '写信的人就是慢爷爷！', 'Người viết thư chính là ông Mạn!', 'shock']]
  },
  truth: [
    ['ni', '慢爷爷，这封旧信是您写的吧？', 'Ông Mạn ơi, lá thư cũ này là ông viết phải không?'],
    ['gui', '……你们在哪儿找到的？', '…Các cháu tìm thấy ở đâu?', 'shock'],
    ['xin', '在邮局的桌子后面。信没有送到，对不起！', 'Ở sau cái bàn trong bưu cục ạ. Thư chưa được đưa tới, cháu xin lỗi!', 'sad'],
    ['gui', '没送到？我以为她看了信，不想来。', 'Chưa đưa tới? Ông cứ tưởng bà ấy đọc thư rồi mà không muốn tới.', 'sad'],
    ['ni', '她以为您忘记她了，所以很生气。', 'Bà ấy tưởng ông quên bà ấy, nên mới giận.'],
    ['gui', '二十年了，我每个星期六都在这儿等她。', 'Hai mươi năm rồi, thứ bảy nào ông cũng đợi bà ấy ở đây.', 'sad'],
    ['xin', '明天就是星期六！这次一定送到！', 'Mai là thứ bảy rồi! Lần này nhất định sẽ đưa tới nơi!', 'happy'],
    ['gui', '好……我终于可以跟她见面了。', 'Được… Cuối cùng ông cũng được gặp bà ấy rồi.', 'happy']
  ],
  q2: { q: '豆奶奶为什么没有来？', vi: 'Vì sao bà Đậu đã không tới?', a: ['信没有送到，她不知道。', '她看了信，可是不想来。', '她忘记了时间。'] },
  write: [['xin', '这封信太重要了！我们快给豆奶奶写信吧！', 'Lá thư này quan trọng quá! Mình viết cho bà Đậu nhanh thôi!', 'idle']],
  reply: { who: 'nai', to: '豆奶奶：', from: '邮局', s: [['我们发现了一封{旧}信，是慢爷爷写的。', 'Bọn cháu phát hiện một lá thư cũ, là ông Mạn viết.'], ['您刚{搬}走的时候，他就写了。', 'Bà vừa dọn đi là ông đã viết rồi.'], ['您{以为}他忘记了，其实他都{记得}。', 'Bà tưởng ông quên, thật ra ông nhớ hết.'], ['请别{生气}了，他想跟您{见面}。', 'Bà đừng giận nữa, ông muốn gặp bà.'], ['明天下午五点，在河边。这很{重要}！', 'Năm giờ chiều mai, ở bờ sông. Việc này rất quan trọng!']] },
  night: [['xin', '这次我自己去送！你早点儿睡觉，明天见！', 'Lần này tớ tự đi đưa! Cậu ngủ sớm đi, mai gặp nhé!', 'happy']],
  recall: { hi: [['xin', '信送到了！昨天的事，你还记得吗？', 'Thư đưa tới rồi! Chuyện hôm qua cậu còn nhớ không?', 'happy']], s: [['慢爷爷和豆奶奶以前是{邻居}。', 'Ông Mạn và bà Đậu trước đây là hàng xóm.'], ['他们{年轻}的时候，天天一起吃面条。', 'Hồi trẻ, ngày nào họ cũng ăn mì cùng nhau.'], ['慢爷爷的船上一直有那个旧{碗}。', 'Trên thuyền ông Mạn vẫn luôn có cái bát cũ đó.'], ['二十年以后，他们{终于}要见面了！', 'Hai mươi năm sau, cuối cùng họ cũng sắp gặp nhau!']], end: [['xin', '你都记得！快五点了，我们去河边吧！', 'Cậu nhớ hết luôn! Sắp năm giờ rồi, mình ra bờ sông thôi!', 'happy']] },
  party: { bg: 'river2', min: 300, cast: [['gao', -1], ['nai', 1], ['gui', 0]], s: [
    ['gui', '你……你终于来了。', 'Bà… cuối cùng bà cũng tới.', 'worry'],
    ['nai', '你怎么还是这么慢？一封信走了二十年！', 'Sao ông vẫn chậm thế hả? Một lá thư mà đi mất hai mươi năm!', 'shock'],
    ['gui', '对不起。我以为你还在生气。', 'Xin lỗi bà. Tôi tưởng bà vẫn còn giận.', 'sad'],
    ['nai', '不生气了。你看，我给你做了一碗面条！', 'Hết giận rồi. Xem này, tôi nấu cho ông một bát mì!', 'happy', 'wan'],
    ['gui', '跟年轻的时候一样好吃！我一直记得。', 'Ngon y như hồi trẻ! Tôi vẫn luôn nhớ.', 'happy'],
    ['gao', '五点！一分钟也不慢！', 'Đúng năm giờ! Không chậm một phút nào!', 'happy'],
    ['nai', '以后每个星期六都见面。别写信了，太慢！', 'Từ nay thứ bảy nào cũng gặp nhé. Đừng viết thư nữa, chậm lắm!', 'happy']
  ] },
  mails: [
    { who: 'nai', d: 1, s: [['昨天我们又{见面}了，他来得真慢！', 'Hôm qua ông bà lại gặp nhau, ông ấy tới chậm ơi là chậm!'], ['他给我{画}了一张新画。', 'Ông ấy vẽ cho bà một bức tranh mới.'], ['我把他的{旧}椅子送到了河边。', 'Bà đem cái ghế cũ của ông ấy ra bờ sông rồi.'], ['我一点儿也不{生气}了。', 'Bà không còn giận chút nào nữa.']] },
    { who: 'gui', d: 3, s: [['我决定{搬}到面馆旁边。', 'Ông quyết định dọn tới cạnh quán mì.'], ['我们{终于}又是{邻居}了！', 'Cuối cùng ông bà lại là hàng xóm!'], ['我{以为}搬家很难，其实很简单。', 'Ông tưởng chuyển nhà khó lắm, thật ra rất đơn giản.'], ['新家里最{重要}的东西是那个{碗}。', 'Thứ quan trọng nhất trong nhà mới là cái bát đó.']] },
    { who: 'gao', d: 7, s: [['圆圆送给我一件{礼物}，是一张{旧}照片。', 'Viên Viên tặng tôi một món quà, là một tấm ảnh cũ.'], ['照片上的我真{年轻}！', 'Tôi trong ảnh trẻ thật!'], ['你还{记得}那把红{伞}吗？', 'Cậu còn nhớ cái ô đỏ đó không?'], ['它一直没{坏}，别{担心}！', 'Nó vẫn chưa hỏng, đừng lo!']] }
  ]
};
