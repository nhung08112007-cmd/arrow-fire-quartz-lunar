/* The case lexicon: 26 entries in three groups. None repeats an earlier case. */
export const GROUPS = [
  { id: 'sea', name: 'Sea & Weather', tint: '#CDEBFF' },
  { id: 'nature', name: 'Company & Solitude', tint: '#FFDCE6' },
  { id: 'deceit', name: 'Doubt & Deception', tint: '#FFF0AE' },
];
const w = (id, g, lvl, pos, ipa, def, col, ex, vi, word) => ({ id, g, lvl, pos, ipa, def, col, ex, vi, w: word || id });

export const WORDS = [
  w('tempestuous', 'sea', 'C2', 'adjective', '/temˈpes.tʃu.əs/', 'Full of storms or, more often, of strong emotions.', 'a tempestuous sea / relationship', 'It had been a tempestuous marriage, and the plates were all tin.', 'giông bão; sóng gió'),
  w('treacherous', 'sea', 'C1', 'adjective', '/ˈtretʃ.ər.əs/', 'More dangerous than it looks. Of a person: not to be trusted.', 'treacherous currents / a treacherous ally', 'The stairs were treacherous, and so was the landlord.', 'hiểm hóc; phản trắc'),
  w('desolate', 'sea', 'C1', 'adjective', '/ˈdes.əl.ət/', 'Of a place: empty and cheerless. Of a person: very sad and alone.', 'a desolate landscape / to feel desolate', 'The seaside in February was desolate, except for the man selling ices.', 'hoang vắng; cô quạnh'),
  w('abate', 'sea', 'C2', 'verb', '/əˈbeɪt/', 'Of a storm, noise or strong feeling: to become less intense. Formal.', 'the storm abated / showed no sign of abating', 'Her enthusiasm for the bagpipes showed no sign of abating.', 'dịu đi, giảm bớt'),
  w('perilous', 'sea', 'C1', 'adjective', '/ˈper.əl.əs/', 'Very dangerous. More literary than “dangerous”, and usually said of journeys and positions.', 'a perilous journey / perilously close', 'They made the perilous journey to the far end of the buffet.', 'hiểm nguy'),
  w('buffet', 'sea', 'C2', 'verb', '/ˈbʌf.ɪt/', 'Of wind or waves: to strike repeatedly and with force. The noun for a table of food is pronounced quite differently: /ˈbʊf.eɪ/.', 'to be buffeted by the wind', 'Buffeted by the wind, the bishop held on to a nanny.', 'xô đập, vùi dập'),
  w('inclement', 'sea', 'C2', 'adjective', '/ɪnˈklem.ənt/', 'Of weather: unpleasantly cold, wet or stormy. Formal, and much loved by those who write notices.', 'inclement weather', 'Owing to inclement weather, the umbrella exhibition was cancelled.', '(thời tiết) khắc nghiệt'),
  w('landlubber', 'sea', 'C2', 'noun', '/ˈlændˌlʌb.ər/', 'A sailor’s word for a person who knows nothing about ships or the sea. Informal and faintly pitying.', 'a hopeless landlubber', 'Only a landlubber asks which end of the boat is upstairs.', 'người không biết gì về biển'),

  w('solitude', 'nature', 'C1', 'noun', '/ˈsɒl.ɪ.tʃuːd/', 'The state of being alone, especially when this is peaceful or chosen. Loneliness is what one suffers; solitude is what one seeks.', 'to seek / enjoy solitude', 'He went to the attic for solitude, and found his brother already there.', 'sự một mình, tĩnh mịch'),
  w('stoical', 'nature', 'C2', 'adjective', '/ˈstəʊ.ɪ.kəl/', 'Bearing pain or trouble calmly and without complaint.', 'a stoical attitude / stoical acceptance', 'The donkey was stoical about the hat.', 'kiên cường chịu đựng'),
  w('gregarious', 'nature', 'C2', 'adjective', '/ɡrɪˈɡeə.ri.əs/', 'Fond of company. Said of people, and of animals that live in flocks.', 'a gregarious person / by nature gregarious', 'He was so gregarious that he missed the dentist.', 'thích giao du, thích sống thành đàn'),
  w('taciturn', 'nature', 'C2', 'adjective', '/ˈtæs.ɪ.tɜːn/', 'Saying very little, as a habit. A reticent person holds something back; a taciturn one simply does not talk.', 'a taciturn man / farmer', 'The taciturn ferryman had been married for years before he mentioned it.', 'ít nói, lầm lì'),
  w('stalwart', 'nature', 'C2', 'adjective & noun', '/ˈstɔːl.wət/', 'Loyal and dependable over a long time. The noun means such a person.', 'a stalwart supporter / a party stalwart', 'A few stalwarts stayed for the second lecture.', 'trung kiên; người gắn bó lâu năm'),
  w('wistful', 'nature', 'C2', 'adjective', '/ˈwɪst.fəl/', 'Thinking with gentle sadness about something that is past or out of reach.', 'a wistful smile / look', 'He cast a wistful glance at the last sausage.', 'bâng khuâng, tiếc nuối'),
  w('cantankerous', 'nature', 'C2', 'adjective', '/kænˈtæŋ.kər.əs/', 'Bad-tempered and always ready to argue. Often used with some affection, and usually from a distance.', 'a cantankerous old man', 'The cantankerous goose had seen off two postmen.', 'cáu kỉnh, hay gây gổ'),
  w('gullible', 'nature', 'C1', 'adjective', '/ˈɡʌl.ə.bəl/', 'Too ready to believe what one is told, and so easy to deceive.', 'gullible tourists / investors', 'He was not gullible, he said, and showed us the bridge he had bought.', 'cả tin, dễ bị lừa'),
  w('affable', 'nature', 'C2', 'adjective', '/ˈæf.ə.bəl/', 'Friendly, pleasant and easy to talk to.', 'an affable manner / host', 'The burglar was so affable that they gave him a sandwich.', 'hoà nhã, dễ gần'),

  w('forge', 'deceit', 'C1', 'verb', '/fɔːdʒ/', 'To make an illegal copy of a signature, document or painting. One also forges friendships, and those may be perfectly genuine.', 'to forge a signature / a forged passport', 'He had forged his mother’s signature so often that the bank preferred it.', 'giả mạo; gây dựng'),
  w('abscond', 'deceit', 'C2', 'verb', '/æbˈskɒnd/', 'To leave secretly and suddenly, usually to escape arrest or a duty, and often with something that is not one’s own.', 'to abscond with the money / from custody', 'The treasurer had absconded with the tea money and the urn.', 'bỏ trốn, cuỗm đi'),
  w('dereliction', 'deceit', 'C2', 'noun', '/ˌder.əˈlɪk.ʃən/', 'Deliberate failure to do what one ought to do. In this sense it is nearly always followed by “of duty”.', 'dereliction of duty', 'Eating the evidence was held to be a dereliction of duty.', 'sự xao lãng (bổn phận)'),
  w('implausible', 'deceit', 'C1', 'adjective', '/ɪmˈplɔː.zə.bəl/', 'Difficult to believe. An implausible story may still be true, which is a nuisance for detectives.', 'an implausible excuse / highly implausible', 'It was an implausible excuse, but there really was a camel.', 'khó tin'),
  w('concoct', 'deceit', 'C1', 'verb', '/kənˈkɒkt/', 'To invent a story or excuse, or to make a drink or dish out of unlikely ingredients.', 'to concoct a story / a potion', 'She concocted a supper out of two eggs and a rumour of cheese.', 'bịa ra; pha chế'),
  w('exonerate', 'deceit', 'C2', 'verb', '/ɪɡˈzɒn.ə.reɪt/', 'To state officially that somebody is not to blame. A document may exculpate a person; an inquiry exonerates them.', 'to exonerate somebody from / of blame', 'The inquiry exonerated the dog, who had never doubted it.', 'tuyên bố vô can'),
  w('pretext', 'deceit', 'C1', 'noun', '/ˈpriː.tekst/', 'A false reason given in order to hide the real one.', 'on the pretext of doing something', 'He called on the pretext of returning a teaspoon.', 'cái cớ'),
  w('ambiguous', 'deceit', 'B2', 'adjective', '/æmˈbɪɡ.ju.əs/', 'Having more than one possible meaning, by accident or by design.', 'an ambiguous remark / answer', '“You will never forget her cooking” is a usefully ambiguous remark.', 'mơ hồ, nhiều nghĩa'),
  w('telltale', 'deceit', 'C2', 'adjective & noun', '/ˈtel.teɪl/', 'Revealing something that somebody would rather hide. It stands before its noun.', 'telltale signs / a telltale stain', 'There were telltale feathers on the cat.', 'để lộ, tố cáo'),
];
export const BY_ID = Object.fromEntries(WORDS.map(x => [x.id, x]));
