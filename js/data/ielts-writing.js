/* IELTS Writing 6.5 → 7.5 — nội dung tự soạn (không dùng đề/bài mẫu của Cambridge hay IELTS chính thức).
   Lesson: { n, part, title, sub, goal[], lec[{h,p[]}], sample{prompt?, versions[{label,band,text[]}], notes[{q,n}]}, drills[], task{kind,prompt,min,words,tips[]}, check[] }
   drills: {t:'mcq', q, o[], a, why} | {t:'fix', bad, ans[], why}   — lesson chưa có lec = "sắp có". */
const IELTS_WRITING = {
  format: 'chutchi-ielts@1', id: 'ielts-writing', title: 'IELTS Writing 6.5 → 7.5', sub: 'Task 2 + Task 1 · làm → chấm → sửa → viết lại',
  desc: 'Khoá Writing cho người đang quanh band 6.5: hiểu thang chấm, dàn ý 5 phút, Task Response, triển khai ý, mạch lạc, từ vựng và ngữ pháp band 7+, từng dạng Task 2 và Task 1, rồi thi thử có đồng hồ. Mỗi bài có phòng viết (đồng hồ + đếm chữ), AI chấm 4 tiêu chí, sổ lỗi ôn giãn cách. Điểm AI chỉ là ước lượng tham khảo.',
  parts: { A: 'Phần A · Chẩn đoán & nền', B: 'Phần B · Task 2 — viết luận', C: 'Phần C · Task 1 — mô tả biểu đồ', D: 'Phần D · Thi thử có đồng hồ' },
  lessons: [
    { n: 1, part: 'A', title: 'Thang chấm: 4 tiêu chí và khoảng cách 6.5 → 7.5', sub: 'Bạn đang bị trừ điểm ở đâu',
      goal: ['Nắm 4 tiêu chí (mỗi tiêu chí 25%) và vì sao Task 2 nặng gấp đôi Task 1', 'Biết 7.5 khác 6.5 ở những dấu hiệu cụ thể, không phải “viết hay hơn” chung chung', 'Biết phân loại lỗi của mình vào đúng tiêu chí'],
      lec: [
        { h: 'Bốn tiêu chí, mỗi tiêu chí 25%', p: ['**Task Response (TR)** — (Task 1 gọi là Task Achievement): bạn có trả lời đúng và đủ câu hỏi, có lập trường rõ, ý có được triển khai không.', '**Coherence & Cohesion (CC)** — bài có mạch (ý này dẫn tới ý kia), chia đoạn hợp lý, từ nối dùng tự nhiên chứ không “rải” máy móc.', '**Lexical Resource (LR)** — vốn từ rộng, chính xác, dùng collocation, ít lặp; sai chính tả/hình thái từ bị trừ.', '**Grammatical Range & Accuracy (GRA)** — có đa dạng cấu trúc câu (đơn, phức, mệnh đề quan hệ, bị động, điều kiện…) VÀ phần lớn câu không lỗi. Chỉ đa dạng mà sai nhiều vẫn bị giữ ở 6.']
        },
        { h: 'Trọng số bài thi', p: ['Task 2 chiếm khoảng **2/3** điểm Writing, Task 1 khoảng 1/3. Bạn nên chia thời gian 20 phút cho Task 1, 40 phút cho Task 2. Điểm Writing là trung bình của hai bài, làm tròn đến 0.5.', 'Viết thiếu số chữ (dưới 150 chữ ở Task 1, dưới 250 chữ ở Task 2) bị trừ ở tiêu chí TR/TA; viết lạc đề thì bị giới hạn điểm TR rất thấp dù ngữ pháp tốt.']
        },
        { h: '6.5 và 7.5 khác nhau ở đâu (diễn đạt lại theo ý các mô tả band công khai)', p: ['**TR:** band 6–6.5 thường có lập trường nhưng đôi chỗ không nhất quán hoặc ý chưa đủ sâu/ví dụ chung chung. Band 7+: lập trường rõ xuyên suốt, mọi phần của đề được trả lời, ý nào cũng được giải thích và có ví dụ cụ thể.', '**CC:** band 6–6.5: có từ nối nhưng dùng lệch hoặc quá cơ học (First of all… Secondly… In addition…), đoạn văn đôi khi rời rạc. Band 7+: mỗi đoạn có một ý trung tâm, câu sau “tiếp” câu trước, nối bằng tham chiếu (this, such, these) chứ không chỉ từ nối.', '**LR:** band 6–6.5: đủ dùng nhưng lặp từ, thỉnh thoảng dùng sai từ khi cố “dùng từ khó”. Band 7+: collocation tự nhiên (exert pressure, mitigate the impact), diễn đạt linh hoạt, lỗi nhỏ ít.', '**GRA:** band 6–6.5: có câu phức nhưng còn lỗi thường xuyên (mạo từ, thì, hoà hợp chủ–vị). Band 7+: nhiều câu không lỗi, cấu trúc đa dạng và chính xác.', 'Vì vậy cách tăng nhanh nhất cho người ở 6.5 thường là: (1) **ý được giải thích sâu hơn một nấc**, (2) **giảm lỗi ngữ pháp cơ bản** (mạo từ, số ít/số nhiều, thì) hơn là học thêm từ khó.']
        }
      ],
      sample: {
        versions: [
          { label: 'Phiên bản A — kiểu band ≈ 6', band: '≈ 6', text: ['Nowadays many people use social media. It is very popular and has many advantages and disadvantages. First of all, social media helps people connect. Secondly, it is bad for health. In conclusion, social media has both good and bad.'] },
          { label: 'Phiên bản B — kiểu band ≈ 7.5', band: '≈ 7.5', text: ['Social media has become the default way for many people to stay in touch, yet its convenience comes at a cost that is easy to overlook. On the positive side, platforms allow families separated by migration to share daily life at almost no expense, which would have been unthinkable a generation ago. On the other hand, constant scrolling is associated with reduced sleep, and teenagers who spend several hours online each night often struggle to concentrate in class the next morning.'] }
        ],
        notes: [
          { q: 'many advantages and disadvantages', n: 'Nêu chung chung rồi không triển khai — đây là điểm khiến TR bị giữ ở 6: ý không được giải thích, không có ví dụ.' },
          { q: 'First of all… Secondly…', n: 'Từ nối cơ học, các câu rời nhau: lỗi CC điển hình của 6.' },
          { q: 'which would have been unthinkable a generation ago', n: 'Mệnh đề quan hệ không xác định nối sau cả mệnh đề (which = cả ý trước) + cấu trúc giả định: vừa nâng GRA vừa nâng mạch.' },
          { q: 'teenagers who spend several hours online each night often struggle to concentrate', n: 'Ví dụ cụ thể (đối tượng + hậu quả) — đây là “triển khai ý” kiểu 7+.' }
        ]
      },
      drills: [
        { t: 'mcq', q: 'Nhận xét: “Bài của bạn nêu 3 lợi ích nhưng không giải thích vì sao, cũng không có ví dụ.” Thuộc tiêu chí nào?', o: ['Task Response', 'Lexical Resource', 'Coherence & Cohesion', 'Grammatical Range & Accuracy'], a: 0, why: 'Ý không được triển khai/không có ví dụ là vấn đề đáp ứng và phát triển đề (TR).' },
        { t: 'mcq', q: 'Nhận xét: “Bạn dùng However, Moreover, Furthermore ở đầu gần như mọi câu, nhưng các ý nối nhau không logic.” Thuộc tiêu chí nào?', o: ['Task Response', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'], a: 1, why: 'Dùng từ nối máy móc, mạch không logic là lỗi CC.' },
        { t: 'mcq', q: 'Nhận xét: “Bạn viết he go to school và three book ở nhiều chỗ.” Thuộc tiêu chí nào?', o: ['Task Response', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'], a: 3, why: 'Hoà hợp chủ–vị và số nhiều là độ chính xác ngữ pháp (GRA).' },
        { t: 'mcq', q: 'Nhận xét: “Bạn lặp từ important 6 lần và dùng sai collocation make a research.” Thuộc tiêu chí nào?', o: ['Task Response', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'], a: 2, why: 'Lặp từ và sai collocation (do research) là vốn từ (LR).' },
        { t: 'mcq', q: 'Để nâng từ 6.5 lên 7.5, đầu tư nào thường hiệu quả nhất?', o: ['Học thật nhiều từ hiếm để chèn vào bài', 'Giải thích ý sâu hơn một nấc và giảm lỗi ngữ pháp cơ bản', 'Viết dài hơn nhiều (400+ chữ)', 'Dùng thật nhiều từ nối'], a: 1, why: 'Từ hiếm dùng sai bị trừ; viết dài hơn không tự nâng điểm; từ nối nhiều không thay được mạch ý.' }
      ],
      task: { kind: 'free', prompt: 'Viết lại “Phiên bản A” ở bước Quan sát thành một đoạn tốt hơn (80–120 chữ): giữ chủ đề mạng xã hội nhưng mỗi ý phải có lý do và một ví dụ cụ thể. Không dùng First of all / Secondly.', min: 12, words: 80, tips: ['Chọn 2 ý thôi, nhưng giải thích kỹ', 'Dùng một mệnh đề quan hệ hoặc cấu trúc “which…” như bản B'] },
      check: ['Tôi nói được 4 tiêu chí và nhận xét mỗi tiêu chí kiểm tra điều gì', 'Tôi biết lỗi hay gặp của mình thuộc tiêu chí nào', 'Tôi hiểu vì sao “viết dài hơn” hay “từ khó” không phải đường tắt']
    },

    { n: 2, part: 'A', title: 'Bài chẩn đoán Task 2 (40 phút)', sub: 'Viết không trợ giúp để biết điểm xuất phát',
      goal: ['Có một bài đo thật, làm trong điều kiện thi', 'Lấy điểm 4 tiêu chí ước lượng + bản đồ lỗi ban đầu', 'Làm cột mốc để so sánh với bài thi thử cuối khoá'],
      lec: [
        { h: 'Cách làm bài chẩn đoán', p: ['Đừng học gì thêm trước bài này. Mục tiêu là **đo**, không phải làm đẹp. Ngồi nơi yên tĩnh, bấm đồng hồ 40 phút, không tra từ điển, không xem lại bài giảng.', 'Phân bổ gợi ý: 5 phút đọc đề + dàn ý, 30 phút viết, 5 phút soát lỗi. Viết tối thiểu 250 chữ.', 'Sau khi nộp, AI sẽ chấm 4 tiêu chí và liệt kê lỗi. Các lỗi sẽ tự vào **Sổ lỗi** để bạn ôn giãn cách. Đừng nản nếu điểm thấp hơn mong đợi — AI chấm khá nghiêm và đây là điểm xuất phát.']
        }
      ],
      task: { kind: 't2', prompt: 'Some people believe that governments should spend money on improving public transport rather than building more roads. To what extent do you agree or disagree?', min: 40, words: 250, tips: ['Lập trường rõ từ mở bài', 'Mỗi thân bài một ý chính + giải thích + ví dụ', 'Dành 3–5 phút cuối soát mạo từ, thì, số nhiều'] },
      check: ['Tôi đã làm đúng 40 phút, không tra từ điển', 'Tôi đã ghi lại 4 điểm thành phần và 3 lỗi lặp nhiều nhất']
    },

    { n: 3, part: 'A', title: 'Đọc đề và lập dàn ý trong 5 phút', sub: 'Năm dạng đề, từ khoá đề, dàn ý chuẩn',
      goal: ['Nhận ra 5 dạng đề Task 2 và yêu cầu trả lời của từng dạng', 'Gạch đúng từ khoá để không lạc đề', 'Lập dàn ý 2 thân bài trong 5 phút'],
      lec: [
        { h: 'Năm dạng đề Task 2', p: ['1) **Opinion** (To what extent do you agree or disagree?) — bắt buộc nêu lập trường và giữ xuyên suốt.', '2) **Discussion** (Discuss both views and give your opinion) — một thân bài cho mỗi quan điểm + ý kiến riêng (đừng quên!).', '3) **Problem–Solution** (What problems…? What solutions…?) — vấn đề và giải pháp phải khớp nhau.', '4) **Advantages–Disadvantages** (Do the advantages outweigh…?) — nếu hỏi “outweigh” thì phải kết luận bên nào nặng hơn.', '5) **Two-part question** (hai câu hỏi riêng) — mỗi câu trả lời trong một thân bài.', 'Một đề có thể lai (ví dụ Opinion + Cause). Hãy đếm xem đề có **bao nhiêu câu hỏi/yêu cầu** — phải trả lời hết.']
        },
        { h: 'Từ khoá cần gạch', p: ['**Từ chủ đề** (topic words): chủ đề gì — nhưng cũng chú ý **từ giới hạn** (limiting words): “young people”, “in developed countries”, “as a means of…”. Bỏ sót từ giới hạn là cách lạc đề phổ biến.', '**Từ chỉ dẫn** (instruction words): agree/disagree, discuss, outweigh, cause, solution.']
        },
        { h: 'Dàn ý 5 phút (mẫu dùng được cho hầu hết đề)', p: ['**Mở bài** (2 câu): paraphrase đề + lập trường/dự báo bài viết.', '**Thân bài 1:** ý chính → giải thích → ví dụ cụ thể.', '**Thân bài 2:** ý chính → giải thích → ví dụ (hoặc nhượng bộ rồi phản bác).', '**Kết bài** (1–2 câu): nhắc lại lập trường bằng lời khác, không thêm ý mới.', 'Ghi dàn ý bằng từ khoá, không viết thành câu; chỉ cần đủ để bạn không bị “cạn ý” giữa chừng.']
        }
      ],
      sample: {
        prompt: 'In many countries, children spend more and more time on screens. Is this a positive or negative development?',
        versions: [{ label: 'Dàn ý mẫu (từ khoá)', band: '', text: ['Dạng: Opinion lai Evaluation → phải nêu positive hay negative (chọn: mostly negative).', 'Mở: screen time ↑ ; I believe mostly negative (nhưng có lợi ích có điều kiện).', 'Thân 1: sức khoẻ & giấc ngủ → giảm vận động, mắt, ngủ muộn → ví dụ: trẻ dùng tablet đến khuya, sáng hôm sau mất tập trung ở lớp.', 'Thân 2: nhượng bộ: học online/ứng dụng giáo dục có ích → nhưng chỉ khi có giám sát, thời lượng hạn chế → ví dụ: app học toán 30 phút/ngày.', 'Kết: lợi ích có, nhưng nhìn chung hại nhiều hơn nếu không kiểm soát.'] }],
        notes: [{ q: 'positive hay negative', n: 'Đề hỏi chọn hướng — phải chọn rõ, không trả lời “cả hai đều có” mà không kết luận.' }]
      },
      drills: [
        { t: 'mcq', q: 'Đề: “Some people think universities should teach only job skills. Others think they should also teach general knowledge. Discuss both views and give your own opinion.” Dạng gì và cần mấy phần?', o: ['Opinion — 1 phần', 'Discussion — quan điểm 1, quan điểm 2 và ý kiến riêng', 'Problem–Solution — 2 phần', 'Two-part question — 2 câu hỏi'], a: 1, why: 'Discuss both views + give your opinion: cần 3 phần, ý kiến riêng thường đặt ở mở và kết (hoặc thân bài 3 ngắn).' },
        { t: 'mcq', q: 'Đề: “What problems do cars cause in large cities, and what can be done?” Dàn ý nào đúng?', o: ['Thân 1 liệt kê lợi ích của xe hơi', 'Thân 1: vấn đề; Thân 2: giải pháp tương ứng với các vấn đề đó', 'Chỉ nói vấn đề, kết bài mới nêu giải pháp', 'Chỉ nêu giải pháp'], a: 1, why: 'Dạng Problem–Solution: hai phần, giải pháp bám vào chính vấn đề đã nêu.' },
        { t: 'mcq', q: 'Đề: “Young people in rural areas should move to cities for better opportunities. To what extent do you agree?” Từ giới hạn nào dễ bị bỏ sót?', o: ['opportunities', 'young people in rural areas', 'cities', 'agree'], a: 1, why: 'Chủ đề giới hạn ở người trẻ vùng nông thôn; viết chung chung về mọi người sẽ lệch đề.' },
        { t: 'mcq', q: 'Đề “Do the advantages of X outweigh the disadvantages?” — bài viết thiếu điều gì thì mất điểm TR?', o: ['Không nêu lợi ích', 'Không kết luận bên nào nặng hơn', 'Không có từ nối', 'Không dùng câu bị động'], a: 1, why: '“Outweigh” yêu cầu so sánh và kết luận rõ.' }
      ],
      task: { kind: 'free', prompt: 'Đề: “Some people think that the best way to reduce crime is to give longer prison sentences. Others believe there are better alternatives. Discuss both views and give your own opinion.”\n\nChỉ lập DÀN Ý (không viết bài): ghi dạng đề, lập trường, ý chính + ví dụ của 2 thân bài, ý kết. Dùng từ khoá, tối đa 120 chữ.', min: 5, words: 0, tips: ['Nhớ phần ý kiến riêng', 'Mỗi thân bài cần ví dụ cụ thể (đối tượng + hậu quả)'] },
      check: ['Tôi gọi tên được 5 dạng đề và số phần cần trả lời', 'Tôi biết gạch từ giới hạn', 'Tôi lập được dàn ý trong ≤ 5 phút']
    },

    { n: 4, part: 'B', title: 'Task Response: trả lời đủ, lập trường nhất quán', sub: 'Điểm TR nằm ở những gì bạn KHÔNG bỏ sót',
      goal: ['Giữ một lập trường từ mở bài đến kết bài', 'Trả lời đủ mọi phần của đề', 'Tránh ý chung chung và ý lạc đề'],
      lec: [
        { h: 'Ba lỗi TR phổ biến ở band 6–6.5', p: ['**1. Lập trường trôi:** mở bài nói “I agree”, thân bài lại ủng hộ hai phía như nhau, kết bài “both are right”. Giám khảo không biết bạn nghĩ gì → TR bị giữ thấp.', '**2. Bỏ sót một phần:** đề hỏi hai điều nhưng thân bài 2 chỉ lặp lại điều thứ nhất.', '**3. Ý nói chung chung:** “Education is very important for society” — đúng nhưng không giải thích cơ chế, không ví dụ.']
        },
        { h: 'Nhượng bộ có kiểm soát', p: ['Bạn được phép thừa nhận mặt trái (concession), miễn là lập trường chính vẫn rõ: *Although X can be beneficial in certain cases, the drawbacks are far more significant because…*. Công thức: **nhượng bộ ngắn → “but” → lý do chính của bạn dài hơn**.', 'Kiểm tra cuối: đọc riêng câu đầu bài và câu cuối bài — hai câu đó có cùng lập trường không?']
        },
        { h: 'Kiểm tra “đủ phần” bằng cách đánh dấu đề', p: ['Trước khi viết, tách đề thành các ô: [Chủ đề] [Hạn chế] [Việc phải làm]. Sau khi viết xong, mỗi ô phải có chỗ trong bài. Nếu một ô trống → bổ sung ngay một câu hoặc một đoạn.']
        }
      ],
      sample: {
        prompt: 'Some people think that museums should be free for everyone. To what extent do you agree?',
        versions: [
          { label: 'Lập trường trôi', band: 'TR ≈ 5.5', text: ['Intro: I completely agree that museums should be free.', 'Body: Free entry also has problems because museums need money, and charging is fair for visitors.', 'Conclusion: In conclusion, both free and paid museums are good.'] },
          { label: 'Lập trường nhất quán', band: 'TR ≈ 7.5', text: ['Intro: I largely agree that museums should be free, provided that governments cover the cost.', 'Body 1: Free entry widens access: low-income families who cannot afford ticket prices would otherwise never expose children to art and history.', 'Body 2 (nhượng bộ): Critics argue that museums need ticket revenue; however, a public subsidy funded by tax is a fairer source because the benefit is shared by the whole society.', 'Conclusion: Free admission, supported by public funding, is the better model.'] }
        ],
        notes: [{ q: 'both free and paid museums are good', n: 'Kết bài đổi lập trường — lỗi “trôi” kinh điển.' }, { q: 'provided that governments cover the cost', n: 'Giới hạn lập trường ngay từ mở bài: vẫn là “agree” nhưng chính xác và nhất quán.' }]
      },
      drills: [
        { t: 'mcq', q: 'Mở bài: “I strongly disagree with this view.” Kết bài nào giữ đúng lập trường?', o: ['In conclusion, I believe the idea is partly right and partly wrong.', 'In conclusion, for the reasons above, I remain opposed to this view.', 'In conclusion, many people agree with this idea.', 'In conclusion, the topic is very interesting.'], a: 1, why: 'Kết bài phải nhắc lại cùng lập trường (đổi cách diễn đạt).' },
        { t: 'mcq', q: 'Đề hỏi: “What are the causes of obesity and how can it be reduced?” Thân bài 2 chỉ bàn về nguyên nhân thêm. Lỗi gì?', o: ['Lỗi từ nối', 'Bỏ sót một phần của đề (giải pháp)', 'Lỗi mạo từ', 'Không có lỗi'], a: 1, why: 'Đề có hai phần; thiếu “how can it be reduced” là không trả lời đủ.' },
        { t: 'mcq', q: 'Câu nào là ý triển khai tốt hơn (không chung chung)?', o: ['Technology is important in modern life.', 'Online banking saves workers a trip to the branch, so people on tight schedules can pay bills at midnight.', 'Technology has many benefits.', 'Everyone uses technology.'], a: 1, why: 'Có cơ chế (tiết kiệm đi lại) và đối tượng/tình huống cụ thể.' },
        { t: 'rew', bad: 'In my opinion, I strongly agree that, but however, I think also disagree.', ans: ['In my opinion, I agree with this view.', 'I agree with this view.'], why: 'Chọn một lập trường và nêu bằng một mệnh đề rõ ràng; tránh “but however” và mâu thuẫn.' }
      ],
      task: { kind: 't2part', prompt: 'Đề: “Some people think that museums should be free for everyone. Others believe visitors should pay. To what extent do you agree?”\n\nChỉ viết MỞ BÀI (2 câu) + MỘT THÂN BÀI (nhượng bộ có kiểm soát). Khoảng 150 chữ. Lập trường phải rõ.', min: 20, words: 130, tips: ['Mở bài nêu lập trường có điều kiện', 'Thân bài: nhượng bộ ngắn → “however” → lý do chính + ví dụ'] },
      check: ['Câu đầu và câu cuối của tôi cùng lập trường', 'Mọi phần của đề đều có chỗ trong bài', 'Mỗi ý chính có ít nhất một giải thích hoặc ví dụ cụ thể']
    },

    { n: 5, part: 'B', title: 'Triển khai ý: Claim → Reason → Example → Link', sub: 'Một đoạn thân bài band 7+',
      goal: ['Viết thân bài có cấu trúc 4 mắt xích', 'Biến ý chung chung thành ý có cơ chế và ví dụ', 'Tránh ví dụ “ai cũng biết” hoặc bịa số liệu'],
      lec: [
        { h: 'Cấu trúc 4 mắt xích', p: ['**Claim** — câu chủ đề: ý chính của đoạn (1 câu, rõ và hẹp).', '**Reason/Explain** — vì sao/như thế nào: đây là chỗ nhiều bài band 6.5 bỏ qua. Dùng *because, which means, as a result, this leads to*.', '**Example** — ví dụ cụ thể: đối tượng, nơi chốn hoặc tình huống đủ rõ để “thấy” được. Không cần số liệu thật; **đừng bịa số liệu chính xác** (giám khảo không kiểm tra, nhưng ví dụ giả tạo nghe cứng). Dùng *for instance, a student who…*.', '**Link** — câu khép lại hoặc nối về lập trường/đề: *This is why…, Consequently…*. Có thể bỏ nếu đã đủ 120 chữ/đoạn.']
        },
        { h: 'Thang “độ sâu” của một ý', p: ['Cấp 1 (band 5–6): Technology is useful.', 'Cấp 2 (6–6.5): Technology is useful because it saves time.', 'Cấp 3 (7+): Technology saves time because tasks that once required a trip, such as renewing a licence, can now be completed online in minutes, which frees up working hours for other activities.', 'Cách nâng cấp: tự hỏi **“Bằng cách nào?”** và **“Ví dụ là ai/ở đâu?”** sau mỗi câu.']
        },
        { h: 'Lỗi hay gặp', p: ['Ví dụ quá rộng: “For example, in many countries…” → nên thu hẹp thành một tình huống.', 'Ví dụ không chứng minh ý: kiểm tra xem nếu bỏ ví dụ, ý còn đứng vững không và ngược lại.', 'Đoạn quá ngắn (dưới 80 chữ) hoặc nhồi 3 ý vào một đoạn.']
        }
      ],
      sample: {
        versions: [
          { label: 'Chưa triển khai', band: '≈ 6', text: ['Public transport is good for the environment. It reduces pollution. For example, many people use buses. So governments should invest in it.'] },
          { label: 'Triển khai đủ 4 mắt xích', band: '≈ 7.5', text: ['A strong case for prioritising public transport is its environmental benefit. A single bus can replace dozens of private cars on the road, so each passenger produces far less exhaust, and the air in congested districts becomes cleaner. In a city where commuters currently drive alone, a reliable tram line could remove thousands of short car journeys every morning. Consequently, investment in public transport addresses pollution at its source instead of treating its effects.'] }
        ],
        notes: [{ q: 'A strong case for prioritising public transport is its environmental benefit.', n: 'Claim: một ý, hẹp, đứng đầu đoạn.' }, { q: 'A single bus can replace dozens of private cars', n: 'Reason: giải thích cơ chế (một xe buýt thay nhiều ô tô).' }, { q: 'a reliable tram line could remove thousands of short car journeys', n: 'Example: tình huống cụ thể, không bịa số liệu chính xác.' }, { q: 'Consequently,', n: 'Link: nối về lập trường (đầu tư giải quyết ô nhiễm tận gốc).' }]
      },
      drills: [
        { t: 'mcq', q: 'Câu nào là phần “Example” tốt nhất?', o: ['Many people experience this.', 'A nurse who works night shifts can only reach the hospital by bus, so a late-running service puts patients at risk.', 'This is a common situation worldwide.', 'For example, it is true.'], a: 1, why: 'Có đối tượng, tình huống, hậu quả cụ thể.' },
        { t: 'mcq', q: 'Câu: “Exams are stressful.” Cách nào nâng độ sâu (Reason) hợp lý nhất?', o: ['Exams are stressful because they are very stressful.', 'Exams are stressful because a single result can decide university entry, which pushes students to study late into the night.', 'Exams are stressful, so exams are bad.', 'Exams are stressful in many countries.'], a: 1, why: 'Giải thích cơ chế (một kết quả quyết định → học khuya).' },
        { t: 'mcq', q: 'Vai trò của câu “Consequently, …” cuối đoạn?', o: ['Thêm ý mới hoàn toàn', 'Link: nối ý đoạn về lập trường/đề', 'Đưa số liệu', 'Paraphrase đề'], a: 1, why: 'Link khép lại đoạn và nối với lập trường.' },
        { t: 'rew', bad: 'For example, in many countries, many people use public transport and it is good.', ans: ['For example, a commuter in a large city can reach the office by tram without paying for parking.', 'For instance, a commuter who takes the tram avoids parking costs.'], why: 'Thu hẹp thành tình huống cụ thể thay vì “many countries, many people”.' }
      ],
      task: { kind: 't2part', prompt: 'Đề: “Some people think governments should spend money on public transport rather than on building more roads. To what extent do you agree?”\n\nViết MỘT thân bài (120–150 chữ) đủ 4 mắt xích: Claim → Reason → Example → Link. Chọn ý: lợi ích kinh tế cho người thu nhập thấp.', min: 15, words: 110, tips: ['Gạch ngầm 4 mắt xích trước khi viết', 'Ví dụ là một người/tình huống, không số liệu bịa'] },
      check: ['Mỗi đoạn tôi viết có đủ Claim–Reason–Example–Link', 'Ví dụ của tôi là tình huống cụ thể', 'Tôi tự hỏi “Bằng cách nào?” sau mỗi ý chính']
    },

    { n: 6, part: 'B', title: 'Mở bài và paraphrase đề', sub: 'Hai câu mở bài ghi điểm',
      goal: ['Viết mở bài 2 câu: paraphrase + lập trường', 'Dùng 3 kỹ thuật paraphrase (đồng nghĩa, đổi cấu trúc, đổi từ loại)', 'Tránh chép nguyên đề'],
      lec: [
        { h: 'Công thức mở bài', p: ['**Câu 1 — Paraphrase đề:** diễn đạt lại chủ đề bằng từ và cấu trúc khác (không chép nguyên văn).', '**Câu 2 — Lập trường / dự báo:** nói rõ bạn đồng ý đến đâu, hoặc bài sẽ bàn những gì. Ví dụ: *This essay will argue that…* hay *I largely agree, provided that…*.', 'Không mở bằng câu nói chung rộng (“Since the dawn of time…”) — vô nghĩa, tốn chữ, dễ sai.']
        },
        { h: 'Ba kỹ thuật paraphrase', p: ['**1. Đồng nghĩa:** *increasingly popular* → *growing in popularity*; *young people* → *teenagers* / *the younger generation* (chú ý sắc thái: không phải từ nào cũng thay được).', '**2. Đổi cấu trúc:** *Some people think that A should B* → *A should B, according to some people* / *There is a view that A ought to B*.', '**3. Đổi từ loại:** *Governments should spend more* → *Greater government spending is needed*.', 'Từ chuyên (không có từ thay): giữ nguyên, ví dụ *public transport*. Đừng thay bằng từ lạ làm sai nghĩa.']
        }
      ],
      sample: {
        prompt: 'Some people think that governments should spend money on improving public transport rather than building more roads. To what extent do you agree or disagree?',
        versions: [
          { label: 'Chép đề', band: 'LR ≈ 5.5', text: ['Some people think that governments should spend money on improving public transport rather than building more roads. I agree with this.'] },
          { label: 'Paraphrase tốt', band: 'LR ≈ 7', text: ['There is a view that public money would be better used to upgrade bus and rail services than to expand the road network. I largely agree, since investment in public transport benefits more people at a lower environmental cost.'] }
        ],
        notes: [{ q: 'There is a view that', n: 'Đổi cấu trúc: thay “Some people think that”.' }, { q: 'public money would be better used to upgrade bus and rail services', n: 'Đổi cấu trúc + từ vựng: spend money → public money used; improve → upgrade; public transport → bus and rail services.' }, { q: 'I largely agree, since', n: 'Câu 2 nêu lập trường kèm lý do ngắn.' }]
      },
      drills: [
        { t: 'mcq', q: 'Paraphrase nào TỐT NHẤT cho “Technology has made life easier for people”?', o: ['Technology has made life easier for people.', 'Life has become more convenient for people thanks to technological advances.', 'Technology has made lives more easy for peoples.', 'People find life easier with technology devices.'], a: 1, why: 'Đổi cấu trúc + đồng nghĩa, đúng ngữ pháp; B chép lại, C sai ngữ pháp, D vụng về.' },
        { t: 'mcq', q: 'Khi paraphrase đề, cách xử lý nào ĐÚNG với thuật ngữ như “public transport” hay “climate change”?', o: ['Giữ nguyên thuật ngữ, đổi các phần còn lại của câu', 'Thay bằng từ hiếm nhất có thể', 'Bỏ hẳn thuật ngữ khỏi mở bài', 'Dịch sang từ gần nghĩa bất kỳ'], a: 0, why: 'Thuật ngữ không có từ thay chính xác nên giữ nguyên; thay sai làm lệch nghĩa và bị trừ LR.' },
        { t: 'mcq', q: 'Câu 2 của mở bài nên làm gì?', o: ['Kể giai thoại cá nhân', 'Nêu lập trường hoặc dự báo nội dung bài', 'Dẫn một câu danh ngôn', 'Lặp lại đề'], a: 1, why: 'Câu 2 = lập trường/dự báo.' },
        { t: 'rew', bad: 'Many people think that children spend too much time on screens.', ans: ['It is widely believed that young children spend an excessive amount of time in front of screens.', 'There is a concern that children spend excessive time on screens.'], why: 'Đổi cấu trúc mở đầu và dùng từ đồng nghĩa.' }
      ],
      task: { kind: 'free', prompt: 'Viết MỞ BÀI (2 câu) cho từng đề sau (3 mở bài, mỗi cái 2 câu, tổng 10 phút):\n1) “More and more people are choosing to work from home. Is this a positive or negative development?”\n2) “Some people believe that university education should be free for all students. To what extent do you agree?”\n3) “Plastic waste is a serious problem. What are the causes and what can be done?”', min: 10, words: 90, tips: ['Mỗi mở bài: paraphrase + lập trường/dự báo', 'Không chép cụm 4 từ liền của đề'] },
      check: ['Mở bài của tôi không chép nguyên đề', 'Câu 2 nêu rõ lập trường hoặc dự báo', 'Tôi dùng ít nhất 2 kỹ thuật paraphrase']
    },

    /* ---- chưa soạn (sắp có) ---- */
    { n: 7, part: 'B', title: 'Thân bài: câu chủ đề và mạch đoạn', sub: 'Một đoạn một ý' },
    { n: 8, part: 'B', title: 'Kết bài ngắn mà chắc', sub: 'Khép lại không thêm ý mới' },
    { n: 9, part: 'B', title: 'Coherence: tham chiếu, thay thế, từ nối đúng chỗ', sub: 'Mạch không chỉ nhờ từ nối' },
    { n: 10, part: 'B', title: 'Từ vựng học thuật và collocation', sub: 'Chính xác hơn là hiếm hơn' },
    { n: 11, part: 'B', title: 'Ngữ pháp band 7: câu phức chính xác', sub: 'Mệnh đề quan hệ, nhượng bộ, bị động' },
    { n: 12, part: 'B', title: 'Dạng Opinion: agree/disagree', sub: 'Bài hoàn chỉnh + chấm' },
    { n: 13, part: 'B', title: 'Dạng Discussion: hai quan điểm + ý kiến', sub: 'Bài hoàn chỉnh + chấm' },
    { n: 14, part: 'B', title: 'Dạng Problem–Solution', sub: 'Vấn đề và giải pháp khớp nhau' },
    { n: 15, part: 'B', title: 'Dạng Advantages–Disadvantages', sub: 'Outweigh: so sánh và kết luận' },
    { n: 16, part: 'B', title: 'Dạng hai câu hỏi và dạng lai', sub: 'Trả lời đủ mọi phần' },
    { n: 17, part: 'C', title: 'Task 1: Overview — linh hồn của bài', sub: 'Chọn đặc điểm chính' },
    { n: 18, part: 'C', title: 'Task 1: Line & bar chart', sub: 'Xu hướng và so sánh' },
    { n: 19, part: 'C', title: 'Task 1: Pie chart & bảng số', sub: 'Tỷ lệ và nhóm số liệu' },
    { n: 20, part: 'C', title: 'Task 1: Process', sub: 'Mô tả quy trình bị động' },
    { n: 21, part: 'C', title: 'Task 1: Map', sub: 'Thay đổi theo thời gian, vị trí' },
    { n: 22, part: 'D', title: 'Thi thử 1 (Task 1 + Task 2, 60 phút)', sub: 'Có đồng hồ' },
    { n: 23, part: 'D', title: 'Thi thử 2', sub: 'Có đồng hồ' },
    { n: 24, part: 'D', title: 'Thi thử 3', sub: 'Có đồng hồ' },
    { n: 25, part: 'D', title: 'Thi thử 4', sub: 'Có đồng hồ' },
    { n: 26, part: 'D', title: 'Thi thử cuối + so với bài chẩn đoán', sub: 'Đo tiến bộ' }
  ]
};
