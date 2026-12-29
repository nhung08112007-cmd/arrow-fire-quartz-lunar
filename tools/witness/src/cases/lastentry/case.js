/* The Last Entry. [word] marks a lexicon entry; [shown text|id] when the form differs; *…* is narration.
   The case turns on one word. An easterly wind blows FROM the east. The gale came from the west, off the sea (the left of the map),
   and blew inland (to the right). One person on the Rock uses the word the wrong way round, and so does the last entry. */
export const MASTER = 'basil-master', CULPRIT = 'basil', CODA = 'Which way the wind blew';

export const UI = {
  enter: 'Climb the lighthouse stair', back: 'Return to Gull Rock', arrive: 'The morning after the gale', again: 'Walk the Rock again', whole: 'See the whole Rock',
  search: 'Search the Rock first.', bare: 'No exhibits yet. The gale has moved a good many things, and somebody has moved one or two more.',
  early: 'The kettle has not boiled', summons: 'The Kitchen Summons', scene: 'Four mugs, one stove, and the tide still over the causeway. State your case.', solve: 'Call them into the kitchen.',
  half: 'a.m.', focus: [960, 620], sky: '#FFE1D6',
};
export const NUDGES = [
  ['west', 'Everybody mentions the wind. One of the visitors measures it for a living, or says so. Ask her exactly what it did.'],
  ['custom', 'The log has been kept in the same way for thirty years. Ask the keeper’s niece, closely, how her uncle writes it.'],
];

export const INTRO = 'Gull Rock, Cornwall, February 1936. At ten minutes past two in the morning the light went out. At half past two it was burning again, but its keeper, Josiah Tregenza, was gone. He has left a farewell in the log. The causeway has been under water since midnight, and is [perilous] until eight; there is one boat, and it is still tied up. The gale has begun to [abate]. You came here for a quiet weekend with a novel. You have read four pages, and everybody is looking at you.';

export const CLUES = [
  { id: 'logbook', name: 'The last entry', where: 'The Watch Room', at: [806, 424], hint: 'something open on the desk', focus: 2.4,
    text: 'The writing is small, sloping and rather elegant. “2.15 a.m. Wind easterly, strong gale. I can endure this [solitude] no longer. Do not look for me. J. Tregenza.” The thirty pages before it are in enormous capitals, and concern paraffin.',
    note: 'It is a moving farewell, from a man who has never before used an adjective.' },
  { id: 'vane', name: 'Weathervane', where: 'The Lantern Roof', at: [720, 62], hint: 'something bent on the very top', focus: 2.2,
    text: 'The gale has bent the spindle, and the iron cockerel can no longer turn. He is stuck fast, with his beak towards the open sea, which on this coast lies to the west. A weathervane points at the place that the wind is coming from. He has taken last night personally.',
    note: 'He may be a chicken, but he is a reliable witness.' },
  { id: 'glove', name: 'Oily glove', where: 'The Lantern Room', at: [802, 262], hint: 'something beside the great lamp', focus: 2.4,
    text: 'It is a gentleman’s glove in yellow kid, made in Jermyn Street, and it is ruined. The palm is black with lamp oil, and one finger is burnt. Somebody turned the great lamp down in a hurry, without knowing which part of it gets hot.',
    note: 'A keeper would have used the rag. There are eleven of them, on a hook.' },
  { id: 'hat', name: 'Bowler hat', where: 'The Gorse Bushes', at: [1500, 846], hint: 'something caught in the gorse', focus: 2.4,
    text: 'A bowler hat sits deep in the gorse on the landward side of the Rock, and a wren is already considering it. It has flown the whole width of the island, over two walls and a pig. The gale blew it from the sea towards the land, and only the gorse saved it from Devon.',
    note: 'Hats have no opinions. They merely go where the wind is going.' },
  { id: 'plan', name: 'Rolled drawing', where: 'The Guest Room', at: [1162, 660], hint: 'something in the umbrella stand', focus: 2.4,
    text: 'It is an architect’s drawing on blue paper, and it shows Gull Rock with four storeys, a tennis court and a bandstand. The lantern room has become a cocktail bar. In one corner is a note: “All subject to closure of the light. The Lights Board will close it only if the keeper deserts his post.”',
    note: 'The tennis court is where the pig is.' },
  { id: 'letter', name: 'Letter from an oculist', where: 'The Tower Kitchen', at: [806, 780], hint: 'something behind the tea caddy', focus: 2.4,
    text: 'It comes from an eye specialist in Truro, and it is eight months old. “Mr. Tregenza must on no account read, write or keep watch by lamplight until the spring.” Someone has folded it very small, and hidden it behind the tea.',
    note: 'Who, then, has been keeping the light since last summer?' },
  { id: 'chess', name: 'Chessboard', where: 'The Keeper’s Bedroom', at: [648, 640], hint: 'something on the window sill', focus: 2.4,
    text: 'The board stands at the window that overlooks the quay, beside a hand lamp with a shutter for signalling. The game is half played. Under the white king is a list of moves, one for each night. The last is dated yesterday: “31. H. takes knight. He is a fool, and I have him in four.”',
    note: 'It takes two people to play chess, even badly.' },
  { id: 'notes', name: 'Typewritten page', where: 'The Bird Room', at: [1254, 620], hint: 'something in the typewriter', focus: 2.4,
    text: 'The page has been abandoned in the middle of a sentence. “THE LONELIEST MAN IN ENGLAND. By our Special Correspondent. What can he feel, this [taciturn] hermit, buffeted by the [desolate] sea? Only the birds will ever —” Beside it, a field guide to seabirds is propping up the table.',
    note: 'The field guide has never been opened. The pages are still joined.' },
];
export const CLUE = Object.fromEntries(CLUES.map(c => [c.id, c]));

export const FACTS = {
  tide: { t: 1, time: '12.00', text: 'The tide covers the causeway at midnight, and does not leave it until eight. The only boat has not moved. Josiah Tregenza must still be on the Rock.', by: 'Enoch Hocking' },
  signal: { t: 205, time: '2.05', text: 'A signal lamp flashes from the tower: the thirty-first move of a game of chess. Its sender is in excellent spirits.', by: 'Broken testimony' },
  dark: { t: 210, time: '2.10', text: 'The great light goes out. Morwenna Tregenza runs up, finds the watch room empty, and has it burning again by half past two.', by: 'Morwenna Tregenza' },
  claim: { t: 215, time: '2.15', text: 'Basil Crewe says that he was out on the terrace, where “a strong easterly wind” carried his hat inland.', by: 'Basil Crewe (claimed)' },
  clang: { t: 220, time: '2.20', text: 'There is a heavy clang of iron from somewhere under the floor, and then a sound like distant singing.', by: 'Philippa Lark' },
  west: { t: 900, time: 'Note', text: 'All night the gale blew from the west, off the sea. That is a westerly wind: a wind is named after the place that it comes from.', by: 'Philippa Lark' },
  custom: { t: 901, time: 'Note', text: 'Josiah Tregenza never writes “easterly” or “westerly” in the log. He writes one or two capital letters, always for the place that the wind comes from.', by: 'Morwenna Tregenza' },
  eyes: { t: 902, time: 'Note', text: 'Josiah Tregenza’s eyes are failing. Morwenna has kept the watch for eight months. He could not have written that small, neat entry.', by: 'Broken testimony' },
  story: { t: 903, time: 'Note', text: 'Philippa Lark is a journalist. She came to write about loneliness, and could not find any.', by: 'Broken testimony' },
  tower: { t: 904, time: 'Note', text: 'Basil Crewe was in the lantern room last night, and put out the light.', by: 'Broken testimony' },
  hotel: { t: 905, time: 'Note', text: 'Basil Crewe’s company can buy the Rock for an hotel only if the keeper deserts and the light is closed.', by: 'Broken testimony' },
  word: { t: 906, time: 'Note', text: 'The last entry and Basil Crewe make the same mistake: both call a wind from the west “easterly”.', by: 'Broken testimony' },
};

export const REG = { def: { name: 'Deferential', tint: '#D6E5FF' }, prob: { name: 'Probing', tint: '#FFE066' }, blunt: { name: 'Blunt', tint: '#F8A387' } };

export const SUSPECTS = [
  { id: 'morwenna', name: 'Morwenna Tregenza', role: 'The keeper’s niece', where: 'The Watch Room', at: [684, 422], tint: '#FFF0AE',
    intro: 'Morwenna Tregenza has not slept, and is [stoical] about it. She has polished the same brass rail four times since sunrise.',
    topics: [
      { id: 'night', label: 'The dark',
        def: { q: 'You must be worn out, Miss Tregenza. Could you bear to tell me what happened?', a: 'The light went out at ten past two. You feel it, even asleep; it’s like a clock stopping. I ran up. There was nobody in the watch room, and the lamp had been turned right down. I had it burning by half past. I looked for him after that. A light comes first. He’d say so himself.', fact: 'dark' },
        prob: { q: 'When you reached the lantern, in what state was the lamp?', a: 'Turned down, and turned down *badly*. It hadn’t failed; somebody had done it. I had it burning again at half past two. My uncle would sooner put out his own eyes than— *She stops, and picks up the polishing cloth.*', fact: 'dark' },
        blunt: { q: 'So you were the first to know, and you told nobody for an hour.', a: 'There were three ships out there. I told *them*.' },
        note: '“Could you bear to…?” treats the answer as a kindness and not as a duty. It is a gentle form of request, for people who are very tired or very sad.' },
      { id: 'log', label: 'The log',
        def: { q: 'What a remarkable record. Has it always been kept like this?', a: 'Every night since 1906. Mostly it’s paraffin. Once, there was a whale.' },
        prob: { q: 'How exactly does your uncle record the wind?', a: 'In capitals. “W”, or “NW”, and a number for the strength; always for where it’s coming *from*. He’d never write a word like “easterly”. He says that it only confuses people from London. *She looks at the open page, and frowns.* I thought that he must have been ill.', fact: 'custom' },
        blunt: { q: 'Is this his handwriting?', a: 'It’s his name. *It is not, you notice, an answer.*' },
        note: '“How exactly…?” asks about a habit and not about a suspicion. People will happily describe a habit, and the exception then points to itself.' },
      { id: 'letter', label: 'The letter', need: 'letter',
        def: { q: 'I hope that your uncle has been keeping well.', a: 'He’s as strong as a horse. *She moves the tea caddy an inch to the left.*' },
        prob: { q: 'Which of you has been keeping the night watch since last summer?', a: 'It’s his name on the door. The Board doesn’t send a pension to a niece.' },
        blunt: { q: 'You have been lying to the Lights Board.', a: 'I’ve been keeping the *lights*. They can call it what they like.' },
        note: '“Which of you…?” quietly takes for granted that it might have been either. It is far harder to deny than “Was it you?”' },
    ],
    testimony: [
      'I found the lamp turned down, and I had it burning again by half past two.',
      'My uncle keeps every night watch himself, and always has done.',
      'He would never leave the light, not for any money, and not for any storm.',
      'I heard nobody on the stairs, but in that gale you would not have heard a cow.',
    ],
    breaks: [{ s: 1, clues: ['letter'], id: 'morwenna', facts: ['eyes'], react: 'All right. It’s me. It’s been me since June. *She puts down the cloth at last.* He can hardly see his own boots after dark. If the Board knew, they would send him to live with a cousin in Slough. Last night I had a cold, and he said, “One watch, maid; what harm can it do?” He can still write, in letters as big as gulls. But he never wrote *that*. It’s as small as stitching.', after: 'It is hardly [dereliction] of duty to do somebody else’s, every night for eight months, and to tell no one.' }],
    miss: 'Morwenna looks at the exhibit, wipes a fingerprint off it, and hands it back.' },

  { id: 'enoch', name: 'Enoch Hocking', role: 'The boatman, and the keeper’s oldest enemy', where: 'The Quay', at: [1640, 832], tint: '#CDEBFF',
    intro: 'Enoch Hocking, the most [cantankerous] man in the parish, is mending a net as though it had insulted him.',
    topics: [
      { id: 'boat', label: 'The boat',
        def: { q: 'Nobody knows these waters better than you, Mr. Hocking. Could a man have left the Rock last night?', a: 'In that? Not a man, nor a fish. The tide’s over the causeway from midnight until eight, and it’s [treacherous] even when it’s smiling. There’s one boat, and it’s mine, and I was sat in it. He’s here. He’s on this Rock somewhere, the old fool.', fact: 'tide' },
        prob: { q: 'Between midnight and eight, by what means could anybody have left?', a: 'By drowning. The causeway’s under from midnight until eight. This is the only boat, and she’s never moved; look at the knots, that’s last night’s ice on them. So he’s here. *He blows his nose, with great violence.* Not that I care.', fact: 'tide' },
        blunt: { q: 'Did you take him off the Rock?', a: 'I wouldn’t take that man off a *bonfire*.' },
        note: '“By what means…?” is formal, and wonderfully tidy. It asks a witness to list the possibilities, and so to notice when there are none.' },
      { id: 'feud', label: 'The quarrel',
        def: { q: 'I understand that you and Mr. Tregenza have had your differences.', a: 'Differences! He called my boat a bathtub. In front of the vicar. In 1925.' },
        prob: { q: 'What would you miss about him, if he did not come back?', a: '*The needle stops.* He’s a terrible singer. You can hear him across the water of a night. All the hymns, and all of them flat. *He looks [wistful], and then furious at having done so.*' },
        blunt: { q: 'You are glad that he has gone.', a: 'Say that again when I’ve put this needle down.' },
        note: '“Had your differences” is a classic understatement. The angrier the quarrel, the politer the phrase; a war might be “a difference of opinion”.' },
      { id: 'chess', label: 'The chessboard', need: 'chess',
        def: { q: 'Do you happen to play chess, Mr. Hocking?', a: 'Chess? Children’s game. *There is a white knight in his top pocket.*' },
        prob: { q: 'Who is “H.”, who took a knight at five past two this morning?', a: 'Half the coast begins with an H. There’s Harry. There’s… herrings.' },
        blunt: { q: 'You were signalling to the tower.', a: 'I was swinging a *lantern*. For the exercise.' },
        note: '“Do you happen to…?” makes a loaded question sound like idle curiosity. It is useful whenever you already know the answer.' },
    ],
    testimony: [
      'My boat has not left the quay since Friday.',
      'The causeway was under water from midnight onwards.',
      'I sat up in my boat all night, to see that she did not break loose.',
      'I have had no dealings of any kind with Josiah Tregenza for eleven years.',
    ],
    breaks: [{ s: 3, clues: ['chess'], id: 'enoch', facts: ['signal'], react: 'It isn’t *dealings*. It’s bishops. *He takes the knight out of his pocket and looks at it.* One move a night, by lamp. I flash mine, and he flashes his, and then we go to bed. We’ve never once mentioned it. Last night, at five past two, he took my knight, and then he flashed “HA”. That’s not a man who’s tired of life. That’s a man who’s winning.', after: 'Eleven years, and some four thousand nights. As quarrels go, it is one of the most faithful that you have ever met.' }],
    miss: 'Enoch gives the exhibit a hard stare. “I’ve seen better,” he says, “and thrown it back.”' },

  { id: 'philippa', name: 'Philippa Lark', role: 'The visiting ornithologist', where: 'The Bird Room', at: [1334, 632], tint: '#D7F0C2',
    intro: 'Miss Lark is [gregarious], quick and extremely well informed about everything except birds. She has just called a cormorant “that goose”.',
    topics: [
      { id: 'night', label: 'Her night',
        def: { q: 'I hope that the storm did not keep you awake, Miss Lark?', a: 'Oh, I adored it! So [tempestuous]! I sat up in bed and took notes. *She adds, a little late,* About the birds.' },
        prob: { q: 'After the light went out, what did you hear, and where did it come from?', a: 'It was about twenty past two. There was a great iron *clang*, and it came from below. Not outside: underneath, as if the Rock had shut its mouth. And then, and I know that this is [implausible], somebody seemed to be singing a hymn. Rather flat. I put it down to the sea.', fact: 'clang' },
        blunt: { q: 'Why did you not raise the alarm?', a: 'And say what? “Excuse me, the floor is religious”?' },
        note: 'The question has two halves, “what” and “where from”. Witnesses usually volunteer the first and forget the second, which is often worth more.' },
      { id: 'wind', label: 'The weather',
        def: { q: 'You must have an excellent view of the weather from up here.', a: 'Splendidly [inclement]. One feels positively [buffeted|buffet]. The window faces the sea, and I had to stuff my stockings into the frame.' },
        prob: { q: 'From which direction did the gale blow, and how can you be certain?', a: 'From the west, straight off the sea, from supper until dawn. It never shifted; I have a little gauge. A westerly gale, in other words. *She smiles.* I had that wrong in my very first article, and four hundred sailors wrote in. A wind is named after the place that it comes *from*. A current is named the other way round, simply to be annoying.', fact: 'west' },
        blunt: { q: 'What does a bird-watcher want with a wind gauge?', a: 'Birds are frightfully keen on wind.' },
        note: '“How can you be certain?” need not be hostile. Asked with interest, it invites the witness to show you the evidence, and not merely to repeat the claim.' },
      { id: 'notes', label: 'The typewriter', need: 'notes',
        def: { q: 'Are you writing something about the island, Miss Lark?', a: 'A tiny monograph. On puffins. Their… hopes.' },
        prob: { q: 'Which newspaper has a Special Correspondent on Gull Rock this week?', a: 'Goodness, do they still have those? *She has turned the colour of a puffin’s feet.*' },
        blunt: { q: 'You wrote that farewell yourself. It is just your style.', a: 'It most certainly is *not*. I should never put “no longer” at the end of a clause.' },
        note: '“Are you writing something about…?” is so mild that it scarcely sounds like a question. The evasive answer that follows is louder than it was.' },
    ],
    testimony: [
      'I was in my room from supper until breakfast, with a candle and a great deal of cocoa.',
      'I heard iron clang beneath the floor at about twenty past two.',
      'The gale blew from the west all night, and never once shifted.',
      'I came to the Rock for the birds, and for no other reason.',
    ],
    breaks: [{ s: 3, clues: ['notes'], id: 'philippa', facts: ['story'], react: 'Oh, bother. The *Daily Compass*. They wanted loneliness: two thousand words, with a photograph. *She pulls the page out of the machine.* And do you know, I can’t find any? He talks to the pig, he sings to the ships, and at night he sits at that window and simply *chuckles*. I’ve been here a week, and I am the loneliest person that I’ve met.', after: 'She had come for a sad story, and somebody has now provided one. But it was not she; she knows better than anyone that it is not true.' }],
    miss: 'Miss Lark makes a quick note of the exhibit, and then crosses it out. “Sorry,” she says. “Habit.”' },

  { id: 'basil', name: 'Basil Crewe', role: 'The gentleman in the guest room', where: 'The Guest Room', at: [1064, 632], tint: '#FFDCE6',
    intro: 'The [affable] Mr. Crewe has a new yachting blazer and very clean canvas shoes. He is a [landlubber] from the ankles up as well.',
    topics: [
      { id: 'night', label: 'His night',
        def: { q: 'What a dreadful night for a holiday, Mr. Crewe. I trust that you managed some sleep?', a: 'Hardly a wink, my dear fellow! The shutters were banging like a brass band. One got up, in the end, to see to them. One likes to be useful.' },
        prob: { q: 'Where were you at a quarter past two, and what was the weather doing?', a: 'Out on the terrace, wrestling with a shutter. And what weather! A strong easterly wind; it whipped my hat off and carried it clean across the island, away towards the mainland. A perfectly good hat. I stood there and watched it go east.', fact: 'claim' },
        blunt: { q: 'You were out of bed when he disappeared.', a: 'So was the pig, I dare say. Have you spoken to the pig?' },
        note: 'Weather is the safest subject in the English language, and so nobody is on guard. If you want somebody to talk freely, ask about the rain.' },
      { id: 'keeper', label: 'The keeper',
        def: { q: 'You had talked with Mr. Tregenza, I believe. How did he strike you?', a: 'Low, poor chap. Dreadfully low. All that [solitude]; it preys on a man. I was not in the least surprised.' },
        prob: { q: 'What did he say, in his own words, that made you think him unhappy?', a: '*Mr. Crewe consults the ceiling.* It was more what he did *not* say. “Paraffin” was the only word that I caught.' },
        blunt: { q: 'You seem very sure that he has [absconded|abscond].', a: 'My dear chap, it is in the *log*.' },
        note: '“In his own words” is a small, polite trap. Anybody can report a mood, but it takes a real conversation to supply a quotation.' },
      { id: 'plan', label: 'The drawing', need: 'plan',
        def: { q: 'I could not help admiring the drawing in your umbrella stand.', a: 'Ah. A hobby of mine. Some men build ships in bottles. *He moves so as to stand in front of the umbrella stand.*' },
        prob: { q: 'Under what circumstances would the Lights Board agree to close this light?', a: 'I really couldn’t say. One hears that they are [cantankerous] about rules. If a keeper were to walk out, for example. *He laughs, for slightly too long.* Purely for example.' },
        blunt: { q: 'You want to put a cocktail bar in a lighthouse.', a: 'You make it sound *vulgar*. There would be a pianist.' },
        note: '“I could not help admiring…” wraps an accusation in a compliment. It tells him that you have seen the thing, and leaves him to decide how much.' },
    ],
    testimony: [
      'I have never been up the tower; I have no head for heights.',
      'I am here purely for the sea air, and my firm has no interest whatever in the Rock.',
      'At a quarter past two I was on the terrace, where a strong easterly wind carried my hat inland.',
      'I spoke to Mr. Tregenza only once, at supper, and he talked of paraffin.',
    ],
    breaks: [
      { s: 0, clues: ['glove'], id: 'basil-glove', facts: ['tower'], react: 'Yellow kid? They must sell thousands. *He puts his left hand behind his back. It is bandaged, with a silk handkerchief.* …I may have gone up for a moment. To admire the, ah, the big shiny thing. One touches what one admires.', after: 'It has left a [telltale] burn on one finger of the glove, and another on one finger of Mr. Crewe.' },
      { s: 1, clues: ['plan'], id: 'basil-plan', facts: ['hotel'], react: 'Very well, there is a *modest* proposal. Sixty bedrooms. We should have kept the lighthouse; it would have been charming by candlelight. But the Board will not close a light while there is a keeper to keep it. So you see that it was quite out of my hands.', after: 'Sea air, then, was only a [pretext]. It was in his hands, and one of them got burnt.' },
      { s: 2, clues: ['logbook', 'vane'], id: 'basil-master', master: true, needs: ['west', 'custom'], facts: ['word'],
        hint: '“But there you are,” says Mr. Crewe. “A wind is a wind, and I dare say that everybody has their own word for it.” Do they? What does “easterly” truly mean, and who on the Rock would ever write it? Go and probe Philippa Lark about the weather, and Morwenna Tregenza about the log.',
        react: 'But it *was* easterly! It was blowing east! It took my hat towards the… *Everybody in the room has turned to look at him. “Blowing east” may be [ambiguous] in a drawing room. It is not so at sea: a wind that comes from the west is westerly, and every sailor alive would say so. Only one person on Gull Rock uses the word the wrong way round. He has now done so twice: once to you, and once in the log, above another man’s name.* …Nobody *told* me.', after: 'Mr. Crewe sits down on his umbrella stand. “All that trouble with the signature,” he says faintly, “and nobody said a word about the *wind*.”' },
    ],
    miss: 'Mr. Crewe beams at the exhibit. “How delightfully rustic,” he says. “We could frame it.”' },
];
export const SUSPECT = Object.fromEntries(SUSPECTS.map(s => [s.id, s]));

export const ACCUSE = [
  { id: 'who', head: 'Who', q: 'Who wrote the last entry?', a: 'basil', opts: SUSPECTS.map(s => [s.id, s.name]) },
  { id: 'how', head: 'How', q: 'What gave the writer away?', a: 'wind', opts: [
    ['style', 'The entry was written in the style of a newspaper article.'],
    ['chess', 'They knew of a chess move that nobody else had seen.'],
    ['wind', 'They used the word “easterly” back to front, exactly as the entry does.'],
    ['letter', 'They had hidden a doctor’s letter that proved the keeper could not see.'],
  ] },
  { id: 'why', head: 'Why', q: 'And what was it for?', a: 'close', opts: [
    ['story', 'To provide a newspaper with a sad ending.'],
    ['close', 'To make the keeper appear to have deserted, so that the light would be closed and the Rock sold.'],
    ['post', 'To take over the keeper’s post, and his pension.'],
    ['bathtub', 'To avenge a remark about a bathtub.'],
  ] },
];
export const WRONG = [
  'The kettle boils, and nobody moves. None of the three parts of your account holds water.',
  'Somebody passes the sugar, kindly. One part of your account floats; two have gone down.',
  'You are very nearly in harbour. Two parts hold, and the third has missed the tide.',
];

export const EPILOGUE = [
  'It is very quiet in the kitchen. The wind has dropped at last, and so there is nothing to cover the singing.',
  'It is a hymn, it is flat, and it is coming from under the floor. Enoch Hocking has knocked over the table and reached the cellar steps before anybody else has stood up.',
  '“I told him that there was a leak,” says Basil Crewe, to nobody. “He went down to look, and I bolted the door. He had a lamp and a blanket. I was going to find him myself, later in the day, and be thanked.” He had only had to turn down the light, and [concoct] a few lines of despair. “I thought that it was rather good,” he adds. “I [forged|forge] it twice, to get the sadness right.”',
  'Josiah Tregenza comes up into the daylight with a tin of pilchards in one hand. He had been [gullible] about the leak, he admits, but he is not in the least [desolate]. He has had, he says, a very nice night; the echo down there does wonders for a bass. Then he sees who is holding the door. “Your bishop,” says Enoch gruffly, “is a disgrace.” They shake hands for some time. It is the first thing that they have said to each other aloud since 1925.',
  'The Lights Board, when it arrives, is entirely [stalwart]. It [exonerates|exonerate] Josiah, declines the tennis court, and asks who has been keeping such an excellent light since June. There is a pause. Then there is a new name on the door, and it is Morwenna’s. Her uncle stays on to look after the pig.',
  'Philippa Lark’s article fills a whole page of the *Daily Compass*. It is called “The Least Lonely Man in England”, and it contains one mistake about a cormorant. As for the log, the false entry is still there. Beneath it, in capitals as big as gulls, somebody has written: “W 9. LANDLUBBER REMOVED. PARAFFIN LOW.”',
];
export const RANKS = [
  [90, 'Keeper of the Light', 'You saw everything, including which way it was blowing.'],
  [72, 'First Officer', 'A steady hand, and only a little water in the boat.'],
  [50, 'Able Seaman', 'You were blown off course once or twice, and came home.'],
  [0, 'Honorary Landlubber', 'You reached the shore. The shore had moved towards you slightly.'],
];

export const QUIZ = [
  { a: 'pretext', o: ['solitude', 'pretext', 'dereliction', 'landlubber'], s: 'He sent the keeper down to the cellar on the ___ of a leaking pipe.', why: 'A false reason that hides the real one: “on the pretext of”.' },
  { a: 'exonerate', o: ['abscond', 'concoct', 'exonerate', 'abate'], s: 'It took the Lights Board ten minutes to ___ Josiah, and an hour to finish his cake.', why: 'To state officially that somebody is not to blame.' },
  { a: 'taciturn', o: ['taciturn', 'gregarious', 'affable', 'gullible'], s: 'Reporters expect a lighthouse keeper to be ___, and are seldom ready for the singing.', why: 'Habitually saying very little. “Gregarious” is close to its opposite.' },
  { a: 'abate', o: ['forge', 'buffet', 'abscond', 'abate'], s: 'They could not hear the hymns until the wind began to ___.', why: 'Of a storm, a noise or a feeling: to become less intense.' },
  { a: 'solitude', o: ['solitude', 'pretext', 'dereliction', 'landlubber'], s: 'Josiah had plenty of ___, and had never once been lonely in it.', why: 'Being alone, often happily. Loneliness is the painful kind.' },
  { a: 'dereliction', o: ['pretext', 'dereliction', 'solitude', 'landlubber'], s: 'To leave a lighthouse dark for the sake of a tennis court is a clear ___ of duty.', why: 'Deliberate failure to do what one should. “Of duty” nearly always follows.' },
  { a: 'telltale', o: ['ambiguous', 'telltale', 'stalwart', 'wistful'], s: 'The burnt finger of the glove was a ___ sign that its owner was no keeper.', why: 'Revealing what somebody would rather hide. It stands before its noun, as in “telltale signs”.' },
  { a: 'ambiguous', o: ['inclement', 'ambiguous', 'perilous', 'stoical'], s: 'Is “blowing east” ___? Not to a sailor, and that was Mr. Crewe’s misfortune.', why: 'Having more than one possible meaning.' },
  { a: 'gullible', o: ['gullible', 'desolate', 'tempestuous', 'stalwart'], s: 'Mr. Crewe had taken the islanders for ___ people who would believe anything in writing.', why: 'Too ready to believe what one is told.' },
  { a: 'concoct', o: ['exonerate', 'abate', 'concoct', 'abscond'], s: 'It is easier to ___ a farewell than to imitate a man who writes only about paraffin.', why: 'To invent a story or excuse, usually out of odd ingredients.' },
  { a: 'inclement', o: ['affable', 'inclement', 'telltale', 'gullible'], s: 'A notice on the quay regretted that, owing to ___ weather, there was no weather forecast.', why: 'Cold, wet or stormy. Formal, and used almost only of weather.' },
  { a: 'abscond', o: ['abscond', 'forge', 'buffet', 'exonerate'], s: 'It is hard to ___ from an island when the only boat has your enemy sitting in it.', why: 'To leave secretly and suddenly, usually to escape a duty or the police.' },
];
