/* A Bottle in Act Three. [word] marks a lexicon entry; [shown text|id] when the form differs; *…* is narration.
   The whole case turns on one speech: it is in the script, it is timed for 8.55, and tonight it was never spoken. */
export const MASTER = 'aubrey-master', CULPRIT = 'aubrey', CODA = 'The speech nobody heard';

export const UI = {
  enter: 'Go in by the stage door', back: 'Return to the theatre', arrive: 'An unscheduled interval', again: 'Walk the theatre again', whole: 'See the whole theatre',
  search: 'Search the theatre first.', bare: 'No exhibits yet. In a theatre everything is in the wrong place on purpose, except for one or two things.',
  early: 'The stage is not set', summons: 'Everybody on Stage', scene: 'Four chairs, one working light, and an empty house. State your case.', solve: 'Call them all on to the stage.',
  half: 'p.m.', focus: [900, 640], sky: '#CFC4F7',
};
export const NUDGES = [
  ['away', 'The properties table has a guardian. Ask her, closely, when it was last out of her sight, and what took her away.'],
  ['cut', 'Somebody was on the stage with Sir Peregrine all evening. Ask her how tonight’s performance differed from the others.'],
];

export const INTRO = 'The Marchmont Theatre, October 1934. In the third act of “The Lamplighter’s Daughter”, as on every other night, Dame Cordelia Thorne breaks a bottle over Sir Peregrine Vaux. The bottle is made of sugar. Tonight it was made of glass. Sir Peregrine went down at twenty to ten, to [rapturous] applause, and did not get up for his line. He is now on a sofa with a bag of ice, and remembers nothing later than Monday. The doctor says that he will be perfectly well, and rather difficult. Nobody has left the building. You were in Row F, with a bag of toffees, and you appear to be the only person here who is not acting.';

export const CLUES = [
  { id: 'glass', name: 'Broken bottle', where: 'The Stage', at: [986, 838], hint: 'something glittering on the stage', focus: 2.2,
    text: 'A stage bottle is blown from sugar, and breaks into flakes that a mouse could eat. These pieces are thick, green and sharp, and they ring when you drop one. Half a gold label is still attached. It is the champagne that they sell in the circle bar, on the other side of the building.',
    note: 'Glass came through from the front of the house. It did not walk.' },
  { id: 'sugar', name: 'Dissolving bottle', where: 'The Wings', at: [1382, 838], hint: 'something in the fire bucket', focus: 2.4,
    text: 'The neck of a bottle leans out of the fire bucket. Everything below the waterline has gone, and the water has turned to syrup. Seven small paw prints, all sticky, lead away towards the wardrobe. The real stage bottle was hidden here in a hurry, by somebody who had forgotten what sugar does.',
    note: 'Somebody has [tampered|tamper] with the properties, and then with the evidence.' },
  { id: 'promptbook', name: 'The prompt book', where: 'The Prompt Corner', at: [1304, 766], hint: 'something open on the prompt desk', focus: 2.4,
    text: 'This is the master copy of the play, with every cue pencilled in the margin. Act Two is open at the great lamplighter speech, three whole pages of it: “begins 8.55; lasts four minutes; house weeps.” Tonight somebody has drawn a long, wild pencil line down all three pages, and written beside it a single word: “THUNDER!!”',
    note: 'A prompter does not use two exclamation marks lightly.' },
  { id: 'exercise', name: 'Old exercise book', where: 'The Prompt Corner', at: [1310, 844], hint: 'something in the workbasket', focus: 2.4,
    text: 'Beneath the darning lies a school exercise book. The hand is small, round and careful. On page nine is the lamplighter speech, [verbatim], with its crossings-out and its second thoughts. It is dated March 1929. The play that made it famous was written in 1933.',
    note: 'One does not copy out the second thoughts of somebody else.' },
  { id: 'violet', name: 'Violet smudge', where: 'The Properties Table', at: [1494, 776], hint: 'something on the paper of the properties table', focus: 2.4,
    text: 'The table is covered with white paper, and the place of each object is drawn on it in outline: skull, teapot, fish, bottle. Across the outline of the bottle is the clear print of a thumb, in violet ink. It was not there when the paper was changed at the interval.',
    note: 'The stage hands write with chalk, and the stage manager with a pencil.' },
  { id: 'card', name: 'Card on the mirror', where: 'Dressing Room One', at: [1216, 528], hint: 'something tucked into the mirror', focus: 2.4,
    text: 'It is written in Sir Peregrine’s enormous hand, for him to learn while he shaves. “TONIGHT, AFTER THE CURTAIN. Ladies and gentlemen, before you go home. The finest speech in this play was not written by the man whose name is on the poster. I shall not speak it again until —” The rest is hidden under a thumbprint of greasepaint.',
    note: 'He never reached the curtain call.' },
  { id: 'tickets', name: 'Envelope for Mrs. Farraday', where: 'The Stage Door', at: [1236, 934], hint: 'something in the pigeonholes', focus: 2.4,
    text: 'It holds two seats in the front row of the circle, for this Friday, and a note. “Mum — wear the blue hat, so I can see you. I’m on! Don’t ask me how I know. Your loving Kit.” The note was written on Monday. Sir Peregrine was then in excellent health.',
    note: 'An [understudy] is not supposed to know his luck in advance.' },
  { id: 'trunk', name: 'Label on a trunk', where: 'Dressing Room Two', at: [1514, 606], hint: 'something tied to the travelling trunk', focus: 2.2,
    text: 'The trunk is as large as a pony, and it has been packed by an expert. The label is from a shipping line: Southampton to New York, one way, first class, this Saturday. Beneath it is a second label with a picture of palm trees and a film camera. The play is booked until Easter.',
    note: 'It is a [conspicuous] piece of luggage to be so quiet about.' },
];
export const CLUE = Object.fromEntries(CLUES.map(c => [c.id, c]));

export const FACTS = {
  tapped: { t: 845, time: '8.45', text: 'As Act Two begins, Mabel Tully taps the stage bottle. It is still sugar: “it sounds like a biscuit”.', by: 'Mabel Tully' },
  cut: { t: 855, time: '8.55', text: 'Sir Peregrine leaps over three pages, from the teapot to the thunder. The lamplighter speech is not spoken tonight at all.', by: 'Dame Cordelia' },
  claim: { t: 856, time: '8.55', text: 'Aubrey Quill says that he stood at the back of the circle and heard every word of the lamplighter speech.', by: 'Aubrey Quill (claimed)' },
  away: { t: 857, time: '8.55', text: 'The storm is called four minutes early. Mabel and every stage hand run to work it, and the properties table is left alone until nine o’clock.', by: 'Mabel Tully' },
  door: { t: 859, time: '8.59', text: 'The pass door between the stage and the front of the house swings shut. There is a smell of violets on the stairs.', by: 'Kit Farraday' },
  blow: { t: 940, time: '9.40', text: 'In Act Three, Dame Cordelia breaks the bottle over Sir Peregrine. It is heavier than usual.', by: 'Dame Cordelia' },
  sailing: { t: 1001, time: 'Note', text: 'Dame Cordelia sails for New York on Saturday to make a film, and has not dared to tell the company.', by: 'Broken testimony' },
  gift: { t: 1002, time: 'Note', text: 'Sir Peregrine had promised to fall ill on Friday, so that Kit’s mother could see Kit play the lead.', by: 'Broken testimony' },
  author: { t: 1003, time: 'Note', text: 'Mabel Tully wrote the lamplighter speech in 1929. She once lent the exercise book to Aubrey Quill. Sir Peregrine found out on Monday.', by: 'Broken testimony' },
  backstage: { t: 1004, time: 'Note', text: 'Aubrey Quill was at the properties table during the performance, and denied it.', by: 'Broken testimony' },
  stolen: { t: 1005, time: 'Note', text: 'The finest speech in the play is not Aubrey Quill’s work, and he denied it.', by: 'Broken testimony' },
  silence: { t: 1006, time: 'Note', text: 'At five to nine the audience heard no lamplighter speech. Anybody who claims that they did was not in the audience.', by: 'Broken testimony' },
};

export const REG = { def: { name: 'Deferential', tint: '#D6E5FF' }, prob: { name: 'Probing', tint: '#FFE066' }, blunt: { name: 'Blunt', tint: '#F8A387' } };

export const SUSPECTS = [
  { id: 'cordelia', name: 'Dame Cordelia Thorne', role: 'The leading lady, who held the bottle', where: 'Dressing Room Two', at: [1432, 572], tint: '#FFDCE6',
    intro: 'Dame Cordelia is [flamboyant] in repose, and considerably more so in distress. She has fainted twice, both times towards the sofa.',
    topics: [
      { id: 'blow', label: 'The bottle',
        def: { q: 'It must have been a dreadful shock, Dame Cordelia. Are you able to speak of it?', a: 'One has struck that man a hundred and six times, and never so much as creased him. Tonight, at twenty to ten, I took up the bottle, and I thought, “How heavy grief is.” After a hundred and five nights one grows [complacent].', fact: 'blow' },
        prob: { q: 'What precisely did you notice when you picked the bottle up?', a: 'That it was cold, and heavier than usual. But it was twenty to ten, Detective, and there were nine hundred people waiting. In the theatre one does not stop to weigh things.', fact: 'blow' },
        blunt: { q: 'You hit him. Why should I look any further?', a: 'Because if I had *meant* it, he would have stayed for the applause.' },
        note: '“Are you able to speak of it?” gives the other person permission to refuse. People who are offered that seldom do.' },
      { id: 'tonight', label: 'Tonight’s performance',
        def: { q: 'I thought the second act quite remarkable. Was it always played like that?', a: 'It was *not*. But you are sweet to call it remarkable. In the bar I expect that they are calling it short.' },
        prob: { q: 'In what way did tonight’s second act differ from every other performance?', a: '*She checks that the door is shut.* He jumped, darling. At five to nine he should have turned to the window and begun the lamplighter speech. He looked straight at me, said “Hark, the storm!”, and there we were, three pages later. The great speech was never spoken at all. I had to [improvise] with a teapot. The audience, bless them, never knew.', fact: 'cut' },
        blunt: { q: 'Was somebody drunk?', a: 'Not *yet*.' },
        note: '“Differ from” asks for a comparison, and a comparison makes a witness examine two things rather than defend one.' },
      { id: 'trunk', label: 'The trunk', need: 'trunk',
        def: { q: 'What a handsome trunk. Are you fond of travelling?', a: 'That old thing? It’s wigs. *It is not wigs.*' },
        prob: { q: 'When did you last discuss your plans with the management?', a: 'One discusses *lunch* with the management. Plans only upset them.' },
        blunt: { q: 'You are running away.', a: 'A Thorne does not run. A Thorne *withdraws*, to music.' },
        note: 'The deferential question compliments an object, and lets the owner explain it. The explanation is often worse than the silence.' },
    ],
    testimony: [
      'I took the bottle from its usual place in the third act, exactly as I always do.',
      'I bear Sir Peregrine no malice, although he has trodden on my train since 1919.',
      'I have no plans whatever beyond this theatre, and shall be here until Easter.',
      'I went nowhere near the properties table during the second act; I was on the stage throughout.',
    ],
    breaks: [{ s: 2, clues: ['trunk'], id: 'cordelia', facts: ['sailing'], react: 'Very well: Hollywood. I am to play somebody’s grandmother, with a horse. *She sits down on the trunk.* I have rehearsed telling Peregrine for a fortnight, and each time he has been so kind about my entrances that I could not do it. I am called [temperamental], Detective. In truth I am merely a coward with good posture.', after: 'She had a secret, and a ticket. But if she did have an [ulterior] motive, she hid it badly: a woman who sails on Saturday has no need to stop a play on a Wednesday.' }],
    miss: 'Dame Cordelia takes the exhibit, holds it to the light, and gives it a pause that it has done nothing to earn.' },

  { id: 'kit', name: 'Kit Farraday', role: 'The understudy', where: 'The Wardrobe', at: [1290, 372], tint: '#FFF0AE',
    intro: 'Kit Farraday is twenty-two, and has been Sir Peregrine’s [understudy] for a year. The costume is two sizes too large. So, tonight, is the silence.',
    topics: [
      { id: 'evening', label: 'His evening',
        def: { q: 'It can’t be easy to sit up here, night after night. How do you pass the time?', a: 'I’m supposed to be [disgruntled]; it’s traditional. But I say the lines along with him, and I sew a bit. There’s a mouse. It isn’t a bad life; it’s just a long way from the light.' },
        prob: { q: 'Between half past eight and nine, what did you hear on the stairs?', a: 'Everybody running, for a start; the storm went off early. And then, about a minute to nine, the pass door went. It’s the one between us and the front of the house, and it’s on a spring, so it sighs. I put my head out. There was nobody there, only a sort of smell. Violets.', fact: 'door' },
        blunt: { q: 'With him out of the way, you are the star.', a: 'I was sick in a hat when they told me. Does that sound like a plan?' },
        note: 'A narrow window of time, “between half past eight and nine”, shows that you already know something. It also stops a nervous witness from beginning with breakfast.' },
      { id: 'sirp', label: 'Sir Peregrine',
        def: { q: 'I gather that Sir Peregrine can be rather exacting.', a: 'He’s loud. That’s not the same thing. He taught me how to fall downstairs, and he never once charged for it.' },
        prob: { q: 'What has Sir Peregrine done for you that he asked you not to mention?', a: '*There is a very long pause.* If a person promised not to say, they couldn’t say, could they? Even if it was nice.' },
        blunt: { q: 'You hated him.', a: 'Nobody could. You’d have to get a word in first.' },
        note: '“I gather that…” presents gossip as something already settled. Here it is wrong, and he corrects it: which is exactly what it was for.' },
      { id: 'tickets', label: 'The envelope', need: 'tickets',
        def: { q: 'Your mother must be longing to see you on the stage.', a: 'She’s bought the hat. *He goes the colour of the curtains.* I mean, she would. If ever.' },
        prob: { q: 'How could you know on Monday that you would be playing on Friday?', a: 'I might have been… hopeful. Actors are. It’s practically all we’re given.' },
        blunt: { q: 'You planned this on Monday.', a: 'I planned a *hat*!' },
        note: 'The probing question sets two dates side by side and simply waits. A contradiction is often more frightening when nobody raises their voice.' },
    ],
    testimony: [
      'I was up here in the wardrobe from the interval until I heard the shouting.',
      'I know every line of the part, and could go on tonight if I were asked.',
      'I had no reason to think that I should be playing this week, or indeed this year.',
      'I have never touched anything on the properties table; Miss Tully would have my ears.',
    ],
    breaks: [{ s: 2, clues: ['tickets'], id: 'kit', facts: ['gift'], react: 'He was going to be ill! *Kit claps a hand over his mouth, and then gives it up.* On purpose. On Friday. Mum’s never seen me do anything except carry a tray. He said, “My boy, I feel a cold coming on, and I expect it to arrive at about six.” It was all terribly [clandestine]. He made me swear not to tell. He said it would ruin his reputation.', after: 'It was a [magnanimous] plan, and Kit had only to wait two days for it. Nobody knocks down the man who is already bending to lift him up.' }],
    miss: 'Kit looks at the exhibit, then at you, and swallows. “Is that a prop?” he asks. “Only, nobody’s told me about it.”' },

  { id: 'mabel', name: 'Mabel Tully', role: 'The stage manager and prompter', where: 'The Prompt Corner', at: [1236, 792], tint: '#D7F0C2',
    intro: 'Mabel Tully is so [self-effacing|selfeffacing] that three producers have introduced themselves to her twice. She runs everything.',
    topics: [
      { id: 'table', label: 'The properties table',
        def: { q: 'I imagine that nothing on that table moves without your leave, Miss Tully.', a: 'I do like things to be where they’re drawn. I tapped the bottle as the second act went up, at a quarter to nine. It was sugar, right enough. You can tell: it sounds like a biscuit.', fact: 'tapped' },
        prob: { q: 'After you had tapped the bottle, when was that table first out of your sight?', a: '*She does not like this at all.* At five to nine. The storm was wanted four minutes early, and there’s the thunder sheet, the rain box and the lightning, and only five of us. We all ran. I wasn’t back at the table until nine. I looked at it. I didn’t tap it. I shall tap it every night now until I die.', fact: 'away' },
        blunt: { q: 'It was your job to watch it, and you failed.', a: 'Yes. You needn’t say it louder than I have.' },
        note: '“When was it first out of your sight?” assumes that it was. A question that presupposes the awkward part spares the witness from having to confess to it.' },
      { id: 'book', label: 'The prompt book', need: 'promptbook',
        def: { q: 'What a beautifully kept book. Is there a reason for this rather energetic line?', a: 'That’s where I dropped the pencil. *It is not where she dropped the pencil.* You had better ask Dame Cordelia. It isn’t for me to say what an actor does.' },
        prob: { q: 'Whom have you told about this line since the curtain fell?', a: 'Nobody. It doesn’t go outside the stage, a thing like that. The front of the house thinks that it saw the play.' },
        blunt: { q: 'You have defaced the script.', a: 'It’s *my* script. I mean, it’s my copy. I mean, it’s the theatre’s.' },
        note: '“Rather energetic” is a kind way to say “violent”. English often softens a criticism by choosing an adjective that could be praise.' },
      { id: 'author', label: 'Mr. Quill',
        def: { q: 'It must be a pleasure to work with a living author.', a: 'Mr. Quill comes round most weeks. He stands at the back of the circle to hear the lamplighter speech, and he goes home. He’s very [aloof], but he always says good evening.' },
        prob: { q: 'How long have you known Mr. Quill?', a: 'Five years or so. He used to read for a management. People sent him things. *She folds a duster into four.* He’d say whether they were promising.' },
        blunt: { q: 'You don’t like him, do you?', a: 'I do his thunder, don’t I?' },
        note: 'The probing question sounds like small talk. Its value lies in the number: “five years” can later be laid beside another date.' },
    ],
    testimony: [
      'I tapped the bottle at a quarter to nine, and it was the sugar one.',
      'I put clean paper on the properties table at the interval.',
      'Nobody but the company knows what goes on behind the scenery during a performance.',
      'I look after other people’s words; I have never written any of my own.',
    ],
    breaks: [{ s: 3, clues: ['exercise'], id: 'mabel', facts: ['author'], react: 'It’s nothing. It’s only an old man lighting lamps. *She takes the exercise book and holds it shut.* It was about my father. I lent it to Mr. Quill, years ago, when I still thought… He gave it back to me, and said that it was [lacklustre]. Then I sat in this corner, on the first night, and I heard it. I never told a soul. Sir Peregrine found the book on Monday, looking for a safety pin, and he cried so much that I had to redo his eyes.', after: 'The best speech in London was written by the woman who prompts it. One other person knew that, and then, on Monday, there were two.' }],
    miss: 'Mabel straightens the exhibit so that it is parallel with the edge of the desk, and gives it back to you.' },

  { id: 'aubrey', name: 'Aubrey Quill', role: 'The playwright', where: 'The Back of the Circle', at: [516, 572], tint: '#E6D8FF',
    intro: 'Mr. Quill leans on the rail at the back of the circle, in velvet, like a man waiting to be sculpted. The flower in his buttonhole is a bunch of violets.',
    topics: [
      { id: 'evening', label: 'His evening',
        def: { q: 'It must be fascinating for an author to watch an audience. Were you here for much of the performance?', a: 'I look in. I had a glass of something in the circle bar during the interval, and then I stood here. One does like to see them weep. It is a professional interest, like a dentist’s.' },
        prob: { q: 'Where were you at five to nine, and what was happening on the stage?', a: 'At five to nine? Exactly here. And what was happening, my dear Detective, was the lamplighter speech. I heard every word of it. Four minutes; you could have heard a handkerchief drop. Peregrine’s [rendition] was a shade broad, but the words, I think, survived him.', fact: 'claim' },
        blunt: { q: 'Can anybody confirm that?', a: 'Nine hundred people had their backs to me. It is an author’s natural position.' },
        note: '“What was happening on the stage?” sounds like politeness to an author. It is also the one question in the building that has only one right answer.' },
      { id: 'sirp', label: 'Sir Peregrine',
        def: { q: 'You and Sir Peregrine have won such [acclaim] together. You must be great friends.', a: 'We are devoted. He has never understood a word that I wrote, and he has made me quite rich.' },
        prob: { q: 'When did you last speak to Sir Peregrine alone, and what about?', a: 'Yesterday; he wished to discuss a curtain speech. *He examines his fingertips, and then puts them in his pocket.* I advised against it. Actors should be heard only when somebody has written them something to say.' },
        blunt: { q: 'You quarrelled with him.', a: 'One does not quarrel with Peregrine. One waits for him to finish.' },
        note: 'Flattery at the beginning, “such acclaim together”, joins two people in one sentence. Listen for whether the witness is happy to stay there.' },
      { id: 'card', label: 'The card', need: 'card',
        def: { q: 'I wonder whether you could help me with something that Sir Peregrine wrote.', a: 'Peregrine wrote something? How brave of him. *He reads the card, and gives it back rather quickly.* It is a joke, I believe. He is fond of them.' },
        prob: { q: 'Who, if not the man on the poster, did write “the finest speech in this play”?', a: 'Nobody writes a speech alone. There is the weather, and one’s mother. *It is a graceful answer to some other question, and it does not [refute] a word.*' },
        blunt: { q: 'He was going to ruin you tonight.', a: 'He was going to *bore* them, which is worse.' },
        note: '“I wonder whether you could help me” is among the most polite openings in English, and one of the hardest to refuse. Detectives and vicars rely on it.' },
    ],
    testimony: [
      'I have not set foot behind the scenes tonight; an author belongs at the front of the house.',
      'Every word of “The Lamplighter’s Daughter” is my own work.',
      'At five to nine I was standing here at the back of the circle, listening to every word of the lamplighter speech.',
      'I took a glass of champagne in the circle bar during the interval.',
    ],
    breaks: [
      { s: 0, clues: ['violet'], id: 'aubrey-violet', facts: ['backstage'], react: '*He looks at his thumb. It is violet to the first joint.* I am the only man in London who still uses this ink. I had thought it distinguished. …Very well, I may have put my head round the pass door, to wish them luck. One leans on things.', after: 'He leaned, it seems, on the exact outline of a bottle. One’s own ink can [incriminate] one in any colour.' },
      { s: 1, clues: ['exercise'], id: 'aubrey-book', facts: ['stolen'], react: 'Ah. She kept it. *For a moment he does not [feign] anything at all.* I improved the punctuation. You will say that I [plagiarised|plagiarise] her. I say that it was lying in a drawer, and that I gave it nine hundred people a night. What was she ever going to do with it?', after: 'Mabel Tully might have been asked. It does not seem to have occurred to him. He had been [covetous] of nine pages, and it had not felt like stealing.' },
      { s: 2, clues: ['promptbook', 'card'], id: 'aubrey-master', master: true, needs: ['cut', 'away'], facts: ['silence'],
        hint: '“Paper,” says Mr. Quill, kindly. “Paper tells you what was meant to happen. I am telling you what did.” But did it? Two people know what truly happened at five to nine. One was on the stage, and the other had to run. Go and probe Dame Cordelia and Mabel Tully.',
        react: 'But of course I heard it. Everybody heard it. He turned to the window, and he… *He did not turn to the window. Tonight Sir Peregrine refused to speak the stolen speech, and leapt over it to the storm. The whole audience knows that it heard no lamplighter. Only a man who was somewhere else, and who trusted the timetable, could believe that it had.* …It is *always* at five to nine.', after: 'Aubrey Quill sits down on the steps of the circle. “A hundred and six performances,” he says at last, “and he cuts it on the one night that I was not listening.”' },
    ],
    miss: 'Mr. Quill regards the exhibit through his monocle. “It wants an adjective,” he says.' },
];
export const SUSPECT = Object.fromEntries(SUSPECTS.map(s => [s.id, s]));

export const ACCUSE = [
  { id: 'who', head: 'Who', q: 'Who exchanged the bottles?', a: 'aubrey', opts: SUSPECTS.map(s => [s.id, s.name]) },
  { id: 'how', head: 'How', q: 'What broke the culprit’s alibi?', a: 'speech', opts: [
    ['heavy', 'They felt that the bottle was too heavy, and used it all the same.'],
    ['paws', 'The sticky paw prints led from the fire bucket directly to their door.'],
    ['speech', 'They described hearing a speech that was in the script, but was never spoken tonight.'],
    ['early', 'They had written on Monday about something that happened only tonight.'],
  ] },
  { id: 'why', head: 'Why', q: 'And what was it for?', a: 'name', opts: [
    ['part', 'To play the lead in front of somebody’s mother.'],
    ['name', 'To prevent an announcement about who had really written the speech.'],
    ['sail', 'To close the play in time to catch a boat on Saturday.'],
    ['train', 'To avenge fifteen years of being trodden on.'],
  ] },
];
export const WRONG = [
  'Somebody coughs in the empty circle. None of the three parts of your account will play.',
  'The working light flickers. One part of your account holds the stage; two have forgotten their lines.',
  'You are very nearly at the curtain. Two parts hold, and the third has missed its cue.',
];

export const EPILOGUE = [
  'It is curious how large a stage looks when nobody is pretending on it.',
  '“I thought only of a headache,” says Aubrey Quill. “I wanted him quiet for one evening, while I found a way to talk him out of it.” He had taken an empty bottle from the circle bar, waited in the passage for the end of Act Two, and been astonished to see the whole company run past him at five to nine. “It seemed like luck. I did wonder why it was thundering.”',
  'No one speaks. Then a voice from the wings says, very loudly, “WHICH OF YOU HAS MOVED MY SOFA?” Sir Peregrine Vaux is standing there in a dressing gown and a turban of ice. He has remembered Tuesday. He is working his way towards tonight.',
  'He is told. It takes some time, for he will [improvise]. He looks at the author for a good while, and what he says is surprisingly quiet. “My dear fellow, you had only to put her name beside yours. There was room on the poster.” Quill, for once, has nothing [scathing] to offer. He goes with the constable, by the stage door, and out of habit says good evening to Mabel.',
  'The rest [unravels|unravel] pleasantly. Dame Cordelia confesses to Hollywood, and is forgiven at the top of Sir Peregrine’s voice. On Friday he catches a cold at six o’clock precisely. In the front row of the circle sits a blue hat, and it does not move for three acts.',
  'And at five to nine that evening Kit Farraday turns to the window, and an old man goes down a wet street, lighting the lamps. Nobody coughs. In the prompt corner Mabel Tully has the book open, and is not looking at it. The new posters came that afternoon. Her name is spelled wrong, and she has [candidly|candid] told everybody that she likes it better that way.',
];
export const RANKS = [
  [90, 'Leading Detective', 'You missed neither a cue nor a crumb of sugar.'],
  [72, 'Featured Player', 'A confident performance, with one or two pauses for thought.'],
  [50, 'Second Constable, with Lines', 'You bumped into some of the furniture, but not the important pieces.'],
  [0, 'A Voice, Off', 'You were heard to solve it, eventually, from another room.'],
];

export const QUIZ = [
  { a: 'feign', o: ['feign', 'refute', 'tamper', 'incriminate'], s: 'It is not hard to ___ surprise when one does it for a living.', why: 'To pretend to have a feeling. It collocates with surprise, interest and illness.' },
  { a: 'tamper', o: ['plagiarise', 'tamper', 'unravel', 'feign'], s: 'Somebody had been left alone long enough to ___ with the bottle.', why: 'To interfere without permission. “With” always follows it.' },
  { a: 'verbatim', o: ['aloof', 'verbatim', 'covetous', 'candid'], s: 'The speech in the exercise book matched the speech in the play ___.', why: 'Word for word. It works as an adverb here, and as an adjective in “a verbatim report”.' },
  { a: 'ulterior', o: ['clandestine', 'conspicuous', 'ulterior', 'complacent'], s: 'Quill’s advice against a curtain speech sounded modest, but it had an ___ motive.', why: 'Deliberately hidden, and almost always followed by “motive”.' },
  { a: 'magnanimous', o: ['disgruntled', 'magnanimous', 'temperamental', 'covetous'], s: 'Catching a cold on Friday, so that a younger actor could shine, was a ___ thing to plan.', why: 'Generous, especially towards somebody who might be a rival.' },
  { a: 'complacent', o: ['complacent', 'rapturous', 'candid', 'flamboyant'], s: 'After a hundred and five performances the author had grown ___, and trusted the timetable.', why: 'Too satisfied to be careful. It is always a criticism.' },
  { a: 'refute', o: ['feign', 'acclaim', 'refute', 'improvise'], s: 'Anyone may deny an accusation; the envelope helped Kit to ___ it.', why: 'To prove a statement wrong, not merely to say that it is.' },
  { a: 'plagiarise', o: ['plagiarise', 'incriminate', 'unravel', 'tamper'], s: 'To change the punctuation and keep the words is still to ___.', why: 'To present another person’s words as one’s own.' },
  { a: 'understudy', o: ['rendition', 'acclaim', 'understudy', 'ulterior'], s: 'As Sir Peregrine’s ___, Kit knew every line and seldom spoke one.', why: 'The actor who learns a part in case it is suddenly vacant.' },
  { a: 'rapturous', o: ['scathing', 'lacklustre', 'rapturous', 'aloof'], s: 'The house rose to its feet in ___ applause, under the impression that this was art.', why: 'Full of delight. “Rapturous applause” is a fixed favourite.' },
  { a: 'incriminate', o: ['incriminate', 'improvise', 'feign', 'refute'], s: 'It is unwise to use a rare ink if one’s thumbs are likely to ___ one.', why: 'To make somebody appear guilty.' },
  { a: 'selfeffacing', o: ['flamboyant', 'selfeffacing', 'conspicuous', 'temperamental'], s: 'Mabel was too ___ to mention that the best speech in London was hers.', why: 'Avoiding attention, and making little of one’s own abilities.' },
];
