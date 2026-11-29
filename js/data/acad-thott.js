/* Học viện · Thơ trữ tình phương Đông — soạn theo giáo trình cùng tên. Tệp sinh bởi tools/thott/build.js; sửa ở tools/thott/p*.js. */
const ACAD_THOTT = {
 "format": "chutchi-course@1",
 "id": "tho-tru-tinh",
 "field": "Văn học phương Đông",
 "icon": "🌸",
 "color": "#ffb8d8",
 "title": "Thơ trữ tình phương Đông",
 "desc": "Khoá ôn thi theo giáo trình “Thơ trữ tình phương Đông” — phần 1: Dẫn luận, Chương 1 Trung Quốc (Kinh Thi → thơ hiện đại) và Chương 2 Nhật Bản (Man’yōshū → haiku → thơ hiện đại). Các chương Hàn Quốc, Ấn Độ – Tây Á, Đông Nam Á sẽ bổ sung sau. Mỗi bài: mục tiêu, bài giảng, văn bản kèm lời bình, khái niệm, luyện đề trắc nghiệm, tự luận và bản “ý chính” để ôn trước kỳ thi.",
 "intro": "<p>Khoá học đi theo đúng trình tự giáo trình: <b>Dẫn luận → Ch.1 Trung Quốc → Ch.2 Nhật Bản</b> (các chương sau đang soạn).</p><p><b>Cách học để thi:</b> (1) đọc <i>Bài giảng</i> và gạch ý; (2) đọc văn bản, tự phân tích rồi mới mở <i>Lời bình</i>; (3) tự định nghĩa từng <i>Khái niệm</i> rồi mới mở đáp án (khái niệm vào lịch ôn lặp lại); (4) làm <i>Luyện đề</i> trắc nghiệm, sai thì đọc lại giải thích; (5) viết <i>tự luận</i> theo khung a) b) c) d); (6) trước thi bấm <b>📌 Tóm tắt khoá</b> để xem toàn bộ “Ý chính” của các bài.</p>",
 "parts": [
  {
   "title": "Dẫn luận · Bản đồ môn học",
   "lessons": [
    {
     "kind": "thi",
     "id": "dan-luan",
     "short": "Dẫn luận",
     "title": "Dẫn luận: phạm vi, ba vùng thi ca, cách học môn này",
     "sub": "Thơ trữ tình theo nghĩa rộng · Đông Á – Nam Á/Tây Á – Đông Nam Á · quy ước giáo trình",
     "who": "Dẫn luận giáo trình",
     "goals": [
      "Định nghĩa “thơ trữ tình” theo nghĩa rộng của giáo trình và nêu phạm vi năm khu vực",
      "Phân biệt ba vùng truyền thống thi ca: ngôn ngữ kinh điển, cơ sở thi luật, nền tảng tư tưởng, thể thơ tiêu biểu",
      "Giải thích vì sao ba vùng “không tách rời nhau” (Phật giáo, thơ Ba Tư → ghazal Urdu…)",
      "Biết cấu trúc năm chương và cách phân tích một bài thơ theo kiểu a) b) c) d)"
     ],
     "q": "Thơ của Trung Quốc, Nhật Bản, Ấn Độ, Ba Tư, Thái Lan… khác nhau đến vậy — liệu có thể kể chung thành một “câu chuyện” thơ trữ tình phương Đông không?",
     "context": "<p>Môn học đi từ cổ đại đến hiện đại qua <b>năm khu vực văn hoá lớn</b>: Trung Quốc, Nhật Bản, Hàn Quốc, Ấn Độ – Tây Á, Đông Nam Á. Văn học Việt Nam không phải đối tượng riêng nhưng được <b>liên hệ ở mỗi chương</b>, vì thơ Việt vừa thuộc vùng văn hoá chữ Hán vừa thuộc Đông Nam Á.</p><p>Bài này là “bản đồ”: nắm chắc ba vùng và các thuật ngữ nền, rồi mỗi chương sau chỉ là đi vào từng vùng. Phần lớn đề thi so sánh sẽ quay lại bảng ba vùng này.</p>",
     "lecture": [
      {
       "h": "“Thơ trữ tình” theo nghĩa rộng",
       "html": "<p>Thơ trữ tình ở đây là những sáng tác mà <b>trung tâm là cảm xúc, tâm trạng và cách nhìn thế giới của chủ thể trữ tình</b>. Nghĩa rộng này bao gồm cả những <b>phần trữ tình nằm trong sử thi, truyện thơ, văn xuôi có xen thơ</b> (ví dụ: yếu tố trữ tình trong sử thi Ấn Độ — mục 4.1.3).</p><p>Hệ quả khi thi: không thể loại trừ <i>Kinh Thi</i>, <i>Cửu ca</i>, sijo, pantun… chỉ vì chúng không giống “thơ trữ tình” kiểu châu Âu.</p>"
      },
      {
       "h": "Ba vùng truyền thống thi ca",
       "html": "<p>Mỗi vùng có <b>một ngôn ngữ kinh điển, một hệ thống thi pháp và một nền tảng tư tưởng riêng</b>:</p><table class=\"tb\"><tr><th>Vùng</th><th>Ngôn ngữ kinh điển</th><th>Cơ sở thi luật</th><th>Nền tảng tư tưởng</th><th>Thể thơ tiêu biểu</th></tr><tr><td>Đông Á (Trung Quốc, Nhật Bản, Hàn Quốc, Việt Nam)</td><td>Chữ Hán</td><td>Thanh điệu (TQ, VN); số âm tiết (Nhật, Hàn)</td><td>Nho, Phật, Đạo; Thần đạo ở Nhật</td><td>Thơ Đường luật, từ, waka, haiku, sijo</td></tr><tr><td>Nam Á – Tây Á (Ấn Độ, Ba Tư, Ả Rập)</td><td>Sanskrit; Ả Rập và Ba Tư</td><td>Trường độ âm tiết</td><td>Ấn Độ giáo, Phật giáo, Hồi giáo, Sufi</td><td>Śloka, kāvya, qaṣīda, ghazal, rubāʿī, masnavī</td></tr><tr><td>Đông Nam Á</td><td>Không có ngôn ngữ kinh điển chung; tiếp nhận Sanskrit, Pali, chữ Hán, chữ Ả Rập</td><td>Vần lưng, số âm tiết, thanh điệu</td><td>Tín ngưỡng bản địa, Phật giáo, Hồi giáo, Kitô giáo</td><td>Pantun, klon, kamnap, lục bát, truyện thơ</td></tr></table>"
      },
      {
       "h": "Ba vùng không tách rời nhau",
       "html": "<p>Giáo trình nhấn mạnh các vùng giao thoa: <b>Phật giáo</b> đi từ Ấn Độ sang Đông Á và Đông Nam Á; <b>thơ Ba Tư</b> theo người Hồi giáo vào Ấn Độ và sinh ra <b>ghazal Urdu</b>; sử thi và truyện thơ lan sang Đông Nam Á. Vì vậy phần “So sánh và liên hệ” cuối mỗi chương luôn là chỗ ra đề.</p>"
      },
      {
       "h": "Cấu trúc và quy ước của giáo trình",
       "html": "<ul><li><b>Năm chương + kết luận</b>: Ch.1 Trung Quốc → Ch.2 Nhật Bản → Ch.3 Hàn Quốc → Ch.4 Ấn Độ và Tây Á → Ch.5 Đông Nam Á.</li><li>Mỗi chương đi từ <b>khái quát lịch sử, thể loại → tác gia, trào lưu → phân tích tác phẩm → so sánh, liên hệ</b>.</li><li>Nguyên văn kèm phiên âm Hán–Việt/Latin; phần <i>Nghĩa</i> là diễn xuôi, không phải bản dịch thơ.</li><li>Phân tích tác phẩm: nguyên văn, nghĩa, bảng đặc điểm hình thức, các luận điểm <b>a), b), c), d)</b> — luận điểm cuối thường là <b>so sánh với các nền thơ khác và với thơ Việt Nam</b>.</li><li>Tham chiếu chéo bằng số mục trong ngoặc, ví dụ (1.4.2).</li></ul><p><b>Mẹo thi:</b> khi trả lời phân tích một bài thơ, bắt chước đúng cấu trúc a) b) c) d), luôn kết bằng một ý so sánh.</p>"
      }
     ],
     "concepts": [
      {
       "id": "tt-nghiarong",
       "term": "Thơ trữ tình (nghĩa rộng)",
       "def": "Sáng tác lấy cảm xúc, tâm trạng, cách nhìn thế giới của chủ thể trữ tình làm trung tâm; kể cả phần trữ tình trong sử thi, truyện thơ, văn xuôi xen thơ.",
       "ex": "Các đoạn than thở, tình ca trong sử thi Ấn Độ; Kinh Thi; tanka.",
       "counter": "Chỉ tính những bài ngắn viết bằng ngôi thứ nhất.",
       "rel": [
        "tt-bavung"
       ]
      },
      {
       "id": "tt-bavung",
       "term": "Ba vùng truyền thống thi ca",
       "def": "Đông Á (chữ Hán), Nam Á – Tây Á (Sanskrit, Ả Rập, Ba Tư), Đông Nam Á (không có ngôn ngữ kinh điển chung) — mỗi vùng khác nhau về ngôn ngữ kinh điển, thi luật và nền tảng tư tưởng.",
       "ex": "Đông Á dựa vào thanh điệu / số âm tiết; Nam Á dựa vào trường độ âm tiết; Đông Nam Á dựa vào vần.",
       "counter": "Chia theo quốc gia hiện đại.",
       "rel": [
        "tt-nghiarong"
       ]
      },
      {
       "id": "tt-thiluat",
       "term": "Cơ sở thi luật",
       "def": "Nguyên tắc tổ chức câu thơ: thanh điệu (TQ, VN), số âm tiết (Nhật, Hàn), trường độ âm tiết (Sanskrit, Ả Rập – Ba Tư), vần lưng/số âm tiết (Đông Nam Á).",
       "ex": "Đường luật dựa vào bằng – trắc; waka 5-7-5-7-7 dựa vào số âm.",
       "counter": "Chỉ tính vần cuối câu.",
       "rel": [
        "tt-bavung"
       ]
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Giáo trình hiểu “thơ trữ tình” theo nghĩa nào?",
       "o": [
        "Chỉ các bài thơ ngắn viết ở ngôi thứ nhất",
        "Nghĩa rộng: trung tâm là cảm xúc, tâm trạng của chủ thể, kể cả phần trữ tình trong sử thi, truyện thơ",
        "Chỉ thơ cung đình",
        "Chỉ thơ tình yêu"
       ],
       "a": 1,
       "why": "Dẫn luận §1: “theo nghĩa rộng… kể cả những phần trữ tình nằm trong sử thi, truyện thơ hay văn xuôi có xen thơ”."
      },
      {
       "t": "mcq",
       "q": "Vùng nào có thi luật dựa vào trường độ âm tiết?",
       "o": [
        "Đông Á",
        "Nam Á – Tây Á",
        "Đông Nam Á",
        "Cả ba"
       ],
       "a": 1,
       "why": "Đông Á: thanh điệu / số âm tiết; Nam Á – Tây Á: trường độ âm tiết; Đông Nam Á: vần lưng, số âm tiết, thanh điệu."
      },
      {
       "t": "mcq",
       "q": "Thể thơ nào KHÔNG thuộc vùng Đông Á?",
       "o": [
        "Waka",
        "Sijo",
        "Ghazal",
        "Từ"
       ],
       "a": 2,
       "why": "Ghazal thuộc vùng Nam Á – Tây Á (Ba Tư – Urdu)."
      },
      {
       "t": "mcq",
       "q": "Điều gì đặc trưng cho vùng Đông Nam Á so với hai vùng kia?",
       "o": [
        "Có một ngôn ngữ kinh điển chung",
        "Không có ngôn ngữ kinh điển chung, tiếp nhận nhiều lớp (Sanskrit, Pali, chữ Hán, chữ Ả Rập)",
        "Chỉ chịu ảnh hưởng Nho giáo",
        "Không có thơ truyền miệng"
       ],
       "a": 1,
       "why": "Bảng ba vùng, dòng Đông Nam Á."
      },
      {
       "t": "mcq",
       "q": "Ví dụ nào cho thấy “ba vùng không tách rời nhau”?",
       "o": [
        "Thơ Ba Tư theo người Hồi giáo vào Ấn Độ và sinh ra ghazal Urdu",
        "Haiku sinh ra từ Kinh Thi",
        "Pantun là thơ Đường luật",
        "Sijo dùng chữ Sanskrit"
       ],
       "a": 0,
       "why": "Dẫn luận §2 nêu rõ ví dụ này, cùng sự lan truyền của Phật giáo."
      },
      {
       "t": "mcq",
       "q": "Luận điểm cuối (d) trong một bài phân tích tác phẩm của giáo trình thường là gì?",
       "o": [
        "Tiểu sử tác giả",
        "So sánh với các nền thơ khác và thơ Việt Nam",
        "Bản dịch thơ",
        "Số liệu thống kê"
       ],
       "a": 1,
       "why": "Dẫn luận §4 “Quy ước trình bày”."
      }
     ],
     "socra": [
      "Vì sao giáo trình chọn nghĩa “rộng” cho thơ trữ tình? Nếu chỉ dùng nghĩa hẹp thì mất những gì?",
      "Bảng ba vùng dựa trên những tiêu chí nào — và vì sao “thi luật” lại là tiêu chí tách các vùng rõ nhất?",
      "Cho một ví dụ cho thấy hai vùng gặp nhau (Phật giáo, ghazal Urdu…)."
     ],
     "feynman": "Vẽ lại bảng ba vùng bằng lời của bạn và giải thích một mối liên hệ giữa hai vùng.",
     "essay": "Tại sao phải học thơ phương Đông theo “ba vùng” mà không theo từng quốc gia riêng lẻ? Trình bày a) tiêu chí, b) ví dụ giao thoa, c) liên hệ thơ Việt (200–300 chữ).",
     "exam": {
      "points": [
       "Thơ trữ tình theo nghĩa rộng: cảm xúc – tâm trạng của chủ thể; gồm cả phần trữ tình trong sử thi, truyện thơ",
       "Năm khu vực: Trung Quốc, Nhật Bản, Hàn Quốc, Ấn Độ – Tây Á, Đông Nam Á; Việt Nam được liên hệ ở mỗi chương",
       "Ba vùng: Đông Á (chữ Hán; thanh điệu/số âm tiết; Nho–Phật–Đạo), Nam Á–Tây Á (Sanskrit, Ả Rập, Ba Tư; trường độ), Đông Nam Á (không có ngôn ngữ kinh điển chung; vần lưng)",
       "Ba vùng giao thoa: Phật giáo Ấn Độ → Đông Á, Đông Nam Á; thơ Ba Tư → ghazal Urdu",
       "Mỗi chương: khái quát → tác gia → phân tích tác phẩm (a b c d) → so sánh, liên hệ"
      ],
      "qs": [
       "Giữa ba vùng, tiêu chí nào khó phân biệt nhất và vì sao?"
      ]
     },
     "readings": [
      "Giáo trình: Dẫn luận (mục 1–4)"
     ]
    }
   ]
  },
  {
   "title": "Chương 1 · Thơ trữ tình Trung Quốc (1) — Từ cội nguồn đến Lục triều",
   "lessons": [
    {
     "kind": "thi",
     "id": "kinh-thi",
     "short": "Kinh Thi",
     "title": "1.1. Kinh Thi: tổng tập thơ ca cổ nhất",
     "sub": "Phong – Nhã – Tụng · phú – tỉ – hứng · Quan thư, Đào yêu, Thạc thử, Kiêm gia",
     "who": "Kinh Thi (詩經) · Tây Chu – Xuân Thu",
     "goals": [
      "Nêu quy mô, niên đại, ba cách giải thích nguồn gốc và vấn đề “Khổng Tử san Thi”",
      "Trình bày kết cấu Phong (160) – Nhã (105) – Tụng (40) và ý nghĩa mỗi phần",
      "Phân loại nội dung (tình yêu, lao động, chiến tranh, phê phán…) kèm bài tiêu biểu",
      "Giải thích phú – tỉ – hứng, thể bốn chữ, điệp khúc, từ láy; phân tích được Quan thư và Kiêm gia",
      "Phân biệt hai truyền thống đọc Kinh Thi và nêu ảnh hưởng"
     ],
     "q": "Vì sao tiếng hát của nông dân, người lính, cô dâu cách đây ba nghìn năm lại trở thành “kinh” — và vẫn còn rung động được người đọc bây giờ?",
     "context": "<p><i>Kinh Thi</i> (詩經) gồm <b>305 bài</b>, sáng tác trong khoảng <b>năm trăm năm</b> (đầu Tây Chu, khoảng thế kỷ XI TCN, đến giữa Xuân Thu), là tổng tập thi ca <b>đầu tiên</b> của Trung Quốc và là nguồn của truyền thống thơ trữ tình chữ Hán. Đây là bài “gốc” của chương 1: hầu như mọi khái niệm sau (hứng, tỉ, tình – cảnh, thể bốn chữ) đều quay về đây.</p>",
     "lecture": [
      {
       "h": "Quy mô, nguồn gốc, văn bản",
       "html": "<p>Ba cách giải thích nguồn gốc: <b>thái thi</b> (quan đi thu thập dân ca), <b>hiến thi</b> (quan lại, quý tộc dâng thơ), và <b>san thi</b> (Khổng Tử chọn lại).</p><p>Vấn đề “Khổng Tử san Thi”: <i>Sử ký</i> chép thời xưa có hơn 3.000 bài, Khổng Tử chọn khoảng 300 bài hợp lễ nghĩa — nhưng nhiều nhà nghiên cứu nghi ngờ vì chính <i>Luận ngữ</i> nói “Thi ba trăm” và các sách trước Khổng Tử đã dẫn những bài trong Kinh Thi.</p><p>Truyền thừa: Tần đốt sách nhưng Kinh Thi vẫn còn nhờ <b>học thuộc, truyền miệng</b>. Đời Hán có <b>bốn nhà truyền Thi</b> (Lỗ, Tề, Hàn là “tam gia” — mất dần; Mao thi còn lại, nên bản hiện hành là <b>Mao Thi</b>).</p>"
      },
      {
       "h": "Kết cấu Phong – Nhã – Tụng",
       "html": "<table class=\"tb\"><tr><th>Phần</th><th>Số bài</th><th>Bản chất</th><th>Đặc điểm</th></tr><tr><td><b>Phong</b> (Quốc phong)</td><td>160</td><td>Nhạc, ca dao các địa phương (15 nước)</td><td>Dân gian, trữ tình, giản dị — phần giá trị văn học nhất</td></tr><tr><td><b>Nhã</b> (Tiểu nhã, Đại nhã)</td><td>105</td><td>Nhạc khúc vùng kinh đô, “chính”</td><td>Quý tộc: yến tiệc, châm biếm, sử thi dựng nước nhà Chu</td></tr><tr><td><b>Tụng</b> (Chu, Lỗ, Thương)</td><td>40</td><td>Nhạc tế lễ trong miếu tổ, có múa</td><td>Trang trọng, nhịp chậm, phần lớn chỉ một chương</td></tr></table><p>Thứ tự sắp xếp theo loại hình <b>âm nhạc – chức năng</b>, không theo thời gian. “Tứ thủy” là bốn bài mở đầu bốn phần: <i>Quan thư</i> (Phong), <i>Lộc minh</i> (Tiểu nhã), <i>Văn Vương</i> (Đại nhã), <i>Thanh miếu</i> (Tụng).</p>"
      },
      {
       "h": "Nội dung tư tưởng",
       "html": "<ul><li><b>Tình yêu, hôn nhân, gia đình</b>: đề tài nổi bật nhất của Quốc phong — <i>Quan thư</i>, <i>Kiêm gia</i>, <i>Tử câm</i>, <i>Đào yêu</i>…</li><li><b>Lao động, nông nghiệp</b>: <i>Thất nguyệt</i> (Bân phong, 8 chương) — bức tranh nông lịch.</li><li><b>Chiến tranh, lao dịch</b>: <i>Thái vi</i> (“Tích ngã vãng hĩ, dương liễu y y; kim ngã lai tư, vũ tuyết phi phi”).</li><li><b>Phê phán, châm biếm</b>: <i>Thạc thử</i> (gọi kẻ bóc lột là “chuột to”).</li><li><b>Yến tiệc, quân thần</b>: <i>Lộc minh</i>.</li><li><b>Sử thi, tế tự</b>: <i>Sinh dân</i> (Đại nhã) kể nguồn gốc nhà Chu.</li></ul><p>Đánh giá tổng hợp: giá trị <b>hiện thực</b>, giá trị <b>nhân văn</b> (cảm xúc chân thực) và giá trị nghệ thuật.</p>"
      },
      {
       "h": "Đặc điểm nghệ thuật",
       "html": "<ul><li><b>Thể thơ</b>: chủ yếu <b>bốn chữ</b>, nhịp 2/2; có bài 3–9 chữ; số chương mỗi bài từ 2 đến 16.</li><li><b>Kết cấu</b>: chương lặp, <b>điệp khúc</b> — đổi vài chữ giữa các chương tạo nhịp điệu và tiến triển cảm xúc.</li><li><b>Phú – Tỉ – Hứng</b> (cùng Phong, Nhã, Tụng hợp thành “lục nghĩa”): <b>phú</b> = trình bày trực tiếp; <b>tỉ</b> = so sánh; <b>hứng</b> = nhìn vật mà khởi lên điều muốn nói (“Quan quan thư cưu…” mở ra chuyện tình).</li><li><b>Ngôn ngữ</b>: nhiều từ láy, từ tượng thanh, tượng hình (quan quan, yểu điệu, chước chước, y y).</li><li><b>Thiên nhiên</b> đời thường, chưa ước lệ hoá; quan hệ <b>tình – cảnh</b> hài hoà.</li><li><b>Giọng điệu</b>: chân thật, trực tiếp; cảm xúc có chuẩn mực — Khổng Tử khen <i>Quan thư</i>: “lạc nhi bất dâm, ai nhi bất thương”.</li></ul>"
      },
      {
       "h": "Vị trí, hai truyền thống đọc, ảnh hưởng",
       "html": "<p><b>Hai truyền thống đọc</b>: (1) <i>kinh học</i> — theo <i>Mao thi tự</i>, <i>Mao truyện</i>, <i>Trịnh tiên</i>: gắn mỗi bài với sự kiện, nhân vật, bài học chính trị – đạo đức; (2) đọc <b>văn học</b> — coi đó là thơ ca, tình cảm con người (từ Chu Hy, và hiện đại).</p><p><b>Ảnh hưởng</b>: “Phong – Tao” (Kinh Thi và Sở từ) là hai nguồn của thơ trữ tình cổ điển — Phong thiên về hiện thực, Tao thiên về lãng mạn; thể bốn chữ, điệp khúc, hứng – tỉ về sau trở thành di sản chung của thơ Đông Á, trong đó có Việt Nam.</p>"
      }
     ],
     "texts": [
      {
       "title": "Quan thư (Chu nam) — chương 1",
       "src": "Kinh Thi · Chu nam · Quan thư (bài đầu của sách)",
       "lang": "zh-TW",
       "orig": "關關雎鳩，在河之洲。\n窈窕淑女，君子好逑。",
       "reading": "Quan quan thư cưu, tại hà chi châu.\nYểu điệu thục nữ, quân tử hảo cầu.",
       "vi": "Quan quan, con chim thư cưu, ở bãi sông kia.\nCô gái dịu dàng hiền thục, là bạn tốt của quân tử.",
       "notes": [
        [
         "關關 quan quan",
         "từ tượng thanh: tiếng chim kêu"
        ],
        [
         "雎鳩 thư cưu",
         "một loài chim nước, sống đôi (tượng trưng đôi lứa)"
        ],
        [
         "窈窕 yểu điệu",
         "dáng thùy mị, hiền thục"
        ],
        [
         "逑 cầu",
         "bạn đôi"
        ]
       ],
       "guide": [
        "Hai câu đầu là phú, tỉ hay hứng? Vì sao?",
        "Từ láy “quan quan”, “yểu điệu” tạo hiệu quả gì?"
       ],
       "comment": "<p>Câu 1–2 là <b>hứng</b>: nhìn đôi chim thư cưu mà khởi lên chuyện tình. Thiên nhiên đời thường, chưa ước lệ. Khổng Tử khen bài này “vui mà không quá, buồn mà không thương tổn” — chuẩn mực cảm xúc của Nho gia.</p>"
      },
      {
       "title": "Kiêm gia (Tần phong) — chương 1",
       "src": "Kinh Thi · Tần phong · Kiêm gia",
       "lang": "zh-TW",
       "orig": "蒹葭蒼蒼，白露為霜。\n所謂伊人，在水一方。",
       "reading": "Kiêm gia thương thương, bạch lộ vi sương.\nSở vị y nhân, tại thuỷ nhất phương.",
       "vi": "Lau sậy xanh thẫm, móc trắng thành sương.\nNgười mà ta gọi là “người ấy”, ở bên kia một phương nước.",
       "notes": [
        [
         "蒹葭 kiêm gia",
         "lau, sậy"
        ],
        [
         "蒼蒼 thương thương",
         "xanh thẫm"
        ],
        [
         "伊人 y nhân",
         "người ấy (người ta mong nhớ)"
        ]
       ],
       "guide": [
        "“Người ấy” có hiện ra rõ không? Khoảng cách được diễn tả thế nào?",
        "Vì sao bài này thường được xem là hình ảnh khát vọng mơ hồ?"
       ],
       "comment": "<p><i>Kiêm gia</i> gồm 3 chương × 8 câu: người nói đi tìm “y nhân” bên kia sông nhưng <b>không tới được</b> — tượng trưng cho khát vọng mơ hồ. Cảnh thu (lau sậy, móc sương) hoà với tâm trạng; mỗi chương đổi vài chữ để thời gian trôi (sương → sương chưa khô → sương chưa ráo).</p>"
      }
     ],
     "concepts": [
      {
       "id": "kt-pnt",
       "term": "Phong – Nhã – Tụng",
       "def": "Ba phần của Kinh Thi chia theo âm nhạc và chức năng: Phong (160 bài, dân ca địa phương), Nhã (105 bài, nhạc vùng kinh đô: Tiểu nhã/Đại nhã), Tụng (40 bài, nhạc tế lễ trong miếu tổ).",
       "ex": "Quan thư thuộc Phong; Lộc minh thuộc Tiểu nhã; Thanh miếu thuộc Tụng.",
       "counter": "Chia theo đề tài hay thời gian sáng tác.",
       "rel": [
        "kt-phutihung"
       ]
      },
      {
       "id": "kt-phutihung",
       "term": "Phú – Tỉ – Hứng",
       "def": "Ba thủ pháp nghệ thuật của Kinh Thi: phú (trình bày trực tiếp), tỉ (so sánh), hứng (nhìn vật khởi lên điều muốn nói). Cùng Phong, Nhã, Tụng hợp thành “lục nghĩa”.",
       "ex": "Quan quan thư cưu → hứng; “Đào chi yêu yêu” → hứng/tỉ cô dâu.",
       "counter": "Hứng = so sánh.",
       "rel": [
        "kt-pnt",
        "kt-thecach"
       ]
      },
      {
       "id": "kt-thecach",
       "term": "Thể bốn chữ và điệp khúc",
       "def": "Phần lớn bài làm theo thể bốn chữ, nhịp 2/2, hợp lối hát; mỗi bài nhiều chương lặp cấu trúc, chỉ đổi vài chữ.",
       "ex": "Thạc thử, Kiêm gia: 3 chương × 8 câu.",
       "counter": "Thể ngũ ngôn (xuất hiện sau, ở Hán).",
       "rel": [
        "kt-phutihung"
       ]
      },
      {
       "id": "kt-hai",
       "term": "Hai truyền thống đọc Kinh Thi",
       "def": "Kinh học (theo Mao thi tự, Mao truyện, Trịnh tiên: mỗi bài gắn sự kiện, bài học chính trị – đạo đức) và đọc văn học (thơ ca, tình cảm).",
       "ex": "Quan thư — kinh học: ca ngợi đức hậu phi; văn học: bài tình ca.",
       "counter": "Hai nhà Mao – Tề.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Kinh Thi gồm bao nhiêu bài và chia thành mấy phần?",
       "o": [
        "300 bài, 4 phần",
        "305 bài, 3 phần: Phong – Nhã – Tụng",
        "311 bài, 3 phần",
        "305 bài, 4 phần"
       ],
       "a": 1,
       "why": "305 bài (Phong 160, Nhã 105, Tụng 40)."
      },
      {
       "t": "mcq",
       "q": "Phần nào của Kinh Thi là nhạc dùng khi tế lễ trong miếu tổ, có múa kèm?",
       "o": [
        "Phong",
        "Tiểu nhã",
        "Đại nhã",
        "Tụng"
       ],
       "a": 3,
       "why": "Tụng (40 bài): Chu tụng 31, Lỗ tụng 4, Thương tụng 5."
      },
      {
       "t": "mcq",
       "q": "Hai câu “Quan quan thư cưu, tại hà chi châu” dùng thủ pháp nào?",
       "o": [
        "Phú",
        "Tỉ",
        "Hứng",
        "Đối"
       ],
       "a": 2,
       "why": "Nhìn đôi chim thư cưu mà khởi lên chuyện tình: hứng."
      },
      {
       "t": "mcq",
       "q": "Bài nào là tiếng nói phản kháng, gọi kẻ bóc lột là “chuột to”?",
       "o": [
        "Quan thư",
        "Thạc thử",
        "Kiêm gia",
        "Đào yêu"
       ],
       "a": 1,
       "why": "“Thạc thử thạc thử, vô thực ngã thử” (Ngụy phong)."
      },
      {
       "t": "mcq",
       "q": "Thể thơ chủ yếu của Kinh Thi là gì?",
       "o": [
        "Thể bốn chữ, nhịp 2/2",
        "Thể năm chữ",
        "Thể bảy chữ",
        "Câu dài ngắn tự do có chữ “hề”"
       ],
       "a": 0,
       "why": "Chữ “hề” và câu dài ngắn là đặc điểm Sở từ."
      },
      {
       "t": "mcq",
       "q": "Bốn nhà truyền Thi đời Hán — nhà nào còn đến nay (bản hiện hành)?",
       "o": [
        "Lỗ",
        "Tề",
        "Hàn",
        "Mao"
       ],
       "a": 3,
       "why": "Ba nhà Lỗ, Tề, Hàn (“tam gia”) mất dần; Mao thi còn lại."
      },
      {
       "t": "mcq",
       "q": "“Phong – Tao” chỉ hai nguồn thơ trữ tình cổ điển Trung Quốc là…",
       "o": [
        "Kinh Thi và Sở từ",
        "Nhạc phủ và Cổ thi",
        "Thơ Đường và từ Tống",
        "Kinh Thi và Nhạc phủ"
       ],
       "a": 0,
       "why": "Phong thiên về hiện thực, Tao (Ly tao) thiên về lãng mạn."
      }
     ],
     "socra": [
      "Vì sao nói Phong là phần “văn học” nhất của Kinh Thi? Còn Nhã, Tụng thì sao?",
      "“Hứng” khác “tỉ” ở chỗ nào? Lấy Quan thư làm ví dụ.",
      "Hai truyền thống đọc Kinh Thi cho ra hai nghĩa khác nhau cho Quan thư — bạn thấy cách nào thuyết phục hơn?"
     ],
     "feynman": "Giải thích cho một người bạn: Kinh Thi là gì, gồm những phần nào, và vì sao “hứng” là chìa khoá để đọc nó.",
     "essay": "Phân tích bài Kiêm gia theo bố cục a) nội dung, b) hình thức (bốn chữ, điệp khúc, hứng), c) tình – cảnh, d) liên hệ thơ Việt (ca dao). 300 chữ.",
     "exam": {
      "points": [
       "305 bài, ~500 năm (thế kỷ XI – giữa Xuân Thu TCN); nguồn gốc: thái thi / hiến thi / Khổng Tử san Thi (còn tranh luận)",
       "Truyền thừa: Tần đốt sách nhưng học thuộc truyền miệng; Hán có tam gia Lỗ–Tề–Hàn mất, Mao thi còn",
       "Kết cấu: Phong 160 (15 nước) – Nhã 105 (Tiểu nhã, Đại nhã) – Tụng 40 (Chu 31, Lỗ 4, Thương 5); tứ thuỷ",
       "Nội dung: tình yêu – hôn nhân; lao động (Thất nguyệt); chiến tranh (Thái vi); phê phán (Thạc thử); yến tiệc (Lộc minh); sử thi – tế tự (Sinh dân)",
       "Nghệ thuật: thể bốn chữ nhịp 2/2; điệp khúc; phú – tỉ – hứng; từ láy; tình – cảnh",
       "Hai truyền thống đọc: kinh học (Mao thi tự…) vs đọc văn học; ảnh hưởng: Phong–Tao, thể bốn chữ, hứng – tỉ"
      ],
      "qs": [
       "So sánh Phong và Tụng về chức năng và giọng điệu.",
       "Vì sao thể bốn chữ nhường chỗ cho ngũ ngôn?"
      ]
     },
     "readings": [
      "Giáo trình mục 1.1 (1.1.1 – 1.1.6)"
     ]
    },
    {
     "kind": "thi",
     "id": "so-tu",
     "short": "Sở từ",
     "title": "1.2. Sở từ và Khuất Nguyên",
     "sub": "Bối cảnh nước Sở · Ly tao · Cửu ca · Thiên vấn · Tống Ngọc · hương thảo mỹ nhân",
     "who": "Khuất Nguyên (khoảng 340 – ? TCN) · Sở từ",
     "goals": [
      "Nêu đặc điểm văn hoá nước Sở, tên gọi “Sở từ” và người sưu tập (Lưu Hướng, Vương Dật)",
      "Kể cuộc đời Khuất Nguyên và bố cục tám phần của Ly tao",
      "Trình bày nội dung, đặc điểm nghệ thuật các tác phẩm Cửu ca, Cửu chương, Thiên vấn",
      "Giải thích “hương thảo mỹ nhân”, bút pháp lãng mạn, thần thoại – vu thuật",
      "Lập bảng so sánh Kinh Thi – Sở từ"
     ],
     "q": "Một nhà thơ bị vua đày, bị nịnh thần vu oan, cuối cùng gieo mình xuống sông Mịch La — vì sao thơ của ông lại thành nguồn lãng mạn của cả nền thơ?",
     "context": "<p><i>Sở từ</i> (楚辭) nghĩa gốc là “lời ca của nước Sở”. Từ đời Hán, tên này vừa chỉ <b>thể thơ</b> mới của thi nhân nước Sở, vừa chỉ <b>tuyển tập</b> do Lưu Hướng sưu tập, Vương Dật chú (<i>Sở từ chương cú</i>). Nếu Kinh Thi là cội nguồn phương Bắc, hiện thực, tập thể, thì Sở từ là cội nguồn phương Nam, lãng mạn, <b>cá nhân</b>.</p>",
     "lecture": [
      {
       "h": "Bối cảnh nước Sở và hình thức Sở từ",
       "html": "<p>Nước Sở vốn ở vùng Đan Dương (tây Hồ Bắc), thời Chiến Quốc trở thành nước lớn nhất, đất trải hai bờ Trường Giang; văn hoá phương Nam giàu <b>thần thoại, vu thuật, tế thần</b> khác hẳn Trung Nguyên.</p><p>Hình thức: dựa trên <b>dân ca phương Nam</b>; câu <b>dài ngắn tự do</b>, thường có chữ <b>“hề” (兮)</b> làm nhịp; dung lượng lớn, hợp thơ trữ tình dài — một bước mở rộng so với bốn chữ đều đặn của Kinh Thi.</p>"
      },
      {
       "h": "Khuất Nguyên: thời đại và cuộc đời",
       "html": "<p>Khuất Nguyên (khoảng 340? – ? TCN), tên Bình, quý tộc nước Sở, giữ chức Tả đồ, Tam lư đại phu; ủng hộ liên Tề chống Tần, cải cách pháp độ. Sở Hoài vương nhu nhược, tin nịnh thần (Thượng Quan đại phu, Tử Lan…) nên ông <b>bị gièm pha, bị đày</b>. Sau khi Dĩnh đô (kinh đô Sở) bị Tần chiếm, ông tuyệt vọng, gieo mình xuống <b>sông Mịch La</b> (truyền thống nhớ ngày mồng 5 tháng 5 — tết Đoan ngọ).</p><p>Tư Mã Thiên đánh giá ông trong <i>Khuất Nguyên Giả Sinh liệt truyện</i> (<i>Sử ký</i>).</p>"
      },
      {
       "h": "Ly tao",
       "html": "<p><i>Ly tao</i> là bài thơ trữ tình <b>dài nhất</b> thời cổ đại Trung Quốc: <b>373 câu, 2.490 chữ</b>. Nhan đề: Tư Mã Thiên giải là “gặp nỗi lo” (ly = gặp, tao = lo âu); Ban Cố giải là “ly biệt” u sầu.</p><p><b>Bố cục tám phần</b> (tóm tắt): giới thiệu gia thế, hoài bão → thăng trầm chính trị → nỗi lòng sau khi bị hại → lời khuyên và lý tưởng → cầu nữ, du hành lên trời → kết thúc bằng nỗi đau chia cắt, nghĩ đến cái chết.</p><p>Đặc điểm: nửa đầu viết <b>tả thực</b>, nửa sau <b>lãng mạn</b> — mơ cầu thần, cưỡi rồng phượng bay lên trời, nhưng nhìn xuống quê hương mà không đành đi. Mở đầu bằng <b>gia phả</b> “Đế Cao Dương chi miêu duệ hề” là lối rất lạ trong thơ cùng thời.</p>"
      },
      {
       "h": "Cửu ca, Cửu chương, Thiên vấn và các tác giả khác",
       "html": "<ul><li><b>Cửu ca</b>: 11 bài (“chín” là con số tượng trưng), liên quan tế thần; nhiều bài là <b>tình ca giữa thần và người</b> (Tương quân, Tương phu nhân, Thiếu tư mệnh) — bối cảnh vu thuật dân gian.</li><li><b>Cửu chương</b>: chín bài (Tích tụng, Thiệp giang, Ai Dĩnh, Trừu tư, Hoài sa, Tư mỹ nhân, Tích vãng nhật, Quất tụng, Bi hồi phong) — thơ tự sự, giãi bày khi bị đày.</li><li><b>Thiên vấn</b> (Hỏi trời): hàng trăm câu hỏi về thiên văn, thần thoại, lịch sử; phần lớn câu bốn chữ.</li><li><i>Ngư phủ</i>, <i>Bốc cư</i>, <i>Viễn du</i>: tác giả còn tranh luận.</li><li><b>Tống Ngọc</b> (cùng thời, hơi muộn): <i>Cửu biện</i> (nổi tiếng “bi thu”), <i>Cao Đường phú</i>, <i>Thần nữ phú</i>… mở đường cho phú.</li></ul>"
      },
      {
       "h": "Nghệ thuật Sở từ và so sánh với Kinh Thi",
       "html": "<ul><li><b>Bút pháp lãng mạn</b>: trí tưởng tượng phong phú, thần thoại, truyền thuyết hoà vào tâm trạng.</li><li><b>Hương thảo mỹ nhân</b>: dùng cỏ thơm (giang ly, bạch chỉ, thu lan, mộc lan…) và “mỹ nhân” làm ẩn dụ phẩm chất, lý tưởng và quan hệ vua tôi — khác “khởi hứng” của Kinh Thi và không phải so sánh đơn thuần.</li><li><b>Thần thoại, vu thuật</b>: không chỉ trang trí — là con đường thoát hiện thực (Ly tao), bối cảnh tế lễ (Cửu ca), nội dung hỏi (Thiên vấn).</li><li><b>Thể thơ, âm điệu</b>: câu dài ngắn, chữ “hề”.</li></ul><table class=\"tb\"><tr><th>Tiêu chí</th><th>Kinh Thi</th><th>Sở từ</th></tr><tr><td>Vùng</td><td>Hoàng Hà (Bắc)</td><td>Trường Giang (Nam)</td></tr><tr><td>Tác giả</td><td>Phần lớn vô danh</td><td>Cá nhân: Khuất Nguyên, Tống Ngọc</td></tr><tr><td>Thể</td><td>Bốn chữ, chương lặp</td><td>Dài ngắn, chữ “hề”, bài dài</td></tr><tr><td>Bút pháp</td><td>Hiện thực, hứng – tỉ</td><td>Lãng mạn, hương thảo mỹ nhân</td></tr><tr><td>Tinh thần</td><td>Cảm xúc có chuẩn mực</td><td>Cái tôi mãnh liệt</td></tr></table><p><b>Ảnh hưởng</b>: Giả Nghị (viết điếu Khuất Nguyên), Tư Mã Thiên, thể phú đời Hán; hình ảnh Khuất Nguyên thành biểu tượng người trung trực bị oan.</p>"
      }
     ],
     "texts": [
      {
       "title": "Ly tao — hai câu mở đầu",
       "src": "Khuất Nguyên · Ly tao",
       "lang": "zh-TW",
       "orig": "帝高陽之苗裔兮，朕皇考曰伯庸。",
       "reading": "Đế Cao Dương chi miêu duệ hề, trẫm hoàng khảo viết Bá Dung.",
       "vi": "Ta là con cháu xa của đế Cao Dương, cha ta (đã mất) tên là Bá Dung.",
       "notes": [
        [
         "苗裔 miêu duệ",
         "dòng dõi xa"
        ],
        [
         "兮 hề",
         "trợ từ làm nhịp, đặc trưng Sở từ"
        ],
        [
         "朕 trẫm",
         "ta (thời Tiên Tần ai cũng dùng)"
        ]
       ],
       "guide": [
        "Vì sao nhà thơ mở đầu bằng gia phả?",
        "Câu thơ dài, có chữ “hề” khác Kinh Thi thế nào?"
       ],
       "comment": "<p>Mở bằng gia phả cho thấy ý thức mạnh về <b>cái tôi</b> và dòng dõi vương tộc — nền cho nỗi đau bị chính vua mình ruồng bỏ. Nhịp câu dài, mềm, có “hề” là điểm khác biệt so với bốn chữ của Kinh Thi.</p>"
      }
     ],
     "concepts": [
      {
       "id": "st-sotu",
       "term": "Sở từ",
       "def": "Lời ca nước Sở: thể thơ do thi nhân Sở sáng tạo từ dân ca phương Nam (câu dài ngắn, chữ “hề”) và tuyển tập do Lưu Hướng sưu tập, Vương Dật chú.",
       "ex": "Ly tao, Cửu ca, Cửu chương, Thiên vấn.",
       "counter": "Kinh Thi (phương Bắc, bốn chữ).",
       "rel": [
        "st-huongthao"
       ]
      },
      {
       "id": "st-huongthao",
       "term": "Hương thảo mỹ nhân",
       "def": "Thủ pháp ẩn dụ dùng cỏ thơm và mỹ nhân để chỉ phẩm chất, lý tưởng và quan hệ vua tôi.",
       "ex": "Giang ly, bạch chỉ, thu lan, mộc lan; “mỹ nhân” ám chỉ nhà vua.",
       "counter": "“Khởi hứng” của Kinh Thi.",
       "rel": [
        "st-sotu",
        "kt-phutihung"
       ]
      },
      {
       "id": "st-lytao",
       "term": "Ly tao",
       "def": "Bài thơ trữ tình dài nhất cổ đại Trung Quốc (373 câu, 2.490 chữ) của Khuất Nguyên; tám phần; nửa đầu tả thực, nửa sau lãng mạn.",
       "ex": "Cầu nữ, cưỡi rồng phượng lên trời nhưng nhìn quê cũ mà không đi.",
       "counter": "Thiên vấn (hỏi trời).",
       "rel": [
        "st-sotu"
       ]
      },
      {
       "id": "st-phongtao",
       "term": "Phong – Tao",
       "def": "Hai nguồn của thơ trữ tình cổ điển Trung Quốc: Phong (Kinh Thi: hiện thực) và Tao (Ly tao, Sở từ: lãng mạn).",
       "ex": "Lý Bạch kế thừa Tao; Đỗ Phủ kế thừa Phong.",
       "counter": "Phong – Nhã.",
       "rel": [
        "st-sotu",
        "kt-pnt"
       ]
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Chữ nào là đặc trưng nhịp điệu của câu thơ Sở từ?",
       "o": [
        "hề (兮)",
        "hồ",
        "dã",
        "giả"
       ],
       "a": 0,
       "why": "Chữ “hề” làm nhịp, giúp câu dài ngắn co giãn."
      },
      {
       "t": "mcq",
       "q": "Ly tao gồm bao nhiêu câu?",
       "o": [
        "305",
        "373 (2.490 chữ)",
        "82",
        "1.000"
       ],
       "a": 1,
       "why": "373 câu, 2.490 chữ — bài trữ tình dài nhất thời cổ đại Trung Quốc."
      },
      {
       "t": "mcq",
       "q": "Ai là người sưu tập Sở từ đời Hán?",
       "o": [
        "Tư Mã Thiên",
        "Lưu Hướng",
        "Mao Hanh",
        "Ban Cố"
       ],
       "a": 1,
       "why": "Lưu Hướng sưu tập; Vương Dật chú (Sở từ chương cú)."
      },
      {
       "t": "mcq",
       "q": "Khuất Nguyên tự tử ở đâu?",
       "o": [
        "Sông Mịch La",
        "Sông Hoàng Hà",
        "Hồ Động Đình",
        "Sông Hán"
       ],
       "a": 0,
       "why": "Sau khi kinh đô Dĩnh bị Tần chiếm; về sau thành tết Đoan ngọ."
      },
      {
       "t": "mcq",
       "q": "“Hương thảo mỹ nhân” là…",
       "o": [
        "Một thể thơ",
        "Thủ pháp ẩn dụ dùng cỏ thơm, mỹ nhân để chỉ phẩm chất, lý tưởng, quan hệ vua tôi",
        "Một bài của Tống Ngọc",
        "Tên một tập thơ"
       ],
       "a": 1,
       "why": "Đặc điểm nghệ thuật 1.2.6.2."
      },
      {
       "t": "mcq",
       "q": "Tác phẩm nào có hàng trăm câu hỏi về thiên văn, thần thoại, lịch sử?",
       "o": [
        "Cửu ca",
        "Cửu chương",
        "Thiên vấn",
        "Ly tao"
       ],
       "a": 2,
       "why": "Thiên vấn (Hỏi trời): bốn chữ, nhiều câu hỏi."
      },
      {
       "t": "mcq",
       "q": "Điểm khác cốt lõi giữa Sở từ và Kinh Thi là…",
       "o": [
        "Sở từ có tác giả cá nhân, bút pháp lãng mạn; Kinh Thi phần lớn vô danh, hiện thực",
        "Cả hai đều bốn chữ",
        "Sở từ ra đời trước Kinh Thi",
        "Kinh Thi có chữ “hề”"
       ],
       "a": 0,
       "why": "Xem bảng so sánh Kinh Thi – Sở từ."
      }
     ],
     "socra": [
      "Vì sao nói Ly tao mở ra “cái tôi” trong thơ trữ tình Trung Quốc?",
      "Hương thảo mỹ nhân khác phép hứng của Kinh Thi ở điểm nào?",
      "Nếu bạn là Khuất Nguyên, “bay lên trời” (phần lãng mạn) giải quyết được gì mà “tả thực” không giải quyết được?"
     ],
     "feynman": "Kể lại cuộc đời Khuất Nguyên và nói vì sao Ly tao là “bài thơ lãng mạn đầu tiên”, trong 6–8 câu.",
     "essay": "So sánh Kinh Thi và Sở từ theo các tiêu chí: vùng, tác giả, thể, bút pháp, tinh thần; nêu ảnh hưởng của hai nguồn này lên thơ Đường (300–400 chữ).",
     "exam": {
      "points": [
       "Sở từ: lời ca nước Sở; dựa trên dân ca phương Nam; Lưu Hướng sưu tập, Vương Dật chú",
       "Khuất Nguyên (khoảng 340? TCN): quý tộc, bị gièm pha, bị đày, tự trầm Mịch La",
       "Ly tao: 373 câu, 2.490 chữ; tám phần; nửa đầu tả thực, nửa sau lãng mạn",
       "Cửu ca (11 bài, tế thần – tình ca thần người), Cửu chương (9 bài), Thiên vấn (hỏi trời); Ngư phủ, Bốc cư, Viễn du còn nghi vấn",
       "Tống Ngọc và các tác giả khác",
       "Đặc điểm: bút pháp lãng mạn, hương thảo mỹ nhân, thần thoại – vu thuật, chữ “hề”",
       "So sánh Kinh Thi – Sở từ; ảnh hưởng: Giả Nghị, Tư Mã Thiên, phú Hán, Phong–Tao"
      ],
      "qs": [
       "Phân biệt “tỉ hứng” của Khuất Nguyên với “hứng” của Kinh Thi."
      ]
     },
     "readings": [
      "Giáo trình mục 1.2 (1.2.1 – 1.2.7)"
     ]
    },
    {
     "kind": "thi",
     "id": "han-nguy-luc-trieu",
     "short": "Hán–Ngụy–Lục triều",
     "title": "1.3. Thơ Hán – Ngụy – Lục triều",
     "sub": "Nhạc phủ · Cổ thi thập cửu thủ · Kiến An · Chính Thủy · Đào Tiềm · Tạ Linh Vận · Vĩnh Minh",
     "who": "Hán – Ngụy – Tấn – Nam Bắc triều",
     "goals": [
      "Vẽ được tuyến tiến triển bốn trăm năm: Nhạc phủ → Cổ thi → Kiến An → Chính Thủy → Thái Khang → Đào Tiềm → Nam Bắc triều",
      "Nêu đặc điểm dân ca Nhạc phủ, Mộc Lan từ",
      "Phân biệt Tào Tháo – Tào Phi – Tào Thực; Nguyễn Tịch – Kê Khang",
      "Phân tích thơ điền viên Đào Tiềm và phía “bất bình”",
      "Giải thích thể Vĩnh Minh và bước chuyển cổ thể → cận thể"
     ],
     "q": "Từ bốn chữ Kinh Thi đến ngũ ngôn, thất ngôn, từ dân ca đến thơ điền viên và thơ sơn thủy — điều gì thay đổi trong thơ trong bốn thế kỷ ấy?",
     "context": "<p>Giai đoạn từ sau Sở từ đến trước Đường kéo dài khoảng <b>bốn trăm năm</b>, là lúc <b>hình thành thơ ngũ ngôn và thất ngôn</b> và chuẩn bị về thanh luật cho thơ Đường. Học bài này theo dòng thời gian và theo từng nhân vật đại diện.</p>",
     "lecture": [
      {
       "h": "Nhạc phủ dân ca đời Hán",
       "html": "<p>Tầng lớp trên đời Hán thích “tục nhạc” nên nhà nước lập <b>Nhạc phủ</b> sưu tầm dân ca (cơ quan còn đến Ngụy, Tấn). Dân ca Nhạc phủ “cảm vì buồn vui, nhân việc mà làm” — kế thừa tinh thần hiện thực của Kinh Thi. Đề tài: nỗi khổ người lao động, chiến tranh, tình yêu hôn nhân.</p><p>Nghệ thuật: ngôn ngữ giản dị, nhịp tự do, trùng điệp, kể bằng ngôi thứ nhất hoặc đối thoại; thể thơ chuyển dần sang <b>ngũ ngôn</b>, có truyện thơ dài.</p>"
      },
      {
       "h": "Cổ thi thập cửu thủ",
       "html": "<p>Nhóm 19 bài thơ <b>ngũ ngôn vô danh</b> (được <i>Văn tuyển</i> của Tiêu Thống chọn). Niên đại và tác giả còn tranh luận (cuối Đông Hán).</p><p>Ba mạch cảm xúc: <b>a) ly biệt, tương tư</b> (<i>Hành hành trùng hành hành</i>, <i>Thanh thanh hà bạn thảo</i>, <i>Điều điều Khiên Ngưu tinh</i>…); <b>b) nỗi đời ngắn ngủi, hành lạc kịp thời</b>; <b>c) thất chí, lỡ vận của kẻ sĩ</b>.</p><p>Thành tựu ngũ ngôn: nhịp 2–3 tự nhiên hơn bốn chữ, dung lượng đủ chứa cả cảnh lẫn tình.</p>"
      },
      {
       "h": "Kiến An và Chính Thủy",
       "html": "<p><b>Kiến An</b> (196–220, niên hiệu Hán Hiến đế): Tào Tháo thống nhất miền Bắc, quanh ông tụ họp văn nhân. “Phong cốt Kiến An”: hào hùng, bi tráng, phản ánh loạn li.</p><ul><li><b>Tào Tháo</b> (155–220): chí lớn mà xót dân; <i>Hao lý hành</i>, <i>Đoản ca hành</i>.</li><li><b>Tào Phi</b> (187–226): <i>Yên ca hành</i> — một trong những bài thất ngôn hoàn chỉnh sớm nhất.</li><li><b>Tào Thực</b> (192–232): nhà thơ lớn nhất nhóm; hai thời kỳ (trước/sau khi Tào Phi lên ngôi, bị đàn áp).</li><li><b>Kiến An thất tử</b>, tiêu biểu <b>Vương Xán</b> (<i>Thất ai thi</i>).</li></ul><p><b>Chính Thủy</b> (240–248, Tào Phương): <b>Nguyễn Tịch</b> (210–263; 82 bài <i>Vịnh hoài thi</i> — kín đáo, nhiều tỉ hứng) và <b>Kê Khang</b> (223–263; thẳng, cao ngạo, bốn chữ, nghị luận, <i>Thư tuyệt giao với Sơn Cự Nguyên</i>). Cả hai mất năm 263 khi họ Tư Mã đoạt quyền Ngụy.</p>"
      },
      {
       "h": "Thái Khang, Đông Tấn và Đào Tiềm",
       "html": "<p><b>Thái Khang</b> (280–289): Phan Nhạc, Lục Cơ (thơ còn 104 bài, đẹp hình thức, mô phỏng), Tả Tư (xuất thân hàn vi, <i>Vịnh sử</i>, khí cốt mạnh — “phong cốt Tả Tư”), Quách Phác, Lưu Côn.</p><p><b>Đào Tiềm / Đào Uyên Minh</b> (365–427): ra làm quan vài lần rồi về ẩn; “nhà thơ điền viên”. Thơ điền viên giản dị, tự nhiên, ngôn ngữ như đời thường; nhưng cũng có <b>phía bất bình</b> (<i>Vịnh Kinh Kha</i>, đồng cảm anh hùng thất bại) — nhà thơ không chỉ nhàn. Bài phú nổi tiếng: <i>Quy khứ lai từ</i>.</p>"
      },
      {
       "h": "Nam Bắc triều: sơn thủy, Vĩnh Minh, dân ca hai miền",
       "html": "<ul><li><b>Tạ Linh Vận</b> (385–433): thơ sơn thủy; gọt câu chữ, nhiều điển cố. Cùng Nhan Diên Chi.</li><li><b>Thể Vĩnh Minh</b> (Tạ Diễu 464–499, Thẩm Ước 441–513): chú ý <b>thanh luật (tứ thanh, bát bệnh)</b> — bước chuyển từ “cổ thể” tự do sang “cận thể” có cách luật, chuẩn bị cho thơ Đường.</li><li><b>Dân ca Nam triều</b>: <i>Ngô thanh ca khúc</i>, <i>Tây khúc ca</i> — tình ca, ngắn, mềm.</li><li><b>Dân ca Bắc triều</b> (<i>Lương cổ giác hành xuý khúc</i>): thượng võ, ngoan cường; <i>Mộc Lan từ</i> (cô gái thay cha tòng quân).</li></ul><p>Vị trí chung: giai đoạn này nối Kinh Thi – Sở từ với Đường, “tập dượt” ngũ ngôn, thất ngôn, thanh luật, thơ sơn thủy – điền viên.</p>"
      }
     ],
     "texts": [
      {
       "title": "Ẩm tửu (Đào Tiềm) — hai câu nổi tiếng",
       "src": "Đào Tiềm · Ẩm tửu (bài 5)",
       "lang": "zh-TW",
       "orig": "采菊東籬下，悠然見南山。",
       "reading": "Thái cúc đông ly hạ, du nhiên kiến Nam sơn.",
       "vi": "Hái cúc dưới hàng rào phía đông, thong thả ngẩng lên thấy núi Nam.",
       "notes": [
        [
         "悠然 du nhiên",
         "ung dung, thư thái"
        ],
        [
         "南山 Nam sơn",
         "núi Lư (hay núi phía Nam)"
        ]
       ],
       "guide": [
        "Chữ “kiến” (thấy) khác “vọng” (nhìn) thế nào?",
        "Nhà thơ có “làm thơ” hay “sống” trong hai câu này?"
       ],
       "comment": "<p>Cảnh và tình hoà làm một, không dụng ý: đây là tiêu biểu thơ <b>điền viên</b> — ngôn ngữ tự nhiên như đời thường. Nhưng nên nhớ Đào Tiềm còn có phía bất bình, không chỉ “nhàn”.</p>"
      }
     ],
     "concepts": [
      {
       "id": "hn-nhacphu",
       "term": "Nhạc phủ",
       "def": "Cơ quan đời Hán sưu tầm dân ca; nay chỉ cả dân ca (đề tài khổ cực người lao động, chiến tranh, tình yêu; ngôn ngữ giản dị, trùng điệp) và thể thơ nhạc phủ.",
       "ex": "Mộc Lan từ (Bắc triều).",
       "counter": "Thơ cung đình.",
       "rel": [
        "hn-conthe"
       ]
      },
      {
       "id": "hn-kienan",
       "term": "Phong cốt Kiến An",
       "def": "Phong cách hào hùng, bi tráng của thơ Kiến An (196–220), phản ánh loạn li; đại diện Tam Tào và Kiến An thất tử.",
       "ex": "Hao lý hành (Tào Tháo), Thất ai thi (Vương Xán).",
       "counter": "Thể Vĩnh Minh.",
       "rel": [
        "hn-chinhthuy"
       ]
      },
      {
       "id": "hn-chinhthuy",
       "term": "Thơ Chính Thủy",
       "def": "Thơ thời Chính Thủy (240–248) của Nguyễn Tịch và Kê Khang, phản ứng với lễ giáo và quyền họ Tư Mã: Nguyễn Tịch kín đáo, tỉ hứng; Kê Khang thẳng, cao ngạo.",
       "ex": "82 bài Vịnh hoài thi.",
       "counter": "Thơ điền viên.",
       "rel": [
        "hn-kienan"
       ]
      },
      {
       "id": "hn-dienvien",
       "term": "Thơ điền viên",
       "def": "Thơ về cuộc sống ruộng vườn của Đào Tiềm: giản dị, tự nhiên, cảnh tình hoà quyện; nhưng không phải không có nỗi bất bình.",
       "ex": "Thái cúc đông ly hạ, du nhiên kiến Nam sơn.",
       "counter": "Thơ sơn thủy gọt giũa của Tạ Linh Vận.",
       "rel": []
      },
      {
       "id": "hn-conthe",
       "term": "Cổ thể → cận thể (thể Vĩnh Minh)",
       "def": "Thể Vĩnh Minh (Tạ Diễu, Thẩm Ước) chú trọng thanh luật — bước chuyển từ cổ thể tự do sang cận thể có cách luật, tiền đề của Đường luật.",
       "ex": "Tứ thanh, bát bệnh.",
       "counter": "Nhạc phủ dân ca.",
       "rel": [
        "hn-nhacphu"
       ]
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Thể thơ chủ yếu của Cổ thi thập cửu thủ?",
       "o": [
        "Bốn chữ",
        "Ngũ ngôn",
        "Thất ngôn",
        "Tạp ngôn"
       ],
       "a": 1,
       "why": "Mười chín bài ngũ ngôn vô danh."
      },
      {
       "t": "mcq",
       "q": "Kiến An (196–220) là niên hiệu của…",
       "o": [
        "Hán Hiến đế",
        "Ngụy Văn đế",
        "Tấn Vũ đế",
        "Tề Vũ đế"
       ],
       "a": 0,
       "why": "Hán Hiến đế — Tào Tháo thống nhất miền Bắc."
      },
      {
       "t": "mcq",
       "q": "Bài thất ngôn hoàn chỉnh sớm nhất gắn với…",
       "o": [
        "Tào Tháo",
        "Tào Phi (Yên ca hành)",
        "Tào Thực",
        "Vương Xán"
       ],
       "a": 1,
       "why": "Yên ca hành của Tào Phi."
      },
      {
       "t": "mcq",
       "q": "Nguyễn Tịch nổi tiếng với tác phẩm…",
       "o": [
        "Vịnh hoài thi (82 bài)",
        "Thất ai thi",
        "Quy khứ lai từ",
        "Mộc Lan từ"
       ],
       "a": 0,
       "why": "Vịnh hoài thi — kín đáo, nhiều tỉ hứng."
      },
      {
       "t": "mcq",
       "q": "Đào Tiềm không chỉ là nhà thơ nhàn mà còn…",
       "o": [
        "Chỉ làm thơ tình",
        "Có phía bất bình, đồng cảm anh hùng thất bại (Vịnh Kinh Kha)",
        "Là nhà thơ cung đình",
        "Là người khởi xướng Vĩnh Minh"
       ],
       "a": 1,
       "why": "1.3.6.3: “nhà thơ không chỉ nhàn”."
      },
      {
       "t": "mcq",
       "q": "Thể Vĩnh Minh do ai đề xướng?",
       "o": [
        "Tạ Diễu và Thẩm Ước",
        "Tào Thực",
        "Tạ Linh Vận",
        "Nguyễn Tịch"
       ],
       "a": 0,
       "why": "Chuyển từ cổ thể sang cận thể, chú trọng thanh luật."
      },
      {
       "t": "mcq",
       "q": "Mộc Lan từ thuộc…",
       "o": [
        "Dân ca Nam triều",
        "Dân ca Bắc triều",
        "Cổ thi thập cửu thủ",
        "Thơ Kiến An"
       ],
       "a": 1,
       "why": "Dân ca Bắc triều: thượng võ, ngoan cường."
      }
     ],
     "socra": [
      "Vì sao nói thơ điền viên của Đào Tiềm “không chỉ nhàn”?",
      "Kê Khang và Nguyễn Tịch cùng chống lễ giáo nhưng khác nhau thế nào?",
      "Thể Vĩnh Minh đã chuẩn bị gì cho thơ Đường?"
     ],
     "feynman": "Kể trong 8 câu tiến trình thơ Trung Quốc từ Nhạc phủ đến Vĩnh Minh, nêu một tác giả đại diện cho mỗi chặng.",
     "essay": "Phân tích đặc điểm thơ Kiến An và so sánh với thơ Chính Thủy (Nguyễn Tịch – Kê Khang) theo nội dung và giọng điệu (300–400 chữ).",
     "exam": {
      "points": [
       "Bốn chặng: Hán (Nhạc phủ, Cổ thi) → Kiến An – Chính Thủy → Tây Tấn, Đông Tấn (Đào Tiềm) → Nam Bắc triều (sơn thủy, Vĩnh Minh)",
       "Nhạc phủ dân ca: hiện thực, giản dị, kể chuyện; Mộc Lan từ (Bắc triều)",
       "Cổ thi thập cửu thủ: ngũ ngôn vô danh; ba mạch cảm xúc (ly biệt – đời ngắn – thất chí)",
       "Kiến An: Tam Tào + thất tử (Vương Xán); Chính Thủy: Nguyễn Tịch (82 Vịnh hoài), Kê Khang",
       "Thái Khang: Lục Cơ, Phan Nhạc, Tả Tư; Đông Tấn: Quách Phác, Lưu Côn",
       "Đào Tiềm (365–427): điền viên + bất bình; Tạ Linh Vận: sơn thủy",
       "Vĩnh Minh (Tạ Diễu, Thẩm Ước): cổ thể → cận thể"
      ],
      "qs": [
       "So sánh thơ điền viên Đào Tiềm và thơ sơn thủy Tạ Linh Vận."
      ]
     },
     "readings": [
      "Giáo trình mục 1.3 (1.3.1 – 1.3.8)"
     ]
    }
   ]
  },
  {
   "title": "Chương 1 · Thơ trữ tình Trung Quốc (2) — Thơ Đường",
   "lessons": [
    {
     "kind": "thi",
     "id": "duong-khaiquat",
     "short": "Đường: khái quát",
     "title": "1.4.1. Thơ Đường: khái quát, phân kỳ, hai khuynh hướng",
     "sub": "Quy mô · nguyên nhân hưng thịnh · Sơ–Thịnh–Trung–Vãn · lãng mạn và hiện thực",
     "who": "Thơ Đường (618–907)",
     "goals": [
      "Nêu quy mô Toàn Đường thi (~48.900 bài, hơn 2.300 tác giả)",
      "Phân tích bốn nhóm nguyên nhân hưng thịnh",
      "Thuộc bảng phân kỳ bốn giai đoạn: mốc, đặc điểm, tác giả",
      "Lập bảng hai khuynh hướng: trữ tình lãng mạn / phản ánh hiện thực (con người vũ trụ – con người xã hội)"
     ],
     "q": "Vì sao một triều đại ba thế kỷ có thể để lại gần năm vạn bài thơ — và vì sao loạn An – Sử lại là “bản lề” của cả nền thơ?",
     "context": "<p>Nhà Đường tồn tại gần ba thế kỷ (<b>618–907</b>), là thời cực thịnh của chế độ phong kiến Trung Quốc và “thời đại hoàng kim” của thơ. Bài này cho bạn <b>khung</b> để đặt mọi tác giả ở các bài sau: phân kỳ + hai khuynh hướng.</p>",
     "lecture": [
      {
       "h": "Vị trí và quy mô",
       "html": "<p><i>Toàn Đường thi</i> (biên soạn đời Thanh, niên hiệu Khang Hy) thu khoảng <b>48.900 bài của hơn 2.300 tác giả</b>; con số thực chắc chắn lớn hơn. Tác giả thuộc mọi tầng lớp: vua chúa, quan lại, nho sĩ, nhà sư, đạo sĩ, kỹ nữ, cả người lao động.</p><p>Mỗi nhà thơ lớn một giọng: <b>Lý Bạch</b> lãng mạn phóng khoáng, <b>Đỗ Phủ</b> trầm uất sâu sắc, <b>Vương Duy</b> thanh tĩnh đạm bạc, <b>Lý Hạ</b> kỳ quái diễm lệ.</p>"
      },
      {
       "h": "Bốn nhóm nguyên nhân hưng thịnh",
       "html": "<table class=\"tb\"><tr><th>Nhóm</th><th>Nội dung</th></tr><tr><td>Xã hội – lịch sử</td><td>Thống nhất, thái bình từ Thái Tông đến Huyền Tông; giao lưu rộng; chiến tranh mở cõi nuôi dòng thơ biên tái và thơ phản chiến; <b>loạn An – Sử (755–763)</b> là bước ngoặt: từ lãng mạn sang hiện thực; Vãn Đường: buồn, hoài cổ.</td></tr><tr><td>Tư tưởng</td><td>Nho – Phật – Đạo cùng phát triển, dung hợp; <b>Thiền tông</b> ảnh hưởng thơ trữ tình (tư duy trực giác, “ý tại ngôn ngoại”).</td></tr><tr><td>Văn hoá – giáo dục</td><td>Khoa cử (từ Tùy), <b>thi thơ phú để lấy tiến sĩ</b>; hội họa, âm nhạc, thư pháp thâm nhập thơ.</td></tr><tr><td>Truyền thống thơ ca</td><td>Hơn nghìn năm thơ trước đó (Kinh Thi, Sở từ, Nhạc phủ, Kiến An, Đào Uyên Minh, Tạ Linh Vận, dân ca Nam–Bắc triều); thanh luật Thẩm Ước → luật thi.</td></tr></table>"
      },
      {
       "h": "Phân kỳ",
       "html": "<p>Cách chia bốn giai đoạn có từ các nhà phê bình đời Minh (Cao Bính, <i>Đường thi phẩm vựng</i>).</p><table class=\"tb\"><tr><th>Giai đoạn</th><th>Mốc</th><th>Đặc điểm</th><th>Tác giả</th></tr><tr><td>Sơ Đường</td><td>618–khoảng 713</td><td>Thoát lối cung đình diễm lệ Lục triều; mở rộng đề tài; định hình luật thi</td><td>Sơ Đường tứ kiệt (Vương Bột, Dương Quýnh, Lư Chiếu Lân, Lạc Tân Vương), Trần Tử Ngang, Thẩm Thuyên Kỳ, Tống Chi Vấn, Trương Nhược Hư</td></tr><tr><td>Thịnh Đường</td><td>khoảng 713–766 (Khai Nguyên, Thiên Bảo)</td><td>Đỉnh cao; khí phách hào hùng; hai phái sơn thuỷ điền viên và biên tái</td><td>Mạnh Hạo Nhiên, Vương Duy, Cao Thích, Sầm Tham, Vương Xương Linh, Vương Chi Hoán, <b>Lý Bạch, Đỗ Phủ</b></td></tr><tr><td>Trung Đường</td><td>khoảng 766–835</td><td>Sau An – Sử; khuynh hướng hiện thực; Tân nhạc phủ; tìm tòi đổi mới</td><td>Bạch Cư Dị, Nguyên Chẩn, Trương Tịch, Vương Kiến, Hàn Dũ, Mạnh Giao, Liễu Tông Nguyên, Lưu Vũ Tích, Lý Hạ</td></tr><tr><td>Vãn Đường</td><td>khoảng 836–907</td><td>Xã hội suy tàn; hoài cổ, cảm thương, trữ tình kín đáo tinh tế</td><td>Đỗ Mục, Lý Thương Ẩn, Ôn Đình Quân, Bì Nhật Hưu, Đỗ Tuân Hạc</td></tr></table>"
      },
      {
       "h": "Hai khuynh hướng sáng tác",
       "html": "<table class=\"tb\"><tr><th></th><th>Trữ tình lãng mạn</th><th>Phản ánh hiện thực</th></tr><tr><td>Nguyên tắc</td><td>Chủ quan: tái tạo thế giới theo chủ thể</td><td>Khách quan: tái hiện cuộc sống</td></tr><tr><td>Con người</td><td><b>Con người vũ trụ</b></td><td><b>Con người xã hội</b> (đời thường)</td></tr><tr><td>Quan hệ</td><td>Tương giao, thống nhất, hoà điệu</td><td>Đối lập, tương phản</td></tr><tr><td>Không gian – thời gian</td><td>Vũ trụ</td><td>Đời thường</td></tr><tr><td>Thể thơ ưa dùng</td><td>Kim thể (luật thi, tuyệt cú)</td><td>Cổ thể (cổ phong, nhạc phủ)</td></tr><tr><td>Tiêu biểu</td><td>Vương Duy, Mạnh Hạo Nhiên, Lý Bạch</td><td>Đỗ Phủ, Bạch Cư Dị, Nguyên Chẩn, Vương Kiến</td></tr></table><p><b>Hai lưu ý (hay ra thi):</b> (1) tổng thể <b>con người vũ trụ vẫn chiếm ưu thế</b>, có ở cả bốn giai đoạn — ngay Đỗ Phủ, Bạch Cư Dị cũng có nỗi niềm vũ trụ; (2) <b>không đề cao kiểu này hạ thấp kiểu kia</b> — như hai mặt âm – dương của một chỉnh thể, cùng làm nên “cao phong” thơ Đường.</p>"
      }
     ],
     "concepts": [
      {
       "id": "d-anhsu",
       "term": "Loạn An – Sử (755–763)",
       "def": "Cuộc loạn An Lộc Sơn – Sử Tư Minh, bước ngoặt Đường: xã hội từ cực thịnh sang suy thoái; thơ chuyển từ lãng mạn sang hiện thực.",
       "ex": "Đỗ Phủ: Xuân vọng, Tam lại, Tam biệt.",
       "counter": "Khởi nghĩa Hoàng Sào (cuối Đường).",
       "rel": [
        "d-hai"
       ]
      },
      {
       "id": "d-phanky",
       "term": "Bốn giai đoạn thơ Đường",
       "def": "Sơ (618–~713), Thịnh (~713–766), Trung (~766–835), Vãn (~836–907) — chia theo thông lệ từ đời Minh (Cao Bính).",
       "ex": "Thịnh: Lý, Đỗ, Vương Duy; Trung: Bạch Cư Dị; Vãn: Đỗ Mục, Lý Thương Ẩn.",
       "counter": "Chia theo thể thơ.",
       "rel": [
        "d-hai"
       ]
      },
      {
       "id": "d-hai",
       "term": "Hai khuynh hướng thơ Đường",
       "def": "Trữ tình lãng mạn (con người vũ trụ, kim thể, chủ quan) và phản ánh hiện thực (con người xã hội, cổ thể, khách quan); hai mặt âm – dương, không hơn kém.",
       "ex": "Vương Duy – Đỗ Phủ.",
       "counter": "Hai trường phái xung đột.",
       "rel": [
        "d-anhsu",
        "d-phanky"
       ]
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Toàn Đường thi thu khoảng bao nhiêu bài?",
       "o": [
        "~4.890",
        "~48.900",
        "~489.000",
        "~3.000"
       ],
       "a": 1,
       "why": "Khoảng 48.900 bài, hơn 2.300 tác giả."
      },
      {
       "t": "mcq",
       "q": "Giai đoạn nào được coi là đỉnh cao của thơ Đường?",
       "o": [
        "Sơ Đường",
        "Thịnh Đường",
        "Trung Đường",
        "Vãn Đường"
       ],
       "a": 1,
       "why": "Khoảng 713–766; Lý Bạch, Đỗ Phủ, Vương Duy…"
      },
      {
       "t": "mcq",
       "q": "Điều nào KHÔNG phải nguyên nhân hưng thịnh của thơ Đường?",
       "o": [
        "Thi thơ phú lấy tiến sĩ",
        "Nho – Phật – Đạo dung hợp",
        "Độc tôn Nho giáo",
        "Kế thừa truyền thống thơ ca trước đó"
       ],
       "a": 2,
       "why": "Nhà Đường không độc tôn một học thuyết."
      },
      {
       "t": "mcq",
       "q": "Theo giáo trình, khuynh hướng nào chiếm ưu thế tổng thể?",
       "o": [
        "Con người xã hội",
        "Con người vũ trụ",
        "Hai khuynh hướng ngang nhau tuyệt đối",
        "Thơ biên tái"
       ],
       "a": 1,
       "why": "Con người vũ trụ có mặt ở cả bốn giai đoạn."
      },
      {
       "t": "mcq",
       "q": "Thể thơ ưa dùng của khuynh hướng hiện thực là…",
       "o": [
        "Luật thi",
        "Tuyệt cú",
        "Cổ thể (cổ phong, nhạc phủ)",
        "Từ"
       ],
       "a": 2,
       "why": "Hiện thực – cổ thể; lãng mạn – kim thể."
      },
      {
       "t": "mcq",
       "q": "“Sơ Đường tứ kiệt” gồm…",
       "o": [
        "Lý, Đỗ, Vương, Mạnh",
        "Vương Bột, Dương Quýnh, Lư Chiếu Lân, Lạc Tân Vương",
        "Bạch Cư Dị, Nguyên Chẩn, Hàn Dũ, Liễu Tông Nguyên",
        "Đỗ Mục, Lý Thương Ẩn, Ôn Đình Quân, Bì Nhật Hưu"
       ],
       "a": 1,
       "why": "Xem bảng phân kỳ."
      }
     ],
     "socra": [
      "Vì sao loạn An – Sử lại làm thơ chuyển từ lãng mạn sang hiện thực?",
      "Nếu “con người vũ trụ” vẫn chiếm ưu thế, thì Đỗ Phủ — nhà thơ hiện thực — có phải cũng có mặt “vũ trụ” không? Cho ví dụ.",
      "Vì sao giáo trình dặn “không đề cao kiểu này hạ thấp kiểu kia”?"
     ],
     "feynman": "Vẽ lại bảng phân kỳ Đường và hai khuynh hướng, mỗi ô nêu một tác giả.",
     "essay": "Phân tích nguyên nhân hưng thịnh của thơ Đường và vai trò của loạn An – Sử trong sự phân hoá hai khuynh hướng sáng tác (300 chữ).",
     "exam": {
      "points": [
       "618–907; Toàn Đường thi ~48.900 bài / >2.300 tác giả",
       "Nguyên nhân: xã hội thống nhất; Nho–Phật–Đạo dung hợp (Thiền); khoa cử thi thơ; kế thừa truyền thống",
       "Phân kỳ: Sơ 618–~713; Thịnh ~713–766; Trung ~766–835; Vãn ~836–907",
       "Loạn An – Sử (755–763) là bước ngoặt",
       "Hai khuynh hướng: lãng mạn (con người vũ trụ, kim thể) / hiện thực (con người xã hội, cổ thể)",
       "Con người vũ trụ chiếm ưu thế; không đề cao – hạ thấp"
      ],
      "qs": [
       "Phân biệt “trữ tình lãng mạn” và “phản ánh hiện thực” theo nguyên tắc sáng tác."
      ]
     },
     "readings": [
      "Giáo trình 1.4.1"
     ]
    },
    {
     "kind": "thi",
     "id": "duong-thiphap",
     "short": "Thi pháp Đường",
     "title": "1.4.2. Thi pháp thơ Đường",
     "sub": "Con người vũ trụ – xã hội · không gian · thời gian · ngôn ngữ · thủ pháp",
     "who": "Thi pháp thơ Đường",
     "goals": [
      "Định nghĩa thi pháp và nêu bốn phạm trù khảo sát",
      "Phân biệt con người vũ trụ / con người xã hội (cơ sở triết học, biểu hiện)",
      "So sánh không gian vũ trụ / đời thường; thời gian vũ trụ / đời thường",
      "Kể các thủ pháp: tình cảnh giao dung, ý tại ngôn ngoại, lấy động tả tĩnh…"
     ],
     "q": "Vì sao đọc thơ Đường ta luôn thấy “trăng”, “núi”, “lầu cao”, “khách”… — chúng đang nói điều gì về cách người Đường nhìn con người?",
     "context": "<p>Thi pháp là hệ thống phương thức, phương tiện biểu hiện đời sống bằng hình tượng nghệ thuật. Thơ Đường được xét qua bốn phạm trù: <b>quan niệm nghệ thuật về con người, không gian, thời gian, thể loại và ngôn ngữ</b> — trong đó <b>quan niệm về con người là trung tâm</b>, chi phối mọi yếu tố còn lại.</p>",
     "lecture": [
      {
       "h": "Quan niệm nghệ thuật về con người",
       "html": "<p><b>Con người vũ trụ</b>: cơ sở triết học là “thiên nhân hợp nhất”, “thiên nhân tương cảm”. Trang Tử: “Thiên địa dữ ngã tịnh sinh, vạn vật dữ ngã vi nhất”; Lão Tử: “Nhân pháp địa, địa pháp thiên, thiên pháp đạo, đạo pháp tự nhiên”. Con người đặt trong quan hệ tương thông với trời đất.</p><p><b>Con người xã hội</b>: con người trong các quan hệ xã hội, chủ yếu là người “dân đen” đối lập với giai cấp thống trị — quan hệ <b>đối lập, tương phản</b>.</p><p>Quy tắc nhớ nhanh: con người vũ trụ hay <b>buồn</b>; con người đời thường luôn <b>khổ</b>.</p>"
      },
      {
       "h": "Không gian nghệ thuật",
       "html": "<table class=\"tb\"><tr><th></th><th>Không gian vũ trụ</th><th>Không gian đời thường</th></tr><tr><td>Tính chất</td><td>Cao, xa, mở, giãn nở vô hạn</td><td>Thu hẹp, chật chội, “nhãn tiền”</td></tr><tr><td>Cách chiếm lĩnh</td><td><b>Đăng cao</b> (lên cao), <b>viễn du</b> (đi xa)</td><td>Bị dồn vào làng xóm, đường chạy loạn, bến đò, mái nhà dột</td></tr><tr><td>Đơn vị đo</td><td>Thiên lý, vạn lý, tam thiên trượng; vô biên</td><td>Cụ thể nhỏ hẹp: cửa son, vệ đường, bức tường</td></tr></table>"
      },
      {
       "h": "Thời gian nghệ thuật",
       "html": "<p><i>Hoài Nam Tử</i>: “Tứ phương thượng hạ vị chi vũ, vãng cổ lai kim vị chi trụ” — <b>vũ</b> là không gian, <b>trụ</b> là thời gian. Ba đặc trưng của thời gian vũ trụ: (1) <b>gắn bó với không gian</b> (“Vật hoán tinh di kỷ độ thu” — Vương Bột; nhiều đề bài ghép thời gian + địa danh: <i>Xuân giang hoa nguyệt dạ</i>, <i>Phong Kiều dạ bạc</i>); (2) <b>tuần hoàn một chiều</b> (bốn mùa, trăng tròn khuyết; đời người chỉ là khoảnh khắc nên thi nhân gửi khát vọng trường tồn vào thơ); (3) <b>ưu tiên quá khứ</b>: thời gian hoài cổ và thời gian ký ức.</p><table class=\"tb\"><tr><th>Thời gian vũ trụ</th><th>Thời gian đời thường</th></tr><tr><td>Quá khứ</td><td>Hiện tại</td></tr><tr><td>Tâm tưởng, kỷ niệm</td><td>Hành động, sự kiện</td></tr><tr><td>Rộng mở, trường cửu</td><td>Ngắn ngủi, hạn hẹp</td></tr><tr><td>Nhàn nhã, khoan thai</td><td>Vội vàng, gấp gáp</td></tr><tr><td>Nhiều chất thơ</td><td>Đầy tính ký sự</td></tr></table>"
      },
      {
       "h": "Ngôn ngữ và thủ pháp tiêu biểu",
       "html": "<p>Ngôn ngữ thơ Đường chia hai “trường” theo hai khuynh hướng (ở ba cấp độ từ, câu, hình ảnh): thơ vũ trụ thiên về ước lệ, cô đọng, gợi mở; thơ hiện thực thiên về khẩu ngữ, cụ thể.</p><ul><li><b>Tình cảnh giao dung</b>: cảnh và tình hoà nhau, tả cảnh ngụ tình (<i>Hoàng Hạc lâu tống Mạnh Hạo Nhiên…</i>).</li><li><b>Ý tại ngôn ngoại</b>: ý ngoài lời (ảnh hưởng Thiền).</li><li><b>Lấy động tả tĩnh</b> (tiếng chuông Hàn Sơn tự, tiếng chim ở khe).</li><li><b>Đối</b>, <b>nhãn tự</b> (chữ then chốt), điển cố.</li></ul><p><b>Kết luận:</b> thơ Đường nổi bật ở <b>tư duy quan hệ</b> — con người trong quan hệ với trời đất, với quá khứ, với bạn bè, quê hương.</p>"
      }
     ],
     "concepts": [
      {
       "id": "d-vutru",
       "term": "Con người vũ trụ",
       "def": "Con người đặt trong quan hệ tương thông với trời đất (thiên nhân hợp nhất); không gian, thời gian vũ trụ; hay buồn.",
       "ex": "Vương Duy, Mạnh Hạo Nhiên, Lý Bạch.",
       "counter": "Con người xã hội.",
       "rel": [
        "d-xahoi"
       ]
      },
      {
       "id": "d-xahoi",
       "term": "Con người xã hội",
       "def": "Con người nhìn trong quan hệ xã hội, chủ yếu người dân đối lập tầng lớp thống trị; không gian, thời gian đời thường; luôn khổ.",
       "ex": "Đỗ Phủ (Thạch Hào lại), Bạch Cư Dị (Mại thán ông).",
       "counter": "Con người vũ trụ.",
       "rel": [
        "d-vutru"
       ]
      },
      {
       "id": "d-tinhcanh",
       "term": "Tình cảnh giao dung",
       "def": "Cảnh và tình hoà vào nhau; tả cảnh để ngụ tình, không cần nói thẳng cảm xúc.",
       "ex": "Cô phàm viễn ảnh bích không tận — Lý Bạch.",
       "counter": "Tả thực thuần tuý.",
       "rel": [
        "d-ytai"
       ]
      },
      {
       "id": "d-ytai",
       "term": "Ý tại ngôn ngoại / lấy động tả tĩnh",
       "def": "Ý nằm ngoài lời (ảnh hưởng Thiền); dùng một tiếng động nhỏ để làm nổi cái tĩnh.",
       "ex": "Tiếng chim trong Điểu minh giản; tiếng chuông trong Phong Kiều dạ bạc.",
       "counter": "Tả tĩnh bằng tĩnh.",
       "rel": [
        "d-tinhcanh"
       ]
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Yếu tố trung tâm của thi pháp thơ Đường là…",
       "o": [
        "Ngôn ngữ",
        "Quan niệm nghệ thuật về con người",
        "Thể loại",
        "Điển cố"
       ],
       "a": 1,
       "why": "Chi phối mọi yếu tố còn lại."
      },
      {
       "t": "mcq",
       "q": "Cách chiếm lĩnh không gian vũ trụ là…",
       "o": [
        "Đăng cao và viễn du",
        "Bị dồn vào làng xóm",
        "Ngồi trong nhà",
        "Đo bằng tấc"
       ],
       "a": 0,
       "why": "Không gian đời thường mới chật hẹp, nhãn tiền."
      },
      {
       "t": "mcq",
       "q": "Trong “vũ trụ” theo Hoài Nam Tử, “vũ” là gì?",
       "o": [
        "Thời gian",
        "Không gian",
        "Con người",
        "Trời"
       ],
       "a": 1,
       "why": "Vũ = không gian; trụ = thời gian."
      },
      {
       "t": "mcq",
       "q": "Con người vũ trụ hay…, con người đời thường luôn…",
       "o": [
        "vui – khổ",
        "buồn – khổ",
        "khổ – buồn",
        "buồn – vui"
       ],
       "a": 1,
       "why": "“Con người vũ trụ hay buồn, con người đời thường luôn khổ.”"
      },
      {
       "t": "mcq",
       "q": "Đặc trưng nào KHÔNG thuộc thời gian vũ trụ?",
       "o": [
        "Thiên về quá khứ",
        "Rộng mở, trường cửu",
        "Vội vàng, gấp gáp",
        "Nhàn nhã, khoan thai"
       ],
       "a": 2,
       "why": "Vội vàng, gấp gáp là thời gian đời thường."
      },
      {
       "t": "mcq",
       "q": "Cơ sở triết học của “con người vũ trụ” là…",
       "o": [
        "Pháp gia",
        "Thiên nhân hợp nhất (Lão – Trang)",
        "Mặc gia",
        "Âm dương gia thuần tuý"
       ],
       "a": 1,
       "why": "Trang Tử, Lão Tử: người – trời đất tương thông."
      }
     ],
     "socra": [
      "Tại sao không gian đời thường lại thường được tả bằng những vật nhỏ như “cửa son”, “mái nhà dột”?",
      "Thời gian “ưu tiên quá khứ” nói gì về cảm quan của người Đường?",
      "Cho một câu thơ Đường vừa có “tình cảnh giao dung” vừa “lấy động tả tĩnh”."
     ],
     "feynman": "Giải thích bằng ví dụ vì sao “con người vũ trụ hay buồn, con người xã hội luôn khổ”.",
     "essay": "So sánh không gian và thời gian nghệ thuật trong thơ “con người vũ trụ” và thơ “con người xã hội” (a. không gian, b. thời gian, c. ví dụ) — 300 chữ.",
     "exam": {
      "points": [
       "Thi pháp: bốn phạm trù; con người là trung tâm",
       "Con người vũ trụ (thiên nhân hợp nhất; tương giao; hay buồn) / con người xã hội (đối lập; luôn khổ)",
       "Không gian: vũ trụ (cao, xa, mở; đăng cao, viễn du) / đời thường (hẹp, nhãn tiền)",
       "Thời gian: vũ trụ (gắn không gian; tuần hoàn một chiều; ưu tiên quá khứ: hoài cổ + ký ức) / đời thường (hiện tại, hành động)",
       "Thủ pháp: tình cảnh giao dung, ý tại ngôn ngoại, lấy động tả tĩnh, đối, nhãn tự",
       "Kết luận: tư duy quan hệ"
      ],
      "qs": [
       "Tìm ví dụ ngoài giáo trình về “thời gian hoài cổ” trong thơ Việt."
      ]
     },
     "readings": [
      "Giáo trình 1.4.2"
     ]
    },
    {
     "kind": "thi",
     "id": "duong-niemluat",
     "short": "Thể thơ & niêm luật",
     "title": "1.4.3. Thể thơ Đường và niêm luật",
     "sub": "Cổ thể – kim thể · sáu yêu cầu của luật thi · Sơn cư thu minh · Khuê oán",
     "who": "Thể thơ Đường",
     "goals": [
      "Phân loại các thể: cổ phong, nhạc phủ, luật thi, tuyệt cú; tỉ lệ kim thể / cổ thể",
      "Nêu và giải thích sáu yêu cầu: niêm, luật, vần, đối, tiết tấu, bố cục",
      "Điền được mô hình thất ngôn bát cú luật bằng vần bằng",
      "Phân tích mẫu Sơn cư thu minh và Khuê oán"
     ],
     "q": "Vì sao thơ “tâm tình” của người Đường thường dùng khuôn luật chặt chẽ, còn thơ “hiện thực” lại chọn thể tự do?",
     "context": "<p>Nhà thơ Đường dùng hai nhóm thể: <b>cổ thể</b> (cổ phong, nhạc phủ) định hình từ Hán và <b>kim thể</b> (còn gọi cận thể: luật thi, tuyệt cú) manh nha từ Lục triều và hoàn thiện ở Đường. Thống kê: kim thể ~80%, cổ thể ~20%.</p>",
     "lecture": [
      {
       "h": "Bảng thể thơ",
       "html": "<table class=\"tb\"><tr><th>Nhóm</th><th>Thể</th><th>Quy định</th><th>Ví dụ</th></tr><tr><td>Cổ thể</td><td>Cổ phong (ngũ ngôn, thất ngôn)</td><td>Không hạn số câu; không bắt buộc niêm luật, đối; được đổi vần, gieo vần trắc</td><td>Thạch Hào lại; Tĩnh dạ tứ (cổ tuyệt)</td></tr><tr><td>Cổ thể</td><td>Nhạc phủ, ca hành</td><td>Vốn là lời phổ nhạc; câu dài ngắn không đều; tên có “ca, hành, ngâm, dẫn”</td><td>Tương tiến tửu; Binh xa hành; Tỳ bà hành</td></tr><tr><td>Kim thể</td><td>Luật thi (ngũ/thất ngôn bát cú)</td><td>Tám câu; đúng niêm, luật, vần, đối, tiết tấu, bố cục</td><td>Xuân vọng; Đăng cao; Thu hứng</td></tr><tr><td>Kim thể</td><td>Tuyệt cú (ngũ/thất tuyệt)</td><td>Bốn câu; niêm luật như nửa bài luật; không bắt buộc đối</td><td>Khuê oán; Phong Kiều dạ bạc</td></tr></table><p>Lưu ý: <i>Tĩnh dạ tứ</i> bốn câu năm chữ nhưng không theo luật bằng trắc nên xếp “cổ tuyệt”, khác “luật tuyệt”.</p>"
      },
      {
       "h": "Sáu yêu cầu của luật thi",
       "html": "<ol><li><b>Niêm</b> (“dính” theo chiều dọc): tính theo chữ thứ hai, bằng niêm bằng, trắc niêm trắc. Câu 2–3, 4–5, 6–7, 8–1 niêm nhau.</li><li><b>Luật</b> (phối thanh chiều ngang): “nhất tam ngũ bất luận, nhị tứ lục phân minh”; chữ 2 và 6 cùng thanh, chữ 4 ngược; chữ 2 câu 1 bằng → luật bằng, trắc → luật trắc.</li><li><b>Vần</b>: chỉ vần bằng, một vần cả bài, ở cuối câu 1, 2, 4, 6, 8 (câu 1 có thể không gieo).</li><li><b>Đối</b>: bắt buộc ở hai liên giữa (câu 3–4, 5–6): đối thanh, từ loại, ý.</li><li><b>Tiết tấu</b>: bảy chữ ngắt 4/3 (hoặc 2/2/3); năm chữ ngắt 2/3.</li><li><b>Bố cục</b>: (a) đề – thực – luận – kết (phổ biến ở VN; câu 1 phá đề, 2 thừa đề); (b) 2/4/2; (c) 4/4 theo Kim Thánh Thán: tiền giải (tả cảnh) – hậu giải (tả tình). Người Đường trọng “nhất khí quán thông”.</li></ol>"
      },
      {
       "h": "Phân tích mẫu",
       "html": "<p><b>Sơn cư thu minh (Vương Duy, ngũ ngôn bát cú):</b> “Không sơn tân vũ hậu, thiên khí vãn lai thu. Minh nguyệt tùng gian chiếu, thanh tuyền thạch thượng lưu. Trúc huyên quy hoán nữ, liên động hạ ngư chu…” — hai liên giữa đối chỉnh (trăng – suối; trúc – sen); lấy động tả tĩnh (tiếng huyên náo của cô gái giặt; sen động báo thuyền chài); kết “Vương tôn tự khả lưu” bày tỏ ý muốn ở lại — con người vũ trụ hoà vào thiên nhiên.</p><p><b>Khuê oán (Vương Xương Linh, thất ngôn tuyệt cú):</b> người vợ trẻ chưa biết sầu, trang điểm lên lầu; chợt thấy sắc liễu đầu đường mà hối đã để chồng đi tìm công danh — chuyển biến tâm lý chỉ trong bốn câu.</p><p><b>Vì sao tâm tình dùng kim thể, hiện thực dùng cổ thể?</b> Kim thể ngắn gọn, cô đọng, nhạc tính, hợp gợi mà không tả; cổ thể tự do, dung lượng lớn, tự sự – kể việc.</p>"
      }
     ],
     "concepts": [
      {
       "id": "d-kimthe",
       "term": "Kim thể (cận thể) và cổ thể",
       "def": "Kim thể: luật thi, tuyệt cú — theo niêm luật; cổ thể: cổ phong, nhạc phủ — tự do về số câu, vần, niêm luật.",
       "ex": "Xuân vọng (luật thi) / Thạch Hào lại (cổ phong).",
       "counter": "Chỉ phân theo số chữ.",
       "rel": [
        "d-niem"
       ]
      },
      {
       "id": "d-niem",
       "term": "Niêm và luật",
       "def": "Niêm: “dính” thanh theo chiều dọc (chữ thứ hai); luật: phối thanh theo chiều ngang (chữ 2, 4, 6 — “nhị tứ lục phân minh”).",
       "ex": "Câu 2 niêm câu 3; câu 8 niêm câu 1.",
       "counter": "Vần.",
       "rel": [
        "d-kimthe"
       ]
      },
      {
       "id": "d-bocuc",
       "term": "Bố cục luật thi",
       "def": "Đề – thực – luận – kết (phổ biến ở VN); 2/4/2; 4/4 (tiền giải – hậu giải, Kim Thánh Thán).",
       "ex": "Tiền giải tả cảnh, hậu giải tả tình.",
       "counter": "Bố cục theo chương.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Kim thể chiếm khoảng bao nhiêu phần trăm thơ Đường theo thống kê trong giáo trình?",
       "o": [
        "20%",
        "50%",
        "80%",
        "95%"
       ],
       "a": 2,
       "why": "Kim thể ~80%, cổ thể ~20%."
      },
      {
       "t": "mcq",
       "q": "Luật thi bát cú gieo vần ở cuối các câu nào?",
       "o": [
        "1, 2, 4, 6, 8",
        "2, 4, 6, 8",
        "1, 3, 5, 7",
        "Mọi câu"
       ],
       "a": 0,
       "why": "Câu 1 có thể không gieo; vần bằng, độc vận."
      },
      {
       "t": "mcq",
       "q": "Hai liên bắt buộc đối trong luật thi là…",
       "o": [
        "Đề và kết",
        "Thực và luận (câu 3–4, 5–6)",
        "Đề và thực",
        "Luận và kết"
       ],
       "a": 1,
       "why": "Câu 3–4, 5–6."
      },
      {
       "t": "mcq",
       "q": "Tĩnh dạ tứ (Lý Bạch) thường được xếp là…",
       "o": [
        "Luật tuyệt",
        "Cổ tuyệt",
        "Bài luật",
        "Ca hành"
       ],
       "a": 1,
       "why": "Bốn câu năm chữ, không theo luật bằng trắc."
      },
      {
       "t": "mcq",
       "q": "“Nhất tam ngũ bất luận, nhị tứ lục phân minh” nói về…",
       "o": [
        "Niêm",
        "Luật (phối thanh)",
        "Vần",
        "Đối"
       ],
       "a": 1,
       "why": "Chữ 1, 3, 5 linh hoạt; chữ 2, 4, 6 phải đúng thanh."
      },
      {
       "t": "mcq",
       "q": "Tiết tấu câu thất ngôn thường là…",
       "o": [
        "2/3",
        "4/3",
        "3/4/1",
        "5/2"
       ],
       "a": 1,
       "why": "Hoặc 2/2/3; câu năm chữ ngắt 2/3."
      }
     ],
     "socra": [
      "Niêm và luật khác nhau thế nào? Cho ví dụ cụ thể trên một bài thất ngôn bát cú.",
      "Vì sao Khuê oán chỉ bốn câu mà vẫn kể được một biến chuyển tâm lý?",
      "Theo bạn, vì sao thơ hiện thực lại ưa cổ thể?"
     ],
     "feynman": "Giải thích sáu yêu cầu của luật thi cho một bạn chưa biết Đường luật.",
     "essay": "Phân tích bài Sơn cư thu minh theo: a) thể thơ – bố cục, b) hình ảnh – đối, c) lấy động tả tĩnh, d) liên hệ thơ Việt (300 chữ).",
     "exam": {
      "points": [
       "Cổ thể (cổ phong, nhạc phủ) / kim thể (luật thi, tuyệt cú); kim thể ~80%",
       "Sáu yêu cầu: niêm, luật, vần, đối, tiết tấu, bố cục",
       "Niêm: câu 2–3, 4–5, 6–7, 8–1; luật: chữ 2, 4, 6",
       "Vần: chỉ vần bằng, câu 1, 2, 4, 6, 8; đối ở hai liên giữa",
       "Tiết tấu 4/3 (hoặc 2/2/3), 2/3; bố cục đề–thực–luận–kết hoặc tiền giải–hậu giải",
       "Mẫu: Sơn cư thu minh (Vương Duy), Khuê oán (Vương Xương Linh)"
      ],
      "qs": [
       "Vẽ mô hình niêm luật của thất ngôn bát cú luật bằng vần bằng."
      ]
     },
     "readings": [
      "Giáo trình 1.4.3"
     ]
    },
    {
     "kind": "thi",
     "id": "duong-so-thinh",
     "short": "Sơ – Thịnh Đường",
     "title": "1.4.4. Sơ Đường và Thịnh Đường (ngoài Lý, Đỗ)",
     "sub": "Tứ kiệt · Trần Tử Ngang · Mạnh Hạo Nhiên · Vương Duy · phái biên tái",
     "who": "Sơ – Thịnh Đường",
     "goals": [
      "Nêu công lao Sơ Đường: tứ kiệt, Thẩm Thuyên Kỳ – Tống Chi Vấn, Trương Nhược Hư",
      "Phân tích Đăng U Châu đài ca (Trần Tử Ngang)",
      "Trình bày phái sơn thuỷ điền viên: Mạnh Hạo Nhiên, Vương Duy (thi trung hữu hoạ, thiền vị, lấy động tả tĩnh)",
      "Nêu đặc điểm phái biên tái và phân tích Đăng Quán Tước lâu"
     ],
     "q": "Từ lối thơ cung đình diễm lệ của Lục triều, thơ Đường “trở về với đời sống” bằng những bước nào?",
     "context": "<p>Sơ Đường là giai đoạn <b>đặt nền móng</b>: thoát dần lối thơ cung đình, mở rộng đề tài, định hình luật thi. Thịnh Đường có hai phái lớn: <b>sơn thuỷ điền viên</b> và <b>biên tái</b>, cộng hai đỉnh núi Lý Bạch – Đỗ Phủ (học ở các bài sau).</p>",
     "lecture": [
      {
       "h": "Sơ Đường đặt nền móng",
       "html": "<ul><li><b>Sơ Đường tứ kiệt</b> (Vương Bột, Dương Quýnh, Lư Chiếu Lân, Lạc Tân Vương): đưa thơ ra khỏi cung đình ra đời sống, cảnh biên cương, thân phận sĩ tử; Vương Bột nổi tiếng với <i>Đằng Vương các tự</i>.</li><li><b>Thẩm Thuyên Kỳ, Tống Chi Vấn</b>: tổng kết thanh luật từ Lục triều, định hình luật thi.</li><li><b>Trương Nhược Hư</b>: <i>Xuân giang hoa nguyệt dạ</i> (ca hành 36 câu) — thời gian và không gian vũ trụ, câu hỏi về đời người.</li></ul>"
      },
      {
       "h": "Trần Tử Ngang: Đăng U Châu đài ca",
       "html": "<p>“Tiền bất kiến cổ nhân, hậu bất kiến lai giả. Niệm thiên địa chi du du, độc thương nhiên nhi thế há” — bài cổ thể 4 câu: đứng trên đài U Châu thấy mình đơn độc giữa dòng thời gian và vũ trụ. Điểm mạnh: <b>không gian – thời gian vũ trụ</b> thu về một cái tôi cô độc; ngôn ngữ giản dị, mạnh, là tiếng nói “đổi mới Sơ Đường” chống thơ diễm lệ Lục triều.</p>"
      },
      {
       "h": "Phái sơn thuỷ điền viên",
       "html": "<p><b>Mạnh Hạo Nhiên</b> (689–740): thơ ngũ ngôn, tự nhiên, thanh đạm — tiêu biểu <i>Xuân hiểu</i>.</p><p><b>Vương Duy</b> (701–761) — tác gia trọng tâm của phái: tự Ma Cật (từ Duy Ma Cật); làm quan, sau ẩn ở Võng Xuyên. Đặc điểm: (1) <b>“Thi trung hữu hoạ, hoạ trung hữu thi”</b> (Tô Thức nhận xét); (2) <b>Thiền vị</b>: đề cao cái “không”, “tĩnh”, cái tôi tan vào cảnh; (3) <b>lấy động tả tĩnh</b> (tiếng chim, tiếng người, vệt nắng); (4) âm nhạc: câu chữ nhẹ, thanh điệu hài hoà. Phân tích <i>Điểu minh giản</i> (Khe chim kêu): hoa quế rụng, đêm xuân núi vắng, trăng lên chim giật mình kêu — tiếng chim làm nổi cái tĩnh.</p>"
      },
      {
       "h": "Phái biên tái",
       "html": "<p>Nở rộ nhờ chiến tranh mở cõi và nhiều trí thức vào mạc phủ nơi biên ải. Nội dung: cảnh biên cương hùng vĩ khắc nghiệt; khí phách lập công; nỗi nhớ nhà; phản chiến. Tác giả: <b>Cao Thích, Sầm Tham, Vương Xương Linh, Vương Chi Hoán</b>. Phân tích <i>Đăng Quán Tước lâu</i> (Vương Chi Hoán, ngũ tuyệt): “Bạch nhật y sơn tận, Hoàng Hà nhập hải lưu. Dục cùng thiên lý mục, cánh thượng nhất tằng lâu” — cảnh vĩ mô trong hai câu đầu, hai câu sau đúc thành triết lý “muốn thấy xa thì phải lên cao hơn”.</p>"
      }
     ],
     "texts": [
      {
       "title": "Đăng U Châu đài ca (Trần Tử Ngang)",
       "src": "Trần Tử Ngang (661–702)",
       "lang": "zh-TW",
       "orig": "前不見古人，後不見來者。\n念天地之悠悠，獨愴然而涕下。",
       "reading": "Tiền bất kiến cổ nhân, hậu bất kiến lai giả.\nNiệm thiên địa chi du du, độc sảng nhiên nhi thế há.",
       "vi": "Trước không thấy người xưa, sau không thấy người đến.\nNghĩ trời đất mênh mang, một mình đau đáu rơi lệ.",
       "notes": [
        [
         "悠悠 du du",
         "mênh mang, xa vời"
        ],
        [
         "愴然 sảng nhiên",
         "đau xót"
        ]
       ],
       "guide": [
        "“Tiền” và “hậu” mở ra loại thời gian nào?",
        "Cái tôi ở đây đối lập với gì?"
       ],
       "comment": "<p>Thời gian vũ trụ (quá khứ – tương lai vô tận) đặt cạnh một con người đơn độc: cái tôi trữ tình hiện lên mạnh mẽ. Nhịp tự do (cổ thể) chống lại thơ diễm lệ cung đình.</p>"
      }
     ],
     "concepts": [
      {
       "id": "d-tuketiet",
       "term": "Sơ Đường tứ kiệt",
       "def": "Bốn nhà thơ Sơ Đường đưa thơ ra khỏi cung đình: Vương Bột, Dương Quýnh, Lư Chiếu Lân, Lạc Tân Vương.",
       "ex": "Vương Bột: Đằng Vương các tự.",
       "counter": "Kiến An thất tử.",
       "rel": []
      },
      {
       "id": "d-vduy",
       "term": "Thi trung hữu hoạ (Vương Duy)",
       "def": "Nhận xét của Tô Thức: trong thơ có tranh, trong tranh có thơ; kèm thiền vị và lấy động tả tĩnh.",
       "ex": "Điểu minh giản; Sơn cư thu minh.",
       "counter": "Thơ nghị luận.",
       "rel": [
        "d-ytai"
       ]
      },
      {
       "id": "d-bientai",
       "term": "Thơ biên tái",
       "def": "Dòng thơ Thịnh Đường về biên cương, chiến trận, khí phách và nỗi nhớ nhà; Cao Thích, Sầm Tham, Vương Xương Linh, Vương Chi Hoán.",
       "ex": "Đăng Quán Tước lâu.",
       "counter": "Thơ điền viên.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Ai tổng kết thanh luật và góp phần định hình luật thi ở Sơ Đường?",
       "o": [
        "Thẩm Thuyên Kỳ, Tống Chi Vấn",
        "Lý Bạch",
        "Bạch Cư Dị",
        "Đỗ Mục"
       ],
       "a": 0,
       "why": "Tổng kết thanh luật từ Lục triều."
      },
      {
       "t": "mcq",
       "q": "Đăng U Châu đài ca của ai?",
       "o": [
        "Trần Tử Ngang",
        "Lý Bạch",
        "Vương Duy",
        "Vương Bột"
       ],
       "a": 0,
       "why": "Cổ thể, cái tôi đơn độc giữa vũ trụ."
      },
      {
       "t": "mcq",
       "q": "“Thi trung hữu hoạ, hoạ trung hữu thi” nói về…",
       "o": [
        "Lý Bạch",
        "Vương Duy",
        "Đỗ Phủ",
        "Mạnh Giao"
       ],
       "a": 1,
       "why": "Tô Thức nhận xét Vương Duy."
      },
      {
       "t": "mcq",
       "q": "Đăng Quán Tước lâu là của…",
       "o": [
        "Vương Chi Hoán",
        "Thôi Hiệu",
        "Trương Kế",
        "Cao Thích"
       ],
       "a": 0,
       "why": "Phái biên tái; ngũ ngôn tuyệt cú."
      },
      {
       "t": "mcq",
       "q": "Vương Duy tự là…",
       "o": [
        "Thái Bạch",
        "Ma Cật",
        "Lạc Thiên",
        "Tử Mỹ"
       ],
       "a": 1,
       "why": "Ghép từ Duy Ma Cật."
      },
      {
       "t": "mcq",
       "q": "Thơ biên tái nở rộ nhờ…",
       "o": [
        "Khoa cử",
        "Chiến tranh mở cõi và trí thức vào mạc phủ biên ải",
        "Thiền tông",
        "Tân nhạc phủ"
       ],
       "a": 1,
       "why": "Xem đầu mục 1.4.4.4."
      }
     ],
     "socra": [
      "Vì sao nói Trần Tử Ngang đổi mới thơ Sơ Đường?",
      "Vương Duy dùng “lấy động tả tĩnh” như thế nào trong Điểu minh giản?",
      "Hai câu cuối Đăng Quán Tước lâu có tính triết lý ở đâu?"
     ],
     "feynman": "Phân biệt trong 5 câu hai phái thơ Thịnh Đường: sơn thuỷ điền viên và biên tái.",
     "essay": "Phân tích đặc điểm thơ Vương Duy qua Điểu minh giản (300 chữ).",
     "exam": {
      "points": [
       "Sơ Đường: tứ kiệt; Thẩm Thuyên Kỳ – Tống Chi Vấn (luật thi); Trương Nhược Hư (Xuân giang hoa nguyệt dạ); Trần Tử Ngang (Đăng U Châu đài ca)",
       "Thịnh Đường: phái sơn thuỷ điền viên (Mạnh Hạo Nhiên, Vương Duy) và phái biên tái (Cao Thích, Sầm Tham, Vương Xương Linh, Vương Chi Hoán)",
       "Vương Duy: thi trung hữu hoạ; thiền vị; lấy động tả tĩnh; âm nhạc",
       "Đăng Quán Tước lâu: cảnh vĩ mô + triết lý lên cao nhìn xa"
      ],
      "qs": [
       "So sánh Mạnh Hạo Nhiên và Vương Duy."
      ]
     },
     "readings": [
      "Giáo trình 1.4.4"
     ]
    },
    {
     "kind": "thi",
     "id": "ly-bach",
     "short": "Lý Bạch",
     "title": "1.4.5. Lý Bạch (701–762)",
     "sub": "Thi tiên · tư tưởng Nho – Đạo – du hiệp · nội dung · nghệ thuật · Tĩnh dạ tứ, Vọng Lư Sơn bộc bố, Hoàng Hạc lâu tống…",
     "who": "Lý Bạch (701–762)",
     "goals": [
      "Nêu hiệu, biệt danh “Trích tiên – Thi tiên” và ba nguồn tư tưởng",
      "Trình bày năm nội dung thơ và các nét nghệ thuật (cường điệu, nhân hoá, ca hành, trăng và rượu)",
      "Phân tích Tĩnh dạ tứ, Vọng Lư Sơn bộc bố, Hoàng Hạc lâu tống Mạnh Hạo Nhiên chi Quảng Lăng"
     ],
     "q": "Làm sao một nhà thơ vừa muốn “tế thương sinh, an xã tắc” lại vừa viết “Bạch phát tam thiên trượng”?",
     "context": "<p>Lý Bạch là <b>đỉnh cao của khuynh hướng lãng mạn</b> và nhà thơ tiêu biểu nhất của “con người vũ trụ”. Đương thời Hạ Tri Chương gọi ông là <b>“Trích tiên”</b> (tiên bị đày xuống trần); hậu thế tôn <b>“Thi tiên”</b>.</p>",
     "lecture": [
      {
       "h": "Cuộc đời và tư tưởng",
       "html": "<p>Tự <b>Thái Bạch</b>, hiệu <b>Thanh Liên cư sĩ</b>; lớn lên ở Thục (Tứ Xuyên); đi nhiều nơi, vào cung Huyền Tông rồi bị bãi; sau loạn An – Sử bị liên luỵ phụng Vĩnh vương, bị đày Dạ Lang, được ân xá, mất 762.</p><p>Ba yếu tố tư tưởng phức hợp: <b>Nho gia</b> (“tế thương sinh, an xã tắc”), <b>Đạo gia</b> (yêu tự do, coi thường danh lợi, cầu tiên, hoà mình vào thiên nhiên), <b>du hiệp</b> (trọng nghĩa khí, ghét bất công, thích hành động phi thường).</p>"
      },
      {
       "h": "Nội dung thơ",
       "html": "<ol><li><b>Khát vọng tự do, cái tôi kiêu hãnh</b>: “An năng tồi mi chiết yêu sự quyền quý, sử ngã bất đắc khai tâm nhan”.</li><li><b>Thiên nhiên hùng vĩ, kỳ vĩ</b>: núi cao, thác đổ, sông dài.</li><li><b>Tình bạn, tình quê</b>: tiễn biệt, gửi bạn (<i>Hoàng Hạc lâu tống…</i>, <i>Tĩnh dạ tứ</i>).</li><li><b>Người phụ nữ và nỗi oán</b>: <i>Ngọc giai oán</i>, <i>Trường tương tư</i>…</li><li><b>Quan tâm thời cuộc</b>: chùm <i>Cổ phong</i> (59 bài) phê phán triều chính.</li></ol>"
      },
      {
       "h": "Nghệ thuật",
       "html": "<ul><li><b>Tưởng tượng phi thường, cường điệu</b>: “Bạch phát tam thiên trượng”, “Phi lưu trực há tam thiên xích”.</li><li><b>So sánh, nhân hoá táo bạo</b>: thác nước là Ngân Hà rơi.</li><li><b>Ngôn ngữ tự nhiên, trong sáng</b> (“thanh thuỷ xuất phù dung”, tự nhiên bỏ chạm trổ).</li><li><b>Thể thơ</b>: giỏi nhất là <b>ca hành</b> (câu dài ngắn phóng túng, đổi vần); cũng giỏi tuyệt cú.</li><li><b>Hình tượng trăng và rượu</b>: trăng là quê hương, tri âm, sự tự do; rượu là lối thoát và hứng sáng tác.</li></ul>"
      },
      {
       "h": "Phân tích bài tiêu biểu",
       "html": "<p><b>Tĩnh dạ tứ</b> (cổ tuyệt, 20 chữ): hai câu đầu cảnh (ánh trăng ngỡ sương — chữ “nghi”), hai câu sau tình (cử đầu – đê đầu, vọng – tư); không một điển cố, giản dị như nói mà bao hàm nỗi nhớ quê.</p><p><b>Vọng Lư Sơn bộc bố</b>: “Nhật chiếu Hương Lô sinh tử yên… Phi lưu trực há tam thiên xích, nghi thị Ngân Hà lạc cửu thiên” — chữ “quải” biến thác động thành dải lụa tĩnh; liên tưởng Ngân Hà rơi.</p><p><b>Hoàng Hạc lâu tống Mạnh Hạo Nhiên chi Quảng Lăng</b>: hai câu đầu là cuộc chia tay (địa điểm – thời gian), hai câu sau là ánh mắt người ở lại theo “cô phàm” (cánh buồm lẻ) tan vào trời; không một chữ “buồn”, “nhớ” mà tình hiện rõ — tình cảnh giao dung.</p>"
      }
     ],
     "texts": [
      {
       "title": "Tĩnh dạ tứ (Cảm nghĩ trong đêm thanh tĩnh)",
       "src": "Lý Bạch",
       "lang": "zh-TW",
       "orig": "牀前明月光，疑是地上霜。\n舉頭望明月，低頭思故鄉。",
       "reading": "Sàng tiền minh nguyệt quang, nghi thị địa thượng sương.\nCử đầu vọng minh nguyệt, đê đầu tư cố hương.",
       "vi": "Trước giường ánh trăng sáng, ngỡ là sương trên mặt đất.\nNgẩng đầu nhìn trăng sáng, cúi đầu nhớ cố hương.",
       "notes": [
        [
         "疑 nghi",
         "ngỡ, tưởng (trạng thái nửa tỉnh nửa mơ)"
        ],
        [
         "舉頭 – 低頭",
         "cặp đối: ngẩng – cúi"
        ],
        [
         "望 – 思",
         "vọng (nhìn) – tư (nhớ)"
        ]
       ],
       "guide": [
        "Chữ “nghi” và “sương” gợi cảm giác gì?",
        "Cặp đối cử đầu – đê đầu dẫn từ cảnh sang tình thế nào?"
       ],
       "comment": "<p>20 chữ, không một điển cố. Trăng là hình tượng quê hương, tri âm. Động từ tâm thức “nghi”, “tư” đúng đặc trưng thơ Đường “con người vũ trụ”.</p>"
      }
     ],
     "concepts": [
      {
       "id": "lb-trichtien",
       "term": "Trích tiên / Thi tiên",
       "def": "Biệt danh Lý Bạch: tiên bị đày xuống trần (Hạ Tri Chương) — hậu thế tôn Thi tiên, tiêu biểu thơ lãng mạn.",
       "ex": "Đối với Đỗ Phủ: Thi thánh.",
       "counter": "Thi thánh.",
       "rel": [
        "lb-trangruou"
       ]
      },
      {
       "id": "lb-trangruou",
       "term": "Hình tượng trăng và rượu",
       "def": "Trăng là quê hương, tri âm, tự do; rượu là lối thoát và hứng sáng tác.",
       "ex": "Tĩnh dạ tứ; Tương tiến tửu.",
       "counter": "Hương thảo mỹ nhân.",
       "rel": [
        "lb-trichtien"
       ]
      },
      {
       "id": "lb-cuongdieu",
       "term": "Cường điệu, nhân hoá táo bạo",
       "def": "Dùng số lượng phi thường và hình ảnh vũ trụ để biểu đạt cảm xúc.",
       "ex": "Bạch phát tam thiên trượng; Ngân Hà lạc cửu thiên.",
       "counter": "Tả thực tỉ mỉ của Đỗ Phủ.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Lý Bạch được gọi là…",
       "o": [
        "Thi thánh",
        "Thi tiên",
        "Thi Phật",
        "Thi sử"
       ],
       "a": 1,
       "why": "Trích tiên → Thi tiên."
      },
      {
       "t": "mcq",
       "q": "Ba nguồn tư tưởng của Lý Bạch?",
       "o": [
        "Nho, Đạo, du hiệp",
        "Nho, Phật, Mặc",
        "Pháp, Đạo, Nho",
        "Phật, Đạo, Âm dương"
       ],
       "a": 0,
       "why": "Phức hợp Nho gia, Đạo gia, du hiệp."
      },
      {
       "t": "mcq",
       "q": "Chữ “nghi” trong Tĩnh dạ tứ gợi…",
       "o": [
        "Khẳng định",
        "Trạng thái nửa tỉnh nửa mơ (ngỡ)",
        "Sợ hãi",
        "Giận dữ"
       ],
       "a": 1,
       "why": "Ngỡ ánh trăng là sương."
      },
      {
       "t": "mcq",
       "q": "Thể thơ Lý Bạch giỏi nhất là…",
       "o": [
        "Ca hành",
        "Bát cú",
        "Từ",
        "Phú"
       ],
       "a": 0,
       "why": "Phóng túng, đổi vần."
      },
      {
       "t": "mcq",
       "q": "Chùm “Cổ phong” của Lý Bạch có bao nhiêu bài?",
       "o": [
        "19",
        "59",
        "82",
        "305"
       ],
       "a": 1,
       "why": "Chùm 59 bài."
      },
      {
       "t": "mcq",
       "q": "Hoàng Hạc lâu tống Mạnh Hạo Nhiên… không dùng chữ “buồn” mà vẫn tả tình nhờ…",
       "o": [
        "Điển cố",
        "Tả cảnh ngụ tình (cô phàm, trời xanh, sông dài)",
        "Nghị luận",
        "Đối thanh"
       ],
       "a": 1,
       "why": "Tình cảnh giao dung."
      }
     ],
     "socra": [
      "Vì sao giáo trình xếp Lý Bạch là “con người vũ trụ” tiêu biểu?",
      "Tưởng tượng và cường điệu của Lý Bạch khác ước lệ ở chỗ nào?",
      "Bạn thấy chữ “nghi” trong Tĩnh dạ tứ quan trọng thế nào?"
     ],
     "feynman": "Giới thiệu Lý Bạch trong 6 câu: tư tưởng, nội dung, nghệ thuật, một bài đại diện.",
     "essay": "Phân tích Tĩnh dạ tứ theo cấu trúc a) hình thức, b) cảnh – tình, c) nghệ thuật, d) liên hệ thơ Việt về nỗi nhớ quê (300 chữ).",
     "exam": {
      "points": [
       "Lý Bạch (701–762), tự Thái Bạch, hiệu Thanh Liên cư sĩ; Trích tiên – Thi tiên",
       "Tư tưởng: Nho (tế thương sinh) + Đạo (tự do, cầu tiên) + du hiệp",
       "Nội dung: khát vọng tự do; thiên nhiên hùng vĩ; tình bạn, tình quê; người phụ nữ; thời cuộc (Cổ phong 59 bài)",
       "Nghệ thuật: cường điệu, nhân hoá; ngôn ngữ tự nhiên; ca hành; trăng và rượu",
       "Bài: Tĩnh dạ tứ, Vọng Lư Sơn bộc bố, Hoàng Hạc lâu tống…, Độc toạ Kính Đình sơn, Tương tiến tửu"
      ],
      "qs": [
       "So sánh Lý Bạch với Vương Duy (hai dạng con người vũ trụ)."
      ]
     },
     "readings": [
      "Giáo trình 1.4.5; 1.4.9.2"
     ]
    },
    {
     "kind": "thi",
     "id": "do-phu",
     "short": "Đỗ Phủ",
     "title": "1.4.6. Đỗ Phủ (712–770)",
     "sub": "Thi thánh · thi sử · trầm uất đốn toả · Thạch Hào lại, Xuân vọng, Thu hứng, Đăng cao",
     "who": "Đỗ Phủ (712–770)",
     "goals": [
      "Nêu biệt danh “Thi thánh”, “thi sử” và bước ngoặt cuộc đời",
      "Trình bày năm nội dung thơ và các nét nghệ thuật (trầm uất đốn toả, tương phản, tự sự)",
      "Phân tích Thạch Hào lại, Xuân vọng, Thu hứng, Đăng cao, Mao ốc vi thu phong sở phá ca",
      "So sánh Đỗ Phủ với Lý Bạch"
     ],
     "q": "Một nhà thơ ghi lại cả một thời đại bằng chi tiết nhỏ — “nhà tranh bị gió thu phá” — tại sao lại được tôn “Thi thánh”?",
     "context": "<p>Đỗ Phủ là <b>đỉnh cao của khuynh hướng hiện thực</b>, nhà thơ tiêu biểu nhất của “con người xã hội”. Hậu thế tôn <b>“Thi thánh”</b>, gọi thơ ông là <b>“thi sử”</b> (lịch sử bằng thơ).</p>",
     "lecture": [
      {
       "h": "Cuộc đời, tư tưởng",
       "html": "<p>Tự Tử Mỹ; sinh trong gia đình quan lại, thi trượt, sống ở Trường An nghèo khó. Bước ngoặt: bài <i>Tự kinh phó Phụng Tiên huyện vịnh hoài ngũ bách tự</i> — khi “chu môn tửu nhục xú, lộ hữu đống tử cốt”. Loạn An – Sử: bị bắt ở Trường An, trốn đi, làm Tả thập di, rồi bỏ quan lưu lạc Tần Châu, Thành Đô (lập thảo đường), Quỳ Châu, mất 770 trên thuyền.</p><p>Tư tưởng: <b>Nho gia tích cực</b> (“Trí quân Nghiêu Thuấn thượng…”); quan niệm thơ: học vấn uyên bác (“Độc thư phá vạn quyển, hạ bút như hữu thần”), “ngữ bất kinh nhân tử bất hưu”.</p>"
      },
      {
       "h": "Nội dung thơ",
       "html": "<ol><li><b>Thơ đời sự — “thi sử”</b>: ghi toàn bộ quá trình nhà Đường từ thịnh sang loạn.</li><li><b>Lòng thương dân</b>: lính, người già, phụ nữ, trẻ em (Tam lại, Tam biệt).</li><li><b>Lòng yêu nước</b>: nỗi đau nước mất, lo vận nước, vui khi nghe tin thắng trận.</li><li><b>Tình nhà, tình bạn</b>: <i>Nguyệt dạ</i> (nhớ vợ con), nhớ Lý Bạch.</li><li><b>Tự hoạ bản thân</b>: già, bệnh, nghèo, lưu lạc nhưng không bao giờ thôi lo cho đời.</li></ol>"
      },
      {
       "h": "Nghệ thuật",
       "html": "<ul><li>Phong cách <b>“trầm uất đốn toả”</b> (sâu nặng, uất kết, ngắt ngừng, dồn nén).</li><li><b>Bút pháp hiện thực</b>: chọn chi tiết điển hình, tả cụ thể, kể chuyện.</li><li><b>Tương phản</b>: “Chu môn tửu nhục xú, lộ hữu đống tử cốt”.</li><li><b>Thành tựu ở cả hai thể</b>: cổ thể tự sự (Tam lại, Tam biệt) và luật thi (Thu hứng, Đăng cao).</li><li><b>Không gian đời thường</b> chật hẹp, thời gian đời thường gấp.</li></ul>"
      },
      {
       "h": "Các bài trọng tâm",
       "html": "<ul><li><b>Thạch Hào lại</b> (cổ thể, 759): đêm ở Thạch Hào, viên lại bắt lính; bà già kể ba con ở thành Nghiệp, hai đã chết, cháu còn nhỏ, tự xin đi theo đến Hà Dương nấu cơm; sáng nhà thơ từ biệt, “chỉ còn ông già” — im lặng nói hết. Nhà thơ <b>giấu mình</b>, để lời người kể.</li><li><b>Xuân vọng</b> (ngũ luật, 757): “Quốc phá sơn hà tại, thành xuân thảo mộc thâm…” — nghịch lý nước mất cảnh còn; “Gia thư để vạn kim”; kết “tóc bạc gãi càng thưa, cài trâm không nổi”.</li><li><b>Thu hứng</b> (bài 1, thất luật, 766, Quỳ Châu): tiền giải cảnh thu (rừng phong tiêu điều → trời đất u ám); hậu giải tình thu (“lưỡng khai” — hai lần cúc nở: nước mắt ngày trước); đối chỉnh tuyệt đối hai liên giữa.</li><li><b>Đăng cao</b> (thất luật, 767): cảnh thu vô biên, thân già bệnh.</li><li><b>Mao ốc vi thu phong sở phá ca</b> (cổ thể, 761): từ nhà mình dột đến ước “đại tí thiên vạn gian” che cho kẻ sĩ nghèo — lòng nhân đạo lớn.</li></ul>"
      }
     ],
     "texts": [
      {
       "title": "Xuân vọng (Đỗ Phủ) — hai câu đầu",
       "src": "Đỗ Phủ · Xuân vọng (757)",
       "lang": "zh-TW",
       "orig": "國破山河在，城春草木深。",
       "reading": "Quốc phá sơn hà tại, thành xuân thảo mộc thâm.",
       "vi": "Nước đã vỡ mà núi sông vẫn còn; thành xuân, cỏ cây mọc rậm.",
       "notes": [
        [
         "國破 quốc phá",
         "nước tan (kinh đô bị loạn quân chiếm)"
        ],
        [
         "深 thâm",
         "rậm rạp, đồng thời gợi hoang vắng"
        ]
       ],
       "guide": [
        "Nghịch lý “quốc phá” – “sơn hà tại” nói gì về quan hệ người và thiên nhiên?",
        "Chữ “thâm” có hai tầng nghĩa nào?"
       ],
       "comment": "<p>Cái vĩnh hằng của thiên nhiên đặt cạnh cái đã mất của con người; “thâm” vừa là xuân mọc cỏ vừa là hoang tàn. Bài luật thi chuẩn mực nhưng nội dung là nỗi đau hiện thực — minh chứng đại diện “Đỗ Phủ dùng kim thể tả hiện thực”.</p>"
      }
     ],
     "concepts": [
      {
       "id": "dp-thisu",
       "term": "Thi thánh – thi sử",
       "def": "Thi thánh: tôn xưng Đỗ Phủ; thi sử: thơ như lịch sử, ghi lại đời sống nhà Đường từ thịnh sang loạn.",
       "ex": "Tam lại, Tam biệt, Xuân vọng.",
       "counter": "Thi tiên.",
       "rel": [
        "dp-tramuat"
       ]
      },
      {
       "id": "dp-tramuat",
       "term": "Trầm uất đốn toả",
       "def": "Phong cách thơ Đỗ Phủ: sâu nặng, uất kết, ngắt ngừng, dồn nén.",
       "ex": "Thu hứng; Đăng cao.",
       "counter": "Phóng khoáng của Lý Bạch.",
       "rel": [
        "dp-thisu"
       ]
      },
      {
       "id": "dp-tuongphan",
       "term": "Bút pháp tương phản",
       "def": "Đặt hai thế giới đối lập cạnh nhau để tố cáo; chọn chi tiết điển hình.",
       "ex": "Chu môn tửu nhục xú, lộ hữu đống tử cốt.",
       "counter": "Cường điệu lãng mạn.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Đỗ Phủ được tôn là…",
       "o": [
        "Thi tiên",
        "Thi thánh",
        "Thi Phật",
        "Thi quỷ"
       ],
       "a": 1,
       "why": "Thơ ông gọi là “thi sử”."
      },
      {
       "t": "mcq",
       "q": "Thạch Hào lại thuộc thể…",
       "o": [
        "Luật thi",
        "Cổ thể (cổ phong) tự sự",
        "Tuyệt cú",
        "Từ"
       ],
       "a": 1,
       "why": "759, tự sự giấu mình."
      },
      {
       "t": "mcq",
       "q": "Xuân vọng viết khi nhà thơ ở đâu / năm nào?",
       "o": [
        "Trường An bị chiếm, 757",
        "Thành Đô, 761",
        "Quỳ Châu, 767",
        "Lạc Dương, 740"
       ],
       "a": 0,
       "why": "Ngũ ngôn bát cú, 757."
      },
      {
       "t": "mcq",
       "q": "Thu hứng (bài 1) viết ở…",
       "o": [
        "Quỳ Châu, 766",
        "Thành Đô",
        "Trường An",
        "Giang Châu"
       ],
       "a": 0,
       "why": "Thất luật, 766."
      },
      {
       "t": "mcq",
       "q": "Phong cách đặc trưng của thơ Đỗ Phủ?",
       "o": [
        "Phiêu dật",
        "Trầm uất đốn toả",
        "Diễm lệ",
        "Hồn nhiên"
       ],
       "a": 1,
       "why": "Sâu nặng, uất kết."
      },
      {
       "t": "mcq",
       "q": "So với Lý Bạch, Đỗ Phủ thể hiện kiểu con người…",
       "o": [
        "Vũ trụ",
        "Xã hội (đời thường)",
        "Thần tiên",
        "Ẩn sĩ"
       ],
       "a": 1,
       "why": "Hiện thực, đời thường."
      }
     ],
     "socra": [
      "“Thi sử” nghĩa là gì? Có nguy cơ thơ thành sử không?",
      "Vì sao Thạch Hào lại để nhà thơ “giấu mình”?",
      "So sánh cái nhìn thiên nhiên trong Xuân vọng với trong Tĩnh dạ tứ."
     ],
     "feynman": "Giải thích vì sao Đỗ Phủ được gọi là “Thi thánh” và “thi sử” cho một người chưa học thơ Đường.",
     "essay": "Phân tích Xuân vọng theo bố cục đề – thực – luận – kết và nêu giá trị hiện thực (300–400 chữ).",
     "exam": {
      "points": [
       "Đỗ Phủ (712–770), tự Tử Mỹ; Thi thánh, “thi sử”; con người xã hội tiêu biểu",
       "Bước ngoặt: Tự kinh phó Phụng Tiên huyện…; loạn An – Sử; Thành Đô, Quỳ Châu",
       "Nội dung: đời sự; thương dân; yêu nước; tình nhà, bạn; tự hoạ",
       "Nghệ thuật: trầm uất đốn toả; chi tiết điển hình; tương phản; giỏi cả cổ thể tự sự và luật thi",
       "Bài: Thạch Hào lại (759), Xuân vọng (757), Thu hứng (766), Đăng cao (767), Mao ốc vi thu phong sở phá ca (761)"
      ],
      "qs": [
       "Đỗ Phủ có “con người vũ trụ” trong Đăng cao không?"
      ]
     },
     "readings": [
      "Giáo trình 1.4.6, 1.4.9.1"
     ]
    },
    {
     "kind": "thi",
     "id": "trung-van-duong",
     "short": "Trung – Vãn Đường + so sánh",
     "title": "1.4.7–1.4.9. Trung Đường, Vãn Đường và so sánh",
     "sub": "Bạch Cư Dị – Tân nhạc phủ · Đỗ Mục, Lý Thương Ẩn · phân tích Hoàng Hạc lâu, Phong Kiều dạ bạc · Lý – Đỗ · thơ Đường và Việt Nam",
     "who": "Trung – Vãn Đường",
     "goals": [
      "Nêu đặc điểm Trung Đường và Vãn Đường",
      "Trình bày Bạch Cư Dị: quan điểm sáng tác, Tân nhạc phủ, Mại thán ông, Tỳ bà hành, Trường hận ca",
      "Nêu Liễu Tông Nguyên, Đỗ Mục, Lý Thương Ẩn, Ôn Đình Quân",
      "Biết 6 bước phân tích một bài thơ Đường và so sánh Lý – Đỗ; liên hệ thơ Việt"
     ],
     "q": "Khi thời đại xuống dốc, thơ chọn lối nào: nói thẳng nỗi dân hay thu mình vào hoài cổ và tinh tế?",
     "context": "<p>Trung Đường (sau An – Sử): khuynh hướng hiện thực mạnh, <b>Tân nhạc phủ</b>, nhiều tìm tòi (Hàn – Mạnh quái dị, Lưu Vũ Tích, Liễu Tông Nguyên, Lý Hạ). Vãn Đường: xã hội suy tàn; thơ <b>hoài cổ, cảm thương, trữ tình kín đáo</b>.</p>",
     "lecture": [
      {
       "h": "Bạch Cư Dị (772–846) và Tân nhạc phủ",
       "html": "<p>Tự Lạc Thiên, hiệu Hương Sơn cư sĩ; đỗ tiến sĩ, làm quan, bị biếm Giang Châu (816). Quan điểm sáng tác (<i>Dữ Nguyên Cửu thư</i>): “Văn chương hợp vi thời nhi trước, ca thi hợp vi sự nhi tác” — thơ phải phục vụ thời cuộc. Cùng Nguyên Chẩn khởi xướng <b>phong trào Tân nhạc phủ</b>: dùng hình thức nhạc phủ phản ánh hiện thực. Ngôn ngữ bình dị, dễ hiểu (truyền thuyết cho bà lão nghe).</p><ul><li><b>Mại thán ông</b> (Tân nhạc phủ): ông lão bán than, “thân thượng y thường khẩu trung thực”, thương đời “tâm ưu thán tiện nguyện thiên hàn” — phê phán “cung thị”.</li><li><b>Tỳ bà hành</b> (816, Giang Châu): người ca nữ già, số phận người tài hoa bị bỏ rơi; “cùng là kẻ lưu lạc chân trời, gặp nhau hà tất từng quen biết”; tả âm nhạc bằng hình ảnh, âm thanh cụ thể.</li><li><b>Trường hận ca</b> (806): chuyện Đường Minh Hoàng – Dương Quý Phi.</li></ul>"
      },
      {
       "h": "Các nhà thơ Trung Đường khác",
       "html": "<p>Hàn Dũ, Mạnh Giao (khuynh hướng “hiểm quái, khổ ngâm”), Lưu Vũ Tích, Liễu Tông Nguyên (<i>Giang tuyết</i> — “Thiên sơn điểu phi tuyệt, vạn kính nhân tung diệt, cô chu thoa lạp ông, độc điếu hàn giang tuyết”: hình tượng ông chài cô độc giữa vũ trụ), Trương Tịch, Vương Kiến, Lý Hạ (kỳ quái diễm lệ).</p>"
      },
      {
       "h": "Vãn Đường",
       "html": "<ul><li><b>Đỗ Mục</b> (803–852): thất tuyệt tài hoa, hoài cổ (<i>Bạc Tần Hoài</i>, <i>Xích Bích</i>), chất thơ tươi và sắc sảo.</li><li><b>Lý Thương Ẩn</b> (khoảng 813–858): thơ vô đề, điển cố dày, tình yêu u ẩn; “Xuân tàm đáo tử ti phương tận…”.</li><li><b>Ôn Đình Quân</b> (khoảng 812–870): thơ và từ diễm lệ, mở đường cho từ.</li><li>Bì Nhật Hưu, Đỗ Tuân Hạc: tiếng nói hiện thực yếu hơn nhưng còn.</li></ul>"
      },
      {
       "h": "Cách phân tích một bài thơ Đường và so sánh",
       "html": "<ol><li>Xác định thể thơ và hoàn cảnh (cổ/kim thể; giai đoạn).</li><li>Xác định kiểu con người (vũ trụ hay xã hội).</li><li>Phân tích theo bố cục (đề – thực – luận – kết hoặc tiền giải – hậu giải).</li><li>Chỉ ra các phạm trù thi pháp (không gian, thời gian…).</li><li>Tìm nhãn tự và thủ pháp (đối, lấy động tả tĩnh, tả cảnh ngụ tình).</li><li>Đánh giá và liên hệ.</li></ol><p><b>Hoàng Hạc lâu (Thôi Hiệu)</b>: thất luật, “phá luật có chủ ý”; tiền giải hoài cổ (tiên cưỡi hạc vàng), hậu giải cảnh thực – nỗi nhớ quê; Nghiêm Vũ xếp đầu thơ Đường thất luật. <b>Phong Kiều dạ bạc (Trương Kế)</b>: ba giác quan ở câu 1, lấy động (tiếng chuông) tả tĩnh. <b>Hồi hương ngẫu thư (Hạ Tri Chương)</b>: tiểu đối, tình huống nhỏ (“nhi đồng tương kiến bất tương thức”) gói cả một đời. <b>Đề Đô thành nam trang (Thôi Hộ)</b>: “Nhân diện đào hoa” — cảnh còn người mất.</p><p><b>So sánh Lý – Đỗ</b>: giống (cùng Thịnh Đường – loạn An–Sử; đều yêu nước, nghệ thuật điêu luyện); khác (Lý: lãng mạn – con người vũ trụ – cổ phong, ca hành, phóng túng; Đỗ: hiện thực – con người xã hội – luật thi, cổ thể tự sự, trầm uất); lý giải bằng cá tính, nguồn tư tưởng (Lý: Đạo; Đỗ: Nho), thời điểm; đánh giá: hai đỉnh cao bổ sung.</p><p><b>Thơ Đường và văn học Việt Nam</b>: thất ngôn bát cú, tuyệt cú thành thể chính của thơ chữ Hán Việt; thi pháp trong <i>Qua Đèo Ngang</i> (Bà Huyện Thanh Quan) mang đủ không gian – thời gian vũ trụ; ảnh hưởng trực tiếp (Nguyễn Du, Nguyễn Trãi dùng điển Đường). Khu vực: Nhật Bản có <i>Đường thi tuyển</i> (465 bài của 128 tác giả).</p>"
      }
     ],
     "concepts": [
      {
       "id": "tv-tannhacphu",
       "term": "Tân nhạc phủ (Bạch Cư Dị – Nguyên Chẩn)",
       "def": "Phong trào dùng hình thức nhạc phủ để phản ánh hiện thực, phê phán xã hội; quan điểm “ca thi hợp vi sự nhi tác”.",
       "ex": "Mại thán ông.",
       "counter": "Nhạc phủ Hán.",
       "rel": [
        "tv-bachcudi"
       ]
      },
      {
       "id": "tv-bachcudi",
       "term": "Bạch Cư Dị",
       "def": "Tự Lạc Thiên (772–846), thơ bình dị, hiện thực, nhân đạo; Mại thán ông, Tỳ bà hành, Trường hận ca.",
       "ex": "Cùng là kẻ lưu lạc chân trời…",
       "counter": "Hàn Dũ, Mạnh Giao.",
       "rel": [
        "tv-tannhacphu"
       ]
      },
      {
       "id": "tv-vanduong",
       "term": "Thơ Vãn Đường",
       "def": "Hoài cổ, cảm thương, trữ tình kín đáo: Đỗ Mục, Lý Thương Ẩn, Ôn Đình Quân.",
       "ex": "Bạc Tần Hoài.",
       "counter": "Thịnh Đường hào hùng.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Tân nhạc phủ do ai khởi xướng?",
       "o": [
        "Lý Bạch – Đỗ Phủ",
        "Bạch Cư Dị – Nguyên Chẩn",
        "Hàn Dũ – Liễu Tông Nguyên",
        "Đỗ Mục – Lý Thương Ẩn"
       ],
       "a": 1,
       "why": "Dùng hình thức nhạc phủ phản ánh hiện thực."
      },
      {
       "t": "mcq",
       "q": "Tỳ bà hành được viết ở…",
       "o": [
        "Giang Châu, 816",
        "Thành Đô",
        "Trường An",
        "Quỳ Châu"
       ],
       "a": 0,
       "why": "Bạch Cư Dị bị biếm."
      },
      {
       "t": "mcq",
       "q": "Giang tuyết là của…",
       "o": [
        "Liễu Tông Nguyên",
        "Đỗ Mục",
        "Trương Kế",
        "Lý Hạ"
       ],
       "a": 0,
       "why": "Hình tượng ông chài cô độc."
      },
      {
       "t": "mcq",
       "q": "Đặc điểm thơ Vãn Đường?",
       "o": [
        "Hào hùng biên tái",
        "Hoài cổ, cảm thương, trữ tình kín đáo",
        "Tân nhạc phủ",
        "Ca hành phóng túng"
       ],
       "a": 1,
       "why": "Xã hội suy tàn."
      },
      {
       "t": "mcq",
       "q": "Hoàng Hạc lâu (Thôi Hiệu) có điểm gì đặc biệt về luật?",
       "o": [
        "Phá luật có chủ ý ở bốn câu đầu",
        "Không có đối",
        "Là cổ phong",
        "Tám câu năm chữ"
       ],
       "a": 0,
       "why": "Bốn câu đầu không theo luật bằng trắc nhưng vẫn hay."
      },
      {
       "t": "mcq",
       "q": "Kiểu so sánh Lý – Đỗ đúng là…",
       "o": [
        "Lý: hiện thực, Đỗ: lãng mạn",
        "Lý: lãng mạn – con người vũ trụ; Đỗ: hiện thực – con người xã hội",
        "Cả hai cùng hiện thực",
        "Cả hai cùng thiền"
       ],
       "a": 1,
       "why": "Hai đỉnh cao bổ sung."
      }
     ],
     "socra": [
      "Vì sao Bạch Cư Dị chủ trương thơ “bình dị”?",
      "Tỳ bà hành khai thác “nỗi đồng bệnh” như thế nào?",
      "Vãn Đường chọn hoài cổ — đó là thoái lui hay cách nói khác về hiện thực?"
     ],
     "feynman": "Tóm tắt tiến trình thơ Đường qua bốn giai đoạn, mỗi giai đoạn một câu khoá.",
     "essay": "So sánh Lý Bạch và Đỗ Phủ (giống – khác – lý giải – đánh giá) và liên hệ một bài thơ Việt chịu ảnh hưởng thơ Đường (400 chữ).",
     "exam": {
      "points": [
       "Trung Đường: hiện thực, Tân nhạc phủ (Bạch Cư Dị, Nguyên Chẩn); Hàn Dũ, Mạnh Giao; Liễu Tông Nguyên; Lưu Vũ Tích; Lý Hạ",
       "Bạch Cư Dị: bình dị; Mại thán ông; Tỳ bà hành (816); Trường hận ca (806)",
       "Vãn Đường: Đỗ Mục, Lý Thương Ẩn, Ôn Đình Quân — hoài cổ, kín đáo",
       "6 bước phân tích; Hoàng Hạc lâu (Thôi Hiệu), Phong Kiều dạ bạc (Trương Kế), Hồi hương ngẫu thư (Hạ Tri Chương), Đề Đô thành nam trang (Thôi Hộ)",
       "So sánh Lý – Đỗ; Đường và Việt Nam (thể thơ, thi pháp, ảnh hưởng)"
      ],
      "qs": [
       "Vì sao Hoàng Hạc lâu vẫn được xếp hàng đầu dù phá luật?"
      ]
     },
     "readings": [
      "Giáo trình 1.4.7 – 1.4.9"
     ]
    }
   ]
  },
  {
   "title": "Chương 1 · Thơ trữ tình Trung Quốc (3) — Từ Tống đến hiện đại",
   "lessons": [
    {
     "kind": "thi",
     "id": "tong-tu",
     "short": "Từ & thơ Tống: khái quát",
     "title": "1.5.1–1.5.3. Văn học Tống, thể từ, từ Bắc Tống buổi đầu",
     "sub": "Thơ “thuyết lý” · khái niệm, nguồn gốc, đặc trưng của từ · uyển ước – hào phóng · Lý Dục · Liễu Vĩnh",
     "who": "Tống (960–1279) · thể từ",
     "goals": [
      "Nêu bối cảnh Tống, đạo học và đặc trưng thơ Tống so với thơ Đường",
      "Định nghĩa thể từ: từ điệu, thượng khuyết – hạ khuyết, tiểu lệnh – mạn từ, “gần với tình”",
      "Truy nguồn gốc từ (yến nhạc, Đôn Hoàng, Bạch Cư Dị, Ôn Đình Quân, Lý Dục)",
      "Phân biệt hai phái uyển ước – hào phóng",
      "Nêu ba đóng góp của Liễu Vĩnh và phân tích Vũ lâm linh"
     ],
     "q": "Vì sao đời Đường người ta “làm thơ để thi, hát ca”, còn đời Tống một thể thơ để hát trong tiệc rượu — từ — lại leo lên ngang hàng thơ?",
     "context": "<p>Thơ Đường mạnh về trữ tình và tư duy hình tượng; thơ Tống thiên về <b>lý</b> (nghị luận, đạo học), còn <b>từ</b> — vốn là lời hát theo điệu nhạc — mới là nơi trữ tình “gần với tình” của Tống. Đây là cặp khái niệm cần nắm chắc: <b>thơ gần với lý — từ gần với tình</b>.</p>",
     "lecture": [
      {
       "h": "Bối cảnh và đặc trưng thơ Tống",
       "html": "<p>Tống (960–1279) chia Bắc Tống (kinh đô Biện Kinh) và Nam Tống sau biến cố Tĩnh Khang (1127). Tư tưởng: <b>đạo học (Lý học, Tống Nho)</b> — Chu Đôn Di, Trình Hạo, Trình Di, Chu Hy; quan niệm “thống” nhấn mạnh kế thừa (“không một chữ nào không có xuất xứ”); Thiền tông ảnh hưởng tư duy thơ.</p><p><b>Thơ Tống so với thơ Đường</b>: Đường mạnh <b>tình – hình tượng</b>, Tống mạnh <b>lý – nghị luận</b>, đề tài đời thường, “lấy văn làm thơ, lấy nghị luận làm thơ, lấy tài học làm thơ”. Vị trí của từ: coi là “thi dư”, “tiểu đạo”, nên được phóng túng.</p>"
      },
      {
       "h": "Thể từ: khái niệm, nguồn gốc, đặc trưng",
       "html": "<p>Từ (詞) là lời để hát theo điệu nhạc, còn gọi trường đoản cú (câu dài ngắn), thi dư, nhạc phủ. <b>Nguồn gốc</b>: (1) âm nhạc — “yến nhạc” (nhạc yến tiệc) thời Tùy Đường; (2) dân gian — “khúc tử từ Đôn Hoàng”; (3) văn nhân Đường — Bạch Cư Dị, Lưu Vũ Tích (<i>Ức Giang Nam</i>); (4) Vãn Đường – Ngũ Đại — <b>Ôn Đình Quân</b> là người đầu tiên chuyên tâm làm từ; (5) Tống — cực thịnh nhờ ổn định và đô thị phồn vinh.</p><p><b>Đặc trưng hình thức</b>: <b>từ điệu</b> (từ bài) — mỗi bài viết theo một điệu có tên riêng, tên điệu đặt trong ngoặc vuông [Niệm nô kiều], khác với <b>đề</b>; số câu, số chữ, thanh điệu cố định theo điệu; vần theo từng điệu (bằng hoặc trắc, có điệu đổi vần); <b>phân đoạn</b> thượng khuyết – hạ khuyết; quy mô: tiểu lệnh (dưới 58 chữ), trung điệu, <b>mạn từ</b> (điệu chậm, dài).</p><p><b>Nội dung</b>: “gần với tình”; hai phái: <b>uyển ước</b> (mềm mại, tình ái, ly biệt) và <b>hào phóng</b> (khoáng đạt, phóng khoáng, mở rộng đề tài). Tiền đề: <b>Lý Dục</b> (937–978), vua cuối Nam Đường — từ chuyển từ “yến nhạc” sang nỗi đau mất nước.</p>"
      },
      {
       "h": "Lý Dục — cầu nối",
       "html": "<p>Hai thời kỳ: trước khi mất nước (xa hoa, tình ái) và sau khi bị bắt (cảm khái, bi thương). Bài <i>Ngu mỹ nhân</i> (“Xuân hoa thu nguyệt hà thời liễu…”): “Vấn quân năng hữu kỷ đa sầu, kháp tự nhất giang xuân thuỷ hướng đông lưu” — nỗi sầu vô hình ví với dòng sông xuân chảy mãi; mô-típ “cảnh còn – người mất”. Lý Dục mở rộng đề tài từ tình ái sang thân phận con người.</p>"
      },
      {
       "h": "Bắc Tống buổi đầu: Án Thù, Âu Dương Tu, Liễu Vĩnh",
       "html": "<p>Từ đàn đầu Tống nối tiếp phong cách uyển ước cuối Đường – Ngũ Đại (tình yêu, ly biệt, tiếc xuân): <b>Án Thù</b> (991–1055), Án Cơ Đạo; <b>Âu Dương Tu</b> (1007–1072); Phạm Trọng Yêm, Trương Tiên. Người có công đổi mới cả nội dung lẫn hình thức là <b>Liễu Vĩnh</b> (khoảng 987–1053), tự Kỳ Khanh.</p><ul><li>Nội dung: nỗi bất mãn của trí thức tài mà không được dùng; chán ghét đường quan; ly biệt; <b>đô thị phồn hoa</b> (<i>Vọng hải triều</i> tả Hàng Châu); hiện thực (<i>Chử hải ca</i>).</li><li>Ba đóng góp nghệ thuật: (1) <b>mạn từ</b> — người đầu tiên làm rất nhiều mạn từ; (2) <b>trữ tình lồng cảnh</b>; (3) <b>ngôn ngữ thông tục, khẩu ngữ</b>.</li><li><b>Vũ lâm linh</b> (Hàn thiền thê thiết): thượng khuyết hiện tại (chia tay), hạ khuyết tưởng tượng tương lai; tình cảnh giao dung (tiếng ve, mưa tạnh, mây chiều); câu nổi tiếng “Dương liễu ngạn, hiểu phong tàn nguyệt”.</li></ul>"
      }
     ],
     "concepts": [
      {
       "id": "tu-tudieu",
       "term": "Từ điệu và thượng khuyết – hạ khuyết",
       "def": "Mỗi bài từ viết theo một điệu có tên riêng (số câu, chữ, thanh, vần cố định); phần lớn chia hai đoạn: thượng khuyết (đoạn trên) – hạ khuyết (đoạn dưới).",
       "ex": "[Niệm nô kiều], [Thuỷ điệu ca đầu], [Vũ lâm linh]",
       "counter": "Đề của bài.",
       "rel": [
        "tu-manh"
       ]
      },
      {
       "id": "tu-manh",
       "term": "Tiểu lệnh và mạn từ",
       "def": "Tiểu lệnh: bài ngắn (dưới 58 chữ); mạn từ: điệu chậm, bài dài; Liễu Vĩnh là người đầu tiên làm rất nhiều mạn từ.",
       "ex": "Vũ lâm linh (mạn từ).",
       "counter": "Trung điệu.",
       "rel": [
        "tu-tudieu"
       ]
      },
      {
       "id": "tu-haiphai",
       "term": "Phái uyển ước và phái hào phóng",
       "def": "Uyển ước: mềm mại, tình ái, ly biệt; hào phóng: khoáng đạt, mở rộng đề tài (Tô Thức mở, Tân Khí Tật tiếp).",
       "ex": "Liễu Vĩnh, Lý Thanh Chiếu / Tô Thức, Tân Khí Tật.",
       "counter": "Hai nhà thơ.",
       "rel": []
      },
      {
       "id": "tu-giantinh",
       "term": "Thơ gần với lý, từ gần với tình",
       "def": "Quan niệm Tống: thơ nghị luận, lý; từ là “thi dư”, thiên về tình cảm, được phóng túng.",
       "ex": "Âu Dương Tu, Liễu Vĩnh thơ và từ như hai nhân cách.",
       "counter": "Đời Đường thơ và từ gần nhau.",
       "rel": [
        "tu-haiphai"
       ]
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Người đầu tiên chuyên tâm làm từ (Vãn Đường – Ngũ Đại) là…",
       "o": [
        "Bạch Cư Dị",
        "Ôn Đình Quân",
        "Lý Dục",
        "Liễu Vĩnh"
       ],
       "a": 1,
       "why": "Ôn Đình Quân."
      },
      {
       "t": "mcq",
       "q": "Tiểu lệnh là bài từ có…",
       "o": [
        "Dưới 58 chữ",
        "59–90 chữ",
        "Trên 91 chữ",
        "Không giới hạn"
       ],
       "a": 0,
       "why": "Tiểu lệnh (<58), trung điệu, mạn từ."
      },
      {
       "t": "mcq",
       "q": "Đóng góp nào KHÔNG phải của Liễu Vĩnh?",
       "o": [
        "Làm nhiều mạn từ",
        "Trữ tình lồng cảnh",
        "Dùng khẩu ngữ",
        "Mở phái hào phóng"
       ],
       "a": 3,
       "why": "Phái hào phóng do Tô Thức mở."
      },
      {
       "t": "mcq",
       "q": "Tên điệu từ khác với…",
       "o": [
        "Từ điệu",
        "Đề bài",
        "Vần",
        "Thượng khuyết"
       ],
       "a": 1,
       "why": "Tên điệu trong ngoặc vuông, đề đi kèm riêng."
      },
      {
       "t": "mcq",
       "q": "Lý Dục là…",
       "o": [
        "Vua cuối Nam Đường, tiền đề từ Tống",
        "Tác giả Tỳ bà hành",
        "Một nhà cách luật Nam Tống",
        "Nhà thơ Bắc Tống"
       ],
       "a": 0,
       "why": "Ngu mỹ nhân: “Vấn quân năng hữu kỷ đa sầu…”."
      },
      {
       "t": "mcq",
       "q": "Thơ Tống so với Đường thiên về…",
       "o": [
        "Tình",
        "Lý (nghị luận)",
        "Biên tái",
        "Du tiên"
       ],
       "a": 1,
       "why": "Thơ “thuyết lý”."
      }
     ],
     "socra": [
      "Vì sao quan niệm “từ là thi dư” lại giúp từ phóng túng hơn thơ?",
      "Mô-típ “cảnh còn – người mất” xuất hiện thế nào ở Lý Dục?",
      "Liễu Vĩnh dùng khẩu ngữ để làm gì trong từ?"
     ],
     "feynman": "Giải thích thể từ cho người chỉ biết thơ Đường luật: ba điểm khác biệt.",
     "essay": "Trình bày đặc trưng hình thức và nội dung của từ, phân biệt hai phái uyển ước – hào phóng (300 chữ).",
     "exam": {
      "points": [
       "Thơ Tống: lý, đạo học; từ: “gần với tình”",
       "Nguồn gốc từ: yến nhạc – Đôn Hoàng – Bạch Cư Dị, Lưu Vũ Tích – Ôn Đình Quân – Tống",
       "Đặc trưng: từ điệu; số chữ, thanh cố định; vần theo điệu; thượng/hạ khuyết; tiểu lệnh (<58) – trung điệu – mạn từ",
       "Hai phái uyển ước – hào phóng",
       "Lý Dục (937–978): từ bi thương; Ngu mỹ nhân",
       "Liễu Vĩnh (c. 987–1053): mạn từ; trữ tình lồng cảnh; khẩu ngữ; Vũ lâm linh"
      ],
      "qs": [
       "So sánh Lý Dục với Liễu Vĩnh về đề tài."
      ]
     },
     "readings": [
      "Giáo trình 1.5.1 – 1.5.3"
     ]
    },
    {
     "kind": "thi",
     "id": "tong-to-ly",
     "short": "Tô Thức & Lý Thanh Chiếu",
     "title": "1.5.4–1.5.5. Tô Thức và phái uyển ước cuối Bắc Tống: Lý Thanh Chiếu",
     "sub": "Lấy thơ làm từ · Thuỷ điệu ca đầu · Niệm nô kiều · Giang thành tử · Từ luận · Như mộng lệnh · Thanh thanh mạn",
     "who": "Tô Thức (1037–1101) · Lý Thanh Chiếu (1084–c.1155)",
     "goals": [
      "Nêu cuộc đời, tư tưởng, quan niệm sáng tác, thơ và từ của Tô Thức",
      "Liệt kê sáu ý về cống hiến và hạn chế của Tô Thức đối với từ",
      "Phân tích Thuỷ điệu ca đầu, Niệm nô kiều, Giang thành tử",
      "Nêu quan niệm “từ biệt thị nhất gia” trong Từ luận của Lý Thanh Chiếu và hai giai đoạn từ của bà",
      "Phân tích Như mộng lệnh và Thanh thanh mạn"
     ],
     "q": "Khi một nhà thơ bị đày vẫn viết “Nhân sinh như mộng, nhất tôn hoàn lụy giang nguyệt” — đó là tiêu cực hay là một thái độ sống?",
     "context": "<p><b>Tô Thức</b> (1037–1101) là nhà văn toàn diện nhất đời Tống: thơ, từ, văn xuôi đều đỉnh cao, còn giỏi thư pháp, hội hoạ. Về từ, ông <b>mở ra phái hào phóng</b>. <b>Lý Thanh Chiếu</b> thì đại diện cho phái uyển ước và là nữ từ gia lớn nhất.</p>",
     "lecture": [
      {
       "h": "Tô Thức: cuộc đời, tư tưởng, thơ",
       "html": "<p>Tự Tử Chiêm, hiệu Đông Pha cư sĩ, quê Mi Sơn (Tứ Xuyên), một trong “Đường Tống bát đại gia”. Quan trường chìm nổi trong tranh chấp tân – cựu đảng, nhiều lần bị đày (Hoàng Châu, Huệ Châu, Hải Nam). Tư tưởng: Nho – Phật – Lão hoà hợp, khoáng đạt, “tuỳ ngộ nhi an”.</p><p>Thơ: một số bài phản ánh nỗi khổ của dân (<i>Ngô trung điền phụ thán</i>); nghệ thuật tưởng tượng kỳ ảo, khoa trương bất ngờ, so sánh đa dạng; hạn chế: “lấy nghị luận làm thơ, lấy tài học làm thơ”, dùng điển nhiều. Ba bài thơ nên thuộc (ví dụ <i>Ẩm hồ thượng sơ tình hậu vũ</i>, <i>Đề Tây Lâm bích</i>…).</p>"
      },
      {
       "h": "Tô Thức với từ: cống hiến lớn nhất",
       "html": "<ol><li><b>“Lấy thơ làm từ”</b>: đưa từ gần thơ — không bỏ thể chế mà nâng nội dung.</li><li><b>Mở rộng đề tài</b>: phá “hàng rào diễm tình”, đưa vào từ núi sông, hoài cổ, điền viên, triết lý nhân sinh.</li><li><b>Lập ra phái hào phóng</b>, “chỉ ra một con đường tiến lên” (Vương Quốc Duy).</li><li><b>Không để âm luật trói buộc</b>: bị phê bình chính tông chê “không hợp luật”.</li><li><b>Không bỏ uyển ước</b>: vẫn có bài tình rất sâu (Giang thành tử).</li><li><b>Hạn chế</b>: đưa “lấy văn làm thơ” vào từ, mở lối dùng điển và nghị luận quá nhiều.</li></ol>"
      },
      {
       "h": "Ba bài từ của Tô Thức",
       "html": "<ul><li><b>[Thuỷ điệu ca đầu] “Minh nguyệt kỷ thời hữu”</b> (1076, Trung thu nhớ em Tô Triệt): thượng khuyết — hỏi trời, muốn lên trời rồi chọn ở lại nhân gian; hạ khuyết — từ trách trăng đến chấp nhận (“Nhân hữu bi hoan ly hợp, nguyệt hữu âm tình viên khuyết”); kết “Đãn nguyện nhân trường cửu, thiên lý cộng thiền quyên” — nỗi nhớ thành lời chúc. Trữ tình, tả cảnh, nghị luận hoà làm một.</li><li><b>[Niệm nô kiều] Xích Bích hoài cổ</b> (1082): thượng khuyết — cảnh sông và lịch sử (“Đại giang đông khứ, lãng đào tận, thiên cổ phong lưu nhân vật”); hạ khuyết — chân dung Chu Du trẻ trung và bản thân tóc bạc; kết “Nhân sinh như mộng, nhất tôn hoàn lụy giang nguyệt”. Được coi là bài mở đầu, tiêu biểu nhất của phái hào phóng.</li><li><b>[Giang thành tử]</b> (1075, ghi giấc mộng đêm 20 tháng giêng Ất Mão): điệu vong thê, tình sâu, cô đọng, thuần uyển ước.</li></ul>"
      },
      {
       "h": "Lý Thanh Chiếu (1084 – khoảng 1155)",
       "html": "<p>Hiệu Dị An cư sĩ, người Tế Nam (Sơn Đông), sinh trong gia đình văn học; chồng Triệu Minh Thành, hai người cùng sưu tầm kim thạch. Biến cố Tĩnh Khang: chồng chết, bà lưu lạc Nam Tống, góa bụa.</p><ul><li><b>Quan niệm về từ</b> (<i>Từ luận</i>): từ <b>“biệt thị nhất gia”</b> — một nhà riêng, khác thơ, phải hợp âm luật, trọng “điển trọng, cố thực”; phê bình cả Tô Thức vì “thơ ca ngắn rót vào từ”.</li><li><b>Thơ</b>: còn ít, phong cách hào phóng, cứng rắn, yêu nước.</li><li><b>Từ hai giai đoạn</b>: trước Tĩnh Khang — thanh tân, tình yêu, thiên nhiên (<i>Như mộng lệnh</i>: “Thường ký khê đình nhật mộ…” — hồi ức đi chơi hồ say); sau — bi thương, nỗi đau góa bụa, lưu lạc.</li><li><b>Nghệ thuật</b>: hình ảnh mới mẻ (so người với hoa), ngôn ngữ khẩu ngữ, thanh luật tinh tế.</li></ul>"
      },
      {
       "h": "Phân tích Thanh thanh mạn",
       "html": "<p><b>[Thanh thanh mạn]</b> “Tầm tầm mịch mịch, lãnh lãnh thanh thanh, thê thê thảm thảm thích thích”: <b>mở đầu bằng 14 chữ điệp</b> (bảy cặp) — đi từ hành động (tìm kiếm) qua cảm giác (lạnh lẽo) đến tâm trạng (đau thương). Chuỗi hình ảnh đều là cái còn của ngày xưa (rượu nhạt, gió gấp, nhạn bay qua “chính thương tâm, khước thị cựu thời tương thức”); thời gian một buổi chiều kéo dài vô tận (“độc tự nhẫm sinh đắc hắc”); kết: “Giá thứ đệ, nhất cá sầu tự liễu đắc” — một chữ “sầu” không chứa nổi. Ý nghĩa: nỗi đau riêng của người góa bụa lưu lạc đặt trong bối cảnh quốc nạn.</p>"
      }
     ],
     "texts": [
      {
       "title": "Niệm nô kiều · Xích Bích hoài cổ — câu kết",
       "src": "Tô Thức, 1082",
       "lang": "zh-TW",
       "orig": "人生如夢，一尊還酹江月。",
       "reading": "Nhân sinh như mộng, nhất tôn hoàn lụy giang nguyệt.",
       "vi": "Đời người như giấc mộng, thôi nâng một chén rượu rưới xuống trăng sông.",
       "notes": [
        [
         "酹 lụy",
         "rưới rượu xuống đất tế (gửi hồn người xưa)"
        ],
        [
         "尊 tôn",
         "chén rượu"
        ]
       ],
       "guide": [
        "Từ cảnh lịch sử hùng tráng đến câu kết, giọng thơ chuyển thế nào?",
        "Nên đọc câu kết là tiêu cực hay khoáng đạt?"
       ],
       "comment": "<p>Sách nhận xét: bài bộc lộ tình cảm tiêu cực ở câu kết, nhưng vẫn là bài mở đầu, tiêu biểu nhất của phái hào phóng — điều quan trọng là nó mở rộng đề tài từ tình ái sang lịch sử, vũ trụ, nhân sinh.</p>"
      }
     ],
     "concepts": [
      {
       "id": "tt-laythotu",
       "term": "“Lấy thơ làm từ”",
       "def": "Cách tân của Tô Thức: đưa từ gần thơ, mở rộng đề tài, không để âm luật trói buộc.",
       "ex": "Niệm nô kiều Xích Bích hoài cổ.",
       "counter": "“Lấy văn làm từ” (Tân Khí Tật).",
       "rel": [
        "tt-bietthi"
       ]
      },
      {
       "id": "tt-bietthi",
       "term": "“Từ biệt thị nhất gia” (Lý Thanh Chiếu)",
       "def": "Chủ trương của Từ luận: từ là một thể riêng, khác thơ, phải hợp âm luật và trau chuốt.",
       "ex": "Thanh thanh mạn.",
       "counter": "Chủ trương của Tô Thức.",
       "rel": [
        "tt-laythotu"
       ]
      },
      {
       "id": "tt-diep",
       "term": "Điệp từ trong Thanh thanh mạn",
       "def": "Mở bằng 14 chữ điệp (bảy cặp): từ hành động tìm kiếm đến cảm giác lạnh lẽo, tâm trạng thê thảm.",
       "ex": "Tầm tầm mịch mịch…",
       "counter": "Điệp khúc Kinh Thi.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Ai mở ra phái hào phóng trong từ?",
       "o": [
        "Liễu Vĩnh",
        "Tô Thức",
        "Tân Khí Tật",
        "Lý Thanh Chiếu"
       ],
       "a": 1,
       "why": "Tân Khí Tật tiếp nối."
      },
      {
       "t": "mcq",
       "q": "“Lấy thơ làm từ” là chủ trương của…",
       "o": [
        "Tô Thức",
        "Lý Thanh Chiếu",
        "Chu Bang Ngạn",
        "Khương Quỳ"
       ],
       "a": 0,
       "why": "Đưa từ gần với thơ."
      },
      {
       "t": "mcq",
       "q": "Niệm nô kiều – Xích Bích hoài cổ viết năm…",
       "o": [
        "1076",
        "1082",
        "1141",
        "1207"
       ],
       "a": 1,
       "why": "Năm 1082."
      },
      {
       "t": "mcq",
       "q": "Từ luận của Lý Thanh Chiếu chủ trương…",
       "o": [
        "Từ giống thơ",
        "Từ biệt thị nhất gia",
        "Bỏ âm luật",
        "Dùng nhiều điển"
       ],
       "a": 1,
       "why": "Từ là một thể riêng."
      },
      {
       "t": "mcq",
       "q": "Thanh thanh mạn mở đầu bằng…",
       "o": [
        "Hai câu hỏi",
        "14 chữ điệp (bảy cặp)",
        "Một điển cố",
        "Cảnh xuân"
       ],
       "a": 1,
       "why": "Điệp từ."
      },
      {
       "t": "mcq",
       "q": "Thuỷ điệu ca đầu của Tô Thức được viết để nhớ…",
       "o": [
        "Vợ",
        "Em trai Tô Triệt",
        "Vua",
        "Bạn Âu Dương Tu"
       ],
       "a": 1,
       "why": "Trung thu 1076."
      }
     ],
     "socra": [
      "Vì sao Tô Thức không bị coi là “phá hoại” từ mà là “mở đường”?",
      "Hai giai đoạn từ của Lý Thanh Chiếu khác nhau ở giọng điệu nào?",
      "Nghịch lý: Lý Thanh Chiếu chê Tô Thức nhưng cũng đưa chất “khẩu ngữ” vào từ — bạn giải thích thế nào?"
     ],
     "feynman": "So sánh Tô Thức và Lý Thanh Chiếu theo quan niệm về từ.",
     "essay": "Phân tích Niệm nô kiều (Tô Thức) hoặc Thanh thanh mạn (Lý Thanh Chiếu) theo nội dung – hình thức – giá trị (300–400 chữ).",
     "exam": {
      "points": [
       "Tô Thức (1037–1101): toàn diện; Nho–Phật–Lão; bị đày; từ — lấy thơ làm từ, mở rộng đề tài, phái hào phóng; hạn chế: lấy văn làm từ",
       "Bài: Thuỷ điệu ca đầu (1076), Niệm nô kiều (1082), Giang thành tử (1075)",
       "Lý Thanh Chiếu (1084–c.1155): Từ luận — biệt thị nhất gia; hai giai đoạn từ; Như mộng lệnh, Thanh thanh mạn",
       "Thanh thanh mạn: 14 chữ điệp; hình ảnh cái còn của ngày xưa; chữ sầu"
      ],
      "qs": [
       "Phân biệt “lấy thơ làm từ” và “lấy văn làm từ”."
      ]
     },
     "readings": [
      "Giáo trình 1.5.4 – 1.5.5"
     ]
    },
    {
     "kind": "thi",
     "id": "tong-namtong",
     "short": "Nam Tống & thơ Tống",
     "title": "1.5.6–1.5.9. Từ Nam Tống, thơ Tống, so sánh",
     "sub": "Nhạc Phi · Tân Khí Tật · Khương Quỳ · Vương An Thạch · phái Giang Tây · Lục Du · Văn Thiên Tường · so sánh Tô–Tân",
     "who": "Nam Tống · thơ Tống",
     "goals": [
      "Phân biệt hai dòng từ Nam Tống: hào phóng – yêu nước và phái cách luật",
      "Nêu nội dung, nghệ thuật Tân Khí Tật; phân tích Phá trận tử, Xú nô nhi",
      "Nêu phái Tây Côn, Giang Tây, “Trung hưng tứ đại gia”; Lục Du (yêu nước, Thoa đầu phượng); Văn Thiên Tường",
      "Lập bảng thơ – từ và bảng Tô – Tân; nhớ mô-típ “cảnh còn – người mất”"
     ],
     "q": "Khi đất nước bị cắt đôi, thơ từ “nói gì” và “nói thế nào” — lấy văn làm từ hay trở về cách luật?",
     "context": "<p>Sau biến cố Tĩnh Khang (1127), triều Nam Tống cầu hoà với Kim, Nhạc Phi bị Tần Cối hãm hại (1141). Từ Nam Tống có hai màu: dòng <b>hào phóng – yêu nước</b> (Nhạc Phi, Trương Hiếu Tường, Tân Khí Tật, Trần Lượng…) và dòng <b>cách luật</b> (Khương Quỳ, Ngô Văn Anh…).</p>",
     "lecture": [
      {
       "h": "Tân Khí Tật (1140–1207)",
       "html": "<p>Tự Ấu An, hiệu Giá Hiên, người Tế Nam (Sơn Đông); xuất thân vùng Kim chiếm, mang quân nghĩa dũng về Nam, tài tướng nhưng bị gạt ra rìa; về ở ẩn nhiều năm.</p><ol><li><b>Chí hùng tráng khôi phục giang sơn</b> (“muốn kéo sông Ngân rửa sạch cát bụi”);</li><li><b>Nỗi u uất của anh hùng không đất dụng võ</b> (“Thiến hà nhân hoán thủ, hồng cân thuý tụ, thấm anh hùng lệ”);</li><li><b>Phẫn nộ với triều đình cầu hoà</b>;</li><li><b>Nông thôn, thiên nhiên</b> khi ở ẩn ([Thanh bình nhạc]);</li><li>ít viết tình khuê các.</li></ol><p>Nghệ thuật: <b>“lấy văn làm từ”</b> (nhiều điển tích, bị chê “dốc túi sách”), khẩu ngữ, ngôn từ khoáng đạt. <b>[Phá trận tử]</b> (Vì Trần Đồng Phủ phú tráng từ dĩ ký): ý chí cầm quân đánh Kim “Tuý lý khiêu đăng khán kiếm…” kết “Khả liên bạch phát sinh” — giấc mộng hùng tráng thức giấc thành tóc bạc. <b>[Xú nô nhi]</b>: “Thiếu niên bất thức sầu tư vị, ái thượng tầng lâu… Như kim thức tận sầu tư vị, dục thuyết hoàn hưu, khước đạo thiên lương hảo cá thu” — kết cấu đối xứng thiếu niên – hiện tại, nghịch lý nói sầu nhiều khi không sầu, sầu đầy lại “không nói”. Cùng phái: Trần Lượng, Lưu Quá, Lưu Khắc Trang…</p>"
      },
      {
       "h": "Khương Quỳ và phái cách luật",
       "html": "<p><b>Khương Quỳ</b> (khoảng 1155–1221): tự Nghiêu Chương, nhà âm nhạc – từ gia; từ của ông thanh tao, trau chuốt, “thanh không” (<i>Dương Châu mạn</i>, <i>Ám hương</i>, <i>Sơ ảnh</i>), tự soạn nhạc cho điệu từ. Phái cách luật Nam Tống nhấn mạnh <b>âm luật, ngôn từ tinh luyện</b>; hạn chế: thoát ly thực tế, nội dung hẹp. Tống mất thì phái này tàn.</p>"
      },
      {
       "h": "Thơ Tống: tác giả và trường phái",
       "html": "<ul><li><b>Phái Tây Côn</b> (đầu Tống; Dương Ức, Lưu Quân): bắt chước Lý Thương Ẩn, hình thức hoa mỹ, nội dung rỗng.</li><li><b>Cách tân giữa Bắc Tống</b>: Mai Nghiêu Thần, Tô Thuấn Khâm, Âu Dương Tu — thơ bình đạm, hiện thực.</li><li><b>Vương An Thạch</b> (1021–1086): chính khách cải cách (biến pháp); văn chương “bổ ích cho đời”; thơ lúc chính trị nhiều xã hội, về già vắng lặng tinh tế.</li><li><b>Hoàng Đình Kiên</b> (1045–1105) và <b>phái Giang Tây</b>: “không chữ nào không có lai lịch” (Đỗ Phủ, Hàn Dũ), “đoạt thai hoán cốt”, “điểm thiết thành kim”; mạnh về kỹ thuật, nhược về nội dung.</li><li><b>Nam Tống “Trung hưng tứ đại gia”</b>: Dương Vạn Lý (thơ hoạt, “thành trai thể”), Phạm Thành Đại (chùm 60 bài <i>Tứ thời điền viên tạp hứng</i>), Lục Du, Vưu Mậu.</li><li><b>Lục Du</b> (1125–1210), tự Vụ Quan, hiệu Phóng Ông: làm nhiều thơ nhất văn học cổ đại (~9.300 bài); <b>tinh thần yêu nước là đặc điểm nổi bật nhất</b>; thương dân; thơ đời thường, cảnh; tình yêu với Đường Uyển (<i>Thẩm viên</i>; từ <i>Thoa đầu phượng</i> — “Hồng tô thủ… Xuân như cựu, nhân không sấu”). Hai bài nên thuộc: <i>Thị nhi</i> (“Tử khứ nguyên tri vạn sự không, đãn bi bất kiến Cửu Châu đồng… Vương sư bắc định Trung Nguyên nhật, gia tế vô vong cáo nãi ông”), <i>Thập nhất nguyệt tứ nhật phong vũ đại tác</i>.</li><li><b>Cuối Tống: Văn Thiên Tường</b> (1236–1283): <i>Chính khí ca</i>, <i>Quá Linh Đinh dương</i> (“Nhân sinh tự cổ thuỳ vô tử, lưu thủ đan tâm chiếu hãn thanh”).</li></ul>"
      },
      {
       "h": "So sánh và liên hệ",
       "html": "<table class=\"tb\"><tr><th></th><th>Thơ (luật thi, tuyệt cú)</th><th>Từ</th></tr><tr><td>Nguồn gốc</td><td>Ngâm, đọc</td><td>Lời hát theo điệu nhạc</td></tr><tr><td>Câu chữ</td><td>Câu đều 5/7 chữ</td><td>Dài ngắn, mỗi điệu một khuôn</td></tr><tr><td>Kết cấu</td><td>Đề – thực – luận – kết</td><td>Thượng khuyết – hạ khuyết</td></tr><tr><td>Vị trí Tống</td><td>“Trâm anh thế phiệt”</td><td>“Thi dư”, “tiểu đạo”</td></tr><tr><td>Đề tài Tống</td><td>Lý, nghị luận, thời sự</td><td>Tình yêu, ly biệt; Tô Thức mở rộng</td></tr><tr><td>Đặc trưng</td><td>Gần với lý</td><td>Gần với tình</td></tr></table><table class=\"tb\"><tr><th></th><th>Tô Thức</th><th>Tân Khí Tật</th></tr><tr><td>Thời</td><td>Bắc Tống, tranh chấp tân – cựu</td><td>Nam Tống chia cắt</td></tr><tr><td>Thân phận</td><td>Văn nhân, bị đày</td><td>Tướng tài bị gạt</td></tr><tr><td>Giọng</td><td>Phiêu dật, “đời như mộng”</td><td>Bi tráng, phẫn nộ</td></tr><tr><td>Cách tân</td><td>Lấy thơ làm từ</td><td>Lấy văn làm từ</td></tr><tr><td>Bài</td><td>Niệm nô kiều</td><td>Phá trận tử; Vĩnh ngộ lạc</td></tr></table><p><b>Mô-típ xuyên suốt</b>: “cảnh còn – người mất” (thời gian tuần hoàn của thiên nhiên ≠ thời gian một chiều của người). <b>Liên hệ</b>: Nhật Bản — nhà sư Riku.nyo (Lục Như) theo thi phong Tống, phản “cách điệu”; Việt Nam — thơ chữ Hán Lý – Trần có chất thiền, triết lý, thể từ ít dùng hơn luật thi; Tô Đông Pha và Xích Bích là điển cố quen thuộc của nhà nho Đông Á.</p>"
      }
     ],
     "concepts": [
      {
       "id": "ns-laynvan",
       "term": "“Lấy văn làm từ” (Tân Khí Tật)",
       "def": "Dùng điển tích, câu văn xuôi, khẩu ngữ trong từ; mở rộng nhưng có thể nặng nề, “dốc túi sách”.",
       "ex": "Phá trận tử.",
       "counter": "“Lấy thơ làm từ” của Tô Thức.",
       "rel": [
        "tt-laythotu"
       ]
      },
      {
       "id": "ns-giangtay",
       "term": "Phái Giang Tây (Hoàng Đình Kiên)",
       "def": "Phái thơ Bắc Tống chủ trương “không chữ nào không có lai lịch”, “đoạt thai hoán cốt”; mạnh kỹ thuật, nhược nội dung.",
       "ex": "Hoàng Đình Kiên, Trần Sư Đạo.",
       "counter": "Phái Tây Côn.",
       "rel": []
      },
      {
       "id": "ns-ludu",
       "term": "Lục Du (1125–1210)",
       "def": "Nhà thơ làm nhiều thơ nhất cổ đại Trung Quốc; yêu nước là nét nổi bật nhất; thơ đời thường; tình ca với Đường Uyển (Thẩm viên, Thoa đầu phượng).",
       "ex": "Thị nhi.",
       "counter": "Tân Khí Tật (từ).",
       "rel": []
      },
      {
       "id": "ns-canhcon",
       "term": "Mô-típ “cảnh còn – người mất”",
       "def": "Thiên nhiên tuần hoàn (vĩnh hằng) đặt cạnh người một chiều (mất, già) — xuyên suốt thơ từ cổ điển.",
       "ex": "Ngu mỹ nhân (Lý Dục); Xuân vọng (Đỗ Phủ); Thoa đầu phượng.",
       "counter": "Hứng – tỉ.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Tân Khí Tật nổi tiếng với cách tân nào?",
       "o": [
        "Lấy thơ làm từ",
        "Lấy văn làm từ",
        "Từ biệt thị nhất gia",
        "Dùng thanh luật chặt"
       ],
       "a": 1,
       "why": "Dùng nhiều điển tích, khẩu ngữ."
      },
      {
       "t": "mcq",
       "q": "Khương Quỳ thuộc phái…",
       "o": [
        "Hào phóng",
        "Cách luật Nam Tống",
        "Tây Côn",
        "Giang Tây"
       ],
       "a": 1,
       "why": "Phái cách luật."
      },
      {
       "t": "mcq",
       "q": "Lục Du nổi bật nhất ở…",
       "o": [
        "Thơ tình",
        "Tinh thần yêu nước",
        "Thơ thiền",
        "Thơ sơn thuỷ"
       ],
       "a": 1,
       "why": "1.5.7.6."
      },
      {
       "t": "mcq",
       "q": "Nhạc Phi bị hãm hại năm…",
       "o": [
        "1076",
        "1127",
        "1141",
        "1279"
       ],
       "a": 2,
       "why": "Tần Cối hãm hại Nhạc Phi, 1141."
      },
      {
       "t": "mcq",
       "q": "Phái Giang Tây gắn với…",
       "o": [
        "Hoàng Đình Kiên",
        "Vương An Thạch",
        "Văn Thiên Tường",
        "Dương Ức"
       ],
       "a": 0,
       "why": "Không chữ nào không lai lịch."
      },
      {
       "t": "mcq",
       "q": "Văn Thiên Tường (1236–1283) nổi tiếng với…",
       "o": [
        "Chính khí ca",
        "Tỳ bà hành",
        "Thuỷ điệu ca đầu",
        "Dương Châu mạn"
       ],
       "a": 0,
       "why": "Cuối Tống yêu nước."
      }
     ],
     "socra": [
      "Tân Khí Tật vừa bi tráng vừa viết Xú nô nhi tình tự — hai “mặt” ấy nói gì về từ Nam Tống?",
      "Thơ Giang Tây mạnh kỹ thuật nhưng yếu cảm xúc — vì sao?",
      "Vì sao nói Lục Du làm “thơ yêu nước” và “thơ tình” vẫn một nhân cách?"
     ],
     "feynman": "Lập bảng so sánh Tô Thức và Tân Khí Tật ở 4 tiêu chí.",
     "essay": "Phân tích nội dung và nghệ thuật từ của Tân Khí Tật; nêu điểm khác với Tô Thức (400 chữ).",
     "exam": {
      "points": [
       "Nam Tống: Tĩnh Khang (1127); hai dòng từ — hào phóng yêu nước / cách luật (Khương Quỳ)",
       "Tân Khí Tật (1140–1207): 4 nội dung chính; lấy văn làm từ; Phá trận tử, Xú nô nhi",
       "Thơ Tống: Tây Côn, cách tân giữa Bắc Tống, Vương An Thạch, Giang Tây (Hoàng Đình Kiên), Trung hưng tứ đại gia, Lục Du, Văn Thiên Tường",
       "Bảng thơ – từ; bảng Tô – Tân; mô-típ cảnh còn – người mất"
      ],
      "qs": [
       "Phân biệt phái hào phóng và phái cách luật Nam Tống."
      ]
     },
     "readings": [
      "Giáo trình 1.5.6 – 1.5.9"
     ]
    },
    {
     "kind": "thi",
     "id": "nguyen-minh-thanh",
     "short": "Nguyên – Minh – Thanh",
     "title": "1.6. Thơ ca Nguyên – Minh – Thanh",
     "sub": "Tản khúc · Mã Trí Viễn · Trương Dưỡng Hạo · phục cổ vs phản phục cổ · thần vận · Nạp Lan Tính Đức · Cung Tự Trân",
     "who": "Nguyên (1271–1368) · Minh · Thanh",
     "goals": [
      "Phân biệt tiểu lệnh và sáo số; đặc trưng tản khúc so với từ",
      "Nêu các thuyết thơ Minh – Thanh: tôn Đường – tôn Tống, phục cổ – phản phục cổ, thần vận, cách điệu, tính linh, cơ lý",
      "Nêu sự phục hưng của từ đời Thanh (Nạp Lan Tính Đức)",
      "Phân tích Thiên tịnh sa · Thu tứ, Sơn pha dương · Đồng Quan hoài cổ, Trường tương tư, Kỷ Hợi tạp thi"
     ],
     "q": "Khi chính sử Trung Hoa là Nguyên, Minh, Thanh — tiếng nói trữ tình đã đi đâu: vào sân khấu, vào bát cổ, hay vào ngôn ngữ đời thường?",
     "context": "<p>Ba triều đại này không có “đỉnh cao thể thơ” mới như Đường – Tống, nhưng có <b>tản khúc</b> (Nguyên), các cuộc tranh luận lý luận lớn của Minh – Thanh, và những đỉnh nhỏ đáng nhớ: Mã Trí Viễn, Nạp Lan Tính Đức, Cung Tự Trân.</p>",
     "lecture": [
      {
       "h": "Tản khúc đời Nguyên",
       "html": "<p>Tản khúc (散曲) là thơ ca hát, phát triển từ dân ca, nhạc ngoại tộc (Kim – Mông), cùng sân khấu tạp kịch. <b>Hai loại</b>: <b>tiểu lệnh</b> (một khúc đơn, ngắn) và <b>sáo số</b> (nhiều khúc liên hoàn, dài). Đặc trưng so với từ: dùng <b>chữ đệm (sấn tự)</b>, khẩu ngữ, thô ráp, vần rộng, được dùng cả vần bằng trắc, kể cả “thông vần”; giọng <b>hào sảng, thẳng, hài hước</b>.</p><p>Hai thời kỳ: đầu (Quan Hán Khanh, Mã Trí Viễn, Bạch Phác — yêu nước, phản ánh đời sống, ẩn dật) và cuối (Trương Dưỡng Hạo, Trương Khả Cửu, Kiều Cát — tao nhã, cách luật hơn). Ý nghĩa: đưa ngôn ngữ đời thường vào thơ, cho văn nhân bị gạt khỏi khoa cử (Nguyên bỏ thi một thời gian) một đất sống.</p>"
      },
      {
       "h": "Thơ Nguyên – Minh, các thuyết thơ",
       "html": "<ul><li><b>Thơ Nguyên</b>: Nguyên Hiếu Vấn, Triệu Mạnh Phủ, Ngu Tập; chuộng thanh nhã.</li><li><b>Đầu Minh</b>: Cao Khải, Lưu Cơ; sau là <b>“thể đài các”</b> (Tam Dương) và phái Trà Lăng.</li><li><b>Phục cổ</b>: <b>Tiền thất tử</b> (Lý Mộng Dương, Hà Cảnh Minh) “văn tất Tần Hán, thi tất Thịnh Đường”; <b>Hậu thất tử</b> (Lý Phan Long, Vương Thế Trinh).</li><li><b>Phản phục cổ</b>: phái <b>Công An</b> (Viên Hoành Đạo — “độc trừu tính linh, bất câu cách sáo”) và phái <b>Cánh Lăng</b> (Chung Tinh, Đàm Nguyên Xuân — “u thâm cô sách”).</li><li>Cuối Minh: thơ yêu nước (Trần Tử Long…).</li><li><b>Đời Thanh</b>: đầu Thanh thơ của thời đổi triều (Ngô Vĩ Nghiệp, Tiền Khiêm Ích, Cố Viêm Vũ…); <b>Vương Sĩ Trinh</b> thuyết <b>“thần vận”</b> (thanh viễn hàm súc); giữa Thanh ba thuyết: <b>“cách điệu” (Thẩm Đức Tiềm), “tính linh” (Viên Mai), “cơ lý” (Ông Phương Cương)</b>; từ được phục hưng (Chu Di Tôn – phái Chiết Tây, Trần Duy Tung, Nạp Lan Tính Đức); cuối Thanh: <b>Cung Tự Trân</b> (1792–1841) báo hiệu thời đại mới.</li></ul>"
      },
      {
       "h": "Phân tích tác phẩm",
       "html": "<ul><li><b>[Thiên tịnh sa] Thu tứ (Mã Trí Viễn)</b>: “Khô đằng lão thụ hôn nha, tiểu kiều lưu thuỷ nhân gia, cổ đạo tây phong sấu mã. Tịch dương tây hạ, đoạn trường nhân tại thiên nhai.” — năm câu đầu liệt kê chín hình ảnh danh từ không động từ, tạo bức tranh thu tĩnh; “đoạn trường nhân” xuất hiện cuối cùng; tiểu lệnh ngắn, không kết bằng lời giải thích — nỗi cô đơn của kẻ lữ khách.</li><li><b>[Sơn pha dương] Đồng Quan hoài cổ (Trương Dưỡng Hạo)</b>: “Hưng, bách tính khổ; vong, bách tính khổ” — hoài cổ nhưng chốt bằng nhân dân; khác hoài cổ truyền thống.</li><li><b>[Trường tương tư] “Sơn nhất trình” (Nạp Lan Tính Đức, 1655–1685)</b>: hành trình chinh Đông ra quan ải, “thân hướng du quan na bạn hành” — nỗi nhớ nhà lồng cảnh, “vạn trướng đăng”, “tuyết sơn mộng”.</li><li><b>Kỷ Hợi tạp thi, số 125 (Cung Tự Trân)</b>: “Cửu châu sinh khí thị phong lôi, vạn mã tề âm cứu khả ai. Ngã khuyến thiên công trùng đẩu tẩu, bất câu nhất cách giáng nhân tài.” — kêu gọi cải cách, tiếng nói thức tỉnh cuối Thanh.</li></ul>"
      },
      {
       "h": "So sánh",
       "html": "<p><b>Thơ Đường – từ Tống – khúc Nguyên</b>: Đường: luật chặt, tình – cảnh hàm súc; Tống: từ điệu, thượng – hạ khuyết, “gần với tình”; Nguyên: tản khúc, sấn tự, khẩu ngữ, hào sảng. <b>Các thuyết thơ</b>: phục cổ (hình thức) → tính linh (cá nhân) → thần vận (ý vị) → cách điệu (khuôn phép) → cơ lý (học vấn); chúng vận động giữa “tôn Đường” và “tôn Tống”. <b>Liên hệ Việt</b>: lý luận “tính linh”, “thần vận” có dấu vết ở thơ chữ Hán Việt; Truyện Kiều có “đoạn trường”; ảnh hưởng tản khúc ít, nhưng hát nói / ca trù cùng tinh thần thơ để hát.</p>"
      }
     ],
     "texts": [
      {
       "title": "Thiên tịnh sa · Thu tứ (Mã Trí Viễn)",
       "src": "Mã Trí Viễn (c. 1250–1321)",
       "lang": "zh-TW",
       "orig": "枯藤老樹昏鴉，\n小橋流水人家，\n古道西風瘦馬。\n夕陽西下，\n斷腸人在天涯。",
       "reading": "Khô đằng lão thụ hôn nha,\nTiểu kiều lưu thuỷ nhân gia,\nCổ đạo tây phong sấu mã.\nTịch dương tây hạ,\nĐoạn trường nhân tại thiên nhai.",
       "vi": "Dây khô, cây già, quạ chiều;\ncầu nhỏ, nước chảy, nhà người;\nđường xưa, gió tây, ngựa gầy.\nNắng chiều xuống phía tây,\nngười đứt ruột ở cuối trời.",
       "notes": [
        [
         "枯藤 khô đằng",
         "dây leo khô"
        ],
        [
         "昏鴉 hôn nha",
         "quạ lúc hoàng hôn"
        ],
        [
         "斷腸 đoạn trường",
         "đứt ruột (rất đau)"
        ]
       ],
       "guide": [
        "Ba câu đầu có động từ không? Tạo hiệu quả gì?",
        "“Tiểu kiều lưu thuỷ nhân gia” khác ba hình ảnh kia ở chỗ nào?"
       ],
       "comment": "<p>Chín danh từ liên tiếp như chín nét vẽ; câu “tiểu kiều lưu thuỷ nhân gia” ấm áp đối lập với kẻ lữ khách — làm nỗi cô đơn nặng hơn. Tiêu biểu tiểu lệnh trữ tình đời Nguyên, được Vương Quốc Duy khen là “thu tứ nhất bài”.</p>"
      }
     ],
     "concepts": [
      {
       "id": "nm-tankhuc",
       "term": "Tản khúc",
       "def": "Thơ ca hát đời Nguyên, gồm tiểu lệnh (đơn khúc) và sáo số (liên khúc); dùng chữ đệm, khẩu ngữ, giọng hào sảng.",
       "ex": "Thiên tịnh sa; Sơn pha dương.",
       "counter": "Từ Tống.",
       "rel": []
      },
      {
       "id": "nm-phuccoo",
       "term": "Phục cổ và phản phục cổ",
       "def": "Phục cổ (Tiền – Hậu thất tử): học Tần Hán – Thịnh Đường; phản phục cổ (Công An – Cánh Lăng): đề cao tính linh, cá nhân.",
       "ex": "Viên Hoành Đạo: độc trừu tính linh.",
       "counter": "Tân nhạc phủ.",
       "rel": []
      },
      {
       "id": "nm-thanvan",
       "term": "Thần vận – Cách điệu – Tính linh – Cơ lý",
       "def": "Bốn thuyết thơ Thanh: thần vận (Vương Sĩ Trinh), cách điệu (Thẩm Đức Tiềm), tính linh (Viên Mai), cơ lý (Ông Phương Cương).",
       "ex": "Thần vận: thanh viễn hàm súc.",
       "counter": "Phục cổ Minh.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Tản khúc có hai loại…",
       "o": [
        "Tiểu lệnh và sáo số",
        "Tiểu lệnh và mạn từ",
        "Cổ thể và kim thể",
        "Phong và Nhã"
       ],
       "a": 0,
       "why": "Một khúc đơn / liên khúc."
      },
      {
       "t": "mcq",
       "q": "Thiên tịnh sa · Thu tứ của…",
       "o": [
        "Trương Dưỡng Hạo",
        "Mã Trí Viễn",
        "Nạp Lan Tính Đức",
        "Cung Tự Trân"
       ],
       "a": 1,
       "why": "Tiểu lệnh nổi tiếng."
      },
      {
       "t": "mcq",
       "q": "“Hưng, bách tính khổ; vong, bách tính khổ” là của…",
       "o": [
        "Trương Dưỡng Hạo",
        "Mã Trí Viễn",
        "Đỗ Phủ",
        "Nạp Lan"
       ],
       "a": 0,
       "why": "Sơn pha dương · Đồng Quan hoài cổ."
      },
      {
       "t": "mcq",
       "q": "Viên Hoành Đạo thuộc phái…",
       "o": [
        "Công An (phản phục cổ, tính linh)",
        "Tiền thất tử",
        "Giang Tây",
        "Tây Côn"
       ],
       "a": 0,
       "why": "Độc trừu tính linh."
      },
      {
       "t": "mcq",
       "q": "Thuyết “thần vận” của ai?",
       "o": [
        "Viên Mai",
        "Vương Sĩ Trinh",
        "Thẩm Đức Tiềm",
        "Ông Phương Cương"
       ],
       "a": 1,
       "why": "Thần vận – Vương Sĩ Trinh."
      },
      {
       "t": "mcq",
       "q": "Cung Tự Trân tiêu biểu cho…",
       "o": [
        "Thơ thời Nguyên",
        "Cuối Thanh, báo hiệu thời đại mới",
        "Đầu Minh",
        "Tản khúc"
       ],
       "a": 1,
       "why": "Kỷ Hợi tạp thi."
      }
     ],
     "socra": [
      "Vì sao tản khúc nở rộ ở Nguyên mà không ở Tống?",
      "Thiên tịnh sa có thể đọc như bài hội hoạ — vì sao?",
      "Phục cổ và phản phục cổ khác nhau ở quan niệm về “người làm thơ”."
     ],
     "feynman": "Giải thích trong 6 câu “từ → khúc → thơ Thanh” là một dòng suy tàn hay biến thể?",
     "essay": "Phân tích Thiên tịnh sa · Thu tứ (a. thể, b. hình ảnh, c. tình – cảnh, d. liên hệ thơ Việt) — 300 chữ.",
     "exam": {
      "points": [
       "Tản khúc: tiểu lệnh / sáo số; chữ đệm, khẩu ngữ; Quan Hán Khanh, Mã Trí Viễn, Trương Dưỡng Hạo",
       "Minh: thể đài các, phục cổ (Tiền – Hậu thất tử), phản phục cổ (Công An – tính linh; Cánh Lăng), thơ yêu nước cuối Minh",
       "Thanh: thần vận (Vương Sĩ Trinh); cách điệu (Thẩm Đức Tiềm); tính linh (Viên Mai); cơ lý (Ông Phương Cương); từ phục hưng (Nạp Lan Tính Đức); Cung Tự Trân",
       "Bốn bài: Thiên tịnh sa, Sơn pha dương, Trường tương tư, Kỷ Hợi tạp thi"
      ],
      "qs": [
       "Tại sao nói “tôn Đường – tôn Tống” là trục chính của thơ Minh – Thanh?"
      ]
     },
     "readings": [
      "Giáo trình 1.6"
     ]
    },
    {
     "kind": "thi",
     "id": "hien-dai-tq",
     "short": "Thơ hiện đại TQ",
     "title": "1.7. Thơ hiện đại Trung Quốc",
     "sub": "Tân thi · Hồ Thích · Quách Mạt Nhược · Tân Nguyệt · tượng trưng · Hiện đại · Mông lung",
     "who": "Thơ mới Trung Quốc (1917 – nay)",
     "goals": [
      "Định nghĩa “tân thi” (thơ mới, bạch thoại) và ba vấn đề xuyên suốt",
      "Nêu bốn chặng: Ngũ Tứ, tượng trưng – Hiện đại – kháng chiến, 1949–1976, Mông lung",
      "Phân tích Tái biệt Khang Kiều, Tử thuỷ, Vũ hạng, Trả lời",
      "So sánh thơ cổ điển và thơ mới (đứt gãy – kế thừa)"
     ],
     "q": "Khi bỏ chữ Hán văn ngôn mà viết bạch thoại, thơ trữ tình Trung Quốc mất gì và được gì?",
     "context": "<p>“Tân thi” (新詩) là thơ viết bằng <b>bạch thoại</b>, không bị ràng buộc niêm luật cũ, hình thành từ <b>phong trào Ngũ Tứ (1917–1927)</b>. Bài này chạy từ “thơ bạch thoại buổi đầu” đến thơ Mông lung cuối thập niên 1970.</p>",
     "lecture": [
      {
       "h": "Khái niệm, bối cảnh, phân kỳ",
       "html": "<p><b>Bối cảnh</b>: Tân văn hoá, văn học bạch thoại (Trần Độc Tú, Hồ Thích, 1917), ảnh hưởng thơ phương Tây (Whitman, tượng trưng Pháp). <b>Phân kỳ</b>: (1) Ngũ Tứ 1917–1927; (2) 1925–1949: tượng trưng, Hiện đại, kháng chiến; (3) 1949–1976: cái ta cộng đồng và dòng thơ ngầm; (4) từ 1976–78: Mông lung và sau Mông lung. <b>Ba vấn đề xuyên suốt</b>: ngôn ngữ (bạch thoại), hình thức (tự do – cách luật), quan hệ cá nhân – xã hội.</p>"
      },
      {
       "h": "Thơ Ngũ Tứ",
       "html": "<ul><li><b>Hồ Thích</b> (<i>Thường thí tập</i>, 1920): thơ bạch thoại đầu tiên, “thi thể đại giải phóng”, còn nặng “chân cổ”.</li><li><b>Quách Mạt Nhược</b> (<i>Nữ thần</i>, 1921): cái tôi lãng mạn, phá hoại – sáng tạo, ảnh hưởng Whitman.</li><li><b>Băng Tâm</b>: “tiểu thi” ngắn, mẫu tính, tự nhiên.</li><li><b>Phái Tân Nguyệt</b> (Từ Chí Ma, Văn Nhất Đa): phong trào cách luật hoá — Văn Nhất Đa “tam mỹ”: âm nhạc, hội hoạ, kiến trúc; <i>Tái biệt Khang Kiều</i> (Từ Chí Ma, 1928) nhẹ nhàng như “cánh mây”; <i>Tử thuỷ</i> (Văn Nhất Đa) — hình ảnh nước tù để nói nỗi tuyệt vọng yêu nước, hình thức vuông vức.</li></ul>"
      },
      {
       "h": "Tượng trưng, Hiện đại, kháng chiến",
       "html": "<ul><li><b>Tượng trưng buổi đầu</b> (Lý Kim Phát): tiếp thu Baudelaire, Verlaine; ám chỉ, mơ hồ.</li><li><b>Phái Hiện đại</b>: <b>Đới Vọng Thư</b> (<i>Vũ hạng</i> — Ngõ mưa, nỗi cô đơn, cô gái hoa tử đinh hương) và <b>Biện Chi Lâm</b> (<i>Đoạn chương</i>) — chất triết lý; kết hợp tượng trưng phương Tây với hàm súc cổ điển.</li><li><b>Thơ kháng chiến</b>: Ngải Thanh (<i>Tuyết hạ đích Trung Quốc</i>); hai nhóm thơ thời chiến: thơ vùng giải phóng (cộng đồng) và thơ vùng Quốc dân đảng / Côn Minh.</li></ul>"
      },
      {
       "h": "Sau 1949 và thơ Mông lung",
       "html": "<p><b>1949–1976</b>: cái ta cộng đồng, thơ ca ngợi, thơ ngầm (Thực Chỉ, Mục Đán…). <b>Thơ Mông lung</b> (朦朧詩): sinh ra cuối thập niên 1970 (tạp chí <i>Kim thiên</i>, 1978); tên “mông lung” từ lời phê bình năm 1980 (“khó hiểu”). <b>Đặc trưng</b>: cái tôi cá nhân, ý tượng, hoài nghi, ẩn dụ, “không còn tin”. <b>Tác gia</b>: <b>Bắc Đảo</b> (<i>Trả lời</i>, viết 1976, in 1979 — “Ti bỉ giả, ti bỉ giả đích thông hành chứng…”, “Ngã — bất — tương — tín!”), Thư Đình (<i>Gửi cây mộc miên</i>), Cố Thành, Dương Luyện, Mãng Khắc. Sau Mông lung: “thế hệ thứ ba”, thơ khẩu ngữ, thơ trí thức.</p>"
      },
      {
       "h": "So sánh và liên hệ",
       "html": "<p><b>Cổ điển – thơ mới</b>: đứt gãy (niêm luật, ngôn ngữ chữ Hán, điển cố, cái “thiên nhân hợp nhất”) và kế thừa (hàm súc, ý tượng, tình – cảnh; phái Hiện đại nối thơ Vãn Đường – Lý Thương Ẩn). <b>So sánh trào lưu</b>: Ngũ Tứ giải phóng thể; Tân Nguyệt lập hình thức; tượng trưng – Hiện đại thêm âm hưởng; Mông lung trả lại cái tôi. <b>Liên hệ Việt Nam</b>: song song với Thơ mới 1932–1945; cùng bước chuyển từ thơ chữ Hán – Đường luật sang thơ tự do.</p>"
      }
     ],
     "texts": [
      {
       "title": "Trả lời (Bắc Đảo) — câu mở và câu then chốt",
       "src": "Bắc Đảo, 回答 (viết 1976, in 1979) — chỉ dẫn vài chữ do bản quyền",
       "lang": "zh-CN",
       "orig": "卑鄙是卑鄙者的通行證，\n高尚是高尚者的墓誌銘。",
       "reading": "",
       "vi": "Hèn hạ là giấy thông hành của kẻ hèn hạ,\ncao thượng là bia mộ của người cao thượng.",
       "notes": [
        [
         "通行證",
         "giấy thông hành"
        ],
        [
         "墓誌銘",
         "văn bia mộ"
        ]
       ],
       "guide": [
        "Cấu trúc đối ngược “giấy thông hành – bia mộ” nói điều gì về xã hội?",
        "Vì sao bài này được xem là “bản tuyên ngôn” của thơ Mông lung?"
       ],
       "comment": "<p>Cấu trúc đảo lộn giá trị (cái hèn được thông hành, cái cao thượng chỉ còn trên bia mộ) là phản đề sắc bén. Giọng hoài nghi (“Tôi — không — tin”) là dấu hiệu của cái tôi tách khỏi “cái ta cộng đồng”. Chỉ trích dẫn ngắn do còn trong thời hạn bảo hộ.</p>"
      }
     ],
     "concepts": [
      {
       "id": "hd-tanthi",
       "term": "Tân thi (thơ mới)",
       "def": "Thơ viết bằng bạch thoại, không ràng buộc niêm luật; khởi từ Ngũ Tứ (1917–1927).",
       "ex": "Thường thí tập (Hồ Thích); Nữ thần (Quách Mạt Nhược).",
       "counter": "Từ Tống.",
       "rel": []
      },
      {
       "id": "hd-tannguyet",
       "term": "Phái Tân Nguyệt và cách luật hoá",
       "def": "Từ Chí Ma, Văn Nhất Đa; “tam mỹ” (âm nhạc, hội hoạ, kiến trúc) để đưa hình thức mới có quy tắc.",
       "ex": "Tái biệt Khang Kiều; Tử thuỷ.",
       "counter": "Thơ tự do.",
       "rel": [
        "hd-tanthi"
       ]
      },
      {
       "id": "hd-monglung",
       "term": "Thơ Mông lung",
       "def": "Dòng thơ cuối 1970: cái tôi cá nhân, ẩn dụ, hoài nghi; Bắc Đảo, Thư Đình, Cố Thành, Dương Luyện, Mãng Khắc.",
       "ex": "Trả lời (Bắc Đảo).",
       "counter": "Thơ ca ngợi cộng đồng 1949–76.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Thơ bạch thoại đầu tiên (Thường thí tập, 1920) của…",
       "o": [
        "Hồ Thích",
        "Quách Mạt Nhược",
        "Từ Chí Ma",
        "Đới Vọng Thư"
       ],
       "a": 0,
       "why": "Thơ mới buổi đầu."
      },
      {
       "t": "mcq",
       "q": "Nữ thần (1921) của…",
       "o": [
        "Quách Mạt Nhược",
        "Băng Tâm",
        "Văn Nhất Đa",
        "Ngải Thanh"
       ],
       "a": 0,
       "why": "Cái tôi lãng mạn."
      },
      {
       "t": "mcq",
       "q": "Tái biệt Khang Kiều của…",
       "o": [
        "Từ Chí Ma",
        "Văn Nhất Đa",
        "Đới Vọng Thư",
        "Bắc Đảo"
       ],
       "a": 0,
       "why": "Phái Tân Nguyệt, 1928."
      },
      {
       "t": "mcq",
       "q": "Vũ hạng (Ngõ mưa) thuộc phái…",
       "o": [
        "Hiện đại (Đới Vọng Thư)",
        "Tân Nguyệt",
        "Mông lung",
        "Kháng chiến"
       ],
       "a": 0,
       "why": "Chất tượng trưng, cô đơn."
      },
      {
       "t": "mcq",
       "q": "“Tam mỹ” của Văn Nhất Đa gồm…",
       "o": [
        "Âm nhạc, hội hoạ, kiến trúc",
        "Tình, cảnh, lý",
        "Phú, tỉ, hứng",
        "Thiện, mỹ, chân"
       ],
       "a": 0,
       "why": "Cách luật hoá thơ mới."
      },
      {
       "t": "mcq",
       "q": "Trả lời (Bắc Đảo) được viết và công bố…",
       "o": [
        "Viết 1976, in 1979",
        "Viết 1949",
        "Viết 1928",
        "Viết 1917"
       ],
       "a": 0,
       "why": "Mông lung."
      }
     ],
     "socra": [
      "“Đứt gãy” và “kế thừa” trong thơ mới Trung Quốc cụ thể là gì?",
      "Vì sao thơ Mông lung gây tranh luận “khó hiểu”?",
      "Tái biệt Khang Kiều có điểm gì giống thơ Đường?"
     ],
     "feynman": "Kể trong 8 câu bốn chặng của thơ mới Trung Quốc, mỗi chặng một tên.",
     "essay": "So sánh Tái biệt Khang Kiều (Từ Chí Ma) và Vũ hạng (Đới Vọng Thư) về hình thức và tâm trạng, liên hệ Thơ mới Việt Nam (300 chữ).",
     "exam": {
      "points": [
       "Tân thi: bạch thoại, từ Ngũ Tứ (1917–1927)",
       "Hồ Thích (Thường thí tập 1920); Quách Mạt Nhược (Nữ thần 1921); Băng Tâm; Tân Nguyệt (Từ Chí Ma, Văn Nhất Đa)",
       "Tượng trưng (Lý Kim Phát), Hiện đại (Đới Vọng Thư, Biện Chi Lâm), kháng chiến (Ngải Thanh)",
       "1949–1976 cái ta cộng đồng; Mông lung (Bắc Đảo, Thư Đình, Cố Thành, Dương Luyện, Mãng Khắc)",
       "Bốn bài: Tái biệt Khang Kiều, Tử thuỷ, Vũ hạng, Trả lời",
       "So sánh cổ điển – mới; liên hệ Thơ mới Việt Nam"
      ],
      "qs": [
       "Mông lung là “đứt gãy” hay “hồi sinh” truyền thống?"
      ]
     },
     "readings": [
      "Giáo trình 1.7"
     ]
    }
   ]
  },
  {
   "title": "Chương 2 · Thơ trữ tình Nhật Bản",
   "lessons": [
    {
     "kind": "thi",
     "id": "nb-manyoshu",
     "short": "Man’yōshū",
     "title": "2.1. Khái quát thơ ca Nhật Bản và Man’yōshū",
     "sub": "Waka – tanka – chōka · Man’yōgana · bốn thời kỳ · Hitomaro, Okura, Tabito, Akahito, Yakamochi",
     "who": "Man’yōshū (万葉集, Vạn diệp tập) · thế kỷ VII–VIII",
     "goals": [
      "Nêu quá trình từ ca dao cổ (Kiki kayō) đến tập thơ cá nhân",
      "Trình bày quy mô, tên gọi, phân loại nội dung (ba loại) của Man’yōshū",
      "Giải thích chữ man’yōgana và ý nghĩa với hiragana, katakana",
      "Nêu thể thơ (tanka 5-7-5-7-7, chōka, sedōka) và các biện pháp tu từ (makurakotoba, jokotoba)",
      "Nêu bốn thời kỳ và các tác gia tiêu biểu; phân tích một bài"
     ],
     "q": "Một tập thơ 20 quyển gồm thơ vua, quan, lính biên phòng, nông dân — vì sao nó được coi là “linh hồn” của thơ Nhật?",
     "context": "<p><i>Man’yōshū</i> (“Vạn diệp tập” — “một vạn chiếc lá” hoặc “muôn đời”) là tuyển tập thơ <b>cổ nhất</b> của Nhật Bản, hoàn thành khoảng giữa thế kỷ VIII. Nhớ: niên hiệu <b>Reiwa</b> (từ 2019) lấy chữ từ lời tựa một bài thơ trong tập — chi tiết hay dùng mở bài.</p>",
     "lecture": [
      {
       "h": "Tiền đề và thành sách",
       "html": "<p><b>Ca dao cổ</b> (<i>Kiki kayō</i>) chép trong <i>Kojiki</i> (712) và <i>Nihon shoki</i> (720). Khi quốc gia hình thành, tầng lớp quý tộc sáng tác cá nhân, nhất là sau khi tiếp thu chữ Hán và thơ Trung Hoa. <b>Man’yōshū</b> gồm <b>20 quyển, ~4.500 bài</b> của nhiều tầng lớp (thiên hoàng, quý tộc, lính phòng thủ Sakimori, nông dân “Azuma uta”), sưu tập dần, người cuối cùng biên tập thường được coi là <b>Ōtomo no Yakamochi</b>.</p>"
      },
      {
       "h": "Phân loại nội dung",
       "html": "<p>Ba loại theo chức năng: <b>zōka</b> (tạp ca: nghi lễ, du ngoạn, tưởng niệm), <b>sōmonka</b> (tương văn ca: tình yêu, trao đổi tình cảm), <b>banka</b> (vãn ca: khóc người chết). Ba lối biểu hiện: bày tỏ tâm tình trực tiếp; thác ngụ vào vật; thác ngụ vào cảnh (ba lối <i>seitai</i>). So với <i>Kinh Thi</i> (Phong – Nhã – Tụng), cách chia này theo <b>chức năng xã hội</b>.</p>"
      },
      {
       "h": "Chữ man’yōgana, thể thơ, tu từ",
       "html": "<p><b>Man’yōgana</b>: dùng chữ Hán làm ký âm (mượn âm hoặc nghĩa) để ghi tiếng Nhật; là tiền thân của <b>hiragana</b> và <b>katakana</b>.</p><ul><li><b>Tanka</b> (đoản ca): 5-7-5-7-7, 31 âm — chiếm áp đảo.</li><li><b>Chōka</b> (trường ca): 5-7 lặp, kết 5-7-7 (~260 bài); thường kèm <b>hanka</b> (phản ca).</li><li><b>Sedōka</b>: 5-7-7-5-7-7 (hiếm).</li><li><b>Makurakotoba</b> (chẩm từ): từ cố định đi trước một từ khác (ví dụ “tarachine no” trước “haha”); <b>jokotoba</b> (tự từ): đoạn mở dài hơn dẫn vào ý chính.</li><li>Tính chất: <b>makoto</b> (chân thật), <b>masuraoburi</b> (dũng khí nam tính), chưa có “aware” tinh tế như Kokin.</li></ul>"
      },
      {
       "h": "Bốn thời kỳ và tác gia",
       "html": "<table class=\"tb\"><tr><th>Kỳ</th><th>Thời gian</th><th>Đặc điểm – tác giả</th></tr><tr><td>I</td><td>đến 672</td><td>Ca dao → thơ cá nhân; Nukata no Ōkimi, thiên hoàng</td></tr><tr><td>II</td><td>672–710</td><td>Đỉnh cao chōka cung đình; <b>Kakinomoto no Hitomaro</b> (thi thánh), Takechi no Kurohito</td></tr><tr><td>III</td><td>710–733</td><td>Đa dạng: <b>Yamabe no Akahito</b> (thiên nhiên), <b>Yamanoue no Okura</b> (thơ xã hội, tình cha con, thơ nghèo), <b>Ōtomo no Tabito</b> (rượu, thơ Lão Trang), Takahashi no Mushimaro</td></tr><tr><td>IV</td><td>733–759</td><td>Tinh tế, u uất, tanka trội; <b>Ōtomo no Yakamochi</b>, Ōtomo no Sakanoue no Iratsume, Kasa no Iratsume</td></tr></table><p><b>Ảnh hưởng</b>: thơ Nhật về sau (Kokin) vừa phủ nhận vừa kế thừa; thời Meiji Shiki “tái phát hiện” (đề cao <i>Man’yōshū</i> chống Kokin).</p>"
      }
     ],
     "texts": [
      {
       "title": "Yamanoue no Okura — bài về con cái",
       "src": "Man’yōshū, quyển 5, bài 803",
       "lang": "ja",
       "orig": "銀も金も玉も何せむに勝れる宝子に及かめやも",
       "reading": "Shirogane mo kogane mo tama mo nani sen ni masareru takara ko ni shikame yamo",
       "vi": "Bạc, vàng, ngọc ngà để làm gì — bảo vật nào hơn được con cái?",
       "notes": [
        [
         "銀 shirogane / 金 kogane",
         "bạc / vàng"
        ],
        [
         "子 ko",
         "con"
        ],
        [
         "及かめやも shikame yamo",
         "sao sánh bằng?"
        ]
       ],
       "guide": [
        "Bài thuộc loại tạp ca, tương văn ca hay vãn ca? Vì sao?",
        "Điều gì ở Okura khác so với thơ cung đình?"
       ],
       "comment": "<p>Đi kèm bài trường ca <i>Tình thương con</i>. Okura là nhà thơ viết về đời thường, gia đình, nghèo khó (cũng có <i>Bần cùng vấn đáp ca</i>) — rất gần “con người xã hội” trong thơ Đường, chịu ảnh hưởng Nho – Phật. Giọng chân thật (makoto).</p>"
      }
     ],
     "concepts": [
      {
       "id": "nb-man",
       "term": "Man’yōshū",
       "def": "Tuyển tập thơ cổ nhất Nhật Bản (20 quyển, khoảng 4.500 bài, giữa thế kỷ VIII); nhiều tầng lớp tác giả; chia zōka, sōmonka, banka.",
       "ex": "Hitomaro, Okura, Tabito, Akahito, Yakamochi.",
       "counter": "Kokinshū (905).",
       "rel": [
        "nb-manyogana"
       ]
      },
      {
       "id": "nb-manyogana",
       "term": "Man’yōgana",
       "def": "Dùng chữ Hán để ghi âm tiếng Nhật; tiền thân hiragana, katakana.",
       "ex": "Ghi “ka” bằng chữ 加.",
       "counter": "Kana hiện đại.",
       "rel": [
        "nb-man"
       ]
      },
      {
       "id": "nb-makura",
       "term": "Makurakotoba và jokotoba",
       "def": "Chẩm từ: từ cố định đứng trước từ khác; tự từ: đoạn mở dài dẫn vào ý chính.",
       "ex": "Tarachine no → haha.",
       "counter": "Kakekotoba (Kokin).",
       "rel": []
      },
      {
       "id": "nb-tanka",
       "term": "Tanka, chōka, sedōka",
       "def": "Tanka 5-7-5-7-7 (31 âm); chōka 5-7 lặp kết 5-7-7; sedōka 5-7-7-5-7-7.",
       "ex": "Phần lớn Man’yōshū là tanka.",
       "counter": "Haiku 17 âm.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Man’yōshū gồm bao nhiêu quyển?",
       "o": [
        "10",
        "20",
        "21",
        "30"
       ],
       "a": 1,
       "why": "20 quyển (~4.500 bài)."
      },
      {
       "t": "mcq",
       "q": "Ba loại nội dung chính của Man’yōshū là…",
       "o": [
        "Phong – Nhã – Tụng",
        "Zōka – sōmonka – banka",
        "Hứng – tỉ – phú",
        "Waka – renga – haiku"
       ],
       "a": 1,
       "why": "Tạp ca – tương văn ca – vãn ca."
      },
      {
       "t": "mcq",
       "q": "Man’yōgana là…",
       "o": [
        "Chữ Hán dùng ghi âm tiếng Nhật",
        "Chữ Hangul",
        "Katakana hiện đại",
        "Chữ Thái"
       ],
       "a": 0,
       "why": "Tiền thân hiragana, katakana."
      },
      {
       "t": "mcq",
       "q": "Nhà thơ “thi thánh” kỳ II Man’yōshū là…",
       "o": [
        "Kakinomoto no Hitomaro",
        "Yamabe no Akahito",
        "Ōtomo no Yakamochi",
        "Ki no Tsurayuki"
       ],
       "a": 0,
       "why": "Đỉnh cao chōka cung đình."
      },
      {
       "t": "mcq",
       "q": "Makurakotoba là…",
       "o": [
        "Chẩm từ: từ cố định đứng trước từ khác",
        "Chữ ngắt haiku",
        "Từ chỉ mùa",
        "Thể thơ 5-7-5"
       ],
       "a": 0,
       "why": "Khác kigo, kireji."
      },
      {
       "t": "mcq",
       "q": "Ai thường được coi là người biên tập cuối Man’yōshū?",
       "o": [
        "Ōtomo no Yakamochi",
        "Fujiwara no Teika",
        "Matsuo Bashō",
        "Masaoka Shiki"
       ],
       "a": 0,
       "why": "Thi nhân kỳ IV."
      }
     ],
     "socra": [
      "Vì sao chữ Hán lại giúp tiếng Nhật “có chữ viết” mà không làm mất tiếng Nhật?",
      "Okura khác Hitomaro ở chỗ nào?",
      "Tanka thắng chōka trong lịch sử — do thi pháp hay do xã hội?"
     ],
     "feynman": "Giới thiệu Man’yōshū trong 6 câu: quy mô, phân loại, chữ viết, bốn thời kỳ.",
     "essay": "Phân tích đặc điểm Man’yōshū (tính chất, thể thơ, tu từ) và so sánh với Kinh Thi (300–400 chữ).",
     "exam": {
      "points": [
       "Ca dao Kiki kayō → thơ cá nhân; Man’yōshū (20 quyển, ~4.500 bài; giữa thế kỷ VIII)",
       "Ba loại: zōka, sōmonka, banka; man’yōgana → kana",
       "Thể: tanka (5-7-5-7-7), chōka, sedōka; makurakotoba, jokotoba",
       "Bốn thời kỳ: Nukata → Hitomaro → Okura, Tabito, Akahito → Yakamochi",
       "Ảnh hưởng: Kokinshū, Shiki Meiji; Reiwa"
      ],
      "qs": [
       "Phân biệt makurakotoba và jokotoba."
      ]
     },
     "readings": [
      "Giáo trình 2.1"
     ]
    },
    {
     "kind": "thi",
     "id": "nb-heian",
     "short": "Heian – Kokin – Shin Kokin",
     "title": "2.2. Waka thời Heian và Kamakura: Kokinshū và Shin Kokinshū",
     "sub": "Tsurayuki · lời tựa kana · Lục ca tiên · kakekotoba · Teika · yūgen · honkadori · Saigyō",
     "who": "Kokinshū (905) · Shin Kokinshū (1205)",
     "goals": [
      "Nêu hoàn cảnh biên soạn Kokinshū và nội dung lời tựa kana của Ki no Tsurayuki",
      "Mô tả cấu trúc theo bộ và ba thời kỳ của tập; phong cách Kokin (kakekotoba, engo, trí tuệ – tinh tế)",
      "Giải thích mỹ học Shin Kokin: yūgen, ushin, yōen; kỹ thuật honkadori",
      "Nêu Saigyō, Hyakunin isshu; phân tích Komachi và Saigyō/Teika"
     ],
     "q": "Khi quyền lực chính trị rời khỏi tay triều đình, thơ waka lại trở thành “quyền lực mềm” — vì sao?",
     "context": "<p><b>Kokinshū</b> (905, Cổ kim hòa ca tập) là tuyển tập waka đầu tiên do <b>chiếu chỉ thiên hoàng</b>; <b>Shin Kokinshū</b> (1205) là tập thứ tám, đỉnh cao mỹ học <b>yūgen</b>. Giữa hai tập là bốn thế kỷ waka làm “biểu tượng triều đình”.</p>",
     "lecture": [
      {
       "h": "Kokinshū và lời tựa kana",
       "html": "<p>Do thiên hoàng Daigo ra lệnh; người biên soạn chính <b>Ki no Tsurayuki</b> cùng Ki no Tomonori, Ōshikōchi no Mitsune, Mibu no Tadamine. <b>20 quyển, ~1.100 bài</b>, xếp theo <b>bộ</b> (<i>budate</i>): bốn mùa (đứng đầu và chiếm phần lớn), chúc mừng, biệt ly, du hành, vật danh, tình yêu (xếp theo diễn tiến một mối tình), ai thương, tạp…</p><p><b>Lời tựa kana</b> (không viết chữ Hán!): “Yamato uta wa, hito no kokoro o tane to shite, yorozu no kotonoha to zo narereru” — thơ Nhật lấy lòng người làm hạt giống, thành muôn lá lời. Nội dung chính: bản chất thơ (lòng người gặp sự việc mà cất lời), công năng (“không cần ra sức mà lay chuyển trời đất, làm quỷ thần cảm động”), lịch sử (từ bài của thần Susanoo), sáu phép làm thơ (phỏng “lục nghĩa” Trung Quốc), phê phán thơ đương thời, bình Lục ca tiên. Phỏng theo <i>Đại tự</i> của Kinh Thi.</p>"
      },
      {
       "h": "Ba thời kỳ và phong cách Kokin",
       "html": "<p>Ba thời kỳ: <b>vô danh</b> (thế kỷ VIII–đầu IX, gần Man’yō), <b>Lục ca tiên</b> (Ariwara no Narihira, Ono no Komachi, Henjō, Kisen, Ōtomo no Kuronushi, Bunya no Yasuhide), <b>thời biên soạn</b> (Tsurayuki…). <b>Thay đổi nhịp</b>: từ 5-7 (Man’yō) sang 7-5 (Kokin) — điệu mềm hơn.</p><p><b>Phong cách Kokin</b>: tinh tế, trí tuệ, <b>kakekotoba</b> (đồng âm đa nghĩa), <b>engo</b> (từ liên đới), tỉ dụ, chủ quan hoá cảnh vật, thơ vào khuôn mẫu (<i>tasuraoburi</i> — nữ tính, mềm). Ví dụ: Komachi “Hana no iro wa utsurinikeri na itazura ni waga mi yo ni furu nagame seshi ma ni” — <i>furu</i> = mưa/trải qua, <i>nagame</i> = mưa dầm/ngắm nhìn.</p>"
      },
      {
       "h": "Heian: tác gia, mono no aware",
       "html": "<p><b>Mono no aware</b> (cảm thức vạn vật): rung động trước vẻ đẹp phù du — hình thành văn học Heian (<i>Truyện Genji</i>, <i>Tosa nikki</i>). Tác gia: Narihira (<i>Ise monogatari</i>), Komachi, Izumi Shikibu, Akazome Emon, Sei Shōnagon (văn xuôi), Fujiwara no Kintō. Bài tựa Tsurayuki và <i>Tosa nikki</i> đặt nền cho văn học kana.</p>"
      },
      {
       "h": "Shin Kokinshū, Teika, yūgen",
       "html": "<p>Biên soạn 1205 theo lệnh thượng hoàng <b>Go-Toba</b>; <b>Fujiwara no Teika</b> (1162–1241; tên khác Sadaie) là người chủ biên; <b>~1.980 bài</b>, 20 quyển; bối cảnh: quyền lực chuyển sang võ sĩ Kamakura, triều đình giữ lấy quyền văn hoá. Mỹ học: <b>yūgen</b> (u huyền: cái đẹp sâu kín, mờ tối), <b>ushin</b> (hữu tâm: vẻ đẹp lắng đọng đáy lòng), <b>yōen</b> (yêu diễm). Shunzei (1114–1204) nêu yūgen; Teika nêu ushin. Kỹ thuật: <b>honkadori</b> (bản ca thủ: mượn ý một bài thơ cũ), <b>taigen-dome</b> (kết bằng danh từ), kết nhịp 5-7-5 bằng danh từ gợi dư vị, “<b>sanseki no uta</b>” (ba bài thơ chiều thu).</p><p><b>Saigyō</b> (1118–1190): xuất thân vũ sĩ, xuất gia, <i>Sankashū</i> 1.550 bài, thơ du hành, tính tôn giáo; ước chết dưới hoa anh đào mùa xuân. <b>Hyakunin isshu</b> (Bách nhân nhất thủ): 100 tác giả, mỗi người một bài, từ thiên hoàng Tenji đến Juntoku; 43 bài tình, 16 bài thu; nguồn của trò chơi karuta.</p>"
      }
     ],
     "texts": [
      {
       "title": "Ono no Komachi (Kokinshū 113)",
       "src": "Kokinshū, quyển 2 (Xuân hạ)",
       "lang": "ja",
       "orig": "花の色は うつりにけりな いたづらに 我が身世にふる ながめせしまに",
       "reading": "Hana no iro wa / utsurinikeri na / itazura ni / waga mi yo ni furu / nagame seshi ma ni",
       "vi": "Sắc hoa phai nhạt rồi — uổng phí, thân ta trải qua cõi đời, trong những ngày mưa dầm / ngày mải ngắm nhìn.",
       "notes": [
        [
         "ふる furu",
         "kakekotoba: “mưa rơi” + “trải qua, sống”"
        ],
        [
         "ながめ nagame",
         "kakekotoba: “mưa dầm” + “ngắm nhìn, trầm tư”"
        ]
       ],
       "guide": [
        "“Sắc hoa” và “thân ta” có quan hệ ẩn dụ gì?",
        "Kakekotoba giúp bài thơ hai tầng nghĩa ra sao?"
       ],
       "comment": "<p>Hai chữ furu và nagame mang hai nghĩa, tạo bài thơ đồng thời nói mưa xuân làm hoa tàn và tuổi trẻ nhan sắc qua đi. Đây là mẫu của phong cách Kokin: tinh tế, trí tuệ, nữ tính.</p>"
      },
      {
       "title": "Saigyō (Shin Kokinshū 362) — “ba bài thơ chiều thu”",
       "src": "Shin Kokinshū, quyển 4 (Thu thượng)",
       "lang": "ja",
       "orig": "心なき 身にもあはれは 知られけり 鴫立つ沢の 秋の夕暮",
       "reading": "Kokoro naki / mi ni mo aware wa / shirarekeri / shigi tatsu sawa no / aki no yūgure",
       "vi": "Người đã lìa tình rồi mà vẫn biết cảm thức “aware”: chiều thu, đầm lầy, con dẽ cất cánh.",
       "notes": [
        [
         "心なき身",
         "kẻ xuất gia, đã bỏ tình thế gian"
        ],
        [
         "あはれ aware",
         "cảm thức rung động trước cái đẹp phù du"
        ],
        [
         "鴫 shigi",
         "con dẽ (chim đầm lầy)"
        ],
        [
         "体言止め taigen-dome",
         "kết bằng danh từ “aki no yūgure”"
        ]
       ],
       "guide": [
        "Hình ảnh cuối “aki no yūgure” làm gì cho dư vị?",
        "Vì sao nhà sư “không còn tình” vẫn biết aware?"
       ],
       "comment": "<p>Cùng Teika (“Miwataseba hana mo momiji mo nakarikeri ura no tomaya no aki no yūgure”) và Jakuren tạo “tam tịch chi ca”. Kết bằng danh từ (taigen-dome) để ngưng cảm xúc — một đặc trưng yūgen.</p>"
      }
     ],
     "concepts": [
      {
       "id": "nb-kokin",
       "term": "Kokinshū",
       "def": "Tuyển tập waka đầu tiên theo chiếu chỉ thiên hoàng (905), Ki no Tsurayuki chủ biên, ~1.100 bài/20 quyển; có lời tựa kana; phong cách tinh tế, kakekotoba.",
       "ex": "Komachi, Narihira.",
       "counter": "Man’yōshū.",
       "rel": [
        "nb-kake"
       ]
      },
      {
       "id": "nb-kake",
       "term": "Kakekotoba và engo",
       "def": "Kakekotoba: từ đồng âm mang hai nghĩa; engo: từ liên đới tạo mạng nghĩa.",
       "ex": "furu, nagame trong bài Komachi.",
       "counter": "Makurakotoba.",
       "rel": [
        "nb-kokin"
       ]
      },
      {
       "id": "nb-yugen",
       "term": "Yūgen, ushin, yōen",
       "def": "Ba lý tưởng của Shin Kokin: u huyền (sâu kín, mờ tối), hữu tâm (đọng đáy lòng), yêu diễm.",
       "ex": "Teika – ura no tomaya.",
       "counter": "Mono no aware.",
       "rel": [
        "nb-honka"
       ]
      },
      {
       "id": "nb-honka",
       "term": "Honkadori",
       "def": "Bản ca thủ: mượn ý/lời một bài thơ cũ để làm sâu thêm bài mới, tương đương dùng điển.",
       "ex": "Teika mượn ý Genji.",
       "counter": "Sáng tác hoàn toàn mới.",
       "rel": [
        "nb-yugen"
       ]
      },
      {
       "id": "nb-aware",
       "term": "Mono no aware",
       "def": "Cảm thức vạn vật: rung động trước vẻ đẹp phù du; chủ đạo văn học Heian.",
       "ex": "Truyện Genji; Tsurayuki.",
       "counter": "Yūgen.",
       "rel": [
        "nb-yugen"
       ]
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Ai là người biên soạn chính Kokinshū?",
       "o": [
        "Ki no Tsurayuki",
        "Fujiwara no Teika",
        "Saigyō",
        "Bashō"
       ],
       "a": 0,
       "why": "Thiên hoàng Daigo ra lệnh, 905."
      },
      {
       "t": "mcq",
       "q": "Lời tựa Kokinshū viết bằng…",
       "o": [
        "Chữ Hán",
        "Chữ kana (tiếng Nhật)",
        "Chữ Phạn",
        "Chữ Hàn"
       ],
       "a": 1,
       "why": "Một mốc của văn học kana."
      },
      {
       "t": "mcq",
       "q": "Ai chủ biên Shin Kokinshū (1205)?",
       "o": [
        "Fujiwara no Teika",
        "Ki no Tsurayuki",
        "Ōtomo no Yakamochi",
        "Masaoka Shiki"
       ],
       "a": 0,
       "why": "Theo lệnh Go-Toba."
      },
      {
       "t": "mcq",
       "q": "Honkadori là…",
       "o": [
        "Mượn ý một bài thơ cũ",
        "Chữ ngắt",
        "Từ chỉ mùa",
        "Điệp âm"
       ],
       "a": 0,
       "why": "Tương đương dùng điển."
      },
      {
       "t": "mcq",
       "q": "Hyakunin isshu có…",
       "o": [
        "50 tác giả",
        "100 tác giả, mỗi người một bài",
        "1.000 bài",
        "20 quyển"
       ],
       "a": 1,
       "why": "Trong đó 43 bài tình."
      },
      {
       "t": "mcq",
       "q": "Saigyō là…",
       "o": [
        "Vũ sĩ xuất gia, thơ du hành, Sankashū",
        "Nữ thi sĩ cung đình",
        "Nhà thơ haiku",
        "Nhà lý luận renga"
       ],
       "a": 0,
       "why": "Satō Norikiyo, 1118–1190."
      }
     ],
     "socra": [
      "Vì sao lời tựa Kokinshū viết bằng kana lại là bước ngoặt?",
      "Kakekotoba làm nghĩa bài thơ “hai lớp” thế nào?",
      "Yūgen khác mono no aware ra sao?"
     ],
     "feynman": "So sánh Kokinshū và Shin Kokinshū ở 4 tiêu chí.",
     "essay": "Phân tích bài của Saigyō (hoặc Komachi) theo nhịp, hình ảnh, mỹ học và liên hệ với thơ Đường (300 chữ).",
     "exam": {
      "points": [
       "Kokinshū 905: Tsurayuki; 20 quyển ~1.100 bài; lời tựa kana; ba thời kỳ; kakekotoba, engo",
       "Heian: mono no aware; Lục ca tiên (Narihira, Komachi…)",
       "Shin Kokinshū 1205: Teika, Go-Toba; yūgen, ushin, yōen; honkadori; taigen-dome",
       "Saigyō (1118–1190): Sankashū; Hyakunin isshu: 100 tác giả"
      ],
      "qs": [
       "Vì sao Shin Kokin lại “mờ” hơn Kokin?"
      ]
     },
     "readings": [
      "Giáo trình 2.2"
     ]
    },
    {
     "kind": "thi",
     "id": "nb-basho",
     "short": "Renga – Haiku – Bashō",
     "title": "2.3. Renga, haikai và Matsuo Bashō",
     "sub": "Renga · haikai · hokku → haiku · kigo · kireji · Bashō · bất dịch lưu hành · Tiêu môn thập triết",
     "who": "Matsuo Bashō (1644–1694)",
     "goals": [
      "Nêu quy tắc cơ bản của renga và sự ra đời của haikai",
      "Giải thích ba yếu tố haiku: 17 âm, kigo, kireji; so sánh haiku với waka",
      "Kể cuộc đời, các giai đoạn, thể kỷ hành và Oku no hosomichi của Bashō",
      "Giải thích mỹ học Shōfū: sabi, wabi, shiori, hosomi, karumi, bất dịch lưu hành",
      "Phân tích furu ike ya, shizukasa ya…"
     ],
     "q": "Mười bảy âm có thể chứa cả một ao cổ, một con ếch và cả chân lý của Thiền không?",
     "context": "<p><b>Renga</b> (liên ca) là thơ nối: người này làm 5-7-5, người kia 7-7 …; <b>haikai</b> là phiên bản hài hước, phóng khoáng; <b>hokku</b> (khổ mở đầu) tách thành haiku. <b>Bashō</b> nâng haikai thành nghệ thuật cao.</p>",
     "lecture": [
      {
       "h": "Renga và haikai",
       "html": "<p><b>Renga</b>: ra đời từ waka, thành thể độc lập thời Muromachi (Nijō Yoshimoto, Sōgi — Minase sangin). Chuỗi <b>100 câu</b> (hyakuin); câu mở <b>hokku</b> phải có <b>kigo</b> và <b>kireji</b>; mỗi câu chỉ nối với câu trước (không với câu trước nữa) → thay đổi liên tục. <b>Haikai renga</b>: pha hài, khẩu ngữ, từ Hán – Nhật (Yamazaki Sōkan, Arakida Moritake); trường phái trước Bashō: <b>Teimon</b> (Matsunaga Teitoku – quy tắc), <b>Danrin</b> (Nishiyama Sōin – tự do, Ihara Saikaku).</p>"
      },
      {
       "h": "Thi pháp haiku",
       "html": "<p><b>Hokku → haiku</b>: Shiki (thế kỷ XIX) đặt tên “haiku”. <b>Ba yếu tố</b>: (a) <b>17 âm tiết (5-7-5)</b>; (b) <b>quý ngữ (kigo)</b>: từ chỉ mùa, gọi cả hệ liên tưởng; (c) <b>thiết tự (kireji)</b>: “chữ cắt” — ba chữ tiêu biểu <b>ya, kana, keri</b> — chia bài làm hai phần, khoảng trống giữa hai phần là dư vị.</p><p><b>Haiku khác waka</b>: waka kể cảm xúc trọn vẹn, haiku “chỉ ra” khoảnh khắc và để người đọc điền; waka dùng ngôn ngữ cổ nhã, haiku dùng cả khẩu ngữ, từ Hán; Ba nguồn tư tưởng: Thiền, Lão Trang, thơ Đường Tống.</p>"
      },
      {
       "h": "Bashō: cuộc đời, kỷ hành, Oku no hosomichi",
       "html": "<p>Matsuo Bashō (1644–1694), tên Munefusa, sinh trong gia đình võ sĩ hạng thấp ở Iga; lập am Bashō-an (cây chuối) ở Edo. Giai đoạn: (1) đầu: theo Teimon/Danrin; (2) <b>Tenna</b>: thơ Hán – Nhật, ảnh hưởng Đỗ Phủ, Lý Bạch; (3) từ <i>Fuyu no hi</i> (1684) sáng lập <b>Shōfū</b>; Bảy bộ tuyển tập <i>Bashō shichibu-shū</i> (Sarumino…).</p><p><b>Kỷ hành</b>: <i>Nozarashi kikō</i> (1684), <i>Oi no kobumi</i>, <i>Sarashina kikō</i>, <b>Oku no hosomichi</b> (Đường hẹp xứ Oku, đi 1689, 150 ngày, 2.400 km cùng Sora) — thể văn xuôi xen haiku (haibun); mở đầu: “Tsukihi wa hakutai no kakaku ni shite, yukikau toshi mo mata tabibito nari” (Ngày tháng là khách qua đường của trăm đời…). Đặt Bashō vào truyền thống nhà thơ du hành: Saigyō, Sōgi, Lý Bạch, Đỗ Phủ.</p>"
      },
      {
       "h": "Mỹ học Shōfū và học trò",
       "html": "<ul><li><b>Sabi</b> (tịch): cô đơn, cổ kính, vẻ đẹp phai; <b>wabi</b> (thanh bần); <b>shiori</b> (thấm thía); <b>hosomi</b> (tinh tế, mảnh); <b>karumi</b> (nhẹ nhàng — giai đoạn cuối).</li><li><b>Fueki ryūkō</b> (bất dịch lưu hành): <b>bất dịch</b> là phần không đổi (chân lý, bản chất); <b>lưu hành</b> là phần luôn đổi mới theo thời đại; hai mặt thống nhất.</li><li><b>Thơ không rời đời thường</b>: đưa haikai “bờ” từ trò chơi đến văn chương.</li><li><b>Tiêu môn thập triết</b>: Mukai Kyorai, Nozawa Bonchō, Takarai Kikaku, Hattori Ransetsu, Morikawa Kyoroku, Sugiyama Sanpū, Kagami Shikō, Naitō Jōsō, Tachibana Hokushi, Shida Yaba.</li></ul>"
      }
     ],
     "texts": [
      {
       "title": "Furu ike ya (1686)",
       "src": "Bashō, haiku nổi tiếng nhất",
       "lang": "ja",
       "orig": "古池や蛙飛びこむ水の音",
       "reading": "Furu ike ya / kawazu tobikomu / mizu no oto",
       "vi": "Ao cổ — con ếch nhảy vào — tiếng nước.",
       "notes": [
        [
         "古池や furu ike ya",
         "ya = kireji: cắt, mở khoảng lặng"
        ],
        [
         "蛙 kawazu",
         "ếch (kigo mùa xuân)"
        ],
        [
         "水の音",
         "tiếng nước"
        ]
       ],
       "guide": [
        "Kireji “ya” chia bài thành hai phần nào?",
        "Âm thanh làm nổi cái tĩnh như thế nào?"
       ],
       "comment": "<p>Kigo “kawazu” (xuân). Phần 1 là cái tĩnh (ao cổ), phần 2 là cái động (ếch nhảy) — “lấy động tả tĩnh” như thơ Đường (Vương Duy). Nhiều người đọc Thiền ở đây: một khoảnh khắc đánh thức tri giác.</p>"
      },
      {
       "title": "Shizukasa ya (1689)",
       "src": "Bashō · Oku no hosomichi (Ryūshaku-ji)",
       "lang": "ja",
       "orig": "閑さや岩にしみ入る蝉の声",
       "reading": "Shizukasa ya / iwa ni shimiiru / semi no koe",
       "vi": "Tĩnh lặng — tiếng ve thấm vào đá.",
       "notes": [
        [
         "蝉 semi",
         "ve (kigo mùa hạ)"
        ],
        [
         "しみ入る",
         "thấm vào"
        ]
       ],
       "guide": [
        "Tiếng ve “thấm vào đá” là hình ảnh gì?"
       ],
       "comment": "<p>Âm thanh biến thành chất thấm — nghịch lý làm cái tĩnh sâu hơn. Bashō trong Oku no hosomichi.</p>"
      }
     ],
     "concepts": [
      {
       "id": "nb-renga",
       "term": "Renga và haikai",
       "def": "Renga: thơ nối nhiều người (100 câu), hokku mở đầu; haikai: renga hài hước, khẩu ngữ; hokku về sau thành haiku.",
       "ex": "Sōgi; Bashō.",
       "counter": "Tanka đơn.",
       "rel": [
        "nb-haiku3"
       ]
      },
      {
       "id": "nb-haiku3",
       "term": "Ba yếu tố haiku",
       "def": "17 âm (5-7-5), kigo (quý ngữ), kireji (thiết tự: ya, kana, keri).",
       "ex": "Furu ike ya… (kigo kawazu; kireji ya).",
       "counter": "Waka 31 âm.",
       "rel": [
        "nb-renga"
       ]
      },
      {
       "id": "nb-fueki",
       "term": "Fueki ryūkō (bất dịch lưu hành)",
       "def": "Lý luận Bashō: bất dịch (chân lý bất biến) và lưu hành (đổi mới theo thời) thống nhất.",
       "ex": "Karumi.",
       "counter": "Trường phái Teimon.",
       "rel": []
      },
      {
       "id": "nb-sabi",
       "term": "Sabi, wabi, karumi",
       "def": "Sabi: cô đơn cổ kính; wabi: thanh bần; karumi: nhẹ nhàng, giản dị (Bashō cuối đời).",
       "ex": "Shizukasa ya…",
       "counter": "Yūgen.",
       "rel": [
        "nb-fueki"
       ]
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Hokku là…",
       "o": [
        "Khổ mở đầu của renga, về sau thành haiku",
        "Khổ kết",
        "Thể tanka",
        "Nhật ký"
       ],
       "a": 0,
       "why": "Phải có kigo và kireji."
      },
      {
       "t": "mcq",
       "q": "Ba kireji tiêu biểu là…",
       "o": [
        "ya, kana, keri",
        "no, ni, wo",
        "wa, ga, mo",
        "to, de, he"
       ],
       "a": 0,
       "why": "Chữ cắt."
      },
      {
       "t": "mcq",
       "q": "Kigo trong Furu ike ya là…",
       "o": [
        "furu ike",
        "kawazu (ếch, xuân)",
        "mizu no oto",
        "ya"
       ],
       "a": 1,
       "why": "Ếch gắn mùa xuân."
      },
      {
       "t": "mcq",
       "q": "Oku no hosomichi là…",
       "o": [
        "Kỷ hành xen haiku (haibun) của Bashō",
        "Tuyển renga",
        "Thơ trường ca",
        "Tập kyōka"
       ],
       "a": 0,
       "why": "Chuyến đi 1689."
      },
      {
       "t": "mcq",
       "q": "Fueki ryūkō nói về…",
       "o": [
        "Bất biến và đổi mới thống nhất",
        "Chữ cắt",
        "Mùa thu",
        "Thơ Đường"
       ],
       "a": 0,
       "why": "Lý luận Bashō."
      },
      {
       "t": "mcq",
       "q": "Người đặt tên “haiku” là…",
       "o": [
        "Masaoka Shiki",
        "Bashō",
        "Buson",
        "Issa"
       ],
       "a": 0,
       "why": "Meiji."
      }
     ],
     "socra": [
      "Kireji làm gì cho một bài chỉ 17 âm?",
      "Vì sao cần kigo — nó nén được những gì?",
      "Bashō lấy gì từ Đỗ Phủ, Lý Bạch cho haikai?"
     ],
     "feynman": "Giải thích haiku cho một người bạn chỉ biết thơ Việt bằng 3 yếu tố và một ví dụ.",
     "essay": "Phân tích Furu ike ya theo a) hình thức (17 âm, kigo, kireji), b) cảnh – tình, c) mỹ học Shōfū, d) liên hệ thơ Đường (300 chữ).",
     "exam": {
      "points": [
       "Renga: nối 100 câu; hokku (kigo + kireji) → haiku; haikai renga: Teimon, Danrin",
       "Haiku: 17 âm, kigo, kireji (ya, kana, keri); khác waka",
       "Bashō (1644–1694): giai đoạn; kỷ hành: Nozarashi, Oi no kobumi, Oku no hosomichi (1689)",
       "Mỹ học Shōfū: sabi, wabi, shiori, hosomi, karumi; bất dịch lưu hành",
       "Tiêu môn thập triết (Kyorai, Bonchō, Kikaku…)"
      ],
      "qs": [
       "So sánh haiku và tuyệt cú Đường."
      ]
     },
     "readings": [
      "Giáo trình 2.3"
     ]
    },
    {
     "kind": "thi",
     "id": "nb-edo-hau",
     "short": "Buson – Issa – senryū",
     "title": "2.4. Thơ hậu kỳ Edo: Buson, Issa, senryū và kyōka",
     "sub": "Haikai sau Bashō · Buson (hội hoạ) · Issa (thương người) · senryū · kyōka",
     "who": "Yosa Buson (1716–1783) · Kobayashi Issa (1763–1828)",
     "goals": [
      "Nêu bối cảnh haikai sau Bashō và văn hoá thị dân Edo",
      "Trình bày Buson: họa sĩ – thi sĩ, chủ nghĩa lãng mạn – “ri-zoku”",
      "Trình bày Issa: đời thường, thương sinh vật, giọng bình dân",
      "Phân biệt senryū và kyōka với haiku và waka"
     ],
     "q": "Cùng một thể 17 âm: Buson “vẽ”, Issa “khóc”, senryū “cười” — điều gì cho phép một thể thơ chứa ba giọng ấy?",
     "context": "<p>Sau Bashō (mất 1694), haikai phổ biến nhưng dễ suy thoái thành trò chơi. Buson và Issa là hai đỉnh sau Bashō; senryū và kyōka là hai thể trào phúng của <b>văn hoá thị dân Edo</b>.</p>",
     "lecture": [
      {
       "h": "Buson (1716–1783)",
       "html": "<p>Vừa là <b>họa sĩ</b> (nanga) vừa là nhà thơ; kêu gọi “<b>Bashō ni kaere</b>” (trở về với Bashō) nhưng tạo giọng riêng: <b>lãng mạn, tạo hình, màu sắc</b>, nhiều đề tài từ lịch sử – văn học Trung Quốc; “<b>ri-zoku</b>” (rời tục mà trở về tục). Thơ như bức tranh có bố cục: “Nanohana ya tsuki wa higashi ni hi wa nishi ni” (Hoa cải — trăng mọc phía đông, mặt trời lặn phía tây): không gian lớn, đối xứng, màu vàng – bạc.</p>"
      },
      {
       "h": "Issa (1763–1828)",
       "html": "<p>Xuất thân nông dân Shinano, cuộc đời nghèo khó, mất người thân nhiều lần; thơ <b>đời thường, khẩu ngữ, thương sinh vật nhỏ</b> (ruồi, ve, chim sẻ, ếch), tự trào: “Ware to kite asobe ya oya no nai suzume” (Đến chơi với tao đi, chim sẻ mồ côi). Có <i>Oraga haru</i> (Xuân của tôi), tập nhật ký – haiku về cái chết con gái; “Tsuyu no yo wa tsuyu no yo nagara sari nagara” (Đời sương mai — đành là thế mà vẫn…).</p>"
      },
      {
       "h": "Senryū và kyōka",
       "html": "<p><b>Senryū</b> (川柳): 5-7-5 nhưng <b>không cần kigo, kireji</b>, trào phúng đời thường, châm biếm con người; tên từ Karai Senryū (1718–1790). <b>Kyōka</b> (狂歌): tanka hài hước, phá cách waka, chơi chữ, chế giễu thơ cổ. Cả hai phản ánh tầng lớp thị dân Edo.</p>"
      }
     ],
     "texts": [
      {
       "title": "Buson — Nanohana ya",
       "src": "Yosa Buson",
       "lang": "ja",
       "orig": "菜の花や月は東に日は西に",
       "reading": "Nanohana ya / tsuki wa higashi ni / hi wa nishi ni",
       "vi": "Hoa cải — trăng ở phương đông, mặt trời ở phương tây.",
       "notes": [
        [
         "菜の花",
         "hoa cải (xuân)"
        ]
       ],
       "guide": [
        "Bố cục không gian của bài như thế nào?"
       ],
       "comment": "<p>Cặp đối đông – tây, trăng – mặt trời làm bức tranh bao la; hoa cải vàng chiếm tiền cảnh. Thi pháp “hội hoạ” — thi trung hữu hoạ như Vương Duy.</p>"
      },
      {
       "title": "Issa — chim sẻ mồ côi",
       "src": "Kobayashi Issa",
       "lang": "ja",
       "orig": "我と来て遊べや親のない雀",
       "reading": "Ware to kite / asobe ya oya no / nai suzume",
       "vi": "Lại đây chơi với tao nào, chim sẻ không cha mẹ.",
       "notes": [
        [
         "親のない雀",
         "sẻ mồ côi (Issa mồ côi mẹ sớm)"
        ]
       ],
       "guide": [
        "Hình ảnh nhà thơ đối thoại với chim sẻ gợi cảm xúc gì?"
       ],
       "comment": "<p>Giọng khẩu ngữ, tự đồng nhất với kẻ nhỏ bé: tính nhân đạo đời thường. Khác “vẽ” của Buson.</p>"
      }
     ],
     "concepts": [
      {
       "id": "nb-buson",
       "term": "Buson — haiku hội hoạ",
       "def": "Hoạ sĩ – thi sĩ; lãng mạn, tạo hình; “trở về với Bashō” nhưng tạo giọng riêng; ri-zoku.",
       "ex": "Nanohana ya…",
       "counter": "Issa.",
       "rel": [
        "nb-issa"
       ]
      },
      {
       "id": "nb-issa",
       "term": "Issa — haiku đời thường",
       "def": "Nông dân nghèo; khẩu ngữ; thương sinh vật nhỏ; tự trào; nỗi đau mất người thân.",
       "ex": "Ware to kite…",
       "counter": "Buson.",
       "rel": [
        "nb-buson"
       ]
      },
      {
       "id": "nb-senryu",
       "term": "Senryū và kyōka",
       "def": "Senryū: 5-7-5 trào phúng, không cần kigo/kireji; kyōka: tanka hài hước, phá cách waka.",
       "ex": "Karai Senryū.",
       "counter": "Haiku.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Buson nổi bật nhờ…",
       "o": [
        "Vừa là họa sĩ vừa là nhà thơ",
        "Thơ khẩu ngữ",
        "Thơ trào phúng",
        "Kyōka"
       ],
       "a": 0,
       "why": "Thi pháp tạo hình."
      },
      {
       "t": "mcq",
       "q": "Issa xuất thân…",
       "o": [
        "Quý tộc",
        "Nông dân",
        "Hoàng tộc",
        "Học giả Nho"
       ],
       "a": 1,
       "why": "Shinano."
      },
      {
       "t": "mcq",
       "q": "Senryū khác haiku ở…",
       "o": [
        "Không cần kigo, kireji; trào phúng",
        "Có 31 âm",
        "Có 100 câu",
        "Chỉ viết chữ Hán"
       ],
       "a": 0,
       "why": "Đời thường, châm biếm."
      },
      {
       "t": "mcq",
       "q": "Kyōka là…",
       "o": [
        "Tanka hài hước",
        "Haiku mùa thu",
        "Renga",
        "Chōka"
       ],
       "a": 0,
       "why": "Phá cách waka."
      },
      {
       "t": "mcq",
       "q": "Ai đề xướng “Bashō ni kaere”?",
       "o": [
        "Buson",
        "Issa",
        "Shiki",
        "Takuboku"
       ],
       "a": 0,
       "why": "Trở về với Bashō."
      }
     ],
     "socra": [
      "Buson và Vương Duy giống nhau ở đâu?",
      "Giọng Issa khác Bashō thế nào?",
      "Vì sao thị dân Edo cần senryū và kyōka?"
     ],
     "feynman": "Phân biệt Bashō, Buson, Issa bằng một câu mỗi người.",
     "essay": "So sánh haiku của Buson và Issa (đề tài, giọng điệu, thủ pháp) — 300 chữ.",
     "exam": {
      "points": [
       "Haikai hậu kỳ Edo: phổ biến, suy thoái, văn hoá thị dân",
       "Buson (1716–1783): hoạ sĩ, lãng mạn, tạo hình; trở về Bashō",
       "Issa (1763–1828): nông dân, khẩu ngữ, thương sinh vật, nỗi đau",
       "Senryū (trào phúng, không cần kigo/kireji), kyōka (tanka hài hước)"
      ],
      "qs": [
       "Phân biệt senryū và haiku."
      ]
     },
     "readings": [
      "Giáo trình 2.4"
     ]
    },
    {
     "kind": "thi",
     "id": "nb-meiji",
     "short": "Shiki – Akiko – Takuboku",
     "title": "2.5. Cách tân thơ truyền thống thời Meiji: Shiki, Akiko, Takuboku",
     "sub": "Shasei · Midaregami · tanka ba dòng · cải cách haiku & tanka",
     "who": "Masaoka Shiki (1867–1902) · Yosano Akiko (1878–1942) · Ishikawa Takuboku (1886–1912)",
     "goals": [
      "Giải thích câu hỏi sống còn của thơ truyền thống thời Meiji",
      "Trình bày cải cách haiku, tanka của Shiki: shasei, phê phán Kokin, đề cao Man’yō",
      "Trình bày Akiko và phái Myōjō: cái tôi, nhục cảm, Midaregami (1901, 399 bài)",
      "Trình bày Takuboku: tanka đời sống, viết ba dòng, Ichiaku no suna (1910)"
     ],
     "q": "Một bài thơ 17 hay 31 âm còn nói được gì về đời sống hiện đại?",
     "context": "<p>Thời Meiji (1868–1912) đặt mọi thể thơ cũ trước câu hỏi sống còn. Có hai câu trả lời: <b>2.5 cải cách từ bên trong</b> (Shiki, Akiko, Takuboku) và <b>2.6 lập thể thơ mới</b> (shintaishi).</p>",
     "lecture": [
      {
       "h": "Masaoka Shiki",
       "html": "<p>Shiki (1867–1902), ốm lao, nằm liệt; <b>cải cách haiku và tanka</b>. <b>Shasei</b> (tả sinh: phác hoạ từ thực tế); phê phán haikai “nhạt nhẽo” (tsukinami) và thơ Kokin; <b>đề cao Man’yōshū</b> và Buson; <i>Haikai taiyō</i>… Nhà thơ phái Negishi. Bài: “Kaki kueba kane ga naru nari Hōryūji” (Ăn hồng — chuông ngân Hōryūji).</p>"
      },
      {
       "h": "Yosano Akiko và Myōjō",
       "html": "<p>Akiko cùng chồng Yosano Tekkan (Myōjō — “Sao mai”, 1900), ra <b>Midaregami</b> (Tóc rối, 1901; 399 bài): ca ngợi tình yêu, nhục cảm và cái tôi nữ giới — “Yawahada no atsuki chishio ni furemo mizu sabishikarazu ya michi o toku kimi” (Chàng chỉ giảng đạo, không chạm làn da ấm và dòng máu nóng của em — chàng không cô đơn sao?). Phản đối Nhật – Nga: <i>Kimi shinitamau koto nakare</i>.</p>"
      },
      {
       "h": "Ishikawa Takuboku",
       "html": "<p>Takuboku (1886–1912): nghèo, bệnh, mất sớm; <i>Ichiaku no suna</i> (Nắm cát, 1910) — tanka <b>ba dòng</b>, ngôn ngữ khẩu ngữ, đời sống lao động trí thức nghèo: “Hataraedo hataraedo nao waga kurashi raku ni narazari jitto te o miru” (Làm đi làm lại mà cuộc sống vẫn chẳng khá hơn — nhìn chăm chăm vào đôi tay). Đưa tanka ra khỏi “nhã ngữ”.</p>"
      }
     ],
     "texts": [
      {
       "title": "Shiki — Kaki kueba",
       "src": "Masaoka Shiki (1895)",
       "lang": "ja",
       "orig": "柿食へば鐘が鳴るなり法隆寺",
       "reading": "Kaki kueba / kane ga naru nari / Hōryūji",
       "vi": "Ăn quả hồng, chuông ngân vang — chùa Hōryū.",
       "notes": [
        [
         "柿 kaki",
         "hồng (kigo thu)"
        ],
        [
         "法隆寺",
         "chùa Hōryū (Nara)"
        ]
       ],
       "guide": [
        "Chi tiết nào cho thấy shasei?"
       ],
       "comment": "<p>Cảnh có thật (ăn hồng ở Nara, nghe chuông) — shasei; không điển cố, không ước lệ; đối lập với “tsukinami”.</p>"
      },
      {
       "title": "Takuboku — Hataraedo",
       "src": "Ishikawa Takuboku, Ichiaku no suna (1910)",
       "lang": "ja",
       "orig": "はたらけど はたらけど猶 わが生活楽にならざり ぢつと手を見る",
       "reading": "Hataraedo / hataraedo nao / waga kurashi raku ni narazari / jitto te o miru",
       "vi": "Làm việc, làm việc nữa mà cuộc sống vẫn không khá hơn — ta lặng lẽ nhìn đôi tay.",
       "notes": [
        [
         "ぢつと",
         "chăm chăm, lặng lẽ"
        ],
        [
         "3 dòng",
         "cách ghi tanka của Takuboku"
        ]
       ],
       "guide": [
        "Hình ảnh “nhìn đôi tay” nói gì?"
       ],
       "comment": "<p>Đời sống nghèo của trí thức hiện đại; cách ngắt ba dòng đổi nhịp thơ.</p>"
      }
     ],
     "concepts": [
      {
       "id": "nb-shasei",
       "term": "Shasei (tả sinh)",
       "def": "Phương pháp của Shiki: phác hoạ trực tiếp sự vật như thấy, phản đối ước lệ, điển cố.",
       "ex": "Kaki kueba…",
       "counter": "Tsukinami.",
       "rel": []
      },
      {
       "id": "nb-midare",
       "term": "Midaregami (Akiko)",
       "def": "Tập tanka 1901, 399 bài, ca ngợi tình yêu và cái tôi nữ giới; phái Myōjō.",
       "ex": "Yawahada…",
       "counter": "Waka cung đình.",
       "rel": []
      },
      {
       "id": "nb-takuboku",
       "term": "Tanka ba dòng (Takuboku)",
       "def": "Viết tanka thành ba dòng, khẩu ngữ, đời sống thường ngày; Ichiaku no suna (1910).",
       "ex": "Hataraedo hataraedo…",
       "counter": "Tanka cổ điển.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Shasei do ai chủ trương?",
       "o": [
        "Masaoka Shiki",
        "Bashō",
        "Buson",
        "Takuboku"
       ],
       "a": 0,
       "why": "Tả sinh."
      },
      {
       "t": "mcq",
       "q": "Midaregami ra năm…",
       "o": [
        "1882",
        "1901",
        "1910",
        "1928"
       ],
       "a": 1,
       "why": "399 bài."
      },
      {
       "t": "mcq",
       "q": "Ichiaku no suna là của…",
       "o": [
        "Takuboku",
        "Akiko",
        "Shiki",
        "Issa"
       ],
       "a": 0,
       "why": "1910."
      },
      {
       "t": "mcq",
       "q": "Shiki đề cao tập nào?",
       "o": [
        "Man’yōshū",
        "Kokinshū",
        "Shin Kokinshū",
        "Hyakunin isshu"
       ],
       "a": 0,
       "why": "Phê phán Kokin."
      },
      {
       "t": "mcq",
       "q": "Phái Myōjō tiêu biểu…",
       "o": [
        "Yosano Akiko",
        "Saigyō",
        "Teika",
        "Sōgi"
       ],
       "a": 0,
       "why": "Lãng mạn, cái tôi."
      }
     ],
     "socra": [
      "Shasei khác với “ước lệ” ở điểm nào?",
      "Vì sao Akiko lại gây tranh cãi?",
      "Ba dòng của Takuboku thay đổi gì?"
     ],
     "feynman": "Mô tả ba cải cách (Shiki, Akiko, Takuboku) bằng 3 câu.",
     "essay": "Phân tích tanka của Takuboku theo đề tài, hình thức, ngôn ngữ (300 chữ).",
     "exam": {
      "points": [
       "Meiji: câu hỏi sống còn của thơ truyền thống; hai con đường 2.5 và 2.6",
       "Shiki: cải cách haiku, tanka; shasei; đề cao Man’yō, Buson",
       "Akiko: Midaregami (1901, 399 bài); Myōjō; cái tôi",
       "Takuboku: Ichiaku no suna (1910); tanka ba dòng; đời sống"
      ],
      "qs": [
       "So sánh Akiko và Takuboku."
      ]
     },
     "readings": [
      "Giáo trình 2.5"
     ]
    },
    {
     "kind": "thi",
     "id": "nb-hiendai",
     "short": "Thơ hiện đại Nhật",
     "title": "2.6. Thơ mới và thơ hiện đại Nhật Bản",
     "sub": "Shintaishi · Tōson · Hagiwara Sakutarō · tự do khẩu ngữ · Kenji · hậu chiến",
     "who": "Shintaishi (1882) – nay",
     "goals": [
      "Nêu sự ra đời của shintaishi (1882) và con đường lập thể thơ mới",
      "Trình bày tượng trưng và thơ tự do khẩu ngữ (Taishō)",
      "Trình bày Miyazawa Kenji và thơ Shōwa tiền chiến",
      "Nêu số phận thơ truyền thống sau 1945",
      "Phân tích Ame ni mo makezu"
     ],
     "q": "Khi “thơ” trước kia chỉ có nghĩa là thơ chữ Hán, thế nào là một bài thơ Nhật hiện đại?",
     "context": "<p>Mục 2.5 cải cách thơ cũ từ bên trong; 2.6 lập <b>thể thơ mới theo mô hình phương Tây</b>. Trước Meiji chữ “thơ” (<i>shi</i>) chỉ dùng cho thơ chữ Hán; thơ Nhật là waka, haikai.</p>",
     "lecture": [
      {
       "h": "Shintaishi (thơ thể mới)",
       "html": "<p>Khởi đầu <b>Shintaishishō</b> (1882) dịch thơ phương Tây; sau đó <b>Shimazaki Tōson</b> (<i>Wakanashū</i>, 1897 — lãng mạn, nhịp 7-5), Doi Bansui, Ochiai Naobumi. Vấn đề: giữ 7-5 hay thoát nhịp truyền thống.</p>"
      },
      {
       "h": "Tượng trưng và tự do khẩu ngữ",
       "html": "<p>Cuối Meiji – Taishō: <b>Kitahara Hakushū</b> (tượng trưng, giác quan), <b>Hagiwara Sakutarō</b> (<i>Tsuki ni hoeru</i>, 1917 — thơ tự do khẩu ngữ, nỗi sợ hãi, cảm giác thần kinh), <b>Takamura Kōtarō</b> (<i>Dōtei</i>, 1914 — nhân văn, lực), <b>Murō Saisei</b>.</p>"
      },
      {
       "h": "Miyazawa Kenji và Shōwa tiền chiến",
       "html": "<p>Miyazawa Kenji (1896–1933): nhà thơ – nhà văn – nông học – tín đồ Pháp Hoa; <i>Haru to shura</i> (1924); bài <b>Ame ni mo makezu</b> (“Chẳng thua mưa, chẳng thua gió…”) — lý tưởng vị tha, giản dị; Nishiwaki Junzaburō (siêu thực), Nakahara Chūya. Thơ chiến tranh và “thơ ái quốc”.</p>"
      },
      {
       "h": "Thơ hậu chiến và thơ truyền thống",
       "html": "<p>Sau 1945: <b>Arechi</b> (Hoang địa) phái; Tanikawa Shuntarō; <i>Daini geijutsu-ron</i> (Kuwabara Takeo, 1946) coi haiku là “nghệ thuật hạng hai”; haiku, tanka vẫn sống mạnh (Ogiwara Seisensui, Hekigotō, tự do luật; Tawara Machi, <i>Sarada kinenbi</i>, 1987). Thơ Nhật hiện đại sống song song truyền thống và hiện đại.</p>"
      }
     ],
     "texts": [
      {
       "title": "Ame ni mo makezu (hai câu đầu)",
       "src": "Miyazawa Kenji — chỉ trích 2 câu đầu do bản quyền",
       "lang": "ja",
       "orig": "雨ニモマケズ\n風ニモマケズ",
       "reading": "Ame ni mo makezu\nKaze ni mo makezu",
       "vi": "Chẳng thua mưa,\nchẳng thua gió.",
       "notes": [
        [
         "マケズ",
         "phủ định “thua”"
        ]
       ],
       "guide": [
        "Cách lặp câu tạo giọng điệu gì?"
       ],
       "comment": "<p>Giọng cầu nguyện giản dị, thơ tự do khẩu ngữ, lý tưởng vị tha. Là bài thơ được học thuộc rộng rãi ở Nhật.</p>"
      }
     ],
     "concepts": [
      {
       "id": "nb-shintai",
       "term": "Shintaishi",
       "def": "Thơ thể mới thời Meiji (từ 1882) theo mô hình phương Tây; Shimazaki Tōson, Wakanashū (1897).",
       "ex": "Tōson.",
       "counter": "Waka, haikai.",
       "rel": []
      },
      {
       "id": "nb-sakutaro",
       "term": "Hagiwara Sakutarō",
       "def": "Tsuki ni hoeru (1917): thơ tự do khẩu ngữ, thần kinh, nỗi sợ.",
       "ex": "Tsuki ni hoeru.",
       "counter": "Tōson.",
       "rel": []
      },
      {
       "id": "nb-kenji",
       "term": "Miyazawa Kenji",
       "def": "1896–1933; Haru to shura (1924); Ame ni mo makezu: lý tưởng vị tha.",
       "ex": "Ame ni mo makezu.",
       "counter": "Takuboku.",
       "rel": []
      }
     ],
     "drills": [
      {
       "t": "mcq",
       "q": "Shintaishishō xuất hiện năm…",
       "o": [
        "1882",
        "1901",
        "1917",
        "1945"
       ],
       "a": 0,
       "why": "Mốc shintaishi."
      },
      {
       "t": "mcq",
       "q": "Wakanashū (1897) là của…",
       "o": [
        "Shimazaki Tōson",
        "Hagiwara Sakutarō",
        "Miyazawa Kenji",
        "Takuboku"
       ],
       "a": 0,
       "why": "Lãng mạn."
      },
      {
       "t": "mcq",
       "q": "Tsuki ni hoeru là của…",
       "o": [
        "Hagiwara Sakutarō",
        "Takamura Kōtarō",
        "Tōson",
        "Kenji"
       ],
       "a": 0,
       "why": "1917."
      },
      {
       "t": "mcq",
       "q": "Ame ni mo makezu là của…",
       "o": [
        "Miyazawa Kenji",
        "Saigyō",
        "Issa",
        "Akiko"
       ],
       "a": 0,
       "why": "Lý tưởng vị tha."
      },
      {
       "t": "mcq",
       "q": "Daini geijutsu-ron (1946) nói gì về haiku?",
       "o": [
        "Nghệ thuật hạng hai",
        "Đỉnh cao",
        "Tương lai",
        "Biểu tượng quốc gia"
       ],
       "a": 0,
       "why": "Kuwabara Takeo."
      }
     ],
     "socra": [
      "Shintaishi đã làm gì mà haiku và tanka không làm được?",
      "Vì sao Sakutarō chọn khẩu ngữ?",
      "Haiku còn lại gì sau “nghệ thuật hạng hai”?"
     ],
     "feynman": "Tóm tắt tiến trình thơ mới Nhật từ 1882 đến hậu chiến trong 6 câu.",
     "essay": "Phân tích Ame ni mo makezu (hoặc một bài shintaishi) theo hình thức và tư tưởng (300 chữ).",
     "exam": {
      "points": [
       "Shintaishishō (1882); Tōson – Wakanashū (1897)",
       "Taishō: Hakushū, Sakutarō (Tsuki ni hoeru 1917), Kōtarō",
       "Kenji (1896–1933): Haru to shura; Ame ni mo makezu",
       "Hậu chiến: Daini geijutsu-ron (1946); haiku, tanka vẫn sống",
       "Tổng kết Ch.2: từ waka cung đình đến haiku thị dân, đến thơ hiện đại"
      ],
      "qs": [
       "Nêu hai con đường hiện đại hoá thơ Nhật."
      ]
     },
     "readings": [
      "Giáo trình 2.6"
     ]
    }
   ]
  }
 ]
};
