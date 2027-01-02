'use strict';
/* ===== Vụ 18: Ai theo sau bà Gấu Trúc ===== cách viết xem case1.js.
   Theo HSK Standard Course 3, bài 8: đủ 17 từ mới, tất cả đều là thẻ của vụ này. 10 từ khai báo dưới đây; 又, 电梯, 害怕, 见面, 变化, 健康, 重要 đã khai báo ở các vụ trước.
   Ngữ pháp của bài lồng trong lời thoại: từ để hỏi lặp lại hai lần với 就 (你去哪儿我就去哪儿), 又.
   Chơi chữ: 小熊猫 đọc là "gấu trúc nhỏ" nhưng là tên của gấu trúc đỏ. */
Object.assign(WORD, {
  满意: { py: 'mǎn yì', vi: 'hài lòng', art: 'manyi' }, 层: { py: 'céng', vi: 'tầng, lầu', art: 'cengshu' }, 熊猫: { py: 'xióng māo', vi: 'gấu trúc', art: 'xiongmao' },
  安静: { py: 'ān jìng', vi: 'yên tĩnh', art: 'anjing' }, 可乐: { py: 'kě lè', vi: 'cô-ca', art: 'kele' }, 一会儿: { py: 'yí huìr', vi: 'một lát', art: 'yihuir' },
  马上: { py: 'mǎ shàng', vi: 'ngay, lập tức', art: 'mashang' }, 洗手间: { py: 'xǐ shǒu jiān', vi: 'nhà vệ sinh', art: 'xishoujian' }, 老: { py: 'lǎo', vi: 'già, cũ', art: 'laode' }, 几乎: { py: 'jī hū', vi: 'hầu như, gần như', art: 'jihu' }
});
Object.assign(NAME, { xmn: ['熊猫奶奶', 'Bà Gấu Trúc'], lan: ['懒大叔', 'Chú Lười'], hoh: ['红红', 'Hồng Hồng'] });

CASES[18] = {
  title: '你去哪儿我就去哪儿', vi: 'Ai theo sau bà Gấu Trúc (Bài 8)', day: 130, wd: 1, min: 160,
  words: ['熊猫', '老', '安静', '害怕', '又', '电梯', '层', '可乐', '重要', '几乎', '健康', '满意', '马上', '一会儿', '洗手间', '变化', '见面'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], jia: ['八层', 'Tầng tám', 'xmn', 'xmjia'], dian: ['电梯', 'Thang máy', 'lan', 'diantili'], xi: ['洗手间', 'Nhà vệ sinh', 'hoh', 'xishou'] },
  first: 'jia', unlock: 'xmn电梯', unlockVi: 'Mở thêm hai nơi: thang máy và nhà vệ sinh tầng một', culprit: 'xi', need: { f: ['xmn电梯', 'jiaguan', 'diananniu', 'dianjing', 'xichi'], w: ['电梯', '洗手间'] },
  intro: [
    ['xin', '嘘……有一封很小声的信。', 'Suỵt… có một lá thư nói rất khẽ.', 'worry'],
    ['ni', '信怎么会小声？', 'Thư thì nói khẽ kiểu gì?'],
    ['xin', '你看，字写得这么小！', 'Cậu xem, chữ viết bé tí này!', 'shock']
  ],
  letterFrom: 'xmn',
  letter: [
    ['xmn', '我是一只老熊猫，一个人住在八层。', 'Tôi là một con gấu trúc già, sống một mình trên tầng tám.'],
    ['xmn', '我们的楼很安静。可是这个星期，有人跟着我。', 'Toà nhà của chúng tôi rất yên tĩnh. Nhưng tuần này có ai đó đi theo tôi.'],
    ['xmn', '我去哪儿，他就去哪儿。我停，他也停。', 'Tôi đi đâu, người đó đi đấy. Tôi dừng, người đó cũng dừng.'],
    ['xmn', '我回头看，没有人，地上只有一瓶可乐。', 'Tôi quay lại nhìn thì không có ai, dưới đất chỉ có một chai cô-ca.'],
    ['xmn', '昨天又是这样。我有点儿害怕，请你们快来，我们见面说。', 'Hôm qua lại thế. Tôi hơi sợ, mời các bạn tới nhanh, gặp nhau rồi nói.']
  ],
  q1: { q: '熊猫奶奶为什么害怕？', vi: 'Vì sao bà Gấu Trúc sợ?', a: ['有人一直跟着她。', '她的可乐不见了。', '楼里太吵了。'] },
  go: [['xin', '别怕！你去哪儿，我就去哪儿！', 'Đừng sợ! Cậu đi đâu, tớ đi đấy!', 'worry'], ['ni', '……你别跟得这么近。', '…Cậu đừng theo sát thế.']],

  jia: {
    hi: [['xmn', '你们坐电梯上来的时候，后面有人吗？', 'Lúc các cháu đi thang máy lên đây, phía sau có ai không?', 'worry'], ['xin', '有！……哦，是我。', 'Có! …À, là cháu.', 'shock'], ['xmn', '先坐一会儿吧。这件事很重要，别笑。', 'Ngồi một lát đã. Chuyện này quan trọng lắm, đừng cười.', 'idle']],
    again: ['xmn', '嘘，你们听，外面又有声音。', 'Suỵt, các cháu nghe xem, bên ngoài lại có tiếng động.', 'worry'],
    ask: {
      熊猫: ['楼里有几只熊猫？', 'Trong toà nhà có mấy con gấu trúc ạ?', [['xmn', '只有我一只。别的都搬走了。', 'Chỉ có mình bà. Những con khác dọn đi cả rồi.', 'sad']]],
      老: ['您住在这儿多久了？', 'Bà ở đây bao lâu rồi ạ?', [['xmn', '四十年了。楼老了，我也老了，电梯更老。', 'Bốn mươi năm rồi. Nhà già, bà cũng già, thang máy còn già hơn.', 'idle']]],
      安静: ['晚上这儿很安静吗？', 'Buổi tối ở đây yên tĩnh lắm ạ?', [['xmn', '安静得能听见自己吃竹子。这个星期，我停下来不吃，还有吃竹子的声音。', 'Yên tới mức nghe được tiếng mình nhai tre. Tuần này, bà ngừng nhai rồi mà vẫn còn tiếng nhai tre.', 'shock']]],
      害怕: ['您现在还害怕吗？', 'Giờ bà còn sợ không ạ?', [['xmn', '有一点儿。可是说真的，四十年没有人跟着我了。', 'Một chút. Nhưng nói thật, bốn mươi năm rồi chẳng có ai đi theo bà.', 'idle']]],
      又: ['他又来过吗？', 'Người đó có tới nữa không ạ?', [['xmn', '今天早上又来了。我坐下，他也坐下。我打哈欠，门外也有人打哈欠。', 'Sáng nay lại tới. Bà ngồi xuống, người đó cũng ngồi xuống. Bà ngáp, ngoài cửa cũng có người ngáp.', 'worry']]],
      电梯: ['坐电梯的时候，他也在吗？', 'Lúc bà đi thang máy, người đó cũng ở đấy ạ?', [['xmn', '我没看见。可是电梯每次都在三层停，门开了，没有人。', 'Bà không thấy. Nhưng lần nào thang máy cũng dừng ở tầng ba, cửa mở ra, không có ai.', 'worry'], ['xmn', '你们去问问懒大叔吧，电梯是他开的。', 'Các cháu đi hỏi chú Lười xem, chú ấy lái thang máy.', 'idle']]],
      层: ['三层住着谁？', 'Tầng ba có ai ở ạ?', [['xmn', '上个星期搬来了一家人。我还没去看他们，我走得太慢了。', 'Tuần trước có một nhà dọn tới. Bà chưa sang thăm, bà đi chậm quá.', 'idle']]],
      可乐: ['您喝可乐吗？', 'Bà có uống cô-ca không ạ?', [['xmn', '不喝，喝了睡不着。门口已经有七个空瓶子了。', 'Không, uống vào mất ngủ. Trước cửa đã có bảy cái chai không rồi.', 'idle']]],
      重要: ['您有没有很重要的东西？', 'Bà có món đồ nào quan trọng không ạ?', [['xmn', '有，一张老照片，在墙上。别的都是竹子。', 'Có, một tấm ảnh cũ, treo trên tường. Còn lại toàn là tre.', 'happy']]],
      几乎: ['每天都有人来看您吗？', 'Ngày nào cũng có người tới thăm bà chứ ạ?', [['xmn', '几乎没有。送竹子的人放下就走。', 'Hầu như không. Người giao tre đặt xuống là đi.', 'sad']]],
      健康: ['您的身体健康吗？', 'Sức khoẻ của bà có tốt không ạ?', [['xmn', '很健康，一天吃二十斤竹子。只有我的腿说它老了。', 'Rất tốt, mỗi ngày ăn mười cân tre. Chỉ có cái chân bảo là nó già rồi.', 'happy']]],
      满意: ['您对这个家满意吗？', 'Bà có hài lòng với căn nhà này không ạ?', [['xmn', '满意。八层离云近，就是离人远了一点儿。', 'Hài lòng. Tầng tám gần mây, chỉ là hơi xa người một chút.', 'idle']]],
      马上: ['您能马上回头看一看吗？', 'Bà quay đầu lại ngay được không ạ?', [['xmn', '马上？我回头要一分钟。等我看清楚，他已经走了。', 'Ngay á? Bà quay đầu mất một phút. Nhìn rõ được thì người ta đi rồi.', 'sad']]],
      一会儿: ['您一会儿要出去吗？', 'Lát nữa bà có ra ngoài không ạ?', [['xmn', '一会儿去散步。他一定也去。', 'Lát nữa bà đi dạo. Chắc chắn người đó cũng đi.', 'worry']]],
      洗手间: ['您去过一层的洗手间吗？', 'Bà có vào nhà vệ sinh tầng một không ạ?', [['xmn', '散步回来常常去洗手。最近那儿的水不是白的，就是黑的。', 'Đi dạo về bà hay vào rửa tay. Dạo này nước ở đó không trắng thì đen.', 'worry']]],
      变化: ['这个星期您有什么变化吗？', 'Tuần này bà có gì thay đổi không ạ?', [['xmn', '我出门以前会照镜子了。有人看着，应该好看一点儿。', 'Trước khi ra cửa bà biết soi gương rồi. Có người nhìn thì phải đẹp một chút.', 'happy']]],
      见面: ['您想跟他见面吗？', 'Bà có muốn gặp người đó không ạ?', [['xmn', '想。我要问他：你为什么不进来坐？', 'Muốn chứ. Bà sẽ hỏi: sao cháu không vào nhà ngồi?', 'idle']]]
    },
    look: {
      guan: { art: 'klping', t: [['', '门口放着一个空可乐瓶。下面有一张纸：“第七天。还是没有变化。”', 'Trước cửa có một chai cô-ca rỗng. Bên dưới là mảnh giấy: “Ngày thứ bảy. Vẫn chưa có gì thay đổi.”'], ['xin', '他喝可乐，是在等什么？', 'Uống cô-ca là để chờ cái gì nhỉ?', 'worry']] },
      zhao: { art: 'laozhaopian', t: [['', '一张老照片。小时候的奶奶站得很直，脸上用笔画着老虎的花纹。', 'Một tấm ảnh cũ. Bà hồi nhỏ đứng rất thẳng, trên mặt vẽ vằn hổ bằng bút.'], ['xin', '奶奶以前是老虎？！', 'Ngày xưa bà là hổ á?!', 'shock'], ['ni', '……是画的。', '…Là vẽ thôi.']] }
    }
  },
  dian: {
    hi: [['lan', '欢——迎——。去——几——层？', 'Mời… vào… Lên… tầng… mấy?', 'idle'], ['xin', '他说完的时候，电梯已经到了！', 'Chú ấy nói xong thì thang máy tới nơi rồi!', 'shock'], ['lan', '马上，马上。', 'Ngay đây, ngay đây.', 'idle'], ['lan', '别急，慢一点儿对健康好。坐我的电梯，大家都很满意。', 'Đừng vội, chậm một chút tốt cho sức khoẻ. Đi thang máy của chú ai cũng hài lòng.', 'happy']],
    again: ['lan', '马上……马上……', 'Ngay… đây… ngay… đây…', 'idle'],
    ask: {
      熊猫: ['您认识熊猫奶奶吗？', 'Chú có biết bà Gấu Trúc không?', [['lan', '认识三十年了。我们说过……五句话。', 'Biết ba mươi năm rồi. Hai người nói với nhau được… năm câu.', 'happy']]],
      老: ['这个电梯很老了吧？', 'Thang máy này cũ lắm rồi nhỉ?', [['lan', '比我小，比你老。它累了会叫，我累了不叫，我睡觉。', 'Trẻ hơn chú, già hơn cháu. Nó mệt thì kêu, chú mệt thì không kêu, chú ngủ.', 'idle']]],
      安静: ['电梯里一直这么安静吗？', 'Trong thang máy lúc nào cũng yên tĩnh thế này ạ?', [['lan', '最近没那么安静。我的椅子下面有人喝可乐，咕嘟咕嘟。', 'Dạo này không yên tĩnh như thế nữa. Dưới ghế chú có người uống cô-ca, ực ực ực.', 'worry'], ['xin', '您没看看是谁？', 'Chú không xem là ai à?', 'shock'], ['lan', '我正在低头。', 'Chú đang cúi xuống đây.', 'idle']]],
      害怕: ['电梯自己停，您不害怕吗？', 'Thang máy tự dừng, chú không sợ à?', [['lan', '害怕要很快，我来不及。', 'Sợ thì phải nhanh, chú không kịp.', 'idle']]],
      又: ['今天它又在三层停了吗？', 'Hôm nay nó lại dừng ở tầng ba ạ?', [['lan', '又停了，十一次。门开了，没有人进来，也没有人出去。', 'Lại dừng, mười một lần. Cửa mở, không ai vào, cũng không ai ra.', 'worry']]],
      电梯: ['电梯是不是坏了？', 'Thang máy có bị hỏng không ạ?', [['lan', '没坏。有人按了三层。我听见他跳，跳了一次，又跳了一次。', 'Không hỏng. Có người bấm tầng ba. Chú nghe thấy tiếng nhảy, nhảy một lần, rồi lại nhảy lần nữa.', 'idle'], ['ni', '要跳起来才能按到？', 'Phải nhảy mới bấm tới ạ?']]],
      层: ['他为什么不按八层？', 'Sao người đó không bấm tầng tám?', [['lan', '八层的按钮很高。三层的……矮。', 'Nút tầng tám cao lắm. Nút tầng ba… thấp.', 'idle']]],
      可乐: ['您喝可乐吗？', 'Chú có uống cô-ca không?', [['lan', '喝过一次。等我打开，已经没有气了。', 'Uống một lần rồi. Lúc chú mở được nắp thì hết ga.', 'sad']]],
      重要: ['开电梯最重要的是什么？', 'Lái thang máy thì điều gì quan trọng nhất?', [['lan', '不要急。八层的人会到八层，三层的人会到三层。', 'Đừng vội. Người tầng tám sẽ lên tầng tám, người tầng ba sẽ lên tầng ba.', 'happy']]],
      几乎: ['您每天都在这儿吗？', 'Ngày nào chú cũng ở đây ạ?', [['lan', '几乎每天。去年我请了一天假，走到门口，天黑了，我就回来了。', 'Gần như ngày nào cũng vậy. Năm ngoái chú xin nghỉ một ngày, đi tới cửa thì trời tối, chú quay lại luôn.', 'idle']]],
      健康: ['坐这么久，对身体健康吗？', 'Ngồi lâu thế có tốt cho sức khoẻ không ạ?', [['lan', '医生说我要多动。我动了，他没看见。', 'Bác sĩ bảo chú phải vận động nhiều hơn. Chú vận động rồi mà ông ấy không thấy.', 'sad']]],
      满意: ['大家对您满意吗？', 'Mọi người có hài lòng với chú không?', [['lan', '很满意。坐我的电梯，没有一个人迟到，因为他们都走楼梯。', 'Rất hài lòng. Đi thang máy của chú chưa ai bị muộn, vì họ toàn đi thang bộ.', 'happy']]],
      马上: ['您能马上带我们去三层吗？', 'Chú đưa bọn cháu lên tầng ba ngay được không?', [['lan', '马上。', 'Ngay đây.', 'happy'], ['', '五分钟以后。', 'Năm phút sau.'], ['lan', '……我说的是“马上”，没说是哪个马上。', '…Chú nói “ngay”, chứ có nói ngay lúc nào đâu.', 'idle']]],
      一会儿: ['我们能在这儿等一会儿吗？', 'Bọn cháu chờ ở đây một lát được không?', [['lan', '当然。我的一会儿是两个小时。', 'Tất nhiên. Một lát của chú là hai tiếng.', 'happy']]],
      洗手间: ['那个人出了电梯去哪儿？', 'Người đó ra khỏi thang máy thì đi đâu ạ?', [['lan', '先去一层的洗手间。进去的时候是红的，出来的时候是黑的。', 'Vào nhà vệ sinh tầng một trước. Lúc vào màu đỏ, lúc ra màu đen.', 'worry'], ['xin', '颜色会变？！', 'Đổi màu được á?!', 'shock']]],
      变化: ['这个楼最近有什么变化？', 'Dạo này toà nhà có gì thay đổi không ạ?', [['lan', '三层搬来了一家，门口有很多小鞋。还有，奶奶会笑了。', 'Tầng ba có nhà mới dọn tới, trước cửa nhiều giày nhỏ. Với lại bà Gấu Trúc biết cười rồi.', 'idle']]],
      见面: ['您跟那个人见过面吗？', 'Chú gặp người đó bao giờ chưa?', [['lan', '我看见过他的尾巴。很大，红的，一圈一圈。', 'Chú thấy cái đuôi rồi. To, màu đỏ, có từng khoanh từng khoanh.', 'idle']]]
    },
    look: {
      anniu: { art: 'anniu', t: [['', '电梯的按钮：四层到八层都很新，三层的几乎看不见字了。上面有一个黑黑的小手印。', 'Các nút thang máy: tầng bốn tới tầng tám còn rất mới, nút tầng ba gần như mòn hết chữ. Trên đó có một dấu tay nhỏ đen sì.'], ['ni', '他跳起来，最高只能按到三层。', 'Người này nhảy lên thì cao nhất cũng chỉ bấm tới tầng ba.']] },
      jing: { art: 'heiquan', t: [['', '镜子上很低的地方，有人画了两个黑圈。', 'Ở chỗ rất thấp trên gương, có người vẽ hai cái vòng đen.'], ['xin', '我站在这儿看……我的眼睛变黑了！我像熊猫！', 'Tớ đứng đây nhìn… mắt tớ đen thui rồi! Tớ giống gấu trúc!', 'shock']] }
    }
  },
  xi: {
    hi: [['', '门后面有一条红色的大尾巴。', 'Sau cánh cửa có một cái đuôi to màu đỏ.'], ['hoh', '没有人！洗手间里没有人！', 'Không có ai! Trong nhà vệ sinh không có ai!', 'shock'], ['xin', '那是谁在说话？', 'Thế ai đang nói vậy?', 'idle'], ['hoh', '……是水。', '…Là nước.', 'worry']],
    again: ['hoh', '别看我，还没干呢。', 'Đừng nhìn em, chưa khô đâu.', 'worry'],
    ask: {
      熊猫: ['你认识熊猫奶奶吗？', 'Em có biết bà Gấu Trúc không?', [['hoh', '认识！她是大熊猫！我……我是小熊猫。', 'Biết ạ! Bà là gấu trúc lớn! Em… em là gấu trúc nhỏ.', 'happy'], ['ni', '奶奶说，楼里只有她一只熊猫。', 'Bà bảo trong toà nhà chỉ có mình bà là gấu trúc mà.'], ['hoh', '因为我还没长大。', 'Tại em chưa lớn thôi.', 'sad']]],
      老: ['你觉得奶奶老吗？', 'Em thấy bà có già không?', [['hoh', '不老！她坐着的时候最厉害，可以坐一个下午！', 'Không già! Bà giỏi nhất là lúc ngồi, ngồi được cả buổi chiều!', 'happy']]],
      安静: ['你能安静地坐一会儿吗？', 'Em ngồi yên một lát được không?', [['hoh', '我在练习。昨天坐了四分钟，尾巴自己动了。', 'Em đang tập. Hôm qua ngồi được bốn phút thì cái đuôi tự động đậy.', 'worry']]],
      害怕: ['你害怕什么？', 'Em sợ gì?', [['hoh', '我怕我长不大，一直是红的。', 'Em sợ em không lớn được, cứ đỏ mãi thế này.', 'sad']]],
      又: ['你怎么又洗手？', 'Sao em lại rửa tay nữa?', [['hoh', '不是洗手，是……洗颜色。又没成功。', 'Không phải rửa tay, là… rửa màu. Lại không được rồi.', 'sad']]],
      电梯: ['你常常坐电梯吗？', 'Em hay đi thang máy không?', [['hoh', '坐！我躲在大叔的椅子下面。他低头要很久。', 'Có ạ! Em trốn dưới ghế của chú. Chú cúi xuống lâu lắm.', 'happy'], ['hoh', '……啊，我不应该说。', '…Á, em không nên nói.', 'shock']]],
      层: ['你要去几层？', 'Em muốn lên tầng mấy?', [['hoh', '八层。可是我只能按到三层，后面五层要自己走。', 'Tầng tám ạ. Nhưng em chỉ bấm tới tầng ba, năm tầng sau phải tự đi.', 'idle']]],
      可乐: ['你为什么喝这么多可乐？', 'Sao em uống nhiều cô-ca thế?', [['hoh', '可乐是黑的，牛奶是白的。早上喝可乐，晚上喝牛奶。', 'Cô-ca màu đen, sữa màu trắng. Sáng uống cô-ca, tối uống sữa.', 'idle'], ['xin', '……然后呢？', '…Rồi sao nữa?', 'worry'], ['hoh', '然后我肚子疼。', 'Rồi em đau bụng.', 'sad']]],
      重要: ['这件事对你很重要吗？', 'Chuyện này quan trọng với em lắm à?', [['hoh', '最重要！新学校的人问我：“你是什么熊猫？”我没说出来。', 'Quan trọng nhất! Bạn ở trường mới hỏi em: “Cậu là gấu trúc kiểu gì?” Em không trả lời được.', 'sad']]],
      几乎: ['你快成功了吗？', 'Em sắp thành công chưa?', [['hoh', '几乎！左边的耳朵黑了一天，下雨了。', 'Gần được rồi! Tai trái đen được một ngày thì trời mưa.', 'worry']]],
      健康: ['这么多颜色，对身体健康吗？', 'Bôi nhiều màu thế có hại sức khoẻ không?', [['hoh', '妈妈说不健康，给我洗了三次，连床也洗了。', 'Mẹ bảo không tốt, tắm cho em ba lần, giặt luôn cả cái giường.', 'worry']]],
      满意: ['你对自己不满意吗？', 'Em không hài lòng với mình à?', [['hoh', '你看看奶奶，黑是黑，白是白。你再看看我，像一个胡萝卜。', 'Anh chị nhìn bà mà xem, đen ra đen, trắng ra trắng. Rồi nhìn em đi, như củ cà rốt.', 'sad']]],
      马上: ['你想马上长大吗？', 'Em muốn lớn ngay à?', [['hoh', '今天晚上就可以！', 'Tối nay luôn cũng được!', 'happy']]],
      一会儿: ['你一会儿去哪儿？', 'Lát nữa em đi đâu?', [['hoh', '她去哪儿，我就……我哪儿也不去。', 'Bà đi đâu, em… em không đi đâu hết.', 'worry']]],
      洗手间: ['你在洗手间多久了？', 'Em ở trong nhà vệ sinh bao lâu rồi?', [['hoh', '从午饭到现在。黑色要等它干，白色会打喷嚏。', 'Từ bữa trưa tới giờ. Màu đen thì phải chờ khô, màu trắng thì làm hắt hơi.', 'worry']]],
      变化: ['你在等什么变化？', 'Em chờ thay đổi gì vậy?', [['hoh', '等我的毛变成黑白的。书上说，小熊猫会长大。', 'Chờ lông em thành đen trắng. Sách bảo gấu trúc nhỏ rồi sẽ lớn mà.', 'idle']]],
      见面: ['你为什么不跟奶奶见面？', 'Sao em không gặp bà?', [['hoh', '等我变好看了，才能见面。现在这样，她会笑我。', 'Chờ em đẹp lên đã rồi mới gặp. Thế này bà sẽ cười em mất.', 'sad']]]
    },
    look: {
      chi: { art: 'shuichi', t: [['', '水池里一半黑，一半白。旁边放着一瓶墨水和一袋面粉。', 'Trong bồn rửa nửa đen, nửa trắng. Bên cạnh là lọ mực và túi bột mì.'], ['xin', '面粉！他在做面吗？', 'Bột mì! Người này đang làm mì à?', 'happy'], ['ni', '做面不用墨水。', 'Làm mì thì không cần mực.']] },
      xian: { art: 'gaoxian', t: [['', '墙上有很多条线，每条线旁边都有日子。最上面写着“熊猫”，最下面写着“我”。', 'Trên tường có nhiều vạch, cạnh mỗi vạch ghi ngày. Trên cùng viết “gấu trúc”, dưới cùng viết “em”.'], ['xin', '中间还差很多很多。', 'Ở giữa còn thiếu nhiều, nhiều lắm.', 'sad']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？你去哪儿我就去哪儿！', 'Cậu muốn đi đâu? Cậu đi đâu tớ đi đấy!', 'happy'], ask: {}, look: {} },
  dunno: { xmn: [['我老了，这个记不清楚。', 'Bà già rồi, cái này không nhớ rõ.'], ['这个我不知道。你们要吃竹子吗？', 'Cái này bà không biết. Các cháu ăn tre không?']], lan: [['我……想……一想。明天告诉你。', 'Để… chú… nghĩ. Mai nói cho cháu.'], ['不知道。我知道得很慢。', 'Không biết. Chú biết chậm lắm.']], hoh: [['不知道！我不在这儿！', 'Em không biết! Em không có ở đây!'], ['我什么都没喝！', 'Em có uống gì đâu!']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['xmn电梯', ['xin', '问问奶奶，坐电梯的时候怎么样。', 'Hỏi bà xem lúc đi thang máy thì thế nào.', 'idle']],
    ['jiaguan', ['xin', '奶奶的门口有一个瓶子，我们看看。', 'Trước cửa nhà bà có cái chai, mình xem thử.', 'idle']],
    ['diananniu', ['xin', '去看看电梯的按钮！', 'Đi xem mấy cái nút thang máy đi!', 'idle']],
    ['dianjing', ['xin', '电梯里的镜子上好像有东西。', 'Hình như trên gương thang máy có gì đó.', 'idle']],
    ['xichi', ['xin', '洗手间的水池很奇怪，你看看。', 'Bồn rửa trong nhà vệ sinh lạ lắm, cậu xem đi.', 'idle']]
  ],
  goTo: ['xin', '去洗手间！……不是我要去，是案子！', 'Tới nhà vệ sinh! …Không phải tớ muốn đi đâu, vì vụ án đấy!', 'worry'],
  think: {
    start: [['xin', '黑的可乐，白的牛奶，黑圈，面粉……他想做什么？', 'Cô-ca đen, sữa trắng, vòng đen, bột mì… người này muốn làm gì?', 'worry'], ['ni', '他个子很小，尾巴是红的。', 'Người này rất nhỏ, đuôi màu đỏ.']],
    a: ['他只能按到三{层}，后面自己走。', 'Người đó chỉ bấm được tới tầng ba, phần còn lại tự đi.'],
    pick: { q: '他在哪儿留下了黑手印？又在哪儿洗颜色？', vi: 'Dấu tay đen để lại ở đâu? Còn rửa màu ở đâu?', ok: ['电梯', '洗手间'] },
    b: [['他不想让奶奶{害怕}，他想跟奶奶一样。', 'Người đó không định làm bà sợ, mà muốn giống bà.'], ['他每天都在等自己的{变化}。', 'Ngày nào người đó cũng chờ mình thay đổi.']],
    end: [['xin', '他想变成……熊猫！', 'Người đó muốn biến thành… gấu trúc!', 'shock']]
  },
  truth: [
    ['ni', '红红，跟着奶奶的人是你，对吗？', 'Hồng Hồng, người đi theo bà là em, đúng không?'],
    ['hoh', '……我不是坏人。我想看看，熊猫每天都做什么。', '…Em không phải người xấu. Em muốn xem gấu trúc mỗi ngày làm gì.', 'sad', 'heibai'],
    ['hoh', '她坐，我就坐。她吃什么，我就吃什么。这样，我就能长成大熊猫了。', 'Bà ngồi thì em ngồi. Bà ăn gì em ăn nấy. Như thế em sẽ lớn thành gấu trúc lớn.', 'worry'],
    ['', '门外有很慢很慢的脚步声。', 'Ngoài cửa có tiếng bước chân rất chậm, rất chậm.'],
    ['xmn', '我回头了。用了一分钟，这次你没走。', 'Bà quay đầu lại rồi đây. Mất một phút, lần này cháu chưa đi.', 'happy'],
    ['hoh', '奶奶！我什么时候能变成黑白的？', 'Bà ơi! Bao giờ cháu mới thành đen trắng ạ?', 'sad'],
    ['xmn', '孩子，你不会变的。你不是“小的熊猫”，你就是“小熊猫”。这是你们自己的名字。', 'Cháu à, cháu không biến được đâu. Cháu không phải “gấu trúc còn nhỏ”, cháu là “小熊猫”, gấu trúc đỏ. Đó là tên riêng của nhà cháu.', 'idle'],
    ['hoh', '那……我不是熊猫了？', 'Vậy… cháu không phải gấu trúc ạ?', 'sad'],
    ['xmn', '很久以前，外国人先认识你们，叫你们“熊猫”。几十年以后，才认识我们。', 'Ngày xưa, người nước ngoài biết nhà cháu trước, gọi nhà cháu là “gấu trúc”. Mấy chục năm sau mới biết nhà bà.', 'idle'],
    ['xmn', '他们看我们也吃竹子，就说：“这个也叫熊猫吧。”', 'Họ thấy nhà bà cũng ăn tre, bèn bảo: “Con này cũng gọi là gấu trúc đi.”', 'happy'],
    ['hoh', '所以……是你们跟着我们？！', 'Vậy là… nhà bà đi theo nhà cháu?!', 'shock'],
    ['xmn', '对啊。你去哪儿，我就去哪儿。', 'Phải đấy. Cháu đi đâu, bà đi đấy.', 'happy']
  ],
  q2: { q: '红红为什么跟着熊猫奶奶？', vi: 'Vì sao Hồng Hồng đi theo bà Gấu Trúc?', a: ['他以为自己会长成大熊猫。', '他想拿奶奶的老照片。', '他找不到自己的家。'] },
  write: [['xmn', '帮我写几个字，放在三层门口吧。我走得慢，信先去。', 'Viết giúp bà mấy chữ, đặt trước cửa tầng ba nhé. Bà đi chậm, để thư đi trước.', 'happy']],
  reply: { who: 'xmn', to: '亲爱的红红：', from: '八层的奶奶', s: [['我是八{层}的奶奶，一只老熊猫。', 'Bà là bà ở tầng tám, một con gấu trúc già.'], ['以后别躲了，我们天天{见面}吧。', 'Sau này đừng trốn nữa, mình gặp nhau mỗi ngày nhé.'], ['少喝{可乐}，对身体不好。', 'Uống ít cô-ca thôi, không tốt cho sức khoẻ.'], ['你{一会儿}就上来，门开着。', 'Lát nữa cháu lên nhé, cửa để mở.'], ['我对你的红尾巴很{满意}。', 'Bà rất hài lòng với cái đuôi đỏ của cháu.']] },
  night: [['xin', '我小时候以为，信差长大了会变成飞机。', 'Hồi nhỏ tớ cứ tưởng người đưa thư lớn lên sẽ biến thành máy bay.', 'idle'], ['ni', '现在呢？', 'Còn bây giờ?'], ['xin', '飞机不能吃面。我这样就很好。', 'Máy bay không ăn mì được. Tớ thế này là tốt rồi.', 'happy']],
  recall: { hi: [['xin', '奶奶请我们去八层！电梯太慢，我们走楼梯！', 'Bà mời mình lên tầng tám! Thang máy chậm lắm, mình đi thang bộ!', 'happy'], ['ni', '你不是会飞吗？', 'Cậu biết bay mà?'], ['xin', '……我忘了。', '…Tớ quên mất.', 'shock']], s: [['奶奶是一只老{熊猫}。', 'Bà là một con gấu trúc già.'], ['这个楼晚上很{安静}。', 'Toà nhà này buổi tối rất yên tĩnh.'], ['懒大叔说：“我{马上}就到。”', 'Chú Lười nói: “Chú tới ngay.”'], ['三层的按钮{几乎}看不见字了。', 'Nút tầng ba gần như mòn hết chữ.']], end: [['xin', '八层！到了！我的腿……', 'Tầng tám! Tới rồi! Chân tớ…', 'worry']] },
  party: { bg: 'xmjia2', min: 400, low: 1, cast: [['xmn', 0, 38], ['lan', 1], ['hoh', -1]], s: [
    ['hoh', '奶奶，今天我坐了六分钟！尾巴没动！', 'Bà ơi, hôm nay cháu ngồi được sáu phút! Đuôi không động đậy!', 'happy'],
    ['xmn', '让它动吧。我没有尾巴可以动，我看你的。', 'Cứ để nó động đậy. Bà làm gì có đuôi mà động, bà xem đuôi cháu.', 'happy'],
    ['lan', '生——日——快——乐——', 'Chúc… mừng… sinh… nhật…', 'happy'],
    ['xin', '今天谁过生日？', 'Hôm nay sinh nhật ai ạ?', 'idle'],
    ['xmn', '我的，上个月。他是上个月开始说的。', 'Của bà, tháng trước. Chú ấy bắt đầu nói từ tháng trước.', 'idle'],
    ['hoh', '奶奶，新学校的人又问我了：“你是什么熊猫？”', 'Bà ơi, bạn ở trường mới lại hỏi cháu: “Cậu là gấu trúc kiểu gì?”', 'idle'],
    ['xmn', '你怎么说的？', 'Cháu nói sao?', 'worry'],
    ['hoh', '我说：“第一只。”', 'Cháu bảo: “Con đầu tiên.”', 'happy'],
    ['', '奶奶笑了很久。楼下的人都听见了。', 'Bà cười rất lâu. Người ở tầng dưới đều nghe thấy.'],
    ['lan', '……好笑。', '…Buồn cười thật.', 'happy']
  ] },
  mails: [
    { who: 'xmn', d: 1, s: [['红红今天{又}来了，这次他走在前面。', 'Hôm nay Hồng Hồng lại tới, lần này cậu bé đi đằng trước.'], ['我们坐了{一会儿}，什么都没说，很好。', 'Hai bà cháu ngồi một lát, chẳng nói gì, rất vui.'], ['楼里不{安静}了，我睡得更好了。', 'Toà nhà không còn yên tĩnh nữa, bà lại ngủ ngon hơn.'], ['我不{害怕}后面的声音了，没有声音我才回头。', 'Bà không sợ tiếng động phía sau nữa, không có tiếng thì bà mới quay lại nhìn.']] },
    { who: 'hoh', d: 3, s: [['懒大叔给我做了一个小椅子，站上去能按到八{层}！', 'Chú Lười làm cho em cái ghế nhỏ, đứng lên là bấm được tầng tám!'], ['他说“{马上}做好”，他真的做好了。', 'Chú bảo “làm xong ngay”, mà chú làm xong thật.'], ['我不喝{可乐}了，肚子不疼了。', 'Em không uống cô-ca nữa, hết đau bụng rồi.'], ['我对我的尾巴很{满意}，冬天可以盖。', 'Em rất hài lòng với cái đuôi, mùa đông đắp được.']] },
    { who: 'lan', d: 7, s: [['这封信我写了{几乎}一个月。', 'Lá thư này chú viết gần một tháng.'], ['写第一个字的时候，你们还没来，我{老}了一点儿。', 'Lúc viết chữ đầu tiên thì các cháu chưa tới, chú già đi một chút.'], ['想告诉你们一件{重要}的事：椅子下面那个人，我找到了。', 'Chú muốn báo một chuyện quan trọng: người ở dưới ghế, chú tìm ra rồi.'], ['是一只小{熊猫}。', 'Là một con gấu trúc đỏ.']] }
  ]
};
