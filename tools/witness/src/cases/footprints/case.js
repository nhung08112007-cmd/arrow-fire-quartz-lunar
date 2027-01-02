/* The Footprints That Stopped. [word] marks a lexicon entry; [shown text|id] when the form differs; *…* is narration.
   A hard case: see DEDUCE, GRID and METHOD at the end.
   What happened. 8.00 snow begins. 8.50 Lady Ishbel takes the key and the piper's boots, pads them with a page of her waltz, and walks out; the snow fills her steps.
   She means to walk back the same way, but the snow stops at 9.30 while she is in the tower. She walks home backwards, so that one line seems to go out, and is at the piano by 9.40.
   Everybody therefore asks about the time after 9.30, which is the wrong time. Nobody may say so before the proofs do. */
export const MASTER = 'ishbel-master', CULPRIT = 'ishbel', CODA = 'The wrong half-hour';

export const UI = {
  enter: 'Cross the courtyard', back: 'Return to Castle Drumnaldie', arrive: 'Ten past eleven', again: 'Walk round the castle again', whole: 'See the whole castle',
  search: 'Search the castle first.', bare: 'No exhibits yet. It is a large castle, and everything in it is pretending to be a draught.',
  early: 'The ice will not bear it yet', summons: 'The Last Stroke of Midnight', scene: 'Four people, one fire, and ten minutes of the old year left. State your case.', solve: 'Call them to the fire.',
  half: 'p.m.', focus: [1120, 720], sky: '#8C93CF',
};
export const NUDGES = [
  ['walk', 'There is somebody in the library who understands snow. Ask her, closely, what a footprint can tell you.'],
  ['lecture', 'Two people spent the same hour in the same room. Ask one of them, closely, about the other.'],
];

export const INTRO = 'Castle Drumnaldie, in the Scottish Highlands, on the last night of 1935. At eleven o’clock the silver quaich was to be fetched from the old tower, as it is every year, so that eighty hotel guests could drink to the new one. But from the hall door to the tower there ran a single line of large footprints, and nothing came back. They broke the door down. There was nobody inside, and the cushion was bare. The guests were all at the cards or the lecture tonight, and have counted one another twice. That leaves four people. The [blizzard] has closed the road, and you have until midnight. This one will not help you much.';

export const CLUES = [
  { id: 'prints', name: 'Line of footprints', where: 'The Courtyard', at: [1326, 914], hint: 'a line of marks in the snow', focus: 1.9,
    text: 'One line, from the hall door to the tower, with the toes pointing at the tower. The steps are very short for such large boots, and they wander a little from side to side. Everywhere else, all round the tower and right up to the walls, the snow is [pristine].',
    note: 'One line. Not two. Write down what you see, and not yet what it means.' },
  { id: 'print', name: 'A single footprint', where: 'The Courtyard', at: [1222, 924], hint: 'one footprint, close to the door', focus: 2.4,
    text: 'You kneel, and [scrutinise] one print until your knee goes [numb]. The edges are as sharp as cut paper, and not one flake has fallen into it. It is deepest at the toe. The heel has hardly marked the snow at all.',
    note: 'Sharp, clean, and deep at the front. Somebody here may be able to read it.' },
  { id: 'log', name: 'Weather notebook', where: 'The Library', at: [1104, 560], hint: 'a notebook on the window sill', focus: 2.4,
    text: 'Miss Holm writes down the weather as other people bite their nails. “8.00, snow begins. 8.30, heavy. 9.00, heavy; anything left outside is covered in ten minutes. 9.30, stops, quite suddenly. Clear sky, no wind. 10.00, no change. 11.00, no change; much shouting.”',
    note: 'Her watch was set by the wireless at six. You have checked it against your own.' },
  { id: 'boots', name: 'Enormous boots', where: 'The Hall', at: [1072, 838], hint: 'a pair of boots by the hall door', focus: 2.4,
    text: 'They are size thirteen, they have “H. MacA.” scratched inside, and they are wet. They fit the prints exactly. Somebody has stuffed the toes with paper: a sheet of printed music, folded small. It is page three of something in three-four time.',
    note: 'A man with size thirteen feet does not need to fill up size thirteen boots.' },
  { id: 'music', name: 'The piano', where: 'The Ballroom', at: [576, 738], hint: 'an open book of music on the piano', focus: 2.2,
    text: 'The music on the stand is “The Drumnaldie Waltz”. Page two is followed by page four. You try the keys. All of them sing, except the three lowest, which go *clunk*. It is a [muffled] and rather expensive sort of clunk.',
    note: 'Several guests say that the waltz was shorter than usual. They had been grateful, and had not asked why.' },
  { id: 'record', name: 'Gramophone', where: 'The Gallery', at: [170, 566], hint: 'a brass horn behind the curtain', focus: 2.4,
    text: 'It is hidden behind a curtain, with its horn pointing at the stairs. On it there is a record of bagpipes, half an hour a side. It is quite worn out at the beginning and [pristine] at the end. Nobody has ever listened that far.',
    note: 'The bagpipes themselves are hanging on the wall. There is a robin’s nest in them, from the spring.' },
  { id: 'specs', name: 'Pair of spectacles', where: 'The Study', at: [610, 566], hint: 'something round and shiny on the desk', focus: 2.4,
    text: 'Tortoiseshell, round, and very strong. They are lying on Lady Ishbel’s private desk, on top of a letter from a London dealer. One of the drawers has been opened with a butter knife. The butter knife is still in it.',
    note: 'Somebody in this castle is walking into the furniture.' },
  { id: 'angel', name: 'Snow angel', where: 'The Kitchen Garden', at: [330, 972], hint: 'a strange shape in the snow below the kitchen', focus: 2.2,
    text: 'Behind the kitchen, well away from the courtyard, somebody has lain down in the fresh snow and waved both arms, to make an angel. It has two long plaits. It has been done with scientific care, and then, it seems, done again.',
    note: 'No snow has fallen on it. It is the happiest thing within eleven miles.' },
];
export const CLUE = Object.fromEntries(CLUES.map(c => [c.id, c]));

export const FACTS = {
  locked: { t: 510, time: '8.30', short: 'Hamish locks the quaich in the tower and hangs up the key.', text: 'Hamish MacAskill locks the quaich in the tower and hangs the key in the hall, above his boots. Anybody could have taken either.', by: 'Hamish MacAskill' },
  kitchen: { t: 525, time: '8.45', short: 'Hamish sits in the kitchen until 9.40, against the cellar door. Nobody goes down.', text: 'Hamish MacAskill sits down in the kitchen, with the cook and a black bun. He stays until twenty to ten, with his chair against the cellar door. Nobody goes down to the cellar.', by: 'Broken testimony, and the cook' },
  lecture: { t: 540, time: '9.00', short: 'Astrid Holm lectures until 9.35. Ignatius Quill works the lantern. Neither leaves.', text: 'Astrid Holm gives a lantern lecture on avalanches, until twenty-five to ten. Ignatius Quill works the lantern beside her. Neither of them leaves the room.', by: 'Ignatius Quill, and thirty guests' },
  piano: { t: 580, time: '9.40', short: 'Lady Ishbel sits down at the piano, and stays there until eleven.', text: 'Lady Ishbel sits down at the piano, a little out of breath, and plays until eleven in front of everybody.', by: 'Lady Ishbel, and eighty guests' },
  garden: { t: 600, time: '10.00', short: 'Astrid Holm, in the garden, hears the piano go “clunk”.', text: 'Astrid Holm is lying in the kitchen garden. Through the window she hears the waltz, and notices that the lowest notes go “clunk”. They had not done so at the rehearsal.', by: 'Broken testimony' },
  sold: { t: 615, time: '10.15', short: 'Ignatius Quill reads that the real quaich was sold two years ago.', text: 'Ignatius Quill opens a drawer in the study. He reads that the real quaich was sold to a London dealer two years ago. The one in the tower was a copy.', by: 'Broken testimony' },
  expert: { t: 900, time: 'Note', short: 'Ignatius Quill was to examine the quaich in the morning.', text: 'Ignatius Quill came from the museum in Edinburgh to examine the quaich. He was to hold it in his hands for the first time tomorrow morning.', by: 'Ignatius Quill' },
  walk: { t: 901, time: 'Note', short: 'Walking forwards, the heel digs in. Walking backwards, the toe does.', text: 'When people walk forwards, the heel comes down first and digs into the snow. When they walk backwards, the toe comes down first, and their steps are short and not quite straight.', by: 'Astrid Holm' },
  after: { t: 902, time: 'Proof', short: 'The footprints were made after 9.30.', text: 'The footprints were made after half past nine, when the snow had stopped.', by: 'Your own reasoning' },
  back: { t: 903, time: 'Proof', short: 'The walker was going backwards, from the tower to the house.', text: 'The walker was going backwards. The line does not lead to the tower. It leads home from it.', by: 'Your own reasoning' },
  out: { t: 904, time: 'Proof', short: 'The thief went out before 9.30, while it was still snowing.', text: 'The thief went out to the tower before half past nine, while the snow was still falling and could cover the steps.', by: 'Your own reasoning' },
  padded: { t: 905, time: 'Proof', short: 'Somebody with small feet padded the boots with music from the piano.', text: 'The boots were worn by somebody with much smaller feet than their owner, who padded them with a page of the music on the piano.', by: 'Your own reasoning' },
  nocellar: { t: 906, time: 'Note', text: 'Lady Ishbel was not in the cellar. Nobody can say where she was between ten to nine and twenty to ten.', by: 'Broken testimony' },
  inside: { t: 907, time: 'Note', text: 'There is something inside the piano, and Lady Ishbel does not want it opened.', by: 'Broken testimony' },
  halfhour: { t: 908, time: 'Note', text: 'Lady Ishbel has eighty witnesses for the time after twenty to ten. It is the wrong time. By then the theft was over.', by: 'Broken testimony' },
};

export const REG = { def: { name: 'Deferential', tint: '#D6E5FF' }, prob: { name: 'Probing', tint: '#FFE066' }, blunt: { name: 'Blunt', tint: '#F8A387' } };

export const SUSPECTS = [
  { id: 'hamish', name: 'Hamish MacAskill', role: 'The castle piper', where: 'The Gallery', at: [338, 552], tint: '#FFDCE6',
    intro: 'Mr. MacAskill is six feet five, and most of it is beard. He has a [gruff] voice, a soft heart and size thirteen feet, and everybody has been looking at the feet.',
    topics: [
      { id: 'quaich', label: 'The quaich',
        def: { q: 'I understand that you have looked after the quaich for many years, Mr. MacAskill.', a: 'Twenty-two. I polish it, I carry it out, I carry it back. I’ve never once drunk from it. *He considers this.* It’s awful small.' },
        prob: { q: 'Take me through it, please, from the moment when you picked it up. What did you do with the key?', a: 'Half past eight, I carried it over in the snow. I set it on the cushion and locked the door. Then back to the hall. The key goes on the hook, and my boots go under the key. They’ve stood there since my father’s time. The whole world goes past that hook. I might as well have hung up a *notice*.', fact: 'locked' },
        blunt: { q: 'Those are your footprints.', a: 'They’re my *boots*’ footprints. It’s not the same thing at all.' },
        note: '“Take me through it” asks for a story and not for an answer. People who tell it in order will include the small things, and the small things are what you came for.' },
      { id: 'feet', label: 'The boots',
        def: { q: 'It must be difficult to find boots of that size.', a: 'They’re made for me in Inverness. The man sends them in two parcels.' },
        prob: { q: 'If you had walked to the tower, how would your footprints have looked?', a: 'There’d be about *nine* of them. *He takes one step, and is at the other end of the gallery.* Yon wee steps out there, I couldn’t do it if I tried. It’s like the walk of a hen.' },
        blunt: { q: 'Nobody else has feet like yours.', a: 'Nobody else has *feet* like mine. Anybody can have the boots.' },
        note: 'This is a hypothetical question, with “if” and the past perfect. It asks him to test your theory for you, and an innocent man will usually enjoy it.' },
      { id: 'piping', label: 'The piping', need: 'record',
        def: { q: 'They say that one can hear your piping all over the castle.', a: 'Aye. Well. *He moves his great back in front of the curtain.* It carries.' },
        prob: { q: 'How do you manage to play for half an hour without stopping for breath?', a: 'It’s all in the… *needle*. *He shuts his eyes.* In the bag. It’s in the bag.' },
        blunt: { q: 'You cannot play the bagpipes.', a: 'I’ll have you know that I’ve *never* had a complaint.' },
        note: 'Admiring somebody’s technique is a [dubious] compliment when you have seen the gramophone. It is also perfectly polite.' },
    ],
    testimony: [
      'I locked the quaich in the tower at half past eight, and hung the key in the hall.',
      'I piped in this gallery from nine until half past, and never stopped for breath.',
      'I hadn’t worn those boots since I came back from the tower.',
      'I take long steps, and I always have.',
    ],
    breaks: [{ s: 1, clues: ['record'], id: 'hamish', facts: ['kitchen'], react: 'It was the damp. Eleven years ago, it got into my chest, and I’d not the wind left to blow out a *candle*. But a castle must have a piper. So I put on the record, and I go down to the kitchen and sit with Mrs. Baird. I was there from a quarter to nine till twenty to ten, with my back against the cellar door, for the draught. Ask her. I’d four slices of black bun. Nobody came past me but the cat.', after: 'The cook confirms all of it, including the four slices. You could [eliminate] Mr. MacAskill. But look again at what he has just told you, because not all of it is about Mr. MacAskill.' }],
    miss: 'Mr. MacAskill looks down at the exhibit from a great height. “Aye,” he says, kindly. “That’s a thing, right enough.”' },

  { id: 'astrid', name: 'Astrid Holm', role: 'The snow scientist, from Norway', where: 'The Library', at: [1010, 552], tint: '#CDEBFF',
    intro: 'Miss Holm studies avalanches, and has been in three. She is [stern], exact, and dressed in a jersey with reindeer on it. She has explained that the reindeer are not a joke.',
    topics: [
      { id: 'snow', label: 'The snow',
        def: { q: 'I should be so grateful for the opinion of an expert, Miss Holm.', a: 'You should be. Most people think that snow is *white water*. It is a diary. Every day is one line.' },
        prob: { q: 'What can you tell about somebody from the shape of a footprint?', a: 'Not who. Only *how*. When you walk forwards, the heel arrives first, so the heel digs. If you walk backwards, it is the toe that arrives first, and the toe digs. And your steps are short, and not straight, because you have no eyes in the back of your head. My students do it in the first week, and fall over. *She looks at you.* Why do you ask?', fact: 'walk' },
        blunt: { q: 'You have looked at those footprints already.', a: 'Nobody has *asked* me to look. I am a woman with a notebook. They asked the man with the torch.' },
        note: 'Ask an expert a general question and not a leading one. If you say “Do these prints go backwards?”, you will get your own idea back, with an accent.' },
      { id: 'lecture', label: 'The lecture',
        def: { q: 'I am sorry to have missed your lecture.', a: 'You can have it now. There are sixty-four slides. *She reaches under her chair.*' },
        prob: { q: 'How can you be certain of the time at which the snow stopped?', a: 'There is a window beside the screen. At half past nine exactly, I was at slide fifty-eight, and I saw a star. I stopped, and I wrote it down, in front of everybody. Mr. Quill put slide fifty-nine in upside down. So you have a star, a watch, a notebook and thirty witnesses. I call that *probable*.' },
        blunt: { q: 'You could have written anything in that notebook.', a: 'I could. And then I should have to live with it.' },
        note: '“How can you be certain?” is the most useful question that a detective has. Ask it of the people whom you believe, and not only of the others.' },
      { id: 'angel', label: 'The garden', need: 'angel',
        def: { q: 'Somebody has made a charming thing in the kitchen garden.', a: 'I have no knowledge of it. *Both of her plaits are still wet.* It sounds childish. Was it… well made?' },
        prob: { q: 'In your opinion, what size of person would leave such a shape?', a: 'One metre seventy-four. *She closes her notebook, slowly.* Approximately. It is only an estimate.' },
        blunt: { q: 'You made a snow angel.', a: 'I made an *observation*. Lying down.' },
        note: 'She has given her own height, to the centimetre. Precision is a habit, and habits do not stop working when one tells a lie.' },
    ],
    testimony: [
      'The snow stopped at half past nine, and not one flake has fallen since.',
      'I lectured from nine o’clock until twenty-five to ten.',
      'I have not been outside since the snow stopped.',
      'I looked at the courtyard from this window at ten, and at eleven; the line was there both times.',
    ],
    breaks: [{ s: 2, clues: ['angel'], id: 'astrid', facts: ['garden'], react: 'Very well. At ten o’clock I went out by the kitchen. It was so clean, and there was nobody there, and for once the snow was not trying to *kill* anybody. I lay and looked at the stars. I could hear the waltz through the window. It is a bad waltz, but tonight there was something wrong in the bass: *la, la, clunk*. It did not do that at the rehearsal. Please do not put this in a journal.', after: 'For a moment the whole glacier has begun to [thaw]. Then she picks up her notebook and corrects your spelling of “angel”.' }],
    miss: 'Miss Holm measures the exhibit, writes down the result, and says that it is not significant.' },

  { id: 'ignatius', name: 'Ignatius Quill', role: 'The silver expert', where: 'The Library', at: [868, 552], tint: '#FFF0AE',
    intro: 'Mr. Quill is the youngest person ever to be trusted with the silver at the museum in Edinburgh. He has just bowed to a grandfather clock, and called it Lady Ishbel.',
    topics: [
      { id: 'visit', label: 'His visit',
        def: { q: 'The museum must think very highly of you, Mr. Quill.', a: 'They said that I was to go a long way, sir. They may have meant *here*. *He is addressing a coat stand.*' },
        prob: { q: 'What exactly were you sent to do, and when were you to do it?', a: 'To examine the quaich for the insurance company. They want it weighed, measured and photographed. I’ve written eleven pages about it, and never held it! Lady Ishbel said that it would be *so* much nicer in the morning, in a good light. I asked her twice. She was very firm about the light.', fact: 'expert' },
        blunt: { q: 'You know exactly what it is worth.', a: 'Nine thousand pounds. If… *He drops a pencil, and then steps on it.* If it is what it is supposed to be.' },
        note: '“Exactly” asks for detail, and “when” asks for the thing that people leave out. A date can be a motive.' },
      { id: 'lantern', label: 'The lecture',
        def: { q: 'I hear that you very kindly helped with the lecture.', a: 'I worked the lantern. I’m told that the avalanches were mostly upside down. People said that it made them more *alarming*.' },
        prob: { q: 'Were you beside Miss Holm for the whole of the lecture? Did either of you go out?', a: 'From nine until twenty-five to ten, and not for a second! I had my sleeve caught in the lantern. She’d have noticed if I’d gone, because the lantern would have gone too. And I’d have noticed if *she* had, because the talking would have stopped.', fact: 'lecture' },
        blunt: { q: 'You seem very [flustered].', a: 'I’m not flustered! I’m *standing in a fireplace*.' },
        note: 'One question gives you two alibis, because each of them supports the other. Then look for a third person, in case they have agreed on it. Here there are thirty.' },
      { id: 'desk', label: 'The spectacles', need: 'specs',
        def: { q: 'Forgive me, but do you not usually wear glasses?', a: 'Glasses? No! Never! *He smiles warmly at a stuffed bear.* Eyes like a hawk.' },
        prob: { q: 'When did you last have them on your nose, and what were you reading?', a: 'About a quarter past ten, I was reading a… *novel*. A novel about a dealer. In London. *He sits down where there is no chair.*' },
        blunt: { q: 'You have been through Lady Ishbel’s desk.', a: 'I was looking for a *spoon*.' },
        note: 'The second half of the question assumes that he was reading. He corrects the book, and forgets to correct the rest.' },
    ],
    testimony: [
      'I worked the lantern for Miss Holm from the first slide to the last.',
      'After the lecture I sat in the library, and I never went near the study.',
      'I have only ever seen the quaich in photographs.',
      'I was to examine it tomorrow, after breakfast.',
    ],
    breaks: [{ s: 1, clues: ['specs'], id: 'ignatius', facts: ['sold'], react: 'Oh, thank goodness, you’ve *found* them. I mean, oh dear. I only wanted the family papers! She kept putting me off, and I had such a horrid feeling. So at a quarter past ten, I… there was a butter knife. And there was a letter. The quaich was sold two years ago, to a dealer in London. The one in the tower is a *copy*. I was so upset that I walked straight out and left my glasses on the evidence. I should have told you. But she gave me *shortbread*.', after: 'He makes one [furtive] attempt to look innocent, puts on the spectacles, and is horrified by the bear.' }],
    miss: 'Mr. Quill holds the exhibit very close to his nose. “Georgian,” he says. It is upside down.' },

  { id: 'ishbel', name: 'Lady Ishbel Drumnaldie', role: 'The owner of the castle', where: 'The Ballroom', at: [756, 792], tint: '#D7F0C2',
    intro: 'Lady Ishbel turned the castle into a hotel when the roof fell in. She is [dignified], amusing and never at a loss, and carries the keys of ninety rooms and the worries of every one of them.',
    topics: [
      { id: 'evening', label: 'Her evening',
        def: { q: 'What a dreadful end to your party, Lady Ishbel.', a: 'My dear, we have had murders. One simply serves the pudding. *She is perfectly [composed].*' },
        prob: { q: 'Would you tell me about your movements this evening?', a: 'With pleasure. At twenty to ten I sat down at that piano, and I did not get up until eleven. Eighty people were looking at me; some of them were even listening. So whoever went plodding out to the tower after the snow stopped, it was *not* I. I do hope that that helps.', fact: 'piano' },
        blunt: { q: 'And where were you before the music?', a: 'Before it? *Just for a moment, she stops smiling.* But nothing *happened* before it.' },
        note: 'You asked about the evening, and she has answered about a part of it. When somebody gives you an excellent alibi, ask yourself what time you were really asking about.' },
      { id: 'castle', label: 'The castle',
        def: { q: 'You have kept it up so beautifully.', a: 'It is held up by wallpaper and habit. Do not lean on anything.' },
        prob: { q: 'What would the loss of the quaich mean to the family?', a: 'It has been ours since 1650. They say that when it leaves Drumnaldie, the Drumnaldies will follow it. *It is a light laugh, and rather a [brittle] one.* Well, there is the insurance. One must be practical. I should give a great deal to have it back on its cushion.' },
        blunt: { q: 'You are nearly [bankrupt].', a: 'We have been nearly bankrupt since *Culloden*. One gets used to the view.' },
        note: '“What would it mean to you?” is kinder than “What would you gain?”, and gets the answer to both.' },
      { id: 'waltz', label: 'The waltz', need: 'music',
        def: { q: 'I hear that the waltz was a great success.', a: 'How kind. It is a [bleak] little tune, but one can talk over it.' },
        prob: { q: 'Was there any reason for leaving out page three?', a: 'Did I? *She glances at the piano, and away.* The pages are so old. Things fall out. One simply jumps across and hopes that nobody is *dancing*.' },
        blunt: { q: 'What is wrong with your piano?', a: 'It is *Scottish*. It dislikes being touched.' },
        note: '“Was there any reason for…?” suggests that there was one. She could have said that she had not noticed. Instead she explained, which is not the same thing.' },
    ],
    testimony: [
      'From ten to nine until half past I was down in the cellar, counting the champagne.',
      'There is nothing wrong with the piano. It has always been a little deep in the bass.',
      'The thief walked out to the tower after the snow had stopped, and by then I was at the piano.',
      'I sat down to play at twenty to ten, and I did not get up until eleven.',
    ],
    breaks: [
      { s: 0, clues: ['kitchen'], id: 'ishbel-cellar', facts: ['nocellar'], react: 'Was he? All that time? How very *loyal* of him. *She turns one of her rings.* Then it must have been the linen cupboard. One loses count, in a house like this. I went to count something.', after: 'There is only one way down to the cellar, and for fifty-five minutes there was a large piper against it. Be careful, all the same. An empty alibi is not a confession. It is only a space, and you must still [verify] what was in it.' },
      { s: 1, clues: ['music', 'garden'], id: 'ishbel-piano', facts: ['inside'], react: 'I *beg* your pardon? *For the first time she is [haughty].* You will not open it. It is a very old instrument, and the lid is… delicate. It was perfectly all right at the rehearsal. *She hears what she has said.*', after: 'It was all right at the rehearsal. So whatever is wrong with it went wrong tonight.' },
      { s: 2, clues: ['print', 'back', 'out'], id: 'ishbel-master', master: true, needs: ['back', 'out'], facts: ['halfhour'],
        hint: '“Naturally,” says Lady Ishbel. “There are the footprints, and there is the tower. What else could they possibly mean?” She is right to ask. You have an exhibit, but you have not yet proved anything with it. Open the casebook, and do your reasoning there: which way was the walker going, and when did the thief set out?',
        react: 'But you can *see* that they go to the tower. Everybody could see… *Everybody could see an arrow, and so nobody asked who had drawn it. The line does not go out. It comes home, backwards, in borrowed boots. The thief went out at ten to nine, in the thick of the snow, and was indoors again before the first bar of the waltz. Everybody has been asking about the time after half past nine, and for that Lady Ishbel has eighty witnesses. For the time that mattered, she has a cellar.* …My poor feet. *It is some time before Lady Ishbel speaks again.* I walked into the sundial, you know. *Twice.*', after: 'It is [irrefutable], and she knows it. She looks at the piano as one looks at a dog that has been good for as long as it could.' },
    ],
    miss: '“How thorough of you,” says Lady Ishbel, and puts the exhibit in a vase.' },
];
export const SUSPECT = Object.fromEntries(SUSPECTS.map(s => [s.id, s]));

/* The proofs. `a` holds the two pieces of evidence (exhibits or facts); `fact` is what they establish; `after` keeps a question back until another is answered. */
export const DEDUCE = [
  { id: 'when', q: 'When were the footprints made?', a: ['print', 'log'], fact: 'after',
    so: 'Anything left outside before half past nine was buried in ten minutes, and not one flake has fallen into this print. So it was made *after* half past nine.',
    why: 'You fixed an event between two things that you already knew. Detectives rarely learn when something happened. They learn what it happened after.',
    hint: 'One exhibit tells you that no snow has fallen on the prints. Which other exhibit tells you when that became possible?' },
  { id: 'way', q: 'Which way was the walker going?', a: ['print', 'walk'], fact: 'back',
    so: 'The toe has dug in, and not the heel. So the walker was going backwards. The toes point at the tower because the walker was *leaving* it.',
    why: 'The direction of the toes was an observation. “Somebody walked to the tower” was only something that everybody had [inferred|infer]. Keep the two in separate pockets.',
    hint: 'You have seen where one print is deepest. Somebody in the library told you what that means.' },
  { id: 'out', q: 'Then when did the thief set out?', after: 'back', a: ['prints', 'back'], fact: 'out',
    so: 'There is only one line, and it is the way home. The way out has left no mark at all. So the thief crossed while it was still snowing, *before* half past nine, and the snow filled the steps.',
    why: 'You noticed something that was not there. If a thing must have happened and has left no trace, ask what could have removed the trace.',
    hint: 'You have proved that the line is the way home. Now look at the whole courtyard, and ask what is missing from it.' },
  { id: 'feet', q: 'Whose feet were in the boots?', a: ['boots', 'music'], fact: 'padded',
    so: 'The boots were padded with page three, and page three is missing from the piano. Their owner has no need of padding. So the walker had small feet, and had been at the music before the walk, and not after it.',
    why: 'Two objects with one broken edge belong to one story. But be honest: this is [circumstantial]. Anybody could have taken a page. It points at somebody, and does not prove it.',
    hint: 'Something was folded into the toes of the boots. Where in the castle is there a place for it?' },
];
export const GRID = { title: 'Ruling people out', help: 'These are your own notes, and nobody will correct them. Press once for a cross, and again for a tick. When only one row is left, ask yourself what would prove you wrong.', cols: ['Alibi, 8.50 to 9.30', 'Alibi, after 9.40', 'Would have to pad the boots'] };
export const METHOD = { title: 'How it was done: the detective’s method', intro: 'You did not guess this one. Here is what you did, so that you can do it again.', steps: [
  { name: '1. See first, explain later', rule: 'Write down what is there before you write down what it means. An observation cannot be wrong in the way that an explanation can.', here: '“The toes point at the tower” is an observation. “Somebody walked to the tower” is an explanation, and eighty-four people had swallowed it whole.', try: 'Look at a stranger’s shoes on the bus. Name five things that you can see, and only then one thing that you think.' },
  { name: '2. Question the premise', rule: 'When everybody agrees about something, ask how they know. A shared mistake is invisible, because there is nobody left to disagree.', here: 'The footprints came after half past nine, so everybody supposed that the theft had too. Nobody had asked whether that was the right time.', try: 'The next time that you are stuck on a problem, write down the thing that you are most sure of, and then suppose that it is false.' },
  { name: '3. Listen for what is missing', rule: 'Absence is evidence too: the second line of footprints, the missing page, the part of the evening that somebody leaves out.', here: 'You asked Lady Ishbel about her evening. She began it at twenty to ten.', try: 'Ask a friend about their day, and notice where the story jumps. Be kind. It is usually lunch.' },
  { name: '4. Eliminate, and then attack your own answer', rule: 'Cross people out for reasons, and never for their faces. When one name is left, try to prove that you are wrong. If you cannot, you may be right.', here: 'Three people had alibis for the real half-hour, and witnesses for the alibis. The fourth had a cellar, with a piper leaning on the door.', try: 'Take your favourite explanation for something, and list three other things that would look exactly the same.' },
] };

export const ACCUSE = [
  { id: 'who', head: 'Who', q: 'Who took the quaich?', a: 'ishbel', opts: SUSPECTS.map(s => [s.id, s.name]) },
  { id: 'how', head: 'How', q: 'How did the thief leave only one line of footprints?', a: 'back', opts: [
    ['hide', 'By walking out after the snow had stopped, and hiding in the tower until the door was broken down.'],
    ['swap', 'By walking out after the snow had stopped, and coming back in the same footprints.'],
    ['back', 'By walking out while it was still snowing, and coming back backwards after it had stopped.'],
    ['rope', 'By lowering a pair of boots from the gallery window on a long rope.'],
  ] },
  { id: 'why', head: 'Why', q: 'And why tonight?', a: 'copy', opts: [
    ['money', 'To sell it to the dealer in London, who had offered nine thousand pounds.'],
    ['copy', 'Because it was only a copy, and in the morning an expert was going to see that it was.'],
    ['curse', 'To break the old promise that the family would follow it out of the castle.'],
    ['blame', 'To have the piper dismissed, as he could no longer play.'],
  ] },
  { id: 'where', head: 'Where', q: 'Where is it now?', a: 'piano', opts: [
    ['tower', 'Still in the tower, under the floor.'],
    ['snow', 'In the kitchen garden, under the snow angel.'],
    ['piano', 'Inside the piano, on the three lowest strings.'],
    ['london', 'On its way to London.'],
  ] },
];
export const WRONG = [
  'The fire spits. “None of that,” says Miss Holm, “is supported by the data.”',
  'One part of your account will bear your weight. Step back from the other three, slowly.',
  'Half of it is solid ground. The other half is only snow lying on top of a hole.',
  'So very nearly. Three parts hold, and one does not. Which of them did you assume, and not prove?',
];

export const EPILOGUE = [
  'Nobody speaks. Then Hamish MacAskill crosses the ballroom in three steps, lifts the lid of the piano, and takes out a small silver cup. He polishes it on his sleeve, from habit. “It’s the wrong weight,” he says. “I’ve known for two years, my lady. I thought that it was *you* who didn’t know.”',
  'She had sold the real one to mend the roof over the staff bedrooms. She had told nobody, had a copy made, and hoped. Then the insurance company wrote to say that they were sending a young man with scales. If the cup was examined, she was finished; but if it was *stolen*, it would be a mystery, and people will pay extra for a room in a mystery. So at ten to nine she took the key and the boots, and went out into the storm.',
  'It would have been perfect. The snow would have covered her steps in both directions. But at half past nine, while she was still in the tower, it stopped, as suddenly as a tap. There was the courtyard, without a mark on it, and she was on the wrong side. She had ten minutes, one good idea, and a pair of boots six sizes too large. With [hindsight], she says, she ought to have brought a broom.',
  '“My [hypothesis],” says Miss Holm, “was that you had been carried off by an eagle.” She is asked whether she is joking, and says that she will let us know. Mr. Quill, who can now see, turns the cup over, and begins to smile. He was never [boastful] in his life, but he cannot help it. “Lady Ishbel, this isn’t a bad copy at all. It’s a *very* good one, by Alexander Baird of Inverness. That’s the cook’s grandfather. We’ve been looking for one for years.”',
  'The museum pays for it, a little more than the roof had cost. The insurance company is told the truth, as nothing had been claimed, and sends a cold letter. And the false [premise] that had held up the whole castle, which was that nobody must ever know, turns out not to have been holding up anything. She tells the guests herself, from the piano stool. They clap. Then somebody asks for page three.',
  'At midnight eighty-four people drink to the new year from a teacup, and say that it tastes better. Hamish puts on the record, in front of everybody, and plays the end of it for the first time in eleven years. Outside, it has begun to snow. By morning the courtyard is smooth again, and there is no sign that anybody was ever there; except for two angels, side by side, in the kitchen garden. One has plaits. The other appears to have a beard.',
];
export const RANKS = [
  [88, 'Consulting Detective', 'You proved it, step by step, and you did not step in it.'],
  [68, 'Inspector', 'Sound reasoning, with one or two falls on the ice.'],
  [45, 'Constable', 'You got there. So did the truth, by a different road.'],
  [0, 'Snowman', 'Solid, cheerful, and facing the wrong way.'],
];

export const QUIZ = [
  { a: 'infer', o: ['infer', 'verify', 'eliminate', 'scrutinise'], s: 'What may we ___ from the fact that the boots were padded?', why: 'To reach an opinion from the facts: “infer something from something”.' },
  { a: 'premise', o: ['hindsight', 'thaw', 'premise', 'blizzard'], s: 'Everybody’s theory rested on the same false ___.', why: 'The statement on which an argument is built.' },
  { a: 'pristine', o: ['gruff', 'pristine', 'dubious', 'numb'], s: 'Except for one line of footprints, the snow was ___.', why: 'Perfectly clean, as if it had never been touched.' },
  { a: 'circumstantial', o: ['composed', 'irrefutable', 'boastful', 'circumstantial'], s: 'The missing page is only ___ evidence; anybody might have taken it.', why: 'It suggests something without proving it directly.' },
  { a: 'irrefutable', o: ['irrefutable', 'circumstantial', 'dubious', 'brittle'], s: 'A guess may be clever, but only a proof is ___.', why: 'Impossible to prove wrong.' },
  { a: 'verify', o: ['infer', 'eliminate', 'verify', 'thaw'], s: 'Never trust a watch until you have been able to ___ it against another.', why: 'To check that something is true or correct.' },
  { a: 'flustered', o: ['composed', 'flustered', 'haughty', 'stern'], s: 'Without his glasses Mr. Quill became so ___ that he shook hands with a bear.', why: 'Nervous and confused. “Composed” is its opposite.' },
  { a: 'muffled', o: ['pristine', 'furtive', 'bleak', 'muffled'], s: 'From inside the piano there came a ___ clunk.', why: 'Of a sound: made quiet by something that covers it.' },
  { a: 'eliminate', o: ['eliminate', 'infer', 'verify', 'scrutinise'], s: 'The cook’s evidence allows us to ___ the piper from the inquiry.', why: 'To decide that somebody need no longer be considered: “eliminate somebody from”.' },
  { a: 'hindsight', o: ['hypothesis', 'premise', 'hindsight', 'thaw'], s: 'With ___, everybody had known all along.', why: 'Understanding that comes after the event: “with hindsight”, and no article.' },
  { a: 'furtive', o: ['dignified', 'furtive', 'boastful', 'numb'], s: 'He cast a ___ look at the butter knife.', why: 'Quick and secret, in the hope of not being noticed.' },
  { a: 'hypothesis', o: ['hindsight', 'blizzard', 'thaw', 'hypothesis'], s: 'The eagle was only a ___, and was never properly tested.', why: 'A possible explanation that has not yet been tested.' },
];
