/* Ngữ pháp tiếng Anh · Tầng 0 — Hồi phục nền (A2 → B1). Chữ-tchi tự biên soạn (giải thích, ví dụ và đáp án nhiễu);
   trình tự chủ điểm tham khảo English Grammar in Use (Murphy) & Cambridge Grammar for IELTS. */
const ENG_FOUNDATION_PACK = {
  "format": "chutchi-pack@1", "id": "eng-foundation",
  "title": "Ngữ pháp tiếng Anh · Tầng 0 — Hồi phục nền (A2→B1)", "lang": "en-GB", "flag": "🇬🇧",
  "desc": "Phần nền cho người đã quên ngữ pháp: từ loại, chủ–vị, mẫu câu, mạo từ, thì, câu hỏi, modal. Giải thích tiếng Việt kèm thuật ngữ tiếng Anh, ví dụ có dịch, ôn bằng câu đục lỗ. Bài 1–4 (20 chủ điểm); bài 5–8 sẽ bổ sung.",
  "units": [
    {
      "title": "Bài 1 · Câu và từ loại", "sub": "Xương sống của câu: từ loại, chủ ngữ–động từ, mẫu câu, câu đơn–ghép–phức", "cards": [],
      "grammar": [
        {
          "title": "Parts of speech – 8 từ loại và cách nhận ra bằng đuôi từ",
          "form": "noun · verb · adjective · adverb · pronoun · preposition · conjunction · determiner",
          "explain": "Mỗi từ tiếng Anh thuộc một từ loại (part of speech), và từ loại quyết định nó đứng ở đâu trong câu. Danh từ (noun) gọi tên người/vật/ý niệm; động từ (verb) chỉ hành động hay trạng thái; tính từ (adjective) bổ nghĩa cho danh từ; trạng từ (adverb) bổ nghĩa cho động từ, tính từ hoặc cả câu. Còn có đại từ (pronoun), giới từ (preposition), liên từ (conjunction) và từ hạn định (determiner: a, the, this, my, some).\n\nMột họ từ có nhiều dạng: decide (v) – decision (n) – decisive (adj) – decisively (adv). Đuôi từ giúp đoán từ loại: -tion, -ment, -ness, -ity → danh từ; -ive, -ous, -al, -ful → tính từ; -ly → thường là trạng từ. Chọn đúng dạng từ (word form) là lỗi hay gặp ở Writing và các bài điền từ.",
          "examples": [
            { "s": "The government made a quick decision about the new law.", "t": "Chính phủ đã đưa ra một quyết định nhanh chóng về luật mới.", "k": "decision", "d": ["decide", "decisive", "decisively"] },
            { "s": "Students should learn to think critically about what they read.", "t": "Sinh viên nên học cách tư duy phản biện về những gì mình đọc.", "k": "critically", "d": ["critical", "criticism", "critic"] },
            { "s": "Air pollution is a serious problem in big cities.", "t": "Ô nhiễm không khí là một vấn đề nghiêm trọng ở các thành phố lớn.", "k": "serious", "d": ["seriously", "seriousness", "series"] }
          ],
          "tip": "Sai: He drove careful. Đúng: He drove carefully. (bổ nghĩa cho động từ phải dùng trạng từ)"
        },
        {
          "title": "Subject + verb – mỗi mệnh đề cần chủ ngữ và động từ chia",
          "form": "S + V · it / there làm chủ ngữ giả",
          "explain": "Khác tiếng Việt (nói được “Mưa rồi”, “Cần học chăm”), mỗi mệnh đề tiếng Anh phải có chủ ngữ (subject) và một động từ đã chia theo thì (finite verb). Khi không có chủ ngữ thật, dùng chủ ngữ giả: it (thời tiết, thời gian, đánh giá: It is important to…) hoặc there (có/tồn tại: There are many reasons…).\n\nĐộng từ nguyên mẫu hay V-ing đứng một mình không làm được động từ chính: ✗ Many people living in cities. ✓ Many people live in cities.",
          "examples": [
            { "s": "It is important to learn from your mistakes.", "t": "Việc học từ sai lầm của mình là điều quan trọng.", "k": "It is", "d": ["Is", "There is", "That is"] },
            { "s": "There are several reasons why young people move abroad.", "t": "Có nhiều lý do khiến giới trẻ ra nước ngoài sống.", "k": "There are", "d": ["It is", "They are", "Are"] },
            { "s": "Many people in this city cycle to work every day.", "t": "Nhiều người ở thành phố này đạp xe đi làm mỗi ngày.", "k": "cycle", "d": ["cycling", "to cycle", "are cycle"] }
          ],
          "tip": "Sai: Is very important to protect the environment. Đúng: It is very important to protect the environment."
        },
        {
          "title": "Five sentence patterns – năm mẫu câu cơ bản",
          "form": "S+V · S+V+O · S+V+C · S+V+O+O · S+V+O+C",
          "explain": "Hầu hết câu tiếng Anh theo một trong năm mẫu: (1) S+V: Prices rose. (2) S+V+O: She wrote an essay. (3) S+V+C (C = bổ ngữ, sau linking verb như be, become, seem, look, feel): He became a teacher. (4) S+V+O+O (give, send, show, tell + người + vật): She gave me advice. (5) S+V+O+C (make, find, keep, consider + tân ngữ + tính từ): The news made them happy.\n\nBiết mẫu câu giúp chọn đúng từ loại sau động từ: sau linking verb dùng tính từ chứ không dùng trạng từ (It looks good, ✗ It looks well); động từ tự động (rise, arise) không có tân ngữ, còn raise cần tân ngữ.",
          "examples": [
            { "s": "Prices in the city centre rose sharply last year.", "t": "Giá cả ở trung tâm thành phố đã tăng mạnh năm ngoái.", "k": "rose", "d": ["raised", "risen", "arose"] },
            { "s": "The teacher gave the class some useful advice.", "t": "Giáo viên đã cho cả lớp vài lời khuyên bổ ích.", "k": "gave the class", "d": ["gave to the class", "gave for the class", "gave at the class"] },
            { "s": "The new policy made public transport cheaper for everyone.", "t": "Chính sách mới làm cho giao thông công cộng rẻ hơn với mọi người.", "k": "cheaper", "d": ["cheaply", "more cheaply", "cheapness"] }
          ],
          "tip": "Sai: The food smells well. Đúng: The food smells good. (linking verb + tính từ)"
        },
        {
          "title": "Simple, compound, complex – câu đơn, câu ghép, câu phức",
          "form": "Simple: 1 mệnh đề · Compound: clause + (and/but/or/so/yet) + clause · Complex: main clause + subordinate clause (because, although, when, if, which…)",
          "explain": "Câu đơn (simple sentence) có một mệnh đề. Câu ghép (compound sentence) nối hai mệnh đề ngang hàng bằng and, but, or, so, yet (thường có dấu phẩy trước liên từ). Câu phức (complex sentence) gồm mệnh đề chính và mệnh đề phụ mở đầu bằng liên từ phụ thuộc (because, although, when, if, while, since) hoặc đại từ quan hệ (who, which, that).\n\nIELTS Writing ở band 7 cần trộn cả ba loại; band 6 thường lặp câu đơn hoặc chỉ nối bằng and. Mệnh đề phụ đứng đầu câu thì có dấu phẩy sau nó: Although it was expensive, I bought it.",
          "examples": [
            { "s": "Many students study abroad because they want a better career.", "t": "Nhiều sinh viên đi du học vì họ muốn có sự nghiệp tốt hơn.", "k": "because", "d": ["so", "and", "but"] },
            { "s": "Although online courses are cheap, they require strong self-discipline.", "t": "Tuy các khoá học trực tuyến rẻ, chúng đòi hỏi tính tự kỷ luật cao.", "k": "Although", "d": ["Because", "So", "But"] },
            { "s": "Heavy rain fell all day, so the match was cancelled.", "t": "Mưa to cả ngày nên trận đấu bị huỷ.", "k": "so", "d": ["but", "because", "although"] }
          ],
          "tip": "Sai: Although it was expensive, but I bought it. Đúng: Although it was expensive, I bought it. (Although và but không đi cùng nhau)"
        }
      ]
    },
    {
      "title": "Bài 2 · Danh từ, mạo từ, lượng từ", "sub": "Đếm được–không đếm được, số nhiều, a/the/∅, lượng từ, sở hữu", "cards": [],
      "grammar": [
        {
          "title": "Countable vs uncountable nouns – danh từ đếm được / không đếm được",
          "form": "a/an + N đếm được số ít · many + N số nhiều · much + N không đếm được · uncountable không thêm -s",
          "explain": "Danh từ đếm được (countable) có số ít và số nhiều (a book – books). Danh từ không đếm được (uncountable) không có số nhiều và không dùng a/an: information, advice, equipment, research, knowledge, evidence, progress, furniture, traffic, news, luggage, work (công việc). Muốn đếm thì thêm đơn vị: a piece of advice, an item of furniture, a piece of research.\n\nNhiều từ đếm được trong tiếng Việt lại không đếm được trong tiếng Anh — đây là lỗi rất phổ biến: ✗ informations, advices, equipments.",
          "examples": [
            { "s": "Teachers can give students useful advice about their careers.", "t": "Giáo viên có thể cho sinh viên những lời khuyên hữu ích về nghề nghiệp.", "k": "advice", "d": ["advices", "an advice", "advise"] },
            { "s": "Recent research shows that sleep affects memory.", "t": "Nghiên cứu gần đây cho thấy giấc ngủ ảnh hưởng đến trí nhớ.", "k": "research", "d": ["researches", "a research", "researchs"] },
            { "s": "The country needs better equipment in its hospitals.", "t": "Đất nước cần trang thiết bị tốt hơn trong các bệnh viện.", "k": "equipment", "d": ["equipments", "an equipment", "a equipment"] }
          ],
          "tip": "Sai: informations / advices / equipments. Đúng: information / advice / equipment, hoặc a piece of information."
        },
        {
          "title": "Plural nouns – số nhiều: đừng quên -s",
          "form": "N + s/es · phụ âm + y → ies · bất quy tắc: man–men, child–children, person–people",
          "explain": "Tiếng Việt không đánh dấu số nhiều nên người học hay quên -s. Quy tắc: thêm -s; tận cùng s, x, ch, sh thêm -es (watch → watches); phụ âm + y → -ies (city → cities). Bất quy tắc cần thuộc: man–men, woman–women, child–children, person–people, foot–feet, tooth–teeth, life–lives, analysis–analyses, phenomenon–phenomena, criterion–criteria.\n\nSau many, several, a few, both, hai/ba…, one of the, a number of, các danh từ phải ở số nhiều. Phải nhớ cả khi viết nhanh lẫn khi nói.",
          "examples": [
            { "s": "One of the main reasons for stress is long working hours.", "t": "Một trong những lý do chính gây căng thẳng là giờ làm việc kéo dài.", "k": "reasons", "d": ["reason", "reasoning", "reasoned"] },
            { "s": "Several cities in Vietnam are introducing electric buses.", "t": "Một số thành phố ở Việt Nam đang đưa vào xe buýt điện.", "k": "cities", "d": ["city", "citys", "citie"] },
            { "s": "Children learn languages faster than adults.", "t": "Trẻ em học ngôn ngữ nhanh hơn người lớn.", "k": "Children", "d": ["Childs", "Childrens", "Child"] }
          ],
          "tip": "Sai: Many student want to study abroad. Đúng: Many students want to study abroad."
        },
        {
          "title": "Articles (1) – a/an, the và không mạo từ",
          "form": "a/an: nhắc lần đầu, “một” · the: người nghe biết là cái nào · ∅: số nhiều/không đếm được nói chung",
          "explain": "A/an dùng với danh từ đếm được số ít khi nói đến một thứ chưa xác định hoặc nhắc lần đầu (a/an theo âm đầu: an hour, an umbrella; a university, a European). The dùng khi người nghe biết rõ là cái nào: đã nhắc trước đó, duy nhất (the sun, the government), hoặc được xác định bởi phần sau (the book that I bought). Không mạo từ (∅) khi nói chung về danh từ số nhiều hoặc không đếm được: Cars cause pollution. Water is essential.\n\nLỗi hay gặp: thiếu mạo từ trước danh từ đếm được số ít (✗ I bought car) và dùng the khi nói chung (✗ The education is important).",
          "examples": [
            { "s": "I bought a laptop last week, and the laptop is already broken.", "t": "Tuần trước tôi mua một chiếc laptop, và chiếc laptop đó đã hỏng.", "k": "the laptop", "d": ["a laptop", "laptop", "an laptop"] },
            { "s": "Technology has changed the way people communicate.", "t": "Công nghệ đã thay đổi cách con người giao tiếp.", "k": "the way", "d": ["a way", "way", "ways"] },
            { "s": "Education is a key factor in reducing poverty.", "t": "Giáo dục là một yếu tố then chốt trong việc giảm nghèo.", "k": "Education", "d": ["The education", "An education", "Educations"] }
          ],
          "tip": "Sai: The education is important. (nói chung) Đúng: Education is important. Sai: She is teacher. Đúng: She is a teacher."
        },
        {
          "title": "Articles (2) – các trường hợp thường gặp",
          "form": "the: duy nhất, so sánh nhất, the + adj chỉ nhóm người · ∅: go to school/work, bữa ăn · a/an: nghề nghiệp, tần suất",
          "explain": "Dùng the với: vật duy nhất (the sun, the internet, the environment); so sánh nhất và số thứ tự (the best, the first); tính từ chỉ nhóm người (the poor, the elderly); tên nước dạng số nhiều hoặc liên bang (the Netherlands, the United States).\n\nKhông dùng the với tên người, hầu hết tên nước/thành phố, bữa ăn (have breakfast), môn học (study biology), và go to school/university/hospital/work khi nói mục đích sử dụng (She is at school = cô ấy đang đi học). Dùng a/an với nghề nghiệp (He is an engineer) và tần suất (three times a week).",
          "examples": [
            { "s": "The elderly need better access to healthcare.", "t": "Người cao tuổi cần được tiếp cận chăm sóc sức khoẻ tốt hơn.", "k": "The elderly", "d": ["Elderly", "The elderlies", "An elderly"] },
            { "s": "Online learning is one of the most effective ways to study languages.", "t": "Học trực tuyến là một trong những cách hiệu quả nhất để học ngoại ngữ.", "k": "the most effective", "d": ["most effective", "a most effective", "the more effective"] },
            { "s": "My sister works as a nurse at the local hospital.", "t": "Chị tôi làm y tá ở bệnh viện địa phương.", "k": "a nurse", "d": ["nurse", "an nurse", "nurses"] }
          ],
          "tip": "Sai: She goes to the school every day. (đi học) Đúng: She goes to school every day."
        },
        {
          "title": "Quantifiers – some, any, much, many, (a) few, (a) little",
          "form": "many/(a) few + N số nhiều · much/(a) little + N không đếm được · a lot of/some/any + cả hai",
          "explain": "Many, few, several, a number of đi với danh từ đếm được số nhiều; much, little, an amount of đi với danh từ không đếm được; a lot of, plenty of, some, any, most, all dùng được cả hai. Some thường trong câu khẳng định, any trong câu phủ định và câu hỏi.\n\nFew/little (ít, gần như không có – sắc thái tiêu cực) khác a few/a little (có một ít – sắc thái tích cực). Much hiếm khi dùng trong câu khẳng định, nên dùng a lot of. Enough đứng trước danh từ (enough money), sau tính từ (tall enough). Each/every + danh từ số ít.",
          "examples": [
            { "s": "There are too many cars on the road during rush hour.", "t": "Có quá nhiều ô tô trên đường vào giờ cao điểm.", "k": "many cars", "d": ["much cars", "a lot cars", "many car"] },
            { "s": "We did not receive much information about the project.", "t": "Chúng tôi không nhận được nhiều thông tin về dự án.", "k": "much information", "d": ["many information", "a few information", "many informations"] },
            { "s": "Every student has to submit a report by Friday.", "t": "Mọi sinh viên phải nộp một báo cáo trước thứ Sáu.", "k": "Every student", "d": ["Every students", "All student", "Each students"] }
          ],
          "tip": "Sai: many informations / a lot of peoples / much people. Đúng: much information / a lot of people / many people."
        },
        {
          "title": "Possessives and noun modifiers – 's, of, danh từ bổ nghĩa danh từ",
          "form": "người: Noun's · vật: the N of N · noun + noun (a traffic jam) · a two-hour trip",
          "explain": "Dùng 's cho người và động vật (my sister's job), dùng of cho vật và ý niệm (the cause of the problem, the end of the year). Danh từ số nhiều đã có -s thì chỉ thêm dấu nháy: students' opinions.\n\nTiếng Anh dùng danh từ làm định ngữ đặt trước danh từ chính: a traffic jam, a health problem, an exam result. Danh từ đứng trước giữ dạng số ít, kể cả khi có số đếm: a ten-minute walk (✗ a ten-minutes walk). Tiếng Việt đặt định ngữ sau (kẹt xe thành phố), tiếng Anh đặt trước (city traffic).",
          "examples": [
            { "s": "The students' opinions about homework vary widely.", "t": "Ý kiến của các sinh viên về bài tập về nhà rất khác nhau.", "k": "students'", "d": ["student's", "students", "studens'"] },
            { "s": "The main cause of the problem is a lack of funding.", "t": "Nguyên nhân chính của vấn đề là thiếu kinh phí.", "k": "cause of", "d": ["cause's", "cause for", "cause to"] },
            { "s": "Many workers have a two-hour journey to the office every day.", "t": "Nhiều người lao động mất hành trình hai giờ để đến văn phòng mỗi ngày.", "k": "two-hour", "d": ["two-hours", "two hours", "twos hour"] }
          ],
          "tip": "Sai: a five-years plan / the opinion's of students. Đúng: a five-year plan / the opinions of students."
        }
      ]
    },
    {
      "title": "Bài 3 · Động từ và thì cơ bản", "sub": "Hiện tại đơn, hiện tại tiếp diễn, quá khứ đơn, hiện tại hoàn thành, tương lai, hoà hợp chủ–vị", "cards": [],
      "grammar": [
        {
          "title": "Present simple – thói quen, sự thật và -s ngôi thứ ba",
          "form": "I/you/we/they + V · he/she/it + V-s/es · does/do + not + V · Does/Do + S + V?",
          "explain": "Hiện tại đơn (present simple) diễn tả thói quen, sự thật, lịch cố định. Với he/she/it (và danh từ số ít), động từ thêm -s/-es: works, goes, studies (phụ âm + y → ies). Phủ định và nghi vấn dùng do/does + động từ nguyên mẫu; khi đã có does thì động từ không còn -s: She doesn't work (✗ doesn't works).\n\nTrạng từ tần suất (always, usually, often, sometimes, never) đứng trước động từ thường và sau động từ be. Quên -s ngôi thứ ba là lỗi rất hay gặp khi nói nhanh.",
          "examples": [
            { "s": "My brother studies at a technical college in Hue.", "t": "Anh trai tôi học ở một trường cao đẳng kỹ thuật ở Huế.", "k": "studies", "d": ["study", "studys", "studied"] },
            { "s": "The company does not employ people under eighteen.", "t": "Công ty không tuyển người dưới mười tám tuổi.", "k": "does not employ", "d": ["does not employs", "do not employ", "not employ"] },
            { "s": "She usually walks to work because the office is close.", "t": "Cô ấy thường đi bộ đi làm vì văn phòng ở gần.", "k": "usually walks", "d": ["walks usually", "usually walk", "is usually walks"] }
          ],
          "tip": "Sai: He go to school by bike. / She doesn't likes tea. Đúng: He goes to school by bike. / She doesn't like tea."
        },
        {
          "title": "Present continuous – đang diễn ra, tạm thời, kế hoạch",
          "form": "am/is/are + V-ing",
          "explain": "Hiện tại tiếp diễn (present continuous) dùng cho việc đang diễn ra lúc nói, tình huống tạm thời, xu hướng đang thay đổi và kế hoạch đã sắp xếp (I'm meeting him tomorrow). Cách thêm -ing: bỏ -e (make → making); gấp đôi phụ âm cuối ở từ ngắn (run → running); lie → lying.\n\nĐộng từ chỉ trạng thái (know, like, want, believe, need, belong) thường không dùng ở thì tiếp diễn: ✗ I am wanting a coffee. (Phần động từ trạng thái nói kỹ hơn trong gói B2→C1.)",
          "examples": [
            { "s": "At the moment, I am preparing for my final exams.", "t": "Lúc này tôi đang chuẩn bị cho kỳ thi cuối kỳ.", "k": "am preparing", "d": ["prepare", "am prepare", "prepared"] },
            { "s": "More young people are choosing to live alone these days.", "t": "Dạo này ngày càng nhiều người trẻ chọn sống một mình.", "k": "are choosing", "d": ["choose", "are choose", "is choosing"] },
            { "s": "Look! The children are running across the playground.", "t": "Nhìn kìa! Bọn trẻ đang chạy băng qua sân chơi.", "k": "are running", "d": ["are runing", "run", "are runned"] }
          ],
          "tip": "Sai: I am agree with you. / He is wanting a new phone. Đúng: I agree with you. / He wants a new phone."
        },
        {
          "title": "Past simple – quá khứ đã kết thúc (có quy tắc và bất quy tắc)",
          "form": "V-ed / V2 (bất quy tắc) · did + not + V · Did + S + V?",
          "explain": "Quá khứ đơn (past simple) nói về hành động đã kết thúc tại thời điểm xác định trong quá khứ (yesterday, last year, in 2019, two years ago). Động từ có quy tắc thêm -ed (worked, studied, stopped); động từ bất quy tắc phải thuộc: go–went, buy–bought, take–took, see–saw, write–wrote, make–made, think–thought, begin–began, give–gave.\n\nPhủ định và nghi vấn dùng did + động từ nguyên mẫu: Did you go? (✗ Did you went?), I didn't see him.",
          "examples": [
            { "s": "Last summer, we travelled to Da Nang by train.", "t": "Mùa hè năm ngoái, chúng tôi đi tàu hoả đến Đà Nẵng.", "k": "travelled", "d": ["travel", "have travelled", "travelling"] },
            { "s": "She bought a second-hand bike two years ago.", "t": "Cô ấy mua một chiếc xe đạp cũ cách đây hai năm.", "k": "bought", "d": ["buyed", "buy", "has bought"] },
            { "s": "Did you finish the report before the deadline?", "t": "Bạn đã hoàn thành báo cáo trước hạn chưa?", "k": "Did you finish", "d": ["Did you finished", "Do you finish", "Have you finish"] }
          ],
          "tip": "Sai: Yesterday I go to the library. / Did she went? Đúng: Yesterday I went to the library. / Did she go?"
        },
        {
          "title": "Present perfect vs past simple – have/has + V3",
          "form": "have/has + V3 · for + khoảng thời gian · since + mốc thời gian",
          "explain": "Hiện tại hoàn thành (present perfect) = have/has + quá khứ phân từ (V3). Dùng cho: (1) hành động bắt đầu trong quá khứ và còn kéo dài đến nay (I have lived here for ten years); (2) kinh nghiệm cho đến nay, không nói rõ lúc nào (I have visited Japan); (3) kết quả còn liên quan hiện tại (The price has risen).\n\nNếu có mốc quá khứ xác định (yesterday, in 2020, last week, ago) thì dùng past simple: ✗ I have seen him yesterday. For + khoảng thời gian (for three years), since + mốc (since 2020). Dấu hiệu hay đi cùng: already, yet, just, ever, never, so far, recently.",
          "examples": [
            { "s": "I have studied English for more than five years.", "t": "Tôi đã học tiếng Anh hơn năm năm.", "k": "have studied", "d": ["studied", "study", "am studying"] },
            { "s": "The city has built three new bridges since 2015.", "t": "Thành phố đã xây ba cây cầu mới kể từ năm 2015.", "k": "has built", "d": ["built", "have built", "is building"] },
            { "s": "They moved to London in 2018, and they have lived there ever since.", "t": "Họ chuyển đến London năm 2018 và sống ở đó từ đó đến nay.", "k": "have lived", "d": ["lived", "live", "are living"] }
          ],
          "tip": "Sai: I have seen him yesterday. / I live here since 2020. Đúng: I saw him yesterday. / I have lived here since 2020."
        },
        {
          "title": "Future forms – will, be going to, present continuous",
          "form": "will + V · be going to + V · am/is/are + V-ing (kế hoạch) · if/when + hiện tại đơn",
          "explain": "Will: quyết định ngay lúc nói (I'll help you), dự đoán dựa trên ý kiến (I think prices will rise), lời hứa, đề nghị. Be going to: dự định đã có từ trước (I'm going to study law), hoặc dự đoán dựa trên dấu hiệu đang thấy (Look at those clouds — it's going to rain). Hiện tại tiếp diễn: lịch hẹn đã sắp xếp (We're meeting at 8).\n\nSau if, when, as soon as, before, until nói về tương lai thì dùng hiện tại đơn, không dùng will: If it rains tomorrow, we will stay home. (✗ If it will rain).",
          "examples": [
            { "s": "I think more people will work from home in the future.", "t": "Tôi nghĩ trong tương lai sẽ có nhiều người làm việc tại nhà hơn.", "k": "will work", "d": ["will works", "are work", "working"] },
            { "s": "Look at those dark clouds — it is going to rain soon.", "t": "Nhìn đám mây đen kia kìa — sắp mưa rồi.", "k": "is going to rain", "d": ["is going to raining", "goes to rain", "going rain"] },
            { "s": "If the weather is bad tomorrow, we will cancel the trip.", "t": "Nếu mai thời tiết xấu, chúng tôi sẽ huỷ chuyến đi.", "k": "is bad", "d": ["will be bad", "would be bad", "was be bad"] }
          ],
          "tip": "Sai: If I will have time, I will call you. Đúng: If I have time, I will call you."
        },
        {
          "title": "Subject–verb agreement – hoà hợp chủ ngữ và động từ",
          "form": "số ít → is/was/has/V-s · số nhiều → are/were/have/V · the number of + số ít · a number of + số nhiều",
          "explain": "Động từ chia theo chủ ngữ chính (head noun), không theo danh từ đứng gần nó: The cost of living in big cities is rising. Danh từ không đếm được dùng động từ số ít (Information is…); each, every, everyone, nobody + số ít; both + số nhiều. The number of + danh từ số nhiều → động từ số ít (The number of cars is growing); a number of + danh từ số nhiều → động từ số nhiều (A number of people agree).\n\nChủ ngữ nối bằng and → số nhiều (Reading and writing are…); either…or / neither…nor chia theo chủ ngữ gần động từ hơn.",
          "examples": [
            { "s": "The number of international students is growing every year.", "t": "Số lượng sinh viên quốc tế tăng lên mỗi năm.", "k": "is growing", "d": ["are growing", "grow", "have grown"] },
            { "s": "A number of experts believe that the policy will fail.", "t": "Một số chuyên gia cho rằng chính sách này sẽ thất bại.", "k": "believe", "d": ["believes", "is believing", "believing"] },
            { "s": "The quality of the roads in rural areas has improved.", "t": "Chất lượng đường sá ở nông thôn đã được cải thiện.", "k": "has improved", "d": ["have improved", "are improved", "improve"] }
          ],
          "tip": "Sai: The cost of houses are rising. / Everyone have their own opinion. Đúng: The cost of houses is rising. / Everyone has their own opinion."
        }
      ]
    },
    {
      "title": "Bài 4 · Câu hỏi, phủ định và động từ khuyết thiếu", "sub": "Phủ định, câu hỏi Yes/No và Wh-, modal verbs: cấu trúc và nghĩa thường dùng", "cards": [],
      "grammar": [
        {
          "title": "Negation – phủ định: trợ động từ + not, no, never",
          "form": "be + not · do/does/did + not + V · have/has + not + V3 · modal + not + V · no + N",
          "explain": "Phủ định: thêm not sau trợ động từ (be, have, do, modal): is not (isn't), have not (haven't), do not (don't), cannot (can't), will not (won't). Động từ thường cần do/does/did: ✗ I not like it → I don't like it. Tiếng Anh chỉ cho một phủ định trong mệnh đề: ✗ I don't know nothing → I don't know anything / I know nothing.\n\nNo + danh từ = not any: There is no solution = There isn't any solution. Never, hardly, rarely, scarcely đã mang nghĩa phủ định nên không thêm not.",
          "examples": [
            { "s": "Many small businesses do not have enough capital to expand.", "t": "Nhiều doanh nghiệp nhỏ không có đủ vốn để mở rộng.", "k": "do not have", "d": ["not have", "does not have", "do not has"] },
            { "s": "There isn't any easy solution to traffic congestion.", "t": "Không có giải pháp dễ dàng nào cho nạn tắc đường.", "k": "isn't any", "d": ["isn't no", "not any", "aren't any"] },
            { "s": "He has never been to a foreign country.", "t": "Anh ấy chưa bao giờ ra nước ngoài.", "k": "has never been", "d": ["has never be", "has not never been", "is never been"] }
          ],
          "tip": "Sai: I don't know nothing. / She not agree. Đúng: I don't know anything. / She doesn't agree."
        },
        {
          "title": "Yes/No questions and Wh-questions – trật tự trợ động từ + chủ ngữ",
          "form": "Aux + S + V? · Wh-word + aux + S + V? · Wh-word (là chủ ngữ) + V?",
          "explain": "Câu hỏi Yes/No: đảo trợ động từ lên trước chủ ngữ: Are you ready? Can she swim? Does he work here? Câu hỏi Wh- (what, where, when, why, who, how, which): Wh + trợ động từ + chủ ngữ + động từ: Why did the prices rise? Câu hỏi Speaking Part 1 thường ở dạng này, nên cần quen cả khi nghe.\n\nKhi từ để hỏi chính là chủ ngữ thì không đảo và không cần do/did: Who invented the telephone? (✗ Who did invent), What happened? (✗ What did happen?)",
          "examples": [
            { "s": "Why do so many young people prefer online shopping?", "t": "Tại sao nhiều người trẻ thích mua sắm trực tuyến hơn?", "k": "Why do", "d": ["Why does", "Why are", "Why you"] },
            { "s": "Does your hometown have a good public transport system?", "t": "Quê bạn có hệ thống giao thông công cộng tốt không?", "k": "Does your hometown have", "d": ["Do your hometown have", "Does your hometown has", "Have your hometown"] },
            { "s": "Who invented the first mechanical clock?", "t": "Ai đã phát minh ra chiếc đồng hồ cơ đầu tiên?", "k": "invented", "d": ["did invent", "did invented", "inventing"] }
          ],
          "tip": "Sai: Where you live? / What did happen? Đúng: Where do you live? / What happened?"
        },
        {
          "title": "Modal verbs – cấu trúc: modal + V nguyên mẫu",
          "form": "S + can/could/may/might/will/would/shall/should/must + V (không to, không -s)",
          "explain": "Động từ khuyết thiếu (modal verbs) luôn đi với động từ nguyên mẫu không to và không chia -s, -ed: She can swim (✗ She cans swim, ✗ can to swim). Phủ định: can't/cannot, mustn't, shouldn't; nghi vấn đảo lên đầu câu: Can you help? Modal không có dạng nguyên mẫu hay V-ing; khi cần thì thay bằng cụm khác: can → be able to, must → have to.\n\nSau modal không dùng thêm trợ động từ do: ✗ Do you can swim? → Can you swim?",
          "examples": [
            { "s": "Governments should invest more money in public transport.", "t": "Chính phủ nên đầu tư nhiều tiền hơn vào giao thông công cộng.", "k": "should invest", "d": ["should to invest", "should invests", "should investing"] },
            { "s": "She can speak three languages fluently.", "t": "Cô ấy nói trôi chảy ba thứ tiếng.", "k": "can speak", "d": ["can speaks", "can to speak", "cans speak"] },
            { "s": "Could you tell me how to get to the station?", "t": "Bạn có thể chỉ giúp tôi đường đến nhà ga không?", "k": "Could you tell", "d": ["Could you to tell", "Did you could tell", "Could you telling"] }
          ],
          "tip": "Sai: She cans swim. / He must to go. Đúng: She can swim. / He must go."
        },
        {
          "title": "Modal meanings – can, may, must, have to, should",
          "form": "khả năng · xin phép · lời khuyên · nghĩa vụ · suy đoán",
          "explain": "Can/could: khả năng, xin phép (Can I…?), đề nghị lịch sự (Could you…?). May/might: khả năng có thể xảy ra (It may rain), xin phép trang trọng. Should: lời khuyên, kỳ vọng (You should rest). Must: nghĩa vụ mạnh theo ý người nói, hoặc suy đoán chắc chắn (He must be tired). Have to: nghĩa vụ đến từ bên ngoài (luật, quy định): We have to wear uniforms.\n\nMustn't = cấm đoán; don't have to = không cần thiết — hai nghĩa khác hẳn nhau. Trong IELTS Writing, modal (may, might, can, could, tend to) còn dùng để giảm độ chắc chắn của nhận định (hedging); phần này sẽ học sâu ở Tầng 2.",
          "examples": [
            { "s": "You mustn't use your phone during the exam.", "t": "Bạn không được dùng điện thoại trong giờ thi.", "k": "mustn't", "d": ["don't have to", "needn't", "mayn't"] },
            { "s": "Students don't have to wear a uniform in some countries.", "t": "Học sinh không cần phải mặc đồng phục ở một số nước.", "k": "don't have to", "d": ["mustn't", "can't", "shouldn't"] },
            { "s": "It may rain this afternoon, so take an umbrella.", "t": "Chiều nay có thể mưa, nên mang theo ô nhé.", "k": "may rain", "d": ["may to rain", "mays rain", "must rain"] }
          ],
          "tip": "Đừng nhầm: mustn't (cấm) ≠ don't have to (không cần)."
        }
      ]
    }
  ]
};
