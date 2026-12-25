/* Kết hợp từ theo 12 tuần học — Chữ-tchi tự biên soạn (nghĩa, câu ví dụ, bản dịch). Mỗi dòng: cụm | nghĩa | câu | dịch. */
const ENG_COLLOC_PACK = (() => {
  const u = (title, sub, text) => ({ title, sub, cards: text.trim().split('\n').map(l => { const [word, meaning, s, t] = l.trim().split('|'); return { word, ipa: '', pos: 'collocation', meaning, def: '', examples: [{ s, t }], part: 'Kết hợp từ' }; }) });
  return { format: 'chutchi-pack@1', id: 'eng-colloc', title: 'Kết hợp từ theo tuần', lang: 'en-GB', flag: '🇬🇧', desc: '144 cụm từ đi với nhau, chia theo 12 tuần.', units: [
    u('Week 1 · Study', 'Học hành, thi cử', `
meet a deadline|kịp hạn chót|I stayed up late to meet a deadline.|Tôi thức khuya để kịp hạn nộp.
sit an exam|dự thi|Students sit an exam at the end of the year.|Sinh viên dự thi vào cuối năm.
learn by heart|học thuộc lòng|We had to learn by heart a poem every week.|Tuần nào chúng tôi cũng phải học thuộc một bài thơ.
a steep learning curve|giai đoạn đầu phải học rất nhanh|The first term was a steep learning curve for me.|Học kỳ đầu tôi phải học dồn dập.
draw a conclusion|rút ra kết luận|It is too early to draw a conclusion.|Còn quá sớm để rút ra kết luận.
raise a question|đặt ra một câu hỏi|The results raise a question about safety.|Kết quả đặt ra một câu hỏi về độ an toàn.
broaden your horizons|mở mang tầm mắt|Living abroad can broaden your horizons.|Sống ở nước ngoài có thể mở mang tầm mắt.
a gifted child|đứa trẻ có năng khiếu|A gifted child may still feel bored at school.|Một đứa trẻ có năng khiếu vẫn có thể thấy chán ở trường.
play truant|trốn học|He used to play truant and read by the canal.|Hồi đó cậu hay trốn học ra đọc sách bên con kênh.
hand in an assignment|nộp bài tập|Please hand in an assignment every Friday.|Hãy nộp một bài tập vào mỗi thứ Sáu.
lose concentration|mất tập trung|I lose concentration after an hour of reading.|Đọc được một tiếng là tôi mất tập trung.
in-depth knowledge|kiến thức chuyên sâu|The job requires in-depth knowledge of law.|Công việc đòi hỏi kiến thức chuyên sâu về luật.`),
    u('Week 2 · Work', 'Công việc, sự nghiệp', `
earn a living|kiếm sống|Few poets earn a living from their books.|Ít nhà thơ sống được nhờ sách.
hand in your notice|nộp đơn nghỉ việc|You must hand in your notice a month early.|Bạn phải nộp đơn nghỉ trước một tháng.
a heavy workload|khối lượng công việc nặng|Nurses cope with a heavy workload.|Y tá xoay xở với khối lượng công việc nặng.
career prospects|triển vọng nghề nghiệp|A degree may improve your career prospects.|Bằng cấp có thể cải thiện triển vọng nghề nghiệp.
job security|sự ổn định công việc|Freelancers have little job security.|Người làm tự do ít có sự ổn định công việc.
gain experience|tích luỹ kinh nghiệm|Volunteering is a good way to gain experience.|Làm tình nguyện là cách tốt để tích luỹ kinh nghiệm.
take on responsibility|gánh vác trách nhiệm|Young staff are eager to take on responsibility.|Nhân viên trẻ háo hức nhận trách nhiệm.
strike a balance|giữ cân bằng|It is hard to strike a balance between work and family.|Khó mà giữ cân bằng giữa công việc và gia đình.
a dead-end job|công việc không có tương lai|He felt trapped in a dead-end job.|Anh thấy kẹt trong một công việc không có tương lai.
menial tasks|việc vặt, việc chân tay|Interns are often given menial tasks.|Thực tập sinh hay bị giao việc vặt.
job satisfaction|sự hài lòng với công việc|Pay matters less than job satisfaction.|Lương ít quan trọng hơn sự hài lòng với công việc.
set a goal|đặt mục tiêu|First, set a goal you can measure.|Trước hết, hãy đặt một mục tiêu đo được.`),
    u('Week 3 · People', 'Tính cách, tình thân', `
a lifelong friend|người bạn cả đời|She became a lifelong friend.|Cô ấy trở thành người bạn cả đời.
a stubborn streak|nét bướng bỉnh|He has a stubborn streak, like his father.|Anh ấy có nét bướng bỉnh giống cha.
keep a promise|giữ lời hứa|Eveline struggles to keep a promise to her mother.|Eveline giằng co để giữ lời hứa với mẹ.
lose your temper|mất bình tĩnh|Try not to lose your temper with children.|Cố đừng nổi nóng với trẻ con.
form a bond|gắn bó với nhau|Travellers often form a bond quickly.|Người đi xa thường gắn bó với nhau rất nhanh.
have a lot in common|có nhiều điểm chung|My sister and I have a lot in common.|Chị em tôi có nhiều điểm chung.
a warm welcome|sự đón tiếp nồng hậu|The village gave us a warm welcome.|Dân làng đón chúng tôi nồng hậu.
hold a grudge|để bụng, thù dai|Life is too short to hold a grudge.|Đời quá ngắn để mà thù dai.
moral support|sự động viên tinh thần|I went along to give moral support.|Tôi đi cùng để động viên tinh thần.
make a good impression|gây ấn tượng tốt|He was nervous and wanted to make a good impression.|Anh hồi hộp và muốn gây ấn tượng tốt.
a sense of humour|khiếu hài hước|A sense of humour helps in hard times.|Khiếu hài hước giúp ta lúc khó khăn.
grow apart|dần xa cách|Old friends sometimes grow apart.|Bạn cũ đôi khi dần xa cách.`),
    u('Week 4 · Home life', 'Nhà cửa, ăn uống, nếp sống', `
do the household chores|làm việc nhà|We take turns to do the household chores.|Chúng tôi thay phiên làm việc nhà.
a balanced diet|chế độ ăn cân đối|A balanced diet includes plenty of vegetables.|Chế độ ăn cân đối gồm nhiều rau.
a hearty meal|bữa ăn no nê, ấm bụng|After the walk we had a hearty meal.|Đi bộ xong chúng tôi ăn một bữa no nê.
feel at home|thấy thoải mái như ở nhà|The host made me feel at home.|Chủ nhà khiến tôi thấy như ở nhà mình.
living conditions|điều kiện sống|Living conditions improved after the war.|Điều kiện sống được cải thiện sau chiến tranh.
within walking distance|đi bộ là tới|The market is within walking distance.|Chợ ở ngay gần, đi bộ là tới.
a close-knit community|cộng đồng gắn bó|She grew up in a close-knit community.|Cô lớn lên trong một cộng đồng gắn bó.
set the table|bày bàn ăn|Could you set the table, please?|Bạn bày bàn giúp nhé?
a daily routine|nếp sinh hoạt hằng ngày|A daily routine gives the day a shape.|Nếp sinh hoạt cho mỗi ngày một hình hài.
peace and quiet|sự yên tĩnh|I moved here for the peace and quiet.|Tôi chuyển tới đây vì sự yên tĩnh.
affordable housing|nhà ở giá phải chăng|Cities need more affordable housing.|Các thành phố cần thêm nhà ở giá phải chăng.
break a habit|bỏ một thói quen|It takes weeks to break a habit.|Phải mất nhiều tuần để bỏ một thói quen.`),
    u('Week 5 · Books and art', 'Sách, phim, tranh', `
a gripping plot|cốt truyện cuốn hút|The novel has a gripping plot.|Cuốn tiểu thuyết có cốt truyện cuốn hút.
read between the lines|hiểu ý ngầm|With Joyce, you must read between the lines.|Đọc Joyce thì phải hiểu những gì không nói ra.
rave reviews|lời khen nức nở|The film opened to rave reviews.|Phim ra mắt và được khen nức nở.
a vivid description|lời tả sống động|The story opens with a vivid description of the street.|Truyện mở đầu bằng lời tả con phố rất sống động.
evoke a mood|gợi lên một tâm trạng|A few details are enough to evoke a mood.|Vài chi tiết là đủ gợi lên một tâm trạng.
the main character|nhân vật chính|The main character never leaves the city.|Nhân vật chính không bao giờ rời thành phố.
a recurring theme|chủ đề trở đi trở lại|Escape is a recurring theme in Dubliners.|Thoát ly là chủ đề trở đi trở lại trong Dubliners.
capture the imagination|khơi dậy trí tưởng tượng|Wild places capture the imagination.|Những nơi hoang dã khơi dậy trí tưởng tượng.
open to interpretation|có thể hiểu theo nhiều cách|The ending is open to interpretation.|Cái kết có thể hiểu theo nhiều cách.
stand the test of time|sống mãi với thời gian|Few novels stand the test of time.|Ít tiểu thuyết sống mãi với thời gian.
a work of art|tác phẩm nghệ thuật|A letter can be a work of art.|Một lá thư cũng có thể là tác phẩm nghệ thuật.
artistic merit|giá trị nghệ thuật|Critics questioned its artistic merit.|Giới phê bình nghi ngờ giá trị nghệ thuật của nó.`),
    u('Week 6 · Travel', 'Đi lại, du lịch', `
off the beaten track|nơi ít người lui tới|We stayed in a village off the beaten track.|Chúng tôi ở một ngôi làng ít người lui tới.
heavy traffic|giao thông đông đúc|Heavy traffic delayed the bus.|Xe cộ đông đúc làm xe buýt trễ.
catch a glimpse of|thoáng thấy|From the train you may catch a glimpse of the sea.|Từ trên tàu bạn có thể thoáng thấy biển.
board a ship|lên tàu|Passengers waited all night to board a ship.|Hành khách đợi cả đêm để lên tàu.
a scenic route|cung đường ngắm cảnh|Let us take a scenic route home.|Mình đi đường ngắm cảnh về nhà nhé.
a popular destination|điểm đến được ưa chuộng|Hội An is a popular destination.|Hội An là điểm đến được ưa chuộng.
mass tourism|du lịch đại trà|Mass tourism can damage old towns.|Du lịch đại trà có thể làm hại phố cổ.
public transport|phương tiện công cộng|Good public transport reduces pollution.|Phương tiện công cộng tốt giúp giảm ô nhiễm.
the rush hour|giờ cao điểm|Avoid the rush hour if you can.|Nếu được thì tránh giờ cao điểm.
break the journey|dừng nghỉ giữa đường|We decided to break the journey in Huế.|Chúng tôi quyết định dừng nghỉ ở Huế.
local customs|phong tục địa phương|Visitors should respect local customs.|Du khách nên tôn trọng phong tục địa phương.
feel homesick|nhớ nhà|Many students feel homesick at first.|Lúc đầu nhiều sinh viên nhớ nhà.`),
    u('Week 7 · Environment', 'Thiên nhiên, khí hậu', `
carbon emissions|khí thải carbon|Trains produce lower carbon emissions than planes.|Tàu hoả thải ít carbon hơn máy bay.
an endangered species|loài có nguy cơ tuyệt chủng|The saola is an endangered species.|Sao la là loài có nguy cơ tuyệt chủng.
renewable energy|năng lượng tái tạo|Costs of renewable energy have fallen.|Chi phí năng lượng tái tạo đã giảm.
do damage|gây hại|A single storm can do damage for years.|Một cơn bão có thể gây hại suốt nhiều năm.
torrential rain|mưa như trút|Torrential rain flooded the fields.|Mưa như trút làm ngập ruộng đồng.
take action|hành động|Governments must take action now.|Chính phủ phải hành động ngay.
a natural habitat|môi trường sống tự nhiên|Forests are a natural habitat for many birds.|Rừng là môi trường sống tự nhiên của nhiều loài chim.
raise awareness|nâng cao nhận thức|Posters help to raise awareness.|Áp phích giúp nâng cao nhận thức.
global warming|sự nóng lên toàn cầu|Global warming affects farmers first.|Nóng lên toàn cầu ảnh hưởng tới nông dân trước tiên.
dispose of waste|xử lý rác thải|Factories must dispose of waste safely.|Nhà máy phải xử lý rác thải an toàn.
a long-term solution|giải pháp lâu dài|Banning cars is not a long-term solution.|Cấm ô tô không phải là giải pháp lâu dài.
natural resources|tài nguyên thiên nhiên|The country is rich in natural resources.|Đất nước này giàu tài nguyên thiên nhiên.`),
    u('Week 8 · Media and society', 'Tin tức, vấn đề xã hội', `
spread a rumour|lan truyền tin đồn|It takes seconds to spread a rumour online.|Chỉ mất vài giây để tung tin đồn trên mạng.
hit the headlines|lên trang nhất|The scandal hit the headlines in May.|Vụ bê bối lên trang nhất hồi tháng Năm.
invade someone's privacy|xâm phạm đời tư|Reporters should not invade someone's privacy.|Phóng viên không nên xâm phạm đời tư người khác.
public opinion|dư luận|Newspapers can shape public opinion.|Báo chí có thể định hướng dư luận.
a reliable source|nguồn tin đáng tin|Always look for a reliable source.|Luôn tìm một nguồn đáng tin.
bridge the gap|thu hẹp khoảng cách|Schools can help bridge the gap between rich and poor.|Trường học có thể giúp thu hẹp khoảng cách giàu nghèo.
the breaking news|tin nóng|We watched the breaking news in silence.|Chúng tôi lặng lẽ xem tin nóng.
social norms|chuẩn mực xã hội|Fiction often breaks social norms.|Văn chương thường phá vỡ chuẩn mực xã hội.
face discrimination|chịu phân biệt đối xử|Many older workers face discrimination.|Nhiều người lao động lớn tuổi chịu phân biệt đối xử.
a wide audience|đông đảo công chúng|The podcast reached a wide audience.|Podcast này đến được với đông đảo người nghe.
antisocial behaviour|hành vi gây rối|Street lights reduce antisocial behaviour.|Đèn đường giúp giảm hành vi gây rối.
freedom of speech|tự do ngôn luận|Freedom of speech has limits in every country.|Ở nước nào tự do ngôn luận cũng có giới hạn.`),
    u('Week 9 · Health', 'Sức khoẻ, tuổi tác', `
catch a cold|bị cảm|I always catch a cold in January.|Tháng Giêng nào tôi cũng bị cảm.
make a full recovery|hồi phục hoàn toàn|Doctors expect her to make a full recovery.|Bác sĩ cho rằng cô sẽ hồi phục hoàn toàn.
mental health|sức khoẻ tinh thần|Exercise is good for mental health.|Tập thể dục tốt cho sức khoẻ tinh thần.
relieve stress|giảm căng thẳng|A short walk can relieve stress.|Đi dạo một lát có thể giảm căng thẳng.
a side effect|tác dụng phụ|Sleepiness is a side effect of the drug.|Buồn ngủ là một tác dụng phụ của thuốc.
life expectancy|tuổi thọ trung bình|Life expectancy has risen steadily.|Tuổi thọ trung bình tăng đều.
get into shape|lấy lại vóc dáng, sức khoẻ|He swims to get into shape.|Anh ấy bơi để lấy lại sức khoẻ.
a sedentary lifestyle|lối sống ít vận động|A sedentary lifestyle harms the heart.|Lối sống ít vận động hại tim.
an ageing population|dân số già hoá|Japan has an ageing population.|Nhật Bản có dân số già hoá.
prescribe medicine|kê thuốc|Only doctors can prescribe medicine.|Chỉ bác sĩ mới được kê thuốc.
a healthy appetite|ăn ngon miệng|Children with a healthy appetite sleep well.|Trẻ ăn ngon miệng thì ngủ ngon.
prevent disease|ngừa bệnh|Clean water helps prevent disease.|Nước sạch giúp ngừa bệnh.`),
    u('Week 10 · Technology and money', 'Công nghệ, kinh tế', `
cutting-edge technology|công nghệ tiên tiến nhất|The lab uses cutting-edge technology.|Phòng thí nghiệm dùng công nghệ tiên tiến nhất.
have access to|được tiếp cận|Not all pupils have access to a computer.|Không phải học sinh nào cũng có máy tính dùng.
economic growth|tăng trưởng kinh tế|Economic growth slowed last year.|Tăng trưởng kinh tế chậm lại năm ngoái.
make ends meet|xoay xở đủ sống|Her family could barely make ends meet.|Gia đình cô chật vật lắm mới đủ sống.
a rapid pace|tốc độ nhanh|Phones change at a rapid pace.|Điện thoại thay đổi với tốc độ nhanh.
run into debt|lâm vào nợ nần|Students can easily run into debt.|Sinh viên rất dễ lâm vào nợ nần.
the cost of living|chi phí sinh hoạt|Wages have not kept up with the cost of living.|Lương không theo kịp chi phí sinh hoạt.
save time|tiết kiệm thời gian|Machines save time but not always effort.|Máy móc tiết kiệm thời gian, nhưng không phải lúc nào cũng đỡ công.
a major breakthrough|bước đột phá lớn|The vaccine was a major breakthrough.|Vắc-xin là một bước đột phá lớn.
fierce competition|cạnh tranh gay gắt|Small shops face fierce competition.|Cửa hàng nhỏ đối mặt cạnh tranh gay gắt.
become obsolete|trở nên lỗi thời|Some skills quickly become obsolete.|Một số kỹ năng nhanh chóng lỗi thời.
invest heavily in|đầu tư mạnh vào|Governments should invest heavily in research.|Chính phủ nên đầu tư mạnh vào nghiên cứu.`),
    u('Week 11 · Law and opinion', 'Luật pháp, tranh luận', `
commit a crime|phạm tội|People rarely commit a crime without a reason.|Hiếm ai phạm tội mà không có lý do.
break the law|vi phạm pháp luật|Companies that break the law must pay.|Công ty phạm luật phải trả giá.
plead guilty|nhận tội|The driver decided to plead guilty.|Người tài xế quyết định nhận tội.
a fair trial|phiên toà công bằng|Everyone deserves a fair trial.|Ai cũng xứng đáng có một phiên toà công bằng.
hold a view|có quan điểm|I hold a view that few people share.|Tôi có một quan điểm ít người đồng tình.
a strong argument|lập luận vững|There is a strong argument for free buses.|Có lập luận vững chắc ủng hộ xe buýt miễn phí.
reach a compromise|đạt thoả hiệp|Both sides hope to reach a compromise.|Cả hai bên đều hy vọng đạt được thoả hiệp.
beyond doubt|không còn nghi ngờ|Her talent is beyond doubt.|Tài năng của cô là điều không phải bàn cãi.
a moral duty|bổn phận đạo đức|We have a moral duty to help.|Chúng ta có bổn phận đạo đức phải giúp.
change your mind|đổi ý|A good book can change your mind.|Một cuốn sách hay có thể khiến bạn đổi ý.
deeply divided|chia rẽ sâu sắc|The public is deeply divided on the issue.|Công chúng chia rẽ sâu sắc về vấn đề này.
take into account|tính đến|Judges must take into account the person's age.|Thẩm phán phải tính đến tuổi của người đó.`),
    u('Week 12 · Academic writing', 'Cụm từ cho bài luận', `
play a key role|đóng vai trò then chốt|Teachers play a key role in any reform.|Giáo viên đóng vai trò then chốt trong mọi cải cách.
a contributing factor|yếu tố góp phần|Poor diet is a contributing factor.|Ăn uống kém là một yếu tố góp phần.
have a profound effect on|ảnh hưởng sâu sắc tới|Early reading can have a profound effect on a child.|Đọc sách sớm có thể ảnh hưởng sâu sắc tới đứa trẻ.
widely accepted|được thừa nhận rộng rãi|It is widely accepted that sleep aids memory.|Người ta thừa nhận rộng rãi rằng giấc ngủ giúp trí nhớ.
pose a threat|gây ra mối đe doạ|Rising seas pose a threat to coastal towns.|Nước biển dâng đe doạ các thị trấn ven biển.
tackle a problem|giải quyết vấn đề|There is no single way to tackle a problem like this.|Không có cách duy nhất để giải quyết một vấn đề như thế.
the root cause|nguyên nhân gốc rễ|Poverty is often the root cause.|Nghèo đói thường là nguyên nhân gốc rễ.
the vast majority|đại đa số|The vast majority of readers finish the book.|Đại đa số độc giả đọc hết cuốn sách.
a striking difference|khác biệt nổi bật|The chart shows a striking difference between the two groups.|Biểu đồ cho thấy khác biệt nổi bật giữa hai nhóm.
reach a peak|đạt đỉnh|Sales usually reach a peak in summer.|Doanh số thường đạt đỉnh vào mùa hè.
compelling evidence|bằng chứng thuyết phục|There is compelling evidence that music helps.|Có bằng chứng thuyết phục rằng âm nhạc có ích.
outweigh the drawbacks|lớn hơn mặt hạn chế|The benefits clearly outweigh the drawbacks.|Lợi ích rõ ràng lớn hơn mặt hạn chế.`)
  ] };
})();
