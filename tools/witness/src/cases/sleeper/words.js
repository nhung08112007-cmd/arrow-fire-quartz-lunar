/* The case lexicon: 26 entries in three groups. None repeats an earlier case. */
export const GROUPS = [
  { id: 'time', name: 'Journeys & Time', tint: '#D6E5FF' },
  { id: 'manner', name: 'Manner & Motive', tint: '#E6D8FF' },
  { id: 'deceit', name: 'Deceit & Detection', tint: '#FFF0AE' },
];
const w = (id, g, lvl, pos, ipa, def, col, ex, vi, word) => ({ id, g, lvl, pos, ipa, def, col, ex, vi, w: word || id });

export const WORDS = [
  w('imminent', 'time', 'C1', 'adjective', '/ˈɪm.ɪ.nənt/', 'About to happen very soon, usually of something unwelcome. Not to be confused with “eminent”, which means distinguished.', 'imminent danger / an imminent departure', 'The whistle blew; departure was imminent, and so was her aunt.', 'sắp xảy ra, cận kề'),
  w('protracted', 'time', 'C1', 'adjective', '/prəˈtræk.tɪd/', 'Lasting longer than expected, or longer than anyone would wish.', 'protracted negotiations / a protracted delay', 'After protracted negotiations, the window was opened one inch.', 'kéo dài lê thê'),
  w('intermittent', 'time', 'C1', 'adjective', '/ˌɪn.təˈmɪt.ənt/', 'Stopping and starting again at irregular intervals. It is not the same as “occasional”, which says only that something is infrequent.', 'intermittent rain / an intermittent fault', 'Conversation was intermittent, like the heating.', 'lúc có lúc không, ngắt quãng'),
  w('itinerary', 'time', 'B2', 'noun', '/aɪˈtɪn.ər.ər.i/', 'A detailed plan of a journey, with its route, stops and times.', 'a packed / detailed itinerary', 'Their itinerary allowed eleven minutes for Florence.', 'lịch trình chuyến đi'),
  w('disembark', 'time', 'B2', 'verb', '/ˌdɪs.ɪmˈbɑːk/', 'To leave a ship, an aircraft or, formally, a train at the end of a journey.', 'to disembark from a vessel / at Dover', 'Passengers wishing to disembark should do so before the gangway does.', 'xuống tàu, rời tàu'),
  w('nocturnal', 'time', 'C1', 'adjective', '/nɒkˈtɜː.nəl/', 'Active, or happening, at night. Said of animals, and by extension of students.', 'nocturnal habits / a nocturnal animal', 'His nocturnal habits made him popular with bakers.', 'hoạt động về đêm'),
  w('hitherto', 'time', 'C2', 'adverb', '/ˌhɪð.əˈtuː/', 'Until now, or until the time being discussed. Formal, and usually a sign that something is about to change.', 'hitherto unknown / hitherto unseen', 'She revealed a hitherto unsuspected gift for the trombone.', 'cho đến lúc ấy, từ trước đến nay'),
  w('vigil', 'time', 'C2', 'noun', '/ˈvɪdʒ.ɪl/', 'A period of staying awake at night in order to watch, guard or pray.', 'to keep vigil / an all-night vigil', 'He kept vigil beside the oven until the soufflé rose.', 'sự thức canh, canh đêm'),

  w('garrulous', 'manner', 'C2', 'adjective', '/ˈɡær.əl.əs/', 'Talking a great deal, especially about unimportant things. Fonder than “long-winded”, but not by much.', 'a garrulous neighbour / old gentleman', 'A garrulous cabman gave us his views on every bridge we crossed.', 'lắm lời, ba hoa'),
  w('debonair', 'manner', 'C2', 'adjective', '/ˌdeb.əˈneər/', 'Of a man: confident, charming and beautifully dressed. Slightly old-fashioned, like the men it describes.', 'a debonair smile / a debonair man about town', 'He was so debonair that waiters apologised to him.', 'hào hoa, lịch lãm'),
  w('erudite', 'manner', 'C2', 'adjective', '/ˈer.ʊ.daɪt/', 'Having or showing deep knowledge gained from study.', 'an erudite scholar / lecture', 'It was an erudite lecture, and eleven people survived it.', 'uyên bác'),
  w('obsequious', 'manner', 'C2', 'adjective', '/əbˈsiː.kwi.əs/', 'Far too eager to please or obey somebody important. Where an unctuous man flatters, an obsequious one bows.', 'an obsequious waiter / obsequious attention', 'The obsequious clerk held the door for the Duke’s umbrella.', 'khúm núm, xum xoe'),
  w('sheepish', 'manner', 'C1', 'adjective', '/ˈʃiː.pɪʃ/', 'Embarrassed because you know that you have done something wrong or foolish.', 'a sheepish grin / to look sheepish', 'He returned the ladder with a sheepish grin.', 'ngượng ngùng vì biết lỗi'),
  w('ostentatious', 'manner', 'C1', 'adjective', '/ˌɒs.tenˈteɪ.ʃəs/', 'Displaying wealth, knowledge or generosity in a way meant to impress.', 'an ostentatious display of wealth', 'The gates were ostentatious; the house behind them was rented.', 'phô trương, khoe mẽ'),
  w('solvent', 'manner', 'C1', 'adjective', '/ˈsɒl.vənt/', 'Having enough money to pay what you owe. The noun, a liquid that dissolves things, is a different matter.', 'to stay solvent / financially solvent', 'The theatre remained solvent by never paying the orchestra.', 'có khả năng trả nợ'),
  w('indignant', 'manner', 'C1', 'adjective', '/ɪnˈdɪɡ.nənt/', 'Angry because you feel that something is unfair or insulting. It implies that one is in the right, or believes so.', 'an indignant reply / indignant at the suggestion', 'She was indignant at being called punctual.', 'phẫn nộ vì thấy bất công'),
  w('nonchalant', 'manner', 'C1', 'adjective', '/ˈnɒn.ʃəl.ənt/', 'Calm and unconcerned, or taking care to appear so.', 'a nonchalant shrug / to act nonchalant', 'He gave a nonchalant shrug and walked into the pond.', 'thản nhiên, tỏ ra không bận tâm'),
  w('beholden', 'manner', 'C2', 'adjective', '/bɪˈhəʊl.dən/', 'Owing somebody something, such as money, loyalty or gratitude, because of what they have done for you. Never used before a noun.', 'to be beholden to somebody (for something)', 'She paid her own fare so as to be beholden to nobody.', 'mang ơn, mắc nợ ai'),

  w('counterfeit', 'deceit', 'C1', 'adjective & noun', '/ˈkaʊn.tə.fɪt/', 'Made to look exactly like something valuable in order to deceive.', 'counterfeit money / a counterfeit passport', 'The banknote was counterfeit: the King was smiling.', 'giả, làm giả'),
  w('purloin', 'deceit', 'C2', 'verb', '/pəˈlɔɪn/', 'To steal, especially something small and in a quiet way. Formal, and often humorous.', 'to purloin a document / a biscuit', 'Someone had purloined the vicar’s bicycle clips.', 'đánh cắp, thó mất'),
  w('fabricate', 'deceit', 'C1', 'verb', '/ˈfæb.rɪ.keɪt/', 'To invent a story, excuse or piece of evidence in order to deceive.', 'to fabricate evidence / an excuse', 'He fabricated an uncle in Leeds, and then a funeral for him.', 'bịa đặt, dựng chuyện'),
  w('discrepancy', 'deceit', 'C1', 'noun', '/dɪˈskrep.ən.si/', 'A difference between two things that ought to agree, such as two accounts or two totals.', 'a discrepancy between A and B / in the accounts', 'There was a discrepancy of one sheep between the two counts.', 'sự không khớp, chênh lệch'),
  w('inadvertently', 'deceit', 'C1', 'adverb', '/ˌɪn.ədˈvɜː.tənt.li/', 'Without intending to; through carelessness rather than design.', 'to inadvertently reveal / delete', 'She inadvertently posted the reply she had written to relieve her feelings.', 'vô tình, không chủ ý'),
  w('surreptitious', 'deceit', 'C2', 'adjective', '/ˌsʌr.əpˈtɪʃ.əs/', 'Done secretly and quickly, in the hope that nobody will notice.', 'a surreptitious glance', 'He took a surreptitious glance at his watch, and then at the exit.', 'lén lút, vụng trộm'),
  w('tantamount', 'deceit', 'C2', 'adjective', '/ˈtæn.tə.maʊnt/', 'Equal to something in effect, though not in name. Almost always followed by “to”.', 'to be tantamount to a confession', 'In that family, silence was tantamount to a standing ovation.', 'chẳng khác gì, tương đương với'),
  w('culpable', 'deceit', 'C1', 'adjective', '/ˈkʌl.pə.bəl/', 'Deserving blame for something bad.', 'to hold somebody culpable / culpable negligence', 'The inquiry found the cat only partly culpable.', 'đáng trách, có lỗi'),
];
export const BY_ID = Object.fromEntries(WORDS.map(x => [x.id, x]));
