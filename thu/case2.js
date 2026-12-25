'use strict';
/* ===== Vụ 2: Tiếng lạ trong thư viện (HSK 3) ===== cách viết xem case1.js */
Object.assign(WORD, {
  声音: { py: 'shēng yīn', vi: 'tiếng, âm thanh', art: 'shengyin' }, 突然: { py: 'tū rán', vi: 'đột nhiên', art: 'turan' }, 害怕: { py: 'hài pà', vi: 'sợ', art: 'haipa' }, 打扫: { py: 'dǎ sǎo', vi: 'quét dọn', art: 'dasao' },
  灯: { py: 'dēng', vi: 'cái đèn', art: 'deng' }, 关: { py: 'guān', vi: 'tắt; đóng', art: 'guan' }, 借: { py: 'jiè', vi: 'mượn; cho mượn', art: 'shu' }, 相信: { py: 'xiāng xìn', vi: 'tin, tin tưởng', art: 'xiangxin' },
  练习: { py: 'liàn xí', vi: 'luyện tập', art: 'lianxi' }, 比赛: { py: 'bǐ sài', vi: 'cuộc thi, thi đấu', art: 'bisai' }, 参加: { py: 'cān jiā', vi: 'tham gia', art: 'canjia' }, 决定: { py: 'jué dìng', vi: 'quyết định', art: 'jueding' }
});
Object.assign(NAME, { mian: ['绵绵', 'Miên Miên'], qing: ['青青', 'Thanh Thanh'] });

CASES[2] = {
  title: '晚上的声音', vi: 'Tiếng lạ trong thư viện', day: 8, wd: 5, min: 130,
  words: ['声音', '突然', '害怕', '打扫', '灯', '关', '借', '相信', '练习', '比赛', '参加', '决定'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], library: ['图书馆', 'Thư viện', 'mian'], flower: ['花店', 'Tiệm hoa', 'qing'], park: ['公园', 'Công viên', 'hei', 'park2'] },
  first: 'library', unlock: 'mian声音', unlockVi: 'Mở thêm hai nơi: tiệm hoa và công viên', culprit: 'flower', need: { f: ['qing声音', 'hei声音'], w: ['练习', '比赛'] },
  intro: [
    ['xin', '下午好！今天天气真好。', 'Chào buổi chiều! Hôm nay trời đẹp ghê.', 'happy'],
    ['xin', '图书馆来了一封信。我们一起看吧！', 'Thư viện gửi một lá thư tới. Mình cùng xem nhé!', 'idle']
  ],
  letterFrom: 'mian',
  letter: [
    ['mian', '你好！我叫绵绵，在图书馆工作。', 'Xin chào! Tôi là Miên Miên, làm ở thư viện.'],
    ['mian', '这个星期，每天晚上都有奇怪的声音。', 'Tuần này, tối nào cũng có tiếng lạ.'],
    ['mian', '声音突然来，又突然没了。', 'Tiếng đó đột nhiên vang lên, rồi đột nhiên im bặt.'],
    ['mian', '我很害怕，晚上不想一个人打扫。', 'Tôi sợ lắm, buổi tối không muốn dọn dẹp một mình.'],
    ['mian', '请你来帮帮我，好吗？', 'Bạn tới giúp tôi được không?']
  ],
  q1: { q: '绵绵怎么了？', vi: 'Miên Miên bị làm sao?', a: ['她晚上听见奇怪的声音，很害怕。', '图书馆的书不见了。', '她不想在图书馆工作了。'] },
  go: [['xin', '我们去图书馆听一听吧！', 'Mình tới thư viện nghe thử đi!', 'happy']],

  library: {
    hi: [['mian', '你来了！请小声一点儿，这儿是图书馆。', 'Bạn tới rồi! Nói nhỏ thôi nhé, đây là thư viện.', 'idle'], ['mian', '请你相信我，我真的听见了！', 'Xin hãy tin tôi, tôi nghe thấy thật mà!', 'worry']],
    again: ['mian', '你听见什么了吗？', 'Bạn có nghe thấy gì không?', 'worry'],
    ask: {
      声音: ['是什么样的声音？', 'Tiếng đó như thế nào?', [['mian', '有时候大，有时候小，好像有人在哭。', 'Lúc to, lúc nhỏ, nghe như có người đang khóc.', 'worry'], ['mian', '那时候门已经关了，灯也关了。', 'Lúc đó cửa đã đóng, đèn cũng đã tắt.', 'shock'], ['mian', '最近只有青青和小黑常常来借书。', 'Gần đây chỉ có Thanh Thanh với Tiểu Hắc hay tới mượn sách.', 'idle']]],
      突然: ['声音怎么突然没了？', 'Sao tiếng đó lại đột nhiên im?', [['mian', '我一开灯，声音就突然没了。', 'Tôi vừa bật đèn là tiếng đó đột nhiên im luôn.', 'shock']]],
      害怕: ['你害怕什么？', 'Bạn sợ gì?', [['mian', '我害怕……那不是人的声音！', 'Tôi sợ… đó không phải tiếng người!', 'shock']]],
      打扫: ['你每天几点打扫？', 'Mỗi ngày bạn dọn lúc mấy giờ?', [['mian', '晚上九点。我打扫的时候，没有别人。', 'Chín giờ tối. Lúc tôi dọn thì không có ai khác.', 'idle']]],
      灯: ['昨天晚上灯是你开的吗？', 'Tối qua đèn là bạn bật à?', [['mian', '不是我！我离开以前，灯都关了。', 'Không phải tôi! Trước khi tôi về, đèn đã tắt hết.', 'worry']]],
      关: ['晚上都关好了吗？', 'Buổi tối đóng hết cả rồi chứ?', [['mian', '门关了。可是天气太热，窗户没关。', 'Cửa thì đóng rồi. Nhưng trời nóng quá nên cửa sổ không đóng.', 'idle']]],
      借: ['青青借了什么书？', 'Thanh Thanh mượn sách gì?', [['mian', '她借了三本音乐书。她很喜欢音乐。', 'Cô ấy mượn ba cuốn sách âm nhạc. Cô ấy thích âm nhạc lắm.', 'happy']]],
      相信: ['我相信你。', 'Tôi tin bạn.', [['mian', '太好了！别人都不相信我。', 'May quá! Người khác chẳng ai tin tôi.', 'happy']]],
      练习: ['谁在这儿练习？', 'Ai luyện tập ở đây vậy?', [['mian', '练习？晚上这儿没有人啊。', 'Luyện tập à? Buổi tối ở đây làm gì có ai.', 'worry']]],
      比赛: ['你知道星期六的比赛吗？', 'Bạn có biết cuộc thi thứ bảy không?', [['mian', '知道，是唱歌比赛！我想去听。', 'Biết chứ, thi hát mà! Tôi muốn đi nghe.', 'happy']]],
      参加: ['你想参加比赛吗？', 'Bạn có muốn tham gia thi không?', [['mian', '我不参加，我只喜欢听。', 'Tôi không tham gia, tôi chỉ thích nghe thôi.', 'happy']]]
    },
    look: {
      chuang: { art: 'chuang', t: [['', '窗户开着，地上有一点儿水。', 'Cửa sổ đang mở, dưới đất có chút nước.'], ['xin', '有人从窗户进来了！', 'Có người vào bằng cửa sổ!', 'shock']] },
      deng: { art: 'deng', t: [['', '桌子上有一个小灯。', 'Trên bàn có một cây đèn nhỏ.'], ['xin', '灯还是热的！刚才有人在这儿。', 'Đèn vẫn còn nóng! Vừa nãy có người ở đây.', 'shock']] },
      zhi: { art: 'lianxi', t: [['', '桌子下面有一张纸，纸上写着一首歌。', 'Dưới bàn có một tờ giấy, trên giấy chép một bài hát.'], ['xin', '这儿还写着：“别害怕，再练习一次！”', 'Ở đây còn ghi: “Đừng sợ, luyện thêm lần nữa!”', 'idle']] }
    }
  },
  flower: {
    hi: [['qing', '你好……你想买花吗？', 'Xin chào… Bạn muốn mua hoa à?', 'idle'], ['xin', '你的声音怎么这么小？', 'Sao giọng cậu nhỏ thế?', 'worry'], ['qing', '没什么，我……我有点儿感冒。', 'Không có gì, tôi… tôi hơi bị cảm.', 'worry']],
    again: ['qing', '你还有什么事吗？', 'Bạn còn việc gì nữa không?', 'worry'],
    ask: {
      声音: ['晚上图书馆里有声音，你听见了吗？', 'Buổi tối trong thư viện có tiếng lạ, bạn có nghe không?', [['qing', '声音？没听见！我每天晚上都在家睡觉。', 'Tiếng á? Không nghe thấy! Tối nào tôi cũng ở nhà ngủ.', 'shock']]],
      突然: ['你怎么突然不说话了？', 'Sao bạn đột nhiên im lặng thế?', [['qing', '我……我在想花的事。', 'Tôi… tôi đang nghĩ chuyện hoa.', 'worry']]],
      害怕: ['你害怕什么？', 'Bạn sợ gì?', [['qing', '我害怕很多人一起看着我。', 'Tôi sợ nhiều người cùng nhìn mình.', 'sad']]],
      打扫: ['你去图书馆打扫过吗？', 'Bạn từng tới thư viện quét dọn à?', [['qing', '没有，我只去借书。', 'Không, tôi chỉ tới mượn sách.', 'idle']]],
      灯: ['图书馆的灯是你开的吗？', 'Đèn thư viện là bạn bật à?', [['qing', '不是我！我没去过二楼！', 'Không phải tôi! Tôi chưa từng lên tầng hai!', 'shock'], ['xin', '奇怪，我们没说灯在二楼啊。', 'Lạ nhỉ, mình đâu có nói đèn ở tầng hai.', 'worry']]],
      关: ['花店几点关门？', 'Tiệm hoa mấy giờ đóng cửa?', [['qing', '八点关门。关门以后，我就……就回家。', 'Tám giờ đóng cửa. Đóng xong tôi… tôi về nhà luôn.', 'worry']]],
      借: ['你借了什么书？', 'Bạn mượn sách gì?', [['qing', '几本音乐书。我明天就还。', 'Mấy cuốn sách âm nhạc. Mai tôi trả ngay.', 'idle']]],
      相信: ['你可以相信我。', 'Bạn có thể tin tôi.', [['qing', '我相信你，可是……我不能说。', 'Tôi tin bạn, nhưng… tôi không nói được.', 'sad']]],
      练习: ['你在练习什么？', 'Bạn đang luyện gì thế?', [['qing', '练习？我……我在练习写字！', 'Luyện á? Tôi… tôi đang luyện viết chữ!', 'shock']]],
      比赛: ['星期六的比赛，你去吗？', 'Cuộc thi thứ bảy bạn có đi không?', [['qing', '我不知道。我还没决定。', 'Tôi không biết. Tôi vẫn chưa quyết định.', 'sad']]],
      参加: ['你想参加比赛，对吗？', 'Bạn muốn tham gia thi, đúng không?', [['qing', '我？不行不行，我唱得不好！', 'Tôi á? Không được đâu, tôi hát dở lắm!', 'shock']]],
      决定: ['你决定了吗？', 'Bạn quyết định chưa?', [['qing', '还没有。这个决定太难了。', 'Chưa. Quyết định này khó quá.', 'sad']]]
    },
    look: {
      shu: { art: 'shu', t: [['', '桌子上有三本书，都是借来的。', 'Trên bàn có ba cuốn sách, đều là đồ mượn.'], ['xin', '都是音乐书！', 'Toàn là sách âm nhạc!', 'idle']] },
      bei: { art: 'bei', t: [['', '这儿有一杯热水。', 'Ở đây có một cốc nước nóng.'], ['xin', '她喝了很多水。她说了很多话吗？', 'Cô ấy uống nhiều nước thật. Cô ấy nói nhiều lắm à?', 'worry']] },
      rili: { art: 'bisai', t: [['', '星期六：比赛！不要忘记！', 'Thứ bảy: cuộc thi! Đừng quên!'], ['xin', '星期六就是明天！', 'Thứ bảy là ngày mai rồi!', 'shock']] }
    }
  },
  park: {
    hi: [['hei', '又是你！今天不下雨，太好了。', 'Lại là cậu! Hôm nay không mưa, hay quá.', 'happy'], ['hei', '我昨天很晚才回家，拍了很多照片。', 'Hôm qua tôi về nhà rất muộn, chụp được nhiều ảnh lắm.', 'idle']],
    again: ['hei', '你想看我的照片吗？', 'Cậu muốn xem ảnh của tôi không?', 'happy'],
    ask: {
      声音: ['图书馆有奇怪的声音，你听见了吗？', 'Thư viện có tiếng lạ, cậu có nghe không?', [['hei', '听见了，可是一点儿也不奇怪。', 'Nghe chứ, nhưng có gì lạ đâu.', 'happy'], ['hei', '那是唱歌的声音！真好听。', 'Đó là tiếng hát mà! Hay lắm.', 'happy'], ['hei', '你看，窗户那儿有一个绿色的人。', 'Xem này, chỗ cửa sổ có một người màu xanh lá.', 'idle', 'lvren']]],
      灯: ['昨天晚上图书馆的灯开着吗？', 'Tối qua đèn thư viện có bật không?', [['hei', '开着。九点，灯突然关了。', 'Có. Chín giờ thì đèn đột nhiên tắt.', 'idle']]],
      突然: ['灯突然关了以后呢？', 'Đèn đột nhiên tắt, rồi sao nữa?', [['hei', '一个人从窗户出来，跑得很快。', 'Có một người từ cửa sổ chui ra, chạy nhanh lắm.', 'shock']]],
      害怕: ['你晚上不害怕吗？', 'Buổi tối cậu không sợ à?', [['hei', '我是猫。猫不害怕晚上。', 'Tôi là mèo. Mèo không sợ buổi tối.', 'blink']]],
      打扫: ['你喜欢打扫吗？', 'Cậu có thích quét dọn không?', [['hei', '不喜欢。我喜欢睡觉。', 'Không thích. Tôi thích ngủ.', 'blink']]],
      借: ['你借了什么书？', 'Cậu mượn sách gì?', [['hei', '我借了一本地图。我忘记还了！', 'Tôi mượn một cuốn bản đồ. Tôi quên trả mất rồi!', 'shock']]],
      相信: ['你相信绵绵的话吗？', 'Cậu có tin lời Miên Miên không?', [['hei', '相信。我也听见了。', 'Tin chứ. Tôi cũng nghe thấy mà.', 'idle']]],
      练习: ['谁在练习唱歌？', 'Ai đang luyện hát vậy?', [['hei', '我没看见她的脸。她练习了很久。', 'Tôi không thấy mặt cô ấy. Cô ấy luyện lâu lắm.', 'idle', 'lvren']]],
      比赛: ['明天有什么比赛？', 'Ngày mai có cuộc thi gì?', [['hei', '唱歌比赛，就在这个公园。', 'Thi hát, ngay ở công viên này.', 'happy']]],
      参加: ['你参加比赛吗？', 'Cậu có tham gia thi không?', [['hei', '我决定不参加。我给大家拍照。', 'Tôi quyết định không tham gia. Tôi chụp ảnh cho mọi người.', 'happy']]],
      关: ['图书馆的窗户关了吗？', 'Cửa sổ thư viện có đóng không?', [['hei', '没关，所以我听见了。', 'Không đóng, nên tôi mới nghe được.', 'idle']]],
      决定: ['你决定拍谁？', 'Cậu quyết định chụp ai?', [['hei', '谁唱得好，我就拍谁。', 'Ai hát hay thì tôi chụp người đó.', 'happy']]]
    },
    look: {
      haibao: { art: 'canjia', t: [['', '明天唱歌比赛！想参加的人，请写名字。', 'Ngày mai thi hát! Ai muốn tham gia thì ghi tên.'], ['xin', '有人写了名字，又不要了……', 'Có người đã ghi tên rồi lại thôi…', 'worry']] },
      bao: { art: 'bao', t: [['', '椅子上还是那个红色的包。', 'Trên ghế vẫn là cái túi đỏ đó.'], ['hei', '别看了，是我的！', 'Đừng nhìn nữa, của tôi đấy!', 'worry']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { mian: [['小声一点儿……我不明白。', 'Nhỏ tiếng thôi… tôi không hiểu.'], ['这个书里没有写。', 'Cái này trong sách không có viết.']], qing: [['嗯？我只知道花。', 'Hả? Tôi chỉ biết về hoa thôi.'], ['你问我这个？', 'Bạn hỏi tôi chuyện này á?']], hei: [['什么？我只会拍照。', 'Gì cơ? Tôi chỉ biết chụp ảnh thôi.'], ['你说的话真有意思。', 'Cậu nói chuyện thú vị thật.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['mian声音', ['xin', '你问问绵绵，是什么样的声音。', 'Cậu hỏi Miên Miên xem đó là tiếng thế nào.', 'idle']],
    ['w练习', ['xin', '在图书馆里看一看吧。', 'Nhìn quanh thư viện thử xem.', 'idle']],
    ['hei声音', ['xin', '小黑晚上常常出去。你问问他听见什么了。', 'Tiểu Hắc hay ra ngoài buổi tối. Cậu hỏi xem cậu ấy nghe thấy gì.', 'idle']],
    ['qing声音', ['xin', '你问问青青，她听见声音了吗？', 'Cậu hỏi Thanh Thanh xem có nghe tiếng không?', 'idle']],
    ['w比赛', ['xin', '在花店里看一看吧。', 'Nhìn quanh tiệm hoa thử xem.', 'idle']]
  ],
  goTo: ['xin', '我们去花店问青青吧！', 'Mình tới tiệm hoa hỏi Thanh Thanh đi!', 'happy'],
  think: {
    start: [['xin', '我们想一想。青青说了什么？', 'Mình nghĩ thử nào. Thanh Thanh đã nói gì?', 'idle']],
    a: ['青青说：“{声音}？没听见！我每天晚上都在家。”', 'Thanh Thanh nói: “Tiếng á? Không nghe thấy! Tối nào tôi cũng ở nhà.”'],
    pick: { q: '她说得不对。哪两个词能告诉我们为什么？', vi: 'Cô ấy nói không đúng. Hai từ nào cho mình biết lý do?', ok: ['练习', '比赛'] },
    b: [['图书馆的纸上写着：再{练习}一次。', 'Tờ giấy ở thư viện ghi: luyện thêm lần nữa.'], ['青青的日历上写着：星期六{比赛}。', 'Lịch của Thanh Thanh ghi: thứ bảy thi.']],
    end: [['xin', '晚上唱歌的人就是青青！', 'Người hát buổi tối chính là Thanh Thanh!', 'shock']]
  },
  truth: [
    ['ni', '青青，晚上在图书馆练习唱歌的人是你吧？', 'Thanh Thanh, người luyện hát ở thư viện buổi tối là bạn phải không?'],
    ['qing', '……对不起，是我。', '…Xin lỗi, là tôi.', 'sad'],
    ['qing', '我想参加明天的比赛，可是我害怕别人听见。', 'Tôi muốn tham gia cuộc thi ngày mai, nhưng sợ người khác nghe thấy.', 'sad'],
    ['qing', '所以图书馆关门以后，我才去练习。', 'Nên đợi thư viện đóng cửa tôi mới tới luyện.', 'worry'],
    ['xin', '小黑听见了，他说你唱得真好听！', 'Tiểu Hắc nghe rồi, cậu ấy bảo cậu hát hay lắm!', 'happy'],
    ['qing', '真的吗？可是我不相信自己……', 'Thật à? Nhưng tôi không tin vào bản thân…', 'worry'],
    ['ni', '我们相信你！', 'Chúng tôi tin bạn!'],
    ['qing', '……好！我决定参加！请帮我告诉绵绵。', '…Được! Tôi quyết định tham gia! Nhờ bạn nói giúp với Miên Miên nhé.', 'happy']
  ],
  q2: { q: '青青为什么晚上去图书馆？', vi: 'Vì sao Thanh Thanh tới thư viện buổi tối?', a: ['她想练习唱歌，可是害怕别人听见。', '她想帮绵绵打扫。', '她忘记还书了。'] },
  write: [['xin', '绵绵今天晚上还会害怕。我们快写信吧！', 'Tối nay Miên Miên vẫn sẽ sợ. Mình viết thư nhanh thôi!', 'idle']],
  reply: { who: 'mian', to: '绵绵：', from: '邮局', s: [['别{害怕}，那是青青唱歌的{声音}。', 'Đừng sợ, đó là tiếng Thanh Thanh hát.'], ['你{关}门以后，她去那儿{练习}。', 'Sau khi bạn đóng cửa, cô ấy tới đó luyện tập.'], ['她很害怕，所以{突然}跑了。', 'Cô ấy cũng sợ nên mới đột nhiên bỏ chạy.'], ['她{决定}{参加}明天的比赛。', 'Cô ấy quyết định tham gia cuộc thi ngày mai.'], ['她不{相信}自己。你来听她唱歌，好吗？', 'Cô ấy không tin vào bản thân. Bạn tới nghe cô ấy hát nhé?']] },
  night: [['xin', '信写好了！关灯睡觉吧，明天见！', 'Viết xong thư rồi! Tắt đèn đi ngủ thôi, mai gặp!', 'happy']],
  recall: { hi: [['xin', '早上好！今天就是比赛的日子。昨天的事，你还记得吗？', 'Chào buổi sáng! Hôm nay là ngày thi rồi. Chuyện hôm qua cậu còn nhớ không?', 'happy']], s: [['绵绵晚上{打扫}的时候，听见有人唱歌。', 'Buổi tối lúc quét dọn, Miên Miên nghe có người hát.'], ['她一开{灯}，那个人就跑了。', 'Cô ấy vừa bật đèn là người đó chạy mất.'], ['青青从图书馆{借}了三本音乐书。', 'Thanh Thanh mượn ba cuốn sách âm nhạc ở thư viện.'], ['今天她要去公园{参加}{比赛}。', 'Hôm nay cô ấy sẽ ra công viên tham gia thi.']], end: [['xin', '你都记得！走，去公园听青青唱歌！', 'Cậu nhớ hết luôn! Đi, ra công viên nghe Thanh Thanh hát!', 'happy']] },
  party: { bg: 'stage', cast: [['mian', -1], ['hei', 1], ['qing', 0]], s: [
    ['qing', '这么多人……我突然很害怕。', 'Đông người quá… tự nhiên tôi sợ.', 'worry'],
    ['mian', '别害怕！昨天晚上我听见了，你唱得真好听。', 'Đừng sợ! Tối qua tôi nghe rồi, bạn hát hay lắm.', 'happy'],
    ['qing', '♪ 小小的灯，请别关。我的歌，给你听。♪', '♪ Ngọn đèn nhỏ ơi, xin đừng tắt. Bài hát của tôi, gửi bạn nghe. ♪', 'happy'],
    ['hei', '太好听了！我拍了很多照片。', 'Hay quá! Tôi chụp được bao nhiêu là ảnh.', 'happy'],
    ['mian', '我决定了：以后你来图书馆练习，我给你开灯！', 'Tôi quyết định rồi: từ nay bạn cứ tới thư viện luyện, tôi bật đèn cho!', 'happy'],
    ['qing', '谢谢你们相信我。我不害怕了！', 'Cảm ơn mọi người đã tin tôi. Tôi hết sợ rồi!', 'happy']
  ] },
  mails: [
    { who: 'mian', d: 1, s: [['昨天晚上我{打扫}的时候，又听见了{声音}。', 'Tối qua lúc quét dọn, tôi lại nghe thấy tiếng.'], ['可是我一点儿也不{害怕}。', 'Nhưng tôi chẳng sợ chút nào.'], ['青青在{练习}新歌！', 'Thanh Thanh đang luyện bài mới!'], ['她走以前，把{灯}都{关}了。', 'Trước khi về, cô ấy tắt hết đèn.']] },
    { who: 'qing', d: 3, s: [['下个月还有一个{比赛}，我{决定}{参加}。', 'Tháng sau còn một cuộc thi nữa, tôi quyết định tham gia.'], ['今天店里{突然}来了很多人。', 'Hôm nay tiệm đột nhiên có rất nhiều người tới.'], ['谢谢你{相信}我。', 'Cảm ơn bạn đã tin tôi.']] },
    { who: 'hei', d: 7, s: [['我{刚才}去图书馆{借}了一本书。', 'Tôi vừa mới tới thư viện mượn một cuốn sách.'], ['书里有一张{照片}，真{奇怪}。', 'Trong sách có một tấm ảnh, lạ thật.'], ['照片上的人{其实}是绵绵！', 'Người trong ảnh thật ra là Miên Miên!'], ['你{相信}吗？她以前也{参加}过唱歌{比赛}！', 'Cậu có tin không? Ngày trước cô ấy cũng từng tham gia thi hát!']] }
  ]
};
