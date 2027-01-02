/* The Vanishing Marrow. [word] marks a lexicon entry; [shown text|id] when the form differs; *…* is narration.
   The case turns on "to table". In Britain a motion that is tabled is put forward, to be discussed at once; in America it is put away.
   The note says only that the motion "has been tabled". Nobody may explain the word before the doctor does, and nobody else may speak to Hackett before he runs in. */
export const MASTER = 'hackett-master', CULPRIT = 'hackett', CODA = 'A word on the table';

export const UI = {
  enter: 'Walk on to the green', back: 'Return to Little Wickering', arrive: 'Ten to three', again: 'Walk round the show again', whole: 'See the whole green',
  search: 'Search the show first.', bare: 'No exhibits yet. There are four hundred on the tables, but most of them are onions.',
  early: 'The judging is not over', summons: 'The Prize-Giving', scene: 'Four people, one silver cup, and a cushion with nothing on it. State your case.', solve: 'Call them to the platform.',
  half: 'p.m.', focus: [900, 700], sky: '#FFE9B8',
};
export const NUDGES = [
  ['ohio', 'The guest judge has come a long way. Ask him, closely, about the journey and the man.'],
  ['table', 'The doctor once worked abroad. Ask her, closely, what she found difficult there.'],
];

export const INTRO = 'Little Wickering, Wiltshire, on a hot Saturday in August 1932. At half past two the great tent was opened for the Flower Show, the band began to play, and two hundred people went in to admire Goliath, the heaviest marrow in the county. They admired a cushion. Goliath weighs a hundred and eighteen pounds; he has no legs, and the tent has only one door. Nobody has left the green since. You had come for the scones. You are holding one now, and it seems that this makes you [impartial].';

export const CLUES = [
  { id: 'cushion', name: 'Empty cushion', where: 'The Great Tent', at: [470, 660], hint: 'something missing from the middle of the long table', focus: 2.2,
    text: 'A red velvet cushion, with a [colossal] dent in it. A plank from the table has been leaned against the edge, like a slide. Below it, two pairs of thin wheel marks run through the grass to the door. They are close together, and very deep.',
    note: 'Too narrow for a cart, and too deep for a bicycle. Whatever it was, it squeaked: there is a spot of oil.' },
  { id: 'tape', name: 'Tape measure', where: 'The Great Tent', at: [596, 752], hint: 'something yellow curled up under the tablecloth', focus: 2.4,
    text: 'A tailor’s tape, marked in ink at sixty-one inches. Beside the mark somebody has written: “Sixty-one!! The brute.” The case is stamped with the badge of a regiment, a lion sitting down. It smells of cigars.',
    note: 'Only one person in the village smokes cigars, and he also salutes.' },
  { id: 'stout', name: 'Empty bottles', where: 'The Great Tent', at: [176, 768], hint: 'a glint of brown glass behind the flowerpots', focus: 2.4,
    text: 'Six empty bottles of stout, hidden behind the flowerpots, and a small jug with a length of wool hanging out of it. The wool is still damp. It is how one gives a drink to something that has no mouth.',
    note: 'Rule 9 of the show says: “Nothing but water.” It is underlined.' },
  { id: 'note', name: 'Secretary’s note', where: 'The Path', at: [1149, 590], hint: 'a piece of paper dropped on the path', focus: 2.4,
    text: '“1.30. Dear Mr. Hackett, The Colonel’s motion to send you home has just been tabled. I thought that you would wish to know at once. Yours sincerely, H. Pym, Hon. Secretary.” There is a footprint on it. Whoever dropped it was running.',
    note: 'A polite note, and a short one. It explains nothing, because it did not seem to need to.' },
  { id: 'minutes', name: 'Minute book', where: 'The Village Hall', at: [1290, 506], hint: 'an open book on the committee’s table', focus: 2.4,
    text: '“1.30. The Colonel tabled a motion that no stranger is [eligible] to judge. The Secretary sent a note to Mr. Hackett. 1.34. Mr. Hackett ran in, without his hat, and demanded to be heard. Nobody had yet said a word to him. Debate until 2.25. Motion lost by one vote, and a cup.”',
    note: 'Four minutes. It is two hundred yards from the tea tent, and uphill.' },
  { id: 'ticket', name: 'Railway ticket', where: 'The Tea Tent', at: [1094, 816], hint: 'something small and green under a saucer', focus: 2.4,
    text: 'The return half of a third-class ticket, from Much Wickering to Little Wickering. It is dated today. Much Wickering is the next station, and takes six minutes. The ticket has been folded very small, by somebody who did not want a souvenir.',
    note: 'Under the saucer there is also half a bun, with the currants picked out.' },
  { id: 'gum', name: 'Chewing gum', where: 'The Baby Tent', at: [1292, 826], hint: 'a pink blob on a tent pole', focus: 2.4,
    text: 'It is pink, it is fresh, and it has been stuck to the pole at the height of a tall man’s hand. The village shop does not sell chewing gum. Miss Pym once had it discussed in church.',
    note: 'Only one person on this green has been seen to chew between meals, apart from the goat.' },
  { id: 'score', name: 'Bonny Baby scorecard', where: 'The Baby Tent', at: [1494, 812], hint: 'a card on the doctor’s little table', focus: 2.4,
    text: '“Baby 12. Large for its age. Skin cool and very smooth. Does not cry. Does not blink. Slightly green; recommend fresh air. So [placid] a child is a joy to all. FIRST PRIZE.” The handwriting slides gently down the card, and off the edge.',
    note: 'The remarks on babies 1 to 3 are long and careful. After that they seem to have been written by somebody lying down.' },
];
export const CLUE = Object.fromEntries(CLUES.map(c => [c.id, c]));

export const FACTS = {
  tied: { t: 60, time: '1.00', text: 'Miss Pym ties up the great tent for the lunch hour. Goliath is on his cushion. Everybody goes off to eat, and after that to the village hall.', by: 'Hyacinth Pym' },
  there: { t: 75, time: '1.15', text: 'Colonel Thrale creeps in and measures Goliath: sixty-one inches round. The marrow is still there. As he leaves he hears a squeaking wheel.', by: 'Broken testimony' },
  pole: { t: 85, time: '1.25', text: 'Chester Hackett is at the baby tent, where he takes out his chewing gum and sticks it to the pole.', by: 'Broken testimony' },
  ran: { t: 94, time: '1.34', text: 'Four minutes after the note was sent, Chester Hackett runs into the village hall to defend himself. Nobody has explained anything to him.', by: 'Hyacinth Pym' },
  twelve: { t: 100, time: '1.40', text: 'Dr. Rao falls asleep in the baby tent. There are twelve prams in it. There were only eleven mothers.', by: 'Broken testimony' },
  ohio: { t: 900, time: 'Note', text: 'Chester Hackett says that he was born and raised in Ohio, had never seen England before Tuesday, and speaks nothing but plain American.', by: 'Chester Hackett' },
  table: { t: 901, time: 'Note', text: 'In England, to “table” a motion is to put it forward for discussion at once. In America it means the opposite: to put it aside, and very likely forget it.', by: 'Dr. Leela Rao' },
  stout: { t: 902, time: 'Note', text: 'Hyacinth Pym has been feeding Goliath on stout, against Rule 9.', by: 'Broken testimony' },
  train: { t: 903, time: 'Note', text: 'Chester Hackett came this morning by train, from six minutes away.', by: 'Broken testimony' },
  english: { t: 904, time: 'Note', text: 'A real American would have read that note, smiled, and finished his bun. Chester Hackett read it as an Englishman does, and ran.', by: 'Broken testimony' },
};

export const REG = { def: { name: 'Deferential', tint: '#D6E5FF' }, prob: { name: 'Probing', tint: '#FFE066' }, blunt: { name: 'Blunt', tint: '#F8A387' } };

export const SUSPECTS = [
  { id: 'hyacinth', name: 'Hyacinth Pym', role: 'The grower of Goliath', where: 'The Great Tent', at: [290, 684], tint: '#FFDCE6',
    intro: 'Miss Pym taught the whole village to read, and has been correcting it ever since. She is also the Secretary of the show, its Treasurer, and its weather.',
    topics: [
      { id: 'tent', label: 'The tent',
        def: { q: 'You must be dreadfully upset, Miss Pym. He was a magnificent marrow.', a: 'He *is* a magnificent marrow. I will not have him in the past tense. *She blows her nose, briefly and grammatically.*' },
        prob: { q: 'When did you last see him, and who could have gone in after that?', a: 'At one o’clock. I said goodbye to him, and tied the door with a double bow. Then everybody had lunch, and at half past one the whole committee went up to the hall, and half of the village with it, to hear the row. So nobody was watching the tent at all. I did think that the bow looked different afterwards. It was a *single*.', fact: 'tied' },
        blunt: { q: 'You left a champion alone for an hour and a half.', a: 'I left him in *England*.' },
        note: '“Who could have gone in?” asks about possibility. “Who went in?” asks for a name, and people who do not know a name will often give you nothing at all.' },
      { id: 'meeting', label: 'The meeting',
        def: { q: 'I hear that the committee had a lively lunch hour.', a: 'It was most [boisterous]. Somebody threw a scone. It was not a *light* scone.' },
        prob: { q: 'You sent a note to Mr. Hackett. What happened between the note and his arrival?', a: 'Nothing whatever. The boy put it into his hand and ran straight back, as I had told him to. Four minutes later the door flew open, and there was Mr. Hackett, scarlet, with no hat, shouting that he would not be sent home. Nobody had so much as said good afternoon to him. I thought it very *quick* of him. One is always told that Americans are quick.', fact: 'ran' },
        blunt: { q: 'You wanted him to hear about it.', a: 'I wanted him to hear about it *correctly*. I am the Secretary.' },
        note: '“What happened between A and B?” is a question about a gap. Witnesses describe events; it is for you to ask about the spaces.' },
      { id: 'diet', label: 'His diet', need: 'stout',
        def: { q: 'May I ask how you help a marrow to [flourish] like that?', a: 'With *conversation*. I read to him. He is very fond of Tennyson. *She moves in front of the flowerpots.*' },
        prob: { q: 'What is the piece of wool for, in the little jug?', a: 'One makes a small hole in the stalk, and one end goes into the… into the rainwater. *She has turned the colour of a radish.* He is a [robust] vegetable, and gets thirsty at night.' },
        blunt: { q: 'You have been giving him beer.', a: 'I have *never* been so insulted by anybody whom I had not taught.' },
        note: '“May I ask how…?” is a request for permission that cannot politely be refused. You have asked already, by asking whether you may.' },
    ],
    testimony: [
      'Goliath was on his cushion when I tied up the tent at one o’clock.',
      'In the whole of his life he has had nothing but rainwater and kindness.',
      'I sent one note to Mr. Hackett, and it did not go into details.',
      'I was at the hall from half past one, and I wrote down everything.',
    ],
    breaks: [{ s: 1, clues: ['stout'], id: 'hyacinth', facts: ['stout'], react: 'One bottle on Sundays. *She sits down on an upturned flowerpot.* And then one on weekdays, because he looked so *low*. I have given lessons against drink in this village for thirty-one years. And every evening I crept down the garden with a bottle under my shawl. I could not report him missing properly, do you see? They would have asked what he *smelt* of.', after: 'This explains why a wasp has been walking round the cushion in circles. She has broken Rule 9. She has not stolen her own marrow.' }],
    miss: 'Miss Pym looks at the exhibit, and then at your grip on it. “Both hands, dear,” she says.' },

  { id: 'mortimer', name: 'Colonel Mortimer Thrale', role: 'Second prize, eleven years running', where: 'The Great Tent', at: [682, 684], tint: '#D7F0C2',
    intro: 'The Colonel has faced lions, cannon and his own sister. For eleven summers he has come second to a retired schoolmistress, and it has gone to his whiskers.',
    topics: [
      { id: 'rival', label: 'The rivalry',
        def: { q: 'Your own marrow is very handsome, Colonel. One would be proud of it anywhere.', a: 'Ninety-four pounds. Splendid fellow. Anywhere else in England he’d have a *cup*. Here he’s got a doily.' },
        prob: { q: 'If Goliath is not found, who will win?', a: 'I shall. *He does not look happy about it.* And everybody will say that I pinched him, and I’ll be the [scapegoat] until I die. Eleven years I’ve dreamed of beating that woman, and I find that I don’t want to win because the other fellow didn’t turn up.' },
        blunt: { q: 'You have always been [envious] of Miss Pym.', a: 'Envious? Of *that* marrow? *He breathes through his nose.* Sixty-one— Certainly not.' },
        note: '“If X, who will…?” asks the suspect to work out the motive himself. He will see where it leads a moment too late, and an honest one will say so.' },
      { id: 'judge', label: 'The guest judge',
        def: { q: 'I gather that you had some doubts about Mr. Hackett.', a: 'Nothing against the chap. But he shook hands with my marrow. One doesn’t *do* that.' },
        prob: { q: 'What exactly made you [sceptical] about him?', a: 'Writes to us in June, out of the blue. Says he’s the biggest seed man in Ohio. Well, I asked him what he thought of the soil here, and he bent down, rubbed it, and said, “A bit sour, like by the railway.” Now, how does a fellow from Ohio know what it’s like by the railway? I [grumbled|grumble] to Miss Pym. She told me not to be foreign about foreigners.' },
        blunt: { q: 'You tried to have him sent home.', a: 'Openly! In front of everybody! With a *seconder*!' },
        note: '“What exactly made you…?” takes a feeling for granted and asks for the reason behind it. A prejudice will have none. A suspicion usually has one.' },
      { id: 'tape', label: 'The tape measure', need: 'tape',
        def: { q: 'I believe that this may have fallen out of somebody’s pocket.', a: 'Never seen it. Thousands like it. Every man has one, for… curtains. *He holds out his hand for it, and then puts the hand away again.*' },
        prob: { q: 'What would a tape tell you that the scales would not?', a: 'Whether he was *hollow*. *His whiskers sink.* I mean to say. Hypothetically. If a chap were to lie awake.' },
        blunt: { q: 'You have been measuring somebody else’s marrow.', a: 'Sir, or madam, there are *limits*.' },
        note: '“What would it tell you?” invites the expert to explain. Experts who explain too well have usually tried it.' },
    ],
    testimony: [
      'I proposed that motion in front of everybody, and I’d do it again.',
      'I didn’t set foot in the great tent between noon and half past two.',
      'I was in the village hall from half past one until the vote.',
      'My own marrow weighs ninety-four pounds, and came by it honestly.',
    ],
    breaks: [{ s: 1, clues: ['tape'], id: 'mortimer', facts: ['there'], react: 'Oh, *confound* it. A quarter past one. I undid her bow. I only wanted to know how she’d done it. I put the tape round him and it went on, and on… Sixty-one inches. I may have saluted. Then I heard a squeak outside, like a wheel that wants oil, so I got out under the canvas at the back, and lost my tape and a good deal of my dignity. I can’t tie a double bow. Never could.', after: 'So Goliath was still there at a quarter past one, and something on wheels was coming for him.' }],
    miss: 'The Colonel inspects the exhibit at attention. “Carry on,” he tells it.' },

  { id: 'leela', name: 'Dr. Leela Rao', role: 'The village doctor', where: 'The Baby Tent', at: [1560, 832], tint: '#CDEBFF',
    intro: 'Dr. Rao is the cleverest person for eleven miles, and the only one who has been awake since Thursday. She is judging the Bonny Babies, and is leaning on one of the poles.',
    topics: [
      { id: 'babies', label: 'The babies',
        def: { q: 'It must be a pleasure to judge so many beautiful babies.', a: 'It is a delight. They are all *exactly* the same. Please do not tell the mothers.' },
        prob: { q: 'How did the prams come in, and who brought them?', a: 'From one o’clock onwards, all in a rush. The mothers push them in and go off to lunch, and I am left with a room full of hats. I had my back to them most of the time, washing my hands. One of them did *squeak* abominably. I remember thinking that somebody had a [cumbersome] child.' },
        blunt: { q: 'You were not paying attention.', a: 'I was paying what I had *left*.' },
        note: '“How did they come in?” asks for a process. It is more useful than “Did you see anything odd?”, to which tired people always answer “no”.' },
      { id: 'boston', label: 'Her time abroad',
        def: { q: 'I understand that you worked in Boston before you came here, Doctor.', a: 'For two years. They were so [hospitable] that I gained a stone. I can still make a clam chowder, but I am not asked to.' },
        prob: { q: 'You both speak English. Was anything over there difficult to understand?', a: '*For the first time she looks almost awake.* The small words! In my first week I asked for two more nurses, and the chairman said that my request had been *tabled*. Well, here that means that it has been put on the table, and we shall discuss it this minute. So I stood up and began my speech. Everybody stared. Over there it means that it has been taken *off* the table, and put in a drawer, and you may go to lunch. I waited a year for those nurses. It is exactly the same word, and exactly the opposite.', fact: 'table' },
        blunt: { q: 'Why would anybody leave Boston for Little Wickering?', a: 'There was a *vacancy*. And a pear tree.' },
        note: '“You both speak English” gives her something to disagree with. A mild overstatement is often the quickest way to an exact answer.' },
      { id: 'twelve', label: 'Baby number twelve', need: 'score',
        def: { q: 'Number twelve seems to have been an outstanding child.', a: 'Remarkable. So peaceful. Such a *firm* handshake. *She frowns, as though something had just gone past at the back of her mind.*' },
        prob: { q: 'Could you describe the baby to me?', a: 'Certainly. It had a bonnet. It had… a great deal of bonnet. *There is a pause.* I am almost certain that there was a face.' },
        blunt: { q: 'You gave first prize to a baby that you cannot remember.', a: 'I remember it *warmly*.' },
        note: '“Could you describe…?” is the simplest test of whether somebody has really looked. Nobody can describe what they only meant to see.' },
    ],
    testimony: [
      'I was in the baby tent from one o’clock, and I never left it.',
      'The mothers were not allowed to stay, as they try to [meddle].',
      'I examined all twelve of the babies with the greatest care.',
      'I have been the doctor here for nine years, and have not lost a patient yet.',
    ],
    breaks: [{ s: 2, clues: ['score'], id: 'leela', facts: ['twelve'], react: 'I examined *three*. *She slides a little way down the pole.* There were twins at Nether Wickering on Thursday night, and a tractor on Friday. I sat down beside baby four, and it was so warm, and everybody was breathing so nicely. I woke up at two with my cheek on a pram, and I wrote down whatever I could remember of it. It was very cool and comfortable. Doctor or not, one should not give a prize to a *pillow*. And I have only now thought of something. I had eleven mothers on my list.', after: 'Twelve prams, and eleven mothers. You find that you do not want to look into the twelfth just yet, and that you are smiling.' }],
    miss: 'Dr. Rao takes the pulse of the exhibit, finds none, and tells you gently that nothing could have been done.' },

  { id: 'hackett', name: 'Chester P. Hackett', role: 'The guest judge, from Ohio', where: 'The Tea Tent', at: [962, 832], tint: '#FFF0AE',
    intro: 'Mr. Hackett has a striped jacket, a tie with stars on it, and more teeth than is usual in Wiltshire. He grows seeds, he says, the way that other folks grow old.',
    topics: [
      { id: 'home', label: 'The journey',
        def: { q: 'You have come a very long way to be so kind to us, Mr. Hackett.', a: 'Gee, ma’am, sir, it’s swell to be here! Your grass is so [lush]. Your roses are so [fragrant]. And your sandwiches are so *small*!' },
        prob: { q: 'Had you any connection with England before this week?', a: 'Not a thing! Born and raised in Ohio, and my daddy before me. Never set eyes on this little island till Tuesday. I guess I don’t even speak the language! It’s all “lifts” and “biscuits” with you folks. Me, I talk plain American, think plain American and dream plain American. Say, would you pass me one of those… *cookies*?', fact: 'ohio' },
        blunt: { q: 'Your accent is rather changeable.', a: 'It’s the *ocean*, friend. Shakes a fellow up.' },
        note: '“Had you any connection with…?” is a question with a wide net. A liar must deny everything at once, and will then have to remember that he did.' },
      { id: 'seeds', label: 'His business',
        def: { q: 'Your seeds must be famous, in Ohio.', a: 'Famous! Hackett’s Giants! The most [prolific] seeds in the world! Put ’em in on Monday, and stand back on Tuesday!' },
        prob: { q: 'What would the seeds of a marrow like Goliath be worth to a man in your business?', a: 'To a *seedsman*? *He stops chewing.* Four hundred seeds in a fellow that size. Put him in a catalogue, and every gardener in the country… Well, I guess you’d never have to work another— *He laughs, a little late.* But shucks, I’ve got plenty of my own.' },
        blunt: { q: 'Do any of your seeds actually come up?', a: 'They come up in the *catalogue* just beautiful.' },
        note: '“To a man in your business” asks for a professional opinion. It flatters him, and it also happens to be the whole of the motive.' },
      { id: 'note', label: 'The note', need: 'note',
        def: { q: 'I am so sorry that you were sent such an unpleasant note.', a: 'Aw, it was a real polite note. I just figured that I’d better get up that hill, and fast.' },
        prob: { q: 'What did you understand by it, when you read it?', a: 'Why, that they were fixing to throw me out! Right that minute! I said to myself, “Chester, they’re debating you *now*. Run!” I left my hat and half a bun. And say, if I hadn’t been there to speak up, they’d have sent me packing. I won by one vote.' },
        blunt: { q: 'You seem to have been very anxious to stay.', a: 'I never leave a show before the *prizes*.' },
        note: '“What did you understand by it?” is different from “What did it say?” The first asks about the reader. In this case it is the only question that matters.' },
    ],
    testimony: [
      'I landed on Tuesday and came here by motor car; I’ve never been on one of your trains.',
      'I haven’t been near the baby tent all day. Babies make me sneeze.',
      'I read the secretary’s note, and ran straight up to the hall to defend myself.',
      'I was in the tea tent with a bun when the boy gave me that note.',
    ],
    breaks: [
      { s: 0, clues: ['ticket'], id: 'hackett-ticket', facts: ['train'], react: 'That little thing? Why, I… picked it up! For my *collection*! I collect, uh, tickets. Small green ones. *He loosens the tie with the stars on it.* All right, so I took one tiny train. I got off the car to look at a cow, and the car went on.', after: 'It is a return ticket. He had meant to go back to Much Wickering, which is a long way from Ohio, and not at all far from here.' },
      { s: 1, clues: ['gum'], id: 'hackett-gum', facts: ['pole'], react: 'Gum? Could be anybody’s gum! *He discovers that he is chewing, and swallows.* OK, so maybe I walked by. At twenty-five past one or so. A fellow can walk by a tent! I took it out to be *polite*. You don’t chew in front of babies, where I come from.', after: 'He has not sneezed once. He bought that gum in order to look American, and it is the only thing about him that has stuck.' },
      { s: 2, clues: ['note', 'minutes'], id: 'hackett-master', master: true, needs: ['ohio', 'table'], facts: ['english'],
        hint: '“Sure, that’s the note,” says Mr. Hackett. “And I ran. Says so in the book. So what?” It fits together perfectly, and something about it is wrong all the same. Who exactly is supposed to have read those words, and what would they have meant to him? Probe Mr. Hackett about his journey, and Dr. Rao about her time abroad.',
        react: 'So a fellow *ran*! They’d tabled the… *He stops.* *The note says that the motion has been tabled. It says nothing else, and nobody explained it. To a man from Ohio, who talks plain American and thinks plain American, that is good news. It means that the matter has been put away in a drawer. He would have smiled, and finished his bun. Only an Englishman would have dropped it, and run.* …Oh, *crumbs*. *It is not the accent of Ohio. It is the accent of six minutes down the line.*', after: 'It was a small [blunder], and a very natural one. He had learned the jacket, the gum and the teeth. Nobody had told him that there was a word that he already knew.' },
    ],
    miss: '“Swell exhibit,” says Mr. Hackett, and shakes it by the hand.' },
];
export const SUSPECT = Object.fromEntries(SUSPECTS.map(s => [s.id, s]));

export const ACCUSE = [
  { id: 'who', head: 'Who', q: 'Who took Goliath?', a: 'hackett', opts: SUSPECTS.map(s => [s.id, s.name]) },
  { id: 'how', head: 'How', q: 'What gave the thief away?', a: 'tabled', opts: [
    ['weight', 'They knew the weight of the marrow before it had been announced.'],
    ['bow', 'They retied the door of the tent with the wrong kind of bow.'],
    ['tabled', 'They understood the word “tabled” in the wrong way for the person that they claimed to be.'],
    ['wasp', 'They were followed about all afternoon by a wasp that smelt of stout.'],
  ] },
  { id: 'why', head: 'Why', q: 'And why?', a: 'seeds', opts: [
    ['cup', 'To win the silver cup at last, after eleven years.'],
    ['seeds', 'For the seeds inside him, which would make a failing seedsman rich.'],
    ['rule', 'To hide the fact that he had been fed on stout.'],
    ['baby', 'To make sure that a favourite baby won first prize.'],
  ] },
];
export const WRONG = [
  'Miss Pym takes out a red pencil. “Nought out of three,” she says. “See me afterwards.”',
  'One part of your account deserves a ribbon. The other two have greenfly.',
  'Highly Commended. Two parts are excellent, and the third has gone soft underneath.',
];

export const EPILOGUE = [
  '“Charlie Hackett!” says Miss Pym. “Lower Third, 1908. You could not spell ‘potato’.” The guest judge looks at his shoes. He is thirty-five years old, and he has never been further west than Bristol.',
  'His father’s seed shop stands beside the railway at Much Wickering, where the soil is a bit sour. Everything that it sells [withers|wither] by June. He needed one great marrow to put in his catalogue; and as nobody was going to *give* him Goliath, he invented a rich American who would be asked to come and stand beside him. He had been [masquerading|masquerade] since ten past ten this morning. The teeth are real. Everything else was [bogus].',
  'It was a [devious] plan, and very nearly a perfect one: a plank, a pram, and a bonnet made from a tablecloth. He meant to wheel Goliath away to the station while the whole village was up at the hall. Then the note came. Had he been a real American, he would have put it in his pocket and gone home with the marrow. But he was an Englishman, and somebody was holding a meeting about him.',
  'In the baby tent, the twelfth pram stands a little apart. Dr. Rao folds back the blanket. There is a long silence. “Well,” she says at last, “I did say that it was *green*.” Goliath is wearing three yards of lace and a blue rosette. He has won First Prize in the Bonny Babies, and the committee decides, by a [unanimous] vote, that it would be unkind to take it away from him.',
  'As for the silver cup, Miss Pym stands up, in front of the whole village, and tells it about the stout. People are [flabbergasted]. Somebody cheers. She hands the cup to the Colonel, who goes as red as a beetroot, holds it for eleven seconds, one for each year, and gives it back. “Next year, madam,” he says. “On *water*.” He has not looked so happy since the lions.',
  'Charlie Hackett is sentenced to dig Miss Pym’s garden every Saturday until he learns something. He goes home that evening, on the return half of his ticket, with four seeds in an envelope and a spelling test for Monday. The [exasperated] goat has eaten the minutes. And Dr. Rao, who has become [drowsy] in the sun, is asleep in a deckchair, with her cheek on a marrow. Nobody tables a motion to wake her, in either sense.',
];
export const RANKS = [
  [90, 'Best in Show', 'A perfect specimen. Please do not let anybody measure you.'],
  [72, 'First Class', 'Firm, well shaped, and only a little bruised.'],
  [50, 'Highly Commended', 'You got there in the end, by way of the onions.'],
  [0, 'Bonny Baby', 'You were very calm throughout. Slightly green.'],
];

export const QUIZ = [
  { a: 'cumbersome', o: ['cumbersome', 'fragrant', 'placid', 'impartial'], s: 'A marrow of a hundred and eighteen pounds is a ___ thing to steal.', why: 'Large, heavy and awkward to move.' },
  { a: 'eligible', o: ['envious', 'prolific', 'eligible', 'robust'], s: 'The Colonel argued that a stranger was not ___ to judge the vegetables.', why: 'Having the right qualifications: “eligible to do” or “eligible for something”.' },
  { a: 'masquerade', o: ['wither', 'masquerade', 'grumble', 'flourish'], s: 'It takes more than a striped jacket to ___ as an American.', why: 'To pretend to be somebody else: “to masquerade as”.' },
  { a: 'unanimous', o: ['drowsy', 'lush', 'devious', 'unanimous'], s: 'The vote was ___; even the goat made no objection.', why: 'Agreed by everybody. It is “a unanimous vote”, because the word begins with a “y” sound.' },
  { a: 'wither', o: ['wither', 'flourish', 'meddle', 'masquerade'], s: 'Whatever Charlie Hackett plants in May is sure to ___ by June.', why: 'To dry up and die. Its opposite here is “flourish”.' },
  { a: 'scapegoat', o: ['blunder', 'grumble', 'scapegoat', 'masquerade'], s: 'The Colonel was afraid of being made the ___ for a theft that he had only dreamed of.', why: 'A person who is blamed for what others have done.' },
  { a: 'sceptical', o: ['fragrant', 'sceptical', 'boisterous', 'lush'], s: 'Anybody who shakes hands with a marrow deserves to be treated with a ___ eye.', why: 'Doubting that something is as it is said to be.' },
  { a: 'placid', o: ['exasperated', 'boisterous', 'envious', 'placid'], s: 'Number twelve was so ___ a baby that the doctor mistook it for a pillow.', why: 'Calm and not easily upset. A marrow is hard to excite.' },
  { a: 'meddle', o: ['meddle', 'flourish', 'wither', 'blunder'], s: 'The mothers were sent out, so that they could not ___ in the judging.', why: 'To interfere: “meddle in” or “meddle with”.' },
  { a: 'exasperated', o: ['impartial', 'exasperated', 'eligible', 'prolific'], s: 'After eleven years of second prizes, the Colonel gave an ___ sigh.', why: 'Annoyed by something that keeps happening. Two of the others also take “an”, but a sigh is neither fair nor qualified.' },
  { a: 'prolific', o: ['bogus', 'drowsy', 'prolific', 'placid'], s: 'He advertised the most ___ seeds in the world, and sold mostly gravel.', why: 'Producing a great deal.' },
  { a: 'flabbergasted', o: ['flabbergasted', 'hospitable', 'impartial', 'cumbersome'], s: 'The whole village was ___ when Miss Pym confessed to the beer.', why: 'Astonished, and short of words.' },
];
