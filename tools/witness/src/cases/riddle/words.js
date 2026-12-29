/* The case lexicon: 26 entries in three groups. None repeats an earlier case. */
export const GROUPS = [
  { id: 'study', name: 'Books & Scholars', tint: '#D7F0C2' },
  { id: 'custom', name: 'Time & Custom', tint: '#D6E5FF' },
  { id: 'pride', name: 'Pride & Its Fall', tint: '#FFDCE6' },
];
const w = (id, g, lvl, pos, ipa, def, col, ex, vi, word) => ({ id, g, lvl, pos, ipa, def, col, ex, vi, w: word || id });

export const WORDS = [
  w('pedantic', 'study', 'C2', 'adjective', '/pɪˈdæn.tɪk/', 'Too concerned with small rules and details. Pedantic people are often right, which is what makes it so tiring.', 'a pedantic insistence on something', 'It is pedantic to correct a love letter, and unwise to post it back.', 'câu nệ tiểu tiết'),
  w('esoteric', 'study', 'C2', 'adjective', '/ˌiː.səʊˈter.ɪk/', 'Understood by, or of interest to, only a very few people with special knowledge.', 'an esoteric subject / esoteric knowledge', 'His interests were esoteric: Tibetan grammar, and the other kind of cricket.', 'bí truyền, chỉ ít người hiểu'),
  w('meticulous', 'study', 'C1', 'adjective', '/məˈtɪk.jə.ləs/', 'Extremely careful about every detail. Unlike “pedantic”, it is a compliment.', 'meticulous research / planning', 'After weeks of meticulous planning, they robbed the wrong bank.', 'tỉ mỉ, kỹ lưỡng'),
  w('illegible', 'study', 'C1', 'adjective', '/ɪˈledʒ.ə.bəl/', 'Impossible to read, because the writing is so bad or so faded.', 'illegible handwriting', 'The doctor’s note was illegible, so they framed it.', 'không đọc được (chữ viết)'),
  w('treatise', 'study', 'C2', 'noun', '/ˈtriː.tɪs/', 'A long, formal book or essay on one subject. It is followed by “on”.', 'a treatise on something', 'She had written a treatise on silence, in four volumes.', 'chuyên luận'),
  w('anachronism', 'study', 'C2', 'noun', '/əˈnæk.rə.nɪ.zəm/', 'A thing that belongs to another period of time, whether in a story or in real life.', 'an anachronism in the modern world', 'The Roman soldier’s wristwatch was an anachronism, but it kept excellent time.', 'điều sai thời đại, lỗi thời'),
  w('spurious', 'study', 'C2', 'adjective', '/ˈspjʊə.ri.əs/', 'Seeming genuine, but false; or based on bad reasoning.', 'a spurious claim / argument', 'He had a spurious title, and a very real castle.', 'giả, nguỵ tạo'),
  w('decipher', 'study', 'C1', 'verb', '/dɪˈsaɪ.fər/', 'To succeed in reading something that is badly written, damaged or in code.', 'to decipher a code / somebody’s handwriting', 'It took two experts to decipher the shopping list.', 'giải mã, luận ra'),
  w('annotate', 'study', 'C1', 'verb', '/ˈæn.ə.teɪt/', 'To add notes to a text in order to explain it or comment on it.', 'an annotated edition', 'She had annotated the menu, and not kindly.', 'chú giải'),

  w('punctual', 'custom', 'B2', 'adjective', '/ˈpʌŋk.tʃu.əl/', 'Arriving or happening at exactly the arranged time.', 'to be punctual for something', 'The ghost was so punctual that they set the clocks by him.', 'đúng giờ'),
  w('venerable', 'custom', 'C2', 'adjective', '/ˈven.ər.ə.bəl/', 'Deserving respect because of great age, wisdom or long service.', 'a venerable institution / tradition', 'The venerable motor car needed a rest after each hill.', 'đáng kính, lâu đời'),
  w('idiosyncrasy', 'custom', 'C2', 'noun', '/ˌɪd.i.əˈsɪŋ.krə.si/', 'An odd habit or feature that is peculiar to one person, place or thing.', 'a personal / charming idiosyncrasy', 'Ironing the newspaper was merely one of his idiosyncrasies.', 'nét riêng kỳ quặc'),
  w('curfew', 'custom', 'C1', 'noun', '/ˈkɜː.fjuː/', 'A rule that people must be indoors by a certain hour, or the hour itself.', 'to impose / break a curfew', 'The cat observed no curfew but its own.', 'giờ giới nghiêm'),
  w('antiquated', 'custom', 'C1', 'adjective', '/ˈæn.tɪ.kweɪ.tɪd/', 'Old-fashioned, and no longer suitable. Venerable things are old and admired; antiquated ones are merely old.', 'antiquated equipment / laws', 'The plumbing was antiquated, and sang bass.', 'cổ lỗ, lạc hậu'),
  w('synchronise', 'custom', 'C1', 'verb', '/ˈsɪŋ.krə.naɪz/', 'To make two or more things happen, or show the time, together.', 'to synchronise watches', 'They synchronised their watches and then went to different stations.', 'đồng bộ, chỉnh cho khớp giờ'),
  w('perennial', 'custom', 'C1', 'adjective', '/pəˈren.i.əl/', 'Lasting for ever or returning again and again, like a problem, a joke or a daffodil.', 'a perennial problem / favourite', 'The perennial question of the milk was raised once more.', 'muôn thuở, lặp lại mãi'),
  w('procrastinate', 'custom', 'C1', 'verb', '/prəˈkræs.tɪ.neɪt/', 'To keep putting off something that one ought to do.', 'to procrastinate over something', 'He meant to write a guide for people who procrastinate.', 'trì hoãn, chần chừ'),

  w('conceited', 'pride', 'C1', 'adjective', '/kənˈsiː.tɪd/', 'Far too proud of one’s own abilities or appearance.', 'insufferably conceited', 'He was too conceited to ask the way, and is thought to be in Belgium.', 'tự phụ, kiêu căng'),
  w('disdainful', 'pride', 'C2', 'adjective', '/dɪsˈdeɪn.fəl/', 'Showing that one thinks somebody or something is not worthy of respect.', 'a disdainful look / disdainful of something', 'The camel gave the tourists a disdainful look.', 'khinh khỉnh'),
  w('presumptuous', 'pride', 'C2', 'adjective', '/prɪˈzʌmp.tʃu.əs/', 'Too confident; doing what one has no right or permission to do.', 'it would be presumptuous to…', 'It was presumptuous of him to bring his slippers to the interview.', 'tự tiện, quá phận'),
  w('smug', 'pride', 'C1', 'adjective', '/smʌɡ/', 'Too pleased with oneself, and letting it show.', 'a smug smile / look smug', 'The only dry man at the picnic looked unbearably smug.', 'tự mãn'),
  w('discredit', 'pride', 'C2', 'verb', '/dɪˈskred.ɪt/', 'To make people stop respecting a person or believing an idea.', 'to discredit a theory / a witness', 'The theory was discredited by a passing schoolgirl.', 'làm mất uy tín, bác bỏ'),
  w('remorse', 'pride', 'C1', 'noun', '/rɪˈmɔːs/', 'Deep regret for having done something wrong.', 'to feel / show no remorse', 'The dog showed no remorse, and a good deal of gravy.', 'sự ăn năn, hối hận'),
  w('brazen', 'pride', 'C2', 'adjective', '/ˈbreɪ.zən/', 'Done openly and without shame, when shame would be more usual.', 'a brazen lie / brazen cheek', 'It was a brazen theft: he had asked them to hold the ladder.', 'trơ trẽn, trắng trợn'),
  w('fallacy', 'pride', 'C2', 'noun', '/ˈfæl.ə.si/', 'A false idea that many people believe, or a mistake in reasoning.', 'a common fallacy / it is a fallacy that…', 'It is a fallacy that owls are wise; they are only quiet.', 'ngộ nhận, nguỵ biện'),
  w('unscrupulous', 'pride', 'C1', 'adjective', '/ʌnˈskruː.pjə.ləs/', 'Ready to do dishonest or unfair things in order to get what one wants.', 'an unscrupulous dealer', 'An unscrupulous relative had moved all the bookmarks.', 'vô lương tâm, bất chấp'),
];
export const BY_ID = Object.fromEntries(WORDS.map(x => [x.id, x]));
