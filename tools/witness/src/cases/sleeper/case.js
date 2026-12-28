/* The Sleeper to Waverley. [word] marks a lexicon entry; [shown text|id] when the form differs; *…* is narration.
   Geography matters: the line runs north with the sea on the right, so on the map (seen from the land) the engine is on
   the left, the far wall of every carriage faces the sea, and the near wall, cut away, faces inland. */
export const MASTER = 'hugo-master', CULPRIT = 'hugo', CODA = 'Moved by a view';

export const UI = {
  enter: 'Board the night sleeper', back: 'Return to the train', arrive: 'Held in the snow', again: 'Walk the train again', whole: 'See the whole train',
  search: 'Search the train first.', bare: 'No exhibits yet. A train is a small place, and somebody has been careless in it.',
  early: 'The dining car is not ready', summons: 'The Dining-Car Summons', scene: 'Four cups of tea, one lamp, and nowhere for anybody to go. State your case.', solve: 'Call them into the dining car.',
  half: 'a.m.', focus: [900, 640], sky: '#B4C9FA',
};
export const NUDGES = [
  ['blinds', 'The dining car was made ready for the night by one person. Ask them what they did there, and in what order.'],
  ['moon', 'One passenger was awake at a window all night, and takes notes about everything. What did they see?'],
];

export const INTRO = 'March 1931. The night sleeper left King’s Cross for Edinburgh at 10.25, and has not stopped since York. At ten to five it stops very thoroughly indeed: snow on the line, a viaduct beneath, and the sea somewhere in the dark. In Compartment Four, Mrs. Honoria Dalgleish wakes, reaches for her sapphire, and finds an empty box. The signalman says two hours. You are the only passenger in possession of both a notebook and matching shoes. The guard is looking at you hopefully.';

export const CLUES = [
  { id: 'jewelcase', name: 'Empty jewel case', where: 'Compartment Four', at: [1277, 640], hint: 'something on the little shelf', focus: 2.4,
    text: 'The case is leather, the velvet is blue, and the dent in the velvet is empty. Nothing has been forced. Somebody opened the locked compartment with a key, and then found the little case key under the pillow, where all of dinner had been told it would be. A bottle of sleeping drops stands beside it. The stone was [purloined|purloin] by a person with quiet shoes and good manners.',
    note: 'No force, no noise, and no hurry.' },
  { id: 'receipt', name: 'Jeweller’s receipt', where: 'Compartment Four', at: [1140, 520], hint: 'something in the luggage rack', focus: 2.4,
    text: 'It has been folded into the lining of a hatbox. “Pym & Daughter, Hatton Garden, June 1929. Bought of Mrs. H. Dalgleish: one sapphire. Supplied to the same: one replica in paste, eleven shillings.” The ink has not faded and neither, evidently, has the embarrassment.',
    note: 'There is a [discrepancy] between this jewel and its reputation.' },
  { id: 'notebook', name: 'The Professor’s notebook', where: 'Compartment Three', at: [1072, 640], hint: 'something on the folding table', focus: 2.4,
    text: 'Between a drawing of some sandstone and a recipe for cocoa is a careful sketch of a cut gem, with its angles measured. Beneath it, in pencil, is a single word: “Bubbles.” It is underlined three times and dated yesterday evening, “between the fish and the cheese”.',
    note: 'These are not the notes of somebody who was not looking.' },
  { id: 'table', name: 'Table laid for one', where: 'Dining Car', at: [652, 648], hint: 'something on the dining table', focus: 2.2,
    text: 'This is Captain Tarrant’s table, beside the landward window. The coffee has grown a skin. In the ashtray lie three cigarette ends, gold-tipped and smelling of cloves. Across the aisle, the whole seaward side of the car is shut off: every blind is down, and ice has glued its hem to the sill.',
    note: 'One window looks inland. The rest look at nothing at all.' },
  { id: 'telegram', name: 'Torn telegram', where: 'Dining Car', at: [748, 712], hint: 'something in the waste-paper basket', focus: 2.4,
    text: 'It was torn across twice and dropped in the basket. “H. T. — FOUR HUNDRED DUE WAVERLEY SEVEN SHARP — NO FURTHER GRACE.” It was handed in at King’s Cross ten minutes before departure. The threat is [imminent], and it is perfectly polite. Those are the worst sort.',
    note: 'Seven o’clock is two hours away.' },
  { id: 'cigarette', name: 'Gold-tipped cigarette end', where: 'Sleeping-Car Vestibule', at: [1424, 612], hint: 'something on the window sill', focus: 2.4,
    text: 'A cigarette end with a gold tip lies crushed on the sill of the vestibule window. It is still soft, and it smells of cloves. Beside it somebody has wiped a neat round hole in the frost. Through the hole one can see the snow, and a darkness that must be the sea.',
    note: 'Somebody stood here for long enough to grow bored.' },
  { id: 'saucer', name: 'Saucer of milk', where: 'Guard’s Van', at: [1650, 716], hint: 'something behind the mailbags', focus: 2.4,
    text: 'Behind the mailbags sits a saucer of milk, still faintly warm, beside a single slipper that has been thoroughly chewed. The slipper belongs to the railway company. The teeth do not. Whoever brought the milk was here within the hour, and hoped that the guard would not notice.',
    note: 'The Royal Mail does not, as a rule, drink milk.' },
  { id: 'snow', fact: 'york', name: 'Unbroken snow', where: 'The Viaduct', at: [1494, 786], hint: 'something along the parapet', focus: 2,
    text: 'There is a hundred feet of air on either side, and the snow along the parapet is perfect. Nobody has [disembarked|disembark], and nothing has been thrown. The halt promises to be [protracted], says the driver, who is warming a pie on his shovel. The train had not so much as slowed since York.',
    note: 'The thief is still on board. So, therefore, is the stone.' },
];
export const CLUE = Object.fromEntries(CLUES.map(c => [c.id, c]));

export const FACTS = {
  york: { t: 205, time: '2.05', text: 'The train leaves York. It does not stop again until the snow stops it.', by: 'The driver' },
  blinds: { t: 210, time: '2.10', text: 'Albert Pike lowers every blind on the sea side of the dining car. By a quarter to three they are frozen to the sills, and they have stayed down ever since.', by: 'Albert Pike' },
  draught: { t: 215, time: '2.15', text: 'Mrs. Dalgleish locks the sapphire in its case and takes her sleeping drops.', by: 'Mrs. Dalgleish' },
  away: { t: 410, time: '4.10', text: 'Albert Pike leaves his stool for the guard’s van and stays there for twenty-five minutes. The pass key hangs on its hook.', by: 'Albert Pike' },
  moon: { t: 420, time: '4.20', text: 'The cloud parts, once, for five minutes. A thin red moon comes up over the sea. Then the snow closes in again.', by: 'Professor Vane' },
  claim: { t: 421, time: '4.20', text: 'Captain Tarrant says that he watched the moon rise over the sea from his table.', by: 'Captain Tarrant (claimed)' },
  latch: { t: 425, time: '4.25', text: 'The latch of Compartment Four clicks. There is a light tread, and a smell of cloves.', by: 'Professor Vane' },
  halt: { t: 450, time: '4.50', text: 'The train halts on the viaduct. Mrs. Dalgleish wakes and finds the case empty.', by: 'Mrs. Dalgleish' },
  paste: { t: 901, time: 'Note', text: 'The sapphire is a paste copy worth eleven shillings. Mrs. Dalgleish sold the real one in 1929 and told nobody.', by: 'Broken testimony' },
  knew: { t: 902, time: 'Note', text: 'Professor Vane saw at dinner that the stone was worthless.', by: 'Broken testimony' },
  visited: { t: 903, time: 'Note', text: 'Captain Tarrant was in the sleeping car tonight, and denied it.', by: 'Broken testimony' },
  debt: { t: 904, time: 'Note', text: 'Captain Tarrant must find four hundred pounds by seven o’clock, and denied it.', by: 'Broken testimony' },
  window: { t: 905, time: 'Note', text: 'At 4.20 the moon could be seen from the sleeping car, but not from the dining car.', by: 'Broken testimony' },
};

export const REG = { def: { name: 'Deferential', tint: '#D6E5FF' }, prob: { name: 'Probing', tint: '#FFE066' }, blunt: { name: 'Blunt', tint: '#F8A387' } };

export const SUSPECTS = [
  { id: 'honoria', name: 'Mrs. Honoria Dalgleish', role: 'The owner of the sapphire', where: 'Compartment Four', at: [1198, 668], tint: '#FFDCE6',
    intro: 'Mrs. Dalgleish is magnificently [garrulous]. The whole of the first class already knows about her sister’s knees.',
    topics: [
      { id: 'night', label: 'Her night',
        def: { q: 'I do hope you are not too badly shaken, Mrs. Dalgleish. Would it tire you to tell me about your night?', a: 'Tire me! I put my sapphire in its case at a quarter past two, just after York, and I took my drops, and I slept like a parish council. At ten to five the train stopped with a jolt, and I woke, and the case was empty. My sister will say that she told me so. She did not tell me so. She told me to take the coach.', fact: 'draught', also: 'halt' },
        prob: { q: 'What is the last thing you are certain of before you slept, and the first thing after?', a: 'Certain? At a quarter past two the stone was in the case, the case was locked, and I had taken my drops. At ten to five came the jolt, and the case was empty. In between, I could not swear to my own name.', fact: 'draught', also: 'halt' },
        blunt: { q: 'You slept through a burglary two feet from your head?', a: '*She is [indignant].* I was *medicated*. There is a distinction, and it costs four shillings a bottle.' },
        note: '“The last thing you are certain of” asks for the edges of a gap in somebody’s memory. A witness who cannot describe the gap can usually date it.' },
      { id: 'dinner', label: 'Dinner',
        def: { q: 'I hear that the sapphire was much admired at dinner.', a: 'By everybody! My sister calls it [ostentatious], but my sister wears beads. The dear Captain kissed my hand. The Professor looked at it through a little lens, and then he asked for the mustard.' },
        prob: { q: 'Who at that table knew where you keep the stone, and that you take something to sleep?', a: 'Well… all of them, I suppose. One chats. The Captain was particularly sympathetic. He asked me whether the drops really worked, and I said that he might drive a brass band through the compartment.' },
        blunt: { q: 'You showed a fortune to a table full of strangers.', a: 'What else is one to do with a fortune on a train?' },
        note: '“I hear that…” reports a rumour without owning it. It lets the other person correct the story, or, more often, improve it.' },
      { id: 'stone', label: 'The sapphire', need: 'receipt',
        def: { q: 'Such a stone must have a remarkable history.', a: 'Oh, remarkable! My grandmother, an ambassador, and a misunderstanding about a horse. It changes a little each time I tell it.' },
        prob: { q: 'When was it last valued, and by whom?', a: '*For the first time tonight, she is brief.* Some little shop in Hatton Garden. I forget the year.' },
        blunt: { q: 'Is it insured?', a: 'That is a vulgar question, and the answer is in my other handbag.' },
        note: 'Notice what the probing question does not say. It never doubts the stone; it only asks for a date and a name, which are harder to be charming about.' },
    ],
    testimony: [
      'I locked the sapphire in its case at a quarter past two and took my drops directly afterwards.',
      'I woke when the train stopped, at ten to five, and found the case empty.',
      'The stone is perfectly genuine, and has never once left my family.',
      'I told anybody who would listen where I kept the key, which I now see was unwise.',
    ],
    breaks: [{ s: 2, clues: ['receipt'], id: 'honoria', facts: ['paste'], react: 'Oh, do put it away. Yes. It is paste. The real one went to Hatton Garden two summers ago, and came back as a new roof for the cottage hospital. *She looks at her hands.* One can’t tell people that one is a [counterfeit] heiress. They stop passing the salt. But I have never claimed a penny for it, and I never shall.', after: 'It was vanity, then, and a roof. Keeping quiet about it is hardly [tantamount] to theft. It does mean that somebody on this train has stolen eleven shillings’ worth of glass.' }],
    miss: '“How fascinating,” says Mrs. Dalgleish. “My sister had one just like that.”' },

  { id: 'lionel', name: 'Professor Lionel Vane', role: 'The geologist next door', where: 'Compartment Three', at: [1008, 668], tint: '#D7F0C2',
    intro: '[Erudite|erudite], gentle and slightly dusty, Professor Vane apologises to a suitcase for stepping round it.',
    topics: [
      { id: 'night', label: 'His night',
        def: { q: 'I imagine that you keep late hours, Professor. Was it a productive night?', a: 'Tolerably, thank you. I am [nocturnal], I’m afraid, like the badger. I was writing about sandstone until the train stopped, and for some minutes afterwards, before I noticed.' },
        prob: { q: 'You were awake beside this window all night. What did you see through it, and when?', a: 'Snow, all the way from York. Then, at twenty past four, the cloud parted and a thin moon came up out of the sea. It was a remarkable red; I had [hitherto] seen that only in Egypt. It lasted five minutes at the most. After that there was nothing but snow. I made a note of the time.', fact: 'moon' },
        blunt: { q: 'So nobody can vouch for you.', a: 'Only the moon, and I gather that she can’t be made to testify.' },
        note: '“What did you see, and when?” sounds dull. Dull questions are useful: nobody thinks to prepare for them.' },
      { id: 'nextdoor', label: 'The compartment next door',
        def: { q: 'These partitions look rather thin. I hope you were not disturbed?', a: 'Mrs. Dalgleish snores, but with great regularity. I found that I was punctuating to it.' },
        prob: { q: 'After the moon had gone, what did you hear from Compartment Four?', a: 'The latch. That would have been at twenty-five past four. Then I heard a light tread, and there was, of all things, a smell of cloves. I supposed that somebody had toothache.', fact: 'latch' },
        blunt: { q: 'You heard an intruder, and you did nothing?', a: 'I turned a page. I have been reproaching myself ever since.' },
        note: '“Rather thin” is an understatement that offers a complaint for the other person to agree with. Politeness, here, is an invitation to grumble.' },
      { id: 'gem', label: 'The sketch', need: 'notebook',
        def: { q: 'As a geologist, you must have been delighted to see such a stone.', a: 'It was very… blue.' },
        prob: { q: 'What precisely did your lens show you at dinner?', a: 'Ah. One sees so little by the light of a dining car. I should prefer not to commit myself. *He commits himself, instead, to polishing his spectacles.*' },
        blunt: { q: 'You wanted that sapphire.', a: 'My dear Detective, I want a *quarry*.' },
        note: '“I should prefer not to commit myself” is an academic’s way of saying “I know, and I wish you had not asked.”' },
    ],
    testimony: [
      'I was awake in my compartment from York until the train stopped.',
      'I gave the lady’s jewel no more than a passing glance.',
      'I have owned one hammer, one lens and no jewellery in the whole of my life.',
      'I rang once for cocoa, before York, and it was excellent.',
    ],
    breaks: [{ s: 1, clues: ['notebook'], id: 'lionel', facts: ['knew'], react: 'Yes, I looked. It is paste. There are tiny bubbles in it, as there are in soda water, and nature does not trouble with bubbles. I knew before we had reached the cheese. She was so very happy showing it to us. I could think of no kind way to say it, and so I asked for the mustard.', after: 'One can hardly hold a man [culpable] for stealing what he alone knew to be worthless.' }],
    miss: 'The Professor examines the exhibit through his lens, and hands it back. “Most interesting. Not, I think, for the reason you hope.”' },

  { id: 'albert', name: 'Albert Pike', role: 'The sleeping-car attendant', where: 'Sleeping-Car Vestibule', at: [1356, 668], tint: '#D6E5FF',
    intro: 'Albert Pike is nineteen, and so [obsequious] that he has brushed your hat twice. You are not wearing it.',
    topics: [
      { id: 'post', label: 'His post',
        def: { q: 'You have had a wretched night, Mr. Pike. However do you stay awake?', a: 'That’s very good of you, I’m sure. It’s cocoa, mostly. It’s a long [vigil], but somebody has to be on the stool.' },
        prob: { q: 'At which moments, however brief, was that stool empty?', a: 'Empty? Well, there’s always boots to see to. And lamps. *His ears turn pink.* I wouldn’t say empty. I’d say I was… [intermittent].' },
        blunt: { q: 'You fell asleep, didn’t you?', a: 'Never! You can ask the… no. No, you can’t ask anybody. But never.' },
        note: '“However brief” closes a loophole in advance. Without it, a truthful witness can answer “I never left” and mean “not for long”.' },
      { id: 'dining', label: 'The dining car',
        def: { q: 'I expect that the dining car falls to you as well, at this hour?', a: 'After York it does, when the steward turns in. There’s only been the Captain. He gave up his berth to a lady with a cough. He has lovely manners. He tips in advance.' },
        prob: { q: 'What did you do in the dining car after York, step by step?', a: 'I cleared the cups, and I banked the stove. Then I did the blinds. I pulled down every one on the sea side at ten past two, because of the draught. By a quarter to three they’d frozen to the sills; I tried one, and I nearly lost a fingernail. They’ve been down ever since.', fact: 'blinds' },
        blunt: { q: 'You left a stranger alone in there all night?', a: 'He’s a *captain*, though.' },
        note: '“Falls to you” is a tactful idiom for duty. It suggests that a burden has landed on somebody, not that they are being checked.' },
      { id: 'key', label: 'The pass key', need: 'jewelcase',
        def: { q: 'Might I ask where the pass key is kept?', a: 'On the hook by my stool. It’s regulations. It’s always there when I’m there.' },
        prob: { q: 'And when you are not there?', a: '…It’s still there. That’s the trouble with a hook.' },
        blunt: { q: 'Did you unlock Compartment Four?', a: 'I don’t even like *knocking*.' },
        note: 'The probing question here is six words long. After a careful answer, a short follow-up on its weakest word is often all you need.' },
    ],
    testimony: [
      'The train has not stopped, nor has a door been opened to the line, since we left York.',
      'From three o’clock until the train stopped, I never once left my stool.',
      'The pass key was on its hook when I looked at ten to five.',
      'The Captain was the only passenger sitting up in the dining car.',
    ],
    breaks: [{ s: 1, clues: ['saucer'], id: 'albert', facts: ['away'], react: 'He’s called Biscuit. *Albert looks thoroughly [sheepish].* He’s eleven weeks old, he isn’t on the [itinerary], and a dog ticket’s more than I’ve got. I took him some milk at ten past four, and I stopped till twenty-five to five because he cried. The key was on its hook the whole time. Anybody could have borrowed it.', after: 'A [surreptitious] puppy. It is a breach of the by-laws, and quite possibly the most honest secret on the train.' }],
    miss: 'Albert looks at the exhibit, and then at you, and offers to polish it.' },

  { id: 'hugo', name: 'Captain Hugo Tarrant', role: 'The gentleman without a berth', where: 'Dining Car', at: [566, 668], tint: '#FFF0AE',
    intro: 'The [debonair] Captain Tarrant offers you the better chair and a gold-tipped cigarette, and contrives to look as though neither of you were being questioned.',
    topics: [
      { id: 'night', label: 'His night',
        def: { q: 'It was gallant of you to give up your berth, Captain. I hope the night was not too uncomfortable?', a: 'One has slept in worse places, and paid more for them. I had coffee and my own company. I have no complaint to make of either.' },
        prob: { q: 'What did you do after York, and what could you see while you did it?', a: 'Do? I sat. This table and this chair, from York until the wretched thing stopped. And, since you ask, at twenty past four I watched the moon come up over the sea. It was thin, and quite red. One was glad to have stayed awake.', fact: 'claim' },
        blunt: { q: 'Nobody can vouch for you at all.', a: 'How restful you make it sound.' },
        note: 'Open questions about what a person could see, hear or smell produce small, unplanned details. A rehearsed story is usually thin on weather.' },
      { id: 'lady', label: 'Mrs. Dalgleish',
        def: { q: 'Mrs. Dalgleish speaks very warmly of you.', a: 'The dear woman. I listened, that’s all. It is the cheapest present there is.' },
        prob: { q: 'I understand that sleeping drops were discussed at dinner. Who raised the subject?', a: 'Did somebody? I sleep badly. *He is perfectly [nonchalant], and perfectly ready.* One compares remedies.' },
        blunt: { q: 'You had your eye on that stone from the soup onwards.', a: 'The soup, Detective, left one no strength for crime.' },
        note: '“Were discussed” is a passive with a purpose: it leaves out who did the discussing, so that he must decide whether to supply the name.' },
      { id: 'wire', label: 'The telegram', need: 'telegram',
        def: { q: 'Forgive me, but telegrams do so often bring bad news.', a: 'They do, don’t they? I expect this one brought somebody else’s. Dining cars are full of other people’s paper.' },
        prob: { q: 'Which of the passengers in this car tonight has the initials H. T.?', a: '*The smile arrives a moment late.* It is a common enough pair of letters. I believe there are several of us in the telephone book.' },
        blunt: { q: 'You are penniless.', a: 'I am *between dividends*.' },
        note: 'Everybody knows the answer to this probing question. Asking it anyway makes him say it, or be heard not saying it.' },
    ],
    testimony: [
      'I gave up my berth at King’s Cross, and have not set foot in the sleeping car since.',
      'I am perfectly [solvent], and [beholden] to nobody for so much as a penny.',
      'At twenty past four I was sitting at this very table, quite alone, watching the moon come up over the sea.',
      'I ordered coffee just before York, and I let it go cold.',
    ],
    breaks: [
      { s: 0, clues: ['cigarette'], id: 'hugo-cigarette', facts: ['visited'], react: 'My brand, I grant you. No doubt some fellow cadged one. *You observe that the end is still soft, and that nobody else on this train was awake and smoking cloves.* …Then I dare say I stretched my legs. [Inadvertently|inadvertently], as it were. One carriage looks so very like another.', after: 'One of them has beds in it.' },
      { s: 1, clues: ['telegram'], id: 'hugo-telegram', facts: ['debt'], react: 'Four hundred pounds is not a debt. It is a misunderstanding between gentlemen. *He folds the pieces into quarters, and then into eighths.* I was to settle it at Waverley, at seven. Being hard up is not evidence, Detective. In my case it is merely Tuesday.', after: 'That much is fair. An empty pocket proves nothing. An empty pocket, denied, is rather more interesting.' },
      { s: 2, clues: ['table'], id: 'hugo-master', master: true, needs: ['blinds', 'moon'], facts: ['window'],
        hint: '“A moon is a moon,” says the Captain. “I looked up, and there she was.” He waves a hand at the nearest blind. Was it already down at twenty past four? And was there truly a moon to be seen? One person lowered those blinds, and another sat awake at a window all night. Go and probe Albert Pike and Professor Vane.',
        react: 'Why, I simply looked out of the… *He looks across the aisle. Every blind on the sea side has been frozen shut since a quarter to three, and his own window faces the land.* …I may have glimpsed it in passing. *In passing where? There was a moon for five minutes tonight, and not one of them could be seen from this table. He did not [fabricate] it. He really saw it, while he stood in the vestibule and waited for his moment.*', after: 'Captain Tarrant puts out his cigarette with great care. “How very stupid,” he says pleasantly, “to have been moved by a view.”' },
    ],
    miss: 'The Captain gives the exhibit his full and courteous attention. “Charming. Is it for sale?”' },
];
export const SUSPECT = Object.fromEntries(SUSPECTS.map(s => [s.id, s]));

export const ACCUSE = [
  { id: 'who', head: 'Who', q: 'Who took the sapphire?', a: 'hugo', opts: SUSPECTS.map(s => [s.id, s.name]) },
  { id: 'how', head: 'How', q: 'What broke the thief’s alibi?', a: 'view', opts: [
    ['milk', 'The milk in the van was still warm, so they had left the post that they swore they had kept.'],
    ['view', 'They described a true moonrise that nobody could have seen from the place where they claimed to be.'],
    ['tracks', 'There were fresh tracks in the snow on the parapet, leading from one carriage to the next.'],
    ['sketch', 'They had measured the stone at dinner, and said that they had scarcely looked at it.'],
  ] },
  { id: 'why', head: 'Why', q: 'And what was it for?', a: 'debt', opts: [
    ['insure', 'To claim the insurance on a stone that had already been sold.'],
    ['science', 'To study it at leisure, and publish the result.'],
    ['ticket', 'To pay for a small stowaway in the guard’s van.'],
    ['debt', 'To meet a debt that fell due on the platform at Waverley.'],
  ] },
];
export const WRONG = [
  'Somebody stirs their tea. None of the three parts of your account will stand.',
  'The lamp flickers, tactfully. One part of your account holds; two do not.',
  'You are very nearly in the station. Two parts hold, and the third has missed the train.',
];

export const EPILOGUE = [
  'For a while there is only the sound of the stove.',
  '“It was the boy’s fault, really,” says Captain Tarrant. “He walked straight past me with a saucer of milk, looking so [surreptitious] that I thought it was a trap. Then I saw the key on its hook.” He had stood in the vestibule for a quarter of an hour, smoking, and making sure. “And then the cloud opened. I had not seen a moonrise since I was a decent sort of man. I’m afraid I stopped and looked.”',
  'He reaches for the sugar basin, tips out the lumps, and sets the sapphire on the cloth among them. It is very blue. “Four hundred pounds,” he says. “It ought to fetch twice that.”',
  'Nobody wants to tell him. It is Mrs. Dalgleish, in the end, who leans across and pats his sleeve. “Eleven shillings, dear,” she says. “I have the receipt.” The Captain looks at the stone for a long moment, and then he begins, quite helplessly, to laugh.',
  'He is not, it emerges, a captain. He was never [solvent] either, and his [itinerary] now includes a police station. He goes to it with a [nonchalant] wave, in borrowed gloves. Professor Vane asks Mrs. Dalgleish whether he might write a short paper on the hospital roof. She says that nobody has ever put it so beautifully.',
  'At twenty past seven the line is clear. The sleeper crosses the river in the first of the sun, with the sea wide awake on the right-hand side, and every blind in the dining car thrown up to look at it. Albert Pike brings round the tea. Behind him, on a length of official string and in full view of everybody, walks Biscuit, whose ticket has been paid for by the first class.',
];
export const RANKS = [
  [90, 'Superintendent of the Line', 'Nothing got past you, including the scenery.'],
  [72, 'Railway Detective', 'You arrived in good order, a few minutes behind time.'],
  [50, 'Ticket Inspector', 'You looked at everybody twice, and it paid off.'],
  [0, 'Passenger, Third Class', 'You reached the right station by way of several others.'],
];

export const QUIZ = [
  { a: 'surreptitious', o: ['surreptitious', 'garrulous', 'imminent', 'solvent'], s: 'With a ___ glance down the corridor, Albert slipped the saucer under his jacket.', why: 'Done secretly, in the hope that nobody notices. It collocates with glance.' },
  { a: 'solvent', o: ['indignant', 'erudite', 'solvent', 'culpable'], s: 'A man who is truly ___ does not receive telegrams of that kind.', why: 'Able to pay what he owes. The Captain claimed it, and the basket disagreed.' },
  { a: 'tantamount', o: ['beholden', 'tantamount', 'intermittent', 'counterfeit'], s: 'To describe that moon was ___ to admitting that he had been in the sleeping car.', why: 'Equal in effect, and followed by “to”. “Beholden” also takes “to”, but only of a person who owes something.' },
  { a: 'discrepancy', o: ['vigil', 'itinerary', 'discrepancy', 'counterfeit'], s: 'There was a ___ between what the Captain saw and where he said that he was sitting.', why: 'A difference between two things that ought to agree: a discrepancy between A and B.' },
  { a: 'inadvertently', o: ['hitherto', 'inadvertently', 'intermittent', 'nocturnal'], s: 'The thief gave himself away ___, by being honest about the scenery.', why: 'Without intending to. “Hitherto” is an adverb too, but it means “until now”.' },
  { a: 'garrulous', o: ['garrulous', 'nonchalant', 'sheepish', 'erudite'], s: 'The ___ Mrs. Dalgleish had told four strangers where to find the key.', why: 'Talking a great deal, and about everything.' },
  { a: 'hitherto', o: ['inadvertently', 'hitherto', 'imminent', 'protracted'], s: 'The receipt revealed a ___ unsuspected side to the lady’s character.', why: 'Until that time. It often stands before “unknown”, “unseen” or “unsuspected”.' },
  { a: 'beholden', o: ['tantamount', 'culpable', 'beholden', 'solvent'], s: 'She bought her own ticket, so as to be ___ to nobody.', why: 'Owing somebody something. It is never used before a noun.' },
  { a: 'protracted', o: ['protracted', 'surreptitious', 'imminent', 'debonair'], s: 'What was announced as a short delay became a ___ one, and the pie was shared out.', why: 'Lasting longer than anyone would wish.' },
  { a: 'culpable', o: ['ostentatious', 'culpable', 'obsequious', 'nocturnal'], s: 'Albert had been careless with the key, but nobody held him ___ for the theft.', why: 'Deserving blame. “To hold somebody culpable” is the usual pattern.' },
  { a: 'fabricate', o: ['purloin', 'disembark', 'fabricate', 'counterfeit'], s: 'The Captain did not ___ the moonrise. That was precisely his mistake.', why: 'To invent in order to deceive. “Counterfeit” is used of objects, such as money or jewels.' },
  { a: 'imminent', o: ['intermittent', 'hitherto', 'nocturnal', 'imminent'], s: 'With seven o’clock ___, the Captain had run out of polite excuses.', why: 'About to happen, and usually unwelcome.' },
];
