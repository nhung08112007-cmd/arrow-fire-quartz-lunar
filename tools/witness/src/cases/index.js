/* The case room. Settings appear in this order; each holds its own cases.
   New case: copy a case folder, rewrite it, add it to CASES. New place: add a line to SETTINGS. */
import codicil from './codicil/meta.js';
import sleeper from './sleeper/meta.js';
import curtain from './curtain/meta.js';
import lastentry from './lastentry/meta.js';
import riddle from './riddle/meta.js';
import nightingale from './nightingale/meta.js';
import marrow from './marrow/meta.js';
import footprints from './footprints/meta.js';
export const SETTINGS = [
  { id: 'briarwood', name: 'Briarwood Hall', about: 'A Yorkshire country house where nobody is ever quite asleep.' },
  { id: 'railway', name: 'The Night Trains', about: 'Sleeping cars, dining cars, and a great many people who were somewhere else at the time.' },
  { id: 'theatre', name: 'The Marchmont Theatre', about: 'A West End playhouse with a leaking roof and a full company of professional pretenders.' },
  { id: 'coast', name: 'Gull Rock', about: 'A lighthouse at the wet end of Cornwall. Visitors come for the peace, and generally disturb it.' },
  { id: 'college', name: 'St Hild’s College', about: 'An Oxford college of great learning, where the most dangerous thing in the building is a footnote.' },
  { id: 'saleroom', name: 'Pettigrew’s Auction Rooms', about: 'A London saleroom where everything has its price, and a surprising number of people have theirs.' },
  { id: 'village', name: 'Little Wickering', about: 'A Wiltshire village of two hundred people, all of them charming, and none of them prepared to come second.' },
  { id: 'highlands', name: 'Castle Drumnaldie', about: 'A hotel in the Scottish Highlands, with four feet of snow, eleven ghosts and one bathroom.' },
];
export const CASES = [codicil, sleeper, curtain, lastentry, riddle, nightingale, marrow, footprints];
