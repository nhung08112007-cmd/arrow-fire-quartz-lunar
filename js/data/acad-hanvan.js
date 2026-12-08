/* Học viện · Cơ sở Hán văn cổ — đề cương (các bài sẽ được soạn dần theo tiến độ trên lớp). */
const HV_TUTU = {
  id: 'hv-tutu', kind: 'lang', short: 'Tự & Từ', title: 'Tự và Từ', sub: 'Đơn vị văn tự và đơn vị ngôn ngữ — và cái bẫy “hai chữ cạnh nhau chưa chắc là một từ”', who: 'Phần II · Từ vựng văn ngôn',
  goals: ['Phân biệt văn 文 và tự 字 theo Hứa Thận, và tự 字 với từ 詞 theo ngôn ngữ học hiện đại', 'Nêu được ba khả năng quan hệ giữa tự và từ, kèm ví dụ', 'Giải thích vì sao văn ngôn chủ yếu là từ đơn âm, khác tiếng Hán hiện đại', 'Tránh lỗi dịch gộp hai chữ đứng cạnh nhau thành một từ hiện đại (妻子, 先生, 可以…)'],
  q: 'Khi nhìn một dòng chữ Hán, bạn thấy những “chữ”. Nhưng ngôn ngữ được làm bằng “từ”. Một chữ có phải luôn là một từ không — và nếu không, làm sao biết đâu là ranh giới?',
  context: '<p>Đây là bài mở đầu phần từ vựng. Nó trả lời một câu hỏi tưởng đơn giản nhưng quyết định cách bạn đọc mọi văn bản: <b>đơn vị mình đang đọc là gì?</b> Với tiếng Việt, ta phân biệt “tiếng” (âm tiết) và “từ”: “cà phê” là một từ gồm hai tiếng, mà “cà” hay “phê” đứng riêng đều vô nghĩa. Với Hán văn, sự phân biệt tương ứng là <b>tự</b> (chữ) và <b>từ</b>.</p>',
  lecture: [
    { h: 'Văn và tự: cách phân biệt của người xưa', html: `<p>Thuật ngữ cổ nhất về chữ Hán là cặp <b>văn</b> 文 – <b>tự</b> 字, do Hứa Thận nêu trong lời tựa <i>Thuyết văn giải tự</i> (năm 100): “Thương Hiệt lúc đầu làm ra chữ, đại khái dựa theo loài mà vẽ hình, nên gọi là <b>văn</b>; về sau hình và thanh ghép thêm vào nhau, thì gọi là <b>tự</b>.” Tên sách “Thuyết văn giải tự” chính là “giảng văn, giải tự”.</p>
<ul><li><b>Văn</b>: chữ có kết cấu đơn giản, một khối không chia nhỏ được — thường là chữ tượng hình, chỉ sự: 日 nhật, 月 nguyệt, 木 mộc, 人 nhân, 山 sơn.</li><li><b>Tự</b>: chữ có kết cấu phức tạp, ghép từ các văn — chữ hội ý, hình thanh: 明 minh (日 + 月), 林 lâm (木 + 木), 江 giang (氵 + 工).</li></ul>
<p>Chữ 字 gồm 宀 (mái nhà) và 子 (đứa con): “sinh con trong nhà”, tức là chữ <i>sinh sôi</i> từ những chữ gốc. Hứa Thận nói: “tự là sinh sôi nảy nở mà dần nhiều lên.” Đây là cách phân biệt về <b>cấu tạo chữ</b> — ta sẽ học kỹ ở phần Lục thư (bài 2, 3). Về sau, chữ “tự” được dùng chung cho mọi chữ Hán, còn “văn” chuyển sang nghĩa văn chương, văn hoá.</p>` },
    { h: 'Tự 字: đơn vị của hệ thống văn tự', html: `<p>Theo cách hiểu hiện nay, <b>tự</b> là <b>chữ nói chung</b>, là một đơn vị của hệ thống văn tự Hán. Mỗi tự thống nhất ba mặt:</p>
<ul><li><b>Hình</b>: hình dạng viết ra (人).</li><li><b>Âm</b>: một âm tiết (nhân — âm Hán Việt; rén — âm Bắc Kinh).</li><li><b>Nghĩa</b>: thường có một hay nhiều nghĩa (người).</li></ul>
<p>Tự là đơn vị của <b>chữ viết</b>, không phải đơn vị của <b>ngôn ngữ</b>. Một văn bản Hán văn trên giấy là một chuỗi các tự đặt cách đều nhau, không có khoảng trống giữa các từ, cũng không có dấu câu (người đọc xưa phải tự ngắt câu — gọi là <b>cú đậu</b>, bài 31). Vì thế việc đầu tiên khi đọc là <b>chia chuỗi tự thành các từ</b>.</p>` },
    { h: 'Từ 詞: đơn vị ý nghĩa của ngôn ngữ', html: `<p><b>Từ</b> là đơn vị ý nghĩa nhỏ nhất có thể dùng độc lập để đặt câu — đơn vị của <b>ngôn ngữ</b>. Quan hệ giữa tự và từ có ba khả năng:</p>
<ol><li><b>Một tự = một từ</b> (từ đơn âm): 人 nhân (người), 馬 mã (ngựa), 木 mộc (cây), 雨 vũ (mưa), 風 phong (gió); và những khái niệm trừu tượng: 仁 nhân (đạo lý, lẽ phải để làm người), 義 nghĩa (định liệu sự việc hợp với lẽ phải), 禮 lễ (khuôn mẫu, phép tắc), 智 trí (hiểu thấu sự lý), 信 tín (lòng tin, không sai lời hẹn).</li>
<li><b>Một tự là một phần của từ đa âm, bản thân vô nghĩa</b>: 葡萄 bồ đào (quả nho), 琵琶 tỳ bà, 徘徊 bồi hồi. Tách riêng 葡 hay 萄 không mang nghĩa gì — giống “cà” trong “cà phê”.</li>
<li><b>Một tự là một phần của từ đa âm, có nghĩa nhưng không giữ nguyên nghĩa</b>: 小人 tiểu nhân không phải “người nhỏ” mà là “kẻ thiếu đức”; 君子 quân tử không còn là “con của vua” mà là “người có đức” (nhớ khoá Triết học Trung Quốc, bài Quân tử). Nghĩa của từ không bằng phép cộng nghĩa của các tự.</li></ol>
<p>Ngược lại, có khi <b>một từ dài hơn một tự</b> mà mỗi tự vẫn giữ nghĩa riêng: 天下 thiên hạ (dưới trời → cả thế giới), 社稷 xã tắc (thần đất + thần lúa → quốc gia). Đây là <b>từ ghép</b> — bài sau sẽ bàn kỹ.</p>` },
    { h: 'Văn ngôn: một ngôn ngữ chủ yếu đơn âm', html: `<p>Đặc điểm quan trọng nhất cần nhớ: <b>trong văn ngôn (Hán văn cổ), đại đa số từ là từ đơn âm — mỗi tự là một từ</b>. Đây là điểm khác lớn với tiếng Hán hiện đại (bạch thoại), nơi phần lớn từ đã thành <b>song âm tiết</b> (hai chữ):</p>
<table class="ac-tbl"><tr><th>Văn ngôn</th><th>Hán ngữ hiện đại</th><th>Nghĩa</th></tr>
<tr><td>目 mục</td><td>眼睛</td><td>mắt</td></tr><tr><td>衣 y</td><td>衣服</td><td>áo</td></tr><tr><td>師 sư</td><td>老師</td><td>thầy</td></tr><tr><td>知 tri</td><td>知道</td><td>biết</td></tr><tr><td>朋 bằng / 友 hữu</td><td>朋友</td><td>bạn</td></tr></table>
<p>Vì sao? Một giả thuyết phổ biến: qua hàng nghìn năm, hệ thống âm của tiếng Hán đơn giản dần (mất phụ âm cuối, mất nhiều phụ âm đầu), sinh ra quá nhiều chữ đồng âm; nói bằng một âm tiết dễ bị nhầm, nên tiếng nói dần ghép đôi các chữ để phân biệt. Nhưng văn ngôn — ngôn ngữ viết — vẫn giữ lối đơn âm cổ.</p>
<p>Với người Việt, đây vừa là lợi thế vừa là bẫy. Lợi thế: âm Hán Việt giữ được mỗi chữ một âm rõ ràng, và ta quen với từ Hán Việt hai chữ. Bẫy: ta có thói quen <b>đọc hai chữ cạnh nhau như một từ Hán Việt quen thuộc</b>.</p>` },
    { h: '⚠️ Cái bẫy lớn: hai chữ cạnh nhau chưa chắc là một từ', html: `<p>Nhiều tổ hợp hai chữ mà ta tưởng là một từ, trong văn ngôn thật ra là <b>hai từ đơn</b> đứng cạnh nhau. Đây là lỗi dịch phổ biến nhất của người mới học:</p>
<ul><li><b>妻子</b>: tiếng Hán hiện đại = “vợ”; văn ngôn thường = <b>vợ và con</b>. Đào Uyên Minh, <i>Đào hoa nguyên ký</i>: 率妻子邑人來此絕境 — “dẫn <b>vợ con</b> cùng người trong ấp đến chốn biệt lập này” (đọc ở phần Văn bản).</li>
<li><b>先生</b>: hiện đại = “ông, thầy”; văn ngôn có khi = <b>người sinh ra trước</b>, bậc cha anh. Luận ngữ 2.8: 有酒食，先生饌 — “có rượu và thức ăn thì <b>bậc cha anh</b> được ăn trước.”</li>
<li><b>可以</b>: hiện đại = “có thể”; văn ngôn có khi là <b>可</b> (có thể) + <b>以</b> (lấy, dùng — giới từ, sau nó lược tân ngữ “cái đó”): “có thể lấy cái đó mà…”.</li>
<li><b>地方</b>: hiện đại = “nơi chốn”; văn ngôn trong câu như 地方千里 = <b>đất</b> (地) <b>vuông</b> (方) nghìn dặm, tức đất rộng nghìn dặm vuông.</li></ul>
<p><b>Nguyên tắc an toàn</b>: khi gặp hai chữ đứng cạnh nhau, hãy thử hiểu <b>từng chữ một</b> trước. Chỉ gộp thành một từ khi (1) tách ra thì vô nghĩa (葡萄), hoặc (2) đó là một từ ghép cố định đã biết (天下, 社稷), và nghĩa gộp hợp với ngữ cảnh. Tra Thiều Chửu cho từng chữ, tra Đào Duy Anh cho từ ghép.</p>` },
    { h: 'Tự, từ và việc phân chia từ loại', html: `<p>Vì đơn vị cơ bản của văn ngôn là <b>tự</b>, nên khi bàn ngữ pháp Hán văn, các giáo trình thường lấy tự làm điểm xuất phát rồi xác định nó đóng vai trò từ gì trong câu (bài 9). Có học giả Trung Quốc còn chủ trương “bản vị tự” — coi tự chứ không phải từ là đơn vị cơ bản của tiếng Hán. Đây là một tranh luận lý thuyết; với người học, chỉ cần nhớ:</p>
<ul><li>Trong văn ngôn, <b>phần lớn trường hợp tự = từ</b>, nên ta học nghĩa từng chữ là chính.</li><li>Phải luôn để ý những trường hợp <b>tự ≠ từ</b>: từ đa âm (bài 7) và tổ hợp hai từ đơn dễ nhầm (mục trên).</li></ul>
<blockquote>Bài tập tư duy: tìm ba từ tiếng Việt gồm hai tiếng mà mỗi tiếng đứng riêng vô nghĩa (như “bồ hóng”, “mặc cả”?) và ba từ mà mỗi tiếng có nghĩa nhưng nghĩa chung khác hẳn (như “ăn ở”, “áo quần”?). Bạn sẽ thấy sự phân biệt tự – từ không xa lạ chút nào.</blockquote>` }
  ],
  texts: [
    { title: 'Văn và tự trong lời tựa Thuyết văn giải tự', src: 'Hứa Thận, Thuyết văn giải tự · Tự (năm 100)', lang: 'zh-TW',
      orig: '倉頡之初作書，蓋依類象形，故謂之文；其後形聲相益，即謂之字。文者，物象之本；字者，言孳乳而浸多也。',
      reading: 'Thương Hiệt chi sơ tác thư, cái y loại tượng hình, cố vị chi văn; kỳ hậu hình thanh tương ích, tức vị chi tự. Văn giả, vật tượng chi bản; tự giả, ngôn tư nhũ nhi tẩm đa dã.',
      vi: 'Thương Hiệt lúc đầu làm ra chữ, đại khái dựa theo từng loài mà vẽ hình, nên gọi là văn; về sau hình và thanh thêm vào nhau, thì gọi là tự. Văn là gốc của hình tượng sự vật; tự là nói sự sinh sôi nảy nở mà dần dần nhiều lên.',
      notes: [['倉頡 Thương Hiệt', 'nhân vật truyền thuyết, tương truyền là sử quan của Hoàng Đế, người sáng tạo chữ'], ['書 thư', 'ở đây: chữ viết'], ['蓋 cái', 'đại khái, có lẽ (phó từ)'], ['依類象形 y loại tượng hình', 'dựa theo loài vật mà mô phỏng hình dạng'], ['相益 tương ích', 'thêm vào nhau, ghép với nhau'], ['孳乳 tư nhũ', 'sinh sôi nảy nở (như sinh con)'], ['浸 tẩm', 'dần dần']],
      guide: ['Tìm trong đoạn hai câu có cấu trúc “… 者，… 也” và “… 謂之 …”. Mỗi cấu trúc dùng để làm gì?', 'Theo Hứa Thận, “văn” và “tự” khác nhau ở cách tạo chữ nào?'],
      comment: '<p>Đoạn văn này chính là định nghĩa gốc của cặp khái niệm trên slide của lớp (văn: kết cấu đơn giản; tự: kết cấu phức tạp). Để ý cấu trúc ngữ pháp: <b>故謂之文</b> “nên gọi nó là văn” — 謂之 (gọi nó là) là một cấu trúc định danh rất hay gặp; và <b>文者，物象之本</b> — “văn là cái gốc của hình tượng sự vật” — mẫu câu phán đoán <b>者…也</b> mà ta sẽ học ở bài 26. Ngay trong bài từ vựng, bạn đã gặp ngữ pháp: đó là lý do khoá này luôn để văn bản thật đi kèm.</p>' },
    { title: 'Vợ con — không phải “vợ”', src: 'Đào Uyên Minh, Đào hoa nguyên ký (thế kỷ V) — trích', lang: 'zh-TW',
      orig: '自云先世避秦時亂，率妻子邑人來此絕境，不復出焉，遂與外人間隔。',
      reading: 'Tự vân tiên thế tị Tần thời loạn, suất thê tử ấp nhân lai thử tuyệt cảnh, bất phục xuất yên, toại dữ ngoại nhân gián cách.',
      vi: 'Họ tự nói rằng tổ tiên tránh loạn thời Tần, dẫn vợ con và người trong ấp đến chốn biệt lập này, không ra ngoài nữa, thế là cách biệt với người bên ngoài.',
      notes: [['自云 tự vân', 'tự nói (云 = nói)'], ['先世 tiên thế', 'đời trước, tổ tiên'], ['率 suất', 'dẫn, đưa'], ['妻子 thê tử', 'vợ và con (hai từ đơn!)'], ['邑人 ấp nhân', 'người cùng ấp, cùng làng'], ['絕境 tuyệt cảnh', 'nơi cách tuyệt, biệt lập (không phải “tuyệt cảnh” = tình thế tuyệt vọng!)'], ['焉 yên', 'ngữ khí từ cuối câu'], ['間隔 gián cách', 'cách biệt']],
      guide: ['Đoạn này có ít nhất ba tổ hợp hai chữ dễ hiểu sai theo nghĩa hiện đại hoặc theo nghĩa Hán Việt quen thuộc. Tìm chúng.', 'Vì sao dịch 妻子 là “vợ” ở đây lại vô lý? (Gợi ý: họ sống ở đó qua nhiều đời.)'],
      comment: '<p>Đoạn trích có tới ba cái bẫy: <b>妻子</b> (vợ con, không phải vợ), <b>絕境</b> (chốn biệt lập — “tuyệt” ở đây là cách tuyệt, không phải tuyệt vọng như từ Hán Việt “tuyệt cảnh” trong tiếng Việt), và <b>先世</b> (tổ tiên). Ngữ cảnh cũng tự báo lỗi: cả một cộng đồng sống biệt lập qua mấy trăm năm thì không thể chỉ có “vợ” mà không có con cái.</p><p>Bài học: <b>ngữ cảnh là người kiểm tra cuối cùng</b>. Khi bản dịch của bạn tạo ra một điều vô lý, gần như chắc chắn bạn đã gộp sai hoặc hiểu sai một từ.</p>' },
    { title: 'Bậc cha anh ăn trước', src: 'Luận ngữ 2.8 · Vi chính', lang: 'zh-TW',
      orig: '子夏問孝。子曰：「色難。有事，弟子服其勞；有酒食，先生饌，曾是以為孝乎？」',
      reading: 'Tử Hạ vấn hiếu. Tử viết: “Sắc nan. Hữu sự, đệ tử phục kỳ lao; hữu tửu tự, tiên sinh soạn, tằng thị dĩ vi hiếu hồ?”',
      vi: 'Tử Hạ hỏi về hiếu. Khổng Tử đáp: “Khó ở nét mặt. Có việc thì con em gánh vác việc nhọc; có rượu và thức ăn thì dâng bậc cha anh ăn trước — chỉ như thế mà đã cho là hiếu sao?”',
      notes: [['色 sắc', 'sắc mặt, nét mặt (giữ được vẻ mặt hoà vui khi hầu cha mẹ mới là khó)'], ['弟子 đệ tử', 'ở đây: con em, người trẻ (không phải “học trò”)'], ['服其勞 phục kỳ lao', 'gánh lấy việc nhọc của bậc trên'], ['食 tự', 'đọc “tự”: thức ăn'], ['先生 tiên sinh', 'người sinh ra trước, bậc cha anh'], ['饌 soạn', 'ăn uống, dọn ăn'], ['曾 tằng', 'lại, há (phó từ nhấn mạnh)']],
      guide: ['Hai từ 弟子 và 先生 trong đoạn này có nghĩa khác với nghĩa quen thuộc của chúng ta thế nào?', 'Đoạn này có thêm cấu trúc 以為 (cho là). Nó là một từ hay hai từ?'],
      comment: '<p>Chương này hay vì có <b>hai</b> từ quen thuộc mang nghĩa khác: <b>弟子</b> ở đây không phải học trò mà là “con em” (người nhỏ tuổi trong nhà), và <b>先生</b> không phải “thầy giáo” mà là “bậc cha anh”. Đặt cạnh nhau, chúng tạo thành một cặp đối: người trẻ — người lớn.</p><p><b>以為</b> cũng đáng chú ý: trong nhiều câu văn ngôn, đó là 以 (lấy) + 為 (làm/cho là) với tân ngữ bị lược hoặc đặt giữa (以…為… “lấy … làm …”), về sau mới dính lại thành một từ “cho rằng”. Ở đây 是以為孝 = “lấy điều này (是) làm hiếu”. Lại một lần nữa: hai chữ cạnh nhau, hãy thử tách trước.</p>' }
  ],
  concepts: [
    { id: 'van-tu', han: '文 · 字', term: 'Văn và tự', def: 'Theo Hứa Thận: văn là chữ kết cấu đơn giản, mô phỏng hình sự vật (tượng hình, chỉ sự); tự là chữ kết cấu phức tạp, ghép từ các văn (hội ý, hình thanh).', ex: '日, 月, 木 là văn; 明 (日 + 月), 林 (木 + 木) là tự.', counter: '“Văn” theo nghĩa văn chương, văn hoá — nghĩa phát triển về sau, không phải thuật ngữ cấu tạo chữ.', rel: ['tu-zi'], write: '文字' },
    { id: 'tu-zi', han: '字', term: 'Tự (chữ)', def: 'Đơn vị của hệ thống văn tự Hán, thống nhất ba mặt hình – âm – nghĩa; mỗi tự là một âm tiết.', ex: '人: hình 人, âm “nhân”, nghĩa “người”.', counter: 'Từ (詞) — đơn vị của ngôn ngữ, có thể gồm nhiều tự.', rel: ['van-tu', 'tu-ci'], write: '字' },
    { id: 'tu-ci', han: '詞', term: 'Từ', def: 'Đơn vị ý nghĩa nhỏ nhất dùng độc lập được, đơn vị của ngôn ngữ. Có thể trùng với tự (từ đơn âm) hoặc gồm nhiều tự (từ đa âm).', ex: '馬 (một tự, một từ); 葡萄 (hai tự, một từ).', counter: 'Một tự đứng riêng không có nghĩa như 葡 — nó là tự, nhưng không phải từ.', rel: ['tu-zi', 'quanhe'], write: '詞' },
    { id: 'quanhe', han: '字 ↔ 詞', term: 'Ba quan hệ giữa tự và từ', def: '(1) Một tự là một từ; (2) tự là một phần vô nghĩa của từ đa âm; (3) tự là một phần có nghĩa của từ đa âm nhưng không giữ nguyên nghĩa.', ex: '(1) 仁 nhân; (2) 琵琶 tỳ bà; (3) 小人 tiểu nhân = kẻ thiếu đức.', counter: 'Hai từ đơn đứng cạnh nhau như 妻子 (vợ + con) — không phải một từ.', rel: ['tu-ci', 'bay'] },
    { id: 'bay', han: '妻子 · 先生', term: 'Bẫy “hai chữ chưa chắc là một từ”', def: 'Văn ngôn chủ yếu đơn âm, nên tổ hợp hai chữ quen thuộc (theo nghĩa hiện đại hay nghĩa Hán Việt) thường là hai từ đơn. Phải thử hiểu từng chữ trước, rồi kiểm tra bằng ngữ cảnh.', ex: '率妻子邑人 = dẫn vợ con và người trong ấp.', counter: 'Từ ghép cố định như 天下, 社稷 — nên hiểu như một từ.', rel: ['quanhe'], write: '妻' }
  ],
  drills: [
    { t: 'mcq', ch: '林', q: 'Theo Hứa Thận, chữ 林 (lâm — rừng) thuộc loại nào?', o: ['Văn', 'Tự'], a: 1, why: '林 ghép từ hai chữ 木, tức là chữ kết cấu phức tạp do các văn ghép lại → tự.' },
    { t: 'mcq', ch: '木', q: 'Chữ 木 (mộc) thuộc loại nào?', o: ['Văn', 'Tự'], a: 0, why: '木 là chữ tượng hình một khối, không chia nhỏ được → văn.' },
    { t: 'mcq', q: 'Tự 字 thống nhất ba mặt nào?', o: ['Hình – âm – nghĩa', 'Chủ – vị – tân', 'Nét – bộ – số nét', 'Thanh – vận – điệu'], a: 0, why: 'Mỗi tự có hình (cách viết), âm (một âm tiết) và nghĩa.' },
    { t: 'mcq', ch: '葡萄', q: 'Trong từ 葡萄 (bồ đào), quan hệ giữa tự và từ là gì?', o: ['Mỗi tự là một từ', 'Hai tự vô nghĩa khi đứng riêng, hợp lại thành một từ', 'Hai tự giữ nguyên nghĩa và cộng lại'], a: 1, why: '葡 hay 萄 tách riêng không mang nghĩa; chỉ cả tổ hợp mới là từ “quả nho”.' },
    { t: 'mcq', ch: '小人', q: '小人 trong Luận ngữ nghĩa là gì?', o: ['Người nhỏ bé (thấp)', 'Trẻ con', 'Kẻ thiếu đức, chỉ biết lợi riêng', 'Người hầu'], a: 2, why: 'Tự 小 và 人 có nghĩa nhưng từ 小人 không giữ nguyên nghĩa “người nhỏ” — nó là khái niệm đạo đức đối lập với quân tử.' },
    { t: 'mcq', ch: '妻子', q: 'Trong câu 率妻子邑人來此絕境, 妻子 nên hiểu là:', o: ['Vợ', 'Vợ và con', 'Người phụ nữ', 'Con gái'], a: 1, why: 'Văn ngôn chủ yếu là từ đơn âm: 妻 (vợ) + 子 (con). Ngữ cảnh — cả cộng đồng sống qua nhiều đời — cũng loại trừ nghĩa “vợ”.' },
    { t: 'mcq', ch: '先生', q: 'Trong câu 有酒食，先生饌, 先生 là:', o: ['Thầy giáo', 'Ông (cách xưng hô lịch sự)', 'Bậc cha anh, người sinh ra trước', 'Người đi trước trên đường'], a: 2, why: 'Ở Luận ngữ 2.8, 先生 đối với 弟子 (con em): bậc cha anh — người lớn tuổi hơn.' },
    { t: 'mcq', q: 'Đặc điểm từ vựng quan trọng nhất của văn ngôn so với tiếng Hán hiện đại là:', o: ['Văn ngôn có nhiều từ song âm tiết hơn', 'Văn ngôn chủ yếu là từ đơn âm (mỗi tự là một từ)', 'Văn ngôn không có từ ghép', 'Văn ngôn không có từ đa âm'], a: 1, why: 'Văn ngôn chủ yếu đơn âm; tiếng Hán hiện đại song âm hoá (目 → 眼睛, 衣 → 衣服).' },
    { t: 'mcq', ch: '絕境', q: '絕境 trong Đào hoa nguyên ký nghĩa là:', o: ['Tình thế tuyệt vọng', 'Chốn biệt lập, cách tuyệt với bên ngoài', 'Cảnh đẹp tuyệt vời', 'Biên giới xa xôi'], a: 1, why: '絕 ở đây là “cách tuyệt”, 境 là “cõi, vùng”: chốn biệt lập. Đừng hiểu theo từ Hán Việt “tuyệt cảnh” trong tiếng Việt hiện nay.' },
    { t: 'tr', src: '率妻子邑人來此絕境', rd: 'Suất thê tử ấp nhân lai thử tuyệt cảnh', a: 'Dẫn vợ con và người trong ấp đến chốn biệt lập này.', why: '率: dẫn; 妻子: vợ và con; 邑人: người cùng ấp; 來: đến; 此: này; 絕境: chốn biệt lập.' },
    { t: 'tr', src: '有酒食，先生饌', rd: 'Hữu tửu tự, tiên sinh soạn', a: 'Có rượu và thức ăn thì (dâng) bậc cha anh ăn.', why: '食 đọc “tự” = thức ăn; 先生 = bậc cha anh; 饌 = ăn, dọn ăn.' }
  ],
  socra: ['Cho ví dụ một từ Hán Việt hai chữ mà bạn hay dùng. Thử tách ra: mỗi chữ có nghĩa gì? Nghĩa của từ có bằng phép cộng hai chữ không?', 'Làm sao biết 天下 là một từ, còn 妻子 trong Đào hoa nguyên ký là hai từ?', 'Văn và tự khác nhau thế nào? Cho mình hai ví dụ mới, không trùng với bài.'],
  feynman: 'Giải thích cho một bạn cùng lớp sự khác nhau giữa tự và từ bằng một ví dụ tiếng Việt và một ví dụ Hán văn, rồi chỉ ra vì sao 妻子 là cái bẫy.',
  essay: 'Chọn một chương Luận ngữ đã học (ví dụ 1.1 hoặc 2.4). Chép nguyên văn, chia chuỗi chữ thành từng từ (dùng dấu / để ngăn), ghi chú chỗ nào là từ đa âm, chỗ nào hai chữ cạnh nhau nhưng là hai từ.',
  exam: {
    points: ['Văn: kết cấu đơn giản (日 月 木); tự: kết cấu phức tạp, ghép từ văn (明 林 江) — theo Thuyết văn giải tự', 'Tự 字: đơn vị của hệ thống văn tự Hán, thống nhất hình – âm – nghĩa', 'Từ 詞: đơn vị ý nghĩa, đơn vị của ngôn ngữ', 'Ba quan hệ: một tự = một từ (仁 義 禮 智 信 / 人 馬 木 雨 風); tự vô nghĩa trong từ đa âm (葡萄 琵琶 徘徊); tự có nghĩa nhưng không giữ nguyên nghĩa (小人 君子)', 'Văn ngôn chủ yếu là từ đơn âm; tiếng Hán hiện đại song âm hoá', 'Bẫy: 妻子 = vợ con, 先生 = bậc cha anh, 地方 = đất vuông…; thử tách từng chữ trước, kiểm tra bằng ngữ cảnh'],
    qs: ['Khi một tự có nhiều nghĩa và đứng trong một tổ hợp hai chữ, bạn sẽ dùng những manh mối nào để quyết định nó thuộc một từ hay đứng riêng?', 'Âm Hán Việt giúp và gây khó cho việc phân biệt tự – từ như thế nào?']
  },
  readings: ['Giáo trình của lớp: phần Tự và Từ', 'Thiều Chửu, Hán Việt tự điển: tra các chữ 妻, 子, 先, 生, 絕, 境 để xem chữ có những nghĩa nào', 'Đọc trọn Đào hoa nguyên ký (bản có nguyên văn và chú thích)']
};

const HV_DONDAAM = {
  id: 'hv-dondaam', kind: 'lang', short: 'Cấu tạo từ', title: 'Từ đơn âm, đa âm · Từ đơn, từ ghép', sub: 'Điệp tự, song thanh, điệp vận, từ ngoại lai, từ ghép — và cách xác định ranh giới từ khi đọc', who: 'Phần II · Từ vựng văn ngôn',
  goals: ['Phân biệt từ đơn âm và từ đa âm; biết từ đa âm ba âm tiết trở lên chủ yếu là phiên âm', 'Nhận diện hiện tượng rút gọn từ song âm thành đơn âm trong thơ (麒麟 → 麟)', 'Phân loại từ đơn đa âm: từ láy (điệp tự, song thanh, điệp vận) và từ ngoại lai', 'Phân biệt từ ghép đẳng lập và từ ghép chính phụ; hiểu nghĩa từ ghép không phải phép cộng'],
  q: '“Bồi hồi”, “lung linh”, “tỳ bà”, “bồ tát”, “xã tắc” — bạn dùng những từ này trong tiếng Việt. Bạn có biết chúng được cấu tạo theo những cách rất khác nhau không?',
  context: '<p>Bài trước phân biệt tự và từ. Bài này đi sâu vào <b>cấu tạo của từ</b>: theo số âm tiết (đơn âm / đa âm) và theo cách kết hợp (từ đơn / từ ghép). Hai cách chia này cắt nhau: một từ đa âm có thể là từ đơn (葡萄 — không chia nhỏ được) hoặc từ ghép (天下 — mỗi chữ có nghĩa).</p><p>Rất nhiều ví dụ trong bài là từ Hán Việt bạn đã quen — học bài này cũng là học về gốc gác của tiếng Việt.</p>',
  lecture: [
    { h: 'Hai cách chia từ: theo âm tiết và theo cấu tạo', html: `<p>Có hai trục phân loại, đừng lẫn với nhau:</p>
<table class="ac-tbl"><tr><th></th><th>Từ đơn (đơn thuần, không chia nhỏ về nghĩa)</th><th>Từ ghép (gồm các thành tố có nghĩa)</th></tr>
<tr><th>Đơn âm (1 tự)</th><td>家 gia, 身 thân, 牛 ngưu, 峰 phong, 嶺 lĩnh</td><td>—</td></tr>
<tr><th>Đa âm (≥ 2 tự)</th><td>Từ láy: 悠悠, 徘徊<br>Từ ngoại lai: 葡萄, 菩薩</td><td>天下, 社稷, 干戈, 君子</td></tr></table>
<p>Như vậy: mọi từ đơn âm đều là từ đơn; nhưng từ đa âm có thể là từ đơn (nếu không tách được thành các phần có nghĩa) hoặc từ ghép.</p>` },
    { h: 'Từ đơn âm và từ đa âm', html: `<p><b>Từ đơn âm</b> được biểu thị bằng <b>một tự</b>, thống nhất ba mặt hình – âm – nghĩa: 仁 nhân, 義 nghĩa, 禮 lễ, 智 trí, 信 tín. Như bài trước đã nói, đây là kiểu từ chiếm đại đa số trong văn ngôn.</p>
<p><b>Từ đa âm</b> được biểu thị bằng <b>hai tự trở lên</b>. Trong đó:</p>
<ul><li><b>Từ song âm tiết</b> (hai âm tiết) chiếm đa số.</li><li><b>Từ ba âm tiết trở lên</b> rất ít, phần lớn là <b>phiên âm</b> tên sự vật, chức tước, địa danh, thuật ngữ ngoại lai: 巴羅密 ba la mật (quả mít — theo ví dụ của lớp), 波羅蜜多 ba la mật đa (thuật ngữ Phật giáo, “đến bờ bên kia”, phiên âm từ tiếng Phạn), 單于 thiền vu (vua Hung Nô).</li></ul>
<p>Tên các loài vật nhỏ thường là từ song âm không tách được: 蝴蝶 hồ điệp (con bướm), 蜘蛛 tri thù (con nhện), 螞蟻 mã nghĩ (con kiến), 蛤蚧 cáp giới (con tắc kè). Để ý chúng đều có chung bộ 虫 (trùng) — hai chữ cùng bộ là dấu hiệu thường gặp của một từ song âm không tách được.</p>` },
    { h: 'Rút gọn từ song âm thành đơn âm', html: `<p>Trong <b>thơ và văn vần</b>, vì số chữ bị giới hạn (năm chữ, bảy chữ một câu), từ song âm thường được <b>rút gọn</b> còn một chữ:</p>
<ul><li>麒麟 kỳ lân → 麟 lân (con thú trong thần thoại).</li><li>鳳凰 phượng hoàng → 鳳 phượng.</li><li>鴛鴦 uyên ương → 鴛 hoặc 鴦.</li></ul>
<p>Hệ quả khi đọc: gặp một chữ như 麟 đứng một mình trong thơ, phải nhận ra nó là <b>hình thức rút gọn</b> và dịch đầy đủ (“con kỳ lân”). Ví dụ nổi tiếng: Xuân Thu chép năm 481 TCN “tây thú hoạch lân” (西狩獲麟 — đi săn ở phía tây bắt được con lân); truyền thống kể Khổng Tử dừng bút chép Xuân Thu ở câu này. Thành ngữ “tuyệt bút ư hoạch lân” (dừng bút ở chỗ bắt được lân) cũng từ đây.</p>` },
    { h: 'Từ đơn đa âm (I): từ láy — điệp tự, song thanh, điệp vận', html: `<p>Phần lớn từ đơn nhiều âm tiết là <b>từ láy</b> — các âm tiết lặp lại toàn bộ hoặc một phần. Văn ngôn có ba kiểu:</p>
<ol><li><b>Láy toàn phần — điệp tự</b> (重言, lặp chữ): 悠悠 du du (xa xăm, dằng dặc), 蕭蕭 tiêu tiêu (tiếng gió hiu hắt), 青青 thanh thanh (xanh xanh), 關關 quan quan (tiếng chim kêu). Điệp tự thường miêu tả âm thanh, trạng thái, cảm xúc — rất nhiều trong Kinh Thi.</li>
<li><b>Láy một phần — song thanh</b> (雙聲): hai âm tiết <b>cùng phụ âm đầu</b>: 玲瓏 linh lung (lóng lánh), 參差 sâm si (so le), 仿佛 phảng phất.</li>
<li><b>Láy một phần — điệp vận</b> (疊韻): hai âm tiết <b>cùng vần</b>: 徘徊 bồi hồi (đi đi lại lại, quanh quẩn), 盤桓 bàn hoàn (quanh quẩn, lần lữa), 窈窕 yểu điệu, 逍遙 tiêu dao.</li></ol>
<p><b>Ghi chú về thuật ngữ:</b> slide của lớp gộp các ví dụ láy một phần (lung linh, bồi hồi, bàn hoàn) dưới tên chung “song thanh”. Nhiều giáo trình gọi chung là “song thanh điệp vận”. Nếu tách kỹ thì <i>bồi hồi, bàn hoàn</i> thuộc điệp vận (trùng vần), còn <i>linh lung</i> thuộc song thanh (trùng phụ âm đầu). Khi làm bài trên lớp, hãy dùng cách gọi của thầy cô; hiểu cả hai sẽ giúp bạn không bị lúng túng. Lưu ý thêm: trong tiếng Hán, từ “lung linh” viết là <b>玲瓏</b> (linh lung) — người Việt đọc đảo thành “lung linh”.</p>
<p><b>Mẹo nhận diện:</b> hai chữ cùng bộ thủ (徘徊 cùng bộ 彳, 玲瓏 cùng bộ 王/玉) và âm Hán Việt có phụ âm đầu hoặc vần lặp lại → rất có thể là từ láy, phải dịch cả cụm.</p>` },
    { h: 'Từ đơn đa âm (II): từ cổ và từ ngoại lai', html: `<p>Loại thứ hai là những từ vay mượn hoặc phiên âm từ ngôn ngữ khác, mà mỗi chữ chỉ ghi âm:</p>
<ul><li>Từ Phật giáo, phiên âm tiếng Phạn: 剎那 sát na (khoảnh khắc cực ngắn, kṣaṇa), 菩提 bồ đề (giác ngộ, bodhi), 菩薩 bồ tát (bodhisattva), 涅槃 niết bàn (nirvāṇa), 佛陀 phật đà (buddha — rút gọn thành 佛 phật).</li>
<li>Từ đi qua Con đường tơ lụa từ Tây Vực: 琵琶 tỳ bà (nhạc cụ), 葡萄 bồ đào (nho), 苜蓿 mục túc (cỏ linh lăng), 獅子 sư tử.</li></ul>
<p>Để ý hiện tượng <b>rút gọn</b> cũng xảy ra ở đây: 佛陀 → 佛, 菩提薩埵 → 菩薩. Và tiếng Việt vay lại qua âm Hán Việt: niết bàn, bồ tát, sát na (“trong khoảnh khắc sát na”), tỳ bà. Như vậy những từ này đi một hành trình dài: tiếng Phạn → chữ Hán → âm Hán Việt.</p>` },
    { h: 'Từ ghép và cách xác định ranh giới từ', html: `<p><b>Từ ghép</b> gồm hai (hay nhiều) tự <b>đều có nghĩa</b>, kết hợp thành một nghĩa mới. Hai kiểu chính:</p>
<ul><li><b>Ghép đẳng lập</b> (hai thành tố ngang nhau): 社稷 xã tắc (thần đất + thần lúa → quốc gia), 干戈 can qua (khiên + giáo → chiến tranh), 骨肉 cốt nhục (xương + thịt → ruột thịt), 國家 quốc gia, 父母 phụ mẫu.</li>
<li><b>Ghép chính phụ</b> (một thành tố bổ nghĩa cho thành tố kia, thành tố phụ đứng <b>trước</b>): 天子 thiên tử (con của trời → vua), 小人 tiểu nhân, 君子 quân tử, 天下 thiên hạ (dưới trời → cả thế giới).</li></ul>
<p>Nghĩa của từ ghép thường <b>không phải phép cộng</b>: 干戈 không phải “khiên và giáo” mà là “chiến tranh” (hoán dụ). 社稷 không phải “hai vị thần” mà là “đất nước”. Đây là nghĩa mở rộng (bài sau).</p>
<p><b>Quy trình xác định ranh giới từ khi đọc</b> (tổng hợp bài 6 – 7):</p>
<ol><li>Hai chữ có phải từ láy (lặp chữ, lặp phụ âm đầu/vần, cùng bộ) hay phiên âm (tách riêng vô nghĩa)? → gộp thành một từ đơn.</li>
<li>Có phải từ ghép cố định đã biết (tra Đào Duy Anh)? → gộp, nhưng kiểm tra ngữ cảnh.</li>
<li>Nếu không → hiểu từng chữ là một từ đơn, rồi kiểm tra bằng ngữ cảnh (nhớ bẫy 妻子).</li></ol>` }
  ],
  texts: [
    { title: 'Kinh Thi mở đầu: điệp tự, điệp vận và từ ghép', src: 'Kinh Thi · Chu Nam · Quan thư (đoạn đầu)', lang: 'zh-TW',
      orig: '關關雎鳩，在河之洲。\n窈窕淑女，君子好逑。',
      reading: 'Quan quan thư cưu, tại hà chi châu.\nYểu điệu thục nữ, quân tử hảo cầu.',
      vi: 'Đôi chim thư cưu kêu “quan quan”, ở trên cồn giữa sông.\nNgười con gái hiền thục yểu điệu, là bạn tốt của người quân tử.',
      notes: [['關關 quan quan', 'điệp tự, tượng thanh: tiếng chim kêu hoà nhau'], ['雎鳩 thư cưu', 'tên một loài chim nước (từ song âm, tên loài vật)'], ['洲 châu', 'cồn, bãi giữa sông'], ['窈窕 yểu điệu', 'điệp vận: dáng thướt tha, dịu dàng (cũng hiểu là sâu kín, nết na)'], ['淑女 thục nữ', 'ghép chính phụ: người con gái hiền'], ['君子 quân tử', 'ghép chính phụ; ở đây chỉ chàng trai quý tộc'], ['好逑 hảo cầu', 'người bạn đời tốt (逑 = 仇, bạn đôi)']],
      guide: ['Tìm trong hai câu thơ: một từ điệp tự, một từ điệp vận, một từ tên loài vật, hai từ ghép chính phụ.', '之 trong 河之洲 có chức năng gì? (Gợi ý: định ngữ đứng trước danh từ.)'],
      comment: '<p>Đây là bài thơ đầu tiên của Kinh Thi — và chỉ trong tám chữ đầu đã có gần đủ các kiểu cấu tạo từ của bài này: điệp tự <b>關關</b>, tên loài chim <b>雎鳩</b>, điệp vận <b>窈窕</b>, từ ghép <b>淑女</b>, <b>君子</b>. Chữ <b>君子</b> ở đây còn mang nghĩa gốc (chàng trai quý tộc), chưa phải nghĩa đạo đức của Khổng Tử — một ví dụ đẹp cho bài sau về nghĩa cổ và sự biến đổi nghĩa.</p><p><b>河之洲</b>: 河 (sông) là định ngữ, đứng <b>trước</b> 洲 (cồn), nối bằng 之 — “cồn của sông”, tức cồn giữa sông. Đây là trật tự định ngữ – danh từ mà người Việt phải đảo khi dịch.</p>' },
    { title: 'Tiếng gió hiu hắt sông Dịch', src: 'Sử ký · Thích khách liệt truyện — bài ca của Kinh Kha', lang: 'zh-TW',
      orig: '風蕭蕭兮易水寒，\n壯士一去兮不復還。',
      reading: 'Phong tiêu tiêu hề Dịch thuỷ hàn,\nTráng sĩ nhất khứ hề bất phục hoàn.',
      vi: 'Gió hiu hắt chừ, sông Dịch lạnh,\nTráng sĩ một đi chừ, không trở về.',
      notes: [['蕭蕭 tiêu tiêu', 'điệp tự: tiếng gió thổi hiu hắt'], ['兮 hề', 'ngữ khí từ giữa câu trong thơ Sở (“chừ”)'], ['易水 Dịch thuỷ', 'sông Dịch (nước Yên)'], ['壯士 tráng sĩ', 'ghép chính phụ: người dũng sĩ'], ['去 khứ', 'rời đi (nghĩa cổ: rời khỏi, không phải “đi đến”)'], ['復 phục', 'lại, trở lại']],
      guide: ['Điệp tự 蕭蕭 tả âm thanh hay tạo không khí? Thử dịch bằng một từ láy tiếng Việt.', 'Chữ 去 ở đây nghĩa là “đi đến” hay “rời đi”? (Bài sau sẽ bàn nghĩa cổ của 去.)'],
      comment: '<p>Kinh Kha hát bài này bên sông Dịch trước khi đi hành thích Tần Vương. Điệp tự <b>蕭蕭</b> vừa là tiếng gió vừa là tâm trạng — một chức năng điển hình của từ láy trong thơ: gợi cảm giác bằng âm thanh. Tiếng Việt dịch rất tự nhiên bằng từ láy “hiu hắt”, “hiu hiu”.</p><p>Đây cũng là ví dụ về chữ <b>去</b> mang nghĩa cổ “rời đi”, và <b>兮</b> — một hư từ chỉ có trong thể thơ Sở từ (bài 20).</p>' },
    { title: 'Bàn hoàn và bồi hồi', src: 'Đào Uyên Minh, Quy khứ lai từ — trích', lang: 'zh-TW',
      orig: '景翳翳以將入，撫孤松而盤桓。',
      reading: 'Cảnh ế ế dĩ tương nhập, phủ cô tùng nhi bàn hoàn.',
      vi: 'Bóng mặt trời mờ mờ sắp lặn, (ta) vuốt cây thông lẻ loi mà lần lữa quanh quẩn.',
      notes: [['景 cảnh', 'ở đây: ánh mặt trời, bóng nắng (nghĩa cổ)'], ['翳翳 ế ế', 'điệp tự: mờ mờ, tối dần'], ['以 dĩ', 'liên từ, nối hai vế'], ['將 tương', 'sắp (phó từ)'], ['撫 phủ', 'vuốt, xoa'], ['孤松 cô tùng', 'cây thông đứng một mình'], ['盤桓 bàn hoàn', 'điệp vận: quanh quẩn, lần lữa không nỡ rời']],
      guide: ['Câu này có một điệp tự và một từ láy điệp vận. Tìm chúng.', 'Chủ ngữ của câu bị lược. Bạn khôi phục chủ ngữ là ai?'],
      comment: '<p>Bài “Quy khứ lai từ” (Về đi thôi) là lời từ quan về quê của Đào Uyên Minh. Hai chữ <b>盤桓</b> — quanh quẩn bên cây thông — diễn tả tâm trạng thong thả, lưu luyến. Trong tiếng Việt, “bàn hoàn” chuyển sang nghĩa “bối rối, băn khoăn”; ở đây phải hiểu theo nghĩa gốc “đi đi lại lại, lần lữa”.</p><p>Câu cũng cho thấy hai hiện tượng ngữ pháp sẽ học sau: <b>tỉnh lược chủ ngữ</b> (người vuốt cây thông là tác giả, không được nói ra) và <b>景</b> mang nghĩa cổ “ánh mặt trời”.</p>' }
  ],
  concepts: [
    { id: 'don-am', han: '單音詞', term: 'Từ đơn âm', def: 'Từ được biểu thị bằng một tự, thống nhất hình – âm – nghĩa; kiểu từ chiếm đa số trong văn ngôn.', ex: '仁, 義, 禮, 智, 信; 家, 身, 牛.', counter: 'Từ đa âm như 蝴蝶 — hai tự mới thành một từ.', rel: ['da-am'], write: '單' },
    { id: 'da-am', han: '多音詞', term: 'Từ đa âm', def: 'Từ biểu thị bằng hai tự trở lên; song âm tiết chiếm đa số, ba âm tiết trở lên rất ít (chủ yếu phiên âm). Trong thơ, từ song âm hay bị rút gọn (麒麟 → 麟).', ex: '蝴蝶 hồ điệp, 蜘蛛 tri thù, 蛤蚧 cáp giới; 巴羅密 ba la mật.', counter: 'Hai từ đơn đứng cạnh nhau (妻子 = vợ + con).', rel: ['don-am', 'lay', 'ngoai-lai'] },
    { id: 'lay', han: '重言 · 雙聲 · 疊韻', term: 'Từ láy: điệp tự, song thanh, điệp vận', def: 'Từ đơn nhiều âm tiết có âm lặp lại: điệp tự (lặp nguyên chữ), song thanh (cùng phụ âm đầu), điệp vận (cùng vần). Slide của lớp gọi chung láy một phần là “song thanh”.', ex: 'Điệp tự 悠悠, 蕭蕭; song thanh 玲瓏 (linh lung), 參差; điệp vận 徘徊, 盤桓, 窈窕.', counter: 'Từ ghép đẳng lập như 父母 — hai chữ không lặp âm, mỗi chữ có nghĩa riêng.', rel: ['da-am'], write: '徘徊' },
    { id: 'ngoai-lai', han: '外來詞', term: 'Từ ngoại lai, từ phiên âm', def: 'Từ vay mượn từ ngôn ngữ khác, mỗi chữ chỉ ghi âm; nhiều từ Phật giáo (tiếng Phạn) và từ Tây Vực.', ex: '剎那 sát na, 菩提 bồ đề, 菩薩 bồ tát, 琵琶 tỳ bà, 葡萄 bồ đào.', counter: 'Từ ghép thuần Hán như 天子 — mỗi chữ có nghĩa.', rel: ['da-am'], write: '菩薩' },
    { id: 'tu-ghep', han: '複合詞', term: 'Từ ghép đẳng lập và chính phụ', def: 'Từ gồm các tự đều có nghĩa. Đẳng lập: hai thành tố ngang nhau (社稷, 干戈); chính phụ: thành tố phụ đứng trước bổ nghĩa cho thành tố chính (天子, 小人). Nghĩa thường không phải phép cộng.', ex: '干戈 can qua = chiến tranh; 社稷 xã tắc = quốc gia.', counter: 'Từ láy 徘徊 — không tách thành hai phần có nghĩa.', rel: ['da-am'], write: '社稷' }
  ],
  drills: [
    { t: 'mcq', ch: '悠悠', q: '悠悠 (du du) thuộc kiểu từ nào?', o: ['Điệp tự (láy toàn phần)', 'Điệp vận', 'Từ ghép đẳng lập', 'Từ ngoại lai'], a: 0, why: 'Lặp nguyên một chữ → điệp tự.' },
    { t: 'mcq', ch: '徘徊', q: '徘徊 (bồi hồi) — nếu phân biệt kỹ song thanh và điệp vận — thuộc loại nào?', o: ['Song thanh (cùng phụ âm đầu)', 'Điệp vận (cùng vần)', 'Điệp tự', 'Từ ghép chính phụ'], a: 1, why: 'bồi – hồi (Bắc Kinh pái – huái) trùng vần → điệp vận. Slide của lớp gộp chung dưới “láy một phần (song thanh)”.' },
    { t: 'mcq', ch: '玲瓏', q: '玲瓏 (linh lung) thuộc loại nào?', o: ['Song thanh (cùng phụ âm đầu)', 'Điệp vận', 'Điệp tự', 'Từ ngoại lai'], a: 0, why: 'linh – lung (líng – lóng) cùng phụ âm đầu l → song thanh. Người Việt đọc đảo thành “lung linh”.' },
    { t: 'mcq', ch: '剎那', q: '剎那 (sát na) là:', o: ['Từ láy', 'Từ ghép đẳng lập', 'Từ ngoại lai phiên âm từ tiếng Phạn', 'Hai từ đơn'], a: 2, why: 'kṣaṇa (khoảnh khắc) trong tiếng Phạn, phiên âm qua Phật giáo.' },
    { t: 'mcq', ch: '社稷', q: '社稷 (xã tắc) là kiểu từ gì và nghĩa là gì?', o: ['Từ láy, nghĩa “vững vàng”', 'Từ ghép đẳng lập, nghĩa “quốc gia”', 'Từ ghép chính phụ, nghĩa “thần đất”', 'Từ ngoại lai'], a: 1, why: '社 (thần đất) + 稷 (thần lúa) ngang hàng → đẳng lập; nghĩa mở rộng: quốc gia.' },
    { t: 'mcq', ch: '天子', q: '天子 (thiên tử) là:', o: ['Từ ghép đẳng lập', 'Từ ghép chính phụ', 'Từ láy', 'Từ đơn âm'], a: 1, why: '天 bổ nghĩa cho 子 (con của trời), thành tố phụ đứng trước → chính phụ.' },
    { t: 'mcq', ch: '麟', q: 'Chữ 麟 đứng một mình trong thơ thường là:', o: ['Một từ đơn âm độc lập vốn có', 'Hình thức rút gọn của từ song âm 麒麟 (kỳ lân)', 'Một từ ngoại lai', 'Một hư từ'], a: 1, why: 'Trong thơ và văn vần, từ song âm thường rút gọn còn một chữ: 麒麟 → 麟.' },
    { t: 'mcq', q: 'Từ đa âm ba âm tiết trở lên trong văn ngôn chủ yếu là:', o: ['Từ láy', 'Phiên âm tên sự vật, chức tước, thuật ngữ ngoại lai', 'Từ ghép đẳng lập', 'Thành ngữ'], a: 1, why: 'Ví dụ 巴羅密 ba la mật, 波羅蜜多, 單于 thiền vu.' },
    { t: 'mcq', ch: '干戈', q: '干戈 (can qua) trong văn cổ thường nghĩa là:', o: ['Cái khiên và cây giáo (nghĩa đen)', 'Chiến tranh', 'Binh lính', 'Vũ khí nói chung'], a: 1, why: 'Từ ghép đẳng lập, nghĩa mở rộng theo hoán dụ: dụng cụ chiến tranh → chiến tranh.' },
    { t: 'tr', src: '關關雎鳩，在河之洲。', rd: 'Quan quan thư cưu, tại hà chi châu.', a: 'Đôi chim thư cưu kêu quan quan, ở trên cồn giữa sông.', why: '關關: tiếng chim (điệp tự); 雎鳩: tên chim; 在: ở; 河之洲: cồn của sông — định ngữ 河 đứng trước, nối bằng 之.' },
    { t: 'tr', src: '撫孤松而盤桓', rd: 'Phủ cô tùng nhi bàn hoàn', a: '(Ta) vuốt cây thông lẻ loi mà quanh quẩn, lần lữa.', why: 'Chủ ngữ bị lược; 撫: vuốt; 孤松: cây thông lẻ (chính phụ); 而: mà; 盤桓: điệp vận, quanh quẩn.' }
  ],
  socra: ['Cho mình hai từ láy tiếng Việt gốc Hán (ngoài bài) và thử xếp chúng vào điệp tự, song thanh hay điệp vận.', 'Vì sao hai chữ cùng bộ thủ thường là dấu hiệu của một từ không tách được?', 'Khác nhau giữa 干戈 (từ ghép) và 葡萄 (từ ngoại lai) là gì, nếu cả hai đều là từ đa âm?'],
  feynman: 'Giải thích sơ đồ hai trục (đơn âm/đa âm × từ đơn/từ ghép) cho một người bạn, mỗi ô một ví dụ.',
  essay: 'Lấy bài thơ “Quan thư” (đoạn đầu) hoặc bài ca của Kinh Kha: phân tích cấu tạo của từng từ (đơn âm/đa âm, láy, ghép), rồi dịch nghĩa sát từng chữ.',
  exam: {
    points: ['Hai trục: số âm tiết (đơn âm / đa âm) và cấu tạo (từ đơn / từ ghép)', 'Từ đơn âm: một tự, hình – âm – nghĩa (仁 義 禮 智 信)', 'Từ đa âm: song âm tiết chiếm đa số; ≥ 3 âm tiết chủ yếu phiên âm (巴羅密; 蝴蝶, 蜘蛛, 螞蟻, 蛤蚧)', 'Rút gọn trong thơ: 麒麟 → 麟, 鳳凰 → 鳳', 'Từ láy: điệp tự (悠悠 蕭蕭), song thanh (玲瓏), điệp vận (徘徊 盤桓 窈窕) — slide gộp láy một phần là “song thanh”', 'Từ ngoại lai: 剎那, 琵琶, 葡萄, 菩提, 菩薩', 'Từ ghép đẳng lập (社稷, 干戈) và chính phụ (天子, 小人); nghĩa không phải phép cộng', 'Quy trình xác định ranh giới từ: láy/phiên âm → từ ghép cố định → tách từng chữ + kiểm tra ngữ cảnh'],
    qs: ['Tiếng Việt vay nhiều từ láy và từ ngoại lai qua âm Hán Việt. Có từ nào đã đổi nghĩa khi vào tiếng Việt (như “bàn hoàn”)?', 'Vì sao thơ hay rút gọn từ song âm? Điều đó gây khó gì cho người đọc?']
  },
  readings: ['Giáo trình của lớp: phần Từ đơn và từ ghép', 'Kinh Thi — bài Quan thư (đọc trọn, để ý các từ láy)', 'Đào Duy Anh, Hán Việt từ điển: tra 社稷, 干戈, 骨肉, 盤桓']
};

const HV_NGHIA = {
  id: 'hv-nghia', kind: 'lang', short: 'Nghĩa của từ', title: 'Nghĩa của từ', sub: 'Nghĩa gốc và nghĩa mở rộng, nghĩa cổ và nghĩa mới, từ đồng nghĩa, từ nhiều nghĩa — đọc văn cổ bằng con mắt lịch sử', who: 'Phần II · Từ vựng văn ngôn',
  goals: ['Phân biệt nghĩa gốc và nghĩa mở rộng; dùng hình thể chữ để tìm nghĩa gốc (解 = 角 + 刀 + 牛)', 'Nêu được các con đường mở rộng nghĩa (dẫn thân, giả tá)', 'Phân biệt nghĩa cổ và nghĩa mới; biết vì sao không nên dùng từ điển Hán ngữ hiện đại cho văn bản cổ', 'Phân biệt các từ đồng nghĩa theo phạm vi và điều kiện sử dụng (崩 / 薨 / 卒 / 不祿 / 死)'],
  q: 'Chữ 走 người Trung Quốc ngày nay đọc là “đi”. Vậy khi Hàn Phi viết 兔走觸株, con thỏ “đi” đâm vào gốc cây sao? Nghĩa của một chữ có đứng yên qua hai nghìn năm không?',
  context: '<p>Học thuộc một nghĩa cho mỗi chữ là chưa đủ. Một chữ Hán thường có <b>nhiều nghĩa</b>, sinh ra từ một <b>nghĩa gốc</b>, và nghĩa của nó <b>đổi theo thời gian</b>. Đọc văn cổ mà dùng nghĩa hiện đại là nguồn lỗi lớn thứ hai (sau lỗi gộp sai từ ở bài 6).</p><p>Tin tốt cho người Việt: âm Hán Việt và từ Hán Việt <b>giữ lại rất nhiều nghĩa cổ</b> mà tiếng Hán hiện đại đã mất. Bài này sẽ cho bạn thấy điều đó.</p>',
  lecture: [
    { h: 'Nghĩa gốc và nghĩa mở rộng', html: `<p><b>Nghĩa gốc</b> (本義 bản nghĩa): nghĩa nhất thiết phải có, được xác định là nghĩa cơ bản của từ trong từ điển — thường là nghĩa mà hình chữ phản ánh. <b>Nghĩa mở rộng</b> (引申義 dẫn thân nghĩa): nghĩa cụ thể trong kết hợp từ, phát triển từ nghĩa gốc; có thể có, có thể không.</p>
<p>Ví dụ trên lớp: <b>解</b> giải.</p>
<ul><li>Xét hình thể chữ: 角 giác (cặp sừng) + 刀 đao (dao) + 牛 ngưu (con trâu) → <b>dùng dao làm thịt trâu</b>, cắt lấy bộ sừng. Đó là nghĩa gốc. Trang Tử kể chuyện 庖丁解牛 — anh bếp Đinh mổ trâu (đọc ở phần Văn bản).</li>
<li>Nghĩa mở rộng: tách ra, phanh ra (分解 phân giải) → làm cho rõ ràng (解釋 giải thích) → cởi bỏ (解衣 giải y — cởi áo) → thoát khỏi (解脫 giải thoát) → giải quyết.</li></ul>
<p>Các ví dụ khác cho thấy hình chữ là manh mối tìm nghĩa gốc:</p>
<ul><li><b>本</b> bản: 木 (cây) + một vạch ở gốc → <b>gốc cây</b> → căn bản, nguồn gốc. 末 mạt: vạch ở ngọn → <b>ngọn cây</b> → cuối, phần ngọn (bản mạt = gốc ngọn).</li>
<li><b>兵</b> binh: hai tay cầm cái rìu (斤) → <b>binh khí</b> → người cầm binh khí, quân lính → việc quân.</li>
<li><b>習</b> tập: chim non vỗ cánh (羽) → <b>tập bay</b> → luyện tập (nhớ 學而時習之).</li>
<li><b>道</b> đạo: <b>con đường</b> → phương pháp → đạo lý → và cả <b>nói</b> (不足為外人道也 — “không đáng nói cho người ngoài biết”, Đào hoa nguyên ký).</li></ul>
<p>Chú ý: chiết tự để tìm nghĩa gốc phải dựa trên <b>hình chữ cổ</b> (giáp cốt, kim văn, triện), không chỉ hình chữ khải hiện nay — phần Lục thư sẽ bàn kỹ.</p>` },
    { h: 'Các con đường mở rộng nghĩa', html: `<p>Một chữ có thể có nghĩa mới bằng hai con đường rất khác nhau:</p>
<ol><li><b>Dẫn thân</b> (引申): nghĩa mới phát triển từ nghĩa gốc theo liên tưởng — có <b>quan hệ logic</b> với nghĩa gốc.
<ul><li>Theo <i>tương đồng</i> (ẩn dụ): 本 gốc cây → gốc rễ của sự việc.</li><li>Theo <i>gần gũi</i> (hoán dụ): 兵 binh khí → người cầm binh khí; 干戈 khiên giáo → chiến tranh.</li><li>Từ <i>cụ thể</i> đến <i>trừu tượng</i>: 解 mổ trâu → giải thích, giải thoát.</li></ul></li>
<li><b>Giả tá</b> (假借): mượn chữ đồng âm để ghi một từ khác — nghĩa mới <b>không liên quan</b> đến nghĩa gốc. 來 vốn là cây lúa mạch → mượn ghi “đến”; 而 vốn là râu → mượn làm liên từ “mà”; 其 vốn là cái nia → mượn làm đại từ “ấy, của nó”.</li></ol>
<p>Phân biệt hai con đường này rất quan trọng: nghĩa dẫn thân thì <b>suy ra được</b> từ nghĩa gốc (nhớ một nghĩa gốc là hiểu được cả chùm nghĩa); nghĩa giả tá thì <b>phải học riêng</b>. Hầu hết hư từ là kết quả của giả tá hoặc hư hoá (bài 9).</p>` },
    { h: 'Nghĩa cổ và nghĩa mới', html: `<p><b>Nghĩa cổ</b>: nghĩa trong thư tịch, văn bản cổ đại. <b>Nghĩa mới</b>: nghĩa trong khẩu ngữ, chủ yếu từ Đường – Tống trở đi cho đến thời hiện đại. Ví dụ trên lớp:</p>
<ul><li><b>走</b> tẩu: cổ = <b>chạy</b> → mới = đi (chậm). Hàn Phi: 兔走觸株 — “con thỏ <b>chạy</b> đâm vào gốc cây”.</li>
<li><b>快</b> khoái: cổ = <b>vui, sướng</b> → mới = nhanh. Tống Ngọc: 快哉此風 — “sướng thay ngọn gió này!”.</li></ul>
<p>Thêm một số chữ hay gặp:</p>
<table class="ac-tbl"><tr><th>Chữ</th><th>Nghĩa cổ</th><th>Nghĩa mới</th><th>Tiếng Việt còn giữ nghĩa cổ</th></tr>
<tr><td>走 tẩu</td><td>chạy</td><td>đi</td><td>tẩu thoát, bôn tẩu</td></tr>
<tr><td>快 khoái</td><td>vui, sướng</td><td>nhanh</td><td>khoái chí, khoái lạc</td></tr>
<tr><td>去 khứ</td><td>rời khỏi</td><td>đi đến</td><td>khứ hồi, quá khứ, trừ khử</td></tr>
<tr><td>涕 thế</td><td>nước mắt</td><td>nước mũi</td><td>“thế khấp” (khóc chảy nước mắt)</td></tr>
<tr><td>湯 thang</td><td>nước nóng</td><td>canh</td><td>“phó thang đạo hoả” (xông vào nước sôi lửa bỏng)</td></tr>
<tr><td>臭 xú</td><td>mùi nói chung</td><td>mùi hôi</td><td>(tiếng Việt đã theo nghĩa mới: xú uế)</td></tr>
<tr><td>再 tái</td><td>hai lần</td><td>lại, lần nữa</td><td>tái bái (lạy hai lạy)</td></tr>
<tr><td>景 cảnh</td><td>ánh mặt trời</td><td>phong cảnh</td><td>—</td></tr></table>
<p><b>Người Việt thường biết nghĩa cổ, ít biết nghĩa mới; người Trung Quốc hiện đại thì ngược lại</b> — nghĩa cổ đã trở nên xa lạ, muốn hiểu phải tra từ điển. Đây là một lợi thế thật sự của người Việt khi học Hán văn cổ. Nhưng cũng vì vậy, <b>phải cẩn trọng khi dùng từ điển Hán ngữ hiện đại</b> (hay Google Dịch) để đọc văn bản cổ: chúng cho bạn nghĩa mới.</p>` },
    { h: 'Từ đồng nghĩa: cùng chỉ một việc, khác phạm vi', html: `<p><b>Từ đồng nghĩa</b>: nhiều từ khác nhau cùng biểu thị một sự vật, hiện tượng. Nhưng nội hàm của mỗi từ có khác: nghĩa có thể <b>mở rộng hoặc thu hẹp</b>, <b>phạm vi và điều kiện sử dụng</b> có thể không giống nhau.</p>
<p>Ví dụ kinh điển — các từ chỉ “chết” theo đẳng cấp. <i>Lễ ký</i>, thiên Khúc lễ hạ viết:</p>
<blockquote><span class="han">天子死曰崩，諸侯曰薨，大夫曰卒，士曰不祿，庶人曰死。</span><br>Thiên tử chết gọi là <b>băng</b>, chư hầu gọi là <b>hoăng</b>, đại phu gọi là <b>tốt</b>, kẻ sĩ gọi là <b>bất lộc</b>, thường dân gọi là <b>tử</b>.</blockquote>
<p>(Slide của lớp ghi kẻ sĩ chết là “thất lộc 失祿”; nguyên văn Lễ ký là “bất lộc 不祿” — không còn hưởng lộc. Bạn hỏi lại thầy cô xem lớp theo nguồn nào nhé.) Tiếng Việt còn giữ: “băng hà” (vua chết), “tốt” trong “tử tốt”.</p>
<p>Đồng nghĩa có thể mang <b>thái độ đánh giá</b>: 殺 sát (giết — trung tính), 誅 tru (giết kẻ có tội — chính đáng), 弒 thí (bề dưới giết bề trên — đại nghịch). Chọn chữ nào là <b>phán xét đạo đức</b>: đó là “bút pháp Xuân Thu”. Mạnh Tử dùng đúng điều này để biện hộ việc diệt vua Trụ: “Chỉ nghe nói giết (誅) kẻ thất phu tên Trụ, chưa nghe nói giết vua (弒君)” — nối với học thuyết chính danh ở khoá Triết học Trung Quốc.</p>
<p>Đồng nghĩa có thể khác ở <b>đặc điểm sự vật</b>: 岵 hỗ (núi có cây cỏ), 屺 dĩ (núi trọc), 岑 sầm (núi nhỏ mà cao). Kinh Thi có bài 陟岵: “Lên núi có cỏ cây (岵) mà trông cha… Lên núi trọc (屺) mà trông mẹ…”.</p>
<p>Phân biệt rõ từ đồng nghĩa giúp hiểu sâu hơn tính hàm súc của Hán văn, và những nét nghĩa uyển chuyển, tinh tế của văn bản.</p>` },
    { h: 'Từ nhiều nghĩa, từ trái nghĩa và chữ nhiều âm', html: `<p><b>Từ nhiều nghĩa</b>: hầu hết các chữ thường dùng đều nhiều nghĩa (như 解, 道 ở trên). Khi đọc, nghĩa nào đúng do <b>ngữ cảnh</b> quyết định — và do <b>từ loại</b> của chữ trong câu (bài 9).</p>
<p><b>Từ trái nghĩa</b> thường đi thành cặp, rất hay gặp trong văn đối và thành ngữ: 本 – 末 (gốc – ngọn), 文 – 質 (văn vẻ – chất phác), 義 – 利 (nghĩa – lợi), 君子 – 小人, 古 – 今. Nắm cặp trái nghĩa giúp đoán nghĩa trong câu đối.</p>
<p><b>Một chữ nhiều âm, mỗi âm một nghĩa</b> (phá âm — đổi âm để đổi nghĩa hoặc từ loại). Người Việt học Hán văn phải đặc biệt chú ý vì âm Hán Việt giữ các phân biệt này:</p>
<ul><li>樂: <b>nhạc</b> (âm nhạc), <b>lạc</b> (vui), <b>nhạo</b> (yêu thích): 智者樂水 — “người trí <b>thích</b> nước”.</li><li>說: <b>thuyết</b> (nói), <b>duyệt</b> (vui = 悅), <b>thuế</b> (thuyết phục, du thuyết).</li><li>好: <b>hảo</b> (tốt), <b>hiếu</b> (ưa thích: 好學 hiếu học).</li><li>惡: <b>ác</b> (xấu), <b>ố</b> (ghét: 好惡 hiếu ố — ưa ghét).</li><li>長: <b>trường</b> (dài), <b>trưởng</b> (lớn, người đứng đầu).</li></ul>
<p>Đọc sai âm (ví dụ đọc 好學 là “hảo học”) cũng là hiểu sai nghĩa và từ loại.</p>` },
    { h: 'Phương pháp: đọc nghĩa từ bằng con mắt lịch sử', html: `<p>Tổng hợp thành một quy trình khi gặp một chữ trong văn bản cổ:</p>
<ol><li><b>Xác định từ loại</b> của chữ trong câu (danh, động, hình dung hay hư từ?).</li>
<li><b>Tra từ điển có nghĩa cổ</b>: Thiều Chửu (Hán Việt tự điển) ghi nhiều nghĩa cổ kèm ví dụ; cao hơn có <i>Khang Hy tự điển</i>, <i>Từ nguyên</i>, <i>Hán ngữ đại từ điển</i>. Tránh dựa vào từ điển Hán ngữ hiện đại.</li>
<li><b>Bắt đầu từ nghĩa gốc</b> (xét hình chữ) rồi xem nghĩa dẫn thân nào hợp ngữ cảnh.</li>
<li><b>Để ý âm đọc</b> (chữ nhiều âm) và <b>sắc thái</b> (đồng nghĩa có đánh giá).</li>
<li><b>Kiểm tra bằng ngữ cảnh</b>: nếu bản dịch tạo ra điều vô lý (con thỏ “đi” đâm vào gốc cây mà chết?), hãy quay lại bước 2.</li></ol>
<p>Cuối cùng, hãy có <b>cái nhìn lịch sử</b> đối với nghĩa của từ Hán: một chữ không có “một nghĩa đúng”, mà có một lịch sử nghĩa. Biết lịch sử ấy là biết đọc văn cổ.</p>` }
  ],
  texts: [
    { title: 'Bào Đinh mổ trâu — nghĩa gốc của 解', src: 'Trang Tử · Dưỡng sinh chủ (trích)', lang: 'zh-TW',
      orig: '庖丁為文惠君解牛，手之所觸，肩之所倚，足之所履，膝之所踦……莫不中音。',
      reading: 'Bào Đinh vị Văn Huệ quân giải ngưu, thủ chi sở xúc, kiên chi sở ỷ, túc chi sở lý, tất chi sở ỷ …… mạc bất trúng âm.',
      vi: 'Anh bếp tên Đinh mổ trâu cho vua Văn Huệ: chỗ tay chạm vào, chỗ vai tì vào, chỗ chân đạp lên, chỗ gối tì xuống…… không đâu là không hợp với âm nhạc.',
      notes: [['庖 bào', 'người làm bếp'], ['為 vị', 'cho, vì (giới từ — đọc “vị”)'], ['解牛 giải ngưu', 'mổ trâu, xẻ thịt trâu — nghĩa gốc của 解'], ['觸 xúc', 'chạm vào'], ['倚 ỷ', 'tựa, tì'], ['履 lý', 'giẫm, đạp lên'], ['踦 ỷ', 'tì gối, quỳ một gối'], ['莫不 mạc bất', 'không gì là không (phủ định kép = khẳng định)'], ['中 trúng', 'đúng, hợp với']],
      guide: ['Chữ 解 ở đây dùng nghĩa gốc hay nghĩa mở rộng? Hình chữ (角 + 刀 + 牛) giúp gì cho bạn?', 'Bốn cụm “手之所觸，肩之所倚…” có cùng một cấu trúc. Tìm điểm chung (gợi ý: 之 và 所).'],
      comment: '<p>Câu mở đầu chuyện “Bào Đinh giải ngưu” là ví dụ hoàn hảo cho nghĩa gốc của <b>解</b>: dùng dao xẻ trâu, đúng như hình chữ. Ở cuối câu chuyện, Trang Tử dùng hình ảnh này để nói về dưỡng sinh: con dao của Bào Đinh dùng mười chín năm vẫn sắc vì nó đi theo những khe hở tự nhiên — “giải” ở đây đã bắt đầu mang nghĩa “tách ra theo lẽ tự nhiên”.</p><p>Về ngữ pháp, chuỗi <b>手之所觸，肩之所倚，足之所履，膝之所踦</b> là bốn kết cấu song song “danh từ + 之 + 所 + động từ” = “chỗ mà tay chạm”… — kết cấu 所 sẽ học ở bài Trợ từ. Và <b>莫不</b> (không gì không) là phủ định kép để khẳng định mạnh.</p>' },
    { title: 'Ôm cây đợi thỏ — nghĩa cổ của 走', src: 'Hàn Phi Tử · Ngũ đố (trích)', lang: 'zh-TW',
      orig: '宋人有耕者，田中有株，兔走觸株，折頸而死，因釋其耒而守株，冀復得兔。兔不可復得，而身為宋國笑。',
      reading: 'Tống nhân hữu canh giả, điền trung hữu chu, thố tẩu xúc chu, chiết cảnh nhi tử, nhân thích kỳ lỗi nhi thủ chu, ký phục đắc thố. Thố bất khả phục đắc, nhi thân vi Tống quốc tiếu.',
      vi: 'Người nước Tống có kẻ cày ruộng, trong ruộng có gốc cây; một con thỏ chạy đâm vào gốc cây, gãy cổ mà chết. Người ấy nhân đó bỏ cày mà ngồi giữ gốc cây, mong lại được thỏ. Thỏ không thể lại có được, mà bản thân thì bị người nước Tống cười.',
      notes: [['耕者 canh giả', 'người cày ruộng (kết cấu 者 = người…)'], ['株 chu', 'gốc cây'], ['走 tẩu', 'chạy (nghĩa cổ!)'], ['觸 xúc', 'đâm vào, chạm vào'], ['頸 cảnh', 'cổ'], ['因 nhân', 'nhân đó, bèn'], ['釋 thích', 'buông, bỏ'], ['耒 lỗi', 'cái cày'], ['冀 ký', 'mong'], ['復 phục', 'lại'], ['為…笑 vi … tiếu', 'bị … cười (câu bị động với 為)']],
      guide: ['Nếu dịch 走 theo nghĩa hiện đại (“đi”), câu chuyện có gì vô lý?', 'Câu cuối 身為宋國笑 là câu bị động. Ai cười ai? (Bài 28 sẽ học kỹ câu bị động.)'],
      comment: '<p>Đây là nguồn gốc thành ngữ “ôm cây đợi thỏ” (thủ chu đãi thố). Chữ <b>走</b> phải hiểu là <b>chạy</b> — một con thỏ đi chầm chậm thì không thể đâm gãy cổ. Tiếng Việt vẫn giữ nghĩa này trong “tẩu thoát”.</p><p>Hàn Phi kể chuyện này để chế giễu những người muốn dùng phép trị nước của các bậc vua xưa cho thời nay — tức là chế giễu Nho gia (nối với khoá Triết học Trung Quốc, phần Pháp gia). Đoạn văn cũng có nhiều điểm ngữ pháp: kết cấu <b>者</b> (耕者 — người cày), liên từ <b>而</b> nối thuận (折頸而死) và nghịch (而身為宋國笑), câu bị động <b>為…笑</b>.</p>' },
    { title: 'Năm cách nói “chết”', src: 'Lễ ký · Khúc lễ hạ', lang: 'zh-TW',
      orig: '天子死曰崩，諸侯曰薨，大夫曰卒，士曰不祿，庶人曰死。',
      reading: 'Thiên tử tử viết băng, chư hầu viết hoăng, đại phu viết tốt, sĩ viết bất lộc, thứ nhân viết tử.',
      vi: 'Thiên tử chết gọi là băng, chư hầu chết gọi là hoăng, đại phu chết gọi là tốt, kẻ sĩ chết gọi là bất lộc, thường dân chết gọi là tử.',
      notes: [['曰 viết', 'gọi là (động từ có chức năng hệ từ, bài 11)'], ['崩 băng', 'núi lở — thiên tử chết như núi lở'], ['薨 hoăng', 'chư hầu chết'], ['卒 tốt', 'xong, hết — đại phu chết'], ['不祿 bất lộc', 'không còn hưởng lộc — kẻ sĩ chết (slide lớp ghi 失祿 thất lộc)'], ['庶人 thứ nhân', 'thường dân']],
      guide: ['Câu này lược bớt chữ nào ở các vế sau? Khôi phục đầy đủ vế thứ hai.', 'Vì sao một xã hội lại cần năm từ khác nhau cho cùng một việc “chết”?'],
      comment: '<p>Câu này vừa là ví dụ về từ đồng nghĩa phân theo đẳng cấp, vừa là ví dụ về <b>tỉnh lược</b>: chỉ vế đầu có đủ “天子<b>死</b>曰崩”, các vế sau lược chữ 死 (諸侯[死]曰薨…) vì đã rõ từ vế trước. Đây là cách văn ngôn tiết kiệm chữ (bài 25).</p><p>Hệ thống từ ngữ này là biểu hiện của <b>lễ</b> nhà Chu — mỗi người có vị trí, kể cả trong cái chết (nối với bài Lễ và Chính danh ở khoá Triết học Trung Quốc). Đọc sử Việt Nam, bạn sẽ gặp lại: “vua băng”, và việc dùng chữ cho người chết luôn là một lựa chọn chính trị.</p>' },
    { title: 'Giết vua hay giết kẻ thất phu?', src: 'Mạnh Tử · Lương Huệ vương hạ (trích)', lang: 'zh-TW',
      orig: '賊仁者謂之賊，賊義者謂之殘，殘賊之人謂之一夫。聞誅一夫紂矣，未聞弒君也。',
      reading: 'Tặc nhân giả vị chi tặc, tặc nghĩa giả vị chi tàn, tàn tặc chi nhân vị chi nhất phu. Văn tru nhất phu Trụ hĩ, vị văn thí quân dã.',
      vi: 'Kẻ hại điều nhân gọi là tặc, kẻ hại điều nghĩa gọi là tàn; người tàn tặc gọi là kẻ thất phu. Chỉ nghe nói đã giết kẻ thất phu tên Trụ, chưa nghe nói giết vua.',
      notes: [['賊 tặc', 'động từ: làm hại; danh từ: kẻ làm hại'], ['謂之 vị chi', 'gọi là'], ['殘 tàn', 'kẻ tàn hại'], ['一夫 nhất phu', 'một kẻ tầm thường, kẻ thất phu (bị mọi người lìa bỏ)'], ['誅 tru', 'giết kẻ có tội'], ['紂 Trụ', 'vua cuối nhà Thương, bạo chúa'], ['弒 thí', 'bề dưới giết bề trên'], ['未 vị', 'chưa']],
      guide: ['Chữ 賊 xuất hiện hai lần với hai từ loại khác nhau. Đâu là động từ, đâu là danh từ?', 'Mạnh Tử đã dùng sự khác nhau giữa 誅 và 弒 để lập luận điều gì?'],
      comment: '<p>Tề Tuyên Vương hỏi: “Bề tôi giết vua có được không?” (chuyện Vũ Vương diệt Trụ). Mạnh Tử trả lời bằng một nước cờ <b>từ vựng</b>: Trụ đã hại nhân nghĩa nên không còn là “vua” mà chỉ là “kẻ thất phu”; vì vậy việc giết hắn là <b>誅</b> (giết kẻ có tội), không phải <b>弒</b> (giết vua). Cả một lập luận chính trị đứng trên sự phân biệt từ đồng nghĩa!</p><p>Chữ <b>賊</b> trong cùng một câu vừa là động từ (賊仁 — hại nhân) vừa là danh từ (謂之賊 — gọi là kẻ tặc): một ví dụ sớm về tính linh hoạt từ loại mà ta sẽ học ở bài 9 và bài 15.</p>' }
  ],
  concepts: [
    { id: 'goc-mr', han: '本義 · 引申義', term: 'Nghĩa gốc và nghĩa mở rộng', def: 'Nghĩa gốc: nghĩa cơ bản, thường phản ánh trong hình chữ. Nghĩa mở rộng: nghĩa phát triển từ nghĩa gốc trong các kết hợp từ, có thể có hoặc không.', ex: '解: gốc = mổ trâu (角 + 刀 + 牛); mở rộng = tách ra, giải thích, giải thoát.', counter: 'Nghĩa giả tá — mượn âm, không liên quan đến nghĩa gốc (來: lúa mạch → đến).', rel: ['duong-mr', 'co-moi'], write: '解' },
    { id: 'duong-mr', han: '引申 · 假借', term: 'Dẫn thân và giả tá', def: 'Dẫn thân: nghĩa mới phát triển từ nghĩa gốc theo liên tưởng (ẩn dụ, hoán dụ, cụ thể → trừu tượng), suy ra được. Giả tá: mượn chữ đồng âm, nghĩa mới không liên quan, phải học riêng.', ex: 'Dẫn thân: 兵 binh khí → quân lính. Giả tá: 而 râu → liên từ “mà”.', counter: 'Hai nghĩa của chữ nhiều âm (樂 nhạc/lạc) — đó là phá âm, đổi âm đọc.', rel: ['goc-mr'], write: '兵' },
    { id: 'co-moi', han: '古義 · 今義', term: 'Nghĩa cổ và nghĩa mới', def: 'Nghĩa cổ: trong thư tịch cổ đại; nghĩa mới: trong khẩu ngữ từ Đường – Tống đến nay. Người Việt thường biết nghĩa cổ (qua từ Hán Việt); cẩn trọng với từ điển Hán ngữ hiện đại.', ex: '走: chạy → đi (tẩu thoát); 快: vui → nhanh (khoái chí); 去: rời khỏi → đi đến (khứ hồi).', counter: 'Nghĩa mở rộng trong cùng thời kỳ — không phải sự thay đổi theo thời gian.', rel: ['goc-mr'], write: '走' },
    { id: 'dong-nghia', han: '同義詞', term: 'Từ đồng nghĩa', def: 'Nhiều từ cùng biểu thị một sự vật, hiện tượng nhưng khác nội hàm, phạm vi, điều kiện sử dụng hoặc thái độ đánh giá.', ex: '崩 / 薨 / 卒 / 不祿 / 死 (chết theo đẳng cấp); 殺 / 誅 / 弒; 岵 / 屺 / 岑.', counter: 'Từ nhiều nghĩa — một từ nhiều nghĩa, không phải nhiều từ một nghĩa.', rel: ['co-moi'], write: '崩' },
    { id: 'pha-am', han: '破音字', term: 'Chữ nhiều âm (phá âm)', def: 'Một chữ có nhiều âm đọc, mỗi âm ứng với một nghĩa hoặc từ loại; âm Hán Việt giữ được các phân biệt này nên đọc sai âm là hiểu sai nghĩa.', ex: '樂 nhạc/lạc/nhạo; 說 thuyết/duyệt/thuế; 好 hảo/hiếu; 惡 ác/ố.', counter: 'Từ đồng âm khác chữ (同, 銅, 童 đều đọc “đồng”).', rel: ['dong-nghia'], write: '樂' }
  ],
  drills: [
    { t: 'mcq', ch: '解', q: 'Nghĩa gốc của 解 (giải) theo hình chữ là:', o: ['Giải thích', 'Dùng dao làm thịt trâu, cắt lấy sừng', 'Cởi trói', 'Giải quyết'], a: 1, why: '解 = 角 (sừng) + 刀 (dao) + 牛 (trâu). Các nghĩa kia đều là nghĩa mở rộng.' },
    { t: 'mcq', ch: '走', q: 'Trong câu 兔走觸株，折頸而死, 走 nghĩa là:', o: ['Đi', 'Chạy', 'Nhảy', 'Bò'], a: 1, why: 'Nghĩa cổ của 走 là chạy (tiếng Việt: tẩu thoát). Nghĩa “đi” là nghĩa mới.' },
    { t: 'mcq', ch: '快', q: '快 trong 快哉此風 nghĩa là:', o: ['Nhanh', 'Vui, sướng', 'Mạnh', 'Mát'], a: 1, why: 'Nghĩa cổ của 快 là vui sướng (khoái chí). “Nhanh” là nghĩa mới.' },
    { t: 'mcq', ch: '薨', q: 'Theo Lễ ký, 薨 (hoăng) dùng cho cái chết của:', o: ['Thiên tử', 'Chư hầu', 'Đại phu', 'Thường dân'], a: 1, why: 'Thiên tử – băng; chư hầu – hoăng; đại phu – tốt; sĩ – bất lộc; thứ nhân – tử.' },
    { t: 'mcq', ch: '弒', q: 'Chữ 弒 (thí) khác 誅 (tru) ở chỗ:', o: ['弒 là giết kẻ có tội; 誅 là giết vua', '弒 là bề dưới giết bề trên; 誅 là giết kẻ có tội', 'Hai chữ hoàn toàn đồng nghĩa', '弒 chỉ dùng cho động vật'], a: 1, why: 'Đồng nghĩa nhưng khác thái độ đánh giá: 弒 = đại nghịch, 誅 = trừng trị chính đáng. Mạnh Tử dùng sự khác biệt này khi bàn về vua Trụ.' },
    { t: 'mcq', ch: '來', q: 'Chữ 來 vốn là cây lúa mạch, được dùng ghi từ “đến”. Đây là con đường:', o: ['Dẫn thân (ẩn dụ)', 'Giả tá (mượn chữ đồng âm)', 'Nghĩa cổ – nghĩa mới', 'Từ đồng nghĩa'], a: 1, why: 'Nghĩa “đến” không liên quan đến lúa mạch — mượn chữ đồng âm, tức giả tá.' },
    { t: 'mcq', ch: '兵', q: '兵: binh khí → người cầm binh khí → quân đội. Đây là:', o: ['Giả tá', 'Dẫn thân theo hoán dụ', 'Phá âm', 'Nghĩa mới thời hiện đại'], a: 1, why: 'Nghĩa mới có quan hệ gần gũi (hoán dụ) với nghĩa gốc → dẫn thân.' },
    { t: 'mcq', ch: '樂', q: 'Trong câu 智者樂水，仁者樂山, chữ 樂 đọc và nghĩa là:', o: ['nhạc — âm nhạc', 'lạc — vui', 'nhạo — yêu thích', 'lạc — rơi xuống'], a: 2, why: '樂 đọc “nhạo” = ưa thích: người trí thích nước, người nhân thích núi.' },
    { t: 'mcq', q: 'Vì sao nên cẩn trọng khi dùng từ điển Hán ngữ hiện đại để đọc văn bản cổ?', o: ['Vì từ điển hiện đại dùng giản thể', 'Vì nhiều chữ đã đổi nghĩa, từ điển hiện đại cho nghĩa mới', 'Vì từ điển hiện đại không có âm Hán Việt', 'Vì văn bản cổ không có từ loại'], a: 1, why: 'Ví dụ 走, 快, 去 — từ điển hiện đại sẽ cho “đi, nhanh, đến”, sai với văn cổ.' },
    { t: 'tr', src: '兔走觸株，折頸而死。', rd: 'Thố tẩu xúc chu, chiết cảnh nhi tử.', a: 'Con thỏ chạy đâm vào gốc cây, gãy cổ mà chết.', why: '走 = chạy (nghĩa cổ); 觸 = đâm vào; 株 = gốc cây; 折頸 = gãy cổ; 而 = mà (nối thuận).' },
    { t: 'tr', src: '聞誅一夫紂矣，未聞弒君也。', rd: 'Văn tru nhất phu Trụ hĩ, vị văn thí quân dã.', a: 'Chỉ nghe nói giết kẻ thất phu tên Trụ, chưa nghe nói giết vua.', why: '誅 = giết kẻ có tội; 一夫 = kẻ thất phu; 弒 = bề dưới giết bề trên; 未 = chưa; 矣, 也 = ngữ khí từ.' }
  ],
  socra: ['Cho mình một từ Hán Việt bạn dùng hằng ngày mà bạn nghĩ đang giữ nghĩa cổ của chữ Hán. Chúng ta cùng kiểm tra nhé.', 'Làm sao phân biệt một nghĩa là dẫn thân hay giả tá?', 'Nếu gặp chữ 去 trong một câu văn cổ, bạn sẽ làm gì để chắc là dịch đúng?'],
  feynman: 'Giải thích cho một người bạn vì sao 兔走觸株 không thể dịch là “con thỏ đi đâm vào gốc cây”, và qua đó nói vì sao phải có cái nhìn lịch sử về nghĩa của từ.',
  essay: 'Chọn 5 chữ (ngoài bài) có nghĩa cổ khác nghĩa mới. Với mỗi chữ: nghĩa gốc (theo hình chữ, nếu tìm được), nghĩa cổ, nghĩa mới, và một từ Hán Việt còn giữ nghĩa cổ. Tra Thiều Chửu để kiểm chứng.',
  exam: {
    points: ['Nghĩa gốc: nghĩa cơ bản trong từ điển; nghĩa mở rộng: nghĩa cụ thể trong kết hợp từ, có thể có, có thể không', '解 = 角 + 刀 + 牛: gốc = làm thịt trâu; mở rộng = tách ra, phanh ra, làm cho rõ ràng', 'Hai con đường mở rộng: dẫn thân (suy ra được) và giả tá (mượn âm, học riêng)', 'Nghĩa cổ (thư tịch cổ) — nghĩa mới (khẩu ngữ từ Đường – Tống): 走 chạy → đi, 快 vui → nhanh; người Việt biết nghĩa cổ, người TQ hiện đại biết nghĩa mới', 'Cẩn trọng khi dùng từ điển Hán ngữ hiện đại cho văn bản cổ', 'Đồng nghĩa: 崩 – 薨 – 卒 – 不祿 (slide: 失祿) – 死; 岵 – 屺 – 岑; 殺 – 誅 – 弒', 'Chữ nhiều âm: 樂 nhạc/lạc/nhạo, 說, 好, 惡, 長'],
    qs: ['Có nghĩa nào bạn thấy khó phân định là dẫn thân hay giả tá không?', 'Tiếng Việt giữ nghĩa cổ của chữ Hán — đó có phải chỉ là lợi thế, hay cũng có lúc gây hiểu sai?']
  },
  readings: ['Giáo trình của lớp: phần Nghĩa của từ', 'Thiều Chửu, Hán Việt tự điển: tra 解, 走, 快, 去, 涕, 再 và đọc hết các nghĩa', 'Trang Tử · Dưỡng sinh chủ — đọc trọn chuyện Bào Đinh mổ trâu']
};

const HV_TULOAI = {
  id: 'hv-tuloai', kind: 'lang', short: 'Thực từ – hư từ', title: 'Từ loại trong văn ngôn: thực từ và hư từ', sub: 'Khái niệm từ loại, bốn thực từ cơ bản, sáu loại hư từ, “chi hồ giả dã hĩ yên tai” và hiện tượng hư hoá', who: 'Phần II · Từ vựng văn ngôn — cửa ngõ vào Ngữ pháp',
  goals: ['Biết từ loại là khái niệm du nhập từ ngôn ngữ học châu Âu, và vì sao vẫn dùng nó cho Hán văn', 'Định nghĩa thực từ và hư từ; kể được bốn thực từ cơ bản và sáu loại hư từ', 'Giải nghĩa câu “chi hồ giả dã hĩ yên tai — thất tự năng thông đạt tú tài” và vai trò của bảy hư từ ấy', 'Hiểu hiện tượng hư hoá và phân biệt với giả tá', 'Xác định từ loại của một chữ dựa vào vị trí và chức năng trong câu'],
  q: 'Người xưa nói: chỉ cần dùng thông bảy chữ 之 乎 者 也 矣 焉 哉 là đủ làm tú tài. Bảy chữ ấy không chỉ sự vật nào, không chỉ hành động nào — vậy vì sao chúng quan trọng đến thế?',
  context: '<p>Bài này là <b>cửa ngõ vào phần Ngữ pháp</b>. Ba phần tiếp theo của khoá — Thực từ, Hư từ, Cú pháp — đều dựa trên sự phân biệt <b>thực từ / hư từ</b> mà bài này dựng lên.</p><p>Một lưu ý trước khi bắt đầu: văn ngôn <b>không có biến hình từ</b> (không có đuôi chỉ danh từ, động từ như tiếng Anh). Một chữ là danh từ hay động từ phụ thuộc vào <b>vị trí và chức năng</b> của nó trong câu. Vì vậy học từ loại trong Hán văn là học cách <b>nhìn chữ trong câu</b>.</p>',
  lecture: [
    { h: '📋 Theo bài giảng trên lớp', html: `<div class="ac-book">Khung dưới đây đi đúng slide của cô; các mục sau là phần mở rộng.</div>
<p><b>Thực từ 實詞 — khái niệm chung:</b> là những từ có <b>“nghĩa thực”</b>, còn gọi là <b>nghĩa từ vựng</b>, về sự vật, hiện tượng; nhờ loại nghĩa này mà có thể liên hệ từ với sự vật, hiện tượng nhất định.</p>
<p>Thực từ có khả năng <b>đứng độc lập</b> để đảm nhiệm <b>phần đề</b> và <b>phần thuyết</b> trong một <b>nòng cốt câu</b>.</p>
<p><b>Bốn thực từ cơ bản:</b></p>
<ol><li>Danh từ</li><li>Hình dung từ</li><li>Động từ</li><li>Đại từ (nhân xưng, chỉ thị)</li></ol>` },
    { h: 'Khái quát về từ loại trong tiếng Hán', html: `<p><b>Từ loại</b> vốn là khái niệm do ngôn ngữ học châu Âu đưa vào thời kỳ cận đại. Năm 1898, Mã Kiến Trung xuất bản <i>Mã thị văn thông</i> — cuốn ngữ pháp tiếng Hán có hệ thống đầu tiên, phân chia từ loại theo mô hình ngữ pháp Latin. Từ đó, các công trình về ngữ pháp Hán ngữ đều vận dụng khái niệm từ loại, dù có nhiều quan điểm khác nhau khi phân chia.</p>
<p>Trước đó, truyền thống Trung Hoa chỉ phân biệt <b>thực tự</b> 實字 (chữ “đặc”, có nội dung) và <b>hư tự</b> 虛字 (chữ “rỗng”, chỉ có tác dụng ngữ pháp) — phân biệt này đã thấy từ thời Tống trong các sách bàn về làm thơ, viết văn.</p>
<p>Vấn đề từ loại trong Hán ngữ liên quan mật thiết đến việc xác định <b>đơn vị cơ bản là tự</b> (nhớ bài 6). Tuy có khác biệt trong quan niệm giữa 字 và 詞, ngữ văn học Trung Hoa vẫn dùng hệ thống từ loại để trình bày ngữ pháp, cả ngôn ngữ viết lẫn ngôn ngữ nói. Giáo trình của chúng ta chấp nhận cách phân chia phổ biến hiện hành: <b>thực từ và hư từ</b>.</p>` },
    { h: 'Thực từ: có nghĩa từ vựng, đứng được độc lập', html: `<p><b>Thực từ</b> 實詞 là những từ có “nghĩa thực”, còn gọi là <b>nghĩa từ vựng</b> — loại nghĩa nhờ nó mà từ liên hệ được với sự vật, hiện tượng nhất định. Thực từ chiếm đa số trong tiếng Hán (cả nói và viết), và có khả năng <b>đứng độc lập để đảm nhiệm phần đề và phần thuyết trong một nòng cốt câu</b>.</p>
<p>Bốn thực từ cơ bản:</p>
<table class="ac-tbl"><tr><th>Loại</th><th>Chức năng</th><th>Ví dụ</th></tr>
<tr><td><b>Danh từ</b> 名詞</td><td>định danh sự vật, hiện tượng</td><td>人, 山, 水, 君, 仁, 春</td></tr>
<tr><td><b>Động từ</b> 動詞</td><td>chỉ hành động, động tác; gồm tự động từ, tha động từ, hệ từ</td><td>來, 去, 學, 愛, 為</td></tr>
<tr><td><b>Hình dung từ</b> 形容詞</td><td>hình dung, chỉ ra tính chất của sự vật, hiện tượng</td><td>大, 小, 高, 美, 善</td></tr>
<tr><td><b>Đại từ</b> 代詞</td><td>thay thế danh từ; gồm nhân xưng, chỉ thị</td><td>吾, 我, 汝, 此, 彼</td></tr></table>
<p>Một số giáo trình xếp thêm <b>số từ</b> (一, 二, 百, 千) và <b>lượng từ</b> vào thực từ — khoá này sẽ có một bài riêng (bài 13). Mỗi loại thực từ sẽ được học kỹ trong Phần III.</p>
<p><b>Thử nghiệm “đứng độc lập”</b>: trong câu 山高 (núi cao), 山 làm phần đề, 高 làm phần thuyết — chỉ hai thực từ đã đủ một câu. Thử làm câu chỉ bằng 之 và 也 xem — không được.</p>` },
    { h: 'Hư từ: chỉ có nghĩa ngữ pháp', html: `<p><b>Hư từ</b> 虛詞 chỉ có <b>ý nghĩa ngữ pháp</b>, không có ý nghĩa từ vựng. Số lượng không nhiều nhưng <b>tần suất sử dụng rất cao, lặp đi lặp lại</b>. Hư từ không đứng độc lập làm thành phần chính của câu; nó làm “keo dán” và “dấu hiệu”: nối các từ, biểu thị quan hệ, thái độ, ngữ khí.</p>
<p>Sáu loại hư từ:</p>
<table class="ac-tbl"><tr><th>Loại</th><th>Chức năng</th><th>Ví dụ</th></tr>
<tr><td><b>Phó từ</b> 副詞</td><td>chỉ trạng thái, mức độ, thời gian, phủ định… (bổ nghĩa cho động từ, hình dung từ)</td><td>不, 未, 甚, 皆, 將</td></tr>
<tr><td><b>Giới từ</b> 介詞</td><td>nối, môi giới giữa động từ và tân ngữ (chỉ công cụ, nơi chốn, đối tượng…)</td><td>以, 於, 自, 與, 為</td></tr>
<tr><td><b>Liên từ</b> 連詞</td><td>nối các từ, các vế cùng vai</td><td>而, 與, 且, 則, 雖</td></tr>
<tr><td><b>Trợ từ</b> 助詞</td><td>phụ trợ về mặt ngữ pháp và ngữ nghĩa (tạo kết cấu)</td><td>之, 者, 所</td></tr>
<tr><td><b>Ngữ khí từ</b> 語氣詞</td><td>phụ trợ về mặt tình cảm, thái độ</td><td>也, 矣, 乎, 哉, 焉</td></tr>
<tr><td><b>Tượng thanh từ</b> 象聲詞</td><td>mô phỏng tiếng động, âm thanh</td><td>關關, 蕭蕭</td></tr></table>
<p><b>Ghi chú:</b> việc xếp phó từ vào hư từ hay thực từ là một chỗ các giáo trình không thống nhất (vì phó từ có nghĩa khá cụ thể như “không”, “rất”). Một số sách còn tách <b>thán từ</b> (嗚呼, 噫) thành loại riêng. Khoá này theo cách xếp của lớp: phó từ thuộc hư từ.</p>` },
    { h: '“Chi hồ giả dã hĩ yên tai — thất tự năng thông đạt tú tài”', html: `<p>Câu nói đùa nổi tiếng của các nhà nho: <span class="han">之乎者也矣焉哉，七字能通達秀才</span> — “Chi, hồ, giả, dã, hĩ, yên, tai — bảy chữ ấy dùng thông thạo thì đạt tới tú tài.” Câu này cho thấy: muốn viết và đọc Hán văn, nắm được hư từ quan trọng không kém nắm được hàng nghìn thực từ. Làm quen nhanh với bảy chữ (mỗi chữ sẽ được học kỹ ở Phần IV):</p>
<table class="ac-tbl"><tr><th>Chữ</th><th>Âm HV</th><th>Cách dùng thường gặp</th><th>Ví dụ</th></tr>
<tr><td>之</td><td>chi</td><td>trợ từ “của” (nối định ngữ); đại từ “nó, việc ấy”; động từ “đi”</td><td>河之洲 · 學而時習之</td></tr>
<tr><td>乎</td><td>hồ</td><td>ngữ khí từ nghi vấn, cảm thán (“chăng, ư”); giới từ (= 於)</td><td>不亦說乎</td></tr>
<tr><td>者</td><td>giả</td><td>trợ từ: “người / cái / việc mà…”; đánh dấu phần đề</td><td>耕者 · 陳勝者</td></tr>
<tr><td>也</td><td>dã</td><td>ngữ khí từ khẳng định, phán đoán (“vậy”); ngắt sau chủ ngữ</td><td>魚，我所欲也</td></tr>
<tr><td>矣</td><td>hĩ</td><td>ngữ khí từ: sự việc đã rồi hoặc sẽ xảy ra (“rồi”)</td><td>可以為師矣</td></tr>
<tr><td>焉</td><td>yên</td><td>ngữ khí từ; = 於之 (“ở đó”); đại từ nghi vấn (“sao, đâu”)</td><td>不復出焉</td></tr>
<tr><td>哉</td><td>tai</td><td>ngữ khí từ cảm thán (“thay!”), phản vấn</td><td>快哉此風 · 賢哉回也</td></tr></table>
<p>Bảy chữ này có một điểm chung: phần lớn đứng <b>cuối câu</b> hoặc làm dấu hiệu kết cấu. Trong văn bản không dấu câu, chúng chính là <b>“dấu câu” của người xưa</b>: thấy 也, 矣, 乎, 哉 là biết câu sắp kết thúc. Đây là manh mối quan trọng để ngắt câu (cú đậu).</p>` },
    { h: 'Hư hoá: từ thực từ thành hư từ', html: `<p>Đa số các hư từ lúc đầu có nguồn gốc thực từ, sau đó bị <b>hư hoá</b> — nghĩa từ vựng mờ dần, chỉ còn dùng với ý nghĩa ngữ pháp. Ví dụ:</p>
<ul><li><b>以</b>: gốc là động từ “dùng, lấy” → giới từ “bằng, lấy… mà” (以德服人 — lấy đức mà phục người).</li>
<li><b>為</b>: gốc là động từ “làm” → giới từ “vì, cho” (為文惠君解牛 — mổ trâu cho vua Văn Huệ).</li>
<li><b>與</b>: gốc là động từ “cho, trao; cùng tham dự” → giới từ / liên từ “cùng, với, và”.</li>
<li><b>將</b>: gốc là động từ “cầm, dẫn (quân)” → phó từ “sắp” (天將降大任 — trời sắp giao trách nhiệm lớn).</li>
<li><b>自</b>: gốc là danh từ “cái mũi” (chữ tượng hình) → đại từ “tự mình” → giới từ “từ” (有朋自遠方來).</li></ul>
<p>Hư hoá thường <b>không trọn vẹn</b>: cùng một chữ, có câu dùng như thực từ, có câu dùng như hư từ. 為 có thể là “làm” (為政 — làm chính trị) hoặc “vì” (為人謀 — mưu tính cho người). Đây là lý do phải xác định từ loại trong từng câu.</p>
<p><b>Phân biệt hư hoá và giả tá</b>: hư hoá là nghĩa ngữ pháp <b>phát triển từ</b> nghĩa thực (以 “dùng” → “bằng”: còn liên hệ). Giả tá là <b>mượn chữ đồng âm</b> để ghi một hư từ chưa có chữ: 而 (vốn là “râu”) → liên từ “mà”; 其 (vốn là “cái nia”) → đại từ “của nó”. Hai con đường khác nhau, nhưng kết quả đều là hư từ.</p>` },
    { h: 'Một chữ nhiều từ loại: xác định từ loại trong câu', html: `<p>Vì văn ngôn không biến hình, <b>một chữ có thể thuộc nhiều từ loại</b>. Chữ 之 là ví dụ điển hình:</p>
<ul><li>Động từ “đi, đến”: 吾欲之南海 — ta muốn <b>đi</b> Nam Hải.</li><li>Đại từ “nó”: 學而時習之 — học rồi thường luyện tập <b>nó</b>.</li><li>Trợ từ “của”: 河之洲 — cồn <b>của</b> sông.</li></ul>
<p>Cách xác định: nhìn <b>vị trí</b> và <b>chức năng</b>:</p>
<ol><li>Đứng sau động từ, ở cuối cụm → thường là đại từ tân ngữ (習之).</li><li>Đứng giữa hai danh từ / cụm danh từ → thường là trợ từ “của” (河之洲, 君子之道).</li><li>Đứng sau chủ ngữ, trước nơi chốn → có thể là động từ “đi” (吾欲之南海).</li></ol>
<p>Một số chữ thực từ cũng đổi loại theo vị trí — gọi là <b>từ loại hoạt dụng</b> (bài 15): danh từ dùng như động từ (君君臣臣 — vua <b>ra</b> vua), hình dung từ dùng như động từ (小天下 — <b>coi</b> thiên hạ là nhỏ). Bây giờ chỉ cần nhớ: <b>trong văn ngôn, từ loại là vai diễn của chữ trong câu, không phải nhãn cố định</b>.</p>` }
  ],
  texts: [
    { title: 'Phân tích từ loại: câu mở đầu Luận ngữ', src: 'Luận ngữ 1.1 · Học nhi', lang: 'zh-TW',
      orig: '子曰：「學而時習之，不亦說乎？有朋自遠方來，不亦樂乎？人不知而不慍，不亦君子乎？」',
      reading: 'Tử viết: “Học nhi thời tập chi, bất diệc duyệt hồ? Hữu bằng tự viễn phương lai, bất diệc lạc hồ? Nhân bất tri nhi bất uấn, bất diệc quân tử hồ?”',
      vi: 'Khổng Tử nói: “Học rồi thường xuyên luyện tập, chẳng cũng vui sao? Có bạn từ phương xa đến, chẳng cũng vui sao? Người ta không biết đến mình mà mình không giận, chẳng cũng là quân tử sao?”',
      notes: [['學 học', 'động từ (thực từ)'], ['而 nhi', 'liên từ (hư từ): nối hai động tác “học” và “tập”'], ['時 thời', 'danh từ “thời, lúc” dùng làm trạng ngữ: đúng lúc, thường xuyên'], ['之 chi', 'đại từ (thực từ): nó — điều đã học'], ['不 bất', 'phó từ phủ định (hư từ)'], ['亦 diệc', 'phó từ (hư từ): cũng'], ['說 duyệt', 'hình dung từ: vui (= 悅)'], ['乎 hồ', 'ngữ khí từ (hư từ): sao, chăng'], ['自 tự', 'giới từ (hư từ): từ'], ['遠方 viễn phương', 'hình dung từ 遠 làm định ngữ + danh từ 方: phương xa']],
      guide: ['Đếm số thực từ và hư từ trong câu đầu 學而時習之，不亦說乎. Hư từ chiếm bao nhiêu?', 'Câu thứ ba 人不知而不慍 lược mất tân ngữ của 知. Đó là gì?'],
      comment: '<p>Chỉ trong mười sáu chữ đầu đã có gần đủ các từ loại: động từ (學, 習, 來, 知), danh từ (朋, 人), hình dung từ (說, 樂, 遠), đại từ (之), phó từ (不, 亦), liên từ (而), giới từ (自), ngữ khí từ (乎). Cấu trúc <b>不亦…乎</b> (chẳng cũng… sao) lặp ba lần — đây là một <b>cấu trúc cố định</b> mang ngữ khí phản vấn nhẹ nhàng (bài 30).</p><p>Để ý chữ <b>時</b>: là danh từ nhưng đứng trước động từ 習 để làm trạng ngữ — danh từ làm trạng ngữ, sẽ học ở bài Danh từ. Và <b>人不知</b> lược tân ngữ “mình” — tỉnh lược tân ngữ (bài 25).</p>' },
    { title: 'Ôn cũ biết mới: 而, 以, 為, 矣', src: 'Luận ngữ 2.11 · Vi chính', lang: 'zh-TW',
      orig: '子曰：「溫故而知新，可以為師矣。」',
      reading: 'Tử viết: “Ôn cố nhi tri tân, khả dĩ vi sư hĩ.”',
      vi: 'Khổng Tử nói: “Ôn lại điều cũ mà biết thêm điều mới, thì có thể làm thầy được rồi.”',
      notes: [['溫 ôn', 'động từ: ôn lại (nghĩa gốc: hâm nóng)'], ['故 cố', 'hình dung từ dùng như danh từ: cái cũ'], ['而 nhi', 'liên từ: mà'], ['新 tân', 'hình dung từ dùng như danh từ: cái mới'], ['可以 khả dĩ', '可 (có thể) + 以 (giới từ, lược tân ngữ “điều đó”) → có thể lấy đó mà…'], ['為 vi', 'động từ: làm'], ['師 sư', 'danh từ: thầy'], ['矣 hĩ', 'ngữ khí từ: rồi']],
      guide: ['故 và 新 vốn là hình dung từ. Ở đây chúng đóng vai trò gì? (Gợi ý: làm tân ngữ của 溫 và 知.)', 'Phân tích 可以: một từ hay hai từ? Thử dịch theo cả hai cách.'],
      comment: '<p>Câu tám chữ này là một bài học thu nhỏ về từ loại. <b>故</b> (cũ) và <b>新</b> (mới) vốn là hình dung từ nhưng ở vị trí tân ngữ nên dùng như danh từ (“cái cũ”, “cái mới”) — một dạng hoạt dụng. <b>而</b> là liên từ nối hai cụm động từ. <b>可以</b>: các nhà ngữ pháp phân tích là 可 + 以 (có thể dựa vào đó mà), tuy trong cảm nhận đã gần với “có thể” hiện đại. Và <b>矣</b> cuối câu báo một kết quả: “thế là được rồi”.</p><p>Thành ngữ “ôn cố tri tân” trong tiếng Việt chính là từ đây.</p>' },
    { title: 'Một bài thơ hầu như toàn thực từ', src: 'Nam quốc sơn hà (tương truyền của Lý Thường Kiệt, thế kỷ XI)', lang: 'zh-TW',
      orig: '南國山河南帝居，\n截然定分在天書。\n如何逆虜來侵犯，\n汝等行看取敗虛。',
      reading: 'Nam quốc sơn hà Nam đế cư,\nTiệt nhiên định phận tại thiên thư.\nNhư hà nghịch lỗ lai xâm phạm,\nNhữ đẳng hành khan thủ bại hư.',
      vi: 'Sông núi nước Nam, vua Nam ở,\nRành rành định phận tại sách trời.\nCớ sao lũ giặc nghịch kia đến xâm phạm?\nBọn bay rồi sẽ thấy chuốc lấy thất bại.',
      notes: [['南國山河 Nam quốc sơn hà', 'định ngữ 南國 đứng trước danh từ 山河: “sông núi của nước Nam”'], ['居 cư', 'động từ: ở'], ['截然 tiệt nhiên', 'hình dung từ + hậu tố 然 (trợ từ): rõ ràng, phân minh'], ['定分 định phận', 'phận đã định'], ['在 tại', 'động từ/giới từ: ở tại'], ['天書 thiên thư', 'sách trời'], ['如何 như hà', 'đại từ nghi vấn: cớ sao, làm sao'], ['逆虜 nghịch lỗ', 'lũ giặc nghịch'], ['汝等 nhữ đẳng', 'đại từ ngôi 2 + 等 (số nhiều): bọn bay'], ['行 hành', 'phó từ: sẽ, rồi sẽ'], ['取 thủ', 'chuốc lấy'], ['敗虛 bại hư', 'thất bại (có bản chép khác chữ)']],
      guide: ['Gạch chân tất cả các hư từ (và các chữ đang dùng với chức năng ngữ pháp) trong bài. Vì sao thơ dùng ít hư từ hơn văn xuôi?', 'Câu đầu 南國山河南帝居 có cấu trúc phần đề – phần thuyết thế nào?'],
      comment: '<p>Bài thơ thần nổi tiếng nhất của Việt Nam gần như <b>chỉ toàn thực từ</b>. Câu đầu bảy chữ đều là danh từ, động từ: 南國山河 (phần đề: sông núi nước Nam) — 南帝居 (phần thuyết: vua Nam ở). Thơ, nhất là thơ Đường luật, rất tiết kiệm hư từ; quan hệ ngữ pháp được hiểu ngầm qua trật tự từ. Ngược lại, văn xuôi nghị luận (như Mạnh Tử) dùng hư từ dày đặc để lập luận chặt chẽ.</p><p>Những chữ đang làm việc ngữ pháp trong bài: 然 (hậu tố), 在 (giới từ/động từ), 如何 (đại từ nghi vấn), 等 (chỉ số nhiều), 行 (phó từ “sẽ”). Bài thơ có nhiều dị bản; bản trên là bản thông dụng trong sách giáo khoa.</p>' }
  ],
  concepts: [
    { id: 'tuloai', han: '詞類', term: 'Từ loại', def: 'Sự phân chia từ theo đặc điểm ngữ pháp; khái niệm du nhập từ ngôn ngữ học châu Âu thời cận đại (Mã thị văn thông, 1898). Giáo trình hiện hành chia thực từ và hư từ.', ex: 'Truyền thống Trung Hoa trước đó chỉ chia thực tự / hư tự.', counter: 'Biến hình từ trong tiếng Anh (-tion, -ly) — văn ngôn không có, từ loại xác định theo vị trí và chức năng.', rel: ['thuc-tu', 'hu-tu'], write: '詞類' },
    { id: 'thuc-tu', han: '實詞', term: 'Thực từ', def: 'Từ có nghĩa từ vựng (nghĩa thực), liên hệ với sự vật, hiện tượng; đứng độc lập được làm phần đề và phần thuyết trong nòng cốt câu. Bốn loại cơ bản: danh từ, động từ, hình dung từ, đại từ.', ex: '山高: 山 (danh từ, phần đề) + 高 (hình dung từ, phần thuyết).', counter: 'Hư từ như 之, 也 — không tự làm thành câu.', rel: ['tuloai', 'hu-tu'], write: '實' },
    { id: 'hu-tu', han: '虛詞', term: 'Hư từ', def: 'Từ chỉ có ý nghĩa ngữ pháp, số lượng ít nhưng tần suất cao. Sáu loại: phó từ, giới từ, liên từ, trợ từ, ngữ khí từ, tượng thanh từ.', ex: '而 (liên từ), 以 (giới từ), 也 (ngữ khí từ), 不 (phó từ).', counter: 'Thực từ như 學, 山 — có nghĩa từ vựng.', rel: ['tuloai', 'thuc-tu', 'that-tu'], write: '虛' },
    { id: 'that-tu', han: '之乎者也矣焉哉', term: 'Bảy hư từ của tú tài', def: '之 chi, 乎 hồ, 者 giả, 也 dã, 矣 hĩ, 焉 yên, 哉 tai — bảy hư từ thông dụng nhất; nhiều chữ đứng cuối câu, đóng vai “dấu câu” giúp ngắt câu.', ex: '學而時習之，不亦說乎 — có 之 và 乎.', counter: 'Thực từ thông dụng như 人, 天 — không mang chức năng ngữ pháp.', rel: ['hu-tu'], write: '之乎者也' },
    { id: 'hu-hoa', han: '虛化', term: 'Hư hoá', def: 'Quá trình thực từ mất dần nghĩa từ vựng, chỉ còn nghĩa ngữ pháp; thường không trọn vẹn nên một chữ có thể vừa là thực từ vừa là hư từ. Khác giả tá (mượn âm).', ex: '以: dùng → bằng; 為: làm → vì; 將: cầm, dẫn → sắp; 自: mũi → tự mình → từ.', counter: 'Giả tá: 而 vốn là “râu”, mượn làm liên từ — không phát triển từ nghĩa gốc.', rel: ['hu-tu'], write: '以' }
  ],
  drills: [
    { t: 'mcq', q: 'Khái niệm “từ loại” trong ngữ pháp Hán ngữ có nguồn gốc từ đâu?', o: ['Từ Thuyết văn giải tự của Hứa Thận', 'Từ ngôn ngữ học châu Âu, đưa vào thời cận đại', 'Từ các nhà nho thời Tống', 'Từ Kinh Dịch'], a: 1, why: 'Mã thị văn thông (1898) dựa theo ngữ pháp Latin. Truyền thống Trung Hoa chỉ chia thực tự / hư tự.' },
    { t: 'mcq', q: 'Đặc điểm nào là của thực từ?', o: ['Chỉ có ý nghĩa ngữ pháp', 'Có nghĩa từ vựng, đứng độc lập được làm phần đề và phần thuyết', 'Số lượng ít, tần suất cao', 'Chỉ đứng cuối câu'], a: 1, why: 'Thực từ có nghĩa thực và làm được thành phần chính của nòng cốt câu.' },
    { t: 'mcq', q: 'Đâu KHÔNG phải một trong bốn thực từ cơ bản?', o: ['Danh từ', 'Hình dung từ', 'Giới từ', 'Đại từ'], a: 2, why: 'Giới từ là hư từ. Bốn thực từ: danh từ, động từ, hình dung từ, đại từ.' },
    { t: 'mcq', ch: '而', q: '而 trong 溫故而知新 là:', o: ['Đại từ', 'Liên từ', 'Giới từ', 'Danh từ'], a: 1, why: '而 nối hai cụm động từ ngang vai “ôn cũ” và “biết mới” → liên từ.' },
    { t: 'mcq', ch: '之', q: '之 trong 學而時習之 là:', o: ['Trợ từ “của”', 'Động từ “đi”', 'Đại từ “nó” (tân ngữ)', 'Ngữ khí từ'], a: 2, why: 'Đứng sau động từ 習, cuối cụm → đại từ tân ngữ chỉ điều đã học.' },
    { t: 'mcq', ch: '之', q: '之 trong 吾欲之南海 là:', o: ['Trợ từ “của”', 'Động từ “đi, đến”', 'Đại từ “nó”', 'Liên từ'], a: 1, why: 'Sau 欲 (muốn) và trước địa danh → động từ “đi đến”: ta muốn đi Nam Hải.' },
    { t: 'mcq', ch: '自', q: '自 trong 有朋自遠方來 thuộc loại:', o: ['Danh từ “cái mũi”', 'Giới từ “từ”', 'Đại từ “tự mình”', 'Động từ'], a: 1, why: '自 đứng trước nơi chốn 遠方, chỉ điểm xuất phát → giới từ. Đây là kết quả hư hoá từ nghĩa gốc “cái mũi”.' },
    { t: 'mcq', ch: '將', q: '將 trong 天將降大任於是人也 nghĩa là “sắp”. Từ nghĩa gốc “cầm, dẫn” thành “sắp” là hiện tượng:', o: ['Giả tá', 'Hư hoá', 'Phá âm', 'Nghĩa mới thời hiện đại'], a: 1, why: 'Thực từ (động từ) mất dần nghĩa từ vựng, thành phó từ chỉ thời gian → hư hoá.' },
    { t: 'mcq', ch: '矣', q: 'Ngữ khí từ 矣 thường biểu thị:', o: ['Nghi vấn', 'Sự việc đã rồi hoặc sẽ xảy ra', 'Phán đoán “là”', 'Cảm thán “thay”'], a: 1, why: '可以為師矣 — có thể làm thầy được rồi.' },
    { t: 'tr', src: '溫故而知新，可以為師矣。', rd: 'Ôn cố nhi tri tân, khả dĩ vi sư hĩ.', a: 'Ôn lại điều cũ mà biết thêm điều mới, thì có thể làm thầy được rồi.', why: '故, 新: hình dung từ dùng như danh từ; 而: liên từ; 為: làm; 矣: rồi.' },
    { t: 'tr', src: '有朋自遠方來，不亦樂乎？', rd: 'Hữu bằng tự viễn phương lai, bất diệc lạc hồ?', a: 'Có bạn từ phương xa đến, chẳng cũng vui sao?', why: '自: giới từ “từ”; 遠方: phương xa (định ngữ đứng trước); 不亦…乎: chẳng cũng… sao.' }
  ],
  socra: ['Vì sao văn ngôn không có biến hình mà vẫn có từ loại? Từ loại được nhận ra bằng cách nào?', 'Cho mình một chữ mà bạn biết có thể vừa là thực từ vừa là hư từ, kèm hai câu ví dụ.', 'Khác nhau giữa hư hoá và giả tá là gì? Thử giải thích bằng 以 và 而.'],
  feynman: 'Giải thích cho một người bạn câu “chi hồ giả dã hĩ yên tai, thất tự năng thông đạt tú tài”: vì sao bảy chữ không có nghĩa từ vựng lại quan trọng đến vậy?',
  essay: 'Chọn một đoạn văn xuôi (ví dụ chuyện “ôm cây đợi thỏ” ở bài 8) và một bài thơ (Nam quốc sơn hà). Đếm và liệt kê hư từ trong mỗi văn bản, rồi giải thích vì sao văn xuôi nghị luận dùng nhiều hư từ hơn thơ.',
  exam: {
    points: ['Từ loại: khái niệm do ngôn ngữ học châu Âu đưa vào thời cận đại; có nhiều quan điểm phân chia; Mã thị văn thông (1898)', 'Đơn vị cơ bản là tự; truyền thống TQ: thực tự / hư tự; giáo trình hiện hành: thực từ – hư từ', 'Thực từ: có nghĩa từ vựng, đứng độc lập làm phần đề, phần thuyết trong nòng cốt câu; 4 loại: danh, động (tự động, tha động, hệ từ), hình dung, đại (nhân xưng, chỉ thị)', 'Hư từ: chỉ có nghĩa ngữ pháp, số lượng ít, tần suất cao; 6 loại: phó, giới, liên, trợ, ngữ khí, tượng thanh', '之乎者也矣焉哉 — thất tự năng thông đạt tú tài', 'Hư hoá: đa số hư từ gốc thực từ (以, 為, 與, 將, 自); khác giả tá (而, 其)', 'Một chữ nhiều từ loại (之: động / đại / trợ); xác định theo vị trí, chức năng'],
    qs: ['Phó từ nên xếp vào thực từ hay hư từ? Lập luận cho cả hai phía.', 'Nếu từ loại phụ thuộc vào vị trí, thì học nghĩa của chữ (như ở bài 8) và học từ loại (bài này) liên quan nhau thế nào?']
  },
  readings: ['Giáo trình của lớp: phần Sự phân chia từ loại trong văn ngôn', 'Luận ngữ — thiên 1 Học nhi: chọn 5 chương, gạch chân hư từ', 'Thiều Chửu: tra 之, 而, 以, 為 để thấy một chữ có bao nhiêu cách dùng']
};

const HV_DANHTU = {
  id: 'hv-danhtu', kind: 'lang', short: 'Danh từ', title: 'Danh từ', sub: 'Phân loại, chức năng trong câu, định ngữ đứng trước, danh từ làm trạng ngữ, số nhiều — và bẫy trật tự từ của người Việt', who: 'Phần III · Ngữ pháp từ loại: thực từ',
  goals: ['Định nghĩa và phân loại danh từ (chung, riêng, thời gian, phương vị)', 'Nhận diện các chức năng của danh từ: chủ ngữ, tân ngữ, định ngữ, vị ngữ, trạng ngữ', 'Dịch đúng cụm danh từ có định ngữ đứng trước (đảo trật tự khi sang tiếng Việt)', 'Nhận ra danh từ làm trạng ngữ (吾日三省, 學而時習之) và cách biểu thị số nhiều'],
  q: '“君子之道” — nếu dịch từng chữ theo thứ tự thì thành “quân tử của đạo”. Nhưng nghĩa đúng là “đạo của người quân tử”. Vì sao tiếng Việt và Hán văn lại xếp ngược nhau, và làm sao để không bao giờ dịch nhầm?',
  context: '<p>Đây là bài đầu tiên của khối <b>Ngữ pháp</b>. Danh từ là loại thực từ nhiều nhất, và cũng là chỗ người Việt mắc một lỗi rất hệ thống: <b>trật tự định ngữ</b>. Tiếng Việt nói “nhà <i>đẹp</i>”, “sách <i>của tôi</i>” (bổ nghĩa đứng sau); Hán văn nói 美室, 吾書 (bổ nghĩa đứng trước). Nắm chắc điểm này là đã dịch đúng một nửa số cụm từ trong văn cổ.</p>',
  lecture: [
    { h: '📋 Theo bài giảng trên lớp', html: `<p><b>Danh từ 名詞 — hoạt dụng: danh từ dùng như phó từ / trạng ngữ</b> (theo slide của cô):</p>
<table class="ac-tbl"><tr><th>Loại</th><th>Ví dụ</th><th>Phân tích</th></tr>
<tr><td>DT <b>thời gian</b> làm phó từ</td><td>吾<b>日</b>三省吾身<br><i>Ngô nhật tam tỉnh ngô thân</i></td><td>日 (dt: ngày) → trạng ngữ “ngày ngày”: ta ngày ngày tự xét mình ba lần.</td></tr>
<tr><td>DT <b>chung</b> làm phó từ (so sánh)</td><td>君為我呼入，吾得<b>兄</b>事之<br><i>Quân vị ngã hô nhập, ngô đắc huynh sự chi</i> (Sử ký)</td><td>兄 (dt: anh trai) → phó từ “như anh trai”: ông vì tôi mà gọi người ấy vào, để tôi được đối đãi người ấy như anh.</td></tr>
<tr><td>DT <b>nơi chốn</b> dùng như trạng ngữ</td><td>卒<b>廷</b>見相如<br><i>Tốt đình kiến Tương Như</i> (Sử ký)</td><td>廷 (dt: triều đình) → trạng ngữ “ở triều đình”: cuối cùng (vua) tiếp kiến Tương Như ở triều đình.</td></tr></table>
<p><b>Mẹo nhận diện</b>: danh từ đứng <b>ngay trước động từ</b> mà không thể là chủ ngữ → thường là trạng ngữ (thời gian, nơi chốn, cách thức “như…”).</p>` },
    { h: 'Danh từ là gì và phân loại', html: `<p><b>Danh từ</b> 名詞 là thực từ nhằm <b>định danh sự vật, hiện tượng</b> (người, vật, nơi chốn, khái niệm, thời gian). Có thể phân loại:</p>
<ul><li><b>Danh từ chung</b>: 人 nhân, 馬 mã, 山 sơn, 水 thuỷ; danh từ trừu tượng: 仁 nhân, 道 đạo, 德 đức.</li>
<li><b>Danh từ riêng</b>: tên người (孔子, 孟子, 紂), tên nước, địa danh (魯 Lỗ, 齊 Tề, 南海 Nam Hải), tên sông núi (泰山, 易水).</li>
<li><b>Danh từ chỉ thời gian</b>: 朝 triêu (buổi sáng), 夕 tịch (buổi chiều), 日 nhật (ngày), 歲 tuế (năm), 春 xuân, 今 kim (nay), 昔 tích (xưa).</li>
<li><b>Danh từ chỉ phương vị</b>: 上 thượng, 下 hạ, 東 đông, 西 tây, 南 nam, 北 bắc, 內 nội, 外 ngoại, 前 tiền, 後 hậu, 中 trung.</li></ul>
<p>Danh từ chỉ thời gian và phương vị rất hay chuyển sang làm <b>trạng ngữ</b> — mục 4.</p>` },
    { h: 'Chức năng của danh từ trong câu', html: `<p>Danh từ có thể đảm nhiệm hầu hết các thành phần câu:</p>
<ul><li><b>Chủ ngữ</b> (phần đề): <span class="han">兔</span>走觸株 — <b>con thỏ</b> chạy đâm vào gốc cây.</li>
<li><b>Tân ngữ</b> (đứng sau động từ): 溫<span class="han">故</span>而知<span class="han">新</span>; 撫孤<span class="han">松</span> — vuốt cây <b>thông</b>.</li>
<li><b>Định ngữ</b> (đứng trước danh từ khác): <span class="han">河</span>之洲 — cồn <b>giữa sông</b>; <span class="han">南國</span>山河 — sông núi <b>nước Nam</b>.</li>
<li><b>Vị ngữ</b> (trong câu phán đoán, không cần hệ từ): 陳勝者，<span class="han">陽城人</span>也 — Trần Thắng là <b>người Dương Thành</b>.</li>
<li><b>Trạng ngữ</b> (đứng trước động từ): 吾<span class="han">日</span>三省吾身 — ta <b>mỗi ngày</b> ba lần xét mình.</li></ul>
<p>Điểm đáng chú ý nhất với người Việt là chức năng <b>định ngữ</b> (mục 3) và <b>trạng ngữ</b> (mục 4), vì cả hai đều khác thói quen tiếng Việt.</p>` },
    { h: '⚠️ Định ngữ đứng trước danh từ — bẫy trật tự lớn nhất', html: `<p>Trong Hán văn (và cả tiếng Hán hiện đại), <b>thành phần bổ nghĩa luôn đứng TRƯỚC danh từ trung tâm</b>. Tiếng Việt thì ngược lại — bổ nghĩa đứng sau. Vì thế khi dịch phải <b>đảo trật tự</b>:</p>
<table class="ac-tbl"><tr><th>Hán văn</th><th>Cấu tạo</th><th>Dịch đúng</th><th>Dịch sai (theo thứ tự chữ)</th></tr>
<tr><td>大國</td><td>đại (lớn) + quốc (nước)</td><td>nước lớn</td><td>lớn nước</td></tr>
<tr><td>孤松</td><td>cô (lẻ) + tùng (thông)</td><td>cây thông lẻ loi</td><td>lẻ thông</td></tr>
<tr><td>天子</td><td>thiên (trời) + tử (con)</td><td>con của trời</td><td>trời con</td></tr>
<tr><td>君子之道</td><td>quân tử + 之 + đạo</td><td>đạo của người quân tử</td><td>quân tử của đạo</td></tr>
<tr><td>南國山河</td><td>Nam quốc + sơn hà</td><td>sông núi nước Nam</td><td>nước Nam sông núi</td></tr>
<tr><td>手之所觸</td><td>thủ + 之 + sở xúc</td><td>chỗ mà tay chạm</td><td>tay của chỗ chạm</td></tr></table>
<p><b>Quy tắc vàng</b>: trong một cụm danh từ, <b>chữ cuối cùng là trung tâm</b>, các chữ đứng trước đều bổ nghĩa cho nó. Khi dịch, bắt đầu từ chữ cuối rồi đi ngược lên. Trợ từ <b>之</b> giữa hai thành phần là dấu hiệu rõ nhất: <i>A 之 B</i> = <i>B của A</i>.</p>
<p>Tiếng Việt giữ nguyên trật tự Hán trong các <b>từ Hán Việt</b> (quốc gia, thiên tử, hải quân, đại học) — nên ta quen đọc chúng như một khối. Nhưng khi gặp cụm từ tự do trong câu văn, phải đảo lại.</p>` },
    { h: 'Danh từ làm trạng ngữ', html: `<p>Danh từ có thể đứng <b>trước động từ</b> để làm <b>trạng ngữ</b>, biểu thị thời gian, nơi chốn, cách thức, công cụ, sự so sánh. Đây là hiện tượng rất phổ biến trong văn ngôn mà tiếng Việt thường phải thêm giới từ khi dịch:</p>
<ul><li><b>Thời gian</b>: 吾<b>日</b>三省吾身 — ta <b>mỗi ngày</b> ba lần xét mình; 學而<b>時</b>習之 — học rồi <b>thường xuyên</b> (đúng lúc) luyện tập; <b>朝</b>聞道，<b>夕</b>死可矣 — <b>sáng</b> nghe được đạo, <b>chiều</b> chết cũng được (Luận ngữ 4.8).</li>
<li><b>Phương vị, nơi chốn</b>: <b>南</b>面而王 — quay mặt <b>về phía nam</b> mà làm vua; <b>西</b>狩獲麟 — đi săn <b>ở phía tây</b> bắt được con lân.</li>
<li><b>Cách thức, so sánh</b>: 豕<b>人</b>立而啼 — con lợn đứng <b>như người</b> mà kêu (Tả truyện); 狐<b>鳴</b>… (kêu như cáo).</li>
<li><b>Công cụ, phương tiện</b>: 箕畚運於渤海之尾 — dùng sọt, ki chở ra biển Bột Hải (Liệt Tử, Ngu công).</li></ul>
<p><b>Cách nhận biết</b>: một danh từ đứng <b>ngay trước động từ</b>, mà không phải chủ ngữ (vì chủ ngữ đã có hoặc không hợp lý) → rất có thể là trạng ngữ. Trong 豕人立, chủ ngữ là 豕 (con lợn), nên 人 không thể là chủ ngữ — nó là trạng ngữ “như người”.</p>` },
    { h: 'Số nhiều và lượng từ', html: `<p>Danh từ văn ngôn <b>không biến hình theo số</b>: 人 có thể là “một người” hay “những người”, 馬 là “ngựa” nói chung. Số nhiều được hiểu qua ngữ cảnh, hoặc biểu thị bằng:</p>
<ul><li>Từ đứng trước: 諸 chư (các: 諸侯 chư hầu, 諸子 chư tử), 眾 chúng (nhiều: 眾人), 群 quần (bầy: 群臣 quần thần), 百 bách (trăm: 百姓 bách tính, 百家).</li>
<li>Từ đứng sau (thường với đại từ hoặc danh từ chỉ người): 等 đẳng (汝等 bọn bay), 輩 bối (吾輩 bọn ta), 曹 tào (爾曹 các ngươi), 儕 sài (吾儕).</li></ul>
<p>Văn ngôn <b>ít dùng lượng từ</b> (từ chỉ đơn vị như “cái, con, chiếc” trong tiếng Việt). Số từ thường đứng thẳng trước danh từ: 三人行 — ba người đi; 一夫 — một kẻ. Khi cần đơn vị đo lường, danh từ chỉ đồ vật được mượn làm lượng từ: 一<b>簞</b>食，一<b>瓢</b>飲 — một <b>giỏ</b> cơm, một <b>bầu</b> nước (Luận ngữ 6.11). Chi tiết ở bài 13 (Số từ và lượng từ).</p>` },
    { h: 'Danh từ “biến hình” theo vị trí: dấu hiệu hoạt dụng', html: `<p>Cuối cùng, cần nhớ: một danh từ có thể <b>được dùng như động từ</b> khi đứng ở vị trí của động từ. Đây là hiện tượng <b>hoạt dụng</b> (bài 15), nhưng nên làm quen ngay từ bây giờ vì gặp rất nhiều:</p>
<ul><li>君<b>君</b>，臣<b>臣</b> — vua <b>ra</b> vua, tôi <b>ra</b> tôi (danh từ thứ hai dùng như động từ: “làm đúng phận”).</li>
<li>驢不勝怒，<b>蹄</b>之 — con lừa không nén được giận, <b>đá</b> nó (蹄 “móng chân” dùng như động từ “đá”).</li>
<li>范增數<b>目</b>項王 — Phạm Tăng nhiều lần <b>đưa mắt ra hiệu</b> cho Hạng Vương (目 “mắt” dùng như động từ).</li></ul>
<p><b>Dấu hiệu</b>: danh từ đứng trước một tân ngữ (thường là đại từ 之), hoặc đứng sau phó từ (不, 將), sau động từ năng nguyện (能, 欲), hoặc sau chủ ngữ ở vị trí vị ngữ mà câu không có động từ khác. Nếu dịch như danh từ mà câu vô nghĩa — hãy thử dịch như động từ.</p>` }
  ],
  texts: [
    { title: 'Mỗi ngày ba lần tự xét', src: 'Luận ngữ 1.4 · Học nhi', lang: 'zh-TW',
      orig: '曾子曰：「吾日三省吾身：為人謀而不忠乎？與朋友交而不信乎？傳不習乎？」',
      reading: 'Tăng Tử viết: “Ngô nhật tam tỉnh ngô thân: vị nhân mưu nhi bất trung hồ? Dữ bằng hữu giao nhi bất tín hồ? Truyền bất tập hồ?”',
      vi: 'Tăng Tử nói: “Ta mỗi ngày tự xét mình ba điều: mưu tính việc cho người có điều gì không hết lòng chăng? Giao du với bạn bè có điều gì không thành tín chăng? Điều thầy truyền dạy có điều gì chưa luyện tập chăng?”',
      notes: [['吾 ngô', 'đại từ ngôi 1: ta'], ['日 nhật', 'danh từ “ngày” làm trạng ngữ: mỗi ngày'], ['三 tam', 'ba (lần hoặc ba điều)'], ['省 tỉnh', 'xét (đọc “tỉnh”, không phải “tỉnh” = tỉnh thành)'], ['吾身 ngô thân', 'định ngữ 吾 + danh từ 身: bản thân ta'], ['為 vị', 'giới từ: cho, vì'], ['謀 mưu', 'mưu tính'], ['與 dữ', 'giới từ: cùng với'], ['傳 truyền', 'điều được truyền dạy (động từ dùng như danh từ)']],
      guide: ['Chữ 日 đóng vai trò gì? Thử dịch nó như chủ ngữ — câu có còn hợp lý không?', 'Tìm một cụm danh từ có định ngữ đứng trước và dịch đúng trật tự tiếng Việt.'],
      comment: '<p>Chữ <b>日</b> là ví dụ chuẩn của danh từ làm trạng ngữ thời gian: chủ ngữ đã là 吾 (ta), nên 日 đứng trước động từ 省 chỉ có thể là “mỗi ngày”. Chữ <b>三</b> có hai cách hiểu: ba lần, hoặc ba điều (ba câu hỏi theo sau) — chú giải truyền thống nghiêng về “ba điều”, nhưng trong văn cổ 三 cũng thường chỉ “nhiều lần” (bài 13 sẽ bàn số ước lượng).</p><p><b>吾身</b>: định ngữ 吾 đứng trước 身 — “bản thân ta”. Để ý chữ 省 đọc là <b>tỉnh</b> với nghĩa “xét” (như trong “tỉnh ngộ”, “phản tỉnh”), khác chữ 省 đọc “tỉnh” chỉ đơn vị hành chính (nghĩa về sau).</p>' },
    { title: 'Sáng nghe đạo, chiều chết cũng được', src: 'Luận ngữ 4.8 · Lý nhân', lang: 'zh-TW',
      orig: '子曰：「朝聞道，夕死可矣。」',
      reading: 'Tử viết: “Triêu văn đạo, tịch tử khả hĩ.”',
      vi: 'Khổng Tử nói: “Buổi sáng được nghe đạo, buổi chiều chết cũng được.”',
      notes: [['朝 triêu', 'buổi sáng (đọc “triêu”; đọc “triều” là triều đình) — danh từ làm trạng ngữ'], ['聞 văn', 'nghe (nghĩa cổ), nghe biết'], ['道 đạo', 'đạo lý, chân lý'], ['夕 tịch', 'buổi chiều — danh từ làm trạng ngữ'], ['可 khả', 'được, có thể'], ['矣 hĩ', 'ngữ khí từ']],
      guide: ['Câu có hai danh từ chỉ thời gian. Chúng làm thành phần gì?', 'Chữ 朝 có hai âm (triêu / triều). Ở đây đọc âm nào, vì sao?'],
      comment: '<p>Câu tám chữ, hai danh từ thời gian 朝 và 夕 đều làm <b>trạng ngữ</b>, đứng trước động từ (聞, 死). Văn ngôn không cần giới từ “vào”; tiếng Việt dịch thêm “buổi sáng…, buổi chiều…”.</p><p>Chữ <b>朝</b> là một chữ nhiều âm: <b>triêu</b> (buổi sáng) và <b>triều</b> (triều đình, chầu vua). Âm Hán Việt giữ được sự phân biệt mà người đọc phải chú ý (nhớ bài 8 về phá âm). Về nội dung, câu này là một trong những tuyên ngôn mạnh nhất của Khổng Tử về giá trị của việc học đạo — nối với khoá Triết học Trung Quốc.</p>' },
    { title: 'Ba người cùng đi', src: 'Luận ngữ 7.22 · Thuật nhi', lang: 'zh-TW',
      orig: '子曰：「三人行，必有我師焉。擇其善者而從之，其不善者而改之。」',
      reading: 'Tử viết: “Tam nhân hành, tất hữu ngã sư yên. Trạch kỳ thiện giả nhi tòng chi, kỳ bất thiện giả nhi cải chi.”',
      vi: 'Khổng Tử nói: “Ba người cùng đi, ắt có người là thầy của ta ở trong đó. Chọn điều tốt của họ mà theo, điều không tốt của họ thì (soi vào mình) mà sửa.”',
      notes: [['三人 tam nhân', 'số từ đứng thẳng trước danh từ, không cần lượng từ'], ['行 hành', 'đi'], ['我師 ngã sư', 'định ngữ 我 + danh từ 師: thầy của ta'], ['焉 yên', '= 於之: ở trong đó'], ['擇 trạch', 'chọn'], ['其 kỳ', 'đại từ: của họ'], ['善者 thiện giả', 'kết cấu 者: điều tốt'], ['從 tòng', 'theo'], ['改 cải', 'sửa']],
      guide: ['我師 dịch là “ta thầy” hay “thầy của ta”? Áp dụng quy tắc chữ cuối là trung tâm.', 'Tìm số từ đứng trước danh từ mà không có lượng từ.'],
      comment: '<p><b>三人</b>: số từ đứng thẳng trước danh từ — văn ngôn không cần lượng từ như tiếng Việt (“ba <i>người</i>” đã đủ, tiếng Việt hiện đại có khi nói “ba con người”). <b>我師</b>: đại từ 我 làm định ngữ đứng trước danh từ 師 — “thầy của ta”.</p><p>Câu sau có hai kết cấu <b>其善者 / 其不善者</b> (điều tốt của họ / điều không tốt của họ) — 其 làm định ngữ, 者 tạo thành cụm danh từ. Chữ 之 ở cuối mỗi vế là đại từ tân ngữ. Một câu ngắn mà gom gần hết nội dung của bài Danh từ và Đại từ.</p>' },
    { title: 'Con lợn đứng như người', src: 'Tả truyện · Trang công năm thứ 8 (trích)', lang: 'zh-TW',
      orig: '豕人立而啼。',
      reading: 'Thỉ nhân lập nhi đề.',
      vi: 'Con lợn đứng (lên) như người mà kêu.',
      notes: [['豕 thỉ', 'con lợn — chủ ngữ'], ['人 nhân', 'danh từ làm trạng ngữ chỉ cách thức: như người'], ['立 lập', 'đứng'], ['而 nhi', 'liên từ'], ['啼 đề', 'kêu, khóc']],
      guide: ['Nếu coi 人 là chủ ngữ thì câu có nghĩa gì? Vì sao không hợp lý?', 'Tìm một ví dụ tiếng Việt có cấu trúc tương tự (danh từ chỉ cách thức), ví dụ “đi như vịt”.'],
      comment: '<p>Câu bốn chữ trong Tả truyện kể chuyện Tề Tương công đi săn gặp một con lợn lớn đứng dậy như người mà kêu (người ta cho là hồn oan hiện về). Chữ <b>人</b> không thể là chủ ngữ (chủ ngữ là 豕) và không phải tân ngữ (立 là tự động từ, không có tân ngữ) — nó là <b>trạng ngữ chỉ cách thức</b>: “như người”.</p><p>Đây là ví dụ kinh điển trong mọi giáo trình ngữ pháp văn ngôn. Bài học phương pháp: <b>loại trừ</b> — thử từng chức năng (chủ ngữ? tân ngữ? định ngữ?) cho đến khi tìm được chức năng hợp lý.</p>' }
  ],
  concepts: [
    { id: 'danhtu', han: '名詞', term: 'Danh từ', def: 'Thực từ định danh sự vật, hiện tượng. Gồm danh từ chung, riêng, chỉ thời gian, chỉ phương vị. Có thể làm chủ ngữ, tân ngữ, định ngữ, vị ngữ (câu phán đoán), trạng ngữ.', ex: '人, 山, 仁 (chung); 孔子, 魯 (riêng); 朝, 夕 (thời gian); 東, 上 (phương vị).', counter: 'Danh từ đứng trước tân ngữ 之 (蹄之) — đang được dùng như động từ.', rel: ['dinhngu', 'dt-trangngu'], write: '名' },
    { id: 'dinhngu', han: '定語在前', term: 'Định ngữ đứng trước danh từ', def: 'Thành phần bổ nghĩa luôn đứng trước danh từ trung tâm; chữ cuối của cụm là trung tâm. Dịch sang tiếng Việt phải đảo: A 之 B = B của A.', ex: '大國 = nước lớn; 君子之道 = đạo của người quân tử; 我師 = thầy của ta.', counter: 'Từ Hán Việt đã thành khối (quốc gia, thiên tử) — tiếng Việt giữ nguyên trật tự Hán, không đảo.', rel: ['danhtu'], write: '之' },
    { id: 'dt-trangngu', han: '名詞作狀語', term: 'Danh từ làm trạng ngữ', def: 'Danh từ đứng trước động từ biểu thị thời gian, nơi chốn, cách thức, công cụ; khi dịch thường thêm “vào, về phía, như, bằng”.', ex: '吾日三省 (mỗi ngày); 朝聞道 (buổi sáng); 豕人立 (đứng như người).', counter: 'Danh từ làm chủ ngữ đứng trước động từ (兔走 — con thỏ chạy).', rel: ['danhtu'], write: '日' },
    { id: 'sonhieu', han: '諸 · 群 · 等 · 輩', term: 'Biểu thị số nhiều', def: 'Danh từ không biến hình theo số; số nhiều hiểu qua ngữ cảnh hoặc bằng 諸, 眾, 群, 百 (đứng trước) và 等, 輩, 曹, 儕 (đứng sau đại từ, danh từ chỉ người).', ex: '諸侯 chư hầu; 群臣 quần thần; 汝等 bọn bay; 吾輩 bọn ta.', counter: 'Số từ cụ thể 三人 — chỉ số lượng xác định, không phải dấu hiệu số nhiều chung.', rel: ['danhtu', 'luongtu'], write: '諸' },
    { id: 'luongtu', han: '量詞', term: 'Lượng từ trong văn ngôn', def: 'Văn ngôn ít dùng lượng từ: số từ đứng thẳng trước danh từ (三人, 一夫); khi cần đơn vị, mượn danh từ chỉ vật chứa làm lượng từ.', ex: '一簞食，一瓢飲 — một giỏ cơm, một bầu nước.', counter: 'Tiếng Việt và tiếng Hán hiện đại cần loại từ/lượng từ (một con ngựa, 一匹馬).', rel: ['sonhieu'], write: '簞' }
  ],
  drills: [
    { t: 'mcq', ch: '大國', q: 'Dịch đúng 大國:', o: ['Lớn nước', 'Nước lớn', 'Đại quốc của', 'Nước của lớn'], a: 1, why: 'Định ngữ 大 đứng trước danh từ trung tâm 國 → tiếng Việt đảo: nước lớn.' },
    { t: 'mcq', ch: '君子之道', q: 'Dịch đúng 君子之道:', o: ['Quân tử của đạo', 'Đạo của người quân tử', 'Đạo và quân tử', 'Người quân tử đi đường'], a: 1, why: 'A 之 B = B của A; chữ cuối 道 là trung tâm.' },
    { t: 'mcq', ch: '日', q: 'Trong 吾日三省吾身, chữ 日 làm thành phần gì?', o: ['Chủ ngữ', 'Tân ngữ', 'Trạng ngữ chỉ thời gian (mỗi ngày)', 'Định ngữ'], a: 2, why: 'Chủ ngữ là 吾; 日 đứng trước động từ 省 → danh từ làm trạng ngữ.' },
    { t: 'mcq', ch: '人', q: 'Trong 豕人立而啼, chữ 人 làm thành phần gì?', o: ['Chủ ngữ', 'Tân ngữ', 'Trạng ngữ chỉ cách thức (như người)', 'Vị ngữ'], a: 2, why: 'Chủ ngữ là 豕 (con lợn); 立 là tự động từ không có tân ngữ → 人 là trạng ngữ: đứng như người.' },
    { t: 'mcq', ch: '朝', q: '朝 trong 朝聞道，夕死可矣 đọc và nghĩa là:', o: ['triều — triều đình', 'triêu — buổi sáng', 'triều — chầu vua', 'trào — thuỷ triều'], a: 1, why: 'Đối với 夕 (buổi chiều) → 朝 đọc “triêu”, buổi sáng, làm trạng ngữ thời gian.' },
    { t: 'mcq', ch: '陽城人', q: 'Trong 陳勝者，陽城人也, cụm 陽城人 làm thành phần gì?', o: ['Chủ ngữ', 'Vị ngữ (câu phán đoán)', 'Trạng ngữ', 'Tân ngữ'], a: 1, why: 'Câu phán đoán “A 者，B 也”: B (người Dương Thành) là vị ngữ danh từ, không cần hệ từ.' },
    { t: 'mcq', ch: '群臣', q: '群 trong 群臣 có tác dụng gì?', o: ['Chỉ số nhiều (các bề tôi)', 'Là động từ “tụ họp”', 'Là tên riêng', 'Chỉ thời gian'], a: 0, why: '群 (bầy, nhiều) đứng trước danh từ chỉ người → biểu thị số nhiều: quần thần.' },
    { t: 'mcq', ch: '蹄之', q: 'Trong 驢不勝怒，蹄之, chữ 蹄 (móng chân) được dùng như:', o: ['Danh từ làm chủ ngữ', 'Danh từ dùng như động từ: đá', 'Trạng ngữ', 'Lượng từ'], a: 1, why: '蹄 đứng trước tân ngữ 之 → dùng như động từ (hoạt dụng): đá nó.' },
    { t: 'mcq', ch: '一簞食', q: '簞 trong 一簞食 có vai trò:', o: ['Danh từ chỉ vật chứa mượn làm lượng từ', 'Động từ', 'Định ngữ chỉ chất liệu', 'Số từ'], a: 0, why: 'Văn ngôn ít lượng từ; 簞 (giỏ tre) được mượn làm đơn vị đo: một giỏ cơm.' },
    { t: 'tr', src: '吾日三省吾身', rd: 'Ngô nhật tam tỉnh ngô thân', a: 'Ta mỗi ngày tự xét bản thân mình ba điều (ba lần).', why: '日: danh từ làm trạng ngữ (mỗi ngày); 省: xét; 吾身: bản thân ta (định ngữ đứng trước).' },
    { t: 'tr', src: '三人行，必有我師焉。', rd: 'Tam nhân hành, tất hữu ngã sư yên.', a: 'Ba người cùng đi, ắt có người là thầy của ta ở trong đó.', why: '三人: ba người (không cần lượng từ); 我師: thầy của ta; 焉 = 於之: ở trong đó.' }
  ],
  socra: ['Thử dịch cụm 天下之士 và 手之所觸. Bạn bắt đầu từ chữ nào?', 'Làm sao phân biệt danh từ làm chủ ngữ và danh từ làm trạng ngữ khi cả hai đều đứng trước động từ?', 'Cho mình một câu Hán văn có danh từ dùng như động từ mà bạn từng gặp.'],
  feynman: 'Giải thích cho bạn cùng lớp “quy tắc chữ cuối là trung tâm” và vì sao người Việt hay dịch ngược cụm danh từ Hán văn, dùng ba ví dụ.',
  essay: 'Chọn 8 cụm danh từ có định ngữ (trong Luận ngữ, Mạnh Tử, hoặc các văn bản đã học), viết nguyên văn, âm Hán Việt, phân tích cấu tạo (định ngữ + trung tâm) và dịch đúng trật tự tiếng Việt.',
  exam: {
    points: ['Danh từ: định danh sự vật, hiện tượng; chung, riêng, thời gian, phương vị', 'Chức năng: chủ ngữ, tân ngữ, định ngữ, vị ngữ (câu phán đoán), trạng ngữ', '⚠️ Định ngữ đứng trước danh từ trung tâm; chữ cuối là trung tâm; A 之 B = B của A (大國, 君子之道, 我師)', 'Danh từ làm trạng ngữ: thời gian (吾日三省, 朝聞道夕死), phương vị (西狩), cách thức (豕人立)', 'Số nhiều: 諸, 眾, 群, 百 (trước); 等, 輩, 曹, 儕 (sau)', 'Ít lượng từ: số từ đứng thẳng trước danh từ (三人); mượn danh từ làm lượng từ (一簞食)', 'Danh từ dùng như động từ (蹄之, 君君) — dấu hiệu hoạt dụng'],
    qs: ['Tiếng Việt giữ trật tự Hán trong từ Hán Việt (quốc gia) nhưng đảo trong cụm từ tự do. Điều đó gây những lỗi gì khi dịch?', 'Có trường hợp nào một danh từ đứng trước động từ mà khó quyết định nó là chủ ngữ hay trạng ngữ không?']
  },
  readings: ['Giáo trình của lớp: phần Thực từ — Danh từ', 'Luận ngữ — thiên 4 Lý nhân: tìm các danh từ làm trạng ngữ', 'Thiều Chửu: tra 朝, 省 để thấy chữ nhiều âm']
};

const HV_DONGTU = {
  id: 'hv-dongtu', kind: 'lang', short: 'Động từ', title: 'Động từ', sub: 'Tự động từ, tha động từ, hệ từ, động từ năng nguyện, động từ xu hướng — và vì sao văn ngôn Tiên Tần hầu như không có chữ “là”', who: 'Phần III · Ngữ pháp từ loại: thực từ',
  goals: ['Phân biệt tự động từ (nội động, bất cập vật) và tha động từ (ngoại động, cập vật)', 'Nhận diện hệ từ (為, 乃, 曰…) và hiểu vì sao 是 thời Tiên Tần chưa phải hệ từ', 'Nhận diện động từ năng nguyện (可, 能, 欲, 敢, 得, 足) và động từ xu hướng', 'Hiểu “văn ngôn không có thì”: biểu thị thời gian bằng phó từ và ngữ khí từ', 'Làm quen với dạng sử động của tự động từ (臣活之)'],
  q: 'Tiếng Việt cần chữ “là” để nói “Trần Thắng là người Dương Thành”. Hán văn cổ viết 陳勝者，陽城人也 — không có chữ nào là “là” cả. Vậy câu ấy đứng vững nhờ cái gì?',
  context: '<p>Động từ là trung tâm của phần lớn câu văn ngôn: tìm được động từ chính là tìm được xương sống của câu (bài 22, 30). Bài này phân loại động từ theo cách giáo trình của lớp — <b>tự động từ, tha động từ, hệ từ</b> — và bổ sung hai nhóm hay gặp: động từ năng nguyện và động từ xu hướng.</p>',
  lecture: [
    { h: '📋 Theo bài giảng trên lớp', html: `<p><b>Động từ 動詞</b> (theo slide của cô):</p>
<ul><li><b>Ý nghĩa</b>: những từ biểu thị hoạt động.</li><li><b>Chức năng</b>: làm vị ngữ của câu.</li></ul>
<p><b>Thời thể</b> = <b>phó từ thời thể + động từ</b> (động từ văn ngôn không tự đổi theo thì):</p>
<table class="ac-tbl"><tr><th>Thời</th><th>Phó từ</th><th>Ví dụ</th></tr>
<tr><td>Quá khứ</td><td>已 <i>dĩ</i>, 曾 <i>tằng</i>, 既 <i>kí</i>, 嘗 <i>thường</i></td><td><b>既</b>來之，則安之 — đã đến rồi thì yên ở (Luận ngữ)<br>吾<b>嘗</b>終日而思矣 — ta từng suốt ngày suy nghĩ (Tuân Tử)</td></tr>
<tr><td>Hiện tại</td><td>正 <i>chính</i>, 當 <i>đương</i>, 方 <i>phương</i></td><td><b>當</b>是時 — đương lúc ấy (Sử ký)<br>吾<b>方</b>高馳而不顧 — ta đang ruổi cao mà chẳng ngoảnh lại (Khuất Nguyên)</td></tr>
<tr><td>Tương lai</td><td>將 <i>tương</i></td><td>天<b>將</b>降大任於是人也 — trời sắp trao trách nhiệm lớn cho người ấy (Mạnh Tử)</td></tr></table>
<p><b>Phân loại</b> (cô cho ví dụ bằng tiếng Hán hiện đại để dễ nhớ):</p>
<table class="ac-tbl"><tr><th>Loại</th><th>Ví dụ trên slide</th><th>Ví dụ văn ngôn tương ứng</th></tr>
<tr><td>Đgt hành vi / động tác</td><td>看, 跑</td><td>走, 撫, 殺</td></tr>
<tr><td>Đgt tâm lý</td><td>愛, 想念, 怕</td><td>愛, 思, 畏, 惡 (ố — ghét)</td></tr>
<tr><td>Đgt phán đoán</td><td>是</td><td>為, 乃, 非 (văn ngôn Tiên Tần thường không cần “là”: …者，…也)</td></tr>
<tr><td>Đgt tồn tại (cả xuất hiện, biến mất, biến đổi)</td><td>存在, 消失, 出現, 變成, 增加</td><td>有, 無, 在, 亡</td></tr>
<tr><td>Đgt khả năng (trợ động từ)</td><td>能, 會, 可以, 願意</td><td>能, 可, 欲, 敢, 得, 足</td></tr>
<tr><td>Đgt xu hướng</td><td>來, 去, 進, 出, 起來, 進去</td><td>來, 去, 入, 出, 歸</td></tr>
<tr><td>Đgt ly hợp</td><td>跑步, 唱歌, 睡覺, 見面</td><td>(chủ yếu là hiện tượng tiếng Hán hiện đại)</td></tr>
<tr><td>Đgt trùng điệp</td><td>看看, 休息休息, 商量商量</td><td>(chủ yếu là hiện tượng tiếng Hán hiện đại)</td></tr></table>
<p><b>Trật tự kết cấu cụm động từ</b> — phần này rất hay ra trong bài phân tích câu:</p>
<ul><li><b>Cụm Động Bổ</b>: {PT phủ/khẳng định … PT khả năng} – Đgt – (Tân ngữ). Phó từ phủ/khẳng định đứng <b>xa nhất</b>, phó từ khả năng đứng <b>gần</b> động từ nhất.</li>
<li><b>Cụm Động Tân</b>: Bổ ngữ – Đgt – Tân ngữ.</li>
<li><b>Cụm Giới Tân</b>: {Giới từ + Tân ngữ} – Đgt – Tân ngữ.</li></ul>
<div class="ac-book">📘 <b>Đối chiếu tập bài giảng HN1 (bản viết của cô, Bài 6)</b>: thành phần đứng <b>trước</b> động từ gọi là <b>trạng ngữ</b> (cụm <b>trạng trung</b>: 與兒童戲, 以蘆花前導); thành phần đứng <b>sau</b> động từ chỉ nơi chốn, mục đích… gọi là <b>bổ ngữ</b> (cụm <b>động bổ</b>: 臥沙場, 都華閭, 起兵於藍山). Khi làm bài, dùng cách gọi trong tập bài giảng.</div>
<table class="ac-tbl"><tr><td>不</td><td>敢</td><td>明言，</td><td>乃</td><td>託</td><td>于</td><td>行役</td></tr>
<tr><td><i>PT phủ định</i></td><td><i>PT khả năng</i></td><td><i>Đgt</i></td><td><i>liên</i></td><td><i>Đgt</i></td><td><i>giới</i></td><td><i>Tân ngữ</i></td></tr>
<tr><td>không</td><td>dám</td><td>nói rõ,</td><td>bèn</td><td>xung (gửi mình)</td><td>vào</td><td>quân dịch</td></tr></table>
<table class="ac-tbl"><tr><td>若</td><td>{以</td><td>米}</td><td>作</td><td>餅，</td><td>為圓</td><td>以</td><td>象天</td></tr>
<tr><td><i>liên</i></td><td><i>{giới</i></td><td><i>tân}</i></td><td><i>Đgt</i></td><td><i>tân</i></td><td><i>Đgt</i></td><td><i>giới</i></td><td><i>tân</i></td></tr>
<tr><td>bèn</td><td>{lấy</td><td>gạo}</td><td>làm</td><td>bánh,</td><td>thành hình tròn</td><td>để</td><td>giống trời</td></tr></table>
<p class="muted sm">Câu sau là chuyện Lang Liêu làm bánh dày tròn tượng trời (bánh chưng vuông tượng đất). Phần gloss theo slide của cô; 若 thường gặp nghĩa “nếu, như”, ở đây cô phân tích là liên từ nối tiếp.</p>` },
    { h: 'Động từ là gì; động từ làm vị ngữ', html: `<p><b>Động từ</b> 動詞 là thực từ nhằm chỉ các <b>hành động, động tác</b>, và cả các hoạt động tâm lý, sự tồn tại, biến đổi: 來 lai (đến), 去 khứ (rời đi), 學 học, 愛 ái (yêu), 思 tư (nghĩ), 有 hữu (có), 無 vô (không có), 死 tử (chết).</p>
<p>Chức năng chính của động từ là làm <b>vị ngữ</b> (phần thuyết). Trong câu 兔走觸株，折頸而死, các động từ 走 (chạy), 觸 (đâm vào), 折 (gãy), 死 (chết) tạo thành chuỗi hành động của con thỏ.</p>
<p>Động từ văn ngôn <b>không biến hình</b>: không có “thì” (quá khứ, hiện tại, tương lai), không chia theo ngôi. 學 có thể là “học”, “đã học”, “đang học”, “sẽ học” — thời gian được biểu thị bằng <b>phó từ</b> (既 đã, 將 sắp, 方 đang, 嘗 từng) và <b>ngữ khí từ</b> (矣 đã rồi), hoặc chỉ hiểu qua ngữ cảnh. Đây là điểm rất giống tiếng Việt (“tôi ăn” — có thể là đã ăn hay sẽ ăn, tùy “đã / sẽ”).</p>` },
    { h: 'Tự động từ và tha động từ', html: `<p>Giáo trình chia động từ theo khả năng mang tân ngữ:</p>
<ul><li><b>Tự động từ</b> (自動詞) — còn gọi <b>nội động từ</b>, <b>động từ bất cập vật</b>: hành động không tác động lên đối tượng nào, <b>không cần tân ngữ</b>: 來 (đến), 去 (đi), 死 (chết), 走 (chạy), 立 (đứng), 臥 (nằm), 啼 (kêu), 笑 (cười), 歸 (về).<br>例: 豕人<b>立</b>而<b>啼</b> — con lợn đứng như người mà kêu.</li>
<li><b>Tha động từ</b> (他動詞) — còn gọi <b>ngoại động từ</b>, <b>động từ cập vật</b>: hành động tác động lên đối tượng, <b>mang tân ngữ</b> đứng sau: 學 (học), 愛 (yêu), 殺 (giết), 見 (thấy), 撫 (vuốt), 釋 (bỏ), 守 (giữ).<br>例: <b>撫</b>孤松 — vuốt cây thông lẻ; <b>釋</b>其耒而<b>守</b>株 — bỏ cái cày mà giữ gốc cây.</li></ul>
<p>Tha động từ có thể mang <b>hai tân ngữ</b> (tân ngữ gián tiếp chỉ người, tân ngữ trực tiếp chỉ vật): 公<b>語</b>之故 — công nói cho ông ấy (之) nguyên do (故) (Tả truyện).</p>
<p><b>Vì sao phân biệt quan trọng?</b> Vì khi một tự động từ lại đứng trước một tân ngữ, nó thường mang nghĩa <b>sai khiến</b> (mục 6). Phân biệt được hai loại là có chìa khoá để hiểu những câu tưởng như vô lý.</p>` },
    { h: 'Hệ từ: động từ chỉ quan hệ nối', html: `<p><b>Hệ từ</b> (繫詞) là động từ chỉ biểu thị <b>quan hệ nối</b> giữa chủ ngữ và vị ngữ — tương đương chữ “là” trong tiếng Việt. Trong văn ngôn, các chữ thường đảm nhận chức năng này:</p>
<ul><li><b>為</b> vi: “là”: 夫執輿者<b>為</b>誰 — người cầm cương xe kia <b>là</b> ai? (Luận ngữ 18.6).</li>
<li><b>乃</b> nãi: “là, chính là” (có sắc thái nhấn mạnh): 當立者<b>乃</b>公子扶蘇 — người đáng được lập chính là công tử Phù Tô (Sử ký).</li>
<li><b>曰</b> viết: “gọi là”: 天子死<b>曰</b>崩 — thiên tử chết gọi là băng (nhớ bài 8).</li>
<li><b>非</b> phi: “không phải là” (phó từ phủ định nhưng làm vị ngữ phán đoán): 子<b>非</b>魚 — anh không phải là cá (Trang Tử).</li></ul>
<p><b>⚠️ Về chữ 是</b>: trong tiếng Hán hiện đại, 是 là hệ từ “là”. Nhưng trong văn ngôn thời Tiên Tần, 是 chủ yếu là <b>đại từ chỉ thị</b> “này, việc ấy”: 是可忍也 — <b>việc ấy</b> mà nhẫn tâm làm được (Luận ngữ 3.1). Hệ từ 是 chỉ phổ biến dần từ đời Hán trở đi. Đây là một bẫy kinh điển: đọc 是 thành “là” trong văn Tiên Tần thường dịch sai.</p>
<p>Vậy câu phán đoán Tiên Tần đứng vững nhờ đâu? Nhờ <b>trật tự từ và ngữ khí từ</b>: “A 者，B 也” — 者 đánh dấu phần đề, 也 đánh dấu phần thuyết khẳng định. Đây là nội dung của bài 26 (Câu phán đoán).</p>` },
    { h: 'Động từ năng nguyện', html: `<p><b>Động từ năng nguyện</b> (能願動詞) đứng trước một động từ khác, biểu thị <b>khả năng, nguyện vọng, sự cần thiết</b> — giống “có thể, muốn, dám, nên” trong tiếng Việt:</p>
<table class="ac-tbl"><tr><th>Chữ</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td>可 khả</td><td>có thể, đáng</td><td>可以為師矣 · 兔不可復得</td></tr>
<tr><td>能 năng</td><td>có khả năng</td><td>曾益其所不<b>能</b> (cái mình không làm được)</td></tr>
<tr><td>欲 dục</td><td>muốn</td><td>吾<b>欲</b>之南海</td></tr>
<tr><td>敢 cảm</td><td>dám</td><td>孰<b>敢</b>不正 (ai dám không ngay thẳng)</td></tr>
<tr><td>得 đắc</td><td>được, có thể</td><td>二者不可<b>得</b>兼 (hai thứ không thể được cả)</td></tr>
<tr><td>足 túc</td><td>đủ để, đáng</td><td>不<b>足</b>為外人道也 (không đáng nói cho người ngoài)</td></tr>
<tr><td>當 đương</td><td>nên, phải</td><td><b>當</b>立者 (người đáng lập)</td></tr></table>
<p>Lưu ý: 可 + 以 → 可以 (bài 6, 9); 足 + 以 → 足以 (đủ để). Khi động từ năng nguyện đứng trước một danh từ, đó là dấu hiệu danh từ ấy đang được dùng như động từ (hoạt dụng, bài 15).</p>` },
    { h: 'Động từ xu hướng và động từ tồn tại', html: `<p><b>Động từ xu hướng</b> chỉ hướng của hành động: 來 lai (đến, lại), 往 vãng (đi tới), 出 xuất (ra), 入 nhập (vào), 上 thượng (lên), 下 hạ (xuống). Chúng có thể đứng một mình hoặc theo sau động từ khác: 不復<b>出</b>焉 — không ra nữa (Đào hoa nguyên ký); 景翳翳以將<b>入</b> — mặt trời mờ dần sắp lặn (vào).</p>
<p><b>Động từ tồn tại</b>: 有 hữu (có), 無 vô (không có) — tạo câu tồn tại (bài 26): 田中<b>有</b>株 — trong ruộng có gốc cây; 有朋自遠方來. Chú ý trật tự: <b>nơi chốn + 有 + vật tồn tại</b> (田中有株), giống tiếng Việt “trong ruộng có gốc cây”.</p>
<p>Ngoài ra, một số động từ <b>tâm lý</b> (愛 yêu, 惡 ố — ghét, 思 nghĩ, 畏 sợ, 好 hiếu — ưa) và <b>nói năng</b> (曰 nói, 云 nói, 謂 bảo, 告 báo) rất thường gặp. 曰 và 云 đứng trước lời dẫn trực tiếp: 子曰 — Khổng Tử nói.</p>` },
    { h: 'Tự động từ mang tân ngữ: dạng sử động', html: `<p>Bây giờ quay lại điều quan trọng ở mục 2. Khi một <b>tự động từ</b> (vốn không có tân ngữ) lại xuất hiện <b>trước một tân ngữ</b>, nó thường mang nghĩa <b>“làm cho (tân ngữ) …”</b> — gọi là <b>cách dùng sử động</b> (使動用法):</p>
<ul><li>項伯殺人，臣<b>活</b>之 — Hạng Bá giết người, thần <b>làm cho</b> ông ấy <b>sống</b> (cứu sống ông ấy) (Sử ký). 活 vốn là “sống” — tự động từ.</li>
<li>所謂<b>生</b>死而<b>肉</b>骨也 — đó gọi là <b>làm cho</b> người chết <b>sống lại</b>, <b>làm cho</b> xương <b>mọc thịt</b> (Tả truyện). 生 (sống) là tự động từ; 肉 (thịt) là danh từ dùng sử động.</li>
<li>莊公<b>寤</b>生 — câu này lại là tự động từ bình thường (Trang công sinh ngược) — để thấy không phải lúc nào cũng sử động; phải xét nghĩa.</li></ul>
<p><b>Cách dịch</b>: thêm “làm cho”, “khiến cho”, hoặc chọn động từ tiếng Việt có sẵn nghĩa sai khiến (活之 → “cứu sống ông ấy”). Hình dung từ và danh từ cũng có cách dùng sử động — toàn bộ hiện tượng này sẽ được hệ thống ở bài 15 (Từ loại hoạt dụng).</p>` }
  ],
  texts: [
    { title: 'Ôm cây đợi thỏ — chuỗi động từ', src: 'Hàn Phi Tử · Ngũ đố (trích, đọc lại với con mắt ngữ pháp)', lang: 'zh-TW',
      orig: '兔走觸株，折頸而死，因釋其耒而守株，冀復得兔。',
      reading: 'Thố tẩu xúc chu, chiết cảnh nhi tử, nhân thích kỳ lỗi nhi thủ chu, ký phục đắc thố.',
      vi: 'Con thỏ chạy đâm vào gốc cây, gãy cổ mà chết; (người ấy) nhân đó bỏ cái cày mà giữ gốc cây, mong lại được thỏ.',
      notes: [['走 tẩu', 'tự động từ: chạy'], ['觸 xúc', 'tha động từ: đâm vào (tân ngữ 株)'], ['折 chiết', 'tha động từ: gãy (tân ngữ 頸)'], ['死 tử', 'tự động từ: chết'], ['釋 thích', 'tha động từ: buông bỏ (tân ngữ 其耒)'], ['守 thủ', 'tha động từ: giữ (tân ngữ 株)'], ['冀 ký', 'động từ tâm lý: mong'], ['得 đắc', 'tha động từ: được (tân ngữ 兔)']],
      guide: ['Xếp các động từ trong câu thành hai cột: tự động từ / tha động từ. Tha động từ nào đi với tân ngữ nào?', 'Chủ ngữ của vế thứ hai (因釋其耒…) là ai? Nó có được viết ra không?'],
      comment: '<p>Đọc lại câu đã gặp ở bài 8, lần này để ý <b>động từ</b>. Câu có tám động từ nối tiếp nhau như một đoạn phim: 走 → 觸 → 折 → 死 (con thỏ), rồi 釋 → 守 → 冀 → 得 (người nông dân). Tự động từ (走, 死) không có tân ngữ; tha động từ (觸株, 折頸, 釋其耒, 守株, 得兔) đều có tân ngữ đứng sau.</p><p>Để ý <b>chủ ngữ đổi</b> giữa hai vế mà không được nói ra: vế đầu là con thỏ, vế sau là người nông dân. Văn ngôn tỉnh lược chủ ngữ khi ngữ cảnh đã rõ (bài 25) — người dịch phải tự khôi phục.</p>' },
    { title: 'Ba hệ từ: 曰, 為, 非', src: 'Lễ ký · Khúc lễ hạ; Mạnh Tử · Đằng Văn Công hạ; Trang Tử · Thu thuỷ (trích)', lang: 'zh-TW',
      orig: '天子死曰崩。\n……\n富貴不能淫，貧賤不能移，威武不能屈，此之謂大丈夫。\n……\n惠子曰：「子非魚，安知魚之樂？」',
      reading: 'Thiên tử tử viết băng.\n……\nPhú quý bất năng dâm, bần tiện bất năng di, uy vũ bất năng khuất, thử chi vị đại trượng phu.\n……\nHuệ Tử viết: “Tử phi ngư, an tri ngư chi lạc?”',
      vi: 'Thiên tử chết gọi là băng.\n……\nGiàu sang không làm cho mê đắm được, nghèo hèn không làm cho đổi lòng được, uy vũ không khuất phục được — như thế gọi là bậc đại trượng phu.\n……\nHuệ Tử nói: “Anh không phải là cá, sao biết được niềm vui của cá?”',
      notes: [['曰 viết', 'hệ từ: gọi là'], ['淫 dâm', 'làm cho mê đắm, buông thả (sử động)'], ['移 di', 'làm cho dời đổi (sử động)'], ['屈 khuất', 'làm cho khuất phục (sử động)'], ['不能 bất năng', 'phó từ + động từ năng nguyện: không thể'], ['此之謂 thử chi vị', 'cái này gọi là (tân ngữ 此 đảo lên trước, đánh dấu bằng 之)'], ['非 phi', 'không phải là'], ['安 an', 'đại từ nghi vấn: sao, làm sao']],
      guide: ['淫, 移, 屈 vốn là tự động từ. Trong câu của Mạnh Tử, chúng mang nghĩa gì? (Gợi ý: “làm cho…”)', 'Câu 子非魚 dùng 非 làm vị ngữ phán đoán. Nếu viết theo lối hiện đại, ta sẽ dùng chữ gì?'],
      comment: '<p>Ba câu gom ba cách nói “là” trong văn ngôn: <b>曰</b> (gọi là), cấu trúc <b>…之謂…</b> (cái này gọi là — thực chất là động từ 謂 với tân ngữ đảo trước), và <b>非</b> (không phải là). Không chữ nào là 是.</p><p>Câu của Mạnh Tử còn là ví dụ đẹp về <b>sử động</b>: 富貴不能淫 không phải “giàu sang không thể dâm” mà là “giàu sang không thể <b>làm cho</b> (người ấy) mê đắm”. Câu này rất nổi tiếng trong văn hoá Việt Nam như định nghĩa của người “đại trượng phu”.</p>' },
    { title: 'Cứu sống người: dạng sử động của 活', src: 'Sử ký · Hạng Vũ bản kỷ (trích)', lang: 'zh-TW',
      orig: '項伯殺人，臣活之。',
      reading: 'Hạng Bá sát nhân, thần hoạt chi.',
      vi: 'Hạng Bá giết người, thần đã cứu sống ông ấy (làm cho ông ấy được sống).',
      notes: [['項伯 Hạng Bá', 'chú của Hạng Vũ'], ['殺 sát', 'tha động từ: giết'], ['臣 thần', 'khiêm xưng ngôi 1 khi nói với vua (đây là Trương Lương nói với Lưu Bang)'], ['活 hoạt', 'vốn là tự động từ “sống”; ở đây có tân ngữ 之 → sử động: làm cho sống'], ['之 chi', 'đại từ tân ngữ: ông ấy (Hạng Bá)']],
      guide: ['Nếu dịch 臣活之 là “thần sống ông ấy” thì sao? Vì sao phải thêm “làm cho”?', 'Tìm trong câu một tha động từ dùng bình thường và một tự động từ dùng sử động.'],
      comment: '<p>Đây là lời Trương Lương giải thích với Lưu Bang vì sao Hạng Bá giúp họ trước Hồng Môn yến: xưa kia Hạng Bá giết người, Trương Lương đã che chở cứu mạng. <b>殺人</b> là tha động từ dùng bình thường; <b>活之</b> là tự động từ 活 (sống) đứng trước tân ngữ 之 → nghĩa sai khiến “làm cho sống”, tức cứu sống.</p><p>Mẹo nhận biết: khi thấy một động từ vốn chỉ trạng thái của chính chủ thể (sống, chết, đi, đến, đứng…) mà lại có tân ngữ theo sau, hãy thử nghĩa “làm cho tân ngữ…”.</p>' }
  ],
  concepts: [
    { id: 'dongtu', han: '動詞', term: 'Động từ', def: 'Thực từ chỉ hành động, động tác, hoạt động tâm lý, tồn tại, biến đổi; chức năng chính là làm vị ngữ. Không biến hình theo thì: thời gian biểu thị bằng phó từ (既, 將, 方), ngữ khí từ (矣) hoặc ngữ cảnh.', ex: '來, 去, 學, 愛, 有, 無, 死.', counter: 'Danh từ đứng ở vị trí vị ngữ — có thể đang được dùng như động từ (hoạt dụng).', rel: ['tu-tha', 'hetu', 'nangnguyen'], write: '動' },
    { id: 'tu-tha', han: '自動詞 · 他動詞', term: 'Tự động từ và tha động từ', def: 'Tự động từ (nội động, bất cập vật): không cần tân ngữ (來, 死, 走, 立). Tha động từ (ngoại động, cập vật): mang tân ngữ đứng sau (學, 愛, 殺, 撫).', ex: '豕人立而啼 (tự động); 撫孤松 (tha động).', counter: 'Tự động từ mang tân ngữ (臣活之) — đó là cách dùng sử động.', rel: ['dongtu', 'sudong'], write: '活' },
    { id: 'hetu', han: '繫詞', term: 'Hệ từ', def: 'Động từ chỉ biểu thị quan hệ nối giữa chủ ngữ và vị ngữ (“là, gọi là”): 為, 乃, 曰; phủ định: 非. Thời Tiên Tần 是 chủ yếu là đại từ chỉ thị, chưa là hệ từ.', ex: '天子死曰崩; 當立者乃公子扶蘇; 子非魚.', counter: '是 trong 是可忍也 — đại từ “việc ấy”, không phải “là”.', rel: ['dongtu'], write: '為' },
    { id: 'nangnguyen', han: '能願動詞', term: 'Động từ năng nguyện', def: 'Đứng trước động từ khác, biểu thị khả năng, nguyện vọng, sự cần thiết: 可, 能, 欲, 敢, 得, 足, 當.', ex: '吾欲之南海; 孰敢不正; 不足為外人道也.', counter: 'Động từ chính mang tân ngữ danh từ (欲富貴 — muốn giàu sang: 欲 là động từ chính).', rel: ['dongtu'], write: '能' },
    { id: 'sudong', han: '使動用法', term: 'Cách dùng sử động (của động từ)', def: 'Tự động từ đứng trước tân ngữ mang nghĩa “làm cho tân ngữ …”; dịch bằng “làm cho, khiến cho” hoặc động từ có nghĩa sai khiến.', ex: '臣活之 (cứu sống ông ấy); 生死而肉骨; 富貴不能淫.', counter: 'Tha động từ thường: 殺人 — giết người (không cần “làm cho”).', rel: ['tu-tha'], write: '使' }
  ],
  drills: [
    { t: 'mcq', ch: '既', q: 'Theo bài giảng, 既 thuộc nhóm phó từ thời thể nào?', o: ['Quá khứ', 'Hiện tại', 'Tương lai'], a: 0, why: 'Quá khứ: 已 dĩ, 曾 tằng, 既 kí, 嘗 thường. Hiện tại: 正, 當, 方. Tương lai: 將.' },
    { t: 'mcq', ch: '方', q: 'Phó từ thời thể nào chỉ hiện tại (đang)?', o: ['嘗', '方', '將'], a: 1, why: '方 phương = đang; 嘗 = từng (quá khứ); 將 = sắp (tương lai).' },
    { t: 'mcq', ch: '不敢明言', q: 'Trong cụm 不敢明言, thứ tự đúng theo bài giảng là:', o: ['PT khả năng – PT phủ định – Đgt', 'PT phủ định – PT khả năng – Đgt', 'Đgt – PT phủ định – PT khả năng'], a: 1, why: 'PT phủ/khẳng định đứng xa nhất (不), PT khả năng đứng gần động từ nhất (敢), rồi đến động từ 明言.' },
    { t: 'mcq', ch: '以米作餅', q: 'Trong 以米作餅, 以米 là thành phần gì?', o: ['Tân ngữ của 作', 'Cụm giới tân đứng trước động từ', 'Chủ ngữ'], a: 1, why: 'Cụm Giới Tân: {以 + 米} – 作 (Đgt) – 餅 (Tân ngữ): lấy gạo làm bánh.' },
    { t: 'tr', src: '不敢明言，乃託于行役', rd: 'Bất cảm minh ngôn, nãi thác vu hành dịch', a: 'Không dám nói rõ, bèn gửi mình vào việc quân dịch.', why: 'Phân tích: 不 (PT phủ định) – 敢 (PT khả năng) – 明言 (Đgt); 乃 (liên) – 託 (Đgt) – 于 (giới) – 行役 (tân ngữ).' },
    { t: 'mcq', ch: '死', q: '死 (chết) thuộc loại:', o: ['Tự động từ (không cần tân ngữ)', 'Tha động từ', 'Hệ từ', 'Động từ năng nguyện'], a: 0, why: 'Hành động không tác động lên đối tượng → tự động từ (nội động, bất cập vật).' },
    { t: 'mcq', ch: '撫', q: '撫 trong 撫孤松 thuộc loại:', o: ['Tự động từ', 'Tha động từ (có tân ngữ 孤松)', 'Hệ từ', 'Phó từ'], a: 1, why: '撫 (vuốt) tác động lên đối tượng 孤松 → tha động từ.' },
    { t: 'mcq', ch: '曰', q: '曰 trong 天子死曰崩 có chức năng:', o: ['Nói (dẫn lời trực tiếp)', 'Hệ từ “gọi là”', 'Ngữ khí từ', 'Giới từ'], a: 1, why: 'Ở đây 曰 nối chủ ngữ (thiên tử chết) với tên gọi (băng) → hệ từ “gọi là”.' },
    { t: 'mcq', ch: '是', q: '是 trong 是可忍也 (Luận ngữ 3.1) là:', o: ['Hệ từ “là”', 'Đại từ chỉ thị “việc ấy, điều này”', 'Phó từ “đúng”', 'Liên từ'], a: 1, why: 'Thời Tiên Tần, 是 chủ yếu là đại từ chỉ thị; hệ từ 是 phổ biến từ đời Hán.' },
    { t: 'mcq', ch: '活', q: '活 trong 臣活之 nghĩa là:', o: ['Sống', 'Làm cho sống, cứu sống', 'Hoạt động', 'Linh hoạt'], a: 1, why: 'Tự động từ 活 có tân ngữ 之 → sử động: làm cho (ông ấy) sống.' },
    { t: 'mcq', ch: '欲', q: '欲 trong 吾欲之南海 là:', o: ['Danh từ “lòng ham muốn”', 'Động từ năng nguyện “muốn”', 'Giới từ', 'Hệ từ'], a: 1, why: '欲 đứng trước động từ 之 (đi) → động từ năng nguyện.' },
    { t: 'mcq', ch: '淫', q: '淫 trong 富貴不能淫 nên hiểu là:', o: ['Dâm dục', 'Làm cho (người ấy) mê đắm, buông thả', 'Mưa dầm', 'Quá mức'], a: 1, why: 'Dạng sử động: giàu sang không thể làm cho người ấy mê đắm.' },
    { t: 'mcq', q: 'Văn ngôn biểu thị thời gian của hành động bằng cách nào?', o: ['Chia động từ theo thì', 'Thêm đuôi vào động từ', 'Dùng phó từ (既, 將, 方), ngữ khí từ (矣) hoặc ngữ cảnh', 'Đổi âm đọc của động từ'], a: 2, why: 'Động từ văn ngôn không biến hình, giống tiếng Việt dùng “đã, sẽ, đang”.' },
    { t: 'mcq', ch: '田中有株', q: 'Trật tự của câu tồn tại 田中有株 là:', o: ['Vật tồn tại + 有 + nơi chốn', 'Nơi chốn + 有 + vật tồn tại', '有 + nơi chốn + vật', 'Chủ ngữ + hệ từ + vị ngữ'], a: 1, why: 'Trong ruộng (nơi chốn) có (有) gốc cây (vật tồn tại) — giống tiếng Việt.' },
    { t: 'tr', src: '項伯殺人，臣活之。', rd: 'Hạng Bá sát nhân, thần hoạt chi.', a: 'Hạng Bá giết người, thần đã cứu sống ông ấy.', why: '殺: tha động từ; 臣: khiêm xưng; 活之: sử động — làm cho ông ấy sống.' },
    { t: 'tr', src: '富貴不能淫，貧賤不能移，威武不能屈。', rd: 'Phú quý bất năng dâm, bần tiện bất năng di, uy vũ bất năng khuất.', a: 'Giàu sang không làm cho mê đắm được, nghèo hèn không làm cho đổi lòng được, uy vũ không làm cho khuất phục được.', why: '不能: không thể; 淫, 移, 屈: tự động từ dùng sử động (làm cho…).' }
  ],
  socra: ['Cho mình hai tự động từ và hai tha động từ (ngoài bài), mỗi từ một câu ví dụ.', 'Vì sao đọc 是 thành “là” trong Luận ngữ lại dễ dịch sai? Cho một ví dụ.', 'Làm sao bạn nhận ra một động từ đang được dùng theo cách sử động?'],
  feynman: 'Giải thích cho bạn cùng lớp vì sao câu phán đoán thời Tiên Tần không cần chữ “là”, và các chữ nào đảm nhận chức năng hệ từ.',
  essay: 'Phân tích động từ trong câu của Mạnh Tử “富貴不能淫，貧賤不能移，威武不能屈，此之謂大丈夫”: loại động từ, chức năng, cách dùng sử động; dịch nghĩa sát và dịch thoát.',
  exam: {
    points: ['Động từ: chỉ hành động, động tác; chức năng chính là vị ngữ; không biến hình theo thì', 'Tự động từ (nội động, bất cập vật): 來 去 死 走 立 — không tân ngữ', 'Tha động từ (ngoại động, cập vật): 學 愛 殺 撫 — mang tân ngữ; có thể mang hai tân ngữ', 'Hệ từ: động từ chỉ biểu thị quan hệ nối — 為, 乃, 曰; phủ định 非; 是 thời Tiên Tần là đại từ chỉ thị', 'Động từ năng nguyện: 可, 能, 欲, 敢, 得, 足, 當', 'Động từ xu hướng (來 往 出 入) và tồn tại (有 無): nơi chốn + 有 + vật', 'Sử động: tự động từ + tân ngữ = làm cho… (臣活之, 富貴不能淫)'],
    qs: ['Tiếng Việt cũng không chia thì. Điều đó giúp gì cho người Việt khi học động từ văn ngôn?', 'Có động từ nào vừa có thể là tự động vừa là tha động không? Thử tìm ví dụ.']
  },
  readings: ['Giáo trình của lớp: phần Thực từ — Động từ', 'Mạnh Tử · Đằng Văn Công hạ — đoạn “đại trượng phu” (đọc trọn)', 'Sử ký · Hạng Vũ bản kỷ — đoạn Hồng Môn yến (đọc bản dịch, đối chiếu vài câu nguyên văn)']
};

const HV_HINHDUNG = {
  id: 'hv-hinhdung', kind: 'lang', short: 'Hình dung từ', title: 'Hình dung từ', sub: 'Làm định ngữ, vị ngữ, trạng ngữ; mức độ; hình dung từ trùng điệp; hình dung từ dùng như danh từ và động từ', who: 'Phần III · Ngữ pháp từ loại: thực từ',
  goals: ['Định nghĩa hình dung từ và phân biệt hình dung từ chỉ tính chất, trạng thái', 'Nhận diện ba chức năng: định ngữ (đứng trước danh từ), vị ngữ (không cần hệ từ), trạng ngữ (đứng trước động từ)', 'Biết cách biểu thị mức độ và so sánh (甚, 至, 最, 太, 於)', 'Nhận ra hình dung từ dùng như danh từ (故, 新) và như động từ — sử động (苦其心志), ý động (小魯)'],
  q: 'Tiếng Việt nói “núi cao” — không cần chữ “thì” hay “là”. Hán văn cũng nói 山高. Vậy giữa hình dung từ Hán văn và tính từ tiếng Việt, đâu là chỗ giống để dựa vào, và đâu là chỗ khác phải cảnh giác?',
  context: '<p>Hình dung từ (tính từ) là loại thực từ thứ ba. Tin vui: nó <b>gần với tiếng Việt</b> hơn danh từ và động từ — hình dung từ làm vị ngữ trực tiếp, không cần hệ từ. Tin cần chú ý: khi làm <b>định ngữ</b>, nó đứng <b>trước</b> danh từ (ngược tiếng Việt), và nó rất hay được <b>dùng như động từ</b> với nghĩa “làm cho…” hoặc “coi là…”.</p>',
  lecture: [
    { h: '📋 Theo bài giảng trên lớp', html: `<p><b>Hình dung từ 形容詞</b> (theo slide của cô):</p>
<ul><li><b>Ý nghĩa</b>: biểu thị tính chất, dáng vẻ, trạng thái.</li><li><b>Chức năng</b>: chủ yếu làm vị ngữ, định ngữ.</li></ul>
<table class="ac-tbl"><tr><th>Chức năng</th><th>Ví dụ (Luận ngữ)</th><th>Âm Hán Việt — dịch</th></tr>
<tr><td>Làm <b>định ngữ</b> hoặc tân ngữ</td><td>子曰：士志於道，而恥<b>惡</b>衣<b>惡</b>食者，未足與議也。</td><td><i>Tử viết: sĩ chí ư đạo, nhi sỉ ác y ác thực giả, vị túc dữ nghị dã</i> — Kẻ sĩ lập chí theo đạo mà còn hổ thẹn vì áo xấu cơm thô thì chưa đáng để cùng bàn luận. (惡 đọc <b>ác</b> = xấu, làm định ngữ cho 衣, 食)</td></tr>
<tr><td>Làm <b>vị ngữ</b></td><td>子曰：里仁為<b>美</b>，擇不處仁，焉得知？</td><td><i>Tử viết: lý nhân vi mỹ, trạch bất xử nhân, yên đắc trí?</i> — Xóm có nhân là xóm tốt. Chọn chỗ ở mà không ở nơi có nhân thì sao gọi được là người trí? (知 đọc <b>trí</b> = 智)</td></tr>
<tr><td>Làm <b>trạng ngữ</b></td><td>子曰：父母在，不<b>遠</b>遊，遊必有方。</td><td><i>Tử viết: phụ mẫu tại, bất viễn du, du tất hữu phương</i> — Cha mẹ còn sống thì (con) không đi chơi xa; nếu đi thì phải nói rõ đi đâu. (遠 làm trạng ngữ cho 遊)</td></tr></table>` },
    { h: 'Hình dung từ là gì', html: `<p><b>Hình dung từ</b> 形容詞 là thực từ nhằm <b>hình dung, định vị, chỉ ra tính chất</b> của sự vật, hiện tượng. Có thể chia:</p>
<ul><li><b>Chỉ tính chất</b>: 大 đại (lớn), 小 tiểu (nhỏ), 高 cao, 長 trường (dài), 美 mỹ (đẹp), 善 thiện (tốt), 惡 ác (xấu), 新 tân (mới), 故 cố (cũ), 遠 viễn (xa).</li>
<li><b>Chỉ trạng thái</b>: thường là từ láy hoặc có hậu tố 然 / 如 / 爾: 悠悠 (dằng dặc), 蕭蕭 (hiu hắt), 截然 (rõ ràng), 怡然 (vui vẻ), 坦蕩蕩 (thản nhiên rộng rãi).</li></ul>
<p>Tiếng Việt vay rất nhiều hình dung từ Hán Việt: vĩ đại, tân tiến, mỹ lệ, thiện lương, cao quý… Gặp chúng trong văn cổ, phần lớn có thể hiểu theo nghĩa gốc của từng chữ.</p>` },
    { h: 'Hình dung từ làm định ngữ', html: `<p>Khi bổ nghĩa cho danh từ, hình dung từ đứng <b>trước</b> danh từ (nhớ quy tắc bài 10: chữ cuối là trung tâm):</p>
<ul><li>大國 — nước lớn; 孤松 — cây thông lẻ loi; 遠方 — phương xa; 新月 — trăng non.</li>
<li>Có thể chèn 之: 高山之巔 — đỉnh của núi cao.</li>
<li>Nhiều hình dung từ chồng lên nhau, vẫn đứng trước: 枯藤老樹昏鴉 — dây leo khô, cây già, quạ chiều (Mã Trí Viễn).</li></ul>
<p>Tiếng Việt giữ trật tự này trong từ Hán Việt (đại học, tân binh, cổ thụ) nhưng đảo trong câu tự do. Khi dịch: <b>danh từ trước, hình dung từ sau</b>.</p>` },
    { h: 'Hình dung từ làm vị ngữ — không cần hệ từ', html: `<p>Đây là chỗ hình dung từ văn ngôn <b>giống tiếng Việt</b>: nó làm vị ngữ trực tiếp, không cần chữ “là”:</p>
<ul><li>山<b>高</b>，水<b>長</b> — núi cao, sông dài.</li>
<li>城非不<b>高</b>也，池非不<b>深</b>也 — thành không phải là không cao, hào không phải là không sâu (Mạnh Tử).</li>
<li>賢哉回也 — hiền thay Hồi! (hình dung từ 賢 làm vị ngữ, đảo lên trước để cảm thán).</li></ul>
<p>Hình dung từ làm vị ngữ có thể nhận phó từ đứng trước (不高, 甚美) và ngữ khí từ đứng sau (高也, 美矣, 賢哉). Đây là cách dễ nhất để nhận ra nó.</p>` },
    { h: 'Hình dung từ làm trạng ngữ; mức độ và so sánh', html: `<p><b>Trạng ngữ</b>: hình dung từ đứng trước động từ để chỉ cách thức: <b>疾</b>走 — chạy <b>nhanh</b>; <b>善</b>戰 — đánh <b>giỏi</b>; <b>深</b>思 — nghĩ <b>sâu</b>; 不復出 — không ra <b>nữa</b> (復 phó từ). Tiếng Việt thường đặt bổ ngữ cách thức sau động từ, nên khi dịch lại phải đảo: 疾走 → “chạy nhanh”.</p>
<p><b>Mức độ</b> được biểu thị bằng phó từ đứng trước hình dung từ: 甚 thậm (rất), 至 chí (cực kỳ), 最 tối (nhất), 太 thái (quá), 極 cực, 頗 phả (khá), 益 ích / 愈 dũ (càng). Ví dụ: 甚美 (rất đẹp), 至善 (cực tốt — “chí thiện”).</p>
<p><b>So sánh hơn</b> thường dùng giới từ <b>於</b> sau hình dung từ: 苛政猛<b>於</b>虎也 — chính sự hà khắc dữ hơn hổ (Lễ ký); 青取之於藍，而青<b>於</b>藍 — màu xanh lấy từ cây chàm mà xanh hơn chàm (Tuân Tử). Cấu trúc: <b>A + hình dung từ + 於 + B</b> = A … hơn B. Chi tiết ở bài 28 (câu so sánh).</p>` },
    { h: 'Hình dung từ trùng điệp và hậu tố', html: `<p>Văn miêu tả, nhất là thơ, rất chuộng hình dung từ <b>trùng điệp</b> (lặp chữ — điệp tự, bài 7) để gợi hình, gợi cảm: 青青河畔草 — cỏ bờ sông xanh xanh (Cổ thi); 蕭蕭 (hiu hắt); 悠悠 (dằng dặc); 坦蕩蕩 (thản nhiên), 長戚戚 (lo lắng âu sầu — Luận ngữ 7.37: 君子坦蕩蕩，小人長戚戚).</p>
<p>Hậu tố <b>然</b> (nhiên), <b>如</b> (như), <b>爾</b> (nhĩ), <b>焉</b> (yên) gắn sau một chữ để tạo hình dung từ chỉ trạng thái: 截然 (rõ ràng), 怡然 (vui vẻ), 突如 (đột ngột), 莞爾 (mỉm cười). Trong tiếng Việt: “tự nhiên”, “đột nhiên”, “hiển nhiên”, “an nhiên” đều mang hậu tố 然.</p>` },
    { h: 'Hình dung từ dùng như danh từ và động từ', html: `<p>Như danh từ, hình dung từ cũng thường <b>đổi vai</b> theo vị trí (hoạt dụng — bài 15). Ba trường hợp hay gặp:</p>
<ol><li><b>Dùng như danh từ</b> (ở vị trí chủ ngữ, tân ngữ): 溫<b>故</b>而知<b>新</b> — ôn <b>cái cũ</b>, biết <b>cái mới</b>; 擇其<b>善</b>者而從之 — chọn <b>điều tốt</b> mà theo. Dịch thêm “cái, điều, người”.</li>
<li><b>Sử động</b> — “làm cho (tân ngữ) có tính chất ấy”: 必先<b>苦</b>其心志，<b>勞</b>其筋骨 — ắt trước hết <b>làm cho</b> tâm chí người ấy <b>khổ</b>, <b>làm cho</b> gân cốt <b>nhọc</b> (Mạnh Tử); 春風又<b>綠</b>江南岸 — gió xuân lại <b>làm xanh</b> bờ Giang Nam (Vương An Thạch).</li>
<li><b>Ý động</b> — “coi (tân ngữ) là có tính chất ấy”: 孔子登東山而<b>小</b>魯 — Khổng Tử lên núi Đông thì <b>thấy</b> nước Lỗ <b>nhỏ</b> (coi Lỗ là nhỏ) (Mạnh Tử).</li></ol>
<p><b>Phân biệt sử động và ý động</b>: sử động thay đổi <i>thực tế</i> của tân ngữ (làm cho gân cốt nhọc thật); ý động thay đổi <i>cách nhìn</i> của chủ ngữ về tân ngữ (nước Lỗ không nhỏ đi, chỉ là Khổng Tử thấy nó nhỏ). Dấu hiệu chung: <b>hình dung từ đứng ngay trước một tân ngữ</b>.</p>` }
  ],
  texts: [
    { title: 'Thành không phải không cao', src: 'Mạnh Tử · Công Tôn Sửu hạ (trích)', lang: 'zh-TW',
      orig: '城非不高也，池非不深也，兵革非不堅利也，米粟非不多也；委而去之，是地利不如人和也。',
      reading: 'Thành phi bất cao dã, trì phi bất thâm dã, binh cách phi bất kiên lợi dã, mễ túc phi bất đa dã; uỷ nhi khứ chi, thị địa lợi bất như nhân hoà dã.',
      vi: 'Thành không phải là không cao, hào không phải là không sâu, binh khí áo giáp không phải là không bền sắc, lương thực không phải là không nhiều; vậy mà (người giữ thành) bỏ thành mà chạy — ấy là vì địa lợi không bằng nhân hoà vậy.',
      notes: [['池 trì', 'hào nước quanh thành (nghĩa cổ)'], ['兵革 binh cách', 'binh khí và áo giáp'], ['堅利 kiên lợi', 'hai hình dung từ: bền, sắc'], ['非不 phi bất', 'không phải là không (phủ định kép)'], ['委 uỷ', 'bỏ'], ['去 khứ', 'rời bỏ (nghĩa cổ)'], ['是 thị', 'đại từ chỉ thị: ấy là, điều đó'], ['不如 bất như', 'không bằng']],
      guide: ['Tìm các hình dung từ làm vị ngữ. Chúng có cần hệ từ không?', 'Chữ 是 ở đây là “là” hay “điều đó”? Nhớ lại bài Động từ.'],
      comment: '<p>Bốn vế song song đều có cấu trúc <b>danh từ + 非不 + hình dung từ + 也</b>: hình dung từ (高, 深, 堅利, 多) làm vị ngữ trực tiếp, được phủ định kép “không phải là không”. Lối lặp này tạo nên nhịp hùng biện đặc trưng của Mạnh Tử.</p><p>Chữ <b>去</b> mang nghĩa cổ “rời bỏ” (bài 8), và <b>是</b> là đại từ “điều đó” (bài 11). Câu kết “địa lợi bất như nhân hoà” đã thành thành ngữ trong tiếng Việt.</p>' },
    { title: 'Trời sắp giao trách nhiệm lớn', src: 'Mạnh Tử · Cáo Tử hạ (trích)', lang: 'zh-TW',
      orig: '故天將降大任於是人也，必先苦其心志，勞其筋骨，餓其體膚，空乏其身，行拂亂其所為，所以動心忍性，曾益其所不能。',
      reading: 'Cố thiên tương giáng đại nhậm ư thị nhân dã, tất tiên khổ kỳ tâm chí, lao kỳ cân cốt, ngạ kỳ thể phu, không phạp kỳ thân, hành phất loạn kỳ sở vi, sở dĩ động tâm nhẫn tính, tăng ích kỳ sở bất năng.',
      vi: 'Cho nên khi trời sắp giao trách nhiệm lớn cho người nào, ắt trước hết làm cho tâm chí người ấy khổ sở, làm cho gân cốt nhọc nhằn, làm cho thân thể đói khát, làm cho bản thân thiếu thốn, làm cho việc làm trái ngược rối loạn — để lay động lòng người ấy, rèn cho tính tình bền bỉ, thêm cho những điều người ấy chưa làm được.',
      notes: [['將 tương', 'phó từ: sắp'], ['大任 đại nhậm', 'hình dung từ 大 làm định ngữ: trách nhiệm lớn'], ['是人 thị nhân', '是 đại từ chỉ thị làm định ngữ: người ấy'], ['苦 khổ', 'hình dung từ dùng sử động: làm cho khổ'], ['勞 lao', 'làm cho nhọc'], ['餓 ngạ', 'làm cho đói'], ['空乏 không phạp', 'làm cho thiếu thốn'], ['所以 sở dĩ', 'để mà (cái dùng để)'], ['曾 tăng', '= 增: thêm'], ['所不能 sở bất năng', 'kết cấu 所: điều chưa làm được']],
      guide: ['Tìm bốn hình dung từ dùng theo cách sử động. Tân ngữ của mỗi từ là gì?', '大任 và 是人: chữ nào là định ngữ, chữ nào là trung tâm?'],
      comment: '<p>Đây là một trong những đoạn văn nổi tiếng nhất của Mạnh Tử, và là ví dụ chuẩn mực cho <b>cách dùng sử động của hình dung từ</b>: 苦其心志, 勞其筋骨, 餓其體膚, 空乏其身 — bốn hình dung từ (khổ, nhọc, đói, thiếu thốn) đứng trước tân ngữ có 其, đều mang nghĩa “làm cho … ”.</p><p>Đoạn văn cũng gom nhiều điểm của các bài trước: định ngữ đứng trước (大任), đại từ chỉ thị 是 (是人 — người ấy), phó từ 將 (sắp), kết cấu 所 (所為, 所不能). Nếu dịch được trọn đoạn này, bạn đã nắm khá vững phần thực từ.</p>' },
    { title: 'Lên núi Thái thì thấy thiên hạ nhỏ', src: 'Mạnh Tử · Tận tâm thượng (trích)', lang: 'zh-TW',
      orig: '孔子登東山而小魯，登太山而小天下。',
      reading: 'Khổng Tử đăng Đông Sơn nhi tiểu Lỗ, đăng Thái Sơn nhi tiểu thiên hạ.',
      vi: 'Khổng Tử lên núi Đông Sơn thì thấy nước Lỗ nhỏ, lên núi Thái Sơn thì thấy thiên hạ nhỏ.',
      notes: [['登 đăng', 'lên (tha động từ)'], ['東山 Đông Sơn', 'núi ở nước Lỗ'], ['而 nhi', 'liên từ: thì, mà'], ['小 tiểu', 'hình dung từ dùng ý động: coi là nhỏ, thấy nhỏ'], ['太山 Thái Sơn', '= 泰山, núi Thái Sơn']],
      guide: ['小 trong 小魯 là sử động hay ý động? Nước Lỗ có thật sự nhỏ đi không?', 'Thử dịch 小魯 theo nghĩa sử động. Câu có hợp lý không?'],
      comment: '<p>Câu này là ví dụ kinh điển của <b>ý động</b>: 小 (nhỏ) đứng trước tân ngữ 魯, nhưng nước Lỗ không bị làm cho nhỏ đi — chỉ là đứng trên cao, Khổng Tử <b>thấy</b> nó nhỏ. So với 苦其心志 (sử động — làm cho khổ thật), bạn sẽ thấy rõ sự khác biệt.</p><p>Mạnh Tử dùng hình ảnh này để nói: người đã thấy biển thì khó nói chuyện về nước sông; người đã học ở cửa thánh nhân thì khó nói chuyện bằng lời tầm thường. Tầm nhìn cao thì thế giới “nhỏ” lại.</p>' }
  ],
  concepts: [
    { id: 'hinhdung', han: '形容詞', term: 'Hình dung từ', def: 'Thực từ hình dung, chỉ ra tính chất, trạng thái của sự vật, hiện tượng. Làm định ngữ (đứng trước danh từ), vị ngữ (không cần hệ từ), trạng ngữ (đứng trước động từ).', ex: '大國 (định ngữ); 山高 (vị ngữ); 疾走 (trạng ngữ).', counter: 'Hình dung từ đứng trước tân ngữ (小魯, 苦其心志) — đang được dùng như động từ.', rel: ['hd-vingu', 'mucdo', 'hd-dong'], write: '形' },
    { id: 'hd-vingu', han: '形容詞作謂語', term: 'Hình dung từ làm vị ngữ', def: 'Hình dung từ làm vị ngữ trực tiếp, không cần hệ từ (giống tiếng Việt); có thể nhận phó từ trước (不, 甚) và ngữ khí từ sau (也, 矣, 哉).', ex: '城非不高也; 賢哉回也.', counter: 'Câu phán đoán danh từ cần cấu trúc 者…也 hoặc hệ từ.', rel: ['hinhdung'], write: '高' },
    { id: 'mucdo', han: '甚 · 至 · 最 · 於', term: 'Mức độ và so sánh', def: 'Mức độ: phó từ 甚, 至, 最, 太, 極, 頗, 愈 đứng trước hình dung từ. So sánh hơn: A + hình dung từ + 於 + B.', ex: '至善 (chí thiện); 苛政猛於虎 (chính sự hà khắc dữ hơn hổ).', counter: '於 chỉ nơi chốn (於南海 — ở Nam Hải) — giới từ nơi chốn, không phải so sánh.', rel: ['hinhdung'], write: '甚' },
    { id: 'trungdiep', han: '疊字 · 然', term: 'Hình dung từ trùng điệp và hậu tố 然', def: 'Lặp chữ (青青, 蕭蕭, 坦蕩蕩) hoặc thêm hậu tố 然, 如, 爾 để tạo hình dung từ trạng thái, rất phổ biến trong văn miêu tả.', ex: '君子坦蕩蕩，小人長戚戚; 截然, 怡然.', counter: 'Từ ghép đẳng lập hai chữ khác nhau như 堅利 (bền + sắc).', rel: ['hinhdung'], write: '然' },
    { id: 'hd-dong', han: '使動 · 意動', term: 'Hình dung từ dùng sử động và ý động', def: 'Đứng trước tân ngữ: sử động = làm cho tân ngữ có tính chất ấy (thay đổi thực tế); ý động = coi tân ngữ là có tính chất ấy (thay đổi cách nhìn).', ex: 'Sử động: 苦其心志, 春風又綠江南岸. Ý động: 小魯, 小天下.', counter: 'Hình dung từ dùng như danh từ (溫故而知新) — làm tân ngữ, không mang tân ngữ.', rel: ['hinhdung'], write: '小' }
  ],
  drills: [
    { t: 'mcq', ch: '孤松', q: 'Trong 孤松, hình dung từ 孤 làm thành phần gì và dịch thế nào?', o: ['Vị ngữ: thông thì lẻ loi', 'Định ngữ đứng trước: cây thông lẻ loi', 'Trạng ngữ: một cách cô độc', 'Chủ ngữ'], a: 1, why: 'Hình dung từ đứng trước danh từ → định ngữ; tiếng Việt đảo: thông lẻ loi.' },
    { t: 'mcq', ch: '城非不高也', q: 'Trong 城非不高也, 高 làm thành phần gì?', o: ['Định ngữ', 'Vị ngữ (không cần hệ từ)', 'Trạng ngữ', 'Tân ngữ'], a: 1, why: 'Hình dung từ làm vị ngữ trực tiếp, được phủ định bằng 非不 và kết thúc bằng 也.' },
    { t: 'mcq', ch: '苦其心志', q: '苦 trong 必先苦其心志 nghĩa là:', o: ['Đắng', 'Làm cho (tâm chí) khổ — sử động', 'Coi là khổ — ý động', 'Một cách khổ sở'], a: 1, why: 'Hình dung từ đứng trước tân ngữ, làm thay đổi thực tế của tân ngữ → sử động.' },
    { t: 'mcq', ch: '小魯', q: '小 trong 登東山而小魯 nghĩa là:', o: ['Làm cho nước Lỗ nhỏ đi', 'Coi nước Lỗ là nhỏ, thấy nước Lỗ nhỏ', 'Nước Lỗ nhỏ bé', 'Một cách khiêm tốn'], a: 1, why: 'Nước Lỗ không thật sự nhỏ đi — chỉ là cách nhìn của Khổng Tử → ý động.' },
    { t: 'mcq', ch: '故', q: 'Trong 溫故而知新, 故 và 新 đóng vai trò:', o: ['Hình dung từ làm định ngữ', 'Hình dung từ dùng như danh từ (cái cũ, cái mới), làm tân ngữ', 'Liên từ', 'Phó từ'], a: 1, why: 'Đứng sau động từ 溫 và 知 ở vị trí tân ngữ → dùng như danh từ.' },
    { t: 'mcq', ch: '猛於虎', q: '苛政猛於虎也 nghĩa là:', o: ['Chính sự hà khắc ở chỗ hổ', 'Chính sự hà khắc dữ hơn hổ', 'Chính sự hà khắc như hổ', 'Hổ dữ vì chính sự hà khắc'], a: 1, why: 'A + hình dung từ + 於 + B = A … hơn B.' },
    { t: 'mcq', ch: '疾走', q: '疾 trong 疾走 (chạy nhanh) làm thành phần gì?', o: ['Chủ ngữ', 'Trạng ngữ chỉ cách thức', 'Tân ngữ', 'Định ngữ'], a: 1, why: 'Hình dung từ đứng trước động từ 走 → trạng ngữ. Tiếng Việt đặt sau: chạy nhanh.' },
    { t: 'mcq', ch: '綠', q: '綠 trong 春風又綠江南岸 nghĩa là:', o: ['Màu xanh', 'Làm cho (bờ Giang Nam) xanh — sử động', 'Coi là xanh — ý động', 'Một cách xanh tươi'], a: 1, why: 'Gió xuân thật sự làm cây cỏ bờ sông xanh lại → sử động. Câu thơ nổi tiếng của Vương An Thạch.' },
    { t: 'mcq', q: 'Dấu hiệu chung để nhận ra hình dung từ đang được dùng như động từ (sử động / ý động) là:', o: ['Đứng sau danh từ', 'Đứng ngay trước một tân ngữ', 'Đứng cuối câu với 也', 'Có hậu tố 然'], a: 1, why: 'Hình dung từ vốn không mang tân ngữ; khi có tân ngữ theo sau, nó đang làm động từ.' },
    { t: 'tr', src: '孔子登東山而小魯，登太山而小天下。', rd: 'Khổng Tử đăng Đông Sơn nhi tiểu Lỗ, đăng Thái Sơn nhi tiểu thiên hạ.', a: 'Khổng Tử lên núi Đông Sơn thì thấy nước Lỗ nhỏ, lên núi Thái Sơn thì thấy thiên hạ nhỏ.', why: '小: ý động — coi là nhỏ; 而: thì.' },
    { t: 'tr', src: '必先苦其心志，勞其筋骨', rd: 'Tất tiên khổ kỳ tâm chí, lao kỳ cân cốt', a: 'Ắt trước hết làm cho tâm chí người ấy khổ sở, làm cho gân cốt người ấy nhọc nhằn.', why: '苦, 勞: sử động — làm cho khổ, làm cho nhọc; 其: của người ấy.' }
  ],
  socra: ['Cho mình ba hình dung từ Hán Việt trong tiếng Việt, và thử dùng mỗi từ theo ba chức năng định ngữ, vị ngữ, trạng ngữ trong một câu Hán văn ngắn.', 'Bạn phân biệt sử động và ý động bằng cách nào? Thử với 美其服 (làm đẹp áo / cho áo là đẹp) — cần thêm ngữ cảnh gì?', 'Vì sao hình dung từ làm vị ngữ lại dễ với người Việt, còn làm định ngữ thì dễ sai?'],
  feynman: 'Giải thích cho bạn cùng lớp sự khác nhau giữa 苦其心志 và 小魯 — hai câu đều có hình dung từ đứng trước tân ngữ.',
  essay: 'Dịch trọn đoạn “天將降大任於是人也…” (Mạnh Tử), sau đó phân tích từng hình dung từ (chức năng, cách dùng sử động/ý động) và các thực từ khác đã học ở bài 10 – 11.',
  exam: {
    points: ['Hình dung từ: hình dung, định vị, chỉ ra tính chất của sự vật, hiện tượng; tính chất (大 高 美 善) và trạng thái (悠悠, 截然)', 'Định ngữ: đứng trước danh từ (大國, 孤松) → dịch đảo', 'Vị ngữ: trực tiếp, không cần hệ từ (山高; 城非不高也; 賢哉回也)', 'Trạng ngữ: đứng trước động từ (疾走, 善戰)', 'Mức độ: 甚, 至, 最, 太, 極, 愈; so sánh hơn: A + HDT + 於 + B (苛政猛於虎)', 'Trùng điệp và hậu tố 然 / 如 / 爾 (坦蕩蕩, 怡然)', 'Dùng như danh từ (溫故而知新); sử động (苦其心志, 綠江南岸); ý động (小魯, 小天下)'],
    qs: ['Có câu nào một hình dung từ đứng trước tân ngữ mà có thể hiểu cả sử động lẫn ý động không? Khi ấy dựa vào đâu để quyết định?', 'Vì sao thơ hay dùng hình dung từ theo cách sử động (như 綠)? Nó tạo hiệu quả nghệ thuật gì?']
  },
  readings: ['Giáo trình của lớp: phần Thực từ — Hình dung từ', 'Mạnh Tử · Cáo Tử hạ — đoạn “sinh ư ưu hoạn, tử ư an lạc” (đọc trọn)', 'Tìm đọc giai thoại Vương An Thạch sửa chữ 綠 trong câu “春風又綠江南岸”']
};

const HV_KHAIQUAT = {
  id: 'hv-khaiquat', kind: 'lang', short: 'Chữ Hán', title: 'Chữ Hán: khái quát', sub: 'Loại chữ ghi ý – âm, nguồn gốc, các thể chữ từ giáp cốt đến khải thư, phồn thể và giản thể, chữ Hán ở Việt Nam', who: 'Phần I · Chữ Hán',
  goals: ['Giải thích chữ Hán là loại chữ ghi ý – âm, mỗi chữ thống nhất hình – âm – nghĩa', 'Kể được các thể chữ theo trình tự lịch sử và ý nghĩa của “lệ biến”', 'Phân biệt phồn thể và giản thể; biết vì sao học Hán Nôm dùng phồn thể và bẫy “một giản – nhiều phồn”', 'Nắm các mốc của chữ Hán ở Việt Nam'],
  q: 'Chữ cái Latinh chỉ có vài chục ký hiệu ghi âm. Chữ Hán có hàng vạn chữ. Vì sao một nền văn minh lại chọn một hệ chữ “khó” như vậy — và nó đã sống sót hơn ba nghìn năm thế nào?',
  context: '<p>Bài mở đầu khoá: trước khi học cấu tạo chữ (lục thư), từ và ngữ pháp, ta cần hiểu <b>chữ Hán là loại chữ gì</b>, nó đã thay hình đổi dạng ra sao qua ba nghìn năm, và nó đã gắn với lịch sử Việt Nam như thế nào. Phần này cũng giải thích những khái niệm bạn sẽ gặp mãi về sau: giáp cốt, triện, lệ, khải, phồn thể, giản thể.</p>',
  lecture: [
    { h: 'Chữ Hán là loại chữ gì', html: `<p>Các hệ chữ trên thế giới có thể chia đại thể thành <b>chữ ghi âm</b> (chữ cái Latinh, chữ Quốc ngữ — mỗi ký hiệu ghi một âm) và <b>chữ ghi ý</b> (mỗi ký hiệu ghi một đơn vị có nghĩa). Chữ Hán thường được gọi là <b>chữ ghi ý – âm</b> (hay chữ ghi từ / ghi ngữ tố): mỗi chữ ghi <b>một âm tiết có nghĩa</b>, vừa có yếu tố biểu ý (bộ phận chỉ nghĩa), vừa có yếu tố biểu âm (bộ phận gợi âm — sẽ thấy rõ ở chữ hình thanh, bài 3).</p>
<p>Mỗi chữ Hán thống nhất ba mặt: <b>hình</b> (cách viết), <b>âm</b> (một âm tiết), <b>nghĩa</b>. Vì thế một chữ Hán có thể được đọc rất khác nhau ở Bắc Kinh, Quảng Đông, Nhật Bản, Hàn Quốc, Việt Nam mà <b>vẫn hiểu cùng một nghĩa</b> — 人 là “người” với tất cả, dù đọc là rén, jan, hito/jin, in hay nhân. Đây là lý do chữ Hán trở thành văn tự chung của cả vùng Đông Á suốt nhiều thế kỷ, và là lý do một người Việt xưa có thể “bút đàm” (nói chuyện bằng bút) với sứ thần Trung Quốc, Triều Tiên.</p>
<p><b>Số lượng</b>: <i>Thuyết văn giải tự</i> (năm 100) có 9.353 chữ; <i>Khang Hy tự điển</i> (1716) có khoảng 47.000 chữ. Nhưng số chữ thường dùng ít hơn nhiều: khoảng 3.500 chữ chiếm tuyệt đại đa số văn bản. Đọc được phần lớn văn bản cổ thông thường cần khoảng 2.000 – 3.000 chữ. Học chữ Hán vì thế không phải học hết hàng vạn chữ, mà học <b>cách chữ được cấu tạo</b> (lục thư, bộ thủ) để đoán và nhớ chữ mới.</p>` },
    { h: 'Nguồn gốc: từ truyền thuyết đến khảo cổ', html: `<p><b>Truyền thuyết</b> kể rằng <b>Thương Hiệt</b>, sử quan của Hoàng Đế, có bốn mắt, nhìn dấu chân chim thú mà sáng tạo ra chữ. Sách <i>Hoài Nam Tử</i> kể khi Thương Hiệt làm ra chữ thì “trời mưa thóc, quỷ khóc đêm” — chữ viết là một biến cố vũ trụ. Kinh Dịch thì nói thời thượng cổ người ta <b>thắt nút dây</b> (kết thằng) để ghi nhớ, về sau thánh nhân thay bằng <b>thư khế</b> (khắc chữ).</p>
<p>Thực tế, chữ Hán không do một người tạo ra mà hình thành dần qua nhiều thế hệ. Bằng chứng sớm nhất có hệ thống là <b>giáp cốt văn</b> 甲骨文 — chữ khắc trên mai rùa, xương thú dùng để bói của nhà Thương (khoảng thế kỷ XIV – XI TCN), tìm thấy ở Ân Khư (An Dương, Hà Nam). Câu chuyện phát hiện rất ly kỳ: năm 1899, Vương Ý Vinh, một quan chức kiêm nhà nghiên cứu đồ cổ, nhận ra những vết khắc trên các mảnh “long cốt” bán làm thuốc ở hiệu thuốc bắc là chữ cổ.</p>
<p>Giáp cốt văn đã là một hệ chữ <b>hoàn chỉnh</b> (đã có đủ các phép tạo chữ của lục thư), với khoảng bốn nghìn chữ khác nhau, trong đó giới nghiên cứu đọc được khoảng một phần ba. Điều đó cho thấy chữ Hán phải có một quá trình phát triển dài trước đó mà ta chưa tìm được dấu vết đầy đủ. Các ký hiệu khắc trên đồ gốm thời đồ đá mới (như văn hoá Ngưỡng Thiều) có phải là tiền thân của chữ hay không vẫn còn tranh luận.</p>` },
    { h: 'Các thể chữ qua ba nghìn năm', html: `<table class="ac-tbl"><tr><th>Thể chữ</th><th>Thời kỳ</th><th>Đặc điểm</th></tr>
<tr><td><b>Giáp cốt văn</b> 甲骨文</td><td>Thương</td><td>Khắc bằng dao trên mai rùa, xương; nét mảnh, thẳng, gãy góc; hình chữ chưa cố định.</td></tr>
<tr><td><b>Kim văn</b> 金文 (chung đỉnh văn)</td><td>Thương – Chu</td><td>Đúc trên đồ đồng (chuông, đỉnh); nét đầy, tròn. Đỉnh Mao Công (Tây Chu) có gần 500 chữ.</td></tr>
<tr><td><b>Đại triện</b> 大篆</td><td>Cuối Chu, các nước Chiến Quốc</td><td>Mỗi nước một kiểu chữ khác nhau.</td></tr>
<tr><td><b>Tiểu triện</b> 小篆</td><td>Tần (221 TCN)</td><td>Tần Thuỷ Hoàng thống nhất văn tự (“thư đồng văn”), Lý Tư chuẩn hoá; nét đều, tròn, cân đối. Nay còn dùng trên con dấu (“chữ triện”).</td></tr>
<tr><td><b>Lệ thư</b> 隸書</td><td>Tần – Hán</td><td>Nét thẳng, có đầu tằm đuôi én; viết nhanh hơn triện. Đánh dấu bước ngoặt lớn nhất.</td></tr>
<tr><td><b>Khải thư</b> 楷書 (chân thư)</td><td>Cuối Hán – Nguỵ Tấn, chín muồi đời Đường</td><td>Chữ chân phương, mẫu mực; là thể chữ in và viết chuẩn đến ngày nay.</td></tr>
<tr><td><b>Hành thư</b> 行書</td><td>từ Đông Hán</td><td>Bán thảo, viết nhanh mà vẫn dễ đọc (Vương Hy Chi, <i>Lan Đình tự</i>).</td></tr>
<tr><td><b>Thảo thư</b> 草書</td><td>từ Hán</td><td>Viết rất nhanh, nét liền, khó đọc; đỉnh cao là “cuồng thảo” của Trương Húc, Hoài Tố đời Đường.</td></tr></table>
<p><b>Lệ biến</b> (隸變 — sự biến đổi sang lệ thư) là ranh giới quan trọng nhất: trước lệ thư là <b>cổ văn tự</b> (giáp cốt, kim văn, triện — còn giữ nhiều nét tượng hình), sau lệ thư là <b>kim văn tự</b> (lệ, khải — chữ đã thành những nét thẳng, tính tượng hình mờ đi). Vì thế, muốn hiểu cấu tạo gốc của một chữ (lục thư), phải nhìn về chữ <b>trước lệ biến</b>. Ví dụ: chân ngựa trong 馬 và đuôi cá trong 魚 sau lệ biến đều thành bốn chấm 灬 — trông như bộ hoả, nhưng chẳng liên quan đến lửa.</p>` },
    { h: 'Phồn thể và giản thể', html: `<p>Năm 1956, nước Cộng hoà Nhân dân Trung Hoa ban hành <i>Phương án giản hoá chữ Hán</i>, rồi <i>Tổng biểu chữ giản hoá</i> (1964, điều chỉnh năm 1986). Chữ được giản hoá gọi là <b>giản thể</b> (简体); chữ truyền thống gọi là <b>phồn thể</b> (繁體). Đài Loan, Hồng Kông, Ma Cao vẫn dùng phồn thể; Nhật Bản có kiểu giản hoá riêng (shinjitai); Singapore, Malaysia dùng giản thể.</p>
<p>Một số cách giản hoá: dùng hình chữ thảo (書 → 书), giản hoá bộ phận (言 → 讠: 說 → 说), lấy một phần đại diện (聲 → 声), và <b>dùng một chữ đồng âm thay cho nhiều chữ</b> (後 → 后, 髮 và 發 → 发, 乾 và 幹 → 干).</p>
<p><b>Vì sao môn Hán Nôm học phồn thể?</b> Vì toàn bộ văn bản cổ — của Trung Quốc lẫn Việt Nam — đều viết bằng chữ phồn thể (chữ chính thể). Hơn nữa, cách giản hoá đồng âm tạo ra <b>bẫy “một giản – nhiều phồn”</b>: chữ 后 giản thể có thể là 后 (hoàng hậu) hoặc 後 (sau); 发 có thể là 發 (phát) hoặc 髮 (tóc); 干 có thể là 干 (can — cái khiên), 乾 (càn / can — khô) hoặc 幹 (cán — làm). Đọc văn cổ qua bản giản thể rất dễ hiểu sai. Khi tra cứu trên mạng hay dùng phần mềm, hãy chuyển về phồn thể.</p>` },
    { h: 'Chữ Hán ở Việt Nam', html: `<p>Chữ Hán vào Việt Nam theo con đường lịch sử của thời Bắc thuộc, từ khoảng thế kỷ II TCN. Thái thú Sĩ Nhiếp (cuối thế kỷ II – đầu thế kỷ III) được người xưa tôn là “Nam Giao học tổ” — ông tổ của việc học chữ ở nước Nam. Sau khi giành độc lập (thế kỷ X), các triều đại Việt Nam vẫn dùng chữ Hán làm <b>văn tự chính thức</b>:</p>
<ul><li>1070: Lý Thánh Tông lập Văn Miếu; 1075: khoa thi đầu tiên (Minh kinh bác học); 1076: Quốc Tử Giám.</li>
<li>Văn bản hành chính, luật pháp, sử sách (Đại Việt sử ký toàn thư), văn chương bác học (Nam quốc sơn hà, Hịch tướng sĩ, Bình Ngô đại cáo) đều viết bằng chữ Hán.</li>
<li>Song song, người Việt sáng tạo <b>chữ Nôm</b> (dựa trên chữ Hán) để ghi tiếng Việt, dùng cho văn chương dân tộc (Truyện Kiều).</li>
<li>1919: khoa thi Hội cuối cùng ở Huế; đầu thế kỷ XX, chữ Quốc ngữ dần thay thế chữ Hán, chữ Nôm.</li></ul>
<p>Kết quả là một kho di sản Hán Nôm khổng lồ: sách, văn bia, gia phả, sắc phong, hoành phi câu đối ở đình chùa. Viện Nghiên cứu Hán Nôm (thành lập năm 1979) lưu giữ hàng chục nghìn văn bản. Học Hán văn cổ chính là học để đọc được hơn một nghìn năm lịch sử thành văn của chính người Việt — và để hiểu vì sao tiếng Việt có nhiều từ Hán Việt đến vậy (bài 5).</p>` }
  ],
  texts: [
    { title: 'Từ thắt nút dây đến khắc chữ', src: 'Kinh Dịch · Hệ từ hạ', lang: 'zh-TW',
      orig: '上古結繩而治，後世聖人易之以書契。',
      reading: 'Thượng cổ kết thằng nhi trị, hậu thế thánh nhân dịch chi dĩ thư khế.',
      vi: 'Thời thượng cổ thắt nút dây mà trị (việc), đời sau thánh nhân thay nó bằng việc khắc chữ.',
      notes: [['結繩 kết thằng', 'thắt nút dây (để ghi nhớ sự việc)'], ['治 trị', 'cai trị, sắp đặt công việc'], ['易 dịch', 'thay đổi (đọc “dịch”; đọc “dị” là “dễ”)'], ['之 chi', 'đại từ: việc thắt nút dây'], ['以 dĩ', 'giới từ: bằng'], ['書契 thư khế', 'khắc chữ (契 = khắc), tức chữ viết']],
      guide: ['Chữ 易 có hai âm (dịch / dị). Ở đây đọc âm nào, vì sao?', 'Theo đoạn văn, chữ viết ra đời để đáp ứng nhu cầu gì?'],
      comment: '<p>Đây là một trong những ghi chép cổ nhất về nguồn gốc chữ viết, nhìn chữ viết như một <b>công cụ cai trị, ghi nhớ</b>. Về ngữ pháp, câu có cấu trúc 易之以書契 = “thay nó bằng thư khế” — 以 là giới từ chỉ công cụ (bài 17). Chữ 易 đọc là <b>dịch</b> (thay đổi), cùng chữ với tên sách Kinh Dịch (Kinh về sự biến đổi); khi đọc là <b>dị</b> thì nghĩa là “dễ” — một ví dụ chữ nhiều âm (bài 5).</p>' },
    { title: 'Trời mưa thóc, quỷ khóc đêm', src: 'Hoài Nam Tử · Bản kinh huấn', lang: 'zh-TW',
      orig: '昔者倉頡作書，而天雨粟，鬼夜哭。',
      reading: 'Tích giả Thương Hiệt tác thư, nhi thiên vũ túc, quỷ dạ khốc.',
      vi: 'Ngày xưa Thương Hiệt làm ra chữ, thì trời mưa thóc, quỷ khóc ban đêm.',
      notes: [['昔者 tích giả', 'ngày xưa (者 là hậu tố chỉ thời gian)'], ['作書 tác thư', 'làm ra chữ'], ['雨 vũ', 'danh từ “mưa” dùng như động từ: mưa xuống (khi là động từ, có sách ghi âm “vụ”)'], ['粟 túc', 'thóc'], ['夜 dạ', 'danh từ làm trạng ngữ: ban đêm'], ['哭 khốc', 'khóc']],
      guide: ['Tìm một danh từ dùng như động từ và một danh từ làm trạng ngữ trong câu (nhớ bài 10).', 'Vì sao người xưa tưởng tượng sự ra đời của chữ viết lại kéo theo những dị tượng như vậy?'],
      comment: '<p>Các nhà chú giải đời Hán giải thích: có chữ thì người ta bỏ nghề nông mà theo nghề viết lách, trời sợ dân đói nên mưa thóc xuống; quỷ sợ bị chữ viết (bùa chú) trấn áp nên khóc. Dù hiểu thế nào, câu chuyện cho thấy người xưa coi chữ viết là một <b>sức mạnh</b>, thay đổi cả quan hệ giữa con người với trời đất và thần linh.</p><p>Về ngữ pháp: <b>雨</b> (mưa) là danh từ dùng như động từ (trời <i>mưa</i> thóc), <b>夜</b> là danh từ làm trạng ngữ (khóc <i>ban đêm</i>). Ngay câu chuyện về nguồn gốc chữ đã chứa ngữ pháp bạn học ở Phần III.</p>' },
    { title: 'Thống nhất văn tự', src: 'Sử ký · Tần Thuỷ Hoàng bản kỷ (trích)', lang: 'zh-TW',
      orig: '一法度衡石丈尺，車同軌，書同文字。',
      reading: 'Nhất pháp độ hành thạch trượng xích, xa đồng quỹ, thư đồng văn tự.',
      vi: '(Tần Thuỷ Hoàng) thống nhất pháp độ, cân đo và thước tấc; xe cùng một cỡ trục, chữ viết cùng một kiểu chữ.',
      notes: [['一 nhất', 'số từ dùng như động từ: thống nhất'], ['法度 pháp độ', 'luật lệ, chế độ'], ['衡石 hành thạch', 'cân và đơn vị cân (thạch)'], ['丈尺 trượng xích', 'đơn vị đo chiều dài'], ['軌 quỹ', 'khoảng cách giữa hai bánh xe'], ['書同文字 thư đồng văn tự', 'chữ viết dùng chung một kiểu chữ']],
      guide: ['Chữ 一 (một) được dùng như loại từ nào ở đầu câu?', 'Vì sao thống nhất chữ viết lại quan trọng ngang với thống nhất đo lường và cỡ xe?'],
      comment: '<p>Sau khi diệt sáu nước năm 221 TCN, Tần Thuỷ Hoàng thống nhất mọi thứ: luật, cân đo, cỡ xe, và <b>chữ viết</b> — lấy tiểu triện của nước Tần làm chuẩn, bỏ các kiểu chữ riêng của các nước. Cụm “書同文，車同軌” trở thành biểu tượng của sự thống nhất. Về lâu dài, việc có một hệ chữ chung giúp một vùng đất rộng lớn với rất nhiều phương ngữ vẫn đọc được văn bản của nhau.</p><p>Chữ <b>一</b> đứng đầu câu là số từ dùng như động từ (“làm cho thành một” — thống nhất), một dạng hoạt dụng (bài 15).</p>' }
  ],
  concepts: [
    { id: 'hantu', han: '漢字', term: 'Chữ Hán: chữ ghi ý – âm', def: 'Mỗi chữ ghi một âm tiết có nghĩa, thống nhất hình – âm – nghĩa; có yếu tố biểu ý và biểu âm. Đọc khác nhau theo vùng nhưng nghĩa chung, nên từng là văn tự chung của Đông Á.', ex: '人: rén (Bắc Kinh), nhân (Hán Việt), hito / jin (Nhật) — đều là “người”.', counter: 'Chữ Quốc ngữ — chữ ghi âm, mỗi ký hiệu ghi một âm vị.', rel: ['the-chu', 'phon-gian'], write: '漢字' },
    { id: 'giapcot', han: '甲骨文', term: 'Giáp cốt văn', def: 'Chữ khắc trên mai rùa, xương thú để bói của nhà Thương; phát hiện năm 1899 (Vương Ý Vinh) ở Ân Khư; đã là hệ chữ hoàn chỉnh, khoảng bốn nghìn chữ.', ex: 'Các câu hỏi bói về chiến tranh, mùa màng, bệnh tật của vua Thương.', counter: 'Kim văn — chữ đúc trên đồ đồng, nét đầy và tròn hơn.', rel: ['the-chu'], write: '甲骨' },
    { id: 'the-chu', han: '篆 · 隸 · 楷', term: 'Các thể chữ và lệ biến', def: 'Giáp cốt → kim văn → đại triện → tiểu triện (Tần) → lệ thư → khải thư; hành thư, thảo thư. Lệ biến là ranh giới giữa cổ văn tự (còn tượng hình) và kim văn tự (nét thẳng).', ex: 'Sau lệ biến, chân ngựa (馬) và đuôi cá (魚) đều thành 灬.', counter: 'Kiểu chữ in (font) như Tống thể, Hắc thể — là kiểu trình bày của khải thư, không phải thể chữ khác.', rel: ['giapcot', 'hantu'], write: '隸' },
    { id: 'phon-gian', han: '繁體 · 簡體', term: 'Phồn thể và giản thể', def: 'Giản thể: chữ giản hoá ở CHND Trung Hoa từ 1956; phồn thể: chữ truyền thống. Văn bản cổ dùng phồn thể. Bẫy: một chữ giản thể có thể ứng với nhiều chữ phồn thể.', ex: '后 = 后 (hậu) / 後 (sau); 发 = 發 (phát) / 髮 (tóc); 干 = 干 / 乾 / 幹.', counter: 'Biến thể chữ cổ (dị thể tự) như 峰 / 峯 — cùng một chữ, khác cách viết, không do giản hoá.', rel: ['hantu'], write: '繁' },
    { id: 'hanvn', han: '漢字在越南', term: 'Chữ Hán ở Việt Nam', def: 'Vào Việt Nam từ thời Bắc thuộc; là văn tự chính thức đến đầu thế kỷ XX: Văn Miếu 1070, khoa thi đầu 1075, Quốc Tử Giám 1076, khoa thi cuối 1919. Song song có chữ Nôm.', ex: 'Nam quốc sơn hà, Hịch tướng sĩ, Bình Ngô đại cáo, Đại Việt sử ký toàn thư.', counter: 'Chữ Nôm — chữ dựa trên chữ Hán để ghi tiếng Việt, không phải chữ Hán.', rel: ['hantu'], write: '越' }
  ],
  drills: [
    { t: 'mcq', q: 'Chữ Hán được xếp vào loại chữ nào?', o: ['Chữ ghi âm thuần tuý', 'Chữ ghi ý – âm (mỗi chữ ghi một âm tiết có nghĩa)', 'Chữ tượng hình thuần tuý', 'Chữ ghi âm tiết không có nghĩa'], a: 1, why: 'Mỗi chữ thống nhất hình – âm – nghĩa, có yếu tố biểu ý và biểu âm (rõ nhất ở chữ hình thanh).' },
    { t: 'mcq', q: 'Giáp cốt văn được phát hiện năm nào, trên vật liệu gì?', o: ['1899, mai rùa và xương thú', '221 TCN, thẻ tre', '1716, giấy', '1956, đồ đồng'], a: 0, why: 'Vương Ý Vinh nhận ra chữ trên các mảnh “long cốt” năm 1899; chữ của nhà Thương khắc để bói.' },
    { t: 'mcq', q: 'Ai thống nhất văn tự, lấy tiểu triện làm chuẩn?', o: ['Chu Công', 'Tần Thuỷ Hoàng (với Lý Tư)', 'Hán Vũ Đế', 'Khổng Tử'], a: 1, why: '“書同文” — năm 221 TCN sau khi diệt sáu nước.' },
    { t: 'mcq', q: '“Lệ biến” là ranh giới giữa:', o: ['Phồn thể và giản thể', 'Cổ văn tự (còn tượng hình) và kim văn tự (nét thẳng)', 'Chữ Hán và chữ Nôm', 'Hành thư và thảo thư'], a: 1, why: 'Từ triện sang lệ, chữ mất dần tính tượng hình; vì thế tìm nguồn gốc chữ phải nhìn chữ trước lệ biến.' },
    { t: 'mcq', q: 'Thể chữ chuẩn để in và viết hiện nay là:', o: ['Tiểu triện', 'Lệ thư', 'Khải thư', 'Thảo thư'], a: 2, why: 'Khải thư (chân thư) chín muồi đời Đường, là chữ chân phương mẫu mực đến nay.' },
    { t: 'mcq', ch: '灬', q: 'Bốn chấm 灬 trong chữ 馬 (ngựa) là gì?', o: ['Bộ hoả (lửa)', 'Bốn chân ngựa, biến đổi sau lệ biến', 'Dấu chỉ số nhiều', 'Bộ thuỷ'], a: 1, why: 'Trong chữ cổ, đó là chân ngựa; sau lệ biến thành 灬, trông giống bộ hoả. Tương tự đuôi cá trong 魚.' },
    { t: 'mcq', ch: '后', q: 'Trong một bản giản thể, gặp chữ 后. Bản phồn thể có thể là:', o: ['Chỉ có 后 (hoàng hậu)', '后 (hoàng hậu) hoặc 後 (sau)', 'Chỉ có 後', '候 (chờ)'], a: 1, why: 'Giản hoá đồng âm gộp hai chữ: đây là bẫy “một giản – nhiều phồn”.' },
    { t: 'mcq', q: 'Khoa thi đầu tiên ở Việt Nam và khoa thi cuối cùng diễn ra năm nào?', o: ['1070 và 1945', '1075 và 1919', '1010 và 1884', '1076 và 1858'], a: 1, why: '1075: khoa Minh kinh bác học thời Lý Nhân Tông; 1919: khoa thi Hội cuối cùng ở Huế.' },
    { t: 'mcq', ch: '易', q: 'Chữ 易 trong 易之以書契 đọc là gì?', o: ['dị — dễ', 'dịch — thay đổi', 'dịch — Kinh Dịch (tên sách)', 'dị — khác'], a: 1, why: 'Đây là động từ “thay đổi”: thay (việc thắt nút) bằng chữ viết.' },
    { t: 'tr', src: '上古結繩而治，後世聖人易之以書契。', rd: 'Thượng cổ kết thằng nhi trị, hậu thế thánh nhân dịch chi dĩ thư khế.', a: 'Thời thượng cổ thắt nút dây mà trị việc, đời sau thánh nhân thay nó bằng chữ khắc.', why: '結繩: thắt nút dây; 易: thay; 之: nó (việc thắt nút); 以: bằng; 書契: chữ khắc.' },
    { t: 'tr', src: '車同軌，書同文字。', rd: 'Xa đồng quỹ, thư đồng văn tự.', a: 'Xe cùng một cỡ trục, chữ viết cùng một kiểu chữ.', why: '同: cùng (hình dung từ làm vị ngữ); 軌: cỡ trục xe; 書: chữ viết; 文字: kiểu chữ.' }
  ],
  socra: ['Vì sao chữ Hán có thể được đọc khác nhau ở mỗi nước mà vẫn hiểu chung một nghĩa? Chữ Quốc ngữ có làm được vậy không?', 'Lệ biến ảnh hưởng thế nào đến việc tìm hiểu nguồn gốc một chữ?', 'Bạn thử kể một trường hợp đọc bản giản thể có thể gây hiểu sai nghĩa văn cổ.'],
  feynman: 'Kể lại cho một người bạn hành trình của chữ Hán từ giáp cốt văn đến khải thư trong 6–8 câu, và giải thích vì sao học Hán Nôm phải dùng phồn thể.',
  essay: 'Tìm một văn bản Hán Nôm ở nơi bạn sống hoặc từng đến (hoành phi, câu đối, văn bia ở đình, chùa, Văn Miếu). Chụp ảnh, chép lại các chữ bạn nhận ra, và ghi những chữ chưa biết để tra ở bài 4.',
  exam: {
    points: ['Chữ Hán: chữ ghi ý – âm, mỗi chữ thống nhất hình – âm – nghĩa; từng là văn tự chung Đông Á', 'Số lượng: Thuyết văn 9.353 chữ; Khang Hy ~47.000; thường dùng ~3.500', 'Nguồn gốc: truyền thuyết Thương Hiệt, kết thằng → thư khế; giáp cốt văn (Thương, phát hiện 1899)', 'Thể chữ: giáp cốt → kim văn → đại triện → tiểu triện (Tần, thư đồng văn) → lệ → khải; hành, thảo', 'Lệ biến: ranh giới cổ văn tự / kim văn tự; 灬 trong 馬, 魚 không phải lửa', 'Phồn thể / giản thể (1956); bẫy một giản nhiều phồn (后/後, 发/發/髮, 干/乾/幹)', 'Chữ Hán ở VN: Bắc thuộc, Sĩ Nhiếp; Văn Miếu 1070, khoa thi 1075, Quốc Tử Giám 1076, khoa cuối 1919'],
    qs: ['Nếu chữ Hán là “khó”, vì sao nó tồn tại lâu hơn hầu hết mọi hệ chữ khác trên thế giới?', 'Việc thay chữ Hán bằng chữ Quốc ngữ đem lại gì và làm mất gì?']
  },
  readings: ['Giáo trình của lớp: phần Khái quát về chữ Hán', 'Xem ảnh giáp cốt văn và đỉnh Mao Công (tìm trên các trang bảo tàng) để thấy hình chữ cổ', 'Tìm hiểu về Văn Miếu – Quốc Tử Giám và 82 bia tiến sĩ']
};

const HV_LUCTHU1 = {
  id: 'hv-lucthu1', kind: 'lang', short: 'Lục thư I', title: 'Văn và tự · Lục thư (I): tượng hình, chỉ sự, hội ý', sub: 'Sáu phép cấu tạo chữ theo Hứa Thận; ba phép đầu tạo nên những chữ gốc — và cuộc tranh luận quanh chữ 武', who: 'Phần I · Chữ Hán',
  goals: ['Trình bày nguồn gốc khái niệm lục thư (Chu lễ, Ban Cố, Hứa Thận) và thuyết “tứ thể nhị dụng”', 'Định nghĩa và nhận diện chữ tượng hình, chỉ sự, hội ý, kèm ví dụ', 'Liên hệ văn / tự với lục thư', 'Phân biệt chiết tự khoa học với chiết tự dân gian'],
  q: 'Chữ 休 vẽ một người tựa vào gốc cây — “nghỉ ngơi”. Chữ 明 ghép mặt trời và mặt trăng — “sáng”. Nếu chữ Hán đều “đọc” được như tranh thế này thì học dễ biết bao. Vậy vì sao chỉ một phần nhỏ chữ Hán là như vậy?',
  context: '<p>Lục thư (六書 — sáu phép làm chữ) là khung lý thuyết truyền thống để giải thích cấu tạo chữ Hán, và là phần gần như chắc chắn có trong mọi đề thi Hán Nôm. Bài này học ba phép đầu — <b>tượng hình, chỉ sự, hội ý</b> — những phép tạo ra các chữ “gốc”. Bài sau học ba phép còn lại — <b>hình thanh, chuyển chú, giả tá</b> — những phép giúp chữ Hán sinh sôi thành hàng vạn chữ.</p>',
  lecture: [
    { h: 'Lục thư: tên gọi, nguồn gốc và cách hiểu', html: `<p>Tên “lục thư” xuất hiện sớm nhất trong <i>Chu lễ</i>: quan Bảo thị dạy con em quý tộc “lục nghệ”, trong đó có “lục thư” — nhưng không nói sáu phép ấy là gì. Đến đời Hán, ba học giả đưa ra danh mục cụ thể, với tên gọi và thứ tự hơi khác nhau:</p>
<ul><li><b>Ban Cố</b> (Hán thư · Nghệ văn chí): tượng hình, tượng sự, tượng ý, tượng thanh, chuyển chú, giả tá.</li>
<li><b>Trịnh Chúng</b>: tượng hình, hội ý, chuyển chú, xứ sự, giả tá, hài thanh.</li>
<li><b>Hứa Thận</b> (Thuyết văn giải tự tự, năm 100): chỉ sự, tượng hình, hình thanh, hội ý, chuyển chú, giả tá — kèm <b>định nghĩa và ví dụ</b> cho từng phép.</li></ul>
<p>Ngày nay người ta thường dùng <b>tên gọi của Hứa Thận theo thứ tự của Ban Cố</b>: tượng hình, chỉ sự, hội ý, hình thanh, chuyển chú, giả tá.</p>
<p>Đến đời Thanh, Đái Chấn đưa ra thuyết <b>“tứ thể nhị dụng”</b> (bốn thể, hai dụng): tượng hình, chỉ sự, hội ý, hình thanh là bốn cách <b>tạo chữ</b>; chuyển chú và giả tá là hai cách <b>dùng chữ</b> (không tạo ra chữ mới, mà dùng chữ có sẵn theo cách khác). Cách hiểu này được nhiều giáo trình hiện nay chấp nhận.</p>
<p><b>Liên hệ với văn / tự</b> (bài 6): chữ tượng hình và chỉ sự phần lớn là <b>văn</b> (chữ đơn thể, một khối); chữ hội ý và hình thanh là <b>tự</b> (chữ hợp thể, ghép từ các văn).</p>` },
    { h: 'Tượng hình 象形: vẽ hình sự vật', html: `<p>Hứa Thận: “Tượng hình là vẽ thành hình vật, theo đường nét của vật mà uốn lượn; 日, 月 là như vậy.” Tức là <b>mô phỏng hình dáng</b> sự vật cụ thể.</p>
<table class="ac-tbl"><tr><th>Chữ</th><th>Hình gốc (theo chữ cổ)</th></tr>
<tr><td>日 nhật</td><td>vòng tròn có chấm ở giữa — mặt trời</td></tr>
<tr><td>月 nguyệt</td><td>vầng trăng khuyết</td></tr>
<tr><td>山 sơn</td><td>ba đỉnh núi</td></tr>
<tr><td>水 thuỷ</td><td>dòng nước chảy, hai bên là gợn sóng</td></tr>
<tr><td>木 mộc</td><td>cái cây có cành và rễ</td></tr>
<tr><td>人 nhân</td><td>người đứng nghiêng, thấy tay và chân</td></tr>
<tr><td>目 mục</td><td>con mắt (vốn nằm ngang, sau dựng đứng)</td></tr>
<tr><td>馬 mã</td><td>con ngựa có bờm, bốn chân (灬) và đuôi</td></tr>
<tr><td>魚 ngư</td><td>con cá có đầu, vảy, đuôi (灬)</td></tr>
<tr><td>門 môn</td><td>cánh cổng hai cánh</td></tr>
<tr><td>雨 vũ</td><td>mây và những hạt mưa rơi</td></tr></table>
<p><b>Giới hạn</b>: chỉ vẽ được những <b>vật cụ thể, nhìn thấy được</b>. Những khái niệm trừu tượng (trên, dưới, yêu, ghét, tốt, xấu) không vẽ được. Vì vậy chữ tượng hình chỉ chiếm một phần rất nhỏ — theo thống kê thường được dẫn, khoảng 364 trong 9.353 chữ của Thuyết văn. Nhưng chúng là <b>vật liệu gốc</b> để ghép nên các chữ khác.</p>` },
    { h: 'Chỉ sự 指事: dùng ký hiệu chỉ ra ý', html: `<p>Hứa Thận: “Chỉ sự là nhìn thì nhận ra, xét thì thấy được ý; 上, 下 là như vậy.” Tức là dùng <b>ký hiệu</b> (vạch, chấm) để biểu thị một ý trừu tượng. Có hai kiểu:</p>
<ol><li><b>Ký hiệu thuần tuý</b>: 一, 二, 三 (số vạch); 上 thượng (một vạch ngắn ở <i>trên</i> một vạch dài), 下 hạ (vạch ngắn ở <i>dưới</i>).</li>
<li><b>Thêm ký hiệu vào chữ tượng hình</b> để chỉ vào một bộ phận:
<ul><li>本 bản: 木 + vạch ở <b>gốc</b> → gốc cây.</li><li>末 mạt: 木 + vạch ở <b>ngọn</b> → ngọn cây.</li><li>刃 nhận: 刀 (dao) + một chấm ở <b>lưỡi</b> → lưỡi dao.</li><li>朱 chu: 木 + vạch ở <b>thân</b> → lõi cây màu đỏ → màu đỏ.</li><li>甘 cam: 口 (miệng) + vạch bên trong → miệng ngậm vật ngon → ngọt.</li><li>亦 diệc: 大 (người dang tay) + hai chấm ở <b>nách</b> → nách (sau bị mượn làm phó từ “cũng”, nên phải tạo chữ 腋 cho nghĩa “nách”).</li></ul></li></ol>
<p>Chữ chỉ sự rất ít (khoảng 125 chữ trong Thuyết văn). Điểm khác với tượng hình: tượng hình vẽ <b>vật</b>, chỉ sự chỉ ra <b>một điểm, một vị trí, một quan hệ</b>.</p>` },
    { h: 'Hội ý 會意: ghép nghĩa để ra nghĩa mới', html: `<p>Hứa Thận: “Hội ý là ghép các loại lại, hợp nghĩa của chúng, để thấy được ý chỉ; 武, 信 là như vậy.” Tức là <b>ghép hai hay nhiều chữ có sẵn</b>, nghĩa của chữ mới do nghĩa các thành phần gợi ra.</p>
<p><b>Ghép các chữ giống nhau</b>:</p>
<ul><li>林 lâm (2 cây → rừng), 森 sâm (3 cây → rừng rậm, um tùm).</li><li>從 tòng — chữ gốc 从: hai người, người sau theo người trước → theo.</li><li>眾 chúng — gốc là ba người → đông người.</li></ul>
<p><b>Ghép các chữ khác nhau</b>:</p>
<ul><li>明 minh = 日 + 月 → sáng.</li><li>休 hưu = 人 + 木 → người tựa gốc cây → nghỉ.</li><li>好 hảo = 女 + 子 → người mẹ bế con → tốt, đẹp.</li><li>信 tín = 人 + 言 → lời của người (phải giữ) → tin.</li><li>男 nam = 田 + 力 → sức lực ở ruộng → đàn ông.</li><li>安 an = 宀 (mái nhà) + 女 → người phụ nữ ở trong nhà → yên.</li><li>鳴 minh = 口 + 鳥 → chim kêu.</li><li>杲 cảo (mặt trời trên ngọn cây → sáng rõ) đối với 杳 yểu (mặt trời dưới gốc cây → tối mịt).</li><li>解 giải = 角 + 刀 + 牛 → mổ trâu (nhớ bài 8).</li></ul>
<p>Hội ý giải quyết được vấn đề của tượng hình: biểu thị được hành động và khái niệm trừu tượng. Nhưng nó vẫn có giới hạn: không phải ý nào cũng ghép được bằng hình ảnh, và người đọc dễ hiểu theo nhiều cách. Hội ý chiếm khoảng 1.167 chữ trong Thuyết văn (theo thống kê thường dẫn).</p>` },
    { h: 'Chữ 武: “ngừng giáo là võ”?', html: `<p>Hứa Thận chọn 武 làm ví dụ cho hội ý, dựa vào một câu trong <i>Tả truyện</i>: Sở Trang vương nói <span class="han">夫文，止戈為武</span> — “Xét về chữ, ngừng (止) cây giáo (戈) là võ (武).” Ý nghĩa đẹp: võ thật sự là để chấm dứt chiến tranh. Cách giải thích này được truyền tụng hai nghìn năm.</p>
<p>Nhưng nghiên cứu giáp cốt văn và kim văn cho thấy: chữ 止 trong chữ cổ là hình <b>bàn chân</b> (nghĩa gốc của 止 là “chân”, về sau mới có nghĩa “dừng”). Vậy 武 = bàn chân + cây giáo → <b>vác giáo mà đi</b>, tức là hành quân, đánh trận — một nghĩa hoàn toàn ngược với “ngừng giáo”. Nhiều nhà văn tự học hiện đại nghiêng về cách giải thích này.</p>
<p><b>Bài học phương pháp</b>: (1) Hứa Thận vĩ đại nhưng không phải lúc nào cũng đúng — ông không được thấy giáp cốt văn (phát hiện năm 1899). (2) Phân tích cấu tạo chữ phải dựa vào <b>hình chữ cổ</b>, không chỉ hình chữ khải hiện nay. (3) Một cách giải thích có thể sai về văn tự học mà vẫn có giá trị về tư tưởng: “chỉ qua vi vũ” là một quan niệm đạo đức về chiến tranh, đáng nhớ theo nghĩa đó.</p>` },
    { h: 'Chiết tự khoa học và chiết tự dân gian', html: `<p>Người Việt có truyền thống <b>chiết tự</b> (tách chữ) rất phong phú — trong câu đố, câu đối, thơ, bói toán: “Chữ 好 là gái với trai”, “Chữ 囚 người ở trong vòng — là tù”. Chiết tự là cách tuyệt vời để <b>nhớ chữ</b>.</p>
<p>Nhưng cần phân biệt:</p>
<ul><li><b>Chiết tự khoa học</b> (văn tự học): dựa trên hình chữ cổ và lục thư để tìm cấu tạo thật của chữ.</li>
<li><b>Chiết tự dân gian</b>: dựa trên hình chữ hiện nay để đặt ra câu chuyện dễ nhớ — có thể trùng hoặc không trùng với nguồn gốc thật.</li></ul>
<p>Ví dụ: chữ 忍 nhẫn thường được giải là “con dao (刃) đâm vào tim (心) mà vẫn chịu” — một câu chuyện rất hay để nhớ. Nhưng về văn tự học, 忍 là <b>chữ hình thanh</b>: 心 chỉ nghĩa (thuộc về lòng), 刃 (nhận) chỉ âm (nhận – nhẫn gần âm) — bài 3. Bạn hoàn toàn có thể dùng chiết tự dân gian để nhớ, miễn là khi làm bài phân tích cấu tạo thì dùng lục thư.</p>` }
  ],
  texts: [
    { title: 'Lục thư trong Chu lễ', src: 'Chu lễ · Địa quan · Bảo thị', lang: 'zh-TW',
      orig: '保氏掌諫王惡，而養國子以道，乃教之六藝：一曰五禮，二曰六樂，三曰五射，四曰五馭，五曰六書，六曰九數。',
      reading: 'Bảo thị chưởng gián vương ác, nhi dưỡng quốc tử dĩ đạo, nãi giáo chi lục nghệ: nhất viết ngũ lễ, nhị viết lục nhạc, tam viết ngũ xạ, tứ viết ngũ ngự, ngũ viết lục thư, lục viết cửu số.',
      vi: 'Quan Bảo thị coi việc can ngăn điều sai của vua, và nuôi dạy con em quý tộc bằng đạo; bèn dạy họ sáu nghề: một là năm lễ, hai là sáu nhạc, ba là năm phép bắn, bốn là năm phép đánh xe, năm là sáu phép chữ (lục thư), sáu là chín phép tính.',
      notes: [['保氏 Bảo thị', 'chức quan dạy dỗ con em quý tộc'], ['掌 chưởng', 'nắm, coi giữ'], ['諫 gián', 'can ngăn'], ['國子 quốc tử', 'con em các nhà quý tộc'], ['乃 nãi', 'bèn'], ['六藝 lục nghệ', 'sáu nghề: lễ, nhạc, xạ, ngự, thư, số'], ['曰 viết', 'hệ từ: là'], ['馭 ngự', 'đánh xe']],
      guide: ['Lục thư được xếp vào hệ thống giáo dục nào? Điều đó nói gì về vị trí của chữ viết?', 'Tìm cấu trúc lặp lại “一曰…，二曰…”. 曰 ở đây có chức năng gì (nhớ bài 11)?'],
      comment: '<p>Đây là lần đầu tiên tên “lục thư” xuất hiện — nằm trong <b>lục nghệ</b>, sáu môn học của con em quý tộc nhà Chu (cũng chính là lục nghệ mà Khổng Tử dạy — khoá Triết học Trung Quốc, bài 3). Chu lễ không giải thích lục thư là gì; việc giải thích là công của các học giả đời Hán. Lưu ý: <i>Chu lễ</i> có lẽ được biên soạn muộn (thời Chiến Quốc – Hán), nên đoạn này phản ánh quan niệm về giáo dục nhà Chu hơn là ghi chép trực tiếp.</p><p>Cấu trúc <b>一曰…二曰…</b> — “một là…, hai là…” — dùng <b>曰</b> như hệ từ “là”, rất hay gặp khi liệt kê.</p>' },
    { title: 'Định nghĩa ba phép đầu của Hứa Thận', src: 'Hứa Thận, Thuyết văn giải tự · Tự (trích)', lang: 'zh-TW',
      orig: '周禮八歲入小學，保氏教國子，先以六書。一曰指事。指事者，視而可識，察而見意，上下是也。二曰象形。象形者，畫成其物，隨體詰詘，日月是也。……四曰會意。會意者，比類合誼，以見指撝，武信是也。',
      reading: 'Chu lễ bát tuế nhập tiểu học, Bảo thị giáo quốc tử, tiên dĩ lục thư. Nhất viết chỉ sự. Chỉ sự giả, thị nhi khả thức, sát nhi kiến ý, thượng hạ thị dã. Nhị viết tượng hình. Tượng hình giả, hoạ thành kỳ vật, tuỳ thể cật khuất, nhật nguyệt thị dã. …… Tứ viết hội ý. Hội ý giả, tỉ loại hợp nghị, dĩ kiến chỉ huy, vũ tín thị dã.',
      vi: 'Theo lễ nhà Chu, tám tuổi vào tiểu học, quan Bảo thị dạy con em quý tộc, trước hết dạy lục thư. Một là chỉ sự. Chỉ sự là nhìn thì nhận ra, xét kỹ thì thấy ý; chữ 上, 下 là như vậy. Hai là tượng hình. Tượng hình là vẽ thành hình vật, theo đường nét của vật mà uốn lượn; chữ 日, 月 là như vậy. …… Bốn là hội ý. Hội ý là ghép các loại lại, hợp nghĩa của chúng, để thấy được ý chỉ; chữ 武, 信 là như vậy.',
      notes: [['小學 tiểu học', 'bậc học vỡ lòng (học chữ); về sau “tiểu học” còn là tên ngành văn tự – âm vận – huấn hỗ'], ['識 thức', 'nhận biết'], ['詰詘 cật khuất', 'uốn lượn, quanh co'], ['比類 tỉ loại', 'đặt các loại (chữ) cạnh nhau'], ['誼 nghị', '= 義: nghĩa'], ['指撝 chỉ huy', 'ý chỉ, ý hướng tới (撝 = 揮)'], ['是也 thị dã', '“là như vậy” — 是 là đại từ chỉ thị: (chữ) này']],
      guide: ['Mỗi định nghĩa có cấu trúc “… 者，…，… 是也”. Chia mỗi định nghĩa thành hai phần: định nghĩa và ví dụ.', 'Hứa Thận xếp chỉ sự trước tượng hình. Ban Cố xếp ngược lại. Thứ tự nào hợp lý hơn theo bạn?'],
      comment: '<p>Đây là <b>đoạn văn quan trọng nhất</b> của môn văn tự học chữ Hán: Hứa Thận định nghĩa mỗi phép bằng hai câu bốn chữ, rồi cho hai chữ làm ví dụ. Học thuộc mấy câu này (chỉ sự: “thị nhi khả thức, sát nhi kiến ý”; tượng hình: “hoạ thành kỳ vật, tuỳ thể cật khuất”; hội ý: “tỉ loại hợp nghị, dĩ kiến chỉ huy”) là có nền móng để trả lời mọi câu hỏi về lục thư.</p><p>Về ngữ pháp, cấu trúc <b>…者，…也</b> là câu phán đoán (bài 26); <b>上下是也</b> có 是 là <b>đại từ chỉ thị</b> (“chữ 上 下 là cái này”), đúng như bài 11 đã nói — thời Hán 是 vẫn thường là đại từ.</p>' },
    { title: '“Ngừng giáo là võ”', src: 'Tả truyện · Tuyên công năm thứ 12 (trích)', lang: 'zh-TW',
      orig: '夫文，止戈為武。……夫武，禁暴、戢兵、保大、定功、安民、和眾、豐財者也。',
      reading: 'Phù văn, chỉ qua vi vũ. …… Phù vũ, cấm bạo, tập binh, bảo đại, định công, an dân, hoà chúng, phong tài giả dã.',
      vi: 'Xét về chữ, ngừng giáo là võ. …… Võ là để ngăn bạo tàn, cất binh khí, giữ nước lớn, định công nghiệp, yên dân, hoà hợp mọi người, làm giàu của cải vậy.',
      notes: [['夫 phù', 'trợ từ đầu câu, nêu đề tài: “xét…, phàm…”'], ['文 văn', 'chữ (văn tự)'], ['止 chỉ', 'dừng; nghĩa gốc trong chữ cổ: bàn chân'], ['戈 qua', 'cây giáo (binh khí)'], ['為 vi', 'hệ từ: là'], ['戢 tập', 'cất giấu (binh khí)'], ['者也 giả dã', 'cuối câu phán đoán: “là cái … vậy”']],
      guide: ['Theo Sở Trang vương, mục đích của “võ” là gì? Đó là một định nghĩa văn tự học hay một quan niệm đạo đức?', 'Nếu 止 vốn là “bàn chân”, chữ 武 có nghĩa gốc là gì?'],
      comment: '<p>Sau khi đại thắng quân Tấn, có người khuyên Sở Trang vương đắp gò xác quân địch để khoe võ công. Nhà vua từ chối, nói rằng chữ “võ” là “ngừng giáo”, và liệt kê bảy đức của võ (ngăn bạo, cất binh, giữ nước…). Đây là một trong những đoạn văn đẹp nhất của Tả truyện về đạo đức chiến tranh.</p><p>Về văn tự học, như bài giảng đã nói, nhiều khả năng 止 trong 武 là bàn chân (đi), và 武 vốn chỉ việc vác giáo hành quân. Hãy giữ cả hai trong đầu: một cách đọc về <b>nguồn gốc chữ</b>, một cách đọc về <b>ý nghĩa đạo đức</b> mà người xưa gửi vào chữ.</p>' }
  ],
  concepts: [
    { id: 'lucthu', han: '六書', term: 'Lục thư', def: 'Sáu phép cấu tạo / sử dụng chữ Hán: tượng hình, chỉ sự, hội ý, hình thanh, chuyển chú, giả tá. Tên có trong Chu lễ; Hứa Thận định nghĩa và cho ví dụ. Đái Chấn: “tứ thể nhị dụng” (4 cách tạo chữ, 2 cách dùng chữ).', ex: 'Tượng hình 日; chỉ sự 上; hội ý 明; hình thanh 江; chuyển chú 考 老; giả tá 令 長.', counter: 'Bộ thủ — cách xếp chữ trong từ điển, không phải phép cấu tạo chữ.', rel: ['tuonghinh', 'chisu', 'hoiy'], write: '六書' },
    { id: 'tuonghinh', han: '象形', term: 'Tượng hình', def: '“Hoạ thành kỳ vật, tuỳ thể cật khuất” — vẽ hình sự vật cụ thể. Chỉ biểu thị được vật nhìn thấy; số lượng ít nhưng là vật liệu gốc.', ex: '日, 月, 山, 水, 木, 人, 目, 馬, 魚, 門, 雨.', counter: 'Chỉ sự 上, 下 — dùng ký hiệu chỉ vị trí, không vẽ vật.', rel: ['lucthu', 'chisu'], write: '象' },
    { id: 'chisu', han: '指事', term: 'Chỉ sự', def: '“Thị nhi khả thức, sát nhi kiến ý” — dùng ký hiệu (vạch, chấm) biểu thị ý trừu tượng; thuần ký hiệu hoặc thêm ký hiệu vào chữ tượng hình.', ex: '一, 二, 三, 上, 下; 本, 末, 刃, 朱, 甘, 亦.', counter: 'Hội ý — ghép các chữ có nghĩa, không chỉ thêm ký hiệu.', rel: ['tuonghinh', 'hoiy'], write: '本末' },
    { id: 'hoiy', han: '會意', term: 'Hội ý', def: '“Tỉ loại hợp nghị, dĩ kiến chỉ huy” — ghép hai hay nhiều chữ có sẵn, nghĩa chữ mới do nghĩa các thành phần gợi ra; ghép chữ giống nhau hoặc khác nhau.', ex: '林, 森, 從, 眾; 明, 休, 好, 信, 男, 安, 鳴, 解.', counter: 'Hình thanh 江 — một phần chỉ nghĩa (氵), một phần chỉ âm (工), không phải hai phần nghĩa ghép lại.', rel: ['chisu', 'chiettu'], write: '休' },
    { id: 'chiettu', han: '拆字', term: 'Chiết tự khoa học và dân gian', def: 'Chiết tự khoa học dựa vào hình chữ cổ và lục thư để tìm cấu tạo thật; chiết tự dân gian dựa vào hình chữ hiện nay để tạo câu chuyện dễ nhớ — có thể sai về nguồn gốc.', ex: '忍: dân gian “dao đâm tim”; khoa học: hình thanh (心 nghĩa + 刃 âm). 武: “ngừng giáo” (Tả truyện) hay “vác giáo đi” (giáp cốt).', counter: 'Phân tích dựa trên chữ trước lệ biến — đó là chiết tự khoa học.', rel: ['hoiy'], write: '忍' }
  ],
  drills: [
    { t: 'mcq', ch: '日', q: 'Chữ 日 thuộc phép nào?', o: ['Tượng hình', 'Chỉ sự', 'Hội ý', 'Hình thanh'], a: 0, why: 'Vẽ hình mặt trời — tượng hình (chính là ví dụ Hứa Thận dùng).' },
    { t: 'mcq', ch: '上', q: 'Chữ 上 thuộc phép nào?', o: ['Tượng hình', 'Chỉ sự', 'Hội ý', 'Giả tá'], a: 1, why: 'Vạch ngắn đặt trên vạch dài để chỉ vị trí “trên” — chỉ sự (ví dụ của Hứa Thận).' },
    { t: 'mcq', ch: '本', q: 'Chữ 本 (gốc cây) thuộc phép nào?', o: ['Tượng hình', 'Chỉ sự (木 + vạch chỉ vào gốc)', 'Hội ý', 'Hình thanh'], a: 1, why: 'Thêm một ký hiệu vào chữ tượng hình 木 để chỉ phần gốc → chỉ sự.' },
    { t: 'mcq', ch: '休', q: 'Chữ 休 (nghỉ) thuộc phép nào?', o: ['Tượng hình', 'Chỉ sự', 'Hội ý (人 + 木)', 'Hình thanh'], a: 2, why: 'Người tựa vào gốc cây: ghép nghĩa hai chữ → hội ý.' },
    { t: 'mcq', ch: '森', q: 'Chữ 森 (rừng rậm) thuộc kiểu nào?', o: ['Tượng hình', 'Hội ý ghép các chữ giống nhau', 'Hội ý ghép các chữ khác nhau', 'Chỉ sự'], a: 1, why: 'Ba chữ 木 ghép lại → hội ý (ghép chữ giống nhau).' },
    { t: 'mcq', q: 'Định nghĩa “hoạ thành kỳ vật, tuỳ thể cật khuất” là của phép nào?', o: ['Chỉ sự', 'Tượng hình', 'Hội ý', 'Hình thanh'], a: 1, why: 'Vẽ thành hình vật, theo đường nét của vật mà uốn lượn → tượng hình.' },
    { t: 'mcq', q: 'Thuyết “tứ thể nhị dụng” của Đái Chấn cho rằng hai phép nào là cách DÙNG chữ (không tạo chữ mới)?', o: ['Tượng hình và chỉ sự', 'Hội ý và hình thanh', 'Chuyển chú và giả tá', 'Chỉ sự và giả tá'], a: 2, why: 'Bốn thể (tạo chữ): tượng hình, chỉ sự, hội ý, hình thanh; hai dụng (dùng chữ): chuyển chú, giả tá.' },
    { t: 'mcq', ch: '武', q: 'Vì sao cách giải 武 = “ngừng giáo” (止戈為武) bị nhiều nhà văn tự học hiện đại nghi ngờ?', o: ['Vì chữ 武 là chữ hình thanh', 'Vì trong chữ cổ, 止 là hình bàn chân → 武 vốn là “vác giáo mà đi”', 'Vì 戈 không phải cây giáo', 'Vì Tả truyện là sách giả'], a: 1, why: 'Nghĩa gốc của 止 là bàn chân; nghĩa “dừng” là nghĩa về sau.' },
    { t: 'mcq', ch: '忍', q: 'Về văn tự học, chữ 忍 (nhẫn) được cấu tạo theo phép nào?', o: ['Hội ý: dao đâm vào tim', 'Hình thanh: 心 chỉ nghĩa, 刃 chỉ âm', 'Tượng hình', 'Chỉ sự'], a: 1, why: '“Dao đâm tim” là chiết tự dân gian (dễ nhớ). Theo lục thư, 刃 (nhận) là thanh bàng.' },
    { t: 'tr', src: '象形者，畫成其物，隨體詰詘，日月是也。', rd: 'Tượng hình giả, hoạ thành kỳ vật, tuỳ thể cật khuất, nhật nguyệt thị dã.', a: 'Tượng hình là vẽ thành hình vật, theo đường nét của vật mà uốn lượn; chữ 日, 月 là như vậy.', why: '者…也: câu phán đoán; 其物: vật ấy; 隨體: theo hình thể; 是: đại từ chỉ thị.' },
    { t: 'tr', src: '夫文，止戈為武。', rd: 'Phù văn, chỉ qua vi vũ.', a: 'Xét về chữ, ngừng giáo là võ.', why: '夫: trợ từ đầu câu nêu đề; 文: chữ; 止: dừng; 戈: giáo; 為: là.' }
  ],
  socra: ['Cho mình một chữ bạn biết mà bạn nghĩ là hội ý. Ta cùng kiểm tra xem nó là hội ý hay hình thanh nhé.', 'Tượng hình và chỉ sự khác nhau thế nào? Chữ 刃 thuộc loại nào và vì sao?', 'Vì sao Hứa Thận lại có thể giải sai một số chữ như 武?'],
  feynman: 'Giải thích ba phép tượng hình, chỉ sự, hội ý cho một bạn cùng lớp, mỗi phép một định nghĩa của Hứa Thận và hai ví dụ, rồi kể câu chuyện chữ 武.',
  essay: 'Chọn 10 chữ Hán bạn đã gặp trong khoá (không lặp với bài), phân loại theo tượng hình / chỉ sự / hội ý, mỗi chữ giải thích ngắn cấu tạo. Đánh dấu những chữ bạn không chắc để hỏi gia sư.',
  exam: {
    points: ['Lục thư: tên trong Chu lễ (lục nghệ); danh mục của Ban Cố, Trịnh Chúng, Hứa Thận; nay dùng tên Hứa Thận theo thứ tự Ban Cố', 'Tứ thể nhị dụng (Đái Chấn): tượng hình, chỉ sự, hội ý, hình thanh tạo chữ; chuyển chú, giả tá dùng chữ', 'Văn ≈ tượng hình, chỉ sự (đơn thể); tự ≈ hội ý, hình thanh (hợp thể)', 'Tượng hình: “hoạ thành kỳ vật, tuỳ thể cật khuất” — 日 月 山 水 木 人 馬 魚', 'Chỉ sự: “thị nhi khả thức, sát nhi kiến ý” — 上 下 一 二 三; 本 末 刃 朱 甘 亦', 'Hội ý: “tỉ loại hợp nghị, dĩ kiến chỉ huy” — 武 信; 林 森 從 眾; 明 休 好 男 安 鳴', '武: “chỉ qua vi vũ” (Tả truyện) vs “vác giáo đi” (giáp cốt: 止 = bàn chân)', 'Chiết tự dân gian (忍 dao đâm tim) ≠ chiết tự khoa học (忍 hình thanh)'],
    qs: ['Vì sao tượng hình, chỉ sự, hội ý không đủ để tạo ra hàng vạn chữ Hán?', 'Một cách giải chữ sai về văn tự học (như 止戈為武) có nên dạy nữa không?']
  },
  readings: ['Giáo trình của lớp: phần Cấu tạo chữ Hán — Lục thư', 'Thiều Chửu: phần giải thích chữ thường ghi “chữ tượng hình”, “chữ hội ý” — tra 休, 明, 本, 刃', 'Tìm hình giáp cốt văn của 日, 月, 馬, 魚, 武 trên các trang tra chữ cổ (ví dụ trang “Chinese Etymology”)']
};

const HV_LUCTHU2 = {
  id: 'hv-lucthu2', kind: 'lang', short: 'Lục thư II', title: 'Lục thư (II): hình thanh, chuyển chú, giả tá', sub: 'Hình bàng và thanh bàng, sáu kiểu vị trí, họ chữ cùng thanh bàng; chuyển chú; giả tá, thông giả và chữ cổ – kim', who: 'Phần I · Chữ Hán',
  goals: ['Định nghĩa chữ hình thanh, tách được hình bàng và thanh bàng, nhận ra sáu kiểu vị trí', 'Dùng thanh bàng để đoán âm Hán Việt — và biết giới hạn của mẹo này', 'Trình bày chuyển chú theo Hứa Thận và các cách hiểu', 'Phân biệt giả tá (vốn không có chữ) và thông giả (vốn có chữ); hiểu hiện tượng chữ cổ – kim (其 → 箕)', 'Tự phân tích cấu tạo một chữ Hán bất kỳ theo quy trình'],
  q: 'Chữ 清 (trong), 請 (mời), 情 (tình), 晴 (trời tạnh), 精 (tinh) — năm nghĩa khác hẳn nhau nhưng đều có chung bộ phận 青, và âm Hán Việt đều gần “thanh”. Đây là ngẫu nhiên hay là một hệ thống?',
  context: '<p>Bài trước cho thấy tượng hình, chỉ sự, hội ý không đủ để ghi hết mọi từ của ngôn ngữ. Bài này học ba phép giúp chữ Hán sinh sôi: <b>hình thanh</b> — phép tạo chữ năng sản nhất (hơn 80% chữ Hán), và hai phép <b>dùng chữ</b>: <b>chuyển chú</b>, <b>giả tá</b>. Nắm được hình thanh là có “chìa khoá” để đoán nghĩa và âm của rất nhiều chữ chưa gặp.</p>',
  lecture: [
    { h: 'Hình thanh 形聲: một phần chỉ nghĩa, một phần chỉ âm', html: `<p>Hứa Thận: “Hình thanh là lấy sự việc làm tên (loại), lấy âm gần mà ghép thành; 江, 河 là như vậy.” Chữ hình thanh gồm hai bộ phận:</p>
<ul><li><b>Hình bàng</b> 形旁 (còn gọi nghĩa phù, ý phù): cho biết chữ thuộc <b>loại nghĩa</b> nào.</li><li><b>Thanh bàng</b> 聲旁 (âm phù): cho biết chữ <b>đọc gần</b> với âm nào.</li></ul>
<p>Ví dụ của Hứa Thận: <b>江</b> giang = 氵(nước — chỉ nghĩa: sông) + 工 công (chỉ âm); <b>河</b> hà = 氵 + 可 khả (chỉ âm). Thêm: 銅 đồng = 金 (kim loại) + 同 đồng; 媽 = 女 + 馬; 晴 tình = 日 (trời nắng) + 青 thanh.</p>
<p><b>Vì sao hình thanh chiếm đa số?</b> Vì nó là cách tạo chữ <b>linh hoạt nhất</b>: muốn có chữ cho một từ mới, chỉ cần lấy một chữ đồng âm (hoặc gần âm) làm thanh bàng và thêm một bộ chỉ loại nghĩa. Theo thống kê thường được dẫn (của các học giả đời Thanh trên chữ trong Thuyết văn): tượng hình khoảng 364, chỉ sự 125, hội ý 1.167, hình thanh 7.697 — tức hơn 80%. Trong chữ Hán hiện đại, tỉ lệ hình thanh còn cao hơn.</p>` },
    { h: 'Sáu kiểu vị trí của hình bàng và thanh bàng', html: `<table class="ac-tbl"><tr><th>Kiểu</th><th>Ví dụ (hình bàng + thanh bàng)</th></tr>
<tr><td>Trái hình – phải thanh</td><td>江 (氵+ 工), 銅 (金 + 同), 情 (忄+ 青)</td></tr>
<tr><td>Phải hình – trái thanh</td><td>鴨 áp (鳥 + 甲 giáp), 頸 cảnh (頁 + 巠 kinh)</td></tr>
<tr><td>Trên hình – dưới thanh</td><td>草 thảo (艹 + 早 tảo), 簡 giản (竹 + 間 gian)</td></tr>
<tr><td>Dưới hình – trên thanh</td><td>婆 bà (女 + 波 ba), 想 tưởng (心 + 相 tương)</td></tr>
<tr><td>Ngoài hình – trong thanh</td><td>園 viên (囗 + 袁 viên), 固 cố (囗 + 古 cổ)</td></tr>
<tr><td>Trong hình – ngoài thanh</td><td>問 vấn (口 + 門 môn), 聞 văn (耳 + 門)</td></tr></table>
<p>Trường hợp cuối rất đáng nhớ: 問 (hỏi) và 聞 (nghe) đều có 門 bên ngoài nhưng 門 ở đây <b>chỉ âm</b> (môn – vấn – văn gần âm), còn phần chỉ nghĩa nằm bên trong (口 miệng → hỏi; 耳 tai → nghe). Nếu chiết tự kiểu hội ý (“miệng ở trong cửa”) thì sai.</p>` },
    { h: 'Thanh bàng và âm Hán Việt: mẹo hữu ích có giới hạn', html: `<p>Vì âm Hán Việt kế thừa hệ thống âm Hán đời Đường, nhiều chữ cùng thanh bàng vẫn có âm Hán Việt <b>gần nhau</b>. Các “họ chữ”:</p>
<ul><li><b>青</b> thanh → 清 thanh (trong), 請 thỉnh (mời), 情 tình, 晴 tình (tạnh), 精 tinh, 睛 tình (con ngươi).</li>
<li><b>工</b> công → 功 công, 攻 công, 江 giang, 紅 hồng, 空 không, 貢 cống.</li>
<li><b>可</b> khả → 河 hà, 何 hà, 歌 ca, 柯 kha.</li>
<li><b>門</b> môn → 問 vấn, 聞 văn, 悶 muộn.</li>
<li><b>包</b> bao → 抱 bão (ôm), 飽 bão (no), 胞 bào, 泡 bào (bọt), 砲 pháo.</li></ul>
<p>Mẹo “có bên đọc bên” giúp bạn <b>đoán âm</b> chữ chưa gặp, và <b>nhớ chữ theo họ</b>. Nhưng phải nhớ giới hạn: qua hàng nghìn năm, âm đã biến đổi, nên thanh bàng thường chỉ <b>gần</b> âm (江 giang ← 工 công), có khi rất xa (海 hải ← 每 mỗi; 特 đặc ← 寺 tự). Câu đùa của các cụ: “Hữu biên đọc biên, vô biên đọc trung” (có bên thì đọc bên, không có bên thì đọc giữa) — buồn cười chính vì nó hay sai. Khi không chắc, <b>tra từ điển</b>.</p>
<p><b>Hình bàng</b> thì đáng tin hơn để đoán <b>loại nghĩa</b>: thấy 氵 nghĩ đến nước, 木 → cây, 金 → kim loại, 言 → lời nói, 心/忄 → tâm lý, 手/扌 → động tác tay, 艹 → cây cỏ. Bài 4 sẽ học bộ thủ có hệ thống.</p>` },
    { h: 'Chuyển chú 轉注: phép khó nhất', html: `<p>Hứa Thận: “Chuyển chú là lập một loại chung một bộ, cùng ý thì nhận cho nhau; 考, 老 là như vậy.” 老 lão (già) và 考 khảo (già; về sau chỉ người cha đã mất) cùng bộ 老 (耂), nghĩa giống nhau, và Thuyết văn dùng chữ này để giải thích chữ kia (老: 考也; 考: 老也).</p>
<p>Vì Hứa Thận chỉ cho một ví dụ, chuyển chú trở thành phép <b>gây tranh cãi nhất</b>; có hàng chục cách hiểu. Ba hướng chính:</p>
<ul><li><b>Hình chuyển</b>: các chữ cùng bộ thủ, cùng nghĩa (như 考, 老).</li><li><b>Nghĩa chuyển</b>: các chữ cùng nghĩa, dùng để giải thích lẫn nhau (hỗ huấn), không cần cùng bộ.</li><li><b>Âm chuyển</b>: các chữ có quan hệ về âm và nghĩa, do một từ phân hoá thành nhiều chữ.</li></ul>
<p>Theo thuyết “tứ thể nhị dụng”, chuyển chú là một <b>cách dùng chữ</b> (dùng các chữ đồng nghĩa giải thích nhau), không phải cách tạo chữ mới. Với người học, chỉ cần nắm định nghĩa, ví dụ 考 老, và biết đây là vấn đề còn tranh luận.</p>` },
    { h: 'Giả tá 假借 và thông giả 通假', html: `<p>Hứa Thận: “Giả tá là vốn không có chữ, dựa theo âm mà gửi việc; 令, 長 là như vậy.” Tức là: một từ trong lời nói <b>chưa có chữ viết</b>, người ta <b>mượn một chữ đồng âm</b> (hoặc gần âm) có sẵn để ghi nó. 令 (vốn là “ra lệnh”) được mượn ghi “quan huyện lệnh”; 長 (vốn là “dài, lớn”) mượn ghi “huyện trưởng”.</p>
<p>Giả tá đặc biệt quan trọng với <b>hư từ</b> — những từ chỉ có nghĩa ngữ pháp, khó vẽ hình:</p>
<ul><li><b>其</b> kỳ: vốn vẽ cái nia (đồ sàng gạo) → mượn làm đại từ “của nó, ấy”.</li><li><b>而</b> nhi: vốn vẽ bộ râu → mượn làm liên từ “mà”.</li><li><b>我</b> ngã: vốn vẽ một loại binh khí có răng → mượn làm đại từ “ta”.</li><li><b>來</b> lai: vốn vẽ cây lúa mạch → mượn làm động từ “đến”.</li><li><b>自</b> tự: vốn vẽ cái mũi → mượn làm “tự mình”, “từ”.</li></ul>
<p><b>Chữ cổ – kim</b> (古今字): khi nghĩa mượn chiếm hẳn chữ cũ, người ta tạo <b>chữ mới</b> (thường là hình thanh) để ghi lại nghĩa gốc: 其 → <b>箕</b> (thêm 竹: cái nia); 自 → <b>鼻</b> (thêm 畀 tý làm thanh bàng: cái mũi); 然 (vốn là đốt cháy, bị mượn làm “như thế”) → <b>燃</b> (thêm 火); 莫 (vốn là mặt trời lặn trong cỏ, bị mượn làm “không ai”) → <b>暮</b> (thêm 日: chiều tối).</p>
<p><b>Thông giả</b> (通假) khác giả tá ở một điểm then chốt: từ đó <b>vốn đã có chữ riêng</b>, nhưng người viết lại dùng một chữ đồng âm khác thay vào (gần như “viết chữ khác cùng âm”). Ví dụ: 說 = 悅 (vui) trong 不亦說乎; 女 = 汝 (anh, ngươi) trong 誨女知之乎; 知 = 智 (trí tuệ) trong 知者不惑; 蚤 = 早 (sớm); 反 = 返 (trở về). Khi đọc, phải nhận ra và đọc theo chữ gốc (說 đọc “duyệt”, 女 đọc “nhữ”).</p>
<p>Tóm lại: <b>giả tá — bản vô kỳ tự</b> (vốn không có chữ); <b>thông giả — bản hữu kỳ tự</b> (vốn có chữ).</p>` },
    { h: 'Quy trình phân tích cấu tạo một chữ Hán', html: `<p>Tổng hợp hai bài lục thư thành một quy trình bạn có thể áp dụng cho mọi chữ:</p>
<ol><li><b>Chữ có tách được thành các bộ phận không?</b> Không tách được → thường là tượng hình hoặc chỉ sự (văn). Tách được → hội ý hoặc hình thanh (tự).</li>
<li><b>Nếu là chữ đơn thể</b>: nó vẽ một vật (tượng hình — 日, 馬) hay có ký hiệu chỉ vào một điểm (chỉ sự — 本, 刃)?</li>
<li><b>Nếu là chữ hợp thể</b>: có bộ phận nào <b>gợi âm</b> (âm Hán Việt của chữ gần âm của bộ phận đó) không? Có → hình thanh: xác định hình bàng (loại nghĩa) và thanh bàng (âm). Không → các bộ phận đều góp nghĩa → hội ý.</li>
<li><b>Kiểm tra bằng chữ cổ</b> nếu có thể (giáp cốt, kim văn, triện), đặc biệt với những chữ có vẻ “quá dễ giải thích”.</li>
<li><b>Xét cách dùng trong văn bản</b>: chữ đang dùng với nghĩa gốc, nghĩa mở rộng, hay nghĩa giả tá / thông giả?</li></ol>
<p>Ví dụ áp dụng: <b>情</b> → hợp thể (忄 + 青) → 青 thanh gần âm tình → hình thanh: 忄 chỉ nghĩa (tâm lý: tình cảm), 青 chỉ âm. <b>明</b> → hợp thể (日 + 月) → không bộ phận nào gần âm “minh” → hội ý. <b>刃</b> → đơn thể (刀 + chấm) → chấm chỉ vào lưỡi dao → chỉ sự.</p>` }
  ],
  texts: [
    { title: 'Định nghĩa ba phép còn lại của Hứa Thận', src: 'Hứa Thận, Thuyết văn giải tự · Tự (trích)', lang: 'zh-TW',
      orig: '三曰形聲。形聲者，以事為名，取譬相成，江河是也。……五曰轉注。轉注者，建類一首，同意相受，考老是也。六曰假借。假借者，本無其字，依聲託事，令長是也。',
      reading: 'Tam viết hình thanh. Hình thanh giả, dĩ sự vi danh, thủ thí tương thành, giang hà thị dã. …… Ngũ viết chuyển chú. Chuyển chú giả, kiến loại nhất thủ, đồng ý tương thụ, khảo lão thị dã. Lục viết giả tá. Giả tá giả, bản vô kỳ tự, y thanh thác sự, lệnh trưởng thị dã.',
      vi: 'Ba là hình thanh. Hình thanh là lấy sự việc (loại nghĩa) làm tên, lấy âm gần để ví mà ghép thành; chữ 江, 河 là như vậy. …… Năm là chuyển chú. Chuyển chú là lập loại chung một bộ đầu, cùng ý thì nhận (giải thích) cho nhau; chữ 考, 老 là như vậy. Sáu là giả tá. Giả tá là vốn không có chữ, dựa theo âm mà gửi việc vào; chữ 令, 長 là như vậy.',
      notes: [['以事為名 dĩ sự vi danh', 'lấy loại sự việc làm phần tên — tức hình bàng'], ['取譬相成 thủ thí tương thành', 'lấy (chữ có âm) gần để ví, ghép lại thành chữ — tức thanh bàng'], ['建類一首 kiến loại nhất thủ', 'lập một loại chung một bộ (đầu)'], ['同意相受 đồng ý tương thụ', 'cùng nghĩa thì nhận cho nhau'], ['本無其字 bản vô kỳ tự', 'vốn không có chữ ấy'], ['依聲託事 y thanh thác sự', 'dựa theo âm mà gửi việc (nghĩa) vào']],
      guide: ['Trong định nghĩa hình thanh, cụm nào ứng với hình bàng, cụm nào ứng với thanh bàng?', 'Câu “bản vô kỳ tự” giúp phân biệt giả tá với thông giả thế nào?'],
      comment: '<p>Cùng với đoạn ở bài 2, đây là trọn bộ định nghĩa lục thư của Hứa Thận. Ba câu then chốt nên thuộc: hình thanh — <b>“dĩ sự vi danh, thủ thí tương thành”</b>; chuyển chú — <b>“kiến loại nhất thủ, đồng ý tương thụ”</b>; giả tá — <b>“bản vô kỳ tự, y thanh thác sự”</b>.</p><p>Ví dụ giả tá của Hứa Thận (令, 長) thật ra bị nhiều người cho là gần với nghĩa dẫn thân hơn (lệnh → người ra lệnh; trưởng → người lớn đứng đầu). Các ví dụ như 其, 而, 我, 來 minh hoạ giả tá rõ hơn, vì nghĩa mượn hoàn toàn không liên quan đến nghĩa gốc.</p>' },
    { title: 'Ba chữ thông giả trong Luận ngữ', src: 'Luận ngữ 1.1, 2.17, 9.29 (trích)', lang: 'zh-TW',
      orig: '學而時習之，不亦說乎？\n……\n由！誨女知之乎！\n……\n知者不惑，仁者不憂，勇者不懼。',
      reading: 'Học nhi thời tập chi, bất diệc duyệt hồ?\n……\nDo! Hối nhữ tri chi hồ!\n……\nTrí giả bất hoặc, nhân giả bất ưu, dũng giả bất cụ.',
      vi: 'Học rồi thường xuyên luyện tập, chẳng cũng vui sao?\n……\nDo này! Ta dạy anh thế nào là biết nhé!\n……\nNgười trí không mê hoặc, người nhân không lo buồn, người dũng không sợ hãi.',
      notes: [['說 = 悅 duyệt', 'thông giả: vui (không đọc “thuyết”)'], ['女 = 汝 nhữ', 'thông giả: anh, ngươi (không đọc “nữ”)'], ['知 = 智 trí', 'thông giả: trí tuệ (không đọc “tri”)'], ['惑 hoặc', 'mê lầm'], ['憂 ưu', 'lo'], ['懼 cụ', 'sợ']],
      guide: ['Nếu đọc 說 là “thuyết”, 女 là “nữ”, 知 là “tri”, mỗi câu sẽ sai nghĩa thế nào?', 'Ba trường hợp này là giả tá hay thông giả? Vì sao?'],
      comment: '<p>Ba câu quen thuộc, ba chữ thông giả — và cả ba đều <b>đổi âm đọc</b> khi đọc đúng: 說 đọc <b>duyệt</b>, 女 đọc <b>nhữ</b>, 知 đọc <b>trí</b>. Đây là lý do các bản Luận ngữ có chú thích thường ghi “說 âm duyệt”, “女 âm nhữ”.</p><p>Chúng là <b>thông giả</b> chứ không phải giả tá, vì các từ “vui”, “ngươi”, “trí tuệ” <b>vốn đã có chữ riêng</b> (悅, 汝, 智) — người xưa dùng chữ đồng âm khác thay vào. Thói quen này phổ biến ở văn bản Tiên Tần, một phần vì lúc đó chữ viết chưa được chuẩn hoá chặt chẽ.</p>' },
    { title: 'Phân tích một câu: tìm chữ hình thanh', src: 'Đỗ Mục, Thanh minh (thơ Đường)', lang: 'zh-TW',
      orig: '清明時節雨紛紛，\n路上行人欲斷魂。',
      reading: 'Thanh minh thời tiết vũ phân phân,\nLộ thượng hành nhân dục đoạn hồn.',
      vi: 'Tiết Thanh minh mưa lất phất bay,\nNgười đi trên đường như muốn đứt ruột (buồn đến tan nát lòng).',
      notes: [['清 thanh', 'hình thanh: 氵(nước — trong) + 青 thanh'], ['時 thời', 'hình thanh: 日 (thời gian) + 寺 tự (âm, đã biến đổi nhiều)'], ['節 tiết', 'hình thanh: 竹 (đốt tre) + 即 tức'], ['紛紛 phân phân', 'điệp tự; 紛 hình thanh: 糸 (sợi tơ — rối) + 分 phân'], ['路 lộ', 'hình thanh: 足 (chân — đi) + 各 các'], ['魂 hồn', 'hình thanh: 鬼 (quỷ, hồn) + 云 vân']],
      guide: ['Câu thơ có bao nhiêu chữ hình thanh? Với mỗi chữ, hình bàng gợi loại nghĩa gì?', 'Chữ nào trong câu không phải hình thanh? (Gợi ý: 明, 雨, 上, 人.)'],
      comment: '<p>Mười bốn chữ, hơn một nửa là hình thanh — đúng với tỉ lệ thống kê. Để ý những thanh bàng vẫn giữ âm gần (清 ← 青, 紛 ← 分) và những thanh bàng đã biến âm xa (時 ← 寺, 路 ← 各): đó chính là giới hạn của mẹo “có bên đọc bên”.</p><p>Các chữ không phải hình thanh: <b>明</b> (hội ý), <b>雨</b> (tượng hình), <b>上</b> (chỉ sự), <b>人</b> (tượng hình) — một câu thơ là một bảo tàng nhỏ của lục thư. Bài thơ “Thanh minh” còn là ví dụ cho điệp tự (紛紛 — bài 7).</p>' }
  ],
  concepts: [
    { id: 'hinhthanh', han: '形聲', term: 'Hình thanh', def: '“Dĩ sự vi danh, thủ thí tương thành” — chữ gồm hình bàng (chỉ loại nghĩa) và thanh bàng (chỉ âm gần); phép tạo chữ năng sản nhất, hơn 80% chữ Hán.', ex: '江 (氵+ 工), 河 (氵+ 可), 銅 (金 + 同), 晴 (日 + 青).', counter: 'Hội ý 明 (日 + 月) — không bộ phận nào chỉ âm.', rel: ['vitri', 'giata'], write: '江河' },
    { id: 'vitri', han: '形旁 · 聲旁', term: 'Hình bàng, thanh bàng và sáu kiểu vị trí', def: 'Trái hình phải thanh (江), phải hình trái thanh (鴨), trên hình dưới thanh (草), dưới hình trên thanh (婆), ngoài hình trong thanh (園), trong hình ngoài thanh (問, 聞). Thanh bàng gợi âm Hán Việt nhưng có thể đã biến âm.', ex: 'Họ 青: 清, 請, 情, 晴, 精; họ 工: 江, 紅, 功, 空.', counter: '問 không phải “miệng trong cửa” (hội ý) — 門 là thanh bàng.', rel: ['hinhthanh'], write: '問聞' },
    { id: 'chuyenchu', han: '轉注', term: 'Chuyển chú', def: '“Kiến loại nhất thủ, đồng ý tương thụ” — các chữ cùng bộ, cùng nghĩa, giải thích cho nhau; phép gây tranh cãi nhất (hình chuyển, nghĩa chuyển, âm chuyển). Theo Đái Chấn là cách dùng chữ.', ex: '考 và 老 (cùng bộ 老, cùng nghĩa “già”).', counter: 'Hai chữ đồng nghĩa khác bộ như 死 và 崩 — không phải ví dụ chuyển chú kiểu Hứa Thận.', rel: ['giata'], write: '考老' },
    { id: 'giata', han: '假借', term: 'Giả tá', def: '“Bản vô kỳ tự, y thanh thác sự” — từ chưa có chữ, mượn chữ đồng âm có sẵn để ghi; rất phổ biến với hư từ. Khi nghĩa mượn chiếm chữ, tạo chữ mới cho nghĩa gốc (chữ cổ – kim).', ex: '其 (nia → đại từ; 箕 cho “cái nia”), 而 (râu → liên từ), 來 (lúa mạch → đến), 自 (mũi → tự; 鼻 cho “mũi”).', counter: 'Thông giả — từ vốn có chữ riêng nhưng dùng chữ khác cùng âm (說 = 悅).', rel: ['hinhthanh', 'thonggia'], write: '其' },
    { id: 'thonggia', han: '通假', term: 'Thông giả', def: 'Từ vốn đã có chữ riêng nhưng văn bản dùng chữ đồng âm khác thay vào (“bản hữu kỳ tự”); khi đọc phải nhận ra và đọc theo chữ gốc.', ex: '說 = 悅 (duyệt), 女 = 汝 (nhữ), 知 = 智 (trí), 蚤 = 早, 反 = 返.', counter: 'Giả tá — từ vốn không có chữ (bản vô kỳ tự).', rel: ['giata'], write: '說' }
  ],
  drills: [
    { t: 'mcq', ch: '江', q: 'Trong chữ 江, bộ phận nào là thanh bàng?', o: ['氵(nước)', '工 (công)', 'Cả hai', 'Không có thanh bàng'], a: 1, why: '氵 chỉ nghĩa (sông nước), 工 chỉ âm (công – giang gần âm).' },
    { t: 'mcq', ch: '問', q: 'Chữ 問 (hỏi) được cấu tạo thế nào?', o: ['Hội ý: miệng ở trong cửa', 'Hình thanh: 口 chỉ nghĩa (trong), 門 chỉ âm (ngoài)', 'Tượng hình', 'Chỉ sự'], a: 1, why: 'Kiểu “trong hình – ngoài thanh”: 門 (môn) gợi âm vấn; 口 (miệng) gợi nghĩa hỏi.' },
    { t: 'mcq', ch: '婆', q: 'Chữ 婆 (bà) thuộc kiểu vị trí nào?', o: ['Trái hình phải thanh', 'Trên thanh (波) – dưới hình (女)', 'Ngoài hình trong thanh', 'Trên hình dưới thanh'], a: 1, why: '女 (nữ) ở dưới chỉ nghĩa; 波 (ba) ở trên chỉ âm.' },
    { t: 'mcq', q: 'Chữ nào KHÔNG thuộc “họ” thanh bàng 青?', o: ['清 thanh', '請 thỉnh', '情 tình', '明 minh'], a: 3, why: '明 là hội ý (日 + 月), không có thanh bàng 青.' },
    { t: 'mcq', q: 'Ví dụ chuyển chú của Hứa Thận là:', o: ['江, 河', '考, 老', '令, 長', '武, 信'], a: 1, why: 'Hình thanh: 江 河; chuyển chú: 考 老; giả tá: 令 長; hội ý: 武 信.' },
    { t: 'mcq', ch: '其', q: 'Chữ 其 vốn vẽ cái nia, nay là đại từ “của nó, ấy”. Đây là phép:', o: ['Hình thanh', 'Giả tá', 'Thông giả', 'Chuyển chú'], a: 1, why: 'Đại từ “kỳ” vốn không có chữ, mượn chữ đồng âm 其 → giả tá. Sau đó tạo 箕 cho nghĩa “cái nia”.' },
    { t: 'mcq', ch: '說', q: '說 trong 不亦說乎 là hiện tượng gì, đọc thế nào?', o: ['Giả tá, đọc “thuyết”', 'Thông giả = 悅, đọc “duyệt”', 'Hình thanh, đọc “thuế”', 'Chuyển chú, đọc “thuyết”'], a: 1, why: 'Từ “vui” vốn có chữ 悅 → dùng 說 thay là thông giả; đọc theo chữ gốc: duyệt.' },
    { t: 'mcq', q: 'Điểm khác nhau cốt lõi giữa giả tá và thông giả là:', o: ['Giả tá đổi âm, thông giả không', 'Giả tá: từ vốn không có chữ; thông giả: từ vốn đã có chữ', 'Giả tá chỉ dùng cho danh từ', 'Không có gì khác'], a: 1, why: 'Giả tá — bản vô kỳ tự; thông giả — bản hữu kỳ tự.' },
    { t: 'mcq', ch: '鼻', q: 'Chữ 鼻 (mũi) được tạo ra vì:', o: ['Chữ 自 (vốn là mũi) bị mượn làm “tự, từ”, nên phải tạo chữ mới cho nghĩa gốc', 'Để thay chữ 口', 'Do giản hoá chữ', 'Là chữ thông giả của 自'], a: 0, why: 'Hiện tượng chữ cổ – kim: 自 → 鼻 (thêm 畀 làm thanh bàng).' },
    { t: 'tr', src: '假借者，本無其字，依聲託事，令長是也。', rd: 'Giả tá giả, bản vô kỳ tự, y thanh thác sự, lệnh trưởng thị dã.', a: 'Giả tá là vốn không có chữ, dựa theo âm mà gửi việc vào; chữ 令, 長 là như vậy.', why: '者…也: phán đoán; 本: vốn; 無其字: không có chữ ấy; 依聲: dựa theo âm; 託事: gửi việc.' },
    { t: 'tr', src: '知者不惑，仁者不憂，勇者不懼。', rd: 'Trí giả bất hoặc, nhân giả bất ưu, dũng giả bất cụ.', a: 'Người trí không mê hoặc, người nhân không lo buồn, người dũng không sợ hãi.', why: '知 = 智 (thông giả, đọc trí); 者: người; 不: không.' }
  ],
  socra: ['Cho mình một chữ bạn chưa biết nghĩa nhưng có bộ phận quen. Thử đoán nghĩa và âm qua hình bàng, thanh bàng rồi ta kiểm tra.', 'Vì sao 問 và 聞 không phải hội ý? Bạn dùng dấu hiệu nào để quyết định?', 'Giải thích sự khác nhau giữa giả tá và thông giả bằng một ví dụ của mỗi loại.'],
  feynman: 'Giải thích cho một bạn cùng lớp vì sao hình thanh chiếm hơn 80% chữ Hán, cách tách hình bàng – thanh bàng, và vì sao mẹo “có bên đọc bên” lúc đúng lúc sai.',
  essay: 'Chọn một câu thơ hoặc văn (khoảng 10–20 chữ) trong khoá. Phân tích cấu tạo từng chữ theo quy trình năm bước của bài: tượng hình, chỉ sự, hội ý hay hình thanh (nếu hình thanh, ghi rõ hình bàng, thanh bàng). Đánh dấu những chữ bạn không chắc.',
  exam: {
    points: ['Hình thanh: “dĩ sự vi danh, thủ thí tương thành” — 江 河; hình bàng (nghĩa) + thanh bàng (âm); > 80% (thống kê thường dẫn: 7.697 / 9.353)', 'Sáu kiểu vị trí: 江 / 鴨 / 草 / 婆 / 園 / 問 聞', 'Họ thanh bàng và âm Hán Việt (青 → 清 請 情 晴 精); mẹo có giới hạn vì biến âm (時 ← 寺)', 'Chuyển chú: “kiến loại nhất thủ, đồng ý tương thụ” — 考 老; nhiều cách hiểu', 'Giả tá: “bản vô kỳ tự, y thanh thác sự” — 令 長; 其 而 我 來 自', 'Chữ cổ – kim: 其 → 箕, 自 → 鼻, 然 → 燃, 莫 → 暮', 'Thông giả (bản hữu kỳ tự): 說 = 悅, 女 = 汝, 知 = 智, 蚤 = 早, 反 = 返', 'Quy trình phân tích cấu tạo chữ năm bước'],
    qs: ['Nếu thanh bàng chỉ gợi âm “gần”, làm sao người xưa vẫn dùng nó hiệu quả?', 'Hư từ phần lớn là giả tá. Điều đó giải thích gì về việc hư từ khó học?']
  },
  readings: ['Giáo trình của lớp: phần Hình thanh, Chuyển chú, Giả tá', 'Thiều Chửu: tra 江, 問, 聞, 箕, 鼻 để xem phần giải thích cấu tạo', 'Luyện: lấy 10 chữ có bộ 氵 và 10 chữ có bộ 忄, đoán nghĩa trước rồi tra']
};

const HV_BOTHU = {
  id: 'hv-botthu', kind: 'lang', short: 'Bộ thủ', title: 'Nét, bút thuận, bộ thủ và cách tra từ điển', sub: 'Tám nét của chữ 永, bảy quy tắc bút thuận, 214 bộ thủ và các bộ biến thể, bẫy “nhục nguyệt”, tra Thiều Chửu và Đào Duy Anh', who: 'Phần I · Chữ Hán',
  goals: ['Gọi tên các nét cơ bản và viết đúng bảy quy tắc bút thuận', 'Biết lịch sử hệ thống bộ thủ (540 bộ → 214 bộ) và nhận ra các bộ biến thể thường gặp', 'Phân biệt bộ thủ với hình bàng; nhận ra bẫy 月 = 肉 (nhục nguyệt)', 'Tra được chữ trong từ điển theo bộ thủ và số nét, theo âm, và bằng công cụ trực tuyến'],
  q: 'Gặp một chữ lạ trong văn bản, không biết đọc, không biết nghĩa — bạn bắt đầu từ đâu để tìm ra nó trong một cuốn từ điển có hàng vạn chữ?',
  context: '<p>Đây là bài <b>kỹ năng</b> thuần tuý, nhưng là kỹ năng bạn dùng mỗi ngày: viết chữ cho đúng (để nhớ lâu và viết đẹp), nhận ra bộ thủ (để đoán nghĩa, nhớ chữ), và tra từ điển (để tự học). Khoá này có sẵn công cụ tập viết theo thứ tự nét ở mỗi thẻ chữ — hãy dùng nó song song với bài.</p>',
  lecture: [
    { h: 'Các nét cơ bản: tám nét của chữ 永', html: `<p>Mọi chữ Hán khải thư được tạo bởi một số <b>nét</b> (筆畫) cơ bản. Truyền thống thư pháp dạy qua <b>“Vĩnh tự bát pháp”</b> (永字八法 — tám phép của chữ 永 vĩnh), vì chữ 永 chứa gần đủ các nét:</p>
<table class="ac-tbl"><tr><th>Tên Việt thường gọi</th><th>Tên trong bát pháp</th><th>Mô tả</th></tr>
<tr><td>Chấm 點</td><td>側 trắc</td><td>nét chấm (丶)</td></tr>
<tr><td>Ngang 橫</td><td>勒 lặc</td><td>nét ngang trái → phải (一)</td></tr>
<tr><td>Sổ 豎</td><td>努 nỗ</td><td>nét thẳng trên → dưới (丨)</td></tr>
<tr><td>Móc 鉤</td><td>趯 địch</td><td>nét hất ngược lên ở cuối nét sổ (亅)</td></tr>
<tr><td>Hất 提</td><td>策 sách</td><td>nét hất từ dưới trái lên phải</td></tr>
<tr><td>Phẩy dài 撇</td><td>掠 lược</td><td>nét kéo xiên từ phải trên xuống trái dưới (丿)</td></tr>
<tr><td>Phẩy ngắn (mổ)</td><td>啄 trác</td><td>nét phẩy ngắn, nhanh</td></tr>
<tr><td>Mác 捺</td><td>磔 trách</td><td>nét kéo xiên từ trái trên xuống phải dưới (㇏)</td></tr></table>
<p>Ngoài ra có các nét kết hợp (ngang gập, sổ gập, ngang móc…). Khi đếm số nét của một chữ, mỗi lần nhấc bút là một nét: 口 có 3 nét (sổ, ngang gập, ngang), không phải 4.</p>` },
    { h: 'Bảy quy tắc bút thuận', html: `<p><b>Bút thuận</b> (筆順) là thứ tự viết các nét. Viết đúng thứ tự giúp chữ cân đối, viết nhanh, và — quan trọng nhất với người học — <b>nhớ chữ lâu hơn</b> (tay nhớ cùng mắt). Bảy quy tắc cơ bản:</p>
<ol><li><b>Ngang trước, sổ sau</b>: 十 (ngang rồi sổ).</li>
<li><b>Phẩy trước, mác sau</b>: 人, 八.</li>
<li><b>Trên trước, dưới sau</b>: 三, 言.</li>
<li><b>Trái trước, phải sau</b>: 川, 林.</li>
<li><b>Ngoài trước, trong sau</b>: 月, 同, 問.</li>
<li><b>Vào nhà rồi đóng cửa</b> (ngoài – trong – đóng đáy): 日, 回, 國 — viết khung ba mặt, viết phần trong, cuối cùng mới đóng nét ngang dưới.</li>
<li><b>Giữa trước, hai bên sau</b>: 小, 水, 承.</li></ol>
<p>Có một số ngoại lệ (火, 必, 九…). Cách tốt nhất là xem hoạt hình thứ tự nét — bấm nút <b>✍️ Tập viết</b> ở thẻ chữ của bài này để xem và tự viết.</p>` },
    { h: 'Bộ thủ: lịch sử và 214 bộ', html: `<p><b>Bộ thủ</b> (部首) là bộ phận chung dùng để <b>xếp chữ</b> trong từ điển: các chữ có cùng bộ được xếp chung một nhóm. Lịch sử:</p>
<ul><li><b>Thuyết văn giải tự</b> (Hứa Thận, năm 100): lần đầu xếp chữ theo bộ, có <b>540 bộ</b>, dựa trên nguyên tắc văn tự học (chữ cùng hình bàng).</li>
<li><b>Tự vựng</b> (Mai Ưng Tộ, đời Minh, 1615): rút gọn còn <b>214 bộ</b>, xếp theo số nét, thuận tiện để tra.</li>
<li><b>Khang Hy tự điển</b> (1716): giữ hệ thống 214 bộ — và từ đó 214 bộ trở thành chuẩn cho mọi từ điển chữ phồn thể, kể cả <b>Hán Việt tự điển của Thiều Chửu</b>.</li></ul>
<p>214 bộ được xếp theo số nét từ <b>1 nét</b> (一, 丨, 丶, 丿, 乙, 亅) đến <b>17 nét</b> (龠). Không cần thuộc cả 214 bộ ngay; hãy học trước khoảng <b>50 bộ thường gặp nhất</b> (人, 口, 女, 子, 宀, 心, 手, 水, 火, 木, 日, 月, 土, 金, 言, 糸, 艸, 竹, 足, 辵, 門, 雨, 頁, 鳥…), rồi mở rộng dần.</p>
<p><b>Lưu ý</b>: từ điển chữ giản thể ở Trung Quốc hiện nay dùng hệ thống bộ thủ khác (khoảng 200 bộ, đã điều chỉnh). Với Hán Nôm, luôn dùng hệ 214 bộ.</p>` },
    { h: 'Các bộ biến thể và bẫy “nhục nguyệt”', html: `<p>Nhiều bộ khi đứng ở một vị trí trong chữ thì <b>đổi hình</b>. Phải nhận ra các biến thể này mới tra được từ điển:</p>
<table class="ac-tbl"><tr><th>Bộ gốc</th><th>Biến thể</th><th>Ví dụ</th></tr>
<tr><td>人 nhân</td><td>亻</td><td>休, 信, 仁</td></tr>
<tr><td>水 thuỷ</td><td>氵, 氺</td><td>江, 河, 泰</td></tr>
<tr><td>心 tâm</td><td>忄, ⺗</td><td>情, 性; 恭</td></tr>
<tr><td>手 thủ</td><td>扌</td><td>打, 撫, 持</td></tr>
<tr><td>艸 thảo</td><td>艹</td><td>草, 花, 茶</td></tr>
<tr><td>刀 đao</td><td>刂</td><td>刊, 別, 利</td></tr>
<tr><td>火 hoả</td><td>灬</td><td>熱, 然, 照</td></tr>
<tr><td>犬 khuyển</td><td>犭</td><td>狗, 獅, 猛</td></tr>
<tr><td>示 thị</td><td>礻</td><td>神, 祖, 福</td></tr>
<tr><td>衣 y</td><td>衤</td><td>被, 補</td></tr>
<tr><td>玉 ngọc</td><td>王 (bên trái)</td><td>玲, 瓏, 理</td></tr>
<tr><td>辵 sước</td><td>辶</td><td>遠, 道, 通</td></tr>
<tr><td>攴 phộc</td><td>攵</td><td>教, 政, 敗</td></tr>
<tr><td>邑 ấp</td><td>阝 (bên <b>phải</b>)</td><td>郡, 都, 鄉</td></tr>
<tr><td>阜 phụ</td><td>阝 (bên <b>trái</b>)</td><td>陽, 陰, 院</td></tr>
<tr><td>肉 nhục</td><td>月 (nhục nguyệt)</td><td>肝, 胸, 腦, 脈</td></tr></table>
<p><b>Hai bẫy lớn</b>:</p>
<ul><li><b>阝</b> bên phải là bộ <b>ấp</b> (邑 — thành ấp, địa danh), bên trái là bộ <b>phụ</b> (阜 — gò đất, đồi núi). Cùng hình, khác bộ.</li>
<li><b>月</b> trong các chữ chỉ bộ phận cơ thể (肝 gan, 胸 ngực, 腦 não, 腹 bụng, 脈 mạch) <b>không phải mặt trăng</b> mà là biến thể của 肉 (thịt) — gọi là “nhục nguyệt”. Trong từ điển 214 bộ, các chữ này xếp ở bộ 肉 (6 nét), không ở bộ 月 (4 nét).</li></ul>` },
    { h: 'Bộ thủ và hình bàng: khi nào trùng, khi nào không', html: `<p>Thường thì bộ thủ trùng với <b>hình bàng</b> (bộ phận chỉ nghĩa) của chữ hình thanh: 江 thuộc bộ 水, 銅 thuộc bộ 金, 情 thuộc bộ 心. Vì thế bộ thủ giúp <b>đoán loại nghĩa</b>.</p>
<p>Nhưng bộ thủ là công cụ <b>xếp chữ để tra</b>, không phải phân tích văn tự học, nên có nhiều trường hợp không trùng:</p>
<ul><li>問 (hỏi) thuộc bộ <b>口</b> — đúng với hình bàng. Nhưng 聞 (nghe) thuộc bộ <b>耳</b>, dù 門 bao ngoài. Người mới học hay tra nhầm ở bộ 門.</li>
<li>Một số chữ được xếp vào bộ một cách quy ước, khó đoán: 也 thuộc bộ 乙, 為 (爲) thuộc bộ 爪, 年 thuộc bộ 干, 事 thuộc bộ 亅.</li>
<li>Chữ không có bộ phận rõ ràng thì bản thân nó là một bộ (日, 月, 木, 馬, 魚, 鳥).</li></ul>
<p>Mẹo khi không đoán được bộ: thử lần lượt bộ ở bên trái, bên trên, bên ngoài, rồi mới đến bên phải, bên dưới, bên trong. Nếu vẫn không thấy, dùng bảng “chữ khó tra” (nan kiểm tự) ở cuối từ điển, hoặc tra trực tuyến.</p>` },
    { h: 'Cách tra từ điển', html: `<p><b>Tra theo bộ thủ</b> (cách cơ bản, dùng khi không biết âm):</p>
<ol><li>Xác định bộ thủ của chữ (ví dụ 撫 → bộ 手, viết 扌).</li><li>Tìm bộ trong bảng bộ thủ của từ điển (xếp theo số nét của bộ: 手 có 4 nét).</li><li>Đếm số nét <b>phần còn lại</b> (無 = 12 nét).</li><li>Trong bộ 手, tìm nhóm 12 nét, dò đến chữ 撫.</li></ol>
<p><b>Tra theo âm</b>: nếu đã biết âm Hán Việt, tra theo vần a, b, c (có bảng tra âm ở cuối từ điển Thiều Chửu).</p>
<p><b>Hai từ điển nền tảng của người học Hán Nôm ở Việt Nam</b>:</p>
<ul><li><b>Thiều Chửu, <i>Hán Việt tự điển</i></b> (1942): tra <b>chữ</b> (tự). Xếp theo 214 bộ; mỗi chữ có âm Hán Việt, các nghĩa (nhiều nghĩa cổ), ví dụ, nhiều khi có giải thích cấu tạo. Đây là cuốn nên có đầu tiên.</li>
<li><b>Đào Duy Anh, <i>Hán Việt từ điển</i></b> (1932): tra <b>từ</b> (từ ghép Hán Việt). Xếp theo âm Hán Việt; giải nghĩa từ ghép như 社稷, 干戈.</li></ul>
<p><b>Công cụ trực tuyến</b>: các trang tra Hán Việt (ví dụ hvdic.thivien.net có tra theo bộ, theo âm, và vẽ chữ bằng tay), các bàn phím vẽ chữ trên điện thoại. Rất tiện, nhưng hãy kiểm tra chữ phồn / giản và đối chiếu nghĩa với Thiều Chửu khi đọc văn cổ (nhớ bài 8 về nghĩa cổ – nghĩa mới).</p>` }
  ],
  texts: [
    { title: 'Phân tích bộ thủ: bảy chặng đời', src: 'Luận ngữ 2.4 · Vi chính (thực hành tra chữ)', lang: 'zh-TW',
      orig: '子曰：「吾十有五而志于學，三十而立，四十而不惑，五十而知天命，六十而耳順，七十而從心所欲，不踰矩。」',
      reading: 'Tử viết: “Ngô thập hữu ngũ nhi chí vu học, tam thập nhi lập, tứ thập nhi bất hoặc, ngũ thập nhi tri thiên mệnh, lục thập nhi nhĩ thuận, thất thập nhi tòng tâm sở dục, bất du củ.”',
      vi: 'Khổng Tử nói: “Ta mười lăm tuổi để chí vào việc học, ba mươi tuổi đứng vững, bốn mươi tuổi không nghi hoặc, năm mươi tuổi biết mệnh trời, sáu mươi tuổi nghe gì cũng thuận tai, bảy mươi tuổi theo điều lòng muốn mà không vượt khuôn phép.”',
      notes: [['吾 ngô', 'bộ 口 · 7 nét'], ['志 chí', 'bộ 心 · 7 nét (hình thanh: 心 + 之/士)'], ['學 học', 'bộ 子 · 16 nét'], ['惑 hoặc', 'bộ 心 · 12 nét (hình thanh: 心 + 或)'], ['知 tri', 'bộ 矢 · 8 nét'], ['命 mệnh', 'bộ 口 · 8 nét'], ['順 thuận', 'bộ 頁 · 12 nét'], ['從 tòng', 'bộ 彳 · 11 nét'], ['欲 dục', 'bộ 欠 · 11 nét'], ['踰 du', 'bộ 足 · 16 nét (hình thanh: 足 + 俞)'], ['矩 củ', 'bộ 矢 · 10 nét']],
      guide: ['Chọn ba chữ trong đoạn và tự tra trong Thiều Chửu (bản giấy hoặc trực tuyến) theo bộ và số nét. Bạn có tìm thấy đúng không?', 'Chữ nào trong đoạn có bộ thủ khó đoán? (Gợi ý: 知, 矩 đều thuộc bộ 矢 — mũi tên.)'],
      comment: '<p>Đoạn văn quen thuộc này giờ trở thành bài tập tra chữ. Một vài điểm đáng chú ý: <b>知</b> (biết) và <b>矩</b> (thước vuông) đều thuộc bộ <b>矢</b> (mũi tên) — không dễ đoán. <b>順</b> thuộc bộ 頁 (đầu), không phải bộ 川. <b>從</b> thuộc bộ 彳 (bước chân trái), bộ của nhiều chữ chỉ việc đi lại (行, 往, 得, 後).</p><p>Đếm nét: 學 có 16 nét — chữ phồn thể có nhiều nét, nhưng phần lớn ghép từ các bộ phận quen thuộc. Học chữ theo bộ phận nhanh hơn nhiều so với học từng nét.</p>' },
    { title: 'Phân tích bộ thủ: câu mở đầu Luận ngữ', src: 'Luận ngữ 1.1 · Học nhi (thực hành nhận bộ)', lang: 'zh-TW',
      orig: '學而時習之，不亦說乎？有朋自遠方來，不亦樂乎？人不知而不慍，不亦君子乎？',
      reading: 'Học nhi thời tập chi, bất diệc duyệt hồ? Hữu bằng tự viễn phương lai, bất diệc lạc hồ? Nhân bất tri nhi bất uấn, bất diệc quân tử hồ?',
      vi: 'Học rồi thường xuyên luyện tập, chẳng cũng vui sao? Có bạn từ phương xa đến, chẳng cũng vui sao? Người ta không biết đến mình mà mình không giận, chẳng cũng là quân tử sao?',
      notes: [['時 thời', 'bộ 日 (hình thanh: 日 + 寺)'], ['習 tập', 'bộ 羽 (lông chim — tập bay)'], ['說 duyệt', 'bộ 言'], ['朋 bằng', 'bộ 月 (ở đây là 月 thật, không phải nhục nguyệt)'], ['遠 viễn', 'bộ 辵 (viết 辶) — đi xa'], ['來 lai', 'bộ 人'], ['樂 lạc', 'bộ 木'], ['慍 uấn', 'bộ 心 (viết 忄)'], ['君 quân', 'bộ 口']],
      guide: ['Tìm hai chữ có bộ biến thể (辶, 忄). Bộ gốc của chúng là gì?', 'Bộ thủ của 習 (羽 — lông chim) giúp bạn nhớ nghĩa gốc “tập bay” thế nào?'],
      comment: '<p>Bộ thủ thường cho ta một “câu chuyện” để nhớ nghĩa: <b>習</b> có bộ 羽 (lông chim) — chim non tập bay; <b>遠</b> có bộ 辶 (bước đi) — xa; <b>慍</b> có bộ 忄 (lòng) — giận trong lòng. Nhưng cũng có chữ mà bộ thủ chỉ là quy ước xếp loại: <b>來</b> thuộc bộ 人, <b>樂</b> thuộc bộ 木 — không mấy liên quan đến nghĩa “đến”, “vui”.</p><p>Chữ <b>朋</b> thuộc bộ 月 thật (trong chữ cổ, 朋 vốn vẽ hai chuỗi vỏ sò — tiền cổ — chứ không phải hai mặt trăng). Một ví dụ cho thấy hình chữ khải hiện nay không phải lúc nào cũng phản ánh nguồn gốc.</p>' }
  ],
  concepts: [
    { id: 'buthuan', han: '筆畫 · 筆順', term: 'Nét và bút thuận', def: 'Nét cơ bản (Vĩnh tự bát pháp: chấm, ngang, sổ, móc, hất, phẩy dài, phẩy ngắn, mác). Bảy quy tắc bút thuận: ngang trước sổ sau; phẩy trước mác sau; trên trước dưới sau; trái trước phải sau; ngoài trước trong sau; vào nhà rồi đóng cửa; giữa trước hai bên sau.', ex: '十, 人, 三, 川, 月, 國, 小.', counter: 'Ngoại lệ như 火, 必 — phải xem hoạt hình thứ tự nét.', rel: ['bothu'], write: '永' },
    { id: 'bothu', han: '部首', term: 'Bộ thủ (214 bộ)', def: 'Bộ phận chung dùng để xếp chữ trong từ điển. Thuyết văn 540 bộ → Tự vựng (1615) 214 bộ → Khang Hy tự điển (1716) giữ 214 bộ; xếp theo số nét 1–17. Thiều Chửu dùng 214 bộ.', ex: '江, 河 thuộc bộ 水; 情, 性 thuộc bộ 心.', counter: 'Hệ bộ thủ của từ điển giản thể hiện đại (khoảng 200 bộ) — khác hệ 214 bộ.', rel: ['bienthe', 'buthuan'], write: '部首' },
    { id: 'bienthe', han: '亻 氵 忄 扌 艹', term: 'Bộ biến thể', def: 'Bộ đổi hình theo vị trí: 人→亻, 水→氵, 心→忄, 手→扌, 艸→艹, 刀→刂, 火→灬, 犬→犭, 示→礻, 衣→衤, 玉→王, 辵→辶, 攴→攵; 阝 phải = 邑 (ấp), 阝 trái = 阜 (phụ).', ex: '郡 (ấp, bên phải) đối với 陽 (phụ, bên trái).', counter: '月 trong 肝, 胸 — không phải bộ 月 mà là 肉 (nhục nguyệt).', rel: ['bothu', 'nhucnguyet'], write: '阝' },
    { id: 'nhucnguyet', han: '肉 → 月', term: 'Bẫy nhục nguyệt', def: '月 trong các chữ chỉ bộ phận cơ thể là biến thể của 肉 (thịt), xếp ở bộ 肉 (6 nét), không phải mặt trăng.', ex: '肝 gan, 胸 ngực, 腦 não, 腹 bụng, 脈 mạch.', counter: '月 thật trong 明, 期, 朝 (liên quan đến mặt trăng, thời gian).', rel: ['bienthe'], write: '肝' },
    { id: 'tradien', han: '查字典', term: 'Tra từ điển', def: 'Theo bộ thủ: xác định bộ → tìm bộ theo số nét → đếm nét phần còn lại → dò chữ. Theo âm: tra vần. Thiều Chửu (tra chữ, xếp theo bộ) và Đào Duy Anh (tra từ ghép, xếp theo âm); công cụ trực tuyến có vẽ chữ.', ex: '撫 → bộ 手 (4 nét) → phần còn lại 無 (12 nét).', counter: 'Từ điển Hán ngữ hiện đại — cho nghĩa mới, dùng giản thể; phải cẩn trọng khi đọc văn cổ.', rel: ['bothu'], write: '典' }
  ],
  drills: [
    { t: 'mcq', ch: '十', q: 'Viết chữ 十 theo đúng bút thuận:', o: ['Sổ trước, ngang sau', 'Ngang trước, sổ sau', 'Tuỳ ý', 'Hai nét cùng lúc'], a: 1, why: 'Quy tắc 1: ngang trước, sổ sau.' },
    { t: 'mcq', ch: '國', q: 'Nét cuối cùng khi viết chữ 國 là:', o: ['Nét sổ trái', 'Nét ngang đóng đáy khung 囗', 'Nét chấm', 'Nét mác'], a: 1, why: '“Vào nhà rồi đóng cửa”: viết khung ba mặt, viết phần trong, cuối cùng đóng nét ngang dưới.' },
    { t: 'mcq', ch: '小', q: 'Chữ 小 viết theo quy tắc nào?', o: ['Trái trước phải sau', 'Giữa trước, hai bên sau', 'Ngoài trước trong sau', 'Trên trước dưới sau'], a: 1, why: 'Nét sổ móc ở giữa viết trước, rồi hai chấm hai bên.' },
    { t: 'mcq', q: 'Hệ thống 214 bộ thủ được định ra trong sách nào, sau đó được Khang Hy tự điển kế thừa?', o: ['Thuyết văn giải tự', 'Tự vựng (Mai Ưng Tộ, đời Minh)', 'Hán thư Nghệ văn chí', 'Từ hải'], a: 1, why: 'Thuyết văn có 540 bộ; Tự vựng (1615) rút gọn còn 214; Khang Hy tự điển (1716) giữ 214.' },
    { t: 'mcq', ch: '陽', q: '阝 bên trái trong chữ 陽 là bộ nào?', o: ['邑 ấp', '阜 phụ (gò đất)', '耳 nhĩ', '卩 tiết'], a: 1, why: '阝 bên trái là 阜 (phụ); bên phải là 邑 (ấp).' },
    { t: 'mcq', ch: '胸', q: '月 trong chữ 胸 (ngực) là:', o: ['Bộ 月 (mặt trăng)', 'Biến thể của bộ 肉 (thịt) — nhục nguyệt', 'Thanh bàng', 'Bộ 舟'], a: 1, why: 'Các chữ chỉ bộ phận cơ thể có 月 là bộ 肉; tra ở bộ 肉 (6 nét).' },
    { t: 'mcq', ch: '聞', q: 'Chữ 聞 (nghe) thuộc bộ nào trong từ điển 214 bộ?', o: ['門', '耳', '口', '日'], a: 1, why: '聞 là hình thanh: 耳 chỉ nghĩa, 門 chỉ âm; bộ thủ là 耳. Tra ở bộ 門 sẽ không thấy.' },
    { t: 'mcq', ch: '撫', q: 'Tra chữ 撫 theo bộ thủ, ta làm thế nào?', o: ['Tìm bộ 無, đếm 3 nét', 'Tìm bộ 手 (扌), rồi tìm nhóm 12 nét (phần 無)', 'Tìm bộ 木', 'Tìm theo tổng số nét ở bộ 一'], a: 1, why: 'Xác định bộ 手 (4 nét), phần còn lại 無 có 12 nét.' },
    { t: 'mcq', q: 'Muốn tra nghĩa của TỪ GHÉP 社稷 (xã tắc), nên dùng:', o: ['Thiều Chửu, Hán Việt tự điển', 'Đào Duy Anh, Hán Việt từ điển', 'Khang Hy tự điển', 'Từ điển giản thể'], a: 1, why: 'Thiều Chửu chủ yếu tra chữ (tự); Đào Duy Anh tra từ (từ ghép Hán Việt), xếp theo âm.' },
    { t: 'tr', src: '五十而知天命', rd: 'Ngũ thập nhi tri thiên mệnh', a: 'Năm mươi tuổi thì biết mệnh trời.', why: 'Tra: 知 (bộ 矢, 8 nét) — biết; 命 (bộ 口, 8 nét) — mệnh; 而: liên từ “thì, mà”.' },
    { t: 'tr', src: '七十而從心所欲，不踰矩。', rd: 'Thất thập nhi tòng tâm sở dục, bất du củ.', a: 'Bảy mươi tuổi thì theo điều lòng muốn mà không vượt khuôn phép.', why: '從 (bộ 彳): theo; 所欲: điều mong muốn (kết cấu 所); 踰 (bộ 足): vượt; 矩 (bộ 矢): thước vuông, khuôn phép.' }
  ],
  socra: ['Cho mình một chữ bạn thấy khó xác định bộ thủ. Ta cùng thử các bước tìm bộ.', 'Vì sao bộ thủ và hình bàng thường trùng nhau, nhưng không phải luôn luôn?', 'Bạn thử giải thích vì sao viết đúng bút thuận lại giúp nhớ chữ lâu hơn.'],
  feynman: 'Hướng dẫn một bạn mới học cách tra một chữ lạ trong Thiều Chửu theo bộ thủ, từng bước, dùng chữ 撫 (hoặc một chữ bạn chọn) làm ví dụ.',
  essay: 'Lập bảng 30 bộ thủ thường gặp nhất mà bạn thấy trong các văn bản của khoá: bộ gốc, biến thể, nghĩa, và hai chữ ví dụ cho mỗi bộ. Đây sẽ là “bảng bộ thủ” riêng của bạn để ôn.',
  exam: {
    points: ['Vĩnh tự bát pháp: chấm, ngang, sổ, móc, hất, phẩy dài, phẩy ngắn, mác', 'Bút thuận: ngang trước sổ sau; phẩy trước mác sau; trên trước dưới sau; trái trước phải sau; ngoài trước trong sau; vào nhà rồi đóng cửa; giữa trước hai bên sau', 'Bộ thủ: Thuyết văn 540 → Tự vựng (1615) 214 → Khang Hy tự điển (1716); xếp theo số nét 1–17', 'Biến thể: 亻 氵 忄 扌 艹 刂 灬 犭 礻 衤 王 辶 攵; 阝 phải = 邑, 阝 trái = 阜', 'Nhục nguyệt: 月 trong 肝 胸 腦 = 肉', 'Bộ thủ ≠ hình bàng trong một số chữ: 聞 (耳), 也 (乙), 為 (爪), 年 (干)', 'Tra theo bộ: bộ → số nét bộ → số nét phần còn lại; Thiều Chửu (chữ), Đào Duy Anh (từ)'],
    qs: ['Trong thời có phần mềm vẽ chữ, còn cần học bộ thủ và tra từ điển giấy không? Vì sao?', 'Bộ thủ giúp gì cho việc học từ vựng, ngoài việc tra từ điển?']
  },
  readings: ['Giáo trình của lớp: phần Bộ thủ và cách tra từ điển', 'Thiều Chửu, Hán Việt tự điển: đọc phần “Bảng bộ thủ” và cách tra ở đầu sách', 'Luyện tập viết: dùng nút ✍️ ở các thẻ chữ trong khoá, mỗi ngày 5 chữ']
};

const HV_AMHV = {
  id: 'hv-amhv', kind: 'lang', short: 'Âm Hán Việt', title: 'Âm Hán Việt', sub: 'Nguồn gốc cách đọc Hán Việt, âm cổ Hán Việt, thanh điệu và bằng – trắc, chữ nhiều âm, đồng âm khác chữ, từ Hán Việt và những lỗi dùng sai', who: 'Phần I · Chữ Hán',
  goals: ['Hiểu âm Hán Việt là gì và hình thành từ đâu (âm Hán đời Đường)', 'Phân biệt âm Hán Việt với âm cổ Hán Việt và Hán Việt Việt hoá', 'Nắm quan hệ thanh điệu Hán Việt với bình – thượng – khứ – nhập, và cách phân bằng – trắc', 'Đọc đúng chữ nhiều âm theo nghĩa; phân biệt chữ đồng âm khác nghĩa', 'Nhận ra và tránh các lỗi dùng từ Hán Việt phổ biến'],
  q: 'Người Bắc Kinh đọc 學 là “xué”, người Quảng Đông đọc “hok”, người Việt đọc “học”. Cách đọc của người Việt từ đâu ra — và vì sao nó lại là một lợi thế lớn khi học Hán văn cổ?',
  context: '<p>Âm Hán Việt là “giọng” mà người Việt dùng để đọc chữ Hán. Nó không phải tiếng Trung, cũng không chỉ là tiếng Việt: nó là một hệ thống đọc riêng, hình thành hơn nghìn năm trước và giữ lại nhiều đặc điểm của tiếng Hán cổ mà chính tiếng Hán hiện đại đã mất. Bài này giúp bạn hiểu hệ thống ấy để <b>đọc đúng</b>, <b>hiểu đúng</b>, và chuẩn bị cho phần thơ Đường (bằng – trắc) sau này.</p>',
  lecture: [
    { h: 'Âm Hán Việt là gì, hình thành từ đâu', html: `<p><b>Âm Hán Việt</b> là cách đọc chữ Hán theo hệ thống ngữ âm của tiếng Việt, mỗi chữ thường ứng với một âm tiết cố định: 學 học, 國 quốc, 人 nhân, 天 thiên.</p>
<p>Theo các nghiên cứu kinh điển (Vương Lực, <i>Hán Việt ngữ nghiên cứu</i>, 1948; Nguyễn Tài Cẩn, <i>Nguồn gốc và quá trình hình thành cách đọc Hán Việt</i>, 1979), cách đọc Hán Việt hình thành chủ yếu từ <b>âm Hán đời Đường</b> (khoảng thế kỷ VIII – X), khi chữ Hán được dạy và học có hệ thống ở Giao Châu. Sau khi Việt Nam độc lập (thế kỷ X), cách đọc này phát triển theo quy luật riêng của tiếng Việt, tách khỏi sự biến đổi của tiếng Hán.</p>
<p>Hệ quả: âm Hán Việt có sự <b>tương ứng có hệ thống</b> với hệ thống âm Hán trung cổ (được ghi trong các vận thư như <i>Thiết vận</i>, <i>Quảng vận</i>). Nó giữ được nhiều đặc điểm mà tiếng Bắc Kinh đã mất, ví dụ các âm cuối -p, -t, -c: 法 pháp, 日 nhật, 國 quốc (tiếng Bắc Kinh: fǎ, rì, guó — mất âm cuối). Vì thế âm Hán Việt là một “công cụ” tốt để đọc thơ cổ và hiểu luật thơ.</p>` },
    { h: 'Ba lớp: cổ Hán Việt, Hán Việt, Hán Việt Việt hoá', html: `<p>Không phải mọi từ gốc Hán trong tiếng Việt đều đọc theo âm Hán Việt chuẩn. Có thể phân ba lớp:</p>
<ul><li><b>Âm cổ Hán Việt</b> (tiền Hán Việt): những từ vào tiếng Việt <b>trước</b> đời Đường, đã Việt hoá sâu đến mức người Việt cảm thấy là từ thuần Việt:<br>房 phòng → <b>buồng</b>; 鏡 kính → <b>gương</b>; 寡 quả → <b>goá</b>; 味 vị → <b>mùi</b>; 舞 vũ → <b>múa</b>; 帆 phàm → <b>buồm</b>; 半 bán → <b>nửa</b>.</li>
<li><b>Âm Hán Việt</b> (chuẩn): cách đọc hệ thống hình thành từ đời Đường — cách đọc dùng khi đọc văn bản Hán văn.</li>
<li><b>Hán Việt Việt hoá</b>: những từ Hán Việt về sau bị đọc chệch theo thói quen tiếng Việt: 符 phù → <b>bùa</b>; 匙 thi → <b>thìa</b>.</li></ul>
<p>Khi đọc Hán văn, luôn dùng âm <b>Hán Việt chuẩn</b>. Nhưng biết hai lớp kia giúp bạn thấy những cặp từ “anh em” trong tiếng Việt (buồng – phòng, gương – kính, mùi – vị) và hiểu chiều sâu lịch sử của tiếng mẹ đẻ.</p>` },
    { h: 'Thanh điệu: bình – thượng – khứ – nhập và bằng – trắc', html: `<p>Tiếng Hán trung cổ có bốn <b>thanh</b>: <b>bình</b> (平), <b>thượng</b> (上), <b>khứ</b> (去), <b>nhập</b> (入); mỗi thanh lại chia âm (cao) và dương (thấp). Âm Hán Việt tương ứng khá đều đặn:</p>
<table class="ac-tbl"><tr><th>Thanh trung cổ</th><th>Thanh Hán Việt</th><th>Ví dụ</th></tr>
<tr><td>Bình</td><td>ngang, huyền</td><td>天 thiên, 人 nhân, 山 sơn, 年 niên</td></tr>
<tr><td>Thượng</td><td>hỏi, ngã</td><td>海 hải, 草 thảo, 馬 mã, 五 ngũ</td></tr>
<tr><td>Khứ</td><td>sắc, nặng</td><td>去 khứ, 樹 thụ, 夜 dạ, 地 địa</td></tr>
<tr><td>Nhập</td><td>sắc, nặng (với âm cuối -p, -t, -c, -ch)</td><td>法 pháp, 日 nhật, 國 quốc, 學 học, 石 thạch</td></tr></table>
<p>Trong thơ Đường luật, các thanh được chia thành hai nhóm:</p>
<ul><li><b>Bằng</b> (平): thanh bình → trong âm Hán Việt là <b>không dấu (ngang) và huyền</b>.</li>
<li><b>Trắc</b> (仄): thanh thượng, khứ, nhập → trong âm Hán Việt là <b>hỏi, ngã, sắc, nặng</b>.</li></ul>
<p>Nhờ sự tương ứng này, người Việt chỉ cần nhìn dấu thanh của âm Hán Việt là biết chữ đó bằng hay trắc — một lợi thế lớn khi học luật thơ (bài thơ Đường ở Phần VI). Ví dụ câu 床前明月光 (sàng tiền minh nguyệt quang): sàng (B) tiền (B) minh (B) nguyệt (T) quang (B).</p>` },
    { h: 'Một chữ nhiều âm, mỗi âm một nghĩa', html: `<p>Một số chữ có <b>nhiều âm Hán Việt</b>, mỗi âm ứng với một nghĩa hoặc một từ loại (hiện tượng <b>phá âm</b> — đổi âm để phân biệt nghĩa; đã giới thiệu ở bài 8). Đọc sai âm là hiểu sai nghĩa:</p>
<table class="ac-tbl"><tr><th>Chữ</th><th>Các âm và nghĩa</th><th>Ví dụ</th></tr>
<tr><td>樂</td><td>nhạc (âm nhạc) · lạc (vui) · nhạo (ưa thích)</td><td>音樂 âm nhạc · 快樂 khoái lạc · 智者樂水 trí giả nhạo thuỷ</td></tr>
<tr><td>說</td><td>thuyết (nói) · duyệt (vui = 悅) · thuế (du thuyết)</td><td>學說 · 不亦說乎 · 遊說</td></tr>
<tr><td>行</td><td>hành (đi, làm) · hàng (hàng lối) · hạnh (nết)</td><td>行人 · 行列 · 品行 phẩm hạnh</td></tr>
<tr><td>惡</td><td>ác (xấu) · ố (ghét) · ô (sao, đâu — nghi vấn)</td><td>善惡 · 好惡 hiếu ố · 惡乎</td></tr>
<tr><td>好</td><td>hảo (tốt) · hiếu (ưa thích)</td><td>好人 · 好學 hiếu học</td></tr>
<tr><td>長</td><td>trường (dài) · trưởng (lớn, đứng đầu)</td><td>長江 · 校長</td></tr>
<tr><td>重</td><td>trọng (nặng) · trùng (lặp lại)</td><td>重要 · 重陽 trùng dương</td></tr>
<tr><td>易</td><td>dịch (thay đổi) · dị (dễ)</td><td>易經 · 容易 dung dị</td></tr>
<tr><td>見</td><td>kiến (thấy) · hiện (hiện ra)</td><td>見聞 · 見龍在田 (Kinh Dịch: rồng hiện ở ruộng)</td></tr>
<tr><td>王</td><td>vương (vua) · vượng (làm vua, cai trị)</td><td>王道 · 保民而王 (bảo dân nhi vượng)</td></tr></table>
<p>Thiều Chửu luôn ghi rõ “một âm là …” cho các chữ này. Khi gặp chữ quen mà nghĩa thông thường không hợp ngữ cảnh, hãy nghĩ ngay: <b>có thể chữ này đang đọc âm khác</b>.</p>` },
    { h: 'Đồng âm khác chữ', html: `<p>Ngược lại với trường hợp trên, rất nhiều chữ <b>khác nhau</b> lại có <b>cùng một âm Hán Việt</b>. Hệ thống âm Hán Việt có ít âm tiết hơn số chữ, nên đồng âm là rất phổ biến:</p>
<ul><li><b>đồng</b>: 同 (cùng), 銅 (đồng — kim loại), 童 (trẻ con), 桐 (cây ngô đồng), 瞳 (con ngươi).</li>
<li><b>công</b>: 公 (chung, ông), 功 (công lao), 工 (thợ, việc), 攻 (đánh).</li>
<li><b>kỳ</b>: 其 (ấy), 期 (hẹn, thời kỳ), 旗 (cờ), 奇 (lạ), 棋 (cờ — trò chơi).</li>
<li><b>thế</b>: 世 (đời), 勢 (thế lực), 替 (thay).</li></ul>
<p>Hệ quả: <b>âm Hán Việt không đủ để xác định nghĩa</b>; phải nhìn chữ. Đây là lý do “đồng chí”, “nhi đồng”, “đồng tiền” có chữ “đồng” khác hẳn nhau (同志, 兒童, 銅錢). Khi học từ Hán Việt, hãy cố nhớ <b>chữ Hán</b> của từng yếu tố — nhiều nhầm lẫn sẽ tự biến mất.</p>` },
    { h: 'Từ Hán Việt trong tiếng Việt và những lỗi dùng sai', html: `<p>Từ Hán Việt chiếm một phần rất lớn trong vốn từ tiếng Việt (thường được ước tính khoảng 60%, cao hơn nữa trong lĩnh vực chính trị, khoa học, học thuật). Hiểu nghĩa từng chữ giúp dùng từ chính xác. Một số lỗi phổ biến do không hiểu chữ:</p>
<table class="ac-tbl"><tr><th>Dùng sai</th><th>Đúng</th><th>Giải thích</th></tr>
<tr><td>“yếu điểm” = điểm yếu</td><td>yếu điểm = điểm quan trọng</td><td>要點: 要 yếu = quan trọng (như “trọng yếu”), không phải “yếu đuối”</td></tr>
<tr><td>“thăm quan”</td><td>tham quan</td><td>參觀: 參 tham = dự vào, 觀 quan = xem</td></tr>
<tr><td>“sát nhập”</td><td>sáp nhập</td><td>插入: 插 sáp = cắm vào</td></tr>
<tr><td>“bàng quang” (thờ ơ)</td><td>bàng quan</td><td>旁觀: đứng bên cạnh mà xem; 膀胱 bàng quang là bọng đái</td></tr>
<tr><td>“tuyệt cảnh” = cảnh đẹp</td><td>tuyệt cảnh = tình thế tuyệt vọng / chốn cách biệt</td><td>絕境: 絕 = dứt, cùng; cảnh đẹp là “tuyệt sắc”, “thắng cảnh”</td></tr>
<tr><td>“cứu cánh” = cứu giúp</td><td>cứu cánh = mục đích cuối cùng</td><td>究竟: 究 = xét đến cùng, 竟 = cuối cùng</td></tr></table>
<p>Ngược lại, có những trường hợp tiếng Việt đã chấp nhận nghĩa mới (từ được dùng theo thói quen đến mức thành chuẩn). Thái độ đúng: hiểu chữ Hán để <b>biết nghĩa gốc</b>, rồi tôn trọng cách dùng hiện hành của tiếng Việt khi viết tiếng Việt.</p>` }
  ],
  texts: [
    { title: 'Bằng – trắc trong một bài thơ quen thuộc', src: 'Lý Bạch, Tĩnh dạ tứ (thơ Đường)', lang: 'zh-TW',
      orig: '床前明月光，\n疑是地上霜。\n舉頭望明月，\n低頭思故鄉。',
      reading: 'Sàng tiền minh nguyệt quang,\nNghi thị địa thượng sương.\nCử đầu vọng minh nguyệt,\nĐê đầu tư cố hương.',
      vi: 'Trước giường ánh trăng sáng,\nNgỡ là sương trên mặt đất.\nNgẩng đầu nhìn trăng sáng,\nCúi đầu nhớ quê nhà.',
      notes: [['床 sàng', 'giường (cũng có thuyết là thành giếng) — bằng'], ['月 nguyệt', 'thanh nhập (âm cuối -t) → trắc'], ['疑 nghi', 'ngờ, ngỡ — bằng'], ['是 thị', 'ở đây gần nghĩa “là” (thơ Đường, đã muộn hơn Tiên Tần) — trắc'], ['霜 sương', 'bằng'], ['舉 cử', 'giơ lên, ngẩng — trắc (thượng thanh)'], ['望 vọng', 'trông — trắc (khứ thanh)'], ['低 đê', 'cúi — bằng'], ['故鄉 cố hương', 'quê cũ — 故 trắc, 鄉 bằng']],
      guide: ['Đánh dấu B (bằng) / T (trắc) cho từng chữ trong bốn câu, chỉ dựa vào dấu thanh của âm Hán Việt.', 'Chữ 是 ở đây có nghĩa gần “là”. Điều đó có mâu thuẫn với bài Động từ (是 thời Tiên Tần là đại từ) không? (Gợi ý: Lý Bạch sống thời nào?)'],
      comment: '<p>Bài thơ ai cũng thuộc trở thành bài tập thanh điệu: chỉ cần nhìn dấu của âm Hán Việt — <b>không dấu, huyền → bằng; hỏi, ngã, sắc, nặng → trắc</b>. Câu đầu: sàng (B) tiền (B) minh (B) nguyệt (T) quang (B). Chữ 月 nguyệt kết thúc bằng -t, là thanh nhập → trắc; tiếng Bắc Kinh đọc “yuè”, mất âm cuối — người Bắc Kinh phải học thuộc chữ nào là nhập thanh, còn người Việt nhìn dấu là biết.</p><p>Chữ <b>是</b> trong thơ Đường đã gần nghĩa hệ từ “là” — đúng với bài 11: hệ từ 是 phát triển dần từ đời Hán trở đi. Nghĩa của chữ thay đổi theo thời đại: luôn để ý văn bản thuộc thời nào.</p>' },
    { title: 'Chữ nhiều âm: 樂 và 王', src: 'Luận ngữ 6.23 · Ung dã; Mạnh Tử · Lương Huệ vương thượng (trích)', lang: 'zh-TW',
      orig: '子曰：「知者樂水，仁者樂山。知者動，仁者靜。知者樂，仁者壽。」\n……\n保民而王，莫之能禦也。',
      reading: 'Tử viết: “Trí giả nhạo thuỷ, nhân giả nhạo sơn. Trí giả động, nhân giả tĩnh. Trí giả lạc, nhân giả thọ.”\n……\nBảo dân nhi vượng, mạc chi năng ngự dã.',
      vi: 'Khổng Tử nói: “Người trí thích nước, người nhân thích núi. Người trí động, người nhân tĩnh. Người trí vui, người nhân sống lâu.”\n……\nBảo vệ dân mà làm vua (thiên hạ), thì không ai ngăn được.',
      notes: [['知 = 智 trí', 'thông giả (bài 3)'], ['樂 nhạo', 'động từ: ưa thích (hai lần đầu)'], ['樂 lạc', 'hình dung từ: vui (lần thứ ba)'], ['壽 thọ', 'sống lâu'], ['王 vượng', 'động từ: làm vua, thống nhất thiên hạ (không đọc “vương”)'], ['莫之能禦 mạc chi năng ngự', 'không ai ngăn được (tân ngữ 之 đảo trước động từ trong câu phủ định — bài 24)']],
      guide: ['Chữ 樂 xuất hiện ba lần với hai âm khác nhau. Lần nào đọc “nhạo”, lần nào đọc “lạc”? Dựa vào đâu?', '王 trong 保民而王 đứng ở vị trí nào trong câu? Vì sao phải đọc “vượng”?'],
      comment: '<p>Chương 6.23 là ví dụ đẹp nhất cho chữ nhiều âm: <b>樂水, 樂山</b> — 樂 đứng trước tân ngữ (水, 山) nên là động từ “ưa thích”, đọc <b>nhạo</b>; <b>知者樂</b> — 樂 đứng cuối làm vị ngữ hình dung từ “vui”, đọc <b>lạc</b>. Vị trí trong câu quyết định từ loại, từ loại quyết định âm đọc. Thêm vào đó 知 đọc là <b>trí</b> (thông giả). Một câu ngắn mà đọc sai ba chữ là chuyện thường gặp!</p><p><b>王</b> trong 保民而王 là động từ (làm vua), nhiều sách chú âm <b>vượng</b>. Trong thực tế đọc ở Việt Nam, nhiều người vẫn đọc “vương”; khi làm bài, hãy ghi chú nghĩa động từ để thể hiện bạn hiểu.</p>' },
    { title: 'Anh em trong tiếng Việt: âm cổ Hán Việt', src: 'Bảng đối chiếu (không phải văn bản cổ)', lang: 'zh-TW',
      orig: '房　鏡　寡　味　舞　帆　半',
      reading: 'phòng · kính · quả · vị · vũ · phàm · bán',
      vi: 'buồng · gương · goá · mùi · múa · buồm · nửa',
      notes: [['房 phòng / buồng', 'phòng ngủ — buồng ngủ'], ['鏡 kính / gương', 'kính (mắt kính) — gương soi'], ['寡 quả / goá', 'quả phụ — goá bụa'], ['味 vị / mùi', 'hương vị — mùi'], ['舞 vũ / múa', 'vũ điệu — múa'], ['帆 phàm / buồm', 'phàm (cánh buồm) — buồm'], ['半 bán / nửa', 'bán cầu — nửa']],
      guide: ['Mỗi cặp: từ Hán Việt (cột giữa) và từ cổ Hán Việt (cột cuối) có dùng thay nhau được không? Khác nhau ở sắc thái nào?', 'Bạn có biết thêm cặp nào tương tự không?'],
      comment: '<p>Đây không phải văn bản cổ mà là một bảng đối chiếu để thấy <b>hai lớp</b> từ gốc Hán trong tiếng Việt. Lớp cổ Hán Việt (buồng, gương, goá, mùi, múa, buồm, nửa) vào tiếng Việt từ rất sớm và đã hoà hẳn vào lớp từ thường ngày; lớp Hán Việt (phòng, kính, quả, vị, vũ, phàm, bán) đi vào sau qua con đường sách vở, thường mang sắc thái trang trọng, dùng trong từ ghép.</p><p>Khi đọc Hán văn, luôn đọc theo âm <b>Hán Việt</b> (cột giữa). Biết cột cuối là để hiểu tiếng Việt của chính mình sâu hơn.</p>' }
  ],
  concepts: [
    { id: 'amhv', han: '漢越音', term: 'Âm Hán Việt', def: 'Cách đọc chữ Hán theo hệ thống ngữ âm tiếng Việt, hình thành chủ yếu từ âm Hán đời Đường (thế kỷ VIII–X); tương ứng có hệ thống với âm Hán trung cổ, giữ được âm cuối -p, -t, -c.', ex: '法 pháp, 日 nhật, 國 quốc (Bắc Kinh: fǎ, rì, guó).', counter: 'Âm cổ Hán Việt (buồng, gương) — lớp vào trước đời Đường, đã Việt hoá sâu.', rel: ['cohv', 'bangtrac'], write: '音' },
    { id: 'cohv', han: '古漢越音', term: 'Ba lớp: cổ Hán Việt, Hán Việt, Hán Việt Việt hoá', def: 'Cổ Hán Việt: vào trước đời Đường, cảm nhận như thuần Việt (buồng, gương, goá, mùi, múa). Hán Việt chuẩn: dùng để đọc văn bản. Hán Việt Việt hoá: đọc chệch về sau (bùa ← phù).', ex: '房 phòng / buồng; 鏡 kính / gương; 符 phù / bùa.', counter: 'Từ thuần Việt không có gốc Hán (ăn, uống, đi).', rel: ['amhv'], write: '鏡' },
    { id: 'bangtrac', han: '平仄', term: 'Thanh điệu và bằng – trắc', def: 'Bình → ngang, huyền; thượng → hỏi, ngã; khứ → sắc, nặng; nhập (âm cuối -p, -t, -c, -ch) → sắc, nặng. Bằng = ngang, huyền; trắc = hỏi, ngã, sắc, nặng.', ex: '床前明月光: B B B T B.', counter: 'Thanh điệu Bắc Kinh hiện đại — nhập thanh đã tan vào các thanh khác, không nhìn được bằng trắc.', rel: ['amhv'], write: '平仄' },
    { id: 'nhieuam', han: '一字多音', term: 'Chữ nhiều âm', def: 'Một chữ có nhiều âm Hán Việt, mỗi âm một nghĩa hoặc từ loại; vị trí trong câu quyết định từ loại, từ loại quyết định âm.', ex: '樂 nhạc / lạc / nhạo; 惡 ác / ố / ô; 見 kiến / hiện; 王 vương / vượng.', counter: 'Chữ đồng âm khác chữ (同, 銅, 童 đều đọc “đồng”) — nhiều chữ một âm.', rel: ['dongam'], write: '樂' },
    { id: 'dongam', han: '同音異字', term: 'Đồng âm khác chữ và lỗi dùng từ Hán Việt', def: 'Nhiều chữ khác nhau cùng một âm Hán Việt, nên âm không đủ xác định nghĩa — phải nhớ chữ. Không hiểu chữ dẫn đến lỗi dùng từ (yếu điểm, thăm quan, sát nhập, bàng quang…).', ex: '同志 đồng chí / 兒童 nhi đồng / 銅錢 đồng tiền; 要點 yếu điểm = điểm quan trọng.', counter: 'Chữ nhiều âm (một chữ nhiều âm) — hiện tượng ngược lại.', rel: ['nhieuam'], write: '同' }
  ],
  drills: [
    { t: 'mcq', q: 'Âm Hán Việt hình thành chủ yếu từ âm Hán thời kỳ nào?', o: ['Thời Tiên Tần', 'Đời Đường (khoảng thế kỷ VIII – X)', 'Đời Thanh', 'Thế kỷ XX'], a: 1, why: 'Theo Vương Lực, Nguyễn Tài Cẩn: chủ yếu từ âm Hán đời Đường.' },
    { t: 'mcq', ch: '鏡', q: '“Gương” là âm gì của chữ 鏡 (kính)?', o: ['Âm Hán Việt chuẩn', 'Âm cổ Hán Việt', 'Âm Bắc Kinh', 'Từ thuần Việt không liên quan'], a: 1, why: 'Gương là lớp cổ Hán Việt, vào tiếng Việt trước đời Đường, đã Việt hoá sâu.' },
    { t: 'mcq', q: 'Trong thơ Đường, những thanh nào của âm Hán Việt là BẰNG?', o: ['Sắc, nặng', 'Hỏi, ngã', 'Không dấu (ngang) và huyền', 'Huyền và nặng'], a: 2, why: 'Bằng (thanh bình) = ngang, huyền; trắc = hỏi, ngã, sắc, nặng.' },
    { t: 'mcq', ch: '月', q: 'Chữ 月 (nguyệt) thuộc thanh nào, bằng hay trắc?', o: ['Bình — bằng', 'Nhập (âm cuối -t) — trắc', 'Thượng — trắc', 'Khứ — bằng'], a: 1, why: 'Âm cuối -t → thanh nhập → trắc.' },
    { t: 'mcq', ch: '樂', q: 'Trong 知者樂水, chữ 樂 đọc là:', o: ['nhạc', 'lạc', 'nhạo', 'lạo'], a: 2, why: 'Đứng trước tân ngữ 水 → động từ “ưa thích” → nhạo.' },
    { t: 'mcq', ch: '好學', q: '好學 đọc đúng là:', o: ['hảo học', 'hiếu học', 'hảo hạc', 'hiếu hạc'], a: 1, why: '好 khi là động từ “ưa thích” đọc hiếu: hiếu học = ham học.' },
    { t: 'mcq', ch: '惡', q: '惡 trong 好惡 (hiếu ố — ưa ghét) đọc là:', o: ['ác', 'ố', 'ô', 'ốc'], a: 1, why: '惡 là động từ “ghét” → đọc ố.' },
    { t: 'mcq', q: '“Yếu điểm” (要點) đúng nghĩa là:', o: ['Điểm yếu', 'Điểm quan trọng', 'Điểm trung bình', 'Điểm cuối'], a: 1, why: '要 yếu = quan trọng (trọng yếu, yếu tố); “điểm yếu” là nhược điểm.' },
    { t: 'mcq', q: 'Viết đúng: “Hai công ty ___ thành một.”', o: ['sát nhập', 'sáp nhập', 'xác nhập', 'sát nhặp'], a: 1, why: 'Sáp nhập 插入 — 插 sáp = cắm vào, gộp vào.' },
    { t: 'tr', src: '舉頭望明月，低頭思故鄉。', rd: 'Cử đầu vọng minh nguyệt, đê đầu tư cố hương.', a: 'Ngẩng đầu nhìn trăng sáng, cúi đầu nhớ quê nhà.', why: '舉: giơ lên; 望: trông; 低: cúi; 思: nhớ; 故鄉: quê cũ (định ngữ 故 đứng trước).' },
    { t: 'tr', src: '知者樂水，仁者樂山。', rd: 'Trí giả nhạo thuỷ, nhân giả nhạo sơn.', a: 'Người trí thích nước, người nhân thích núi.', why: '知 = 智 (trí); 樂 đọc nhạo = ưa thích; 者: người.' }
  ],
  socra: ['Cho mình một từ Hán Việt bạn thường dùng mà bạn nghi là đang dùng sai nghĩa. Ta cùng tra chữ Hán của nó nhé.', 'Vì sao người Việt nhìn dấu thanh là biết chữ bằng hay trắc, còn người Bắc Kinh thì không?', 'Bạn thử giải thích vì sao 樂 trong 知者樂水 đọc “nhạo”, còn trong 知者樂 đọc “lạc”.'],
  feynman: 'Giải thích cho một bạn cùng lớp cách xác định bằng – trắc của một chữ chỉ bằng âm Hán Việt, và vì sao điều đó quan trọng khi học thơ Đường.',
  essay: 'Sưu tầm 10 từ Hán Việt dễ dùng sai (ngoài bài): ghi chữ Hán, nghĩa từng chữ, nghĩa đúng của từ, và một câu ví dụ dùng đúng. Kiểm tra bằng Thiều Chửu và Đào Duy Anh.',
  exam: {
    points: ['Âm Hán Việt: cách đọc chữ Hán theo hệ thống âm tiếng Việt, hình thành chủ yếu từ âm Hán đời Đường (Vương Lực 1948; Nguyễn Tài Cẩn 1979)', 'Giữ âm cuối -p, -t, -c: 法 pháp, 日 nhật, 國 quốc', 'Ba lớp: cổ Hán Việt (buồng, gương, goá, mùi, múa, buồm, nửa) — Hán Việt chuẩn — Hán Việt Việt hoá (bùa)', 'Bình → ngang, huyền; thượng → hỏi, ngã; khứ → sắc, nặng; nhập → sắc, nặng (-p -t -c -ch)', 'Bằng = ngang, huyền; trắc = hỏi, ngã, sắc, nặng', 'Chữ nhiều âm: 樂 nhạc/lạc/nhạo, 說, 行, 惡 ác/ố/ô, 好 hảo/hiếu, 長, 重, 易, 見, 王 vương/vượng', 'Đồng âm khác chữ: 同 銅 童; 公 功 工 攻', 'Lỗi từ Hán Việt: yếu điểm, tham quan, sáp nhập, bàng quan, cứu cánh'],
    qs: ['Âm Hán Việt có phải là “tiếng Trung đọc kiểu Việt” không? Lập luận bằng các đặc điểm đã học.', 'Khi tiếng Việt đã dùng một từ Hán Việt theo nghĩa mới (khác nghĩa gốc), nên “sửa” lại hay chấp nhận?']
  },
  readings: ['Giáo trình của lớp: phần Âm Hán Việt', 'Nguyễn Tài Cẩn — Nguồn gốc và quá trình hình thành cách đọc Hán Việt (đọc phần mở đầu)', 'Thiều Chửu: tra 樂, 惡, 見, 王 và đọc các mục “một âm là…”']
};

const HV_DAITU = {
  id: 'hv-daitu', kind: 'lang', short: 'Đại từ', title: 'Đại từ', sub: 'Định nghĩa, ba loại: nhân xưng (ba ngôi, khiêm xưng – tôn xưng), chỉ thị, nghi vấn; 之 và 其 khác nhau thế nào; đại từ nghi vấn làm tân ngữ đứng trước động từ', who: 'Phần III · Ngữ pháp từ loại: thực từ',
  goals: ['Phát biểu định nghĩa đại từ theo giáo trình và kể ba loại', 'Thuộc bảng đại từ nhân xưng ba ngôi (吾 我 余 予 朕 / 汝 爾 若 而 / 之 其 彼) và các cách khiêm xưng, tôn xưng', 'Phân biệt chức năng của 之 (chỉ làm tân ngữ) và 其 (định ngữ “của nó” hoặc chủ ngữ của cụm chủ – vị)', 'Nhận diện đại từ chỉ thị gần – xa (此 斯 是 茲 / 彼 夫) và phiếm chỉ (或, 莫)', 'Nhận diện đại từ nghi vấn và quy tắc đảo: đại từ nghi vấn làm tân ngữ đứng trước động từ (吾誰欺)'],
  q: 'Tiếng Việt có “tôi, tao, tớ, mình, em, con, cháu, bản thân…”, chọn chữ nào tuỳ người nghe. Hán văn cổ cũng vậy: vua xưng 朕, bề tôi xưng 臣, người khiêm tốn xưng 愚. Vậy làm sao biết một chữ trong câu đang “thay thế” cho ai?',
  context: '<p>Đại từ là thực từ thứ tư trong bốn thực từ cơ bản của giáo trình (danh từ, hình dung từ, động từ, đại từ). Đề thi rất hay hỏi: <b>phân loại một đại từ trong câu</b>, <b>chỉ ra nó thay thế cho ai/cái gì</b>, và <b>giải thích trật tự đảo</b> của đại từ nghi vấn. Bài này đi đúng khung slide của cô, rồi mở rộng bằng bảng tổng hợp và ví dụ kinh điển.</p>',
  lecture: [
    { h: '📋 Theo bài giảng trên lớp', html: `<p><b>Đại từ 代詞 — định nghĩa:</b> Đại từ là từ dùng để <b>thay thế cho tên gọi trực tiếp của các sự vật</b> (vì lí do không tiện lặp lại hoặc không thể nói ra).</p>
<p>⇨ Đại từ có thể thay thế cho <b>một từ / cụm từ / câu</b>.</p>
<p><b>Phân loại:</b></p><ul><li>Đại từ <b>nhân xưng</b>: thay thế cho người.</li><li>Đại từ <b>chỉ thị</b>.</li><li>Đại từ <b>nghi vấn</b>.</li></ul>
<p><b>Đại từ nhân xưng — ngôi thứ ba (tha xưng):</b> <i>chi</i> 之, <i>kì</i> 其, <i>bỉ</i> 彼.</p>
<ul><li>學而時習<b>之</b>，不亦說乎 (Luận ngữ) — <i>Học nhi thời tập chi, bất diệc duyệt hồ?</i> — Học rồi luyện tập cái đã học, chẳng vui lắm sao? (之 thay cho “điều đã học”)</li>
<li><b>彼</b>智窮而力盡，束手待亡 (Bình Ngô đại cáo) — <i>Bỉ trí cùng nhi lực tận, thúc thủ đãi vong</i> — Chúng đã trí cùng lực tận, trói tay chờ chết. (彼 thay cho quân giặc)</li></ul>` },
    { h: 'Đại từ nhân xưng: bảng ba ngôi', html: `<table class="ac-tbl"><tr><th>Ngôi</th><th>Chữ</th><th>Ví dụ</th><th>Lưu ý</th></tr>
<tr><td><b>Ngôi 1</b> (tự xưng)</td><td>吾 ngô, 我 ngã, 余/予 dư, 朕 trẫm</td><td><b>吾</b>日三省<b>吾</b>身 (Luận ngữ 1.4)<br>三人行，必有<b>我</b>師焉 (7.22)<br>天生德於<b>予</b> (7.23)</td><td>朕: thời Tiên Tần ai cũng dùng được (朕皇考曰伯庸 — Ly tao); từ Tần Thuỷ Hoàng chỉ vua được xưng.</td></tr>
<tr><td><b>Ngôi 2</b> (đối xưng)</td><td>汝/女 nhữ, 爾 nhĩ, 若 nhược, 而 nhi</td><td>賜也，<b>爾</b>愛其羊，我愛其禮 (3.17)<br><b>汝</b>心之固，固不可徹 (Liệt Tử, Ngu công)<br><b>若</b>為庸耕，何富貴也 (Sử ký, Trần Thiệp)</td><td>Khi gặp 女, 若, 而 phải xét ngữ cảnh: 女 cũng là “con gái”, 若 cũng là “nếu/như”, 而 thường là liên từ.</td></tr>
<tr><td><b>Ngôi 3</b> (tha xưng)</td><td>之 chi, 其 kì, 彼 bỉ</td><td>學而時習<b>之</b><br>工欲善<b>其</b>事，必先利<b>其</b>器 (15.10)<br><b>彼</b>智窮而力盡</td><td>Văn ngôn Tiên Tần <b>không có</b> đại từ ngôi 3 chuyên làm chủ ngữ như 他 hiện đại; 彼 vốn là chỉ thị “kia”.</td></tr></table>
<p><b>Số nhiều</b>: không biến hình; thêm 等, 輩, 儕, 曹 (吾儕 — bọn ta; 爾曹 — bọn bay) hoặc hiểu theo ngữ cảnh.</p>` },
    { h: '之 và 其: hai chữ hay ra đề nhất', html: `<table class="ac-tbl"><tr><th></th><th>之 chi</th><th>其 kì</th></tr>
<tr><td>Chức năng khi là đại từ ngôi 3</td><td><b>Chỉ làm tân ngữ</b> (sau động từ hoặc giới từ)</td><td><b>Định ngữ</b> “của nó, của họ, của mình”, hoặc <b>chủ ngữ của một cụm chủ – vị</b> làm thành phần câu</td></tr>
<tr><td>Ví dụ</td><td>愛<b>之</b> — yêu nó; 學而時習<b>之</b></td><td>工欲善<b>其</b>事 — muốn làm tốt việc <b>của mình</b>; 吾知<b>其</b>能也 — ta biết <b>nó</b> làm được (其 là chủ ngữ của cụm 其能)</td></tr>
<tr><td>Không làm được</td><td>Không làm chủ ngữ, không làm định ngữ</td><td>Không làm chủ ngữ của cả câu độc lập (thời Tiên Tần)</td></tr>
<tr><td>Nghĩa khác (không phải đại từ)</td><td>Trợ từ kết cấu “của” (吾<b>之</b>身), trợ từ thủ tiêu tính độc lập câu (汝心<b>之</b>固), động từ “đi” (吾欲<b>之</b>南海)</td><td>Phó từ ngữ khí: chắc là, há (<b>其</b>如土石何 — biết làm sao với đất đá?)</td></tr></table>
<p><b>Cách làm bài khi gặp 之</b>: hỏi lần lượt — (1) đứng sau động từ/giới từ, thay cho người/vật đã nói? → đại từ; (2) đứng giữa hai danh từ/định ngữ và trung tâm? → trợ từ “của”; (3) đứng giữa chủ ngữ và vị ngữ của một cụm? → trợ từ; (4) đứng một mình như động từ, sau nó là nơi chốn? → động từ “đi”. (Phần trợ từ học kỹ ở bài 19.)</p>` },
    { h: 'Khiêm xưng và tôn xưng', html: `<p>Trong giao tiếp lễ nghi, người xưa thường <b>dùng danh từ thay đại từ</b> để tỏ khiêm tốn (với mình) hoặc kính trọng (với người). Đề thi hay yêu cầu “xác định từ xưng hô và sắc thái”.</p>
<table class="ac-tbl"><tr><th>Khiêm xưng (tự hạ mình)</th><th>Tôn xưng (gọi người khác)</th></tr>
<tr><td>臣 thần (bề tôi), 僕 bộc (kẻ hầu), 愚 ngu (kẻ ngu), 妾 thiếp (phụ nữ), 小人 tiểu nhân; vua tự xưng 寡人 quả nhân (người ít đức), 孤 cô, 不穀 bất cốc</td><td>子 tử (thầy, ngài), 君 quân (ông, ngài), 公 công, 先生 tiên sinh, 足下 túc hạ (bạn bè), 陛下 bệ hạ (vua), 大王 đại vương</td></tr></table>
<p>例: <b>臣</b>活之 — thần đã cứu sống ông ấy (Trương Lương nói với Lưu Bang); <b>君</b>為我呼入 — ngài vì tôi gọi ông ấy vào (đã gặp ở bài Danh từ).</p>
<p>Chú ý dịch: 子曰 — “Khổng Tử nói” (子 là tôn xưng “thầy”), không dịch là “con nói”.</p>` },
    { h: 'Đại từ chỉ thị: gần, xa, phiếm chỉ', html: `<table class="ac-tbl"><tr><th>Loại</th><th>Chữ</th><th>Ví dụ</th></tr>
<tr><td>Chỉ <b>gần</b> (này, đây)</td><td>此 thử, 斯 tư, 是 thị, 茲 tư</td><td><b>此</b>天之亡我，非戰之罪也 (Sử ký, Hạng Vũ) — đây là trời diệt ta…<br>逝者如<b>斯</b>夫 (9.17) — trôi đi như thế này ư!<br><b>是</b>可忍也，孰不可忍也 (3.1) — điều này mà nhẫn được thì điều gì không nhẫn được?</td></tr>
<tr><td>Chỉ <b>xa</b> (kia, ấy)</td><td>彼 bỉ, 夫 phù</td><td>知<b>彼</b>知己 — biết người biết ta (Tôn Tử); <b>夫</b>執輿者為誰 — người cầm cương kia là ai (18.6)</td></tr>
<tr><td><b>Phiếm chỉ</b> (không xác định)</td><td>或 hoặc (có người, có cái), 莫 mạc (không ai, không cái gì)</td><td><b>或</b>百步而後止，<b>或</b>五十步而後止 (Mạnh Tử) — có kẻ chạy trăm bước mới dừng, có kẻ năm mươi bước mới dừng<br><b>莫</b>己知也 (Luận ngữ 14.39) — không ai biết mình</td></tr></table>
<p><b>Bẫy</b>: 是 thời Tiên Tần chủ yếu là đại từ chỉ thị “này, điều này”, <b>chưa phải hệ từ “là”</b> (nhớ bài Động từ). 是 trong 是可忍也 làm chủ ngữ “điều này”.</p>` },
    { h: 'Đại từ nghi vấn và quy tắc đảo tân ngữ', html: `<table class="ac-tbl"><tr><th>Hỏi về</th><th>Chữ</th><th>Ví dụ</th></tr>
<tr><td>Người</td><td>誰 thuỳ, 孰 thục</td><td><b>孰</b>為夫子 — ai là thầy? (18.7)</td></tr>
<tr><td>Sự vật, nguyên nhân</td><td>何 hà, 奚 hề, 胡 hồ, 曷 hạt</td><td><b>何</b>陋之有 — có gì là quê mùa (Lậu thất minh)</td></tr>
<tr><td>Nơi chốn</td><td>安 an, 焉 yên, 惡 ô</td><td>沛公<b>安</b>在 — Bái công ở đâu? (Sử ký)</td></tr></table>
<p><b>Quy tắc quan trọng nhất (rất hay thi):</b> trong câu nghi vấn, <b>đại từ nghi vấn làm tân ngữ thì đứng TRƯỚC động từ hoặc giới từ</b>:</p>
<ul><li>吾<b>誰</b>欺？欺天乎 (Luận ngữ 9.12) — ta lừa <b>ai</b>? lừa trời ư? (= 吾欺誰)</li><li>沛公<b>安</b>在 — Bái công ở <b>đâu</b>? (= 沛公在安)</li><li><b>何</b>以知之 — <b>lấy gì</b> mà biết? (= 以何, giới từ 以 + tân ngữ 何 đảo lên)</li></ul>
<p>Cùng họ với quy tắc này: trong câu phủ định, đại từ làm tân ngữ cũng thường đảo lên trước động từ: 莫<b>己</b>知 = 莫知己; 不<b>吾</b>知也 = 不知吾 (không ai biết ta). Phần đảo trang học trọn ở bài 24.</p>` }
  ],
  texts: [
    { title: 'Anh tiếc con dê, ta tiếc cái lễ', src: 'Luận ngữ · Bát dật 3.17', lang: 'zh-TW',
      orig: '子貢欲去告朔之餼羊。子曰：「賜也！爾愛其羊，我愛其禮。」',
      reading: 'Tử Cống dục khứ cốc sóc chi hí dương. Tử viết: “Tứ dã! Nhĩ ái kì dương, ngã ái kì lễ.”',
      vi: 'Tử Cống muốn bỏ lệ dâng con dê sống trong lễ cáo sóc (ngày mồng một). Khổng Tử nói: “Tứ này! Anh tiếc con dê ấy, ta tiếc cái lễ ấy.”',
      notes: [['去 khứ', 'động từ: bỏ đi, bãi bỏ'], ['告朔 cốc sóc', 'lễ cáo ngày mồng một (告 ở đây đọc cốc)'], ['餼羊 hí dương', 'con dê sống dùng làm lễ vật'], ['賜 Tứ', 'tên của Tử Cống (gọi tên là cách thầy gọi trò)'], ['爾 nhĩ', 'đại từ ngôi 2: anh'], ['其 kì', 'đại từ ngôi 3 làm định ngữ: (con dê) ấy, (cái lễ) ấy'], ['愛 ái', 'ở đây: tiếc, quý']],
      guide: ['Tìm tất cả đại từ trong câu, nói rõ ngôi và chức năng.', '其 trong 其羊 và 其禮 làm thành phần gì? Có thể thay bằng 之 không? Vì sao?'],
      comment: '<p>Ba ngôi xuất hiện đủ trong một câu: <b>爾</b> (ngôi 2, chủ ngữ), <b>我</b> (ngôi 1, chủ ngữ), <b>其</b> (ngôi 3, định ngữ — “của việc ấy”). 其 không thay bằng 之 được, vì 之 chỉ làm tân ngữ; muốn nói “con dê ấy” bằng 之 thì phải là 愛之 (tiếc nó). Câu đối xứng 爾愛其羊 / 我愛其禮 cũng là mẫu song hành hay gặp.</p>' },
    { title: 'Ngu công trả lời Trí tẩu', src: 'Liệt Tử · Thang vấn — Ngu công di sơn (trích)', lang: 'zh-TW',
      orig: '北山愚公長息曰：「汝心之固，固不可徹，曾不若孀妻弱子。雖我之死，有子存焉；子又生孫，孫又生子；子又有子，子又有孫；子子孫孫無窮匱也，而山不加增，何苦而不平？」',
      reading: 'Bắc Sơn Ngu công trường tức viết: “Nhữ tâm chi cố, cố bất khả triệt, tằng bất nhược sương thê nhược tử. Tuy ngã chi tử, hữu tử tồn yên; tử hựu sinh tôn, tôn hựu sinh tử; tử hựu hữu tử, tử hựu hữu tôn; tử tử tôn tôn vô cùng quỹ dã, nhi sơn bất gia tăng, hà khổ nhi bất bình?”',
      vi: 'Ngu công ở Bắc Sơn thở dài nói: “Lòng ông cố chấp, cố chấp đến mức không thông được, ngay cả goá phụ và trẻ nhỏ cũng không bằng. Dù ta có chết, thì còn con; con lại sinh cháu, cháu lại sinh con; con lại có con, con lại có cháu; con con cháu cháu không bao giờ hết, mà núi thì không cao thêm, lo gì không san phẳng được?”',
      notes: [['汝 nhữ', 'đại từ ngôi 2: ông, mày'], ['之 (汝心之固)', 'trợ từ đặt giữa chủ ngữ và vị ngữ, KHÔNG phải đại từ'], ['徹 triệt', 'thông suốt'], ['曾 tằng', 'phó từ: ngay cả, vậy mà (ở đây không phải “từng”)'], ['我 ngã', 'đại từ ngôi 1'], ['之 (我之死)', 'trợ từ, như trên'], ['焉 yên', 'ngữ khí từ / kiêm đại từ “ở đó”'], ['何 hà', 'đại từ nghi vấn: lo gì']],
      guide: ['Câu có hai chữ 之. Chúng có phải đại từ không? Dựa vào dấu hiệu nào?', 'Chữ 曾 ở đây có thuộc nhóm phó từ thời thể quá khứ (曾 tằng = từng) như bài Động từ không?'],
      comment: '<p>Đoạn này là “bẫy” tuyệt vời để luyện phân biệt: <b>汝</b>, <b>我</b> là đại từ nhân xưng; nhưng cả hai chữ <b>之</b> đều là <b>trợ từ</b> đặt giữa chủ ngữ và vị ngữ (汝心 + 之 + 固; 我 + 之 + 死) — làm cho cả cụm thành một thành phần của câu lớn hơn. Còn <b>曾</b> ở đây nghĩa “ngay cả… cũng (không)”, không phải “từng” — một chữ có nhiều nghĩa, phải xét ngữ cảnh, đúng như cô nói về thời thể: phó từ thời thể nằm trong danh sách, nhưng không phải lần nào gặp chữ đó cũng là thời thể.</p>' },
    { title: 'Ta lừa ai? Lừa trời ư?', src: 'Luận ngữ · Tử Hãn 9.12 (trích)', lang: 'zh-TW',
      orig: '吾誰欺？欺天乎？',
      reading: 'Ngô thuỳ khi? Khi thiên hồ?',
      vi: 'Ta lừa ai đây? Lừa trời ư?',
      notes: [['吾 ngô', 'đại từ ngôi 1, chủ ngữ'], ['誰 thuỳ', 'đại từ nghi vấn làm tân ngữ, đảo lên trước động từ'], ['欺 khi', 'lừa dối'], ['乎 hồ', 'ngữ khí từ nghi vấn']],
      guide: ['Viết lại câu đầu theo trật tự bình thường (chủ – động – tân). Vì sao văn ngôn lại đảo?'],
      comment: '<p>Bình thường: 吾欺誰. Nhưng vì 誰 là <b>đại từ nghi vấn làm tân ngữ</b> nên phải đứng trước động từ: 吾<b>誰</b>欺. Vế sau 欺天乎 không đảo vì 天 là danh từ chứ không phải đại từ nghi vấn. Đặt hai vế cạnh nhau là cách nhớ quy tắc đảo hiệu quả nhất.</p>' }
  ],
  concepts: [
    { id: 'daitu', han: '代詞', term: 'Đại từ', def: 'Từ dùng để thay thế cho tên gọi trực tiếp của sự vật (vì không tiện lặp lại hoặc không thể nói ra); thay được cho một từ, cụm từ hoặc câu. Ba loại: nhân xưng, chỉ thị, nghi vấn.', ex: '學而時習之 — 之 thay cho “điều đã học”.', counter: 'Danh từ gọi tên trực tiếp sự vật.', rel: ['thuc-tu', 'nhanxung', 'chithi', 'nghivan'] },
    { id: 'nhanxung', han: '人稱代詞', term: 'Đại từ nhân xưng', def: 'Thay cho người. Ngôi 1: 吾 我 余 予 朕; ngôi 2: 汝(女) 爾 若 而; ngôi 3 (tha xưng): 之 其 彼. Số nhiều thêm 等 輩 儕 曹.', ex: '爾愛其羊，我愛其禮 — đủ ba ngôi.', counter: 'Danh từ dùng để xưng hô khiêm/tôn (臣, 寡人, 子, 君…).', rel: ['daitu', 'chi-ki'], write: '吾汝彼' },
    { id: 'chi-ki', han: '之 · 其', term: '之 và 其 (ngôi 3)', def: '之 chỉ làm tân ngữ (sau động từ/giới từ). 其 làm định ngữ “của nó/của mình” hoặc chủ ngữ của cụm chủ – vị. 之 còn là trợ từ (của; giữa chủ và vị) và động từ “đi”.', ex: '愛之 (yêu nó) / 工欲善其事 (việc của mình) / 汝心之固 (之 trợ từ).', counter: '他 hiện đại làm được mọi chức năng; 之 其 thì phân công rõ.', rel: ['nhanxung'], write: '之其' },
    { id: 'khiemton', han: '謙稱 · 尊稱', term: 'Khiêm xưng và tôn xưng', def: 'Dùng danh từ thay đại từ để tự hạ mình (臣, 僕, 愚, 妾, 寡人, 孤) hoặc tôn người khác (子, 君, 公, 先生, 足下, 陛下).', ex: '臣活之 (thần cứu sống ông ấy); 子曰 (thầy nói).', counter: 'Đại từ nhân xưng trung tính 吾, 汝.', rel: ['nhanxung'] },
    { id: 'chithi', han: '指示代詞', term: 'Đại từ chỉ thị', def: 'Chỉ gần: 此 斯 是 茲; chỉ xa: 彼 夫; phiếm chỉ: 或 (có người/có cái), 莫 (không ai/không cái gì). 是 thời Tiên Tần là chỉ thị “này”, chưa là hệ từ.', ex: '是可忍也，孰不可忍也; 或百步而後止.', counter: 'Hệ từ 是 “là” (hình thành muộn hơn).', rel: ['daitu', 'hetu'] },
    { id: 'nghivan', han: '疑問代詞', term: 'Đại từ nghi vấn và đảo tân ngữ', def: 'Hỏi người: 誰 孰; hỏi vật/lý do: 何 奚 胡 曷; hỏi nơi chốn: 安 焉 惡. Làm tân ngữ trong câu nghi vấn thì đứng trước động từ/giới từ.', ex: '吾誰欺 (= 吾欺誰); 沛公安在; 何以知之.', counter: 'Danh từ làm tân ngữ: không đảo (欺天乎).', rel: ['daitu'] }
  ],
  drills: [
    { t: 'mcq', q: 'Theo bài giảng, đại từ là gì?', o: ['Từ chỉ hành động', 'Từ dùng thay thế cho tên gọi trực tiếp của sự vật; thay được cho từ, cụm từ, câu', 'Từ chỉ tính chất', 'Hư từ nối câu'], a: 1, why: 'Định nghĩa trên slide: thay thế cho tên gọi trực tiếp (vì không tiện lặp lại hoặc không thể nói ra).' },
    { t: 'mcq', q: 'Ba đại từ ngôi thứ ba (tha xưng) theo bài giảng là:', o: ['吾 我 予', '汝 爾 若', '之 其 彼', '此 斯 是'], a: 2, why: 'Ngôi 3: 之 chi, 其 kì, 彼 bỉ.' },
    { t: 'mcq', ch: '彼', q: '彼智窮而力盡，束手待亡 (Bình Ngô đại cáo): 彼 chỉ ai?', o: ['Nguyễn Trãi', 'Quân giặc Minh', 'Nhà vua', 'Trời'], a: 1, why: '“Chúng đã trí cùng lực tận, trói tay chờ chết” — 彼 ngôi 3 thay cho quân giặc.' },
    { t: 'mcq', ch: '其', q: '工欲善其事，必先利其器 — 其 làm thành phần gì?', o: ['Tân ngữ', 'Định ngữ: “của mình”', 'Chủ ngữ của cả câu', 'Trợ từ'], a: 1, why: '其 đứng trước danh từ 事, 器 làm định ngữ chỉ sở hữu.' },
    { t: 'mcq', ch: '之', q: 'Chữ 之 nào là ĐẠI TỪ?', o: ['吾之身', '汝心之固', '學而時習之', '吾欲之南海'], a: 2, why: '習之: 之 đứng sau động từ, thay cho điều đã học → đại từ ngôi 3 làm tân ngữ. Các câu kia: trợ từ “của”, trợ từ giữa chủ – vị, động từ “đi”.' },
    { t: 'mcq', ch: '爾', q: '爾愛其羊 — 爾 thuộc ngôi nào?', o: ['Ngôi 1', 'Ngôi 2', 'Ngôi 3', 'Không phải đại từ'], a: 1, why: '爾 nhĩ = anh (ngôi 2).' },
    { t: 'mcq', ch: '寡人', q: '寡人 là cách xưng của ai, sắc thái gì?', o: ['Dân thường, tôn kính', 'Vua chư hầu tự xưng, khiêm tốn', 'Bề tôi gọi vua', 'Thầy gọi trò'], a: 1, why: '寡人 = người ít đức — vua tự xưng khiêm tốn.' },
    { t: 'mcq', ch: '是', q: '是可忍也，孰不可忍也 — 是 là:', o: ['Hệ từ “là”', 'Đại từ chỉ thị “điều này”, làm chủ ngữ', 'Phó từ', 'Liên từ'], a: 1, why: 'Thời Tiên Tần 是 chủ yếu là đại từ chỉ thị.' },
    { t: 'mcq', ch: '或', q: '或百步而後止 — 或 nghĩa là:', o: ['Hoặc là', 'Có người (phiếm chỉ)', 'Có lẽ', 'Hay sao'], a: 1, why: '或 làm chủ ngữ phiếm chỉ: có kẻ.' },
    { t: 'mcq', ch: '吾誰欺', q: 'Vì sao viết 吾誰欺 mà không viết 吾欺誰?', o: ['Viết sai', 'Đại từ nghi vấn làm tân ngữ đứng trước động từ', 'Để vần', '誰 là chủ ngữ'], a: 1, why: 'Quy tắc đảo tân ngữ trong câu nghi vấn.' },
    { t: 'mcq', ch: '安', q: '沛公安在 — 安 nghĩa là và đứng ở đâu?', o: ['Yên ổn; vị ngữ', 'Ở đâu; tân ngữ của 在 đảo lên trước', 'Sao; trạng ngữ', 'Ai; chủ ngữ'], a: 1, why: '安 = đâu, đại từ nghi vấn nơi chốn, làm tân ngữ của 在 nên đảo lên.' },
    { t: 'mcq', ch: '莫己知', q: '莫己知也 viết lại theo trật tự thường là:', o: ['莫知己也', '己莫知也', '知莫己也', 'Không đổi được'], a: 0, why: 'Câu phủ định có đại từ làm tân ngữ → đảo: 莫己知 = 莫知己 (không ai biết mình).' },
    { t: 'tr', src: '爾愛其羊，我愛其禮。', rd: 'Nhĩ ái kì dương, ngã ái kì lễ.', a: 'Anh tiếc con dê ấy, ta tiếc cái lễ ấy.', why: '爾 ngôi 2, 我 ngôi 1 (chủ ngữ); 其 ngôi 3 làm định ngữ.' },
    { t: 'tr', src: '吾誰欺？欺天乎？', rd: 'Ngô thuỳ khi? Khi thiên hồ?', a: 'Ta lừa ai? Lừa trời ư?', why: '誰 đảo lên trước 欺.' },
    { t: 'tr', src: '彼智窮而力盡，束手待亡。', rd: 'Bỉ trí cùng nhi lực tận, thúc thủ đãi vong.', a: 'Chúng đã trí cùng lực tận, trói tay chờ chết.', why: '彼 ngôi 3 (tha xưng); 而 liên từ nối hai vế.' }
  ],
  socra: ['Cho một câu bất kỳ có chữ 之: hãy nói nó là đại từ, trợ từ hay động từ, và dựa vào dấu hiệu nào.', 'Vì sao văn ngôn lại đảo đại từ nghi vấn lên trước động từ, trong khi tiếng Việt không đảo?', 'Kể ba cách xưng “tôi” trong văn ngôn và sắc thái của mỗi cách.'],
  feynman: 'Giảng lại cho bạn cùng lớp: định nghĩa đại từ, ba loại, ba ngôi, và khác nhau giữa 之 và 其 — mỗi ý một ví dụ.',
  essay: 'Lấy đoạn Ngu công trả lời Trí tẩu: phiên âm, dịch nghĩa, rồi lập bảng mọi chữ 之, 其, 汝, 我, 何, 焉 trong đoạn (từ loại, chức năng, nghĩa).',
  exam: {
    points: ['Định nghĩa (theo bài giảng): từ dùng thay thế tên gọi trực tiếp của sự vật (vì không tiện lặp lại hoặc không thể nói ra); thay được cho từ / cụm từ / câu', 'Ba loại: nhân xưng (thay cho người), chỉ thị, nghi vấn', 'Nhân xưng: ngôi 1 吾 我 余 予 朕; ngôi 2 汝 爾 若 而; ngôi 3 (tha xưng) 之 其 彼 — ví dụ 學而時習之; 彼智窮而力盡，束手待亡 (Bình Ngô đại cáo)', '之: chỉ làm tân ngữ; 其: định ngữ “của nó/mình” hoặc chủ ngữ cụm chủ – vị', 'Khiêm xưng 臣 僕 愚 寡人 孤; tôn xưng 子 君 公 先生 足下 陛下', 'Chỉ thị: gần 此 斯 是 茲, xa 彼 夫, phiếm chỉ 或 莫; 是 Tiên Tần = “này”', 'Nghi vấn: 誰 孰 / 何 奚 胡 曷 / 安 焉 惡; làm tân ngữ thì đảo lên trước động từ, giới từ (吾誰欺, 沛公安在, 何以)'],
    qs: ['Trình bày khái niệm và phân loại đại từ trong Hán văn cổ. Cho ví dụ.', 'Phân biệt chức năng của 之 và 其. Chỉ ra 之 trong các câu sau là từ loại gì: 學而時習之 / 汝心之固 / 吾欲之南海.', 'Giải thích hiện tượng đảo vị trí trong 吾誰欺 và 莫己知也.']
  },
  readings: ['Giáo trình của lớp: phần Thực từ — Đại từ', 'Lê Trí Viễn (chủ biên), Cơ sở ngữ văn Hán Nôm — phần đại từ', '王力《古代漢語》— phần 代詞 (đối chiếu bảng ngôi và quy tắc đảo)', 'Liệt Tử · Ngu công di sơn (đọc trọn, đếm các chữ 之)']
};

const HV_HOATDUNG = {
  id: 'hv-hoatdung', kind: 'lang', short: 'Hoạt dụng', title: 'Từ loại hoạt dụng', sub: 'Danh từ dùng như động từ, như phó từ / trạng ngữ; sử động; ý động — bảng nhận diện và quy trình làm bài', who: 'Phần III · Ngữ pháp từ loại: thực từ',
  goals: ['Định nghĩa hoạt dụng: một từ tạm thời mang chức năng của từ loại khác trong một câu cụ thể', 'Nhận diện danh từ dùng như động từ (蹄之, 衣我, 雨雪, 目項王)', 'Nhận diện danh từ dùng như phó từ / trạng ngữ theo bài giảng (吾日三省, 兄事之, 廷見)', 'Phân biệt sử động (làm cho…) và ý động (coi là…, cho là…) ở danh từ, động từ, hình dung từ', 'Làm thành thạo quy trình 4 bước khi gặp một chữ “đứng sai chỗ”'],
  q: 'Trong 驢不勝怒，蹄之, chữ 蹄 (móng chân) đứng ngay trước tân ngữ 之. Móng chân… “móng” con hổ? Câu chỉ có nghĩa khi ta để danh từ 蹄 làm động từ: “đá”. Vậy làm sao biết khi nào một chữ đang “đổi vai”?',
  context: '<p><b>Hoạt dụng</b> (詞類活用) là chủ đề gần như chắc chắn có trong đề thi phần ngữ pháp Hán văn cổ, vì nó là chỗ người học dịch sai nhiều nhất. Các bài Danh từ, Động từ, Hình dung từ đã gặp từng mảnh; bài này <b>gom lại thành một hệ thống</b>, có bảng so sánh và quy trình làm bài.</p>',
  lecture: [
    { h: '📋 Theo bài giảng trên lớp', html: `<p><b>Danh từ — hoạt dụng: DT dùng như phó từ</b> (slide của cô):</p>
<ul><li><b>DT thời gian làm phó từ</b>: 吾<b>日</b>三省吾身 — 日 (dt: ngày) → trạng ngữ “ngày ngày”. <i>Ngô nhật tam tỉnh ngô thân</i> — ta ngày ngày tự vấn bản thân 3 lần.</li>
<li><b>DT riêng làm phó từ</b>: 君為我呼入，吾得<b>兄</b>事之 — 兄 (dt: anh trai) → phó từ “như anh trai”. <i>Quân vị ngã hô nhập, ngô đắc huynh sự chi</i> — ông vì tôi mà gọi người ấy tới, để tôi có thể đối đãi người ấy như anh trai.</li>
<li><b>DT nơi chốn dùng như trạng ngữ</b>: 卒<b>廷</b>見相如 — 廷 (dt: triều đình) → trạng ngữ “nơi triều đình”. <i>Tốt đình kiến Tương Như</i> — cuối cùng (vua) ra triều đình gặp Tương Như.</li></ul>
<p class="muted sm">Các mục sau mở rộng sang những kiểu hoạt dụng khác mà giáo trình Hán văn cổ thường dạy và hay ra đề.</p>` },
    { h: 'Hoạt dụng là gì — và vì sao văn ngôn có nhiều hoạt dụng', html: `<p><b>Định nghĩa</b>: trong một câu cụ thể, một từ vốn thuộc từ loại này <b>tạm thời</b> mang chức năng ngữ pháp và ý nghĩa của từ loại khác; ra khỏi câu ấy, nó trở về từ loại gốc. Đó là <b>hoạt dụng</b> (dùng linh hoạt).</p>
<p>Văn ngôn có nhiều hoạt dụng vì từ <b>không biến hình</b> (không có đuôi, không chia), nên <b>vị trí trong câu</b> quyết định chức năng. Tiếng Việt cũng có hiện tượng gần giống (“anh ấy <i>cà phê</i> với bạn suốt buổi”), nhưng văn ngôn dùng thường xuyên và có quy luật.</p>
<p><b>Phân biệt với hiện tượng chuyển loại cố định</b>: nếu nghĩa mới đã thành nghĩa thường trực (ghi trong từ điển như một nghĩa riêng), thì đó là từ nhiều nghĩa, không còn là hoạt dụng. Đề thi thường lấy những trường hợp <b>tạm thời</b>, có ngữ cảnh rõ.</p>
<p><b>Bốn nhóm chính</b>: (1) danh từ dùng như động từ; (2) danh từ dùng như phó từ / trạng ngữ (theo bài giảng); (3) cách dùng <b>sử động</b>; (4) cách dùng <b>ý động</b>.</p>` },
    { h: '1. Danh từ dùng như động từ', html: `<p>Dấu hiệu: danh từ đứng ở vị trí mà chỉ động từ mới đứng được:</p>
<ul><li>Đứng trước <b>tân ngữ</b> (thường là 之, 我): 驢不勝怒，<b>蹄</b>之 — lừa không nén được giận, <b>đá</b> (con hổ) (Liễu Tông Nguyên, Kiềm chi lư).</li>
<li>Đứng sau <b>phó từ</b> hoặc <b>động từ năng nguyện</b>: 范增數<b>目</b>項王 — Phạm Tăng nhiều lần <b>đưa mắt ra hiệu</b> cho Hạng Vương (Sử ký, Hồng Môn yến) — 目 đứng sau phó từ 數 (nhiều lần).</li>
<li>Hai danh từ đứng liền nhau mà không phải quan hệ định ngữ – trung tâm hay liên hợp: 天<b>雨</b>雪 — trời <b>rơi</b> tuyết (雨 đọc vụ: rơi xuống).</li>
<li>Đứng sau 而 nối với một động từ: 解衣<b>衣</b>我，推食<b>食</b>我 — cởi áo <b>mặc cho</b> tôi, nhường cơm <b>cho</b> tôi <b>ăn</b> (Sử ký, Hoài Âm hầu) — 衣 đọc ý, 食 đọc tự.</li></ul>
<p><b>Mẹo dịch</b>: nghĩ xem người ta <b>làm gì</b> với vật đó (蹄 móng → đá bằng móng; 目 mắt → đưa mắt; 衣 áo → mặc áo cho).</p>` },
    { h: '2. Sử động: “làm cho tân ngữ…”', html: `<p><b>Sử động</b> (使動): chủ ngữ làm cho <b>tân ngữ</b> thực hiện hành động hoặc có tính chất mà từ ấy biểu thị. Công thức dịch: <b>làm cho + tân ngữ + nghĩa của từ</b>.</p>
<table class="ac-tbl"><tr><th>Từ loại gốc</th><th>Ví dụ</th><th>Dịch</th></tr>
<tr><td>Tự động từ (vốn không mang tân ngữ)</td><td>項伯殺人，臣<b>活</b>之 (Sử ký)</td><td>Hạng Bá giết người, thần đã <b>làm cho</b> ông ấy <b>sống</b> (cứu sống)</td></tr>
<tr><td>Hình dung từ</td><td>必先<b>苦</b>其心志 (Mạnh Tử)<br>春風又<b>綠</b>江南岸 (Vương An Thạch)</td><td>làm cho tâm chí khổ sở<br>gió xuân lại làm cho bờ Giang Nam xanh</td></tr>
<tr><td>Danh từ</td><td>先破秦入咸陽者<b>王</b>之 (Sử ký)</td><td>ai phá Tần vào Hàm Dương trước thì <b>cho</b> người ấy <b>làm vua</b> (王 đọc vượng)</td></tr></table>
<p><b>Dấu hiệu</b>: một tự động từ / hình dung từ / danh từ đứng ngay trước tân ngữ, và nếu hiểu theo nghĩa thường thì câu vô lý (臣活之 không thể là “thần sống nó”).</p>` },
    { h: '3. Ý động: “coi tân ngữ là…, thấy tân ngữ…”', html: `<p><b>Ý động</b> (意動): chủ ngữ <b>chủ quan cho rằng</b> tân ngữ có tính chất / là cái mà từ ấy biểu thị; tân ngữ <b>không thật sự thay đổi</b>. Công thức dịch: <b>coi + tân ngữ + là…</b> / <b>thấy + tân ngữ + …</b>. Ý động chủ yếu gặp ở <b>hình dung từ</b> và <b>danh từ</b>.</p>
<table class="ac-tbl"><tr><th>Từ loại gốc</th><th>Ví dụ</th><th>Dịch</th></tr>
<tr><td>Hình dung từ</td><td>孔子登東山而<b>小</b>魯 (Mạnh Tử)<br>吾妻之<b>美</b>我者，私我也 (Chiến quốc sách)</td><td>Khổng Tử lên núi Đông thì <b>thấy</b> nước Lỗ <b>nhỏ</b><br>vợ ta <b>cho là</b> ta <b>đẹp</b>, là vì thiên vị ta</td></tr>
<tr><td>Danh từ</td><td>孟嘗君<b>客</b>我 (Chiến quốc sách, Phùng Hoan)</td><td>Mạnh Thường Quân <b>coi</b> tôi <b>là khách</b> (đối đãi như khách)</td></tr></table>` },
    { h: 'Bảng phân biệt & quy trình 4 bước khi làm bài', html: `<table class="ac-tbl"><tr><th></th><th>Sử động</th><th>Ý động</th></tr>
<tr><td>Nghĩa</td><td>làm cho tân ngữ…</td><td>coi / thấy tân ngữ là…</td></tr>
<tr><td>Tân ngữ có thay đổi thật không?</td><td><b>Có</b> (người được cứu sống thật; bờ sông xanh thật)</td><td><b>Không</b> (nước Lỗ không nhỏ đi; chỉ là cách nhìn)</td></tr>
<tr><td>Hay gặp ở</td><td>tự động từ, hình dung từ, danh từ</td><td>hình dung từ, danh từ</td></tr>
<tr><td>Phép thử</td><td>thay bằng “làm cho…” — câu hợp lý</td><td>thay bằng “cho là / coi là…” — câu hợp lý, còn “làm cho…” thì vô lý</td></tr></table>
<p><b>Quy trình 4 bước</b> (dùng cho mọi câu “có chữ đứng sai chỗ”):</p>
<ol><li><b>Xác định từ loại gốc</b> của chữ (tra Thiều Chửu nếu cần).</li>
<li><b>Xem vị trí</b>: trước tân ngữ? sau phó từ / năng nguyện? trước động từ mà không phải chủ ngữ?</li>
<li><b>Xác định loại hoạt dụng</b>: dùng như động từ / như phó từ – trạng ngữ / sử động / ý động (dùng phép thử ở bảng trên).</li>
<li><b>Dịch</b> theo công thức tương ứng, rồi đọc lại cả câu xem có hợp lý không.</li></ol>` }
  ],
  texts: [
    { title: 'Con lừa đất Kiềm', src: 'Liễu Tông Nguyên · Kiềm chi lư (trích)', lang: 'zh-TW',
      orig: '黔無驢，有好事者船載以入。至則無可用，放之山下。虎見之，龐然大物也，以為神，蔽林間窺之。稍出近之，慭慭然，莫相知。……驢不勝怒，蹄之。',
      reading: 'Kiềm vô lư, hữu hiếu sự giả thuyền tải dĩ nhập. Chí tắc vô khả dụng, phóng chi sơn hạ. Hổ kiến chi, bàng nhiên đại vật dã, dĩ vi thần, tế lâm gian khuy chi. Sảo xuất cận chi, ngân ngân nhiên, mạc tương tri. …… Lư bất thắng nộ, đề chi.',
      vi: 'Đất Kiềm không có lừa, có kẻ hiếu sự chở bằng thuyền mang vào. Đến nơi thì chẳng dùng vào việc gì, thả nó dưới chân núi. Hổ thấy nó, là một con vật to lớn sừng sững, cho là thần, nấp trong rừng rình xem. Dần dần bước ra đến gần nó, dè dặt cẩn thận, không biết nó là gì. …… Lừa không nén nổi giận, đá (hổ).',
      notes: [['黔 Kiềm', 'tên đất (nay thuộc Quý Châu)'], ['好事者 hiếu sự giả', 'kẻ thích bày chuyện'], ['船載 thuyền tải', '船 (dt) làm trạng ngữ: chở BẰNG THUYỀN'], ['之 (放之, 見之…)', 'đại từ ngôi 3 làm tân ngữ: nó (con lừa)'], ['龐然 bàng nhiên', 'hình dung từ + hậu tố 然: to lớn'], ['神 thần', 'danh từ làm tân ngữ của 以為: cho là thần'], ['近 cận', 'hình dung từ dùng như động từ: đến gần'], ['慭慭然 ngân ngân nhiên', 'dè dặt cẩn thận (điệp tự + 然)'], ['蹄 đề', 'danh từ (móng) dùng như động từ: đá']],
      guide: ['Tìm ba chữ hoạt dụng trong đoạn (gợi ý: 船, 近, 蹄). Mỗi chữ thuộc loại hoạt dụng nào?', 'Chữ 之 xuất hiện nhiều lần. Đó là từ loại gì, thay cho ai?'],
      comment: '<p>Một đoạn ngắn mà đủ ba kiểu: <b>船</b>載 — danh từ làm trạng ngữ (chở bằng thuyền); <b>近</b>之 — hình dung từ dùng như động từ (đến gần nó); <b>蹄</b>之 — danh từ dùng như động từ (đá nó). Lại thêm 之 đại từ ngôi 3 (bài Đại từ) và 龐然, 慭慭然 (hậu tố 然 của bài Hình dung từ). Đây là kiểu đoạn trích rất hợp để đề thi yêu cầu “chỉ ra và giải thích các hiện tượng ngữ pháp”.</p>' },
    { title: 'Phạm Tăng ra hiệu', src: 'Tư Mã Thiên · Sử ký, Hạng Vũ bản kỷ — Hồng Môn yến (trích)', lang: 'zh-TW',
      orig: '范增數目項王，舉所佩玉玦以示之者三，項王默然不應。',
      reading: 'Phạm Tăng sác mục Hạng Vương, cử sở bội ngọc quyết dĩ thị chi giả tam, Hạng Vương mặc nhiên bất ứng.',
      vi: 'Phạm Tăng nhiều lần đưa mắt ra hiệu cho Hạng Vương, ba lần giơ miếng ngọc quyết đang đeo lên để ra hiệu cho ông, Hạng Vương lặng thinh không đáp.',
      notes: [['數 sác', 'phó từ: nhiều lần (đọc sác, không đọc số)'], ['目 mục', 'danh từ (mắt) dùng như động từ: đưa mắt ra hiệu'], ['所佩 sở bội', 'cái (mà) đeo — 所 + động từ thành cụm danh từ'], ['玦 quyết', 'ngọc hình vòng có khuyết; đồng âm với 決 “quyết” → ám chỉ “hãy quyết giết Lưu Bang”'], ['示之 thị chi', '之: đại từ, chỉ Hạng Vương'], ['者三 giả tam', '(việc ấy) ba lần'], ['默然 mặc nhiên', 'hình dung từ + 然: lặng thinh']],
      guide: ['Vì sao 目 ở đây phải hiểu là động từ? Chỉ ra dấu hiệu vị trí.', 'Vì sao Phạm Tăng giơ ngọc 玦 mà không phải vật khác?'],
      comment: '<p>目 đứng sau phó từ <b>數</b> (nhiều lần) và trước tân ngữ <b>項王</b> — hai dấu hiệu cùng lúc cho thấy nó đang làm động từ. Chi tiết ngọc 玦 (quyết) đồng âm với 決 (quyết định) là lối ám chỉ quen thuộc của Sử ký.</p>' },
    { title: 'Cởi áo mặc cho tôi', src: 'Sử ký · Hoài Âm hầu liệt truyện (trích lời Hàn Tín)', lang: 'zh-TW',
      orig: '漢王授我上將軍印，予我數萬眾，解衣衣我，推食食我。',
      reading: 'Hán Vương thụ ngã thượng tướng quân ấn, dữ ngã sổ vạn chúng, giải y ý ngã, suy thực tự ngã.',
      vi: 'Hán Vương trao cho tôi ấn thượng tướng quân, giao cho tôi mấy vạn quân, cởi áo mặc cho tôi, nhường cơm cho tôi ăn.',
      notes: [['授 thụ', 'trao (động từ mang hai tân ngữ: 我 và 上將軍印)'], ['予 dữ', 'động từ: cho, giao (ở đây không phải đại từ “ta”)'], ['衣我 ý ngã', '衣 (dt: áo) dùng như động từ: mặc áo cho — đọc ý'], ['食我 tự ngã', '食 (dt: thức ăn) dùng như động từ: cho ăn — đọc tự'], ['推 suy', 'đẩy, nhường']],
      guide: ['Trong 解衣衣我, hai chữ 衣 khác nhau thế nào về từ loại và cách đọc?', 'Chữ 予 ở đây có phải đại từ ngôi 1 không? Vì sao?'],
      comment: '<p>Cặp 解<b>衣</b>（dt）<b>衣</b>（đt）我 và 推<b>食</b>（dt）<b>食</b>（đt）我 là ví dụ kinh điển nhất của danh từ dùng như động từ, và cũng cho thấy hoạt dụng thường kéo theo <b>đổi cách đọc</b> (y → ý; thực → tự). 予 ở đây là động từ “cho” — nhắc lại bài Đại từ: một chữ có thể vừa là đại từ (予 = ta) vừa là động từ (予 = cho), phải nhìn vị trí.</p>' }
  ],
  concepts: [
    { id: 'hoatdung', han: '詞類活用', term: 'Từ loại hoạt dụng', def: 'Trong một câu cụ thể, một từ tạm thời mang chức năng và ý nghĩa của từ loại khác; ra khỏi câu thì trở về từ loại gốc. Nguyên nhân: từ văn ngôn không biến hình, vị trí quyết định chức năng.', ex: '蹄之 (danh từ → động từ: đá).', counter: 'Từ nhiều nghĩa cố định (nghĩa mới đã thành thường trực).', rel: ['dt-dong', 'dt-trangngu', 'sudong', 'ydong'] },
    { id: 'dt-dong', han: '名詞用如動詞', term: 'Danh từ dùng như động từ', def: 'Danh từ đứng ở vị trí của động từ: trước tân ngữ, sau phó từ/năng nguyện, hai danh từ liền nhau, nối với động từ bằng 而. Dịch: làm gì với vật đó.', ex: '蹄之; 范增數目項王; 天雨雪; 解衣衣我.', counter: 'Danh từ làm chủ ngữ, tân ngữ thông thường.', rel: ['hoatdung', 'danhtu'], write: '蹄目衣' },
    { id: 'ydong', han: '意動', term: 'Ý động', def: 'Chủ ngữ chủ quan coi tân ngữ là / thấy tân ngữ có tính chất mà từ biểu thị; tân ngữ không đổi thật. Chủ yếu ở hình dung từ và danh từ. Dịch: coi… là…, thấy… .', ex: '小魯 (thấy nước Lỗ nhỏ); 美我 (cho ta là đẹp); 客我 (coi tôi là khách).', counter: 'Sử động: làm cho tân ngữ thay đổi thật.', rel: ['sudong', 'hd-dong'] }
  ],
  drills: [
    { t: 'mcq', q: 'Hoạt dụng là:', o: ['Từ có nhiều nghĩa cố định', 'Từ tạm thời mang chức năng của từ loại khác trong một câu cụ thể', 'Từ mượn của tiếng nước ngoài', 'Từ láy'], a: 1, why: 'Tạm thời, trong câu cụ thể; ra khỏi câu thì trở về từ loại gốc.' },
    { t: 'mcq', ch: '日', q: '吾日三省吾身 — 日 thuộc kiểu hoạt dụng nào (theo bài giảng)?', o: ['DT dùng như động từ', 'DT thời gian làm phó từ / trạng ngữ: ngày ngày', 'Sử động', 'Ý động'], a: 1, why: 'Slide: DT thời gian làm phó từ.' },
    { t: 'mcq', ch: '兄', q: '吾得兄事之 — 兄 nghĩa là:', o: ['Anh trai (chủ ngữ)', 'Như anh trai (DT dùng như phó từ)', 'Làm anh', 'Coi là anh (ý động)'], a: 1, why: 'Slide: DT riêng làm phó từ — đối đãi người ấy NHƯ anh trai.' },
    { t: 'mcq', ch: '廷', q: '卒廷見相如 — 廷 làm thành phần gì?', o: ['Chủ ngữ', 'Trạng ngữ nơi chốn: ở triều đình', 'Tân ngữ', 'Động từ'], a: 1, why: 'Slide: DT nơi chốn dùng như trạng ngữ.' },
    { t: 'mcq', ch: '蹄', q: '驢不勝怒，蹄之 — 蹄 là:', o: ['Danh từ: móng', 'Danh từ dùng như động từ: đá', 'Sử động', 'Trạng ngữ'], a: 1, why: 'Đứng trước tân ngữ 之 → làm động từ.' },
    { t: 'mcq', ch: '船載', q: '有好事者船載以入 — 船 là:', o: ['Chủ ngữ', 'Danh từ làm trạng ngữ: bằng thuyền', 'Động từ: đi thuyền', 'Tân ngữ'], a: 1, why: 'Danh từ đứng trước động từ 載, chủ ngữ là 好事者 → trạng ngữ cách thức.' },
    { t: 'mcq', ch: '活', q: '項伯殺人，臣活之 — 活 là:', o: ['Ý động: coi là sống', 'Sử động: làm cho sống (cứu sống)', 'Danh từ', 'Trạng ngữ'], a: 1, why: 'Tự động từ 活 mang tân ngữ 之 → sử động.' },
    { t: 'mcq', ch: '小魯', q: '登東山而小魯 — sử động hay ý động?', o: ['Sử động', 'Ý động'], a: 1, why: 'Nước Lỗ không nhỏ đi thật — chỉ là thấy nhỏ.' },
    { t: 'mcq', ch: '綠', q: '春風又綠江南岸 — sử động hay ý động?', o: ['Sử động', 'Ý động'], a: 0, why: 'Gió xuân làm cây cỏ bờ sông xanh thật.' },
    { t: 'mcq', ch: '客我', q: '孟嘗君客我 nghĩa là:', o: ['Mạnh Thường Quân là khách của tôi', 'Mạnh Thường Quân coi tôi là khách', 'Mạnh Thường Quân làm khách', 'Tôi tiếp khách'], a: 1, why: 'Danh từ 客 dùng ý động.' },
    { t: 'mcq', ch: '王之', q: '先破秦入咸陽者王之 — 王 là:', o: ['Vua (danh từ)', 'Ý động: coi là vua', 'Sử động: cho làm vua', 'Trạng ngữ'], a: 2, why: 'Lời hứa phong vương thật sự → sử động (đọc vượng).' },
    { t: 'mcq', ch: '衣我', q: '解衣衣我 — hai chữ 衣:', o: ['Đều là danh từ', 'Chữ đầu danh từ (áo), chữ sau động từ (mặc cho)', 'Đều là động từ', 'Chữ đầu động từ, chữ sau danh từ'], a: 1, why: '解衣: cởi áo; 衣我: mặc (áo) cho tôi.' },
    { t: 'tr', src: '驢不勝怒，蹄之。', rd: 'Lư bất thắng nộ, đề chi.', a: 'Lừa không nén nổi giận, đá (con hổ).', why: '蹄: danh từ dùng như động từ; 之: đại từ ngôi 3 (con hổ).' },
    { t: 'tr', src: '項伯殺人，臣活之。', rd: 'Hạng Bá sát nhân, thần hoạt chi.', a: 'Hạng Bá giết người, thần đã cứu sống ông ấy.', why: '活: sử động — làm cho sống; 臣: khiêm xưng.' },
    { t: 'tr', src: '解衣衣我，推食食我。', rd: 'Giải y ý ngã, suy thực tự ngã.', a: 'Cởi áo mặc cho tôi, nhường cơm cho tôi ăn.', why: 'Chữ 衣, 食 thứ hai: danh từ dùng như động từ.' }
  ],
  socra: ['Đưa mình một câu có chữ “đứng sai chỗ”, mình sẽ áp quy trình 4 bước.', 'Phân biệt sử động và ý động bằng phép thử nào? Thử với 美我 và 苦其心志.', 'Vì sao hoạt dụng hay đi kèm đổi cách đọc (衣 y → ý, 王 vương → vượng)?'],
  feynman: 'Giảng lại cho bạn: hoạt dụng là gì, bốn nhóm (dùng như động từ, như phó từ/trạng ngữ, sử động, ý động) — mỗi nhóm một ví dụ và một dấu hiệu nhận biết.',
  essay: 'Phân tích đoạn Kiềm chi lư: phiên âm, dịch, chỉ ra mọi hiện tượng hoạt dụng và đại từ, giải thích theo quy trình 4 bước.',
  exam: {
    points: ['Định nghĩa: từ tạm thời mang chức năng, ý nghĩa của từ loại khác trong câu cụ thể; do từ văn ngôn không biến hình, vị trí quyết định chức năng', 'Theo bài giảng — DT dùng như phó từ: thời gian (吾日三省吾身), DT riêng (吾得兄事之 — như anh trai), nơi chốn làm trạng ngữ (卒廷見相如)', 'DT dùng như động từ: trước tân ngữ (蹄之), sau phó từ (數目項王), hai DT liền nhau (雨雪), nối bằng 而 (解衣衣我)', 'Sử động = làm cho tân ngữ…: 臣活之, 苦其心志, 綠江南岸, 王之', 'Ý động = coi/thấy tân ngữ…: 小魯, 美我, 客我', 'Phân biệt: tân ngữ có thay đổi thật → sử động; chỉ là nhận định chủ quan → ý động', 'Quy trình 4 bước: từ loại gốc → vị trí → loại hoạt dụng → dịch theo công thức'],
    qs: ['Trình bày hiện tượng từ loại hoạt dụng trong Hán văn cổ. Cho ví dụ từng loại.', 'Phân biệt cách dùng sử động và ý động. Phân tích: 臣活之 / 孔子登東山而小魯.', 'Chỉ ra và giải thích các chữ hoạt dụng trong: 黔無驢，有好事者船載以入……稍出近之……驢不勝怒，蹄之。']
  },
  readings: ['Giáo trình của lớp: Danh từ — hoạt dụng', 'Lê Trí Viễn (chủ biên), Cơ sở ngữ văn Hán Nôm — phần từ loại hoạt dụng', '王力《古代漢語》— 詞類活用 (使動用法, 意動用法, 名詞用如動詞, 名詞作狀語)', 'Liễu Tông Nguyên · Kiềm chi lư (đọc trọn)']
};

const HV_SOLUONG = {
  id: 'hv-soluong', kind: 'lang', short: 'Số từ – lượng từ', title: 'Số từ và lượng từ', sub: 'Số đếm, số thứ tự, phân số, bội số, số ước lượng (數, 餘, 可, 許), hư số (三, 九, 百, 千); số từ chỉ số lần đứng trước động từ; văn ngôn Tiên Tần ít lượng từ', who: 'Phần III · Ngữ pháp từ loại: thực từ',
  goals: ['Nêu ý nghĩa, chức năng và phân loại số từ', 'Đọc đúng số ước lượng: 數百, 十餘, 可百許', 'Nhận diện hư số: 三, 九, 百, 千 chỉ “nhiều”, không phải con số thật', 'Biết số từ đứng trước động từ chỉ số lần (三省, 再而衰) và 有 = 又 nối số lẻ (十有五)', 'Hiểu vì sao văn ngôn Tiên Tần thường không cần lượng từ (三人行)'],
  q: 'Khổng Tử nói 三思而後行 — “nghĩ ba lần rồi mới làm”. Vậy nghĩ bốn lần thì sai à? Câu này dạy ta điều gì về con số trong văn cổ?',
  context: '<p>Số từ và lượng từ là bài ngắn nhưng hay có trong đề dưới dạng <b>dịch câu có số</b> (dịch sai 十有五, 可百許, 三思 là mất điểm). Bài này cũng là chỗ văn ngôn khác tiếng Việt và tiếng Hán hiện đại rõ nhất: <b>số từ đi thẳng với danh từ</b>, gần như không cần lượng từ.</p>',
  lecture: [
    { h: '📋 Khung bài (trình bày theo cách của lớp)', html: `<p class="muted sm">Chưa có slide của cô cho bài này — khung dưới đây theo cách cô trình bày các bài thực từ (Ý nghĩa → Chức năng → Phân loại). Có slide thì gửi để chỉnh cho khớp.</p>
<ul><li><b>Ý nghĩa</b>: số từ 數詞 biểu thị <b>số lượng</b> hoặc <b>thứ tự</b>; lượng từ 量詞 biểu thị <b>đơn vị</b> tính sự vật hoặc hành động.</li>
<li><b>Chức năng</b>: số từ chủ yếu làm <b>định ngữ</b> (三人), <b>trạng ngữ</b> chỉ số lần (三省), <b>vị ngữ</b> (車千乘 — xe nghìn cỗ).</li></ul>
<table class="ac-tbl"><tr><th>Loại</th><th>Ví dụ</th><th>Nghĩa</th></tr>
<tr><td>Số đếm (cơ số)</td><td>一 二 三 … 十 百 千 萬</td><td>một, hai, ba … mười, trăm, nghìn, vạn</td></tr>
<tr><td>Số thứ tự</td><td>二十四年; 第一</td><td>năm thứ 24 (thường không cần 第)</td></tr>
<tr><td>Phân số</td><td>三分之一; 什一</td><td>một phần ba; một phần mười</td></tr>
<tr><td>Bội số</td><td>倍; 五倍 (Mạnh Tử: 或相倍蓰)</td><td>gấp đôi; gấp năm</td></tr>
<tr><td>Số ước lượng</td><td>數 sổ, 餘 dư, 可 khả, 許 hử, 所 sở</td><td>vài; hơn; khoảng</td></tr>
<tr><td>Hư số</td><td>三, 九, 百, 千, 萬</td><td>chỉ “nhiều”, không phải con số thật</td></tr></table>` },
    { h: 'Vị trí của số từ và cách nối số lẻ', html: `<ul><li><b>Trước danh từ, không cần lượng từ</b>: <b>三</b>人行，必有我師焉 (Luận ngữ 7.22) — ba người cùng đi. Tiếng Việt và Hán hiện đại phải thêm “người/個”; văn ngôn Tiên Tần thì không.</li>
<li><b>Sau danh từ</b> (hay gặp khi liệt kê, đếm của cải): 千乘之國 — nước có nghìn cỗ xe (乘 thặng: cỗ xe bốn ngựa).</li>
<li><b>Trước động từ, chỉ số lần</b>: 吾日<b>三</b>省吾身 (ba lần); 先帝不以臣卑鄙，猥自枉屈，<b>三</b>顧臣於草廬之中 (Xuất sư biểu — ba lần đến thăm). <b>再</b> = hai lần, lần thứ hai: 一鼓作氣，<b>再</b>而衰，<b>三</b>而竭 (Tả truyện).</li>
<li><b>有 nối số lẻ</b> (有 đọc như 又): 吾十<b>有</b>五而志於學 (Luận ngữ 2.4) — năm mười lăm tuổi ta để chí vào việc học. Không dịch là “mười có năm”.</li></ul>` },
    { h: 'Số ước lượng: đọc đúng để dịch đúng', html: `<table class="ac-tbl"><tr><th>Chữ</th><th>Vị trí</th><th>Ví dụ</th><th>Dịch</th></tr>
<tr><td>數 sổ</td><td>trước số / danh từ</td><td>數百人; 數年</td><td>vài trăm người; vài năm</td></tr>
<tr><td>餘 dư</td><td>sau số</td><td>十餘年; 百餘騎</td><td>hơn mười năm; hơn trăm kỵ binh</td></tr>
<tr><td>可 khả</td><td>trước số</td><td>潭中魚<b>可</b>百<b>許</b>頭</td><td>cá trong đầm <b>khoảng</b> trăm con</td></tr>
<tr><td>許 hử</td><td>sau số</td><td>(như trên)</td><td>khoảng chừng</td></tr></table>
<p><b>Bẫy</b>: 可 ở đây không phải “có thể”; 許 không phải “cho phép”. Gặp 可 + số, hoặc số + 許 → nghĩ ngay đến “khoảng”.</p>` },
    { h: 'Hư số: con số không phải để đếm', html: `<p><b>三, 九</b> (và 百, 千, 萬) rất hay chỉ <b>nhiều lần, rất nhiều</b>, không phải con số chính xác:</p>
<ul><li>季文子<b>三</b>思而後行 (Luận ngữ 5.20) — Quý Văn Tử nghĩ đi nghĩ lại nhiều lần rồi mới làm.</li>
<li>亦余心之所善兮，雖<b>九</b>死其猶未悔 (Ly tao) — dù chết bao lần cũng chưa hối hận.</li>
<li>Thành ngữ: <b>千</b>言<b>萬</b>語, <b>九</b>牛一毛, <b>三</b>令<b>五</b>申.</li></ul>
<p><b>Cách làm bài</b>: nếu dịch đúng con số mà câu nghe gượng hoặc phóng đại vô lý → là hư số, dịch “nhiều lần, rất nhiều”.</p>` },
    { h: 'Lượng từ trong văn ngôn', html: `<ul><li><b>Danh lượng từ</b> (đơn vị của vật): chủ yếu là <b>đơn vị đo lường</b> và một số từ chỉ loại: 尺 xích, 寸 thốn, 斗 đẩu, 升 thăng, 斤 cân, 乘 thặng (cỗ xe), 匹 thất (con ngựa / tấm lụa), 頭 đầu (con — gia súc, cá).</li>
<li><b>Động lượng từ</b> (đơn vị của hành động, như “lần”): thời Tiên Tần <b>hầu như chưa có</b> — dùng số từ đặt trước động từ (三省, 三顧).</li>
<li>Từ đời Hán trở đi, lượng từ phát triển dần (個, 隻, 枚…), đến tiếng Hán hiện đại thì gần như bắt buộc.</li></ul>
<p>So sánh: 三人行 (văn ngôn) — 三個人一起走 (hiện đại) — “ba người cùng đi” (tiếng Việt).</p>` }
  ],
  texts: [
    { title: 'Mười lăm tuổi để chí vào việc học', src: 'Luận ngữ · Vi chính 2.4', lang: 'zh-TW',
      orig: '子曰：「吾十有五而志於學，三十而立，四十而不惑，五十而知天命，六十而耳順，七十而從心所欲，不踰矩。」',
      reading: 'Tử viết: “Ngô thập hữu ngũ nhi chí ư học, tam thập nhi lập, tứ thập nhi bất hoặc, ngũ thập nhi tri thiên mệnh, lục thập nhi nhĩ thuận, thất thập nhi tòng tâm sở dục, bất du củ.”',
      vi: 'Khổng Tử nói: “Ta mười lăm tuổi để chí vào việc học, ba mươi tuổi đứng vững, bốn mươi tuổi không còn nghi hoặc, năm mươi tuổi biết mệnh trời, sáu mươi tuổi nghe gì cũng thuận tai, bảy mươi tuổi theo lòng muốn mà không vượt khuôn phép.”',
      notes: [['十有五 thập hữu ngũ', '有 = 又: mười (lại) năm = mười lăm'], ['志於學 chí ư học', '志 (dt) dùng như động từ: để chí vào; 於 giới từ'], ['立 lập', 'đứng vững (trong lễ, trong đời)'], ['惑 hoặc', 'nghi hoặc'], ['耳順 nhĩ thuận', 'nghe gì cũng thuận tai, hiểu được'], ['踰 du', 'vượt qua'], ['矩 củ', 'cái thước vuông → khuôn phép']],
      guide: ['Các số 三十, 四十… làm thành phần gì trong câu (chủ ngữ, trạng ngữ thời gian…)?', 'Vì sao 十有五 không dịch là “mười có năm”?'],
      comment: '<p>Các số tuổi (十有五, 三十…) đứng đầu mỗi vế làm <b>trạng ngữ thời gian</b> (“đến năm…”), không cần chữ 歲 (tuổi). 十<b>有</b>五 là cách nối số lẻ cổ: 有 đọc như 又. Đây là đoạn hay ra đề dịch, cũng là nguồn của các từ “nhi lập, bất hoặc, tri thiên mệnh” trong tiếng Việt.</p>' },
    { title: 'Cá trong đầm khoảng trăm con', src: 'Liễu Tông Nguyên · Chí Tiểu Khâu tây Tiểu Thạch Đàm ký (trích)', lang: 'zh-TW',
      orig: '潭中魚可百許頭，皆若空游無所依。',
      reading: 'Đàm trung ngư khả bách hử đầu, giai nhược không du vô sở y.',
      vi: 'Cá trong đầm khoảng chừng một trăm con, con nào cũng như bơi giữa khoảng không, chẳng dựa vào đâu cả.',
      notes: [['可 khả', 'phó từ chỉ số ước lượng: khoảng'], ['許 hử', 'đặt sau số: chừng'], ['頭 đầu', 'lượng từ đếm cá, gia súc: con'], ['皆 giai', 'phó từ phạm vi: đều'], ['若 nhược', 'như (động từ so sánh)'], ['無所依 vô sở y', 'không có chỗ nào dựa (所 + động từ)']],
      guide: ['可 và 許 trong câu này nghĩa là gì? Vì sao không dịch “có thể” và “cho phép”?', 'Tìm lượng từ trong câu.'],
      comment: '<p>Một câu có đủ hai dấu hiệu ước lượng <b>可…許</b> bọc quanh con số 百, cộng lượng từ <b>頭</b> — ví dụ mẫu để thuộc. Nước trong tới mức cá như bơi trong không khí: “giai nhược không du vô sở y” là câu tả nước trong nổi tiếng.</p>' },
    { title: 'Một hồi trống thì hăng hái', src: 'Tả truyện · Trang công năm thứ 10 — Tào Quế luận chiến (trích)', lang: 'zh-TW',
      orig: '夫戰，勇氣也。一鼓作氣，再而衰，三而竭。彼竭我盈，故克之。',
      reading: 'Phù chiến, dũng khí dã. Nhất cổ tác khí, tái nhi suy, tam nhi kiệt. Bỉ kiệt ngã doanh, cố khắc chi.',
      vi: 'Phàm đánh trận là nhờ dũng khí. Hồi trống thứ nhất làm hăng hái khí thế, đến lần thứ hai thì khí suy, lần thứ ba thì khí cạn. Bên kia cạn, bên ta đầy, nên thắng được họ.',
      notes: [['夫 phù', 'trợ từ phát ngữ đầu câu: phàm, ôi'], ['一鼓 nhất cổ', '一 số từ + 鼓 (dt trống → động từ: đánh trống)'], ['再 tái', 'số từ: lần thứ hai'], ['竭 kiệt', 'cạn'], ['彼 bỉ', 'đại từ: bên kia (quân Tề)'], ['盈 doanh', 'đầy'], ['克 khắc', 'thắng']],
      guide: ['一, 再, 三 ở đây làm thành phần gì? 再 có nghĩa “lại” như tiếng Hán hiện đại không?', 'Tìm một chữ hoạt dụng trong đoạn (gợi ý: 鼓).'],
      comment: '<p>Ba số từ 一, <b>再</b>, 三 đứng trước động từ, làm trạng ngữ chỉ <b>số lần</b>. 再 trong văn ngôn là <b>“hai lần, lần thứ hai”</b>, không phải “lại, nữa” như hiện đại — bẫy dịch rất phổ biến. 鼓 vốn là danh từ “trống”, ở đây dùng như động từ “đánh trống” (bài Hoạt dụng). Thành ngữ “nhất cổ tác khí” ra đời từ đây.</p>' }
  ],
  concepts: [
    { id: 'sotu', han: '數詞', term: 'Số từ', def: 'Từ biểu thị số lượng hoặc thứ tự. Làm định ngữ (三人), trạng ngữ chỉ số lần (三省), vị ngữ (車千乘). Văn ngôn Tiên Tần đặt số từ thẳng trước danh từ, không cần lượng từ.', ex: '三人行，必有我師焉; 吾日三省吾身.', counter: 'Hán hiện đại: 三個人 (bắt buộc lượng từ).', rel: ['thuc-tu', 'uocso', 'huso'] },
    { id: 'uocso', han: '約數', term: 'Số ước lượng và cách nối số lẻ', def: '數 (vài) đặt trước; 餘 (hơn) đặt sau; 可 (khoảng) đặt trước, 許 (chừng) đặt sau. 有 = 又 nối số lẻ: 十有五 = mười lăm. 再 = hai lần, lần thứ hai.', ex: '潭中魚可百許頭; 十餘年; 吾十有五而志於學; 再而衰.', counter: '可 = có thể, 許 = cho phép, 再 = lại (nghĩa khác, khi không đi với số).', rel: ['sotu'] },
    { id: 'huso', han: '虛數', term: 'Hư số', def: '三, 九, 百, 千, 萬 dùng để chỉ “nhiều lần, rất nhiều”, không phải con số chính xác.', ex: '三思而後行; 雖九死其猶未悔; 九牛一毛.', counter: 'Thực số (số đếm thật): 三人行.', rel: ['sotu'] }
  ],
  drills: [
    { t: 'mcq', ch: '十有五', q: '吾十有五而志於學 — 十有五 là:', o: ['Mười có năm', 'Mười lăm (有 = 又 nối số lẻ)', 'Mười hoặc năm', 'Năm mươi'], a: 1, why: '有 đọc như 又, dùng nối số chẵn với số lẻ.' },
    { t: 'mcq', ch: '可百許', q: '潭中魚可百許頭 — dịch:', o: ['Cá trong đầm có thể cho phép trăm con', 'Cá trong đầm khoảng trăm con', 'Cá trong đầm hơn trăm con', 'Trăm con cá có thể ở đầm'], a: 1, why: '可…許 bao quanh số = khoảng chừng.' },
    { t: 'mcq', ch: '再', q: '一鼓作氣，再而衰 — 再 nghĩa là:', o: ['Lại, nữa', 'Lần thứ hai', 'Rồi sau đó', 'Mãi mãi'], a: 1, why: 'Trong văn ngôn 再 = hai lần / lần thứ hai.' },
    { t: 'mcq', ch: '三思', q: '季文子三思而後行 — 三 là:', o: ['Đúng ba lần', 'Hư số: nhiều lần', 'Người thứ ba', 'Ba người'], a: 1, why: '三 chỉ nhiều lần, cân nhắc kỹ.' },
    { t: 'mcq', ch: '三人行', q: 'Vì sao 三人行 không có lượng từ?', o: ['Viết thiếu', 'Văn ngôn Tiên Tần số từ đi thẳng với danh từ', '人 là lượng từ', 'Vì là thơ'], a: 1, why: 'Lượng từ chỉ phát triển dần từ đời Hán.' },
    { t: 'mcq', ch: '三顧', q: '三顧臣於草廬之中 — 三 làm thành phần gì?', o: ['Định ngữ', 'Trạng ngữ chỉ số lần', 'Chủ ngữ', 'Tân ngữ'], a: 1, why: 'Số từ đứng trước động từ 顧 → số lần.' },
    { t: 'mcq', ch: '十餘年', q: '十餘年 nghĩa là:', o: ['Mười năm thừa', 'Hơn mười năm', 'Mười một năm', 'Gần mười năm'], a: 1, why: '餘 sau số = hơn.' },
    { t: 'tr', src: '潭中魚可百許頭，皆若空游無所依。', rd: 'Đàm trung ngư khả bách hử đầu, giai nhược không du vô sở y.', a: 'Cá trong đầm khoảng trăm con, đều như bơi giữa khoảng không, chẳng dựa vào đâu.', why: '可…許: khoảng; 頭: lượng từ; 皆: đều.' },
    { t: 'tr', src: '一鼓作氣，再而衰，三而竭。', rd: 'Nhất cổ tác khí, tái nhi suy, tam nhi kiệt.', a: 'Hồi trống đầu làm hăng khí thế, lần thứ hai thì suy, lần thứ ba thì cạn.', why: '再 = lần thứ hai; số từ làm trạng ngữ số lần.' }
  ],
  socra: ['Gặp con số trong câu, làm sao biết đó là số thật hay hư số?', 'Đặt một câu văn ngôn có số ước lượng dùng 餘 và một câu dùng 可…許.'],
  feynman: 'Giảng lại: số từ đứng ở đâu, 有 nối số lẻ, bốn chữ ước lượng 數 餘 可 許, và hư số — mỗi ý một ví dụ.',
  essay: 'Dịch đoạn Luận ngữ 2.4 (吾十有五而志於學…) và giải thích mọi số từ trong đoạn.',
  exam: {
    points: ['Số từ: biểu thị số lượng, thứ tự; làm định ngữ, trạng ngữ (số lần), vị ngữ', 'Loại: số đếm, thứ tự, phân số (三分之一, 什一), bội số (倍), ước lượng, hư số', 'Đứng thẳng trước danh từ, không cần lượng từ (三人行); sau danh từ khi đếm (千乘之國)', '有 = 又 nối số lẻ (十有五); 再 = hai lần', 'Ước lượng: 數 (vài), 餘 (hơn), 可…許 (khoảng)', 'Hư số 三 九 百 千 萬 = nhiều (三思而後行, 九死)', 'Lượng từ: Tiên Tần chủ yếu là đơn vị đo (尺 寸 斗 乘 匹 頭); động lượng từ hầu như chưa có'],
    qs: ['Trình bày đặc điểm số từ và lượng từ trong Hán văn cổ, so sánh với tiếng Hán hiện đại.', 'Giải thích các con số trong: 吾十有五而志於學 / 潭中魚可百許頭 / 三思而後行.']
  },
  readings: ['Giáo trình của lớp: Số từ, lượng từ', '王力《古代漢語》— 數詞和量詞', 'Tả truyện · Tào Quế luận chiến (đọc trọn)']
};

const HV_PHOTU = {
  id: 'hv-photu', kind: 'lang', short: 'Phó từ', title: 'Phó từ', sub: 'Sáu nhóm: thời gian, phủ định, mức độ, phạm vi, tình thái – ngữ khí, khiêm kính; phân biệt 不 弗 / 毋 勿 / 未 / 非; những chữ “giống hiện đại mà nghĩa khác” (少, 稍, 再, 卒)', who: 'Phần IV · Ngữ pháp hư từ',
  goals: ['Phát biểu ý nghĩa, chức năng của phó từ và kể sáu nhóm', 'Phân biệt các phó từ phủ định 不 弗 毋 勿 未 非 莫', 'Nhận diện phó từ phạm vi toàn bộ (皆 咸 悉 俱) và hạn chế (唯 獨 但 徒)', 'Nhận diện phó từ khiêm kính (請 敬 竊 謹 伏) và dịch đúng sắc thái', 'Tránh bẫy nghĩa: 少 = hơi, 稍 = dần dần, 再 = hai lần, 卒 = cuối cùng, 益 = càng'],
  q: 'Khuất Nguyên nói 舉世皆濁我獨清 — “cả đời đều đục, mình ta trong”. Hai chữ nhỏ 皆 và 獨 làm nên toàn bộ sức nặng của câu. Những chữ “nhỏ” ấy là gì, và tại sao bỏ chúng đi thì câu mất hồn?',
  context: '<p>Phó từ mở đầu phần <b>hư từ</b> (虛詞) — những từ không có nghĩa thực mà chỉ có <b>nghĩa ngữ pháp</b>. Một số giáo trình xếp phó từ vào thực từ, một số xếp vào hư từ; giáo trình của lớp xếp vào hư từ cùng giới từ, liên từ, trợ từ, ngữ khí từ. Đề thi hay hỏi <b>phân loại phó từ trong câu</b> và <b>dịch đúng sắc thái</b> (nhất là phủ định và khiêm kính).</p>',
  lecture: [
    { h: '📋 Khung bài (trình bày theo cách của lớp)', html: `<p class="muted sm">Chưa có slide của cô cho bài này — khung dưới theo cách trình bày của các bài trước; phần thời thể khớp với slide Động từ của cô.</p>
<ul><li><b>Ý nghĩa</b>: phó từ 副詞 biểu thị <b>thời gian, phủ định, mức độ, phạm vi, tình thái</b>… của hành động hay tính chất.</li>
<li><b>Chức năng</b>: làm <b>trạng ngữ</b>, đứng <b>trước</b> động từ hoặc hình dung từ; thường không đứng một mình làm vị ngữ.</li></ul>
<table class="ac-tbl"><tr><th>Nhóm</th><th>Chữ thường gặp</th></tr>
<tr><td>Thời gian (thời thể)</td><td>quá khứ 已 曾 既 嘗; hiện tại 正 當 方; tương lai 將 且; khác: 始 (mới), 遂 (bèn), 卒 (cuối cùng), 復 (lại)</td></tr>
<tr><td>Phủ định</td><td>不 弗 毋 勿 未 非 莫 無</td></tr>
<tr><td>Mức độ</td><td>甚 至 極 最 太 頗 益 愈 尤 少 稍</td></tr>
<tr><td>Phạm vi</td><td>toàn bộ: 皆 咸 悉 俱 盡 / hạn chế: 唯(惟) 獨 但 徒 特 止</td></tr>
<tr><td>Tình thái – ngữ khí</td><td>必 固 誠 信 果 蓋 殆 其 豈 寧 庶幾</td></tr>
<tr><td>Khiêm kính</td><td>請 敬 謹 竊 伏 (khiêm); 幸 辱 惠 (kính, cảm ơn người)</td></tr></table>
<p><b>Trật tự</b> (nhớ slide Động từ): {PT phủ/khẳng định … PT khả năng} – Đgt. Phó từ phủ định thường đứng xa nhất: 不敢明言.</p>` },
    { h: 'Phó từ phủ định — phân biệt kỹ', html: `<table class="ac-tbl"><tr><th>Chữ</th><th>Nghĩa, cách dùng</th><th>Ví dụ</th></tr>
<tr><td>不 bất</td><td>phủ định thông thường: không</td><td><b>不</b>亦說乎</td></tr>
<tr><td>弗 phất</td><td>không (thường trước tha động từ, tân ngữ lược đi; gần như 不 + 之)</td><td>雖有嘉肴，<b>弗</b>食，不知其旨也 (Lễ ký) — dù có món ngon, không ăn (nó) thì không biết vị ngon</td></tr>
<tr><td>毋 vô / 勿 vật</td><td>cấm chỉ, khuyên ngăn: chớ, đừng</td><td>己所不欲，<b>勿</b>施於人 (Luận ngữ 15.24) — điều mình không muốn, chớ làm cho người</td></tr>
<tr><td>未 vị</td><td>chưa</td><td><b>未</b>知生，焉知死 (11.12) — chưa biết sống, sao biết chết</td></tr>
<tr><td>非 phi</td><td>phủ định phán đoán: không phải (là)</td><td>子<b>非</b>魚 (Trang Tử) — anh không phải là cá</td></tr>
<tr><td>莫 mạc</td><td>(đại từ phiếm chỉ) không ai; về sau cũng dùng như “chớ”</td><td><b>莫</b>己知也 — không ai biết mình</td></tr>
<tr><td>無 vô</td><td>động từ “không có”; cũng dùng như 毋 “chớ”</td><td><b>無</b>欲速 (13.17) — chớ muốn nhanh</td></tr></table>
<p><b>Phủ định kép</b> = khẳng định mạnh: 非不 (không phải không), 無不 (không gì không), 莫不 (không ai không): 城非不高也 (bài Hình dung từ).</p>` },
    { h: 'Mức độ và phạm vi', html: `<p><b>Mức độ</b>: 甚 thậm (rất), 至 chí (cực), 最 tối (nhất), 太 thái (quá), 頗 phả (khá), 益/愈 ích/dũ (càng), 尤 vưu (càng, nhất là).</p>
<ul><li><b>甚</b>矣，汝之不惠 (Liệt Tử) — quá lắm, cái sự không khôn của ông.</li>
<li><b>Bẫy</b>: <b>少</b> thiểu = <b>hơi, một chút</b> (太后之色<b>少</b>解 — sắc mặt thái hậu hơi dịu đi, Chiến quốc sách); <b>稍</b> sảo = <b>dần dần</b> (稍出近之 — dần dần ra đến gần, Kiềm chi lư), không phải “hơi” như hiện đại.</li></ul>
<p><b>Phạm vi</b>:</p>
<ul><li>Toàn bộ: 皆 giai, 咸 hàm, 悉 tất, 俱 câu, 盡 tận — đều, hết thảy.</li>
<li>Hạn chế: 唯/惟 duy, 獨 độc, 但 đãn, 徒 đồ, 特 đặc — chỉ.<br><b>唯</b>仁者能好人，能惡人 (Luận ngữ 4.3) — chỉ người có nhân mới biết yêu người, biết ghét người.<br>空山不見人，<b>但</b>聞人語響 (Vương Duy) — núi vắng không thấy người, chỉ nghe tiếng người vọng.</li></ul>` },
    { h: 'Tình thái – ngữ khí và khiêm kính', html: `<p><b>Tình thái</b> (thái độ của người nói):</p>
<ul><li>Khẳng định: <b>必</b> tất (ắt): 三人行，<b>必</b>有我師焉; <b>固</b> cố (vốn, vốn dĩ): 汝心之固，<b>固</b>不可徹 (chữ 固 thứ hai là phó từ); <b>誠</b>/<b>信</b> (thật).</li>
<li>Phỏng đoán: <b>蓋</b> cái (có lẽ, đại khái), <b>殆</b> đãi (e rằng), <b>其</b> kì (có lẽ, há).</li>
<li>Phản vấn: <b>豈</b> khởi (há, lẽ nào), <b>寧</b> ninh (há, thà).</li></ul>
<p><b>Khiêm kính</b> — hay ra đề dịch vì dịch sai sắc thái là mất ý:</p>
<table class="ac-tbl"><tr><th>Chữ</th><th>Sắc thái</th><th>Dịch</th></tr>
<tr><td>請 thỉnh</td><td>khiêm: xin (để tôi…)</td><td>王好戰，<b>請</b>以戰喻 (Mạnh Tử) — vua thích đánh trận, xin lấy việc đánh trận làm ví dụ</td></tr>
<tr><td>敢 cảm</td><td>khiêm: dám (mạo muội)</td><td><b>敢</b>問死 (Luận ngữ 11.12) — dám hỏi về cái chết</td></tr>
<tr><td>竊 thiết</td><td>khiêm: trộm (nghĩ)</td><td><b>竊</b>以為 — trộm nghĩ rằng</td></tr>
<tr><td>伏 phục</td><td>khiêm: cúi (mong)</td><td><b>伏</b>惟 — cúi nghĩ</td></tr>
<tr><td>幸 hạnh, 辱 nhục</td><td>kính: may được (người) …; (người) hạ cố</td><td>幸教 — may được dạy; 辱臨 — hạ cố đến</td></tr></table>` },
    { h: 'Những phó từ “giống hiện đại mà nghĩa khác”', html: `<table class="ac-tbl"><tr><th>Chữ</th><th>Văn ngôn</th><th>Hiện đại (dễ nhầm)</th></tr>
<tr><td>少</td><td>hơi, một chút</td><td>ít</td></tr><tr><td>稍</td><td>dần dần</td><td>hơi, chút</td></tr>
<tr><td>再</td><td>hai lần, lần thứ hai</td><td>lại, nữa</td></tr><tr><td>卒</td><td>cuối cùng (卒廷見相如)</td><td>lính (danh từ)</td></tr>
<tr><td>益</td><td>càng thêm</td><td>có ích</td></tr><tr><td>遂</td><td>bèn, liền</td><td>như ý (thành công)</td></tr>
<tr><td>曾</td><td>từng (thời thể); <b>ngay cả… cũng</b> (曾不若孀妻弱子)</td><td>từng</td></tr></table>
<p><b>Quy tắc làm bài</b>: gặp chữ quen mặt đứng trước động từ/hình dung từ, đừng vội dịch theo nghĩa hiện đại — đối chiếu bảng trên và ngữ cảnh.</p>` }
  ],
  texts: [
    { title: 'Cả đời đều đục, mình ta trong', src: 'Khuất Nguyên (tương truyền) · Ngư phủ (trích)', lang: 'zh-TW',
      orig: '屈原曰：「舉世皆濁我獨清，眾人皆醉我獨醒，是以見放。」',
      reading: 'Khuất Nguyên viết: “Cử thế giai trọc ngã độc thanh, chúng nhân giai tuý ngã độc tỉnh, thị dĩ kiến phóng.”',
      vi: 'Khuất Nguyên nói: “Cả đời đều đục, mình ta trong; mọi người đều say, mình ta tỉnh, vì thế mà bị đuổi.”',
      notes: [['舉世 cử thế', 'cả đời, khắp thiên hạ'], ['皆 giai', 'phó từ phạm vi toàn bộ: đều'], ['獨 độc', 'phó từ phạm vi hạn chế: chỉ, một mình'], ['是以 thị dĩ', 'vì thế (= 以是, giới tân đảo)'], ['見放 kiến phóng', '見 + động từ = bị (bị động): bị đuổi']],
      guide: ['Tìm các phó từ phạm vi, chia thành hai nhóm (toàn bộ / hạn chế).', '見放: 見 ở đây có nghĩa “thấy” không? (gợi ý: bài câu bị động)'],
      comment: '<p>Câu đối xứng hai vế, mỗi vế đặt <b>皆</b> (toàn bộ) đối với <b>獨</b> (hạn chế) — phó từ phạm vi tạo nên toàn bộ sức căng của câu. Cuối câu, <b>見</b>放 là dạng bị động bằng 見 (sẽ học ở bài câu bị động), không phải “thấy đuổi”.</p>' },
    { title: 'Chưa biết sống, sao biết chết', src: 'Luận ngữ · Tiên tiến 11.12', lang: 'zh-TW',
      orig: '季路問事鬼神。子曰：「未能事人，焉能事鬼？」曰：「敢問死。」曰：「未知生，焉知死？」',
      reading: 'Quý Lộ vấn sự quỷ thần. Tử viết: “Vị năng sự nhân, yên năng sự quỷ?” Viết: “Cảm vấn tử.” Viết: “Vị tri sinh, yên tri tử?”',
      vi: 'Quý Lộ hỏi về việc thờ quỷ thần. Khổng Tử nói: “Chưa thờ được người, sao thờ được quỷ?” (Quý Lộ) hỏi: “Dám hỏi về cái chết.” (Khổng Tử) nói: “Chưa biết sống, sao biết chết?”',
      notes: [['季路 Quý Lộ', 'tức Tử Lộ, học trò Khổng Tử'], ['事 sự', 'động từ: thờ, phụng sự'], ['未 vị', 'phó từ phủ định: chưa'], ['焉 yên', 'đại từ nghi vấn: sao, làm sao'], ['敢 cảm', 'phó từ khiêm kính: dám (xin)']],
      guide: ['未 khác 不 thế nào trong câu này? Thay 未 bằng 不 thì nghĩa đổi ra sao?', '敢 trong 敢問死 thuộc loại phó từ nào?'],
      comment: '<p>Hai lần <b>未</b> (chưa) tạo nên lập luận theo thứ tự: chưa làm được việc gần thì chưa nói việc xa. Nếu thay bằng 不 (không), câu thành phủ nhận tuyệt đối — mất đi ý “học theo trình tự”. <b>敢</b>問 là cách hỏi khiêm tốn quen thuộc của học trò.</p>' },
    { title: 'Trại hươu', src: 'Vương Duy · Lộc trại (thơ Đường, ngũ ngôn tứ tuyệt)', lang: 'zh-TW',
      orig: '空山不見人，但聞人語響。返景入深林，復照青苔上。',
      reading: 'Không sơn bất kiến nhân, đãn văn nhân ngữ hưởng. Phản ảnh nhập thâm lâm, phục chiếu thanh đài thượng.',
      vi: 'Núi vắng không thấy người, chỉ nghe tiếng người nói vọng lại. Bóng nắng chiều hắt vào rừng sâu, lại chiếu lên trên lớp rêu xanh.',
      notes: [['空山 không sơn', 'núi vắng'], ['不 bất', 'phó từ phủ định'], ['但 đãn', 'phó từ phạm vi hạn chế: chỉ'], ['響 hưởng', 'tiếng vọng'], ['返景 phản ảnh', '景 đọc ảnh = 影: ánh sáng phản chiếu, nắng chiều'], ['復 phục', 'phó từ: lại']],
      guide: ['Tìm ba phó từ trong bài, xếp vào nhóm.', 'Vì sao chữ 但 làm cảnh núi càng vắng hơn?'],
      comment: '<p>Ba phó từ nhỏ dựng nên cả bài: <b>不</b> (không thấy), <b>但</b> (chỉ nghe), <b>復</b> (lại chiếu). Chữ 但 làm cho tiếng người trở thành dấu hiệu duy nhất của sự sống — lấy động tả tĩnh.</p>' }
  ],
  concepts: [
    { id: 'photu', han: '副詞', term: 'Phó từ', def: 'Từ biểu thị thời gian, phủ định, mức độ, phạm vi, tình thái, khiêm kính… của hành động/tính chất; làm trạng ngữ, đứng trước động từ, hình dung từ.', ex: '舉世皆濁我獨清 (皆, 獨 — phạm vi).', counter: 'Động từ, hình dung từ (thực từ, làm vị ngữ được).', rel: ['hu-tu', 'pt-phudinh', 'pt-phamvi', 'pt-khiemkinh'] },
    { id: 'pt-phudinh', han: '不 弗 毋 勿 未 非', term: 'Phó từ phủ định', def: '不: không (thường); 弗: không (≈ 不之); 毋/勿: chớ (cấm chỉ); 未: chưa; 非: không phải (phủ định phán đoán); 莫: không ai (phiếm chỉ). Phủ định kép = khẳng định mạnh.', ex: '己所不欲，勿施於人; 未知生，焉知死; 子非魚.', counter: 'Động từ 無 (không có).', rel: ['photu'], write: '弗勿未' },
    { id: 'pt-phamvi', han: '皆 · 唯 · 獨 · 但', term: 'Phó từ phạm vi và mức độ', def: 'Phạm vi toàn bộ: 皆 咸 悉 俱 盡; hạn chế: 唯 獨 但 徒 特. Mức độ: 甚 至 最 太 頗 益 愈 尤; bẫy 少 = hơi, 稍 = dần dần.', ex: '舉世皆濁我獨清; 但聞人語響; 太后之色少解.', counter: 'Nghĩa hiện đại của 少 (ít), 稍 (hơi).', rel: ['photu'] },
    { id: 'pt-khiemkinh', han: '請 敢 竊 伏', term: 'Phó từ khiêm kính và tình thái', def: 'Khiêm: 請 (xin), 敢 (dám), 竊 (trộm), 伏 (cúi); kính: 幸, 辱. Tình thái: 必 (ắt), 固 (vốn), 蓋 (có lẽ), 殆 (e rằng), 豈 (há).', ex: '請以戰喻; 敢問死; 竊以為; 三人行，必有我師焉.', counter: 'Động từ 請 (mời), 敢 (năng nguyện).', rel: ['photu', 'khiemton'] }
  ],
  drills: [
    { t: 'mcq', q: 'Phó từ chủ yếu làm thành phần gì?', o: ['Chủ ngữ', 'Trạng ngữ, đứng trước động từ/hình dung từ', 'Tân ngữ', 'Định ngữ của danh từ'], a: 1, why: 'Phó từ bổ nghĩa cho động từ, hình dung từ.' },
    { t: 'mcq', ch: '勿', q: '己所不欲，勿施於人 — 勿 là:', o: ['Phủ định thường: không', 'Cấm chỉ: chớ', 'Chưa', 'Không phải'], a: 1, why: '毋/勿: chớ, đừng.' },
    { t: 'mcq', ch: '未', q: '未知生，焉知死 — 未 nghĩa là:', o: ['Không', 'Chưa', 'Chớ', 'Không phải'], a: 1, why: '未: chưa.' },
    { t: 'mcq', ch: '非', q: '子非魚 — 非 là:', o: ['Phủ định phán đoán: không phải là', 'Cấm chỉ', 'Chưa', 'Không có'], a: 0, why: '非 phủ định câu phán đoán.' },
    { t: 'mcq', ch: '皆…獨', q: '舉世皆濁我獨清 — 皆 và 獨 thuộc nhóm:', o: ['Thời gian', 'Phạm vi (toàn bộ / hạn chế)', 'Mức độ', 'Khiêm kính'], a: 1, why: '皆 đều (toàn bộ), 獨 chỉ (hạn chế).' },
    { t: 'mcq', ch: '但', q: '但聞人語響 — 但 nghĩa là:', o: ['Nhưng', 'Chỉ', 'Đều', 'Lại'], a: 1, why: 'Trong văn ngôn 但 thường là phó từ “chỉ”.' },
    { t: 'mcq', ch: '少', q: '太后之色少解 — 少 là:', o: ['Ít', 'Hơi (dịu đi một chút)', 'Trẻ', 'Dần dần'], a: 1, why: '少 phó từ mức độ = hơi.' },
    { t: 'mcq', ch: '稍', q: '稍出近之 (Kiềm chi lư) — 稍 là:', o: ['Hơi', 'Dần dần', 'Vội vàng', 'Một lần'], a: 1, why: '稍 văn ngôn = dần dần.' },
    { t: 'mcq', ch: '請', q: '王好戰，請以戰喻 — 請 thể hiện:', o: ['Mời vua', 'Khiêm: xin (để tôi) lấy việc đánh trận làm ví dụ', 'Cầu khẩn trời', 'Ra lệnh'], a: 1, why: '請 + động từ của người nói = xin được (khiêm).' },
    { t: 'mcq', ch: '固', q: '汝心之固，固不可徹 — chữ 固 thứ hai là:', o: ['Hình dung từ: cố chấp', 'Phó từ tình thái: vốn, thật là', 'Danh từ', 'Liên từ'], a: 1, why: 'Chữ 固 thứ nhất là hình dung từ (vị ngữ), chữ thứ hai đứng trước 不可徹 làm phó từ.' },
    { t: 'mcq', ch: '弗食', q: '雖有嘉肴，弗食，不知其旨也 — 弗食 hiểu là:', o: ['Không ăn (món ấy)', 'Chớ ăn', 'Chưa ăn', 'Không phải ăn'], a: 0, why: '弗 ≈ 不 + 之 (tân ngữ lược).' },
    { t: 'tr', src: '舉世皆濁我獨清，眾人皆醉我獨醒。', rd: 'Cử thế giai trọc ngã độc thanh, chúng nhân giai tuý ngã độc tỉnh.', a: 'Cả đời đều đục, mình ta trong; mọi người đều say, mình ta tỉnh.', why: '皆 phạm vi toàn bộ, 獨 phạm vi hạn chế.' },
    { t: 'tr', src: '未能事人，焉能事鬼？', rd: 'Vị năng sự nhân, yên năng sự quỷ?', a: 'Chưa thờ được người, sao thờ được quỷ?', why: '未: chưa; 焉: sao (nghi vấn); 事: thờ.' }
  ],
  socra: ['Lấy một câu có phủ định, thử thay 不 bằng 未, 勿, 非 — nghĩa đổi ra sao?', 'Kể ba phó từ có nghĩa văn ngôn khác nghĩa hiện đại.'],
  feynman: 'Giảng lại: phó từ là gì, sáu nhóm, cách phân biệt 不 弗 毋 勿 未 非 — mỗi chữ một ví dụ.',
  essay: 'Dịch và phân tích bài Lộc trại của Vương Duy: chỉ ra mọi phó từ, xếp nhóm, giải thích vai trò của chúng trong việc tả cảnh.',
  exam: {
    points: ['Phó từ: biểu thị thời gian, phủ định, mức độ, phạm vi, tình thái, khiêm kính; làm trạng ngữ trước động từ/hình dung từ', 'Thời gian (thời thể): 已 曾 既 嘗 / 正 當 方 / 將 且; 遂 卒 復', 'Phủ định: 不 (không), 弗 (≈不之), 毋 勿 (chớ), 未 (chưa), 非 (không phải), 莫 (không ai); phủ định kép = khẳng định mạnh', 'Mức độ: 甚 至 最 太 頗 益 愈; bẫy 少 = hơi, 稍 = dần dần', 'Phạm vi: toàn bộ 皆 咸 悉 俱 盡 / hạn chế 唯 獨 但 徒 特', 'Tình thái: 必 固 誠 蓋 殆 豈; khiêm kính: 請 敢 竊 伏 / 幸 辱', 'Trật tự: PT phủ định xa nhất … PT khả năng gần động từ nhất (不敢明言)'],
    qs: ['Trình bày phân loại phó từ trong Hán văn cổ, cho ví dụ mỗi loại.', 'Phân biệt 不, 未, 勿, 非 qua ví dụ.', 'Giải thích các phó từ trong: 舉世皆濁我獨清 / 王好戰，請以戰喻 / 太后之色少解.']
  },
  readings: ['Giáo trình của lớp: Hư từ — Phó từ', '楊伯峻《古漢語虛詞》 (tra từng phó từ)', '王力《古代漢語》— 副詞']
};

const HV_GIOITU = {
  id: 'hv-gioitu', kind: 'lang', short: 'Giới từ', title: 'Giới từ', sub: '於(于) 以 為 與 自 從 因; cụm giới tân đứng trước động từ (以米作餅) hay sau động từ (青於藍); 於 so sánh, 於 bị động; tân ngữ của 以 bị lược hoặc đảo', who: 'Phần IV · Ngữ pháp hư từ',
  goals: ['Phát biểu ý nghĩa, chức năng giới từ; nhận diện cụm giới tân', 'Nắm các nghĩa chính của 於: ở, từ, đối với, hơn (so sánh), bởi (bị động)', 'Nắm các nghĩa chính của 以: lấy, bằng, vì, theo; phân biệt giới từ 以 và liên từ 以', 'Nắm 為 (wèi: vì, cho; 為…所: bị), 與 (cùng, với), 自/從 (từ)', 'Xác định vị trí cụm giới tân (trước/sau động từ) và hiện tượng đảo, lược tân ngữ'],
  q: 'Tuân Tử viết 青，取之於藍，而青於藍 — trong một câu có hai chữ 於, một chữ là “từ”, một chữ là “hơn”. Cùng một chữ mà hai nghĩa — dựa vào đâu để biết?',
  context: '<p>Giới từ là hư từ <b>giới thiệu</b> một danh từ (tân ngữ của giới từ) vào câu để chỉ nơi chốn, thời gian, công cụ, nguyên nhân, đối tượng, so sánh… Slide Động từ của cô đã có <b>trật tự cụm Giới Tân</b>: {Giới từ + Tân ngữ} – Đgt – Tân ngữ (若以米作餅). Bài này đi sâu vào từng giới từ hay ra đề.</p>',
  lecture: [
    { h: '📋 Khung bài (trình bày theo cách của lớp)', html: `<p class="muted sm">Chưa có slide riêng của cô cho bài này; phần trật tự lấy từ slide Động từ của cô.</p>
<ul><li><b>Ý nghĩa</b>: giới từ 介詞 nối danh từ/đại từ với động từ, chỉ <b>nơi chốn, thời gian, công cụ, nguyên nhân, đối tượng, so sánh, bị động</b>.</li>
<li><b>Chức năng</b>: giới từ <b>không đứng một mình</b>; nó kết hợp với tân ngữ thành <b>cụm giới tân</b>, cụm này làm <b>trạng ngữ</b> (đứng trước động từ) hoặc <b>bổ ngữ</b> (đứng sau động từ).</li></ul>
<p><b>Trật tự cụm Giới Tân</b> (slide của cô): {Giới từ + Tân ngữ} – Đgt – Tân ngữ:</p>
<table class="ac-tbl"><tr><td>若</td><td>{以</td><td>米}</td><td>作</td><td>餅</td></tr><tr><td><i>liên</i></td><td><i>{giới</i></td><td><i>tân}</i></td><td><i>Đgt</i></td><td><i>tân</i></td></tr><tr><td>bèn</td><td>{lấy</td><td>gạo}</td><td>làm</td><td>bánh</td></tr></table>
<table class="ac-tbl"><tr><th>Giới từ</th><th>Nghĩa chính</th></tr>
<tr><td>於 (于, 乎) ư</td><td>ở, tại; từ; đối với; hơn (so sánh); bởi (bị động)</td></tr>
<tr><td>以 dĩ</td><td>lấy, bằng (công cụ); vì (nguyên nhân); theo; với tư cách</td></tr>
<tr><td>為 vị (wèi)</td><td>vì, cho, thay cho; 為…所 = bị</td></tr>
<tr><td>與 dữ</td><td>cùng, với</td></tr>
<tr><td>自, 從 tự, tòng</td><td>từ (nơi chốn, thời gian)</td></tr>
<tr><td>因 nhân</td><td>nhân, nhờ, theo</td></tr></table>` },
    { h: '於: một chữ, năm nghĩa — xác định bằng vị trí', html: `<p>Cụm 於 + tân ngữ thường đứng <b>sau</b> động từ/hình dung từ (làm bổ ngữ). Nghĩa của 於 tuỳ <b>từ đứng trước nó</b>:</p>
<table class="ac-tbl"><tr><th>Trước 於 là…</th><th>於 =</th><th>Ví dụ</th></tr>
<tr><td>động từ chỉ nơi chốn, tồn tại</td><td>ở, tại</td><td>公與之乘，戰<b>於</b>長勺 (Tả truyện) — đánh nhau <b>ở</b> Trường Thược<br>志<b>於</b>學 — để chí <b>vào</b> việc học</td></tr>
<tr><td>động từ chỉ lấy, rời, đến</td><td>từ</td><td>青，取之<b>於</b>藍 — màu xanh lấy <b>từ</b> cây chàm</td></tr>
<tr><td><b>hình dung từ</b></td><td><b>hơn</b> (so sánh)</td><td>而青<b>於</b>藍 — mà xanh <b>hơn</b> chàm; 苛政猛<b>於</b>虎也 — chính sự hà khắc dữ <b>hơn</b> hổ</td></tr>
<tr><td>động từ, chủ ngữ là bên chịu tác động</td><td><b>bởi</b> (bị động)</td><td>勞心者治人，勞力者治<b>於</b>人 (Mạnh Tử) — kẻ lao tâm cai trị người, kẻ lao lực bị người cai trị</td></tr>
<tr><td>động từ tâm lý, thái độ</td><td>đối với</td><td>吾<b>於</b>人也 — ta đối với người…</td></tr></table>
<p><b>Mẹo nhớ</b>: hình dung từ + 於 → “hơn”; động từ mà chủ ngữ là người chịu → “bởi”.</p>` },
    { h: '以: lấy, bằng, vì — và khi nào 以 là liên từ', html: `<ul><li><b>Công cụ, phương tiện</b> (lấy, bằng): <b>以</b>五十步笑百步 (Mạnh Tử) — <b>lấy</b> (việc chạy) năm mươi bước mà cười trăm bước; 若<b>以</b>米作餅 — lấy gạo làm bánh.</li>
<li><b>Nguyên nhân</b> (vì): 不<b>以</b>物喜，不<b>以</b>己悲 (Phạm Trọng Yêm, Nhạc Dương lâu ký) — không <b>vì</b> ngoại vật mà vui, không <b>vì</b> bản thân mà buồn.</li>
<li><b>Tân ngữ bị lược</b>: 以告 = 以之告 (đem việc ấy báo lại). <b>Tân ngữ đảo lên trước</b>: 何<b>以</b>知之 (lấy gì mà biết — đại từ nghi vấn); 是<b>以</b> (vì thế — 是 đảo).</li>
<li><b>Liên từ 以</b> (để, mà): nối hai động từ, vế sau là mục đích: 為圓<b>以</b>象天 — làm tròn <b>để</b> giống trời (slide). Phép thử: sau 以 là <b>danh từ</b> → giới từ; sau 以 là <b>động từ / cụm động từ</b> → liên từ.</li></ul>` },
    { h: '為, 與, 自/從', html: `<ul><li><b>為</b> (đọc vị, wèi): vì, cho, thay cho: <b>為</b>人謀而不忠乎 (Luận ngữ 1.4) — mưu tính <b>cho</b> người mà không hết lòng chăng?<br><b>Bị động</b>: <b>為</b> + tác nhân (+ 所) + động từ: 身死人手，<b>為</b>天下笑者，何也 (Giả Nghị, Quá Tần luận) — thân chết trong tay người, <b>bị</b> thiên hạ chê cười, là vì sao?<br>Phân biệt với động từ 為 (vi): làm, là (為圓 — làm thành hình tròn).</li>
<li><b>與</b>: cùng, với: <b>與</b>朋友交而不信乎 (1.4) — giao thiệp <b>với</b> bạn bè mà không giữ chữ tín chăng? (與 còn là liên từ “và”, động từ “cho, tham dự”.)</li>
<li><b>自, 從</b>: từ: 有朋<b>自</b>遠方來 (1.1) — có bạn <b>từ</b> phương xa đến.</li></ul>` },
    { h: 'Vị trí cụm giới tân & quy trình phân tích', html: `<table class="ac-tbl"><tr><th>Vị trí</th><th>Giới từ hay gặp</th><th>Ví dụ</th></tr>
<tr><td><b>Trước</b> động từ (trạng ngữ)</td><td>以, 為, 與, 自, 從, 因</td><td>以米作餅; 為人謀; 與朋友交; 自遠方來</td></tr>
<tr><td><b>Sau</b> động từ / hình dung từ (bổ ngữ)</td><td>於 (乎)</td><td>取之於藍; 青於藍; 治於人</td></tr></table>
<p>Khi dịch sang tiếng Việt, cụm 於 sau động từ thường giữ nguyên vị trí (“lấy từ chàm”); còn cụm 以 trước động từ thường dịch “lấy… mà…”.</p>
<p><b>Quy trình 4 bước khi gặp giới từ</b>: (1) tìm tân ngữ của giới từ (có bị lược hay đảo không?); (2) xem cụm giới tân đứng trước hay sau động từ; (3) xem từ đứng trước nó (động từ? hình dung từ?) để chọn nghĩa; (4) dịch rồi đọc lại.</p>` }
  ],
  texts: [
    { title: 'Xanh lấy từ chàm mà xanh hơn chàm', src: 'Tuân Tử · Khuyến học (trích)', lang: 'zh-TW',
      orig: '君子曰：學不可以已。青，取之於藍，而青於藍；冰，水為之，而寒於水。',
      reading: 'Quân tử viết: Học bất khả dĩ dĩ. Thanh, thủ chi ư lam, nhi thanh ư lam; băng, thuỷ vi chi, nhi hàn ư thuỷ.',
      vi: 'Người quân tử nói: Việc học không thể dừng lại. Màu xanh lấy từ cây chàm mà xanh hơn chàm; băng do nước làm thành mà lạnh hơn nước.',
      notes: [['不可以已 bất khả dĩ dĩ', '可以: có thể; 已 (động từ): thôi, dừng'], ['取之於藍 thủ chi ư lam', '於 = từ (sau động từ 取 “lấy”)'], ['青於藍 thanh ư lam', '於 = hơn (sau hình dung từ 青)'], ['水為之 thuỷ vi chi', '為 (vi) động từ: làm thành; 之 đại từ (băng)'], ['寒於水 hàn ư thuỷ', '於 = hơn (sau hình dung từ 寒)']],
      guide: ['Câu có bao nhiêu chữ 於? Nghĩa mỗi chữ là gì, dựa vào từ đứng trước?', 'Chữ 為 trong 水為之 là giới từ hay động từ?'],
      comment: '<p>Ba chữ 於 trong một đoạn ngắn là bài tập hoàn hảo: <b>取之於藍</b> (sau động từ “lấy” → <b>từ</b>), <b>青於藍</b> và <b>寒於水</b> (sau hình dung từ → <b>hơn</b>). 為 trong 水為之 là <b>động từ</b> (làm thành), không phải giới từ. “Thanh xuất ư lam” — trò giỏi hơn thầy — là thành ngữ rút từ câu này.</p>' },
    { title: 'Năm mươi bước cười trăm bước', src: 'Mạnh Tử · Lương Huệ vương thượng (trích)', lang: 'zh-TW',
      orig: '王好戰，請以戰喻。填然鼓之，兵刃既接，棄甲曳兵而走。或百步而後止，或五十步而後止。以五十步笑百步，則何如？',
      reading: 'Vương hiếu chiến, thỉnh dĩ chiến dụ. Điền nhiên cổ chi, binh nhận ký tiếp, khí giáp duệ binh nhi tẩu. Hoặc bách bộ nhi hậu chỉ, hoặc ngũ thập bộ nhi hậu chỉ. Dĩ ngũ thập bộ tiếu bách bộ, tắc hà như?',
      vi: 'Vua thích đánh trận, xin lấy việc đánh trận làm ví dụ. Trống thúc thùng thùng, binh khí vừa giáp nhau, (quân lính) vứt giáp kéo binh khí mà chạy. Có kẻ chạy trăm bước mới dừng, có kẻ chạy năm mươi bước mới dừng. Kẻ (chạy) năm mươi bước lấy đó mà cười kẻ trăm bước, thì thế nào?',
      notes: [['請 thỉnh', 'phó từ khiêm kính: xin'], ['以戰喻 dĩ chiến dụ', '以 giới từ: lấy (việc đánh trận) làm ví dụ'], ['填然 điền nhiên', 'từ tượng thanh: thùng thùng'], ['鼓之 cổ chi', '鼓 dt → động từ: đánh trống; 之 trợ từ đệm âm tiết'], ['既 ký', 'phó từ thời gian: đã'], ['或 hoặc', 'đại từ phiếm chỉ: có kẻ'], ['以五十步笑百步', '以 giới từ: lấy (việc chạy 50 bước) mà cười']],
      guide: ['Tìm hai chữ 以. Tân ngữ của mỗi chữ là gì?', 'Đoạn này ôn được những bài nào khác? (phó từ, đại từ, hoạt dụng)'],
      comment: '<p>Đoạn “ngũ thập bộ tiếu bách bộ” là bài ôn tập tuyệt vời: giới từ <b>以</b> (hai lần), phó từ khiêm kính <b>請</b>, phó từ thời gian <b>既</b>, đại từ phiếm chỉ <b>或</b>, danh từ dùng như động từ <b>鼓</b>. Rất hợp kiểu đề “chỉ ra và giải thích các hiện tượng ngữ pháp trong đoạn văn”.</p>' },
    { title: 'Ba điều tự xét mỗi ngày', src: 'Luận ngữ · Học nhi 1.4', lang: 'zh-TW',
      orig: '曾子曰：「吾日三省吾身：為人謀而不忠乎？與朋友交而不信乎？傳不習乎？」',
      reading: 'Tăng Tử viết: “Ngô nhật tam tỉnh ngô thân: Vị nhân mưu nhi bất trung hồ? Dữ bằng hữu giao nhi bất tín hồ? Truyền bất tập hồ?”',
      vi: 'Tăng Tử nói: “Ta mỗi ngày ba lần tự xét mình: mưu tính cho người khác mà không hết lòng chăng? Giao thiệp với bạn bè mà không giữ chữ tín chăng? (Thầy) truyền dạy mà không ôn tập chăng?”',
      notes: [['日 nhật', 'danh từ làm trạng ngữ: mỗi ngày (slide hoạt dụng)'], ['三 tam', 'số từ chỉ số lần'], ['為 vị', 'giới từ: cho, vì'], ['與 dữ', 'giới từ: với'], ['傳 truyền', 'điều được truyền dạy'], ['乎 hồ', 'ngữ khí từ nghi vấn']],
      guide: ['為 và 與 ở đây là giới từ. Tân ngữ của chúng là gì? Cụm giới tân đứng trước hay sau động từ?', 'Đoạn này còn ôn được bài nào? (日, 三)'],
      comment: '<p>Hai cụm giới tân <b>為人</b> và <b>與朋友</b> đều đứng <b>trước</b> động từ (謀, 交), đúng mô hình {Giới + Tân} – Đgt trong slide của cô. Đoạn này còn có 日 (danh từ làm trạng ngữ — đúng ví dụ slide hoạt dụng) và 三 (số từ chỉ số lần).</p>' }
  ],
  concepts: [
    { id: 'gioitu', han: '介詞', term: 'Giới từ và cụm giới tân', def: 'Hư từ giới thiệu danh từ/đại từ vào câu (nơi chốn, thời gian, công cụ, nguyên nhân, đối tượng, so sánh, bị động). Không đứng một mình; cùng tân ngữ tạo cụm giới tân làm trạng ngữ (trước động từ) hoặc bổ ngữ (sau động từ).', ex: '{以米}作餅; 取之{於藍}.', counter: 'Động từ (vị ngữ được); liên từ (nối hai vế).', rel: ['hu-tu', 'gt-yu', 'gt-yi'] },
    { id: 'gt-yu', han: '於', term: 'Giới từ 於 (于, 乎)', def: 'Ở, tại; từ; đối với; hơn (sau hình dung từ — so sánh); bởi (bị động). Cụm 於 thường đứng sau động từ/hình dung từ. Chọn nghĩa dựa vào từ đứng trước.', ex: '取之於藍 (từ); 青於藍 (hơn); 治於人 (bởi); 苛政猛於虎 (hơn).', counter: '於 thán từ (ô — ôi) hiếm gặp.', rel: ['gioitu'], write: '於' },
    { id: 'gt-yi', han: '以 · 為 · 與', term: 'Giới từ 以, 為, 與, 自/從', def: '以: lấy, bằng, vì (tân ngữ có thể lược: 以告, hoặc đảo: 何以, 是以); 以 + động từ = liên từ “để”. 為 (vị): vì, cho; 為…(所) = bị. 與: cùng, với. 自/從: từ.', ex: '以五十步笑百步; 不以物喜; 為人謀; 為天下笑; 與朋友交; 有朋自遠方來.', counter: '為 (vi) động từ: làm, là.', rel: ['gioitu'] }
  ],
  drills: [
    { t: 'mcq', q: 'Đặc điểm nào đúng với giới từ?', o: ['Đứng một mình làm vị ngữ', 'Kết hợp với tân ngữ thành cụm giới tân, làm trạng ngữ hoặc bổ ngữ', 'Luôn đứng cuối câu', 'Là thực từ'], a: 1, why: 'Giới từ không đứng một mình.' },
    { t: 'mcq', ch: '取之於藍', q: '於 trong 取之於藍 nghĩa là:', o: ['Ở', 'Từ', 'Hơn', 'Bởi'], a: 1, why: 'Sau động từ 取 (lấy) → từ.' },
    { t: 'mcq', ch: '青於藍', q: '於 trong 青於藍 nghĩa là:', o: ['Từ', 'Ở', 'Hơn', 'Vì'], a: 2, why: 'Sau hình dung từ 青 → so sánh: hơn.' },
    { t: 'mcq', ch: '治於人', q: '勞力者治於人 — 於 nghĩa là:', o: ['Hơn', 'Bởi (bị động)', 'Từ', 'Đối với'], a: 1, why: 'Kẻ lao lực bị người cai trị.' },
    { t: 'mcq', ch: '以', q: '不以物喜，不以己悲 — 以 nghĩa là:', o: ['Lấy', 'Vì (nguyên nhân)', 'Để', 'Từ'], a: 1, why: 'Không vì ngoại vật mà vui.' },
    { t: 'mcq', ch: '以象天', q: '為圓以象天 — 以 ở đây là:', o: ['Giới từ: lấy', 'Liên từ: để (sau nó là động từ 象)', 'Động từ', 'Đại từ'], a: 1, why: 'Sau 以 là động từ → liên từ chỉ mục đích.' },
    { t: 'mcq', ch: '何以', q: '何以知之 — vì sao 何 đứng trước 以?', o: ['Viết sai', 'Đại từ nghi vấn làm tân ngữ của giới từ được đảo lên trước', '何 là chủ ngữ', 'Để vần'], a: 1, why: 'Giống quy tắc 吾誰欺 ở bài Đại từ.' },
    { t: 'mcq', ch: '為人謀', q: '為人謀而不忠乎 — 為 đọc và nghĩa:', o: ['vi — làm', 'vị — cho, vì (giới từ)', 'vi — là', 'vị — bị'], a: 1, why: 'Mưu tính cho người.' },
    { t: 'mcq', ch: '為天下笑', q: '身死人手，為天下笑者 — 為 là:', o: ['Làm', 'Bị (bị động)', 'Cho', 'Là'], a: 1, why: '為 + tác nhân + động từ = bị.' },
    { t: 'mcq', ch: '與朋友交', q: 'Cụm 與朋友 trong 與朋友交 đứng ở đâu so với động từ?', o: ['Sau động từ (bổ ngữ)', 'Trước động từ (trạng ngữ)'], a: 1, why: '{與 + 朋友} – 交: đúng mô hình giới tân của slide.' },
    { t: 'tr', src: '青，取之於藍，而青於藍。', rd: 'Thanh, thủ chi ư lam, nhi thanh ư lam.', a: 'Màu xanh lấy từ cây chàm mà xanh hơn chàm.', why: '於 thứ nhất: từ; 於 thứ hai: hơn.' },
    { t: 'tr', src: '以五十步笑百步，則何如？', rd: 'Dĩ ngũ thập bộ tiếu bách bộ, tắc hà như?', a: 'Lấy (việc chạy) năm mươi bước mà cười (kẻ chạy) trăm bước, thì thế nào?', why: '以: giới từ “lấy”; 何如: thế nào.' },
    { t: 'tr', src: '勞心者治人，勞力者治於人。', rd: 'Lao tâm giả trị nhân, lao lực giả trị ư nhân.', a: 'Kẻ lao tâm cai trị người, kẻ lao lực bị người cai trị.', why: '於 sau động từ, chủ ngữ là bên chịu → bị động.' }
  ],
  socra: ['Đưa mình một câu có 於, mình sẽ xác định nghĩa theo từ đứng trước.', 'Phép thử nào phân biệt 以 giới từ và 以 liên từ?'],
  feynman: 'Giảng lại: giới từ là gì, cụm giới tân đứng ở đâu, năm nghĩa của 於, và 以 giới từ khác 以 liên từ thế nào.',
  essay: 'Dịch đoạn Tuân Tử “Học bất khả dĩ dĩ…” và đoạn “ngũ thập bộ tiếu bách bộ”, chỉ ra mọi giới từ, phó từ, đại từ trong hai đoạn.',
  exam: {
    points: ['Giới từ: giới thiệu danh từ/đại từ vào câu; không đứng một mình; cụm giới tân làm trạng ngữ (trước Đgt) hoặc bổ ngữ (sau Đgt)', 'Trật tự (slide): {Giới từ + Tân ngữ} – Đgt – Tân ngữ (若以米作餅)', '於: ở/tại; từ (取之於藍); hơn — sau hình dung từ (青於藍, 猛於虎); bởi — bị động (治於人); đối với', '以: lấy, bằng (以五十步笑百步); vì (不以物喜); tân ngữ lược (以告) hoặc đảo (何以, 是以); 以 + động từ = liên từ “để” (以象天)', '為 (vị): vì, cho (為人謀); 為…(所): bị (為天下笑); khác 為 (vi) động từ', '與: cùng, với; 自/從: từ; 因: nhân, nhờ'],
    qs: ['Trình bày khái niệm giới từ và vị trí cụm giới tân trong Hán văn cổ.', 'Phân tích các nghĩa của 於 qua: 取之於藍 / 青於藍 / 勞力者治於人.', 'Phân biệt 以 giới từ và 以 liên từ. Cho ví dụ.']
  },
  readings: ['Giáo trình của lớp: Hư từ — Giới từ', '楊伯峻《古漢語虛詞》— mục 於, 以, 為, 與', 'Tuân Tử · Khuyến học (đọc trọn)']
};

const HV_LIENTU = {
  id: 'hv-lientu', kind: 'lang', short: 'Liên từ', title: 'Liên từ', sub: '而 (thuận, nghịch, giả thiết, nối trạng thái); 與 và 及; 且; 則; 雖; 故, 是以; 若, 苟, 如; 然, 然則; 以 chỉ mục đích', who: 'Phần IV · Ngữ pháp hư từ',
  goals: ['Phát biểu ý nghĩa, chức năng liên từ; phân biệt liên từ với giới từ', 'Nắm năm cách dùng của 而 và cách xác định quan hệ thuận / nghịch', 'Nhận diện liên từ điều kiện – kết quả (則), nhượng bộ (雖), nhân quả (故, 是以), giả thiết (若, 苟, 如)', 'Phân biệt 與 liên từ (và) và 與 giới từ (với)', 'Dịch đúng 然, 然而, 然則'],
  q: 'Khổng Tử nói 學而時習之 và 人不知而不慍. Cùng một chữ 而, câu đầu nghĩa là “rồi”, câu sau lại là “mà (không)”. Một chữ nối mà nghĩa ngược nhau — dựa vào đâu để chọn?',
  context: '<p>Liên từ nối từ, cụm từ hoặc vế câu, chỉ ra <b>quan hệ logic</b> giữa chúng. Đây là chìa khoá để đọc <b>câu phức</b> (bài 29). 而 là hư từ xuất hiện nhiều bậc nhất trong văn ngôn — gần như chắc chắn có trong đề.</p>',
  lecture: [
    { h: '📋 Khung bài (trình bày theo cách của lớp)', html: `<p class="muted sm">Chưa có slide riêng của cô cho bài này. Phần 以 liên từ lấy từ slide Động từ (為圓以象天).</p>
<ul><li><b>Ý nghĩa</b>: liên từ 連詞 biểu thị quan hệ giữa các thành phần được nối: đẳng lập, tiếp nối, chuyển ngoặt, điều kiện, nhân quả, giả thiết, nhượng bộ, mục đích.</li>
<li><b>Chức năng</b>: chỉ <b>nối</b>, không làm thành phần câu.</li></ul>
<table class="ac-tbl"><tr><th>Quan hệ</th><th>Liên từ</th><th>Nghĩa</th></tr>
<tr><td>Đẳng lập</td><td>與, 及, 而, 且</td><td>và, với; vừa… vừa</td></tr>
<tr><td>Tiếp nối</td><td>而, 則, 乃, 遂</td><td>rồi, thì, bèn</td></tr>
<tr><td>Chuyển ngoặt</td><td>而, 然, 然而</td><td>mà, nhưng</td></tr>
<tr><td>Điều kiện – kết quả</td><td>則</td><td>thì</td></tr>
<tr><td>Nhân quả</td><td>故, 是以, 以故</td><td>cho nên, vì thế</td></tr>
<tr><td>Giả thiết</td><td>若, 如, 苟, 使</td><td>nếu</td></tr>
<tr><td>Nhượng bộ</td><td>雖</td><td>tuy, dù</td></tr>
<tr><td>Mục đích</td><td>以</td><td>để</td></tr></table>
<p><b>Liên từ hay giới từ?</b> Giới từ dẫn một danh từ vào câu (與朋友交 — <i>với</i> bạn bè); liên từ nối hai thành phần ngang nhau (富與貴 — giàu <i>và</i> sang). Phép thử: đảo hai bên mà nghĩa không đổi → liên từ.</p>` },
    { h: '而: năm cách dùng', html: `<table class="ac-tbl"><tr><th>Cách dùng</th><th>Dịch</th><th>Ví dụ</th></tr>
<tr><td>Thuận, tiếp nối</td><td>rồi, và, mà</td><td>學<b>而</b>時習之 — học rồi thường luyện tập</td></tr>
<tr><td>Nghịch, chuyển ngoặt</td><td>mà (lại), nhưng</td><td>人不知<b>而</b>不慍 — người không biết (mình) mà không giận</td></tr>
<tr><td>Nối trạng ngữ với động từ</td><td>(không dịch, hoặc “mà”)</td><td>吾嘗終日<b>而</b>思矣 — ta từng suốt ngày mà nghĩ; 吾嘗跂<b>而</b>望矣 — kiễng chân mà trông</td></tr>
<tr><td>Giả thiết</td><td>nếu (mà)</td><td>人<b>而</b>無信，不知其可也 (2.22) — người mà không có chữ tín thì không biết làm sao được</td></tr>
<tr><td>Đại từ ngôi 2</td><td>mày, anh</td><td>(hiếm, xem bài Đại từ)</td></tr></table>
<p><b>Cách xác định thuận hay nghịch</b>: so nghĩa hai vế. Hai vế cùng chiều (học → luyện) → thuận; trái chiều (người không biết mình ↔ mình không giận; theo lẽ thường thì phải giận) → nghịch.</p>` },
    { h: '則, 雖, 故, 若/苟', html: `<ul><li><b>則</b> tắc — thì (điều kiện → kết quả): 學而不思<b>則</b>罔，思而不學<b>則</b>殆 (Luận ngữ 2.15) — học mà không nghĩ thì mờ mịt, nghĩ mà không học thì nguy.</li>
<li><b>雖</b> tuy — tuy, dù: <b>雖</b>有嘉肴，弗食，不知其旨也 (Lễ ký); 亦余心之所善兮，<b>雖</b>九死其猶未悔 (Ly tao).</li>
<li><b>故</b> cố — cho nên: <b>故</b>天將降大任於是人也 (Mạnh Tử); <b>是以</b> thị dĩ — vì thế (= 以是): 是以見放 (Ngư phủ).</li>
<li><b>苟</b> cẩu, <b>若</b> nhược, <b>如</b> như — nếu: <b>苟</b>志於仁矣，無惡也 (4.4) — nếu để chí vào điều nhân thì không làm điều ác; <b>苟</b>富貴，無相忘 (Sử ký, Trần Thiệp) — nếu giàu sang, chớ quên nhau.</li>
<li><b>且</b> thả — vả lại; đến… còn: 臣死<b>且</b>不避，卮酒安足辭 (Sử ký, Hồng Môn yến) — thần chết còn chẳng tránh, một chén rượu có đáng gì mà từ.</li></ul>` },
    { h: '與, 然, 以', html: `<ul><li><b>與</b> dữ — và (nối danh từ): 富<b>與</b>貴，是人之所欲也 (Luận ngữ 4.5) — giàu và sang là điều người ta ham muốn. (Nhớ: 與 giới từ = với; 與 động từ = cho; 與/歟 ngữ khí từ cuối câu hỏi.)</li>
<li><b>然</b> nhiên — nhưng: 然後 (sau đó); <b>然而</b> (nhưng mà); <b>然則</b> (vậy thì): 世有伯樂，<b>然後</b>有千里馬 (Hàn Dũ, Mã thuyết) — đời có Bá Nhạc, sau đó mới có ngựa thiên lý.<br>Phân biệt: 然 hậu tố hình dung từ (龐然, 填然); 然 = “như thế, đúng vậy”.</li>
<li><b>以</b> dĩ — để (mục đích, sau nó là động từ): 為圓<b>以</b>象天 (slide của cô).</li></ul>` }
  ],
  texts: [
    { title: 'Học rồi thường luyện tập', src: 'Luận ngữ · Học nhi 1.1', lang: 'zh-TW',
      orig: '子曰：「學而時習之，不亦說乎？有朋自遠方來，不亦樂乎？人不知而不慍，不亦君子乎？」',
      reading: 'Tử viết: “Học nhi thời tập chi, bất diệc duyệt hồ? Hữu bằng tự viễn phương lai, bất diệc lạc hồ? Nhân bất tri nhi bất uấn, bất diệc quân tử hồ?”',
      vi: 'Khổng Tử nói: “Học rồi thường xuyên ôn luyện, chẳng cũng vui sao? Có bạn từ phương xa đến, chẳng cũng vui sao? Người không biết đến mình mà mình không giận, chẳng cũng là người quân tử sao?”',
      notes: [['而 (學而時習之)', 'liên từ thuận: rồi'], ['時 thời', 'danh từ làm trạng ngữ: thường, đúng lúc'], ['之 chi', 'đại từ ngôi 3'], ['說 duyệt', '= 悅: vui'], ['自 tự', 'giới từ: từ'], ['而 (不知而不慍)', 'liên từ nghịch: mà (lại)'], ['慍 uấn', 'giận, bực'], ['不亦…乎', 'cấu trúc cố định: chẳng cũng… sao (bài 30)']],
      guide: ['Hai chữ 而 trong đoạn: chữ nào thuận, chữ nào nghịch? Giải thích.', 'Đoạn này ôn được những hư từ nào khác?'],
      comment: '<p>Câu mở đầu Luận ngữ chứa gần như đủ các bài đã học: <b>而</b> thuận (學而時習) và nghịch (不知而不慍), <b>時</b> danh từ làm trạng ngữ, <b>之</b> đại từ, <b>自</b> giới từ, <b>乎</b> ngữ khí từ, và cấu trúc cố định <b>不亦…乎</b>. Rất nên thuộc lòng để làm ví dụ khi thi.</p>' },
    { title: 'Học mà không nghĩ', src: 'Luận ngữ · Vi chính 2.15', lang: 'zh-TW',
      orig: '子曰：「學而不思則罔，思而不學則殆。」',
      reading: 'Tử viết: “Học nhi bất tư tắc võng, tư nhi bất học tắc đãi.”',
      vi: 'Khổng Tử nói: “Học mà không suy nghĩ thì mờ mịt, nghĩ mà không học thì nguy hiểm.”',
      notes: [['而 nhi', 'liên từ nghịch: mà (không)'], ['則 tắc', 'liên từ: thì (điều kiện → kết quả)'], ['罔 võng', 'mờ mịt, không thu được gì'], ['殆 đãi', 'nguy (hình dung từ)']],
      guide: ['Hai vế đối xứng thế nào? Vai trò của 而 và 則 trong mỗi vế?'],
      comment: '<p>Mỗi vế là một câu phức điều kiện: [A <b>而</b> 不 B] <b>則</b> C. 而 nối hai hành động trái chiều (học ↔ không nghĩ), 則 dẫn kết quả. Mẫu “A而不B則C” rất hay gặp trong chư tử.</p>' },
    { title: 'Ta từng suốt ngày suy nghĩ', src: 'Tuân Tử · Khuyến học (trích)', lang: 'zh-TW',
      orig: '吾嘗終日而思矣，不如須臾之所學也；吾嘗跂而望矣，不如登高之博見也。',
      reading: 'Ngô thường chung nhật nhi tư hĩ, bất như tu du chi sở học dã; ngô thường kỳ nhi vọng hĩ, bất như đăng cao chi bác kiến dã.',
      vi: 'Ta từng suốt ngày mà suy nghĩ, không bằng những điều học được trong chốc lát; ta từng kiễng chân mà trông, không bằng lên cao mà thấy được rộng.',
      notes: [['嘗 thường', 'phó từ thời thể: từng'], ['終日而思', '而 nối trạng ngữ (終日) với động từ (思)'], ['矣 hĩ', 'ngữ khí từ: rồi'], ['須臾 tu du', 'chốc lát'], ['之所學 chi sở học', '之 trợ từ; 所 + động từ: điều học được'], ['跂 kỳ', 'kiễng chân'], ['博見 bác kiến', 'thấy rộng']],
      guide: ['而 trong 終日而思 và 跂而望 thuộc cách dùng nào?', 'Tìm phó từ thời thể và ngữ khí từ trong đoạn.'],
      comment: '<p>而 ở đây nối <b>trạng thái/cách thức</b> với hành động (suốt ngày + nghĩ; kiễng chân + trông) — cách dùng thứ ba của 而. Đoạn văn còn ôn 嘗 (phó từ thời thể quá khứ — đúng slide của cô), 矣, 也 (ngữ khí), và 所 (trợ từ, bài sau).</p>' }
  ],
  concepts: [
    { id: 'lientu', han: '連詞', term: 'Liên từ', def: 'Hư từ nối từ, cụm từ, vế câu và chỉ quan hệ giữa chúng (đẳng lập, tiếp nối, chuyển ngoặt, điều kiện, nhân quả, giả thiết, nhượng bộ, mục đích); không làm thành phần câu.', ex: '富與貴; 學而不思則罔; 雖九死其猶未悔.', counter: 'Giới từ: dẫn danh từ vào câu (與朋友交 — với).', rel: ['hu-tu', 'lt-er', 'lt-ze'] },
    { id: 'lt-er', han: '而', term: 'Liên từ 而', def: 'Thuận (rồi, và): 學而時習之; nghịch (mà, nhưng): 人不知而不慍; nối trạng ngữ với động từ: 終日而思; giả thiết (nếu mà): 人而無信. Xác định theo quan hệ nghĩa giữa hai vế.', ex: '學而時習之 / 人不知而不慍.', counter: 'Đại từ ngôi 2 而 (hiếm).', rel: ['lientu'], write: '而' },
    { id: 'lt-ze', han: '則 雖 故 苟', term: 'Liên từ 則, 雖, 故, 若/苟, 與, 然', def: '則: thì; 雖: tuy, dù; 故/是以: cho nên, vì thế; 若/如/苟: nếu; 且: vả lại, còn; 與: và; 然/然而: nhưng; 然則: vậy thì; 然後: sau đó; 以 + động từ: để.', ex: '學而不思則罔; 苟富貴，無相忘; 世有伯樂，然後有千里馬.', counter: '然 hậu tố hình dung từ (龐然).', rel: ['lientu'] }
  ],
  drills: [
    { t: 'mcq', ch: '學而時習之', q: '而 trong 學而時習之 biểu thị quan hệ:', o: ['Nghịch', 'Thuận, tiếp nối', 'Giả thiết', 'Nhân quả'], a: 1, why: 'Học rồi luyện tập — hai hành động cùng chiều.' },
    { t: 'mcq', ch: '不知而不慍', q: '而 trong 人不知而不慍 biểu thị quan hệ:', o: ['Thuận', 'Nghịch: mà (lại) không', 'Mục đích', 'Thời gian'], a: 1, why: 'Lẽ thường người không biết mình thì mình giận; ở đây lại không giận.' },
    { t: 'mcq', ch: '人而無信', q: '人而無信，不知其可也 — 而 là:', o: ['Thuận', 'Giả thiết: (người) mà không có tín', 'Đại từ', 'Giới từ'], a: 1, why: '而 giữa chủ ngữ và vị ngữ mang nghĩa giả thiết.' },
    { t: 'mcq', ch: '則', q: '學而不思則罔 — 則 nghĩa là:', o: ['Nhưng', 'Thì', 'Vì', 'Nếu'], a: 1, why: 'Điều kiện → kết quả.' },
    { t: 'mcq', ch: '苟', q: '苟富貴，無相忘 — 苟 là:', o: ['Cẩu thả', 'Nếu (giả thiết)', 'Tuy', 'Cho nên'], a: 1, why: '苟 liên từ giả thiết.' },
    { t: 'mcq', ch: '富與貴', q: '富與貴，是人之所欲也 — 與 là:', o: ['Giới từ: với', 'Liên từ: và', 'Động từ: cho', 'Ngữ khí từ'], a: 1, why: 'Nối hai từ ngang nhau, đảo được (貴與富).' },
    { t: 'mcq', ch: '與朋友交', q: '與朋友交 — 與 là:', o: ['Liên từ: và', 'Giới từ: với', 'Động từ', 'Đại từ'], a: 1, why: 'Dẫn tân ngữ 朋友 vào câu, cụm đứng trước động từ 交.' },
    { t: 'mcq', ch: '然後', q: '世有伯樂，然後有千里馬 — 然後 là:', o: ['Như thế', 'Sau đó (mới)', 'Nhưng', 'Vậy thì'], a: 1, why: '然後: rồi sau đó.' },
    { t: 'mcq', ch: '終日而思', q: '吾嘗終日而思矣 — 而 nối:', o: ['Hai danh từ', 'Trạng ngữ (cách thức/thời gian) với động từ', 'Hai câu nghịch nhau', 'Chủ ngữ và tân ngữ'], a: 1, why: 'Suốt ngày (trạng thái) + nghĩ.' },
    { t: 'tr', src: '學而不思則罔，思而不學則殆。', rd: 'Học nhi bất tư tắc võng, tư nhi bất học tắc đãi.', a: 'Học mà không nghĩ thì mờ mịt, nghĩ mà không học thì nguy.', why: '而 nghịch, 則 kết quả.' },
    { t: 'tr', src: '人不知而不慍，不亦君子乎？', rd: 'Nhân bất tri nhi bất uấn, bất diệc quân tử hồ?', a: 'Người không biết đến mình mà mình không giận, chẳng cũng là người quân tử sao?', why: '而 nghịch; 不亦…乎.' }
  ],
  socra: ['Đưa mình một câu có 而, mình sẽ nói nó thuận hay nghịch và vì sao.', 'Phép thử nào phân biệt 與 liên từ và 與 giới từ?'],
  feynman: 'Giảng lại năm cách dùng của 而 và các liên từ 則, 雖, 故, 苟 — mỗi chữ một ví dụ.',
  essay: 'Dịch Luận ngữ 1.1 và 2.15, phân tích mọi liên từ và giải thích quan hệ logic giữa các vế.',
  exam: {
    points: ['Liên từ: nối từ/cụm từ/vế câu, chỉ quan hệ; không làm thành phần câu', 'Quan hệ: đẳng lập (與 及 且), tiếp nối (而 則 乃), chuyển ngoặt (而 然 然而), điều kiện (則), nhân quả (故 是以), giả thiết (若 如 苟), nhượng bộ (雖), mục đích (以)', '而: thuận (學而時習之), nghịch (人不知而不慍), nối trạng ngữ – động từ (終日而思), giả thiết (人而無信)', '則: thì (學而不思則罔); 雖: tuy (雖九死); 苟: nếu (苟富貴，無相忘)', '與 liên từ (富與貴 — và) ≠ 與 giới từ (與朋友交 — với)', '然後: sau đó; 然而: nhưng; 然則: vậy thì'],
    qs: ['Trình bày các cách dùng của liên từ 而, cho ví dụ.', 'Phân tích quan hệ giữa các vế trong: 學而不思則罔，思而不學則殆.', 'Phân biệt 與 liên từ và 與 giới từ.']
  },
  readings: ['Giáo trình của lớp: Hư từ — Liên từ', '楊伯峻《古漢語虛詞》— mục 而, 則, 以', 'Luận ngữ · thiên Học nhi (đọc trọn)']
};

const HV_TROTU = {
  id: 'hv-trotu', kind: 'lang', short: 'Trợ từ', title: 'Trợ từ', sub: '之 (của; thủ tiêu tính độc lập câu; đảo tân ngữ; đệm âm tiết); 者 (kẻ… / cái…; đánh dấu chủ đề; định ngữ hậu trí); 所 (cái mà…; 所以; 為…所); hậu tố 然', who: 'Phần IV · Ngữ pháp hư từ',
  goals: ['Phát biểu ý nghĩa, chức năng trợ từ kết cấu', 'Nắm bốn cách dùng trợ từ 之 và phân biệt với 之 đại từ, 之 động từ', 'Nắm ba cách dùng 者: tạo cụm danh từ (仁者), đánh dấu chủ đề câu phán đoán (…者，…也), định ngữ hậu trí (馬之千里者)', 'Nắm cấu trúc 所 + động từ, 所以 (cách để, lý do), 為…所 (bị)', 'Nhận diện hậu tố 然, 如, 爾'],
  q: 'Hàn Dũ viết 師者，所以傳道受業解惑也 — trong câu chỉ có 10 chữ mà có ba hư từ (者, 所以, 也). Bỏ chúng đi thì câu còn hiểu được không? Chúng làm gì?',
  context: '<p>Trợ từ kết cấu (結構助詞) không có nghĩa từ vựng; chúng <b>dựng khung</b> cho câu: biến cụm chủ – vị thành một thành phần, biến động từ thành danh từ, đánh dấu chủ đề. <b>之, 者, 所</b> là ba chữ quan trọng bậc nhất của văn ngôn và rất hay ra đề “phân tích chữ 之 / 者 / 所 trong câu”.</p>',
  lecture: [
    { h: '📋 Khung bài (trình bày theo cách của lớp)', html: `<p class="muted sm">Chưa có slide riêng của cô cho bài này.</p>
<ul><li><b>Ý nghĩa</b>: trợ từ 助詞 không có nghĩa từ vựng, chỉ biểu thị <b>quan hệ kết cấu</b> (định ngữ, danh từ hoá, đảo trật tự) hoặc làm <b>đệm âm tiết</b>.</li>
<li><b>Chức năng</b>: không làm thành phần câu độc lập; gắn với từ/cụm từ khác.</li></ul>
<table class="ac-tbl"><tr><th>Trợ từ</th><th>Cách dùng chính</th></tr>
<tr><td>之 chi</td><td>(1) “của” — nối định ngữ với trung tâm; (2) đặt giữa chủ và vị, thủ tiêu tính độc lập câu; (3) đánh dấu tân ngữ đảo; (4) đệm âm tiết</td></tr>
<tr><td>者 giả</td><td>(1) kẻ…, cái… (danh từ hoá); (2) đánh dấu chủ đề câu phán đoán …者，…也; (3) định ngữ hậu trí …之…者</td></tr>
<tr><td>所 sở</td><td>(1) 所 + Đgt = cái mà, điều mà; (2) 所以 = cách để / lý do; (3) 為…所 = bị</td></tr>
<tr><td>然 (如, 爾, 焉)</td><td>hậu tố tạo hình dung từ trạng thái: 龐然, 填然, 莞爾</td></tr></table>` },
    { h: 'Trợ từ 之: bốn cách dùng', html: `<table class="ac-tbl"><tr><th>Cách dùng</th><th>Ví dụ</th><th>Dịch</th></tr>
<tr><td>(1) Nối định ngữ – trung tâm: “của”</td><td>千里<b>之</b>行，始於足下 (Đạo đức kinh)</td><td>chuyến đi nghìn dặm bắt đầu từ dưới chân</td></tr>
<tr><td>(2) Giữa chủ ngữ và vị ngữ: thủ tiêu tính độc lập câu</td><td>汝心<b>之</b>固，固不可徹; 雖我<b>之</b>死</td><td>(cái) lòng ông cố chấp…; dù ta có chết</td></tr>
<tr><td>(3) Đánh dấu tân ngữ đảo lên trước động từ</td><td>何陋<b>之</b>有 (Lậu thất minh)</td><td>có gì là quê mùa? (= 有何陋)</td></tr>
<tr><td>(4) Đệm âm tiết (không nghĩa)</td><td>填然鼓<b>之</b> (Mạnh Tử)</td><td>trống thúc thùng thùng</td></tr></table>
<p><b>Thủ tiêu tính độc lập câu</b> nghĩa là: 汝心固 vốn là một câu (lòng ông cố chấp); chèn 之 vào thành 汝心之固, cả cụm biến thành <b>một thành phần</b> (chủ ngữ) của câu lớn hơn. Tiếng Việt hay dịch thêm “cái (sự)…”.</p>
<p><b>Nhớ lại bài Đại từ</b>: 之 sau động từ thay cho người/vật = đại từ (學而時習<b>之</b>); 之 + nơi chốn = động từ “đi” (吾欲<b>之</b>南海).</p>` },
    { h: 'Trợ từ 者', html: `<ul><li><b>(1) Danh từ hoá</b>: động từ / hình dung từ / cụm + 者 = “kẻ…, người…, cái…, điều…”: <b>仁者</b>愛人，<b>有禮者</b>敬人 (Mạnh Tử) — người có nhân thì yêu người, người có lễ thì kính người; 勞心<b>者</b>治人.</li>
<li><b>(2) Đánh dấu chủ đề trong câu phán đoán</b> “… 者，… 也”: 陳勝<b>者</b>，陽城人也 (Sử ký) — Trần Thắng là người Dương Thành; 師<b>者</b>，所以傳道受業解惑也 — thầy là người để truyền đạo, dạy nghề, giải điều mê hoặc. (Không cần “là” — nhớ bài Động từ.)</li>
<li><b>(3) Định ngữ hậu trí</b> “trung tâm + 之 + định ngữ + 者”: 馬<b>之</b>千里<b>者</b> (Hàn Dũ, Mã thuyết) — con ngựa (loại) đi nghìn dặm (= 千里之馬). Bài 24 (đảo trang) sẽ nhắc lại.</li></ul>` },
    { h: 'Trợ từ 所 và 所以', html: `<ul><li><b>所 + động từ</b> = cụm danh từ “cái mà…, điều mà…, chỗ mà…”: 己<b>所</b>不欲，勿施於人 — điều mà mình không muốn…; 須臾之<b>所</b>學 — điều học được trong chốc lát; 無<b>所</b>依 — không có chỗ nào dựa.</li>
<li><b>所以</b> (khác hiện đại “cho nên”!):<br>— cách để, cái dùng để: 師者，<b>所以</b>傳道受業解惑也 — thầy là người <b>dùng để</b> truyền đạo…<br>— lý do, nguyên nhân: 此<b>所以</b>學者 — đây là lý do (mà)… ; 所以動心忍性 (Mạnh Tử) — để làm rung động lòng, nhẫn nại tính.</li>
<li><b>為…所 + động từ</b> = bị: 為天下所笑 — bị thiên hạ chê cười (bài câu bị động).</li></ul>
<p><b>Bẫy dịch</b>: gặp 所以 trong văn ngôn, <b>đừng dịch “cho nên”</b> theo hiện đại; thử “cách để / lý do” trước.</p>` },
    { h: 'Hậu tố 然 và phân biệt tổng hợp', html: `<p><b>然, 如, 爾, 焉</b> đặt sau hình dung từ/từ tượng thanh tạo hình dung từ trạng thái: 龐<b>然</b>大物 (to lớn sừng sững), 填<b>然</b>鼓之 (thùng thùng), 莞<b>爾</b>而笑 (mỉm cười), 突<b>如</b>其來 (đột nhiên kéo đến).</p>
<table class="ac-tbl"><tr><th>Chữ</th><th>Có thể là</th><th>Phép thử nhanh</th></tr>
<tr><td>之</td><td>đại từ / trợ từ (4 cách) / động từ “đi”</td><td>sau Đgt thay người vật → đại từ; giữa ĐN và TT → “của”; giữa C–V → thủ tiêu; trước 有/為 với tân ngữ đảo → đánh dấu đảo; + nơi chốn → “đi”</td></tr>
<tr><td>者</td><td>danh từ hoá / chủ đề / định ngữ hậu trí</td><td>cuối vế, theo sau là 也 → chủ đề; đi với 之 phía trước (馬之千里者) → hậu trí</td></tr>
<tr><td>所</td><td>所+Đgt / 所以 / 為…所 / danh từ “nơi”</td><td>sau 所 là động từ → “cái mà”; 所以 → cách để, lý do</td></tr>
<tr><td>然</td><td>hậu tố / liên từ “nhưng” / “như thế”</td><td>sau hình dung từ, tượng thanh → hậu tố</td></tr></table>` }
  ],
  texts: [
    { title: 'Thầy là người dùng để truyền đạo', src: 'Hàn Dũ · Sư thuyết (trích)', lang: 'zh-TW',
      orig: '古之學者必有師。師者，所以傳道受業解惑也。人非生而知之者，孰能無惑？',
      reading: 'Cổ chi học giả tất hữu sư. Sư giả, sở dĩ truyền đạo thụ nghiệp giải hoặc dã. Nhân phi sinh nhi tri chi giả, thục năng vô hoặc?',
      vi: 'Người học thời xưa ắt có thầy. Thầy là người dùng để truyền đạo, dạy nghề, giải điều nghi hoặc. Người ta không phải sinh ra đã biết, ai có thể không có điều nghi hoặc?',
      notes: [['古之學者', '之 trợ từ “của”; 學者 = người học (者 danh từ hoá)'], ['必 tất', 'phó từ tình thái: ắt'], ['師者…也', 'câu phán đoán: 者 đánh dấu chủ đề, 也 kết câu'], ['所以 sở dĩ', 'cái dùng để, người để'], ['受 thụ', '= 授: trao, dạy'], ['生而知之者', 'người sinh ra đã biết (者 danh từ hoá; 之 đại từ)'], ['孰 thục', 'đại từ nghi vấn: ai']],
      guide: ['Tìm mọi chữ 之 và 者, nói rõ mỗi chữ thuộc cách dùng nào.', '所以 ở đây có nghĩa “cho nên” không?'],
      comment: '<p>Đoạn mở đầu Sư thuyết là ví dụ mẫu của câu phán đoán <b>…者，…也</b> và của <b>所以</b> = “cái dùng để”. Hai chữ 之 khác loại: 古<b>之</b>學者 (trợ từ “của”) và 生而知<b>之</b>者 (đại từ làm tân ngữ). Ba chữ 者 cũng khác vai: 學<b>者</b>, 知之<b>者</b> (danh từ hoá), 師<b>者</b> (đánh dấu chủ đề).</p>' },
    { title: 'Ngựa thiên lý và Bá Nhạc', src: 'Hàn Dũ · Mã thuyết (trích)', lang: 'zh-TW',
      orig: '世有伯樂，然後有千里馬。千里馬常有，而伯樂不常有。……馬之千里者，一食或盡粟一石。',
      reading: 'Thế hữu Bá Nhạc, nhiên hậu hữu thiên lý mã. Thiên lý mã thường hữu, nhi Bá Nhạc bất thường hữu. …… Mã chi thiên lý giả, nhất thực hoặc tận túc nhất thạch.',
      vi: 'Đời có Bá Nhạc, rồi sau mới có ngựa thiên lý. Ngựa thiên lý thường có, mà Bá Nhạc thì không thường có. …… Con ngựa đi nghìn dặm, một bữa ăn có khi hết cả một thạch thóc.',
      notes: [['伯樂 Bá Nhạc', 'người giỏi xem tướng ngựa'], ['然後 nhiên hậu', 'liên từ: rồi sau đó'], ['而 nhi', 'liên từ nghịch: mà'], ['馬之千里者', 'định ngữ hậu trí: con ngựa (thuộc loại) nghìn dặm'], ['或 hoặc', 'phó từ: có khi'], ['石 thạch', 'đơn vị đo lường (lượng từ)']],
      guide: ['Viết lại 馬之千里者 theo trật tự định ngữ thông thường.', 'Đoạn này ôn được những bài nào?'],
      comment: '<p><b>馬之千里者</b> = 千里之馬: định ngữ 千里 được đưa ra sau trung tâm 馬, đóng khung bằng 之…者 — kiểu “định ngữ hậu trí” rất hay ra đề. Đoạn văn còn có 然後, 而 (liên từ), 或 (phó từ), 石 (lượng từ đơn vị đo).</p>' },
    { title: 'Có gì là quê mùa', src: 'Lưu Vũ Tích (tương truyền) · Lậu thất minh (trích)', lang: 'zh-TW',
      orig: '山不在高，有仙則名。水不在深，有龍則靈。斯是陋室，惟吾德馨。……孔子云：何陋之有？',
      reading: 'Sơn bất tại cao, hữu tiên tắc danh. Thuỷ bất tại thâm, hữu long tắc linh. Tư thị lậu thất, duy ngô đức hinh. …… Khổng Tử vân: Hà lậu chi hữu?',
      vi: 'Núi không cốt ở cao, có tiên thì nổi tiếng. Nước không cốt ở sâu, có rồng thì linh thiêng. Đây là căn nhà quê mùa, chỉ có đức của ta là thơm. …… Khổng Tử nói: Có gì là quê mùa đâu?',
      notes: [['則 tắc', 'liên từ: thì'], ['名 danh', 'danh từ dùng như động từ/hình dung từ: nổi danh'], ['斯 tư', 'đại từ chỉ thị: này'], ['是 thị', 'ở đây làm hệ từ “là” (văn đời Đường)'], ['惟 duy', 'phó từ phạm vi: chỉ'], ['馨 hinh', 'thơm'], ['何陋之有', '= 有何陋; 之 đánh dấu tân ngữ đảo']],
      guide: ['Viết lại 何陋之有 theo trật tự thường. Vai trò của 之?', 'Chữ 是 ở đây khác 是 thời Tiên Tần thế nào?'],
      comment: '<p><b>何陋之有</b>: tân ngữ 何陋 (cái gì quê mùa) đảo lên trước động từ 有, và <b>之</b> đánh dấu sự đảo ấy. Bài minh còn cho thấy sự thay đổi lịch sử: ở đây (đời Đường) <b>是</b> đã là hệ từ “là” (斯是陋室), khác 是 chỉ thị thời Tiên Tần.</p>' }
  ],
  concepts: [
    { id: 'trotu', han: '結構助詞', term: 'Trợ từ kết cấu', def: 'Hư từ không có nghĩa từ vựng, biểu thị quan hệ kết cấu (định ngữ, danh từ hoá, đảo trật tự) hoặc đệm âm tiết; không làm thành phần câu độc lập. Chính: 之, 者, 所; hậu tố 然.', ex: '師者，所以傳道受業解惑也.', counter: 'Ngữ khí từ (也, 矣…): biểu thị ngữ khí cả câu.', rel: ['hu-tu', 'tt-zhi', 'tt-zhe'] },
    { id: 'tt-zhi', han: '之', term: 'Trợ từ 之', def: '(1) “của” nối định ngữ – trung tâm; (2) giữa chủ và vị: thủ tiêu tính độc lập câu; (3) đánh dấu tân ngữ đảo (何陋之有); (4) đệm âm tiết (鼓之). Khác 之 đại từ và 之 động từ “đi”.', ex: '千里之行; 汝心之固; 何陋之有.', counter: '之 đại từ (學而時習之).', rel: ['trotu', 'chi-ki'], write: '之' },
    { id: 'tt-zhe', han: '者 · 所', term: 'Trợ từ 者 và 所', def: '者: danh từ hoá (仁者 — người có nhân); đánh dấu chủ đề câu phán đoán (…者，…也); định ngữ hậu trí (馬之千里者). 所 + Đgt: cái mà; 所以: cách để / lý do (không phải “cho nên”); 為…所: bị.', ex: '師者，所以傳道受業解惑也; 己所不欲; 馬之千里者.', counter: '所以 hiện đại = cho nên.', rel: ['trotu'], write: '者所' }
  ],
  drills: [
    { t: 'mcq', ch: '千里之行', q: '之 trong 千里之行 là:', o: ['Đại từ', 'Trợ từ “của” (định ngữ – trung tâm)', 'Động từ “đi”', 'Đánh dấu tân ngữ đảo'], a: 1, why: 'Nối định ngữ 千里 với trung tâm 行.' },
    { t: 'mcq', ch: '汝心之固', q: '之 trong 汝心之固 là:', o: ['Của', 'Đặt giữa chủ và vị, thủ tiêu tính độc lập câu', 'Đại từ', 'Động từ'], a: 1, why: '汝心固 vốn là câu; chèn 之 thành một thành phần.' },
    { t: 'mcq', ch: '何陋之有', q: '何陋之有 — 之 có tác dụng:', o: ['Của', 'Đánh dấu tân ngữ đảo lên trước động từ', 'Đại từ', 'Đệm âm tiết'], a: 1, why: '= 有何陋.' },
    { t: 'mcq', ch: '仁者', q: '仁者愛人 — 者 là:', o: ['Đánh dấu chủ đề câu phán đoán', 'Danh từ hoá: người có nhân', 'Ngữ khí từ', 'Định ngữ hậu trí'], a: 1, why: '仁 + 者 = người có nhân.' },
    { t: 'mcq', ch: '陳勝者', q: '陳勝者，陽城人也 — 者 là:', o: ['Danh từ hoá', 'Đánh dấu chủ đề câu phán đoán', 'Định ngữ hậu trí', 'Đại từ'], a: 1, why: 'Mẫu …者，…也.' },
    { t: 'mcq', ch: '馬之千里者', q: '馬之千里者 tương đương:', o: ['馬千里之者', '千里之馬', '千里馬者之', '馬者千里'], a: 1, why: 'Định ngữ hậu trí: con ngựa nghìn dặm.' },
    { t: 'mcq', ch: '所以', q: '師者，所以傳道受業解惑也 — 所以 nghĩa là:', o: ['Cho nên', 'Người/cái dùng để', 'Vì sao', 'Tất cả'], a: 1, why: 'Văn ngôn 所以 = cách để, cái dùng để.' },
    { t: 'mcq', ch: '己所不欲', q: '己所不欲 — 所不欲 là:', o: ['Không muốn ở đâu', 'Điều (mà) không muốn', 'Vì không muốn', 'Nơi không muốn'], a: 1, why: '所 + động từ = điều mà.' },
    { t: 'mcq', ch: '龐然', q: '龐然大物 — 然 là:', o: ['Liên từ: nhưng', 'Hậu tố tạo hình dung từ trạng thái', 'Đại từ: như thế', 'Động từ'], a: 1, why: '龐然 = to lớn sừng sững.' },
    { t: 'tr', src: '師者，所以傳道受業解惑也。', rd: 'Sư giả, sở dĩ truyền đạo thụ nghiệp giải hoặc dã.', a: 'Thầy là người dùng để truyền đạo, dạy nghề, giải điều nghi hoặc.', why: '者…也: phán đoán; 所以: cái dùng để.' },
    { t: 'tr', src: '馬之千里者，一食或盡粟一石。', rd: 'Mã chi thiên lý giả, nhất thực hoặc tận túc nhất thạch.', a: 'Con ngựa đi nghìn dặm, một bữa có khi ăn hết một thạch thóc.', why: 'Định ngữ hậu trí 之…者; 或: có khi.' }
  ],
  socra: ['Đưa mình một câu có 之, mình sẽ chạy “phép thử nhanh” để xác định loại.', 'Vì sao 所以 văn ngôn và hiện đại khác nghĩa? Thử tách 所 + 以.'],
  feynman: 'Giảng lại: bốn cách dùng trợ từ 之, ba cách dùng 者, và 所 / 所以 — mỗi cách một ví dụ.',
  essay: 'Dịch đoạn mở đầu Sư thuyết và đoạn Mã thuyết; lập bảng mọi chữ 之, 者, 所 với loại và nghĩa.',
  exam: {
    points: ['Trợ từ kết cấu: không có nghĩa từ vựng; biểu thị quan hệ kết cấu hoặc đệm âm tiết', '之: (1) của (千里之行); (2) giữa C–V thủ tiêu tính độc lập câu (汝心之固); (3) đánh dấu tân ngữ đảo (何陋之有); (4) đệm âm tiết (鼓之)', '者: danh từ hoá (仁者愛人); chủ đề câu phán đoán (陳勝者，陽城人也); định ngữ hậu trí (馬之千里者)', '所 + Đgt = cái mà (己所不欲); 所以 = cách để / lý do (師者，所以傳道…), KHÔNG phải “cho nên”; 為…所 = bị', 'Hậu tố 然 如 爾: 龐然, 填然, 莞爾', 'Phân biệt 之 trợ từ / đại từ / động từ'],
    qs: ['Trình bày các cách dùng của trợ từ 之, phân biệt với 之 đại từ và động từ.', 'Phân tích 者, 所以, 也 trong câu 師者，所以傳道受業解惑也.', 'Giải thích hiện tượng định ngữ hậu trí trong 馬之千里者.']
  },
  readings: ['Giáo trình của lớp: Hư từ — Trợ từ', '楊伯峻《古漢語虛詞》— mục 之, 者, 所', 'Hàn Dũ · Sư thuyết; Mã thuyết (đọc trọn)']
};

const HV_NGUKHI = {
  id: 'hv-ngukhi', kind: 'lang', short: 'Ngữ khí từ', title: 'Ngữ khí từ, thán từ, tượng thanh từ', sub: '也 (phán đoán, khẳng định), 矣 (đã rồi, sự thay đổi), 乎 歟 邪 (nghi vấn), 哉 (cảm thán, phản vấn), 焉 (kiêm từ = 於之), 耳 (mà thôi), 夫 (phát ngữ / cảm thán); 嗟乎, 嗚呼; 關關, 填然', who: 'Phần IV · Ngữ pháp hư từ',
  goals: ['Phát biểu ý nghĩa, chức năng ngữ khí từ, thán từ, tượng thanh từ', 'Phân biệt 也 (tĩnh: phán đoán) và 矣 (động: thay đổi, đã rồi)', 'Nhận diện ngữ khí nghi vấn (乎, 歟, 邪), cảm thán – phản vấn (哉), hạn chế (耳)', 'Hiểu 焉 kiêm từ (= 於之, “ở đó”)', 'Nhận diện thán từ (嗟乎, 嗚呼, 噫) và tượng thanh từ'],
  q: 'Trần Thiệp thở dài: 嗟乎！燕雀安知鴻鵠之志哉！ Hai chữ đầu là tiếng than, chữ cuối là tiếng kêu lên. Chúng không có nghĩa từ vựng — vậy chúng mang gì đến cho câu?',
  context: '<p>Ngữ khí từ (語氣詞) đặt ở <b>đầu, giữa hoặc cuối câu</b> để biểu thị <b>ngữ khí</b>: khẳng định, nghi vấn, cảm thán, cầu khiến. Văn ngôn viết không có dấu câu; ngữ khí từ chính là <b>dấu câu bằng chữ</b> — nhờ chúng mà người xưa ngắt câu (cú đậu). Thán từ và tượng thanh từ đứng độc lập hoặc mô phỏng âm thanh.</p>',
  lecture: [
    { h: '📋 Khung bài (trình bày theo cách của lớp)', html: `<p class="muted sm">Chưa có slide riêng của cô cho bài này.</p>
<ul><li><b>Ý nghĩa</b>: ngữ khí từ biểu thị <b>thái độ, ngữ khí</b> của người nói (khẳng định, nghi vấn, cảm thán, cầu khiến); thán từ biểu thị cảm xúc; tượng thanh từ mô phỏng âm thanh.</li>
<li><b>Chức năng</b>: ngữ khí từ không làm thành phần câu, đứng <b>cuối câu</b> (chủ yếu), <b>giữa câu</b> (tạm ngừng) hoặc <b>đầu câu</b> (phát ngữ); thán từ thường đứng độc lập đầu câu.</li></ul>
<table class="ac-tbl"><tr><th>Ngữ khí</th><th>Chữ</th></tr>
<tr><td>Khẳng định, phán đoán</td><td>也 dã, 矣 hĩ, 焉 yên, 耳 nhĩ (爾, 已)</td></tr>
<tr><td>Nghi vấn</td><td>乎 hồ, 歟(與) dư, 邪(耶) da</td></tr>
<tr><td>Cảm thán, phản vấn</td><td>哉 tai, 夫 phù (cuối câu), 乎</td></tr>
<tr><td>Phát ngữ đầu câu</td><td>夫 phù, 蓋 cái</td></tr>
<tr><td>Thán từ</td><td>嗟乎 ta hồ, 嗚呼 ô hô, 噫 y, 唉 ai</td></tr>
<tr><td>Tượng thanh</td><td>關關, 填然, 蕭蕭</td></tr></table>` },
    { h: '也 và 矣: tĩnh và động', html: `<table class="ac-tbl"><tr><th></th><th>也 dã</th><th>矣 hĩ</th></tr>
<tr><td>Ngữ khí</td><td><b>Tĩnh</b>: phán đoán, giải thích, khẳng định một sự thật</td><td><b>Động</b>: sự việc <b>đã</b> xảy ra / <b>sẽ</b> xảy ra, trạng thái <b>thay đổi</b> (như “rồi”)</td></tr>
<tr><td>Ví dụ</td><td>陳勝者，陽城人<b>也</b> — Trần Thắng là người Dương Thành<br>師者，所以傳道受業解惑<b>也</b></td><td>朝聞道，夕死可<b>矣</b> (Luận ngữ 4.8) — sáng nghe được đạo, chiều chết cũng được <b>rồi</b><br>吾嘗終日而思<b>矣</b> — ta đã từng suốt ngày suy nghĩ rồi</td></tr>
<tr><td>Vị trí khác</td><td>Giữa câu: tạm ngừng, nêu chủ đề (師者… 也)</td><td>Kết hợp: 也已矣 (mà thôi vậy)</td></tr></table>
<p><b>也 trong câu hỏi</b>: khi có đại từ nghi vấn, 也 mang ngữ khí hỏi: 若為庸耕，何富貴<b>也</b> — mày làm thuê cày ruộng, giàu sang gì? (Sử ký).</p>` },
    { h: 'Nghi vấn, cảm thán, hạn chế', html: `<ul><li><b>乎</b> hồ — hỏi (…không? …chăng?) và cảm thán: 不亦說<b>乎</b>; 為人謀而不忠<b>乎</b>. (Nhớ: 乎 còn là giới từ = 於.)</li>
<li><b>歟 (與)</b> dư, <b>邪 (耶)</b> da — hỏi, thường hỏi ướm, phỏng đoán: 子非三閭大夫<b>歟</b>？ (Ngư phủ) — ông chẳng phải là quan Tam Lư đại phu ư?</li>
<li><b>哉</b> tai — cảm thán mạnh, phản vấn: 燕雀安知鴻鵠之志<b>哉</b> — chim sẻ chim yến biết sao được chí của chim hồng chim hộc! ; 甚矣<b>哉</b>.</li>
<li><b>夫</b> phù — cuối câu: cảm thán (逝者如斯<b>夫</b> — trôi đi như thế này ư!); đầu câu: phát ngữ, “phàm, ôi” (<b>夫</b>戰，勇氣也).</li>
<li><b>耳 (爾, 已)</b> nhĩ — “mà thôi” (hạn chế): 直不百步<b>耳</b>，是亦走也 (Mạnh Tử) — chỉ là không đến trăm bước mà thôi, thế cũng là chạy vậy.</li></ul>` },
    { h: '焉: kiêm từ', html: `<p><b>焉</b> yên là chữ “hai vai”:</p>
<ul><li><b>Kiêm từ = 於之</b> (ở đó, trong đó, từ đó): 三人行，必有我師<b>焉</b> (7.22) — ba người cùng đi, ắt có thầy ta <b>ở trong đó</b>; 雖我之死，有子存<b>焉</b> (Ngu công) — dù ta chết, còn con <b>ở đó</b>.</li>
<li><b>Ngữ khí từ</b> khẳng định cuối câu (gần 也, 矣).</li>
<li><b>Đại từ nghi vấn</b> “sao, ở đâu” đứng trước động từ: 未知生，<b>焉</b>知死 (bài Phó từ).</li>
<li><b>Hậu tố</b> hình dung từ (như 然): 忽<b>焉</b> (bỗng nhiên).</li></ul>
<p><b>Phép thử</b>: 焉 cuối câu, sau động từ/hình dung từ, có thể dịch “ở đó” → kiêm từ; 焉 đầu vế, trước động từ, câu hỏi → nghi vấn.</p>` },
    { h: 'Thán từ, tượng thanh từ, và ngữ khí từ để ngắt câu', html: `<ul><li><b>Thán từ</b> đứng độc lập, thường đầu câu: <b>嗟乎</b>！燕雀安知鴻鵠之志哉 (Sử ký); <b>嗚呼</b> (than ôi — rất hay gặp trong văn tế, văn bia: 嗚呼哀哉); <b>噫</b> (ôi).</li>
<li><b>Tượng thanh từ</b> mô phỏng âm thanh, thường là điệp tự hoặc + 然: <b>關關</b>雎鳩 (Kinh Thi — tiếng chim kêu quan quan); <b>填然</b>鼓之 (thùng thùng); 風<b>蕭蕭</b>兮易水寒 (Sử ký, Kinh Kha — gió vi vu).</li></ul>
<p><b>Ứng dụng khi thi đọc – dịch</b>: văn bản cổ không dấu câu. Ngữ khí từ 也, 矣, 乎, 哉, 焉, 耳 thường đánh dấu <b>chỗ hết câu</b>; 夫, 蓋 thường đánh dấu <b>chỗ bắt đầu câu</b>; 者 thường đánh dấu chỗ <b>ngừng sau chủ đề</b>. Đây là nền tảng của kỹ năng ngắt câu (cú đậu) ở bài 31.</p>` }
  ],
  texts: [
    { title: 'Chim sẻ biết sao chí chim hồng', src: 'Tư Mã Thiên · Sử ký, Trần Thiệp thế gia (trích)', lang: 'zh-TW',
      orig: '陳涉少時，嘗與人傭耕，輟耕之壟上，悵恨久之，曰：「苟富貴，無相忘。」庸者笑而應曰：「若為庸耕，何富貴也？」陳涉太息曰：「嗟乎！燕雀安知鴻鵠之志哉！」',
      reading: 'Trần Thiệp thiếu thời, thường dữ nhân dung canh, xuyết canh chi lũng thượng, trướng hận cửu chi, viết: “Cẩu phú quý, vô tương vong.” Dung giả tiếu nhi ứng viết: “Nhược vi dung canh, hà phú quý dã?” Trần Thiệp thái tức viết: “Ta hồ! Yến tước an tri hồng hộc chi chí tai!”',
      vi: 'Trần Thiệp lúc trẻ từng cày thuê cho người ta, (một hôm) dừng cày, đi lên bờ ruộng, buồn bực hồi lâu, nói: “Nếu (ai) giàu sang, chớ quên nhau.” Người cày thuê cười đáp: “Mày làm thuê cày ruộng, giàu sang gì?” Trần Thiệp thở dài nói: “Than ôi! Chim yến chim sẻ biết sao được chí của chim hồng chim hộc!”',
      notes: [['嘗 thường', 'phó từ thời thể: từng'], ['與 dữ', 'giới từ: cho, với'], ['之 (之壟上)', 'động từ: đi đến'], ['久之 cửu chi', '之 đệm âm tiết: hồi lâu'], ['苟 cẩu', 'liên từ giả thiết: nếu'], ['無 vô', 'phó từ cấm chỉ: chớ'], ['若 nhược', 'đại từ ngôi 2: mày'], ['何富貴也', '也 trong câu có đại từ nghi vấn: ngữ khí hỏi'], ['嗟乎 ta hồ', 'thán từ: than ôi'], ['安 an', 'đại từ nghi vấn: sao, làm sao'], ['哉 tai', 'ngữ khí từ cảm thán']],
      guide: ['Tìm thán từ và ba ngữ khí từ, nói rõ ngữ khí của mỗi chữ.', 'Đoạn này có bao nhiêu chữ 之? Mỗi chữ thuộc loại nào?'],
      comment: '<p>Đoạn văn là “bài ôn tổng hợp” phần hư từ: thán từ <b>嗟乎</b>, ngữ khí từ <b>也</b> (hỏi, vì có 何), <b>哉</b> (cảm thán mạnh); liên từ <b>苟</b>; phó từ <b>嘗</b>, <b>無</b> (chớ); đại từ <b>若</b> (ngôi 2), <b>安</b> (nghi vấn); và ba chữ 之 khác loại: <b>之</b>壟上 (động từ “đi”), 久<b>之</b> (đệm âm tiết), 鴻鵠<b>之</b>志 (trợ từ “của”). Câu cuối thành thành ngữ “yến tước an tri hồng hộc chi chí”.</p>' },
    { title: 'Sáng nghe đạo, chiều chết cũng được', src: 'Luận ngữ · Lý nhân 4.8; Thuật nhi 7.22', lang: 'zh-TW',
      orig: '子曰：「朝聞道，夕死可矣。」\n子曰：「三人行，必有我師焉。擇其善者而從之，其不善者而改之。」',
      reading: 'Tử viết: “Triêu văn đạo, tịch tử khả hĩ.”\nTử viết: “Tam nhân hành, tất hữu ngã sư yên. Trạch kì thiện giả nhi tòng chi, kì bất thiện giả nhi cải chi.”',
      vi: 'Khổng Tử nói: “Sáng nghe được đạo, chiều chết cũng được rồi.”\nKhổng Tử nói: “Ba người cùng đi, ắt có thầy ta ở trong đó. Chọn điều tốt của họ mà theo, điều không tốt của họ thì (soi vào mình) mà sửa.”',
      notes: [['朝 triêu, 夕 tịch', 'danh từ thời gian làm trạng ngữ: buổi sáng, buổi chiều'], ['矣 hĩ', 'ngữ khí từ: (cũng được) rồi'], ['焉 yên', 'kiêm từ = 於之: ở trong đó'], ['其善者', '其 đại từ; 善者 = điều tốt (者 danh từ hoá)'], ['而 nhi', 'liên từ thuận'], ['之 chi', 'đại từ ngôi 3']],
      guide: ['焉 trong 必有我師焉 có thể dịch “ở đó” không? Vậy đó là cách dùng gì?', 'Vì sao câu đầu dùng 矣 mà không dùng 也?'],
      comment: '<p><b>矣</b> mang ngữ khí “đã thoả, (thế là) được rồi” — một sự chuyển đổi trạng thái (từ chưa biết đạo đến biết đạo), nên dùng 矣 chứ không phải 也 (phán đoán tĩnh). <b>焉</b> = 於之: “ở trong (ba người) đó”.</p>' },
    { title: 'Năm mươi bước cũng là chạy', src: 'Mạnh Tử · Lương Huệ vương thượng (trích)', lang: 'zh-TW',
      orig: '曰：「不可，直不百步耳，是亦走也。」',
      reading: 'Viết: “Bất khả, trực bất bách bộ nhĩ, thị diệc tẩu dã.”',
      vi: '(Vua) nói: “Không được, chỉ là không đến trăm bước mà thôi, thế cũng là chạy vậy.”',
      notes: [['直 trực', 'phó từ: chỉ'], ['耳 nhĩ', 'ngữ khí từ hạn chế: mà thôi'], ['是 thị', 'đại từ chỉ thị: điều ấy, thế'], ['亦 diệc', 'phó từ: cũng'], ['也 dã', 'ngữ khí từ khẳng định, phán đoán']],
      guide: ['耳 và 也 khác nhau thế nào về ngữ khí?'],
      comment: '<p><b>直…耳</b> (chỉ… mà thôi) là cặp phó từ + ngữ khí từ hạn chế đi cùng nhau; <b>也</b> cuối câu chốt lại một phán đoán. Đây cũng là đoạn kết của câu chuyện “ngũ thập bộ tiếu bách bộ” ở bài Giới từ.</p>' }
  ],
  concepts: [
    { id: 'ngukhi', han: '語氣詞', term: 'Ngữ khí từ', def: 'Hư từ biểu thị ngữ khí (khẳng định, nghi vấn, cảm thán, cầu khiến), đứng cuối câu (chủ yếu), giữa câu (ngừng) hoặc đầu câu (phát ngữ); không làm thành phần câu; giúp ngắt câu.', ex: '也, 矣, 乎, 哉, 焉, 耳, 夫.', counter: 'Trợ từ kết cấu (之, 者, 所).', rel: ['hu-tu', 'nk-yeyi', 'nk-yan'] },
    { id: 'nk-yeyi', han: '也 · 矣 · 乎 · 哉 · 耳', term: 'Phân biệt 也 矣 乎 哉 耳', def: '也: tĩnh — phán đoán, khẳng định (có đại từ nghi vấn thì hỏi); 矣: động — đã rồi, thay đổi; 乎/歟/邪: hỏi; 哉: cảm thán, phản vấn; 耳: mà thôi; 夫: cảm thán (cuối) / phát ngữ (đầu).', ex: '陳勝者，陽城人也; 朝聞道，夕死可矣; 燕雀安知鴻鵠之志哉; 直不百步耳.', counter: '乎 giới từ (= 於).', rel: ['ngukhi'], write: '也矣乎哉' },
    { id: 'nk-yan', han: '焉 · 嗟乎', term: 'Kiêm từ 焉; thán từ, tượng thanh từ', def: '焉 = 於之 (ở đó) khi đứng cuối câu sau động từ; còn là ngữ khí từ, đại từ nghi vấn (焉知), hậu tố. Thán từ: 嗟乎, 嗚呼, 噫. Tượng thanh: 關關, 填然, 蕭蕭.', ex: '三人行，必有我師焉; 嗟乎！燕雀安知鴻鵠之志哉.', counter: '焉 nghi vấn (未知生，焉知死).', rel: ['ngukhi'] }
  ],
  drills: [
    { t: 'mcq', ch: '也', q: '陳勝者，陽城人也 — 也 biểu thị:', o: ['Đã rồi', 'Phán đoán, khẳng định', 'Nghi vấn', 'Cảm thán'], a: 1, why: '也: ngữ khí tĩnh, phán đoán.' },
    { t: 'mcq', ch: '矣', q: '朝聞道，夕死可矣 — 矣 biểu thị:', o: ['Phán đoán tĩnh', '(Thế là) được rồi — sự thay đổi, đã rồi', 'Nghi vấn', 'Mà thôi'], a: 1, why: '矣: ngữ khí động.' },
    { t: 'mcq', ch: '哉', q: '燕雀安知鴻鵠之志哉 — 哉 biểu thị:', o: ['Khẳng định', 'Cảm thán, phản vấn', 'Mà thôi', 'Đã rồi'], a: 1, why: 'Kết hợp với 安 → phản vấn kèm cảm thán.' },
    { t: 'mcq', ch: '焉', q: '三人行，必有我師焉 — 焉 là:', o: ['Đại từ nghi vấn', 'Kiêm từ = 於之: ở trong đó', 'Hậu tố', 'Liên từ'], a: 1, why: 'Cuối câu, dịch được “ở đó”.' },
    { t: 'mcq', ch: '焉知', q: '未知生，焉知死 — 焉 là:', o: ['Kiêm từ', 'Đại từ nghi vấn: sao', 'Ngữ khí từ cuối câu', 'Giới từ'], a: 1, why: 'Đứng trước động từ trong câu hỏi.' },
    { t: 'mcq', ch: '耳', q: '直不百步耳 — 耳 nghĩa là:', o: ['Cái tai', 'Mà thôi', 'Rồi', 'Ư'], a: 1, why: 'Ngữ khí từ hạn chế.' },
    { t: 'mcq', ch: '歟', q: '子非三閭大夫歟 — 歟 biểu thị:', o: ['Cảm thán', 'Nghi vấn (hỏi ướm)', 'Khẳng định', 'Mà thôi'], a: 1, why: '歟 = 與: nghi vấn.' },
    { t: 'mcq', ch: '嗟乎', q: '嗟乎 thuộc loại từ nào?', o: ['Ngữ khí từ cuối câu', 'Thán từ', 'Tượng thanh từ', 'Liên từ'], a: 1, why: 'Tiếng than, đứng độc lập đầu câu.' },
    { t: 'mcq', ch: '何富貴也', q: '若為庸耕，何富貴也 — 也 ở đây mang ngữ khí:', o: ['Phán đoán', 'Nghi vấn (vì có 何)', 'Đã rồi', 'Mà thôi'], a: 1, why: '也 trong câu có đại từ nghi vấn → hỏi.' },
    { t: 'mcq', ch: '關關', q: '關關雎鳩 — 關關 là:', o: ['Hình dung từ', 'Tượng thanh từ: tiếng chim kêu', 'Động từ: đóng', 'Danh từ: cửa ải'], a: 1, why: 'Mô phỏng tiếng chim.' },
    { t: 'tr', src: '嗟乎！燕雀安知鴻鵠之志哉！', rd: 'Ta hồ! Yến tước an tri hồng hộc chi chí tai!', a: 'Than ôi! Chim yến chim sẻ biết sao được chí của chim hồng chim hộc!', why: '嗟乎 thán từ; 安 nghi vấn; 之 trợ từ; 哉 cảm thán.' },
    { t: 'tr', src: '三人行，必有我師焉。', rd: 'Tam nhân hành, tất hữu ngã sư yên.', a: 'Ba người cùng đi, ắt có thầy ta ở trong đó.', why: '焉 = 於之.' }
  ],
  socra: ['Đưa mình một đoạn không dấu câu, mình sẽ ngắt câu dựa vào ngữ khí từ.', 'Vì sao 朝聞道，夕死可矣 dùng 矣 mà không dùng 也?'],
  feynman: 'Giảng lại: 也 và 矣 khác nhau thế nào, 焉 kiêm từ, và các ngữ khí từ nghi vấn, cảm thán — mỗi chữ một ví dụ.',
  essay: 'Dịch đoạn Trần Thiệp và chỉ ra mọi hư từ (phó từ, liên từ, trợ từ, ngữ khí từ, thán từ) cùng đại từ trong đoạn — bài ôn tổng hợp phần hư từ.',
  exam: {
    points: ['Ngữ khí từ: biểu thị ngữ khí; cuối / giữa / đầu câu; không làm thành phần câu; giúp ngắt câu', '也: tĩnh — phán đoán, khẳng định (陳勝者，陽城人也); có đại từ nghi vấn thì hỏi (何富貴也)', '矣: động — đã rồi, thay đổi (朝聞道，夕死可矣)', '乎 歟 邪: nghi vấn; 哉: cảm thán, phản vấn (燕雀安知鴻鵠之志哉); 耳: mà thôi (直不百步耳); 夫: cảm thán cuối câu / phát ngữ đầu câu', '焉: kiêm từ = 於之 (必有我師焉); nghi vấn (焉知死); hậu tố', 'Thán từ: 嗟乎, 嗚呼, 噫; tượng thanh: 關關, 填然, 蕭蕭'],
    qs: ['Trình bày các ngữ khí từ thường gặp trong Hán văn cổ, cho ví dụ.', 'Phân biệt 也 và 矣.', 'Phân tích các hư từ trong: 嗟乎！燕雀安知鴻鵠之志哉！']
  },
  readings: ['Giáo trình của lớp: Hư từ — Ngữ khí từ, thán từ', '楊伯峻《古漢語虛詞》— mục 也, 矣, 焉, 哉', 'Sử ký · Trần Thiệp thế gia (đoạn đầu)']
};

const HV_BANGTRA = {
  id: 'hv-bangtra', kind: 'lang', short: 'Bảng hư từ', title: 'Bảng tổng hợp 18 hư từ trọng điểm', sub: '而 何 乎 乃 其 且 若 所 為 焉 也 以 因 於 與 則 者 之 — mỗi chữ: các cách dùng, ví dụ, phép thử; bài ôn tập toàn bộ phần hư từ', who: 'Phần IV · Ngữ pháp hư từ — ôn tập',
  goals: ['Thuộc 18 hư từ trọng điểm và các cách dùng chính của từng chữ', 'Phân loại nhanh một hư từ trong câu bằng phép thử vị trí', 'Ôn lại toàn bộ phần hư từ (phó từ, giới từ, liên từ, trợ từ, ngữ khí từ) và đại từ'],
  q: 'Có 18 chữ chiếm phần lớn các câu hỏi về hư từ trong đề thi Hán văn. Nếu chỉ có một buổi tối để ôn, nên ôn thế nào?',
  context: '<p>Danh sách <b>18 hư từ văn ngôn thường dùng</b> (而、何、乎、乃、其、且、若、所、為、焉、也、以、因、於、與、則、者、之) là danh sách quen thuộc trong dạy và thi văn ngôn ở Trung Quốc; giáo trình Việt Nam cũng xoay quanh các chữ này. Bài này là <b>bảng tra để ôn thi</b>: mỗi chữ một hàng, kèm ví dụ đã gặp ở các bài trước.</p>',
  lecture: [
    { h: '📋 Cách dùng bảng này', html: `<p>Mỗi hư từ có nhiều cách dùng; cách chọn đúng gần như luôn dựa vào <b>vị trí trong câu</b>: đứng trước động từ? sau động từ? cuối câu? giữa hai danh từ? Khi làm bài:</p>
<ol><li>Xác định chữ đứng ở đâu (đầu câu / trước Đgt / sau Đgt / giữa chủ – vị / cuối câu).</li><li>Tra hàng của chữ đó, loại các cách dùng không hợp vị trí.</li><li>Thử dịch từng cách còn lại, chọn cách cho câu hợp lý.</li></ol>
<p>Bảng chia ba phần (6 chữ mỗi phần) để học trong ba buổi.</p>` },
    { h: 'Phần 1: 之 其 者 所 而 以', html: `<table class="ac-tbl"><tr><th>Chữ</th><th>Cách dùng</th><th>Ví dụ</th></tr>
<tr><td><b>之</b></td><td>① đại từ ngôi 3 (nó) ② trợ từ “của” ③ giữa C–V ④ đánh dấu tân ngữ đảo ⑤ đệm âm tiết ⑥ động từ “đi”</td><td>①學而時習之 ②千里之行 ③汝心之固 ④何陋之有 ⑤填然鼓之 ⑥吾欲之南海</td></tr>
<tr><td><b>其</b></td><td>① đại từ ngôi 3: định ngữ “của nó/mình”, chủ ngữ cụm C–V ② phó từ ngữ khí: há, có lẽ, hãy</td><td>①工欲善其事 ②其如土石何</td></tr>
<tr><td><b>者</b></td><td>① danh từ hoá: kẻ…, cái… ② đánh dấu chủ đề …者，…也 ③ định ngữ hậu trí</td><td>①仁者愛人 ②陳勝者，陽城人也 ③馬之千里者</td></tr>
<tr><td><b>所</b></td><td>① 所 + Đgt = cái mà ② 所以 = cách để / lý do ③ 為…所 = bị ④ danh từ: nơi</td><td>①己所不欲 ②師者，所以傳道… ③為天下所笑</td></tr>
<tr><td><b>而</b></td><td>① thuận: rồi, và ② nghịch: mà, nhưng ③ nối trạng ngữ – Đgt ④ giả thiết: nếu mà ⑤ đại từ ngôi 2 (hiếm)</td><td>①學而時習之 ②人不知而不慍 ③終日而思 ④人而無信</td></tr>
<tr><td><b>以</b></td><td>① giới từ: lấy, bằng ② giới từ: vì ③ liên từ: để (sau là Đgt) ④ 以為: cho là ⑤ 是以, 何以 (tân ngữ đảo)</td><td>①以五十步笑百步 ②不以物喜 ③為圓以象天 ④以為神 ⑤何以知之</td></tr></table>` },
    { h: 'Phần 2: 於 為 與 則 乃 因', html: `<table class="ac-tbl"><tr><th>Chữ</th><th>Cách dùng</th><th>Ví dụ</th></tr>
<tr><td><b>於</b></td><td>① ở, tại ② từ ③ hơn (sau hình dung từ) ④ bởi (bị động) ⑤ đối với</td><td>①戰於長勺 ②取之於藍 ③青於藍；苛政猛於虎 ④勞力者治於人</td></tr>
<tr><td><b>為</b></td><td>vi: ① làm ② là ③ trở thành; vị: ④ vì, cho ⑤ bị (為…所)</td><td>①水為之 ②夫執輿者為誰 ④為人謀 ⑤為天下笑</td></tr>
<tr><td><b>與</b></td><td>① liên từ: và ② giới từ: với ③ động từ: cho, tham dự ④ ngữ khí từ = 歟</td><td>①富與貴 ②與朋友交 ④子非三閭大夫與</td></tr>
<tr><td><b>則</b></td><td>① thì (điều kiện → kết quả) ② thì lại, mà (đối chiếu) ③ danh từ: phép tắc</td><td>①學而不思則罔 ②有仙則名</td></tr>
<tr><td><b>乃</b></td><td>① bèn, liền ② là, chính là (hệ từ) ③ mới ④ đại từ: ngươi</td><td>①乃託于行役 (slide) ②當立者乃公子扶蘇</td></tr>
<tr><td><b>因</b></td><td>① liên từ: nhân đó, bèn ② giới từ: dựa vào, theo ③ giới từ: vì ④ giới từ: thông qua</td><td>①因釋其耒而守株 (Thủ chu đãi thỏ)</td></tr></table>` },
    { h: 'Phần 3: 乎 也 焉 何 且 若', html: `<table class="ac-tbl"><tr><th>Chữ</th><th>Cách dùng</th><th>Ví dụ</th></tr>
<tr><td><b>乎</b></td><td>① ngữ khí: hỏi ② ngữ khí: cảm thán ③ giới từ = 於 ④ hậu tố</td><td>①不亦說乎 ③(…乎此)</td></tr>
<tr><td><b>也</b></td><td>① phán đoán, khẳng định cuối câu ② ngừng giữa câu ③ hỏi (khi có đại từ nghi vấn)</td><td>①陳勝者，陽城人也 ③何富貴也</td></tr>
<tr><td><b>焉</b></td><td>① kiêm từ = 於之 (ở đó) ② ngữ khí khẳng định ③ đại từ nghi vấn: sao, đâu ④ hậu tố</td><td>①必有我師焉 ③未知生，焉知死</td></tr>
<tr><td><b>何</b></td><td>① đại từ nghi vấn: gì, sao, đâu (làm tân ngữ thì đảo) ② 何如/何若: thế nào ③ 如…何: làm sao với…</td><td>①何陋之有；何以知之 ②則何如 ③其如土石何</td></tr>
<tr><td><b>且</b></td><td>① liên từ: vả lại, hơn nữa ② liên từ: đến… còn ③ phó từ: sắp ④ vừa… vừa…</td><td>②臣死且不避</td></tr>
<tr><td><b>若</b></td><td>① liên từ: nếu ② động từ: như, giống ③ đại từ ngôi 2 ④ 若夫: còn như</td><td>①王若隱其無罪 ②皆若空游無所依 ③若為庸耕</td></tr></table>` }
  ],
  texts: [
    { title: 'Ôm gốc cây đợi thỏ', src: 'Hàn Phi Tử · Ngũ đố (trích)', lang: 'zh-TW',
      orig: '宋人有耕者，田中有株，兔走觸株，折頸而死。因釋其耒而守株，冀復得兔。兔不可復得，而身為宋國笑。',
      reading: 'Tống nhân hữu canh giả, điền trung hữu chu, thố tẩu xúc chu, chiết cảnh nhi tử. Nhân thích kì lỗi nhi thủ chu, kí phục đắc thố. Thố bất khả phục đắc, nhi thân vi Tống quốc tiếu.',
      vi: 'Người nước Tống có kẻ cày ruộng, trong ruộng có gốc cây, con thỏ chạy đâm vào gốc cây, gãy cổ mà chết. (Anh ta) nhân đó bỏ cái cày mà giữ gốc cây, mong lại được thỏ. Thỏ không thể lại có được, mà bản thân thì bị người nước Tống chê cười.',
      notes: [['耕者 canh giả', '者 danh từ hoá: kẻ cày ruộng'], ['株 chu', 'gốc cây'], ['而 (折頸而死)', 'liên từ thuận: mà'], ['因 nhân', 'liên từ: nhân đó, bèn'], ['其 kì', 'đại từ ngôi 3, định ngữ: (cày) của mình'], ['耒 lỗi', 'cái cày'], ['冀 kí', 'mong'], ['復 phục', 'phó từ: lại'], ['而 (而身…)', 'liên từ nghịch: mà'], ['為…笑 vi … tiếu', 'bị (người nước Tống) cười']],
      guide: ['Tìm mọi hư từ trong 18 chữ trọng điểm có mặt trong đoạn, nói rõ cách dùng.', 'Hai chữ 而 trong đoạn khác nhau thế nào?'],
      comment: '<p>Đoạn ngắn này có tới 5 chữ trong danh sách 18: <b>者</b> (danh từ hoá), <b>而</b> (thuận: 折頸而死; nghịch: 而身為…), <b>因</b> (nhân đó), <b>其</b> (đại từ định ngữ), <b>為</b> (bị). Đây cũng là văn bản phân tích thành phần câu ở bài sau.</p>' }
  ],
  concepts: [
    { id: 'hutu18', han: '十八虛詞', term: '18 hư từ trọng điểm', def: '而 何 乎 乃 其 且 若 所 為 焉 也 以 因 於 與 則 者 之. Cách dùng của mỗi chữ chọn theo vị trí trong câu: đầu câu / trước Đgt / sau Đgt / giữa C–V / cuối câu.', ex: '學而時習之 (而 thuận); 青於藍 (於 hơn); 必有我師焉 (焉 = 於之).', counter: 'Thực từ (có nghĩa từ vựng).', rel: ['hu-tu', 'lt-er', 'gt-yu', 'tt-zhi', 'nk-yeyi'] }
  ],
  drills: [
    { t: 'mcq', ch: '乃', q: '當立者乃公子扶蘇 — 乃 là:', o: ['Bèn', 'Là, chính là', 'Mới', 'Ngươi'], a: 1, why: '乃 làm hệ từ nhấn mạnh.' },
    { t: 'mcq', ch: '因', q: '因釋其耒而守株 — 因 là:', o: ['Vì', 'Nhân đó, bèn', 'Dựa vào', 'Nguyên nhân'], a: 1, why: 'Liên từ nối tiếp.' },
    { t: 'mcq', ch: '若', q: '皆若空游無所依 — 若 là:', o: ['Nếu', 'Như, giống', 'Ngươi', 'Còn như'], a: 1, why: 'Động từ so sánh.' },
    { t: 'mcq', ch: '為', q: '而身為宋國笑 — 為 là:', o: ['Làm', 'Là', 'Bị', 'Vì'], a: 2, why: '為 + tác nhân + động từ = bị.' },
    { t: 'mcq', ch: '何', q: '其如土石何 — 如…何 nghĩa là:', o: ['Như đất đá gì', 'Làm sao được với đất đá', 'Đất đá ở đâu', 'Vì sao đất đá'], a: 1, why: 'Cấu trúc cố định 如…何.' },
    { t: 'mcq', ch: '且', q: '臣死且不避 — 且 là:', o: ['Sắp', 'Đến… còn (chết còn không tránh)', 'Vả lại', 'Vừa'], a: 1, why: 'Liên từ tăng tiến.' },
    { t: 'mcq', ch: '乎', q: '不亦說乎 — 乎 là:', o: ['Giới từ', 'Ngữ khí từ nghi vấn / cảm thán', 'Hậu tố', 'Liên từ'], a: 1, why: 'Cuối câu hỏi tu từ.' },
    { t: 'mcq', ch: '以為', q: '以為神 — 以為 nghĩa là:', o: ['Lấy làm', 'Cho là', 'Để làm', 'Vì là'], a: 1, why: '以為 = cho rằng, coi là.' },
    { t: 'tr', src: '因釋其耒而守株，冀復得兔。', rd: 'Nhân thích kì lỗi nhi thủ chu, kí phục đắc thố.', a: 'Nhân đó bỏ cái cày mà giữ gốc cây, mong lại được thỏ.', why: '因 liên từ; 其 đại từ; 而 thuận; 復 phó từ.' },
    { t: 'tr', src: '兔不可復得，而身為宋國笑。', rd: 'Thố bất khả phục đắc, nhi thân vi Tống quốc tiếu.', a: 'Thỏ không thể lại có được, mà bản thân thì bị người nước Tống chê cười.', why: '而 nghịch; 為 bị động.' }
  ],
  socra: ['Chọn một chữ trong 18 chữ, mình đưa câu, bạn chỉ ra cách dùng.', 'Chữ nào trong 18 chữ bạn hay nhầm nhất? Vì sao?'],
  feynman: 'Giảng lại cho bạn cùng lớp 6 chữ bạn thấy khó nhất trong bảng, mỗi chữ hai cách dùng có ví dụ.',
  essay: 'Phân tích đoạn “Thủ chu đãi thố”: chỉ ra mọi hư từ và đại từ, cách dùng của mỗi chữ.',
  exam: {
    points: ['18 hư từ: 而 何 乎 乃 其 且 若 所 為 焉 也 以 因 於 與 則 者 之', 'Phép làm bài: xác định vị trí → loại cách dùng không hợp → dịch thử', '之: đại từ / của / giữa C–V / đánh dấu đảo / đệm / đi', '以: lấy, bằng / vì / để / 以為 / 何以, 是以', '而: thuận / nghịch / nối trạng ngữ / giả thiết', '於: ở / từ / hơn / bởi', '為: làm, là / vì, cho / bị', '焉: = 於之 / ngữ khí / nghi vấn / hậu tố'],
    qs: ['Trình bày các cách dùng của 之 / 以 / 而 / 於 / 為 (đề có thể chọn 1–2 chữ), cho ví dụ.', 'Phân tích các hư từ trong đoạn Thủ chu đãi thố.']
  },
  readings: ['Giáo trình của lớp: phần Hư từ', '楊伯峻《古漢語虛詞》', '王力《古代漢語》— 常用詞, 古漢語通論 (hư từ)']
};

const HV_THANHPHAN = {
  id: 'hv-thanhphan', kind: 'lang', short: 'Thành phần câu', title: 'Thành phần câu; phần đề – phần thuyết', sub: 'Chủ ngữ, vị ngữ, tân ngữ, định ngữ, trạng ngữ (trước động từ), bổ ngữ (sau động từ); nòng cốt câu; phần đề – phần thuyết; quy trình phân tích một câu', who: 'Phần V · Ngữ pháp câu (cú pháp)',
  goals: ['Kể và nhận diện các thành phần câu: chủ ngữ, vị ngữ, tân ngữ, định ngữ, trạng ngữ, bổ ngữ', 'Hiểu khái niệm nòng cốt câu, phần đề – phần thuyết theo giáo trình', 'Dùng đúng thuật ngữ trong tập bài giảng HN1: trung tâm ngữ, định ngữ, trạng ngữ (trước Đgt), bổ ngữ (sau Đgt)', 'Phân tích trọn một câu văn ngôn theo quy trình 5 bước'],
  q: '兔走觸株，折頸而死 — một câu mà có bốn động từ. Đâu là “xương sống” của câu, đâu là phần phụ? Và làm sao trình bày điều đó cho đúng ý giám khảo?',
  context: '<p>Phần cú pháp bắt đầu từ bài này. Câu hỏi phân tích câu (“xác định thành phần câu”, “phân tích cấu trúc câu sau”) là dạng đề rất hay gặp. Điều quan trọng nhất: <b>dùng đúng thuật ngữ của lớp</b>. Tập bài giảng HN1 của cô định nghĩa câu là đơn vị thông báo trọn vẹn, <b>thông thường gồm chủ ngữ và vị ngữ</b>; slide Thực từ nói thực từ đảm nhiệm <b>phần đề và phần thuyết trong nòng cốt câu</b>.</p>',
  lecture: [
    { h: '📋 Thuật ngữ theo bài giảng trên lớp', html: `<p><b>Câu</b> (tập bài giảng HN1, Bài 7, dẫn Đinh Trọng Thanh): đơn vị của lời nói cho một thông báo trọn vẹn, thông thường gồm <b>chủ ngữ</b> (đối tượng trần thuật, thường đứng trước) và <b>vị ngữ</b> (nội dung trần thuật, thường đứng sau). <b>Slide Thực từ</b>: thực từ đảm nhiệm <b>phần đề</b> và <b>phần thuyết</b> trong nòng cốt câu.</p>
<p><b>Thành phần phụ quanh động từ</b> (tập bài giảng, Bài 6 — cụm động từ, cụm giới tân):</p>
<ul><li>Đứng <b>trước</b> động từ = <b>trạng ngữ</b> (cụm <b>trạng trung</b>): 與兒童戲, 以蘆花前導, 以官職誘.</li>
<li>Đứng <b>sau</b> động từ, chỉ nơi chốn, mục đích… = <b>bổ ngữ</b> (cụm <b>động bổ</b>): 臥沙場, 都華閭, 鳴在澗中, 起兵於藍山.</li>
<li>Đối tượng của động từ = <b>tân ngữ</b> (cụm <b>động tân</b>): 看明月, 濟大難, 問攻守之計.</li>
<li>Trong cụm danh từ: danh từ chính là <b>trung tâm ngữ</b>, thành phần bổ sung đứng trước là <b>định ngữ</b>; dịch <b>từ trung tâm ngữ trước</b>, rồi đến định ngữ.</li></ul>
<div class="ac-book">📌 Bản cũ của bài này hiểu sơ đồ “Động Bổ” trên slide Động từ là phó từ <i>trước</i> động từ. Tập bài giảng viết của cô cho thấy cách gọi đúng là <b>trạng ngữ trước – bổ ngữ sau</b>, trùng với sách ngữ pháp thông dụng (王力《古代漢語》). Khi làm bài, theo cách gọi này.</div>` },
    { h: 'Sáu thành phần câu', html: `<table class="ac-tbl"><tr><th>Thành phần</th><th>Vai trò</th><th>Thường là</th><th>Ví dụ</th></tr>
<tr><td><b>Chủ ngữ</b></td><td>cái được nói đến</td><td>danh từ, đại từ, cụm 者, cụm 之 (C–V)</td><td><b>兔</b>走觸株</td></tr>
<tr><td><b>Vị ngữ</b></td><td>điều nói về chủ ngữ</td><td>động từ, hình dung từ, danh từ (câu phán đoán)</td><td>兔<b>走觸株</b>; 城<b>高</b>; 陳勝者，<b>陽城人</b>也</td></tr>
<tr><td><b>Tân ngữ</b></td><td>đối tượng của động từ / giới từ</td><td>danh từ, đại từ</td><td>觸<b>株</b>; 習<b>之</b>; 以<b>米</b></td></tr>
<tr><td><b>Định ngữ</b></td><td>bổ nghĩa cho danh từ, đứng trước</td><td>hình dung từ, danh từ, đại từ, cụm + 之</td><td><b>孤</b>松; <b>千里之</b>行; <b>其</b>耒</td></tr>
<tr><td><b>Trạng ngữ</b> (trước Đgt)</td><td>chỉ phủ định, khả năng, thời gian, cách thức…</td><td>phó từ, năng nguyện, danh từ, cụm giới tân</td><td><b>不敢</b>明言; 吾<b>日三</b>省; <b>以米</b>作餅</td></tr>
<tr><td><b>Bổ ngữ</b> (sau Đgt)</td><td>nơi chốn, so sánh, đối tượng gián tiếp</td><td>cụm 於 / 乎</td><td>取之<b>於藍</b>; 青<b>於藍</b>; 戰<b>於長勺</b></td></tr></table>` },
    { h: 'Nòng cốt câu; phần đề – phần thuyết', html: `<p><b>Nòng cốt câu</b> là phần tối thiểu để câu đứng được: thường là <b>chủ ngữ + vị ngữ</b> (hoặc chỉ vị ngữ khi chủ ngữ bị lược). Các thành phần còn lại (định ngữ, thành phần phụ trước/sau động từ) mở rộng nòng cốt.</p>
<p><b>Phần đề</b> (theo cách phân tích của ngữ pháp tiếng Việt, được giáo trình Hán Nôm ở Việt Nam dùng): <b>cái được đem ra để nói</b>; <b>phần thuyết</b>: <b>điều nói về nó</b>. Phần đề thường trùng chủ ngữ, nhưng có thể là:</p>
<ul><li>Một chủ đề đánh dấu bằng 者: <b>師者</b> ‖ 所以傳道受業解惑也.</li>
<li>Một trạng ngữ đặt đầu câu: <b>朝</b> ‖ 聞道，<b>夕</b> ‖ 死可矣.</li>
<li>Một cụm C–V có 之: <b>汝心之固</b> ‖ 固不可徹.</li></ul>
<p>Cách trình bày khi thi: gạch hai vạch ‖ giữa phần đề và phần thuyết, rồi gọi tên từng thành phần trong mỗi phần.</p>` },
    { h: 'Quy trình phân tích một câu (5 bước)', html: `<ol><li><b>Ngắt câu</b>: dựa vào ngữ khí từ (也, 矣, 乎, 哉), liên từ (而, 則, 故), và nghĩa.</li>
<li><b>Tìm động từ / vị ngữ chính</b> của mỗi vế (xương sống của câu).</li>
<li><b>Tìm chủ ngữ</b> (có bị lược không? nhìn câu trước).</li>
<li><b>Tìm tân ngữ</b> sau động từ / giới từ (có bị đảo lên không? — đại từ nghi vấn, câu phủ định, 之/是).</li>
<li><b>Gắn các thành phần phụ</b>: định ngữ (trước danh từ), thành phần phụ trước Đgt (phó từ, năng nguyện, cụm giới tân), cụm 於 sau Đgt.</li></ol>
<p><b>Ví dụ</b>: 兔走觸株，折頸而死。</p>
<table class="ac-tbl"><tr><td>兔</td><td>走</td><td>觸</td><td>株，</td><td>折</td><td>頸</td><td>而</td><td>死</td></tr>
<tr><td><i>CN</i></td><td><i>Đgt</i></td><td><i>Đgt</i></td><td><i>Tân</i></td><td><i>Đgt</i></td><td><i>Tân</i></td><td><i>liên</i></td><td><i>Đgt</i></td></tr>
<tr><td>thỏ</td><td>chạy</td><td>đâm</td><td>gốc cây,</td><td>gãy</td><td>cổ</td><td>mà</td><td>chết</td></tr></table>
<p>Một chủ ngữ 兔, vị ngữ là chuỗi bốn hành động nối tiếp (vị ngữ liên động), 而 nối hai hành động cuối.</p>` }
  ],
  texts: [
    { title: 'Ôm gốc cây đợi thỏ — phân tích câu', src: 'Hàn Phi Tử · Ngũ đố (trích)', lang: 'zh-TW',
      orig: '宋人有耕者，田中有株，兔走觸株，折頸而死。因釋其耒而守株，冀復得兔。',
      reading: 'Tống nhân hữu canh giả, điền trung hữu chu, thố tẩu xúc chu, chiết cảnh nhi tử. Nhân thích kì lỗi nhi thủ chu, kí phục đắc thố.',
      vi: 'Người nước Tống có kẻ cày ruộng, trong ruộng có gốc cây, thỏ chạy đâm vào gốc cây, gãy cổ mà chết. Nhân đó (anh ta) bỏ cày mà giữ gốc cây, mong lại được thỏ.',
      notes: [['宋人有耕者', 'phần đề 宋人 ‖ phần thuyết 有耕者 (câu tồn tại)'], ['田中有株', 'trạng ngữ nơi chốn 田中 + 有 + 株'], ['因釋其耒…', 'chủ ngữ (người cày) bị lược'], ['其耒', 'định ngữ 其 + trung tâm 耒'], ['冀復得兔', 'Đgt 冀 + tân ngữ là cả cụm 復得兔']],
      guide: ['Phân tích câu 宋人有耕者 theo phần đề – phần thuyết.', 'Câu 因釋其耒而守株 thiếu thành phần nào? Lấy từ đâu ra?', 'Trong 冀復得兔, tân ngữ của 冀 là gì?'],
      comment: '<p>Ba hiện tượng rất hay hỏi: (1) câu tồn tại <b>nơi chốn + 有 + vật</b> (田中有株); (2) <b>chủ ngữ bị lược</b> ở câu 因釋其耒而守株 — phải lấy lại “người cày” từ câu đầu (bài 25 Tỉnh lược); (3) <b>tân ngữ là một cụm động từ</b> (冀 + 復得兔 — mong + lại được thỏ).</p>' },
    { title: 'Thầy là người dùng để truyền đạo — phần đề và phần thuyết', src: 'Hàn Dũ · Sư thuyết (trích)', lang: 'zh-TW',
      orig: '師者，所以傳道受業解惑也。',
      reading: 'Sư giả, sở dĩ truyền đạo thụ nghiệp giải hoặc dã.',
      vi: 'Thầy là người dùng để truyền đạo, dạy nghề, giải điều nghi hoặc.',
      notes: [['師者', 'phần đề (chủ đề đánh dấu bằng 者)'], ['所以…', 'phần thuyết: cụm 所以 + ba cụm động – tân (傳道, 受業, 解惑)'], ['也', 'ngữ khí từ kết câu phán đoán']],
      guide: ['Vạch ranh giới phần đề ‖ phần thuyết.', 'Câu này có động từ “là” không? Vì sao vẫn đủ nghĩa?'],
      comment: '<p><b>師者</b> ‖ <b>所以傳道受業解惑也</b>. Câu phán đoán văn ngôn không cần hệ từ: 者 đánh dấu phần đề, 也 khép phần thuyết. Phần thuyết là cụm danh từ 所以 + ba cụm động – tân song song.</p>' }
  ],
  concepts: [
    { id: 'thanhphan', han: '句子成分', term: 'Thành phần câu', def: 'Chủ ngữ, vị ngữ, tân ngữ, định ngữ (trước trung tâm ngữ), trạng ngữ (trước Đgt: phó từ, cụm giới tân 以/與…), bổ ngữ (sau Đgt: nơi chốn, mục đích — 臥沙場, 起兵於藍山).', ex: '兔(CN) 走觸株(VN); 觸株 (Đgt–Tân); 以蘆花(TrN) 前導; 起兵 於藍山(BN).', counter: 'Từ loại (danh từ, động từ…) — là loại từ, không phải chức năng trong câu.', rel: ['detuyet', 'phantich'] },
    { id: 'detuyet', han: '主題 · 述題', term: 'Nòng cốt câu; phần đề – phần thuyết', def: 'Nòng cốt: phần tối thiểu để câu đứng được (C + V). Phần đề: cái đem ra để nói (chủ ngữ, chủ đề 者, trạng ngữ đầu câu, cụm C–V có 之); phần thuyết: điều nói về nó.', ex: '師者 ‖ 所以傳道受業解惑也; 朝 ‖ 聞道.', counter: 'Chỉ phân tích theo chủ – vị, bỏ qua chủ đề.', rel: ['thanhphan', 'thuc-tu'] },
    { id: 'phantich', han: '句子分析', term: 'Quy trình phân tích câu', def: '(1) Ngắt câu; (2) tìm động từ / vị ngữ chính; (3) tìm chủ ngữ (có lược?); (4) tìm tân ngữ (có đảo?); (5) gắn thành phần phụ (định ngữ, thành phần trước/sau Đgt).', ex: '兔走觸株，折頸而死: CN 兔 + chuỗi vị ngữ liên động.', counter: 'Dịch từng chữ theo thứ tự.', rel: ['thanhphan'] }
  ],
  drills: [
    { t: 'mcq', ch: '以蘆花前導', q: 'Theo tập bài giảng, 以蘆花 trong 多命以蘆花前導 (Đinh Tiên Hoàng) là:', o: ['Tân ngữ', 'Trạng ngữ (cụm giới tân đứng trước Đgt — cụm trạng trung)', 'Bổ ngữ', 'Định ngữ'], a: 1, why: 'Trước Đgt = trạng ngữ; sau Đgt = bổ ngữ.' },
    { t: 'mcq', ch: '觸株', q: '兔走觸株 — 株 là:', o: ['Chủ ngữ', 'Tân ngữ của 觸', 'Định ngữ', 'Vị ngữ'], a: 1, why: 'Đối tượng của động từ 觸.' },
    { t: 'mcq', ch: '其耒', q: '釋其耒 — 其 làm thành phần gì?', o: ['Chủ ngữ', 'Định ngữ', 'Tân ngữ', 'Vị ngữ'], a: 1, why: '其 + danh từ 耒.' },
    { t: 'mcq', ch: '師者', q: '師者，所以傳道受業解惑也 — phần đề là:', o: ['師', '師者', '所以', '傳道'], a: 1, why: '者 đánh dấu chủ đề.' },
    { t: 'mcq', ch: '因釋其耒', q: 'Câu 因釋其耒而守株 thiếu:', o: ['Vị ngữ', 'Chủ ngữ (người cày, đã nói ở câu trước)', 'Tân ngữ', 'Định ngữ'], a: 1, why: 'Chủ ngữ bị lược.' },
    { t: 'mcq', ch: '取之於藍', q: 'Theo tập bài giảng, 於藍山 trong 起兵於藍山 (Lê Thái Tổ) là:', o: ['Định ngữ', 'Bổ ngữ (cụm giới tân sau động từ — cụm động bổ)', 'Chủ ngữ', 'Tân ngữ trực tiếp'], a: 1, why: 'Cụm giới tân 於 sau động từ.' },
    { t: 'mcq', ch: '田中有株', q: '田中有株 — 田中 là:', o: ['Chủ ngữ', 'Thành phần chỉ nơi chốn đứng đầu câu (phần đề)', 'Tân ngữ', 'Vị ngữ'], a: 1, why: 'Câu tồn tại: nơi chốn + 有 + vật.' },
    { t: 'tr', src: '兔走觸株，折頸而死。', rd: 'Thố tẩu xúc chu, chiết cảnh nhi tử.', a: 'Thỏ chạy đâm vào gốc cây, gãy cổ mà chết.', why: 'CN 兔; chuỗi vị ngữ liên động; 而 nối.' },
    { t: 'tr', src: '宋人有耕者，田中有株。', rd: 'Tống nhân hữu canh giả, điền trung hữu chu.', a: 'Người nước Tống có kẻ cày ruộng, trong ruộng có gốc cây.', why: 'Hai câu tồn tại.' }
  ],
  socra: ['Đưa mình một câu, mình sẽ phân tích theo 5 bước và vạch phần đề ‖ phần thuyết.', 'Phân biệt trạng ngữ và bổ ngữ: cho mỗi loại hai ví dụ từ văn bản thực hành (Đinh Tiên Hoàng, Lê Thái Tổ).'],
  feynman: 'Giảng lại: các thành phần câu (dùng thuật ngữ của lớp), phần đề – phần thuyết, quy trình 5 bước — dùng câu 兔走觸株，折頸而死.',
  essay: 'Phân tích trọn đoạn Thủ chu đãi thố: ngắt câu, xác định thành phần từng câu, vạch phần đề ‖ phần thuyết, chỉ ra chỗ lược chủ ngữ.',
  exam: {
    points: ['Thành phần: chủ ngữ, vị ngữ, tân ngữ, định ngữ (+ trung tâm ngữ), trạng ngữ (trước Đgt), bổ ngữ (sau Đgt)', 'Cụm trạng trung: 以蘆花前導; cụm động bổ: 起兵於藍山, 臥沙場; cụm động tân: 看明月', 'Nòng cốt câu = C + V; thực từ đảm nhiệm phần đề và phần thuyết', 'Phần đề: chủ ngữ / chủ đề 者 / trạng ngữ đầu câu / cụm C–V có 之; phần thuyết: điều nói về nó', 'Quy trình 5 bước: ngắt câu → vị ngữ chính → chủ ngữ (lược?) → tân ngữ (đảo?) → thành phần phụ'],
    qs: ['Phân tích thành phần câu: 兔走觸株，折頸而死 / 師者，所以傳道受業解惑也.', 'Thế nào là phần đề, phần thuyết? Cho ví dụ.']
  },
  readings: ['Giáo trình của lớp: Thực từ (phần đề, phần thuyết), Động từ (trật tự cụm)', '王力《古代漢語》— 句子成分 (đối chiếu thuật ngữ)', 'Cao Xuân Hạo, Tiếng Việt — sơ thảo ngữ pháp chức năng (nguồn của khái niệm đề – thuyết)']
};

const HV_DOANNGU = {
  id: 'hv-doanngu', kind: 'lang', short: 'Đoản ngữ', title: 'Đoản ngữ (cụm từ)', sub: 'Theo tập bài giảng HN1: cụm liên hợp, cụm chủ vị, cụm chính phụ (cụm danh từ, cụm động từ: động tân – động bổ – trạng trung, cụm giới tân); cụm liên động; cụm 者 và 所', who: 'Phần V · Ngữ pháp câu (cú pháp)',
  goals: ['Phân loại cụm từ theo ba quan hệ (đẳng lập, chủ vị, chính phụ) như tập bài giảng HN1', 'Nhận diện ba loại cụm danh từ, ba loại cụm động từ, cụm giới tân trước/sau động từ, cụm liên động', 'Nhận ra cụm chủ – vị có 之 làm thành phần câu (汝心之固)', 'Nhận diện cụm 者 và cụm 所 như cụm danh từ', 'Phân tích cụm lồng cụm (cụm trong cụm)'],
  q: '千里之行，始於足下 — chỉ 8 chữ nhưng có ít nhất bốn cụm từ lồng vào nhau. Làm sao bóc từng lớp?',
  context: '<p>Đoản ngữ (短語, còn gọi là cụm từ, từ tổ) là đơn vị lớn hơn từ, nhỏ hơn câu. Hiểu đoản ngữ là bước trung gian giữa từ loại và câu: câu văn ngôn thường là <b>cụm lồng trong cụm</b>. Bài này theo đúng cách phân loại trong tập bài giảng HN1 (Bài 6) của cô, ví dụ lấy từ chính các văn bản thực hành.</p>',
  lecture: [
    { h: '📋 Theo tập bài giảng HN1 (Bài 6: Cụm từ)', html: `<p><b>Cụm từ</b> là đơn vị lớn hơn từ, giữa các từ có quan hệ. Ba quan hệ chính:</p>
<table class="ac-tbl"><tr><th>Quan hệ</th><th>Tạo ra</th><th>Ví dụ (của bài giảng)</th></tr>
<tr><td><b>Đẳng lập</b></td><td>cụm <b>liên hợp</b></td><td>學而不思; 思而不學; 溫故而知新</td></tr>
<tr><td><b>Chủ vị</b></td><td>cụm <b>chủ vị</b></td><td>人閑; 桂花落; 夜靜; 春山空 (Điểu minh giản)</td></tr>
<tr><td><b>Chính phụ</b></td><td>cụm <b>danh từ</b>, cụm <b>động từ</b>, cụm <b>tính từ</b>, cụm <b>giới tân</b></td><td>xem dưới</td></tr></table>
<p><b>1. Cụm danh từ</b>: danh từ trung tâm = <b>trung tâm ngữ</b>; thành phần bổ sung đứng <b>trước</b> = <b>định ngữ</b> (có hoặc không có 之). <b>Dịch từ trung tâm ngữ trước</b>, rồi đến định ngữ.</p>
<ul><li>(a) trung tâm ngữ + số từ, lượng từ: 百花, 一枝梅, 萬里, 兩個黃鸝, 一行白鷺, 十二使君, 二世, 十道.</li>
<li>(b) định ngữ là cụm từ, <b>không có 之</b>: 斷腸時, 南國山河, 葡萄美酒, 別村兒童, 清化藍山人.</li>
<li>(c) định ngữ là cụm từ, <b>có 之</b>: 我國帝統之始, 我國之大英雄, 攻守之計.</li></ul>
<p><b>2. Cụm động từ</b>: động từ trung tâm + thành phần bổ sung (đối tượng, thời gian, nơi chốn, phương tiện, mục đích, nguyên nhân):</p>
<ul><li>(a) <b>Cụm động tân</b> (động từ + tân ngữ): 看明月, 看詩家, 登臺, 問政, 溫故, 知新, 濟大難, 立大功, 問攻守之計, 好讀書.</li>
<li>(b) <b>Cụm động bổ</b> (động từ + thành phần <b>sau</b> động từ chỉ nơi chốn, mục đích…): 臥沙場, 鳴翠柳, 上青天, 都華閭, 鳴在澗中, 起兵於藍山.</li>
<li>(c) <b>Cụm trạng trung</b> (trạng ngữ chỉ phương tiện, cách thức + động từ đứng sau): 與兒童戲, 與士卒同甘苦, 以蘆花前導, 以官職誘.</li></ul>
<p><b>3. Cụm giới tân</b>: giới từ + thành phần kết hợp (thường là danh từ). Đứng <b>trước</b> động từ là <b>trạng ngữ</b> (以蘆花前導, 以官職誘); đứng <b>sau</b> động từ là <b>bổ ngữ</b> (卒於成城內, 起兵於藍山).</p>
<p><b>Lưu ý</b>: (1) cụm động từ có <b>nhiều thành phần phụ</b>: 遂起兵於藍山, 大破明寇, 以官職誘之, 皆服之; (2) <b>cụm liên động</b> (nhiều động từ nối tiếp): 命阮廌作平吳大誥, 照香爐生紫煙.</p>` },
    { h: 'Cụm chủ – vị có 之', html: `<p>Khi một <b>câu</b> (chủ + vị) phải làm <b>thành phần</b> của câu lớn hơn (chủ ngữ, tân ngữ, mệnh đề phụ), văn ngôn thường chen <b>之</b> giữa chủ và vị — “thủ tiêu tính độc lập câu” (bài Trợ từ):</p>
<ul><li><b>汝心之固</b>，固不可徹 — cụm C–V làm chủ ngữ (phần đề).</li><li>雖<b>我之死</b>，有子存焉 — cụm C–V làm thành phần sau 雖.</li><li>不患<b>人之不己知</b> (Luận ngữ 1.16) — cụm C–V làm tân ngữ của 患: không lo người ta không biết mình.</li></ul>` },
    { h: 'Cụm 者 và cụm 所 — hai cụm danh từ đặc biệt', html: `<ul><li><b>Cụm 者</b> = [động từ / hình dung từ / cụm] + 者 → cụm danh từ “người…, cái…”: 耕者, 仁者, 勞心者, 生而知之者.</li>
<li><b>Cụm 所</b> = 所 + [động từ / cụm động từ] → cụm danh từ “cái mà…”: 所欲, 所學, 所不能, 所佩 (cái đang đeo).</li>
<li>Kết hợp: <b>所</b>…<b>者</b> (所欲有甚於生者 — điều mình muốn có cái còn hơn cả sự sống; Mạnh Tử).</li></ul>
<p>Hai cụm này hoạt động như danh từ: làm chủ ngữ, tân ngữ, phần đề.</p>` },
    { h: 'Bóc cụm lồng cụm', html: `<p><b>千里之行，始於足下</b> (Đạo đức kinh): chuyến đi nghìn dặm bắt đầu từ dưới chân.</p>
<ol><li>Hai phần lớn: [千里之行] ‖ [始於足下] — phần đề / phần thuyết.</li>
<li>[千里之行] = cụm chính – phụ: định ngữ 千里 + 之 + trung tâm 行; bên trong, 千里 lại là cụm số – danh (千 + 里).</li>
<li>[始於足下] = động từ 始 + cụm giới tân [於足下]; bên trong, 足下 là cụm chính – phụ (dưới chân).</li></ol>
<p><b>Mẹo</b>: luôn bóc từ ngoài vào trong, mỗi lần chia đôi, gọi tên từng lớp.</p>` }
  ],
  texts: [
    { title: 'Chuyến đi nghìn dặm', src: 'Lão Tử · Đạo đức kinh, chương 64 (trích)', lang: 'zh-TW',
      orig: '合抱之木，生於毫末；九層之臺，起於累土；千里之行，始於足下。',
      reading: 'Hợp bão chi mộc, sinh ư hào mạt; cửu tằng chi đài, khởi ư luỹ thổ; thiên lý chi hành, thuỷ ư túc hạ.',
      vi: 'Cây to một ôm, mọc từ mầm nhỏ như mũi lông; đài chín tầng, dựng lên từ những sọt đất đắp; chuyến đi nghìn dặm, bắt đầu từ dưới chân.',
      notes: [['合抱之木', 'cụm chính – phụ: định ngữ 合抱 (ôm trọn) + 之 + 木'], ['生於毫末', 'Đgt 生 + cụm giới tân 於毫末 (từ đầu sợi lông)'], ['九層之臺', 'định ngữ 九層 + 之 + 臺'], ['累土 luỹ thổ', 'đất đắp chồng lên'], ['足下 túc hạ', 'dưới chân']],
      guide: ['Ba vế song song có cùng cấu trúc cụm. Hãy bóc cấu trúc một vế.', '於 ở đây nghĩa là gì?'],
      comment: '<p>Ba vế cùng khuôn: <b>[định ngữ + 之 + danh từ] ‖ [Đgt + 於 + danh từ]</b>. Phần đề là cụm chính – phụ, phần thuyết là động từ + cụm giới tân (於 = từ). Song hành đều đặn thế này giúp nhận ra cấu trúc rất nhanh.</p>' },
    { title: 'Không lo người không biết mình', src: 'Luận ngữ · Học nhi 1.16', lang: 'zh-TW',
      orig: '子曰：「不患人之不己知，患不知人也。」',
      reading: 'Tử viết: “Bất hoạn nhân chi bất kỉ tri, hoạn bất tri nhân dã.”',
      vi: 'Khổng Tử nói: “Không lo người khác không biết mình, chỉ lo mình không biết người.”',
      notes: [['患 hoạn', 'lo'], ['人之不己知', 'cụm C–V có 之, làm tân ngữ của 患'], ['不己知', '= 不知己: tân ngữ đại từ 己 đảo lên trong câu phủ định'], ['不知人', 'cụm động – tân (có phủ định)']],
      guide: ['Tân ngữ của 患 thứ nhất là gì? Đó là loại cụm nào?', 'Vì sao 不己知 mà không phải 不知己?'],
      comment: '<p>Tân ngữ của 患 là cả cụm chủ – vị <b>人之不己知</b> (có 之 chen giữa). Bên trong cụm ấy lại có hiện tượng <b>đảo tân ngữ</b> (己 đứng trước 知 trong câu phủ định) — bài sau.</p>' }
  ],
  concepts: [
    { id: 'doanngu', han: '短語', term: 'Đoản ngữ (cụm từ)', def: 'Đơn vị lớn hơn từ, giữa các từ có quan hệ. Theo bài giảng: đẳng lập → cụm liên hợp; chủ vị → cụm chủ vị; chính phụ → cụm danh từ (3 loại), cụm động từ (động tân, động bổ, trạng trung), cụm tính từ, cụm giới tân. Thêm: cụm liên động; cụm 者, 所.', ex: '我國之大英雄 (cụm DT có 之); 起兵於藍山 (động bổ); 以蘆花前導 (trạng trung); 桂花落 (chủ vị).', counter: 'Từ ghép (một từ).', rel: ['thanhphan', 'cumcv'] },
    { id: 'cumcv', han: '主謂短語 · 者 · 所', term: 'Cụm C–V có 之; cụm 者, cụm 所', def: 'Cụm C–V chen 之 để làm thành phần câu (汝心之固; 人之不己知). Cụm 者 (Đgt/Hdt + 者 = người, cái…) và cụm 所 (所 + Đgt = cái mà…) hoạt động như danh từ.', ex: '不患人之不己知; 耕者; 所欲.', counter: 'Câu độc lập (汝心固).', rel: ['doanngu', 'tt-zhi', 'tt-zhe'] }
  ],
  drills: [
    { t: 'mcq', ch: '我國之大英雄', q: '我國之大英雄 (Lê Thái Tổ) là:', o: ['Cụm động tân', 'Cụm danh từ có 之 (định ngữ 我國 + 之 + trung tâm ngữ 大英雄)', 'Cụm chủ vị', 'Cụm liên hợp'], a: 1, why: 'Dịch từ trung tâm ngữ: người anh hùng lớn của nước ta.' },
    { t: 'mcq', ch: '都華閭', q: '都華閭 (Đinh Tiên Hoàng: đóng đô ở Hoa Lư) là:', o: ['Cụm trạng trung', 'Cụm động bổ (Đgt + nơi chốn sau Đgt)', 'Cụm danh từ', 'Cụm liên hợp'], a: 1, why: 'Bài giảng xếp 都華閭 vào cụm động bổ.' },
    { t: 'mcq', ch: '與兒童戲', q: '與兒童戲 là:', o: ['Cụm động bổ', 'Cụm trạng trung (trạng ngữ 與兒童 + Đgt 戲)', 'Cụm động tân', 'Cụm chủ vị'], a: 1, why: 'Cụm giới tân đứng trước động từ = trạng ngữ.' },
    { t: 'mcq', ch: '桂花落', q: '桂花落 (Điểu minh giản) là:', o: ['Cụm danh từ', 'Cụm chủ vị', 'Cụm động tân', 'Cụm liên hợp'], a: 1, why: 'Chủ 桂花 + vị 落.' },
    { t: 'mcq', ch: '命阮廌作平吳大誥', q: '命阮廌作平吳大誥 là:', o: ['Cụm liên hợp', 'Cụm liên động / kiêm ngữ (nhiều động từ nối tiếp)', 'Cụm danh từ', 'Cụm giới tân'], a: 1, why: 'Bài giảng xếp vào cụm liên động; xét câu thì 阮廌 vừa là tân ngữ của 命 vừa là chủ thể của 作 (kiêm ngữ).' },
    { t: 'mcq', ch: '撫孤松', q: '撫孤松 là cụm:', o: ['Động – tân', 'Chính – phụ', 'Giới – tân', 'Liên hợp'], a: 0, why: 'Động từ 撫 + tân ngữ 孤松.' },
    { t: 'mcq', ch: '富與貴', q: '富與貴 là cụm:', o: ['Chính – phụ', 'Liên hợp', 'Giới – tân', 'Động – tân'], a: 1, why: 'Hai thành phần ngang nhau nối bằng 與.' },
    { t: 'mcq', ch: '以米', q: '以米 là cụm:', o: ['Động – tân', 'Giới – tân', 'Chủ – vị', 'Chính – phụ'], a: 1, why: 'Giới từ 以 + tân ngữ 米.' },
    { t: 'mcq', ch: '汝心之固', q: '汝心之固 là cụm:', o: ['Chính – phụ “cái cố chấp của lòng ông”', 'Chủ – vị có 之 chen giữa', 'Động – tân', 'Giới – tân'], a: 1, why: 'C: 汝心; V: 固; 之 thủ tiêu tính độc lập câu.' },
    { t: 'mcq', ch: '人之不己知', q: 'Trong 不患人之不己知, tân ngữ của 患 là:', o: ['人', '人之不己知 (cụm C–V)', '己', '知'], a: 1, why: 'Cả cụm C–V làm tân ngữ.' },
    { t: 'mcq', ch: '所欲', q: '所欲 là:', o: ['Cụm động – tân', 'Cụm 所 — cụm danh từ “điều mong muốn”', 'Câu độc lập', 'Cụm giới tân'], a: 1, why: '所 + động từ.' },
    { t: 'tr', src: '千里之行，始於足下。', rd: 'Thiên lý chi hành, thuỷ ư túc hạ.', a: 'Chuyến đi nghìn dặm bắt đầu từ dưới chân.', why: 'Chính – phụ ‖ Đgt + giới tân.' },
    { t: 'tr', src: '不患人之不己知，患不知人也。', rd: 'Bất hoạn nhân chi bất kỉ tri, hoạn bất tri nhân dã.', a: 'Không lo người khác không biết mình, lo mình không biết người.', why: 'Cụm C–V làm tân ngữ; 己 đảo.' }
  ],
  socra: ['Đưa mình một câu, mình sẽ bóc từng lớp cụm.', 'Cụm C–V khi làm thành phần câu thì có dấu hiệu gì?'],
  feynman: 'Giảng lại sáu loại cụm (theo thuật ngữ của lớp), cụm C–V có 之, cụm 者 và 所 — mỗi loại một ví dụ.',
  essay: 'Bóc cấu trúc ba vế 合抱之木，生於毫末；九層之臺，起於累土；千里之行，始於足下.',
  exam: {
    points: ['Ba quan hệ: đẳng lập (cụm liên hợp), chủ vị (cụm chủ vị), chính phụ (cụm DT, cụm ĐT, cụm TT, cụm giới tân)', 'Cụm DT: + số/lượng từ; định ngữ không 之; định ngữ có 之 — dịch từ trung tâm ngữ', 'Cụm ĐT: động tân (看明月), động bổ (起兵於藍山), trạng trung (以蘆花前導); cụm liên động (命阮廌作平吳大誥)', 'Cụm giới tân: trước Đgt = trạng ngữ, sau Đgt = bổ ngữ', 'Cụm C–V có 之 làm thành phần câu: 汝心之固; 人之不己知', 'Cụm 者 (耕者, 仁者), cụm 所 (所欲, 所學) = cụm danh từ', 'Bóc cụm từ ngoài vào trong: 千里之行 ‖ 始於足下'],
    qs: ['Trình bày các loại cụm từ trong Hán văn cổ, cho ví dụ từ văn bản thực hành.', 'Xác định loại cụm: 我國帝統之始 / 都華閭 / 與兒童戲 / 大破明寇 / 人閑.', 'Phân tích cấu trúc: 千里之行，始於足下 / 不患人之不己知.']
  },
  readings: ['Tập bài giảng HN1, Bài 6: Cụm từ trong Hán văn cổ', '王力《古代漢語》— 詞組 (đối chiếu thuật ngữ)', 'Đạo đức kinh, chương 64']
};

const HV_DAOTRANG = {
  id: 'hv-daotrang', kind: 'lang', short: 'Đảo trang', title: 'Trật tự từ và đảo trang', sub: 'Tân ngữ đảo (câu nghi vấn, câu phủ định, có 之/是 đánh dấu); định ngữ hậu trí (…之…者); cụm giới tân sau động từ; chủ – vị đảo để nhấn mạnh', who: 'Phần V · Ngữ pháp câu (cú pháp)',
  goals: ['Nắm trật tự cơ bản: C – (phụ) – Đgt – Tân, định ngữ trước danh từ', 'Nhận diện và viết lại về trật tự thường bốn loại đảo trang', 'Thuộc ba điều kiện đảo tân ngữ: đại từ nghi vấn trong câu hỏi; đại từ trong câu phủ định; tân ngữ được đánh dấu bằng 之/是', 'Dịch đúng câu đảo sang tiếng Việt'],
  q: '吾誰欺, 莫己知, 何陋之有, 馬之千里者, 甚矣汝之不惠 — năm câu, năm kiểu “đảo”. Nếu đọc theo thứ tự chữ như tiếng Việt, câu nào cũng hiểu sai. Có quy luật nào không?',
  context: '<p>Đảo trang (倒裝) là chủ đề <b>rất hay ra thi</b> vì kiểm tra được cả từ loại, hư từ lẫn cú pháp. Tin vui: đảo trang trong văn ngôn có <b>quy luật</b>, không tuỳ tiện. Các bài Đại từ, Trợ từ, Giới từ đã gặp từng mảnh; bài này gom lại.</p>',
  lecture: [
    { h: '📋 Trật tự cơ bản (nhắc lại slide)', html: `<p>Trật tự bình thường của văn ngôn (giống tiếng Việt ở trục chính, khác ở định ngữ):</p>
<p><b>Chủ ngữ – [trạng ngữ: phó từ (PT phủ/khẳng định … PT khả năng), cụm giới tân] – Động từ – Tân ngữ – [bổ ngữ: cụm 於]</b>; <b>định ngữ đứng trước danh từ</b>.</p>
<p>Ví dụ slide: 不敢明言 · 若以米作餅. <b>Đảo trang</b> là khi một thành phần rời khỏi vị trí thường ấy <b>theo quy luật</b>. Bốn loại: (1) tân ngữ đảo trước động từ; (2) định ngữ đảo sau danh từ; (3) cụm giới tân sau động từ; (4) vị ngữ đảo trước chủ ngữ.</p>` },
    { h: '1. Tân ngữ đảo trước động từ — ba điều kiện', html: `<table class="ac-tbl"><tr><th>Điều kiện</th><th>Ví dụ</th><th>Trật tự thường</th><th>Dịch</th></tr>
<tr><td>(a) Câu nghi vấn, tân ngữ là <b>đại từ nghi vấn</b></td><td>吾<b>誰</b>欺；沛公<b>安</b>在；<b>何</b>以知之</td><td>吾欺誰；沛公在安；以何知之</td><td>ta lừa ai; Bái công ở đâu; lấy gì biết</td></tr>
<tr><td>(b) Câu phủ định (不, 未, 莫, 毋), tân ngữ là <b>đại từ</b></td><td>莫<b>己</b>知也；不<b>吾</b>知也；不患人之不<b>己</b>知</td><td>莫知己；不知吾；不知己</td><td>không ai biết mình; không biết ta</td></tr>
<tr><td>(c) Tân ngữ được <b>đánh dấu bằng 之 / 是</b> (để nhấn mạnh)</td><td><b>何陋之</b>有；唯<b>命是</b>聽 (Tả truyện)</td><td>有何陋；唯聽命</td><td>có gì quê mùa; chỉ nghe theo mệnh lệnh</td></tr></table>
<p><b>Mẹo</b>: thấy đại từ nghi vấn hay đại từ (己 吾 之 我) đứng ngay trước động từ trong câu hỏi / câu phủ định → nghĩ ngay đến đảo tân ngữ. Thấy cấu trúc “X 之/是 + động từ” với 唯 đi trước → tân ngữ X được nhấn mạnh.</p>` },
    { h: '2. Định ngữ hậu trí — 3. Cụm giới tân sau động từ', html: `<p><b>Định ngữ hậu trí</b>: định ngữ đưa ra <b>sau</b> danh từ, thường đóng khung bằng <b>之 … 者</b> hoặc chỉ <b>者</b>:</p>
<ul><li>馬<b>之</b>千里<b>者</b> (Mã thuyết) = 千里之馬 — con ngựa (đi được) nghìn dặm.</li><li>Dấu hiệu: danh từ + 之 + định ngữ + 者; dịch đưa định ngữ về đúng chỗ.</li></ul>
<p><b>Cụm giới tân đứng sau động từ</b> (sách Trung Quốc gọi là 狀語後置 — “trạng ngữ hậu trí”): cụm <b>於</b> + tân ngữ thường đứng sau động từ/hình dung từ, trong khi tiếng Hán hiện đại đưa lên trước:</p>
<ul><li>戰<b>於長勺</b> (Tả truyện) = (hiện đại) 在長勺打仗 — đánh nhau ở Trường Thược.</li><li>青<b>於藍</b> = 比藍青 — xanh hơn chàm.</li></ul>
<p>Với người Việt, loại này thường không gây khó khi dịch (tiếng Việt cũng để “ở…”, “hơn…” sau động từ), nhưng phải <b>gọi tên đúng</b> khi đề hỏi.</p>` },
    { h: '4. Vị ngữ đảo trước chủ ngữ (để nhấn mạnh, cảm thán)', html: `<p>Trong câu cảm thán, vị ngữ (thường là hình dung từ) có thể đưa lên trước, ngăn cách bằng 矣/哉/乎:</p>
<ul><li><b>甚矣</b>，汝之不惠 (Liệt Tử) = 汝之不惠甚矣 — quá lắm, cái sự không khôn của ông!</li><li><b>賢哉</b>，回也 (Luận ngữ 6.11) = 回也賢哉 — hiền thay, anh Hồi!</li></ul>
<p>Dấu hiệu: câu mở đầu bằng hình dung từ + ngữ khí từ cảm thán, sau đó mới đến chủ ngữ.</p>` },
    { h: 'Bảng tổng hợp & cách làm bài', html: `<table class="ac-tbl"><tr><th>Loại</th><th>Dấu hiệu</th><th>Ví dụ → trật tự thường</th></tr>
<tr><td>Tân ngữ đảo (nghi vấn)</td><td>đại từ nghi vấn trước Đgt/giới từ</td><td>吾誰欺 → 吾欺誰</td></tr>
<tr><td>Tân ngữ đảo (phủ định)</td><td>不/莫/未 + đại từ + Đgt</td><td>莫己知 → 莫知己</td></tr>
<tr><td>Tân ngữ đảo (之/是)</td><td>X + 之/是 + Đgt</td><td>何陋之有 → 有何陋</td></tr>
<tr><td>Định ngữ hậu trí</td><td>DT + 之 + ĐN + 者</td><td>馬之千里者 → 千里之馬</td></tr>
<tr><td>Cụm giới tân sau Đgt</td><td>Đgt/Hdt + 於 + DT</td><td>戰於長勺 → (hiện đại) 於長勺戰</td></tr>
<tr><td>Vị ngữ đảo</td><td>Hdt + 矣/哉 + chủ ngữ</td><td>甚矣，汝之不惠 → 汝之不惠甚矣</td></tr></table>
<p><b>Đề thường hỏi</b>: “Chỉ ra hiện tượng đảo trang trong câu sau, viết lại theo trật tự thông thường và dịch.” Trả lời đủ ba ý: <b>gọi tên loại đảo</b> + <b>viết lại</b> + <b>dịch</b>.</p>` }
  ],
  texts: [
    { title: 'Trí tẩu chê Ngu công', src: 'Liệt Tử · Thang vấn — Ngu công di sơn (trích)', lang: 'zh-TW',
      orig: '河曲智叟笑而止之曰：「甚矣，汝之不惠！以殘年餘力，曾不能毀山之一毛，其如土石何？」',
      reading: 'Hà Khúc Trí tẩu tiếu nhi chỉ chi viết: “Thậm hĩ, nhữ chi bất huệ! Dĩ tàn niên dư lực, tằng bất năng huỷ sơn chi nhất mao, kì như thổ thạch hà?”',
      vi: 'Ông già khôn ở Hà Khúc cười mà ngăn ông ấy lại, nói: “Quá lắm, cái sự không khôn của ông! Lấy tuổi tàn sức thừa, ngay cả một cọng cỏ trên núi cũng không phá nổi, thì làm gì được với đất đá?”',
      notes: [['止之 chỉ chi', 'ngăn ông ấy (之 đại từ)'], ['甚矣，汝之不惠', 'vị ngữ 甚 đảo lên trước để cảm thán; 汝之不惠 là cụm C–V có 之'], ['惠 huệ', '= 慧: khôn'], ['以 dĩ', 'giới từ: lấy'], ['曾 tằng', 'phó từ: ngay cả… cũng'], ['一毛 nhất mao', 'một cọng (cỏ cây) — nói cực nhỏ'], ['其如…何', 'cấu trúc cố định: làm gì được với…']],
      guide: ['Viết lại câu 甚矣，汝之不惠 theo trật tự thường.', 'Tìm cụm giới tân và cấu trúc cố định trong đoạn.'],
      comment: '<p><b>甚矣，汝之不惠</b> = 汝之不惠甚矣: vị ngữ 甚 đảo lên đầu để nhấn mạnh sự chê trách. Câu còn có cụm giới tân 以殘年餘力 đứng trước động từ, phó từ 曾 (ngay cả), và cấu trúc cố định 其如…何 (bài 30).</p>' },
    { title: 'Không lo người không biết mình', src: 'Luận ngữ · Học nhi 1.16', lang: 'zh-TW',
      orig: '不患人之不己知，患不知人也。',
      reading: 'Bất hoạn nhân chi bất kỉ tri, hoạn bất tri nhân dã.',
      vi: 'Không lo người khác không biết mình, lo mình không biết người.',
      notes: [['不己知', 'câu phủ định + đại từ 己 làm tân ngữ → đảo: = 不知己'], ['不知人', 'tân ngữ 人 là danh từ → không đảo']],
      guide: ['Vì sao 己 đảo lên trước 知, còn 人 thì không?'],
      comment: '<p>Đặt hai vế cạnh nhau là cách nhớ hay nhất: 不<b>己</b>知 (tân ngữ là <b>đại từ</b> 己 → đảo) và 不知<b>人</b> (tân ngữ là <b>danh từ</b> 人 → không đảo). Điều kiện đảo trong câu phủ định là tân ngữ phải là đại từ.</p>' }
  ],
  concepts: [
    { id: 'daotrang', han: '倒裝', term: 'Đảo trang', def: 'Thành phần rời vị trí thường theo quy luật. Bốn loại: tân ngữ đảo trước Đgt; định ngữ hậu trí (之…者); cụm giới tân sau Đgt; vị ngữ đảo trước chủ ngữ (cảm thán).', ex: '吾誰欺; 馬之千里者; 戰於長勺; 甚矣，汝之不惠.', counter: 'Trật tự thường: C – phụ – Đgt – Tân; định ngữ trước danh từ.', rel: ['dao-tan', 'thanhphan'] },
    { id: 'dao-tan', han: '賓語前置', term: 'Ba điều kiện đảo tân ngữ', def: '(a) Câu nghi vấn, tân ngữ là đại từ nghi vấn (吾誰欺, 沛公安在, 何以); (b) câu phủ định, tân ngữ là đại từ (莫己知, 不吾知); (c) tân ngữ đánh dấu bằng 之/是 (何陋之有, 唯命是聽).', ex: '不患人之不己知 (己 đảo) / 患不知人 (人 không đảo).', counter: 'Tân ngữ là danh từ thường: không đảo (欺天乎).', rel: ['daotrang', 'nghivan'] }
  ],
  drills: [
    { t: 'mcq', ch: '吾誰欺', q: '吾誰欺 viết lại theo trật tự thường:', o: ['誰吾欺', '吾欺誰', '欺吾誰', 'Không đổi'], a: 1, why: 'Đại từ nghi vấn làm tân ngữ đảo lên.' },
    { t: 'mcq', ch: '莫己知', q: '莫己知也 thuộc loại đảo nào?', o: ['Định ngữ hậu trí', 'Tân ngữ đảo trong câu phủ định (tân ngữ là đại từ)', 'Vị ngữ đảo', 'Không đảo'], a: 1, why: '= 莫知己.' },
    { t: 'mcq', ch: '何陋之有', q: '何陋之有 — 之 có vai trò:', o: ['Của', 'Đánh dấu tân ngữ đảo', 'Đại từ', 'Đi'], a: 1, why: '= 有何陋.' },
    { t: 'mcq', ch: '馬之千里者', q: '馬之千里者 là:', o: ['Tân ngữ đảo', 'Định ngữ hậu trí', 'Vị ngữ đảo', 'Cụm giới tân sau Đgt'], a: 1, why: '= 千里之馬.' },
    { t: 'mcq', ch: '甚矣', q: '甚矣，汝之不惠 là:', o: ['Tân ngữ đảo', 'Vị ngữ đảo trước chủ ngữ (cảm thán)', 'Định ngữ hậu trí', 'Không đảo'], a: 1, why: '= 汝之不惠甚矣.' },
    { t: 'mcq', ch: '唯命是聽', q: '唯命是聽 viết lại theo trật tự thường:', o: ['唯聽命', '命唯聽是', '聽唯命', '是聽唯命'], a: 0, why: '是 đánh dấu tân ngữ 命 đảo.' },
    { t: 'mcq', ch: '欺天乎', q: 'Vì sao 欺天乎 không đảo thành 天欺乎?', o: ['Viết sai', 'Tân ngữ 天 là danh từ, không phải đại từ nghi vấn', 'Vì có 乎', 'Vì là câu phủ định'], a: 1, why: 'Chỉ đại từ nghi vấn mới đảo.' },
    { t: 'tr', src: '甚矣，汝之不惠！', rd: 'Thậm hĩ, nhữ chi bất huệ!', a: 'Quá lắm, cái sự không khôn của ông!', why: 'Vị ngữ 甚 đảo lên để cảm thán.' },
    { t: 'tr', src: '不患人之不己知，患不知人也。', rd: 'Bất hoạn nhân chi bất kỉ tri, hoạn bất tri nhân dã.', a: 'Không lo người khác không biết mình, lo mình không biết người.', why: '己 đảo (đại từ, câu phủ định).' }
  ],
  socra: ['Đưa mình một câu đảo, mình gọi tên loại, viết lại và dịch.', 'Vì sao tân ngữ danh từ không đảo trong câu phủ định?'],
  feynman: 'Giảng lại bốn loại đảo trang và ba điều kiện đảo tân ngữ — mỗi loại một ví dụ, viết lại trật tự thường.',
  essay: 'Sưu tầm 6 câu văn ngôn có đảo trang (mỗi loại ít nhất một), với mỗi câu: gọi tên loại, viết lại, dịch.',
  exam: {
    points: ['Trật tự thường: C – phụ (PT phủ định … PT khả năng / giới tân) – Đgt – Tân; định ngữ trước danh từ', 'Tân ngữ đảo: (a) đại từ nghi vấn trong câu hỏi (吾誰欺, 沛公安在, 何以); (b) đại từ trong câu phủ định (莫己知, 不吾知); (c) đánh dấu 之/是 (何陋之有, 唯命是聽)', 'Định ngữ hậu trí: DT + 之 + ĐN + 者 (馬之千里者)', 'Cụm giới tân sau Đgt: 戰於長勺, 青於藍', 'Vị ngữ đảo: 甚矣，汝之不惠; 賢哉，回也', 'Trả lời đề: gọi tên loại + viết lại + dịch'],
    qs: ['Trình bày các hiện tượng đảo trang trong Hán văn cổ, cho ví dụ.', 'Chỉ ra hiện tượng đảo trang, viết lại và dịch: 吾誰欺 / 何陋之有 / 馬之千里者 / 甚矣，汝之不惠.']
  },
  readings: ['Giáo trình của lớp: Cú pháp — Trật tự từ', '王力《古代漢語》— 賓語前置, 定語後置', 'Liệt Tử · Ngu công di sơn (đọc trọn)']
};

const HV_CAUPHUC = {
  id: 'hv-cauphuc', kind: 'lang', short: 'Câu đơn – phức', title: 'Câu phân chia theo cấu tạo: câu đơn và câu phức hợp', sub: 'Khái niệm câu; câu đơn (một kết cấu chủ vị); câu phức hợp (từ hai cụm chủ vị trở lên); quan hệ giữa các vế và từ nối', who: 'Phần V · Ngữ pháp câu (cú pháp) — Bài 7 của tập bài giảng',
  goals: ['Nêu khái niệm câu và ba tiêu chí phân loại câu theo tập bài giảng HN1', 'Phân biệt câu đơn và câu phức hợp bằng cách đếm kết cấu chủ vị', 'Không nhầm câu đơn có vị ngữ dài (liên động) với câu phức hợp', 'Gọi tên quan hệ giữa các vế câu và từ nối tương ứng'],
  q: '耕田者釋其耒而守株，冀復得兔 và 舟已行矣，而劍不行 — cả hai đều có 而 ở giữa. Vì sao cô xếp câu thứ nhất là câu đơn, câu thứ hai là câu phức hợp?',
  context: '<p>Bài 7 của tập bài giảng mở đầu bằng khái niệm câu và một bảng ba cách phân loại: <b>theo cấu tạo</b> (câu đơn, câu ghép/phức hợp), <b>theo tính chất của vị ngữ</b> (phán đoán, tồn tại, miêu tả, tự thuật), <b>theo mục đích nói</b> (trần thuật, nghi vấn, cầu khiến, cảm thán); sau đó là các dạng câu đặc biệt và kết cấu cố định. Khoá đi đúng thứ tự đó, bắt đầu từ cấu tạo.</p>',
  lecture: [
    { h: '📋 Theo tập bài giảng HN1 (Bài 7: Câu)', html: `<p><b>Câu</b> (dẫn Đinh Trọng Thanh): đơn vị của lời nói, cho một thông báo trọn vẹn — trần thuật hoàn chỉnh một ý; thông thường gồm <b>chủ ngữ</b> (đối tượng trần thuật, thường đứng trước) và <b>vị ngữ</b> (nội dung trần thuật, thường đứng sau).</p>
<table class="ac-tbl"><tr><th>Theo cấu tạo</th><th>Theo tính chất vị ngữ</th><th>Theo mục đích nói</th></tr>
<tr><td>Câu đơn<br>Câu ghép (phức hợp)</td><td>Câu phán đoán<br>Câu tồn tại<br>Câu miêu tả<br>Câu tự thuật</td><td>Câu trần thuật<br>Câu nghi vấn<br>Câu cầu khiến<br>Câu cảm thán</td></tr></table>
<p><b>Câu đơn</b>: câu có <b>một</b> kết cấu chủ vị. Ví dụ của bài giảng: <b>耕田者</b> ‖ 釋其耒而守株，冀復得兔 — chủ ngữ 耕田者, toàn bộ phần còn lại là vị ngữ.</p>
<p><b>Câu phức hợp</b>: gồm <b>từ hai cụm chủ vị trở lên</b>. Ví dụ: <b>舟</b> ‖ 已行矣，而 <b>劍</b> ‖ 不行 (hai vế nối bằng 而); <b>清風</b> ‖ 徐來，<b>水波</b> ‖ 不興 (Tiền Xích Bích phú — gió mát nhẹ đến, sóng nước chẳng gợn).</p>` },
    { h: 'Mẹo phân biệt: đếm chủ ngữ, không đếm động từ', html: `<p>Bẫy hay gặp: câu có nhiều động từ, có cả 而, nhưng <b>chỉ một chủ ngữ</b> → vẫn là <b>câu đơn</b> (vị ngữ là chuỗi cụm động từ — câu liên động, xem bài sau).</p>
<table class="ac-tbl"><tr><th>Câu</th><th>Số chủ ngữ</th><th>Loại</th></tr>
<tr><td>耕田者釋其耒而守株，冀復得兔</td><td>1 (耕田者)</td><td>câu đơn</td></tr>
<tr><td>兔走觸株，折頸而死</td><td>1 (兔)</td><td>câu đơn</td></tr>
<tr><td>舟已行矣，而劍不行</td><td>2 (舟, 劍)</td><td>câu phức hợp</td></tr>
<tr><td>水精後至…；山精捍之。水精襲之。</td><td>mỗi câu 1</td><td>các câu đơn đứng liền</td></tr>
<tr><td>獄中無酒亦無花</td><td>1 (vị ngữ 無酒 / 無花 song song)</td><td>câu đơn (vị ngữ liên hợp)</td></tr></table>
<p><b>Quy trình</b>: (1) tìm từng động từ / hình dung từ làm vị ngữ; (2) hỏi “ai / cái gì” cho mỗi vị ngữ; (3) nếu tất cả cùng một chủ thể → câu đơn; nếu có ≥ 2 chủ thể khác nhau, mỗi chủ thể có vị ngữ riêng → câu phức hợp.</p>` },
    { h: 'Quan hệ giữa các vế câu phức hợp (mở rộng để ôn thi)', html: `<p>Khi đề hỏi “phân tích câu phức”, nên nêu cả <b>quan hệ giữa các vế</b> và <b>từ nối</b> (xem lại bài Liên từ):</p>
<table class="ac-tbl"><tr><th>Quan hệ</th><th>Từ nối hay gặp</th><th>Ví dụ</th></tr>
<tr><td>Đẳng lập (song song)</td><td>không từ nối; 而, 且, 亦</td><td>清風徐來，水波不興</td></tr>
<tr><td>Chuyển ngoặt (đối lập)</td><td>而, 然, 然而</td><td>舟已行矣，<b>而</b>劍不行</td></tr>
<tr><td>Nối tiếp (thời gian)</td><td>而, 乃, 遂, 則</td><td>山精神化以弩射之。水精退走。</td></tr>
<tr><td>Nhân quả</td><td>故, 是以, 因</td><td>以其自西方來，(故)曰西瓜</td></tr>
<tr><td>Giả thiết – kết quả</td><td>若, 苟, 如 … 則</td><td><b>若</b>以米作餅…，<b>則</b>親心可悅</td></tr>
<tr><td>Nhượng bộ</td><td>雖</td><td><b>雖</b>我之死，有子存焉</td></tr></table>
<p>Bài giảng gọi chung là <b>câu ghép / câu phức hợp</b>; một số sách tách thành câu phức <b>đẳng lập</b> (các vế ngang nhau) và <b>chính phụ</b> (giả thiết, nhượng bộ, nhân quả — một vế phụ thuộc vế kia).</p>` }
  ],
  texts: [
    { title: 'Khắc thuyền tìm kiếm', src: 'Văn bản thực hành HN1 số 2 · theo Lã thị Xuân thu, Sát kim', lang: 'zh-TW',
      orig: '楚人有涉江者，其劍自舟中墜於水。遽刻其舟，曰：「是吾劍之所從墜。」舟止，從其所刻者入水求之。舟已行矣，而劍不行。求劍若此，不亦惑乎！',
      reading: 'Sở nhân hữu thiệp giang giả, kì kiếm tự chu trung truỵ ư thuỷ. Cự khắc kì chu, viết: “Thị ngô kiếm chi sở tùng truỵ.” Chu chỉ, tùng kì sở khắc giả nhập thuỷ cầu chi. Chu dĩ hành hĩ, nhi kiếm bất hành. Cầu kiếm nhược thử, bất diệc hoặc hồ!',
      vi: 'Người nước Sở có kẻ qua sông, thanh kiếm của anh ta từ trong thuyền rơi xuống nước. (Anh ta) vội khắc dấu vào mạn thuyền, nói: “Đây là chỗ kiếm của ta rơi xuống.” Thuyền dừng, (anh ta) từ chỗ đã khắc dấu nhảy xuống nước tìm kiếm. Thuyền đã đi rồi, mà kiếm thì không đi. Tìm kiếm như thế, chẳng phải là mê muội lắm sao!',
      notes: [['涉 thiệp', 'lội qua, qua (sông)'], ['自 tự', 'giới từ: từ'], ['墜於水', 'cụm động bổ: rơi xuống nước'], ['遽 cự', 'phó từ: vội vàng'], ['是 thị', 'đại từ chỉ thị: đây (chưa phải hệ từ “là”)'], ['之所從墜', '之 giữa C–V; 所從墜 = chỗ mà từ đó rơi'], ['其所刻者', 'chỗ mà anh ta đã khắc'], ['舟已行矣，而劍不行', 'câu phức hợp, hai vế đối lập nối bằng 而'], ['不亦…乎', 'kết cấu cố định: chẳng phải… sao']],
      guide: ['Câu nào trong đoạn là câu phức hợp? Chỉ ra hai cụm chủ vị.', 'Câu 遽刻其舟 thiếu thành phần nào?', '是 trong 是吾劍之所從墜 là từ loại gì?'],
      comment: '<p><b>舟已行矣，而劍不行</b> là ví dụ câu phức hợp của chính bài giảng: hai chủ ngữ (舟, 劍), hai vị ngữ đối nhau (已行 / 不行), 而 chỉ quan hệ <b>chuyển ngoặt</b>. Các câu còn lại phần lớn là <b>câu đơn lược chủ ngữ</b> (遽刻其舟; 從其所刻者入水求之 — chủ ngữ là người nước Sở). Câu cuối có kết cấu cố định <b>不亦…乎</b> (bài Kết cấu cố định).</p>' },
    { title: 'Lê Thái Tổ', src: 'Văn bản thực hành HN1 số 10', lang: 'zh-TW',
      orig: '黎太祖清化藍山人。有志。時明人以官職誘之。不屈。嘗曰：「大夫生當濟大難，立大功。何乃庇人宇下。」遂起兵於藍山。師至秋毫無犯。東都及各處無不響應。大破明寇。十年而天下大定。命阮廌作平吳大誥。誠我國之大英雄也。',
      reading: 'Lê Thái Tổ Thanh Hoá Lam Sơn nhân. Hữu chí. Thời Minh nhân dĩ quan chức dụ chi. Bất khuất. Thường viết: “Đại phu sinh đương tế đại nạn, lập đại công. Hà nãi tí nhân vũ hạ.” Toại khởi binh ư Lam Sơn. Sư chí thu hào vô phạm. Đông Đô cập các xứ vô bất hưởng ứng. Đại phá Minh khấu. Thập niên nhi thiên hạ đại định. Mệnh Nguyễn Trãi tác Bình Ngô đại cáo. Thành ngã quốc chi đại anh hùng dã.',
      vi: 'Lê Thái Tổ là người Lam Sơn, Thanh Hoá. Có chí lớn. Bấy giờ người Minh đem quan chức ra dụ ông. (Ông) không khuất phục. Từng nói: “Bậc nam nhi sinh ra phải cứu nạn lớn, lập công lớn. Sao lại nương nhờ dưới mái nhà người khác!” Bèn dấy binh ở Lam Sơn. Quân đi đến đâu không xâm phạm mảy may. Đông Đô và các nơi không đâu không hưởng ứng. Đánh tan giặc Minh. Mười năm thì thiên hạ đại định. Sai Nguyễn Trãi làm bài Bình Ngô đại cáo. Thật là bậc anh hùng lớn của nước ta.',
      notes: [['清化藍山人', 'cụm danh từ, định ngữ không 之: người (ở) Lam Sơn, Thanh Hoá — vị ngữ của câu phán đoán'], ['以官職誘之', 'cụm trạng trung: 以官職 (trạng ngữ) + 誘之'], ['大夫 đại phu', 'ở đây: bậc nam nhi (nhiều bản chép 丈夫 trượng phu)'], ['當 đương', 'năng nguyện: phải, nên'], ['何乃 hà nãi', 'sao lại (phản vấn)'], ['庇 tí', 'nương nhờ, che chở'], ['宇下 vũ hạ', 'dưới mái nhà'], ['遂 toại', 'phó từ: bèn'], ['秋毫無犯', 'không phạm đến mảy may (lông thú mùa thu)'], ['無不 vô bất', 'phủ định kép: không đâu không'], ['阮廌 Nguyễn Trãi', 'tên riêng; 廌 đọc Trãi'], ['誠 thành', 'phó từ khẳng định: thật là']],
      guide: ['Đoạn này có câu phức hợp nào không? Câu 十年而天下大定 thuộc loại nào?', 'Chỉ ra các câu đơn lược chủ ngữ và bổ sung chủ ngữ.'],
      comment: '<p>Đoạn văn sử truyện điển hình: <b>hầu hết là câu đơn</b>, chủ ngữ “Lê Thái Tổ” nêu một lần rồi lược ở các câu sau (有志。不屈。遂起兵於藍山…). Câu phức hợp rõ nhất: <b>時明人以官職誘之</b>‖(太祖)<b>不屈</b> xét về ý (hai chủ thể: 明人 / 太祖) — nhưng văn bản ngắt thành hai câu. <b>十年而天下大定</b>: 十年 là trạng ngữ thời gian, 天下 ‖ 大定 là một cụm chủ vị → câu đơn. Câu cuối <b>誠我國之大英雄也</b> là câu phán đoán (bài sau).</p>' }
  ],
  concepts: [
    { id: 'cau-cautao', han: '單句 · 複句', term: 'Câu đơn và câu phức hợp', def: 'Câu đơn: một kết cấu chủ vị (vị ngữ có thể là chuỗi nhiều động từ). Câu phức hợp (câu ghép): từ hai cụm chủ vị trở lên, các vế nối bằng từ nối hoặc đặt cạnh nhau; quan hệ: đẳng lập, chuyển ngoặt, nối tiếp, nhân quả, giả thiết, nhượng bộ.', ex: '耕田者釋其耒而守株 (đơn); 舟已行矣，而劍不行 (phức hợp); 清風徐來，水波不興 (phức hợp).', counter: 'Đếm động từ thay vì đếm chủ ngữ.', rel: ['thanhphan', 'lientu', 'lt-er'] }
  ],
  drills: [
    { t: 'mcq', q: 'Theo tập bài giảng, câu đơn là câu:', o: ['Có một động từ', 'Có một kết cấu chủ vị', 'Không có liên từ', 'Có dưới mười chữ'], a: 1, why: 'Định nghĩa của bài giảng.' },
    { t: 'mcq', ch: '耕田者釋其耒而守株', q: '耕田者釋其耒而守株，冀復得兔 là:', o: ['Câu phức hợp vì có 而', 'Câu đơn: một chủ ngữ 耕田者, vị ngữ là chuỗi cụm động từ', 'Câu phức hợp vì có dấu phẩy', 'Câu tồn tại'], a: 1, why: 'Ví dụ câu đơn của bài giảng.' },
    { t: 'mcq', ch: '舟已行矣', q: '舟已行矣，而劍不行 — 而 chỉ quan hệ:', o: ['Đẳng lập', 'Chuyển ngoặt (đối lập): mà, nhưng', 'Giả thiết', 'Nhân quả'], a: 1, why: 'Thuyền đi — kiếm không đi.' },
    { t: 'mcq', ch: '清風徐來', q: '清風徐來，水波不興 có mấy cụm chủ vị?', o: ['Một', 'Hai', 'Ba', 'Không có'], a: 1, why: '清風 ‖ 徐來; 水波 ‖ 不興.' },
    { t: 'mcq', ch: '獄中無酒亦無花', q: '獄中無酒亦無花 là:', o: ['Câu phức hợp hai vế', 'Câu đơn, vị ngữ gồm hai cụm 無酒 / 無花 song song', 'Câu cầu khiến', 'Câu bị động'], a: 1, why: 'Chỉ một chủ thể nơi chốn 獄中.' },
    { t: 'mcq', ch: '若…則', q: '若以米作餅…，則親心可悅 — quan hệ giữa hai vế:', o: ['Nhượng bộ', 'Giả thiết – kết quả', 'Chuyển ngoặt', 'Đẳng lập'], a: 1, why: '若… 則…: nếu… thì…' },
    { t: 'mcq', ch: '是', q: '是吾劍之所從墜 — 是 là:', o: ['Hệ từ “là”', 'Đại từ chỉ thị “đây”', 'Phó từ', 'Động từ “đúng”'], a: 1, why: 'Văn ngôn Tiên Tần: 是 chủ yếu là đại từ chỉ thị.' },
    { t: 'tr', src: '舟已行矣，而劍不行。', rd: 'Chu dĩ hành hĩ, nhi kiếm bất hành.', a: 'Thuyền đã đi rồi, mà kiếm thì không đi.', why: 'Câu phức hợp, 而 chuyển ngoặt.' },
    { t: 'tr', src: '十年而天下大定。', rd: 'Thập niên nhi thiên hạ đại định.', a: 'Mười năm thì thiên hạ đại định.', why: '十年 trạng ngữ thời gian; 而 nối.' },
    { t: 'tr', src: '求劍若此，不亦惑乎！', rd: 'Cầu kiếm nhược thử, bất diệc hoặc hồ!', a: 'Tìm kiếm như thế, chẳng phải là mê muội lắm sao!', why: '若此: như thế; 不亦…乎.' }
  ],
  socra: ['Đưa mình một câu trong 14 văn bản, mình đếm chủ ngữ và xếp loại câu đơn / phức hợp.', 'Tại sao văn sử truyện (Đinh Tiên Hoàng, Lê Thái Tổ) toàn câu đơn ngắn?'],
  feynman: 'Giảng lại: khái niệm câu, ba cách phân loại câu, câu đơn và câu phức hợp — dùng hai ví dụ của bài giảng (耕田者… / 舟已行矣…).',
  essay: 'Phân loại toàn bộ các câu trong “Khắc chu cầu kiếm” theo cấu tạo; với câu phức hợp, nêu quan hệ giữa các vế.',
  exam: {
    points: ['Câu: thông báo trọn vẹn, thường gồm chủ ngữ + vị ngữ (Đinh Trọng Thanh)', 'Ba tiêu chí: cấu tạo / tính chất vị ngữ / mục đích nói', 'Câu đơn: 1 kết cấu chủ vị — 耕田者釋其耒而守株，冀復得兔', 'Câu phức hợp: ≥ 2 cụm chủ vị — 舟已行矣，而劍不行; 清風徐來，水波不興', 'Mẹo: đếm chủ ngữ, không đếm động từ', 'Quan hệ vế: đẳng lập, chuyển ngoặt (而, 然), nối tiếp, nhân quả (故), giả thiết (若…則), nhượng bộ (雖)'],
    qs: ['Trình bày cách phân loại câu theo cấu tạo trong Hán văn cổ, cho ví dụ.', 'Xác định câu đơn, câu phức hợp trong đoạn “Khắc chu cầu kiếm”.']
  },
  readings: ['Tập bài giảng HN1, Bài 7: Câu trong Hán văn cổ, mục 1', 'Đinh Trọng Thanh, giáo trình Hán văn (phần câu)', 'Tô Thức, Tiền Xích Bích phú (đoạn đầu)']
};

const HV_CAUVINGU = {
  id: 'hv-cauvingu', kind: 'lang', short: 'Câu theo vị ngữ', title: 'Câu phân chia theo tính chất của vị ngữ', sub: 'Câu phán đoán (者…也, 乃/即/為), câu tồn tại (有, 無, 多, 少), câu miêu tả (vị ngữ hình dung từ), câu tự thuật (vị ngữ động từ) với hai dạng đặc biệt: câu liên động và câu kiêm ngữ', who: 'Phần V · Ngữ pháp câu (cú pháp) — Bài 7 của tập bài giảng',
  goals: ['Nhận diện bốn loại câu theo tính chất vị ngữ', 'Thuộc các hình thức biểu thị phán đoán: không hệ từ; …者…也; 乃, 則, 即; 為', 'Phân biệt câu liên động và câu kiêm ngữ', 'Áp dụng vào 14 văn bản thực hành'],
  q: '丁先皇華閭人 — sáu chữ, không có chữ “là” nào. Vậy vì sao vẫn dịch được “Đinh Tiên Hoàng là người Hoa Lư”?',
  context: '<p>Đây là cách phân loại mà tập bài giảng trình bày kỹ nhất, mỗi loại có ví dụ lấy từ chính văn bản thực hành. Tiêu chí là <b>vị ngữ do loại từ nào đảm nhiệm</b>: danh từ → phán đoán; 有/無 → tồn tại; hình dung từ → miêu tả; động từ → tự thuật.</p>',
  lecture: [
    { h: '📋 Theo tập bài giảng HN1 (Bài 7, mục 2)', html: `<table class="ac-tbl"><tr><th>Loại</th><th>Vị ngữ</th><th>Ví dụ của bài giảng</th></tr>
<tr><td><b>Câu phán đoán</b> (câu thể từ / danh từ vị ngữ)</td><td>danh từ, đại từ, cụm danh từ; giữa chủ và vị <b>không dùng hệ từ</b></td><td>丁先皇 ‖ 華閭人 — Đinh Tiên Hoàng (là) người Hoa Lư</td></tr>
<tr><td><b>Câu tồn tại</b></td><td>có 有, 無, 多, 少</td><td>獄中無酒亦無花 (Vọng nguyệt); 其地之西有小石山 (Tây Hồ)</td></tr>
<tr><td><b>Câu miêu tả</b> (câu vị ngữ hình dung từ)</td><td>hình dung từ / cụm hình dung từ: chủ ngữ <b>như thế nào</b></td><td>其味 ‖ 好清 (Mai An Tiêm); 土地 ‖ 平曠</td></tr>
<tr><td><b>Câu tự thuật</b> (câu vị ngữ động từ)</td><td>động từ / cụm động từ: hoạt động hoặc trạng thái tâm lý</td><td>孔子 ‖ 過泰山側</td></tr></table>
<p><b>Hình thức biểu thị phán đoán</b> (bài giảng quy nạp):</p>
<ul><li>Dùng <b>…者…也</b>, hoặc chỉ <b>也</b> cuối câu: 孔子，魯人<b>也</b>; 枚安暹外國人<b>也</b>; 此西湖之事跡<b>也</b>.</li>
<li>Dùng phó từ <b>乃, 則, 即</b> trước danh từ vị ngữ: <b>即</b>今之京城也 (tức là kinh thành ngày nay vậy).</li>
<li>Dùng <b>為</b>: (丁先皇)<b>為</b>我國帝統之始.</li></ul>
<p><b>Hai dạng đặc biệt của câu tự thuật</b>:</p>
<ul><li><b>Câu liên động</b>: nhiều động từ <b>cùng một chủ ngữ</b>, liên quan nhau về thời gian. 水精 ‖ 後至，悔恨不及，乃作雲雨，率水族追之.</li>
<li><b>Câu kiêm ngữ</b>: các động từ thuộc <b>chủ thể khác nhau</b>; thường có 使, 令, 命, 遣. 夫子式而聽之，<b>使</b> 子路 問之 — Phu tử là chủ thể của 式, 聽, 使; Tử Lộ là chủ thể của 問.</li></ul>` },
    { h: 'Câu phán đoán: chi tiết để làm bài', html: `<p>Văn ngôn Tiên Tần <b>không có hệ từ “là”</b> bắt buộc; quan hệ “A là B” được biểu thị bằng vị trí (A đứng trước, B đứng sau) và ngữ khí từ 也. Các khuôn hay gặp:</p>
<table class="ac-tbl"><tr><th>Khuôn</th><th>Ví dụ</th></tr>
<tr><td>A，B</td><td>丁先皇華閭人; 黎太祖清化藍山人</td></tr>
<tr><td>A，B 也</td><td>孔子，魯人也; 枚安暹外國人也</td></tr>
<tr><td>A 者，B 也</td><td>陳勝者，陽城人也; 師者，所以傳道受業解惑也</td></tr>
<tr><td>A 乃/即/則 B (也)</td><td>即今之京城也; 當立者乃公子扶蘇</td></tr>
<tr><td>A 為 B</td><td>為我國帝統之始</td></tr>
<tr><td>A 是 B (muộn hơn)</td><td>一是山精，一是水精 (Sơn Tinh – Thuỷ Tinh); 都是我前身之物</td></tr>
<tr><td>Phủ định: A 非 B (也)</td><td>子非魚</td></tr></table>
<p><b>Lưu ý 是</b>: trong văn Tiên Tần, 是 chủ yếu là <b>đại từ chỉ thị</b> “đây, này” (是吾劍之所從墜). Trong các truyện Việt Nam đời sau (Lĩnh Nam chích quái), 是 đã làm <b>hệ từ</b> “là”: 一是山精. Khi phân tích cần xem văn cảnh.</p>` },
    { h: 'Liên động hay kiêm ngữ? — phép thử', html: `<p><b>Hỏi “ai làm?” cho từng động từ</b>:</p>
<ul><li>Tất cả cùng một người → <b>liên động</b>: 遂起兵於藍山 / 大破明寇 (Lê Thái Tổ làm cả hai); 生而結成果 (cây dưa mọc rồi kết quả).</li>
<li>Tân ngữ của động từ trước <b>đồng thời là chủ thể</b> của động từ sau → <b>kiêm ngữ</b> (tân ngữ “kiêm” chủ ngữ): <b>命</b> 阮廌 作平吳大誥 (sai Nguyễn Trãi → Nguyễn Trãi làm); <b>遣</b> 水府 引水攻破小石山 (Long Quân sai Thuỷ phủ → Thuỷ phủ dẫn nước).</li></ul>
<p>Lưu ý: bài giảng (Bài 6) xếp 命阮廌作平吳大誥 vào ví dụ <b>cụm liên động</b> ở cấp cụm từ; ở cấp câu, cấu trúc “命/使/遣 + người + động từ” là <b>kiêm ngữ</b> (Bài 7). Khi làm bài, nói rõ: chủ thể của 命 là Lê Thái Tổ, chủ thể của 作 là Nguyễn Trãi.</p>` }
  ],
  texts: [
    { title: 'Đinh Tiên Hoàng', src: 'Văn bản thực hành HN1 số 8', lang: 'zh-TW',
      orig: '丁先皇華閭人。幼有大志。與兒童戲，多命以蘆花前導。別村兒童皆服之。及長起兵，每戰必克。號萬勝王。平十二使君。即帝位。都華閭。分國為十道。建元太平，國號大瞿越，為我國帝統之始。傳二世，凡十三年。',
      reading: 'Đinh Tiên Hoàng Hoa Lư nhân. Ấu hữu đại chí. Dữ nhi đồng hí, đa mệnh dĩ lô hoa tiền đạo. Biệt thôn nhi đồng giai phục chi. Cập trưởng khởi binh, mỗi chiến tất khắc. Hiệu Vạn Thắng vương. Bình thập nhị sứ quân. Tức đế vị. Đô Hoa Lư. Phân quốc vi thập đạo. Kiến nguyên Thái Bình, quốc hiệu Đại Cồ Việt, vi ngã quốc đế thống chi thuỷ. Truyền nhị thế, phàm thập tam niên.',
      vi: 'Đinh Tiên Hoàng là người Hoa Lư. Từ nhỏ đã có chí lớn. Chơi với trẻ con, thường sai (chúng) cầm bông lau đi trước dẫn đường. Trẻ con làng khác đều phục ông. Đến khi lớn lên dấy binh, mỗi trận đánh ắt thắng. Hiệu là Vạn Thắng vương. Dẹp yên mười hai sứ quân. Lên ngôi hoàng đế. Đóng đô ở Hoa Lư. Chia nước làm mười đạo. Đặt niên hiệu Thái Bình, quốc hiệu Đại Cồ Việt, là sự khởi đầu của dòng đế thống nước ta. Truyền được hai đời, cộng mười ba năm.',
      notes: [['華閭人', 'vị ngữ danh từ → câu phán đoán không hệ từ'], ['幼 ấu', 'lúc nhỏ — làm trạng ngữ thời gian'], ['與兒童戲', 'cụm trạng trung (與兒童 trạng ngữ)'], ['多命以蘆花前導', '命 sai (lược tân ngữ: trẻ con); 以蘆花: cầm bông lau; 前導: đi trước dẫn đường'], ['服之', 'phục ông (之 = Đinh Bộ Lĩnh)'], ['及長 cập trưởng', 'đến khi lớn (長 đọc trưởng)'], ['克 khắc', 'thắng'], ['平 bình', 'dẹp yên'], ['即帝位 tức đế vị', 'lên ngôi vua (即 động từ: tới, lên)'], ['都華閭', 'danh từ 都 dùng như động từ: đóng đô ở Hoa Lư (cụm động bổ)'], ['為十道', '為: làm, thành'], ['瞿 Cồ', 'trong quốc hiệu đọc Cồ'], ['為…之始', '為 biểu thị phán đoán: là sự khởi đầu'], ['凡 phàm', 'cộng tất cả']],
      guide: ['Xếp loại từng câu theo tính chất vị ngữ.', 'Tìm hai hình thức biểu thị phán đoán khác nhau trong đoạn.', 'Câu nào có danh từ dùng như động từ?'],
      comment: '<p>Đoạn này gần như đủ các loại câu: <b>phán đoán</b> không hệ từ (丁先皇華閭人) và dùng 為 (為我國帝統之始); <b>tồn tại</b> (幼有大志); <b>tự thuật</b> chiếm đa số (起兵, 平十二使君, 即帝位…), trong đó 及長起兵，每戰必克 là chuỗi liên động. Lưu ý chữ 即 ở đây là <b>động từ</b> “lên (ngôi)”, khác 即 “tức là” trong câu phán đoán 即今之京城也.</p>' },
    { title: 'Sự tích Hồ Tây', src: 'Văn bản thực hành HN1 số 5', lang: 'zh-TW',
      orig: '昇龍之城，昔號龍編之地。上古無人居焉。至李太祖泛舟珥河津，有雙龍引路，因名昇龍而都之。即今之京城也。初，其地之西有小石山。山下之穴有九尾狐，能作妖怪。龍君遣水府引水攻破小石山，成大湖。深處之中呼為尸狐澤。此西湖之事跡也。',
      reading: 'Thăng Long chi thành, tích hiệu Long Biên chi địa. Thượng cổ vô nhân cư yên. Chí Lý Thái Tổ phiếm chu Nhị Hà tân, hữu song long dẫn lộ, nhân danh Thăng Long nhi đô chi. Tức kim chi kinh thành dã. Sơ, kì địa chi tây hữu tiểu thạch sơn. Sơn hạ chi huyệt hữu cửu vĩ hồ, năng tác yêu quái. Long Quân khiển Thuỷ phủ dẫn thuỷ công phá tiểu thạch sơn, thành đại hồ. Thâm xứ chi trung hô vi Thi Hồ trạch. Thử Tây Hồ chi sự tích dã.',
      vi: 'Thành Thăng Long xưa gọi là đất Long Biên. Thời thượng cổ không có người ở đó. Đến khi Lý Thái Tổ bơi thuyền ở bến sông Nhị, có đôi rồng dẫn đường, nhân đó đặt tên là Thăng Long và đóng đô ở đấy. Tức là kinh thành ngày nay vậy. Thuở trước, phía tây vùng đất ấy có một núi đá nhỏ. Trong hang dưới núi có con cáo chín đuôi, hay làm yêu quái. Long Quân sai Thuỷ phủ dâng nước đánh phá núi đá nhỏ, thành hồ lớn. Chỗ sâu nhất gọi là đầm Xác Cáo. Đó là sự tích Hồ Tây vậy.',
      notes: [['昇龍之城', 'cụm danh từ có 之: thành Thăng Long'], ['號 hiệu', 'gọi là'], ['居焉', '焉 = 於之: ở đó'], ['泛舟 phiếm chu', 'bơi thuyền'], ['珥河津 Nhị Hà tân', 'bến sông Nhị (sông Hồng)'], ['名昇龍', '名 danh từ dùng như động từ: đặt tên'], ['都之', '都 danh từ dùng như động từ: đóng đô ở đó'], ['即今之京城也', 'câu phán đoán dùng 即…也'], ['其地之西有小石山', 'câu tồn tại (ví dụ của bài giảng)'], ['遣 khiển', 'sai — câu kiêm ngữ: 遣 水府 引水…'], ['呼為 hô vi', 'gọi là'], ['尸狐澤', 'đầm Xác Cáo'], ['此…也', 'câu phán đoán: đó là… vậy']],
      guide: ['Tìm hai câu tồn tại và hai câu phán đoán.', 'Câu 龍君遣水府引水攻破小石山 là liên động hay kiêm ngữ? Vì sao?'],
      comment: '<p>Hai câu tồn tại (<b>上古無人居焉</b>; <b>其地之西有小石山</b> — ví dụ của bài giảng) đều có cấu trúc <b>nơi chốn/thời gian + 有/無 + sự vật</b>. Hai câu phán đoán dùng <b>即…也</b> và <b>此…也</b>. Câu <b>龍君遣水府引水攻破小石山</b> là kiêm ngữ: 水府 vừa là tân ngữ của 遣 vừa là chủ thể của 引水, 攻破.</p>' }
  ],
  concepts: [
    { id: 'cau-vingu', han: '判斷句 · 存在句 · 描寫句 · 敘述句', term: 'Bốn loại câu theo tính chất vị ngữ', def: 'Phán đoán: vị ngữ danh từ, không hệ từ (…者…也; 也; 乃/則/即; 為). Tồn tại: 有, 無, 多, 少. Miêu tả: vị ngữ hình dung từ. Tự thuật: vị ngữ động từ (hoạt động, tâm lý); dạng đặc biệt: liên động, kiêm ngữ.', ex: '丁先皇華閭人; 獄中無酒亦無花; 其味好清; 孔子過泰山側.', counter: 'Đi tìm chữ “là” để nhận câu phán đoán.', rel: ['hetu', 'cau-cautao', 'liendong'] },
    { id: 'liendong', han: '連動句 · 兼語句', term: 'Câu liên động và câu kiêm ngữ', def: 'Liên động: nhiều động từ cùng một chủ ngữ, nối tiếp về thời gian (水精後至，悔恨不及，乃作雲雨…). Kiêm ngữ: tân ngữ của động từ trước đồng thời là chủ thể của động từ sau; hay có 使, 令, 命, 遣 (使子路問之).', ex: '命阮廌作平吳大誥; 龍君遣水府引水.', counter: 'Câu phức hợp (hai chủ ngữ độc lập).', rel: ['cau-vingu', 'sudong'] }
  ],
  drills: [
    { t: 'mcq', ch: '丁先皇華閭人', q: '丁先皇華閭人 thuộc loại câu:', o: ['Tự thuật', 'Phán đoán (danh từ vị ngữ, không hệ từ)', 'Tồn tại', 'Miêu tả'], a: 1, why: 'Ví dụ của bài giảng.' },
    { t: 'mcq', ch: '其地之西有小石山', q: '其地之西有小石山 là câu:', o: ['Tồn tại', 'Phán đoán', 'Miêu tả', 'Kiêm ngữ'], a: 0, why: 'Nơi chốn + 有 + sự vật.' },
    { t: 'mcq', ch: '其味好清', q: '其味好清 là câu:', o: ['Tự thuật', 'Miêu tả (vị ngữ hình dung từ)', 'Tồn tại', 'Phán đoán'], a: 1, why: 'Vị của nó — ngon, thanh.' },
    { t: 'mcq', ch: '使子路問之', q: '夫子式而聽之，使子路問之 — 子路 là:', o: ['Chủ ngữ của cả câu', 'Kiêm ngữ: tân ngữ của 使 và chủ thể của 問', 'Định ngữ', 'Bổ ngữ'], a: 1, why: 'Câu kiêm ngữ.' },
    { t: 'mcq', ch: '水精後至', q: '水精後至，悔恨不及，乃作雲雨，率水族追之 là câu:', o: ['Kiêm ngữ', 'Liên động (một chủ ngữ, nhiều động từ nối tiếp)', 'Phức hợp', 'Phán đoán'], a: 1, why: 'Ví dụ của bài giảng.' },
    { t: 'mcq', ch: '即今之京城也', q: 'Câu 即今之京城也 dùng hình thức phán đoán nào?', o: ['…者…也', '即 … 也', '為', 'Không có dấu hiệu'], a: 1, why: '即 trước danh từ vị ngữ + 也.' },
    { t: 'mcq', ch: '一是山精', q: '一是山精，一是水精 — 是 là:', o: ['Đại từ chỉ thị “đây”', 'Hệ từ “là” (văn đời sau)', 'Phó từ', 'Liên từ'], a: 1, why: 'Truyện Lĩnh Nam chích quái: 是 đã làm hệ từ.' },
    { t: 'mcq', ch: '都華閭', q: '都華閭 — 都 là:', o: ['Phó từ “đều”', 'Danh từ “kinh đô” dùng như động từ: đóng đô', 'Đại từ', 'Giới từ'], a: 1, why: 'Hoạt dụng danh từ → động từ.' },
    { t: 'tr', src: '丁先皇華閭人。幼有大志。', rd: 'Đinh Tiên Hoàng Hoa Lư nhân. Ấu hữu đại chí.', a: 'Đinh Tiên Hoàng là người Hoa Lư. Từ nhỏ đã có chí lớn.', why: 'Câu phán đoán + câu tồn tại.' },
    { t: 'tr', src: '龍君遣水府引水攻破小石山，成大湖。', rd: 'Long Quân khiển Thuỷ phủ dẫn thuỷ công phá tiểu thạch sơn, thành đại hồ.', a: 'Long Quân sai Thuỷ phủ dâng nước đánh phá núi đá nhỏ, thành hồ lớn.', why: 'Câu kiêm ngữ.' }
  ],
  socra: ['Cho mình một câu trong 14 văn bản, mình xếp loại theo vị ngữ và giải thích.', 'Vì sao câu phán đoán văn ngôn không cần hệ từ? 是 trở thành hệ từ từ khi nào?'],
  feynman: 'Giảng lại bốn loại câu theo vị ngữ, các hình thức phán đoán, và phân biệt liên động – kiêm ngữ, mỗi loại một ví dụ từ văn bản thực hành.',
  essay: 'Xếp loại toàn bộ câu trong “Sự tích Hồ Tây” theo tính chất vị ngữ; chỉ ra câu kiêm ngữ và các danh từ dùng như động từ.',
  exam: {
    points: ['Phán đoán: vị ngữ danh từ, không hệ từ — 丁先皇華閭人; hình thức: …者…也 / 也 / 乃, 則, 即 / 為', 'Tồn tại: 有, 無, 多, 少 — 獄中無酒亦無花; 其地之西有小石山', 'Miêu tả: vị ngữ hình dung từ — 其味好清; 土地平曠', 'Tự thuật: vị ngữ động từ — 孔子過泰山側', 'Liên động: một chủ ngữ, nhiều động từ — 水精後至，悔恨不及，乃作雲雨…', 'Kiêm ngữ: 使, 令, 命, 遣 — 使子路問之', '是: Tiên Tần chủ yếu là đại từ; văn đời sau là hệ từ'],
    qs: ['Trình bày các loại câu phân chia theo tính chất vị ngữ, cho ví dụ.', 'Câu phán đoán trong Hán văn cổ có những hình thức biểu thị nào?', 'Phân biệt câu liên động và câu kiêm ngữ.']
  },
  readings: ['Tập bài giảng HN1, Bài 7, mục 2', '王力《古代漢語》— 判斷句, 敘述句', 'Lĩnh Nam chích quái (bản dịch): truyện Hồ Tây, Dưa hấu, Sơn Tinh – Thuỷ Tinh']
};

const HV_CAUMUCDICH = {
  id: 'hv-caumucdich', kind: 'lang', short: 'Câu theo mục đích', title: 'Câu phân chia theo mục đích nói', sub: 'Câu trần thuật, câu cầu khiến (莫, 勿, 毋, 其), câu nghi vấn (hỏi thật và phản vấn: 豈, 何…哉, 不亦…乎), câu cảm thán (哉, 夫, 矣)', who: 'Phần V · Ngữ pháp câu (cú pháp) — Bài 7 của tập bài giảng',
  goals: ['Nhận diện bốn loại câu theo mục đích nói và các dấu hiệu từ vựng', 'Phân biệt câu hỏi thật và câu phản vấn (hỏi tu từ) — dịch đúng sắc thái', 'Nhận ra câu cầu khiến không có chủ ngữ và các phó từ cấm chỉ'],
  q: 'An Tiêm bị đày ra đảo hoang mà nói 吾何憂哉 — “ta lo gì chứ”. Đây có phải câu hỏi không? Nếu không, nó là gì?',
  context: '<p>Cách phân loại thứ ba trong bài giảng dựa vào <b>mục đích người nói</b>. Dấu hiệu chủ yếu nằm ở <b>hư từ</b>: đại từ nghi vấn, ngữ khí từ cuối câu, phó từ cấm chỉ, thán từ — đã học ở các bài Đại từ, Phó từ, Ngữ khí từ.</p>',
  lecture: [
    { h: '📋 Theo tập bài giảng HN1 (Bài 7, mục 3)', html: `<table class="ac-tbl"><tr><th>Loại</th><th>Khái niệm</th><th>Ví dụ của bài giảng</th></tr>
<tr><td><b>Trần thuật</b></td><td>trình bày, thuyết minh, miêu tả về sự vật</td><td>吾鄉多勝景 — Quê ta nhiều cảnh đẹp (Trương Hán Siêu, Dục Thuý sơn Linh Tế tháp kí)</td></tr>
<tr><td><b>Cầu khiến</b></td><td>yêu cầu, mệnh lệnh, khuyên can, ngăn cấm; thường dùng từ biểu thị mệnh lệnh</td><td>莫謂春殘花落盡 — Đừng bảo xuân tàn hoa rụng hết (Mãn Giác thiền sư)</td></tr>
<tr><td><b>Nghi vấn</b></td><td>dùng để hỏi; thường có đại từ nghi vấn hoặc trợ từ nghi vấn</td><td>何為不去也？— Vì sao (bà) không rời đi? (Hà chính mãnh ư hổ)</td></tr>
<tr><td><b>Cảm thán</b></td><td>bày tỏ cảm xúc; thường có thán từ, trợ từ cảm thán</td><td>夫！善用兵者在乎審時勢而已 — Than ôi! Người giỏi dùng binh cốt ở chỗ xét rõ thời thế mà thôi (Nguyễn Trãi, Tái dụ Vương Thông thư)</td></tr></table>` },
    { h: 'Dấu hiệu nhận diện từng loại', html: `<table class="ac-tbl"><tr><th>Loại</th><th>Dấu hiệu</th><th>Ví dụ (văn bản thực hành)</th></tr>
<tr><td>Cầu khiến</td><td>phó từ cấm chỉ <b>莫, 勿, 毋, 無</b> (đừng); <b>其</b> (hãy); thường không có chủ ngữ hoặc chủ ngữ ngôi 2</td><td><b>小子</b>識之 (các trò hãy nhớ lấy); 陛下<b>無</b>煩他慮也 (bệ hạ đừng phiền lo nghĩ khác — Trần Thủ Độ)</td></tr>
<tr><td>Nghi vấn — hỏi thật</td><td>đại từ nghi vấn 誰, 何, 安, 孰; ngữ khí từ 乎, 與 (歟), 耶</td><td>何為不去也; 子之哭也，似重有憂者？</td></tr>
<tr><td>Nghi vấn — <b>phản vấn</b></td><td>hỏi mà không cần trả lời, để khẳng định/phủ định mạnh: 豈, 何…哉, 安…哉, 何乃, 不亦…乎</td><td>我有一女，<b>豈</b>得兩賢 (há được cả hai người hiền?); 吾<b>何</b>憂<b>哉</b>; <b>何乃</b>庇人宇下; <b>不亦</b>惑<b>乎</b></td></tr>
<tr><td>Cảm thán</td><td>thán từ 嗚呼, 夫, 嗟; ngữ khí từ 哉, 矣, 夫 cuối câu; vị ngữ đảo lên trước</td><td>賢哉，回也; 甚矣，汝之不惠</td></tr></table>
<p><b>Dịch phản vấn</b>: dịch theo ý khẳng định/phủ định ngầm, hoặc giữ dạng hỏi nhưng thêm “há, lẽ nào, …chứ, …sao”. 吾何憂哉 = ta chẳng có gì phải lo (dịch: “ta lo gì chứ!”).</p>` }
  ],
  texts: [
    { title: 'Chính sách hà khắc dữ hơn hổ', src: 'Văn bản thực hành HN1 số 3 · theo Lễ ký, Đàn cung hạ', lang: 'zh-TW',
      orig: '孔子過泰山側。有婦人哭於墓者而哀。夫子式而聽之。使子路問之，曰：「子之哭也，似重有憂者？」乃曰：「然，昔者，吾舅死於虎，吾夫又死焉，今吾子又死焉。」夫子問：「何為不去也？」曰：「無苛政。」夫子曰：「小子識之，苛政猛於虎也。」',
      reading: 'Khổng Tử quá Thái Sơn trắc. Hữu phụ nhân khốc ư mộ giả nhi ai. Phu tử thức nhi thính chi. Sử Tử Lộ vấn chi, viết: “Tử chi khốc dã, tự trùng hữu ưu giả?” Nãi viết: “Nhiên. Tích giả, ngô cữu tử ư hổ, ngô phu hựu tử yên, kim ngô tử hựu tử yên.” Phu tử vấn: “Hà vi bất khứ dã?” Viết: “Vô hà chính.” Phu tử viết: “Tiểu tử chí chi, hà chính mãnh ư hổ dã.”',
      vi: 'Khổng Tử đi qua bên núi Thái Sơn. Có người đàn bà khóc bên mộ rất thảm thiết. Phu tử vịn tay vào thanh ngang trước xe mà lắng nghe. (Ngài) sai Tử Lộ hỏi bà, rằng: “Bà khóc như thế, dường như có nhiều nỗi lo buồn chồng chất?” Bà bèn nói: “Phải. Ngày trước bố chồng tôi chết vì hổ, chồng tôi lại chết ở đó, nay con tôi lại chết ở đó.” Phu tử hỏi: “Vì sao không bỏ đi?” (Bà) đáp: “(Ở đây) không có chính sách hà khắc.” Phu tử nói: “Các trò hãy ghi nhớ: chính sách hà khắc còn dữ hơn cả hổ.”',
      notes: [['過 quá', 'đi qua'], ['哭於墓者', 'định ngữ hậu trí với 者: người đàn bà khóc ở mộ'], ['式 thức', '= 軾: thanh gỗ ngang trước xe; ở đây dùng như động từ: vịn tay vào đó (cử chỉ kính cẩn)'], ['使子路問之', 'câu kiêm ngữ'], ['子 tử (子之哭)', 'đại từ ngôi 2 tôn xưng: bà'], ['重 trùng', 'chồng chất, nhiều lần'], ['然 nhiên', 'phải, đúng thế'], ['舅 cữu', 'bố chồng'], ['死於虎', 'câu bị động dùng 於: chết bởi hổ'], ['焉', '= 於之: ở đó (cũng vì hổ)'], ['何為 hà vi', 'vì sao (為 vị: vì; 何 tân ngữ đảo)'], ['小子 tiểu tử', 'các trò (thầy gọi học trò)'], ['識 chí', 'ghi nhớ (nhiều sách đọc thức)'], ['猛於虎', 'so sánh hơn: dữ hơn hổ']],
      guide: ['Xếp loại từng câu theo mục đích nói.', 'Câu 子之哭也，似重有憂者 là câu hỏi thật hay phản vấn?', 'Câu 小子識之 thuộc loại nào? Dấu hiệu là gì?'],
      comment: '<p>Văn bản có đủ bốn loại: <b>trần thuật</b> (孔子過泰山側…), <b>nghi vấn</b> hỏi thật (子之哭也，似重有憂者？; 何為不去也？ — ví dụ của bài giảng), <b>cầu khiến</b> (小子識之 — các trò hãy nhớ), và lời kết mang tính <b>cảm khái</b> 苛政猛於虎也. Văn bản này còn là nguồn ví dụ của <b>tỉnh lược</b> (何為不去也 / 曰 / 無苛政), <b>bị động</b> (吾舅死於虎) và <b>so sánh</b> (猛於虎) — học kỹ.</p>' },
    { title: 'Mai An Tiêm', src: 'Văn bản thực hành HN1 số 6 · theo Lĩnh Nam chích quái, truyện Dưa hấu (lược)', lang: 'zh-TW',
      orig: '雄王時，枚安暹外國人也。王賜一妾，漸成富貴。安暹曰：「都是我前身之物。」王大怒，置于海外無人之地。安暹曰：「天既生我，吾何憂哉。」忽見一鳥飛從西來，吐瓜核落于沙中，生而結成果，其味好清。以其自西方來曰西瓜。',
      reading: 'Hùng Vương thời, Mai An Tiêm ngoại quốc nhân dã. Vương tứ nhất thiếp, tiệm thành phú quý. An Tiêm viết: “Đô thị ngã tiền thân chi vật.” Vương đại nộ, trí vu hải ngoại vô nhân chi địa. An Tiêm viết: “Thiên kí sinh ngã, ngô hà ưu tai.” Hốt kiến nhất điểu phi tòng tây lai, thổ qua hạch lạc vu sa trung, sinh nhi kết thành quả, kì vị hảo thanh. Dĩ kì tự tây phương lai viết tây qua.',
      vi: 'Thời Hùng Vương, Mai An Tiêm là người nước ngoài. Vua ban cho một người vợ, dần dần trở nên giàu sang. An Tiêm nói: “(Những thứ này) đều là vật của tiền thân ta cả.” Vua giận lắm, đày (An Tiêm) ra nơi không người ngoài biển. An Tiêm nói: “Trời đã sinh ra ta, ta lo gì chứ!” Bỗng thấy một con chim từ phía tây bay đến, nhả hạt dưa rơi xuống cát, (hạt) mọc lên rồi kết thành quả, vị của nó ngon ngọt mát. Vì nó từ phương tây đến nên gọi là dưa tây (dưa hấu).',
      notes: [['外國人也', 'câu phán đoán với 也'], ['賜 tứ', 'ban cho (vua cho bề tôi)'], ['妾 thiếp', 'vợ lẽ; ở đây: người vợ'], ['漸 tiệm', 'phó từ: dần dần'], ['都 đô', 'phó từ: đều (khác 都 = kinh đô)'], ['是 thị', 'hệ từ: là'], ['前身 tiền thân', 'kiếp trước'], ['置 trí', 'đặt, đày (lược tân ngữ: An Tiêm)'], ['既 kí', 'phó từ: đã'], ['吾何憂哉', 'câu phản vấn: ta lo gì chứ'], ['忽 hốt', 'bỗng'], ['吐 thổ', 'nhả ra'], ['瓜核 qua hạch', 'hạt dưa'], ['其味好清', 'câu miêu tả (ví dụ của bài giảng)'], ['以其…', '以: vì; 其 đại từ chủ ngữ cụm C–V']],
      guide: ['Câu 天既生我，吾何憂哉 thuộc loại nào? Dịch sao cho đúng sắc thái?', 'Tìm câu lược chủ ngữ và câu lược tân ngữ.'],
      comment: '<p><b>吾何憂哉</b> có hình thức nghi vấn (何 + 哉) nhưng là <b>phản vấn</b>: không hỏi, mà khẳng định “ta chẳng lo gì”. Đó là tinh thần của truyện: con người tự lực trước nghịch cảnh. Đoạn này cũng có <b>是</b> làm hệ từ (都是我前身之物) và <b>都</b> là phó từ “đều” — khác hẳn 都 “đóng đô” trong truyện Đinh Tiên Hoàng.</p>' }
  ],
  concepts: [
    { id: 'cau-mucdich', han: '陳述 · 祈使 · 疑問 · 感歎', term: 'Bốn loại câu theo mục đích nói', def: 'Trần thuật (trình bày, miêu tả); cầu khiến (mệnh lệnh, khuyên can, ngăn cấm: 莫, 勿, 毋, 無, 其); nghi vấn (đại từ nghi vấn, 乎/與/耶) gồm hỏi thật và phản vấn (豈, 何…哉, 不亦…乎); cảm thán (嗚呼, 夫, 哉, 矣).', ex: '吾鄉多勝景; 莫謂春殘花落盡; 何為不去也; 賢哉，回也.', counter: 'Thấy chữ 何 là cho rằng câu hỏi thật.', rel: ['nghivan', 'ngukhi', 'pt-phudinh', 'phanvan'] },
    { id: 'phanvan', han: '反問', term: 'Câu phản vấn (hỏi tu từ)', def: 'Câu có hình thức nghi vấn nhưng không cần trả lời, dùng để khẳng định hoặc phủ định mạnh. Dấu hiệu: 豈, 何…哉, 安…哉, 何乃, 不亦…乎, 寧. Dịch: “há…, lẽ nào…, …chứ, chẳng phải…sao”.', ex: '豈得兩賢; 吾何憂哉; 何乃庇人宇下; 不亦惑乎.', counter: 'Câu hỏi thật: 何為不去也 (cần câu trả lời 無苛政).', rel: ['cau-mucdich', 'nghivan'] }
  ],
  drills: [
    { t: 'mcq', ch: '莫謂', q: '莫謂春殘花落盡 thuộc loại câu:', o: ['Trần thuật', 'Cầu khiến (莫 = đừng)', 'Nghi vấn', 'Cảm thán'], a: 1, why: 'Ví dụ của bài giảng.' },
    { t: 'mcq', ch: '吾何憂哉', q: '吾何憂哉 là:', o: ['Câu hỏi thật', 'Câu phản vấn (khẳng định: ta chẳng lo gì)', 'Câu cầu khiến', 'Câu phán đoán'], a: 1, why: '何…哉 hỏi tu từ.' },
    { t: 'mcq', ch: '何為不去也', q: '何為不去也 là:', o: ['Câu hỏi thật (có câu trả lời 無苛政)', 'Câu phản vấn', 'Câu cảm thán', 'Câu cầu khiến'], a: 0, why: 'Ví dụ câu nghi vấn của bài giảng.' },
    { t: 'mcq', ch: '豈得兩賢', q: '我有一女，豈得兩賢 — dịch đúng sắc thái:', o: ['Ta có một con gái, được hai người hiền chưa?', 'Ta chỉ có một con gái, há lại gả được cho cả hai người hiền?', 'Ta có một con gái và hai người hiền', 'Ta muốn hai người hiền'], a: 1, why: '豈 phản vấn → phủ định.' },
    { t: 'mcq', ch: '小子識之', q: '小子識之 thuộc loại:', o: ['Trần thuật', 'Cầu khiến (các trò hãy nhớ lấy)', 'Nghi vấn', 'Phán đoán'], a: 1, why: 'Lời dặn bảo, chủ ngữ ngôi 2.' },
    { t: 'mcq', ch: '無煩', q: '陛下無煩他慮也 — 無 là:', o: ['Động từ “không có”', 'Phó từ cấm chỉ: đừng', 'Đại từ', 'Ngữ khí từ'], a: 1, why: 'Câu cầu khiến (khuyên).' },
    { t: 'mcq', ch: '夫', q: '夫！善用兵者在乎審時勢而已 — 夫 đầu câu ở ví dụ này được bài giảng xem là:', o: ['Danh từ “chồng”', 'Thán từ (than ôi) — câu cảm thán', 'Đại từ', 'Liên từ'], a: 1, why: 'Ví dụ câu cảm thán của bài giảng.' },
    { t: 'tr', src: '天既生我，吾何憂哉。', rd: 'Thiên kí sinh ngã, ngô hà ưu tai.', a: 'Trời đã sinh ra ta, ta lo gì chứ!', why: 'Câu phản vấn.' },
    { t: 'tr', src: '小子識之，苛政猛於虎也。', rd: 'Tiểu tử chí chi, hà chính mãnh ư hổ dã.', a: 'Các trò hãy ghi nhớ: chính sách hà khắc còn dữ hơn cả hổ.', why: 'Cầu khiến + so sánh hơn.' }
  ],
  socra: ['Đưa mình một câu, mình xếp loại theo mục đích nói và chỉ ra dấu hiệu.', 'Làm sao biết một câu có 何 là hỏi thật hay phản vấn?'],
  feynman: 'Giảng lại bốn loại câu theo mục đích nói, đặc biệt là phân biệt hỏi thật – phản vấn, dùng ví dụ trong Hà chính mãnh ư hổ và Mai An Tiêm.',
  essay: 'Phân loại toàn bộ câu trong “Hà chính mãnh ư hổ” theo mục đích nói và theo tính chất vị ngữ; nhận xét giá trị của lối đối thoại trong văn bản.',
  exam: {
    points: ['Trần thuật: 吾鄉多勝景', 'Cầu khiến: 莫謂春殘花落盡; phó từ 莫, 勿, 毋, 無; 其 (hãy)', 'Nghi vấn: 何為不去也; đại từ nghi vấn, 乎/與/耶', 'Phản vấn: 豈得兩賢; 吾何憂哉; 何乃庇人宇下; 不亦惑乎 — dịch “há, lẽ nào, …chứ, chẳng phải…sao”', 'Cảm thán: 夫！善用兵者…; 賢哉，回也'],
    qs: ['Trình bày các loại câu theo mục đích nói, cho ví dụ.', 'Thế nào là câu phản vấn? Tìm ví dụ trong các văn bản thực hành.']
  },
  readings: ['Tập bài giảng HN1, Bài 7, mục 3', 'Lễ ký, Đàn cung hạ (đoạn Hà chính mãnh ư hổ)', 'Mãn Giác thiền sư, Cáo tật thị chúng']
};

const HV_TINHLUOC = {
  id: 'hv-tinhluoc', kind: 'lang', short: 'Tỉnh lược', title: 'Câu tỉnh lược', sub: 'Lược chủ ngữ (phổ biến nhất), lược tân ngữ, lược vị ngữ, lược giới từ; cách bổ sung khi dịch', who: 'Phần V · Ngữ pháp câu (cú pháp) — Bài 7 của tập bài giảng',
  goals: ['Định nghĩa câu tỉnh lược theo bài giảng', 'Nhận diện và bổ sung chủ ngữ, tân ngữ, vị ngữ, giới từ bị lược', 'Dịch mạch lạc bằng cách đặt phần bổ sung trong ngoặc ( )'],
  q: '何為不去也？曰：無苛政 — ba câu liền nhau, không câu nào có chủ ngữ. Ai hỏi, ai trả lời, và “không có chính sách hà khắc” ở đâu?',
  context: '<p>Văn ngôn rất kiệm lời: cái gì đã rõ từ câu trước thì thường không nhắc lại. Đây là lý do số một khiến bản dịch của người học bị “cụt” hoặc hiểu sai chủ thể. Tập bài giảng xếp tỉnh lược vào mục <b>“Lưu ý một số dạng câu đặc biệt”</b>, cùng với đảo trang, bị động, so sánh.</p>',
  lecture: [
    { h: '📋 Theo tập bài giảng HN1 (Bài 7, mục 4.1)', html: `<p><b>Câu tỉnh lược</b>: câu loại bỏ bớt thành phần vốn phải có trong câu — <b>tỉnh lược chủ ngữ, tỉnh lược vị ngữ, tỉnh lược tân ngữ</b>. Câu tỉnh lược xuất hiện chủ yếu do nội dung bị lược <b>đã nói ở trước</b>. Cần chú ý <b>bổ sung các thành phần tỉnh lược khi dịch</b> để bản dịch mạch lạc, rõ ràng.</p>
<p><b>Ví dụ của bài giảng</b> (Hà chính mãnh ư hổ):</p>
<p>夫子問：「何為 <b>(CN1)</b> 不去也？」<b>(CN2)</b> 曰：「<b>(CN3)</b> 無苛政。」</p>
<p>→ Khổng Tử hỏi: “Vì sao <b>(bà)</b> không bỏ đi nơi khác?” <b>(Người phụ nữ)</b> trả lời: “<b>(Ở đây)</b> không có chính sách hà khắc.”</p>
<ul><li>CN1 = người phụ nữ; CN2 = người phụ nữ; CN3 = nơi người phụ nữ sống.</li></ul>` },
    { h: 'Bốn kiểu tỉnh lược — ví dụ từ văn bản thực hành', html: `<table class="ac-tbl"><tr><th>Kiểu</th><th>Ví dụ</th><th>Bổ sung</th></tr>
<tr><td><b>Lược chủ ngữ</b> (hay gặp nhất)</td><td>因釋其耒而守株 (Thủ chu); 遽刻其舟 (Khắc chu); 有志。不屈。(Lê Thái Tổ)</td><td>(người cày); (người nước Sở); (Lê Thái Tổ)</td></tr>
<tr><td>— chủ ngữ của lời thoại 曰</td><td>王問之，曰一是山精… (Sơn Tinh)</td><td>(hai người) nói</td></tr>
<tr><td><b>Lược tân ngữ</b></td><td>王大怒，置于海外 (Mai An Tiêm); 多命以蘆花前導 (Đinh Tiên Hoàng); 山精迎回傘圓山</td><td>置(之 — An Tiêm); 命(兒童); 迎(媚娘)</td></tr>
<tr><td><b>Lược vị ngữ</b> (thường trong câu song song)</td><td>一鼓作氣，再而衰，三而竭 (Tả truyện)</td><td>再(鼓)而衰, 三(鼓)而竭</td></tr>
<tr><td><b>Lược giới từ</b> (mở rộng)</td><td>將軍戰河北，臣戰河南 (Sử ký)</td><td>戰(於)河北 — đánh ở phía bắc sông</td></tr></table>
<p><b>Nhận xét</b>: ở các truyện Việt Nam viết bằng Hán văn (Lĩnh Nam chích quái, sử truyện), chủ ngữ thường nêu <b>một lần ở đầu đoạn</b> rồi lược suốt các câu sau; khi chủ ngữ đổi, văn bản mới nêu tên mới (水精後至… 山精捍之。水精襲之。).</p>` },
    { h: 'Quy trình bổ sung khi dịch', html: `<ol><li>Câu thiếu chủ ngữ? → hỏi “<b>ai</b> làm hành động này?” → tìm <b>nhân vật gần nhất đã được nhắc</b> và hợp nghĩa.</li>
<li>Động từ ngoại động mà không có tân ngữ? → hỏi “làm <b>cái gì / ai</b>?” → lấy từ câu trước.</li>
<li>Câu song song mà một vế chỉ còn trạng ngữ (再而衰)? → chép lại động từ của vế đầu.</li>
<li>Danh từ nơi chốn đứng ngay sau động từ (戰河北)? → thêm “ở”.</li>
<li>Khi dịch, đặt phần bổ sung trong <b>ngoặc đơn ( )</b> — đề thi thường chấm điểm chỗ này.</li></ol>` }
  ],
  texts: [
    { title: 'Sơn Tinh – Thuỷ Tinh', src: 'Văn bản thực hành HN1 số 7 · theo Lĩnh Nam chích quái (lược)', lang: 'zh-TW',
      orig: '初雄王有女曰媚娘。時有二人自外來，拜求婚。王問之，曰一是山精，一是水精。王曰：「我有一女，豈得兩賢。」約來日，具禮先來者與之。明日，山精將珍寶先來拜獻。王如約嫁之。山精迎回傘圓山。水精後至，悔恨不及，乃作雲雨，率水族追之。山精捍之。水精襲之。山精神化以弩射之。水精退走。每年常漲水相攻云。',
      reading: 'Sơ Hùng Vương hữu nữ viết Mị Nương. Thời hữu nhị nhân tự ngoại lai, bái cầu hôn. Vương vấn chi, viết nhất thị Sơn Tinh, nhất thị Thuỷ Tinh. Vương viết: “Ngã hữu nhất nữ, khởi đắc lưỡng hiền.” Ước lai nhật, cụ lễ tiên lai giả dữ chi. Minh nhật, Sơn Tinh tương trân bảo tiên lai bái hiến. Vương như ước giá chi. Sơn Tinh nghênh hồi Tản Viên sơn. Thuỷ Tinh hậu chí, hối hận bất cập, nãi tác vân vũ, suất thuỷ tộc truy chi. Sơn Tinh hãn chi. Thuỷ Tinh tập chi. Sơn Tinh thần hoá dĩ nỗ xạ chi. Thuỷ Tinh thoái tẩu. Mỗi niên thường trướng thuỷ tương công vân.',
      vi: 'Thuở xưa, Hùng Vương có người con gái tên là Mị Nương. Bấy giờ có hai người từ nơi khác đến, lạy xin cầu hôn. Vua hỏi họ, (họ) nói một người là Sơn Tinh, một người là Thuỷ Tinh. Vua nói: “Ta (chỉ) có một con gái, há gả được cho cả hai người hiền?” (Vua) hẹn ngày mai, ai đủ lễ đến trước thì gả cho người ấy. Hôm sau, Sơn Tinh đem châu báu đến trước lạy dâng. Vua theo đúng hẹn gả (Mị Nương) cho chàng. Sơn Tinh đón (Mị Nương) về núi Tản Viên. Thuỷ Tinh đến sau, hối hận không kịp, bèn làm mây mưa, dẫn loài thuỷ tộc đuổi theo (Sơn Tinh). Sơn Tinh chống lại. Thuỷ Tinh đánh úp. Sơn Tinh dùng phép thần biến hoá, lấy nỏ bắn. Thuỷ Tinh lui chạy. Hằng năm (Thuỷ Tinh) thường dâng nước đánh nhau, (người ta) nói như thế.',
      notes: [['初 sơ', 'thuở đầu, thuở xưa'], ['曰 viết (有女曰媚娘)', 'gọi là, tên là'], ['拜 bái', 'lạy'], ['曰一是山精', 'lược chủ ngữ: (hai người) nói'], ['豈得兩賢', 'phản vấn'], ['約來日', 'lược chủ ngữ: (vua) hẹn'], ['具禮先來者', 'cụm 者: người đủ lễ đến trước'], ['與之', '與: cho, gả cho; lược tân ngữ trực tiếp (Mị Nương)'], ['將 tương', 'cầm, đem (động từ)'], ['嫁之', 'gả cho chàng (之 = Sơn Tinh)'], ['迎回', 'lược tân ngữ: đón (Mị Nương) về'], ['捍 hãn', 'chống giữ'], ['襲 tập', 'đánh úp'], ['神化 thần hoá', 'dùng phép thần biến hoá'], ['以弩 dĩ nỗ', 'trạng ngữ: bằng nỏ'], ['云 vân', 'cuối câu: (người ta) nói vậy — lược chủ ngữ phiếm chỉ']],
      guide: ['Tìm tất cả chỗ lược chủ ngữ và bổ sung.', 'Tìm các chỗ lược tân ngữ (迎回, 與之…).', 'Vì sao từ 水精後至 trở đi, tên nhân vật lại được nhắc liên tục?'],
      comment: '<p>Đoạn này là bài tập tỉnh lược lý tưởng: lược chủ ngữ ở <b>曰一是山精</b> (hai người nói), <b>約來日</b> (vua hẹn), <b>每年常漲水相攻云</b> (Thuỷ Tinh dâng nước; người ta nói); lược tân ngữ ở <b>迎回傘圓山</b> (đón Mị Nương). Đoạn giao chiến (山精捍之。水精襲之。…) thì <b>nhắc tên liên tục</b> vì chủ thể đổi qua lại từng câu — không nhắc sẽ không biết ai đánh ai.</p>' },
    { title: 'Trần Thủ Độ', src: 'Văn bản thực hành HN1 số 9', lang: 'zh-TW',
      orig: '陳守度才略過人。時元虜勢甚盛。陳太宗問攻守之計。陳守度對曰：「臣首未至地，陛下無煩他慮也。」太宗之得天下者皆其謀力也。甲子年春正月，陳守度卒，年七十一。',
      reading: 'Trần Thủ Độ tài lược quá nhân. Thời Nguyên lỗ thế thậm thịnh. Trần Thái Tông vấn công thủ chi kế. Trần Thủ Độ đối viết: “Thần thủ vị chí địa, bệ hạ vô phiền tha lự dã.” Thái Tông chi đắc thiên hạ giả giai kì mưu lực dã. Giáp Tý niên xuân chính nguyệt, Trần Thủ Độ tốt, niên thất thập nhất.',
      vi: 'Trần Thủ Độ tài năng mưu lược hơn người. Bấy giờ thế giặc Nguyên rất mạnh. Trần Thái Tông hỏi kế đánh hay giữ. Trần Thủ Độ đáp: “Đầu thần chưa rơi xuống đất, xin bệ hạ đừng lo nghĩ gì khác.” Thái Tông có được thiên hạ đều nhờ mưu sức của ông. Tháng giêng mùa xuân năm Giáp Tý, Trần Thủ Độ mất, (thọ) bảy mươi mốt tuổi.',
      notes: [['才略過人', 'câu tự thuật: tài lược vượt hơn người'], ['元虜 Nguyên lỗ', 'giặc Nguyên (虜: tiếng gọi khinh)'], ['甚盛', 'phó từ mức độ + hình dung từ → câu miêu tả'], ['攻守之計', 'cụm danh từ có 之: kế đánh và giữ'], ['對曰 đối viết', 'đáp (bề tôi trả lời vua)'], ['首 thủ', 'đầu'], ['未 vị', 'chưa'], ['無 vô', 'đừng (cầu khiến)'], ['煩 phiền', 'phiền, bận lòng'], ['太宗之得天下者', 'cụm C–V có 之 + 者 làm phần đề: việc Thái Tông có được thiên hạ'], ['皆其謀力也', 'câu phán đoán: đều là (nhờ) mưu sức của ông'], ['卒 tốt', 'chết, mất'], ['年七十一', 'lược động từ: (hưởng) năm bảy mươi mốt']],
      guide: ['Câu nào có phần bị lược? Bổ sung.', 'Phân tích câu 太宗之得天下者皆其謀力也.'],
      comment: '<p>Câu <b>年七十一</b> là kiểu tỉnh lược rất hay gặp trong sử truyện: lược động từ (享/壽) — dịch “thọ bảy mươi mốt tuổi”. Câu <b>太宗之得天下者皆其謀力也</b> là câu phán đoán: phần đề là cụm C–V có 之 + 者 (việc Thái Tông được thiên hạ), phần thuyết là 皆其謀力 + 也. Lời đáp <b>臣首未至地，陛下無煩他慮也</b> là câu phức hợp (hai chủ ngữ 臣首 / 陛下), vế sau là cầu khiến.</p>' }
  ],
  concepts: [
    { id: 'tinhluoc', han: '省略', term: 'Câu tỉnh lược', def: 'Câu bỏ bớt thành phần vốn phải có (chủ ngữ, vị ngữ, tân ngữ; mở rộng: giới từ) vì đã nói ở trước hoặc rõ từ ngữ cảnh. Khi dịch phải bổ sung, đặt trong ngoặc ( ).', ex: '何為(CN)不去也？(CN)曰：(CN)無苛政; 置(之)于海外; 再(鼓)而衰.', counter: 'Dịch thiếu chủ thể khiến câu tối nghĩa hoặc sai người.', rel: ['thanhphan', 'cau-cautao', 'phantich'] }
  ],
  drills: [
    { t: 'mcq', ch: '因釋其耒', q: '因釋其耒而守株 — chủ ngữ bị lược là:', o: ['Con thỏ', 'Người cày ruộng (người nước Tống)', 'Gốc cây', 'Người nước Tống nói chung'], a: 1, why: 'Đã nói ở câu đầu 宋人有耕田者.' },
    { t: 'mcq', ch: '無苛政', q: 'Trong 曰：「無苛政」, chủ thể của 無 (CN3 theo bài giảng) là:', o: ['Khổng Tử', 'Người phụ nữ', 'Nơi người phụ nữ sống', 'Con hổ'], a: 2, why: '(Ở đây) không có chính sách hà khắc.' },
    { t: 'mcq', ch: '置于海外', q: '王大怒，置于海外無人之地 — lược thành phần nào?', o: ['Chủ ngữ', 'Tân ngữ (An Tiêm)', 'Vị ngữ', 'Không lược'], a: 1, why: '置(之).' },
    { t: 'mcq', ch: '再而衰', q: '一鼓作氣，再而衰 — 再 lược:', o: ['Chủ ngữ', 'Vị ngữ (động từ 鼓)', 'Tân ngữ', 'Giới từ'], a: 1, why: '再(鼓)而衰.' },
    { t: 'mcq', ch: '戰河北', q: '將軍戰河北 — lược:', o: ['Chủ ngữ', 'Giới từ 於 (đánh ở phía bắc sông)', 'Tân ngữ', 'Vị ngữ'], a: 1, why: '戰(於)河北.' },
    { t: 'mcq', ch: '迎回', q: '山精迎回傘圓山 — bổ sung đúng:', o: ['Sơn Tinh đón (vua) về', 'Sơn Tinh đón (Mị Nương) về núi Tản Viên', '(Thuỷ Tinh) đón về', 'Không cần bổ sung'], a: 1, why: 'Lược tân ngữ.' },
    { t: 'mcq', ch: '年七十一', q: '陳守度卒，年七十一 — 年七十一 dịch:', o: ['Năm 71', '(Thọ) bảy mươi mốt tuổi', 'Bảy mươi mốt năm sau', 'Năm thứ 71'], a: 1, why: 'Lược động từ chỉ tuổi thọ.' },
    { t: 'tr', src: '夫子問：「何為不去也？」曰：「無苛政。」', rd: 'Phu tử vấn: “Hà vi bất khứ dã?” Viết: “Vô hà chính.”', a: 'Phu tử hỏi: “Vì sao (bà) không bỏ đi?” (Người phụ nữ) đáp: “(Ở đây) không có chính sách hà khắc.”', why: 'Ba chỗ lược chủ ngữ — ví dụ của bài giảng.' },
    { t: 'tr', src: '約來日，具禮先來者與之。', rd: 'Ước lai nhật, cụ lễ tiên lai giả dữ chi.', a: '(Vua) hẹn ngày mai, ai đủ lễ đến trước thì gả (con gái) cho người ấy.', why: 'Lược chủ ngữ và tân ngữ trực tiếp.' }
  ],
  socra: ['Cho mình một đoạn trong 14 văn bản, mình đánh dấu mọi chỗ tỉnh lược.', 'Vì sao văn ngôn chấp nhận lược nhiều đến vậy mà người xưa vẫn hiểu?'],
  feynman: 'Giảng lại: câu tỉnh lược là gì, bốn kiểu lược, quy trình bổ sung khi dịch — dùng ví dụ 何為不去也 của bài giảng.',
  essay: 'Dịch “Sơn Tinh – Thuỷ Tinh”, bổ sung mọi thành phần tỉnh lược trong ngoặc đơn, và lập bảng thống kê các kiểu lược.',
  exam: {
    points: ['Định nghĩa: bỏ bớt thành phần vốn phải có (chủ ngữ, vị ngữ, tân ngữ) vì đã nói ở trước; khi dịch phải bổ sung', 'Ví dụ bài giảng: 夫子問：「何為(CN1)不去也？」(CN2)曰：「(CN3)無苛政」', 'Lược chủ ngữ: 因釋其耒而守株; 遽刻其舟; 不屈', 'Lược tân ngữ: 置(之)于海外; 迎(媚娘)回', 'Lược vị ngữ: 再(鼓)而衰; lược giới từ: 戰(於)河北', 'Bổ sung trong ngoặc ( ) khi dịch'],
    qs: ['Thế nào là câu tỉnh lược? Cho ví dụ và cách bổ sung khi dịch.', 'Dịch và bổ sung thành phần tỉnh lược: đoạn Sơn Tinh – Thuỷ Tinh / Hà chính mãnh ư hổ.']
  },
  readings: ['Tập bài giảng HN1, Bài 7, mục 4.1', 'Lĩnh Nam chích quái — truyện Tản Viên (bản dịch)', '王力《古代漢語》— 省略']
};

const HV_PHUDINH = {
  id: 'hv-phudinh', kind: 'lang', short: 'Bị động – so sánh', title: 'Câu bị động và câu so sánh', sub: 'Bị động: Đgt + 於/于 + kẻ chủ động; 被, 見 + Đgt; 為 (…所) + Đgt. So sánh ngang bằng (如, 若, 猶, 似), không bằng (不如, 不若), hơn (Hdt + 於); thêm: phủ định kép', who: 'Phần V · Ngữ pháp câu (cú pháp) — Bài 7 của tập bài giảng',
  goals: ['Thuộc ba cấu trúc bị động trong bài giảng và nhận diện bị động không có dấu hiệu', 'Thuộc ba kiểu so sánh và từ biểu thị của mỗi kiểu', 'Phân biệt 於 chỉ nơi chốn, 於 bị động, 於 so sánh bằng từ đứng trước nó', 'Dịch đúng phủ định kép (無不, 莫不, 非不)'],
  q: '吾舅死於虎 và 苛政猛於虎 — cùng “於虎”, cùng trong một văn bản. Vì sao câu đầu dịch “chết bởi hổ”, câu sau dịch “dữ hơn hổ”?',
  context: '<p>Tập bài giảng xếp bị động và so sánh vào mục “Lưu ý một số dạng câu đặc biệt” (4.3, 4.4). Cả hai đều xoay quanh giới từ <b>於/于</b> — chữ phải xác định nghĩa bằng <b>từ đứng ngay trước nó</b> (bài Giới từ). Văn bản “Hà chính mãnh ư hổ” chứa ví dụ của cả hai.</p>',
  lecture: [
    { h: '📋 Theo tập bài giảng HN1 (Bài 7, mục 4.3–4.4)', html: `<p><b>Câu bị động</b> — ba cấu trúc:</p>
<table class="ac-tbl"><tr><th>Cấu trúc</th><th>Ví dụ</th><th>Dịch</th></tr>
<tr><td>Chủ ngữ + Đgt + <b>於 / 于</b> + kẻ chủ động</td><td>吾舅死<b>於</b>虎 (ví dụ của bài giảng)</td><td>bố chồng tôi chết bởi hổ</td></tr>
<tr><td>Kẻ bị động + <b>被, 見</b> (于) + Đgt</td><td>信而<b>見</b>疑，忠而<b>被</b>謗 (Sử ký)</td><td>tin mà bị ngờ, trung mà bị gièm</td></tr>
<tr><td>Kẻ bị động + <b>為</b> + kẻ chủ động (+ <b>所</b>) + Đgt</td><td>身<b>為</b>宋國笑 (Thủ chu); 後則<b>為</b>人<b>所</b>制 (Sử ký)</td><td>bản thân bị người nước Tống cười; chậm thì bị người khống chế</td></tr></table>
<p><b>Câu so sánh</b> — ba loại:</p>
<table class="ac-tbl"><tr><th>Loại</th><th>Từ biểu thị</th><th>Ví dụ</th></tr>
<tr><td><b>Ngang bằng</b></td><td>hai phân câu đặt cạnh nhau; 如, 若, 猶, 猶如, 似, 等, 等於</td><td>君子之交淡<b>如</b>水 (Trang Tử); 過<b>猶</b>不及 (Luận ngữ)</td></tr>
<tr><td><b>Không bằng</b></td><td>不如, 不若, 不似, 何能及</td><td>百聞<b>不如</b>一見 (Hán thư); 天時<b>不如</b>地利 (Mạnh Tử)</td></tr>
<tr><td><b>Hơn</b></td><td>Chủ thể được so sánh + <b>hình dung từ</b> + 於/于 + sự vật chuẩn</td><td>冰，水為之而寒<b>於</b>水 (Tuân Tử); 苛政猛<b>於</b>虎 (ví dụ của bài giảng)</td></tr></table>` },
    { h: '於 nào? — phép thử bằng từ đứng trước', html: `<table class="ac-tbl"><tr><th>Trước 於 là…</th><th>於 =</th><th>Ví dụ</th></tr>
<tr><td>động từ chỉ hành động + nơi chốn</td><td>ở, tại, từ</td><td>墜於水; 起兵於藍山; 哭於墓</td></tr>
<tr><td>động từ chỉ cái <b>chịu đựng</b> (死, 制, 治, 困…) + người/vật gây ra</td><td>bởi (bị động)</td><td>死於虎; 勞力者治於人</td></tr>
<tr><td><b>hình dung từ</b> (猛, 寒, 青, 大…)</td><td>hơn (so sánh)</td><td>猛於虎; 寒於水; 青於藍</td></tr></table>
<p><b>Bị động không có dấu hiệu</b> (ý niệm bị động): văn ngôn nhiều khi không dùng từ nào, nghĩa bị động nhận ra nhờ ngữ cảnh: 兵挫地削 (quân bị đánh bại, đất bị cắt — Sử ký). Dịch thêm “bị”.</p>
<p><b>So sánh tuyệt đối</b> (mở rộng): <b>莫 + Hdt + 於</b> = không gì… hơn: 哀莫大於心死 (Trang Tử) — đáng buồn không gì lớn hơn lòng chết.</p>` },
    { h: 'Thêm: câu phủ định — phủ định kép', html: `<p>Các phó từ phủ định đã học ở bài Phó từ (不, 弗, 未, 無, 莫, 非). Điều hay hỏi khi thi là <b>phủ định kép</b> = khẳng định mạnh:</p>
<ul><li>東都及各處<b>無不</b>響應 (Lê Thái Tổ) — không nơi nào không hưởng ứng = đâu đâu cũng hưởng ứng.</li>
<li><b>莫不</b> = không ai không, ai cũng: 人<b>莫不</b>飲食也，鮮能知味也 (Trung dung).</li>
<li><b>非不</b> = không phải là không: 城<b>非不</b>高也 (Mạnh Tử) — thành không phải là không cao.</li></ul>
<p>Và nhớ: trong câu phủ định, tân ngữ là <b>đại từ</b> thì đảo lên trước động từ (莫己知, 不吾知) — bài Đảo trang.</p>` }
  ],
  texts: [
    { title: 'Khuyến học (trích)', src: 'Tuân Tử · Khuyến học', lang: 'zh-TW',
      orig: '君子曰：學不可以已。青，取之於藍，而青於藍；冰，水為之，而寒於水。',
      reading: 'Quân tử viết: Học bất khả dĩ dĩ. Thanh, thủ chi ư lam, nhi thanh ư lam; băng, thuỷ vi chi, nhi hàn ư thuỷ.',
      vi: 'Người quân tử nói: Việc học không thể dừng lại. Màu xanh lấy từ cây chàm, mà xanh hơn cây chàm; băng do nước tạo thành, mà lạnh hơn nước.',
      notes: [['不可以已', '已 dĩ: dừng; 可以: có thể'], ['青 thanh', 'màu xanh (thuốc nhuộm); 青於藍: hình dung từ + 於 → xanh hơn'], ['取之於藍', '於 sau động từ 取 → từ (cây chàm)'], ['藍 lam', 'cây chàm'], ['水為之', '為: làm ra, tạo thành'], ['寒於水', 'so sánh hơn: lạnh hơn nước']],
      guide: ['Câu có hai chữ 於 trong cùng một vế: nghĩa khác nhau thế nào?', 'Viết lại hai câu so sánh hơn theo cấu trúc của bài giảng.'],
      comment: '<p>Vế đầu là thử thách kinh điển: <b>取之於藍</b> (於 sau động từ → <b>từ</b>) và <b>青於藍</b> (於 sau hình dung từ → <b>hơn</b>). Câu 冰，水為之而寒於水 là ví dụ so sánh hơn của chính bài giảng. Từ đây có thành ngữ “thanh xuất ư lam” — trò giỏi hơn thầy.</p>' },
    { title: 'Tin mà bị ngờ', src: 'Tư Mã Thiên · Sử ký, Khuất Nguyên liệt truyện (trích)', lang: 'zh-TW',
      orig: '信而見疑，忠而被謗，能無怨乎？',
      reading: 'Tín nhi kiến nghi, trung nhi bị báng, năng vô oán hồ?',
      vi: 'Thành thật mà bị nghi ngờ, trung thành mà bị gièm pha, có thể không oán được sao?',
      notes: [['見疑 kiến nghi', '見 + Đgt: bị nghi'], ['被謗 bị báng', '被 + Đgt: bị gièm'], ['而', 'liên từ chuyển ngoặt: mà'], ['能無…乎', 'phản vấn: có thể không… sao']],
      guide: ['Chỉ ra hai dấu hiệu bị động.', 'Câu cuối thuộc loại câu nào theo mục đích nói?'],
      comment: '<p>Hai vế song song dùng hai dấu hiệu bị động khác nhau: <b>見</b> và <b>被</b> (cấu trúc thứ hai của bài giảng). Câu kết <b>能無怨乎</b> là phản vấn — khẳng định Khuất Nguyên không thể không oán, đó là nguồn gốc của Ly tao.</p>' }
  ],
  concepts: [
    { id: 'bidong', han: '被動句', term: 'Câu bị động', def: 'Ba cấu trúc (bài giảng): Đgt + 於/于 + kẻ chủ động (死於虎); kẻ bị động + 被/見 + Đgt (見疑, 被謗); kẻ bị động + 為 + kẻ chủ động (+ 所) + Đgt (為宋國笑; 為人所制). Có khi không có dấu hiệu (兵挫地削).', ex: '吾舅死於虎; 信而見疑，忠而被謗.', counter: '於 nơi chốn (墜於水), 於 so sánh (猛於虎).', rel: ['gt-yu', 'sosanh', 'tt-zhe'] },
    { id: 'sosanh', han: '比較句', term: 'Câu so sánh', def: 'Ngang bằng: 如, 若, 猶, 似, 等 (淡如水; 過猶不及). Không bằng: 不如, 不若, 不似, 何能及 (百聞不如一見). Hơn: chủ thể + Hdt + 於/于 + chuẩn (寒於水; 猛於虎). Tuyệt đối: 莫 + Hdt + 於.', ex: '苛政猛於虎; 天時不如地利.', counter: 'Đọc 於 thành “ở” trong câu so sánh.', rel: ['bidong', 'gt-yu'] }
  ],
  drills: [
    { t: 'mcq', ch: '死於虎', q: '吾舅死於虎 — 於 là:', o: ['Ở', 'Bởi (bị động)', 'Hơn', 'Từ'], a: 1, why: 'Ví dụ câu bị động của bài giảng.' },
    { t: 'mcq', ch: '猛於虎', q: '苛政猛於虎 — 於 là:', o: ['Ở', 'Bởi', 'Hơn (so sánh)', 'Đối với'], a: 2, why: 'Hình dung từ 猛 + 於.' },
    { t: 'mcq', ch: '取之於藍', q: '取之於藍 — 於 là:', o: ['Từ', 'Hơn', 'Bởi', 'Vì'], a: 0, why: 'Sau động từ hành động 取.' },
    { t: 'mcq', ch: '為宋國笑', q: '而身為宋國笑 thuộc cấu trúc bị động nào?', o: ['Đgt + 於', '被/見 + Đgt', '為 + kẻ chủ động + Đgt', 'Không phải bị động'], a: 2, why: 'Bị người nước Tống cười.' },
    { t: 'mcq', ch: '百聞不如一見', q: '百聞不如一見 là so sánh:', o: ['Ngang bằng', 'Không bằng', 'Hơn', 'Tuyệt đối'], a: 1, why: '不如.' },
    { t: 'mcq', ch: '淡如水', q: '君子之交淡如水 là so sánh:', o: ['Ngang bằng (如)', 'Không bằng', 'Hơn', 'Bị động'], a: 0, why: '如 = như.' },
    { t: 'mcq', ch: '無不響應', q: '東都及各處無不響應 nghĩa là:', o: ['Không nơi nào hưởng ứng', 'Đâu đâu cũng hưởng ứng', 'Có nơi không hưởng ứng', 'Chưa hưởng ứng'], a: 1, why: 'Phủ định kép = khẳng định mạnh.' },
    { t: 'mcq', ch: '見疑', q: '信而見疑 — 見 là:', o: ['Động từ “thấy”', 'Trợ từ bị động: bị', 'Đại từ', 'Giới từ “ở”'], a: 1, why: '見 + Đgt.' },
    { t: 'tr', src: '冰，水為之，而寒於水。', rd: 'Băng, thuỷ vi chi, nhi hàn ư thuỷ.', a: 'Băng do nước tạo thành, mà lạnh hơn nước.', why: 'So sánh hơn (ví dụ của bài giảng).' },
    { t: 'tr', src: '昔者，吾舅死於虎，吾夫又死焉。', rd: 'Tích giả, ngô cữu tử ư hổ, ngô phu hựu tử yên.', a: 'Ngày trước, bố chồng tôi chết bởi hổ, chồng tôi lại chết ở đó (cũng vì hổ).', why: 'Bị động với 於; 焉 = 於之.' }
  ],
  socra: ['Đưa mình một câu có 於, mình xác định nghĩa bằng từ đứng trước.', 'Vì sao văn ngôn hay để bị động không có dấu hiệu?'],
  feynman: 'Giảng lại ba cấu trúc bị động và ba kiểu so sánh trong bài giảng, phân biệt ba nghĩa của 於, mỗi loại một ví dụ.',
  essay: 'Phân tích tất cả câu bị động và so sánh trong “Hà chính mãnh ư hổ” và “Khuyến học” (trích).',
  exam: {
    points: ['Bị động 1: Đgt + 於/于 + kẻ chủ động — 吾舅死於虎', 'Bị động 2: 被, 見 + Đgt — 信而見疑，忠而被謗', 'Bị động 3: 為 + kẻ chủ động (+ 所) + Đgt — 身為宋國笑; 為人所制', 'So sánh ngang bằng: 如, 若, 猶, 猶如, 似, 等, 等於', 'So sánh không bằng: 不如, 不若, 不似, 何能及', 'So sánh hơn: chủ thể + Hdt + 於/于 + chuẩn — 冰，水為之而寒於水; 苛政猛於虎', '於 sau Đgt hành động = ở/từ; sau Đgt chịu đựng = bởi; sau Hdt = hơn', 'Phủ định kép: 無不, 莫不, 非不 = khẳng định mạnh'],
    qs: ['Trình bày các cấu trúc câu bị động trong Hán văn cổ, cho ví dụ.', 'Trình bày các kiểu câu so sánh, cho ví dụ.', 'Phân biệt nghĩa của 於 trong: 吾舅死於虎 / 苛政猛於虎 / 取之於藍.']
  },
  readings: ['Tập bài giảng HN1, Bài 7, mục 4.3–4.4', 'Tuân Tử, Khuyến học', 'Sử ký, Khuất Nguyên liệt truyện']
};

const HV_CODINH = {
  id: 'hv-codinh', kind: 'lang', short: 'Kết cấu cố định', title: 'Một số kết cấu cố định thường gặp', sub: 'Sáu kết cấu của bài giảng: 不亦…乎, 何以…為, 以…為, 如何 / 若何 / 奈何, 與其…孰若, 豈…哉/耶 — và mở rộng: 何…之有, 如…何, 無乃…乎, 得無…乎, 是以, 所以', who: 'Phần V · Ngữ pháp câu (cú pháp) — Bài 7 của tập bài giảng',
  goals: ['Thuộc nghĩa và cách dịch sáu kết cấu cố định trong bài giảng', 'Nhận ra kết cấu cố định khi hai thành phần bị tách xa nhau (以郎僚為第一)', 'Phân biệt 以…為 “lấy… làm” và 以為 “cho là”'],
  q: '何以伐為 — bốn chữ, nếu dịch từng chữ: “gì – lấy – đánh – làm”. Vậy câu này nghĩa là gì?',
  context: '<p>Kết cấu cố định là những khuôn hư từ đi thành cặp, mang <b>nghĩa của cả khuôn</b> chứ không phải tổng nghĩa từng chữ. Bài giảng liệt kê sáu kết cấu ở cuối Bài 7; đây là phần chắc chắn có trong đề vì vừa kiểm tra từ, vừa kiểm tra dịch.</p>',
  lecture: [
    { h: '📋 Theo tập bài giảng HN1 (Bài 7, mục 5)', html: `<table class="ac-tbl"><tr><th>Kết cấu</th><th>Nghĩa (bài giảng)</th><th>Ví dụ</th></tr>
<tr><td><b>不亦…乎</b> bất diệc… hồ</td><td>chẳng phải… sao</td><td>學而時習之，<b>不亦</b>說<b>乎</b>; 求劍若此，<b>不亦</b>惑<b>乎</b> (Khắc chu)</td></tr>
<tr><td><b>何以…為</b> hà dĩ… vi</td><td>cần gì phải…</td><td><b>何以</b>伐<b>為</b> (Luận ngữ 16.1) — cần gì phải đánh?</td></tr>
<tr><td><b>以…為</b> dĩ… vi</td><td>lấy… làm…</td><td>王<b>以</b>郎僚<b>為</b>第一 (Bánh chưng) — vua lấy Lang Liêu làm (người) thứ nhất</td></tr>
<tr><td><b>如何, 若何, 奈何</b> như hà, nhược hà, nại hà</td><td>thường đặt cuối câu: ra sao, thế nào, làm thế nào</td><td>對此良宵<b>奈若何</b> (Vọng nguyệt) — trước đêm đẹp này biết làm thế nào?</td></tr>
<tr><td><b>與其…孰若</b> dữ kì… thục nhược</td><td>nếu… chẳng bằng… (so với… thì sao bằng…)</td><td><b>與其</b>殺是僮，<b>孰若</b>賣之 (Liễu Tông Nguyên) — giết thằng bé này, sao bằng bán nó đi</td></tr>
<tr><td><b>豈…哉 / 耶</b> khởi… tai / da</td><td>chẳng phải là… sao; há…</td><td><b>豈</b>得兩賢 (Sơn Tinh); <b>豈</b>不哀<b>哉</b></td></tr></table>` },
    { h: 'Mở rộng: các khuôn hay gặp khác', html: `<table class="ac-tbl"><tr><th>Kết cấu</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>何…之有</b></td><td>có… gì đâu (tân ngữ đảo)</td><td><b>何</b>陋<b>之有</b> (Lậu thất minh)</td></tr>
<tr><td><b>如…何, 奈…何</b></td><td>làm gì được…, đối phó thế nào với…</td><td>其<b>如</b>土石<b>何</b> (Ngu công)</td></tr>
<tr><td><b>無乃…乎 (與)</b></td><td>chẳng phải là… sao, e rằng…</td><td><b>無乃</b>爾是過<b>與</b> (Luận ngữ 16.1)</td></tr>
<tr><td><b>得無…乎</b></td><td>chẳng lẽ… ư, có lẽ…</td><td>(dùng để đoán, hỏi nhẹ)</td></tr>
<tr><td><b>是以, 是故</b></td><td>vì thế (đại từ 是 + giới/liên từ)</td><td>是以君子…</td></tr>
<tr><td><b>所以</b></td><td>cái dùng để; lý do (khác “cho nên” hiện đại)</td><td>師者，<b>所以</b>傳道受業解惑也</td></tr>
<tr><td><b>以為</b> (liền nhau)</td><td>cho là, coi là</td><td>人皆<b>以為</b>神</td></tr></table>
<p><b>Phân biệt</b>: <b>以 A 為 B</b> (tách ra) = lấy A làm B / coi A là B; <b>以為</b> (liền nhau) = cho rằng (có thể là 以(之)為 lược tân ngữ).</p>` },
    { h: 'Mẹo làm bài', html: `<ol><li>Đọc lướt câu tìm <b>cặp hư từ đầu – cuối</b>: 不亦…乎, 何以…為, 與其…孰若, 豈…哉, 何…之有, 無乃…乎.</li>
<li>Thấy <b>以</b> ở đầu cụm và <b>為</b> ở sau trong cùng câu → thử “lấy… làm…”.</li>
<li>Thấy 如/若/奈 + 何 ở cuối câu → “làm thế nào, ra sao”; có danh từ chen giữa (如土石何) → “làm gì được với…”.</li>
<li>Khi dịch, <b>dịch cả khuôn</b> bằng cụm cố định tiếng Việt, không dịch từng chữ.</li></ol>` }
  ],
  texts: [
    { title: 'Họ Quý sắp đánh Chuyên Du (trích)', src: 'Luận ngữ · Quý thị 16.1 (trích)', lang: 'zh-TW',
      orig: '孔子曰：「求！無乃爾是過與？夫顓臾，昔者先王以為東蒙主，且在邦域之中矣，是社稷之臣也。何以伐為？」',
      reading: 'Khổng Tử viết: “Cầu! Vô nãi nhĩ thị quá dư? Phù Chuyên Du, tích giả tiên vương dĩ vi Đông Mông chủ, thả tại bang vực chi trung hĩ, thị xã tắc chi thần dã. Hà dĩ phạt vi?”',
      vi: 'Khổng Tử nói: “Cầu! Chẳng phải đó là lỗi của anh sao? Kìa nước Chuyên Du, ngày trước tiên vương đã cho làm chủ (việc tế) núi Đông Mông, vả lại nó ở trong cõi nước ta rồi, đó là bề tôi của xã tắc vậy. Cần gì phải đánh?”',
      notes: [['求 Cầu', 'Nhiễm Cầu, học trò Khổng Tử, đang làm gia thần họ Quý'], ['無乃…與', 'chẳng phải là… sao'], ['爾是過', '= 過爾: trách anh; 是 đánh dấu tân ngữ 爾 đảo (bài Đảo trang)'], ['夫 phù', 'trợ từ đầu câu: kìa, vả chăng'], ['以為東蒙主', '以(之)為: lấy (nó) làm chủ núi Đông Mông — 以…為 lược tân ngữ'], ['且 thả', 'liên từ: vả lại'], ['社稷之臣', 'bề tôi của xã tắc'], ['何以伐為', 'cần gì phải đánh']],
      guide: ['Tìm ba kết cấu cố định trong đoạn.', '以為 ở đây là “cho là” hay “lấy… làm”?'],
      comment: '<p>Đoạn ngắn có tới ba kết cấu: <b>無乃…與</b>, <b>以(之)為</b> và <b>何以…為</b> (ví dụ kinh điển cho kết cấu trong bài giảng). Chú ý <b>以為</b> ở đây <b>không</b> phải “cho rằng” mà là “lấy (nó) làm” — tân ngữ 之 bị lược.</p>' },
    { title: 'Học mà thường ôn tập', src: 'Luận ngữ · Học nhi 1.1', lang: 'zh-TW',
      orig: '子曰：「學而時習之，不亦說乎？有朋自遠方來，不亦樂乎？人不知而不慍，不亦君子乎？」',
      reading: 'Tử viết: “Học nhi thời tập chi, bất diệc duyệt hồ? Hữu bằng tự viễn phương lai, bất diệc lạc hồ? Nhân bất tri nhi bất uấn, bất diệc quân tử hồ?”',
      vi: 'Khổng Tử nói: “Học mà thường xuyên ôn tập, chẳng phải là vui sao? Có bạn từ phương xa đến, chẳng phải là vui sao? Người không biết (mình) mà không giận, chẳng phải là người quân tử sao?”',
      notes: [['不亦…乎', 'chẳng phải… sao — lặp ba lần'], ['說 duyệt', '= 悅: vui (trong lòng)'], ['樂 lạc', 'vui (biểu lộ ra ngoài)'], ['慍 uấn', 'giận, hờn']],
      guide: ['Dịch ba câu 不亦…乎 cho nhất quán.'],
      comment: '<p>Ba lần <b>不亦…乎</b> liền nhau — câu phản vấn khẳng định ba niềm vui của người học. Đây là ví dụ quen thuộc nhất cho kết cấu đầu tiên trong danh sách của bài giảng.</p>' }
  ],
  concepts: [
    { id: 'ketcau-cd', han: '固定結構', term: 'Kết cấu cố định', def: 'Khuôn hư từ đi thành cặp, mang nghĩa của cả khuôn. Bài giảng: 不亦…乎 (chẳng phải… sao), 何以…為 (cần gì phải…), 以…為 (lấy… làm), 如何/若何/奈何 (ra sao, làm thế nào), 與其…孰若 (nếu… chẳng bằng…), 豈…哉/耶 (chẳng phải… sao). Mở rộng: 何…之有, 如…何, 無乃…乎.', ex: '何以伐為; 王以郎僚為第一; 對此良宵奈若何.', counter: 'Dịch từng chữ theo thứ tự.', rel: ['phanvan', 'dao-tan', 'gt-yi'] }
  ],
  drills: [
    { t: 'mcq', ch: '何以伐為', q: '何以伐為 nghĩa là:', o: ['Lấy gì để đánh?', 'Cần gì phải đánh?', 'Vì sao đánh?', 'Đánh để làm gì được?'], a: 1, why: '何以…為 = cần gì phải…' },
    { t: 'mcq', ch: '以…為', q: '王以郎僚為第一 nghĩa là:', o: ['Vua cho rằng Lang Liêu thứ nhất', 'Vua lấy Lang Liêu làm (người) đứng đầu', 'Vua vì Lang Liêu là thứ nhất', 'Vua và Lang Liêu là thứ nhất'], a: 1, why: '以 A 為 B = lấy A làm B.' },
    { t: 'mcq', ch: '奈若何', q: '對此良宵奈若何 — 奈若何 nghĩa là:', o: ['Như thế nào đẹp', 'Biết làm thế nào', 'Vì sao', 'Ở đâu'], a: 1, why: 'Kết cấu cuối câu: làm thế nào.' },
    { t: 'mcq', ch: '與其…孰若', q: '與其殺是僮，孰若賣之 nghĩa là:', o: ['Giết thằng bé này và bán nó', 'Giết thằng bé này sao bằng bán nó đi', 'Ai giết thằng bé, ai bán', 'Giết hay bán đều được'], a: 1, why: '與其… 孰若… = … sao bằng…' },
    { t: 'mcq', ch: '不亦惑乎', q: '求劍若此，不亦惑乎 dịch:', o: ['Tìm kiếm như thế, cũng không mê muội', 'Tìm kiếm như thế, chẳng phải là mê muội lắm sao', 'Tìm kiếm như thế có mê muội không?', 'Tìm kiếm như thế thì mê muội'], a: 1, why: '不亦…乎.' },
    { t: 'mcq', ch: '無乃…與', q: '無乃爾是過與 dịch:', o: ['Không phải lỗi của anh', 'Chẳng phải đó là lỗi của anh sao', 'Anh không có lỗi', 'Lỗi ấy là gì'], a: 1, why: '無乃…與 = chẳng phải… sao.' },
    { t: 'mcq', ch: '以為', q: '人皆以為神 — 以為 là:', o: ['Lấy… làm', 'Cho là, coi là', 'Vì là', 'Để làm'], a: 1, why: '以為 liền nhau = cho rằng.' },
    { t: 'tr', src: '何以伐為？', rd: 'Hà dĩ phạt vi?', a: 'Cần gì phải đánh?', why: '何以…為.' },
    { t: 'tr', src: '我有一女，豈得兩賢。', rd: 'Ngã hữu nhất nữ, khởi đắc lưỡng hiền.', a: 'Ta (chỉ) có một con gái, há gả được cho cả hai người hiền?', why: '豈… phản vấn.' }
  ],
  socra: ['Mình đưa câu, bạn tìm kết cấu cố định và dịch cả khuôn.', 'Phân biệt 以…為 và 以為 bằng một cặp ví dụ.'],
  feynman: 'Giảng lại sáu kết cấu cố định trong bài giảng, mỗi kết cấu một ví dụ và một câu dịch.',
  essay: 'Sưu tầm trong 14 văn bản thực hành và Luận ngữ mọi kết cấu cố định; dịch và giải thích mỗi trường hợp.',
  exam: {
    points: ['不亦…乎: chẳng phải… sao — 學而時習之，不亦說乎; 不亦惑乎', '何以…為: cần gì phải… — 何以伐為', '以…為: lấy… làm… — 王以郎僚為第一; ≠ 以為 cho rằng', '如何 / 若何 / 奈何 (cuối câu): ra sao, làm thế nào — 奈若何; 如…何: làm gì được với…', '與其…孰若: … sao bằng… — 與其殺是僮，孰若賣之', '豈…哉/耶: há…, chẳng phải… sao — 豈得兩賢', 'Mở rộng: 何…之有, 無乃…乎, 是以, 所以'],
    qs: ['Trình bày các kết cấu cố định thường gặp, cho ví dụ và dịch.', 'Dịch: 何以伐為 / 王以郎僚為第一 / 對此良宵奈若何.']
  },
  readings: ['Tập bài giảng HN1, Bài 7, mục 5', 'Luận ngữ 1.1, 16.1', '楊伯峻《古漢語虛詞》— các khuôn 何以…為, 無乃…乎']
};

const HV_PHUONGPHAP = {
  id: 'hv-phuongphap', kind: 'lang', short: 'Đọc – dịch', title: 'Phương pháp đọc – dịch một văn bản Hán văn', sub: 'Quy trình làm bài văn bản: ngắt câu, phiên âm, giải nghĩa từ, dịch nghĩa, (dịch thơ), phân tích ngữ pháp; bẫy âm đọc; luyện trên đoạn Bánh chưng và văn bản Khổng Tử', who: 'Phần VI · Đọc – dịch và thực hành',
  goals: ['Làm một bài văn bản theo đúng quy trình 6 bước', 'Tránh các bẫy âm đọc (chữ nhiều âm) và bẫy dịch (dịch từng chữ, bỏ sót tỉnh lược)', 'Áp dụng toàn bộ kiến thức từ – cụm từ – câu vào một văn bản hoàn chỉnh'],
  q: 'Đề cho một đoạn văn không dấu câu, yêu cầu “phiên âm, dịch nghĩa, phân tích ngữ pháp”. Nên bắt đầu từ đâu để không mất điểm oan?',
  context: '<p>Tệp “Văn bản thực hành” liệt kê nội dung thực hành: viết chữ Hán; từ (nghĩa, phân loại theo cấu tạo, theo chức năng); cụm từ; câu. Đề thi văn bản vì thế thường gồm <b>phiên âm + dịch nghĩa + câu hỏi về từ, cụm từ, câu</b>. Bài này là quy trình chung; bài sau áp dụng trên các văn bản còn lại.</p>',
  lecture: [
    { h: 'Quy trình 6 bước', html: `<ol><li><b>Đọc lướt, ngắt câu</b> (cú đậu): dựa vào 曰 (sau là lời nói), ngữ khí từ cuối câu 也 矣 乎 哉 焉 耳, từ đầu câu 夫 蓋 若 初 時, liên từ 而 則 故, và cấu trúc song song.</li>
<li><b>Phiên âm Hán Việt</b> từng chữ; chú ý chữ nhiều âm (bảng dưới).</li>
<li><b>Giải nghĩa từ khó</b>: tên riêng, từ cổ, hư từ (ghi rõ từ loại và nghĩa trong câu).</li>
<li><b>Dịch nghĩa</b>: sát và đủ; dịch cụm danh từ <b>từ trung tâm ngữ</b> trước; <b>bổ sung tỉnh lược</b> trong ngoặc ( ); dịch kết cấu cố định cả khuôn.</li>
<li><b>Dịch thơ</b> (nếu đề yêu cầu): giữ thể thơ (lục bát / thất ngôn), không thêm bớt ý.</li>
<li><b>Phân tích ngữ pháp</b> theo câu hỏi: loại từ, hoạt dụng; loại cụm (danh từ, động tân, động bổ, trạng trung, giới tân, chủ vị, liên hợp); loại câu (theo cấu tạo, vị ngữ, mục đích; tỉnh lược, đảo trang, bị động, so sánh; kết cấu cố định).</li></ol>` },
    { h: 'Bẫy âm đọc trong các văn bản thực hành', html: `<table class="ac-tbl"><tr><th>Chữ</th><th>Âm và nghĩa trong văn bản</th><th>Âm khác</th></tr>
<tr><td>長</td><td><b>trưởng</b>: lớn lên (及長起兵)</td><td>trường: dài (長城)</td></tr>
<tr><td>為</td><td><b>vi</b>: làm, là, bị (為魯相; 為宋國笑) / <b>vị</b>: vì (何為不去)</td><td></td></tr>
<tr><td>說</td><td><b>duyệt</b> = 悅: vui (不亦說乎)</td><td>thuyết: nói</td></tr>
<tr><td>識</td><td><b>chí</b>: ghi nhớ (小子識之) — nhiều sách đọc thức</td><td>thức: biết</td></tr>
<tr><td>樂</td><td><b>lạc</b>: vui (不亦樂乎)</td><td>nhạc: âm nhạc; nhạo: ưa</td></tr>
<tr><td>相</td><td><b>tướng</b>: chức tướng quốc (為魯相)</td><td>tương: cùng nhau (相映紅, 相思)</td></tr>
<tr><td>瞿</td><td><b>Cồ</b> trong quốc hiệu 大瞿越</td><td>cù</td></tr>
<tr><td>廌</td><td><b>Trãi</b> trong tên 阮廌</td><td>trĩ</td></tr>
<tr><td>僚</td><td><b>Liêu</b> trong tên 郎僚 (Lang Liêu)</td><td>liêu: quan lại</td></tr>
<tr><td>閒</td><td><b>nhàn</b>: rảnh, thong thả (人閒桂花落)</td><td>gian: khoảng giữa</td></tr></table>` },
    { h: 'Lỗi dịch hay mất điểm', html: `<ul><li><b>Dịch từng chữ theo trật tự Hán</b>: 我國之大英雄 → ✗ “nước ta của anh hùng lớn” / ✓ “bậc anh hùng lớn của nước ta”.</li>
<li><b>Bỏ sót tỉnh lược</b>: 曰：無苛政 → ✗ “Nói: không có chính sách hà khắc” / ✓ “(Bà) đáp: (Ở đây) không có…”.</li>
<li><b>Dịch nghĩa hiện đại cho từ cổ</b>: 走 = chạy (không phải đi bộ); 去 = rời bỏ (何為不去); 再 = hai lần.</li>
<li><b>Không nhận ra hoạt dụng</b>: 都華閭 = đóng đô ở Hoa Lư; 名昇龍 = đặt tên là Thăng Long.</li>
<li><b>Dịch phản vấn thành câu hỏi thật</b>: 吾何憂哉 → ✓ “ta lo gì chứ!”.</li></ul>` }
  ],
  texts: [
    { title: 'Sự tích bánh chưng (trích)', src: 'Bài tập dịch HN1 · phần văn bản số 2 · theo Lĩnh Nam chích quái, truyện Bánh chưng', lang: 'zh-TW',
      orig: '雄王時，國內無事，欲傳位於子。乃曰：「我欲傳位，誰能以盡孝道，方可得傳。」……郎僚夢神人告曰：「天地之物，米獨為貴。若以米作餅，為圓以象天，為方以象地，中藏美味，寓父母養育之恩，則親心可悅。」……郎僚曰：「此神助我也。」乃擇米，以青葉表為方形，殊味於其中，熟之以象地，曰蒸餅。又作圓形以象天……至期，郎僚用方圓餅以進。王身嘗之。百味皆有。王以郎僚為第一。天下效之，傳至于今。王乃傳位於僚。',
      reading: 'Hùng Vương thời, quốc nội vô sự, dục truyền vị ư tử. Nãi viết: “Ngã dục truyền vị, thuỳ năng dĩ tận hiếu đạo, phương khả đắc truyền.” … Lang Liêu mộng thần nhân cáo viết: “Thiên địa chi vật, mễ độc vi quý. Nhược dĩ mễ tác bính, vi viên dĩ tượng thiên, vi phương dĩ tượng địa, trung tàng mỹ vị, ngụ phụ mẫu dưỡng dục chi ân, tắc thân tâm khả duyệt.” … Lang Liêu viết: “Thử thần trợ ngã dã.” Nãi trạch mễ, dĩ thanh diệp biểu vi phương hình, thù vị ư kì trung, thục chi dĩ tượng địa, viết chưng bính. Hựu tác viên hình dĩ tượng thiên … Chí kì, Lang Liêu dụng phương viên bính dĩ tiến. Vương thân thường chi. Bách vị giai hữu. Vương dĩ Lang Liêu vi đệ nhất. Thiên hạ hiệu chi, truyền chí vu kim. Vương nãi truyền vị ư Liêu.',
      vi: 'Thời Hùng Vương, trong nước yên ổn, (vua) muốn truyền ngôi cho con. Bèn nói: “Ta muốn truyền ngôi, ai có thể làm trọn đạo hiếu thì mới được truyền.” … Lang Liêu nằm mộng thấy thần nhân bảo rằng: “Trong các vật của trời đất, chỉ có gạo là quý. Nếu lấy gạo làm bánh, làm hình tròn để tượng trưng cho trời, làm hình vuông để tượng trưng cho đất, trong giấu vị ngon, gửi gắm ơn nuôi dưỡng của cha mẹ, thì lòng cha mẹ có thể vui.” … Lang Liêu nói: “Đây là thần giúp ta vậy.” Bèn chọn gạo, lấy lá xanh bọc ngoài thành hình vuông, đặt vị ngon vào giữa, nấu chín để tượng trưng cho đất, gọi là bánh chưng. Lại làm hình tròn để tượng trưng cho trời … Đến kỳ hạn, Lang Liêu đem bánh vuông bánh tròn dâng lên. Vua tự mình nếm. Đủ cả trăm vị. Vua xếp Lang Liêu đứng đầu. Thiên hạ bắt chước, truyền đến ngày nay. Vua bèn truyền ngôi cho Liêu.',
      notes: [['傳位於子', '於: cho (đối tượng)'], ['誰能以盡孝道，方可得傳', 'câu điều kiện: ai… thì mới được; 方 phương: mới'], ['夢 mộng', 'danh từ dùng như động từ: nằm mộng thấy'], ['獨 độc', 'phó từ: chỉ'], ['若…則…', 'giả thiết – kết quả: nếu… thì…'], ['為圓以象天', '為: làm; 以: để (liên từ mục đích); 象: tượng trưng (danh từ dùng như động từ)'], ['寓 ngụ', 'gửi gắm'], ['親心', 'lòng cha mẹ (親: cha mẹ)'], ['表 biểu', 'bọc bên ngoài'], ['殊味於其中', 'đặt vị ngon vào giữa (chữ 殊 trong bản phát tay có thể là chép khác; nghĩa theo văn cảnh)'], ['熟之', 'hình dung từ dùng như động từ (sử động): làm cho chín — nấu chín'], ['蒸餅 chưng bính', 'bánh chưng (蒸: hấp, nấu)'], ['期 kì', 'kỳ hạn'], ['進 tiến', 'dâng lên'], ['身 thân', 'tự mình'], ['以郎僚為第一', 'kết cấu 以…為'], ['效 hiệu', 'bắt chước'], ['傳位於僚', 'bản phát tay chép 為僚; nghĩa: truyền ngôi cho Liêu']],
      guide: ['Làm đủ 6 bước với đoạn này.', 'Tìm: một câu giả thiết, một kết cấu cố định, hai hình dung từ/danh từ hoạt dụng.', 'Cụm 父母養育之恩 thuộc loại cụm nào? Dịch từ đâu?'],
      comment: '<p>Đoạn này gom gần đủ chương trình: <b>câu giả thiết</b> 若…則… (mà slide Động từ của cô đã trích 若以米作餅，為圓以象天); <b>liên từ 以</b> chỉ mục đích (為圓以象天); <b>hoạt dụng</b> (夢 dùng như động từ, 熟之 sử động); <b>cụm danh từ có 之</b> (父母養育之恩 — dịch “ơn nuôi dưỡng của cha mẹ”); <b>kết cấu 以…為</b> (以郎僚為第一); <b>câu phán đoán</b> 此神助我也.</p>' },
    { title: 'Khổng Tử', src: 'Văn bản thực hành HN1 số 4', lang: 'zh-TW',
      orig: '孔子，字仲尼，魯人也。博學多能，誨人不倦，有弟子三千餘人。時世亂。孔子為魯相三月而國大治。魯不能信用，孔子去之。周遊列國。凡十四年不得行其志。乃歸魯著書以教後世。至今稱為聖人。孔子曰：吾十有五而志于學，三十而立，四十而不惑，五十而知天命，六十耳順，七十從心所欲而不踰矩。',
      reading: 'Khổng Tử, tự Trọng Ni, Lỗ nhân dã. Bác học đa năng, hối nhân bất quyện, hữu đệ tử tam thiên dư nhân. Thời thế loạn. Khổng Tử vi Lỗ tướng tam nguyệt nhi quốc đại trị. Lỗ bất năng tín dụng, Khổng Tử khứ chi. Chu du liệt quốc. Phàm thập tứ niên bất đắc hành kì chí. Nãi quy Lỗ trứ thư dĩ giáo hậu thế. Chí kim xưng vi thánh nhân. Khổng Tử viết: Ngô thập hữu ngũ nhi chí vu học, tam thập nhi lập, tứ thập nhi bất hoặc, ngũ thập nhi tri thiên mệnh, lục thập nhĩ thuận, thất thập tòng tâm sở dục nhi bất du củ.',
      vi: 'Khổng Tử, tên chữ là Trọng Ni, người nước Lỗ. (Ông) học rộng, giỏi nhiều việc, dạy người không biết mỏi, có hơn ba nghìn học trò. Bấy giờ đời loạn. Khổng Tử làm tướng nước Lỗ ba tháng mà nước rất yên trị. Nước Lỗ không tin dùng, Khổng Tử bỏ đi. (Ông) đi khắp các nước. Cả thảy mười bốn năm không thực hiện được chí mình. Bèn về nước Lỗ viết sách để dạy đời sau. Đến nay (người ta) gọi là thánh nhân. Khổng Tử nói: Ta mười lăm tuổi để chí vào việc học, ba mươi tuổi thì đứng vững, bốn mươi tuổi thì không còn nghi hoặc, năm mươi tuổi thì biết mệnh trời, sáu mươi tuổi thì tai nghe điều gì cũng thuận, bảy mươi tuổi thì theo điều lòng muốn mà không vượt khuôn phép.',
      notes: [['字 tự', 'tên chữ'], ['魯人也', 'câu phán đoán với 也'], ['博學多能', 'cụm liên hợp; 博 phó từ/hình dung từ làm trạng ngữ: rộng'], ['誨 hối', 'dạy bảo'], ['倦 quyện', 'mỏi mệt'], ['餘 dư', 'hơn, lẻ'], ['相 tướng', 'chức tướng (đọc tướng, không đọc tương)'], ['大治 đại trị', 'rất yên trị — 治 làm vị ngữ'], ['信用', 'tin dùng (lược tân ngữ: Khổng Tử)'], ['去之', 'rời bỏ nước Lỗ (之 = 魯)'], ['周遊列國', 'đi khắp các nước'], ['凡 phàm', 'cả thảy'], ['以教後世', '以 liên từ: để'], ['稱為', 'gọi là (lược chủ ngữ phiếm chỉ)'], ['十有五', '有 = 又: mười lăm'], ['志于學', '志: để chí (danh từ dùng như động từ); 于學: cụm động bổ'], ['耳順', 'tai thuận'], ['所欲', 'cụm 所: điều muốn'], ['踰矩 du củ', 'vượt khuôn phép']],
      guide: ['Làm đủ 6 bước.', 'Chỉ ra các câu lược chủ ngữ và bổ sung.', 'Đoạn cuối (吾十有五…) thuộc loại câu gì? Các số tuổi làm thành phần gì?'],
      comment: '<p>Văn bản tiểu sử tiêu biểu: <b>câu phán đoán</b> mở đầu (魯人也), chuỗi <b>câu đơn lược chủ ngữ</b> (博學多能…; 周遊列國; 至今稱為聖人 — chủ ngữ phiếm chỉ “người đời”), các cụm <b>liên hợp</b> (博學多能), <b>cụm 所</b> (所欲), và <b>danh từ dùng như động từ</b> (志于學). Đoạn trích Luận ngữ 2.4 ở cuối đã phân tích ở bài Số từ: các số tuổi làm <b>trạng ngữ thời gian</b>.</p>' }
  ],
  concepts: [
    { id: 'dich-pp', han: '句讀 · 音讀 · 翻譯', term: 'Quy trình đọc – dịch văn bản', def: '(1) Ngắt câu (曰, 也/矣/乎/哉, 夫/蓋, 而/則, song song); (2) phiên âm (chữ nhiều âm); (3) giải nghĩa từ; (4) dịch nghĩa: trung tâm ngữ trước, bổ sung tỉnh lược ( ), dịch cả khuôn kết cấu cố định; (5) dịch thơ; (6) phân tích từ – cụm – câu.', ex: '我國之大英雄 → bậc anh hùng lớn của nước ta.', counter: 'Dịch từng chữ theo trật tự Hán.', rel: ['tinhluoc', 'ketcau-cd', 'doanngu', 'phantich'] }
  ],
  drills: [
    { t: 'mcq', ch: '為魯相', q: '孔子為魯相 — 相 đọc và nghĩa là:', o: ['tương — cùng nhau', 'tướng — chức tướng quốc', 'tướng — tướng mạo', 'tương — xem'], a: 1, why: 'Làm tướng nước Lỗ.' },
    { t: 'mcq', ch: '及長', q: '及長起兵 — 長 đọc:', o: ['trường', 'trưởng (lớn lên)', 'tràng', 'trướng'], a: 1, why: 'Động từ: lớn lên.' },
    { t: 'mcq', ch: '熟之', q: '熟之以象地 — 熟 là:', o: ['Hình dung từ làm định ngữ', 'Hình dung từ dùng như động từ (sử động): làm chín', 'Danh từ', 'Phó từ'], a: 1, why: 'Có tân ngữ 之.' },
    { t: 'mcq', ch: '父母養育之恩', q: 'Dịch đúng 父母養育之恩:', o: ['Cha mẹ nuôi dưỡng ơn', 'Ơn nuôi dưỡng của cha mẹ', 'Nuôi dưỡng cha mẹ ơn', 'Cha mẹ của ơn nuôi dưỡng'], a: 1, why: 'Dịch từ trung tâm ngữ 恩.' },
    { t: 'mcq', ch: '若…則', q: '若以米作餅…，則親心可悅 là câu:', o: ['Phán đoán', 'Phức hợp giả thiết – kết quả', 'Bị động', 'Tồn tại'], a: 1, why: '若… 則….' },
    { t: 'mcq', ch: '至今稱為聖人', q: '至今稱為聖人 — chủ ngữ bị lược là:', o: ['Khổng Tử', 'Người đời (phiếm chỉ)', 'Nước Lỗ', 'Học trò'], a: 1, why: '(Người đời) gọi (ông) là thánh nhân.' },
    { t: 'tr', src: '王身嘗之。百味皆有。王以郎僚為第一。', rd: 'Vương thân thường chi. Bách vị giai hữu. Vương dĩ Lang Liêu vi đệ nhất.', a: 'Vua tự mình nếm bánh. Đủ cả trăm vị. Vua xếp Lang Liêu đứng đầu.', why: '身: tự mình; 以…為.' },
    { t: 'tr', src: '孔子為魯相三月而國大治。', rd: 'Khổng Tử vi Lỗ tướng tam nguyệt nhi quốc đại trị.', a: 'Khổng Tử làm tướng nước Lỗ ba tháng mà nước rất yên trị.', why: 'Câu phức hợp: 孔子 / 國.' },
    { t: 'tr', src: '博學多能，誨人不倦。', rd: 'Bác học đa năng, hối nhân bất quyện.', a: '(Ông) học rộng, giỏi nhiều việc, dạy người không biết mỏi.', why: 'Lược chủ ngữ.' }
  ],
  socra: ['Đưa mình một đoạn không dấu, mình làm mẫu 6 bước.', 'Trong 6 bước, bạn hay mất điểm ở bước nào nhất?'],
  feynman: 'Trình bày quy trình 6 bước làm bài văn bản, mỗi bước một lỗi hay gặp và cách tránh.',
  essay: 'Làm trọn một bài thi mẫu với văn bản “Khổng Tử”: phiên âm, dịch nghĩa, chỉ ra 3 cụm từ thuộc 3 loại khác nhau, 3 câu thuộc 3 loại khác nhau.',
  exam: {
    points: ['6 bước: ngắt câu → phiên âm → giải nghĩa từ → dịch nghĩa → (dịch thơ) → phân tích', 'Bẫy âm: 長 trưởng, 為 vi/vị, 說 duyệt, 識 chí, 樂 lạc, 相 tướng/tương, 瞿 Cồ, 廌 Trãi, 閒 nhàn', 'Dịch cụm danh từ từ trung tâm ngữ; bổ sung tỉnh lược ( ); dịch cả khuôn kết cấu cố định', 'Nhận ra hoạt dụng (都華閭, 名昇龍, 熟之) và phản vấn (吾何憂哉)'],
    qs: ['Phiên âm, dịch nghĩa và phân tích ngữ pháp đoạn Bánh chưng / Khổng Tử.']
  },
  readings: ['Văn bản thực hành HN1 (14 bài)', 'Bài tập dịch HN1', 'Lĩnh Nam chích quái — truyện Bánh chưng (bản dịch)']
};

const HV_THUCHANH = {
  id: 'hv-thuchanh', kind: 'lang', short: 'Thực hành', title: 'Thực hành: 14 văn bản và bài tập dịch HN1', sub: 'Bản đồ 14 văn bản thực hành và bài đã phân tích; bốn bài thơ (Điểu minh giản, Đề đô thành nam trang, Vọng nguyệt, Nguyên tiêu); bài thơ Tương giang; luyện dịch câu đoạn 羊 / 人', who: 'Phần VI · Đọc – dịch và thực hành',
  goals: ['Biết mỗi văn bản thực hành đã phân tích ở bài nào để ôn đúng chỗ', 'Phiên âm, dịch nghĩa và phân tích ngữ pháp bốn bài thơ thực hành', 'Dịch nhanh các câu đoạn cơ bản trong bài tập dịch'],
  q: 'Thơ Đường chỉ 20 hoặc 28 chữ — nhưng 人閒桂花落 lại là ví dụ “cụm chủ vị” của bài giảng, 鳴在澗中 là ví dụ “cụm động bổ”. Ngữ pháp trong thơ có khác văn xuôi không?',
  context: '<p>Bài cuối gom toàn bộ phần thực hành: 14 văn bản trong tệp “Văn bản thực hành” và các bài trong “Bài tập dịch HN1”. Mười văn xuôi đã được phân tích trong các bài trước; bài này phân tích <b>bốn bài thơ</b>, bài thơ <b>Tương giang</b>, và cho luyện dịch các <b>câu đoạn</b> (老羊, 幼羊…).</p>',
  lecture: [
    { h: 'Bản đồ 14 văn bản thực hành', html: `<table class="ac-tbl"><tr><th>#</th><th>Văn bản</th><th>Phân tích ở bài</th><th>Trọng tâm ngữ pháp</th></tr>
<tr><td>1</td><td>守株待兔 Thủ chu đãi thố</td><td>Bảng hư từ; Thành phần câu</td><td>而 thuận/nghịch, 因, 其, 為 bị động; câu đơn (ví dụ bài giảng)</td></tr>
<tr><td>2</td><td>刻舟求劍 Khắc chu cầu kiếm</td><td>Câu đơn – phức hợp</td><td>舟已行矣，而劍不行; 不亦…乎</td></tr>
<tr><td>3</td><td>苛政猛於虎 Hà chính mãnh ư hổ</td><td>Câu theo mục đích</td><td>nghi vấn, tỉnh lược, bị động 死於虎, so sánh 猛於虎, kiêm ngữ 使子路問之</td></tr>
<tr><td>4</td><td>孔子 Khổng Tử</td><td>Phương pháp đọc – dịch</td><td>phán đoán, lược chủ ngữ, cụm liên hợp</td></tr>
<tr><td>5</td><td>西湖之事跡 Sự tích Hồ Tây</td><td>Câu theo vị ngữ</td><td>tồn tại, phán đoán 即…也, kiêm ngữ 遣, hoạt dụng 名, 都</td></tr>
<tr><td>6</td><td>枚安暹 Mai An Tiêm</td><td>Câu theo mục đích</td><td>phản vấn 吾何憂哉, câu miêu tả 其味好清, hệ từ 是</td></tr>
<tr><td>7</td><td>山精水精 Sơn Tinh – Thuỷ Tinh</td><td>Tỉnh lược</td><td>lược chủ ngữ/tân ngữ, liên động, 豈</td></tr>
<tr><td>8</td><td>丁先皇 Đinh Tiên Hoàng</td><td>Câu theo vị ngữ</td><td>phán đoán không hệ từ, 為…之始, 都華閭</td></tr>
<tr><td>9</td><td>陳守度 Trần Thủ Độ</td><td>Tỉnh lược</td><td>年七十一, cầu khiến 無煩, cụm C–V 之…者</td></tr>
<tr><td>10</td><td>黎太祖 Lê Thái Tổ</td><td>Câu đơn – phức hợp</td><td>以官職誘之, 起兵於藍山, 無不, 命阮廌作…</td></tr>
<tr><td>11–14</td><td>Điểu minh giản; Đề đô thành nam trang; Vọng nguyệt; Nguyên tiêu</td><td><b>Bài này</b></td><td>cụm chủ vị, động bổ, đảo tân ngữ, 奈若何, hoạt dụng</td></tr></table>
<p>Các ví dụ cụm từ của Bài 6 (bài giảng) phần lớn lấy từ chính các văn bản này: 十二使君, 別村兒童, 清化藍山人, 我國之大英雄, 攻守之計, 看明月, 看詩家, 濟大難, 都華閭, 鳴在澗中, 起兵於藍山, 與兒童戲, 以蘆花前導, 以官職誘…</p>` },
    { h: 'Mẫu trả lời một câu hỏi văn bản', html: `<p><b>Đề mẫu</b>: “Phiên âm, dịch nghĩa bài Vọng nguyệt. Xác định loại cụm từ: 看明月, 從窗隙. Câu 獄中無酒亦無花 thuộc loại câu gì?”</p>
<ol><li><b>Phiên âm</b>: chép đủ 4 câu, đúng âm.</li>
<li><b>Dịch nghĩa</b>: sát từng câu thơ, không thêm ý.</li>
<li><b>Cụm từ</b>: 看明月 — cụm động tân (động từ 看 + tân ngữ 明月; trong 明月 có định ngữ 明 + trung tâm ngữ 月). 從窗隙 — cụm giới tân, đứng trước động từ 看 → làm trạng ngữ.</li>
<li><b>Câu</b>: câu tồn tại (có 無; nơi chốn 獄中 + 無 + 酒/花), câu đơn, vị ngữ gồm hai cụm song song nối bằng 亦.</li></ol>
<p>Mỗi ý: <b>gọi tên + chỉ ra cấu tạo + (ví dụ hoặc dịch)</b>.</p>` }
  ],
  texts: [
    { title: 'Suối chim kêu', src: 'Vương Duy (Đường) · 鳥鳴澗 — Văn bản thực hành số 11', lang: 'zh-TW',
      orig: '人閒桂花落，\n夜靜春山空。\n月出驚山鳥，\n時鳴在澗中。',
      reading: 'Nhân nhàn quế hoa lạc,\nDạ tĩnh xuân sơn không.\nNguyệt xuất kinh sơn điểu,\nThời minh tại giản trung.',
      vi: 'Người nhàn, hoa quế rụng,\nĐêm lặng, núi xuân vắng không.\nTrăng lên làm chim núi giật mình,\nThỉnh thoảng kêu trong khe suối.',
      notes: [['閒 nhàn', 'rảnh rỗi, thong thả (= 閑)'], ['人閒 / 桂花落 / 夜靜 / 春山空', 'bốn cụm chủ vị (ví dụ cụm chủ vị của bài giảng)'], ['驚 kinh', 'sử động: làm cho kinh sợ'], ['山鳥', 'cụm danh từ: chim núi'], ['時 thời', 'danh từ làm trạng ngữ: thỉnh thoảng'], ['鳴在澗中', 'cụm động bổ (ví dụ của bài giảng): kêu ở trong khe'], ['澗 giản', 'khe suối trên núi']],
      guide: ['Hai câu đầu gồm mấy cụm chủ vị?', '驚 trong 月出驚山鳥 là hoạt dụng loại nào?'],
      comment: '<p>Hai câu đầu ghép bốn <b>cụm chủ vị</b> ngắn (人 ‖ 閒, 桂花 ‖ 落, 夜 ‖ 靜, 春山 ‖ 空) — chính là ví dụ “quan hệ chủ vị” của Bài 6. <b>驚山鳥</b> là sử động (trăng làm chim giật mình). <b>鳴在澗中</b> là ví dụ cụm động bổ: thành phần chỉ nơi chốn đứng sau động từ. Cái tĩnh được tả bằng cái động — hoa rơi, chim kêu — mà càng thấy tĩnh.</p>' },
    { title: 'Đề thơ ở trang trại phía nam kinh đô', src: 'Thôi Hộ (Đường) · 題都城南莊 — Văn bản thực hành số 12', lang: 'zh-TW',
      orig: '去年今日此門中，\n人面桃花相映紅。\n人面不知何處去，\n桃花依舊笑春風。',
      reading: 'Khứ niên kim nhật thử môn trung,\nNhân diện đào hoa tương ánh hồng.\nNhân diện bất tri hà xứ khứ,\nĐào hoa y cựu tiếu xuân phong.',
      vi: 'Ngày này năm ngoái, ở trong cửa này,\nMặt người và hoa đào cùng ánh lên sắc hồng.\nMặt người chẳng biết đã đi nơi nao,\nHoa đào vẫn như cũ cười với gió xuân.',
      notes: [['去年今日', 'cụm danh từ làm trạng ngữ thời gian'], ['此門中', 'cụm danh từ chỉ nơi chốn: trong cửa này'], ['人面桃花', 'cụm liên hợp làm chủ ngữ'], ['相 tương', 'phó từ: cùng nhau, lẫn nhau'], ['映紅', 'chiếu ánh sắc hồng'], ['何處去', 'đảo tân ngữ: 何處 (đại từ nghi vấn) đứng trước 去 = 去何處'], ['依舊 y cựu', 'vẫn như cũ'], ['笑春風', 'nhân hoá: cười (với) gió xuân (nhiều bản chép 笑東風)']],
      guide: ['Tìm hiện tượng đảo trang trong bài.', 'Câu 1 và câu 2 có quan hệ ngữ pháp thế nào?'],
      comment: '<p><b>何處去</b> là đảo tân ngữ nghi vấn đúng quy luật (bài Đảo trang): đại từ nghi vấn 何處 đứng trước động từ 去. Câu 1 toàn là trạng ngữ (thời gian + nơi chốn) cho câu 2. Cấu trúc đối chiếu “năm ngoái – năm nay”, “mặt người – hoa đào” làm nên thành ngữ <i>nhân diện đào hoa</i>.</p>' },
    { title: 'Ngắm trăng', src: 'Hồ Chí Minh · 望月 (Ngục trung nhật ký) — Văn bản thực hành số 13', lang: 'zh-TW',
      orig: '獄中無酒亦無花，\n對此良宵奈若何？\n人向窗前看明月，\n月從窗隙看詩家。',
      reading: 'Ngục trung vô tửu diệc vô hoa,\nĐối thử lương tiêu nại nhược hà?\nNhân hướng song tiền khán minh nguyệt,\nNguyệt tòng song khích khán thi gia.',
      vi: 'Trong tù không rượu cũng không hoa,\nTrước đêm đẹp này biết làm thế nào?\nNgười hướng ra trước song ngắm trăng sáng,\nTrăng từ khe cửa ngắm nhà thơ.',
      notes: [['獄中無酒亦無花', 'câu tồn tại (ví dụ của bài giảng)'], ['亦 diệc', 'phó từ: cũng'], ['對此良宵', 'cụm động tân / trạng ngữ: đối trước đêm đẹp này'], ['奈若何 nại nhược hà', 'kết cấu cố định: biết làm thế nào'], ['向窗前', 'cụm giới tân làm trạng ngữ: hướng về trước song'], ['看明月, 看詩家', 'cụm động tân (ví dụ của bài giảng)'], ['從窗隙', 'cụm giới tân làm trạng ngữ: từ khe cửa'], ['詩家 thi gia', 'nhà thơ']],
      guide: ['Câu 3 và câu 4 có cấu trúc ngữ pháp giống nhau thế nào?', 'Xác định kết cấu cố định và loại câu của câu 2.'],
      comment: '<p>Hai câu cuối <b>đối nhau hoàn toàn</b>: Chủ ngữ (人 / 月) + trạng ngữ giới tân (向窗前 / 從窗隙) + cụm động tân (看明月 / 看詩家). Câu 2 là câu nghi vấn dùng kết cấu cố định <b>奈若何</b> (bài giảng: 如何, 若何, 奈何 — làm thế nào), mang sắc thái cảm thán hơn là hỏi.</p>' },
    { title: 'Rằm tháng giêng', src: 'Hồ Chí Minh · 元宵 (1948) — Văn bản thực hành số 14', lang: 'zh-TW',
      orig: '今夜元宵月正圓，\n春江春水接春天。\n煙波深處談軍事，\n夜半歸來月滿船。',
      reading: 'Kim dạ nguyên tiêu nguyệt chính viên,\nXuân giang xuân thuỷ tiếp xuân thiên.\nYên ba thâm xứ đàm quân sự,\nDạ bán quy lai nguyệt mãn thuyền.',
      vi: 'Đêm nay rằm tháng giêng, trăng vừa tròn,\nSông xuân, nước xuân tiếp liền trời xuân.\nNơi sâu thẳm khói sóng, bàn việc quân,\nNửa đêm trở về, trăng đầy thuyền.',
      notes: [['元宵 nguyên tiêu', 'đêm rằm tháng giêng'], ['今夜元宵', 'cụm danh từ làm trạng ngữ thời gian'], ['正 chính', 'phó từ: vừa, đúng lúc'], ['月正圓', 'câu miêu tả (vị ngữ hình dung từ 圓)'], ['春江春水', 'cụm liên hợp làm chủ ngữ'], ['接 tiếp', 'động từ: liền với'], ['煙波深處', 'cụm danh từ (định ngữ 煙波 + 深 + trung tâm ngữ 處) làm trạng ngữ nơi chốn'], ['談軍事', 'cụm động tân'], ['夜半', 'trạng ngữ thời gian'], ['滿 mãn', 'hình dung từ dùng như động từ: đầy (cả) thuyền']],
      guide: ['Đếm số lần chữ 春 xuất hiện và nói tác dụng.', '月滿船 thuộc loại câu gì? 滿 là từ loại gì ở đây?'],
      comment: '<p>Câu 2 điệp ba chữ <b>春</b> trong một cụm chủ vị (春江春水 ‖ 接春天). Câu 3 lược chủ ngữ (người kháng chiến) và có <b>cụm danh từ làm trạng ngữ nơi chốn</b> (煙波深處). <b>月滿船</b>: hình dung từ 滿 mang tân ngữ 船 → dùng như động từ, “trăng đầy thuyền”.</p>' },
    { title: 'Tương giang (bài tập dịch)', src: 'Bài tập dịch HN1 · phần văn bản số 1 — phỏng theo Lý Quý Lan, Tương tư oán và Lý Chi Nghi, Bốc toán tử', lang: 'zh-TW',
      orig: '人道湘江深，\n未抵相思畔。\n江深終有底，\n相思無邊岸。\n\n君在湘江頭，\n我在湘江尾。\n相思不相見，\n同飲湘江水。',
      reading: 'Nhân đạo Tương giang thâm,\nVị để tương tư bạn.\nGiang thâm chung hữu để,\nTương tư vô biên ngạn.\n\nQuân tại Tương giang đầu,\nNgã tại Tương giang vĩ.\nTương tư bất tương kiến,\nĐồng ẩm Tương giang thuỷ.',
      vi: 'Người bảo sông Tương sâu,\nChưa tới bờ của nỗi tương tư.\nSông sâu rốt cuộc còn có đáy,\nTương tư thì không bờ bến.\n\nChàng ở đầu sông Tương,\nThiếp ở cuối sông Tương.\nNhớ nhau mà chẳng thấy nhau,\nCùng uống nước sông Tương.',
      notes: [['道 đạo', 'động từ: nói, bảo'], ['湘江深', 'cụm chủ vị làm tân ngữ của 道'], ['抵 để', 'đến, bằng'], ['畔 bạn', 'bờ'], ['終 chung', 'phó từ: rốt cuộc'], ['底 để', 'đáy (chú ý: 抵 và 底 cùng âm để)'], ['無邊岸', 'câu tồn tại: không có bờ'], ['頭 / 尾', 'đầu (nguồn) / cuối (sông)'], ['相思不相見', '相 phó từ: lẫn nhau; 不 phủ định'], ['同 đồng', 'phó từ: cùng']],
      guide: ['Tìm câu tồn tại, câu miêu tả và cụm chủ vị làm tân ngữ.', 'Hai khổ đối nhau thế nào?'],
      comment: '<p>Khổ đầu là một lập luận so sánh ngầm (sông sâu còn có đáy — tương tư không bờ: tương tư sâu hơn sông). Khổ sau đối xứng <b>君在…頭 / 我在…尾</b> (câu tự thuật, 在 làm động từ “ở”), rồi khép bằng nghịch lý: không gặp mà cùng uống một dòng nước. Lưu ý <b>人道湘江深</b>: tân ngữ của 道 là cả cụm chủ vị 湘江 ‖ 深.</p>' }
  ],
  concepts: [
    { id: 'thuchanh14', han: '實踐文本', term: '14 văn bản thực hành HN1', def: 'Văn xuôi: Thủ chu đãi thố, Khắc chu cầu kiếm, Hà chính mãnh ư hổ, Khổng Tử, Sự tích Hồ Tây, Mai An Tiêm, Sơn Tinh – Thuỷ Tinh, Đinh Tiên Hoàng, Trần Thủ Độ, Lê Thái Tổ. Thơ: Điểu minh giản, Đề đô thành nam trang, Vọng nguyệt, Nguyên tiêu. Ví dụ ngữ pháp của bài giảng lấy chủ yếu từ các văn bản này.', ex: '人閒桂花落 (cụm chủ vị); 鳴在澗中 (động bổ); 看明月 (động tân).', counter: 'Học ngữ pháp tách rời văn bản.', rel: ['dich-pp', 'doanngu', 'cau-vingu'] }
  ],
  drills: [
    { t: 'mcq', ch: '人閒', q: '人閒, 桂花落, 夜靜, 春山空 là ví dụ bài giảng dùng cho:', o: ['Cụm liên hợp', 'Cụm chủ vị', 'Cụm động bổ', 'Cụm danh từ'], a: 1, why: 'Quan hệ chủ vị.' },
    { t: 'mcq', ch: '鳴在澗中', q: '鳴在澗中 là:', o: ['Cụm động tân', 'Cụm động bổ', 'Cụm trạng trung', 'Cụm chủ vị'], a: 1, why: 'Ví dụ cụm động bổ của bài giảng.' },
    { t: 'mcq', ch: '驚山鳥', q: '月出驚山鳥 — 驚 là:', o: ['Hình dung từ làm định ngữ', 'Sử động: làm cho (chim) giật mình', 'Danh từ', 'Ý động'], a: 1, why: 'Trăng làm chim kinh sợ.' },
    { t: 'mcq', ch: '何處去', q: '人面不知何處去 — 何處去 là:', o: ['Định ngữ hậu trí', 'Đảo tân ngữ nghi vấn (= 去何處)', 'Bị động', 'Không đảo'], a: 1, why: 'Đại từ nghi vấn làm tân ngữ đứng trước động từ.' },
    { t: 'mcq', ch: '從窗隙', q: '月從窗隙看詩家 — 從窗隙 là:', o: ['Bổ ngữ', 'Cụm giới tân làm trạng ngữ (trước Đgt)', 'Tân ngữ', 'Chủ ngữ'], a: 1, why: 'Đứng trước 看.' },
    { t: 'mcq', ch: '月滿船', q: '月滿船 — 滿 là:', o: ['Hình dung từ làm định ngữ', 'Hình dung từ dùng như động từ: đầy (thuyền)', 'Phó từ', 'Danh từ'], a: 1, why: 'Có tân ngữ 船.' },
    { t: 'tr', src: '有一老羊，二幼羊。', rd: 'Hữu nhất lão dương, nhị ấu dương.', a: 'Có một con dê già, hai con dê non.', why: 'Câu tồn tại; cụm danh từ số từ + định ngữ + trung tâm ngữ.' },
    { t: 'tr', src: '幼羊在老羊之左。', rd: 'Ấu dương tại lão dương chi tả.', a: 'Con dê non ở bên trái con dê già.', why: '在: ở; 老羊之左: phía trái của dê già.' },
    { t: 'tr', src: '一老羊，二幼羊，是為三羊。', rd: 'Nhất lão dương, nhị ấu dương, thị vi tam dương.', a: 'Một con dê già, hai con dê non, đó là ba con dê.', why: '是: đại từ “đó”; 為: là.' },
    { t: 'tr', src: '羊血，羊肉，羊皮，羊毛，皆可用。', rd: 'Dương huyết, dương nhục, dương bì, dương mao, giai khả dụng.', a: 'Máu dê, thịt dê, da dê, lông dê, đều có thể dùng được.', why: 'Cụm liên hợp làm chủ ngữ; 皆 phó từ phạm vi.' },
    { t: 'tr', src: '此人有大才；身小而力大。', rd: 'Thử nhân hữu đại tài; thân tiểu nhi lực đại.', a: 'Người này có tài lớn; thân hình nhỏ mà sức lực lớn.', why: '而 nối hai cụm chủ vị (chuyển ngoặt).' },
    { t: 'tr', src: '老羊去而不反。', rd: 'Lão dương khứ nhi bất phản.', a: 'Con dê già đi mà không trở lại.', why: '反 = 返: trở về.' },
    { t: 'tr', src: '此人是無用之人。', rd: 'Thử nhân thị vô dụng chi nhân.', a: 'Người này là người vô dụng.', why: '是 hệ từ; cụm danh từ có 之.' },
    { t: 'tr', src: '可用此人之力，不可用此人之才。', rd: 'Khả dụng thử nhân chi lực, bất khả dụng thử nhân chi tài.', a: 'Có thể dùng sức của người này, không thể dùng tài của người này.', why: '可 năng nguyện; dịch trung tâm ngữ trước.' }
  ],
  socra: ['Chọn một văn bản trong 14 bài, mình ra đề mẫu (phiên âm, dịch, 3 câu hỏi ngữ pháp) để bạn làm.', 'Ngữ pháp thơ Đường khác văn xuôi ở chỗ nào (tỉnh lược, đối, đảo)?'],
  feynman: 'Chọn một bài thơ trong 4 bài, giảng lại toàn bộ: phiên âm, dịch nghĩa, mọi cụm từ và loại câu.',
  essay: 'Làm bài thi mẫu với “Vọng nguyệt”: phiên âm, dịch nghĩa, dịch thơ (lục bát hoặc thất ngôn), phân tích cấu trúc đối của hai câu cuối.',
  exam: {
    points: ['Thuộc phiên âm và dịch nghĩa 14 văn bản; biết văn bản nào minh hoạ hiện tượng ngữ pháp nào', 'Điểu minh giản: cụm chủ vị (人閒…), sử động 驚, động bổ 鳴在澗中', 'Đề đô thành nam trang: đảo tân ngữ 何處去, 相 phó từ', 'Vọng nguyệt: câu tồn tại, 奈若何, giới tân làm trạng ngữ, đối 看明月 / 看詩家', 'Nguyên tiêu: điệp 春, 煙波深處 trạng ngữ, 滿 dùng như động từ', 'Trả lời: gọi tên + chỉ cấu tạo + ví dụ/dịch'],
    qs: ['Phiên âm, dịch nghĩa một bài thơ trong 4 bài; xác định loại cụm từ và loại câu được chỉ định.', 'Dịch các câu đoạn: 有一老羊，二幼羊 / 可用此人之力，不可用此人之才…']
  },
  readings: ['Văn bản thực hành HN1 (14 bài)', 'Bài tập dịch HN1', 'Đường thi (bản dịch Tản Đà, Trần Trọng Kim) để đối chiếu dịch thơ', 'Hồ Chí Minh, Ngục trung nhật ký']
};

const ACAD_HANVAN = {
  format: 'chutchi-course@1', id: 'han-van', field: 'Hán Nôm', icon: '📜', color: '#ffe680',
  title: 'Cơ sở Hán văn cổ',
  desc: 'Chuẩn bị cho môn Cơ sở Hán Nôm (phần Hán văn cổ): chữ Hán, từ vựng văn ngôn, ngữ pháp (từ loại, hư từ, cú pháp), đọc – dịch văn bản cổ. 32 bài, soạn dần theo tiến độ trên lớp.',
  intro: '<p>Khoá dựng theo khung chung của môn Cơ sở Hán Nôm, kết hợp ghi chép trên lớp. Thuật ngữ theo giáo trình Việt Nam (văn/tự, thực từ/hư từ, tự động từ/tha động từ, phần đề/phần thuyết, nòng cốt câu…).</p><p>Mỗi bài: mục tiêu · bài giảng · văn bản (nguyên văn, âm Hán Việt, chú thích, lời bình) · thẻ chữ & từ (có tập viết theo thứ tự nét) · luyện tập (trắc nghiệm, dịch câu có AI chấm) · hỏi gia sư · tự dịch & tự giảng lại.</p>',
  parts: [
    { title: 'Phần I · Chữ Hán', lessons: [
      HV_KHAIQUAT,
      HV_LUCTHU1,
      HV_LUCTHU2,
      HV_BOTHU,
      HV_AMHV] },
    { title: 'Phần II · Từ vựng văn ngôn', lessons: [
      HV_TUTU,
      HV_DONDAAM,
      HV_NGHIA,
      HV_TULOAI] },
    { title: 'Phần III · Ngữ pháp từ loại: thực từ', lessons: [
      HV_DANHTU,
      HV_DONGTU,
      HV_HINHDUNG,
      HV_SOLUONG,
      HV_DAITU,
      HV_HOATDUNG] },
    { title: 'Phần IV · Ngữ pháp hư từ', lessons: [
      HV_PHOTU,
      HV_GIOITU,
      HV_LIENTU,
      HV_TROTU,
      HV_NGUKHI,
      HV_BANGTRA] },
    { title: 'Phần V · Ngữ pháp câu (cú pháp)', lessons: [
      HV_THANHPHAN,
      HV_DOANNGU,
      HV_CAUPHUC,
      HV_CAUVINGU,
      HV_CAUMUCDICH,
      HV_TINHLUOC,
      HV_DAOTRANG,
      HV_PHUDINH,
      HV_CODINH] },
    { title: 'Phần VI · Đọc – dịch văn bản cổ', lessons: [
      HV_PHUONGPHAP,
      HV_THUCHANH] }
  ]
};


/* =====================================================================
   BỔ SUNG theo bài giảng trên lớp (8/12): HƯ TỪ THƯỜNG DÙNG — thứ tự cô dạy:
   1) Phó từ  2) Trợ từ  3) Liên từ  4) Giới từ
   Ví dụ lấy theo slide của cô (trích văn cổ ngắn); phần giải thích tự soạn.
   ===================================================================== */
HV_PHOTU.lecture.push(
  { h: '🏫 Theo bài cô: phó từ mức độ — thêm ví dụ', html: `<p>Phó từ mức độ biểu thị tính chất/hành động ở mức nào. Các câu cô chiếu (đều đứng <b>trước</b> động từ/hình dung từ, làm trạng ngữ):</p>
<table class="ac-tbl"><tr><th>Câu</th><th>Phó từ</th><th>Dịch</th></tr>
<tr><td>朕<b>甚</b>痛之，不得不改 (Thiên đô chiếu)</td><td>甚 thậm: rất</td><td>Trẫm rất đau xót, không thể không dời đổi</td></tr>
<tr><td>萬物<b>極</b>繁阜之風 (Thiên đô chiếu)</td><td>極 cực: rất mực</td><td>muôn vật sinh trưởng rất mực tốt tươi</td></tr>
<tr><td>士氣以之<b>益</b>增 (Bình Ngô đại cáo)</td><td>益 ích: càng</td><td>khí dũng của quân sĩ lại càng tăng</td></tr>
<tr><td>播告遐邇，<b>咸</b>使聞之 (Bình Ngô đại cáo)</td><td>咸 hàm: đều</td><td>xa gần bá cáo, ai nấy đều nghe</td></tr>
<tr><td>風雨<b>驟</b>至 (Âu Dương Tu, Thu thanh phú)</td><td>驟 sậu: đột nhiên</td><td>mưa gió đột nhiên kéo đến</td></tr>
<tr><td>余聞而<b>愈</b>悲 (Liễu Tông Nguyên, Bộ xà giả thuyết)</td><td>愈 dũ: càng</td><td>ta nghe mà càng buồn</td></tr></table>
<p><b>Lưu ý khi xếp nhóm</b>: trên slide cô gom cả 咸 và 驟 vào “ví dụ” của bài mức độ; về nghĩa, 咸 = <b>đều</b> (nhóm phạm vi toàn thể), 驟 = <b>đột nhiên</b> (nhóm tình thái – thời gian). Khi thi nên ghi rõ nghĩa trong câu chứ đừng chỉ dựa vào tên nhóm. Cặp <b>益 / 愈</b> đều là “càng”, hay đi sau chữ chỉ sự việc đã nêu (以之益… / 聞而愈…).</p>` },
  { h: '🏫 Theo bài cô: phó từ thời gian — quá khứ và tương lai', html: `<p><b>Quá khứ</b> — biểu thị động tác <b>đã xảy ra</b>: 曾 tằng (đã từng), 嘗 thường (từng, đã từng), 已 dĩ, 以 dĩ, 既 kí (đã).</p>
<ul><li>西京<b>既</b>為我有 (Bình Ngô đại cáo) — Tây Kinh <b>đã</b> thuộc về ta.</li>
<li>士氣<b>以</b>之益增，軍聲<b>以</b>之大振 — cô xếp 以 vào nhóm “đã” (= 已): sĩ khí đã hăng, thanh thế của quân lại mạnh. <i>Lưu ý: nhiều bản dịch hiểu 以之 là “nhờ đó, vì thế”; theo cách cô giảng ở lớp thì 以 ở đây là phó từ chỉ quá khứ — nên ghi cả hai cách hiểu trong ghi chú.</i></li>
<li>山川之封域<b>既</b>殊 — núi sông bờ cõi <b>đã</b> chia.</li></ul>
<p><b>Tương lai / sắp tới</b> — biểu thị động tác sắp xảy ra hoặc nối tiếp ngay: 將 tương (sẽ), 且 thả (sắp), 垂 thuỳ (sắp sửa, gần), 遽 cự (vội vàng), 乃 nãi (bèn), 輒 triếp (rồi, bèn).</p>
<ul><li>苟有便<b>輒</b>改 (Thiên đô chiếu) — nếu thấy thuận lợi thì <b>bèn</b> dời đổi.</li>
<li>功敗<b>垂</b>成 (thành ngữ) — việc thất bại <b>khi sắp</b> thành công.</li></ul>
<table class="ac-tbl"><tr><th>Nhóm</th><th>Phó từ</th><th>Nghĩa</th></tr>
<tr><td>Quá khứ</td><td>曾 嘗 已 以 既</td><td>đã (từng)</td></tr>
<tr><td>Tương lai gần</td><td>將 且 垂</td><td>sẽ, sắp, sắp sửa</td></tr>
<tr><td>Tiếp nối ngay</td><td>遽 乃 輒</td><td>vội, bèn, liền</td></tr></table>
<p><b>Mẹo nhớ</b>: 已/既 = “xong rồi”; 將/且/垂 = “sắp”; 乃/輒 = “thế rồi (bèn)”. Đừng nhầm <b>且</b> phó từ (sắp) với <b>且</b> liên từ (vừa… vừa; vả lại) — xem bài Liên từ.</p>` },
  { h: '🏫 Theo bài cô: phó từ phạm vi — toàn thể, lặp lại, hạn chế', html: `<p><b>Phạm vi toàn thể</b> (đều, tất cả):</p>
<table class="ac-tbl"><tr><th>Chữ</th><th>Nghĩa</th><th>Chữ</th><th>Nghĩa</th></tr>
<tr><td>皆 giai</td><td>đều</td><td>畢 tất</td><td>đều, tất thảy</td></tr>
<tr><td>盡 tận</td><td>tận cùng, hết cả</td><td>各 các</td><td>đều (mỗi bên)</td></tr>
<tr><td>悉 tất</td><td>tất cả, đều</td><td>共 cộng</td><td>tổng cộng</td></tr>
<tr><td>俱 câu</td><td>đều</td><td>齊 tề</td><td>tất thảy</td></tr>
<tr><td>凡 phàm</td><td>toàn bộ, phàm là</td><td>備 bị</td><td>đều, tất thảy</td></tr></table>
<ul><li>諸將交首虜，休，<b>畢</b>賀 (Sử ký, Hoài Âm Hầu liệt truyện) — các tướng dâng thủ cấp và tù binh, xong rồi, <b>đều</b> chúc mừng.</li>
<li>陳勝王，<b>凡</b>六月 (Sử ký, Trần Thiệp thế gia) — Trần Thắng xưng vương, <b>tất thảy</b> được sáu tháng.</li></ul>
<p><b>Phạm vi lặp lại</b> (nhiều lần, liên tiếp): 屢 lũ (thường, luôn), 連 liên (liên tiếp), 數 sổ (vài lần, nhiều lần), 亟 cức (luôn luôn), 頻 tần (tần tần: luôn luôn), 仍 nhưng (luôn), 薦 tiến (luôn luôn), 洊 tiến (lần nữa).</p>
<ul><li>亟請于武公 (Tả truyện) — <b>nhiều lần</b> xin với Vũ công.</li></ul>
<p><b>Phạm vi hạn chế</b> (đại khái, gộp cả): 約 ước, 率 suất (đại khái), 慮 lự (gộp cả, gồm cả)… — đối với nhóm “chỉ” (唯 獨 但 徒 特) đã học ở phần trước.</p>
<p><b>Cách phân biệt nhanh</b>: toàn thể → hỏi “<i>ai/cái gì đều…</i>”; lặp lại → hỏi “<i>bao nhiêu lần</i>”; hạn chế → hỏi “<i>chỉ/đại khái bao nhiêu</i>”. Phó từ nào cũng đứng <b>trước</b> động từ.</p>` }
);
HV_PHOTU.concepts.push(
  { id: 'pt-thoigian', han: '時間副詞', term: 'Phó từ thời gian', def: 'Phó từ biểu thị thời điểm của động tác: quá khứ (曾 嘗 已 以 既 — đã), tương lai/sắp (將 且 垂 — sẽ, sắp), tiếp nối ngay (遽 乃 輒 — vội, bèn, liền).', ex: '西京既為我有; 功敗垂成; 苟有便輒改.', counter: '且 phó từ (sắp) khác 且 liên từ (vừa… vừa).', rel: ['photu', 'pt-phamvi'] },
  { id: 'pt-lap', han: '重複副詞', term: 'Phó từ chỉ sự lặp lại', def: 'Biểu thị động tác lặp lại nhiều lần hay liên tiếp: 屢 連 數 亟 頻 仍 薦 洊.', ex: '亟請于武公 — nhiều lần xin với Vũ công.', counter: 'Khác phạm vi toàn thể (皆 盡…) trả lời “bao nhiêu lần”, không phải “ai đều”.', rel: ['photu', 'pt-phamvi'] }
);
HV_PHOTU.drills.push(
  { t: 'mcq', ch: '驟', q: '風雨驟至 — 驟 nghĩa là:', o: ['đột nhiên', 'dần dần', 'càng', 'đều'], a: 0, why: '驟 sậu: bất chợt, đột nhiên.' },
  { t: 'mcq', ch: '垂', q: '功敗垂成 — 垂 nghĩa là:', o: ['sắp, gần', 'đã', 'mỗi lần', 'chỉ'], a: 0, why: '垂 thuỳ: sắp sửa; “thất bại khi sắp thành công”.' },
  { t: 'mcq', ch: '既', q: '西京既為我有 — 既 là:', o: ['đã (quá khứ)', 'sẽ (tương lai)', 'chỉ', 'không'], a: 0, why: '既 kí: đã.' },
  { t: 'mcq', ch: '凡', q: '陳勝王，凡六月 — 凡 nghĩa là:', o: ['tất thảy, tổng cộng', 'ít nhất', 'mỗi lần', 'vừa mới'], a: 0, why: '凡 phàm (trong ví dụ): tất thảy, tổng cộng.' },
  { t: 'mcq', q: '屢, 連, 數, 亟, 頻 thuộc nhóm phó từ nào?', o: ['Lặp lại (nhiều lần)', 'Phạm vi toàn thể', 'Phủ định', 'Khiêm kính'], a: 0, why: 'Biểu thị động tác lặp lại/liên tiếp.' },
  { t: 'mcq', ch: '愈', q: '余聞而愈悲 — 愈 nghĩa là:', o: ['càng', 'đã', 'chỉ', 'sắp'], a: 0, why: '愈 dũ: càng (mức độ tăng dần).' },
  { t: 'mcq', ch: '輒', q: '苟有便輒改 — 輒 nghĩa là:', o: ['bèn, liền', 'chẳng bao giờ', 'rất', 'chỉ'], a: 0, why: '輒 triếp: rồi, bèn — hành động nối tiếp ngay.' },
  { t: 'mcq', q: 'Trong nhóm “phạm vi toàn thể”, chữ nào KHÔNG thuộc?', o: ['皆', '悉', '俱', '嘗'], a: 3, why: '嘗 thường: từng (thời gian quá khứ).' }
);

/* ---------- Giới từ (cô dạy cuối cùng, sau Liên từ) ---------- */
HV_GIOITU.lecture.push(
  { h: '🏫 Theo bài cô: khái niệm và phân nhóm giới từ', html: `<p><b>Khái niệm</b>: giới từ <b>nối giữa động từ và đối tượng mà động tác hướng vào nhắm</b>, biểu thị các quan hệ về <b>thời gian, địa điểm, phương tiện, nguyên nhân, mục đích</b> và quan hệ giữa động từ với đối tượng.</p>
<table class="ac-tbl"><tr><th>Nhóm quan hệ</th><th>Giới từ</th></tr>
<tr><td>Thời gian (của hành động)</td><td>以 dĩ, 於 ư, 于 vu, 乎 hồ</td></tr>
<tr><td>Địa điểm, hướng của hành động</td><td>於 ư, 于 vu, 乎 hồ</td></tr>
<tr><td>Công cụ, phương tiện (dùng, lấy, bằng)</td><td>於, 以 dĩ, 將 tương, 用 dụng</td></tr>
<tr><td>Nguyên nhân (vì, lấy, bằng)</td><td>以 dĩ, 為 vi</td></tr>
<tr><td>Quan hệ (cho, đối với, cùng với)</td><td>於, 于, 乎, 與 dữ (slide còn ghi thêm 都 đô, 那 na — dùng hiếm, thiên về văn bạch thoại)</td></tr>
<tr><td>So sánh</td><td>於/于 (美於徐公), 以 dĩ, 之 chi (theo slide)</td></tr></table>
<p><b>Cách dùng bảng</b>: một giới từ có thể xuất hiện ở <b>nhiều nhóm</b> (於 vừa chỉ nơi chốn, vừa chỉ đối tượng, vừa so sánh, vừa bị động…). Muốn biết nó mang nghĩa nào thì nhìn <b>từ đi sau</b> (danh từ nơi chốn? người? tính từ?) và <b>từ đi trước</b> (động từ hay hình dung từ).</p>` },
  { h: '🏫 Theo bài cô: 以 và 與 — ví dụ và cái bẫy liên từ/giới từ', html: `<p><b>以</b> biểu thị cái dùng để dựa vào mà hành động: <i>dùng, lấy, đem, nhờ vào, căn cứ vào, cho là, theo, nói về, với tư cách là…</i></p>
<ul><li><b>以</b>身翼蔽沛公 (Sử ký) — <b>dùng</b> thân mình che chắn cho Bái Công.</li>
<li>朕欲因此地利<b>以</b>定厥居，卿等<b>以</b>為何如？ (Thiên đô chiếu) — trẫm muốn nhân nơi đất tốt <b>dựa vào đó</b> mà định chỗ ở; các khanh <b>cho là</b> thế nào? (以為 = cho là)</li></ul>
<p><b>與</b> biểu thị đối tượng liên quan đến hành động: <i>với, cùng với, thay, vì, cho…</i> Trong Hán văn cổ rất dễ nhầm giữa liên từ và giới từ:</p>
<table class="ac-tbl"><tr><th>Câu</th><th>Dịch</th><th>與 là</th></tr>
<tr><td>余<b>與</b>汝等…</td><td>ta <b>cùng</b> các ngươi…</td><td><b>liên từ</b> (nối hai danh từ ngang hàng: ta – các ngươi)</td></tr>
<tr><td>漢王<b>與</b>義帝發喪</td><td>Hán vương báo và làm tang <b>cho</b> Nghĩa đế</td><td><b>giới từ</b> (đối tượng của hành động 發喪)</td></tr></table>
<p><b>Mẹo</b>: thử bỏ 與 cùng danh từ sau nó — nếu câu vẫn còn chủ ngữ + vị ngữ trọn vẹn, và danh từ đó chỉ là đối tượng phụ → giới từ; nếu hai danh từ cùng làm chủ ngữ ngang hàng → liên từ.</p>` },
  { h: '🏫 Theo bài cô: 于 / 於 / 乎 — sáu cách dùng', html: `<table class="ac-tbl"><tr><th>#</th><th>Cách dùng (dịch)</th><th>Ví dụ</th></tr>
<tr><td>1</td><td>Chỉ nơi chốn / thời gian: <i>ở, tại, vào lúc</i></td><td>常安厥邑<b>于</b>茲 — hằng định cư ở đây<br>況余與汝等生<b>於</b>擾攘之秋，長<b>於</b>艱難之際 — huống chi ta cùng các ngươi sinh ra giữa buổi nhiễu nhương, lớn lên trong lúc gian nan</td></tr>
<tr><td>2</td><td>Chỉ đối tượng của động tác: <i>với, đối với</i></td><td>亟請<b>于</b>武公 — nhiều lần xin với Vũ công</td></tr>
<tr><td>3</td><td>Chỉ xu hướng của động tác: <i>cho…</i></td><td>或戀妻子以私<b>于</b>己 — hoặc quyến luyến vợ con, lấy điều riêng cho mình</td></tr>
<tr><td>4</td><td>Chỉ đối tượng được trần thuật: <i>về, mà…</i></td><td>今寇眾我寡，難<b>於</b>持久 — nay quân giặc đông, ta ít, khó giữ được về lâu dài</td></tr>
<tr><td>5</td><td>Chỉ đối tượng so sánh: <i>so với, hơn</i></td><td>美<b>於</b>徐公 — đẹp hơn Từ Công</td></tr>
<tr><td>6</td><td>Trong câu bị động, chỉ kẻ chủ động: <i>bị, bởi</i></td><td>兵破<b>於</b>陳涉，地奪<b>於</b>劉氏 — quân binh bị Trần Thiệp đánh tan, đất đai bị họ Lưu đoạt mất</td></tr></table>
<p><b>Nhớ nhanh</b>: động từ chỉ di chuyển/tồn tại + <b>於</b> → nơi chốn; hình dung từ + <b>於</b> → so sánh; động từ chịu tác động + <b>於</b> + người → bị động. Ba chữ 于/於/乎 trong các cách dùng này <b>có thể thay nhau</b> (乎 hay gặp ở văn cổ trước Hán).</p>` },
  { h: '🏫 Theo bài cô: 為 làm giới từ — ba cách dùng', html: `<ol><li><b>Chỉ nguyên nhân hoặc đối tượng được thay thế</b> — dịch <i>cho, vì</i>:<br>于是<b>為</b>長安君約車百乘至于齊 — bèn chuẩn bị một trăm cỗ xe <b>cho</b> Trường An Quân sang làm con tin ở nước Tề (為 = đối tượng được thay thế: “cho”).<br>天行有常，不<b>為</b>堯存，不<b>為</b>桀亡 (Tuân Tử) — đạo trời có quy luật, <b>không vì</b> vua Nghiêu mà còn, <b>không vì</b> vua Kiệt mà mất (為 = nguyên nhân: “vì”).</li>
<li><b>Đứng trước động từ trong câu bị động</b>, biểu thị ý bị động — <i>bị</i>:<br>厚者<b>為</b>戮，薄者見疑 — kẻ tội nặng thì <b>bị</b> giết, kẻ tội nhẹ thì bị nghi ngờ.</li>
<li><b>Kết hợp với 所</b> tạo kết cấu <b>為 + kẻ chủ động + 所 + động từ</b> (bị bởi…):<br>今不速往，恐<b>為</b>操<b>所</b>先 (Tam quốc chí) — nay không đi gấp, e <b>bị</b> Tào Tháo <b>chiếm trước</b>. (先 vốn là hình dung từ, ở đây chuyển loại thành động từ.)</li></ol>
<p><b>Mẹo</b>: gặp 為 trước một danh từ rồi mới tới động từ, đừng vội dịch “làm”; thử hai nghĩa <b>vì/cho</b> (giới từ) và <b>bị</b> (nếu có 所 hoặc chủ thể chịu tác động).</p>` }
);
HV_GIOITU.concepts.push(
  { id: 'gt-nhom', han: '介詞分類', term: 'Phân nhóm giới từ theo quan hệ', def: 'Giới từ nối động từ với đối tượng và biểu thị quan hệ: thời gian, địa điểm/hướng, công cụ/phương tiện, nguyên nhân, đối tượng liên quan, so sánh. Một giới từ có thể thuộc nhiều nhóm.', ex: '以身翼蔽沛公 (công cụ); 美於徐公 (so sánh); 為長安君約車 (đối tượng thay thế).', counter: 'Liên từ nối ngang hàng (與 liên từ: 余與汝等) khác giới từ.', rel: ['gioitu', 'gt-yu', 'gt-yi'] },
  { id: 'gt-wei', han: '為', term: 'Giới từ 為', def: 'Ba cách dùng: (1) “cho, vì” — đối tượng thay thế hoặc nguyên nhân; (2) đứng trước động từ biểu thị bị động “bị”; (3) kết cấu 為 + kẻ chủ động + 所 + động từ.', ex: '不為堯存; 厚者為戮; 恐為操所先.', counter: '為 còn là động từ “làm/là” và có thể là trợ từ nghi vấn.', rel: ['gioitu', 'gt-nhom'] }
);
HV_GIOITU.drills.push(
  { t: 'mcq', ch: '於', q: '美於徐公 — 於 biểu thị:', o: ['So sánh: hơn', 'Bị động', 'Nơi chốn', 'Thời gian'], a: 0, why: 'Hình dung từ + 於 → so sánh.' },
  { t: 'mcq', ch: '於', q: '兵破於陳涉 — 於 biểu thị:', o: ['Bị động: bởi', 'So sánh', 'Nơi chốn', 'Phương tiện'], a: 0, why: 'Động từ chịu tác động + 於 + kẻ chủ động → bị động.' },
  { t: 'mcq', ch: '與', q: '漢王與義帝發喪 — 與 là:', o: ['Giới từ: cho', 'Liên từ: và', 'Trợ từ', 'Phó từ'], a: 0, why: 'Nghĩa: làm tang cho Nghĩa đế — 與 chỉ đối tượng hành động.' },
  { t: 'mcq', ch: '與', q: '余與汝等 — 與 là:', o: ['Liên từ: cùng, và', 'Giới từ: cho', 'Phó từ', 'Đại từ'], a: 0, why: 'Nối hai đại từ ngang hàng: ta – các ngươi.' },
  { t: 'mcq', ch: '為', q: '天行有常，不為堯存 — 為 nghĩa là:', o: ['vì', 'làm', 'bị', 'là'], a: 0, why: '為 chỉ nguyên nhân: không vì vua Nghiêu mà còn.' },
  { t: 'mcq', ch: '為', q: '恐為操所先 — kết cấu này diễn đạt:', o: ['Bị động: bị Tào Tháo chiếm trước', 'Chủ động: Tào Tháo làm trước', 'Phủ định', 'Nghi vấn'], a: 0, why: '為 + kẻ chủ động + 所 + Đgt = bị…' },
  { t: 'mcq', ch: '以', q: '以身翼蔽沛公 — 以 nghĩa là:', o: ['dùng, lấy', 'vì', 'để', 'và'], a: 0, why: '以 + danh từ + động từ: dùng cái đó để làm.' },
  { t: 'mcq', ch: '於', q: '今寇眾我寡，難於持久 — 於 nghĩa là:', o: ['về, mà (đối tượng trần thuật)', 'bị', 'hơn', 'ở'], a: 0, why: '難於持久: khó về việc giữ lâu.' }
);

/* ---------- Liên từ ---------- */
HV_LIENTU.lecture.push(
  { h: '🏫 Theo bài cô: bảng liên từ và quan hệ biểu thị', html: `<p><b>Khái niệm</b>: liên từ là những từ có nhiệm vụ <b>nối liền</b> từ với từ, nhóm từ với nhóm từ, phân câu với phân câu. Chức năng nối của liên từ <b>hoàn toàn khác giới từ</b> (giới từ nối động từ với đối tượng của nó).</p>
<table class="ac-tbl"><tr><th>Liên từ</th><th>Dịch là</th><th>Quan hệ biểu thị</th></tr>
<tr><td>而 nhi</td><td>và, mà, nhưng, rồi thì, thì, liền</td><td>ngang hàng, chuyển triết, kéo theo, chính phụ</td></tr>
<tr><td>且 thả</td><td>và, vả lại, hơn nữa, hay là, vừa… vừa</td><td>ngang hàng, tiến triển, lựa chọn</td></tr>
<tr><td>以 dĩ</td><td>để, và, mà, vì</td><td>nguyên nhân, mục đích, kết quả</td></tr>
<tr><td>則 tắc</td><td>thì, bèn, nếu… thì, nhưng rồi</td><td>kéo theo, chuyển triết, điều kiện</td></tr>
<tr><td>即 tức</td><td>thì, nếu, đã</td><td>kéo theo, giả thiết, nhượng bộ</td></tr>
<tr><td>因 nhân</td><td>rồi thì, thế rồi, vì</td><td>nguyên nhân</td></tr>
<tr><td>抑 ức</td><td>hay là, nhưng, chẳng qua</td><td>chuyển triết</td></tr>
<tr><td>況 huống</td><td>huống chi là, huống chi</td><td>chuyển triết (tăng tiến)</td></tr>
<tr><td>若 nhược</td><td>nếu (ghép thành 若夫)</td><td>chuyển hướng, giả thiết</td></tr>
<tr><td>如 như</td><td>nếu (ghép thành 如令, 如使)</td><td>giả thiết</td></tr>
<tr><td>微 vi</td><td>nếu không có, nếu không là</td><td>giả thiết phủ định</td></tr>
<tr><td>縱 túng</td><td>dù, cho dù, dù rằng (ghép thành 即令, 縱令)</td><td>nhượng bộ</td></tr></table>` },
  { h: '🏫 Theo bài cô: mười ví dụ về liên từ', html: `<table class="ac-tbl"><tr><th>Câu</th><th>Liên từ</th><th>Dịch</th></tr>
<tr><td>敬<b>而</b>遠之</td><td>而: và (ngang hàng)</td><td>(với quỷ thần thì phải) kính cẩn <b>và</b> xa nó</td></tr>
<tr><td>行<b>且</b>歌曰</td><td>且: vừa… vừa</td><td><b>vừa</b> đi <b>vừa</b> hát rằng</td></tr>
<tr><td>人見其靈異，立祠<b>以</b>奉事之</td><td>以: để (mục đích)</td><td>người ta thấy (hòn đá ấy) linh thiêng, lập đền <b>để</b> thờ nó</td></tr>
<tr><td>身有所恐懼<b>則</b>不得其正</td><td>則: nếu… thì</td><td>(nếu) có chỗ sợ hãi <b>thì</b> sẽ không ngay thẳng</td></tr>
<tr><td>見頭上有大痕，<b>因</b>問之</td><td>因: vì thế, rồi</td><td>(anh) nhìn thấy trên đầu (em) có vết sẹo lớn, <b>vì thế</b> mới hỏi em</td></tr>
<tr><td><b>況</b>余與汝等</td><td>況: huống chi</td><td><b>huống chi</b> ta cùng các ngươi</td></tr>
<tr><td>公子<b>若</b>返晉國，則何以報不穀？</td><td>若: nếu</td><td><b>nếu như</b> công tử trở về Tấn thì lấy gì báo đền ta?</td></tr>
<tr><td><b>如令</b>子當高帝時</td><td>如令: nếu như</td><td><b>nếu như</b> ông sống ở thời Cao Đế</td></tr>
<tr><td><b>微</b>禹，吾其魚乎！</td><td>微: nếu không có</td><td><b>nếu không có</b> vua Vũ thì ta biến thành cá chắc?</td></tr>
<tr><td>吾<b>縱</b>生無益於人</td><td>縱: dù</td><td>ta <b>dù</b> có sống cũng chẳng ích gì cho người</td></tr></table>
<p><b>Nhóm theo quan hệ để nhớ</b>: <b>giả thiết</b> (若 如 即 微 — nếu), <b>nhượng bộ</b> (縱 即 — dù), <b>chuyển triết</b> (而 抑 況), <b>nguyên nhân – kết quả</b> (因 以 則), <b>ngang hàng/tiến triển</b> (而 且).</p>
<p><b>Cặp dễ nhầm</b>: 微 trong 微禹 là liên từ “nếu không có”, còn 微 làm hình dung từ nghĩa “nhỏ bé”. 即 có thể là liên từ (giả thiết/nhượng bộ) hoặc động từ “chính là”. Cứ xem <b>vị trí đầu phân câu</b> và <b>có một phân câu sau</b> trả lời nó.</p>` }
);
HV_LIENTU.concepts.push(
  { id: 'lt-giathiet', han: '假設連詞', term: 'Liên từ giả thiết – nhượng bộ', def: 'Giả thiết (nếu): 若 如 即 微 (微 = nếu không có). Nhượng bộ (dù): 縱 即. Đứng đầu phân câu phụ; phân câu sau nêu kết quả/điều kiện.', ex: '公子若返晉國，則何以報不穀; 微禹，吾其魚乎; 吾縱生無益於人.', counter: '即 vừa liên từ vừa động từ “chính là”.', rel: ['lientu', 'lt-ze'] },
  { id: 'lt-nhom', han: '連詞分類', term: 'Bảng quan hệ của liên từ', def: 'Ngang hàng/tiến triển (而 且), chuyển triết (而 抑 況), nguyên nhân – mục đích – kết quả (因 以 則), giả thiết (若 如 即 微), nhượng bộ (縱 即).', ex: '敬而遠之; 行且歌曰; 立祠以奉事之.', counter: 'Liên từ nối từ/cụm/phân câu; giới từ nối động từ với đối tượng.', rel: ['lientu', 'lt-er'] }
);
HV_LIENTU.drills.push(
  { t: 'mcq', ch: '而', q: '敬而遠之 — 而 là:', o: ['Liên từ: và (ngang hàng)', 'Giới từ', 'Đại từ', 'Phó từ'], a: 0, why: 'Nối hai động từ ngang hàng: kính và xa.' },
  { t: 'mcq', ch: '且', q: '行且歌曰 — 且 nghĩa là:', o: ['vừa… vừa', 'sắp', 'chỉ', 'nếu'], a: 0, why: '且 liên từ: vừa… vừa (ngang hàng).' },
  { t: 'mcq', ch: '微', q: '微禹，吾其魚乎 — 微 nghĩa là:', o: ['nếu không có', 'nhỏ bé', 'hơi', 'chưa'], a: 0, why: '微 liên từ giả thiết phủ định.' },
  { t: 'mcq', ch: '縱', q: '吾縱生無益於人 — 縱 nghĩa là:', o: ['dù', 'nếu', 'vì', 'rồi'], a: 0, why: '縱: nhượng bộ — dù, cho dù.' },
  { t: 'mcq', ch: '因', q: '見頭上有大痕，因問之 — 因 nghĩa là:', o: ['vì thế, rồi', 'nếu', 'dù', 'và'], a: 0, why: '因 liên từ: nguyên nhân/nối tiếp.' },
  { t: 'mcq', ch: '況', q: '況余與汝等 — 況 nghĩa là:', o: ['huống chi', 'nếu', 'nhưng', 'vì'], a: 0, why: '況: chuyển triết tăng tiến.' }
);

/* ---------- Trợ từ (cô dạy thứ hai) ---------- */
HV_TROTU.lecture.push(
  { h: '🏫 Theo bài cô: trợ từ kết cấu 之 — các cách dùng', html: `<ol><li><b>Định ngữ 之 trung tâm ngữ</b> → cụm danh từ: 西湖<b>之</b>事跡 — Sự tích Hồ Tây.</li>
<li><b>之 giữa tân ngữ và động từ</b> → kết cấu động tân <b>đảo ngược</b> để nhấn mạnh tân ngữ (tân ngữ đứng trước động từ):<br>父母唯其疾<b>之</b>憂 — bố mẹ chỉ lo âu về bệnh tật của con. Câu vốn là 父母唯憂其疾 (憂 là động từ, 其疾 là tân ngữ); muốn nhấn mạnh tân ngữ thì đảo 其疾 lên trước 憂 và đặt 之 ở giữa.</li>
<li><b>之 … 也</b> biểu thị thời gian: <i>khi, lúc, thời gian…</i><br>黃巢<b>之</b>入長安<b>也</b>… — lúc Hoàng Sào tiến vào Trường An…</li>
<li><b>之 đệm sau từ chỉ thời gian</b> (theo slide: “giới từ thời gian”): kéo dài câu, <b>không cần dịch</b>.<br>悵恨久<b>之</b> — buồn bã hồi lâu. 頃<b>之</b>，烟火張天… — trong khoảnh khắc, khói lửa ngút trời…</li></ol>
<table class="ac-tbl"><tr><th>Dấu hiệu</th><th>Cách đọc</th></tr>
<tr><td>danh từ + 之 + danh từ</td><td>“của” — cụm danh từ</td></tr>
<tr><td>tân ngữ + 之 + động từ (thường có 唯/惟/何…)</td><td>đảo tân ngữ, nhấn mạnh</td></tr>
<tr><td>chủ ngữ + 之 + vị ngữ + 也</td><td>“khi, lúc”</td></tr>
<tr><td>từ chỉ thời gian + 之</td><td>đệm, không dịch</td></tr></table>` },
  { h: '🏫 Theo bài cô: trợ từ 者 và 所 — năm và hai cách dùng', html: `<p><b>者</b> (đọc: giả):</p>
<ol><li><b>者 + hình dung từ/động từ = danh từ</b> chỉ người/vật/sự việc: <b>仁者</b>樂山，<b>智者</b>樂水 — người nhân thì vui với núi, người trí thì vui với nước.</li>
<li><b>者 không có nghĩa cụ thể, không dịch</b>: 北山愚公<b>者</b>，年且九十 — ông Ngu Công ở Bắc Sơn tuổi gần chín chục. (者 đứng sau chủ ngữ trong câu phán đoán/trần thuật/miêu tả, nêu đề suất → <b>ngắt nghỉ</b>.)</li>
<li><b>者 trong câu nhân quả</b> biểu thị nguyên do: 不以木為之<b>者</b>，木理有疏密 — (nguyên nhân) không dùng gỗ để làm là vì vân gỗ có chỗ dày, chỗ thưa.</li>
<li><b>者 phối hợp với đại từ nghi vấn</b>, biểu thị nghi vấn: 誰為大王為此計<b>者</b>？ — ai bày kế ấy cho đại vương?</li>
<li><b>者 … 若</b> biểu thị dáng vẻ: <i>có vẻ như, dáng chừng</i>: 言之，貌若甚戚<b>者</b> — nói chuyện tới đó, vẻ mặt chừng đau khổ lắm.</li></ol>
<p><b>所</b> (đọc: sở):</p>
<ol><li><b>所 đứng trước động từ (và giới từ) → cụm danh từ</b> (cái được/nơi được…): 府軍不忘<b>所自</b> — quan tuần phủ chẳng quên nguồn gốc từ đâu tới. 問女何<b>所思</b>？問女何<b>所憶</b>？女亦無<b>所思</b>，女亦無<b>所憶</b> — hỏi cô gái nghĩ ngợi gì? nhớ mong gì? Cô gái chẳng nghĩ ngợi gì, chẳng nhớ mong gì.</li>
<li><b>所 … 以 (sở dĩ)</b> biểu thị công cụ (<i>đem, dùng</i>) hoặc nguyên nhân: 孝者，<b>所以</b>事君也；悌者，<b>所以</b>事長也；慈者，<b>所以</b>使眾也 — hiếu là dùng để phụng sự vua, đễ là dùng để thờ người trên, từ là để sai khiến dân chúng. 吾<b>所以</b>為此者… — ta sở dĩ làm như vậy…</li></ol>
<p><b>Nhớ nhanh</b>: <b>者</b> nằm <b>sau</b> (gom thành danh từ / ngắt nghỉ); <b>所</b> nằm <b>trước</b> động từ (gom thành danh từ). Cả hai đều “biến” cụm thành danh từ nhưng <b>者 chỉ người/sự việc</b>, <b>所 chỉ cái bị tác động/nơi chốn</b>.</p>` }
);
HV_TROTU.concepts.push(
  { id: 'tt-suoyi', han: '所以', term: 'Cấu trúc 所以', def: 'Cấu trúc 所 + 以 + động từ: “cái dùng để…”, hoặc “lý do mà…”; 所以 … 也 hay đứng cuối câu phán đoán.', ex: '孝者，所以事君也.', counter: '所 đứng trước động từ tạo cụm danh từ (所思, 所自), khác 所以.', rel: ['trotu', 'tt-zhi', 'tt-zhe'] },
  { id: 'tt-zhi-shi', han: '之…也', term: '之 … 也 (thời gian) & 之 đệm', def: '之…也 đặt giữa chủ ngữ và vị ngữ để biến câu thành cụm thời gian “khi, lúc”; 之 sau từ chỉ thời gian là âm tiết đệm, không dịch (久之, 頃之).', ex: '黃巢之入長安也; 悵恨久之.', counter: '之 đại từ (學而時習之) và 之 định ngữ là hai cách dùng khác.', rel: ['trotu', 'tt-zhi'] }
);
HV_TROTU.drills.push(
  { t: 'mcq', ch: '之', q: '西湖之事跡 — 之 là:', o: ['Trợ từ nối định ngữ – trung tâm ngữ (của)', 'Đại từ', 'Động từ', 'Giới từ'], a: 0, why: 'Danh từ + 之 + danh từ: “của”.' },
  { t: 'mcq', ch: '之', q: '父母唯其疾之憂 — 之 dùng để:', o: ['Đảo tân ngữ lên trước động từ, nhấn mạnh', 'Thay đại từ', 'Chỉ thời gian', 'Phủ định'], a: 0, why: 'Tân ngữ 其疾 đảo trước động từ 憂.' },
  { t: 'mcq', ch: '之', q: '黃巢之入長安也 — cấu trúc 之…也 biểu thị:', o: ['Khi, lúc', 'Nghi vấn', 'Phủ định', 'Nhượng bộ'], a: 0, why: '之…也: biểu thị thời gian.' },
  { t: 'mcq', ch: '之', q: '悵恨久之 — 之 ở đây:', o: ['Đệm, không cần dịch', 'Đại từ “nó”', 'Động từ “đi”', 'Giới từ “ở”'], a: 0, why: '久之/頃之: 之 đệm sau từ chỉ thời gian.' },
  { t: 'mcq', ch: '者', q: '北山愚公者，年且九十 — 者 ở đây:', o: ['Ngắt nghỉ, không dịch', 'Người', 'Nghi vấn', 'Chỉ dáng vẻ'], a: 0, why: '者 sau chủ ngữ nêu đề suất.' },
  { t: 'mcq', ch: '者', q: '仁者樂山 — 者 tạo thành:', o: ['Danh từ: người nhân', 'Động từ', 'Phó từ', 'Liên từ'], a: 0, why: 'Hình dung từ + 者 = danh từ chỉ người.' },
  { t: 'mcq', ch: '所', q: '孝者，所以事君也 — 所以 nghĩa là:', o: ['dùng để', 'cho nên', 'nhưng', 'nơi mà'], a: 0, why: '所以 + động từ: cái dùng để…' },
  { t: 'mcq', ch: '所', q: '問女何所思 — 所思 là:', o: ['Cụm danh từ: điều nghĩ', 'Động từ', 'Phó từ', 'Đại từ'], a: 0, why: '所 + động từ → cụm danh từ.' }
);
