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

/* ---- BỔ SUNG: thêm ví dụ trong bài giảng (lecEx), thêm bài mẫu (more), thêm bài tập (drills), đề dự phòng (alt) ---- */
IELTS_WRITING.extra = {
  1: {
    lecEx: {
      0: [
        { m: '❌', s: 'Technology is good. It helps people a lot.', n: 'TR: ý đúng nhưng không giải thích, không ví dụ.' },
        { m: '✅', s: 'Technology benefits remote workers because video calls replace costly business trips.', n: 'TR: có cơ chế (thay chuyến công tác) và đối tượng cụ thể.' },
        { m: '❌', s: 'Firstly, cars pollute. Secondly, buses are cheap. Thirdly, trains are fast.', n: 'CC: ba câu rời nhau, chỉ có số thứ tự.' },
        { m: '✅', s: 'Cars pollute heavily; by contrast, a bus carrying forty passengers cuts emissions per person, which also keeps fares low.', n: 'CC: đối chiếu (by contrast) + “which” nối ý trước với ý sau.' },
        { m: '❌', s: 'Students should make a research before they do a conclusion.', n: 'LR: sai collocation (make a research, do a conclusion).' },
        { m: '✅', s: 'Students should carry out research before they draw a conclusion.', n: 'LR: collocation đúng.' },
        { m: '❌', s: 'Although it is expensive, but many people buy it.', n: 'GRA: Although và but không đi cùng nhau.' },
        { m: '✅', s: 'Although it is expensive, many people buy it.', n: 'GRA: câu phức chính xác.' }
      ],
      2: [
        { m: '6.5', s: 'A lot of people think it is very important.', n: 'Vốn từ an toàn, lặp, mơ hồ.' },
        { m: '7.5', s: 'A significant proportion of the population regards it as crucial.', n: 'Cụm danh từ học thuật + từ chính xác.' },
        { m: '6.5', s: 'This has a bad effect on young people.', n: 'Chung chung.' },
        { m: '7.5', s: 'This has a detrimental effect on adolescents, who are more susceptible to peer pressure.', n: 'Từ chính xác + mệnh đề quan hệ giải thích.' }
      ]
    },
    more: [
      { label: 'Ví dụ 2 — chủ đề giáo dục', text: ['Band ≈ 6: Education is very important. Students should study hard. If they study hard they will get a good job.', 'Band ≈ 7.5: Education matters chiefly because it widens career options: a graduate who has acquired specialised skills can apply for roles that are closed to school-leavers, which in turn raises lifetime earnings.'], note: 'Bản 7.5 có cơ chế (kỹ năng → vị trí → thu nhập) thay vì ba câu khẳng định.' },
      { label: 'Ví dụ 3 — chủ đề môi trường', text: ['Band ≈ 6: Pollution is a big problem. The government must do something. People should use bicycle more.', 'Band ≈ 7.5: Although individuals can reduce emissions by cycling, meaningful change depends on policy, such as taxes on fuel that make cleaner alternatives financially attractive.'], note: 'Bản 7.5 dùng nhượng bộ (Although…) và nêu giải pháp cụ thể.' },
      { label: 'Ví dụ 4 — chủ đề sức khoẻ', text: ['Band ≈ 6: Many people are fat now. This is because fast food. Fast food is not healthy for body.', 'Band ≈ 7.5: Rising obesity rates are largely attributable to the widespread availability of cheap, calorie-dense food, which makes unhealthy choices the path of least resistance for busy families.'], note: 'Bản 7.5: cụm “attributable to”, tính từ ghép, mệnh đề quan hệ; không lỗi mạo từ/số nhiều.' }
    ],
    drills: [
      { t: 'mcq', q: 'Nhận xét: “Bạn viết Technology are useful và many informations.” Thuộc tiêu chí nào?', o: ['Task Response', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'], a: 3, why: 'Hoà hợp chủ–vị và danh từ không đếm được (information) là độ chính xác ngữ pháp.' },
      { t: 'mcq', q: 'Nhận xét: “Bạn mở bài đồng ý nhưng kết bài lại phản đối.” Thuộc tiêu chí nào?', o: ['Task Response', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'], a: 0, why: 'Lập trường không nhất quán là lỗi TR.' },
      { t: 'mcq', q: 'Câu nào thể hiện dấu hiệu band 7+ rõ nhất về LR?', o: ['The thing is very good for everyone.', 'The policy has alleviated congestion in the city centre.', 'The policy makes a lot of good things.', 'The policy is so so useful.'], a: 1, why: 'Alleviate congestion là collocation học thuật, chính xác.' },
      { t: 'mcq', q: 'Bạn viết 230 chữ cho Task 2. Hậu quả chính?', o: ['Không ảnh hưởng', 'Bị trừ ở Task Response vì thiếu chữ', 'Bị trừ ở GRA', 'Bị trượt tự động'], a: 1, why: 'Dưới 250 chữ bị trừ điểm TR; càng thiếu càng bị trừ nhiều.' },
      { t: 'mcq', q: 'Muốn nâng CC từ 6 lên 7, việc nào đáng làm nhất?', o: ['Thêm thật nhiều Moreover/Furthermore', 'Làm cho câu sau tiếp ý câu trước (tham chiếu this/such, which…)', 'Chia thật nhiều đoạn ngắn', 'Dùng từ nối dài'], a: 1, why: 'Mạch ý tự nhiên quan trọng hơn số lượng từ nối.' }
    ],
    alt: ['Write about the following topic: Some people say that learning a foreign language is a waste of time because technology can translate for us. To what extent do you agree or disagree?']
  },
  2: {
    lecEx: {
      0: [
        { m: '📋', s: 'Bản đồ lỗi mẫu (người band ≈ 6.5): ① thiếu mạo từ a/the (6 chỗ) ② lặp “important” (5 lần) ③ ví dụ chung chung ở thân bài 2 ④ kết bài đổi lập trường.', n: 'Sau chẩn đoán, bạn nên có một danh sách tương tự.' },
        { m: '💡', s: 'Đọc lại bài sau 24 giờ, gạch chân câu nào bạn không chắc đúng — đó thường là lỗi thật.', n: 'Mắt “mới” bắt lỗi tốt hơn ngay sau khi viết.' },
        { m: '⏱', s: 'Chia giờ gợi ý: 0–5’ đọc đề + dàn ý · 5–35’ viết · 35–40’ soát (mạo từ, thì, số nhiều, chính tả).', n: 'Nếu quá 35 phút mà chưa viết kết bài, viết kết bài 1 câu rồi soát.' }
      ]
    },
    more: [
      { label: 'Ví dụ — một bài mở bài band ≈ 6', text: ['Nowadays, public transport and roads are very important for countries. Some people think government should spend money for public transport than roads. I agree with this opinion.'], note: 'Lỗi: chép đề, thiếu the, “for…than”, lập trường chung chung. Đây là dạng “đầu bài” thường gặp ở người band 6.' },
      { label: 'Ví dụ — mở bài tốt hơn cho cùng đề', text: ['There is an ongoing debate about whether public funds should be channelled into bus and rail services or into the road network. I largely agree with prioritising public transport, as it serves more people at a lower environmental cost.'], note: 'Paraphrase tốt + lập trường có lý do.' }
    ],
    drills: [
      { t: 'mcq', q: 'Trong bài chẩn đoán, điều nào KHÔNG nên làm?', o: ['Bấm giờ 40 phút', 'Tra từ điển khi bí từ', 'Viết ít nhất 250 chữ', 'Soát lỗi 3–5 phút cuối'], a: 1, why: 'Chẩn đoán phải mô phỏng thi thật; tra từ điển làm sai điểm xuất phát.' },
      { t: 'mcq', q: 'Điểm AI chấm bài chẩn đoán nên được dùng thế nào?', o: ['Con số chính xác như điểm thi', 'Ước lượng + danh sách lỗi để chọn bài học', 'Bỏ qua điểm, chỉ đọc lỗi', 'So với người khác'], a: 1, why: 'Dùng làm điểm xuất phát và định hướng, nhìn xu hướng qua nhiều bài.' },
      { t: 'mcq', q: 'Sau chẩn đoán, bạn có 3 lỗi mạo từ và 1 lỗi lạc ý. Ưu tiên sửa gì trước?', o: ['Lạc ý (TR) vì ảnh hưởng lớn nhất', 'Mạo từ vì dễ nhất', 'Cả hai không quan trọng', 'Từ vựng'], a: 0, why: 'Lạc ý/thiếu đáp ứng đề kéo giới hạn điểm TR; sửa trước rồi mới mài ngữ pháp nhỏ.' }
    ],
    alt: ['Some people think that children should start learning a foreign language at primary school. Others believe it is better to wait until secondary school. Discuss both views and give your own opinion.', 'Many cities are becoming more crowded. What problems does this cause, and what can be done to solve them?']
  },
  3: {
    lecEx: {
      0: [
        { m: '1', s: 'Opinion: “To what extent do you agree?” → mở bài: I largely agree…', n: 'Phải có lập trường rõ.' },
        { m: '2', s: 'Discussion: “Discuss both views and give your opinion.” → thân 1 quan điểm A, thân 2 quan điểm B, ý kiến riêng ở mở/kết.', n: 'Đừng bỏ ý kiến riêng.' },
        { m: '3', s: 'Problem–Solution: “What problems…? What can be done?” → thân 1 vấn đề, thân 2 giải pháp.', n: 'Giải pháp bám vào vấn đề.' },
        { m: '4', s: 'Advantages–Disadvantages: “Do the advantages outweigh the disadvantages?” → kết luận bên nào nặng hơn.', n: 'Outweigh = phải so sánh.' },
        { m: '5', s: 'Two-part: “Why is this happening? Is it a positive or negative development?” → thân 1 trả lời câu 1, thân 2 trả lời câu 2.', n: 'Đếm số dấu hỏi.' }
      ],
      1: [
        { m: '🖍', s: 'Đề: “Some people think that museums should be free…” → topic words: museums, free · limiting: for everyone · instruction: to what extent agree.', n: 'Gạch ba loại từ khoá.' },
        { m: '🖍', s: 'Đề: “Teenagers who spend a lot of time online…” → limiting: teenagers (không viết về mọi lứa tuổi).', n: 'Từ giới hạn là bẫy lạc đề.' }
      ]
    },
    more: [
      { label: 'Dàn ý mẫu 2 — Problem–Solution', text: ['Đề: Many cities suffer from heavy traffic. What problems does this cause and what can be done?', 'Dạng: Problem–Solution.', 'Thân 1 (vấn đề): mất thời gian → công nhân đi làm muộn, giảm năng suất; ô nhiễm không khí → bệnh hô hấp ở trẻ em quanh trường học.', 'Thân 2 (giải pháp): phí vào trung tâm (congestion charge) → giảm xe; tàu điện/buýt nhanh → thay thế xe cá nhân; ví dụ: thành phố có làn buýt riêng.', 'Kết: vấn đề lớn nhưng có thể giảm nếu kết hợp chính sách giá và đầu tư giao thông công cộng.'], note: 'Giải pháp ứng với từng vấn đề (xe nhiều → phí; thời gian → tàu nhanh).' },
      { label: 'Dàn ý mẫu 3 — Advantages–Disadvantages', text: ['Đề: Working from home is becoming common. Do the advantages outweigh the disadvantages?', 'Lập trường: advantages outweigh (nhẹ).', 'Thân 1 (lợi): bỏ thời gian đi lại → thêm giờ nghỉ/làm; linh hoạt cho cha mẹ có con nhỏ.', 'Thân 2 (hại): cô lập, khó tách công việc – nghỉ ngơi → nhưng có thể khắc phục bằng lịch họp và ngày làm tại văn phòng.', 'Kết: lợi ích lớn hơn nếu công ty có chính sách hỗ trợ.'], note: 'Có kết luận so sánh; hại không bị bỏ qua.' },
      { label: 'Dàn ý mẫu 4 — Two-part question', text: ['Đề: More people are choosing to live alone. Why is this happening? Is it a positive or negative development?', 'Thân 1 (why): thu nhập tăng, hôn nhân muộn, đô thị hoá → ví dụ: người trẻ chuyển lên thành phố làm việc.', 'Thân 2 (đánh giá): chọn “mixed leaning negative”: độc lập nhưng cô đơn, chi phí nhà ở cao hơn; ví dụ: người cao tuổi sống một mình thiếu hỗ trợ.', 'Kết: nhắc lại đánh giá.'], note: 'Mỗi dấu hỏi một thân bài.' }
    ],
    drills: [
      { t: 'mcq', q: 'Đề: “Why do some people prefer to live in the countryside? Is this a positive or negative trend?” Cần mấy phần trả lời?', o: ['1', '2', '3', '4'], a: 1, why: 'Hai câu hỏi → hai phần (lí do + đánh giá).' },
      { t: 'mcq', q: 'Đề: “Some think that homework should be banned. To what extent do you agree?” Dàn ý nào phù hợp?', o: ['Chỉ nói lợi ích bài tập', 'Lập trường rõ + 2 thân bài ủng hộ/giải thích + kết nhất quán', 'Chỉ mô tả bài tập là gì', 'Liệt kê 5 ý ngắn'], a: 1, why: 'Dạng Opinion cần lập trường và ý triển khai.' },
      { t: 'mcq', q: 'Từ nào trong đề “Governments should spend more on public libraries in small towns” là từ giới hạn?', o: ['spend', 'public libraries in small towns', 'governments', 'more'], a: 1, why: 'Bàn về thư viện công ở thị trấn nhỏ — bàn thành phố lớn là lạc đề.' },
      { t: 'mcq', q: 'Bạn có 40 phút. Phân bổ nào hợp lý?', o: ['0’ lập ý – 40’ viết', '5’ lập dàn ý – 30’ viết – 5’ soát', '15’ lập ý – 20’ viết – 5’ soát', 'Viết 20’, soát 20’'], a: 1, why: 'Dàn ý 5’ giúp không cạn ý; soát 5’ bắt lỗi mạo từ/thì.' },
      { t: 'mcq', q: 'Dàn ý tốt cho mỗi thân bài gồm gì?', o: ['Chỉ ý chính', 'Ý chính + giải thích + ví dụ cụ thể', 'Chỉ ví dụ', 'Chỉ từ nối'], a: 1, why: 'Mỗi thân bài cần đủ ba phần để khi viết không bị cạn.' }
    ],
    alt: ['Some people think that the government should provide free healthcare to everyone, while others think individuals should pay for their own treatment. Discuss both views and give your own opinion.\n\nChỉ lập DÀN Ý (≤ 120 chữ).', 'In many countries, more young people are choosing to start their own businesses rather than work for others. What are the reasons and is this a positive development?\n\nChỉ lập DÀN Ý (≤ 120 chữ).']
  },
  4: {
    lecEx: {
      0: [
        { m: '❌', s: 'Intro: “I agree…” → Body: “but the opposite is also correct” → Conclusion: “So it depends.”', n: 'Lập trường trôi: người chấm không biết bạn nghĩ gì.' },
        { m: '✅', s: 'Intro: “I largely agree…” → Body 2 nhượng bộ ngắn → Conclusion: “Overall, I remain convinced that…”', n: 'Nhất quán.' },
        { m: '❌', s: 'Đề hỏi “causes and solutions” nhưng bài chỉ có 2 đoạn về nguyên nhân.', n: 'Bỏ sót một phần của đề.' },
        { m: '✅', s: 'Thân 1: nguyên nhân (a, b). Thân 2: giải pháp tương ứng (a→ giải pháp 1, b→ giải pháp 2).', n: 'Đủ phần và khớp nhau.' }
      ],
      1: [
        { m: '✅', s: 'Although some argue that X, I believe Y matters more because…', n: 'Nhượng bộ trong một câu.' },
        { m: '✅', s: 'It is true that X can sometimes help; nevertheless, the long-term costs outweigh these benefits.', n: 'Thừa nhận → phản bác.' },
        { m: '✅', s: 'While X has certain merits, I contend that…', n: 'Cấu trúc While… tương phản.' }
      ]
    },
    more: [
      { label: 'Ví dụ: kết bài lệch vs kết bài chuẩn', text: ['Đề: “Tourism does more harm than good to local communities. Do you agree?” Mở: I strongly agree.', '❌ Kết: In conclusion, tourism has both benefits and harms, so it is difficult to say.', '✅ Kết: In conclusion, despite the revenue it brings, tourism damages local culture and the environment, so I remain convinced that its harms outweigh its benefits.'], note: 'Kết bài lặp lại lập trường bằng lời khác.' },
      { label: 'Ví dụ: ý chung chung vs ý có cơ chế', text: ['❌ Social media is bad because it wastes time.', '✅ Social media is harmful because endless feeds are designed to keep users scrolling, which cuts into the hours teenagers would otherwise spend on homework or sleep.'], note: 'Có cơ chế (thiết kế cuộn vô hạn) và hệ quả cụ thể.' },
      { label: 'Ví dụ: đủ phần cho đề hai câu hỏi', text: ['Đề: “Why do people migrate to cities? Is it a positive development?”', '✅ Thân 1: lý do (việc làm, giáo dục) + ví dụ. Thân 2: đánh giá (cơ hội nhưng gây quá tải nhà ở) + ví dụ. Kết: đánh giá rõ.'], note: 'Mỗi câu hỏi có đoạn riêng.' }
    ],
    drills: [
      { t: 'mcq', q: 'Câu nhượng bộ nào đúng cách?', o: ['Although some say X, I agree with them.', 'Although some say X, I believe Y because …', 'Some say X. I say X too.', 'X is good and bad.'], a: 1, why: 'Nhượng bộ rồi dẫn tới lập trường của bạn.' },
      { t: 'mcq', q: 'Đề Opinion nhưng bạn chọn “partly agree”. Điều kiện để vẫn đạt TR cao?', o: ['Không cần nói rõ phần nào', 'Nói rõ đồng ý phần nào, không đồng ý phần nào, và giữ nhất quán', 'Chỉ nói cả hai đều đúng', 'Đổi ý ở kết bài'], a: 1, why: 'Partly agree cần xác định rõ ranh giới.' },
      { t: 'mcq', q: 'Đoạn thân bài nào đáp ứng TR tốt hơn?', o: ['Many people like tourism. It is popular.', 'Tourism creates seasonal jobs, yet these are often low-paid, which means locals gain little long-term security.', 'Tourism is very very important.', 'There are many tourists.'], a: 1, why: 'Có cơ chế và hệ quả.' },
      { t: 'mcq', q: 'Kiểm tra cuối bài để chắc lập trường nhất quán?', o: ['Đếm từ nối', 'Đọc câu đầu và câu cuối bài', 'Kiểm tra chính tả', 'Đếm đoạn'], a: 1, why: 'So sánh lập trường mở và kết.' },
      { t: 'mcq', q: 'Đề: “Discuss both views and give your opinion.” Bạn quên ý kiến riêng. Lỗi này thuộc?', o: ['CC', 'TR', 'LR', 'GRA'], a: 1, why: 'Bỏ sót một phần của đề = TR.' }
    ],
    alt: ['Some people believe that university education should be free for all students. Others think students should pay. Discuss both views and give your own opinion.\n\nChỉ viết MỞ BÀI + MỘT THÂN BÀI (≈150 chữ).', 'Governments should ban all advertising aimed at children. To what extent do you agree?\n\nChỉ viết MỞ BÀI + MỘT THÂN BÀI (≈150 chữ).']
  },
  5: {
    lecEx: {
      0: [
        { m: 'Claim', s: 'Remote work benefits parents of young children.', n: 'Hẹp, một ý.' },
        { m: 'Reason', s: 'Because it removes the daily commute, parents can be home when children return from school.', n: 'Cơ chế vì sao.' },
        { m: 'Example', s: 'A mother who once spent two hours travelling can now cook dinner and help with homework before evening.', n: 'Tình huống cụ thể.' },
        { m: 'Link', s: 'Consequently, flexible working supports both family life and productivity.', n: 'Nối về lập trường.' }
      ],
      1: [
        { m: 'Cấp 1', s: 'Exercise is good.', n: '' },
        { m: 'Cấp 2', s: 'Exercise is good because it keeps people healthy.', n: '' },
        { m: 'Cấp 3', s: 'Exercise is beneficial because regular activity strengthens the heart, which lowers the risk of illnesses that would otherwise cost workers months of lost income.', n: 'Có chuỗi nhân quả.' }
      ],
      2: [
        { m: '❌', s: 'For example, in many countries, many people have this problem.', n: 'Quá rộng.' },
        { m: '✅', s: 'For instance, a delivery driver working twelve-hour shifts is far more likely to make mistakes.', n: 'Có đối tượng và hậu quả.' }
      ]
    },
    more: [
      { label: 'Đoạn mẫu 2 — chủ đề giáo dục', text: ['One advantage of studying abroad is exposure to different teaching styles. Students who attend lectures in a new country often find that classes emphasise discussion rather than memorisation, which trains them to defend their views with evidence. A graduate returning from such a programme is therefore better prepared for roles that require independent thinking. For this reason, overseas study can be a worthwhile investment.'], note: 'Claim → Reason → Example (graduate) → Link.' },
      { label: 'Đoạn mẫu 3 — chủ đề công nghệ', text: ['Automation poses a real risk to routine jobs. Machines can perform repetitive tasks faster and without wages, so employers have a financial incentive to replace staff. In a factory that installs robotic assembly lines, dozens of workers may lose their positions within months. Unless retraining is offered, these workers face prolonged unemployment.'], note: 'Có cơ chế (không lương) + ví dụ nhà máy + hệ quả.' },
      { label: 'Đoạn mẫu 4 — chủ đề môi trường', text: ['Taxes on plastic bags change shopper behaviour quickly. Because a small charge makes each bag visible as a cost, customers start bringing their own. After a supermarket chain introduces a five-pence fee, bag use usually falls sharply. Hence, modest financial incentives can achieve what appeals to conscience often cannot.'], note: 'Giải thích tâm lý (chi phí hữu hình) + ví dụ siêu thị.' }
    ],
    drills: [
      { t: 'mcq', q: 'Câu nào là Claim tốt (hẹp, một ý)?', o: ['Technology is everything.', 'Online learning benefits adults with full-time jobs.', 'Many things are good.', 'People like it.'], a: 1, why: 'Claim hẹp, có đối tượng.' },
      { t: 'mcq', q: 'Chọn câu Reason phù hợp cho claim “Cycling reduces traffic.”', o: ['Because cycling is a thing.', 'Because one bicycle takes up far less road space than a car.', 'Because many people cycle.', 'Because it is popular.'], a: 1, why: 'Cơ chế: chiếm ít diện tích đường.' },
      { t: 'mcq', q: 'Ví dụ nào không nên dùng?', o: ['A nurse working night shifts…', 'According to a 2023 survey, 87.3% of people…', 'A student who commutes two hours…', 'A small café owner who…'], a: 1, why: 'Số liệu cụ thể bịa ra nghe giả; dùng tình huống thay vì số liệu giả.' },
      { t: 'mcq', q: 'Câu Link nào hợp lý?', o: ['In addition, many other things exist.', 'This is why investment in training is essential.', 'Moreover, money is money.', 'For example, X.'], a: 1, why: 'Link nối về lập trường.' },
      { t: 'mcq', q: 'Một đoạn thân bài band 7 thường dài khoảng?', o: ['20–40 chữ', '100–150 chữ', '300 chữ', '1 câu'], a: 1, why: 'Đủ để giải thích và có ví dụ, nhưng không dài lê thê.' }
    ],
    alt: ['Some people say that cities should build more parks and green spaces instead of more shopping centres. To what extent do you agree?\n\nViết MỘT thân bài (120–150 chữ) đủ Claim–Reason–Example–Link.', 'The use of smartphones has made people less sociable. Do you agree or disagree?\n\nViết MỘT thân bài (120–150 chữ) đủ Claim–Reason–Example–Link.']
  },
  6: {
    lecEx: {
      0: [
        { m: '✅', s: 'It is often argued that remote work offers more benefits than drawbacks. I largely agree, since it saves time and widens job opportunities.', n: 'Paraphrase + lập trường.' },
        { m: '✅', s: 'This essay will examine why plastic waste has grown so rapidly and which measures could curb it.', n: 'Dự báo cho đề Problem–Solution.' },
        { m: '❌', s: 'Since the beginning of time, human beings have always…', n: 'Mở rộng vô nghĩa.' }
      ],
      1: [
        { m: 'Đồng nghĩa', s: 'rapidly increasing → soaring, growing swiftly', n: 'Cẩn thận sắc thái.' },
        { m: 'Đổi cấu trúc', s: 'Some people think that A should B → There is a view that A ought to B', n: '' },
        { m: 'Đổi từ loại', s: 'The government should invest more → Greater government investment is needed', n: 'Động từ → danh từ.' },
        { m: 'Đổi chủ ngữ', s: 'Children spend too much time online → Too much of children’s time is spent online', n: 'Chủ động → bị động.' }
      ]
    },
    more: [
      { label: 'Mở bài mẫu 2 — Opinion', text: ['Đề: Governments should ban single-use plastics. To what extent do you agree?', 'Mẫu: A growing number of people call for an outright prohibition on disposable plastic items. I am largely in favour of such a ban, provided that affordable alternatives are available.'], note: 'Paraphrase: “ban” → “prohibition”; lập trường có điều kiện.' },
      { label: 'Mở bài mẫu 3 — Discussion', text: ['Đề: Some think prison is the best punishment, others favour community service. Discuss both views and give your opinion.', 'Mẫu: Opinions differ on whether offenders should be imprisoned or required to serve their communities. This essay will consider both approaches before arguing that community service is often more constructive.'], note: 'Có dự báo + ý kiến riêng.' },
      { label: 'Mở bài mẫu 4 — Problem–Solution', text: ['Đề: Many people struggle to find affordable housing. What problems does this cause and what can be done?', 'Mẫu: The rising cost of housing has put home ownership out of reach for many families. This essay will outline the consequences of this trend and suggest practical measures to address it.'], note: 'Dự báo hai phần.' },
      { label: 'Mở bài mẫu 5 — Advantages–Disadvantages', text: ['Đề: More people work from home. Do the advantages outweigh the disadvantages?', 'Mẫu: Working remotely has become increasingly common in recent years. Although it brings notable drawbacks, I believe its advantages are more significant.'], note: 'Nêu kết luận ngay (advantages outweigh).' }
    ],
    drills: [
      { t: 'mcq', q: 'Paraphrase đúng cho “People spend too much money on entertainment”?', o: ['People spend too much money on entertainment.', 'A disproportionate share of income is devoted to leisure activities.', 'Money spent entertainment too many.', 'Entertainment spends people money.'], a: 1, why: 'Đổi cấu trúc + đồng nghĩa, đúng ngữ pháp.' },
      { t: 'mcq', q: 'Câu nào là mở bài tốt cho đề Discussion?', o: ['Everyone has an opinion.', 'Opinions differ on X; this essay will discuss both views before giving my own.', 'I will talk about X.', 'X is very important.'], a: 1, why: 'Có paraphrase và dự báo.' },
      { t: 'mcq', q: 'Từ “nowadays” mở bài thường được xem là?', o: ['Rất hay', 'Quá phổ biến, nên tránh lặp', 'Sai ngữ pháp', 'Bắt buộc'], a: 1, why: 'Nowadays không sai nhưng mòn; chọn cách mở trực tiếp hơn.' },
      { t: 'mcq', q: 'Mở bài nên dài khoảng?', o: ['1 từ', '2–3 câu', '10 câu', '1 đoạn dài 150 chữ'], a: 1, why: '2–3 câu: paraphrase + lập trường/dự báo.' },
      { t: 'mcq', q: 'Đổi “young people” thành nào hợp lý?', o: ['youngsters hoặc the younger generation', 'peoples young', 'young peoples', 'young person group'], a: 0, why: 'Hai cụm đồng nghĩa tự nhiên; các cụm còn lại sai ngữ pháp.' }
    ],
    alt: ['Viết MỞ BÀI (2 câu) cho từng đề:\n1) “Many people believe that the best way to learn is through practical experience rather than classroom study. Do you agree?”\n2) “In many countries, the number of older people is rising. What problems will this cause and how can they be solved?”\n3) “Some argue that celebrities have too much influence on young people. Is this a positive or negative development?”']
  }
};

/* ---- BÀI 7–10 (soạn đầy đủ, nội dung nhúng trực tiếp) ---- */
[
  { n: 7, part: 'B', title: 'Thân bài: câu chủ đề và mạch đoạn', sub: 'Một đoạn — một ý — một hướng đi',
    goal: ['Viết câu chủ đề (topic sentence) hẹp, nói được ý chính của đoạn', 'Giữ mạch đoạn: mọi câu phục vụ câu chủ đề', 'Phát hiện và bỏ câu “lạc đoạn”'],
    lec: [
      { h: 'Câu chủ đề làm gì?', p: ['Câu chủ đề (topic sentence) đứng **đầu đoạn** và nói ý chính bằng một mệnh đề rõ, đủ hẹp để triển khai trong 100–150 chữ. Người chấm đọc lướt câu đầu mỗi đoạn để nắm bài của bạn; nếu các câu chủ đề đọc nối lại thành một lập luận, CC và TR đều lên.', 'Công thức: **[chủ đề] + [hướng nhận định]** — ví dụ: *Remote work benefits parents of young children.* (chủ đề: remote work; nhận định: có lợi cho cha mẹ con nhỏ).', 'Tránh câu chủ đề quá rộng (*Technology has many effects.*), quá hẹp như một ví dụ (*My cousin works from home.*), hoặc câu hỏi.'],
        ex: [
          { m: '❌', s: 'Technology has many effects on society.', n: 'Quá rộng — không biết đoạn sẽ nói gì.' },
          { m: '✅', s: 'Online banking has made routine errands far quicker for people with demanding jobs.', n: 'Hẹp, có hướng nhận định.' },
          { m: '❌', s: 'My uncle uses online banking every day.', n: 'Quá hẹp — đây là ví dụ, không phải ý chính.' },
          { m: '✅', s: 'A second reason to support cycling lanes is their effect on public health.', n: 'Câu chủ đề có dẫn lối (second reason) + ý chính.' }
        ] },
      { h: 'Mạch đoạn: mọi câu phải “phục vụ” câu chủ đề', p: ['Sau câu chủ đề, mỗi câu làm một việc: giải thích, đưa ví dụ, nêu hệ quả hoặc nhượng bộ. Sau khi viết, kiểm tra từng câu: *“Câu này giúp chứng minh câu chủ đề không?”* Nếu không, bỏ hoặc chuyển đoạn khác.', 'Mỗi đoạn **một ý chính**. Nếu thấy mình viết “Another point is…” giữa đoạn, hãy tách đoạn mới. Dấu hiệu đoạn quá tải: dài hơn ~170 chữ, hoặc có hai câu “ý mới” độc lập.'],
        ex: [
          { m: '❌', s: 'Cycling is healthy. Cars are expensive. Many cities have parks. I like green spaces.', n: 'Bốn câu bốn ý, không câu nào phục vụ câu nào.' },
          { m: '✅', s: 'Cycling improves public health. Regular riding strengthens the heart, which lowers the risk of illnesses. A commuter who cycles to work gets daily exercise without extra time. Consequently, cities with bike lanes tend to have healthier residents.', n: 'Các câu cùng phục vụ một ý.' }
        ] },
      { h: 'Ba kiểu mở đoạn dùng được ngay', p: ['**Nêu lý do:** *A key reason why… is that…* · **Dẫn thứ tự không cơ học:** *Another factor worth considering is…* · **Đối lập:** *Critics, however, argue that…*', 'Dùng đa dạng, đừng lặp First/Second/Third như một công thức.'],
        ex: [
          { m: '✅', s: 'A key reason why public libraries remain valuable is that they offer free access to resources.', n: 'Nêu lý do.' },
          { m: '✅', s: 'Another factor worth considering is the effect on local businesses.', n: 'Dẫn ý tiếp theo tự nhiên.' },
          { m: '✅', s: 'Critics, however, argue that free entry places a heavy burden on taxpayers.', n: 'Mở đoạn nhượng bộ/đối lập.' }
        ] }
    ],
    sample: { prompt: 'Some people believe that cities should build more cycling lanes. To what extent do you agree?',
      versions: [
        { label: 'Đoạn lạc mạch', band: 'CC ≈ 5.5', text: ['Cycling is healthy. Many cities are crowded. The government should spend money on roads too. My friend has a bicycle and he likes it. Pollution is also a problem in the world.'] },
        { label: 'Đoạn có câu chủ đề và mạch', band: 'CC ≈ 7.5', text: ['A strong argument for expanding cycling lanes is their contribution to public health. Riders who commute by bike get regular exercise built into their day, which lowers the risk of heart disease and obesity. A teacher who swaps a thirty-minute drive for a protected cycle route, for instance, gains physical activity without giving up any free time. Consequently, cycling infrastructure can reduce long-term healthcare costs as well as congestion.'] }
      ],
      notes: [{ q: 'A strong argument for expanding cycling lanes is their contribution to public health.', n: 'Câu chủ đề hẹp: chỉ nói về sức khoẻ.' }, { q: 'which lowers the risk of heart disease and obesity', n: 'Mệnh đề which giải thích hệ quả, nối mạch.' }, { q: 'a teacher who swaps a thirty-minute drive', n: 'Ví dụ cụ thể phục vụ chính câu chủ đề.' }, { q: 'Consequently,', n: 'Câu cuối khép đoạn, nối về lập trường.' }] },
    more: [
      { label: 'Đoạn mẫu 2 — công nghệ trong lớp học', text: ['Digital tools allow teachers to adapt lessons to individual pupils. Software that tracks each learner’s mistakes can automatically assign extra practice on weak topics, so pupils who struggle with fractions are not left behind while others move ahead. In a class of thirty, a teacher could never provide this attention unaided. As a result, technology can narrow gaps in attainment that traditional teaching often widens.'], note: 'Câu chủ đề: “adapt lessons to individuals”. Mọi câu sau chứng minh nó.' },
      { label: 'Đoạn mẫu 3 — mở đoạn nhượng bộ', text: ['Critics, however, claim that remote work damages team spirit. It is true that casual conversations in corridors disappear, which can leave new employees feeling isolated. Nevertheless, regular video meetings and occasional office days can restore much of this contact, so the problem is manageable rather than decisive.'], note: 'Đoạn đối lập: thừa nhận (It is true…) → phản bác (Nevertheless…).' },
      { label: 'Đoạn mẫu 4 — lỗi hay gặp: nhồi hai ý', text: ['❌ Public transport reduces pollution. Also tickets are cheap for students. In addition buses are sometimes late. Therefore governments should invest.', '✅ Tách thành hai đoạn: (1) môi trường: giảm khí thải; (2) kinh tế: vé rẻ cho sinh viên. Bỏ câu “buses are sometimes late” hoặc đưa vào đoạn nhượng bộ.'], note: 'Một đoạn một ý chính.' }
    ],
    drills: [
      { t: 'mcq', q: 'Câu nào là câu chủ đề tốt?', o: ['Many things are changing.', 'Flexible working hours help employees balance family and career.', 'For example, Anna works from home.', 'Is working from home good?'], a: 1, why: 'Hẹp, nêu rõ ý chính, không phải ví dụ hay câu hỏi.' },
      { t: 'mcq', q: 'Câu nào là câu “lạc đoạn” trong đoạn về lợi ích sức khoẻ của đạp xe?', o: ['Riding strengthens the heart.', 'Regular exercise lowers the risk of disease.', 'Many countries have large populations.', 'Commuters get exercise without extra time.'], a: 2, why: 'Dân số đông không phục vụ ý “sức khoẻ”.' },
      { t: 'mcq', q: 'Đoạn thân bài lý tưởng có bao nhiêu ý chính?', o: ['Một', 'Hai', 'Ba trở lên', 'Không cần'], a: 0, why: 'Một đoạn một ý chính, được triển khai kỹ.' },
      { t: 'mcq', q: 'Câu mở đoạn nào tự nhiên hơn First/Second?', o: ['Firstly, firstly,…', 'Another factor worth considering is the cost to taxpayers.', 'Next point.', 'Then.'], a: 1, why: 'Dẫn ý nhưng không cơ học.' },
      { t: 'mcq', q: 'Dấu hiệu đoạn quá tải?', o: ['Có ví dụ', 'Có hai ý chính độc lập hoặc dài quá ~170 chữ', 'Có từ nối', 'Có câu chủ đề'], a: 1, why: 'Nên tách đoạn.' },
      { t: 'mcq', q: 'Câu nào quá hẹp để làm câu chủ đề?', o: ['Online learning suits adults with full-time jobs.', 'My brother studies online on Sundays.', 'Distance education offers flexibility.', 'Digital courses widen access.'], a: 1, why: 'Đây là ví dụ cá nhân, không phải ý chung.' },
      { t: 'mcq', q: 'Công thức câu chủ đề nào đúng?', o: ['Chủ đề + hướng nhận định', 'Chỉ chủ đề', 'Chỉ ví dụ', 'Chỉ từ nối'], a: 0, why: 'Phải có nhận định để người đọc biết bạn chứng minh điều gì.' },
      { t: 'rew', bad: 'Public parks are important. Many people go there. Cities are big.', ans: ['Public parks improve urban residents’ wellbeing by offering free green space for exercise and relaxation.'], why: 'Viết lại thành MỘT câu chủ đề hẹp có nhận định (wellbeing, free green space).' },
      { t: 'rew', bad: 'Another point is that my friend likes gyms.', ans: ['Another factor worth considering is the role of affordable gyms in encouraging regular exercise.'], why: 'Bỏ ví dụ cá nhân, thay bằng ý chung hẹp có dẫn lối.' }
    ],
    task: { kind: 't2part', prompt: 'Đề: “Some people think that governments should invest more in public libraries, while others think the money should be spent elsewhere. To what extent do you agree?”\n\nViết HAI thân bài (mỗi đoạn 90–120 chữ). Mỗi đoạn: câu chủ đề hẹp → giải thích → ví dụ. Hai đoạn hai ý khác nhau, KHÔNG dùng First/Second.', min: 25, words: 190, tips: ['Gạch câu chủ đề của hai đoạn trước, rồi mới viết', 'Kiểm từng câu: có phục vụ câu chủ đề không?'],
      alt: ['Some people think that museums and galleries should be free for everyone. To what extent do you agree?\n\nViết HAI thân bài (mỗi đoạn 90–120 chữ), mỗi đoạn một ý và có câu chủ đề hẹp.', 'Many people believe schools should teach practical life skills such as cooking and budgeting. Do you agree?\n\nViết HAI thân bài (mỗi đoạn 90–120 chữ), mỗi đoạn một ý và có câu chủ đề hẹp.'] },
    check: ['Câu đầu mỗi đoạn của tôi nói được ý chính', 'Không có câu “lạc đoạn”', 'Mỗi đoạn chỉ một ý chính, 90–150 chữ', 'Tôi không dùng First/Second/Third máy móc']
  },

  { n: 8, part: 'B', title: 'Kết bài ngắn mà chắc', sub: 'Khép lại, không thêm ý mới',
    goal: ['Viết kết bài 1–3 câu nhắc lại lập trường bằng lời khác', 'Biết 3 kiểu kết bài và khi nào dùng', 'Tránh 4 lỗi kết bài phổ biến'],
    lec: [
      { h: 'Kết bài làm gì', p: ['Kết bài (conclusion) **tóm lại lập trường** và hai lý do chính bằng cách diễn đạt khác với mở bài. Nó ngắn: 1–3 câu, khoảng 30–45 chữ.', 'Không thêm ý mới, không ví dụ mới, không xin lỗi (*I am not sure but…*) và không chép nguyên mở bài.'],
        ex: [
          { m: '✅', s: 'In conclusion, although some drawbacks exist, I firmly believe that free public libraries deliver greater benefits to society than alternative spending.', n: 'Nhắc lại lập trường, có nhượng bộ ngắn.' },
          { m: '❌', s: 'In conclusion, there is another important point: libraries also reduce crime in some cases.', n: 'Thêm ý mới vào kết bài.' },
          { m: '❌', s: 'In conclusion, I think that libraries should be free. This is my opinion. Thank you for reading.', n: 'Chép lập trường máy móc, thừa.' }
        ] },
      { h: 'Ba kiểu kết bài', p: ['**1) Tóm tắt lập trường + lý do:** *Overall, … because …* · **2) Nhượng bộ + khẳng định:** *While X has merits, Y is the stronger option.* · **3) Khuyến nghị/hệ quả (dùng cho Problem–Solution):** *Unless governments act, … ; therefore, a combined strategy is advisable.*', 'Chọn kiểu theo dạng đề: Opinion → (1) hoặc (2); Discussion → (2) + ý kiến riêng; Problem–Solution → (3); Advantages–Disadvantages → (2) với kết luận bên nào nặng hơn.'],
        ex: [
          { m: 'Opinion', s: 'Overall, I remain convinced that cycling lanes deserve priority because they improve health and reduce congestion.', n: 'Kiểu 1.' },
          { m: 'Discussion', s: 'While prison protects the public in the short term, rehabilitation is the more effective long-term answer.', n: 'Kiểu 2 + ý kiến riêng.' },
          { m: 'Problem–Solution', s: 'Unless governments invest in affordable housing, the problem will worsen; a mix of regulation and construction is therefore advisable.', n: 'Kiểu 3.' },
          { m: 'Adv–Disadv', s: 'On balance, the advantages of remote work outweigh its drawbacks, provided employers support staff.', n: 'Kết luận bên nặng hơn.' }
        ] },
      { h: 'Bốn lỗi kết bài', p: ['① thêm ý mới · ② đổi lập trường · ③ chép nguyên mở bài · ④ không có kết bài khi hết giờ (thà 1 câu còn hơn bỏ).', 'Mẹo thời gian: nếu còn 2 phút mà chưa có kết bài, viết một câu: *To sum up, [lập trường] because [lý do chính].*'],
        ex: [
          { m: '⏱', s: 'To sum up, I believe public transport should be prioritised because it serves more people and protects the environment.', n: 'Kết bài 1 câu dùng được khi hết giờ.' }
        ] }
    ],
    sample: { prompt: 'Some people think that governments should ban fast food advertising. To what extent do you agree?',
      versions: [
        { label: 'Kết bài yếu', band: '≈ 5.5', text: ['In conclusion, fast food advertising is bad but also good. Also there is another problem which is price. That is my opinion.'] },
        { label: 'Kết bài mạnh', band: '≈ 7.5', text: ['In conclusion, although a ban would restrict commercial freedom, I believe it is justified because advertising nudges children towards unhealthy eating, and the long-term health costs fall on society as a whole.'] }
      ],
      notes: [{ q: 'bad but also good', n: 'Không có lập trường.' }, { q: 'Also there is another problem which is price', n: 'Ý mới ở kết bài.' }, { q: 'although a ban would restrict commercial freedom, I believe it is justified because', n: 'Nhượng bộ ngắn → lập trường rõ → lý do chính.' }] },
    more: [
      { label: 'Kết bài mẫu — Opinion (disagree)', text: ['In conclusion, I disagree that homework should be abolished: when set in moderation, it consolidates classroom learning and builds study habits that students need at university.'], note: 'Một câu: lập trường + lý do.' },
      { label: 'Kết bài mẫu — Discussion', text: ['In summary, both private cars and public transport have a role to play; however, I believe cities should give priority to public transport, since it moves more people with less pollution.'], note: 'Có ý kiến riêng rõ.' },
      { label: 'Kết bài mẫu — Problem–Solution', text: ['Overall, rising rents are driven by limited supply and speculation; therefore, a combination of new construction and rent controls is the most realistic remedy.'], note: 'Tóm vấn đề + giải pháp.' },
      { label: 'Kết bài mẫu — Two-part', text: ['To conclude, more people live alone because they can afford to and want independence; while this brings freedom, I regard it as a mixed development because loneliness is a real risk.'], note: 'Trả lời cả hai câu hỏi.' }
    ],
    drills: [
      { t: 'mcq', q: 'Kết bài nên dài khoảng?', o: ['1 từ', '1–3 câu (~30–45 chữ)', '1 đoạn 150 chữ', 'Không cần'], a: 1, why: 'Ngắn gọn, chắc.' },
      { t: 'mcq', q: 'Điều KHÔNG nên làm ở kết bài?', o: ['Nhắc lại lập trường', 'Thêm ý hoàn toàn mới', 'Diễn đạt khác mở bài', 'Tóm hai lý do'], a: 1, why: 'Ý mới ở kết bài làm bài thiếu cân đối.' },
      { t: 'mcq', q: 'Kết bài tốt cho đề Problem–Solution?', o: ['Chỉ nêu vấn đề', 'Tóm vấn đề + giải pháp khuyến nghị', 'Nêu ví dụ mới', 'Hỏi người đọc'], a: 1, why: 'Kiểu 3: tóm + khuyến nghị.' },
      { t: 'mcq', q: 'Còn 2 phút mà chưa có kết bài. Làm gì?', o: ['Bỏ', 'Viết một câu To sum up…', 'Viết 5 câu', 'Sửa mở bài'], a: 1, why: 'Một câu còn hơn không.' },
      { t: 'mcq', q: 'Kết bài nào giữ đúng lập trường (mở bài: I disagree)?', o: ['Overall, I remain opposed because…', 'Overall, I now agree.', 'Overall, who knows.', 'Overall, many agree.'], a: 0, why: 'Nhất quán.' },
      { t: 'mcq', q: 'Kết bài nào KHÔNG nên?', o: ['In conclusion, I am not sure about my opinion.', 'To sum up, X is preferable because Y.', 'Overall, X outweighs Y.', 'On balance, X is better.'], a: 0, why: 'Không nên nói không chắc về lập trường.' },
      { t: 'rew', bad: 'In conclusion, I think free museums are good. Also another thing is parking.', ans: ['In conclusion, I believe museums should be free because open access benefits education and local communities.'], why: 'Bỏ ý mới, thêm lý do chính.' },
      { t: 'rew', bad: 'So that is my essay about transport. I hope you like it.', ans: ['Overall, investing in public transport is the more sensible choice because it serves more people at a lower environmental cost.'], why: 'Kết bài phải khẳng định lập trường và lý do.' }
    ],
    task: { kind: 'free', prompt: 'Viết KẾT BÀI (1–3 câu) cho 4 đề dưới đây, mỗi cái dùng đúng kiểu:\n1) Opinion: “University education should be free.” (bạn đồng ý có điều kiện)\n2) Discussion: “Some prefer team sports, others individual sports. Discuss both views and give your opinion.”\n3) Problem–Solution: “Plastic waste is damaging oceans. What can be done?”\n4) Advantages–Disadvantages: “More people travel abroad. Do advantages outweigh disadvantages?”', min: 12, words: 100, tips: ['Không thêm ý mới', 'Dùng cấu trúc khác với mở bài'],
      alt: ['Viết KẾT BÀI (1–3 câu) cho 3 đề:\n1) “Governments should ban cars from city centres.” (Opinion, disagree)\n2) “Young people today are less independent than previous generations. What are the causes and solutions?”\n3) “Online shopping is replacing high street shops. Is this positive or negative?”'] },
    check: ['Kết bài tôi không thêm ý mới', 'Lập trường kết bài trùng mở bài nhưng diễn đạt khác', 'Tôi biết kiểu kết bài phù hợp từng dạng đề']
  },

  { n: 9, part: 'B', title: 'Coherence: tham chiếu, thay thế và từ nối đúng chỗ', sub: 'Mạch ý không chỉ nhờ However / Moreover',
    goal: ['Dùng từ nối đúng nghĩa và đa dạng', 'Dùng tham chiếu (this/such/these) và thay thế để nối câu', 'Tránh rải từ nối máy móc'],
    lec: [
      { h: 'Ba công cụ nối ý', p: ['**1) Từ nối (linking words):** thể hiện quan hệ logic — tương phản (however, whereas), nguyên nhân–kết quả (because, consequently), thêm ý (in addition), ví dụ (for instance).', '**2) Tham chiếu (reference):** this/these/such + danh từ tóm lược ý trước: *This trend…*, *Such measures…*, *These changes…*. Đây là cách mạnh nhất để câu sau “bám” câu trước.', '**3) Thay thế/tránh lặp (substitution):** dùng đại từ hoặc cụm khác thay vì lặp: *commuters* → *they* → *such travellers*.'],
        ex: [
          { m: 'Tham chiếu', s: 'Many cities have introduced congestion charges. This measure has cut traffic by roughly a fifth in some places.', n: '“This measure” tóm lại ý ở câu trước.' },
          { m: 'Tham chiếu', s: 'Fewer teenagers read for pleasure. Such a decline worries teachers.', n: '“Such a decline” gói ý.' },
          { m: 'Thay thế', s: 'Commuters often face delays. They may arrive late, and such travellers lose valuable work time.', n: 'Commuters → they → such travellers.' }
        ] },
      { h: 'Chọn đúng từ nối theo quan hệ', p: ['**Tương phản:** however, nevertheless, whereas, while, in contrast · **Nguyên nhân:** because, since, as, due to · **Kết quả:** therefore, consequently, as a result, thus · **Thêm ý:** in addition, furthermore, moreover (dùng vừa phải) · **Ví dụ:** for instance, such as, to illustrate · **Nhượng bộ:** although, even though, despite, it is true that…', 'Quy tắc: **mỗi từ nối phải trả lời được “quan hệ gì giữa hai ý?”** Nếu không rõ quan hệ thì đừng nối; thử bỏ từ nối đi — nếu ý vẫn mạch, bạn không cần nó.'],
        ex: [
          { m: '❌', s: 'Public transport is cheap. However, it reduces pollution.', n: '“However” sai: hai ý không đối lập.' },
          { m: '✅', s: 'Public transport is cheap; moreover, it reduces pollution.', n: 'Thêm ý đúng.' },
          { m: '❌', s: 'Cars cause pollution. For example, governments should act.', n: '“For example” sai: câu sau không phải ví dụ.' },
          { m: '✅', s: 'Cars cause pollution. Consequently, governments should act.', n: 'Quan hệ kết quả.' },
          { m: '✅', s: 'Although it is expensive, solar power is becoming widespread.', n: 'Nhượng bộ trong câu.' }
        ] },
      { h: 'Đừng “rải” từ nối', p: ['Người chấm trừ điểm khi gần mọi câu bắt đầu bằng từ nối (Moreover, Furthermore, In addition…). Một đoạn 120 chữ thường chỉ cần **2–4 từ nối**; phần còn lại nhờ tham chiếu và thứ tự ý.', 'Cũng tránh các từ nối “sách vở” dùng sai: *On the contrary* (đối lập hoàn toàn với câu trước), *Thus* đặt giữa câu thường.'],
        ex: [
          { m: '❌', s: 'Firstly, cars are noisy. Moreover, they pollute. Furthermore, they are costly. In addition, they cause accidents.', n: 'Rải từ nối, mỗi câu một mảnh.' },
          { m: '✅', s: 'Cars are noisy and polluting, and their running costs add up. Such expenses fall hardest on low-income households, which is why accidents involving older vehicles matter too.', n: 'Nối bằng tham chiếu + mệnh đề, ít từ nối.' }
        ] }
    ],
    sample: { prompt: 'Some people think that online learning will replace classroom teaching. To what extent do you agree?',
      versions: [
        { label: 'Mạch lỏng (từ nối rải)', band: 'CC ≈ 5.5', text: ['Online learning is flexible. Moreover, it is cheap. Furthermore, students can study anywhere. In addition, teachers can record lessons. However, classrooms are good.'] },
        { label: 'Mạch chặt (tham chiếu + nối đúng chỗ)', band: 'CC ≈ 7.5', text: ['Online platforms let students study wherever and whenever they choose. This flexibility is particularly valuable for adults who combine work and study, since they can fit lessons around shifts. Nevertheless, such platforms cannot fully reproduce the interaction of a classroom, where pupils learn from spontaneous discussion. For this reason, online learning is likely to supplement rather than replace face-to-face teaching.'] }
      ],
      notes: [{ q: 'This flexibility', n: 'Tham chiếu: gói ý câu trước.' }, { q: 'since they can fit lessons around shifts', n: 'Nguyên nhân trong câu, không cần câu rời.' }, { q: 'Nevertheless', n: 'Từ nối tương phản đúng chỗ (ý đối lập thật).' }, { q: 'such platforms', n: 'Thay thế “online platforms” bằng “such platforms”.' }, { q: 'For this reason', n: 'Từ nối kết quả khép đoạn.' }] },
    more: [
      { label: 'Ví dụ 2 — tham chiếu với this/these', text: ['Governments are increasing taxes on sugary drinks. These measures aim to discourage excessive consumption, and early evidence suggests that they work. This outcome is encouraging because diet-related illness is costly.'], note: 'These measures / they / This outcome — ba cách bám câu trước.' },
      { label: 'Ví dụ 3 — nhượng bộ đúng chỗ', text: ['Although electric cars are still expensive, falling battery prices are narrowing the gap. Despite this, many buyers hesitate because charging points remain scarce.'], note: 'Although + Despite this: tương phản tự nhiên.' },
      { label: 'Ví dụ 4 — chọn từ nối theo quan hệ', text: ['• Quan hệ kết quả: Rents have doubled; as a result, many young people live with parents.', '• Quan hệ đối lập: Urban residents enjoy more services, whereas rural residents enjoy lower costs.', '• Quan hệ ví dụ: Several cities, for instance Copenhagen, have invested heavily in cycling.', '• Quan hệ nguyên nhân: Many students drop out because tuition fees are high.'], note: 'Mỗi từ nối khớp một quan hệ.' }
    ],
    drills: [
      { t: 'mcq', q: 'Từ nối nào đúng? “Exercise improves health. ___, it reduces stress.”', o: ['However', 'Moreover', 'For example', 'Therefore'], a: 1, why: 'Thêm một lợi ích nữa → Moreover.' },
      { t: 'mcq', q: '“Prices rose sharply. ___, many families cut spending.”', o: ['Consequently', 'Whereas', 'In contrast', 'For instance'], a: 0, why: 'Quan hệ kết quả.' },
      { t: 'mcq', q: '“Cars are convenient. ___, public transport is cheaper.”', o: ['As a result', 'However', 'Because', 'Moreover'], a: 1, why: 'Đối lập.' },
      { t: 'mcq', q: 'Chọn cụm tham chiếu phù hợp: “Many schools ban phones. ___ has reduced distraction.”', o: ['This policy', 'That thing', 'Phones', 'Because'], a: 0, why: '“This policy” tóm lại ý trước.' },
      { t: 'mcq', q: 'Điều nào gây trừ điểm CC?', o: ['Dùng 3 từ nối trong một đoạn đúng chỗ', 'Mỗi câu đều mở đầu bằng Moreover/Furthermore', 'Dùng this/such', 'Dùng mệnh đề quan hệ'], a: 1, why: 'Rải từ nối cơ học.' },
      { t: 'mcq', q: 'Câu nào dùng “However” sai?', o: ['It is cheap. However, it is unreliable.', 'It is cheap. However, it is fast.', 'Many agree. However, some disagree.', 'It is old. However, it still works.'], a: 1, why: 'Hai ý cùng chiều (rẻ, nhanh) → dùng Moreover.' },
      { t: 'mcq', q: '“___ some cities have banned cars, congestion remains a problem elsewhere.”', o: ['Although', 'Because', 'So', 'Then'], a: 0, why: 'Nhượng bộ.' },
      { t: 'rew', bad: 'Firstly, parks are good. Secondly, parks are green. Thirdly, parks are free. Moreover, parks are nice.', ans: ['Parks provide free green space, and this accessibility matters most to residents without gardens, who would otherwise have nowhere to exercise outdoors.'], why: 'Gộp ý và nối bằng tham chiếu thay vì rải số thứ tự.' },
      { t: 'rew', bad: 'Technology is useful. However, it saves time.', ans: ['Technology is useful because it saves time.', 'Technology is useful; moreover, it saves time.'], why: 'Sai quan hệ: không đối lập → dùng because/moreover.' }
    ],
    task: { kind: 't2part', prompt: 'Đề: “Some people think that remote work is better for employees than working in an office. To what extent do you agree?”\n\nViết MỘT thân bài (110–140 chữ) có ÍT NHẤT: 1 tham chiếu (This/Such/These + danh từ), 1 nhượng bộ (Although…), 2 từ nối đúng quan hệ; KHÔNG bắt đầu quá hai câu bằng từ nối.', min: 18, words: 100, tips: ['Gạch chân các công cụ nối bạn đã dùng', 'Bỏ thử từ nối: nếu ý vẫn mạch, đừng giữ'],
      alt: ['Some argue that governments should spend more on public transport than roads. To what extent do you agree?\n\nViết MỘT thân bài (110–140 chữ) có tham chiếu, nhượng bộ và từ nối đúng quan hệ.', 'Many people believe social media has damaged real-life relationships. Do you agree?\n\nViết MỘT thân bài (110–140 chữ) có tham chiếu, nhượng bộ và từ nối đúng quan hệ.'] },
    check: ['Tôi có ít nhất một tham chiếu (this/such/these) mỗi đoạn', 'Mỗi từ nối của tôi trả lời được “quan hệ gì?”', 'Không quá hai câu liên tiếp mở bằng từ nối']
  },

  { n: 10, part: 'B', title: 'Từ vựng học thuật và collocation', sub: 'Chính xác hơn là hiếm hơn',
    goal: ['Dùng collocation học thuật thay cho từ chung chung', 'Tránh lặp từ bằng diễn đạt đa dạng', 'Phân biệt từ gần nghĩa (effect/affect, rise/raise…)'],
    lec: [
      { h: 'Chính xác trước, hiếm sau', p: ['Ở band 7, người chấm tìm **độ chính xác và tự nhiên** (collocation) chứ không phải từ hiếm. Một từ lạ dùng sai bị trừ nặng hơn một từ thường dùng đúng.', 'Collocation là các từ hay đi với nhau: *carry out research* (không phải *make research*), *draw a conclusion*, *pose a threat*, *raise awareness*, *impose a tax*. Học theo cụm, không học từ lẻ.'],
        ex: [
          { m: '❌', s: 'make a research · do a conclusion · bring a problem', n: 'Collocation sai.' },
          { m: '✅', s: 'carry out research · draw a conclusion · pose a problem', n: 'Collocation đúng.' },
          { m: 'động từ + danh từ', s: 'alleviate poverty · tackle unemployment · curb inflation · foster creativity', n: 'Dùng được trong nhiều đề.' },
          { m: 'tính từ + danh từ', s: 'a significant increase · a sharp decline · widespread concern · severe consequences', n: '' }
        ] },
      { h: 'Giảm lặp từ', p: ['Lặp *important, good, bad, many* làm LR giữ ở 6. Thay bằng từ chính xác theo ngữ cảnh: *crucial/vital, beneficial/advantageous, detrimental/harmful, numerous/a growing number of*.', 'Nhưng đừng thay theo kiểu “tra từ đồng nghĩa” — hãy kiểm tra từ đó có đi với danh từ kia không (*a detrimental effect* ✅, *a detrimental person* ❌).'],
        ex: [
          { m: 'important', s: 'crucial · vital · essential · significant', n: 'Tuỳ danh từ đi sau.' },
          { m: 'good', s: 'beneficial · advantageous · favourable · constructive', n: '' },
          { m: 'bad', s: 'detrimental · harmful · adverse · damaging', n: '' },
          { m: 'many people', s: 'a growing number of people · a considerable proportion of the population', n: '' },
          { m: 'show', s: 'illustrate · demonstrate · indicate · highlight', n: '' }
        ] },
      { h: 'Cặp từ dễ nhầm', p: ['*affect* (động từ: tác động) / *effect* (danh từ: ảnh hưởng) · *rise* (tự tăng, không tân ngữ) / *raise* (nâng lên, có tân ngữ) · *economic* (thuộc kinh tế) / *economical* (tiết kiệm) · *discuss* (không có “about”) · *lack of* (thiếu) · *advice* (không đếm được) / *advise* (động từ).', 'Mỗi lỗi nhỏ như vậy làm LR/GRA mất điểm. Ghi vào Sổ lỗi để ôn.'],
        ex: [
          { m: '✅', s: 'Pollution affects health. / Pollution has a harmful effect on health.', n: 'affect (v) / effect (n).' },
          { m: '✅', s: 'Prices rose last year. / The government raised taxes.', n: 'rise / raise.' },
          { m: '❌', s: 'The essay will discuss about the causes.', n: 'discuss không đi với about.' },
          { m: '✅', s: 'The essay will discuss the causes.', n: '' }
        ] }
    ],
    sample: { prompt: 'Some people believe that cities should limit car use. To what extent do you agree?',
      versions: [
        { label: 'Từ vựng chung chung, lặp', band: 'LR ≈ 5.5', text: ['Cars are very bad for the city. They make a lot of bad air and many people get ill. The government should do something to make people use cars less because it is very important.'] },
        { label: 'Collocation chính xác', band: 'LR ≈ 7.5', text: ['Private cars exert considerable pressure on urban environments: exhaust fumes degrade air quality and a growing number of residents suffer respiratory illness. Governments should therefore curb car use by imposing congestion charges and investing in reliable alternatives.'] }
      ],
      notes: [{ q: 'exert considerable pressure', n: 'Collocation học thuật.' }, { q: 'degrade air quality', n: 'Động từ chính xác thay “make bad air”.' }, { q: 'a growing number of residents', n: 'Thay “many people”.' }, { q: 'curb car use by imposing congestion charges', n: 'curb + impose: hai collocation chính sách.' }] },
    more: [
      { label: 'Bộ collocation — môi trường', text: ['reduce carbon emissions · mitigate climate change · protect biodiversity · deplete natural resources · adopt renewable energy · pose a threat to ecosystems · environmental degradation · sustainable development'], note: 'Dùng được cho nhiều đề về môi trường.' },
      { label: 'Bộ collocation — giáo dục', text: ['acquire practical skills · foster critical thinking · tackle illiteracy · improve academic performance · widen access to education · rote learning · tuition fees · lifelong learning · vocational training'], note: 'Cụm chủ chốt cho đề giáo dục.' },
      { label: 'Bộ collocation — công nghệ & xã hội', text: ['bridge the digital divide · rely heavily on technology · automate routine tasks · invade privacy · spread misinformation · foster social isolation · enhance productivity · pose security risks'], note: 'Phù hợp đề về công nghệ, mạng xã hội.' },
      { label: 'Bộ collocation — sức khoẻ & chính sách', text: ['lead a sedentary lifestyle · tackle obesity · promote public health · place a strain on healthcare systems · introduce legislation · impose a ban/tax · allocate funding · crack down on…'], note: 'Cụm cho đề sức khoẻ và chính phủ.' }
    ],
    drills: [
      { t: 'mcq', q: 'Chọn collocation đúng:', o: ['make a research', 'carry out research', 'do a research', 'bring research'], a: 1, why: 'carry out research.' },
      { t: 'mcq', q: 'Chọn từ đúng: “Smoking has a ___ effect on health.”', o: ['detrimental', 'detriment', 'detrimentally', 'detriments'], a: 0, why: 'Cần tính từ: detrimental.' },
      { t: 'mcq', q: 'Câu nào đúng?', o: ['The policy affected a positive effect.', 'The policy had a positive effect on employment.', 'The policy effected on employment positively.', 'The policy has positive affect.'], a: 1, why: 'effect (n) + have an effect on.' },
      { t: 'mcq', q: 'Chọn: “Prices have ___ sharply over the last year.”', o: ['raised', 'risen', 'rose', 'rising'], a: 1, why: 'Hiện tại hoàn thành, rise không tân ngữ → risen.' },
      { t: 'mcq', q: 'Câu nào đúng?', o: ['This essay will discuss about education.', 'This essay will discuss education.', 'This essay will discuss on education.', 'This essay will discuss for education.'], a: 1, why: 'discuss + tân ngữ trực tiếp.' },
      { t: 'mcq', q: 'Thay “many people” bằng cách nào tự nhiên?', o: ['a growing number of people', 'much of people', 'peoples many', 'a lot people'], a: 0, why: 'Collocation đúng.' },
      { t: 'mcq', q: 'Từ nào là danh từ không đếm được?', o: ['advice', 'suggestion', 'opinion', 'idea'], a: 0, why: 'advice không có -s.' },
      { t: 'mcq', q: 'Điều nào đúng về từ vựng band 7?', o: ['Từ càng hiếm càng tốt', 'Chính xác và tự nhiên quan trọng hơn hiếm', 'Dùng thật nhiều từ nối', 'Lặp từ khoá chủ đề giúp rõ'], a: 1, why: 'Dùng sai từ khó bị trừ.' },
      { t: 'rew', bad: 'Pollution makes a bad effect and many people get ill.', ans: ['Pollution has a detrimental effect on health, and a growing number of people suffer from respiratory illness.'], why: 'have an effect on, detrimental, a growing number of.' },
      { t: 'rew', bad: 'The government should make a research about this problem.', ans: ['The government should carry out research into this problem.'], why: 'carry out research into.' }
    ],
    task: { kind: 't2part', prompt: 'Đề: “Some people think that governments should do more to protect the environment. To what extent do you agree?”\n\nViết MỘT thân bài (110–140 chữ) dùng ÍT NHẤT 6 collocation học thuật chính xác (ví dụ: curb emissions, pose a threat, raise awareness, impose a tax…). Không lặp “important/bad/good”.', min: 18, words: 100, tips: ['Chọn cụm từ bộ collocation môi trường trong phần Bài mẫu', 'Dùng đúng, không nhét từ để lấy điểm'],
      alt: ['Some people believe technology has made life more difficult. To what extent do you agree?\n\nViết MỘT thân bài (110–140 chữ) dùng ≥ 6 collocation chính xác, không lặp important/good/bad.', 'Many people think universities should focus on practical skills rather than academic knowledge. Do you agree?\n\nViết MỘT thân bài (110–140 chữ) dùng ≥ 6 collocation chính xác.'] },
    check: ['Tôi dùng collocation thay vì từ chung chung', 'Tôi không lặp important/good/bad quá 1 lần', 'Tôi đã ghi các cặp từ dễ nhầm vào Sổ lỗi/ghi chú']
  }
].forEach(X => { const L = IELTS_WRITING.lessons.find(l => l.n === X.n); if (L) Object.assign(L, X); });

/* ---- BÀI 11–14 ---- */
[
  { n: 11, part: 'B', title: 'Ngữ pháp band 7: câu phức chính xác', sub: 'Mệnh đề quan hệ, nhượng bộ, bị động',
    goal: ['Viết câu phức có mệnh đề quan hệ, nhượng bộ, điều kiện mà vẫn đúng', 'Dùng bị động và cụm phân từ để câu gọn và học thuật', 'Giữ ít nhất 50% câu không lỗi (điều kiện của GRA band 7)'],
    lec: [
      { h: 'Band 7 = câu phức đúng, không phải câu phức dài', p: ['GRA band 7 cần “**a variety of complex structures**” và “**majority of sentences error-free**”. Một bài toàn câu đơn bị chặn ở 5.5–6; một bài toàn câu dài mà sai bị chặn ở 6. Mục tiêu: **mỗi đoạn có 2–3 cấu trúc phức khác nhau, và viết chắc tay**.', 'Bộ công cụ nên thuần thục: (1) mệnh đề quan hệ, (2) nhượng bộ (although/while/despite), (3) điều kiện, (4) bị động, (5) cụm phân từ, (6) danh hoá. Không cần dùng hết trong một bài.'],
        ex: [
          { m: 'câu đơn', s: 'Cars cause pollution. The government should limit cars.', n: 'Đúng nhưng đơn điệu.' },
          { m: 'câu phức', s: 'Because cars cause pollution, the government should limit their use in city centres.', n: 'Có quan hệ nguyên nhân – kết quả.' },
          { m: 'band 7', s: 'Given that private cars, which account for much of urban air pollution, are rarely essential, governments should restrict their use in city centres.', n: 'Mệnh đề quan hệ không xác định + Given that.' }
        ] },
      { h: 'Mệnh đề quan hệ: xác định và không xác định', p: ['**Xác định** (không dấu phẩy) cho biết *cái nào*: *People who work from home save time.* **Không xác định** (có dấu phẩy) chỉ thêm thông tin: *Remote work, which has grown rapidly, saves commuting time.* Không dùng *that* sau dấu phẩy.', 'Dùng **which** cho cả mệnh đề trước để nối ý gọn: *Many cities have banned cars, which has improved air quality.* Lỗi hay gặp: thiếu động từ trong mệnh đề (*people who very busy*) hoặc lặp đại từ (*the book which I read it*).'],
        ex: [
          { m: '✅', s: 'Students who rely on notes alone often struggle with critical thinking.', n: 'Xác định, không dấu phẩy.' },
          { m: '✅', s: 'Online learning, which became widespread after 2020, offers flexibility.', n: 'Không xác định, có dấu phẩy.' },
          { m: '❌', s: 'The policy that, it was introduced last year, reduced traffic.', n: 'Đại từ lặp “it”.' },
          { m: '✅', s: 'The policy, which was introduced last year, reduced traffic.', n: '' }
        ] },
      { h: 'Nhượng bộ: Although, While, Despite', p: ['**Although / Even though + mệnh đề**, **Despite / In spite of + danh từ/V-ing**. Không dùng *although … but* trong cùng một câu. *While/Whereas* dùng để đối lập hai vế ngang hàng.', 'Nhượng bộ là cách tốt nhất để viết ý phản biện ngắn mà không lạc đề: *Although some argue X, Y is more convincing because…*'],
        ex: [
          { m: '❌', s: 'Although it is expensive, but many people buy it.', n: 'Thừa “but”.' },
          { m: '✅', s: 'Although it is expensive, many people buy it.', n: '' },
          { m: '✅', s: 'Despite the high cost, many people buy it.', n: 'Despite + danh từ.' },
          { m: '✅', s: 'Urban residents value convenience, whereas rural residents value space.', n: 'Đối lập hai vế.' }
        ] },
      { h: 'Bị động và cụm phân từ', p: ['Bị động hợp khi **tác nhân không quan trọng**: *Plastic is dumped into oceans.* Và khi muốn đưa chủ đề lên đầu câu. Đừng lạm dụng: quá nhiều bị động làm bài khó đọc.', 'Cụm phân từ nén hai mệnh đề thành một: *Faced with rising costs, many families cut spending.* / *Governments investing in transport reduce congestion.* Chủ ngữ ngầm phải trùng chủ ngữ mệnh đề chính — nếu không là lỗi “dangling participle”.'],
        ex: [
          { m: '✅', s: 'Large amounts of waste are exported to developing countries.', n: 'Bị động, không cần nói ai xuất khẩu.' },
          { m: '✅', s: 'Having lost their jobs, many workers retrain in new fields.', n: 'Cụm phân từ hoàn thành.' },
          { m: '❌', s: 'Walking down the street, the buildings looked old.', n: 'Chủ ngữ ngầm sai: tòa nhà không đi bộ.' },
          { m: '✅', s: 'Walking down the street, she noticed how old the buildings looked.', n: '' }
        ] },
      { h: 'Điều kiện và danh hoá', p: ['**Điều kiện loại 1** cho dự đoán thật: *If governments invest in rail, congestion will fall.* **Loại 2** cho giả định trái thực tế: *If cars were banned, cities would be quieter.* **Unless** = if … not. Trong văn học thuật có thể đảo: *Should governments fail to act, …*', '**Danh hoá** biến động từ/tính từ thành danh từ để câu trang trọng: *Many people have lost jobs → The loss of jobs has affected many people.* Dùng vừa phải để tránh nặng nề.'],
        ex: [
          { m: 'loại 1', s: 'If tuition fees rise, fewer students will apply.', n: 'Dự đoán có thể xảy ra.' },
          { m: 'loại 2', s: 'If tuition were free, more students would apply.', n: 'Giả định (were, không phải was).' },
          { m: 'danh hoá', s: 'The rapid growth of cities has increased pressure on housing.', n: 'Thay “Cities have grown rapidly, so…”.' }
        ] }
    ],
    sample: { prompt: 'Viết lại cùng một ý: “Remote work is popular. It saves time. It also makes people lonely.”',
      versions: [
        { label: 'Câu đơn rời', band: 'GRA ≈ 5.5', text: ['Remote work is popular. It saves time. It also makes people lonely. Some people do not like it.'] },
        { label: 'Câu phức đa dạng', band: 'GRA ≈ 7.5', text: ['Although remote work, which has become increasingly popular, saves commuters considerable time, it can leave employees feeling isolated. If companies fail to provide regular social contact, productivity may suffer.'] }
      ],
      notes: [{ q: 'Although … , it can …', n: 'Nhượng bộ mà không dùng “but”.' }, { q: 'which has become increasingly popular', n: 'Mệnh đề quan hệ không xác định.' }, { q: 'If companies fail to …, productivity may suffer', n: 'Điều kiện loại 1 cho hệ quả.' }] },
    more: [
      { label: 'Một đoạn dùng 5 cấu trúc phức', text: ['Governments should invest in public transport, which reduces both congestion and emissions. Although building new roads may appear to relieve traffic in the short term, the extra capacity is quickly filled by additional cars. Cities that have expanded their rail networks, such as those in northern Europe, have seen car use fall. If this approach were adopted more widely, urban air quality would improve markedly.'], note: 'Có: quan hệ không xác định, nhượng bộ, quan hệ xác định, điều kiện loại 2.' },
      { label: 'Ba cách nối cùng một quan hệ nhượng bộ', text: ['Although fast food is convenient, it is unhealthy.', 'Despite being convenient, fast food is unhealthy.', 'Fast food is convenient; however, it is unhealthy.'], note: 'Chọn cách khác nhau trong các câu, đừng lặp mãi một kiểu.' }
    ],
    drills: [
      { t: 'mcq', q: 'Câu nào đúng?', o: ['Although it rained, but we went out.', 'Although it rained, we went out.', 'Despite it rained, we went out.', 'Although of the rain, we went out.'], a: 1, why: 'Although + mệnh đề, không có “but”; despite + danh từ.' },
      { t: 'mcq', q: 'Chọn: “___ the high price, many people buy it.”', o: ['Although', 'Despite', 'However', 'Because'], a: 1, why: 'Despite + cụm danh từ.' },
      { t: 'mcq', q: 'Câu nào dấu phẩy ĐÚNG?', o: ['The city which I live in, is large.', 'The city, which I live in is large.', 'The city in which I live is large.', 'The city that, I live in is large.'], a: 2, why: 'Mệnh đề xác định không dấu phẩy; “in which” chính xác.' },
      { t: 'mcq', q: 'Câu nào có “dangling participle”?', o: ['Walking home, she saw an accident.', 'Walking home, the accident was seen.', 'Having finished, he left.', 'Seeing the rain, they stayed in.'], a: 1, why: 'Tai nạn không “walking home”.' },
      { t: 'mcq', q: 'Điều kiện loại 2 đúng:', o: ['If I will have time, I help.', 'If I had time, I would help.', 'If I would have time, I helped.', 'If I have had time, I would help.'], a: 1, why: 'If + quá khứ đơn, would + V.' },
      { t: 'mcq', q: 'Khi nào dùng bị động là hợp lý?', o: ['Tác nhân không quan trọng hoặc không rõ', 'Luôn luôn để nghe học thuật', 'Khi muốn câu ngắn nhất', 'Khi sợ sai thì'], a: 0, why: 'Bị động hợp lý khi tác nhân không phải trọng tâm.' },
      { t: 'mcq', q: '“Unless the government acts, pollution will worsen” tương đương:', o: ['If the government acts, pollution will worsen', 'If the government does not act, pollution will worsen', 'If the government acted, pollution would worsen', 'Because the government acts'], a: 1, why: 'Unless = if … not.' },
      { t: 'mcq', q: 'Band 7 GRA đòi hỏi gì?', o: ['Mọi câu đều dài', 'Đa dạng cấu trúc và phần lớn câu không lỗi', 'Chỉ dùng câu đơn cho an toàn', 'Dùng càng nhiều từ nối càng tốt'], a: 1, why: 'Variety + majority error-free.' },
      { t: 'rew', bad: 'Although the cost is high, but many people still choose to study abroad.', ans: ['Although the cost is high, many people still choose to study abroad.', 'Despite the high cost, many people still choose to study abroad.'], why: 'Bỏ “but”, hoặc dùng despite + danh từ.' },
      { t: 'rew', bad: 'Technology is useful. It makes life easier. It also makes people lazy.', ans: ['Although technology, which makes life easier, is useful, it can also make people lazy.'], why: 'Gộp bằng nhượng bộ và quan hệ không xác định (đáp án tham khảo, có nhiều cách).' }
    ],
    task: { kind: 'free', prompt: 'Viết MỘT đoạn 90–120 chữ về “remote work” (hoặc chủ đề bạn thích) dùng ĐỦ: 1 mệnh đề quan hệ không xác định, 1 nhượng bộ (Although/While/Despite), 1 câu điều kiện, 1 bị động hợp lý. Gạch chân từng cấu trúc.', min: 15, words: 90, tips: ['Mỗi câu một cấu trúc, đừng nhồi hết vào một câu', 'Đọc lại soát dấu phẩy và chủ ngữ ngầm'],
      alt: ['Viết đoạn 90–120 chữ về “online education” dùng đủ: quan hệ, nhượng bộ, điều kiện, bị động.', 'Viết đoạn 90–120 chữ về “social media” dùng đủ: quan hệ, nhượng bộ, điều kiện, một cụm phân từ.'] },
    check: ['Mỗi đoạn có ≥ 2 cấu trúc phức khác nhau', 'Không có “although … but”', 'Dấu phẩy ở mệnh đề quan hệ đúng loại', 'Không có cụm phân từ chủ ngữ ngầm sai']
  },

  { n: 12, part: 'B', title: 'Dạng Opinion: agree/disagree', sub: 'Bài hoàn chỉnh + chấm',
    goal: ['Nhận diện đề Opinion và chọn lập trường rõ, nhất quán', 'Lập dàn ý 2 thân bài trong 5 phút', 'Viết trọn một bài 250+ chữ và tự chấm theo 4 tiêu chí'],
    lec: [
      { h: 'Đề Opinion hỏi gì', p: ['Câu hỏi thường là: *To what extent do you agree or disagree?* / *Do you agree or disagree?* Bạn **phải nêu lập trường** và giữ nó **xuyên suốt**. Task Response chấm trực tiếp việc này.', 'Ba kiểu lập trường được chấp nhận: (1) đồng ý hoàn toàn, (2) không đồng ý hoàn toàn, (3) **đồng ý một phần** (partly agree) — an toàn khi đề có hai mặt, nhưng phải nói rõ phần nào đồng ý, phần nào không, không bập bênh.'],
        ex: [
          { m: 'hoàn toàn', s: 'I strongly agree that…', n: 'Cả hai thân bài ủng hộ.' },
          { m: 'phản đối', s: 'I disagree with this view because…', n: 'Cả hai thân bài phản bác.' },
          { m: 'một phần', s: 'I agree to some extent, but I believe… is more significant.', n: 'Thân bài 1 đồng ý phần nào, thân bài 2 nói phần quan trọng hơn.' }
        ] },
      { h: 'Khung 4 đoạn', p: ['**Mở bài** (2–3 câu): paraphrase đề + lập trường. **Thân bài 1**: lý do mạnh nhất (Claim → Reason → Example → Link). **Thân bài 2**: lý do thứ hai, hoặc phản biện nhẹ rồi bác lại. **Kết bài** (2 câu): nhắc lại lập trường bằng lời khác, không thêm ý mới.', 'Độ dài: ~250–290 chữ. Mỗi thân bài ~100–120 chữ. Đừng viết thân bài 3 — thà phát triển hai ý sâu còn hơn ba ý nông.'],
        ex: [
          { m: 'mở bài', s: 'It is sometimes argued that A. I partly agree with this view, although I believe B is more important.', n: 'Paraphrase + lập trường.' },
          { m: 'thân 1', s: 'To begin with, … This is because … For instance, … Therefore, …', n: 'Dùng đủ 4 mắt xích.' },
          { m: 'kết', s: 'In conclusion, while A has some merit, I maintain that B should be the priority.', n: 'Nhắc lập trường.' }
        ] },
      { h: 'Lỗi hay gặp ở bài Opinion', p: ['(1) **Không nêu lập trường** hoặc đổi ý giữa chừng. (2) **Trả lời sai câu hỏi**: đề hỏi “to what extent” mà chỉ liệt kê lợi hại. (3) **Ý chung chung, không ví dụ**. (4) **Lặp lại đề** ở mở bài. (5) Viết dưới 250 chữ bị trừ ở Task Response.', 'Mẹo: viết lập trường thành **một câu 15–20 chữ** trước khi viết, rồi mỗi thân bài phải chứng minh câu đó.'],
        ex: [
          { m: '❌', s: 'There are advantages and disadvantages of cars.', n: 'Không trả lời “to what extent”.' },
          { m: '✅', s: 'Although cars offer convenience, I believe their social costs outweigh the benefits.', n: 'Có lập trường.' }
        ] }
    ],
    sample: { prompt: 'Some people believe that governments should spend money on improving public transport rather than building more roads. To what extent do you agree or disagree?',
      versions: [
        { label: 'Lập trường mờ, ý chung chung', band: 'TR ≈ 5.5', text: ['Nowadays transport is a big problem in many countries. Some people think public transport is better, other people think roads are better. In my opinion both are good.', 'Public transport is good because it is cheap. Roads are also good because cars are convenient. Many people use cars every day.', 'In conclusion, both public transport and roads are important and the government should do both.'] },
        { label: 'Lập trường rõ, ý được phát triển', band: 'TR ≈ 7.5', text: [
          'Traffic congestion is a growing problem in cities worldwide, and some argue that governments should prioritise public transport over new roads. I largely agree with this view, as it offers better long-term value for society and the environment.',
          'To begin with, public transport serves far more people per unit of space than private cars. A single metro line can carry tens of thousands of passengers an hour, whereas a motorway lane carries only a fraction of that. Building more roads, by contrast, tends to attract extra traffic, so the congestion returns within a few years. Cities such as London, which expanded rail and introduced congestion charging, have shown that investing in public transport reduces car use more effectively than road building.',
          'In addition, public transport benefits lower-income residents, who often cannot afford a car. If fares are affordable, workers can reach better jobs and students can attend distant schools, which promotes social mobility. Cleaner buses and trains also cut emissions, helping cities meet climate targets. Admittedly, roads remain essential for freight and rural areas, but this does not justify prioritising them in dense urban centres.',
          'In conclusion, although some road investment is unavoidable, governments should give priority to public transport because it is more efficient, fairer and better for the environment.'] }
      ],
      notes: [{ q: 'I largely agree with this view', n: 'Lập trường rõ, có mức độ (largely).' }, { q: 'whereas a motorway lane carries only a fraction', n: 'Đối lập có số liệu định tính, không bịa số cụ thể.' }, { q: 'Admittedly, roads remain essential…', n: 'Nhượng bộ ngắn rồi quay lại lập trường.' }, { q: 'although some road investment is unavoidable', n: 'Kết bài nhắc lập trường, không thêm ý mới.' }] },
    more: [
      { label: 'Mở bài mẫu — đồng ý một phần', text: ['It is often claimed that children should start learning a foreign language at primary school. While I accept that early exposure has clear advantages, I believe the quality of teaching matters more than the starting age.'], note: 'Đồng ý một phần: nói rõ hai vế và chọn vế quan trọng hơn.' },
      { label: 'Thân bài mẫu — ý phản biện nhẹ', text: ['Some may argue that free university education places too heavy a burden on taxpayers. However, this cost is offset by the long-term benefits: graduates earn higher incomes, pay more tax and fill skilled positions that sustain the economy. For example, countries such as Germany, which charge minimal tuition, continue to attract skilled workers. Therefore, the initial public expense is a sound investment.'], note: 'Phản biện rồi bác lại — vẫn ủng hộ lập trường.' }
    ],
    drills: [
      { t: 'mcq', q: 'Đề “To what extent do you agree?” cần gì?', o: ['Liệt kê lợi và hại', 'Lập trường rõ có mức độ và giữ nhất quán', 'Chỉ kể ví dụ cá nhân', 'Viết dưới 200 chữ'], a: 1, why: 'Task Response chấm lập trường nhất quán.' },
      { t: 'mcq', q: 'Lập trường “đồng ý một phần” ổn khi nào?', o: ['Khi bạn không biết chọn', 'Khi nói rõ phần nào đồng ý, phần nào không', 'Luôn luôn nên dùng', 'Không bao giờ được dùng'], a: 1, why: 'Phải cụ thể, không bập bênh.' },
      { t: 'mcq', q: 'Mở bài Opinion tốt nhất gồm:', o: ['Chép nguyên đề', 'Paraphrase đề + lập trường', 'Một ví dụ dài', 'Dàn ý các thân bài chi tiết'], a: 1, why: 'Paraphrase + lập trường.' },
      { t: 'mcq', q: 'Kết bài Opinion cần tránh:', o: ['Nhắc lại lập trường', 'Thêm ý mới chưa phát triển', 'Ngắn gọn 2 câu', 'Dùng In conclusion'], a: 1, why: 'Không thêm ý mới ở kết bài.' },
      { t: 'mcq', q: 'Độ dài mục tiêu bài Task 2:', o: ['150–180 chữ', '250–290 chữ', '400–450 chữ', 'Không giới hạn'], a: 1, why: 'Tối thiểu 250.' },
      { t: 'mcq', q: 'Lỗi nào làm hỏng TR nặng nhất?', o: ['Dùng 2 thân bài', 'Đổi lập trường giữa bài', 'Dùng nhượng bộ', 'Dùng ví dụ cá nhân'], a: 1, why: 'Mâu thuẫn lập trường.' },
      { t: 'rew', bad: 'In my opinion, both public transport and roads are good.', ans: ['I believe that governments should prioritise public transport over new roads, as it is more efficient and sustainable.'], why: 'Chọn một lập trường rõ ràng (đáp án tham khảo).' },
      { t: 'rew', bad: 'Nowadays, transport is a big problem. Some people say public transport should get more money.', ans: ['Traffic congestion is a growing problem worldwide, and some argue that governments should invest more in public transport than in roads.'], why: 'Paraphrase đề, tránh chép; bỏ “Nowadays” sáo mòn.' }
    ],
    task: { kind: 't2', prompt: 'Some people think that school children should learn practical life skills such as cooking and managing money at school. To what extent do you agree or disagree?', min: 40, words: 250, tips: ['Chốt lập trường thành MỘT câu trước khi viết', '2 thân bài, mỗi bài đủ Claim → Reason → Example → Link', 'Kết bài không thêm ý mới'],
      alt: ['Some people believe that universities should accept equal numbers of male and female students in every subject. To what extent do you agree or disagree?', 'Many people think that learning history is a waste of time for students. To what extent do you agree or disagree?'] },
    check: ['Lập trường rõ ở mở bài và giữ đến cuối', 'Hai thân bài đủ 4 mắt xích', 'Có một nhượng bộ ngắn hợp lý', 'Kết bài không thêm ý mới', 'Đủ 250 chữ']
  },

  { n: 13, part: 'B', title: 'Dạng Discussion: hai quan điểm + ý kiến', sub: 'Bài hoàn chỉnh + chấm',
    goal: ['Nhận diện đề Discuss both views và trả lời ĐỦ cả hai phần', 'Chia thân bài công bằng cho hai quan điểm', 'Viết trọn bài và tự soát “đã nêu ý kiến riêng chưa”'],
    lec: [
      { h: 'Đề Discussion đòi hai thứ', p: ['Dạng đề: *Some people think A. Others think B. Discuss both views and give your own opinion.* Bạn **phải** (1) thảo luận **cả hai** quan điểm và (2) **nêu ý kiến riêng**. Thiếu một trong hai, TR tụt ngay.', 'Có đề chỉ yêu cầu *Discuss both views* (không có “give your opinion”) — khi đó vẫn nên có một nhận định nhẹ ở kết bài nhưng không phải trọng tâm.'],
        ex: [
          { m: 'đề', s: 'Some people think children should start school early. Others think they should start later. Discuss both views and give your opinion.', n: 'Cần: view 1, view 2, opinion.' },
          { m: 'sai', s: 'Chỉ viết view A, rồi nói “I agree with A”.', n: 'Thiếu view B → trả lời một nửa đề.' }
        ] },
      { h: 'Khung 4 đoạn và vị trí ý kiến riêng', p: ['**Mở bài**: paraphrase hai quan điểm + (tuỳ chọn) lập trường: *This essay will discuss both views before explaining why I favour…* **Thân 1**: view A (1 ý chính, có ví dụ). **Thân 2**: view B (1 ý chính, có ví dụ) — **cân đối độ dài**. **Kết**: ý kiến riêng + lý do ngắn.', 'Ý kiến riêng có thể đặt ở **mở bài và kết bài** (an toàn nhất), hoặc cuối thân bài 2. Quan trọng là nhất quán: nếu bạn ủng hộ B, thân bài 2 nên mạnh hơn thân bài 1, nhưng thân bài 1 vẫn phải được trình bày công bằng.'],
        ex: [
          { m: 'mở bài', s: 'While some people believe… others argue… This essay will examine both views before giving my own opinion.', n: 'Hai quan điểm + định hướng.' },
          { m: 'thân 1', s: 'Those who support A argue that… For example, …', n: 'Dùng “Those who” để giữ khách quan.' },
          { m: 'kết', s: 'In conclusion, although A has merits, I personally believe B is more convincing because…', n: 'Ý kiến riêng + lý do.' }
        ] },
      { h: 'Ngôn ngữ trình bày quan điểm của người khác', p: ['Vì thân bài trình bày ý của “người khác”, hãy dùng cụm: *Proponents of … argue that…, Those who favour … claim that…, It is often argued that…, Supporters point out that…*. Tránh “I think” trong thân bài 1–2 (để dành cho ý kiến riêng).', 'Khi bác lại một quan điểm: *However, this view overlooks…, Critics counter that…, This argument is weakened by…*'],
        ex: [
          { m: '✅', s: 'Proponents of homework argue that it reinforces learning.', n: 'Khách quan.' },
          { m: '❌', s: 'I think homework is useful because it reinforces learning (ở thân 1).', n: 'Lẫn ý kiến riêng vào phần thảo luận.' }
        ] }
    ],
    sample: { prompt: 'Some people believe that team sports are the best way to develop children’s personality, while others think individual sports are better. Discuss both views and give your opinion.',
      versions: [
        { label: 'Thiếu cân đối, thiếu ý kiến', band: 'TR ≈ 5.5', text: ['Team sports are very good. They teach teamwork. Children play together and make friends. They also learn to win and lose.', 'Individual sports are also good. Children can practise alone. Some children prefer them.', 'Both are good and children should play sport.'] },
        { label: 'Cân đối, có ý kiến riêng', band: 'TR ≈ 7.5', text: [
          'Opinions differ on whether team or individual sports contribute more to a child’s character. While team sports are often credited with building social skills, others argue that individual disciplines foster self-reliance. This essay will discuss both views before explaining why I lean towards the former.',
          'Those who favour individual sports contend that they teach children to take full responsibility for their own results. A young swimmer or tennis player cannot blame teammates for a defeat, so success depends on personal discipline and perseverance. Moreover, individual training can be tailored to a child’s pace, which may build confidence in shy children who feel overwhelmed in groups.',
          'On the other hand, supporters of team sports argue that these activities teach cooperation, communication and leadership. Football or basketball require players to share roles, resolve disagreements and support weaker members. These skills transfer directly to the workplace, where most tasks are collaborative. Team losses are also shared, which helps children handle failure without losing self-esteem.',
          'In conclusion, both types of sport offer genuine benefits, but I believe team sports are more valuable for personality development because the social skills they teach are rarely learnt elsewhere and are essential throughout adult life.'] }
      ],
      notes: [{ q: 'Those who favour … contend that', n: 'Trình bày khách quan.' }, { q: 'On the other hand, supporters of…', n: 'Chuyển sang view B.' }, { q: 'I lean towards the former', n: 'Ý kiến riêng báo trước ở mở bài.' }, { q: 'I believe team sports are more valuable… because…', n: 'Ý kiến riêng + lý do ở kết bài.' }] },
    more: [
      { label: 'Mở bài mẫu', text: ['Some people feel that parents should choose their children’s university courses, whereas others believe young people should decide for themselves. This essay will look at both sides before arguing that the final choice should rest with the student.'], note: 'Hai quan điểm + ý kiến cuối.' },
      { label: 'Thân bài mẫu — view đối lập', text: ['Opponents of this view, however, point out that young adults are best placed to know their own strengths. A student who is forced into a subject she dislikes is more likely to drop out or perform poorly, wasting both time and tuition fees. In contrast, learners who choose freely tend to remain motivated through difficult periods. For these reasons, personal choice, guided by parental advice, usually leads to better outcomes.'], note: 'Một ý chính, có hệ quả cụ thể.' }
    ],
    drills: [
      { t: 'mcq', q: 'Đề “Discuss both views and give your opinion” cần:', o: ['Chỉ một view', 'Hai view + ý kiến riêng', 'Hai view, không ý kiến', 'Chỉ ý kiến riêng'], a: 1, why: 'Đủ cả ba phần.' },
      { t: 'mcq', q: 'Hai thân bài Discussion nên:', o: ['Dài ngắn tuỳ ý', 'Cân đối về độ dài và độ sâu', 'Thân 2 để trống', 'Thân 1 chiếm hết 250 chữ'], a: 1, why: 'Cân đối để TR không bị chỉ trích “một chiều”.' },
      { t: 'mcq', q: 'Cụm nào dùng để trình bày view của người khác?', o: ['I strongly believe', 'Proponents of … argue that', 'In my experience', 'I am sure that'], a: 1, why: 'Giữ khách quan ở thân bài.' },
      { t: 'mcq', q: 'Ý kiến riêng NÊN xuất hiện ở:', o: ['Chỉ ở thân bài 1', 'Mở bài (báo trước) và kết bài', 'Không cần xuất hiện', 'Chỉ ở tiêu đề'], a: 1, why: 'An toàn và nhất quán.' },
      { t: 'mcq', q: 'Điều nào KHÔNG nên làm?', o: ['Dùng “Those who…” cho view', 'Trộn ý kiến riêng vào thân bài trình bày view khác', 'Báo trước dàn ý ở mở bài', 'Dùng ví dụ'], a: 1, why: 'Dễ làm TR mờ.' },
      { t: 'rew', bad: 'I think team sports are good because they teach teamwork.', ans: ['Those who favour team sports argue that they teach teamwork and cooperation.'], why: 'Chuyển thành cách trình bày view của người khác.' },
      { t: 'rew', bad: 'Some people like A and some people like B. Both are good.', ans: ['Opinions are divided on whether A or B is preferable. This essay will discuss both views before giving my own opinion.'], why: 'Mở bài Discussion chuẩn.' }
    ],
    task: { kind: 't2', prompt: 'Some people believe that children should spend most of their free time on organised activities, while others think they should be free to play on their own. Discuss both views and give your opinion.', min: 40, words: 250, tips: ['Lập kế hoạch: view A (1 ý + ví dụ), view B (1 ý + ví dụ), ý kiến riêng', 'Thân bài cân đối ~110 chữ mỗi cái', 'Ý kiến riêng ở mở bài và kết bài'],
      alt: ['Some people think that museums should be free for everyone, while others believe visitors should pay. Discuss both views and give your opinion.', 'Some people prefer to live in a big city, while others prefer a small town. Discuss both views and give your opinion.'] },
    check: ['Đã thảo luận CẢ hai quan điểm', 'Đã nêu ý kiến riêng rõ ràng', 'Hai thân bài cân đối', 'Không trộn ý kiến riêng vào phần trình bày view', 'Đủ 250 chữ']
  },

  { n: 14, part: 'B', title: 'Dạng Problem–Solution', sub: 'Vấn đề và giải pháp khớp nhau',
    goal: ['Nhận diện đề Problem–Solution và các biến thể (causes/effects/solutions)', 'Ghép giải pháp khớp đúng nguyên nhân/vấn đề', 'Viết trọn bài và kiểm tra “mỗi vấn đề một giải pháp”'],
    lec: [
      { h: 'Các biến thể của đề', p: ['Dạng đề: *What problems does this cause? What can be done?* / *What are the causes? What measures can be taken?* / *What are the effects? How can they be reduced?* Đếm số câu hỏi: **mỗi câu hỏi phải có phần trả lời riêng**.', 'Điểm mấu chốt: **giải pháp phải đánh trúng vấn đề đã nêu**. Nêu vấn đề “thiếu hụt việc làm” mà đề xuất “trồng cây” là lệch.'],
        ex: [
          { m: '2 câu hỏi', s: 'What are the causes of this? How can it be solved?', n: 'Thân 1 = nguyên nhân, thân 2 = giải pháp.' },
          { m: '2 câu hỏi', s: 'What problems does it cause? What can governments do?', n: 'Thân 1 = vấn đề, thân 2 = chính phủ làm gì.' }
        ] },
      { h: 'Khung và cách ghép', p: ['**Mở bài**: paraphrase + nói bài sẽ bàn gì. **Thân 1**: 2 vấn đề/nguyên nhân (mỗi cái 1–2 câu giải thích + ví dụ). **Thân 2**: 2 giải pháp, **mỗi giải pháp trả lời đúng một vấn đề ở thân 1** + giải thích cơ chế “vì sao nó hiệu quả”. **Kết**: tóm tắt.', 'Công thức giải pháp: *One effective measure would be to + V, which would + hệ quả tốt. / Another solution is for governments to + V, thereby + V-ing.*'],
        ex: [
          { m: 'vấn đề', s: 'Obesity is rising because people eat more processed food and exercise less.', n: 'Hai nguyên nhân.' },
          { m: 'giải pháp 1', s: 'Governments could tax sugary drinks, which would discourage consumption of processed food.', n: 'Khớp nguyên nhân 1.' },
          { m: 'giải pháp 2', s: 'Schools could also offer daily physical education, thereby encouraging active lifestyles.', n: 'Khớp nguyên nhân 2.' }
        ] },
      { h: 'Giải pháp phải thực tế và có người thực hiện', p: ['Giải pháp tốt nêu **ai làm** (government, schools, companies, individuals), **làm gì**, và **vì sao hiệu quả**. Tránh giải pháp mơ hồ (“people should be more aware”) hoặc phi thực tế (“ban all cars”).', 'Có thể nêu một hạn chế ngắn của giải pháp để bài có chiều sâu: *Although this may be costly in the short term, it would save money over time.*'],
        ex: [
          { m: '❌', s: 'People should think more about the environment.', n: 'Mơ hồ, không rõ ai làm gì.' },
          { m: '✅', s: 'Local councils could introduce deposit schemes for plastic bottles, which would raise recycling rates.', n: 'Ai, làm gì, vì sao hiệu quả.' }
        ] }
    ],
    sample: { prompt: 'In many cities, traffic congestion is a serious problem. What are the main causes, and what measures could be taken to reduce it?',
      versions: [
        { label: 'Giải pháp không khớp, mơ hồ', band: 'TR ≈ 5.5', text: ['Traffic is a big problem in many cities. There are many causes. Cars are one cause. Also many people live in the city.', 'To solve it, people should be more careful. The government should do something. Everyone should think about the problem.', 'In conclusion, traffic is a problem and we must solve it.'] },
        { label: 'Nguyên nhân – giải pháp khớp', band: 'TR ≈ 7.5', text: [
          'Traffic congestion has become a daily frustration in many cities, wasting time and damaging air quality. This essay will identify the main causes and suggest practical measures to reduce it.',
          'Two factors contribute significantly to the problem. First, the number of private cars has risen sharply as incomes grow and public transport remains unreliable in many places. Commuters who find buses overcrowded or infrequent therefore choose to drive. Second, poor urban planning concentrates jobs and shops in city centres, forcing residents from distant suburbs to travel long distances at the same peak hours.',
          'Each cause can be addressed by a targeted measure. To tackle car dependence, governments should invest in frequent, affordable public transport, which would give commuters a realistic alternative; introducing congestion charges in central areas would reinforce this shift by making driving more expensive. To address concentrated demand, city planners could encourage employers to set up offices in suburban hubs, and companies could offer flexible hours or remote work, spreading journeys across the day. Although these policies require upfront investment, they would pay for themselves through reduced delays and healthier cities.',
          'In conclusion, congestion stems largely from reliance on cars and badly planned cities, and it can be reduced by better public transport, charging schemes and more flexible work patterns.'] }
      ],
      notes: [{ q: 'Two factors contribute significantly', n: 'Báo trước hai nguyên nhân.' }, { q: 'Each cause can be addressed by a targeted measure', n: 'Câu cầu nối: giải pháp khớp nguyên nhân.' }, { q: 'which would give commuters a realistic alternative', n: 'Giải thích cơ chế hiệu quả.' }, { q: 'Although these policies require upfront investment, …', n: 'Nhượng bộ ngắn về chi phí.' }] },
    more: [
      { label: 'Mẫu câu giải pháp', text: ['One effective measure would be for governments to + V, which would + V.', 'Another solution is to + V, thereby + V-ing.', 'Schools could play a role by + V-ing, which would help…', 'If companies were required to + V, … would follow.'], note: 'Giữ các khung để mỗi giải pháp có lý do.' },
      { label: 'Bộ ghép nguyên nhân – giải pháp (môi trường)', text: ['Nguyên nhân: factories release untreated waste → Giải pháp: impose strict fines and mandatory filters.', 'Nguyên nhân: consumers rely on single-use plastics → Giải pháp: ban or tax them, and subsidise reusable alternatives.'], note: 'Luôn ghép 1–1.' }
    ],
    drills: [
      { t: 'mcq', q: 'Đề “What are the causes? What can be done?” — thân bài thế nào?', o: ['Chỉ nguyên nhân', 'Thân 1 nguyên nhân, thân 2 giải pháp', 'Chỉ giải pháp', 'Cả hai trong một đoạn ngắn'], a: 1, why: 'Mỗi câu hỏi một phần.' },
      { t: 'mcq', q: 'Giải pháp nào tốt nhất?', o: ['People should be more aware.', 'Local councils could introduce deposit schemes for bottles, which would raise recycling rates.', 'Something must be done.', 'The problem is serious.'], a: 1, why: 'Ai, làm gì, vì sao hiệu quả.' },
      { t: 'mcq', q: 'Nếu nguyên nhân là “public transport kém”, giải pháp khớp là:', o: ['Tăng thuế rượu', 'Đầu tư xe buýt/tàu thường xuyên, giá phải chăng', 'Mở thêm sân golf', 'Cấm trẻ em dùng điện thoại'], a: 1, why: 'Khớp trực tiếp nguyên nhân.' },
      { t: 'mcq', q: 'Cụm nào nối giải pháp với hệ quả tích cực?', o: ['..., which would reduce…', '..., so what', '..., maybe', '..., I think'], a: 0, why: 'Which would + V diễn tả cơ chế.' },
      { t: 'mcq', q: 'Điều nào làm bài “lạc hướng”?', o: ['Giải pháp không liên quan vấn đề nêu ra', 'Dùng ví dụ', 'Dùng nhượng bộ', 'Báo trước ở mở bài'], a: 0, why: 'Giải pháp phải đánh trúng vấn đề.' },
      { t: 'rew', bad: 'The government should do something about pollution.', ans: ['The government should impose stricter emission standards on factories, which would significantly reduce air pollution.'], why: 'Nêu ai, làm gì, hiệu quả (đáp án tham khảo).' },
      { t: 'rew', bad: 'People should be more careful about plastic.', ans: ['Local councils could ban single-use plastic bags, which would reduce the amount of waste entering the ocean.'], why: 'Thay mơ hồ bằng biện pháp cụ thể.' }
    ],
    task: { kind: 't2', prompt: 'In many countries, people are spending more time on screens and less time being physically active. What are the causes of this, and what can be done to encourage a more active lifestyle?', min: 40, words: 250, tips: ['Liệt kê 2 nguyên nhân và 2 giải pháp khớp 1–1 trước khi viết', 'Mỗi giải pháp nêu ai làm, làm gì, vì sao hiệu quả', 'Không thêm ý mới ở kết bài'],
      alt: ['Many young people struggle to find jobs after graduating. What are the causes, and what can be done to help?', 'Food waste is becoming a serious global problem. What problems does it cause, and what measures could reduce it?'] },
    check: ['Trả lời đủ MỌI câu hỏi của đề', 'Mỗi giải pháp khớp một vấn đề/nguyên nhân', 'Giải pháp cụ thể (ai – làm gì – vì sao)', 'Có một nhượng bộ ngắn', 'Đủ 250 chữ']
  }
].forEach(X => { const L = IELTS_WRITING.lessons.find(l => l.n === X.n); if (L) Object.assign(L, X); });
