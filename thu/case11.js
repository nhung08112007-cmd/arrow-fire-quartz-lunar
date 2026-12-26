'use strict';
/* ===== Vụ 11: Ông béo biến mất ===== cách viết xem case1.js.
   Vụ thử đi theo giáo trình: đủ 18 từ mới của HSK Standard Course 3, bài 2 (13 từ là thẻ chính; 腿 难 经理 伞 其实 đã học ở vụ trước, gặp lại trong lời thoại)
   và ba điểm ngữ pháp của bài: V来/V去, V了…就…, 能…吗？ */
Object.assign(WORD, {
  秘书: { py: 'mì shū', vi: 'thư ký', art: 'mishu' }, 办公室: { py: 'bàn gōng shì', vi: 'văn phòng', art: 'bangong' }, 太太: { py: 'tài tai', vi: 'vợ; bà (gọi theo họ chồng)', art: 'taitai' }, 楼: { py: 'lóu', vi: 'toà nhà; tầng', art: 'louceng' },
  胖: { py: 'pàng', vi: 'béo', art: 'pang' }, 瘦: { py: 'shòu', vi: 'gầy', art: 'shoude' }, 拿: { py: 'ná', vi: 'cầm, lấy', art: 'nazhe' }, 把: { py: 'bǎ', vi: 'cái, chiếc (đồ có cán, có tay cầm)', art: 'yiba' },
  辆: { py: 'liàng', vi: 'chiếc (xe)', art: 'yiliang' }, 树: { py: 'shù', vi: 'cây', art: 'dashu' }, 脚: { py: 'jiǎo', vi: 'bàn chân', art: 'jiaozi' }, 疼: { py: 'téng', vi: 'đau', art: 'tengle' }, 容易: { py: 'róng yì', vi: 'dễ', art: 'rongyi' }
});
Object.assign(NAME, { xtu: ['小兔', 'Tiểu Thố'], shou: ['瘦先生', 'Ông Gầy'], mao: ['毛经理', 'Quản lý Mao'], tai: ['毛太太', 'Bà Mao'] });

CASES[11] = {
  title: '他什么时候回来？', vi: 'Ông béo biến mất (Bài 2)', day: 71, wd: 5, min: 185,
  words: ['秘书', '办公室', '太太', '楼', '胖', '瘦', '拿', '把', '辆', '树', '脚', '疼', '容易'],
  place: { post: ['邮局', 'Bưu cục', 'xin'], desk: ['八楼', 'Tầng tám', 'xtu', 'balou'], room: ['办公室', 'Văn phòng', 'shou', 'jingli'], street: ['楼下', 'Dưới nhà', 'niu', 'louxia'] },
  first: 'desk', unlock: 'xtu办公室', unlockVi: 'Mở thêm hai nơi: văn phòng và dưới nhà', culprit: 'room', need: { f: ['xtu办公室', 'desksan', 'roomshui', 'shou脚', 'niu瘦'], w: ['胖', '瘦'] },
  intro: [
    ['xin', '外面下大雨，信都湿了！', 'Ngoài trời mưa to, thư ướt hết rồi!', 'worry'],
    ['xin', '这封信写得很快，字都在跑。', 'Lá thư này viết vội lắm, chữ cứ như đang chạy.', 'shock']
  ],
  letterFrom: 'xtu',
  letter: [
    ['xtu', '我叫小兔，是毛经理的秘书。', 'Tôi tên là Tiểu Thố, thư ký của quản lý Mao.'],
    ['xtu', '今天中午，经理下楼去了。他很胖，毛很多，大家都认识他。', 'Trưa nay quản lý xuống nhà. Ông ấy béo, lông rất nhiều, ai cũng biết mặt.'],
    ['xtu', '经理没有回来。可是上来了一个很瘦的人！', 'Quản lý không quay lại. Nhưng lại có một người gầy nhom đi lên!'],
    ['xtu', '他走进经理的办公室，关了门，不出来了。', 'Ông ta đi vào văn phòng của quản lý, đóng cửa, không ra nữa.'],
    ['xtu', '经理的太太打了五个电话：“他什么时候回来？”我说：“快了。”其实我不知道！', 'Vợ quản lý gọi năm cuộc rồi: “Bao giờ ông ấy về?” Tôi đáp: “Sắp rồi ạ.” Thật ra tôi có biết đâu!']
  ],
  q1: { q: '小兔为什么着急？', vi: 'Vì sao Tiểu Thố sốt ruột?', a: ['经理没回来，来了一个不认识的人。', '经理的太太不见了。', '她忘了经理的电话号码。'] },
  go: [['xin', '在八楼？没关系，有电梯。', 'Ở tầng tám à? Không sao, có thang máy mà.', 'happy']],

  desk: {
    hi: [['xin', '电梯……坏了……八楼……我的脚……好疼……', 'Thang máy… hỏng… tầng tám… chân tớ… đau quá…', 'sad'], ['xtu', '你们上来了！太好了！小声点儿，那个人在里面。', 'Các bạn lên tới rồi! May quá! Nói khẽ thôi, người đó đang ở trong kia.', 'worry']],
    again: ['xtu', '你们问吧。电话来了我就得接。', 'Các bạn hỏi đi. Có điện thoại là tôi phải nghe ngay đấy.', 'worry'],
    ask: {
      秘书: ['当秘书难吗？', 'Làm thư ký có khó không?', [['xtu', '不难，可是要说很多次“快了”。', 'Không khó, nhưng phải nói “sắp rồi ạ” rất nhiều lần.', 'sad']]],
      办公室: ['谁在经理的办公室里？', 'Ai đang ở trong văn phòng quản lý?', [['xtu', '不知道！我问他找谁，他说：“我不找人。”', 'Không biết! Tôi hỏi ông ta tìm ai, ông ta bảo: “Tôi không tìm ai cả.”', 'worry'], ['xtu', '你们进去看看吧。楼下的牛叔叔也看见他了，他一直在门口。', 'Các bạn vào xem thử đi. Chú Ngưu dưới nhà cũng thấy ông ta đấy, chú ấy đứng ở cửa suốt.', 'idle']]],
      太太: ['经理的太太说什么了？', 'Vợ quản lý nói gì?', [['xtu', '第一个电话问他什么时候回来。第五个电话问他拿伞了没有。', 'Cuộc đầu hỏi bao giờ ông ấy về. Cuộc thứ năm hỏi ông ấy có cầm ô không.', 'idle']]],
      楼: ['你每天走上八楼吗？', 'Ngày nào bạn cũng đi bộ lên tầng tám à?', [['xtu', '电梯坏了三天了。我跳上来的，很快！', 'Thang máy hỏng ba hôm rồi. Tôi nhảy lên, nhanh lắm!', 'happy']]],
      胖: ['经理有多胖？', 'Quản lý béo cỡ nào?', [['xtu', '他进电梯，我们就得等下一次。', 'Ông ấy vào thang máy là bọn tôi phải chờ chuyến sau.', 'happy'], ['xtu', '墙上有他的照片，你们看看。', 'Trên tường có ảnh ông ấy đấy, các bạn xem đi.', 'idle']]],
      瘦: ['那个瘦的人说话了吗？', 'Người gầy đó có nói gì không?', [['xtu', '没说，只是看着我。我有点儿害怕，就一直说，一直说。', 'Không, chỉ nhìn tôi. Tôi hơi sợ nên cứ nói mãi, nói mãi.', 'worry'], ['xtu', '我告诉他，我们经理开会要开三个小时！', 'Tôi kể với ông ta là quản lý của bọn tôi họp một buổi mất ba tiếng!', 'happy']]],
      拿: ['经理下去的时候拿东西了吗？', 'Lúc đi xuống quản lý có cầm gì không?', [['xtu', '他说去车里拿一本书，十分钟就回来。什么都没拿。', 'Ông ấy bảo ra xe lấy quyển sách, mười phút là về. Tay không cầm gì cả.', 'idle']]],
      把: ['门口那把伞是谁的？', 'Cái ô ở cửa là của ai?', [['xtu', '是经理的。他太太每天都让他拿，他每天都忘。', 'Của quản lý. Ngày nào vợ cũng dặn cầm theo, ngày nào ông ấy cũng quên.', 'idle']]],
      辆: ['经理有几辆车？', 'Quản lý có mấy chiếc xe?', [['xtu', '一辆，红色的。他坐进去，车就矮了。', 'Một chiếc, màu đỏ. Ông ấy ngồi vào là xe lún xuống.', 'happy']]],
      树: ['这棵小树是你的吗？', 'Cái cây nhỏ này của bạn à?', [['xtu', '是办公室的。我中午吃了一点儿……你别告诉经理。', 'Của văn phòng. Buổi trưa tôi có gặm một ít… bạn đừng mách quản lý nhé.', 'shock']]],
      脚: ['你的脚真大！', 'Bàn chân bạn to thật!', [['xtu', '谢谢！上楼的时候，一次能跳五个台阶。', 'Cảm ơn! Lúc lên cầu thang tôi nhảy một phát được năm bậc.', 'happy']]],
      疼: ['你哪儿疼吗？', 'Bạn đau ở đâu à?', [['xtu', '耳朵疼。经理开会，我得从第一分钟听到最后一分钟。', 'Đau tai. Quản lý họp thì tôi phải nghe từ phút đầu tới phút cuối.', 'sad']]],
      容易: ['找到经理容易吗？', 'Tìm quản lý có dễ không?', [['xtu', '平时很容易！听见笑声，走过去，就是他。', 'Bình thường dễ lắm! Nghe tiếng cười, đi tới, là thấy ông ấy.', 'worry']]]
    },
    look: {
      san: { art: 'huangsan', t: [['', '一把黄色的伞，很干。上面写着“毛”。', 'Một cái ô màu vàng, khô ráo. Trên ô có chữ “Mao”.'], ['xin', '外面下大雨，经理没拿伞！', 'Ngoài kia mưa to mà quản lý không cầm ô!', 'shock']] },
      zhao: { art: 'maozhao', t: [['', '照片里的毛经理又圆又大，都是毛，脖子上有一条红色的领带。', 'Trong ảnh, quản lý Mao tròn xoe, to đùng, toàn lông là lông, cổ đeo cà vạt đỏ.'], ['xin', '像一朵云！', 'Như một đám mây!', 'happy']] }
    }
  },
  room: {
    hi: [['shou', '请关门！……请不要看我。', 'Làm ơn đóng cửa lại! …Đừng nhìn tôi.', 'worry'], ['xin', '他真瘦啊。衣服比他大三倍。', 'Ông ấy gầy thật. Bộ quần áo rộng gấp ba người ông ấy.', 'worry']],
    again: ['shou', '小兔还在外面吗？她又说什么了？', 'Tiểu Thố còn ở ngoài kia không? Cô ấy lại nói gì rồi?', 'worry'],
    ask: {
      秘书: ['您认识外面的秘书吗？', 'Ông có quen cô thư ký ngoài kia không?', [['shou', '认识。……不，不认识。她很努力，也很能说。', 'Quen. …À không, không quen. Cô ấy chăm chỉ, mà cũng nói nhiều lắm.', 'worry']]],
      办公室: ['您为什么在经理的办公室里？', 'Sao ông lại ở trong văn phòng quản lý?', [['shou', '这儿……很舒服。椅子也认识我。', 'Ở đây… dễ chịu. Cái ghế cũng quen tôi.', 'idle']]],
      太太: ['您有太太吗？', 'Ông có vợ không?', [['shou', '有。她要是看见我现在的样子，会笑三天。', 'Có. Bà ấy mà thấy bộ dạng tôi bây giờ thì cười ba ngày.', 'sad']]],
      楼: ['您是走上楼来的吗？', 'Ông đi bộ lên đây à?', [['shou', '走上来的，八楼！一边走，一边滴水。', 'Đi bộ lên, tầng tám đấy! Vừa đi vừa nhỏ nước.', 'sad']]],
      胖: ['您以前胖吗？', 'Trước đây ông có béo không?', [['shou', '以前？……今天早上还很胖。', 'Trước đây á? …Sáng nay vẫn còn béo.', 'sad'], ['xin', '今天早上？！', 'Sáng nay á?!', 'shock']]],
      瘦: ['您怎么这么瘦？', 'Sao ông gầy thế?', [['shou', '其实我不瘦，我是……湿。', 'Thật ra tôi không gầy, tôi là… ướt.', 'worry']]],
      拿: ['您手里拿着什么？', 'Ông đang cầm gì trên tay thế?', [['shou', '一本书，叫《怎么开会》。现在里面都是水。', 'Một quyển sách, tên là “Họp thế nào cho đúng”. Giờ bên trong toàn nước.', 'sad']]],
      把: ['这把椅子真大！', 'Cái ghế này to thật!', [['shou', '平时正好。今天坐三个我也没问题。', 'Bình thường thì vừa khít. Hôm nay ngồi ba ông tôi cũng được.', 'idle']]],
      辆: ['您是坐哪辆车来的？', 'Ông đi chiếc xe nào tới?', [['shou', '红色的那辆。它在树下面，离门口很远，太远了！', 'Chiếc màu đỏ. Nó đậu dưới gốc cây, cách cửa xa lắm, xa quá đi mất!', 'worry']]],
      树: ['下雨的时候，您在树下面吗？', 'Lúc trời mưa, ông ở dưới gốc cây à?', [['shou', '在。我等了二十分钟，雨越来越大，我就跑回来了。', 'Ừ. Tôi đợi hai mươi phút, mưa càng lúc càng to, tôi bèn chạy về.', 'sad']]],
      脚: ['您的脚怎么了？', 'Chân ông làm sao thế?', [['shou', '脚疼，腿也疼。电梯坏了，我下楼一次，上楼一次。', 'Đau bàn chân, đau cả cẳng chân. Thang máy hỏng, tôi xuống một lượt, lên một lượt.', 'sad'], ['ni', '您先下楼，然后又上来了……', 'Ông xuống trước, rồi lại lên…']]],
      疼: ['您还有哪儿疼？', 'Ông còn đau ở đâu nữa?', [['shou', '这儿。', 'Ở đây.', 'sad'], ['', '他指了指自己的心。', 'Ông ấy chỉ vào tim mình.'], ['shou', '开会真的有三个小时吗？', 'Họp đúng là mất ba tiếng thật à?', 'sad']]],
      容易: ['告诉她您是谁，不是很容易吗？', 'Nói cho cô ấy biết ông là ai, chẳng phải dễ lắm sao?', [['shou', '五分钟以前很容易。现在她说了太多，难了。', 'Năm phút trước thì dễ. Giờ cô ấy lỡ nói nhiều quá, thành ra khó rồi.', 'worry']]]
    },
    look: {
      shui: { art: 'shuiyin', t: [['', '地上都是水。脚印从门口走到大椅子，没有走错一步。', 'Dưới sàn toàn nước. Dấu chân đi từ cửa tới thẳng cái ghế to, không lệch bước nào.'], ['xin', '他知道椅子在哪儿！', 'Ông ấy biết sẵn cái ghế ở đâu!', 'shock']] },
      hua: { art: 'quanjia', t: [['', '桌子上有一张照片：毛经理和太太，两个都很圆。', 'Trên bàn có tấm ảnh: quản lý Mao và vợ, cả hai đều tròn xoe.'], ['shou', '那天的天气真好。', 'Hôm đó trời đẹp thật.', 'idle']] }
    }
  },
  street: {
    hi: [['niu', '你们看见我的外卖了吗？', 'Các cháu có thấy đồ ăn chú đặt đâu không?', 'worry'], ['ni', '牛叔叔，您怎么在这儿？', 'Chú Ngưu, sao chú lại ở đây?'], ['niu', '我在这儿工作，看门。看门的时候容易饿。', 'Chú làm ở đây, trông cửa. Trông cửa thì dễ đói.', 'happy']],
    again: ['niu', '雨不停，外卖也不来。', 'Mưa thì không tạnh, đồ ăn cũng chẳng tới.', 'sad'],
    ask: {
      秘书: ['您见过经理的秘书吗？', 'Chú gặp thư ký của quản lý chưa?', [['niu', '小兔？她从我前面跳过去，我只看见耳朵。', 'Tiểu Thố á? Cô ấy nhảy vèo qua trước mặt chú, chú chỉ thấy đôi tai.', 'happy']]],
      办公室: ['您去过八楼的办公室吗？', 'Chú lên văn phòng tầng tám bao giờ chưa?', [['niu', '走上去？走到三楼我就饿了，走到四楼我就下来了。', 'Đi bộ lên á? Tới tầng ba là chú đói, tới tầng bốn là chú quay xuống.', 'sad']]],
      太太: ['您认识毛太太吗？', 'Chú có biết bà Mao không?', [['niu', '认识！下雨天她出门，拿三把伞。', 'Biết chứ! Trời mưa bà ấy ra đường là cầm ba cái ô.', 'idle']]],
      楼: ['这个楼有别的门吗？', 'Toà nhà này có cửa khác không?', [['niu', '没有，就这一个。进来出去，都得经过我。', 'Không, có mỗi cửa này. Ra hay vào đều phải qua mặt chú.', 'happy']]],
      胖: ['您看见胖经理了吗？', 'Chú có thấy ông quản lý béo không?', [['niu', '看见他出去了，没看见他回来。', 'Thấy ông ấy đi ra, không thấy ông ấy đi vào.', 'worry']]],
      瘦: ['那个瘦的人是从哪儿来的？', 'Người gầy đó từ đâu tới?', [['niu', '从那棵树那边跑过来的。他说：“老牛，今天雨真大！”', 'Từ phía cái cây chạy tới. Ông ta bảo: “Lão Ngưu, hôm nay mưa to thật!”', 'idle'], ['ni', '他知道您的名字？', 'Ông ấy biết tên chú ạ?'], ['niu', '是啊……奇怪，我不认识他啊。', 'Ừ nhỉ… lạ thật, chú có quen ông ta đâu.', 'shock']]],
      拿: ['那个人拿着什么？', 'Người đó cầm gì ạ?', [['niu', '一本书，放在头上。书那么小，能不湿吗？', 'Một quyển sách, che trên đầu. Quyển sách bé tí thế, không ướt sao được?', 'worry']]],
      把: ['您有伞吗？', 'Chú có ô không ạ?', [['niu', '有一把，给外卖用的。外卖不能湿。', 'Có một cái, để dành che đồ ăn. Đồ ăn thì không được ướt.', 'happy']]],
      辆: ['那辆红色的车是谁的？', 'Chiếc xe đỏ kia của ai ạ?', [['niu', '毛经理的。车还在，人能走远吗？', 'Của quản lý Mao. Xe còn đây thì người đi xa sao được?', 'idle']]],
      树: ['那棵树下面有什么？', 'Dưới gốc cây kia có gì ạ?', [['niu', '有一辆车，还有很多水。以前还有一个面包，我吃了。', 'Có một chiếc xe với cả đống nước. Hồi nãy còn có cái bánh mì, chú ăn rồi.', 'happy']]],
      脚: ['您站了一天，脚累吗？', 'Chú đứng cả ngày, chân có mỏi không?', [['niu', '我有四只脚，两只工作，两只休息。', 'Chú có bốn chân, hai chân làm việc, hai chân nghỉ.', 'happy']]],
      疼: ['您肚子疼吗？', 'Chú đau bụng ạ?', [['niu', '不疼，是饿。饿和疼，我分得很清楚。', 'Không đau, là đói. Đói với đau thì chú phân biệt rõ lắm.', 'idle']]],
      容易: ['看门容易吗？', 'Trông cửa có dễ không ạ?', [['niu', '容易。胖的认识，瘦的也认识……今天这个，不认识。', 'Dễ. Người béo chú biết, người gầy chú cũng biết… mỗi người hôm nay là không biết.', 'worry']]]
    },
    look: {
      che: { art: 'hongche', t: [['', '一辆红色的车停在树下面。离门口很远，走过来得五分钟。', 'Một chiếc xe đỏ đậu dưới gốc cây. Cách cửa rất xa, đi bộ tới mất năm phút.'], ['xin', '不拿伞走五分钟，能不湿吗？', 'Không cầm ô mà đi năm phút, sao mà không ướt?', 'worry']] },
      keng: { art: 'shuikeng', t: [['', '门口的水里有几根长长的毛，跟照片里的颜色一样。', 'Trong vũng nước trước cửa có mấy sợi lông dài, cùng màu với lông trong ảnh.'], ['xin', '我湿了以后也会变小！', 'Tớ mà ướt thì trông cũng bé đi!', 'shock']] }
    }
  },
  post: { again: ['xin', '你想去哪儿？', 'Cậu muốn đi đâu?', 'happy'], ask: {}, look: {} },
  dunno: { xtu: [['对不起，电话来了……“快了，快了！”', 'Xin lỗi, có điện thoại… “Sắp rồi ạ, sắp rồi ạ!”'], ['这个我得问经理。……啊，经理不在。', 'Cái này tôi phải hỏi quản lý. …À, quản lý không có đây.']], shou: [['我现在只想要一条毛巾。', 'Giờ tôi chỉ muốn một cái khăn thôi.'], ['……小兔还说什么了？', '…Tiểu Thố còn nói gì nữa không?']], niu: [['这个我不懂，我只懂饭。', 'Cái đó chú không rành, chú chỉ rành cơm.'], ['等一下，那是我的外卖吗？……不是。', 'Khoan, kia có phải đồ ăn của chú không? …Không phải.']], xin: [['你去问问他们吧。', 'Cậu đi hỏi họ đi.']] },
  hint: [
    ['xtu办公室', ['xin', '你问问小兔，谁在办公室里。', 'Cậu hỏi Tiểu Thố xem ai đang ở trong văn phòng.', 'idle']],
    ['desksan', ['xin', '小兔那儿有一把伞，我们看了吗？', 'Chỗ Tiểu Thố có một cái ô, mình xem chưa nhỉ?', 'idle']],
    ['roomshui', ['xin', '办公室的地上好像有东西。', 'Hình như dưới sàn văn phòng có gì đó.', 'idle']],
    ['shou脚', ['xin', '那个瘦先生站着的时候很难受。你问问他的脚。', 'Ông Gầy đứng trông khổ sở lắm. Cậu hỏi thử về chân ông ấy đi.', 'idle']],
    ['niu瘦', ['xin', '牛叔叔在门口，一定看见那个瘦的人了。', 'Chú Ngưu ở ngay cửa, chắc chắn đã thấy người gầy đó.', 'idle']]
  ],
  goTo: ['xin', '走，去办公室！拿上毛巾！', 'Đi, vào văn phòng! Cầm theo khăn nữa!', 'happy'],
  think: {
    start: [['xin', '一个人出去了，没回来。一个人进来了，没出去过。', 'Một người đi ra mà không về. Một người đi vào mà chưa từng đi ra.', 'worry'], ['ni', '这个楼只有一个门。', 'Toà nhà này chỉ có một cửa.']],
    a: ['门口的那{把}黄色的伞是干的。', 'Cái ô màu vàng ở cửa vẫn khô.'],
    pick: { q: '哪两个词，说的是一个人？', vi: 'Hai từ nào thật ra nói về cùng một người?', ok: ['胖', '瘦'] },
    b: [['他没{拿}伞，在雨里跑了五分钟。', 'Ông ấy không cầm ô, chạy năm phút dưới mưa.'], ['毛湿了，{胖}的人就变瘦了。', 'Lông ướt thì người béo thành người gầy.']],
    end: [['xin', '毛经理早就回来了！他一直在自己的办公室里！', 'Quản lý Mao về từ lâu rồi! Ông ấy vẫn ngồi trong văn phòng của mình suốt!', 'shock']]
  },
  truth: [
    ['ni', '毛经理，您的伞在门口。', 'Quản lý Mao, ô của ông để ngoài cửa kìa.'],
    ['shou', '……你怎么知道是我？', '…Sao cháu biết là tôi?', 'shock'],
    ['ni', '您知道椅子在哪儿，也知道老牛的名字。', 'Ông biết cái ghế ở đâu, lại biết cả tên lão Ngưu.'],
    ['xin', '毛巾来了！还有这个！', 'Khăn đây! Với cả cái này nữa!', 'happy', 'chuifeng'],
    ['', '呼——呼——呼——', 'Vù — vù — vù —'],
    ['mao', '啊，舒服多了。', 'À, dễ chịu hẳn.', 'happy'],
    ['xtu', '经理！！您……您什么时候回来的？', 'Quản lý!! Ông… ông về từ bao giờ ạ?', 'shock'],
    ['mao', '你说我开会开三个小时的时候。', 'Lúc cô kể tôi họp ba tiếng ấy.', 'idle'],
    ['xtu', '……我的耳朵疼。我去喝点儿水。', '…Tôi đau tai. Tôi đi uống nước đây.', 'sad'],
    ['mao', '别走。你说得对。以前没有人告诉我。', 'Đừng đi. Cô nói đúng. Trước giờ có ai nói cho tôi biết đâu.', 'sad'],
    ['xin', '电话！是毛太太！', 'Điện thoại! Bà Mao gọi!', 'shock'],
    ['tai', '你又没拿伞，对不对？', 'Ông lại không cầm ô, đúng không?', 'idle']
  ],
  q2: { q: '毛经理为什么不说自己是谁？', vi: 'Vì sao quản lý Mao không nói mình là ai?', a: ['秘书已经说了很多他的事，他不好意思说了。', '他忘了自己的名字。', '他不想在这个楼里工作了。'] },
  write: [['mao', '请帮我给太太写封信。我说话太长，你们写，短一点儿。', 'Giúp tôi viết thư cho vợ nhé. Tôi nói dài dòng quá, các cháu viết đi, ngắn thôi.', 'worry']],
  reply: { who: 'mao', to: '太太：', from: '你的胖先生', s: [['我下{楼}去拿书，下去了就下雨了。', 'Tôi xuống nhà lấy sách, vừa xuống thì trời mưa.'], ['伞在{办公室}，车在{树}下面，我在雨里。', 'Ô ở văn phòng, xe dưới gốc cây, còn tôi ở trong mưa.'], ['我湿了，{秘书}就不认识我了。', 'Tôi bị ướt, thế là cô thư ký không nhận ra tôi.'], ['现在我的腿和{脚}都很{疼}。', 'Bây giờ chân cẳng tôi đau ê ẩm.'], ['你问我什么时候回来：写完这封信，我就回来。', 'Bà hỏi bao giờ tôi về: viết xong lá thư này là tôi về ngay.']] },
  night: [['xin', '雨还没停。你拿伞了吗？', 'Mưa vẫn chưa tạnh. Cậu có cầm ô không?', 'worry'], ['ni', '……没有。', '…Không.'], ['xin', '来，我这把很小，可是我也很小。', 'Lại đây, ô của tớ bé lắm, nhưng tớ cũng bé.', 'happy']],
  recall: { hi: [['xin', '雨停了！毛经理请我们下楼去开会。', 'Tạnh mưa rồi! Quản lý Mao mời bọn mình xuống nhà họp.', 'happy'], ['ni', '开会？三个小时？', 'Họp á? Ba tiếng?']], s: [['毛经理的{太太}很圆，也很聪明。', 'Bà Mao tròn xoe, mà cũng rất tinh.'], ['那{辆}红色的车还在树下面。', 'Chiếc xe đỏ vẫn đậu dưới gốc cây.'], ['毛干了，{瘦}先生就不见了。', 'Lông khô rồi thì ông Gầy cũng biến mất.'], ['说真话不{容易}，听真话更难。', 'Nói thật không dễ, nghe lời thật còn khó hơn.']], end: [['xin', '走吧！这次我拿了伞！', 'Đi thôi! Lần này tớ cầm ô rồi!', 'happy']] },
  party: { bg: 'louxia2', min: -110, low: 1, cast: [['mao', 0, 38], ['xtu', -1], ['tai', 1]], s: [
    ['mao', '大家早上好！今天开会，五分钟。', 'Chào buổi sáng cả nhà! Hôm nay họp, năm phút thôi.', 'happy'],
    ['xtu', '五分钟？！经理，您是真的毛经理吗？', 'Năm phút?! Quản lý ơi, ông có phải quản lý Mao thật không đấy?', 'shock'],
    ['tai', '在家里也五分钟吗？', 'Ở nhà cũng năm phút chứ?', 'happy'],
    ['mao', '第一件事：谢谢小兔。第二件事：电梯今天能用了。', 'Việc thứ nhất: cảm ơn Tiểu Thố. Việc thứ hai: hôm nay thang máy dùng được rồi.', 'happy'],
    ['xtu', '第三件事呢？', 'Thế việc thứ ba ạ?', 'idle'],
    ['mao', '没有了，吃饭去！', 'Hết rồi, đi ăn thôi!', 'happy'],
    ['tai', '等一下，又下雨了。你拿伞了吗？', 'Khoan, lại mưa rồi. Ông có cầm ô không?', 'worry'],
    ['mao', '……', '…', 'worry'],
    ['tai', '没关系，我也没拿。今天我们一起瘦。', 'Không sao, tôi cũng không cầm. Hôm nay vợ chồng mình cùng gầy.', 'happy']
  ] },
  mails: [
    { who: 'xtu', d: 1, s: [['今天有一个很瘦的人走进{办公室}。', 'Hôm nay có một người rất gầy đi vào văn phòng.'], ['我马上{拿}来一条毛巾。', 'Tôi lấy ngay một cái khăn mang tới.'], ['可是他不是经理，他真的很{瘦}。', 'Nhưng ông ấy không phải quản lý, ông ấy gầy thật.'], ['当{秘书}真难！', 'Làm thư ký khó thật!']] },
    { who: 'mao', d: 3, s: [['现在{楼}里每个门口都有一{把}伞。', 'Giờ trong toà nhà, cửa nào cũng có một cái ô.'], ['开会很短，大家的耳朵都不{疼}了。', 'Họp ngắn, tai mọi người hết đau rồi.'], ['我每天走上八楼，{脚}累了，可是没变瘦。', 'Ngày nào tôi cũng đi bộ lên tầng tám, chân thì mỏi mà chẳng gầy đi.'], ['太太说，{胖}一点儿好看。', 'Vợ tôi bảo béo một chút mới đẹp.']] },
    { who: 'tai', d: 7, s: [['我是毛{太太}，谢谢你们的信。', 'Tôi là bà Mao, cảm ơn lá thư của các cháu.'], ['他昨天又没拿伞，在{树}下面等我。', 'Hôm qua ông ấy lại không cầm ô, đứng dưới gốc cây đợi tôi.'], ['我开那{辆}红色的车去接他。', 'Tôi lái chiếc xe đỏ ra đón.'], ['有五个瘦先生在那儿，可是找到他很{容易}：他在笑。', 'Ở đó có năm ông gầy, nhưng tìm ra ông ấy dễ lắm: ông ấy đang cười.']] }
  ]
};
