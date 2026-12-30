/* The case lexicon: 26 entries in three groups. None repeats an earlier case. */
export const GROUPS = [
  { id: 'trade', name: 'Money & Treasure', tint: '#FFF0AE' },
  { id: 'talk', name: 'Tongues & Manners', tint: '#D7F0C2' },
  { id: 'trick', name: 'Tricks & Tricksters', tint: '#FFDCE6' },
];
const w = (id, g, lvl, pos, ipa, def, col, ex, vi, word) => ({ id, g, lvl, pos, ipa, def, col, ex, vi, w: word || id });

export const WORDS = [
  w('lucrative', 'trade', 'C1', 'adjective', '/ˈluː.krə.tɪv/', 'Producing a lot of money. Said of businesses and contracts, and not of the people who enjoy them.', 'a lucrative business / contract', 'Selling umbrellas is lucrative in Manchester and hopeless in Cairo.', 'sinh lợi, béo bở'),
  w('exorbitant', 'trade', 'C2', 'adjective', '/ɪɡˈzɔː.bɪ.tənt/', 'Of a price or demand: far higher than is reasonable.', 'an exorbitant price / fee', 'The hotel was exorbitant, and charged extra for the view of the other hotel.', '(giá) cắt cổ'),
  w('heirloom', 'trade', 'C1', 'noun', '/ˈeə.luːm/', 'A valuable object that has belonged to one family for generations. The “h” is silent.', 'a family heirloom', 'The family heirloom was a spoon, and there were five sisters.', 'vật gia truyền'),
  w('provenance', 'trade', 'C2', 'noun', '/ˈprɒv.ən.əns/', 'The place that something comes from, and the record of everybody who has owned it.', 'of doubtful provenance', 'It was a cheese of doubtful provenance and certain age.', 'xuất xứ, lai lịch'),
  w('haggle', 'trade', 'C1', 'verb', '/ˈhæɡ.əl/', 'To argue about the price of something, a little at a time.', 'to haggle over the price', 'They haggled over the camel until it wandered off.', 'mặc cả'),
  w('replica', 'trade', 'C1', 'noun', '/ˈrep.lɪ.kə/', 'An exact copy. A replica need not deceive anybody; a counterfeit is meant to.', 'an exact replica of something', 'He lived in an exact replica of his mother’s house, next door to it.', 'bản sao, bản mô phỏng'),
  w('authentic', 'trade', 'B2', 'adjective', '/ɔːˈθen.tɪk/', 'Real; truly what it is said to be.', 'an authentic signature / dish', 'The dust, at least, was authentic.', 'đích thực'),
  w('dilapidated', 'trade', 'C2', 'adjective', '/dɪˈlæp.ɪ.deɪ.tɪd/', 'Old and in very bad condition. Usually said of buildings, vehicles and furniture.', 'a dilapidated cottage / sofa', 'The castle was so dilapidated that the ghost had moved out.', 'xập xệ, đổ nát'),
  w('exquisite', 'trade', 'C1', 'adjective', '/ɪkˈskwɪz.ɪt/', 'Extremely beautiful and delicate, and beautifully made.', 'exquisite taste / workmanship', 'She had exquisite manners and somebody else’s umbrella.', 'tinh xảo, tuyệt mỹ'),

  w('eloquent', 'talk', 'C1', 'adjective', '/ˈel.ə.kwənt/', 'Able to express ideas beautifully and persuasively. A silence can be eloquent too.', 'an eloquent speech / silence', 'The dog gave the empty dish an eloquent look.', 'hùng hồn, giàu sức biểu đạt'),
  w('coax', 'talk', 'C1', 'verb', '/kəʊks/', 'To persuade a person, animal or machine gently and patiently.', 'to coax somebody into doing something', 'She coaxed the cat down with a sardine and the fire brigade with a cake.', 'dỗ dành, thuyết phục khéo'),
  w('flatter', 'talk', 'C1', 'verb', '/ˈflæt.ər/', 'To praise somebody too much, or not sincerely, in order to please them or get something.', 'to flatter somebody / feel flattered', 'He flattered the bank manager’s hat, and then mentioned the loan.', 'tâng bốc, nịnh'),
  w('glib', 'talk', 'C2', 'adjective', '/ɡlɪb/', 'Speaking or spoken easily and confidently, but without thought or sincerity.', 'a glib answer / salesman', 'It was a glib apology, and he had it printed.', 'trơn tru, dẻo mồm'),
  w('insinuate', 'talk', 'C2', 'verb', '/ɪnˈsɪn.ju.eɪt/', 'To suggest something unpleasant without saying it directly.', 'to insinuate that…', 'She did not insinuate that he cheated; she merely counted the aces aloud.', 'nói bóng gió, ám chỉ'),
  w('tactful', 'talk', 'B2', 'adjective', '/ˈtækt.fəl/', 'Careful not to say or do anything that could upset or embarrass somebody.', 'a tactful silence / remark', '“What an unusual hat” is the tactful version.', 'tế nhị, khéo léo'),
  w('blurt', 'talk', 'C1', 'verb', '/blɜːt/', 'To say something suddenly and without thinking, and usually to regret it. Nearly always followed by “out”.', 'to blurt out the truth', 'He blurted out the answer before anybody had asked the question.', 'buột miệng nói ra'),
  w('benevolent', 'talk', 'C2', 'adjective', '/bəˈnev.əl.ənt/', 'Kind and wishing to help. Often said of people with some power over others.', 'a benevolent smile / uncle', 'The headmaster wore a benevolent smile and carried a list.', 'nhân từ, rộng lượng'),

  w('swindle', 'trick', 'C1', 'verb & noun', '/ˈswɪn.dəl/', 'To cheat somebody out of money or property. The noun is the trick itself.', 'to swindle somebody out of something', 'He had swindled three dukes and, by mistake, his own brother.', 'lừa đảo; vụ lừa'),
  w('ruse', 'trick', 'C2', 'noun', '/ruːz/', 'A clever trick intended to deceive somebody for a moment.', 'a cunning ruse', 'The false beard was a ruse; the limp was a new shoe.', 'mưu mẹo'),
  w('avarice', 'trick', 'C2', 'noun', '/ˈæv.ər.ɪs/', 'Extreme greed for money. A formal and rather biblical word.', 'pure avarice', 'It was not avarice, he explained; he simply liked other people’s money.', 'lòng tham (tiền của)'),
  w('hoodwink', 'trick', 'C2', 'verb', '/ˈhʊd.wɪŋk/', 'To deceive somebody by a trick. Slightly comic, except to the person concerned.', 'to hoodwink somebody into doing something', 'We were hoodwinked by a small boy with a large collecting tin.', 'bịp, che mắt'),
  w('dupe', 'trick', 'C2', 'noun & verb', '/djuːp/', 'A person who has been tricked into helping with something dishonest. The verb means to trick somebody in this way.', 'an innocent dupe / to be duped', 'He was not the thief, only the dupe who held the horse.', 'kẻ bị lợi dụng; lừa gạt'),
  w('impostor', 'trick', 'C1', 'noun', '/ɪmˈpɒs.tər/', 'A person, or by extension a thing, pretending to be somebody or something else.', 'to be exposed as an impostor', 'The impostor was a far better bishop than the bishop.', 'kẻ mạo danh'),
  w('vigilant', 'trick', 'C1', 'adjective', '/ˈvɪdʒ.əl.ənt/', 'Watching carefully for danger or trouble.', 'to remain vigilant', 'He stayed vigilant all night, and was robbed at breakfast.', 'cảnh giác'),
  w('unwitting', 'trick', 'C2', 'adjective', '/ʌnˈwɪt.ɪŋ/', 'Doing something, or being involved in it, without knowing. It stands before its noun.', 'an unwitting accomplice / victim', 'The postman was the unwitting carrier of eleven love letters and a kipper.', 'vô tình, không hay biết'),
  w('preposterous', 'trick', 'C1', 'adjective', '/prɪˈpɒs.tər.əs/', 'So unreasonable or silly that it deserves to be laughed at.', 'a preposterous idea / moustache', 'It was a preposterous plan, and it worked twice.', 'lố bịch, phi lý'),
];
export const BY_ID = Object.fromEntries(WORDS.map(x => [x.id, x]));
