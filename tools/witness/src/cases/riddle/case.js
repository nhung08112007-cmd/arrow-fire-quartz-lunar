/* The Riddle of St Hild. [word] marks a lexicon entry; [shown text|id] when the form differs; *…* is narration.
   The case turns on five minutes. The chapel clock keeps old Oxford time and strikes nine at five past; the wireless pips are Greenwich, nine exactly.
   One person claims to have heard both at the same moment. */
export const MASTER = 'vivian-master', CULPRIT = 'vivian', CODA = 'Five minutes of Oxford';

export const UI = {
  enter: 'Ring at the porter’s lodge', back: 'Return to St Hild’s', arrive: 'A quarter to ten', again: 'Walk round the college again', whole: 'See the whole college',
  search: 'Search the college first.', bare: 'No exhibits yet. In a place with eleven thousand books, evidence is seldom left on its own.',
  early: 'The President is still looking for her spectacles', summons: 'The President’s Sherry', scene: 'Four glasses, one empty case, and a great many opinions. State your case.', solve: 'Call them to the President’s drawing-room.',
  half: 'p.m.', focus: [860, 620], sky: '#CBD8FF',
};
export const NUDGES = [
  ['clock', 'The chapel clock is a character in its own right. Ask the porter, closely, how it keeps its time.'],
  ['pips', 'The visitor from London set his watch tonight. Ask him what he set it by, and exactly when.'],
];

export const INTRO = 'St Hild’s College, Oxford, March 1937. The Hild Riddle is a single page, nine lines long, and a thousand years old. Tonight at half past nine it was to be examined under a remarkable new lamp, before the whole college. At twenty past, the President came to fetch it and found an empty case. The gates are shut, and so nobody has left. You had come to return a library book. It is eleven years late, and you had hoped that nobody would notice you.';

export const CLUES = [
  { id: 'case', name: 'Empty case', where: 'The Library', at: [250, 584], hint: 'a glass case with nothing in it', focus: 2.4,
    text: 'The glass is unbroken, and the little key is still in the lock, where it has been since 1911. On the velvet lies a clean, pale oblong, the size of one page. A card asks readers not to breathe on the Riddle. Nobody had thought to mention stealing.',
    note: 'It took no skill to open; only [brazen] cheek, and a moment alone.' },
  { id: 'register', name: 'Readers’ register', where: 'The Library', at: [402, 574], hint: 'an open book on the reading desk', focus: 2.4,
    text: 'Every reader signs the register, with the time. Tonight’s page has been torn out, but the pencil has pressed through to the next one: “Dr. V. Ashby, in at 8.56.” There is no entry for going out. It takes a true scholar to sign in for a burglary.',
    note: 'Habit is a kind of honesty, though it seldom gets the credit.' },
  { id: 'book', name: 'One Small Word', where: 'The Library', at: [548, 530], hint: 'a fat lilac book on the shelf', focus: 2.4,
    text: 'It is a [treatise] by Dr. Vivian Ashby: four hundred and twelve pages about one word in the last line of the Hild Riddle. “My whole argument,” says the preface, “stands or falls by this word.” The borrowing slip is perfectly blank. The book does not quite close.',
    note: 'A large house, built upon a very small brick.' },
  { id: 'slate', name: 'Clock-winder’s slate', where: 'The Clock Room', at: [724, 432], hint: 'something hanging beside the clockwork', focus: 2.4,
    text: 'The slate hangs beside the works of the chapel clock. “Set by the sun over Oxford, and NOT by the railway. It has been corrected twice, by clever persons. Kindly do not be the third.” The handwriting is [meticulous], and rather threatening.',
    note: 'What does it mean, to be set by the sun over Oxford? Somebody here must wind it.' },
  { id: 'programme', name: 'Wireless programme', where: 'The Porter’s Lodge', at: [322, 800], hint: 'a folded newspaper on the counter', focus: 2.4,
    text: 'It is today’s page of the wireless programmes. “9.0. Time Signal from Greenwich, followed by the News.” The Time Signal is six short pips, and is said to be right to a tenth of a second. Beneath it somebody has worked out the odds on something called Boadicea.',
    note: 'All over the kingdom, people hear the pips at the same instant. That is rather the point of them.' },
  { id: 'letter', name: 'Unfinished letter', where: 'The Guest Room', at: [1330, 584], hint: 'a sheet of paper beside a curious lamp', focus: 2.4,
    text: 'It is addressed to the President, and has been begun four times. “I hardly know how to put this. I have studied the photographs for a year. The celebrated word in line nine, on which so much has been built, is not a word. It is, I fear, a gnat. Under my lamp, everyone will see its legs.”',
    note: 'It must have died some time in the tenth century, with no idea of the trouble that it would cause.' },
  { id: 'stocking', name: 'Woollen stocking', where: 'The Garden Wall', at: [1664, 752], hint: 'something on the spikes of the wall', focus: 2.4,
    text: 'One grey stocking, still faintly warm, is flying from the spikes on the garden wall. The college gate closes to students at nine, and a [curfew] is a [curfew]. The wall, on the other hand, is open all night to anybody with a bicycle to stand on.',
    note: 'The other stocking cannot be far away, and will have a foot in it.' },
  { id: 'odds', name: 'Betting slip', where: 'The Porter’s Lodge', at: [346, 712], hint: 'something pinned behind the keys', focus: 2.4,
    text: '“SPRING STAKES. Behind the chapel, nine sharp. Boadicea, two to one. Aristotle, evens. Gladstone, asleep. All bets to P. M. at the Lodge.” At the foot is a result, in the same hand: “Boadicea, by a neck, 9.17.” The course appears to be eleven feet long.',
    note: 'The tortoises have been awake only since Tuesday.' },
];
export const CLUE = Object.fromEntries(CLUES.map(c => [c.id, c]));

export const FACTS = {
  seen: { t: 0, time: '8.45', text: 'After dinner the guests walk through the Library, and the Riddle is safe in its case. Then the President takes them off for coffee.', by: 'Sir Lionel Fenn' },
  enters: { t: 11, time: '8.56', text: 'Dr. Ashby signs the readers’ register, out of pure habit. Later the page is torn out.', by: 'Broken testimony' },
  claim: { t: 15, time: '9.00', text: 'Dr. Ashby says that she was in her rooms with the wireless, and that the chapel clock struck nine “at the very same moment” as the pips.', by: 'Vivian Ashby (claimed)' },
  light: { t: 18, time: '9.03', text: 'A small light is moving in the Library. The chapel clock has not yet struck.', by: 'Dilys Pryce' },
  race: { t: 20, time: '9.05', text: 'The Library ought to be locked, but the Head Porter is behind the chapel until nearly twenty past, holding a stopwatch and a lettuce.', by: 'Broken testimony' },
  clock: { t: 900, time: 'Note', text: 'The chapel clock keeps old Oxford time, five minutes behind the rest of England. It strikes nine at five past, and always has done.', by: 'Prudence Mott' },
  pips: { t: 901, time: 'Note', text: 'The pips on the wireless come from Greenwich, and mark nine o’clock exactly. Sir Lionel set his watch by them tonight.', by: 'Sir Lionel Fenn' },
  wall: { t: 902, time: 'Note', text: 'Dilys Pryce came home over the garden wall, and was running across the grass when the clock struck.', by: 'Broken testimony' },
  gnat: { t: 903, time: 'Note', text: 'The famous word in line nine is a squashed gnat. Sir Lionel’s lamp would have shown it to everybody tonight.', by: 'Broken testimony' },
  stake: { t: 904, time: 'Note', text: 'Dr. Ashby’s book, and her new post, rest entirely upon that one word.', by: 'Broken testimony' },
  minutes: { t: 905, time: 'Note', text: 'The pips and the chapel clock can never sound together. Dr. Ashby has described a moment that did not happen.', by: 'Broken testimony' },
};

export const REG = { def: { name: 'Deferential', tint: '#D6E5FF' }, prob: { name: 'Probing', tint: '#FFE066' }, blunt: { name: 'Blunt', tint: '#F8A387' } };

export const SUSPECTS = [
  { id: 'prudence', name: 'Prudence Mott', role: 'The Head Porter', where: 'The Porter’s Lodge', at: [212, 800], tint: '#D6E5FF',
    intro: 'Miss Mott has guarded the gate of St Hild’s for twenty-six years, and is nearly as [venerable] as the hat. There is a piece of lettuce on her sleeve.',
    topics: [
      { id: 'keys', label: 'The Library door',
        def: { q: 'I imagine that the whole college depends on you, Miss Mott. Is there a set hour for locking up?', a: 'Library at nine, gate at nine, side door at ten, and the kitchen cat whenever she pleases. All by the chapel clock.' },
        prob: { q: 'Who could have entered the Library before you came to lock it?', a: 'Anybody with a gown and a pencil. It’s a library, not a bank. *She looks at the clock, and then at her boots.* They sign the register. They’re very good about it. It’s bred into them.' },
        blunt: { q: 'You had the only key, and the door was open.', a: 'I’ve had it since 1911, and I’ve never yet lost a *book*. Umbrellas, yes.' },
        note: '“I imagine that…” presents a compliment as a guess. The other person may modestly correct it, and will usually explain a good deal while doing so.' },
      { id: 'clock', label: 'The chapel clock',
        def: { q: 'What a splendid old clock. It must take some looking after.', a: 'It’s [antiquated], and so am I, and we both go. I wind it on Sundays.' },
        prob: { q: 'Your slate says “not by the railway”. In what way does the clock differ from other clocks?', a: 'It’s five minutes slow, on purpose. It keeps *Oxford* time. The sun gets here five minutes after it gets to Greenwich, and we saw no reason to pretend. So it strikes nine at five past nine, by your watch. It’s our little [idiosyncrasy]. I tell all the new ones about it, on their first Friday. *It is Thursday.*', fact: 'clock' },
        blunt: { q: 'Your clock is wrong.', a: 'There have been two people who said that, and *they* went to Cambridge.' },
        note: '“In what way does it differ…?” invites an expert to be proud of an oddity. “Is it wrong?” invites the same expert to throw you out.' },
      { id: 'odds', label: 'The Spring Stakes', need: 'odds',
        def: { q: 'I wonder whether Boadicea is a student here?', a: 'In a manner of speaking. She’s been here since 1880. *She brushes the lettuce from her sleeve.*' },
        prob: { q: 'At what time does one bet on a tortoise, and who holds the money?', a: 'I couldn’t say, I’m sure. I dare say that some [unscrupulous] person might do it. In a tin. Under the counter.' },
        blunt: { q: 'You are running a gambling den.', a: 'It’s *natural history*.' },
        note: '“I wonder whether…” is a question dressed as a daydream. It does not demand an answer, and this makes a refusal look rather rude.' },
    ],
    testimony: [
      'I have kept the gate of St Hild’s for twenty-six years.',
      'I locked the Library on the stroke of nine, as I do every night.',
      'Nobody has gone out by the gate since dinner.',
      'The new Fellows are told all about the college on their first Friday.',
    ],
    breaks: [{ s: 1, clues: ['odds'], id: 'prudence', facts: ['race'], react: 'Oh, dear. *She takes off the hat, which seems to hurt her.* It’s the first race of spring. I meant to lock up and then go. But Aristotle was in the lead, and then he saw a daisy, and then… it was nearly twenty past. In twenty-six years I’ve never been late with that door. And tonight the whole kitchen saw me cheering.', after: 'The [remorse] is quite genuine. So, you gather, is the four shillings that she won.' }],
    miss: 'Miss Mott looks at the exhibit, writes it down as lost property, and gives you a ticket for it.' },

  { id: 'dilys', name: 'Dilys Pryce', role: 'A second-year student', where: 'The Garden Wall', at: [1566, 808], tint: '#FFF0AE',
    intro: 'Dilys Pryce has a bicycle, a striped scarf and an essay that was due on Monday. She is cheerful, breathless and wearing one stocking.',
    topics: [
      { id: 'essay', label: 'The essay',
        def: { q: 'I hope that I am not keeping you from your work, Miss Pryce?', a: 'Please do! I was only going to [procrastinate]. I’m awfully good at it. I could do it for England.' },
        prob: { q: 'What is the essay about, and how much of it exists?', a: 'It’s about the [anachronism] in *Julius Caesar*. You know: a clock strikes, and they hadn’t got any. I have written “A clock strikes”. *She considers.* I may cut it.' },
        blunt: { q: 'You have not written a word.', a: 'I’ve written three. It’s the *other* three thousand.' },
        note: '“I hope that I am not keeping you from…” is an apology that expects to be contradicted. The speaker has no intention whatever of leaving.' },
      { id: 'garden', label: 'The garden',
        def: { q: 'It is a beautiful evening. Did you happen to look out at all?', a: 'Oh, now and then. There’s a moon. And a tortoise, I think, going *terribly* fast.' },
        prob: { q: 'Just before the clock struck nine, what could be seen from the garden?', a: 'A light, in the Library! Only a little one, like a pocket torch, and it was *moving*. I noticed it because I was listening for the clock, you see; if you’re in before it strikes, you aren’t late. It hadn’t struck yet. It was two minutes later, perhaps. *She stops.* That is, one could have seen it. If one had been there.', fact: 'light' },
        blunt: { q: 'What were you doing in the garden in the dark?', a: 'Who said that I was in the garden? The garden was simply… *near*.' },
        note: '“What could be seen?” is a passive, and a kind one. It asks about the view and leaves out the viewer, who may have reasons for not being there.' },
      { id: 'stocking', label: 'The stocking', need: 'stocking',
        def: { q: 'I think that this may have blown off a washing line.', a: 'Yes! The wind! *There is no wind.* How very observant of it.' },
        prob: { q: 'How does one get over a wall of that height, purely as a matter of physics?', a: 'You’d stand on the saddle, I expect, and then on the postbox, and then you’d… regret it. I read geography, not physics.' },
        blunt: { q: 'You climbed in.', a: 'That is a very *upward* sort of accusation.' },
        note: '“Purely as a matter of physics” takes the person out of the question and leaves the problem behind. Clever people find it hard to resist a problem.' },
    ],
    testimony: [
      'I heard the chapel clock strike nine, as one always does.',
      'I have never touched the Riddle; I cannot even read it.',
      'I was in my room all evening with my essay, from dinner onwards.',
      'I like Dr. Ashby’s lectures, though they are all about the same word.',
    ],
    breaks: [{ s: 2, clues: ['stocking'], id: 'dilys', facts: ['wall'], react: 'Bother. That’s my *good* one. *She holds out her foot, for comparison.* I went to the pictures. It was the one with the penguins. I came over the wall, and I was halfway across the grass when the clock struck, so I’m either just in time or just late, and it’s [perennial], that argument. But I saw the light *before* it struck. I’d swear to it, on both stockings.', after: 'She would rather lose a term than a friend. You decide that you have not noticed any penguins.' }],
    miss: 'Dilys inspects the exhibit from every side. “Is it *for* something?” she asks. “Could I put it in the essay?”' },

  { id: 'lionel', name: 'Sir Lionel Fenn', role: 'The expert from London', where: 'The Guest Room', at: [1236, 572], tint: '#D7F0C2',
    intro: 'Sir Lionel is an authority on inks. It is an [esoteric] subject, and he carries a small bottle of it in case anybody should ask.',
    topics: [
      { id: 'evening', label: 'The evening',
        def: { q: 'I do hope that they gave you a good dinner, Sir Lionel?', a: 'There was a fish. One has met it before. Then we all walked through the Library to pay our respects; that was at a quarter to nine, and the Riddle was there. I bowed to it. After that we had coffee with the President.', fact: 'seen' },
        prob: { q: 'When did you last see the Riddle with your own eyes?', a: 'At a quarter to nine precisely, on the way to coffee. It lay in its case, as brown as a kipper and twice as beautiful. I bowed. *He seems to feel that this needs no explanation.*', fact: 'seen' },
        blunt: { q: 'You wanted to have it for yourself.', a: 'My dear sir or madam, I want to have *all* of them. I have never yet acted upon it.' },
        note: '“With your own eyes” is not decoration. It politely separates what a witness saw from what he has since been told, or would like to have seen.' },
      { id: 'watch', label: 'His watch',
        def: { q: 'What a handsome watch. You must be a very [punctual] man.', a: 'I am never late, and seldom thanked for it.' },
        prob: { q: 'You gave me the time to the minute. What do you set that watch by?', a: 'By the pips, of course. The President turned on her wireless tonight, and I set it at the sixth. They come from Greenwich by electric wire. The sixth pip is nine o’clock, not a second before or after, in every drawing-room in England. One simply [synchronises|synchronise]. It is the only thing on the wireless with which I have never disagreed.', fact: 'pips' },
        blunt: { q: 'Your watch could be wrong.', a: 'So could the *sun*. I should look into that first.' },
        note: 'The question quotes the witness’s own precision back to him, as praise. A [pedantic] man will always tell you how he knows, if you ask him how he knows.' },
      { id: 'letter', label: 'The letter', need: 'letter',
        def: { q: 'You seem to have been having trouble with a letter.', a: 'An invitation. To a… to an aunt. *He turns the paper over. The other side has also been begun.*' },
        prob: { q: 'What would the lamp have shown us tonight that a photograph could not?', a: 'Depth. Ink sinks into the skin, you know, and other things merely sit upon it. *He looks extremely unhappy.* Things with… edges.' },
        blunt: { q: 'You knew that the famous word was nonsense.', a: 'I knew that it was *small*. Let us leave it there.' },
        note: '“You seem to have been having trouble with…” offers sympathy before it has been requested. It is quite difficult to say, “No, I have not,” and stop.' },
    ],
    testimony: [
      'The Riddle was in its case at a quarter to nine.',
      'I was with the President from coffee until the alarm was raised.',
      'My lamp was to be lit at half past nine, before the whole college.',
      'I have no idea what the lamp would have shown; my mind is entirely open.',
    ],
    breaks: [{ s: 3, clues: ['letter'], id: 'lionel', facts: ['gnat'], react: 'Oh, very well. It is a gnat. *He sits down.* It flew into the ink, or was hit, in about the year 960. I found a leg in the photograph. I have known for a month, and I have written to nobody, because I could not think how to tell a young scholar that her life’s work is an insect. I thought that the lamp would do it for me. That was cowardly. I have been wretched ever since the fish.', after: 'He had come to [discredit] a [fallacy], and not a person. He has only now noticed that they might be hard to separate.' }],
    miss: 'Sir Lionel holds the exhibit up to the light and sniffs it. “Modern,” he says sadly, and returns it.' },

  { id: 'vivian', name: 'Dr. Vivian Ashby', role: 'The new Fellow in Medieval Literature', where: 'Dr. Ashby’s Rooms', at: [980, 572], tint: '#E6D8FF',
    intro: 'Dr. Ashby came from Cambridge on Monday, with nine boxes of books. Eight of them turn out to be the same book.',
    topics: [
      { id: 'evening', label: 'Her evening',
        def: { q: 'What a cruel welcome to Oxford, Dr. Ashby. Were you able to rest at all after dinner?', a: 'I came straight up here. I had a headache, and my notes to go over. One doesn’t expect to be *burgled* in one’s first week.' },
        prob: { q: 'Where were you at nine o’clock, and how do you know that it was nine?', a: 'Here, in that chair, beside the wireless. And I can tell you exactly, because the pips went for nine, and at the very same moment the dear old chapel clock began to strike. I remember thinking how perfectly they agreed. It was rather moving.', fact: 'claim' },
        blunt: { q: 'Can anybody confirm that?', a: 'Only the BBC. *She smiles.* I believe that they are thought reliable.' },
        note: '“How do you know that it was nine?” asks for a reason and not for a fact. An honest reason is usually dull. An invented one tends to be beautiful.' },
      { id: 'riddle', label: 'The Riddle',
        def: { q: 'It would be [presumptuous] of me to have an opinion. What does the Riddle mean?', a: '*She becomes, for a moment, quite a different person.* The answer is “a king”. For nine centuries nobody could see it. Then I [deciphered|decipher] one word in the last line, and there he was. I was twenty-four. I cried, and then I bought a hat.' },
        prob: { q: 'Has anybody ever questioned your reading of the last line?', a: 'There was a man in Leipzig. He wrote that the word was “[illegible]”. *Her voice cools by several degrees.* He writes on *turnips* now.' },
        blunt: { q: 'What if you are wrong?', a: 'I have a chapter on why I am not.' },
        note: '“It would be presumptuous of me to…” lowers the speaker by a step, so that the expert may enjoy the view. Few experts can resist it.' },
      { id: 'book', label: 'Her book', need: 'book',
        def: { q: 'I see that the Library has a copy of your book. You must be very proud.', a: 'I gave it to them myself on Monday. I put it on the shelf with my own hands. *Something crosses her face, and is put away.* I don’t suppose that anybody has opened it.' },
        prob: { q: 'You have [annotated|annotate] your own copy heavily. What has changed since you wrote it?', a: 'Commas. *She closes the copy on her desk.* Nothing that matters has changed. Nothing that matters *could*.' },
        blunt: { q: 'Four hundred pages, about one word?', a: 'It’s a very *good* word.' },
        note: '“You must be very proud” appears to need no answer. When somebody answers it with a fact about a shelf, the fact is worth keeping.' },
    ],
    testimony: [
      'I have not set foot in the Library since Monday.',
      'I longed to see the Riddle under the lamp; my book has nothing to fear from it.',
      'At nine I was here with the wireless, and as the pips went, the chapel clock struck the hour.',
      'I came from Cambridge on Monday, and everybody has been most kind.',
    ],
    breaks: [
      { s: 0, clues: ['register'], id: 'vivian-register', facts: ['enters'], react: 'That could be anyb— *She looks at the pencil marks, and sees what you have seen: the neat Greek “e”, and the time, in the margin.* I… looked in. For a reference. One always signs. One *always* signs. I didn’t even know that I had done it, until I was halfway up the stairs.', after: 'So she tore out the page. It was not the act of a practised criminal. A practised criminal would have had no pencil.' },
      { s: 1, clues: ['book', 'letter'], id: 'vivian-book', facts: ['stake'], react: 'Nothing to fear? *She laughs, not very well.* They gave me this room because of that word. They gave me the *chair* because of that word. If it goes, there is nothing in the book but a very long introduction. Sir Lionel asked me at dinner whether I was fond of insects. He went quite pink. I am not a fool, you know.', after: 'You had taken her for merely [conceited], even a little [smug]. She was frightened, and had put it in a good jacket.' },
      { s: 2, clues: ['slate', 'programme'], id: 'vivian-master', master: true, needs: ['clock', 'pips'], facts: ['minutes'],
        hint: '“A clock struck, and the wireless pipped,” says Dr. Ashby, with a [disdainful] glance at your exhibit. “What could be more ordinary?” What, indeed? Go and probe Prudence Mott about the chapel clock, and Sir Lionel Fenn about his watch.',
        react: 'But they did! I heard them both, at exactly nine, they… *Nobody says anything. Far above, the clock clears its throat, five minutes late, as it has been every hour since before there were railways. The pips are nine o’clock at Greenwich. The chapel strikes nine at five past. Nobody at St Hild’s has ever heard them together. They have never been together.* …Five minutes? On *purpose*?', after: '“I made it up on the stairs,” she says. “It seemed such a good detail.” She turns to the window. “In Cambridge the clocks are simply *right*.”' },
    ],
    miss: 'Dr. Ashby glances at the exhibit, and gives it a beta minus.' },
];
export const SUSPECT = Object.fromEntries(SUSPECTS.map(s => [s.id, s]));

export const ACCUSE = [
  { id: 'who', head: 'Who', q: 'Who took the Hild Riddle?', a: 'vivian', opts: SUSPECTS.map(s => [s.id, s.name]) },
  { id: 'how', head: 'How', q: 'What gave the thief away?', a: 'five', opts: [
    ['light', 'They knew about the light in the Library before anybody had mentioned it.'],
    ['five', 'They claimed to have heard two sounds together that are always five minutes apart.'],
    ['race', 'They knew the result of a race that they said they had not seen.'],
    ['watch', 'Their watch had been put back by five minutes.'],
  ] },
  { id: 'why', head: 'Why', q: 'And what was it for?', a: 'word', opts: [
    ['sell', 'To sell it to a collector of inks.'],
    ['debt', 'To pay a debt on a tortoise.'],
    ['word', 'To stop the lamp from showing that a famous word was not a word at all.'],
    ['essay', 'To delay the examination until an essay was finished.'],
  ] },
];
export const WRONG = [
  'The President refills your glass, out of pity. None of the three parts of your account would pass.',
  'There is a scholarly cough. One part of your account stands; two require a footnote, and possibly an apology.',
  'It is very nearly a first. Two parts hold, and the third should be seen by a tutor.',
];

export const EPILOGUE = [
  'Dr. Ashby puts down her sherry. She does not argue. She has spent ten years learning to recognise the moment when an argument is over.',
  '“I haven’t hurt it,” she says. “I couldn’t. I only wanted there to be no *tonight*.” Where is it, then? She goes rather red. “It’s in the Library. I put it in the one place in Oxford where I could be certain that nobody would ever look.” And so the whole college goes up the stairs, and the President takes down from its shelf a fat lilac copy of *One Small Word*. The Riddle is at page two hundred and six. It has not been disturbed.',
  'Sir Lionel lights his lamp. There is a silence, and then a small sigh, as eighty people bend over a thousand-year-old gnat. It has all six legs. Without it, line nine has a gap in the middle; and it is Dilys Pryce, at the back, with one bare foot, who begins to giggle. “I stand up in bed. I’m white, and I bite people, and I make girls cry,” she reads. “It isn’t a king. It’s an *onion*.”',
  'It is an onion. Everybody can see at once that it always has been. The [spurious] king is gone, and nobody misses him less than Dr. Ashby, who is staring at the page as if somebody had opened a window. “Of *course* it is,” she says. “But then, who was the gnat? How did it get there? Were they writing in summer? By the *river*?” She is already feeling for a pencil.',
  'The President of St Hild’s is a merciful woman, with a shortage of medievalists. Dr. Ashby must apologise to the college, and to the porter; she must buy back eight boxes of books; and she must give twelve lectures, to anybody who asks, on how to be wrong. They are the best that Oxford has heard in years. Sir Lionel comes down from London for every one of them, and is very nearly late for the last.',
  'Dilys finishes her essay. It gets an alpha, for the sentence about the clock. Boadicea retires undefeated. And on Friday morning, at eleven, or at five past, depending on whom you ask, Miss Mott takes the new Fellow up the tower, and explains to her about the time.',
];
export const RANKS = [
  [90, 'Regius Professor of Suspicion', 'A congratulatory first. The examiners stood up.'],
  [72, 'Fellow of the College', 'Sound, original, and only slightly late.'],
  [50, 'Promising Undergraduate', 'You got there in the end, over the wall.'],
  [0, 'Honorary Tortoise', 'You were not quick, but you were seen to be moving.'],
];

export const QUIZ = [
  { a: 'spurious', o: ['venerable', 'spurious', 'punctual', 'meticulous'], s: 'For ten years a ___ king had stood in the place of an honest onion.', why: 'Seeming genuine, but false. It suits claims, arguments and titles.' },
  { a: 'procrastinate', o: ['decipher', 'annotate', 'procrastinate', 'discredit'], s: 'Dilys did not refuse to write the essay; she preferred to ___.', why: 'To keep putting off what one ought to do.' },
  { a: 'idiosyncrasy', o: ['idiosyncrasy', 'fallacy', 'treatise', 'remorse'], s: 'A clock that is five minutes slow on purpose is not a fault but an ___.', why: 'An odd habit or feature, peculiar to one person or place.' },
  { a: 'venerable', o: ['smug', 'brazen', 'illegible', 'venerable'], s: 'Miss Mott’s bowler hat was too ___ to be laughed at, and too old to be cleaned.', why: 'Respected on account of age. “Antiquated” is old without the respect.' },
  { a: 'pedantic', o: ['pedantic', 'brazen', 'antiquated', 'perennial'], s: 'It may be ___ to point out that a tortoise does not gallop, but somebody at St Hild’s will.', why: 'Too concerned with small rules and details.' },
  { a: 'decipher', o: ['synchronise', 'decipher', 'procrastinate', 'discredit'], s: 'She could ___ a page of the tenth century, but not a face across a dinner table.', why: 'To succeed in reading what is damaged, coded or badly written.' },
  { a: 'treatise', o: ['curfew', 'remorse', 'treatise', 'anachronism'], s: 'It is a brave author who writes a ___ on a word without checking it for legs.', why: 'A long, formal work on one subject: “a treatise on”.' },
  { a: 'anachronism', o: ['anachronism', 'curfew', 'treatise', 'remorse'], s: 'A wireless set in a play about Julius Caesar would be an ___.', why: 'Something that belongs to another period. Note “an”: the others here take “a”, or no article.' },
  { a: 'remorse', o: ['fallacy', 'curfew', 'treatise', 'remorse'], s: 'She felt real ___, and wrote to the porter before she wrote to the President.', why: 'Deep regret for doing wrong. It is uncountable, so it has no “a”.' },
  { a: 'fallacy', o: ['fallacy', 'remorse', 'curfew', 'treatise'], s: 'It is a ___ that scholars never make mistakes; they simply add footnotes to them.', why: 'A false idea that many people hold: “it is a fallacy that…”.' },
  { a: 'synchronise', o: ['annotate', 'synchronise', 'decipher', 'procrastinate'], s: 'One may ___ every watch in Oxford, and the chapel will still disagree.', why: 'To make things show the time, or happen, together.' },
  { a: 'presumptuous', o: ['illegible', 'perennial', 'presumptuous', 'esoteric'], s: 'It was ___ of the visitor to correct the college clock without being asked.', why: 'Doing what one has no right to do. The pattern is “it is presumptuous of somebody to…”.' },
];
