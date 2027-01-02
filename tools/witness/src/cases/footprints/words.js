/* The case lexicon: 26 entries in three groups. None repeats an earlier case. */
export const GROUPS = [
  { id: 'proof', name: 'Reason & Proof', tint: '#FFF0AE' },
  { id: 'cold', name: 'Cold & Quiet', tint: '#CDEBFF' },
  { id: 'people', name: 'Faces & Bearing', tint: '#FFDCE6' },
];
const w = (id, g, lvl, pos, ipa, def, col, ex, vi, word) => ({ id, g, lvl, pos, ipa, def, col, ex, vi, w: word || id });

export const WORDS = [
  w('infer', 'proof', 'C1', 'verb', '/ɪnˈfɜːr/', 'To reach an opinion from the facts that you have. The speaker implies; the listener infers.', 'to infer something from the evidence', 'From the silence in the kitchen we inferred that the cake was finished.', 'suy ra'),
  w('premise', 'proof', 'C2', 'noun', '/ˈprem.ɪs/', 'A statement that an argument is built on. If it is false, everything above it falls down.', 'a false premise', 'The plan rested on the premise that geese are afraid of hats.', 'tiền đề'),
  w('hypothesis', 'proof', 'C1', 'noun', '/haɪˈpɒθ.ə.sɪs/', 'A possible explanation that has not yet been tested. The plural is “hypotheses”.', 'to test a hypothesis', 'My hypothesis was that the dog could open the door. The dog preferred not to comment.', 'giả thuyết'),
  w('eliminate', 'proof', 'C1', 'verb', '/ɪˈlɪm.ɪ.neɪt/', 'To remove something, or to decide that somebody need no longer be considered.', 'to eliminate somebody from the inquiry', 'We eliminated the cat, who had been asleep on the evidence.', 'loại trừ'),
  w('scrutinise', 'proof', 'C2', 'verb', '/ˈskruː.tɪ.naɪz/', 'To examine something very carefully. The noun is “scrutiny”.', 'to scrutinise a document', 'She scrutinised the bill as if it might bite.', 'xem xét kỹ lưỡng'),
  w('dubious', 'proof', 'C1', 'adjective', '/ˈdʒuː.bi.əs/', 'Probably not true, honest or good; or, of a person, feeling doubt.', 'a dubious claim / to be dubious about something', 'He sold watches of dubious origin and remarkable speed.', 'đáng ngờ; hoài nghi'),
  w('irrefutable', 'proof', 'C2', 'adjective', '/ˌɪr.ɪˈfjuː.tə.bəl/', 'Impossible to prove wrong.', 'irrefutable evidence', 'The jam on his chin was irrefutable.', 'không thể bác bỏ'),
  w('circumstantial', 'proof', 'C2', 'adjective', '/ˌsɜː.kəmˈstæn.ʃəl/', 'Of evidence: making something seem likely, but not proving it directly.', 'circumstantial evidence', 'The evidence against the parrot was circumstantial, but it did know the song.', '(chứng cứ) gián tiếp'),
  w('hindsight', 'proof', 'C1', 'noun', '/ˈhaɪnd.saɪt/', 'Understanding something only after it has happened. It is always excellent, and always late.', 'with hindsight / with the benefit of hindsight', 'With hindsight, one should not have painted the floor towards the corner.', 'sự sáng suốt khi chuyện đã rồi'),
  w('verify', 'proof', 'C1', 'verb', '/ˈver.ɪ.faɪ/', 'To check that something is true.', 'to verify a story / claim', 'He said that the ice was safe, and sent his brother to verify it.', 'xác minh'),

  w('pristine', 'cold', 'C2', 'adjective', '/ˈprɪs.tiːn/', 'Perfectly clean and fresh, as if nobody had ever touched it.', 'pristine snow / in pristine condition', 'The cookery book was in pristine condition, which explained the dinner.', 'tinh khôi, nguyên vẹn'),
  w('blizzard', 'cold', 'C1', 'noun', '/ˈblɪz.əd/', 'A heavy snowstorm with strong winds.', 'to be caught in a blizzard', 'We drove through the blizzard at the speed of a thoughtful cow.', 'bão tuyết'),
  w('numb', 'cold', 'C1', 'adjective', '/nʌm/', 'Without any feeling, from cold or shock. The “b” is silent.', 'numb with cold', 'My fingers were so numb that I shook hands with a teapot.', 'tê cóng'),
  w('thaw', 'cold', 'C1', 'verb & noun', '/θɔː/', 'To become soft or liquid after being frozen. People can thaw as well.', 'a sudden thaw', 'By the second pudding even his aunt had begun to thaw.', 'tan băng; bớt lạnh lùng'),
  w('bleak', 'cold', 'C1', 'adjective', '/bliːk/', 'Cold, empty and without comfort; or, of the future, without hope.', 'a bleak landscape / outlook', 'The view was bleak, and had been charged as an extra.', 'ảm đạm, hoang vắng'),
  w('brittle', 'cold', 'C2', 'adjective', '/ˈbrɪt.əl/', 'Hard but easily broken. A brittle laugh is bright, and not far from tears.', 'brittle bones / a brittle laugh', 'The toffee was brittle, and so, it turned out, were his teeth.', 'giòn, dễ vỡ'),
  w('muffled', 'cold', 'C1', 'adjective', '/ˈmʌf.əld/', 'Of a sound: quiet and unclear, as though something were covering it.', 'a muffled voice / thud', 'There was a muffled cry from inside the sofa bed.', '(âm thanh) bị nghẹt'),

  w('stern', 'people', 'C1', 'adjective', '/stɜːn/', 'Serious and strict, and not likely to smile.', 'a stern look / warning', 'The portrait was so stern that guests apologised to it.', 'nghiêm nghị'),
  w('gruff', 'people', 'C2', 'adjective', '/ɡrʌf/', 'Of a voice or manner: rough and unfriendly, often to hide something kinder.', 'a gruff voice', '“It was no trouble,” he said, in a gruff voice, holding the kitten.', 'cộc cằn'),
  w('composed', 'people', 'C2', 'adjective', '/kəmˈpəʊzd/', 'Calm and in control of your feelings.', 'to remain composed', 'She remained composed until somebody mentioned the swan.', 'điềm tĩnh, tự chủ'),
  w('flustered', 'people', 'C2', 'adjective', '/ˈflʌs.təd/', 'Nervous and confused, usually because of having too much to do or being watched.', 'to get flustered', 'He got so flustered that he introduced his wife to herself.', 'bối rối, cuống'),
  w('furtive', 'people', 'C2', 'adjective', '/ˈfɜː.tɪv/', 'Done quickly and secretly, in the hope of not being noticed.', 'a furtive glance', 'After a furtive glance at the nurse, the patient ate the flowers.', 'lén lút'),
  w('boastful', 'people', 'C1', 'adjective', '/ˈbəʊst.fəl/', 'Talking too proudly about yourself and your possessions.', 'a boastful manner', 'He was boastful about his modesty.', 'khoe khoang'),
  w('haughty', 'people', 'C2', 'adjective', '/ˈhɔː.ti/', 'Proud and unfriendly, as if other people were beneath you.', 'a haughty look / voice', 'The camel gave us a haughty look and sat on the picnic.', 'kiêu kỳ'),
  w('bankrupt', 'people', 'C1', 'adjective', '/ˈbæŋ.krʌpt/', 'Unable to pay what you owe. One “goes” bankrupt.', 'to go bankrupt', 'The ice rink went bankrupt in the hottest winter for years.', 'phá sản'),
  w('dignified', 'people', 'C1', 'adjective', '/ˈdɪɡ.nɪ.faɪd/', 'Calm, serious and deserving respect, even in difficulties.', 'a dignified silence', 'It is hard to be dignified in a paper hat, but the judge managed it.', 'đường hoàng'),
];
export const BY_ID = Object.fromEntries(WORDS.map(x => [x.id, x]));
