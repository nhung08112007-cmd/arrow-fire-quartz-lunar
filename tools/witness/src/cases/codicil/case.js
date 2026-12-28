/* The script. [word] marks a lexicon entry; [shown text|id] when the form differs. */

/* Solution data the engine needs: the break that decides the case, who did it, the last page's title. */
export const MASTER = 'clara-master', CULPRIT = 'clara', CODA = 'What the paper knew';

/* Wording that belongs to this case, used by the shared screens. */
export const UI = {
  enter: 'Enter Briarwood Hall', back: 'Return to Briarwood Hall', arrive: 'A wet night at Briarwood Hall', again: 'Walk the estate again', whole: 'See the whole estate',
  search: 'Search the estate first.', bare: 'No exhibits yet. The estate is full of things that are not quite where they should be.',
  early: 'The parlour is not ready', summons: 'The Parlour Summons', scene: 'Four chairs, one fire, and a clock that everybody can hear. State your case.', solve: 'Call them into the parlour.',
  half: 'p.m.', focus: [890, 620],
};
/* Nudges, in order, for facts the player still lacks. */
export const NUDGES = [
  ['paperweight', 'Something on the study desk is broken. Somebody who visited that desk tonight would know when it broke, if you asked them closely.'],
  ['cuff', 'The landing has an excellent view of the passage door. Its occupant may need encouraging, not flattering.'],
];

export const INTRO = 'Yorkshire, November 1928. It has rained on Briarwood Hall since tea. At a quarter past ten the telephone goes dead, and Lord Alistair Vance, lately of the High Court, is found lifeless across his study desk beside a half-empty glass of Madeira. The footbridge is down; nobody can leave, and nobody can be sent for. You came for the trout. You had better stay for the inquest.';

export const CLUES = [
  {
    id: 'glass', name: 'Half-drunk glass of Madeira', where: 'The Study', at: [1062, 494], hint: 'something on the study desk', focus: 2.4,
    text: 'The wine is good and the smell is wrong: something bitter and green lies beneath the sweetness. Monkshood, which chemists call aconite. A man who swallowed it would collapse within five minutes. The study door, moreover, was locked from the outside, and its brass key was left neatly on the hall tray. Somebody wished the room to look undisturbed: a small, tidy piece of [subterfuge].',
    note: 'A dead man does not lock himself in from the corridor.',
  },
  {
    id: 'blotter', name: 'Desk blotter & typed sheet', where: 'The Study', at: [936, 498], hint: 'something else on the study desk', focus: 2.4,
    text: 'A freshly typed [codicil], unsigned, lies square upon the blotter. Directly on top of it sits a heavy amber glass paperweight, split by a fresh and jagged crack. In the bottom right-hand corner of the page is a neat ring of Madeira, the width of a wine glass. The paper itself is crisp and perfectly flat: no fold, no scuff, not a grain of dust.',
    note: 'Sheet below, paperweight above, ring of wine in the corner.',
  },
  {
    id: 'monkshood', name: 'Snapped monkshood stem', where: 'Glass Conservatory', at: [1398, 780], hint: 'something among the flowerpots', focus: 2.4,
    text: 'Behind the orchids stands a pot of monkshood, hooded and violet, and poisonous from root to petal. One stem has been snapped so recently that the break is still wet. Whoever did it was in a hurry: dark, damp [loam] has spilled across the tiles, and nobody has swept it up.',
    note: 'The soil is greenhouse soil: nearly black, and sticky as cake.',
  },
  {
    id: 'letters', name: 'Charred letters in the stove', where: 'Glass Conservatory', at: [1190, 782], hint: 'something about the stove', focus: 2.4,
    text: 'The ash is warm, and too pale for coal. One corner has escaped the fire: thick cream paper, violet ink, a trace of expensive scent, and the French for “until Thursday”. An [illicit] correspondence, by the look of it, and an unhurried bonfire.',
    note: 'Somebody in this house is anxious not to be read.',
  },
  {
    id: 'specks', name: 'Damp specks of soil', where: 'Side Corridor', at: [1066, 836], hint: 'something on the corridor floor', focus: 2.6,
    text: 'Three flakes of dark greenhouse [loam], each no bigger than a lentil, lie along the floorboards. They lead from the conservatory towards the secretary’s parlour, and they are still damp. The connection may look [tenuous], but soil does not walk.',
    note: 'Dry earth brushes off. This has not had time to dry.',
  },
  {
    id: 'clipping', name: 'Yorkshire Gazette, 1918', where: 'Secretary’s Parlour', at: [808, 822], hint: 'something in the typewriter case', focus: 2.6,
    text: 'Beneath a sheaf of carbon paper in the typewriter case, folded very small and refolded very often: “Judge Vance hands down [draconian] sentence to clerk Thomas Ashworth — family left [destitute] amid cries of a [miscarriage of justice|miscarriage].”',
    note: 'Ten years old, and handled more than most prayer books.',
  },
  {
    id: 'bridge', fact: 'bridge', name: 'Washed-out footbridge', where: 'Estate Grounds', at: [1604, 884], hint: 'something down at the brook', focus: 2,
    text: 'Briar Brook swept away the central arch at about ten past nine; the kitchen clock stopped at the thump. Constable Hobb, marooned on the far bank with his bicycle, can offer only a [perfunctory] wave. There are no footprints on this side. Nobody came in from outside, and nobody has gone out.',
    note: 'Whoever did this has been indoors all along.',
  },
];
export const CLUE = Object.fromEntries(CLUES.map(c => [c.id, c]));

/* Timeline facts. `t` sorts them. */
export const FACTS = {
  bridge: { t: 2110, time: '9.10', text: 'The footbridge falls. The house is cut off.', by: 'The brook' },
  cuff: { t: 2120, time: '9.20', text: 'Miss Ashworth hurries out of the conservatory passage with dark flecks of soil on her white cuff.', by: 'Arthur Pendelton' },
  door: { t: 2130, time: '9.30', text: 'The conservatory side door, shut at nine, is found standing slightly ajar.', by: 'Lady Eleanor' },
  burned: { t: 2135, time: '9.35', text: 'Lady Eleanor burns private letters from Paris in the conservatory stove.', by: 'Lady Eleanor' },
  paperweight: { t: 2142, time: '9.42', text: 'Dr. Croft slams the desk and cracks the amber paperweight. The blotter is bare: there is no sheet upon it.', by: 'Dr. Croft' },
  croftleft: { t: 2145, time: '9.45', text: 'Dr. Croft leaves the study. Lord Alistair is alive, and furious.', by: 'Dr. Croft' },
  spectral: { t: 2146, time: '9.45', text: 'Dr. Croft bolts past the landing looking spectral, with Lord Alistair still bellowing after him.', by: 'Arthur Pendelton' },
  lights: { t: 2150, time: '9.50', text: 'The lights fail for some five minutes. Somebody climbs the stairs in the dark with a light, sure step.', by: 'Arthur Pendelton' },
  slip: { t: 2155, time: '9.55', text: 'Miss Ashworth says that she slipped the typed sheet beneath the locked study door.', by: 'Clara Ashworth (claimed)' },
  five: { t: 2216, time: 'Note', text: 'Aconite fells a man within five minutes. He could not have tidied his desk or locked a door.', by: 'Dr. Croft' },
  inhouse: { t: 2217, time: 'Note', text: 'Miss Ashworth was in the conservatory this evening, and denied it.', by: 'Broken testimony' },
  father: { t: 2218, time: 'Note', text: 'Thomas Ashworth, sentenced by Lord Alistair in 1918, was Miss Ashworth’s father.', by: 'Broken testimony' },
  neverdoor: { t: 2219, time: 'Note', text: 'The codicil never passed beneath a door. Someone laid it under the cracked paperweight by hand, after 9.45.', by: 'Broken testimony' },
};

export const REG = {
  def: { name: 'Deferential', tint: '#D6E5FF' },
  prob: { name: 'Probing', tint: '#FFE066' },
  blunt: { name: 'Blunt', tint: '#F8A387' },
};

export const SUSPECTS = [
  {
    id: 'eleanor', name: 'Lady Eleanor Vance', role: 'The estranged wife', where: 'Glass Conservatory', at: [1290, 770], tint: '#E6D8FF',
    intro: '[Reticent|reticent] by habit and by upbringing, Lady Eleanor waters an orchid that has clearly been watered already.',
    topics: [
      {
        id: 'evening', label: 'Her evening',
        def: { q: 'Forgive the intrusion, Lady Eleanor. Might I ask, in your own time, how you passed the evening?', a: 'You may ask. I dined on a tray upstairs and came down at twenty-five past nine. Orchids never enquire how one is feeling. There was a draught, I remember. At half past, I found the side door standing a little ajar, though I had shut it myself at nine.', fact: 'door' },
        prob: { q: 'You know this room better than anybody. What was out of its usual place tonight?', a: 'The side door, since you ask properly. I shut it at nine; at half past it stood an inch ajar. I never leave it so. The frost would murder the orchids.', fact: 'door' },
        blunt: { q: 'You were alone, with no witness. Where were you?', a: 'I was married to a judge for twenty-six years. I know precisely how little I am obliged to tell you.' },
        note: '“Might I ask, in your own time…” stacks a modal verb and an adverbial to give the listener room to refuse. Reserved speakers tend to repay it.',
      },
      {
        id: 'marriage', label: 'Her marriage',
        def: { q: 'I am so very sorry for your loss. Were you and Lord Alistair close?', a: 'How kind. We were courteous. We have kept separate wings since the spring, and corresponded chiefly about coal.' },
        prob: { q: 'You speak of him with great composure. How long had you been estranged?', a: 'Six years. He could be [draconian] about the marmalade, let alone the law. What I feel is not grief, Detective. I believe it is quiet.' },
        blunt: { q: 'You loathed him, didn’t you?', a: 'Loathing requires attention. I had orchids.' },
        note: 'The probing question opens with an observation and only then asks. The blunt one uses a question tag, “didn’t you?”, which invites denial rather than detail.',
      },
      {
        id: 'stove', label: 'The stove', need: 'letters',
        def: { q: 'It is wonderfully warm in here. Has the stove been lit for long?', a: 'Since October. Orchids feel the cold, even when people do not.' },
        prob: { q: 'That ash is rather pale for coal. What else has the stove been given tonight?', a: 'Oh, household papers. One tidies, in November. I should call it a perfectly ordinary fire. *Her answer is [evasive], and she knows that you know it.*' },
        blunt: { q: 'What did you burn?', a: 'Coal. Will there be anything else?' },
        note: '“Rather pale for coal” is understatement. British English often lets “rather”, “a little” or “not quite” carry an accusation.',
      },
    ],
    testimony: [
      'I came down to the conservatory at twenty-five past nine and stayed until the alarm was raised.',
      'My husband and I had not exchanged a civil word since Michaelmas.',
      'The stove has had nothing but coal in it all evening.',
      'I heard no one pass, though the rain on the glass was very loud.',
    ],
    breaks: [
      { s: 2, clues: ['letters'], id: 'eleanor', facts: ['burned', 'door'], react: 'They were from Paris. From a friend. [illicit|illicit] is the word my husband would have used; he did enjoy an adjective. I burned them at twenty-five to ten because I was tired of being afraid of a drawer. That is my whole crime. And since you collect small things: I shut the side door at nine, and at half past it was ajar.', after: 'A secret, certainly. Whether it is *the* secret or merely a [red herring|redherring] is another matter.' },
    ],
    miss: 'Lady Eleanor turns a flowerpot a quarter of an inch. “I am sure that seemed very telling upstairs.”',
  },
  {
    id: 'croft', name: 'Dr. Julian Croft', role: 'The family physician', where: 'Grand Hall', at: [664, 786], tint: '#D6E5FF',
    intro: 'Dr. Croft advances with an [unctuous] smile and both hands extended, as though you were the one who had been taken ill.',
    topics: [
      {
        id: 'evening', label: 'His evening',
        def: { q: 'Doctor, I should be grateful for your recollections. How did the evening run?', a: 'My dear Detective, how very civilised of you. I looked in on Lord Alistair, as a friend and physician should, and then took a little air in the porch. A tragedy. A great, great loss to the bench.' },
        prob: { q: 'When exactly did you enter the study, and when exactly did you leave it?', a: 'I went in at twenty-five to ten, or thereabouts. I left at a quarter to; the hall clock was striking. He was alive and, if I may say so, in robust voice. I stood in the porch until ten.', fact: 'croftleft' },
        blunt: { q: 'You were the last person to see him alive.', a: 'I was the last to *admit* it, dear Detective, which is hardly the same thing.' },
        note: 'Repeating “exactly” narrows the question until “thereabouts” sounds like an admission. Probing questions tend to ask when, how and what, rather than why.',
      },
      {
        id: 'interview', label: 'His talk with the judge',
        def: { q: 'I gather that you and Lord Alistair were the oldest of friends?', a: 'The warmest! We spoke of my little charitable trust. He took a most… sustained interest.' },
        prob: { q: 'Friendly talk seldom carries through an oak door. What happened at that desk?', a: 'Ah. Very well: it became [acrimonious]. The trust is temporarily short of funds, and he called me a thief. That was at 9.42. I had my watch out, hoping for a reason to go. I brought my fist down on the desk, the amber paperweight jumped off its stand, and it split clean across. I set it back on the blotter. Quite a bare blotter: not a paper on it. Three minutes later I left, with the old man roaring.', fact: 'paperweight', also: 'croftleft' },
        blunt: { q: 'You owed that trust money. You had every reason to want him silent.', a: 'Owing money is not yet a capital offence, or they should have to hang half the county.' },
        note: '“I gather that…” presents gossip as neutral knowledge. “Seldom carries” makes a general remark do the work of a particular accusation.',
      },
      {
        id: 'medical', label: 'His medical opinion', need: 'glass',
        def: { q: 'Might I prevail upon you, as a physician, to consider the glass?', a: 'With [alacrity]! *He sniffs, and for once stops smiling.* Bitter. Herbal. That is not the Madeira. I should keep it well away from the cat.' },
        prob: { q: 'If it is monkshood, how quickly would it act, and what could he have done afterwards?', a: 'Numb lips first; then collapse, within five minutes. Afterwards, nothing. He could not have risen, or tidied his desk, or locked a door.', fact: 'five' },
        blunt: { q: 'You carry a bag full of poisons.', a: 'Every bottle numbered. Do count them. I should be obliged if you would count them *loudly*.' },
        note: '“Might I prevail upon you to…” is a very formal request for a favour. It flatters, which is why it works on Dr. Croft.',
      },
    ],
    testimony: [
      'I went in to Lord Alistair at about twenty-five to ten and left him at a quarter to.',
      'Our conversation was cordial from first to last, and nothing in that room was disturbed.',
      'When I closed the door behind me he was alive and in excellent voice.',
      'I took the air in the porch until ten, and have touched neither the key nor the tray.',
    ],
    breaks: [
      { s: 1, clues: ['blotter'], id: 'croft', facts: ['paperweight', 'croftleft'], react: 'The paperweight! *He is, for the first time, visibly [disconcerted].* It was I. At 9.42 he called me a thief, and I struck the desk; it jumped, and it split. But I put it back upon a bare blotter, Detective. There was no paper there of any kind. I would swear to that, and I do not swear to much.', after: '“Cordial” was [disingenuous], to say the least. The hour, however, is worth writing down.' },
    ],
    miss: 'Dr. Croft pats your sleeve. “A most ingenious thought. Do sit down; you look tired.”',
  },
  {
    id: 'arthur', name: 'Arthur Pendelton', role: 'The bohemian nephew', where: 'Upstairs Landing', at: [676, 540], tint: '#FFF0AE',
    intro: 'Arthur is [impecunious], cheerful and covered in charcoal. He has drawn the storm four times and the cat eleven.',
    topics: [
      {
        id: 'landing', label: 'His view from the landing',
        def: { q: 'I have heard your sketches praised. Might I see what you were working on?', a: 'Have you? By whom? Oh, you’re being kind. It’s the storm through the landing window, a quarter past nine to a quarter past ten. Mostly it’s a smudge.' },
        prob: { q: 'You can see the passage door from up here. Who used it, and what struck you about them?', a: 'Only Clara. Miss Ashworth. At twenty past nine she came hurrying out of the conservatory passage, and she never hurries. There were dark flecks of soil on her cuff. That cuff, starched like a wedding cake! I’d have drawn it, if I’d had the right black.', fact: 'cuff' },
        blunt: { q: 'So you were spying on the household.', a: 'I was *drawing*. It’s exactly like spying, except that nobody pays you.' },
        note: '“What struck you about them?” asks for an impression, not a verdict. Witnesses often give away more detail when they are not asked to judge.',
      },
      {
        id: 'doctor', label: 'The doctor',
        def: { q: 'Did Dr. Croft seem quite himself this evening?', a: 'Julian? Smooth as butter at dinner. He had two helpings of trifle and forgave everybody.' },
        prob: { q: 'Describe Dr. Croft’s face as he left the study.', a: 'White as a plate. Positively [spectral]. He shot past me at a quarter to ten and took the stairs two at a time, and Uncle was still bellowing behind him. So the old man was very much alive. I’d [corroborate] that before any bench you like.', fact: 'spectral' },
        blunt: { q: 'Are you covering for the doctor?', a: 'Whatever for? He’s never lent me a bean.' },
        note: '“Quite himself” is an idiom: “not quite himself” politely covers illness, drink and guilt.',
      },
      {
        id: 'money', label: 'Money, and the hour after',
        def: { q: 'I imagine an artist’s life has its lean seasons.', a: 'Lean! “[Impecunious|impecunious]” is the only long word my uncle ever gave me for nothing.' },
        prob: { q: 'He refused you money, I gather. And after a quarter to ten, what did you hear?', a: 'He refused me weekly; one grew fond of it. After that… the lights went, at ten to ten, for five minutes or so. Somebody came up the stairs in the dark. A light step, very sure of the way. I took it for the cat.', fact: 'lights' },
        blunt: { q: 'You stood to inherit. Did you kill him?', a: 'I can’t kill a moth. And I inherit his umbrella. He used to remind me of it on Sundays.' },
        note: 'Statements can act as questions. “I imagine…” and “I gather…” invite correction, which is often the quickest way to a fact.',
      },
    ],
    testimony: [
      'I was on this landing from a quarter past nine until a quarter past ten, drawing the storm.',
      'Dr. Croft came out of the study at a quarter to ten looking like his own ghost.',
      'Not a soul used the passage below me; I should have noticed.',
      'My uncle had refused me money, exactly as he did every week.',
    ],
    breaks: [
      { s: 2, clues: ['specks'], id: 'arthur', facts: ['cuff'], react: 'Oh, hang it. All right. I didn’t care to say it, because she’s the only person here who reads my captions. It was Clara. Twenty past nine, out of the conservatory passage, hurrying, with black soil on her cuff. There’s sure to be a perfectly dull reason.', after: 'Loyal, and unhelpful. A lie told to shield somebody may [exculpate] the liar without exculpating the friend.' },
    ],
    miss: 'Arthur squints at the exhibit. “Lovely shape. No idea what you’re driving at.”',
  },
  {
    id: 'clara', name: 'Clara Ashworth', role: 'The personal secretary', where: 'Secretary’s Parlour', at: [890, 762], tint: '#D7F0C2',
    intro: '[Fastidious|fastidious] to the last paper-clip, Miss Ashworth squares a stack of envelopes before she looks up.',
    topics: [
      {
        id: 'evening', label: 'Her evening',
        def: { q: 'Miss Ashworth, I am told that nothing here runs without you. Would you take me through your evening?', a: 'Thank you. I left the study at nine with Lord Alistair’s notes, and I typed. I prefer things to be finished.' },
        prob: { q: 'You left him at nine, and the alarm came at a quarter past ten. What filled the time between?', a: 'Accuracy, Detective. I made two fair copies and discarded both. If you are asking for an [alibi], I am afraid that typewriters make poor witnesses.' },
        blunt: { q: 'You are hiding something.', a: 'I am a private secretary. It is most of the work.' },
        note: '“I am told that…” credits an unnamed source, so the compliment does not sound like flattery.',
      },
      {
        id: 'codicil', label: 'The typed sheet', need: 'blotter',
        def: { q: 'Would you be so good as to explain the codicil to a layman?', a: 'It is an addition to a will. Unless it is signed and witnessed, it is only typing. This one sets aside ten thousand pounds for families wronged by the courts. He had not made up his mind to it.' },
        prob: { q: 'How, step by step, did that page travel from your machine to his desk?', a: 'I took it up at five to ten and slipped it beneath the study door, which was locked. He was [petulant] about the hour. What he did with it afterwards is, I am afraid, [conjecture].', fact: 'slip' },
        blunt: { q: 'You invented that codicil yourself.', a: 'I *typed* it. The distinction is the whole of my profession.' },
        note: '“Step by step” obliges the speaker to commit to an order of events, and an order of events can be checked.',
      },
      {
        id: 'employer', label: 'Her employer',
        def: { q: 'He must have been a demanding man to work for.', a: 'He was exact. So am I. One sees the appeal.' },
        prob: { q: 'What drew you, of all posts, to the household of a retired judge?', a: 'There was an advertisement. He read my name from my references and remarked that it was a common one in the North. *She squares the envelopes again.* I have been here for two years.' },
        blunt: { q: 'Did you hate him?', a: 'What an energetic word.' },
        note: '“Of all posts” is a small wedge: it marks the choice as surprising and leaves the other person to explain why.',
      },
    ],
    testimony: [
      'I was at this typewriter all evening, and have not set foot in the conservatory since luncheon.',
      'Lord Alistair was an exacting employer, but I bore him no malice of any kind.',
      'I never re-entered the study after 9.00 p.m.; at 9.55 p.m., I merely slipped the typed [codicil] beneath the locked door while Lord Alistair snapped in a [petulant] voice.',
      'It was I who tried to telephone for the constable, and found the line dead.',
    ],
    breaks: [
      { s: 0, clues: ['specks', 'monkshood'], id: 'clara-loam', facts: ['inhouse'], react: 'Then I must have carried it in on my shoe at luncheon. *You observe that luncheon was nine hours ago, and that the soil is still damp.* …I went to fetch a sprig of green for my desk. It had slipped my mind.', after: 'There is no sprig of green on the desk. There is nothing on the desk that is not at right angles.' },
      { s: 1, clues: ['clipping'], id: 'clara-clipping', facts: ['father'], react: 'He was my father. He died in Armley Gaol in the second winter. *She refolds the cutting along its old creases.* That is a fact, Detective. If you wish to call me [vindictive], you will need a good deal more than a newspaper.', after: 'She is right: a grievance is not evidence. But “no malice of any kind” has gone the way of the footbridge.' },
      { s: 2, clues: ['blotter'], id: 'clara-master', master: true, needs: 'paperweight', facts: ['neverdoor'],
        hint: 'You hold up the typed sheet. Miss Ashworth regards it calmly. “It was under his paperweight. Where else should a paper be?” She has a point: *when* did that paperweight crack, and what lay beneath it then? Somebody was in the study before her. Ask Dr. Croft what really happened at that desk, and probe rather than flatter.',
        react: 'He… he must have picked it up himself. *You turn the page to the lamp. It is crisp and flat: no fold, no scuff, no dust. It has never been on a floor in its life. At 9.42 the blotter was bare; the paper was laid beneath the broken glass by hand, and the wine was set down upon it.* …And the door, you were going to say. *It was locked from the outside. Lord Alistair could hardly have done that from his chair.*', after: 'Miss Ashworth caps her pen, and lines it up with the edge of the desk. “You had better call them all into the parlour.”' },
    ],
    miss: 'Miss Ashworth waits, politely, until you have finished. “Shall I file that under Miscellaneous?”',
  },
];
export const SUSPECT = Object.fromEntries(SUSPECTS.map(s => [s.id, s]));

export const ACCUSE = [
  { id: 'who', head: 'Who', q: 'Who poisoned Lord Alistair?', a: 'clara', opts: SUSPECTS.map(s => [s.id, s.name]) },
  {
    id: 'how', head: 'How', q: 'What broke the culprit’s alibi?', a: 'sheet', opts: [
      ['ash', 'The warm ash in the stove puts them beside the poison at the moment the wine was poured.'],
      ['sheet', 'The typed sheet lay beneath glass that had cracked only at 9.42, and had never touched a floor. A hand put it there.'],
      ['bridge', 'The footbridge fell later than they claimed, so they could have come and gone across the brook.'],
      ['sketch', 'The unfinished sketches prove that they were away from the landing for most of the hour.'],
    ],
  },
  {
    id: 'why', head: 'Why', q: 'And what was it for?', a: 'father', opts: [
      ['affair', 'To keep a love affair from being read aloud in a divorce court.'],
      ['trust', 'To stop an inquiry into the missing funds of a charitable trust.'],
      ['umbrella', 'To inherit before an impatient uncle could change his will.'],
      ['father', 'To answer for a sentence passed in 1918, and the family that it ruined.'],
    ],
  },
];

export const WRONG = [
  'A chair scrapes. Nobody confesses. None of the three parts of your account will stand.',
  'The room considers it. One part of your account holds; two do not.',
  'You are very nearly there. Two parts hold, and the third lets in the rain.',
];

export const EPILOGUE = [
  'Nobody speaks. The rain has the good manners to stop.',
  '“I snapped the stem at twenty past nine,” says Miss Ashworth. “I was careless with the [loam]. One is never at one’s best in a hurry.” When the lights failed she went up with the decanter in one hand and the page in the other. She knew that staircase in the dark; she had been counting its steps for two years.',
  '“I had already poured, you see. Then I laid the [codicil] before him and asked him to sign. Ten thousand pounds, for families like mine. If he had only picked up the pen, I believe I should have knocked the glass out of his hand.” She looks at the ring of wine on the page. “He set his glass down on it. He used it as a mat.”',
  'So she watched; and she locked the door, and left the key where a tidy person would leave it. The [alibi] was the one untidy thing she ever made: a page that had supposedly travelled beneath a door without a crease, and climbed, unaided, beneath a broken paperweight.',
  'Lady Eleanor crosses the carpet and, to general astonishment, takes Miss Ashworth’s hand. Dr. Croft discovers with [alacrity] that he can repay his trust by Friday. Arthur puts away his charcoal without drawing anything at all.',
  'At first light Constable Hobb is rowed across the brook in a tin bath. In the spring, on the application of Lady Eleanor Vance, the case of Thomas Ashworth is reopened. The Court of Appeal finds a grave [miscarriage of justice|miscarriage]. It takes eleven minutes to [exculpate] him, and it is ten years late.',
];

export const RANKS = [
  [90, 'Chief Inspector', 'You missed nothing, and were civil about it.'],
  [72, 'Detective Inspector', 'A sound inquiry, with one or two scenic detours.'],
  [50, 'Detective Sergeant', 'You got there. The furniture may need reassuring.'],
  [0, 'Weekend Guest', 'The right answer, by the longest available road.'],
];

export const QUIZ = [
  { a: 'subterfuge', o: ['subterfuge', 'alacrity', 'conjecture', 'loam'], s: 'Locking the door and leaving the key neatly on the hall tray was a piece of ___.', why: 'A deception meant to conceal something. “Conjecture” is a guess; “alacrity” is eagerness.' },
  { a: 'disingenuous', o: ['reticent', 'disingenuous', 'spectral', 'destitute'], s: 'To call that quarrel “cordial” was not a flat lie, perhaps, but it was thoroughly ___.', why: 'Pretended innocence. A reticent man would simply have said nothing.' },
  { a: 'redherring', o: ['codicil', 'alibi', 'redherring', 'miscarriage'], s: 'The scorched French letters consumed an hour of the inquiry before proving to be a ___.', why: 'A distraction from what matters, whether planted or accidental.' },
  { a: 'corroborate', o: ['exculpate', 'corroborate', 'conjecture', 'loam'], s: 'Arthur was able to ___ the doctor’s claim that Lord Alistair was still alive at a quarter to ten.', why: 'To support with independent evidence. “Exculpate” would clear the doctor of blame, which is a larger claim.' },
  { a: 'reticent', o: ['unctuous', 'petulant', 'reticent', 'illicit'], s: 'Lady Eleanor, ___ by nature, answered three questions with eleven words.', why: 'Unwilling to reveal thoughts or feelings. “Unctuous” people never stop.' },
  { a: 'tenuous', o: ['tenuous', 'acrimonious', 'fastidious', 'draconian'], s: 'Three specks of soil looked a ___ link to the parlour until somebody noticed that they were damp.', why: 'Slight, barely holding. It collocates with link, connection and claim.' },
  { a: 'impecunious', o: ['vindictive', 'evasive', 'impecunious', 'disconcerted'], s: 'Permanently ___, Arthur paid for his supper in portraits of the cat.', why: 'Habitually short of money. “Destitute” would be far graver: no food, no home.' },
  { a: 'draconian', o: ['perfunctory', 'draconian', 'spectral', 'tenuous'], s: 'Even by the standards of 1918, the clerk’s sentence was ___.', why: 'Excessively severe; used of laws, measures and sentences.' },
  { a: 'fastidious', o: ['fastidious', 'petulant', 'impecunious', 'unctuous'], s: 'So ___ was the secretary that a single crooked envelope could spoil her morning.', why: 'Scrupulous about order and detail.' },
  { a: 'perfunctory', o: ['acrimonious', 'illicit', 'perfunctory', 'vindictive'], s: 'From the far bank the constable gave a ___ wave and went back to his sandwich.', why: 'Done as routine, without interest or care.' },
  { a: 'exculpate', o: ['corroborate', 'conjecture', 'alibi', 'exculpate'], s: 'It took the Court of Appeal eleven minutes to ___ Thomas Ashworth.', why: 'To clear formally of blame. The object is a person: exculpate somebody (from something).' },
  { a: 'alacrity', o: ['alacrity', 'subterfuge', 'loam', 'conjecture'], s: 'Dr. Croft offered his professional opinion with ___, and withdrew it with rather more.', why: 'Cheerful readiness, almost always after “with”.' },
];
