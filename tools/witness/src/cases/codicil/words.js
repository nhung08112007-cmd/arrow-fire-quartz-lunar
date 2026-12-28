/* The case lexicon: 26 entries in three groups. */
export const GROUPS = [
  { id: 'law', name: 'Law & Estate', tint: '#D6E5FF' },
  { id: 'tone', name: 'Character & Tone', tint: '#E6D8FF' },
  { id: 'clue', name: 'Clues & Deduction', tint: '#FFF0AE' },
];

const w = (id, g, lvl, pos, ipa, def, col, ex, vi, word) => ({ id, g, lvl, pos, ipa, def, col, ex, vi, w: word || id });

export const WORDS = [
  w('codicil', 'law', 'C2', 'noun', '/ˈkəʊ.dɪ.sɪl/', 'A formal addition to an existing will which alters, explains or revokes part of it without replacing the whole.', 'to add / execute / revoke a codicil', 'Her solicitor advised a codicil rather than an entirely new will.', 'bản bổ sung di chúc'),
  w('draconian', 'law', 'C1', 'adjective', '/drəˈkəʊ.ni.ən/', 'Of a law, rule or punishment: severe far beyond what the offence deserves.', 'draconian measures / a draconian sentence', 'Ten years for poaching a hare struck even the prosecution as draconian.', 'hà khắc, nghiêm khắc quá mức'),
  w('destitute', 'law', 'C1', 'adjective', '/ˈdes.tɪ.tjuːt/', 'Without money, home or any means of support. Far stronger than “poor”: a destitute person has nothing left to fall back on.', 'to be left destitute / utterly destitute', 'The collapse of the mill left forty families destitute.', 'khánh kiệt, cùng cực không còn gì'),
  w('miscarriage', 'law', 'C1', 'noun phrase', '/ˌmɪsˌkær.ɪdʒ əv ˈdʒʌs.tɪs/', 'A failure of the courts to reach a fair outcome, above all when an innocent person is convicted.', 'a grave miscarriage of justice', 'The appeal exposed a grave miscarriage of justice.', 'án oan, sai lầm của công lý', 'miscarriage of justice'),
  w('exculpate', 'law', 'C2', 'verb', '/ˈek.skəl.peɪt/', 'To show or state formally that someone is free from blame. The adjective is “exculpatory”.', 'to exculpate somebody from blame / exculpatory evidence', 'The signed receipt exculpated the clerk entirely.', 'minh oan, chứng minh vô tội'),
  w('alibi', 'law', 'B2', 'noun', '/ˈæl.ɪ.baɪ/', 'Proof, or a claim, that a person was somewhere else when a crime was committed. From the Latin for “elsewhere”; it is not simply an excuse.', 'a cast-iron / watertight alibi', 'He had a watertight alibi: he was in the dentist’s chair.', 'bằng chứng ngoại phạm'),

  w('acrimonious', 'tone', 'C2', 'adjective', '/ˌæk.rɪˈməʊ.ni.əs/', 'Of a quarrel or parting: full of bitterness and resentment. Used of exchanges, seldom of people.', 'an acrimonious dispute / divorce', 'The partnership ended in an acrimonious dispute over a teapot.', 'gay gắt, đầy cay đắng'),
  w('unctuous', 'tone', 'C2', 'adjective', '/ˈʌŋk.tʃu.əs/', 'Displeasingly smooth; full of flattery, warmth or concern that nobody believes. The root means “oily”.', 'an unctuous smile / manner', 'The hotel manager gave an unctuous bow and doubled the bill.', 'ngọt xớt, xun xoe giả tạo'),
  w('impecunious', 'tone', 'C2', 'adjective', '/ˌɪm.pɪˈkjuː.ni.əs/', 'Having little or no money, usually as a habit. Formal and faintly humorous: it suits artists and younger sons.', 'an impecunious student / relation', 'His impecunious nephew arrived each Christmas with laundry.', 'túng thiếu, không một xu dính túi'),
  w('reticent', 'tone', 'C1', 'adjective', '/ˈret.ɪ.sənt/', 'Unwilling to reveal one’s thoughts or feelings readily. It concerns speech, so it is not a synonym for “reluctant”.', 'reticent about her past / a reticent witness', 'She was reticent about the years she had spent abroad.', 'dè dặt, kín tiếng'),
  w('petulant', 'tone', 'C2', 'adjective', '/ˈpetʃ.ə.lənt/', 'Bad-tempered in a childish way, especially when one does not get what one wants.', 'a petulant tone / shrug', 'He gave a petulant sigh and pushed the soup away.', 'hờn dỗi, cáu kỉnh như trẻ con'),
  w('disconcerted', 'tone', 'C1', 'adjective', '/ˌdɪs.kənˈsɜː.tɪd/', 'Unsettled and slightly thrown off balance, as when something unexpected spoils one’s composure.', 'visibly disconcerted by the question', 'He was disconcerted to find the butler already seated.', 'bối rối, mất bình tĩnh'),
  w('spectral', 'tone', 'C2', 'adjective', '/ˈspek.trəl/', 'Like a ghost: pale, faint and uncanny.', 'a spectral figure / a spectral pallor', 'A spectral light moved along the far side of the moor.', 'như bóng ma, nhợt nhạt ma quái'),
  w('fastidious', 'tone', 'C2', 'adjective', '/fæsˈtɪd.i.əs/', 'Giving scrupulous attention to detail, order or cleanliness, sometimes to a tiresome degree.', 'fastidious about dress / fastidious attention to detail', 'He was so fastidious that he ironed his bootlaces.', 'cầu kỳ, kỹ tính đến từng chi tiết'),
  w('vindictive', 'tone', 'C1', 'adjective', '/vɪnˈdɪk.tɪv/', 'Having a strong and lasting wish to hurt somebody in return for a wrong, real or imagined.', 'a vindictive streak / purely vindictive', 'It was a vindictive review, eleven years in the writing.', 'thù dai, muốn trả đũa'),
  w('evasive', 'tone', 'B2', 'adjective', '/ɪˈveɪ.sɪv/', 'Avoiding a direct answer or a frank commitment.', 'an evasive answer / to take evasive action', 'Asked about the vase, the children became evasive.', 'lảng tránh, né câu trả lời'),
  w('disingenuous', 'tone', 'C1', 'adjective', '/ˌdɪs.ɪnˈdʒen.ju.əs/', 'Not candid; pretending to know less or to be simpler than one is. Subtler than “dishonest”.', 'a disingenuous remark / it would be disingenuous to claim that…', 'It is disingenuous to call it a loan when nobody expects it back.', 'vờ vịt, không thành thật'),
  w('alacrity', 'tone', 'C2', 'noun', '/əˈlæk.rə.ti/', 'Brisk and cheerful readiness. Almost always found after “with”.', 'to accept with alacrity', 'She accepted the invitation with alacrity, and the sherry with more.', 'sự sốt sắng, mau mắn'),

  w('corroborate', 'clue', 'C1', 'verb', '/kəˈrɒb.ə.reɪt/', 'To support a statement or theory with independent evidence.', 'to corroborate a story / corroborating evidence', 'Two porters corroborated her account of the missed train.', 'chứng thực, xác nhận thêm'),
  w('conjecture', 'clue', 'C1', 'noun & verb', '/kənˈdʒek.tʃə/', 'An opinion formed from incomplete evidence; a respectable word for a guess.', 'pure conjecture / a matter for conjecture', 'What the Duke said next is a matter for conjecture.', 'sự phỏng đoán'),
  w('subterfuge', 'clue', 'C2', 'noun', '/ˈsʌb.tə.fjuːdʒ/', 'A trick or deception used in order to hide something or to achieve an aim.', 'to resort to subterfuge', 'He obtained the recipe by subterfuge and a false moustache.', 'mưu mẹo, thủ đoạn che đậy'),
  w('illicit', 'clue', 'C1', 'adjective', '/ɪˈlɪs.ɪt/', 'Forbidden by law, rules or custom. Not to be confused with “elicit”, which means to draw out.', 'an illicit affair / illicit trade', 'The cellar held forty bottles of illicit gin.', 'lén lút, bị cấm, bất chính'),
  w('redherring', 'clue', 'B2', 'noun', '/ˌred ˈher.ɪŋ/', 'A fact or clue, placed by chance or design, which draws attention away from what matters.', 'to turn out to be a red herring', 'The muddy boots turned out to be a red herring.', 'manh mối đánh lạc hướng', 'red herring'),
  w('loam', 'clue', 'C2', 'noun', '/ləʊm/', 'Dark, fertile soil of clay, sand and decayed plant matter; a gardener’s word, more exact than “mud”.', 'rich, dark loam / sandy loam', 'The roses thrived in the rich loam by the wall.', 'đất mùn'),
  w('tenuous', 'clue', 'C1', 'adjective', '/ˈten.ju.əs/', 'So weak or slight that it may hardly exist; used of links, claims and arguments.', 'a tenuous link / connection', 'The connection between the two thefts was tenuous at best.', 'mỏng manh, thiếu cơ sở'),
  w('perfunctory', 'clue', 'C2', 'adjective', '/pəˈfʌŋk.tər.i/', 'Done quickly, as a matter of routine, without interest or care.', 'a perfunctory nod / a perfunctory search', 'The guard gave our papers a perfunctory glance.', 'qua loa, chiếu lệ'),
];

export const BY_ID = Object.fromEntries(WORDS.map(x => [x.id, x]));
