/* The case room. Settings appear in this order; each holds its own cases.
   New case: copy a case folder, rewrite it, add it to CASES. New place: add a line to SETTINGS. */
import codicil from './codicil/meta.js';
export const SETTINGS = [
  { id: 'briarwood', name: 'Briarwood Hall', about: 'A Yorkshire country house where nobody is ever quite asleep.' },
];
export const CASES = [codicil];
