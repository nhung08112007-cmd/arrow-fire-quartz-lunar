/* NGHE và ĐỌC cho bài 1–25: nội dung tự soạn, chỉ dùng từ và ngữ pháp tới bài đó (không chép giáo trình).
   #n · @ thoại (h Hana, m Bạn, s cô Yamada, c nhân viên) ngăn bằng " / " · ? câu hỏi | đáp án (* là đúng)
   = tên bài đọc | nghĩa · câu | nghĩa · ! nhận định | o đúng, x sai. Viết kana có dấu cách, MN.kanji tự đổi sang chữ Hán. */
const LUYEN = (t => {
  const out = {}; let L, E;
  t.trim().split('\n').forEach(r => {
    const c = r[0], b = r.slice(1).trim();
    if (c === '#') L = out[+b] = { ng: [], t: null, s: [], q: [] };
    else if (c === '@') L.ng.push(E = { d: b.split(' / ').map(x => [{ h: 'hana', m: 'me', s: 'sensei', c: 'clerk' }[x[0]], x.slice(2)]) });
    else if (c === '?') { const [q, ...o] = b.split(' | '); E.q = q; E.ok = o.findIndex(x => x[0] === '*'); E.o = o.map(x => x.replace('*', '')); }
    else if (c === '=') L.t = b.split(' | ');
    else if (c === '!') { const [q, a] = b.split(' | '); L.q.push([q, a === 'o']); }
    else L.s.push(r.split(' | '));
  });
  const num = s => MN.kanji(s).replace(/やまださん/g, '山田[やまだ]さん').replace(/(\d)習慣\[しゅうかん\]/g, '$1週間[しゅうかん]').replace(/(\d)じはん/g, '$1時[じ]半[はん]').replace(/(\d)じ(?!かん)/g, '$1時[じ]').replace(/(\d)えん/g, '$1円[えん]').replace(/(\d)さい/g, '$1歳[さい]').replace(/(\d)にん/g, '$1人[にん]').replace(/(\d)がつ/g, '$1月[がつ]').replace(/にほんじん/g, '日本人[にほんじん]').replace(/ベトナムじん/g, 'ベトナム人[じん]').replace(/ひまだよ/g, '暇[ひま]だよ').replace(/いちにち/g, '一日[いちにち]').replace(/なつやすみ/g, '夏休[なつやす]み').replace(/ふゆやすみ/g, '冬休[ふゆやす]み');
  MN.num = num;
  Object.values(out).forEach(l => { l.ng.forEach(e => e.d.forEach(d => d[1] = num(d[1]))); l.t[0] = num(l.t[0]); l.s.forEach(s => s[0] = num(s[0])); });
  return out;
})(`
#1
@s:しつれいですが、おなまえは。 / m:ランです。ベトナムから きました。
? Lan đến từ nước nào? | *Việt Nam | Thái Lan | Nhật Bản
@h:あの かたは どなたですか。 / m:やまださんです。だいがくの せんせいです。
? Yamada làm nghề gì? | Bác sĩ | Nhân viên công ty | *Giáo viên
@h:ミンさんは 19さいですか。 / m:いいえ、19さいじゃ ありません。21さいです。
? Minh bao nhiêu tuổi? | 19 tuổi | *21 tuổi | 20 tuổi
= はじめまして | Rất vui được gặp
はじめまして。わたしは ハナです。 | Rất vui được gặp bạn. Mình là Hana.
わたしは にほんじんです。がくせいです。 | Mình là người Nhật. Mình là học sinh.
ランさんは ベトナムじんです。 | Lan là người Việt Nam.
ランさんも がくせいです。 | Lan cũng là học sinh.
やまださんは がくせいじゃ ありません。せんせいです。 | Chị Yamada không phải học sinh. Chị ấy là giáo viên.
! Hana là người Nhật. | o
! Lan là giáo viên. | x
! Chị Yamada là học sinh. | x
#2
@h:それは なんですか。 / m:これは じしょです。にほんごの じしょです。
? Đó là quyển gì? | *Từ điển tiếng Nhật | Tạp chí tiếng Anh | Sổ tay
@s:この かさは ランさんのですか。 / m:いいえ、わたしのじゃ ありません。ハナさんのです。
? Cái ô là của ai? | Của Lan | *Của Hana | Của cô giáo
@h:それは えんぴつですか、シャープペンシルですか。 / m:シャープペンシルです。
? Đó là cái gì? | Bút chì gỗ | Bút bi | *Bút chì kim
= わたしの かばん | Cặp của mình
これは わたしの かばんです。 | Đây là cặp của mình.
これは ほんです。にほんごの ほんです。 | Đây là quyển sách. Sách tiếng Nhật.
それは てちょうです。その てちょうは ハナさんのです。 | Đó là sổ tay. Quyển sổ tay đó là của Hana.
あれは カメラです。 | Kia là máy ảnh.
あの カメラは わたしのじゃ ありません。せんせいのです。 | Cái máy ảnh kia không phải của mình. Của cô giáo.
! Quyển sách là sách tiếng Nhật. | o
! Sổ tay là của Hana. | o
! Máy ảnh là của người viết. | x
#3
@m:すみません。トイレは どこですか。 / c:あちらです。
? Người khách tìm gì? | Thang máy | *Nhà vệ sinh | Quầy lễ tân
@m:この くつは いくらですか。 / c:4,800えんです。 / m:じゃ、これを ください。
? Đôi giày giá bao nhiêu? | *4.800 yên | 8.400 yên | 4.300 yên
@m:くつうりばは なんがいですか。 / c:ちか 1かいです。
? Quầy giày ở tầng mấy? | Tầng 1 | Tầng 2 | *Tầng hầm 1
= わたしの かいしゃ | Công ty của mình
ここは わたしの かいしゃです。 | Đây là công ty của mình.
うけつけは 1かいです。しょくどうは ちかです。 | Quầy lễ tân ở tầng 1. Nhà ăn ở tầng hầm.
じむしょは 3がいです。かいぎしつも 3がいです。 | Văn phòng ở tầng 3. Phòng họp cũng ở tầng 3.
エレベーターは そちらです。 | Thang máy ở phía đó.
わたしの うちは ここじゃ ありません。 | Nhà mình không phải ở đây.
! Nhà ăn ở tầng hầm. | o
! Phòng họp ở tầng 1. | x
! Văn phòng và phòng họp cùng một tầng. | o
#4
@m:ぎんこうは なんじからですか。 / c:9じから 3じまでです。
? Ngân hàng mở cửa tới mấy giờ? | 9 giờ | *3 giờ | 5 giờ
@h:けさ なんじに おきましたか。 / m:6じはんに おきました。 / h:はやいですね。
? Sáng nay bạn dậy lúc mấy giờ? | 6 giờ | *6 giờ 30 | 7 giờ 30
@h:きのうの ばん べんきょうしましたか。 / m:いいえ、べんきょうしませんでした。10じに ねました。
? Tối qua bạn đã làm gì? | Học tới 10 giờ | Làm việc | *Ngủ lúc 10 giờ
= わたしの いちにち | Một ngày của mình
わたしは まいあさ 6じに おきます。 | Mỗi sáng mình dậy lúc 6 giờ.
9じから 5じまで はたらきます。 | Mình làm việc từ 9 giờ tới 5 giờ.
ひるやすみは 12じから 1じまでです。 | Nghỉ trưa từ 12 giờ tới 1 giờ.
ばん 8じから 10じまで べんきょうします。 | Buổi tối mình học từ 8 giờ tới 10 giờ.
きのうは にちようびでした。はたらきませんでした。 | Hôm qua là Chủ nhật. Mình không làm việc.
! Người viết làm việc tới 5 giờ. | o
! Nghỉ trưa kéo dài 2 tiếng. | x
! Chủ nhật người viết vẫn làm việc. | x
#5
@h:なつやすみに どこへ いきますか。 / m:きょうとへ いきます。 / h:なんで いきますか。 / m:しんかんせんで いきます。
? Bạn đi Kyoto bằng gì? | Máy bay | Xe buýt | *Tàu Shinkansen
@s:だれと にほんへ きましたか。 / m:ひとりで きました。
? Bạn đến Nhật với ai? | *Một mình | Gia đình | Bạn bè
@h:たんじょうびは いつですか。 / m:9がつ 20かです。
? Sinh nhật bạn là ngày nào? | Mùng 9 tháng 9 | *20 tháng 9 | 20 tháng 7
= せんしゅうの にちようび | Chủ nhật tuần trước
せんしゅうの にちようび ともだちと おおさかへ いきました。 | Chủ nhật tuần trước mình đi Osaka với bạn.
うちから えきまで あるいて いきました。 | Từ nhà tới ga mình đi bộ.
えきから でんしゃで いきました。 | Từ ga mình đi bằng tàu điện.
ばん 9じに うちへ かえりました。 | 9 giờ tối mình về nhà.
らいしゅうは どこへも いきません。 | Tuần sau mình không đi đâu cả.
! Người viết đi Osaka một mình. | x
! Từ nhà tới ga thì đi bộ. | o
! Tuần sau người viết lại đi Osaka. | x
#6
@h:いっしょに ひるごはんを たべませんか。 / m:ええ、いいですね。どこで たべますか。 / h:えきの レストランで たべましょう。
? Hai người ăn ở đâu? | Ở nhà | *Nhà hàng ở ga | Nhà ăn trường
@s:けさ なにを たべましたか。 / m:パンと たまごを たべました。 / s:コーヒーも のみましたか。 / m:いいえ、ぎゅうにゅうを のみました。
? Sáng nay bạn uống gì? | Cà phê | Trà | *Sữa
@h:どようび なにを しましたか。 / m:テニスを しました。それから えいがを みました。
? Thứ Bảy bạn làm gì trước? | *Chơi tennis | Xem phim | Ăn tối
= おはなみ | Ngắm hoa
にちようび ともだちと おはなみを しました。 | Chủ nhật mình ngắm hoa với bạn.
デパートで パンと くだものを かいました。 | Bọn mình mua bánh mì và hoa quả ở trung tâm thương mại.
それから みんなで おちゃを のみました。 | Sau đó mọi người cùng uống trà.
わたしは はなの しゃしんを とりました。 | Mình chụp ảnh hoa.
おさけは のみませんでした。 | Bọn mình không uống rượu.
! Họ mua bánh mì ở trung tâm thương mại. | o
! Người viết chụp ảnh hoa. | o
! Mọi người uống rượu. | x
#7
@h:きれいな とけいですね。 / m:ありがとう。ちちに もらいました。
? Bạn nhận đồng hồ từ ai? | Mẹ | *Bố | Hana
@s:もう にもつを おくりましたか。 / m:いいえ、まだです。これから おくります。
? Hành lý đã gửi chưa? | Gửi hôm qua rồi | Không gửi nữa | *Chưa, bây giờ mới gửi
@h:ははの たんじょうびに なにを あげましたか。 / m:はなを あげました。それから でんわを かけました。
? Bạn tặng mẹ gì? | *Hoa | Điện thoại | Áo sơ mi
= クリスマスの プレゼント | Quà Giáng sinh
クリスマスに ともだちに プレゼントを あげました。 | Giáng sinh mình tặng quà cho bạn bè.
わたしは ハナさんに ほんを あげました。 | Mình tặng Hana quyển sách.
ハナさんに シャツを もらいました。 | Mình được Hana tặng áo sơ mi.
ちちと ははに にほんごで てがみを かきました。 | Mình viết thư cho bố mẹ bằng tiếng Nhật.
てがみは もう おくりました。 | Thư mình gửi rồi.
! Hana được tặng một quyển sách. | o
! Bức thư viết bằng tiếng Việt. | x
! Bức thư vẫn chưa gửi. | x
#8
@h:にほんの たべものは どうですか。 / m:おいしいです。でも、たかいです。
? Bạn thấy đồ ăn Nhật thế nào? | Rẻ và ngon | *Ngon nhưng đắt | Không ngon lắm
@s:ならは どんな まちですか。 / m:しずかな まちです。そして、きれいです。
? Nara là thành phố thế nào? | *Yên tĩnh và đẹp | Nhộn nhịp | Mới và lớn
@h:しごとは いそがしいですか。 / m:いいえ、あまり いそがしくないです。
? Công việc của bạn ra sao? | Rất bận | Khá khó | *Không bận lắm
= わたしの まち | Thành phố của mình
わたしの まちは ちいさいです。でも、とても きれいです。 | Thành phố của mình nhỏ. Nhưng rất đẹp.
ふるい おてらは ゆうめいです。 | Ngôi chùa cổ thì nổi tiếng.
まちの ひとは しんせつです。 | Người dân ở đây tử tế.
たべものは やすいです。そして、おいしいです。 | Đồ ăn rẻ. Và ngon nữa.
ふゆは あまり さむくないです。 | Mùa đông không lạnh lắm.
! Thành phố này lớn. | x
! Đồ ăn vừa rẻ vừa ngon. | o
! Mùa đông rất lạnh. | x
#9
@h:どんな スポーツが すきですか。 / m:やきゅうが すきです。でも、へたです。
? Câu nào đúng về bạn? | *Thích bóng chày nhưng chơi dở | Chơi bóng chày giỏi | Không thích thể thao
@s:どうして きのう はやく かえりましたか。 / m:こどもの たんじょうびでしたから。
? Vì sao hôm qua về sớm? | Vì bị ốm | Vì có việc bận | *Vì là sinh nhật con
@h:いっしょに コンサートに いきませんか。 / m:すみません。こんばんは やくそくが ありますから。
? Vì sao bạn từ chối? | Không thích nhạc | *Tối nay có hẹn | Không có tiền
= うたが すきです | Mình thích hát
わたしは おんがくが だいすきです。 | Mình rất thích âm nhạc.
ハナさんは うたが じょうずです。 | Hana hát hay.
わたしは うたが あまり じょうずじゃ ありません。 | Mình hát không hay lắm.
でも、カラオケが すきですから、まいしゅう いきます。 | Nhưng vì thích karaoke nên tuần nào mình cũng đi.
にほんの うたが すこし わかります。 | Mình hiểu một chút bài hát Nhật.
! Hana hát hay. | o
! Người viết ghét karaoke. | x
! Người viết hoàn toàn không hiểu bài hát Nhật. | x
#10
@m:すみません。この ちかくに ゆうびんきょくが ありますか。 / c:ええ。あの スーパーの となりです。
? Bưu điện ở đâu? | Trước siêu thị | *Cạnh siêu thị | Sau siêu thị
@h:ねこは どこに いますか。 / m:いすの したに います。
? Con mèo ở đâu? | *Dưới ghế | Trên giường | Trong hộp
@s:じむしょに だれが いますか。 / m:だれも いません。
? Ai đang ở văn phòng? | Cô Yamada | Hana | *Không có ai
= わたしの へや | Phòng của mình
わたしの へやに つくえと ベッドが あります。 | Phòng mình có bàn học và giường.
つくえの うえに じしょや ほんが あります。 | Trên bàn có sách, từ điển và nhiều thứ khác.
ベッドの したに はこが あります。 | Dưới giường có cái hộp.
はこの なかに ねこが います。 | Trong hộp có con mèo.
まどの ちかくに いすは ありません。 | Gần cửa sổ không có ghế.
! Trên bàn có từ điển. | o
! Con mèo ở trên giường. | x
! Chiếc hộp ở dưới giường. | o
#11
@m:りんごを よっつ ください。 / c:はい、よっつで 500えんです。
? Bạn mua mấy quả táo? | 3 quả | *4 quả | 5 quả
@h:かぞくは なんにんですか。 / m:5にんです。りょうしんと あにが ひとりと いもうとが ひとり います。
? Bạn có mấy anh trai? | *Một | Hai | Không có
@s:どのくらい にほんごを べんきょうしましたか。 / m:6かげつ べんきょうしました。
? Bạn đã học tiếng Nhật bao lâu? | 6 năm | 6 tuần | *6 tháng
= わたしの かぞく | Gia đình mình
わたしの かぞくは 4にんです。 | Gia đình mình có 4 người.
りょうしんと おとうとが ひとり います。 | Mình có bố mẹ và một em trai.
ちちは 1しゅうかんに 5かい はたらきます。 | Bố mình đi làm 5 buổi một tuần.
うちから かいしゃまで でんしゃで 1じかん かかります。 | Từ nhà tới công ty mất 1 tiếng đi tàu.
うちに ねこも 2ひき います。 | Nhà mình còn có 2 con mèo.
! Gia đình có 4 người. | o
! Từ nhà tới công ty mất 2 tiếng. | x
! Nhà có 2 con mèo. | o
#12
@h:りょこうは どうでしたか。 / m:たのしかったです。でも、あめでした。
? Chuyến đi thế nào? | Chán vì mưa | *Vui nhưng trời mưa | Vui và trời đẹp
@s:コーヒーと こうちゃと どちらが すきですか。 / m:こうちゃの ほうが すきです。
? Bạn thích gì hơn? | Cà phê | Thích cả hai | *Hồng trà
@h:スポーツで なにが いちばん おもしろいですか。 / m:サッカーが いちばん おもしろいです。
? Với bạn môn nào thú vị nhất? | *Bóng đá | Bóng chày | Bơi lội
= はるの おまつり | Lễ hội mùa xuân
せんしゅう まちで おまつりが ありました。 | Tuần trước thành phố có lễ hội.
てんきは よかったです。さむくなかったです。 | Thời tiết đẹp. Trời không lạnh.
ひとが おおかったです。とても にぎやかでした。 | Đông người. Rất nhộn nhịp.
わたしは すしと てんぷらを たべました。 | Mình ăn sushi và tempura.
てんぷらの ほうが おいしかったです。 | Tempura ngon hơn.
! Hôm lễ hội trời lạnh. | x
! Lễ hội rất nhộn nhịp. | o
! Người viết thấy tempura ngon hơn sushi. | o
#13
@h:いま なにが いちばん ほしいですか。 / m:じかんが ほしいです。まいにち いそがしいですから。
? Bạn muốn có gì nhất? | Tiền | *Thời gian | Máy tính
@m:おなかが すきましたね。 / h:ええ。なにか たべたいですね。 / m:あの レストランに はいりましょう。
? Hai người sẽ làm gì? | *Vào nhà hàng | Về nhà nấu ăn | Đi siêu thị
@s:どこへ いきますか。 / m:デパートへ くつを かいに いきます。
? Bạn tới trung tâm thương mại để làm gì? | Ăn trưa | Gặp bạn | *Mua giày
= ふゆやすみ | Kỳ nghỉ đông
ふゆやすみに ほっかいどうへ いきたいです。 | Kỳ nghỉ đông mình muốn đi Hokkaido.
ほっかいどうへ スキーに いきます。 | Mình đi Hokkaido để trượt tuyết.
おいしい さかなも たべたいです。 | Mình cũng muốn ăn cá ngon.
あたらしい カメラが ほしいですが、おかねが ありません。 | Mình muốn có máy ảnh mới nhưng không có tiền.
ともだちに カメラを かりに いきます。 | Mình sẽ tới chỗ bạn mượn máy ảnh.
! Người viết đi Hokkaido để trượt tuyết. | o
! Người viết đã mua máy ảnh mới. | x
! Người viết không muốn ăn cá. | x
#14
@m:すみません。しおを とって ください。 / h:はい、どうぞ。
? Bạn nhờ Hana làm gì? | *Lấy giúp muối | Mua đường | Đóng cửa
@h:あめが ふって いますね。 / m:ええ。タクシーを よびましょうか。 / h:ええ、おねがいします。
? Bạn sẽ làm gì? | Cho mượn ô | Đi bộ | *Gọi taxi
@s:ハナさんは いま なにを して いますか。 / m:となりの へやで でんわを かけて います。
? Hana đang làm gì? | Đang ngủ | *Đang gọi điện | Đang ăn
= みせの メモ | Mẩu giấy ở quán
ランさん、おはよう ございます。 | Lan ơi, chào buổi sáng.
いま わたしは スーパーで かいものを して います。 | Giờ mình đang mua đồ ở siêu thị.
みせの まどを あけて ください。 | Bạn mở cửa sổ quán giúp mình nhé.
それから おちゃを いれて ください。 | Rồi pha trà giúp mình.
10じに かえりますから、ちょっと まって ください。 | 10 giờ mình về nên đợi mình chút nhé.
! Người viết đang ở siêu thị. | o
! Lan cần đóng cửa sổ. | x
! Người viết về lúc 10 giờ. | o
#15
@m:ここで しゃしんを とっても いいですか。 / c:すみません。ここでは ちょっと……。
? Được chụp ảnh ở đây không? | Được | *Không được | Được nếu trả tiền
@h:どこに すんで いますか。 / m:えきの ちかくに すんで います。
? Bạn sống ở đâu? | *Gần ga | Gần trường | Ở ngoại ô
@s:おしごとは。 / m:ぎんこうで はたらいて います。まえは だいがくで おしえて いました。
? Bây giờ bạn làm ở đâu? | Trường đại học | Bệnh viện | *Ngân hàng
= みせの やくそく | Nội quy của quán
ここは ねこの きっさてんです。 | Đây là quán cà phê mèo.
ねこの しゃしんを とっても いいです。 | Bạn được chụp ảnh mèo.
たばこを すっては いけません。 | Không được hút thuốc.
ねこに チョコレートを あげては いけません。 | Không được cho mèo ăn sô-cô-la.
みせの ほんを よんでも いいです。 | Bạn được đọc sách của quán.
! Được chụp ảnh mèo. | o
! Được hút thuốc trong quán. | x
! Được đọc sách của quán. | o
#16
@h:きのう なにを しましたか。 / m:まちへ いって、えいがを みて、それから しょくじしました。
? Bạn làm gì sau khi xem phim? | Đi mua sắm | *Đi ăn | Về nhà
@s:やまださんは どの ひとですか。 / m:あの せが たかくて、かみが みじかい ひとです。
? Yamada trông thế nào? | *Cao, tóc ngắn | Thấp, tóc dài | Cao, tóc dài
@m:びじゅつかんまで どうやって いきますか。 / c:ここから 12ばんの バスに のって、みどりまちで おりて ください。
? Đi bằng cách nào? | Tàu điện | Đi bộ | *Xe buýt số 12
= ハナさんの あさ | Buổi sáng của Hana
ハナさんは まいあさ 5じに おきて、シャワーを あびます。 | Mỗi sáng Hana dậy lúc 5 giờ rồi tắm.
シャワーを あびてから、あさごはんを たべます。 | Tắm xong thì ăn sáng.
それから でんしゃに のって、みせへ いきます。 | Sau đó đi tàu tới quán.
ハナさんは あかるくて、しんせつです。 | Hana vui vẻ và tốt bụng.
みせは ちいさいですが、きれいで、しずかです。 | Quán nhỏ nhưng sạch đẹp và yên tĩnh.
! Hana ăn sáng rồi mới tắm. | x
! Hana tới quán bằng tàu điện. | o
! Quán rộng và ồn ào. | x
#17
@s:どう しましたか。 / m:のどが いたいです。ねつも あります。 / s:じゃ、きょうは おふろに はいらないで ください。
? Hôm nay bạn không nên làm gì? | Uống thuốc | *Tắm bồn | Đi ngủ
@h:こんばん のみに いきませんか。 / m:すみません。あした はやく おきなければ なりませんから。
? Vì sao bạn từ chối? | Bị ốm | Không uống được rượu | *Mai phải dậy sớm
@m:ここで くつを ぬがなければ なりませんか。 / c:いいえ、ぬがなくても いいです。
? Có phải cởi giày không? | *Không cần | Phải cởi | Chỉ khi trời mưa
= びょうきの ひ | Ngày bị ốm
きのうから かぜです。あたまが いたいです。 | Mình bị cảm từ hôm qua. Mình đau đầu.
けさ びょういんへ いって、くすりを もらいました。 | Sáng nay mình tới bệnh viện và lấy thuốc.
くすりは 1にちに 3かい のまなければ なりません。 | Phải uống thuốc ngày 3 lần.
きょうは かいしゃへ いかなくても いいです。 | Hôm nay mình không cần đi làm.
ハナさん、しんぱいしないで ください。 | Hana đừng lo nhé.
! Phải uống thuốc 3 lần một ngày. | o
! Hôm nay người viết phải đi làm. | x
! Người viết đã tới bệnh viện. | o
#18
@h:しゅみは なんですか。 / m:しゃしんを とる ことです。とくに どうぶつの しゃしんが すきです。
? Sở thích của bạn là gì? | Nuôi thú | *Chụp ảnh | Vẽ tranh
@s:ピアノを ひく ことが できますか。 / m:いいえ、できません。でも、うたう ことが できます。
? Bạn biết làm gì? | Chơi piano | Cả hai | *Hát
@h:ねる まえに なにを しますか。 / m:にっきを かきます。
? Trước khi ngủ bạn làm gì? | *Viết nhật ký | Đọc sách | Xem ti vi
= ともだちの しゅみ | Sở thích của bạn mình
ハナさんの しゅみは ほんを よむ ことです。 | Sở thích của Hana là đọc sách.
まいばん ねる まえに、30ぷん ほんを よみます。 | Mỗi tối trước khi ngủ Hana đọc sách 30 phút.
ハナさんは かんじを 500 よむ ことが できます。 | Hana đọc được 500 chữ Hán.
わたしは まだ かんじを よむ ことが できません。 | Mình vẫn chưa đọc được chữ Hán.
べんきょうの まえに、いつも コーヒーを のみます。 | Trước khi học, mình luôn uống cà phê.
! Hana đọc sách trước khi ngủ. | o
! Người viết đọc được 500 chữ Hán. | x
! Người viết uống cà phê sau khi học xong. | x
#19
@h:うまに のった ことが ありますか。 / m:いいえ、いちども ありません。ぜひ のりたいです。
? Câu nào đúng về bạn? | Từng cưỡi ngựa một lần | *Chưa từng cưỡi ngựa | Sợ ngựa
@s:やすみの ひは なにを しますか。 / m:そうじしたり、せんたくしたり します。
? Ngày nghỉ bạn làm gì? | *Dọn dẹp, giặt giũ | Đi chơi xa | Ngủ cả ngày
@h:さむく なりましたね。 / m:ええ。もう すぐ ふゆですね。
? Thời tiết thế nào? | Ấm lên | Vẫn nóng | *Trở lạnh
= すもうを みました | Mình đã xem sumo
わたしは すもうを みた ことが あります。 | Mình từng xem sumo.
せんげつ ともだちと とうきょうへ いきました。 | Tháng trước mình đi Tokyo với bạn.
とうきょうで すもうを みたり、おいしい ものを たべたり しました。 | Ở Tokyo bọn mình xem sumo, ăn đồ ngon.
すもうが だいすきに なりました。 | Mình trở nên rất thích sumo.
でも、ふじさんに のぼった ことは ありません。 | Nhưng mình chưa từng leo núi Phú Sĩ.
! Người viết xem sumo ở Tokyo. | o
! Người viết từng leo núi Phú Sĩ. | x
! Giờ người viết rất thích sumo. | o
#20
@h:あした ひま？ / m:うん、ひまだよ。なに？ / h:いっしょに えいがを みない？
? Hana rủ làm gì? | Đi ăn | *Xem phim | Học bài
@m:もう ごはん たべた？ / h:ううん、まだ たべて ない。
? Hana ăn chưa? | Ăn rồi | Không muốn ăn | *Chưa ăn
@h:ビール のむ？ / m:ううん、いらない。みずが いい。
? Bạn muốn uống gì? | *Nước lọc | Bia | Trà
= にっき | Nhật ký
きょうは にちようび。てんきが よかった。 | Hôm nay Chủ nhật. Trời đẹp.
あさ ハナと こうえんへ いった。 | Buổi sáng mình đi công viên với Hana.
ひとが おおくなかった。しずかだった。 | Không đông người. Thật yên tĩnh.
こうえんで サンドイッチを たべて、しゃしんを とった。 | Bọn mình ăn sandwich và chụp ảnh ở công viên.
あしたは しごとが あるから、もう ねる。 | Mai có việc nên mình ngủ đây.
! Công viên hôm đó đông người. | x
! Họ ăn sandwich ở công viên. | o
! Ngày mai người viết được nghỉ. | x
#21
@h:あした あめが ふると おもいますか。 / m:いいえ、ふらないと おもいます。
? Bạn nghĩ mai thế nào? | Sẽ mưa | *Không mưa | Có tuyết
@s:ハナさんは なんと いいましたか。 / m:あした やすむと いいました。
? Hana nói gì? | Mai tới muộn | Mai tới sớm | *Mai nghỉ
@m:この ケーキ、おいしいでしょう？ / h:ええ、とても おいしいです。
? Hana thấy bánh thế nào? | *Rất ngon | Hơi ngọt | Không ngon
= にほんの せいかつ | Cuộc sống ở Nhật
ランさんは にほんは べんりだと おもって います。 | Lan nghĩ nước Nhật tiện lợi.
でも、ぶっかが たかいと いいました。 | Nhưng bạn ấy nói vật giá đắt.
わたしも そう おもいます。 | Mình cũng nghĩ vậy.
ハナさんは にほんの でんしゃは すばらしいと いいました。 | Hana nói tàu điện Nhật thật tuyệt vời.
にほんごは むずかしいですが、おもしろいと おもいます。 | Tiếng Nhật khó nhưng mình thấy thú vị.
! Lan nói vật giá ở Nhật đắt. | o
! Hana chê tàu điện Nhật. | x
! Người viết thấy tiếng Nhật thú vị. | o
#22
@h:それは どこで かった ぼうしですか。 / m:きょうとで かった ぼうしです。
? Chiếc mũ mua ở đâu? | Tokyo | *Kyoto | Osaka
@s:ハナさんは どの ひとですか。 / m:あの あかい セーターを きて いる ひとです。
? Hana mặc gì? | *Áo len đỏ | Áo khoác đỏ | Áo len trắng
@h:こんばん いっしょに どうですか。 / m:すみません。ともだちに あう やくそくが あります。
? Tối nay bạn bận gì? | Đi làm | Học bài | *Hẹn gặp bạn
= わたしが すきな みせ | Quán mình thích
ここは わたしが よく くる みせです。 | Đây là quán mình hay tới.
めがねを かけて いる ひとは やまださんです。 | Người đeo kính là chị Yamada.
やまださんが つくる ケーキは とても おいしいです。 | Bánh chị Yamada làm rất ngon.
これは せんしゅう みせで とった しゃしんです。 | Đây là tấm ảnh mình chụp ở quán tuần trước.
きょうは しゅくだいを する じかんが ありません。 | Hôm nay mình không có thời gian làm bài tập.
! Chị Yamada đeo kính. | o
! Người viết tự làm bánh. | x
! Tấm ảnh chụp ở quán. | o
#23
@m:すみません。ゆうびんきょくは どこですか。 / c:この みちを まっすぐ いくと、ひだりに あります。
? Bưu điện ở đâu? | Đi thẳng, bên phải | *Đi thẳng, bên trái | Rẽ phải ngay
@h:みちが わからない とき、どう しますか。 / m:ちずを みます。
? Khi không biết đường bạn làm gì? | Hỏi cảnh sát | Gọi taxi | *Xem bản đồ
@m:おつりが でません。 / c:この ボタンを おすと、でますよ。
? Làm sao lấy tiền thừa? | *Ấn nút | Gọi nhân viên | Xoay núm
= みせへ きて ください | Mời bạn tới quán
えきを でると、おおきい はしが あります。 | Ra khỏi ga sẽ thấy một cây cầu lớn.
はしを わたって、みぎへ まがって ください。 | Qua cầu rồi rẽ phải.
すこし あるくと、ひだりに みせが あります。 | Đi bộ một chút sẽ thấy quán ở bên trái.
みせへ くる とき、でんわを かけて ください。 | Khi tới quán, hãy gọi điện nhé.
あつい ときは、つめたい おちゃを のみましょう。 | Khi nóng, mình cùng uống trà lạnh nhé.
! Qua cầu thì rẽ trái. | x
! Quán nằm bên trái đường. | o
! Khi tới thì nên gọi điện. | o
#24
@h:すてきな かばんですね。 / m:あねが くれました。
? Ai cho bạn cái túi? | *Chị gái | Hana | Mẹ
@s:ひっこしは だれが てつだいましたか。 / m:ともだちに てつだって もらいました。
? Ai giúp bạn chuyển nhà? | Gia đình | Tự làm | *Bạn bè
@h:おばあさんの たんじょうびに なにを しますか。 / m:ケーキを つくって あげます。
? Bạn sẽ làm gì cho bà? | Mua hoa | *Làm bánh | Hát
= みんなに ありがとう | Cảm ơn mọi người
にほんへ きた とき、みんなが たすけて くれました。 | Khi mình tới Nhật, mọi người đã giúp đỡ mình.
ハナさんは まちを あんないして くれました。 | Hana dẫn mình đi xem thành phố.
やまださんに にほんごを おしえて もらいました。 | Mình được chị Yamada dạy tiếng Nhật.
わたしは ハナさんに ベトナムの りょうりを つくって あげました。 | Mình nấu món Việt cho Hana.
ハナさんは はなを くれました。 | Hana tặng mình hoa.
! Hana dẫn người viết đi xem thành phố. | o
! Người viết dạy chị Yamada tiếng Nhật. | x
! Hana nấu món Việt cho người viết. | x
#25
@h:あした あめが ふったら、どう しますか。 / m:うちで ほんを よみます。
? Nếu mai mưa bạn sẽ làm gì? | Vẫn đi chơi | *Ở nhà đọc sách | Đi xem phim
@s:おかねが たくさん あったら、なにを したいですか。 / m:ちいさい みせを つくりたいです。
? Nếu có nhiều tiền bạn muốn gì? | *Mở quán nhỏ | Mua xe | Đi du lịch
@h:いそがしくても、まいにち べんきょうしますか。 / m:ええ、いそがしくても します。
? Khi bận thì bạn thế nào? | Nghỉ học | Học bù cuối tuần | *Vẫn học mỗi ngày
= また あいましょう | Hẹn gặp lại
もうすぐ くにへ かえります。 | Mình sắp về nước.
くにへ かえったら、にほんごの せんせいに なりたいです。 | Về nước rồi, mình muốn làm giáo viên tiếng Nhật.
とおくても、ハナさんは ともだちです。 | Dù xa, Hana vẫn là bạn mình.
じかんが あったら、ベトナムへ あそびに きて ください。 | Nếu có thời gian, hãy sang Việt Nam chơi nhé.
みなさん、いろいろ おせわに なりました。 | Cảm ơn mọi người đã giúp đỡ mình nhiều.
! Người viết muốn làm giáo viên tiếng Nhật. | o
! Người viết sẽ ở lại Nhật mãi. | x
! Người viết mời Hana sang Việt Nam chơi. | o
`);
