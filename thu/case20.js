'use strict';
/* ===== Vụ 20: Người mỗi ngày một lùn đi ===== cách viết xem case1.js.
   Theo HSK Standard Course 3, bài 10: đủ 15 từ mới, tất cả đều là thẻ của vụ này. 10 từ khai báo dưới đây; 矮, 数学, 自行车, 旧, 附近 đã khai báo ở các vụ trước.
   Ngữ pháp của bài lồng trong lời thoại: A 比 B + tính từ + 一点儿 / 一些 / 得多 / 多了 / số lượng; số ước chừng 一两, 七八.
   Mấu chốt suy luận: vạch cao tụt dần nhưng hai lỗ trên trần vẫn còn (người đó vốn rất cao); vạch thấp không hề đổi. Bài toán của Tiểu Kha: 200 : 30 = 6,67, vậy là ngày thứ bảy. */
Object.assign(WORD, {
  个子: { py: 'gè zi', vi: 'vóc người, chiều cao', art: 'gezi' }, 历史: { py: 'lì shǐ', vi: 'lịch sử', art: 'lishi' }, 体育: { py: 'tǐ yù', vi: 'thể dục, thể thao', art: 'tiyu' }, 方便: { py: 'fāng biàn', vi: 'tiện, thuận tiện', art: 'fangbian' }, 骑: { py: 'qí', vi: 'cưỡi, đi (xe đạp, ngựa)', art: 'qizhe' },
  换: { py: 'huàn', vi: 'đổi, thay', art: 'huande' }, 地方: { py: 'dì fang', vi: 'nơi, chỗ', art: 'difang' }, 中介: { py: 'zhōng jiè', vi: 'người môi giới', art: 'zhongjie' }, 主要: { py: 'zhǔ yào', vi: 'chủ yếu, chính', art: 'zhuyao' }, 环境: { py: 'huán jìng', vi: 'môi trường, cảnh quan', art: 'huanjing' }
});
Object.assign(NAME, { hux: ['胡小姐', 'Cô Hồ'], lin: ['林师傅', 'Bác Lâm'], kej: ['小柯', 'Tiểu Kha'] });

CASES[20] = {
  title: '数学比历史难多了', vi: 'Người mỗi ngày một lùn đi (Bài 10)', day: 145, wd: 2, min: 250,
  words: ['中介', '旧', '环境', '地方', '矮', '个子', '附近', '方便', '主要', '自行车', '骑', '换', '历史', '数学', '体育'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], fang: ['老房子', 'Ngôi nhà cũ', 'hux', 'laofang'], pu: ['修车店', 'Tiệm sửa xe', 'lin', 'xiuche'], chang: ['操场', 'Sân trường', 'kej', 'caochang'] },
  first: 'fang', unlock: 'hux附近', unlockVi: 'Mở thêm hai nơi: tiệm sửa xe và sân trường', culprit: 'pu', need: { f: ['hux附近', 'fangmen', 'fangdi', 'puben', 'changsuan'], w: ['个子', '自行车'] },
  intro: [
    ['xin', '有一个人，一天比一天矮！', 'Có một người, mỗi ngày một lùn đi!', 'shock'],
    ['ni', '他生病了吗？', 'Người đó bị ốm à?'],
    ['xin', '不知道。再过几天，我就比他高了！', 'Không biết. Vài hôm nữa là tớ cao hơn người đó rồi!', 'happy']
  ],
  letterFrom: 'hux',
  letter: [
    ['hux', '我是一个中介，帮别人卖房子。', 'Tôi là môi giới, giúp người ta bán nhà.'],
    ['hux', '山上有一个旧房子，环境很好，两个月没有人住了。', 'Trên núi có một ngôi nhà cũ, cảnh quan rất đẹp, hai tháng nay không ai ở.'],
    ['hux', '可是每天晚上都有人来这个地方，在门上画一条线，写“我”。', 'Nhưng tối nào cũng có người tới chỗ này, vạch một đường lên cửa, ghi chữ “tôi”.'],
    ['hux', '第一天，线跟门一样高。第二天，矮了三十厘米。第三天，又矮了三十厘米！', 'Ngày đầu, vạch cao bằng cửa. Ngày thứ hai thấp đi ba mươi phân. Ngày thứ ba lại thấp thêm ba mươi phân nữa!'],
    ['hux', '谁的个子会一天比一天矮？', 'Ai mà vóc người mỗi ngày một lùn đi?'],
    ['hux', '我问了附近的人，都说不知道。来了七八个客人，看见门都跑了。', 'Tôi hỏi người quanh đây, ai cũng bảo không biết. Bảy tám người khách tới, thấy cánh cửa là chạy hết.']
  ],
  q1: { q: '门上的线有什么奇怪的？', vi: 'Vạch trên cửa có gì lạ?', a: ['一天比一天矮。', '一天比一天多，也一天比一天高。', '每天的颜色都不一样。'] },
  go: [['xin', '我们快去！晚了，他就没有了！', 'Mình đi mau! Muộn là người đó biến mất luôn đấy!', 'worry']],

  fang: {
    hi: [['hux', '欢迎！这个房子不旧，它是比较有历史。', 'Chào mừng! Nhà này không cũ, chỉ là hơi có bề dày lịch sử.', 'happy'], ['xin', '门坏了。', 'Cửa hỏng rồi kìa.', 'idle'], ['hux', '这样更方便，不用带钥匙。', 'Thế càng tiện, khỏi cần mang chìa khoá.', 'happy'], ['hux', '现在主要的问题是那些线。我换过门，没有用。', 'Vấn đề chủ yếu bây giờ là mấy cái vạch. Tôi thay cửa rồi, không ăn thua.', 'worry']],
    again: ['hux', '想好了吗？今天买，门送给你们。', 'Nghĩ xong chưa? Mua hôm nay, tặng luôn cái cửa.', 'happy'],
    ask: {
      中介: ['您做中介多久了？', 'Cô làm môi giới bao lâu rồi ạ?', [['hux', '八年。我没说过“小”，我说“打扫很快”。', 'Tám năm. Tôi chưa từng nói “nhỏ”, tôi nói “dọn rất nhanh”.', 'happy']]],
      旧: ['这个房子很旧吗？', 'Nhà này cũ lắm ạ?', [['hux', '比我旧一点儿，比您的想法新得多。', 'Cũ hơn tôi một chút, mới hơn cậu nghĩ nhiều.', 'idle']]],
      环境: ['这儿的环境真好。', 'Cảnh quan ở đây đẹp thật.', [['hux', '对！有山，有树，晚上还能看见星星。', 'Đúng! Có núi, có cây, tối còn ngắm được sao.', 'happy'], ['xin', '因为房顶上有洞。', 'Vì mái nhà có lỗ.', 'idle']]],
      地方: ['那个人还去过别的地方吗？', 'Người đó có vào chỗ nào khác không ạ?', [['hux', '没有。他只到门旁边，别的地方一点儿也没动。', 'Không. Người đó chỉ tới cạnh cửa, chỗ khác không đụng gì cả.', 'worry']]],
      矮: ['他最后会矮到哪儿？', 'Cuối cùng người đó sẽ lùn tới đâu ạ?', [['hux', '昨天的线比桌子还矮。今天是第七天，我怕他从地上的洞里掉下去。', 'Vạch hôm qua còn thấp hơn cái bàn. Hôm nay là ngày thứ bảy, tôi sợ người đó rơi xuống khe sàn mất.', 'shock']]],
      个子: ['第一天他的个子有多高？', 'Ngày đầu người đó cao bao nhiêu ạ?', [['hux', '比我高一两米吧。天花板上还多了两个小洞。', 'Cao hơn tôi chừng một hai mét. Trên trần còn có thêm hai cái lỗ nhỏ.', 'worry'], ['ni', '两个洞，就在那条线上面？', 'Hai cái lỗ, ngay phía trên vạch ạ?'], ['hux', '对。我跟客人说，那是看星星用的。', 'Đúng. Tôi bảo khách đó là lỗ để ngắm sao.', 'happy']]],
      附近: ['附近住着什么人？', 'Gần đây có những ai ở ạ?', [['hux', '附近只有两个地方：山下的修车店，还有小学的操场。', 'Gần đây chỉ có hai chỗ: tiệm sửa xe dưới núi, và sân trường tiểu học.', 'idle'], ['hux', '以前住在这儿的孩子，就在那个小学上学。', 'Đứa bé trước ở nhà này học ngay trường đó.', 'idle']]],
      方便: ['住在这儿方便吗？', 'Ở đây có tiện không ạ?', [['hux', '非常方便！去地铁站只要十分钟。', 'Cực kỳ tiện! Ra ga tàu điện ngầm chỉ mười phút.', 'happy'], ['ni', '走路十分钟？', 'Đi bộ mười phút ạ?'], ['hux', '……滚下去十分钟。', '…Lăn xuống thì mười phút.', 'worry']]],
      主要: ['客人不买，主要是因为什么？', 'Khách không mua chủ yếu là vì sao ạ?', [['hux', '主要是因为门上的线。别的问题，我都说成好事了。', 'Chủ yếu là vì vạch trên cửa. Các vấn đề khác tôi đều nói thành điểm tốt hết rồi.', 'worry']]],
      自行车: ['您有自行车吗？', 'Cô có xe đạp không ạ?', [['hux', '没有。可是地上有自行车的印子，很小，像孩子的车。', 'Không. Nhưng dưới sàn có vệt bánh xe đạp, nhỏ lắm, như xe trẻ con.', 'idle']]],
      骑: ['有人骑车上山吗？', 'Có ai đạp xe lên núi không ạ?', [['hux', '这个山很高，年轻人骑一两百米就哭了。', 'Núi này cao lắm, thanh niên đạp một hai trăm mét là khóc rồi.', 'idle']]],
      换: ['您没想过换一个门吗？', 'Cô không nghĩ tới việc thay cửa ạ?', [['hux', '换过。第二天，新门上的线比旧门上的还清楚。', 'Thay rồi. Hôm sau vạch trên cửa mới còn rõ hơn cửa cũ.', 'sad']]],
      历史: ['这个房子有什么历史？', 'Ngôi nhà này có lịch sử gì ạ?', [['hux', '有一个小孩儿在这儿住了九年，两个月以前搬走了。', 'Có một đứa bé sống ở đây chín năm, hai tháng trước thì dọn đi.', 'idle'], ['hux', '搬走那天，他跟门说了“再见”，没跟我说。', 'Hôm dọn đi, nó chào tạm biệt cánh cửa, mà không chào tôi.', 'sad']]],
      数学: ['您的数学好吗？', 'Cô giỏi toán không ạ?', [['hux', '很好。一百块的东西，我能算成九十九块九。', 'Giỏi lắm. Món một trăm đồng, tôi tính ra được chín mươi chín đồng chín.', 'happy']]],
      体育: ['您喜欢体育吗？', 'Cô có thích thể thao không ạ?', [['hux', '我每天跟着客人跑，这算不算体育？', 'Ngày nào tôi cũng chạy theo khách, thế có tính là thể thao không?', 'sad']]]
    },
    look: {
      men: { art: 'menxian', t: [['', '门上有六条黑色的线，一条比一条矮。最下面还有一条蓝色的线，画了很多次，每次都一样高。', 'Trên cửa có sáu vạch đen, vạch sau thấp hơn vạch trước. Dưới cùng còn một vạch xanh, được tô lại nhiều lần, lần nào cũng cao như nhau.'], ['ni', '有两个人！', 'Có hai người!']] },
      di: { art: 'cheyin', t: [['', '地上有很小的自行车印子，两边是很大的脚印。有人骑进来过。', 'Dưới sàn có vệt bánh xe đạp rất nhỏ, hai bên là dấu chân rất to. Có người đã đạp xe vào đây.'], ['xin', '车比我小，脚比我大！这是什么人？', 'Xe thì nhỏ hơn tớ, chân thì to hơn tớ! Người kiểu gì thế này?', 'shock']] }
    }
  },
  pu: {
    hi: [['lin', '小心，别碰到我的腿。', 'Cẩn thận, đừng đụng vào chân tôi.', 'idle'], ['xin', '您的头在哪儿？', 'Đầu bác ở đâu ạ?', 'shock'], ['lin', '在房顶上面。店比我矮两米，我在这儿干了二十年。', 'Ở trên nóc nhà. Tiệm thấp hơn tôi hai mét, tôi làm ở đây hai mươi năm rồi.', 'happy']],
    again: ['lin', '你们说，我听得见。上面只是风大一点儿。', 'Cứ nói đi, tôi nghe được. Trên này chỉ hơi nhiều gió thôi.', 'idle'],
    ask: {
      中介: ['您认识山上的中介吗？', 'Bác có quen cô môi giới trên núi không ạ?', [['lin', '认识。她说我的店“很安静，天花板很亲切”。', 'Có. Cô ấy bảo tiệm tôi “yên tĩnh, trần nhà rất gần gũi”.', 'idle']]],
      旧: ['这儿的车都很旧啊。', 'Xe ở đây cũ cả nhỉ.', [['lin', '旧车比新车好修一些。新车坏了，它自己都不知道哪儿坏了。', 'Xe cũ dễ sửa hơn xe mới một chút. Xe mới mà hỏng thì chính nó cũng chẳng biết hỏng ở đâu.', 'happy']]],
      环境: ['您觉得山上的环境怎么样？', 'Bác thấy cảnh quan trên núi thế nào ạ?', [['lin', '很好。我站在那儿，比山还高一点儿。', 'Đẹp lắm. Tôi đứng đó còn cao hơn núi một chút.', 'idle']]],
      地方: ['您昨天晚上在什么地方？', 'Tối qua bác ở đâu ạ?', [['lin', '在……地上。', 'Ở… dưới đất.', 'worry'], ['xin', '谁都在地上啊。', 'Ai mà chẳng ở dưới đất.', 'idle'], ['lin', '我比别人更在地上。', 'Tôi ở dưới đất hơn người khác.', 'worry']]],
      矮: ['您想变矮吗？', 'Bác có muốn lùn đi không ạ?', [['lin', '……最近在练习。', '…Dạo này tôi đang tập.', 'worry']]],
      个子: ['您的个子真高！', 'Bác cao thật đấy!', [['lin', '高有什么用？我弯一次腰要三分钟。', 'Cao thì được gì? Tôi cúi lưng một lần mất ba phút.', 'sad']]],
      附近: ['附近的孩子常来您的店吗？', 'Trẻ con gần đây hay tới tiệm bác không ạ?', [['lin', '有一个常来。他搬家以后，只来过一次，说他以后都长不高了。', 'Có một đứa hay tới. Từ khi dọn nhà nó chỉ tới một lần, bảo sau này nó chẳng cao lên được nữa.', 'sad']]],
      方便: ['您这么高，生活方便吗？', 'Bác cao thế này, sinh hoạt có tiện không ạ?', [['lin', '买衣服不方便，换灯很方便。', 'Mua quần áo thì bất tiện, thay bóng đèn thì rất tiện.', 'happy']]],
      主要: ['您主要修什么车？', 'Bác chủ yếu sửa xe gì ạ?', [['lin', '主要修孩子的自行车。大人的车坏了就买新的，孩子的车坏了会哭。', 'Chủ yếu sửa xe đạp trẻ con. Xe người lớn hỏng thì mua mới, xe trẻ con hỏng thì chúng khóc.', 'idle']]],
      自行车: ['这辆小自行车卖吗？', 'Chiếc xe đạp nhỏ này có bán không ạ?', [['lin', '不卖。我答应给一个孩子了。我说：“等你比我高了，它就是你的。”', 'Không bán. Tôi hứa cho một đứa bé rồi. Tôi bảo: “Khi nào cháu cao hơn bác, nó là của cháu.”', 'idle'], ['lin', '我是开玩笑的。他没笑。', 'Tôi nói đùa thôi. Nó không cười.', 'sad']]],
      骑: ['您自己骑车吗？', 'Bác có tự đạp xe không ạ?', [['lin', '骑。我只有这辆小的。我一骑，车就看不见了。', 'Có. Tôi chỉ có chiếc nhỏ này. Tôi ngồi lên là không thấy xe đâu nữa.', 'happy']]],
      换: ['这辆车换过什么？', 'Chiếc xe này đã thay những gì ạ?', [['lin', '换了两个轮子、一个铃，还有七八种颜色。他每年喜欢的颜色都不一样。', 'Thay hai bánh, một cái chuông, với bảy tám màu sơn. Mỗi năm nó lại thích một màu khác.', 'idle']]],
      历史: ['这辆车有历史吗？', 'Chiếc xe này có lịch sử gì không ạ?', [['lin', '我三岁骑过它。四岁就不行了，腿比车长一米。', 'Hồi ba tuổi tôi từng đạp nó. Bốn tuổi là chịu, chân dài hơn xe một mét.', 'happy']]],
      数学: ['您会算数学题吗？', 'Bác có biết giải toán không ạ?', [['lin', '会一点儿。我算过：他要长到一百二十岁，才比我高。', 'Biết chút chút. Tôi tính rồi: nó phải lớn tới năm một trăm hai mươi tuổi mới cao hơn tôi.', 'sad']]],
      体育: ['您喜欢什么体育运动？', 'Bác thích môn thể thao nào ạ?', [['lin', '篮球。别人投球，我放球。', 'Bóng rổ. Người ta ném bóng, tôi thì đặt bóng vào.', 'happy']]]
    },
    look: {
      ben: { art: 'xiubenzi', t: [['', '桌子上的本子：“第一天，没戴帽子。第二天，没穿鞋。第三天，弯腿。第四天，坐着。第五天，坐着，低头。第六天，坐着，头放在腿上。第七天，？”', 'Quyển sổ trên bàn: “Ngày 1, không đội mũ. Ngày 2, không đi giày. Ngày 3, gập chân. Ngày 4, ngồi. Ngày 5, ngồi, cúi đầu. Ngày 6, ngồi, gác đầu lên chân. Ngày 7, ?”'], ['xin', '这是……瘦身的办法？', 'Đây là… cách giảm cân à?', 'idle']] },
      che: { art: 'laoche', t: [['', '一辆很旧的小自行车，刚洗过。上面有一张纸：“不卖。等一个比我高的人。”', 'Một chiếc xe đạp nhỏ rất cũ, vừa được lau. Trên xe có mảnh giấy: “Không bán. Chờ một người cao hơn tôi.”'], ['ni', '比他高的人？附近没有吧。', 'Người cao hơn bác ấy? Quanh đây làm gì có.']] }
    }
  },
  chang: {
    hi: [['kej', '别说话，我在长个子。', 'Đừng nói gì, em đang cao lên.', 'idle'], ['xin', '长了吗？', 'Cao chưa?', 'idle'], ['kej', '没有。你一说话，又回去了。', 'Chưa. Cậu vừa nói là nó tụt lại rồi.', 'sad'], ['kej', '刚上完体育课，下面还有数学课。今天真长。', 'Vừa học xong thể dục, lát nữa còn giờ toán. Hôm nay dài thật.', 'sad']],
    again: ['kej', '问吧。反正今天长不高了。', 'Hỏi đi. Đằng nào hôm nay cũng không cao lên được.', 'idle'],
    ask: {
      中介: ['你见过那个中介吗？', 'Em gặp cô môi giới đó chưa?', [['kej', '见过。她跟客人说，我的房间“很适合个子不高的人”。', 'Gặp rồi. Cô ấy bảo khách là phòng em “rất hợp với người không cao”.', 'sad']]],
      旧: ['你喜欢新家还是旧家？', 'Em thích nhà mới hay nhà cũ?', [['kej', '新家大一点儿。可是新家的门上什么都没有。', 'Nhà mới rộng hơn một chút. Nhưng trên cửa nhà mới chẳng có gì cả.', 'sad']]],
      环境: ['新家的环境怎么样？', 'Cảnh quan nhà mới thế nào?', [['kej', '楼下有超市，很好。可是看不见修车店的房顶，也看不见房顶上面的头。', 'Dưới nhà có siêu thị, tốt ạ. Nhưng không nhìn thấy nóc tiệm sửa xe, cũng không thấy cái đầu trên nóc.', 'idle']]],
      地方: ['放学以后你去什么地方？', 'Tan học em đi đâu?', [['kej', '回家。……先去一个地方，再回家。', 'Về nhà ạ. …Đi một chỗ trước, rồi về nhà.', 'worry']]],
      矮: ['你觉得自己矮吗？', 'Em có thấy mình lùn không?', [['kej', '不是觉得，是量过的。我比篮球高两个篮球。', 'Không phải thấy, mà là đo rồi. Em cao hơn quả bóng rổ đúng hai quả bóng rổ.', 'sad']]],
      个子: ['个子不高，也没关系吧？', 'Không cao thì cũng đâu có sao?', [['kej', '有关系。我跟人说好了的。', 'Có sao chứ. Em hẹn với người ta rồi.', 'idle']]],
      附近: ['你还去老房子附近吗？', 'Em còn tới gần nhà cũ không?', [['kej', '我每天下午去量一量。量完就走，晚上不去，晚上有人。', 'Chiều nào em cũng tới đo. Đo xong là về, tối không tới, tối có người.', 'idle'], ['ni', '你知道是谁？', 'Em biết là ai à?'], ['kej', '……我的历史很好，别的不知道。', '…Em giỏi lịch sử, còn lại em không biết.', 'worry']]],
      方便: ['你现在方便说几句吗？', 'Giờ em có tiện nói vài câu không?', [['kej', '方便。体育课，老师让我站在旁边数球。', 'Tiện ạ. Giờ thể dục, thầy bảo em đứng bên cạnh đếm bóng.', 'idle']]],
      主要: ['你主要担心什么？', 'Em lo nhất là chuyện gì?', [['kej', '主要担心他的腰。个子那么高，坐在地上很难站起来。', 'Lo nhất là cái lưng của bác ấy. Cao như thế mà ngồi bệt dưới đất thì khó đứng dậy lắm.', 'worry'], ['xin', '他？谁？', 'Bác ấy? Ai cơ?', 'shock'], ['kej', '……篮球。', '…Quả bóng rổ.', 'worry']]],
      自行车: ['你有自行车吗？', 'Em có xe đạp không?', [['kej', '还没有。要等我比一个人高。他是开玩笑的，我知道。', 'Chưa ạ. Phải đợi em cao hơn một người. Bác ấy nói đùa, em biết mà.', 'sad']]],
      骑: ['你会骑车吗？', 'Em biết đi xe đạp không?', [['kej', '会坐在上面，不会让它走。', 'Em biết ngồi lên, chưa biết làm cho nó đi.', 'idle']]],
      换: ['要是能换，你想换成谁？', 'Nếu đổi được, em muốn đổi thành ai?', [['kej', '不换。我的短腿跑得比他们想的快。', 'Không đổi. Cái chân ngắn của em chạy nhanh hơn họ tưởng.', 'happy']]],
      历史: ['你喜欢历史课吗？', 'Em có thích giờ lịch sử không?', [['kej', '最喜欢！历史上很多人个子都不高，老师也不让他们数球。', 'Thích nhất! Trong lịch sử nhiều người đâu có cao, mà thầy cũng chẳng bắt họ đứng đếm bóng.', 'happy']]],
      数学: ['数学呢？', 'Còn toán thì sao?', [['kej', '数学比历史难多了。历史已经过去了，数学每天都来。', 'Toán khó hơn lịch sử nhiều. Lịch sử thì qua rồi, còn toán ngày nào cũng tới.', 'sad']]],
      体育: ['体育课难吗？', 'Giờ thể dục có khó không?', [['kej', '体育比数学还难一点儿。数学不会，可以坐着。', 'Thể dục còn khó hơn toán một chút. Không biết làm toán thì còn được ngồi.', 'sad']]]
    },
    look: {
      suan: { art: 'suanshu', t: [['', '书包旁边有一张纸：“他比我高两米。他每天矮三十厘米，我每天高零厘米。几天以后我比他高？答案：第七天。”', 'Cạnh cặp sách có tờ giấy: “Bác ấy cao hơn mình hai mét. Mỗi ngày bác ấy thấp đi ba mươi phân, mỗi ngày mình cao thêm không phân. Mấy ngày nữa mình cao hơn bác ấy? Đáp án: ngày thứ bảy.”'], ['ni', '第七天……就是今天。', 'Ngày thứ bảy… chính là hôm nay.']] },
      juan: { art: 'lishifen', t: [['', '两张考试的纸。历史九十八分，数学四十一分。数学的那张，被叠成了一顶高帽子。', 'Hai tờ bài kiểm tra. Lịch sử chín mươi tám điểm, toán bốn mươi mốt điểm. Tờ toán bị gấp thành cái mũ cao.'], ['xin', '戴上它，高了十厘米！', 'Đội vào là cao thêm mười phân!', 'happy']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { hux: [['这个问题不大，您先看看房子。', 'Vấn đề này không lớn, cậu xem nhà trước đã.'], ['这个我得问问房子的主人。', 'Cái này tôi phải hỏi chủ nhà.']], lin: [['风太大，没听清楚。', 'Gió to quá, nghe không rõ.'], ['这个我不会修。', 'Cái này tôi không biết sửa.']], kej: [['这个老师没教。', 'Cái này thầy chưa dạy.'], ['不知道。你问高一点儿的人吧。', 'Em không biết. Hỏi người nào cao hơn đi.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['hux附近', ['xin', '问问胡小姐，附近有什么人。', 'Hỏi cô Hồ xem gần đây có những ai.', 'idle']],
    ['fangmen', ['xin', '我们还没好好看看那个门！', 'Mình chưa xem kỹ cánh cửa đó!', 'idle']],
    ['fangdi', ['xin', '老房子的地上好像有印子。', 'Hình như dưới sàn nhà cũ có vệt gì đó.', 'idle']],
    ['puben', ['xin', '修车店的桌子上有一个本子。', 'Trên bàn tiệm sửa xe có quyển sổ.', 'idle']],
    ['changsuan', ['xin', '小柯的书包旁边有一张纸。', 'Cạnh cặp của Tiểu Kha có tờ giấy.', 'idle']]
  ],
  goTo: ['xin', '走！下山比上山快多了！', 'Đi! Xuống núi nhanh hơn lên núi nhiều!', 'happy'],
  think: {
    start: [['ni', '第一天，他的头碰到了天花板。一个人不会一个星期就矮两米。', 'Ngày đầu, đầu người đó đụng trần. Không ai trong một tuần mà lùn đi hai mét được.'], ['xin', '那他是……坐下了？', 'Vậy là người đó… ngồi xuống?', 'shock']],
    a: ['他没有变小，是他自己想{矮}一点儿。', 'Người đó không nhỏ đi, mà tự mình muốn thấp xuống.'],
    pick: { q: '蓝色的线一直没变，那是孩子的什么？林师傅不卖什么？', vi: 'Vạch xanh không hề đổi, đó là cái gì của đứa bé? Bác Lâm không bán thứ gì?', ok: ['个子', '自行车'] },
    b: [['大脚印和小车印在一起，因为他{骑}着孩子的车来。', 'Dấu chân to đi cùng vệt xe nhỏ, vì bác ấy đạp xe trẻ con tới.'], ['孩子的{数学}题里，“他”也是每天矮三十厘米。', 'Trong bài toán của đứa bé, “bác ấy” cũng mỗi ngày thấp đi ba mươi phân.']],
    end: [['xin', '他们两个都知道！可是谁也没告诉谁！', 'Cả hai đều biết! Vậy mà chẳng ai nói với ai!', 'shock']]
  },
  truth: [
    ['ni', '林师傅，今天是第七天。您想怎么办？', 'Bác Lâm ơi, hôm nay là ngày thứ bảy. Bác định làm thế nào?'],
    ['lin', '躺下。我想了一个晚上，只有这个办法了。', 'Nằm xuống. Tôi nghĩ cả đêm, chỉ còn cách này.', 'worry'],
    ['', '晚上，老房子里，林师傅躺在门旁边，画了第七条线。', 'Buổi tối, trong ngôi nhà cũ, bác Lâm nằm cạnh cửa, vạch đường thứ bảy.', '', 'tangzhe'],
    ['lin', '那孩子等了五年。我说的是玩笑，他每天都来量。', 'Thằng bé chờ năm năm rồi. Tôi nói đùa, mà ngày nào nó cũng tới đo.', 'sad'],
    ['lin', '他长不高，那就我来矮。', 'Nó không cao lên được, thì để tôi thấp xuống.', 'idle'],
    ['', '门开了。小柯站在那儿，手里拿着那张数学题。', 'Cửa mở. Tiểu Kha đứng đó, tay cầm tờ bài toán.'],
    ['kej', '第七天。我算对了！这是我第一次算对！', 'Ngày thứ bảy. Cháu tính đúng rồi! Lần đầu tiên cháu tính đúng!', 'happy'],
    ['lin', '……你早就知道是我？', '…Cháu biết là bác từ lâu rồi à?', 'shock'],
    ['kej', '天花板上有两个洞。附近谁的头上有角？', 'Trên trần có hai cái lỗ. Quanh đây còn ai có sừng nữa?', 'idle'],
    ['lin', '那你为什么不说？', 'Thế sao cháu không nói?', 'worry'],
    ['kej', '您那么努力地变矮，我不好意思说。', 'Bác cố gắng lùn đi như vậy, cháu ngại nói.', 'sad'],
    ['lin', '好了，现在你比我高。自行车是你的了。', 'Được rồi, giờ cháu cao hơn bác. Xe đạp là của cháu.', 'happy'],
    ['kej', '不行。躺着不算。您站起来。', 'Không được. Nằm thì không tính. Bác đứng dậy đi.', 'idle'],
    ['', '林师傅慢慢站起来。小柯站在他的头上，比他高了四十厘米。', 'Bác Lâm từ từ đứng dậy. Tiểu Kha đứng trên đầu bác, cao hơn bác bốn mươi phân.'],
    ['kej', '这样才算！', 'Thế này mới tính!', 'happy'],
    ['hux', '等一下！天花板上又多了一个洞！', 'Khoan đã! Trần nhà lại thêm một cái lỗ nữa rồi!', 'shock']
  ],
  q2: { q: '林师傅为什么每天画一条更矮的线？', vi: 'Vì sao mỗi ngày bác Lâm vạch một đường thấp hơn?', a: ['他想让小柯比他高，好把车送给他。', '他生病了，个子真的越来越矮。', '他不想让别人买这个房子。'] },
  write: [['hux', '帮我写几句话贴在门上吧。这次我不说“有历史”了。', 'Giúp tôi viết mấy câu dán lên cửa nhé. Lần này tôi không nói “có bề dày lịch sử” nữa.', 'idle']],
  reply: { who: 'hux', to: '客人：', from: '胡小姐', s: [['这个房子很{旧}，天花板上有三个洞。', 'Ngôi nhà này rất cũ, trên trần có ba cái lỗ.'], ['去地铁站不{方便}。', 'Ra ga tàu điện ngầm không tiện.'], ['可是{环境}是真的好。', 'Nhưng cảnh quan thì đẹp thật.'], ['门不{换}，因为有人每天要用。', 'Cửa thì không thay, vì có người ngày nào cũng cần dùng.']] },
  night: [['xin', '你在做什么？', 'Cậu đang làm gì thế?', 'idle'], ['ni', '在门上给你画一条线。', 'Vạch cho cậu một đường lên cửa.'], ['xin', '……等一下，我戴上帽子！', '…Khoan, để tớ đội mũ đã!', 'happy']],
  recall: { hi: [['xin', '有人买了那个房子！你猜是谁？', 'Có người mua ngôi nhà đó rồi! Cậu đoán xem là ai?', 'happy'], ['ni', '一个不怕天花板有洞的人？', 'Một người không ngại trần thủng lỗ?'], ['xin', '洞是他自己的！正好放两个角！', 'Lỗ là của chính bác ấy! Vừa khít hai cái sừng!', 'happy']], s: [['小柯喜欢{历史}，也开始喜欢数学了。', 'Tiểu Kha thích lịch sử, giờ cũng bắt đầu thích toán rồi.'], ['林师傅搬到了一个高一点儿的{地方}。', 'Bác Lâm dọn tới một chỗ cao hơn một chút.'], ['修车店就在{附近}。', 'Tiệm sửa xe ở ngay gần đó.'], ['胡小姐是最高兴的{中介}。', 'Cô Hồ là người môi giới vui nhất.']], end: [['xin', '我们去新家看看！带一个灯吧，他换灯很方便！', 'Mình tới nhà mới xem đi! Mang theo bóng đèn nhé, bác ấy thay đèn tiện lắm!', 'happy']] },
  party: { bg: 'laofang2', min: 420, low: 1, cast: [['lin', 0, 38], ['hux', 1], ['kej', -1]], s: [
    ['hux', '欢迎来到林师傅的新家！卖了八年房子，这是我第一次说真话卖出去的。', 'Chào mừng tới nhà mới của bác Lâm! Bán nhà tám năm, đây là lần đầu tôi nói thật mà bán được.', 'happy'],
    ['xin', '您说了什么真话？', 'Cô nói thật câu gì ạ?', 'idle'],
    ['hux', '我说：“这个房子不好。”他说：“我知道，洞是我弄的。”', 'Tôi bảo: “Nhà này không tốt.” Bác ấy bảo: “Tôi biết, lỗ là do tôi làm.”', 'idle'],
    ['lin', '小柯，车骑得怎么样了？', 'Tiểu Kha, đi xe tới đâu rồi?', 'idle'],
    ['kej', '昨天骑了一两米，今天骑了七八米！', 'Hôm qua đạp được một hai mét, hôm nay bảy tám mét!', 'happy'],
    ['kej', '我的脚还是不够长，林师傅在脚踏上加了两块木头。', 'Chân cháu vẫn chưa đủ dài, bác Lâm gắn thêm hai miếng gỗ lên bàn đạp.', 'idle'],
    ['lin', '我弯腰弯了一个星期，现在三十秒就能弯下来了。', 'Tôi tập cúi cả tuần, giờ ba mươi giây là cúi xuống được.', 'happy'],
    ['', '门上有一条新的蓝线，比旧的高了一点儿。', 'Trên cửa có một vạch xanh mới, cao hơn vạch cũ một chút.'],
    ['kej', '半厘米！……这次我没戴帽子！', 'Nửa phân! …Lần này cháu không đội mũ đâu!', 'shock'],
    ['lin', '那我从明天开始，不用再变矮了。', 'Vậy từ mai bác không phải lùn đi nữa.', 'happy']
  ] },
  mails: [
    { who: 'kej', d: 1, s: [['今天{体育}课，我{骑}着车去的。', 'Hôm nay giờ thể dục, em đạp xe tới.'], ['老师问我能不能比别人快一点儿。', 'Thầy hỏi em có nhanh hơn người khác chút nào không.'], ['我说能，我是从山上下来的。', 'Em bảo có, em từ trên núi xuống mà.'], ['现在是别人数，我{主要}在前面。', 'Giờ người khác đếm, còn em chủ yếu ở phía trước.']] },
    { who: 'hux', d: 3, s: [['我最近说真话，客人比以前多了一些。', 'Dạo này tôi nói thật, khách đông hơn trước một chút.'], ['昨天我说：“这个房子的{环境}不好，{附近}有一个人每天唱歌。”', 'Hôm qua tôi nói: “Cảnh quan nhà này không tốt, gần đây có người ngày nào cũng hát.”'], ['客人说：“太好了，我也唱。”', 'Khách bảo: “Hay quá, tôi cũng hát.”'], ['做{中介}比以前容易多了。', 'Làm môi giới dễ hơn trước nhiều.']] },
    { who: 'lin', d: 7, s: [['小柯的{数学}考了六十二分，比上次高二十一分。', 'Tiểu Kha thi toán được sáu mươi hai điểm, cao hơn lần trước hai mươi mốt điểm.'], ['他说分数比{个子}长得快。', 'Nó bảo điểm lớn nhanh hơn người.'], ['那张高帽子，他送给我了。', 'Cái mũ giấy cao đó nó tặng tôi rồi.'], ['我戴着它，又碰到了一个新{地方}。', 'Tôi đội nó, lại đụng thêm một chỗ mới nữa.']] }
  ]
};
