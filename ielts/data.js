/* Bài luyện mẫu — tự soạn, không lấy từ đề IELTS chính thức hay sách có bản quyền.
   Muốn thêm bài: thêm một phần tử cùng dạng vào READING / LISTENING / … (hoặc nhập tệp .json ở mục My materials).
   Dạng câu hỏi: {t:'mcq',q,o:[…],a:số,why} · {t:'tfng',q,a:'T'|'F'|'NG',why} · {t:'gap',q:'… ___ …',a:['đáp án',…],why} · {t:'order',q,words:'câu đúng',why} */
const READING = [
  { id: 'r-bread', title: 'Why fresh bread smells like home', min: 12, level: 'Band 6–7',
    text: [
      'A Walk past a bakery early in the morning and you may find that your feet slow down before you have decided to stop. Few everyday smells are as widely loved as that of fresh bread. The explanation lies partly in the chemistry of the oven and partly in the way the human brain handles scent.',
      'B Raw dough smells mild and slightly sour. The transformation begins at the surface of the loaf, where the temperature climbs far above that of the moist interior. At roughly 140°C, sugars and amino acids in the crust start to react with one another, producing hundreds of new aromatic compounds as well as a golden-brown colour. This process is known as the Maillard reaction, after the French chemist Louis-Camille Maillard, who described it in 1912. One of its products, a molecule called 2-acetyl-1-pyrroline, is so potent that people can detect it in extremely small quantities. The same molecule contributes to the aroma of popcorn and of cooked basmati rice.',
      'C Chemistry alone, however, cannot explain why the smell feels comforting. Information from the eyes and ears passes through a relay station in the brain, the thalamus, before it reaches the areas responsible for conscious thought. Smell takes a more direct route: signals travel from the nose to regions closely involved in emotion and memory. This may be why a scent can bring back a childhood kitchen vividly, even when the person struggles to name what they are smelling.',
      'D Such associations are learned rather than inborn. Someone raised in a household where bread was baked every weekend is likely to link its aroma with safety, while a person who grew up with steamed rice may feel the same warmth when a rice cooker is opened. Shops are well aware of the effect. Some supermarkets place their ovens near the entrance, or finish part-baked loaves on site throughout the day, so that the smell reaches customers as they arrive.'
    ],
    qs: [
      { t: 'mcq', q: 'Choose the best heading for paragraph B.', o: ['How ovens were invented', 'What happens on the surface of a loaf', 'Why dough must be sour', 'The health benefits of crust'], a: 1, why: 'Đoạn B tả phản ứng ở lớp vỏ: “The transformation begins at the surface of the loaf”. Vị chua chỉ là một chi tiết nhỏ.' },
      { t: 'mcq', q: 'Choose the best heading for paragraph C.', o: ['A shortcut to memory', 'Losing the sense of smell', 'Training the nose', 'Sight and sound compared'], a: 0, why: '“Smell takes a more direct route” tới vùng cảm xúc và trí nhớ, tức là một “lối tắt”.' },
      { t: 'tfng', q: 'The inside of a loaf becomes hotter than its crust during baking.', a: 'F', why: 'Bài nói ngược lại: nhiệt độ bề mặt “climbs far above that of the moist interior”.' },
      { t: 'tfng', q: 'The molecule 2-acetyl-1-pyrroline is found only in bread.', a: 'F', why: 'Nó còn có trong bắp rang và cơm basmati. Cẩn thận với từ tuyệt đối như “only”.' },
      { t: 'tfng', q: 'Maillard was himself a keen baker.', a: 'NG', why: 'Bài chỉ nói ông là nhà hoá học người Pháp, không nhắc ông có làm bánh hay không.' },
      { t: 'tfng', q: 'People may recognise a memory linked to a smell without being able to identify the smell.', a: 'T', why: 'Khớp ý với “even when the person struggles to name what they are smelling”.' },
      { t: 'gap', q: 'Signals from the eyes and ears first travel through the ___. (ONE WORD)', a: ['thalamus'], why: 'Đoạn C: “a relay station in the brain, the thalamus”.' },
      { t: 'gap', q: 'Some supermarkets put ovens close to the ___ to attract shoppers. (ONE WORD)', a: ['entrance'], why: 'Đoạn D: “near the entrance”. “close to” là cách nói lại của “near”.' }
    ] },
  { id: 'r-pencil', title: 'The humble pencil', min: 12, level: 'Band 6–7',
    text: [
      'A In the sixteenth century, a remarkable deposit of graphite was discovered at Borrowdale, in the north of England. The dark material was unusually pure and solid enough to be sawn into sticks. Because it left a mark similar to that of lead, only darker, it was taken for a form of that metal. The mistake has never quite disappeared: English speakers still talk about the “lead” in a pencil, although pencils contain none.',
      'B Early users wrapped sticks of graphite in string or sheepskin to keep their fingers clean. Wooden holders followed, and by the seventeenth century craftsmen were gluing graphite between strips of wood. Good graphite was valuable, not least because it could be used to line the moulds for cannonballs, and the English mines were carefully guarded.',
      'C The modern pencil owes a great deal to war. In the 1790s, France was cut off from supplies of British graphite. Nicolas-Jacques Conté, an officer and inventor, was asked to find a substitute. His solution was to grind lower-quality graphite into powder, mix it with clay and water, shape the paste into rods and fire them in a kiln. He patented the method in 1795. It had an unexpected advantage: by changing the proportion of clay, a manufacturer could control how hard the pencil was. More clay gives a harder, paler line; more graphite gives a softer, blacker one.',
      'D Correcting mistakes was once a job for the kitchen. Before rubber erasers became common, writers removed pencil marks with balls of soft bread. Rubber was first sold for the purpose in the 1770s, but in its natural state it crumbled and went bad. Only after the process of vulcanisation was developed in the following century did the eraser become truly reliable.'
    ],
    qs: [
      { t: 'mcq', q: 'Why do people still speak of pencil “lead”?', o: ['Early pencils were made of lead', 'Graphite was once mistaken for lead', 'Lead is mixed with the clay', 'Borrowdale was a lead mine'], a: 1, why: '“it was taken for a form of that metal”: người ta từng tưởng graphite là một dạng chì.' },
      { t: 'tfng', q: 'Borrowdale graphite could be cut into sticks without being processed first.', a: 'T', why: '“solid enough to be sawn into sticks”.' },
      { t: 'tfng', q: 'Graphite from Borrowdale had a military use.', a: 'T', why: 'Dùng để lót khuôn đúc đạn đại bác (“moulds for cannonballs”).' },
      { t: 'tfng', q: 'Conté became wealthy as a result of his patent.', a: 'NG', why: 'Bài nói ông đăng ký bằng sáng chế năm 1795, không nói ông có giàu lên hay không.' },
      { t: 'tfng', q: 'Adding clay makes a pencil softer.', a: 'F', why: 'Ngược lại: “More clay gives a harder, paler line”.' },
      { t: 'gap', q: 'Conté heated rods of graphite and clay in a ___. (ONE WORD)', a: ['kiln'], why: '“fire them in a kiln”. “heated” là cách nói lại của “fire”.' },
      { t: 'gap', q: 'Before rubber was used, marks were removed with ___. (NO MORE THAN TWO WORDS)', a: ['bread', 'soft bread'], why: '“balls of soft bread”.' }
    ] }
];

const LISTENING = [
  { id: 'l-pottery', title: 'Booking a pottery class', part: 'Section 1 style', intro: 'You will hear a woman phoning a pottery studio. Complete the booking form.',
    lines: [
      ['B', 'Good morning, Clay Corner. How can I help?'],
      ['A', 'Hello. I would like to book a place on a beginners\' pottery class, please.'],
      ['B', 'Lovely. We run those on Tuesday evenings and Saturday mornings.'],
      ['A', 'I was hoping for Tuesday, but I sometimes work late, so let\'s say Saturday.'],
      ['B', 'No problem. Could I take your name?'],
      ['A', 'It\'s Hannah Whitlow. That\'s W, H, I, T, L, O, W.'],
      ['B', 'Thank you. And a phone number?'],
      ['A', 'Yes, it\'s 0 7 7 0 0, 9 0 0, 1 4 6.'],
      ['B', 'Great. The course lasts six weeks and it costs eighty-five pounds. That used to be ninety-five, but we have a winter offer.'],
      ['A', 'Oh, good. Does that include the materials?'],
      ['B', 'The clay is included, yes. You just need to bring an apron.'],
      ['A', 'Fine. And where exactly are you?'],
      ['B', 'We are on Mill Lane, just behind the library. Come to the green door, not the blue one.']
    ],
    qs: [
      { t: 'gap', q: 'Day of class: ___', a: ['saturday', 'saturdays', 'saturday morning'], why: 'Bẫy: Tuesday được nhắc trước, rồi người nói đổi ý (“so let\'s say Saturday”).' },
      { t: 'gap', q: 'Surname: ___', a: ['whitlow'], why: 'Tên được đánh vần: W-H-I-T-L-O-W.' },
      { t: 'gap', q: 'Length of course: ___ weeks', a: ['6', 'six'], why: '“The course lasts six weeks”.' },
      { t: 'gap', q: 'Cost: £ ___', a: ['85', 'eighty-five', 'eighty five'], why: '£95 là giá cũ (“used to be”). Giá hiện tại là £85.' },
      { t: 'gap', q: 'Student should bring: an ___', a: ['apron'], why: 'Đất sét đã có sẵn, chỉ cần mang tạp dề.' },
      { t: 'gap', q: 'Location: Mill Lane, behind the ___', a: ['library'], why: '“just behind the library”.' }
    ] },
  { id: 'l-library', title: 'Welcome to the town library', part: 'Section 2 style', intro: 'You will hear a librarian talking to new members. Choose the correct answers.',
    lines: [
      ['B', 'Good evening, everyone, and welcome to Fernhill Library.'],
      ['B', 'Before we walk round, let me mention a few changes. For years we closed at six o\'clock, but since September we have stayed open until eight on weekdays. On Saturdays we still close at five.'],
      ['B', 'You can borrow up to ten books at a time. Magazines may be read here, but they cannot be taken home.'],
      ['B', 'The ground floor used to be our quiet study area. It became rather noisy, so silent study has moved to the top floor, and the ground floor is now home to the children\'s section.'],
      ['B', 'If you need a computer, you don\'t have to pay, but please book in advance. You can do that on our website. The front desk no longer takes bookings.'],
      ['B', 'Finally, our most popular event is not the film night, as many people expect, but the Thursday reading circle. We make a large pot of tea, and everyone is welcome.']
    ],
    qs: [
      { t: 'mcq', q: 'What time does the library close on a Wednesday?', o: ['5 p.m.', '6 p.m.', '8 p.m.'], a: 2, why: '6 giờ là giờ cũ, 5 giờ là thứ Bảy. Ngày thường mở tới 8 giờ.' },
      { t: 'mcq', q: 'Which items cannot be borrowed?', o: ['Magazines', 'Children\'s books', 'Novels'], a: 0, why: '“they cannot be taken home” nói về tạp chí.' },
      { t: 'mcq', q: 'Where is the silent study area now?', o: ['On the ground floor', 'On the top floor', 'Beside the front desk'], a: 1, why: '“silent study has moved to the top floor”.' },
      { t: 'mcq', q: 'How should members reserve a computer?', o: ['At the front desk', 'By telephone', 'Online'], a: 2, why: '“You can do that on our website”. Quầy lễ tân không nhận đặt chỗ nữa.' },
      { t: 'mcq', q: 'Which event attracts the most people?', o: ['The film night', 'The reading circle', 'The tea-making class'], a: 1, why: 'Cấu trúc “not the film night … but the Thursday reading circle”.' }
    ] }
];

const DICTATION = [
  'The library is open until eight on weekdays.',
  'She has been learning English for three years.',
  'Public transport should be cheaper for students.',
  'The results were less surprising than we expected.',
  'Most people prefer to work in a quiet place.',
  'If the weather improves, we will eat outside.'
];

const WRITING = [
  { id: 'w2-online', kind: 'Task 2', min: 250, time: 40, title: 'Learning online or in a classroom',
    prompt: 'Some people believe that online courses will eventually replace traditional classrooms. Others think that face-to-face teaching will always be necessary. Discuss both views and give your own opinion.',
    plan: ['Mở bài: viết lại đề bằng lời của bạn, rồi nêu lập trường trong một câu.', 'Thân 1: vì sao học online hấp dẫn (chi phí, linh hoạt). Một lý do, một ví dụ cụ thể.', 'Thân 2: lớp học cho điều gì mà màn hình khó cho (phản hồi tức thì, kỷ luật, kỹ năng xã hội). Đây là bên bạn nghiêng về.', 'Kết bài: trả lời thẳng câu hỏi, không thêm ý mới.'],
    phrases: ['It is often argued that …', 'This is particularly true of …', 'While I accept that …, I believe …', 'A clear example of this is …'] },
  { id: 'w2-parks', kind: 'Task 2', min: 250, time: 40, title: 'Green space or new homes',
    prompt: 'In many cities, parks and green spaces are being built over to provide housing. Do the advantages of this development outweigh the disadvantages?',
    plan: ['Mở bài: nêu xu hướng, trả lời ngay câu hỏi “outweigh”.', 'Thân 1: lợi ích thật sự (giảm áp lực giá nhà, gần nơi làm việc).', 'Thân 2: cái giá phải trả (sức khoẻ, ngập nước, khó phục hồi). Giải thích vì sao nặng hơn hoặc nhẹ hơn.', 'Kết bài: kết quả của phép cân, có thể thêm điều kiện.'],
    phrases: ['The most obvious benefit is …', 'These gains come at a cost: …', 'Once …, it is almost impossible to …', 'On balance, …'] },
  { id: 'w1-cafe', kind: 'Task 1', min: 150, time: 20, title: 'Drinks sold in a café',
    prompt: 'The chart below shows how many cups of tea, coffee and hot chocolate a café sold per day in four seasons. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    chart: { groups: ['Spring', 'Summer', 'Autumn', 'Winter'], series: [['Tea', '#C4D1BC', [60, 40, 70, 90]], ['Coffee', '#E8A87C', [80, 85, 80, 95]], ['Hot chocolate', '#F5D0D5', [25, 10, 40, 75]]] },
    plan: ['Câu 1: viết lại đề (biểu đồ thể hiện cái gì, đơn vị, thời gian).', 'Tổng quan: cà phê luôn bán chạy nhất; cả ba loại đạt đỉnh vào mùa đông.', 'Thân 1: cà phê gần như ổn định (80–95), so với trà (40–90).', 'Thân 2: sô-cô-la nóng biến động mạnh nhất, từ 10 cốc mùa hè lên 75 cốc mùa đông.'],
    phrases: ['Overall, it is clear that …', 'By contrast, …', 'rose more than sevenfold, from … to …', 'remained relatively stable at around …'] }
];

const SPEAKING = [
  { id: 's-food', topic: 'Food and home', p1: ['What did you eat for breakfast today?', 'Do you prefer cooking or eating out?', 'Has your taste in food changed since you were a child?'],
    card: ['Describe a meal that you enjoyed with other people.', ['what you ate', 'who you were with', 'where it took place'], 'and explain why you remember it.'],
    p3: ['Why do many families eat together less often than in the past?', 'Should schools teach children how to cook?', 'How might the way we eat change in the next twenty years?'],
    phrases: ['It wasn\'t anything fancy, but …', 'What made it special was …', 'I can still picture …', 'Looking back, …'] },
  { id: 's-books', topic: 'Reading and learning', p1: ['Do you read much in your free time?', 'Do you prefer paper books or a screen?', 'Where do you like to study?'],
    card: ['Describe a skill that you would like to learn.', ['what the skill is', 'how you would learn it', 'how long it might take'], 'and explain why you want to learn it.'],
    p3: ['What skills are most useful for young people today?', 'Is it harder to learn new things as we get older?', 'Can technology ever replace a good teacher?'],
    phrases: ['I\'ve always been drawn to …', 'The tricky part would be …', 'From what I\'ve seen, …', 'It depends on …, but generally …'] },
  { id: 's-place', topic: 'Places and weather', p1: ['What is your hometown like?', 'What kind of weather do you enjoy?', 'Is there a café or park that you visit often?'],
    card: ['Describe a quiet place where you like to spend time.', ['where it is', 'how you found it', 'what you do there'], 'and explain why it feels peaceful to you.'],
    p3: ['Why are quiet places becoming rarer in cities?', 'Do people need time alone?', 'How can cities be designed to be calmer?'],
    phrases: ['It\'s tucked away behind …', 'I stumbled across it when …', 'There\'s something about … that …', 'One way to tackle this is …'] }
];

const GRAMMAR = [
  { id: 'g-article', title: 'Articles: a, an, the, nothing', tip: 'Nhắc lần đầu, một cái bất kỳ: a/an. Cả hai người đều biết cái nào: the. Nói chung về số nhiều hoặc danh từ không đếm được: không dùng mạo từ.', ex: 'I bought a cake. The cake was small. Cakes make people happy.',
    qs: [
      { t: 'mcq', q: '___ education is the key to reducing poverty.', o: ['An', 'The', '(nothing)'], a: 2, why: 'Education nói chung là danh từ không đếm được, nên không dùng mạo từ.' },
      { t: 'mcq', q: 'She works at ___ university near the river.', o: ['a', 'an', '(nothing)'], a: 0, why: '“university” bắt đầu bằng âm /j/, nên dùng a.' },
      { t: 'gap', q: 'Fix it: “The most people think so.” → ___ people think so.', a: ['most'], why: 'most + danh từ số nhiều nói chung thì không có the.' },
      { t: 'order', q: 'Build the sentence:', words: 'The number of tourists has risen sharply', why: 'The number of + danh từ số nhiều, động từ chia số ít: has.' }
    ] },
  { id: 'g-relative', title: 'Relative clauses', tip: 'Mệnh đề quan hệ giúp gộp hai câu ngắn thành một. Bỏ mệnh đề đi mà vẫn biết đang nói tới ai thì dùng dấu phẩy, và không dùng that sau dấu phẩy.', ex: 'The café, which opened last year, is always full.',
    qs: [
      { t: 'mcq', q: 'My brother, ___ lives in Huế, is a baker.', o: ['that', 'who', 'which'], a: 1, why: 'Chỉ người, có dấu phẩy: who. “that” không đi sau dấu phẩy.' },
      { t: 'mcq', q: 'Students ___ parents read to them often do better.', o: ['who', 'whose', 'which'], a: 1, why: 'whose chỉ sở hữu: parents của students.' },
      { t: 'gap', q: 'Prices rose, ___ made housing less affordable. (one word)', a: ['which'], why: 'which thay cho cả mệnh đề phía trước. Cấu trúc này rất có ích trong Writing.' },
      { t: 'order', q: 'Build the sentence:', words: 'People who cycle to work are often healthier', why: 'Mệnh đề “who cycle to work” đứng ngay sau People.' }
    ] },
  { id: 'g-cond', title: 'Conditionals', tip: 'Có thể xảy ra: if + hiện tại, will. Tưởng tượng: if + quá khứ, would. Tiếc điều đã qua: if + had + V3, would have + V3.', ex: 'If I had more time, I would bake every day.',
    qs: [
      { t: 'mcq', q: 'If governments ___ in buses, fewer people would drive.', o: ['invest', 'invested', 'will invest'], a: 1, why: 'Vế chính có would, nên vế if chia quá khứ đơn (loại 2).' },
      { t: 'mcq', q: 'If she had left earlier, she ___ the train.', o: ['would catch', 'will have caught', 'would have caught'], a: 2, why: 'Điều kiện loại 3: would have + V3.' },
      { t: 'gap', q: 'Unless we act now, the problem ___ get worse. (one word)', a: ['will', 'may', 'could', 'might'], why: 'Unless = if … not. Vế chính nói về tương lai.' },
      { t: 'order', q: 'Build the sentence:', words: 'I would travel more if I had enough money', why: 'would + V nguyên mẫu ở vế chính, had ở vế if. Khi if đứng giữa thì không cần dấu phẩy.' }
    ] },
  { id: 'g-passive', title: 'The passive', tip: 'Dùng bị động khi hành động quan trọng hơn người làm: be + V3. Rất hay gặp trong Task 1 dạng quy trình.', ex: 'The dough is mixed, shaped and baked for an hour.',
    qs: [
      { t: 'mcq', q: 'The beans ___ before they are ground.', o: ['roast', 'are roasted', 'are roasting'], a: 1, why: 'Hạt cà phê được rang: are + V3.' },
      { t: 'mcq', q: 'A new library ___ in the town centre last year.', o: ['was built', 'has been built', 'built'], a: 0, why: '“last year” cần quá khứ đơn: was built.' },
      { t: 'gap', q: 'More trees should be ___ in cities. (plant)', a: ['planted'], why: 'Sau động từ khuyết thiếu: be + V3.' },
      { t: 'order', q: 'Build the sentence:', words: 'The leaves are dried before they are packed', why: 'Cả hai mệnh đề đều ở bị động, chủ ngữ là leaves / they.' }
    ] },
  { id: 'g-tense', title: 'Past simple or present perfect', tip: 'Có mốc thời gian đã kết thúc (yesterday, in 2019): quá khứ đơn. Nối từ quá khứ tới hiện tại (since, so far, for … now): hiện tại hoàn thành.', ex: 'I moved here in 2020. I have lived here since then.',
    qs: [
      { t: 'mcq', q: 'The population ___ steadily since 2010.', o: ['grew', 'has grown', 'grows'], a: 1, why: 'since 2010 kéo dài tới hiện tại: has grown.' },
      { t: 'mcq', q: 'In 2015, sales ___ to 40,000.', o: ['have fallen', 'fell', 'had fell'], a: 1, why: 'Mốc năm đã qua: quá khứ đơn.' },
      { t: 'gap', q: 'I have ___ been to Japan, but I would love to go. (one word)', a: ['never', 'not'], why: 'have never been: chưa từng đến.' },
      { t: 'order', q: 'Build the sentence:', words: 'She has worked here for ten years', why: 'has + V3 + for + khoảng thời gian.' }
    ] }
];
