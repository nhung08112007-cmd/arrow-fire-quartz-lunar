'use strict';
/* ===== Vụ 9: Mặt trăng cứ nhỏ dần (HSK 3) ===== cách viết xem case1.js. Lần này có thủ phạm thật, nói dối thật và không hề ngượng */
Object.assign(WORD, {
  月亮: { py: 'yuè liang', vi: 'mặt trăng', art: 'yueliang' }, 表演: { py: 'biǎo yǎn', vi: 'biểu diễn; buổi diễn', art: 'biaoyan' }, 节目: { py: 'jié mù', vi: 'tiết mục, chương trình', art: 'jiemu' }, 变化: { py: 'biàn huà', vi: 'thay đổi, sự biến đổi', art: 'bianhua' },
  影响: { py: 'yǐng xiǎng', vi: 'ảnh hưởng', art: 'yingxiang' }, 如果: { py: 'rú guǒ', vi: 'nếu', art: 'ruguo' }, 裙子: { py: 'qún zi', vi: 'cái váy', art: 'qunzi' }, 黄色: { py: 'huáng sè', vi: 'màu vàng', art: 'huangse' },
  有名: { py: 'yǒu míng', vi: 'nổi tiếng', art: 'youming' }, 音乐: { py: 'yīn yuè', vi: 'âm nhạc', art: 'yinyue' }, 比较: { py: 'bǐ jiào', vi: 'so sánh; khá là', art: 'bijiao' }, 最后: { py: 'zuì hòu', vi: 'cuối cùng', art: 'zuihou' }
});
Object.assign(NAME, { xiang: ['象先生', 'Ông Tượng'], li: ['丽丽', 'Lệ Lệ'] });

CASES[9] = {
  title: '月亮怎么小了？', vi: 'Mặt trăng cứ nhỏ dần', day: 57, wd: 5, min: 185,
  words: ['月亮', '表演', '节目', '变化', '影响', '如果', '裙子', '黄色', '有名', '音乐', '比较', '最后'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], theater: ['剧场', 'Nhà hát', 'xiang'], dress: ['后台', 'Hậu trường', 'li'], clock: ['钟表店', 'Tiệm đồng hồ', 'gao', 'clock3'] },
  first: 'theater', unlock: 'xiang月亮', unlockVi: 'Mở thêm hai nơi: hậu trường và tiệm đồng hồ', culprit: 'dress', need: { f: ['xiang月亮', 'theateryue', 'li裙子', 'dressjing', 'gao月亮'], w: ['裙子', '月亮'] },
  intro: [
    ['xin', '这封信真重！里面还有两张票呢！', 'Lá thư này nặng thật! Bên trong còn có hai tấm vé nữa!', 'happy'],
    ['xin', '是剧场的象先生写的。他写字很用力。', 'Ông Tượng ở nhà hát viết. Ông ấy viết chữ mạnh tay lắm.', 'idle']
  ],
  letterFrom: 'xiang',
  letter: [
    ['xiang', '我姓象，在剧场工作。明天晚上有表演！', 'Tôi họ Tượng, làm việc ở nhà hát. Tối mai có buổi diễn!'],
    ['xiang', '最后一个节目叫《月亮上来了》。', 'Tiết mục cuối cùng tên là “Trăng lên rồi”.'],
    ['xiang', '我们的月亮是用布做的，又大又圆，跟我一样。', 'Mặt trăng của chúng tôi làm bằng vải, vừa to vừa tròn, giống tôi.'],
    ['xiang', '可是它每天晚上都变小！昨天是一半，今天只有这么一点儿了！', 'Nhưng đêm nào nó cũng nhỏ đi! Hôm qua còn một nửa, hôm nay chỉ còn chút xíu!'],
    ['xiang', '如果明天没有月亮，我就要自己挂上去了！', 'Nếu ngày mai không có trăng, tôi phải tự treo mình lên mất!']
  ],
  q1: { q: '剧场的月亮怎么了？', vi: 'Mặt trăng ở nhà hát bị làm sao?', a: ['一天比一天小。', '颜色变了。', '太重，掉下来了。'] },
  go: [['xin', '天上的月亮也会变小，这个……可能是真的月亮？', 'Trăng trên trời cũng nhỏ dần, cái này… có khi là trăng thật?', 'shock']],

  theater: {
    hi: [['xiang', '小声点儿！月亮在上面，别吓到它！', 'Khẽ thôi! Mặt trăng ở trên kia, đừng làm nó sợ!', 'worry'], ['xin', '您相信它是活的？', 'Ông tin là nó sống ạ?', 'shock'], ['xiang', '我三天没睡觉了，什么都相信。', 'Ba ngày nay tôi không ngủ, cái gì tôi cũng tin.', 'sad']],
    again: ['xiang', '快一点儿，明天就要表演了！', 'Nhanh lên nào, mai là diễn rồi!', 'worry'],
    ask: {
      月亮: ['月亮是谁做的？', 'Mặt trăng ai làm ạ?', [['xiang', '钟表店的老高。他最高，做好了，不用梯子就挂上去了。', 'Lão Cao ở tiệm đồng hồ. Ông ấy cao nhất, làm xong treo lên khỏi cần thang.', 'happy'], ['xiang', '你们去问问他。也去后台看看，丽丽每天最后一个走。', 'Các cậu tới hỏi ông ấy đi. Cũng ra hậu trường xem sao, ngày nào Lệ Lệ cũng về sau cùng.', 'idle']]],
      表演: ['表演几点开始？', 'Mấy giờ bắt đầu diễn ạ?', [['xiang', '明天晚上七点。票都卖完了，三百张！', 'Bảy giờ tối mai. Vé bán hết sạch rồi, ba trăm tấm!', 'shock']]],
      节目: ['一共有几个节目？', 'Tổng cộng có mấy tiết mục ạ?', [['xiang', '五个。第一个是我唱歌，音乐一响，大家就出去买水了。', 'Năm. Tiết mục đầu là tôi hát, nhạc vừa nổi là mọi người ra ngoài mua nước hết.', 'sad']]],
      变化: ['月亮是什么时候开始变化的？', 'Mặt trăng bắt đầu thay đổi từ bao giờ ạ?', [['xiang', '四天以前。每天早上我一来，它就小了一点儿。', 'Bốn ngày trước. Sáng nào tôi tới thì nó cũng nhỏ đi một chút.', 'worry']]],
      影响: ['月亮小了，影响大吗？', 'Trăng nhỏ đi thì ảnh hưởng nhiều không ạ?', [['xiang', '很大！节目里说：“看，多大的月亮！”现在说了，大家会笑的。', 'Nhiều chứ! Trong tiết mục có câu: “Nhìn kìa, trăng to biết mấy!”. Giờ mà nói thì khán giả cười mất.', 'sad']]],
      如果: ['如果再做一个新的呢？', 'Nếu làm lại một cái mới thì sao ạ?', [['xiang', '来不及了，会影响别的节目！那种布，城里也已经买不到了。', 'Không kịp nữa rồi, sẽ ảnh hưởng tới tiết mục khác! Loại vải đó trong thành phố cũng hết bán rồi.', 'worry']]],
      裙子: ['谁的裙子最漂亮？', 'Váy của ai đẹp nhất ạ?', [['xiang', '丽丽的。奇怪，她演的是一棵树，要裙子做什么？', 'Của Lệ Lệ. Lạ thật, cô ấy đóng vai một cái cây, cần váy làm gì nhỉ?', 'idle']]],
      黄色: ['月亮是黄色的吗？', 'Mặt trăng màu vàng ạ?', [['xiang', '对，黄色的，灯一照，像金子一样！', 'Ừ, màu vàng, đèn chiếu vào là óng lên như vàng thật!', 'happy']]],
      有名: ['丽丽很有名吗？', 'Lệ Lệ nổi tiếng lắm ạ?', [['xiang', '去年很有名，路上的人都认识她。今年……她演树。', 'Năm ngoái nổi lắm, người đi đường ai cũng nhận ra. Năm nay… cô ấy đóng vai cây.', 'worry']]],
      音乐: ['月亮上来的时候，有音乐吗？', 'Lúc trăng lên có nhạc không ạ?', [['xiang', '有！音乐一响，所有的灯都照着月亮。', 'Có! Nhạc vừa nổi là tất cả đèn đều chiếu vào mặt trăng.', 'happy']]],
      比较: ['比较一下，月亮小了多少？', 'So thử thì trăng nhỏ đi bao nhiêu ạ?', [['xiang', '以前跟我的耳朵一样大，现在跟我的鞋一样大。', 'Trước to bằng tai tôi, giờ chỉ bằng chiếc giày của tôi.', 'sad']]],
      最后: ['最后走的人是谁？', 'Người ra về cuối cùng là ai ạ?', [['xiang', '丽丽。她说她要一个人练习。可是……树练习什么？', 'Lệ Lệ. Cô ấy bảo muốn ở lại tập một mình. Nhưng mà… cây thì tập cái gì?', 'worry']]]
    },
    look: {
      yue: { art: 'xiaoyue', t: [['', '月亮的变化真大，只有一小条了。边上很平，是用剪刀剪的。', 'Mặt trăng thay đổi nhiều quá, chỉ còn một mảnh nhỏ. Mép rất phẳng, là bị cắt bằng kéo.'], ['xin', '不是自己变小的！', 'Không phải tự nó nhỏ đi!', 'shock']] },
      shu: { art: 'shuyifu', t: [['', '一件树的衣服，上面写着“丽丽，站两个小时，别说话”。', 'Một bộ đồ hình cái cây, bên trên ghi “Lệ Lệ, đứng hai tiếng, không nói gì”.'], ['xin', '两个小时！我五分钟都不行。', 'Hai tiếng! Tớ năm phút cũng chịu.', 'worry']] }
    }
  },
  dress: {
    hi: [['li', '别照相！……哦，你们没带相机。', 'Đừng chụp ảnh! …Ồ, các bạn không mang máy ảnh.', 'sad'], ['li', '我是丽丽，很有名的丽丽。我的裙子漂亮吧？', 'Tôi là Lệ Lệ, Lệ Lệ rất nổi tiếng ấy. Váy của tôi đẹp chứ?', 'happy'], ['xin', '你是……那棵树？', 'Bạn là… cái cây đó?', 'idle']],
    again: ['li', '看我的裙子可以，别看太久。', 'Ngắm váy của tôi thì được, đừng ngắm lâu quá.', 'happy'],
    ask: {
      裙子: ['你的裙子真漂亮，是在哪儿买的？', 'Váy của bạn đẹp thật, mua ở đâu thế?', [['li', '去年在大城市买的，非常贵。全世界只有一条！', 'Mua ở thành phố lớn hồi năm ngoái, đắt vô cùng. Cả thế giới chỉ có một chiếc!', 'happy'], ['xin', '可是上面还有新的线呢……', 'Nhưng trên váy còn có chỉ mới mà…', 'idle'], ['li', '……这是现在最好看的样子，你不懂！', '…Kiểu này giờ đang mốt, bạn không hiểu đâu!', 'worry']]],
      月亮: ['你知道月亮为什么变小了吗？', 'Bạn có biết vì sao mặt trăng nhỏ đi không?', [['li', '月亮？什么月亮？我每天只看镜子。', 'Mặt trăng? Mặt trăng nào? Ngày nào tôi cũng chỉ nhìn gương.', 'idle']]],
      表演: ['你在表演里做什么？', 'Trong buổi diễn bạn làm gì?', [['li', '我演一棵树。一棵树！风来了，我动一下，就完了。', 'Tôi đóng vai một cái cây. Một cái cây! Gió tới thì tôi lay một cái, thế là hết.', 'sad']]],
      节目: ['你最喜欢哪个节目？', 'Bạn thích tiết mục nào nhất?', [['li', '有我的那个。', 'Tiết mục có tôi.', 'happy']]],
      变化: ['这几天后台有什么变化吗？', 'Mấy hôm nay hậu trường có gì thay đổi không?', [['li', '有，我更漂亮了。', 'Có, tôi đẹp hơn rồi.', 'happy']]],
      影响: ['月亮小了，对你有影响吗？', 'Trăng nhỏ đi có ảnh hưởng tới bạn không?', [['li', '没有。月亮不见了，大家才会看树。', 'Không. Trăng mất rồi thì khán giả mới nhìn cây chứ.', 'idle']]],
      如果: ['如果让你选，你想演什么？', 'Nếu được chọn, bạn muốn đóng vai gì?', [['li', '最亮的那个！大家一进来，第一个就看见我！', 'Vai sáng nhất! Khán giả vừa bước vào là thấy tôi đầu tiên!', 'happy']]],
      黄色: ['你喜欢黄色吗？', 'Bạn thích màu vàng à?', [['li', '黄色最好看。灯一照……啊，我猜的，猜的！', 'Màu vàng đẹp nhất. Đèn chiếu vào một cái là… à, tôi đoán thế, đoán thôi!', 'shock']]],
      有名: ['有名的人是不是很累？', 'Người nổi tiếng có mệt lắm không?', [['li', '以前很累，每天要写一百个名字。现在……没有人问我要了。', 'Trước thì mệt, ngày nào cũng phải ký một trăm chữ ký. Giờ… chẳng ai xin nữa.', 'sad']]],
      音乐: ['树有音乐吗？', 'Cây có nhạc nền không?', [['li', '没有！月亮有音乐，风也有音乐，就树没有！', 'Không! Trăng có nhạc, gió cũng có nhạc, chỉ mỗi cây là không!', 'worry']]],
      比较: ['你跟月亮比较，谁好看？', 'So với mặt trăng thì ai đẹp hơn?', [['li', '这个问题还要问吗？', 'Câu này mà còn phải hỏi à?', 'happy']]],
      最后: ['你每天为什么最后一个走？', 'Sao ngày nào bạn cũng về sau cùng?', [['li', '我……我要练习。站着不动，很难的！', 'Tôi… tôi phải tập. Đứng im không nhúc nhích khó lắm đấy!', 'worry']]]
    },
    look: {
      jing: { art: 'beimian', t: [['', '镜子里能看见丽丽的后面。黄裙子上有一个字：“高”。', 'Trong gương nhìn thấy sau lưng Lệ Lệ. Trên váy vàng có một chữ: “高”.'], ['xin', '“高”？她也不高啊。', '“Cao” á? Cô ấy có cao đâu.', 'worry']] },
      dao: { art: 'jiandao', t: [['', '桌子上有一把剪刀，上面还有黄色的线。', 'Trên bàn có một cái kéo, trên kéo còn vương chỉ vàng.'], ['li', '那是……我剪头发用的！', 'Cái đó… tôi dùng để cắt tóc!', 'shock']] }
    }
  },
  clock: {
    hi: [['gao', '月亮又小了？！我做的东西从来没坏过！', 'Trăng lại nhỏ đi á?! Đồ tôi làm chưa bao giờ hỏng!', 'shock']],
    again: ['gao', '问吧，我的钟说还有时间。', 'Hỏi đi, đồng hồ của tôi bảo vẫn còn thời gian.', 'idle'],
    ask: {
      月亮: ['您怎么知道那是您做的月亮？', 'Sao ông biết đó là mặt trăng ông làm?', [['gao', '我做的东西，后面都写着我的名字。月亮后面也有一个大大的“高”！', 'Đồ tôi làm đều viết tên tôi ở mặt sau. Mặt sau trăng cũng có một chữ “高” to đùng!', 'happy'], ['xin', '啊！“高”！', 'A! Chữ “高”!', 'shock']]],
      表演: ['您明天去看表演吗？', 'Mai ông đi xem diễn chứ?', [['gao', '去，可是我得坐最后一排，坐前面别人会生气。', 'Đi chứ, nhưng tôi phải ngồi hàng cuối, ngồi trước là người ta giận.', 'sad']]],
      节目: ['象先生的节目好听吗？', 'Tiết mục của ông Tượng nghe hay không ạ?', [['gao', '他一唱，我店里的钟都停了。', 'Ông ấy vừa hát là đồng hồ trong tiệm tôi dừng hết.', 'worry']]],
      变化: ['您看见月亮的变化了吗？', 'Ông có thấy mặt trăng thay đổi không?', [['gao', '每天都看见！我都画下来了，在墙上，你们可以比较一下。', 'Ngày nào cũng thấy! Tôi vẽ lại hết rồi, treo trên tường kia, các cậu so thử xem.', 'idle']]],
      影响: ['风会影响月亮吗？', 'Gió có ảnh hưởng tới mặt trăng không ạ?', [['gao', '剧场里哪儿有风？除了象先生的鼻子。', 'Trong nhà hát làm gì có gió? Trừ cái mũi của ông Tượng.', 'happy']]],
      如果: ['如果再给您一天，能做一个新的吗？', 'Nếu cho ông thêm một ngày, ông làm lại cái mới được không?', [['gao', '布没有了。除非有一个很亮、很圆、黄色的东西。', 'Hết vải rồi. Trừ khi có thứ gì đó thật sáng, thật tròn, màu vàng.', 'idle']]],
      裙子: ['这种布能做裙子吗？', 'Loại vải này may váy được không ạ?', [['gao', '能是能，可是谁会穿月亮出门呢？', 'Được thì được, nhưng ai lại mặc mặt trăng ra đường?', 'happy']]],
      黄色: ['为什么用黄色的布？', 'Sao lại dùng vải màu vàng ạ?', [['gao', '我先用了白色的，象先生说像一个大盘子。', 'Lúc đầu tôi dùng màu trắng, ông Tượng bảo trông như cái đĩa to.', 'sad']]],
      有名: ['您认识丽丽吗？', 'Ông có quen Lệ Lệ không?', [['gao', '认识，她去年很有名。她来过我这儿，问那种布还有没有。', 'Quen, năm ngoái cô ấy nổi tiếng lắm. Cô ấy có tới đây, hỏi loại vải đó còn không.', 'idle']]],
      音乐: ['您喜欢什么音乐？', 'Ông thích nhạc gì ạ?', [['gao', '滴答，滴答，滴答。', 'Tích tắc, tích tắc, tích tắc.', 'happy']]],
      比较: ['您能比较一下这几天的月亮吗？', 'Ông so giúp mặt trăng mấy ngày nay được không ạ?', [['gao', '每天少一块，每块都一样大，像在做衣服。', 'Mỗi ngày thiếu một mảnh, mảnh nào cũng bằng nhau, như đang may quần áo.', 'worry']]],
      最后: ['您最后一次看见圆月亮是哪天？', 'Lần cuối ông thấy trăng còn tròn là hôm nào ạ?', [['gao', '星期一，晚上九点零六分。', 'Thứ hai, chín giờ sáu phút tối.', 'idle']]]
    },
    look: {
      hua: { art: 'yuehua', t: [['', '墙上画着四个月亮，一天比一天小。', 'Trên tường vẽ bốn mặt trăng, mỗi ngày một nhỏ hơn.'], ['xin', '剪得真认真啊。', 'Cắt cẩn thận ghê.', 'worry']] },
      bu: { art: 'huangbu', t: [['', '这是做月亮用的布，只有这么一点儿了，很亮。', 'Đây là vải làm mặt trăng, chỉ còn chút xíu, sáng lấp lánh.'], ['xin', '我刚才好像看见过这种布……', 'Hình như vừa nãy tớ có thấy loại vải này…', 'worry']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { xiang: [['我现在只想月亮！', 'Giờ tôi chỉ nghĩ tới mặt trăng thôi!'], ['让我先坐一下……小心，椅子！', 'Để tôi ngồi một lát… cẩn thận, cái ghế!']], li: [['下一个问题。', 'Câu tiếp theo.'], ['我只回答跟我有关系的问题。', 'Tôi chỉ trả lời câu hỏi liên quan tới tôi.']], gao: [['这个我得想想，你十分钟以后再问。', 'Cái này tôi phải nghĩ đã, mười phút nữa cậu hỏi lại.'], ['我只懂钟。', 'Tôi chỉ rành đồng hồ thôi.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['xiang月亮', ['xin', '你问问象先生，月亮是谁做的。', 'Cậu hỏi ông Tượng xem mặt trăng ai làm.', 'idle']],
    ['theateryue', ['xin', '我们还没看清楚那个月亮呢，在剧场上面。', 'Mình chưa nhìn kỹ mặt trăng đó đâu, ở phía trên nhà hát ấy.', 'idle']],
    ['li裙子', ['xin', '丽丽的裙子真亮！你问问她是在哪儿买的。', 'Váy của Lệ Lệ sáng thật! Cậu hỏi xem cô ấy mua ở đâu.', 'happy']],
    ['dressjing', ['xin', '后台有一个大镜子，我们去看一看吧。', 'Hậu trường có một tấm gương lớn, mình ra nhìn thử đi.', 'idle']],
    ['gao月亮', ['xin', '你问问老高，他做的月亮有什么特别的。', 'Cậu hỏi Lão Cao xem mặt trăng ông ấy làm có gì đặc biệt.', 'idle']]
  ],
  goTo: ['xin', '走，去后台！请丽丽转过来！', 'Đi, ra hậu trường! Mời Lệ Lệ quay lưng lại!', 'happy'],
  think: {
    start: [['xin', '月亮不是自己变小的。有人每天剪一块！', 'Mặt trăng không tự nhỏ đi. Có người mỗi ngày cắt một mảnh!', 'shock'], ['ni', '那个人说了一句假话。', 'Người đó đã nói một câu dối.']],
    a: ['丽丽说：“这条{裙子}是去年在大城市买的。”', 'Lệ Lệ nói: “Chiếc váy này mua ở thành phố lớn hồi năm ngoái.”'],
    pick: { q: '哪两个东西是用一样的布做的？', vi: 'Hai thứ nào làm từ cùng một loại vải?', ok: ['裙子', '月亮'] },
    b: [['老高做的{月亮}，后面有一个“高”字。', 'Mặt trăng Lão Cao làm có chữ “高” ở mặt sau.'], ['镜子里，{黄色}的裙子后面也有一个“高”字。', 'Trong gương, sau chiếc váy màu vàng cũng có chữ “高”.']],
    end: [['xin', '丽丽把月亮穿在身上了！', 'Lệ Lệ mặc mặt trăng lên người rồi!', 'shock']]
  },
  truth: [
    ['ni', '丽丽，你的裙子后面为什么写着“高”？', 'Lệ Lệ, sao sau váy bạn lại viết chữ “高”?'],
    ['li', '因为……我的水平很高。', 'Vì… trình độ của tôi cao.', 'worry'],
    ['ni', '老高做的月亮，后面也有一样的字。', 'Mặt trăng Lão Cao làm, mặt sau cũng có chữ y hệt.'],
    ['li', '好吧，是我剪的。可是你看，多漂亮！', 'Thôi được, tôi cắt đấy. Nhưng bạn nhìn xem, đẹp biết mấy!', 'happy', 'qunzi'],
    ['xin', '你一点儿也不觉得不好意思吗？！', 'Bạn không thấy ngại chút nào à?!', 'shock'],
    ['li', '月亮不说话，不唱歌，大家都看它。我呢？我是一棵树！', 'Trăng không nói, không hát, mà ai cũng nhìn nó. Còn tôi? Tôi là một cái cây!', 'sad'],
    ['ni', '明天没有月亮了……丽丽，你来演月亮吧。', 'Mai không còn trăng nữa rồi… Lệ Lệ, bạn đóng vai mặt trăng đi.'],
    ['li', '月亮？站在最上面？有音乐？所有的灯都照着我？', 'Mặt trăng? Đứng trên cao nhất? Có nhạc? Tất cả đèn đều chiếu vào tôi?', 'shock'],
    ['ni', '对。可是月亮不能说话。', 'Ừ. Nhưng mặt trăng không được nói.'],
    ['li', '……我试试。', '…Tôi thử xem.', 'worry']
  ],
  q2: { q: '丽丽为什么剪月亮？', vi: 'Vì sao Lệ Lệ cắt mặt trăng?', a: ['她想让大家都看她。', '她没有钱买裙子。', '她不喜欢老高。'] },
  write: [['xin', '快告诉象先生，他正在找绳子，要把自己挂上去！', 'Báo cho ông Tượng nhanh đi, ông ấy đang tìm dây để tự treo mình lên kìa!', 'shock']],
  reply: { who: 'xiang', to: '象先生：', from: '邮局', s: [['{月亮}找到了，现在是一条{裙子}。', 'Tìm thấy mặt trăng rồi, giờ nó là một chiếc váy.'], ['是丽丽剪的，她想穿着它{表演}。', 'Lệ Lệ cắt đấy ạ, cô ấy muốn mặc nó đi diễn.'], ['{如果}没有月亮，就让丽丽演月亮吧。', 'Nếu không có trăng thì để Lệ Lệ đóng vai trăng đi ạ.'], ['她很亮，也是{黄色}的，比布做的还好。', 'Cô ấy rất sáng, cũng màu vàng, còn tốt hơn trăng vải.'], ['这样就不会{影响}明天的{节目}了。', 'Như vậy sẽ không ảnh hưởng tới tiết mục ngày mai.']] },
  night: [['xin', '那树怎么办？……象先生说我可以。', 'Thế còn vai cây thì sao? …Ông Tượng bảo tớ đóng được.', 'worry'], ['ni', '两个小时，别说话。', 'Hai tiếng, không được nói gì.']],
  recall: { hi: [['xin', '我练习了一晚上。你看，我是一棵树。', 'Tớ tập cả đêm rồi. Cậu xem, tớ là một cái cây.', 'idle'], ['ni', '你说话了。', 'Cậu nói rồi đấy.']], s: [['丽丽去年很{有名}，今年演树。', 'Năm ngoái Lệ Lệ rất nổi tiếng, năm nay đóng vai cây.'], ['老高每天都{比较}月亮的大小。', 'Ngày nào Lão Cao cũng so kích cỡ mặt trăng.'], ['他画下了月亮的{变化}。', 'Ông ấy vẽ lại sự thay đổi của mặt trăng.'], ['{最后}一个节目有{音乐}，也有灯。', 'Tiết mục cuối cùng có nhạc, cũng có đèn.']], end: [['xin', '七点了！走，月亮要上来了！', 'Bảy giờ rồi! Đi thôi, trăng sắp lên rồi!', 'happy']] },
  party: { bg: 'theater2', min: 425, cast: [['li', -.14, 44], ['xiang', -1], ['gao', 1]], s: [
    ['xiang', '最后一个节目，《月亮上来了》！音乐！', 'Tiết mục cuối cùng, “Trăng lên rồi”! Nhạc đâu!', 'happy'],
    ['gao', '看，多大的月亮！', 'Nhìn kìa, trăng to biết mấy!', 'happy'],
    ['li', '大家晚上好！我是月亮！', 'Chào buổi tối mọi người! Tôi là mặt trăng!', 'happy'],
    ['xiang', '月亮不说话！', 'Mặt trăng không nói!', 'shock'],
    ['li', '有名的月亮说话。', 'Mặt trăng nổi tiếng thì có nói.', 'idle'],
    ['gao', '你们听，大家都在笑，都在叫她的名字！', 'Nghe này, cả nhà hát đang cười, đang gọi tên cô ấy!', 'shock'],
    ['li', '象先生，明天月亮可以唱歌吗？', 'Ông Tượng ơi, mai mặt trăng hát được không?', 'happy'],
    ['xiang', '……明天我来演树。', '…Mai tôi đóng vai cây.', 'sad']
  ] },
  mails: [
    { who: 'xiang', d: 1, s: [['我们的{表演}要多演一个星期！', 'Buổi diễn của chúng tôi phải diễn thêm một tuần!'], ['大家都来看会说话的{月亮}。', 'Ai cũng tới xem mặt trăng biết nói.'], ['{节目}本来是十分钟，昨天她说了四十分钟。', 'Tiết mục vốn mười phút, hôm qua cô ấy nói bốn mươi phút.'], ['{最后}灯都累了，自己关了。', 'Cuối cùng đèn cũng mệt, tự tắt luôn.']] },
    { who: 'li', d: 3, s: [['我又{有名}了，路上的人都叫我“月亮”。', 'Tôi lại nổi tiếng rồi, người đi đường đều gọi tôi là “Mặt Trăng”.'], ['那条{裙子}是老高的布，所以我请他看了表演。', 'Chiếc váy đó là vải của Lão Cao, nên tôi mời ông ấy xem diễn.'], ['他坐第一排，对后面的人有点儿{影响}。', 'Ông ấy ngồi hàng đầu, hơi ảnh hưởng tới người phía sau.'], ['{如果}你想要我的名字，请写信来。', 'Nếu bạn muốn xin chữ ký của tôi, hãy viết thư tới.']] },
    { who: 'gao', d: 7, s: [['我做了一个新月亮，这次是{黄色}的铁。', 'Tôi làm mặt trăng mới rồi, lần này bằng sắt màu vàng.'], ['丽丽{检查}了一下，说不能做裙子。', 'Lệ Lệ kiểm tra một lượt, bảo không may váy được.'], ['我很{放心}。现在她跟月亮一起听{音乐}。', 'Tôi rất yên tâm. Giờ cô ấy với mặt trăng cùng nghe nhạc.'], ['{其实}我{比较}过了，还是她亮。', 'Thật ra tôi so rồi, vẫn là cô ấy sáng hơn.']] }
  ]
};
