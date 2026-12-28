/* The case lexicon: 26 entries in three groups. None repeats an earlier case. */
export const GROUPS = [
  { id: 'stage', name: 'Stage & Notices', tint: '#FFDCE6' },
  { id: 'temper', name: 'Temperament', tint: '#D7F0C2' },
  { id: 'deceit', name: 'Deceit & Proof', tint: '#FFF0AE' },
];
const w = (id, g, lvl, pos, ipa, def, col, ex, vi, word) => ({ id, g, lvl, pos, ipa, def, col, ex, vi, w: word || id });

export const WORDS = [
  w('understudy', 'stage', 'C1', 'noun', '/ˈʌn.də.stʌd.i/', 'An actor who learns another actor’s part in order to perform it if that actor cannot.', 'to be understudy to somebody', 'The understudy enquired after his health a little too often.', 'diễn viên dự bị, đóng thế'),
  w('rapturous', 'stage', 'C2', 'adjective', '/ˈræp.tʃər.əs/', 'Showing extreme pleasure and enthusiasm, usually as a crowd.', 'rapturous applause / a rapturous reception', 'The plumber was given a rapturous reception.', 'cuồng nhiệt, ngây ngất'),
  w('lacklustre', 'stage', 'C2', 'adjective', '/ˈlækˌlʌs.tər/', 'Without energy, brightness or interest; disappointing because more was hoped for.', 'a lacklustre performance', 'After a lacklustre first half, the choir was offered tea.', 'nhạt nhoà, thiếu sức sống'),
  w('improvise', 'stage', 'B2', 'verb', '/ˈɪm.prə.vaɪz/', 'To make or say something without preparation, using whatever is available.', 'to improvise a speech / a solution', 'With no umbrella to hand, she improvised with a tea tray.', 'ứng biến, ứng tác'),
  w('verbatim', 'stage', 'C2', 'adverb & adjective', '/vɜːˈbeɪ.tɪm/', 'In exactly the same words as were used originally.', 'to repeat something verbatim / a verbatim report', 'The parrot repeated the quarrel verbatim.', 'nguyên văn, đúng từng chữ'),
  w('rendition', 'stage', 'C1', 'noun', '/renˈdɪʃ.ən/', 'One particular performance of a song, speech or piece of music.', 'a rendition of a song', 'His rendition of the anthem emptied the front two rows.', 'phần trình diễn, cách thể hiện'),
  w('scathing', 'stage', 'C1', 'adjective', '/ˈskeɪ.ðɪŋ/', 'Criticising somebody or something very severely.', 'a scathing review / scathing about something', 'She was scathing about the trifle and had a second helping.', 'gay gắt, chỉ trích nặng lời'),
  w('acclaim', 'stage', 'C1', 'noun & verb', '/əˈkleɪm/', 'Public praise for an achievement. The noun is uncountable: one never wins “an acclaim”.', 'critical acclaim / to win acclaim', 'The marrow won local acclaim and a small silver cup.', 'sự hoan nghênh, tán dương'),

  w('flamboyant', 'temper', 'C1', 'adjective', '/flæmˈbɔɪ.ənt/', 'Confident, colourful and glad to be noticed. An ostentatious person displays money; a flamboyant one displays themselves.', 'a flamboyant gesture / flamboyant clothes', 'He signed the gas bill with a flamboyant flourish.', 'phô diễn, rực rỡ, màu mè'),
  w('temperamental', 'temper', 'C1', 'adjective', '/ˌtem.prəˈmen.təl/', 'Of a person: likely to change mood suddenly. Of a machine: working only when it chooses.', 'a temperamental genius / a temperamental boiler', 'Of the two, the boiler was the less temperamental.', 'tính khí thất thường, hay dở chứng'),
  w('covetous', 'temper', 'C2', 'adjective', '/ˈkʌv.ɪ.təs/', 'Wanting very much to have something that belongs to somebody else.', 'covetous eyes / to be covetous of something', 'The curate cast covetous eyes on the last scone.', 'thèm muốn thứ của người khác'),
  w('magnanimous', 'temper', 'C2', 'adjective', '/mæɡˈnæn.ɪ.məs/', 'Generous and forgiving, especially towards a rival or somebody who has lost.', 'magnanimous in victory / a magnanimous gesture', 'Magnanimous in victory, she let him keep the chess set.', 'cao thượng, rộng lượng'),
  w('disgruntled', 'temper', 'C1', 'adjective', '/dɪsˈɡrʌn.təld/', 'Annoyed and disappointed because of how one has been treated.', 'a disgruntled employee / disgruntled at a decision', 'Several disgruntled geese had written to nobody in particular.', 'bất mãn, bực bội'),
  w('complacent', 'temper', 'C1', 'adjective', '/kəmˈpleɪ.sənt/', 'So satisfied with oneself or one’s situation that one stops being careful. It is always a criticism.', 'to grow complacent about something', 'Nine years without a flood had made the village complacent.', 'tự mãn, chủ quan'),
  w('selfeffacing', 'temper', 'C2', 'adjective', '/ˌself.ɪˈfeɪ.sɪŋ/', 'Avoiding attention and making little of one’s own abilities.', 'a self-effacing manner', 'He was so self-effacing that they locked him in the library twice.', 'khiêm nhường, không muốn nổi bật', 'self-effacing'),
  w('candid', 'temper', 'C1', 'adjective', '/ˈkæn.dɪd/', 'Honest and direct, even when the truth is awkward.', 'a candid admission / to be candid with somebody', 'To be candid, the soup had been a mistake.', 'thẳng thắn, bộc trực'),
  w('aloof', 'temper', 'C1', 'adjective & adverb', '/əˈluːf/', 'Distant and unfriendly, or taking no part in what others are doing.', 'to remain aloof from something', 'The cat remained aloof throughout the wedding.', 'xa cách, lạnh lùng'),

  w('plagiarise', 'deceit', 'C1', 'verb', '/ˈpleɪ.dʒər.aɪz/', 'To take another person’s words or ideas and present them as one’s own.', 'to plagiarise somebody’s work', 'He had plagiarised his apology from a birthday card.', 'đạo văn'),
  w('feign', 'deceit', 'C2', 'verb', '/feɪn/', 'To pretend to have a feeling, an illness or an interest.', 'to feign surprise / illness / interest', 'She feigned interest in the drains for a full hour.', 'giả vờ'),
  w('tamper', 'deceit', 'C1', 'verb', '/ˈtæm.pər/', 'To interfere with something without permission, usually in order to damage or change it. Always followed by “with”.', 'to tamper with the evidence / the brakes', 'Somebody had tampered with the raffle.', 'can thiệp trái phép, giở trò'),
  w('refute', 'deceit', 'C1', 'verb', '/rɪˈfjuːt/', 'To prove that a statement is wrong. Careful writers distinguish it from “deny”, which needs no proof at all.', 'to refute a claim / an argument', 'She refuted his theory by opening the cupboard.', 'bác bỏ bằng chứng cứ'),
  w('conspicuous', 'deceit', 'C1', 'adjective', '/kənˈspɪk.ju.əs/', 'Very easy to notice, often in a way that is not wanted.', 'conspicuous by its absence', 'The vicar was conspicuous by his absence, and so was the sherry.', 'dễ thấy, lồ lộ'),
  w('incriminate', 'deceit', 'C1', 'verb', '/ɪnˈkrɪm.ɪ.neɪt/', 'To make somebody appear guilty of a crime or a fault.', 'to incriminate oneself / incriminating evidence', 'The crumbs incriminated everybody except the dog.', 'khiến ai có vẻ có tội'),
  w('ulterior', 'deceit', 'C2', 'adjective', '/ʌlˈtɪə.ri.ər/', 'Deliberately kept hidden, of a reason or purpose. It is found almost always before “motive”.', 'an ulterior motive', 'He offered to carry the cake, and not without an ulterior motive.', '(động cơ) thầm kín, ẩn sau'),
  w('clandestine', 'deceit', 'C2', 'adjective', '/klænˈdes.tɪn/', 'Planned and done in secret. A surreptitious act is quick; a clandestine one has been arranged.', 'a clandestine meeting / affair', 'The knitting circle held clandestine meetings above the bank.', 'bí mật, lén lút có sắp đặt'),
  w('unravel', 'deceit', 'C1', 'verb', '/ʌnˈræv.əl/', 'Of a mystery: to solve it little by little. Of a plan or a story: to begin to fall apart.', 'to unravel a mystery / his story unravelled', 'His alibi unravelled at about the same speed as his scarf.', 'gỡ rối, vỡ lở'),
];
export const BY_ID = Object.fromEntries(WORDS.map(x => [x.id, x]));
