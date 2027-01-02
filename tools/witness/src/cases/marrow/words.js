/* The case lexicon: 26 entries in three groups. None repeats an earlier case. */
export const GROUPS = [
  { id: 'garden', name: 'Leaf & Loam', tint: '#D7F0C2' },
  { id: 'temper', name: 'Moods & Manners', tint: '#FFF0AE' },
  { id: 'rules', name: 'Rules & Rogues', tint: '#FFDCE6' },
];
const w = (id, g, lvl, pos, ipa, def, col, ex, vi, word) => ({ id, g, lvl, pos, ipa, def, col, ex, vi, w: word || id });

export const WORDS = [
  w('flourish', 'garden', 'C1', 'verb', '/ˈflʌr.ɪʃ/', 'To grow or develop well and healthily. Said of plants, businesses and aunts.', 'to flourish in the sun / under somebody’s care', 'Nothing flourished in his garden except the cat.', 'phát triển tươi tốt, hưng thịnh'),
  w('prolific', 'garden', 'C1', 'adjective', '/prəˈlɪf.ɪk/', 'Producing a great deal: fruit, children, novels.', 'a prolific writer / plant', 'She was a prolific knitter, and nobody in the family was ever cold or safe.', 'sai quả; sáng tác nhiều'),
  w('wither', 'garden', 'C1', 'verb', '/ˈwɪð.ər/', 'To dry up, shrink and die. A withering look can have the same effect on people.', 'to wither away / on the vine', 'The roses withered, and so did the conversation.', 'héo úa, tàn lụi'),
  w('fragrant', 'garden', 'C1', 'adjective', '/ˈfreɪ.ɡrənt/', 'Having a pleasant, sweet smell. Cheese is not fragrant, however much you love it.', 'a fragrant rose / tea', 'The bathroom was fragrant with lavender and, faintly, with dog.', 'thơm ngát'),
  w('colossal', 'garden', 'C1', 'adjective', '/kəˈlɒs.əl/', 'Extremely large.', 'a colossal statue / mistake', 'He had a small house and a colossal piano, and lived mostly under it.', 'khổng lồ'),
  w('lush', 'garden', 'C1', 'adjective', '/lʌʃ/', 'Of plants and grass: growing thickly, green and healthy.', 'lush grass / lush green fields', 'The lawn was so lush that we lost the tortoise until October.', 'xanh tốt, um tùm'),
  w('robust', 'garden', 'C1', 'adjective', '/rəʊˈbʌst/', 'Strong and healthy; not easily broken. Arguments can be robust as well as chairs.', 'robust health / a robust defence', 'The chair was robust. The guest was more so.', 'khoẻ mạnh, chắc chắn'),
  w('cumbersome', 'garden', 'C2', 'adjective', '/ˈkʌm.bə.səm/', 'Large, heavy and awkward to carry or use.', 'a cumbersome suitcase / process', 'The tuba is a cumbersome thing to hide.', 'cồng kềnh'),

  w('boisterous', 'temper', 'C2', 'adjective', '/ˈbɔɪ.stər.əs/', 'Noisy, cheerful and full of energy. Used of children, dogs and sea bathing.', 'a boisterous crowd / game', 'It was a boisterous tea party, and the curtains never recovered.', 'ồn ào, náo nhiệt'),
  w('envious', 'temper', 'B2', 'adjective', '/ˈen.vi.əs/', 'Wishing that you had what somebody else has. Followed by “of”.', 'to be envious of somebody', 'She was envious of his hair, which was unkind, as he had only three.', 'ghen tị, đố kỵ'),
  w('exasperated', 'temper', 'C1', 'adjective', '/ɪɡˈzɑː.spə.reɪ.tɪd/', 'Extremely annoyed, usually because something keeps happening.', 'an exasperated sigh', 'The exasperated waiter described the soup for the ninth time.', 'bực tức, phát cáu'),
  w('flabbergasted', 'temper', 'C2', 'adjective', '/ˈflæb.ə.ɡɑː.stɪd/', 'So surprised that you hardly know what to say. Informal, and a pleasure to pronounce.', 'absolutely flabbergasted', 'I was flabbergasted to win, as I had only come in for an umbrella.', 'sửng sốt, kinh ngạc'),
  w('grumble', 'temper', 'C1', 'verb & noun', '/ˈɡrʌm.bəl/', 'To complain continually, in a quiet and bad-tempered way. Followed by “about” or “at”.', 'to grumble about the weather', 'He grumbled about the rain until it stopped, and then about the sun.', 'càu nhàu'),
  w('hospitable', 'temper', 'C1', 'adjective', '/hɒsˈpɪt.ə.bəl/', 'Friendly and generous to guests and strangers.', 'a hospitable village / welcome', 'They were so hospitable that it took us three days to leave.', 'hiếu khách'),
  w('placid', 'temper', 'C2', 'adjective', '/ˈplæs.ɪd/', 'Calm, and not easily excited or upset. Said of babies, cows and lakes.', 'a placid baby / lake', 'The cow watched the explosion with a placid expression.', 'điềm tĩnh, êm ả'),
  w('drowsy', 'temper', 'C1', 'adjective', '/ˈdraʊ.zi/', 'Nearly asleep; or making you feel so.', 'to feel drowsy / a drowsy afternoon', 'The sermon was short, but the church was warm and everybody was drowsy.', 'buồn ngủ, lơ mơ'),
  w('sceptical', 'temper', 'C1', 'adjective', '/ˈskep.tɪ.kəl/', 'Doubting that something is true. Spelt “skeptical” in America.', 'to be sceptical about a claim', 'The cat was sceptical about the new fish.', 'hoài nghi'),

  w('bogus', 'rules', 'C1', 'adjective', '/ˈbəʊ.ɡəs/', 'False, and pretending to be real. Informal and scornful.', 'a bogus doctor / claim', 'The bogus plumber was found out when he mended the tap.', 'giả, dởm'),
  w('masquerade', 'rules', 'C2', 'verb & noun', '/ˌmæs.kəˈreɪd/', 'To pretend to be somebody or something else. The noun is the pretence, or a ball with masks.', 'to masquerade as somebody', 'It was a sausage masquerading as a dinner.', 'giả dạng, đội lốt'),
  w('meddle', 'rules', 'C1', 'verb', '/ˈmed.əl/', 'To interfere in something that is not your business. Followed by “in” or “with”.', 'to meddle in other people’s affairs', 'She never meddled; she only asked questions until people gave up.', 'xen vào, can thiệp'),
  w('eligible', 'rules', 'C1', 'adjective', '/ˈel.ɪ.dʒə.bəl/', 'Having the right qualities or conditions to do or receive something. Also said of a person worth marrying.', 'to be eligible for a prize / to do something', 'Dogs are not eligible to vote, and it is probably just as well.', 'đủ điều kiện, đủ tư cách'),
  w('impartial', 'rules', 'C1', 'adjective', '/ɪmˈpɑː.ʃəl/', 'Not supporting any side more than another; fair.', 'an impartial judge / observer', 'I am perfectly impartial, and I hope that my sister wins.', 'vô tư, không thiên vị'),
  w('scapegoat', 'rules', 'C2', 'noun', '/ˈskeɪp.ɡəʊt/', 'A person who is blamed for what others have done.', 'to make somebody a scapegoat', 'When the pie vanished, the dog was the scapegoat, and looked quite pleased about it.', 'kẻ giơ đầu chịu báng, vật tế thần'),
  w('unanimous', 'rules', 'C1', 'adjective', '/juːˈnæn.ɪ.məs/', 'Agreed by everybody.', 'a unanimous decision / vote', 'The vote was unanimous: both of them wanted cake.', 'nhất trí hoàn toàn'),
  w('blunder', 'rules', 'C1', 'noun & verb', '/ˈblʌn.dər/', 'A careless or stupid mistake, often an embarrassing one.', 'to make a blunder', 'It was a blunder to ask the twins which of them was the clever one.', 'sai lầm ngớ ngẩn'),
  w('devious', 'rules', 'C1', 'adjective', '/ˈdiː.vi.əs/', 'Clever in a dishonest and indirect way.', 'a devious mind / plan', 'It was a devious plan, and involved two hats.', 'quỷ quyệt, ranh ma'),
];
export const BY_ID = Object.fromEntries(WORDS.map(x => [x.id, x]));
