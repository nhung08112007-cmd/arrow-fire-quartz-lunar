/* HỘI THOẠI DÀI và VỞ BÀI TẬP cho bài 1–25: tự soạn, cùng dạng bài và ngữ pháp với giáo trình nhưng KHÔNG chép câu trong sách.
   #n · ~tên hội thoại | nghĩa · người:câu | nghĩa (h Hana, m Bạn, s cô Yamada, d bác sĩ, c nhân viên)
   + câu có {đáp án} hoặc {cách 1/cách 2} | nghĩa · = câu tiếng Việt | đáp án kana [/ đáp án khác] */
const VO = (t => {
  const out = {}; let L;
  t.trim().split('\n').forEach(r => {
    const c = r[0], b = r.slice(1).split(' | ').map(x => x.trim());
    if (c === '#') L = out[+r.slice(1)] = { t: null, d: [], f: [], w: [] };
    else if (c === '~') L.t = b; else if (c === '+') L.f.push(b); else if (c === '=') L.w.push([b[0], b[1].split(' / ')]);
    else { const [j, v] = r.slice(2).split(' | '); L.d.push([{ h: 'hana', m: 'me', s: 'sensei', d: 'sensei', c: 'clerk' }[c], j, v, { m: 'Lan', d: 'Bác sĩ' }[c]]); }
  });
  return out;
})(`
#1
~みせの あたらしい ひと | Người mới ở quán
h:はじめまして。ハナです。 | Rất vui được gặp. Mình là Hana.
m:はじめまして。ランです。ベトナムから きました。 | Rất vui được gặp. Mình là Lan. Mình đến từ Việt Nam.
h:ランさんは がくせいですか。 | Lan là học sinh à?
m:はい、がくせいです。ハナさんも がくせいですか。 | Vâng, mình là học sinh. Hana cũng là học sinh à?
h:いいえ、わたしは がくせいじゃ ありません。かいしゃいんです。 | Không, mình không phải học sinh. Mình là nhân viên công ty.
m:あの かたは どなたですか。 | Vị kia là ai vậy?
h:やまださんです。にほんごの せんせいです。 | Là cô Yamada. Cô giáo tiếng Nhật.
m:そうですか。どうぞ よろしく おねがいします。 | Vậy à. Rất mong được giúp đỡ.
+わたし{は} ランです。 | Mình là Lan.
+ハナさんは がくせいじゃ {ありません}。 | Hana không phải học sinh.
+ミンさんは がくせいです。ランさん{も} がくせいです。 | Minh là học sinh. Lan cũng là học sinh.
+やまださんは さくらだいがく{の} せんせいです。 | Cô Yamada là giáo viên trường đại học Sakura.
+あの かたは {どなた/だれ}ですか。……やまださんです。 | Vị kia là ai? – Là cô Yamada.
+ミンさんは {なんさい/おいくつ}ですか。……20さいです。 | Minh bao nhiêu tuổi? – 20 tuổi.
=Tôi là nhân viên công ty. | わたしは かいしゃいんです
=Hana không phải là giáo viên. | ハナさんは せんせいじゃ ありません / ハナさんは せんせいでは ありません
=Lan là học sinh phải không? | ランさんは がくせいですか
#2
~それは なんですか | Cái đó là gì vậy
h:ランさん、それは なんですか。 | Lan ơi, cái đó là gì vậy?
m:これですか。これは てちょうです。 | Cái này á? Đây là sổ tay.
h:これも ランさんの てちょうですか。 | Cái này cũng là sổ tay của Lan à?
m:いいえ、それは わたしのじゃ ありません。せんせいのです。 | Không, cái đó không phải của mình. Của cô giáo.
h:あの かばんは だれのですか。 | Cái cặp kia của ai?
m:あれは わたしのです。 | Cái kia là của mình.
h:そうですか。あの、これ、どうぞ。 | Vậy à. À, cái này tặng bạn.
m:え、なんですか。……ああ、チョコレート！ ありがとう ございます。 | Ơ, gì vậy? … A, sô-cô-la! Cảm ơn bạn.
+これは にほんご{の} ほんです。 | Đây là sách tiếng Nhật.
+{この} かさは わたしのです。 (cái ô này) | Cái ô này là của mình.
+それは {なん}ですか。……とけいです。 | Đó là gì? – Đồng hồ.
+あの かばんは {だれの}ですか。……ハナさんのです。 | Cái cặp kia của ai? – Của Hana.
+これは えんぴつです{か}、ボールペンです{か}。 | Đây là bút chì hay bút bi?
+{それ}は せんせいの じしょですか。……はい、これは せんせいのです。 | Đó là từ điển của cô giáo à? – Vâng, đây là của cô giáo.
=Kia là xe ô tô của tôi. | あれは わたしの くるまです
=Quyển sách này là của Hana. | この ほんは ハナさんのです
=Đó là tạp chí gì? | それは なんの ざっしですか
#3
~デパートで | Ở trung tâm thương mại
c:いらっしゃいませ。 | Xin mời vào.
m:すみません。とけいうりばは どこですか。 | Xin lỗi, quầy đồng hồ ở đâu ạ?
c:4かいです。エレベーターは あちらです。 | Ở tầng 4. Thang máy ở phía kia ạ.
m:すみません。その とけいを みせて ください。 | Xin lỗi, cho tôi xem cái đồng hồ đó.
c:はい、どうぞ。 | Vâng, mời xem.
m:これは どこの とけいですか。 | Đây là đồng hồ của nước nào?
c:にほんの とけいです。 | Đồng hồ Nhật ạ.
m:いくらですか。……じゃ、これを ください。 | Bao nhiêu tiền? … Vậy lấy cho tôi cái này.
+{ここ}は しょくどうです。 (chỗ này) | Đây là nhà ăn.
+トイレは {どこ/どちら}ですか。……あそこです。 | Nhà vệ sinh ở đâu? – Ở đằng kia.
+この くつは {いくら}ですか。……5,000えんです。 | Đôi giày này bao nhiêu? – 5.000 yên.
+これは {どこの} カメラですか。……にほんのです。 | Đây là máy ảnh nước nào? – Của Nhật.
+じむしょは {なんがい}ですか。……3がいです。 | Văn phòng ở tầng mấy? – Tầng 3.
+じゃ、これ{を} ください。 | Vậy lấy cho tôi cái này.
=Nhà vệ sinh ở đằng kia. | トイレは あそこです / トイレは あちらです
=Đất nước của bạn là nước nào? | おくには どちらですか
=Cái ô này giá 2.000 yên. | この かさは 2000えんです
#4
~でんわ | Gọi điện thoại
c:はい、ひまわり びじゅつかんです。 | A lô, bảo tàng mỹ thuật Himawari xin nghe.
m:すみません。そちらは なんじから なんじまでですか。 | Xin lỗi, bên đó mở từ mấy giờ đến mấy giờ?
c:10じから 5じまでです。 | Từ 10 giờ đến 5 giờ.
m:やすみは なんようびですか。 | Nghỉ thứ mấy ạ?
c:げつようびです。 | Thứ Hai ạ.
m:そうですか。きのうは やすみでしたか。 | Vậy à. Hôm qua có nghỉ không ạ?
c:いいえ、きのうは やすみじゃ ありませんでした。 | Không, hôm qua không nghỉ ạ.
m:わかりました。どうも ありがとう ございました。 | Tôi hiểu rồi. Cảm ơn nhiều.
+わたしは まいあさ 6じ{に} おきます。 | Mỗi sáng mình dậy lúc 6 giờ.
+ぎんこうは 9じ{から} 3じ{まで}です。 | Ngân hàng mở từ 9 giờ đến 3 giờ.
+きのう べんきょう{しました}。 | Hôm qua mình đã học.
+けさ はたらき{ませんでした}。 | Sáng nay mình đã không làm việc.
+やすみは どようび{と} にちようびです。 | Ngày nghỉ là thứ Bảy và Chủ nhật.
+いま {なんじ}ですか。……4じはんです。 | Bây giờ là mấy giờ? – 4 giờ rưỡi.
=Tối qua tôi ngủ lúc 11 giờ. | きのうの ばん 11じに ねました
=Tôi làm việc từ thứ Hai đến thứ Sáu. | げつようびから きんようびまで はたらきます
=Ngày mai tôi không học. | あした べんきょうしません
#5
~えきで | Ở nhà ga
m:すみません。きょうとまで いくらですか。 | Xin lỗi, đến Kyoto bao nhiêu tiền?
h:560えんです。 | 560 yên.
m:なんばんせんですか。 | Đường ray số mấy ạ?
h:5ばんせんです。わたしも きょうとへ いきます。 | Đường ray số 5. Mình cũng đi Kyoto.
m:そうですか。ひとりで いきますか。 | Vậy à. Bạn đi một mình à?
h:いいえ、ともだちと いきます。 | Không, mình đi với bạn.
m:この でんしゃは きょうとへ いきますか。 | Tàu này có đi Kyoto không?
h:いいえ、いきません。つぎの でんしゃです。 | Không. Chuyến sau cơ.
+あした とうきょう{へ/に} いきます。 | Ngày mai mình đi Tokyo.
+バス{で} だいがくへ いきます。 | Mình đi xe buýt tới trường.
+かぞく{と} にほんへ きました。 | Mình đến Nhật với gia đình.
+{いつ} くにへ かえりますか。……らいねん かえります。 | Khi nào bạn về nước? – Sang năm.
+きのう どこ{も/へも} いきませんでした。 | Hôm qua mình không đi đâu cả.
+えきから {あるいて} かえりました。 (đi bộ) | Mình đi bộ từ ga về.
=Tôi đi siêu thị bằng xe đạp. | じてんしゃで スーパーへ いきます
=Tuần trước tôi về nước. | せんしゅう くにへ かえりました
=Bạn đi với ai? | だれと いきますか
#6
~どようびの やくそく | Hẹn thứ Bảy
h:ランさん、どようび なにを しますか。 | Lan ơi, thứ Bảy bạn làm gì?
m:うちで ほんを よみます。ハナさんは。 | Mình đọc sách ở nhà. Còn Hana?
h:わたしは こうえんで しゃしんを とります。いっしょに いきませんか。 | Mình chụp ảnh ở công viên. Đi cùng không?
m:ええ、いいですね。なんじに あいますか。 | Ừ, hay đấy. Mấy giờ gặp?
h:10じに えきで あいましょう。 | 10 giờ gặp ở ga nhé.
m:わかりました。ひるごはんは どう しますか。 | Mình biết rồi. Bữa trưa thì sao?
h:こうえんの レストランで たべましょう。 | Mình ăn ở nhà hàng trong công viên nhé.
m:いいですね。じゃ、また どようびに。 | Hay đấy. Vậy hẹn thứ Bảy nhé.
+まいあさ パン{を} たべます。 | Mỗi sáng mình ăn bánh mì.
+デパート{で} シャツを かいました。 | Mình đã mua áo sơ mi ở trung tâm thương mại.
+いっしょに おちゃを のみ{ませんか}。……ええ、いいですね。 | Uống trà cùng không? – Ừ, hay đấy.
+ちょっと やすみ{ましょう}。 | Mình nghỉ một chút nhé.
+けさ {なにも} たべませんでした。 (không gì cả) | Sáng nay mình không ăn gì cả.
+えき{で} ともだち{に/と} あいました。 | Mình gặp bạn ở ga.
=Tôi uống cà phê ở nhà. | うちで コーヒーを のみます
=Chủ nhật bạn đã làm gì? | にちようび なにを しましたか
=Cùng xem phim với tôi không? | いっしょに えいがを みませんか
#7
~ハナさんの うち | Nhà Hana
m:ごめんください。 | Có ai ở nhà không ạ?
h:いらっしゃい。どうぞ あがって ください。 | Chào bạn, mời vào nhà.
m:しつれいします。これ、ベトナムの おかしです。 | Mình xin phép. Đây là bánh kẹo Việt Nam.
h:わあ、ありがとう ございます。 | Ôi, cảm ơn bạn.
m:すてきな コップですね。 | Cái cốc đẹp nhỉ.
h:たんじょうびに あねに もらいました。 | Mình được chị tặng hôm sinh nhật.
m:もう ばんごはんを たべましたか。 | Bạn ăn tối chưa?
h:いいえ、まだです。いっしょに たべましょう。 | Chưa. Mình cùng ăn nhé.
+はし{で} すしを たべます。 | Mình ăn sushi bằng đũa.
+ハナさん{に} はなを あげました。 | Mình tặng hoa cho Hana.
+ちち{に/から} とけいを もらいました。 | Mình được bố cho đồng hồ.
+{もう} てがみを おくりましたか。……いいえ、{まだ}です。 | Bạn gửi thư chưa? – Chưa.
+「さようなら」は えいご{で} なんですか。 | “Sayounara” tiếng Anh là gì?
+わたしは ミンさんに にほんごを {おしえ}ます。 (dạy) | Mình dạy tiếng Nhật cho Minh.
=Tôi cho Hana mượn từ điển. | ハナさんに じしょを かします / ハナさんに じしょを かしました
=Tôi viết thư bằng tiếng Nhật. | にほんごで てがみを かきます
=Tôi đã học tiếng Nhật từ cô Yamada. | やまださんに にほんごを ならいました / やまださんから にほんごを ならいました
#8
~にほんの せいかつ | Cuộc sống ở Nhật
s:ランさん、にほんの せいかつは どうですか。 | Lan ơi, cuộc sống ở Nhật thế nào?
m:まいにち とても たのしいです。 | Ngày nào cũng rất vui ạ.
s:そうですか。べんきょうは どうですか。 | Vậy à. Việc học thì sao?
m:むずかしいですが、おもしろいです。 | Khó nhưng thú vị ạ.
s:ランさんの まちは どんな まちですか。 | Thành phố của Lan là thành phố thế nào?
m:にぎやかな まちです。そして、たべものが おいしいです。 | Là thành phố nhộn nhịp. Và đồ ăn ngon.
s:いま さむいですか。 | Bây giờ có lạnh không?
m:いいえ、あまり さむくないです。 | Không, không lạnh lắm ạ.
+ならは しずか{な} まちです。 | Nara là thành phố yên tĩnh.
+この ほんは おもしろ{くない}です。 (phủ định) | Quyển sách này không hay.
+ハナさんは げんき{です}か。 | Hana có khoẻ không?
+やまださんは {どんな} ひとですか。……しんせつな ひとです。 | Yamada là người thế nào? – Là người tử tế.
+この みせは やすいです。{そして}、おいしいです。 (và) | Quán này rẻ. Và ngon.
+にほんごは むずかしいです{が}、おもしろいです。 | Tiếng Nhật khó nhưng thú vị.
=Phòng của tôi không rộng lắm. | わたしの へやは あまり ひろくないです / わたしの へやは あまり おおきくないです
=Đây là chiếc xe mới. | これは あたらしい くるまです
=Hana xinh đẹp. | ハナさんは きれいです
#9
~コンサートの チケット | Vé hoà nhạc
h:ランさんは おんがくが すきですか。 | Lan có thích âm nhạc không?
m:ええ、だいすきです。 | Có, mình rất thích.
h:どんな おんがくが すきですか。 | Bạn thích loại nhạc nào?
m:ジャズが すきです。ハナさんは。 | Mình thích jazz. Còn Hana?
h:わたしもです。こんばん コンサートが あります。いっしょに いきませんか。 | Mình cũng vậy. Tối nay có hoà nhạc. Đi cùng không?
m:こんばんですか。こんばんは ちょっと……。 | Tối nay à? Tối nay thì hơi…
h:だめですか。 | Không được à?
m:すみません。あした テストが ありますから。 | Xin lỗi. Vì mai mình có bài kiểm tra.
+わたしは いぬ{が} すきです。 | Mình thích chó.
+ハナさんは うたが {じょうず}です。 (giỏi) | Hana hát hay.
+えいごが {よく/だいたい/すこし} わかります。 (một mức độ) | Mình hiểu tiếng Anh (rõ / đại khái / một chút).
+じかんが ありません{から}、タクシーで いきます。 | Vì không có thời gian nên mình đi taxi.
+{どうして} やすみましたか。……びょうきでしたから。 | Vì sao bạn nghỉ? – Vì mình ốm.
+おかねが {ぜんぜん/あまり} ありません。 | Mình (hoàn toàn / hầu như) không có tiền.
=Tôi không thích cá lắm. | わたしは さかなが あまり すきじゃ ありません / さかなが あまり すきじゃ ありません
=Vì bận nên tôi không đi. | いそがしいですから、いきません
=Bạn thích môn thể thao nào? | どんな スポーツが すきですか
#10
~ねこは どこですか | Con mèo đâu rồi
h:あれ？ ねこが いません。 | Ơ? Không thấy mèo đâu.
m:つくえの したに いませんか。 | Không ở dưới bàn à?
h:いいえ、いません。 | Không.
m:いすの うしろは どうですか。 | Sau ghế thì sao?
h:いいえ……。あ、はこの なかに なにか いますよ。 | Không… A, trong hộp có gì đó kìa.
m:あ、ねこです。ねこが 2ひき います。 | A, mèo. Có hai con mèo.
h:え、もう いっぴきは だれの ねこですか。 | Ơ, con còn lại của ai vậy?
m:となりの みせの ねこですよ。 | Mèo của quán bên cạnh đó.
+へやに テレビが {あります}。 | Trong phòng có ti vi.
+こうえんに こどもが {います}。 | Ở công viên có trẻ con.
+ぎんこうは えき{の} まえ{に} あります。 | Ngân hàng ở trước ga.
+はこの なかに {なに}が ありますか。……てがみが あります。 | Trong hộp có gì? – Có thư.
+つくえの うえに ほん{や} ペンなどが あります。 | Trên bàn có sách, bút và nhiều thứ khác.
+じむしょに {だれも} いません。 (không ai) | Văn phòng không có ai.
=Có con mèo ở dưới ghế. | いすの したに ねこが います
=Bưu điện ở cạnh siêu thị. | ゆうびんきょくは スーパーの となりに あります / ゆうびんきょくは スーパーの となりです
=Hana đang ở đâu? | ハナさんは どこに いますか
#11
~ゆうびんきょくで | Ở bưu điện
c:つぎの かた、どうぞ。 | Mời người tiếp theo.
m:これを ベトナムまで おねがいします。 | Cho tôi gửi cái này tới Việt Nam.
c:ふなびんですか、こうくうびんですか。 | Gửi đường biển hay đường hàng không ạ?
m:こうくうびんは どのくらい かかりますか。 | Đường hàng không mất bao lâu?
c:1しゅうかんぐらいです。 | Khoảng 1 tuần.
m:じゃ、こうくうびんで おねがいします。それから、きってを 5まい ください。 | Vậy cho tôi gửi đường hàng không. Và cho tôi 5 con tem.
c:はい。ぜんぶで 3,400えんです。 | Vâng. Tổng cộng 3.400 yên.
m:はい、おねがいします。 | Vâng, đây ạ.
+りんごを {みっつ} ください。 (3 quả) | Cho tôi 3 quả táo.
+きってを 5{まい} かいました。 | Mình đã mua 5 con tem.
+かぞくは 4{にん}です。 | Gia đình mình có 4 người.
+にほんごを {どのくらい} べんきょうしましたか。……1ねんです。 | Bạn học tiếng Nhật bao lâu rồi? – 1 năm.
+いっしゅうかん{に} 2かい テニスを します。 | Mình chơi tennis 2 lần một tuần.
+やすみは 1ねんに 10か{だけ}です。 (chỉ) | Ngày nghỉ chỉ có 10 ngày một năm.
=Tôi có hai em trai. | おとうとが ふたり います
=Từ nhà đến ga mất 20 phút. | うちから えきまで 20ぷん かかります
=Lớp có 10 học sinh. | クラスに がくせいが 10にん います
#12
~なつと ふゆと | Mùa hè và mùa đông
s:ランさん、やすみは どうでしたか。 | Lan ơi, kỳ nghỉ thế nào?
m:とても たのしかったです。やまへ いきました。 | Rất vui ạ. Em đã đi núi.
s:てんきは よかったですか。 | Thời tiết có đẹp không?
m:いいえ、あまり よくなかったです。でも、さむくなかったです。 | Không, không đẹp lắm ạ. Nhưng không lạnh.
s:ランさんは なつと ふゆと どちらが すきですか。 | Lan thích mùa hè hay mùa đông hơn?
m:ふゆの ほうが すきです。 | Em thích mùa đông hơn ạ.
s:にほんの たべもので なにが いちばん すきですか。 | Trong các món Nhật em thích gì nhất?
m:すきやきが いちばん すきです。 | Em thích sukiyaki nhất ạ.
+きのうは あめ{でした}。 | Hôm qua trời mưa.
+りょこうは たのし{かった}です。 (quá khứ) | Chuyến đi vui.
+きのうは あつ{くなかった}です。 (phủ định quá khứ) | Hôm qua không nóng.
+でんしゃは バス{より} はやいです。 | Tàu điện nhanh hơn xe buýt.
+いぬと ねこと {どちら}が すきですか。 | Bạn thích chó hay mèo hơn?
+1ねんで 8がつが {いちばん} あついです。 | Trong một năm tháng 8 nóng nhất.
=Bài kiểm tra hôm qua khó. | きのうの テストは むずかしかったです
=Tôi thích trà hơn. | おちゃの ほうが すきです
=Tokyo lớn hơn Kyoto. | とうきょうは きょうとより おおきいです
#13
~なにを たべますか | Ăn gì đây
h:おなかが すきましたね。 | Đói bụng nhỉ.
m:ええ。なにか たべたいですね。 | Ừ. Muốn ăn gì đó ghê.
h:あの みせへ いきませんか。 | Vào quán kia không?
m:いいですね。……ハナさんは なにを たべますか。 | Hay đấy. … Hana ăn gì?
h:わたしは てんぷらが たべたいです。 | Mình muốn ăn tempura.
m:わたしは うどんに します。 | Mình chọn udon.
c:ごちゅうもんは。 | Quý khách gọi món gì ạ?
h:てんぷらと うどんを おねがいします。 | Cho chúng tôi tempura và udon.
+わたしは あたらしい くつが {ほしい}です。 | Mình muốn có đôi giày mới.
+にほんで はたらき{たい}です。 | Mình muốn làm việc ở Nhật.
+なに{も} たべたくないです。 | Mình không muốn ăn gì cả.
+デパートへ プレゼントを かい{に} いきます。 | Mình đi trung tâm thương mại để mua quà.
+つかれましたから、やすみ{たい}です。 | Mình mệt nên muốn nghỉ.
+にほんへ けいざいの べんきょう{に} きました。 | Mình đến Nhật để học kinh tế.
=Tôi muốn xem phim Nhật. | にほんの えいがが みたいです / にほんの えいがを みたいです
=Tôi đi bưu điện để gửi hành lý. | ゆうびんきょくへ にもつを おくりに いきます
=Bây giờ bạn muốn có gì nhất? | いま なにが いちばん ほしいですか
#14
~タクシーで | Trên xe taxi
m:みどりまちまで おねがいします。 | Cho tôi tới Midori-machi.
c:はい。 | Vâng.
m:すみません。あの しんごうを みぎへ まがって ください。 | Xin lỗi, rẽ phải ở đèn giao thông kia giúp tôi.
c:みぎですね。 | Bên phải nhỉ.
m:ええ。いそいで いますから、ちかい みちで おねがいします。 | Vâng. Tôi đang vội nên cho đi đường gần nhé.
c:まっすぐですか。 | Đi thẳng ạ?
m:ええ、まっすぐ いって ください。……あの はなやの まえで とめて ください。 | Vâng, đi thẳng. … Dừng trước hàng hoa kia giúp tôi.
c:はい。1,800えんです。 | Vâng. 1.800 yên.
+すみませんが、ペンを {かして} ください。 (cho mượn) | Xin lỗi, cho tôi mượn bút.
+ちょっと {まって} ください。 (đợi) | Chờ một chút.
+ハナさんは いま ほんを {よんで} います。 (đọc) | Hana đang đọc sách.
+にもつを もち{ましょうか}。……ええ、おねがいします。 | Để tôi mang hành lý giúp nhé? – Vâng, nhờ bạn.
+いま あめが {ふって} います。 (mưa rơi) | Trời đang mưa.
+ゆっくり {はなして} ください。 (nói) | Hãy nói chậm thôi.
=Hãy viết tên ở đây. | ここに なまえを かいて ください
=Bây giờ tôi đang ăn cơm. | いま ごはんを たべて います
=Để tôi mở cửa sổ nhé? | まどを あけましょうか
#15
~かぞくの しゃしん | Ảnh gia đình
h:この しゃしん、みても いいですか。 | Mình xem tấm ảnh này được không?
m:ええ、どうぞ。わたしの かぞくです。 | Ừ, mời bạn. Gia đình mình đấy.
h:ごかぞくは どこに すんで いますか。 | Gia đình bạn sống ở đâu?
m:ハノイに すんで います。 | Sống ở Hà Nội.
h:おにいさんは けっこんして いますか。 | Anh bạn kết hôn chưa?
m:いいえ、どくしんです。ぎんこうで はたらいて います。 | Chưa, độc thân. Anh làm ở ngân hàng.
h:いもうとさんは。 | Còn em gái?
m:だいがくで にほんごを べんきょうして います。 | Đang học tiếng Nhật ở đại học.
+ここで しゃしんを とって{も} いいですか。 | Chụp ảnh ở đây được không?
+ここに くるまを とめて{は} いけません。 | Không được đỗ xe ở đây.
+わたしは おおさか{に} すんで います。 | Mình sống ở Osaka.
+やまださんは {けっこんして} います。 (đã kết hôn) | Yamada đã kết hôn.
+ミンさんの でんわばんごうを {しって} いますか。 (biết) | Bạn có biết số điện thoại của Minh không?
+あには ぎんこうで {はたらいて} います。 (làm việc) | Anh mình làm ở ngân hàng.
=Tôi ngồi đây được không? | ここに すわっても いいですか
=Không được hút thuốc ở đây. | ここで たばこを すっては いけません
=Tôi đang sống ở Tokyo. | とうきょうに すんで います
#16
~ぎんこうの きかい | Máy ở ngân hàng
m:すみません。つかいかたを おしえて ください。 | Xin lỗi, chỉ giúp tôi cách dùng.
c:はい。まず ここに カードを いれて ください。 | Vâng. Trước hết cho thẻ vào đây.
m:はい。いれました。 | Vâng, cho vào rồi.
c:つぎに あんしょうばんごうを おして、「かくにん」を おして ください。 | Tiếp theo ấn mã số bí mật rồi ấn “xác nhận”.
m:「かくにん」を おしてから、どう しますか。 | Ấn “xác nhận” xong thì làm gì?
c:きんがくを おして、カードと おかねを とって ください。 | Ấn số tiền rồi lấy thẻ và tiền.
m:わかりました。かんたんですね。 | Tôi hiểu rồi. Đơn giản nhỉ.
c:ええ。はやくて、べんりですよ。 | Vâng. Nhanh và tiện lắm ạ.
+あさ {おきて}、かおを あらって、ごはんを たべます。 (dậy) | Sáng mình dậy, rửa mặt rồi ăn cơm.
+しごとが おわって{から}、のみに いきます。 | Xong việc rồi mình đi uống.
+この へやは ひろ{くて}、あかるいです。 | Phòng này rộng và sáng.
+ハナさんは きれい{で}、しんせつです。 | Hana xinh và tốt bụng.
+ランさんは かみ{が} ながいです。 | Lan tóc dài.
+だいがくまで {どうやって} いきますか。 | Đến trường đại học đi bằng cách nào?
=Tôi về nhà rồi ăn cơm. | うちへ かえって、ごはんを たべます
=Tắm vòi sen xong tôi đi ngủ. | シャワーを あびてから、ねます
=Quán này rẻ và ngon. | この みせは やすくて、おいしいです
#17
~びょういんで | Ở bệnh viện
d:どう しましたか。 | Bạn bị sao vậy?
m:きのうから のどが いたくて、ねつも あります。 | Từ hôm qua em đau họng, lại sốt nữa.
d:くちを あけて ください。……かぜですね。 | Há miệng ra nào. … Cảm rồi.
m:あした かいしゃへ いっても いいですか。 | Mai em đi làm được không ạ?
d:いいえ、2、3にち やすまなければ なりません。 | Không, phải nghỉ 2, 3 ngày.
m:くすりは いつ のみますか。 | Thuốc uống khi nào ạ?
d:しょくじの あとで のんで ください。おさけは のまないで ください。 | Uống sau bữa ăn. Đừng uống rượu nhé.
m:はい、わかりました。ありがとう ございました。 | Vâng, em hiểu rồi. Cảm ơn bác sĩ.
+ここで しゃしんを {とらないで} ください。 (đừng chụp) | Xin đừng chụp ảnh ở đây.
+パスポートを {みせなければ} なりません。 (phải cho xem) | Phải cho xem hộ chiếu.
+あした {こなくても} いいです。 (không cần đến) | Ngày mai không cần đến.
+レポートは きんようび{までに} だして ください。 | Hãy nộp báo cáo trước thứ Sáu.
+{しんぱいしないで} ください。だいじょうぶです。 (đừng lo) | Đừng lo. Không sao đâu.
+どう しましたか。……あたま{が} いたいです。 | Bị sao vậy? – Tôi đau đầu.
=Phải uống thuốc. | くすりを のまなければ なりません
=Đừng quên hộ chiếu. | パスポートを わすれないで ください
=Không cần cởi giày. | くつを ぬがなくても いいです
#18
~しゅみは なんですか | Sở thích của bạn là gì
s:ランさんの しゅみは なんですか。 | Sở thích của Lan là gì?
m:りょうりを つくる ことです。 | Là nấu ăn ạ.
s:へえ、どんな りょうりを つくる ことが できますか。 | Ồ, em nấu được món gì?
m:ベトナムの りょうりを つくる ことが できます。 | Em nấu được món Việt ạ.
s:いいですね。にほんの りょうりは どうですか。 | Hay quá. Món Nhật thì sao?
m:まだ できません。にほんごの ほんを よんで、つくりたいです。 | Chưa ạ. Em muốn đọc sách tiếng Nhật rồi nấu.
s:じゃ、くにへ かえる まえに、うちへ ならいに きて ください。 | Vậy trước khi về nước, đến nhà cô học nhé.
m:ほんとうですか。ありがとう ございます。 | Thật ạ? Em cảm ơn cô.
+わたしは ピアノを {ひく} ことが できます。 (chơi) | Mình chơi được piano.
+しゅみは えいがを みる {こと}です。 | Sở thích là xem phim.
+ねる {まえに}、はを みがきます。 | Trước khi ngủ mình đánh răng.
+しょくじ{の} まえに、てを あらいます。 | Trước bữa ăn mình rửa tay.
+ここで おかねを {かえる} ことが できます。 (đổi) | Ở đây đổi tiền được.
+ハナさんは にほんご{が} できます。 | Hana biết tiếng Nhật.
=Tôi có thể đọc chữ Hán. | かんじを よむ ことが できます
=Sở thích của tôi là chụp ảnh. | わたしの しゅみは しゃしんを とる ことです / しゅみは しゃしんを とる ことです
=Trước khi đến Nhật tôi đã học tiếng Nhật. | にほんへ くる まえに、にほんごを べんきょうしました
#19
~ダイエット | Ăn kiêng
h:ケーキ、たべませんか。 | Ăn bánh ngọt không?
m:いいえ、けっこうです。きのうから ダイエットを して います。 | Thôi, mình không ăn. Mình ăn kiêng từ hôm qua.
h:え、ダイエットを した ことが ありますか。 | Ơ, bạn từng ăn kiêng chưa?
m:はい、なんかいも あります。りんごだけ たべたり、みずだけ のんだり しました。 | Rồi, nhiều lần lắm. Nào là chỉ ăn táo, nào là chỉ uống nước.
h:それは からだに よくないですよ。 | Thế không tốt cho cơ thể đâu.
m:そうですね。すぐ つかれました。 | Đúng vậy. Mình mệt ngay.
h:いっしょに さんぽしたり、およいだり しましょう。 | Mình cùng đi dạo, bơi lội nhé.
m:いいですね。……やっぱり ケーキを ひとつ ください。 | Hay đấy. … Thôi cho mình một miếng bánh vậy.
+にほんへ {いった} ことが あります。 (đi) | Mình từng đến Nhật.
+すもうを みた ことが {ありません}。 | Mình chưa từng xem sumo.
+にちようびは ほんを {よんだり}、テレビを {みたり} します。 (đọc / xem) | Chủ nhật mình đọc sách, xem ti vi.
+さむ{く} なりました。 | Trời đã trở lạnh.
+にほんごが じょうず{に} なりました。 | Tiếng Nhật đã giỏi lên.
+あには いしゃ{に} なりました。 | Anh mình đã trở thành bác sĩ.
=Tôi từng ăn sushi. | すしを たべた ことが あります
=Trời đã ấm lên. | あたたかく なりました
=Ngày nghỉ tôi dọn dẹp, giặt giũ. | やすみの ひは そうじしたり、せんたくしたり します
#20
~なつやすみ、どう する？ | Nghỉ hè làm gì?
h:なつやすみ、くにへ かえる？ | Nghỉ hè có về nước không?
m:ううん。かえりたいけど、おかねが ない。 | Không. Muốn về nhưng không có tiền.
h:そう。じゃ、いっしょに ふじさんに のぼらない？ | Vậy à. Thế cùng leo núi Phú Sĩ không?
m:いいね。いつ いく？ | Hay đấy. Khi nào đi?
h:8がつの はじめは どう？ | Đầu tháng 8 thì sao?
m:うん、だいじょうぶ。ハナは のぼった こと ある？ | Ừ, được. Hana từng leo chưa?
h:うん、いちど ある。すごく きれいだったよ。 | Ừ, một lần rồi. Đẹp lắm.
m:そう。たのしみだね。 | Vậy à. Háo hức ghê.
+あした いきます。→ あした {いく}。 | Mai mình đi.
+きのう みませんでした。→ きのう {みなかった}。 | Hôm qua mình không xem.
+きょうは いそがしくないです。→ きょうは {いそがしくない}。 | Hôm nay không bận.
+きのうは あめでした。→ きのうは {あめだった}。 | Hôm qua trời mưa.
+いま べんきょうして います。→ いま べんきょうして {いる}。 | Đang học.
+おかねが ありません。→ おかねが {ない}。 | Không có tiền.
=(thân mật) Ngày mai rảnh không? | あした ひま
=(thân mật) Hôm qua mình đã gặp Hana. | きのう ハナに あった / きのう ハナさんに あった
=(thân mật) Mình không uống cà phê. | コーヒーは のまない / コーヒーを のまない
#21
~しあいは どうですか | Trận đấu thế nào
h:ひさしぶりですね。いっしょに おちゃでも のみませんか。 | Lâu quá nhỉ. Uống trà hay gì đó không?
m:いいですね。……あ、こんばん サッカーの しあいが ありますよ。 | Hay đấy. … À, tối nay có trận bóng đá đấy.
h:にほんと ベトナムですね。どちらが かつと おもいますか。 | Nhật với Việt Nam nhỉ. Bạn nghĩ bên nào thắng?
m:もちろん ベトナムが かつと おもいます。 | Tất nhiên mình nghĩ Việt Nam thắng.
h:そうですか。にほんも つよいですよ。 | Vậy à. Nhật cũng mạnh đấy.
m:ええ、おもしろい しあいに なるでしょう。 | Ừ, chắc sẽ là trận hay.
h:ミンさんも みると いって いました。 | Minh cũng nói là sẽ xem.
m:じゃ、みんなで みましょう。 | Vậy mọi người cùng xem nhé.
+あした あめが {ふる} と おもいます。 (mưa rơi) | Mình nghĩ mai trời mưa.
+ミンさんは もう かえった{と} おもいます。 | Mình nghĩ Minh đã về rồi.
+ハナさんは あした やすむ{と} いいました。 | Hana nói mai nghỉ.
+にほんは べんり{だ}と おもいます。 | Mình nghĩ nước Nhật tiện lợi.
+あした パーティーに いく{でしょう}？……ええ。 | Mai bạn đi tiệc chứ? – Ừ.
+かいぎ{で} なにか いけんを いいましたか。 | Bạn có nêu ý kiến gì ở cuộc họp không?
=Tôi nghĩ tiếng Nhật thú vị. | にほんごは おもしろいと おもいます
=Hana nói là bận. | ハナさんは いそがしいと いいました
=Tôi nghĩ cô giáo không đến. | せんせいは こないと おもいます
#22
~へやを さがして います | Đang tìm phòng
c:どんな へやを さがして いますか。 | Quý khách tìm phòng thế nào ạ?
m:えきから ちかくて、にほんごを べんきょうする へやが ある うちが いいです。 | Tôi muốn nhà gần ga và có phòng để học tiếng Nhật.
c:こちらは どうですか。せんげつ できた アパートです。 | Chỗ này thì sao ạ? Căn hộ xây xong tháng trước.
m:いいですね。ここは なんですか。 | Đẹp nhỉ. Đây là chỗ gì?
c:ふとんを いれる ところです。 | Là chỗ để chăn đệm ạ.
m:やちんは いくらですか。 | Tiền nhà bao nhiêu ạ?
c:6まんえんです。ペットを かって いる ひとも すんで います。 | 60.000 yên. Cũng có người nuôi thú cưng sống ở đây.
m:ねこが いる アパートですか。いいですね。みに いく じかんが ありますか。 | Căn hộ có mèo à? Thích quá. Có thời gian đi xem không ạ?
+これは わたしが {とった} しゃしんです。 (đã chụp) | Đây là ảnh mình chụp.
+めがねを {かけて いる} ひとは だれですか。 (đang đeo) | Người đeo kính là ai?
+ハナさん{が/の} つくった ケーキは おいしいです。 | Bánh Hana làm rất ngon.
+きょうは ほんを {よむ} じかんが ありません。 (đọc) | Hôm nay mình không có thời gian đọc sách.
+きのう {かった} くつは これです。 (đã mua) | Đôi giày mua hôm qua là đôi này.
+わたしが {すんで いる} まちは しずかです。 (đang sống) | Thành phố mình sống yên tĩnh.
=Người đang uống cà phê là Minh. | コーヒーを のんで いる ひとは ミンさんです
=Đây là quyển sách tôi mua hôm qua. | これは きのう かった ほんです
=Tôi có hẹn gặp bạn. | ともだちに あう やくそくが あります
#23
~としょかんへ いきたいです | Muốn tới thư viện
m:もしもし、ランです。としょかんへ いきたいですが……。 | A lô, Lan đây. Mình muốn tới thư viện…
h:いま どこですか。 | Bạn đang ở đâu?
m:えきの まえです。 | Trước ga.
h:えきを でると、おおきい みちが あります。まっすぐ いって ください。 | Ra khỏi ga là có đường lớn. Cứ đi thẳng.
m:はい。まっすぐですね。 | Vâng, đi thẳng nhỉ.
h:はしを わたると、みぎに としょかんが あります。 | Qua cầu là thấy thư viện bên phải.
m:ほんを かりる とき、カードが いりますか。 | Khi mượn sách có cần thẻ không?
h:ええ。はじめて いく ときは、パスポートを もって いって ください。 | Có. Lần đầu đi thì mang theo hộ chiếu nhé.
+ほんを {かりる} とき、カードが いります。 (mượn) | Khi mượn sách cần thẻ.
+ひま{な} とき、あそびに きて ください。 | Khi rảnh hãy đến chơi.
+こども{の} とき、よく かわで およぎました。 | Hồi nhỏ mình hay bơi ở sông.
+この ボタンを おす{と}、おつりが でます。 | Ấn nút này thì tiền thừa ra.
+うちへ {かえった} とき、「ただいま」と いいます。 (đã về tới) | Khi về tới nhà ta nói “tadaima”.
+つぎの かど{を} みぎへ まがって ください。 | Rẽ phải ở góc tiếp theo.
=Khi không biết đường, tôi xem bản đồ. | みちが わからない とき、ちずを みます
=Đi thẳng thì có nhà ga. | まっすぐ いくと、えきが あります
=Khi buồn ngủ tôi uống cà phê. | ねむい とき、コーヒーを のみます
#24
~ひっこしの てつだい | Giúp chuyển nhà
h:ランさん、ひっこしは もう おわりましたか。 | Lan ơi, chuyển nhà xong chưa?
m:ええ、にちようびに おわりました。 | Ừ, Chủ nhật xong rồi.
h:だれか てつだって くれましたか。 | Có ai giúp không?
m:ミンさんが くるまを かして くれました。 | Minh cho mình mượn xe.
h:にもつは ひとりで はこびましたか。 | Đồ đạc bạn tự chuyển à?
m:いいえ、ともだちに はこんで もらいました。 | Không, bạn mình chuyển giúp.
h:そうですか。みんなに なにか あげましたか。 | Vậy à. Bạn có cho mọi người gì không?
m:ええ、フォーを つくって あげました。 | Có, mình nấu phở cho mọi người.
+ハナさんは わたしに はなを {くれました}。 (đã cho tôi) | Hana tặng mình hoa.
+わたしは ハナさん{に} ほんを かして もらいました。 | Mình được Hana cho mượn sách.
+ミンさん{が} えきまで おくって くれました。 | Minh đã đưa mình tới ga.
+わたしは ミンさんに みちを おしえて {あげました}。 (đã làm cho) | Mình đã chỉ đường cho Minh.
+だれが {てつだって} くれましたか。 (giúp) | Ai đã giúp bạn?
+わたしは せんせいに かんじを {おしえて} もらいました。 (dạy) | Mình được cô giáo dạy chữ Hán.
=Mẹ gửi cho tôi áo len. | ははが セーターを おくって くれました / ははは セーターを おくって くれました
=Tôi được bạn sửa xe đạp cho. | ともだちに じてんしゃを なおして もらいました / ともだちに じてんしゃを しゅうりして もらいました
=Hana đã cho tôi sô-cô-la. | ハナさんは チョコレートを くれました / ハナさんが チョコレートを くれました
#25
~げんきでね | Giữ gìn sức khoẻ nhé
h:ランさん、くにへ かえったら、なにを しますか。 | Lan ơi, về nước rồi bạn làm gì?
m:にほんごの せんせいに なりたいです。 | Mình muốn làm giáo viên tiếng Nhật.
h:いいですね。いそがしくても、べんきょうを つづけて くださいね。 | Hay quá. Dù bận cũng tiếp tục học nhé.
m:はい。ハナさん、いろいろ おせわに なりました。 | Ừ. Hana, cảm ơn bạn đã giúp đỡ mình nhiều.
h:いいえ、わたしも たのしかったです。 | Không có gì, mình cũng vui lắm.
m:やすみが あったら、ぜひ ベトナムへ きて ください。 | Nếu có kỳ nghỉ, nhất định sang Việt Nam nhé.
h:ええ、ぜひ。ついたら、メールを くださいね。 | Ừ, nhất định. Đến nơi thì gửi mail nhé.
m:はい。どうぞ おげんきで。 | Ừ. Giữ gìn sức khoẻ nhé.
+あめが {ふったら}、いきません。 (nếu mưa) | Nếu mưa thì mình không đi.
+おかねが {あったら}、りょこうしたいです。 (nếu có) | Nếu có tiền mình muốn đi du lịch.
+あめが {ふっても}、いきます。 (dù mưa) | Dù mưa mình vẫn đi.
+たか{くても}、かいます。 | Dù đắt mình vẫn mua.
+ひま{だったら}、てつだって ください。 | Nếu rảnh thì giúp mình.
+10じに {なったら}、でかけましょう。 (khi đến) | Đến 10 giờ thì mình đi nhé.
=Nếu rẻ thì tôi mua. | やすかったら、かいます
=Dù ốm tôi vẫn đi làm. | びょうきでも、かいしゃへ いきます
=Nếu có thời gian tôi muốn đọc sách. | じかんが あったら、ほんを よみたいです
`);
