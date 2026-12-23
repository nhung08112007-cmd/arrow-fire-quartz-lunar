'use strict';
/* ===== Tuyến tàu N5 – từ vựng 25 ga, chia theo chủ đề =====
   Mỗi dòng: kana|kanji|hình|nghĩa|loại   (loại: 1,2,3 = nhóm động từ; i, na = tính từ)
   v = từ chính của ga, r = từ tham khảo theo chủ đề */
const N5V = {
1: { t: 'Con người và lời chào', v: `
わたし|私|🙋|tôi
わたしたち|私たち|👥|chúng tôi
あなた||🫵|bạn, anh, chị
あの ひと|あの人|👤|người kia
あの かた|あの方|🤵|vị kia (lịch sự)
だれ|誰|❓|ai
どなた||❓|vị nào (lịch sự)
みなさん|皆さん|👥|các bạn, mọi người
みんな||👥|mọi người, tất cả
ひと|人|🧍|người
ともだち|友達|👭|bạn bè
かれ|彼|👦|anh ấy, bạn trai
かのじょ|彼女|👧|cô ấy, bạn gái
おとこの ひと|男の人|👨|người đàn ông
おんなの ひと|女の人|👩|người phụ nữ
おとこの こ|男の子|👦|bé trai
おんなの こ|女の子|👧|bé gái
こども|子供|🧒|trẻ con
おとな|大人|🧑|người lớn
せんせい|先生|👩‍🏫|thầy, cô giáo
がくせい|学生|🧑‍🎓|học sinh, sinh viên
りゅうがくせい|留学生|🎒|du học sinh
かいしゃいん|会社員|🧑‍💼|nhân viên công ty
ぎんこういん|銀行員|🏦|nhân viên ngân hàng
いしゃ|医者|🧑‍⚕️|bác sĩ
けんきゅうしゃ|研究者|🔬|nhà nghiên cứu
なまえ|名前|📛|tên
なんさい|何歳|🎂|mấy tuổi
はじめまして|初めまして|🤝|rất vui được gặp bạn (lần đầu)
よろしく おねがいします|よろしくお願いします|🙇|mong được giúp đỡ
はい|||vâng, đúng
いいえ|||không
ええ|||vâng (thân mật)
そうです|||đúng vậy
そうですか|||vậy à
ちがいます|違います|❌|không phải, sai rồi|1
くに|国|🌏|đất nước
がいこく|外国|🌍|nước ngoài
どうも||🙏|cảm ơn; chào (ngắn gọn)
いって きます|行ってきます|👋|tôi đi đây
いって らっしゃい|行ってらっしゃい|👋|bạn đi nhé
ただいま||🏠|tôi về rồi đây
おかえりなさい|お帰りなさい|🏠|bạn về rồi à
おげんきですか|お元気ですか|👋|bạn khỏe không?`,
 rt: 'Quốc gia, người và tiếng', r: `
ベトナム||🇻🇳|Việt Nam
にほん|日本|🇯🇵|Nhật Bản
かんこく|韓国|🇰🇷|Hàn Quốc
ちゅうごく|中国|🇨🇳|Trung Quốc
タイ||🇹🇭|Thái Lan
インドネシア||🇮🇩|Indonesia
インド||🇮🇳|Ấn Độ
アメリカ||🇺🇸|Mỹ
イギリス||🇬🇧|Anh
フランス||🇫🇷|Pháp
ドイツ||🇩🇪|Đức
ロシア||🇷🇺|Nga
ベトナムじん|ベトナム人|🇻🇳|người Việt Nam
にほんご|日本語|🗾|tiếng Nhật
ベトナムご|ベトナム語|🗣️|tiếng Việt
えいご|英語|🔤|tiếng Anh` },
2: { t: 'Bàn học và túi xách', v: `
これ||👇|cái này
それ||👉|cái đó
あれ||☝️|cái kia
この 〜|||~ này
その 〜|||~ đó
あの 〜|||~ kia
なん|何|❓|cái gì
ほん|本|📖|sách
じしょ|辞書|📕|từ điển
ざっし|雑誌|📰|tạp chí
しんぶん|新聞|🗞️|báo
ノート||📓|vở
てちょう|手帳|📔|sổ tay
めいし|名刺|💳|danh thiếp
カード||💳|thẻ
えんぴつ|鉛筆|✏️|bút chì
ボールペン||🖊️|bút bi
まんねんひつ|万年筆|🖋️|bút máy
けしゴム|消しゴム|🧽|cục tẩy
はさみ||✂️|kéo
かみ|紙|📄|giấy
かばん|鞄|💼|cặp, túi
ポケット||👖|túi áo, túi quần
かぎ|鍵|🔑|chìa khóa
とけい|時計|⌚|đồng hồ
かさ|傘|☂️|cái ô
つくえ|机|🪑|cái bàn
いす|椅子|🪑|cái ghế
はこ|箱|📦|cái hộp
もの|物|📦|đồ vật
コンピューター||💻|máy vi tính
パソコン||💻|máy tính cá nhân
カメラ||📷|máy ảnh
しつもん|質問|🙋|câu hỏi
もんだい|問題|❔|câu hỏi, vấn đề
こたえ|答え|✅|câu trả lời
しゅくだい|宿題|📝|bài tập về nhà
しけん|試験|📝|kỳ thi
レポート||📄|báo cáo, bài luận
さくぶん|作文|📝|bài tập làm văn
ぶんしょう|文章|📄|đoạn văn
ページ||📃|trang
クラス||🏫|lớp`,
 rt: 'Đồ vật mang theo mỗi ngày', r: `
さいふ|財布|👛|ví
けいたいでんわ|携帯電話|📱|điện thoại di động
スマホ||📱|điện thoại thông minh
めがね|眼鏡|👓|kính mắt
ハンカチ||🧣|khăn tay
ティッシュ||🧻|khăn giấy
イヤホン||🎧|tai nghe
じゅうでんき|充電器|🔌|cục sạc
かがみ|鏡|🪞|gương
くし||💇|cái lược
すいとう|水筒|🧴|bình nước
ゆびわ|指輪|💍|nhẫn
ぼうし|帽子|🧢|mũ` },
3: { t: 'Bản đồ thị trấn', v: `
ここ||📍|chỗ này
そこ||📍|chỗ đó
あそこ||📍|chỗ kia
どこ||❓|ở đâu
こちら||👋|phía này (lịch sự)
そちら|||phía đó (lịch sự)
あちら|||phía kia (lịch sự)
どちら||❓|phía nào, ở đâu (lịch sự)
がっこう|学校|🏫|trường học
だいがく|大学|🎓|đại học
こうこう|高校|🏫|trường cấp ba
きょうしつ|教室|🏫|lớp học
しょくどう|食堂|🍽️|nhà ăn
じむしょ|事務所|🏢|văn phòng
かいぎしつ|会議室|👥|phòng họp
うけつけ|受付|🛎️|quầy lễ tân
ロビー||🛋️|sảnh
トイレ||🚻|nhà vệ sinh
おてあらい|お手洗い|🚻|nhà vệ sinh (lịch sự)
かいだん|階段|🪜|cầu thang
エレベーター||🛗|thang máy
エスカレーター||🛗|thang cuốn
ちか|地下|⬇️|tầng hầm, dưới đất
びょういん|病院|🏥|bệnh viện
ぎんこう|銀行|🏦|ngân hàng
ゆうびんきょく|郵便局|🏤|bưu điện
としょかん|図書館|📚|thư viện
びじゅつかん|美術館|🖼️|bảo tàng mỹ thuật
デパート||🏬|cửa hàng bách hóa
スーパー||🛒|siêu thị
みせ|店|🏪|cửa hàng
うりば|売り場|🏬|quầy bán
ほんや|本屋|📚|hiệu sách
きっさてん|喫茶店|☕|quán cà phê
こうえん|公園|🏞️|công viên
ホテル||🏨|khách sạn
とこや|床屋|💈|tiệm cắt tóc nam
びよういん|美容院|💇|tiệm làm tóc
たいしかん|大使館|🏛️|đại sứ quán
きた|北|⬆️|phía bắc
みなみ|南|⬇️|phía nam
ひがし|東|🌅|phía đông
にし|西|🌇|phía tây
まち|町|🏘️|thị trấn
ところ|所|📍|nơi, chỗ
いくら||💰|bao nhiêu tiền
〜えん|〜円|💴|~ yên
すみません||🙇|xin lỗi, làm phiền
〜を みせて ください|〜を見せてください|👀|cho tôi xem ~
〜を ください|||cho tôi (mua) ~
〜や|〜屋|🏪|tiệm ~`,
 rt: 'Trong tòa nhà và trung tâm mua sắm', r: `
いりぐち|入口|🚪|lối vào
でぐち|出口|🚪|lối ra
ひじょうぐち|非常口|🏃|cửa thoát hiểm
おくじょう|屋上|🏙️|sân thượng
ちゅうしゃじょう|駐車場|🅿️|bãi đỗ xe
かぐ|家具|🛋️|đồ nội thất
でんきせいひん|電気製品|🔌|đồ điện
おもちゃ||🧸|đồ chơi
しょっき|食器|🍽️|bát đĩa
ぶんぼうぐ|文房具|✏️|văn phòng phẩm
しょくひん|食品|🥫|thực phẩm
レジ||🧾|quầy thu ngân
あんないじょ|案内所|ℹ️|quầy hướng dẫn` },
4: { t: 'Đồng hồ và cuốn lịch', v: `
おきます|起きます|⏰|thức dậy|2
ねます|寝ます|😴|ngủ|2
はたらきます|働きます|💼|làm việc|1
やすみます|休みます|🛌|nghỉ|1
べんきょうします|勉強します|📚|học|3
おわります|終わります|🏁|kết thúc|1
はじまります|始まります|🎬|bắt đầu|1
いま|今|🕐|bây giờ
〜じ|〜時|🕒|~ giờ
〜ふん|〜分|⏱️|~ phút
はん|半|🕧|rưỡi, một nửa
なんじ|何時|❓|mấy giờ
なんぷん|何分|❓|mấy phút
ごぜん|午前|🌅|buổi sáng (AM)
ごご|午後|🌇|buổi chiều (PM)
あさ|朝|🌄|buổi sáng
ひる|昼|☀️|buổi trưa
ばん|晩|🌙|buổi tối
よる|夜|🌃|ban đêm
ゆうがた|夕方|🌆|chiều tối
おととい|一昨日|⏪|hôm kia
きのう|昨日|◀️|hôm qua
きょう|今日|📅|hôm nay
あした|明日|▶️|ngày mai
あさって|明後日|⏩|ngày kia
けさ|今朝|🌅|sáng nay
こんばん|今晩|🌙|tối nay
ゆうべ|昨夜|🌃|tối qua
まいあさ|毎朝|🌄|mỗi sáng
まいばん|毎晩|🌙|mỗi tối
まいにち|毎日|🗓️|mỗi ngày
まいしゅう|毎週|📅|mỗi tuần
まいつき|毎月|🗓️|mỗi tháng
まいとし|毎年|📆|mỗi năm
いちにち|一日|🌞|một ngày
やすみ|休み|🏖️|ngày nghỉ
ひるやすみ|昼休み|🍱|nghỉ trưa
じかん|時間|⏳|thời gian
なんようび|何曜日|❓|thứ mấy
〜から|||từ ~
〜まで|||đến ~
ひ|日|📅|ngày`,
 rt: 'Thứ trong tuần và cách đọc giờ', r: `
げつようび|月曜日|🌕|thứ Hai
かようび|火曜日|🔥|thứ Ba
すいようび|水曜日|💧|thứ Tư
もくようび|木曜日|🌳|thứ Năm
きんようび|金曜日|🪙|thứ Sáu
どようび|土曜日|🟤|thứ Bảy
にちようび|日曜日|☀️|Chủ nhật
よじ|四時|🕓|4 giờ
しちじ|七時|🕖|7 giờ
くじ|九時|🕘|9 giờ
いっぷん|一分||1 phút
さんぷん|三分||3 phút
ろっぷん|六分||6 phút
はっぷん|八分||8 phút
じゅっぷん|十分||10 phút` },
5: { t: 'Tàu, xe và chuyến đi', v: `
いきます|行きます|➡️|đi|1
きます|来ます|⬅️|đến|3
かえります|帰ります|🏠|về|1
のります|乗ります|🚌|lên (xe)|1
おります|降ります|🚏|xuống (xe)|2
のりかえます|乗り換えます|🔄|đổi tàu, xe|2
つきます|着きます|🏁|đến nơi|1
えき|駅|🚉|nhà ga
でんしゃ|電車|🚃|tàu điện
ちかてつ|地下鉄|🚇|tàu điện ngầm
しんかんせん|新幹線|🚄|tàu siêu tốc Shinkansen
バス||🚌|xe buýt
タクシー||🚕|taxi
くるま|車|🚗|ô tô
じどうしゃ|自動車|🚗|xe hơi
じてんしゃ|自転車|🚲|xe đạp
ひこうき|飛行機|✈️|máy bay
ふね|船|🚢|tàu thủy
くうこう|空港|🛫|sân bay
あるいて|歩いて|🚶|đi bộ
ひとりで|一人で|🧍|một mình
のりば|乗り場|🚏|bến xe, chỗ lên xe
きっぷ|切符|🎫|vé
〜ばんせん|〜番線|🛤️|sân ga số ~
ふつう|普通|🚃|tàu thường, bình thường
きゅうこう|急行|🚆|tàu nhanh
とっきゅう|特急|🚄|tàu tốc hành
つぎの|次の|⏭️|kế tiếp
いつ||❓|khi nào
せんしゅう|先週|⏪|tuần trước
こんしゅう|今週|📅|tuần này
らいしゅう|来週|⏩|tuần sau
せんげつ|先月|⏪|tháng trước
こんげつ|今月|📅|tháng này
らいげつ|来月|⏩|tháng sau
きょねん|去年|⏪|năm ngoái
ことし|今年|📅|năm nay
らいねん|来年|⏩|năm sau
〜がつ|〜月|🗓️|tháng ~
なんがつ|何月|❓|tháng mấy
なんにち|何日|❓|ngày mấy
どう いたしまして|||không có gì đâu`,
 rt: 'Ngày trong tháng và ngày lễ', r: `
ついたち|一日|1️⃣|ngày mùng 1
ふつか|二日|2️⃣|ngày mùng 2
みっか|三日|3️⃣|ngày mùng 3
よっか|四日|4️⃣|ngày mùng 4
いつか|五日|5️⃣|ngày mùng 5
むいか|六日|6️⃣|ngày mùng 6
なのか|七日|7️⃣|ngày mùng 7
ようか|八日|8️⃣|ngày mùng 8
ここのか|九日|9️⃣|ngày mùng 9
とおか|十日|🔟|ngày mùng 10
はつか|二十日||ngày 20
おしょうがつ|お正月|🎍|Tết năm mới
クリスマス||🎄|Giáng sinh
こどもの ひ|こどもの日|🎏|ngày Trẻ em (5/5)` },
6: { t: 'Trong bếp, trên bàn ăn', v: `
たべます|食べます|😋|ăn|2
のみます|飲みます|🥤|uống|1
すいます|吸います|🚬|hút (thuốc)|1
かいます|買います|🛍️|mua|1
とります|撮ります|📸|chụp (ảnh)|1
みます|見ます|👀|xem, nhìn|2
ききます|聞きます|👂|nghe; hỏi|1
よみます|読みます|📖|đọc|1
かきます|書きます|✍️|viết, vẽ|1
します||🎯|làm|3
あいます|会います|🤝|gặp|1
ごはん|ご飯|🍚|cơm, bữa ăn
あさごはん|朝ご飯|🍳|bữa sáng
ひるごはん|昼ご飯|🍱|bữa trưa
ばんごはん|晩ご飯|🍲|bữa tối
おべんとう|お弁当|🍱|cơm hộp
たべもの|食べ物|🍱|đồ ăn
パン||🍞|bánh mì
たまご|卵|🥚|trứng
にく|肉|🥩|thịt
さかな|魚|🐟|cá
やさい|野菜|🥬|rau
くだもの|果物|🍎|trái cây
しお|塩|🧂|muối
さとう|砂糖|🍬|đường
しょうゆ|醤油|🍶|xì dầu
バター||🧈|bơ
のみもの|飲み物|🥤|đồ uống
みず|水|💧|nước
おゆ|お湯|♨️|nước nóng
おちゃ|お茶|🍵|trà
こうちゃ|紅茶|🫖|hồng trà
コーヒー||☕|cà phê
ぎゅうにゅう|牛乳|🥛|sữa bò
ジュース||🧃|nước ép
ビール||🍺|bia
おさけ|お酒|🍶|rượu
ワイン||🍷|rượu vang
コップ||🥛|cái cốc
ちゃわん|茶碗|🍚|bát cơm
おさら|お皿|🍽️|cái đĩa
はし|箸|🥢|đũa
スプーン||🥄|thìa
フォーク||🍴|nĩa
ナイフ||🔪|dao
はいざら|灰皿|🚬|gạt tàn
たばこ||🚬|thuốc lá
なに|何|❓|cái gì
いっしょに|一緒に|👫|cùng nhau`,
 rt: 'Đi chợ: rau, quả, thịt, cá', r: `
たまねぎ|玉ねぎ|🧅|hành tây
にんじん|人参|🥕|cà rốt
じゃがいも||🥔|khoai tây
トマト||🍅|cà chua
きゅうり||🥒|dưa chuột
なす||🍆|cà tím
りんご||🍎|táo
みかん||🍊|quýt
バナナ||🍌|chuối
いちご||🍓|dâu tây
ぶどう||🍇|nho
すいか||🍉|dưa hấu
とりにく|鶏肉|🍗|thịt gà
ぶたにく|豚肉|🥓|thịt lợn
ぎゅうにく|牛肉|🥩|thịt bò
えび||🦐|tôm` },
7: { t: 'Thư, quà và cho mượn', v: `
あげます||🎁|tặng, cho|2
もらいます||🤲|nhận|1
くれます||🎁|cho, tặng (tôi)|2
おくります|送ります|📮|gửi|1
かします|貸します|🫴|cho mượn|1
かります|借ります|🤲|mượn|2
かえします|返します|↩️|trả lại|1
おしえます|教えます|👩‍🏫|dạy, chỉ|2
ならいます|習います|✏️|học (từ ai)|1
かけます||📞|gọi (điện thoại)|2
でんわします|電話します|📞|gọi điện|3
でんわ|電話|☎️|điện thoại
でんわばんごう|電話番号|🔢|số điện thoại
ばんごう|番号|🔢|số (điện thoại…)
メール||📧|thư điện tử
てがみ|手紙|✉️|lá thư
はがき|葉書|📮|bưu thiếp
ふうとう|封筒|✉️|phong bì
きって|切手|🏷️|con tem
ポスト||📮|hòm thư
プレゼント||🎁|món quà
おみやげ|お土産|🎁|quà (mua khi đi xa về)
にんぎょう|人形|🪆|búp bê
はなたば|花束|💐|bó hoa
はな|花|🌼|hoa
チョコレート||🍫|sô-cô-la
おかし|お菓子|🍬|bánh kẹo
かぞく|家族|👨‍👩‍👧|gia đình
きょうだい|兄弟|👫|anh chị em
ごしゅじん|ご主人|🤵|chồng (người khác)
おくさん|奥さん|👰|vợ (người khác)
たんじょうび|誕生日|🎂|sinh nhật
もしもし||📞|a lô
もう|||đã, rồi
まだ|||vẫn chưa
これから|||từ bây giờ, sắp
ごめんください||🚪|xin hỏi có ai ở nhà không
いらっしゃい||🏠|chào mừng đến chơi
どうぞ||🫴|xin mời
どうも ありがとう ございます||🙏|cảm ơn rất nhiều
しつれいします|失礼します|🙇|tôi xin phép|3`,
 rt: 'Người trong gia đình', r: `
ちち|父|👨|bố (tôi)
はは|母|👩|mẹ (tôi)
おとうさん|お父さん|👨|bố (người khác; gọi bố)
おかあさん|お母さん|👩|mẹ (người khác; gọi mẹ)
あに|兄|👦|anh trai (tôi)
あね|姉|👧|chị gái (tôi)
おにいさん|お兄さん|👦|anh trai (người khác)
おねえさん|お姉さん|👧|chị gái (người khác)
おとうと|弟|👦|em trai
いもうと|妹|👧|em gái
そふ|祖父|👴|ông (tôi)
そぼ|祖母|👵|bà (tôi)
おじいさん||👴|ông
おばあさん||👵|bà
おっと|夫|🤵|chồng (tôi)
つま|妻|👰|vợ (tôi)
りょうしん|両親|👫|bố mẹ` },
8: { t: 'Miêu tả thế giới', v: `
おおきい|大きい|🐘|to, lớn|i
ちいさい|小さい|🐜|nhỏ, bé|i
あたらしい|新しい|🆕|mới|i
ふるい|古い|🏚️|cũ|i
いい||👍|tốt|i
わるい|悪い|👎|xấu|i
たかい|高い|💸|đắt; cao|i
やすい|安い|🏷️|rẻ|i
ひくい|低い|📉|thấp|i
ながい|長い|📏|dài|i
みじかい|短い|✂️|ngắn|i
まるい|丸い|⭕|tròn|i
ふとい|太い|🪵|to, mập (vật dài)|i
ほそい|細い|🧵|thon, mảnh|i
あつい|厚い|📚|dày|i
うすい|薄い|📄|mỏng; nhạt|i
おもい|重い|🏋️|nặng|i
かるい|軽い|🪶|nhẹ|i
ひろい|広い|🏟️|rộng|i
せまい|狭い|📦|hẹp|i
しろい|白い|⚪|trắng|i
くろい|黒い|⚫|đen|i
あかい|赤い|🔴|đỏ|i
あおい|青い|🔵|xanh dương|i
あかるい|明るい|💡|sáng sủa|i
くらい|暗い|🌑|tối|i
きれい||🌸|đẹp, sạch|na
きたない|汚い|🗑️|bẩn|i
しずか|静か|🤫|yên tĩnh|na
うるさい||🔊|ồn ào|i
にぎやか|賑やか|🎉|nhộn nhịp|na
ゆうめい|有名|⭐|nổi tiếng|na
べんり|便利|👌|tiện lợi|na
ふべん|不便|😕|bất tiện|na
じょうぶ|丈夫|🧱|bền, chắc|na
おいしい|美味しい|😋|ngon|i
まずい||🤢|dở (món ăn)|i
おもしろい|面白い|😆|thú vị|i
つまらない||😑|chán|i
むずかしい|難しい|😵|khó|i
やさしい|易しい|😌|dễ|i
かんたん|簡単|👌|đơn giản|na
いそがしい|忙しい|🏃|bận|i
ひま|暇|🛋️|rảnh rỗi|na
どんな||❓|~ như thế nào
とても||‼️|rất
あまり|||không ~ lắm
そして|||và, hơn nữa
〜が、〜|||~ nhưng ~`,
 rt: 'Màu sắc và mùi vị', r: `
あか|赤|🟥|màu đỏ
あお|青|🟦|màu xanh dương
しろ|白|⬜|màu trắng
くろ|黒|⬛|màu đen
きいろい|黄色い|🟨|vàng|i
みどり|緑|🟩|màu xanh lá
ちゃいろい|茶色い|🟫|nâu|i
むらさき|紫|🟪|màu tím
ピンク||🩷|màu hồng
あまい|甘い|🍬|ngọt|i
からい|辛い|🌶️|cay|i
しょっぱい||🧂|mặn|i
すっぱい|酸っぱい|🍋|chua|i
にがい|苦い|🍫|đắng|i` },
9: { t: 'Sở thích và năng khiếu', v: `
すき|好き|💗|thích|na
きらい|嫌い|💔|ghét|na
いや|嫌|🙅|không ưa|na
じょうず|上手|🏅|giỏi|na
へた|下手|🙈|kém|na
わかります|分かります|💡|hiểu|1
あります||📦|có|1
しゅみ|趣味|🎨|sở thích
りょうり|料理|🍳|món ăn, nấu ăn
おんがく|音楽|🎵|âm nhạc
うた|歌|🎤|bài hát
え|絵|🖼️|bức tranh
じ|字|🔤|chữ
ひらがな||🇯🇵|chữ hiragana
カタカナ||🇯🇵|chữ katakana
かんじ|漢字|🈶|chữ Hán
ローマじ|ローマ字|🔡|chữ La tinh
しゃしん|写真|🖼️|bức ảnh
えいが|映画|🎬|phim
ビデオ||📼|băng, video
レコード||💿|đĩa than
クラシック||🎻|nhạc cổ điển
ジャズ||🎷|nhạc jazz
コンサート||🎶|buổi hòa nhạc
カラオケ||🎤|karaoke
ダンス||💃|nhảy
スポーツ||🏃|thể thao
テニス||🎾|quần vợt
サッカー||⚽|bóng đá
やきゅう|野球|⚾|bóng chày
スキー||⛷️|trượt tuyết
つり|釣り|🎣|câu cá
びじゅつ|美術|🎨|mỹ thuật
チケット||🎟️|vé (xem biểu diễn)
やくそく|約束|🤙|cuộc hẹn, lời hứa
ようじ|用事|📌|việc bận
よく|||tốt, rõ (hiểu rõ)
だいたい|大体||đại khái, gần hết
すこし|少し|🤏|một ít
ちょっと||🤏|một chút
たくさん||📚|nhiều
ぜんぜん|全然|🚫|hoàn toàn không
はやく|早く|⏩|sớm, nhanh
どうして||❓|tại sao`,
 rt: 'Phim, nhạc và sở thích', r: `
アニメ||🎞️|phim hoạt hình
まんが|漫画|📚|truyện tranh
ドラマ||📺|phim truyền hình
しょうせつ|小説|📘|tiểu thuyết
ゲーム||🎮|trò chơi điện tử
ギター||🎸|đàn ghi-ta
ピアノ||🎹|đàn piano
バイオリン||🎻|đàn vi-ô-lông
かしゅ|歌手|🧑‍🎤|ca sĩ
はいゆう|俳優|🎭|diễn viên
ポップス||🎧|nhạc pop
おどり|踊り|💃|điệu nhảy
どくしょ|読書|📖|việc đọc sách` },
10: { t: 'Ngôi nhà và vị trí', v: `
います||🧍|có, ở (người, con vật)|2
うち|家|🏠|nhà
アパート||🏢|căn hộ
へや|部屋|🛏️|căn phòng
りょう|寮|🏢|ký túc xá
にわ|庭|🌷|vườn
ドア||🚪|cửa ra vào
まど|窓|🪟|cửa sổ
でんき|電気|💡|điện, đèn
スイッチ||🎚️|công tắc
テーブル||🍽️|bàn ăn
ベッド||🛏️|giường
たな|棚|🗄️|cái giá, kệ
れいぞうこ|冷蔵庫|🧊|tủ lạnh
テレビ||📺|ti vi
ラジオ||📻|đài radio
かびん|花瓶|🏺|bình hoa
でんち|電池|🔋|pin
せっけん|石鹸|🧼|xà phòng
シャワー||🚿|vòi sen
うえ|上|⬆️|trên
した|下|⬇️|dưới
まえ|前|🔼|trước
うしろ|後ろ|🔽|sau
みぎ|右|➡️|phải
ひだり|左|⬅️|trái
なか|中|🎯|trong
そと|外|🌤️|ngoài
となり|隣|🏘️|bên cạnh
ちかく|近く|📍|gần
あいだ|間|↔️|ở giữa
よこ|横|↔️|bên cạnh, chiều ngang
そば||📍|ngay cạnh
むこう|向こう|🔭|phía bên kia
おく|奥||phía trong cùng
たてもの|建物|🏢|tòa nhà
ビル||🏢|tòa nhà
〜や 〜など|||~ và ~ vân vân`,
 rt: 'Bên trong ngôi nhà', r: `
げんかん|玄関|🚪|tiền sảnh
だいどころ|台所|🍳|nhà bếp
いま|居間|🛋️|phòng khách
しんしつ|寝室|🛏️|phòng ngủ
おふろ|お風呂|🛁|bồn tắm, nhà tắm
ベランダ||🪴|ban công
かべ|壁|🧱|bức tường
ゆか|床|🟫|sàn nhà
てんじょう|天井|⬆️|trần nhà
カーテン||🪟|rèm cửa
ソファー||🛋️|ghế sô-pha
せんたくき|洗濯機|🧺|máy giặt
でんしレンジ|電子レンジ|♨️|lò vi sóng
エアコン||❄️|điều hòa` },
11: { t: 'Những con số', v: `
ひとつ|一つ|1️⃣|một cái
ふたつ|二つ|2️⃣|hai cái
みっつ|三つ|3️⃣|ba cái
よっつ|四つ|4️⃣|bốn cái
いつつ|五つ|5️⃣|năm cái
むっつ|六つ|6️⃣|sáu cái
ななつ|七つ|7️⃣|bảy cái
やっつ|八つ|8️⃣|tám cái
ここのつ|九つ|9️⃣|chín cái
とお|十|🔟|mười cái
いくつ||❓|mấy cái
ひとり|一人|🧍|một người
ふたり|二人|👫|hai người
〜にん|〜人|👥|~ người
〜だい|〜台|🚗|~ chiếc (máy, xe)
〜まい|〜枚|📄|~ tờ (vật mỏng)
〜かい|〜回|🔁|~ lần
〜かい|〜階||tầng ~
なんがい|何階||tầng mấy
〜ねん|〜年|📆|~ năm
〜かげつ|〜か月|🗓️|~ tháng
〜しゅうかん|〜週間|📅|~ tuần
〜じかん|〜時間|⏱️|~ tiếng
〜メートル||📏|~ mét
〜め|〜目||thứ ~ (số thứ tự)
ひゃく|百|💯|một trăm
せん|千||một nghìn
まん|万||mười nghìn (vạn)
おく|億|🔢|một trăm triệu
どのくらい||❓|bao lâu
かかります||⏳|tốn, mất (thời gian, tiền)|1
ぜんぶ|全部|💯|toàn bộ
ぜんぶで|全部で|🧮|tổng cộng
〜だけ|||chỉ ~
おかね|お金|💴|tiền
げんきん|現金|💵|tiền mặt
さいふ|財布|👛|ví
おつり|お釣り|🪙|tiền thừa
はらいます|払います|💴|trả tiền|1
うります|売ります|🏷️|bán|1
たります|足ります|✅|đủ|2
サイズ||📏|cỡ`,
 rt: 'Lượng từ: đếm vật dài, sách, cốc, con vật', r: `
いっぽん|一本|🖍️|1 cây, chai (vật dài)
にほん|二本|🖍️|2 cây, chai
さんぼん|三本|🖍️|3 cây, chai
いっさつ|一冊|📕|1 quyển
にさつ|二冊|📚|2 quyển
いっぱい|一杯|🥛|1 cốc, bát
にはい|二杯|🥛|2 cốc, bát
さんばい|三杯|🥛|3 cốc, bát
いっぴき|一匹|🐈|1 con (vật nhỏ)
にひき|二匹|🐈|2 con
さんびき|三匹|🐈|3 con
いっこ|一個|🥚|1 cái (vật nhỏ)
いっちゃく|一着|👔|1 bộ (quần áo)
いっそく|一足|👟|1 đôi (giày, tất)
いっけん|一軒|🏠|1 căn nhà
いっかい|一階|🏢|tầng 1` },
12: { t: 'Bốn mùa và thiên nhiên', v: `
てんき|天気|🌦️|thời tiết
はれ|晴れ|☀️|trời nắng
あめ|雨|🌧️|mưa
ゆき|雪|❄️|tuyết
くもり|曇り|☁️|trời nhiều mây
かぜ|風|🌬️|gió
そら|空|🌌|bầu trời
はれます|晴れます|☀️|trời nắng ra|2
くもります|曇ります|☁️|trời nhiều mây|1
ふります|降ります|🌧️|rơi (mưa, tuyết)|1
さきます|咲きます|🌸|nở (hoa)|1
あつい|暑い|🥵|nóng (thời tiết)|i
さむい|寒い|🥶|lạnh (thời tiết)|i
あたたかい|暖かい|🌤️|ấm áp|i
すずしい|涼しい|🍃|mát mẻ|i
きせつ|季節|🍂|mùa
はる|春|🌸|mùa xuân
なつ|夏|🏖️|mùa hè
あき|秋|🍁|mùa thu
ふゆ|冬|⛄|mùa đông
うみ|海|🌊|biển
やま|山|⛰️|núi
いけ|池|🦆|cái ao
き|木|🌳|cái cây
さくら|桜|🌸|hoa anh đào
もみじ|紅葉|🍁|lá đỏ mùa thu
みどり|緑|🌿|cây xanh
つき|月|🌙|mặt trăng
ちきゅう|地球|🌏|trái đất
せかい|世界|🌍|thế giới
どうぶつ|動物|🦁|động vật
いぬ|犬|🐕|con chó
ねこ|猫|🐈|con mèo
とり|鳥|🐦|con chim
うま|馬|🐎|con ngựa
ぞう|象|🐘|con voi
パンダ||🐼|gấu trúc
とびます|飛びます|🕊️|bay|1
ちかい|近い|📍|gần|i
とおい|遠い|🔭|xa|i
はやい|速い|🐇|nhanh|i
おそい|遅い|🐢|chậm, muộn|i
おおい|多い|👥|nhiều (người)|i
すくない|少ない|🤏|ít|i
どちらも||🤝|cả hai
いちばん|一番|🥇|nhất
ずっと|||hơn hẳn, suốt
いい てんきですね|いい天気ですね|☀️|thời tiết đẹp nhỉ`,
 rt: 'Lễ hội và danh thắng', r: `
はなび|花火|🎆|pháo hoa
おてら|お寺|🛕|chùa
じんじゃ|神社|⛩️|đền thần đạo
おしろ|お城|🏯|lâu đài
おんせん|温泉|♨️|suối nước nóng
しま|島|🏝️|hòn đảo
かわ|川|🏞️|con sông
みずうみ|湖|💧|hồ
もり|森|🌲|khu rừng
ふじさん|富士山|🗻|núi Phú Sĩ
たき|滝|💦|thác nước
はくぶつかん|博物館|🏛️|viện bảo tàng
ゆきまつり|雪祭り|⛄|lễ hội tuyết` },
13: { t: 'Cuối tuần đi đâu?', v: `
あそびます|遊びます|🎠|chơi|1
およぎます|泳ぎます|🏊|bơi|1
かいものします|買い物します|🛍️|mua sắm|3
しょくじします|食事します|🍽️|dùng bữa|3
さんぽします|散歩します|🚶|đi dạo|3
でかけます|出かけます|🚶|đi ra ngoài|2
はいります|入ります|🚪|vào|1
でます|出ます|🚪|ra|2
むかえます|迎えます|🤗|đón|2
ほしい|欲しい|🤩|muốn có|i
りょこう|旅行|🧳|du lịch
しゅうまつ|週末|🗓️|cuối tuần
プール||🏊|bể bơi
パーティー||🎉|bữa tiệc
おまつり|お祭り|🏮|lễ hội
おはなみ|お花見|🌸|ngắm hoa anh đào
おしょうがつ|お正月|🎍|Tết
ごちそう|ご馳走|🍽️|bữa tiệc ngon
すし|寿司|🍣|sushi
さしみ|刺身|🐟|cá sống thái lát
てんぷら|天ぷら|🍤|món chiên tempura
とんかつ|豚カツ|🍖|thịt lợn chiên xù
カレーライス||🍛|cơm cà ri
サンドイッチ||🥪|bánh sandwich
ケーキ||🍰|bánh ngọt
アイスクリーム||🍦|kem
なにか|何か|❔|cái gì đó
どこか||❔|đâu đó
だれか|誰か|❔|ai đó
〜ごろ|||khoảng ~ (giờ)
のどが かわきました|喉が渇きました|🥵|tôi khát nước|1
おなかが すきました|お腹が空きました|🤤|tôi đói bụng|1
おなかが いっぱいです|お腹がいっぱいです|😌|tôi no rồi
いただきます||🙏|xin mời (trước khi ăn)
ごちそうさま|||cảm ơn vì bữa ăn (sau khi ăn)
いいですね||👍|hay đấy nhỉ
それから|||sau đó`,
 rt: 'Gọi món ở quán', r: `
メニュー||📋|thực đơn
ラーメン||🍜|mì ramen
うどん||🍜|mì udon
そば||🍜|mì soba
てんどん|天丼|🍤|cơm tempura
ぎゅうどん|牛丼|🥩|cơm thịt bò
おやこどん|親子丼|🍳|cơm gà trứng
やきとり|焼き鳥|🍢|gà xiên nướng
みそしる|味噌汁|🥣|canh miso
とうふ|豆腐|◻️|đậu phụ
ハンバーグ||🍖|thịt viên hamburg
サラダ||🥗|xa-lát
デザート||🍮|món tráng miệng
おみず|お水|💧|nước lọc
おかんじょう|お勘定|🧾|tính tiền` },
14: { t: 'Làm ơn giúp tôi', v: `
まちます|待ちます|⏳|đợi|1
もちます|持ちます|🤲|cầm, mang|1
とります|取ります|🤏|lấy|1
てつだいます|手伝います|🤝|giúp đỡ|1
よびます|呼びます|📣|gọi|1
はなします|話します|💬|nói chuyện|1
みせます|見せます|👀|cho xem|2
あけます|開けます|📂|mở|2
しめます|閉めます|🚪|đóng|2
つけます||💡|bật|2
けします|消します|🌑|tắt; xóa|1
いそぎます|急ぎます|🏃|vội, gấp|1
すわります|座ります|🪑|ngồi|1
たちます|立ちます|🧍|đứng|1
ならびます|並びます|🧍|xếp hàng|1
はしります|走ります|🏃|chạy|1
つかいます|使います|🛠️|dùng|1
コピーします||🖨️|phô-tô|3
いれます|入れます|📥|cho vào|2
いれます|淹れます|☕|pha (cà phê)|2
きります|切ります|✂️|cắt|1
こたえます|答えます|✅|trả lời|2
よみかた|読み方|📖|cách đọc
〜かた|〜方||cách ~
ちず|地図|🗺️|bản đồ
じゅうしょ|住所|🏠|địa chỉ
パスポート||🛂|hộ chiếu
にもつ|荷物|🧳|hành lý
ゆっくり||🐢|từ từ, thong thả
すぐ||⚡|ngay
また||🔁|lại, nữa
あとで|後で|⏭️|sau đó, lát nữa
もう すこし|もう少し|➕|thêm chút nữa
もう 〜|||thêm ~ nữa
さあ|||nào (rủ rê)
あのう|||à… ừm… (ngập ngừng)
じゃ|||vậy thì`,
 rt: 'Hỏi đường và khẩu lệnh ở lớp', r: `
しんごう|信号|🚦|đèn giao thông
かど|角|📐|góc đường
こうさてん|交差点|🚸|ngã tư
はし|橋|🌉|cây cầu
みち|道|🛣️|con đường
おうだんほどう|横断歩道|🦓|vạch sang đường
こうばん|交番|👮|bốt cảnh sát
つきあたり|突き当たり|⛔|cuối đường
みて ください|見てください|👀|hãy nhìn
きいて ください|聞いてください|👂|hãy nghe
もういちど いって ください|もう一度言ってください|🔁|hãy nói lại lần nữa
くりかえして ください|繰り返してください|🔂|hãy nhắc lại` },
15: { t: 'Công việc và phép tắc', v: `
おきます|置きます|📥|đặt, để|1
つくります|作ります|🛠️|làm, chế tạo|1
ならべます|並べます|🧩|bày, xếp|2
はります|貼ります|📌|dán|1
しります|知ります|💡|biết|1
しって います|知っています|💡|(đang) biết|2
しりません|知りません|🤷|không biết
すみます|住みます|🏡|sống, ở|1
つとめます|勤めます|💼|làm việc (ở cơ quan)|2
けんきゅうします|研究します|🔬|nghiên cứu|3
やめます|辞めます|👋|bỏ, thôi (việc)|2
けんがくします|見学します|🏭|tham quan học tập|3
かいしゃを やすみます|会社を休みます|🤒|nghỉ làm|1
しごと|仕事|💼|công việc
かいしゃ|会社|🏢|công ty
かいぎ|会議|👥|cuộc họp
かちょう|課長|🧑‍💼|trưởng phòng
ぶちょう|部長|👔|trưởng ban
しゃちょう|社長|🤵|giám đốc
アルバイト||🧑‍🍳|việc làm thêm
しりょう|資料|📄|tài liệu
けいざい|経済|📈|kinh tế
しみん|市民|🏘️|người dân thành phố
きんえん|禁煙|🚭|cấm hút thuốc
せき|席|💺|chỗ ngồi
だめ|駄目|🚫|không được|na
だいじょうぶ|大丈夫|🙆|không sao, ổn|na
どくしん|独身|🧍|độc thân
せいかつ|生活|🌱|cuộc sống
サービス||🛎️|dịch vụ
とくに|特に||đặc biệt là
けっこんします|結婚します|💒|kết hôn|3`,
 rt: 'Nghề nghiệp', r: `
かんごし|看護師|👩‍⚕️|y tá
けいさつかん|警察官|👮|cảnh sát
てんいん|店員|🧑‍💼|nhân viên cửa hàng
えきいん|駅員|🧑‍✈️|nhân viên nhà ga
うんてんしゅ|運転手|🚕|tài xế
りょうりにん|料理人|🧑‍🍳|đầu bếp
びようし|美容師|💇|thợ làm tóc
べんごし|弁護士|⚖️|luật sư
さっか|作家|✍️|nhà văn
がか|画家|🎨|họa sĩ
こうむいん|公務員|🏛️|công chức
しゅふ|主婦|🏠|nội trợ
エンジニア||👷|kỹ sư
つうやく|通訳|🗣️|phiên dịch
きしゃ|記者|🎙️|phóng viên` },
16: { t: 'Cơ thể và dáng vẻ', v: `
からだ|体|🧍|cơ thể
あたま|頭|👤|đầu
かみ|髪|💇|tóc
かお|顔|🙂|mặt
め|目|👁️|mắt
みみ|耳|👂|tai
はな|鼻|👃|mũi
くち|口|👄|miệng
は|歯|🦷|răng
て|手|✋|tay
おなか|お腹|🧍|bụng
あし|足|🦶|chân
せ|背|🧍|lưng; chiều cao
せが たかい|背が高い|🦒|cao (người)|i
あたまが いい|頭がいい|🧠|thông minh|i
わかい|若い|🧑|trẻ|i
ハンサム||😎|đẹp trai|na
すてき|素敵|✨|đẹp, tuyệt|na
つよい|強い|💪|mạnh|i
よわい|弱い|🥀|yếu|i
げんき|元気|💪|khỏe mạnh|na
みがきます|磨きます|🪥|đánh (răng), chà|1
あらいます|洗います|🧼|rửa|1
あびます|浴びます|🚿|tắm (vòi sen)|2
おします|押します|👆|ấn, đẩy|1
おろします|下ろします|🏧|rút (tiền)|1
どうやって||❓|làm thế nào
どれ||❓|cái nào (từ ba trở lên)
どの 〜||❓|~ nào
まず|||trước hết
つぎに|次に|⏭️|tiếp theo
ジョギング||🏃|chạy bộ`,
 rt: 'Máy ATM và chuyến tàu', r: `
キャッシュカード||💳|thẻ rút tiền
あんしょうばんごう|暗証番号|🔐|mã PIN
きんがく|金額|💴|số tiền
かくにん|確認|☑️|xác nhận
ボタン||🔘|nút bấm
つうちょう|通帳|📒|sổ ngân hàng
こうざ|口座|🏦|tài khoản
かいさつぐち|改札口|🎫|cửa soát vé
ホーム||🚉|sân ga
かくえきていしゃ|各駅停車|🚃|tàu dừng mọi ga
しゅうでん|終電|🌙|chuyến tàu cuối
おうふく|往復|🔁|khứ hồi
かたみち|片道|➡️|một chiều` },
17: { t: 'Giữ gìn sức khỏe', v: `
おぼえます|覚えます|🧠|nhớ, học thuộc|2
わすれます|忘れます|💨|quên|2
なくします|無くします|🔍|đánh mất|1
ぬぎます|脱ぎます|👞|cởi|1
もって いきます|持って行きます|🎒|mang đi|1
もって きます|持って来ます|🎒|mang đến|3
しんぱいします|心配します|😟|lo lắng|3
ざんぎょうします|残業します|🌙|làm thêm giờ|3
しゅっちょうします|出張します|🧳|đi công tác|3
だします|出します|📮|gửi, nộp|1
びょうき|病気|🤒|bệnh, ốm
かぜ|風邪|🤧|cảm cúm
ねつ|熱|🤒|sốt
くすり|薬|💊|thuốc
はいしゃ|歯医者|🦷|nha sĩ
のどが いたいです|喉が痛いです|😖|tôi đau họng
どうしましたか||🩺|bạn bị làm sao?
おだいじに|お大事に|💐|chúc chóng khỏe
つかれます|疲れます|😩|mệt|2
つかれました|疲れました|😩|tôi mệt rồi|2
からだに いい|体にいい|💚|tốt cho sức khỏe|i
たいせつ|大切|💎|quan trọng|na
あぶない|危ない|⚠️|nguy hiểm|i
むり|無理|😣|quá sức|na
うわぎ|上着|🧥|áo khoác
したぎ|下着|🩲|đồ lót
〜までに||⏰|trước ~ (hạn chót)
ですから|||vì vậy`,
 rt: 'Đi khám bệnh', r: `
いたい|痛い|😖|đau|i
せき|咳|😷|ho
はなみず|鼻水|🤧|nước mũi
ずつう|頭痛|🤕|đau đầu
ふくつう|腹痛|😣|đau bụng
はきけ|吐き気|🤢|buồn nôn
けが|怪我|🩹|vết thương
アレルギー||🌼|dị ứng
ちゅうしゃ|注射|💉|tiêm
たいおんけい|体温計|🌡️|nhiệt kế
マスク||😷|khẩu trang
ないか|内科|🩺|khoa nội
がんか|眼科|👁️|khoa mắt
しか|歯科|🦷|nha khoa
やっきょく|薬局|⚕️|hiệu thuốc` },
18: { t: 'Tôi làm được!', v: `
できます||💪|có thể|2
ひきます|弾きます|🎹|chơi (nhạc cụ)|1
うたいます|歌います|🎤|hát|1
あつめます|集めます|🧩|sưu tầm, thu thập|2
すてます|捨てます|🗑️|vứt|2
かえます|換えます|💱|đổi|2
うんてんします|運転します|🚗|lái xe|3
よやくします|予約します|📅|đặt trước|3
しゅうりします|修理します|🔧|sửa chữa|3
なおします|直します|🛠️|sửa|1
しらべます|調べます|🔎|tra cứu, tìm hiểu|2
きかい|機械|⚙️|máy móc
ロボット||🤖|rô-bốt
インターネット||🌐|internet
にっき|日記|📔|nhật ký
ことば|言葉|💬|từ ngữ
れんしゅう|練習|🎯|luyện tập
なかなか|||mãi mà không ~
ぜひ||🙌|nhất định
ニュース||📰|tin tức`,
 rt: 'Việc làm lúc rảnh', r: `
すいえい|水泳|🏊|bơi lội
とざん|登山|🧗|leo núi
バドミントン||🏸|cầu lông
バスケットボール||🏀|bóng rổ
たっきゅう|卓球|🏓|bóng bàn
やまのぼり|山登り|🥾|việc leo núi
キャンプ||⛺|cắm trại
サイクリング||🚴|đạp xe dạo
あみもの|編み物|🧶|đan len
しょどう|書道|🖌️|thư pháp
さどう|茶道|🍵|trà đạo
おりがみ|折り紙|🦢|gấp giấy
ガーデニング||🪴|làm vườn` },
19: { t: 'Trải nghiệm và đổi thay', v: `
のぼります|登ります|🧗|leo|1
とまります|泊まります|🏨|trọ lại|1
そうじします|掃除します|🧹|dọn dẹp|3
せんたくします|洗濯します|🧺|giặt giũ|3
なります||🔄|trở nên|1
ねむい|眠い|🥱|buồn ngủ|i
いちど|一度|1️⃣|một lần
いちども|一度も|🚫|chưa lần nào
なんども|何度も|🔁|nhiều lần
はじめて|初めて|🐣|lần đầu tiên
ダイエット||🥗|ăn kiêng
ちょうし|調子|📊|tình trạng
だんだん||📈|dần dần
もうすぐ||🔜|sắp
かんぱい|乾杯|🥂|cạn ly!
でも|||nhưng
ときどき|時々|🔂|thỉnh thoảng
いつも||🔁|luôn luôn`,
 rt: 'Truyền thống Nhật Bản', r: `
かぶき|歌舞伎|🎭|kịch kabuki
きもの|着物|👘|áo kimono
ゆかた|浴衣|👘|áo yukata mùa hè
じゅうどう|柔道|🥋|võ judo
けんどう|剣道|🤺|kiếm đạo
からて|空手|🥋|võ karate
はいく|俳句|📜|thơ haiku
たたみ|畳|🟩|chiếu tatami
ふとん|布団|🛏️|đệm futon
うちわ||🪭|quạt tròn
まねきねこ|招き猫|🐱|mèo thần tài
だるま||🔴|búp bê daruma` },
20: { t: 'Nói chuyện thân mật', v: `
いります|要ります|📌|cần|1
きみ|君|🫵|cậu (thân mật)
ぼく|僕|🙋‍♂️|tớ (nam)
うん||🙆|ừ
ううん||🙅|không (thân mật)
どっち||❓|phía nào (thân mật)
〜けど|||~ nhưng (thân mật)
はじめ|始め|🏁|đầu, lúc đầu
おわり|終わり|🔚|cuối, kết thúc
いろいろ|色々|🎨|nhiều thứ, đa dạng|na
こどもが います|子供がいます|🧒|có con|2
にほんに います|日本にいます|🗾|ở Nhật|2
さいきん|最近|🕐|dạo này
いみ|意味|💬|ý nghĩa`,
 rt: 'Cách xưng hô, gọi nhau', r: `
〜さん|||anh, chị, bạn ~
〜くん|〜君|👦|(gọi bé trai, bạn trai)
〜ちゃん||👧|(gọi thân mật)
〜さま|〜様|🎩|quý ông, quý bà ~
おじさん||👨|chú, bác trai
おばさん||👩|cô, bác gái
おきゃくさま|お客様|🛍️|quý khách
せんぱい|先輩|🧑‍🎓|đàn anh, đàn chị
こうはい|後輩|🎒|đàn em
どうりょう|同僚|🧑‍💼|đồng nghiệp
じょうし|上司|👔|cấp trên
しんゆう|親友|👯|bạn thân
しりあい|知り合い|🤝|người quen` },
21: { t: 'Ý kiến và tin tức', v: `
おもいます|思います|💭|nghĩ|1
いいます|言います|🗣️|nói|1
かちます|勝ちます|🏆|thắng|1
まけます|負けます|😞|thua|2
うごきます|動きます|⚙️|chuyển động, chạy (máy)|1
やくに たちます|役に立ちます|🛠️|có ích|1
やめます|止めます|✋|từ bỏ|2
なきます|泣きます|😭|khóc|1
しにます|死にます|🥀|chết|1
りゅうがくします|留学します|🎒|du học|3
しあい|試合|🏟️|trận đấu
いけん|意見|💬|ý kiến
おはなし|お話|📖|câu chuyện
スピーチ||🎤|bài phát biểu
アイディア||💡|ý tưởng
ほんとう|本当|💯|sự thật
うそ|嘘|🤥|lời nói dối
むだ|無駄|🕳️|lãng phí|na
すごい||🤩|ghê, giỏi|i
たぶん|多分|🤔|có lẽ
きっと||💪|chắc chắn
もちろん||👍|tất nhiên
こうつう|交通|🚦|giao thông
ユーモア||😄|khiếu hài hước`,
 rt: 'Chức danh và cơ quan', r: `
せいふ|政府|🏛️|chính phủ
だいとうりょう|大統領|🎖️|tổng thống
しゅしょう|首相|🎖️|thủ tướng
しちょう|市長|🏙️|thị trưởng
こうちょう|校長|🏫|hiệu trưởng
きょうじゅ|教授|🎓|giáo sư
えきちょう|駅長|🚉|trưởng ga
けいさつしょ|警察署|🚓|đồn cảnh sát
しょうぼうしょ|消防署|🚒|trạm cứu hỏa
たいしかん|大使館|🏛️|đại sứ quán
とし|都市|🌆|đô thị` },
22: { t: 'Tủ quần áo', v: `
きます|着ます|👕|mặc (áo)|2
はきます|履きます|👖|mặc (quần), đi (giày)|1
かぶります|被ります|🧢|đội (mũ)|1
かけます|掛けます|👓|đeo (kính)|2
しめます|締めます|👔|thắt (cà vạt)|2
うまれます|生まれます|👶|được sinh ra|2
ふく|服|👗|quần áo
シャツ||👕|áo sơ mi
スーツ||🤵|bộ com-lê
ネクタイ||👔|cà vạt
スカート||👗|chân váy
ズボン||👖|quần dài
セーター||🧶|áo len
コート||🧥|áo khoác dài
くつ|靴|👞|giày
つごう|都合|📅|sự thuận tiện (thời gian)
おめでとう ございます||🎉|xin chúc mừng`,
 rt: 'Quần áo và phụ kiện', r: `
ワンピース||👗|váy liền
ジーンズ||👖|quần bò
Tシャツ||👕|áo phông
ブラウス||👚|áo cánh nữ
ジャケット||🧥|áo khoác ngắn
パジャマ||😴|đồ ngủ
くつした|靴下|🧦|tất
てぶくろ|手袋|🧤|găng tay
マフラー||🧣|khăn quàng cổ
ベルト||🎗️|thắt lưng
ブーツ||👢|bốt
サンダル||👡|dép xăng-đan
イヤリング||💎|khuyên tai
みずぎ|水着|👙|đồ bơi` },
23: { t: 'Trên đường phố', v: `
あるきます|歩きます|🚶|đi bộ|1
わたります|渡ります|🌉|băng qua|1
まがります|曲がります|↪️|rẽ|1
とめます|止めます|🛑|dừng, đỗ|2
まわします|回します|🔄|vặn, xoay|1
ひきます|引きます|🪝|kéo|1
さわります|触ります|👆|chạm vào|1
かえます|変えます|🔀|thay đổi|2
おとします|落とします|💧|đánh rơi|1
ひっこしします|引っ越しします|📦|chuyển nhà|3
おと|音|🔊|âm thanh
どうろ|道路|🛣️|đường sá
こうじ|工事|🚧|công trường
こしょう|故障|🛠️|hỏng hóc
まっすぐ||⬆️|thẳng
じどうはんばいき|自動販売機|🥤|máy bán hàng tự động
つめたい|冷たい|🧊|lạnh (sờ vào)|i
あつい|熱い|♨️|nóng (sờ vào)|i
ぬるい|温い|🫗|âm ấm, nguội|i`,
 rt: 'Giao thông, biển báo', r: `
いっぽうつうこう|一方通行|➡️|đường một chiều
つうこうどめ|通行止め|🚧|cấm đi lại
ちゅうしゃきんし|駐車禁止|🅿️|cấm đỗ xe
とまれ|止まれ|🛑|dừng lại
たちいりきんし|立入禁止|⛔|cấm vào
ふみきり|踏切|🚂|chỗ tàu cắt đường
じゅうたい|渋滞|🚗|kẹt xe
じこ|事故|💥|tai nạn
こうそくどうろ|高速道路|🛣️|đường cao tốc
ほどう|歩道|🚶|vỉa hè
ちゅうい|注意|⚠️|chú ý
きけん|危険|☠️|nguy hiểm` },
24: { t: 'Lòng tốt và cảm xúc', v: `
つれて いきます|連れて行きます|👉|dẫn (ai) đi|1
つれて きます|連れて来ます|👈|dẫn (ai) đến|3
しょうかいします|紹介します|🫴|giới thiệu|3
あんないします|案内します|🧭|hướng dẫn|3
せつめいします|説明します|🧑‍🏫|giải thích|3
うれしい|嬉しい|😊|vui mừng|i
かなしい|悲しい|😢|buồn|i
さびしい|寂しい|😔|buồn, cô đơn|i
たのしい|楽しい|🥳|vui|i
やさしい|優しい|🤗|hiền, tử tế|i
しんせつ|親切|🤗|tốt bụng|na
おじいちゃん||👴|ông ơi, ông
おばあちゃん||👵|bà ơi, bà
じゅんび|準備|📋|sự chuẩn bị
じぶんで|自分で|🙋|tự mình
ほかに|他に|➕|ngoài ra`,
 rt: 'Dịp tặng quà', r: `
ははの ひ|母の日|🌹|Ngày của Mẹ
ちちの ひ|父の日|👔|Ngày của Bố
バレンタインデー||💝|lễ Tình nhân
にゅうがくいわい|入学祝い|🎒|quà mừng nhập học
そつぎょういわい|卒業祝い|🎓|quà mừng tốt nghiệp
けっこんいわい|結婚祝い|💒|quà mừng cưới
おとしだま|お年玉|🧧|tiền lì xì
おみまい|お見舞い|💐|thăm người ốm
おちゅうげん|お中元|🎁|quà giữa năm
おせいぼ|お歳暮|🎁|quà cuối năm
カーネーション||🌺|hoa cẩm chướng` },
25: { t: 'Ước mơ và tương lai', v: `
かんがえます|考えます|🤔|suy nghĩ|2
がんばります|頑張ります|💪|cố gắng|1
そつぎょうします|卒業します|🎓|tốt nghiệp|3
ゆめ|夢|🌠|giấc mơ, ước mơ
しょうらい|将来|🔭|tương lai
みらい|未来|🚀|tương lai (xa)
いなか|田舎|🌾|nông thôn, quê
チャンス||🍀|cơ hội
もし||❔|nếu
いくら 〜ても|||dù ~ bao nhiêu đi nữa
こと|事|📌|việc, chuyện`,
 rt: 'Các chặng đời', r: `
あかちゃん|赤ちゃん|👶|em bé
ようちえん|幼稚園|🧸|trường mẫu giáo
しょうがっこう|小学校|🏫|trường tiểu học
ちゅうがっこう|中学校|🏫|trường cấp hai
だいがくいん|大学院|🎓|cao học
にゅうがく|入学|🎒|nhập học
しゅうしょく|就職|💼|đi làm, có việc
しゅっさん|出産|🤱|sinh con
いくじ|育児|🍼|nuôi con
たいしょく|退職|👋|nghỉ hưu, thôi việc
ろうじん|老人|👴|người già
じんせい|人生|🛤️|cuộc đời` },
};
