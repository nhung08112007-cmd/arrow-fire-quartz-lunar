import React from 'react';
const D = {
  speak: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9q2 3 0 6M18.500 6.500q4 5.500 0 11',
  book: 'M12 6Q8 3.500 3.500 5v13.500Q8 17 12 19.500Q16 17 20.500 18.500V5Q16 3.500 12 6ZM12 6v13.500',
  case: 'M5 4h11.500a2 2 0 0 1 2 2v14H7a2 2 0 0 1 -2 -2ZM5 17.500h13.500M9 8.500h6M9 12h4',
  scales: 'M12 4v16M8 20h8M4 7.500h16M12 5.500l-1 2h2ZM4.500 7.500L2 14h5.500ZM19.500 7.500L17 14h5.500ZM2 14q2.700 3.500 5.500 0M17 14q2.700 3.500 5.500 0',
  spark: 'M11 3q1.200 7 7.500 8q-6.300 1 -7.500 8q-1.200 -7 -7.500 -8q6.300 -1 7.500 -8ZM19 16v5M16.500 18.500h5',
  image: 'M3.500 5h17v14h-17ZM3.500 16l5 -5l4 4l3 -3l5 4.500M15.500 9h.01',
  help: 'M8.500 9a3.500 3.500 0 1 1 5.200 3.100q-1.700 1 -1.700 2.900M12 18.800h.01',
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', x: 'M6 6l12 12M18 6L6 18', check: 'M4.500 12.500l5 5L19.500 7',
  fit: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', lens: 'M10.500 4a6.500 6.500 0 1 0 0 13a6.500 6.500 0 1 0 0 -13M15.500 15.500L21 21',
  bolt: 'M13 2.500L5 13.500h6l-1 8l8 -11h-6Z', pin: 'M8 3.500h8l-1.500 6l3.500 4H6l3.500 -4ZM12 13.500V21', arrow: 'M4 12h15M13 6l6 6l-6 6', back: 'M20 12H5M11 6l-6 6l6 6',
  bulb: 'M9 17.500h6M10 20.500h4M9 17.500q0 -3 -2 -5a6.500 6.500 0 1 1 10 0q-2 2 -2 5', move: 'M12 3v18M3 12h18M9.500 5.500L12 3l2.500 2.500M9.500 18.500L12 21l2.500 -2.500M5.500 9.500L3 12l2.500 2.500M18.500 9.500L21 12l-2.500 2.500',
};
export const Icon = ({ n, s = 20, fill = 'none' }) => <svg viewBox="0 0 24 24" width={s} height={s} fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0"><path d={D[n]} /></svg>;
export const Flag = () => <svg viewBox="0 0 21 15" width="21" height="15" aria-hidden="true" className="shrink-0"><rect x="1" y="1" width="19" height="13" rx="2" fill="#E5384B" stroke="#1E1E1E" strokeWidth="1.500" /><path d="M10.500 3.600l1 2.800h2.900l-2.300 1.800l.8 2.800l-2.400 -1.700l-2.400 1.700l.8 -2.800l-2.300 -1.800h2.900Z" fill="#FFE066" /></svg>;
