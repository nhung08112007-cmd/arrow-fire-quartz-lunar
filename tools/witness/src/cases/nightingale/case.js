/* The Silver Nightingale. [word] marks a lexicon entry; [shown text|id] when the form differs; *…* is narration.
   The case turns on a pronoun. The catalogue calls the bird "the Property of a Gentleman", which is only a custom: the owner is an old lady, and
   nobody has been told. Everyone else says "the owner", "he" or "they". One person says "she". Keep it that way in every line that is not Stubbs's or the solution. */
export const MASTER = 'fabian-master', CULPRIT = 'fabian', CODA = 'The smallest word in the room';

export const UI = {
  enter: 'Take a seat in the saleroom', back: 'Return to Pettigrew’s', arrive: 'A quarter to four', again: 'Walk round the rooms again', whole: 'See the whole saleroom',
  search: 'Search the rooms first.', bare: 'No exhibits yet. There are three hundred lots in this building, and every one of them is trying to look important.',
  early: 'The sale has not been closed', summons: 'The Last Lot', scene: 'Four people, one hammer, and a bird that ought to be ashamed of itself. State your case.', solve: 'Call them to the rostrum.',
  half: 'p.m.', focus: [900, 640], sky: '#D3F0E4',
};
export const NUDGES = [
  ['custom', 'The catalogue makes a statement about the owner. Ask the auctioneer, closely, how much that statement is worth.'],
  ['lady', 'Somebody fetched the bird from its home. Ask the porter, closely, where he went and whom he met.'],
];

export const INTRO = 'Pettigrew’s Auction Rooms, London, October 1938. At twenty past three, Lot 88 was placed before two hundred bidders: a clockwork nightingale in silver, made in 1772, and worth more than the building. It was wound. It opened its beak. It said “Cuckoo”. In the silence that followed, a lady in the third row was heard to put away her cheque book. This bird is a fake, and the real one has gone. The doors were shut at once. You had come in to get out of the rain, and you have, by scratching your ear, already bought a bath.';

export const CLUES = [
  { id: 'catalogue', name: 'Sale catalogue', where: 'The Saleroom', at: [776, 806], hint: 'a booklet left on an empty chair', focus: 2.4,
    text: '“Lot 88. The Silver Nightingale. A singing bird of [exquisite] workmanship. The Property of a Gentleman.” There is no name. Beside this somebody has written in pencil: “Who??” Somebody else has added: “Not me, alas.”',
    note: 'Two hundred people have read those words this afternoon, and all of them believed it.' },
  { id: 'cuckoo', name: 'The false bird', where: 'The Saleroom', at: [984, 724], hint: 'something perched beside the rostrum', focus: 2.4,
    text: 'An [impostor], and from a yard away a perfect one. Underneath, it is made of tin, and the paint is still a little soft. Inside, somebody has fitted the works of a cuckoo clock. It says “Cuckoo” again when you put it down, rather quietly, as if it knew.',
    note: 'A handsome [replica], and an honest one, until somebody put it in the wrong box.' },
  { id: 'card', name: 'Visiting card', where: 'The Packing Room', at: [234, 758], hint: 'something in the lining of an empty box', focus: 2.4,
    text: 'It was tucked under the velvet of the nightingale’s own box. On the front is printed: “F. Locke. Free Valuations in Your Own Home.” On the back, in green ink: “One clockwork bird. Pretty, but quite worthless. I could take it off your hands for five pounds, as a kindness.”',
    note: 'The owner kept the card, and did not take the five pounds.' },
  { id: 'carnation', name: 'Pink carnation', where: 'The Packing Room', at: [420, 856], hint: 'a spot of pink in the straw', focus: 2.4,
    text: 'The head of a pink carnation lies in the straw between two crates. It is quite fresh. The packing room is for porters only, and a notice on the door says so three times, with increasing emotion.',
    note: 'Somewhere in the building there must be a stalk.' },
  { id: 'order', name: 'Letter with an order', where: 'The Clock Room', at: [404, 574], hint: 'a letter under a tin of cogs', focus: 2.4,
    text: '“Please make one tin nightingale, exactly like the enclosed photograph, for a shop window. It need not sing. I beg you to mention it to nobody; it is to be a surprise.” It is typed, and is signed only “A Friend of Birds”. Ten pounds came with it, in cash.',
    note: 'Ten pounds is a good deal of money for a tin bird, and a very good deal for silence.' },
  { id: 'ledger', name: 'Auctioneer’s ledger', where: 'The Rostrum', at: [1168, 706], hint: 'an open book on the rostrum', focus: 2.4,
    text: 'Every bid is written down, with the name of the bidder. A certain Mr. C. Delier has bid for forty-one lots this afternoon, and has bought none of them. He seems to stop just before he wins. His address is given as “the ceiling”.',
    note: 'You look up. It is a very fine chandelier. It does not move.' },
  { id: 'vase', name: 'Blue vase', where: 'The Store', at: [1500, 578], hint: 'something blue, and slightly crooked', focus: 2.4,
    text: 'Lot 140 is a tall blue vase, described as “perfect”. It has been perfect in about thirty pieces. The glue is still wet, and in one place somebody has mended a Chinese fisherman so that he appears to be fishing in his own hat.',
    note: 'It must have taken half an hour at least, and very steady hands. These hands were not steady.' },
  { id: 'slip', name: 'Written bid', where: 'The Front Office', at: [1338, 792], hint: 'a slip of paper on the counter', focus: 2.4,
    text: 'Anybody who cannot stay to the end may leave a bid in writing. This one has no name. “Lot 112. A [dilapidated] coal scuttle, with contents. Will pay up to FORTY POUNDS. Will collect it myself, this evening.” The clerk has valued Lot 112 at three shillings.',
    note: 'Either somebody is extremely cold, or it is an unusual scuttle.' },
];
export const CLUE = Object.fromEntries(CLUES.map(c => [c.id, c]));

export const FACTS = {
  sang: { t: 105, time: '1.45', text: 'Before the sale, Ambrose Tickell winds the nightingale for the visitors. It is the real one, and it sings like an angel with a small key.', by: 'Ambrose Tickell' },
  alone: { t: 130, time: '2.10', text: 'Barnaby Stubbs leaves the nightingale in the packing room and goes upstairs with a pot of glue. Nobody is watching it until three.', by: 'Broken testimony' },
  chair: { t: 145, time: '2.25', text: 'From the rostrum, Octavia Pettigrew notices an empty chair in the front row. It stays empty from Lot 40 to Lot 52.', by: 'Octavia Pettigrew' },
  packing: { t: 146, time: '2.30', text: 'Fabian Locke is in the packing room, where he loses the head of a carnation.', by: 'Broken testimony' },
  claim: { t: 200, time: '3.20', text: 'When the bird says “Cuckoo”, Fabian Locke is the first to speak. He says that he feels for the owner, and has no notion whose bird it is.', by: 'Fabian Locke' },
  custom: { t: 900, time: 'Note', text: 'Pettigrew’s prints “the Property of a Gentleman” beside every lot whose owner wishes to be private. It is only a custom, and says nothing about who the owner is.', by: 'Octavia Pettigrew' },
  lady: { t: 901, time: 'Note', text: 'The nightingale belongs to Miss Amelia Finch, of Bath, who is eighty-one. Stubbs fetched it from her himself. Only he and Miss Pettigrew know, and neither has told a soul.', by: 'Barnaby Stubbs' },
  copy: { t: 902, time: 'Note', text: 'Ambrose Tickell made the tin bird in good faith, for a customer whom he never met.', by: 'Broken testimony' },
  bids: { t: 903, time: 'Note', text: 'Business is bad. Octavia Pettigrew has been taking bids from the chandelier.', by: 'Broken testimony' },
  visit: { t: 904, time: 'Note', text: 'Fabian Locke had seen the nightingale before, in its owner’s home, and had offered five pounds for it.', by: 'Broken testimony' },
  she: { t: 905, time: 'Note', text: 'The whole room had been told that the owner was a gentleman. Only somebody who had met Miss Finch could have said “she”.', by: 'Broken testimony' },
};

export const REG = { def: { name: 'Deferential', tint: '#D6E5FF' }, prob: { name: 'Probing', tint: '#FFE066' }, blunt: { name: 'Blunt', tint: '#F8A387' } };

export const SUSPECTS = [
  { id: 'octavia', name: 'Octavia Pettigrew', role: 'The auctioneer', where: 'The Saleroom', at: [1072, 732], tint: '#D7F0C2',
    intro: 'Miss Pettigrew has sold two castles, a whale and, once, by accident, her own coat. She is holding the hammer as though somebody might bid for it.',
    topics: [
      { id: 'sale', label: 'The sale',
        def: { q: 'You conducted that sale magnificently, Miss Pettigrew. Did the room seem as usual?', a: 'Rows of hats, and nobody bidding. *Perfectly* as usual. One learns to be [eloquent] to a hat.' },
        prob: { q: 'From up there you can see everybody. Who was not in their place, and when?', a: 'I always notice an empty chair; it is the only thing in the room that will certainly not bid. There was one in the front row, on the aisle. It was empty from Lot 40 to Lot 52, so from about twenty-five past two. I did not see who came back to it. I was selling a walrus.', fact: 'chair' },
        blunt: { q: 'You lost a silver nightingale under your own nose.', a: 'I have a great many things under my nose. I put *numbers* on them.' },
        note: '“From up there you can see everybody” is a premise and not a question. Agree with it, and you have already promised to know the answer.' },
      { id: 'owner', label: 'The owner',
        def: { q: 'It must be a dreadful day for the gentleman who owns the bird.', a: 'The owner has been informed, and has been very brave about it. I can say no more than that. I am famous for it.' },
        prob: { q: 'The catalogue says “the Property of a Gentleman”. What exactly do you mean by it?', a: 'Nothing whatever. It is what we print when an owner wants to be private. My grandfather began it. We have had Gentlemen who were duchesses, Gentlemen who were banks, and one Gentleman who was a convent. The true name goes into an envelope, and the envelope goes into my safe. *She lowers her voice.* The whole room believes it, of course. That is the point.', fact: 'custom' },
        blunt: { q: 'Then tell me the owner’s name.', a: 'I would sooner sell the *safe*.' },
        note: '“What exactly do you mean by it?” sounds sharp when it is said to a friend. Said about a printed phrase, it is only curiosity, and people enjoy explaining a custom.' },
      { id: 'ledger', label: 'The ledger', need: 'ledger',
        def: { q: 'Mr. C. Delier seems to be one of your most faithful customers.', a: 'He is a very… *constant* presence. *She does not look up. It is a remarkable effort.*' },
        prob: { q: 'What happens to a sale when nobody makes the first bid?', a: 'It dies. You can hear it. So one gives it a little push. One [coaxes|coax]. It is not lying, it is more like… whistling to a dog.' },
        blunt: { q: 'You have been inventing bids.', a: 'I have been *encouraging* them.' },
        note: '“What happens when…?” asks about the trade and not about the person. It lets people confess to a general truth, and that is halfway to the particular one.' },
    ],
    testimony: [
      'I never left the rostrum between two o’clock and twenty past three.',
      'The owner’s name is in an envelope in my safe, and I have told nobody.',
      'Every bid that I took today came from a living person.',
      'I did not examine Lot 88 again before it was put up for sale.',
    ],
    breaks: [{ s: 2, clues: ['ledger'], id: 'octavia', facts: ['bids'], react: 'Oh, *very* well. *She points upwards with the hammer, without turning her head.* My grandfather took bids from that chandelier, and so did my father. If nobody will start, somebody must. But there have been forty-one of them today. We used to have dukes in the front row. Now we have people sheltering from the rain. That bird was going to pay for the roof.', after: 'You look at the drip in the corner, and at the silver bucket under it, which is Lot 203. It would have been [tactful] to scratch your ear a little less.' }],
    miss: 'Miss Pettigrew turns the exhibit over. “Four shillings,” she says. “Five, with a good story.”' },

  { id: 'barnaby', name: 'Barnaby Stubbs', role: 'The head porter', where: 'The Store', at: [1364, 572], tint: '#CDEBFF',
    intro: 'Mr. Stubbs has carried other people’s treasures for forty years. He wears white gloves. Today they are stuck together at the fingers.',
    topics: [
      { id: 'bird', label: 'The bird',
        def: { q: 'I suppose that everything here has passed through your hands, Mr. Stubbs.', a: 'All of it. I’ve carried pianos you’d weep at. *He tries to scratch his nose, and brings both hands.*' },
        prob: { q: 'Once the nightingale had sung for the visitors, where did it go?', a: 'In its box, and into the packing room, on the shelf. That’d be ten past two. And I fetched it out again at a quarter past three. *He looks at the ceiling.* I kept it in view. Mostly. In a manner of speaking.' },
        blunt: { q: 'You carried the wrong bird into that room.', a: 'I carried the *box*. You don’t look inside. It’s rude.' },
        note: '“I suppose that…” hands somebody a statement to agree with. It is a gentle way to begin with those who are proud of their work and nervous about their day.' },
      { id: 'bath', label: 'Fetching Lot 88',
        def: { q: 'It must be interesting to see inside so many different houses.', a: 'You see some wallpaper. I never repeat it, though. Wallpaper’s private.' },
        prob: { q: 'You drove the van for Lot 88. Whom did you meet, and who else has heard about it?', a: 'I’m not to say. *He looks round, and [blurts|blurt] it out at once, in a whisper like a steam engine.* Miss Finch, in Bath. Eighty-one, and she carried it out to the van herself. It was her grandmother’s; a proper [heirloom]. She gave me seed cake. She said it sings her to sleep, but the roof’s gone, and you can’t sleep under a tune. There’s only me and Miss Pettigrew knows. I’ve told *nobody*. Well. I’ve told you.', fact: 'lady' },
        blunt: { q: 'You are hiding the name of the owner.', a: 'I am. *It is the best thing that you have heard anybody say all day.*' },
        note: 'The question asks for two things at once, the name and who else knows it. The second half is the one that will matter.' },
      { id: 'vase', label: 'The vase', need: 'vase',
        def: { q: 'What a striking vase. The fisherman is most original.', a: 'It’s how they fished. In them days. *A handle comes off, slowly.*' },
        prob: { q: 'How long does that kind of glue take to dry, in your experience?', a: 'Forty minutes, if you hold it. *He hears himself.* If a person were to hold it. If there was a person.' },
        blunt: { q: 'You broke it.', a: 'It was *already* in the air when I noticed it.' },
        note: '“In your experience” turns a suspicion into a consultation. The expert answers before the suspect has had time to stop him.' },
    ],
    testimony: [
      'I put the nightingale in the packing room at ten past two.',
      'I stood guard over it until I carried it into the sale.',
      'The box was shut when I took it down, and I did not look inside.',
      'I never talk about an owner to the customers; it would cost me my place.',
    ],
    breaks: [{ s: 1, clues: ['vase', 'carnation'], id: 'barnaby', facts: ['alone'], react: 'You want to know where I was. *He sits down on Lot 97.* Forty years, and I’d never dropped so much as an egg cup. I only turned round to say good afternoon to it. So I put the bird on the shelf, and I came up here with the glue, and I was forty-five minutes finding his *head*. If I’d stopped where I was, nobody could’ve touched her.', after: 'It is a moment before you see that by “her” he means the nightingale. He has always been [vigilant] about the wrong things.' }],
    miss: 'Mr. Stubbs accepts the exhibit with great care. It takes both of you some time to get it off his glove.' },

  { id: 'ambrose', name: 'Ambrose Tickell', role: 'The clockmaker', where: 'The Clock Room', at: [262, 572], tint: '#FFF0AE',
    intro: 'Mr. Tickell winds eighty-six clocks for Pettigrew’s, no two of which agree. He speaks softly, so as not to upset them.',
    topics: [
      { id: 'song', label: 'The song',
        def: { q: 'I am told that you are the only person who can make it sing.', a: 'One does not make it. One *asks*. Eleven half-turns, and then you look away, because it is shy.' },
        prob: { q: 'When did you last hear the real bird, and how can you be sure that it was real?', a: 'At a quarter to two, for the visitors. There are four hundred and six notes, and in the last bar there is a tiny catch, like a sob; a spring was mended in 1810. No copy could have that. It was she, beyond all doubt. The bird, I mean. *He dabs at his eyes with an oily cloth.*', fact: 'sang' },
        blunt: { q: 'You were the last person to touch it.', a: 'I was the last person to *thank* it.' },
        note: 'The question joins “when” to “how can you be sure”. Craftsmen love the second half, and in proving that they are right they will tell you all that they know.' },
      { id: 'tin', label: 'The tin bird', need: 'cuckoo',
        def: { q: 'Whoever made this one is not without talent.', a: 'Do you think so? The left wing is a little… *He stops, pink with pleasure, and then simply pink.*' },
        prob: { q: 'How long would such a copy take, and who in London could make it?', a: 'Three weeks. And there is only one man who— *He becomes very busy with a cog.* There may be several men. In Clerkenwell. I hear.' },
        blunt: { q: 'This is your work.', a: 'It is *somebody’s* work. Would you mind not holding it by the neck?' },
        note: '“Not without talent” is a double negative, and a very English sort of praise. It is so mild that only the artist himself will feel [flattered|flatter].' },
      { id: 'order', label: 'The order', need: 'order',
        def: { q: 'You seem to have a secret admirer who likes birds.', a: 'It is confidential. It is a *surprise*. I gave my word, in writing, to a… to an initial.' },
        prob: { q: 'Did it never strike you as odd that the customer would not give a name?', a: 'People are shy about clockwork. *He takes off his glasses.* I did wonder about the ten pounds. I bought a new lathe, and then I stopped wondering.' },
        blunt: { q: 'You helped a thief.', a: 'I helped a shop window! *His voice shakes.* I thought that it was for *children*.' },
        note: '“Did it never strike you as odd…?” suggests that it ought to have done, but leaves room for an honest “no”. It is reproach with the door left open.' },
    ],
    testimony: [
      'The nightingale that I wound at a quarter to two was the real one.',
      'I went back to my clocks as soon as it had sung.',
      'I had never seen that tin bird before it said “Cuckoo”.',
      'The real bird has four hundred and six notes, and none of them is “Cuckoo”.',
    ],
    breaks: [{ s: 2, clues: ['order', 'cuckoo'], id: 'ambrose', facts: ['copy'], react: 'I made it. *Every clock in the room seems to miss a beat.* The letter came in September. I had never had a photograph of her before; I looked at it for a week. They said that it need not sing, but I could not bear it to be *silent*, so I put in a cuckoo that I had left over. I meant it kindly. When it spoke, in front of all those people, I wanted to crawl inside a clock.', after: 'He was an [unwitting] accomplice, and the perfect [dupe]: too gifted to refuse, and too gentle to ask. The cuckoo was the one thing that the customer had not ordered.' }],
    miss: 'Mr. Tickell holds the exhibit to his ear, hears nothing, and gives it back with sympathy.' },

  { id: 'fabian', name: 'Fabian Locke', role: 'The dealer in the front row', where: 'The Saleroom', at: [890, 802], tint: '#FFDCE6',
    intro: 'Mr. Locke is round, rosy and [benevolent], like an uncle in an advertisement for cocoa. In his buttonhole there is a long green stalk.',
    topics: [
      { id: 'cuckoo', label: 'Lot 88',
        def: { q: 'I believe that you were the first to say something kind, Mr. Locke, when the bird went wrong.', a: 'Well, one has a heart! Somebody had to say it. There was poor Octavia, with her mouth open. I said, “Never mind the money, think of the owner!” It might have been my own dear mother.' },
        prob: { q: 'What went through your mind, at the moment when it said “Cuckoo”?', a: 'The owner, of course! That was my very first thought. I’ve no notion whose it was; one never has, at Pettigrew’s. But I turned to the fellow beside me and I said, “I do hope that she was insured.” One thinks of the human side, you know. I always do. It’s my great weakness in business.', fact: 'claim' },
        blunt: { q: 'You do not look very shocked.', a: 'My dear friend, I have a cheerful *face*. It’s a medical matter.' },
        note: '“What went through your mind?” is an open door. It cannot be answered with “yes” or “no”, and people who like to talk will walk straight through it.' },
      { id: 'trade', label: 'His business',
        def: { q: 'Your business must bring a great deal of pleasure to people.', a: 'It’s practically a charity. I pop in, I admire the mantelpiece, I have a slice of something. “Is it old, Mr. Locke?” “Not so old as you’re young, dear lady!” They love it.' },
        prob: { q: 'If the valuations are free, where does the profit come from?', a: '*The smile stays exactly where it is.* Volume. Now and then one buys some little thing, just to help. One doesn’t [haggle] with the elderly. One names a figure, and pats their hand.' },
        blunt: { q: 'You [swindle] old people.', a: 'What a *very* ugly word for tea and conversation.' },
        note: '“If it is free, where does the profit come from?” is only arithmetic. It does not accuse, or even [insinuate]. It simply leaves a hole, and waits for somebody to fall in.' },
      { id: 'card', label: 'The card', need: 'card',
        def: { q: 'What beautiful green ink. Is it your own?', a: 'It’s everybody’s! Any stationer’s. Half of London writes in green. *He puts a green pen into an inside pocket.*' },
        prob: { q: 'You called it “quite worthless”. What would you say that it is worth today?', a: 'Oh, *today*. Taste changes so fast. A bird may be five pounds in Bath and— *He coughs.* In a bath. One might keep it in a bath. It’s the damp that does it.' },
        blunt: { q: 'You offered five pounds for a treasure.', a: 'I offered *five pounds*. There are people who offer nothing!' },
        note: 'Quoting somebody’s own words back to them, with the date changed, is devastating and perfectly polite. All the work is done by the word “today”.' },
    ],
    testimony: [
      'I sat in my chair in the front row from the first lot onwards, and never stirred.',
      'I had never set eyes on the nightingale before this afternoon.',
      'My first thought was for the poor owner, and whether she was insured.',
      'I bought nothing today except a small stuffed owl, for company.',
    ],
    breaks: [
      { s: 0, clues: ['carnation'], id: 'fabian-carnation', facts: ['packing'], react: 'A carnation? London is *carpeted* with them. *He looks down at his buttonhole, and meets the stalk.* Ah. I may have stepped out. One’s knees, you know. I took a wrong turning, and there was a good deal of straw, and I came straight back. I dare say that I sneezed.', after: 'It is a [glib] answer, and arrives very quickly. The notice on that door is eleven inches high.' },
      { s: 1, clues: ['card'], id: 'fabian-card', facts: ['visit'], react: 'Goodness, did I write that? I see so *many* birds. Ducks, mostly. One goes into a house, one is given a sherry, one says the first thing that comes into one’s head… *He dabs his forehead.* I never connected the two. In that light, it looked like brass.', after: 'Five pounds, for a thing that is worth a street of houses. You had wondered how a man who charges nothing could make so [lucrative] a living.' },
      { s: 2, clues: ['catalogue'], id: 'fabian-master', master: true, needs: ['custom', 'lady'], facts: ['she'],
        hint: '“But that says ‘a Gentleman’,” says Mr. Locke, tapping the page. “So I made a slip. It’s a *pronoun*, my dear friend. It isn’t a crime.” Was it only a slip? What does the catalogue really tell us, and who truly owns the bird? Go and probe Octavia Pettigrew about the owner, and Barnaby Stubbs about the van.',
        react: 'A slip of the tongue! Anybody might have… *But nobody did. You have listened to people all afternoon. They have said “the gentleman”, because the catalogue told them to; or “the owner”, because they were being careful. The catalogue says “a Gentleman”. It was wrong, and two people in the building knew it, and had told no one. And Mr. Locke, who had no notion whose it was, had been worrying about whether* she *was insured.* …She gave me *seed cake*.', after: 'It is the smallest word in the room, and the only [authentic] thing that he has said all day. He had meant it to sound kind.' },
    ],
    miss: 'Mr. Locke admires the exhibit warmly. “Quite worthless,” he says, from habit, and offers you a shilling for it.' },
];
export const SUSPECT = Object.fromEntries(SUSPECTS.map(s => [s.id, s]));

export const ACCUSE = [
  { id: 'who', head: 'Who', q: 'Who exchanged the nightingale?', a: 'fabian', opts: SUSPECTS.map(s => [s.id, s.name]) },
  { id: 'how', head: 'How', q: 'What gave the thief away?', a: 'she', opts: [
    ['notes', 'They knew the exact number of notes in the song.'],
    ['she', 'They called the owner “she”, although everybody had been told that it was a gentleman.'],
    ['price', 'They named the value of the bird before it had been announced.'],
    ['tin', 'They knew that the false bird was tin before anybody had picked it up.'],
  ] },
  { id: 'why', head: 'Why', q: 'And why today?', a: 'five', opts: [
    ['roof', 'To pay for a new roof for the saleroom.'],
    ['vase', 'To draw attention away from a broken vase.'],
    ['love', 'Because they could not bear to see the bird sold to a stranger.'],
    ['five', 'Because they had failed to get it for five pounds, and the hammer would soon put it out of reach.'],
  ] },
];
export const WRONG = [
  'Miss Pettigrew looks round the room. There are no bids. None of the three parts of your account has reached its reserve.',
  'One part of your account is genuine. The other two are, at best, “in the style of”.',
  'Going, going… Two parts are sold, and the third has a small crack in it.',
];

export const EPILOGUE = [
  '“I only wanted to help,” says Fabian Locke. It has worked in a great many drawing-rooms. It does not work here.',
  'The [ruse] had been simple. He had seen the bird in Bath in August, called it worthless, and gone home to order its double. By the time that he returned with the tin one in his bag, it had been sent to Pettigrew’s. So he brought the bag to the sale, took a wrong turning at Lot 40, stopped at the front office to leave a bid and something heavier, and was back in his chair for Lot 52. “But we searched you,” says Miss Pettigrew. “We searched *everybody*.”',
  'It is Barnaby Stubbs who finds it, and he does so by dropping something. He has gone to clear the front office, with his mind on other matters, and Lot 112 slips through his gloves. The [dilapidated] coal scuttle hits the floor, rolls under the counter, and begins to sing. It sings four hundred and six notes, with a little sob in the last bar. Nobody moves until it has finished. Ambrose Tickell has to be lent a handkerchief, and then a second one.',
  'It had been a [preposterous] plan, and a neat one: to buy the finest singing bird in Europe, perfectly legally, in a bucket. In Mr. Locke’s rooms the police find eleven clocks, nine teapots and a Rembrandt, all of them “quite worthless”, and all with the addresses of old ladies on the back. It is a long story of [avarice] and sponge cake. Everything goes home. He had [hoodwinked|hoodwink] half of Somerset with good manners.',
  'Miss Amelia Finch comes up from Bath by train, to see her nightingale sold. When she hears it sing, she changes her mind. There is an [eloquent] silence, in which one can hear the rain falling into Lot 203. Then Miss Pettigrew sells two hundred people the *right to listen to it*, once a year, at an [exorbitant] price; and the chandelier does not bid at all, because it does not have to. It pays for both roofs.',
  'The tin bird is not for sale. It sits on the rostrum, in case of glib persons, and says what it thinks of them. And in the next catalogue, beside the smallest and oldest of the lots, there is a new line, of excellent [provenance]. It says: “The Property of a Lady, and it is nobody’s business which.”',
];
export const RANKS = [
  [90, 'Master of the Hammer', 'You missed nothing, not even three letters.'],
  [72, 'Connoisseur', 'A fine eye, and an ear that is nearly as good.'],
  [50, 'Promising Bidder', 'You got what you came for, and paid slightly too much.'],
  [0, 'Owner of a Bath', 'It is a very good bath. It will be delivered on Monday.'],
];

export const QUIZ = [
  { a: 'provenance', o: ['provenance', 'avarice', 'ruse', 'heirloom'], s: 'Before buying a teapot from Mr. Locke, it is wise to ask about its ___.', why: 'Where a thing comes from, and who has owned it.' },
  { a: 'glib', o: ['authentic', 'glib', 'dilapidated', 'vigilant'], s: 'His explanation was so ___ that it seemed to have been used before.', why: 'Fluent and confident, but not sincere.' },
  { a: 'coax', o: ['swindle', 'haggle', 'coax', 'insinuate'], s: 'It takes a gentle hand and eleven half-turns to ___ a song out of the nightingale.', why: 'To persuade gently and patiently. It works on people, cats and machinery.' },
  { a: 'unwitting', o: ['lucrative', 'exorbitant', 'eloquent', 'unwitting'], s: 'The clockmaker was the ___ partner of a man whom he had never met.', why: 'Involved without knowing it. It stands before its noun.' },
  { a: 'exorbitant', o: ['exorbitant', 'tactful', 'benevolent', 'vigilant'], s: 'Forty pounds is an ___ price for a coal scuttle, unless one knows what is in it.', why: 'Of a price: far too high.' },
  { a: 'heirloom', o: ['dupe', 'heirloom', 'ruse', 'impostor'], s: 'The bird was an ___, and had sung four generations of Finches to sleep.', why: 'A valued object handed down in a family. The “h” is silent, and so it takes “an”.' },
  { a: 'insinuate', o: ['coax', 'hoodwink', 'insinuate', 'haggle'], s: '“I would never ___ that he is a thief,” she said. “I merely ask him to empty his pockets.”', why: 'To suggest something unpleasant without saying it. The pattern is “insinuate that…”.' },
  { a: 'hoodwink', o: ['hoodwink', 'blurt', 'haggle', 'flatter'], s: 'He used his good manners to ___ people out of their silver.', why: 'To trick somebody: “to hoodwink somebody out of something”.' },
  { a: 'tactful', o: ['preposterous', 'dilapidated', 'lucrative', 'tactful'], s: 'It would be ___ not to mention the vase to Mr. Stubbs until after his tea.', why: 'Careful not to upset or embarrass people.' },
  { a: 'dilapidated', o: ['eloquent', 'dilapidated', 'vigilant', 'glib'], s: 'Nobody looks twice at a ___ coal scuttle, and that was the beauty of it.', why: 'Old and falling to pieces.' },
  { a: 'haggle', o: ['haggle', 'blurt', 'hoodwink', 'coax'], s: 'It is bad manners to ___ over the price of a walrus once the hammer has fallen.', why: 'To argue about a price: “haggle over”.' },
  { a: 'avarice', o: ['provenance', 'heirloom', 'avarice', 'replica'], s: 'The Rembrandt could not be explained by kindness. It could only be explained by ___.', why: 'Extreme greed for money. It is uncountable.' },
];
