/* The passengers. Heads are drawn once (about 100 units tall, centred on 0,0) and shared by map figures and portraits. */
import React from 'react';
import { INK, C, P, Limb, Dot, blob, range } from '../../art/kit.jsx';

const HAIR = { honoria: '#EFE9F7', lionel: '#FFFFFF', albert: '#C98A5E', hugo: '#3F4360' };

function Back({ who }) {
  const h = HAIR[who];
  if (who === 'honoria') return <><P c={h} d={blob(0, -2, 58, 50, 14, 6)} /><P c="#FF9FC0" d={blob(0, -44, 50, 30, 13, 9)} /></>;
  if (who === 'lionel') return <><P c={h} d={blob(-47, 2, 16, 22, 8, 3) + blob(47, 2, 16, 22, 8, 5)} /></>;
  if (who === 'albert') return <P c={h} d="M-46 -20C-54 6 -48 22 -40 24H40C48 22 54 6 46 -20Z" />;
  if (who === 'hugo') return <P c={h} d="M-46 -20C-50 4 -46 14 -40 18H40C46 14 50 4 46 -20Z" />;
  return null;
}
function Front({ who, sw }) {
  const h = HAIR[who];
  if (who === 'honoria') return <>
    <P c={h} d={blob(-30, -24, 17, 14, 7, 4) + blob(0, -32, 18, 13, 7, 8) + blob(30, -24, 17, 14, 7, 2)} /><P d="M-34 -24q5 -6 9 0t-3 5M-4 -32q5 -6 9 0t-3 5M26 -24q5 -6 9 0t-3 5" strokeWidth={sw * 0.7} />
    <P c="#FFDCE6" d="M-50 -26C-34 -50 34 -50 50 -26L48 -38C30 -60 -30 -60 -48 -38Z" /><P c={C.lilac} d="M0 -52C-14 -68 -28 -60 -24 -50C-20 -42 -8 -46 0 -52C8 -46 20 -42 24 -50C28 -60 14 -68 0 -52Z" /><circle cx="0" cy="-52" r="5" fill={C.butter} /></>;
  if (who === 'lionel') return <P d="M-10 -40q3 -10 -2 -14M2 -41q2 -10 8 -13M-22 -26q8 -4 16 -2M10 -28q8 -2 14 2" strokeWidth={sw * 0.8} />;
  if (who === 'albert') return <>
    <P c={h} d="M-44 -8C-46 -30 -30 -36 0 -36C30 -36 46 -30 44 -8Q36 -20 26 -22Q20 -14 10 -24Q0 -14 -10 -24Q-20 -14 -26 -22Q-36 -20 -44 -8Z" />
    <P c="#5F7FC8" d="M-40 -34C-44 -56 -52 -58 -48 -66C-34 -78 34 -78 48 -66C52 -58 44 -56 40 -34Z" /><P c={C.coral} d="M-41 -36L-42 -46H42L41 -36Z" /><P c="#3F4360" d="M-42 -34Q0 -46 42 -34Q30 -24 0 -26Q-30 -24 -42 -34Z" /><circle cx="0" cy="-54" r="7" fill={C.butter} /></>;
  if (who === 'hugo') return <>
    <P c={h} d="M-46 0C-54 -40 -34 -60 4 -58C42 -58 54 -36 46 0Q40 -6 39 -18Q8 -20 -18 -38Q-36 -28 -39 -16Q-40 -6 -46 0Z" />
    <P d="M-8 -50Q14 -48 30 -34M-26 -46Q-16 -48 -10 -46" stroke="#fff" strokeWidth={sw * 0.8} /></>;
  return null;
}

export function Head({ who, mood = 'calm', sw = 3, look = 0 }) {
  const shock = mood === 'shock', cold = mood === 'cold', ex = 17, ey = 4, ear = who === 'albert' ? 11 : 8;
  return <g strokeWidth={sw}>
    <Back who={who} />
    <circle cx="-43" cy="6" r={ear} fill={C.skin} /><circle cx="43" cy="6" r={ear} fill={C.skin} />
    <P c={C.skin} d={who === 'honoria' ? 'M-44 -8C-46 -44 46 -44 44 -8C50 30 28 48 0 48C-28 48 -50 30 -44 -8Z' : who === 'lionel' ? 'M-42 -6C-48 -60 48 -60 42 -6C44 26 26 48 0 48C-26 48 -44 26 -42 -6Z' : 'M-43 -10C-45 -44 45 -44 43 -10C46 26 28 47 0 47C-28 47 -46 26 -43 -10Z'} />
    <Front who={who} sw={sw} />
    <g transform={`translate(${look} 0)`}>
      {who !== 'hugo' && [-1, 1].map(k => <ellipse key={k} cx={27 * k} cy="19" rx={who === 'honoria' ? 9 : 7} ry={who === 'honoria' ? 6 : 4.5} fill="#FFB9A8" stroke="none" />)}
      {shock ? <><circle cx={-ex} cy={ey - 1} r="10" fill="#fff" /><circle cx={ex} cy={ey - 1} r="10" fill="#fff" /><Dot x={-ex} y={ey - 1} r={3} /><Dot x={ex} y={ey - 1} r={3} /></>
        : who === 'hugo' ? <><Dot x={-ex} y={ey} r={4.6} /><Dot x={ex} y={ey} r={4.6} /><P d={`M${-ex - 10} ${ey - 4}Q${-ex} ${ey - 9} ${-ex + 8} ${ey - 3}M${ex - 8} ${ey - 3}Q${ex} ${ey - 9} ${ex + 10} ${ey - 4}`} /></>
        : <><Dot x={-ex} y={ey} r={4.8} /><Dot x={ex} y={ey} r={4.8} /></>}
      {who === 'honoria' && !shock && <P d={`M${-ex - 8} ${ey - 5}l-5 -4M${-ex - 4} ${ey - 8}l-3 -5M${ex + 8} ${ey - 5}l5 -4M${ex + 4} ${ey - 8}l3 -5`} strokeWidth={sw * 0.8} />}
      {who === 'lionel' && <P d="M-30 4a13 13 0 1 0 26 0a13 13 0 1 0 -26 0M4 4a13 13 0 1 0 26 0a13 13 0 1 0 -26 0M-4 3Q0 -1 4 3" />}
      <P d={shock ? 'M-27 -17Q-18 -25 -9 -18M9 -18Q18 -25 27 -17' : cold ? 'M-28 -13L-10 -9M10 -9L28 -13' : who === 'lionel' ? 'M-28 -13Q-18 -21 -9 -15M9 -15Q18 -21 28 -13' : who === 'albert' ? 'M-26 -10Q-20 -15 -10 -15M10 -15Q20 -15 26 -10' : who === 'hugo' ? 'M-28 -9Q-18 -16 -9 -10M9 -14Q20 -22 29 -12' : 'M-26 -10Q-18 -15 -10 -12M10 -12Q18 -15 26 -10'} strokeWidth={who === 'hugo' ? sw * 1.3 : sw} />
      <P d="M-2 9Q-5 17 2 17" />
      {who === 'hugo' && <P c={HAIR.hugo} d="M-1 23Q-10 21 -18 27Q-8 28 -1 25Q8 28 18 27Q10 21 1 23Z" strokeWidth={sw * 0.7} />}
      {shock ? <ellipse cx="0" cy="34" rx="6" ry={who === 'hugo' ? 5 : 8} fill="#8E3B4A" />
        : <P d={cold ? 'M-9 35Q4 37 12 31' : who === 'honoria' ? 'M-11 29Q0 41 11 29' : who === 'lionel' ? 'M-8 31Q1 37 9 30' : who === 'albert' ? 'M-9 32Q-4 28 0 32T9 31' : 'M-7 34Q5 38 12 30'} {...(who === 'honoria' ? { stroke: '#C2465C' } : {})} />}
    </g>
    {shock && <P c={C.brook} d="M54 -26c-2 8 -9 12 -7 19c2 6 11 6 13 0c1 -7 -4 -11 -6 -19Z" />}
  </g>;
}

const TINT = { honoria: '#FFDCE6', lionel: '#D7F0C2', albert: '#D6E5FF', hugo: '#FFF0AE' };
const Flake = ({ x, y, r = 5 }) => <circle cx={x} cy={y} r={r} fill="#fff" strokeWidth="2" />;
export function Portrait({ who, mood = 'calm', className = '', title }) {
  return <svg viewBox="-90 -100 180 200" className={className} role="img" aria-label={title || who}>
    <rect x="-90" y="-100" width="180" height="200" fill={TINT[who]} />
    <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {who === 'honoria' && <><P c={C.wood} d="M-90 -90H90V-76H-90Z" /><P c={C.butter} d="M-84 -94h34v10h-34Z" /><P d="M-74 -60V100M74 -60V100" opacity=".3" /></>}
      {who === 'lionel' && <><P c={C.peri} d="M56 -80H94V20H56Z" /><Flake x={70} y={-56} /><Flake x={80} y={-24} r={4} /><Flake x={68} y={2} r={4} /><P c={C.coral} d="M-90 -30H-62V-18H-90Z" /><P c={C.leaf4} d="M-90 -46H-66V-30H-90Z" /></>}
      {who === 'albert' && <><P d="M-90 -66H-60M60 -66H90" /><circle cx="-72" cy="-50" r="8" stroke={INK} strokeWidth="8" /><circle cx="-72" cy="-50" r="8" stroke={C.butter} strokeWidth="4" /><P d="M-72 -42V-10M-72 -14h8M-72 -22h8" /></>}
      {who === 'hugo' && <><P c={C.amber} d="M-90 -100H-58V26H-90ZM58 -100H90V26H58Z" /><P d="M-90 16H-58M58 16H90M-74 26v10M74 26v10" /></>}
      {who === 'honoria' && <><P c="#FF9FC0" d="M-74 110C-74 74 -46 62 -20 58L20 58C46 62 74 74 74 110Z" /><P c={C.skin} d="M-13 42V60Q0 76 13 60V42Z" /><P c="#fff" d={blob(-26, 76, 18, 14, 8, 3) + blob(26, 76, 18, 14, 8, 5) + blob(0, 90, 18, 14, 8, 7)} /></>}
      {who === 'lionel' && <><P c={C.leaf4} d="M-70 110C-68 76 -44 64 -18 58L18 58C44 64 68 76 70 110Z" /><P c="#fff" d="M-18 56L0 96L18 56Z" /><P c={C.skin} d="M-12 42V56L0 66L12 56V42Z" /><P c={C.coral} d="M0 70L-18 62V80ZM0 70L18 62V80Z" /><P c="#FFF0AE" d="M-46 88l12 -4l4 14l-14 4Z" /></>}
      {who === 'albert' && <><P c="#8FB4FF" d="M-66 110C-66 78 -42 66 -18 60L18 60C42 66 66 78 66 110Z" /><P c={C.skin} d="M-11 42V58H11V42Z" /><P c="#5F7FC8" d="M-20 54Q0 66 20 54L22 68Q0 80 -22 68Z" />{[-1, 1].map(k => range(2, i => <circle key={k + '' + i} cx={14 * k} cy={84 + i * 16} r="4" fill={C.butter} />))}</>}
      {who === 'hugo' && <><P c="#3F4360" d="M-74 110C-72 74 -44 64 -18 58L18 58C44 64 72 74 74 110Z" /><P c="#fff" d="M-18 56L0 104L18 56Z" /><P c={C.skin} d="M-12 42V56L0 64L12 56V42Z" /><P c="#fff" d="M0 68L-20 58V80ZM0 68L20 58V80Z" /><circle cx="0" cy="69" r="4" fill="#fff" /><P d="M-18 58L-36 78L0 110L36 78L18 58" stroke="#8FA0D8" /><P c={C.coral} d={blob(-46, 90, 9, 9, 6, 3)} /></>}
      <Head who={who} mood={mood} sw={3} />
    </g>
  </svg>;
}

/* Map figures. Origin is between the feet; about 126 units tall. */
const At = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>{children}</g>;
const Mini = ({ who, y = -103, look = 0 }) => <g transform={`translate(0 ${y}) scale(.33)`}><Head who={who} look={look} sw={6} /></g>;

export const Honoria = ({ x, y, s }) => <At {...{ x, y, s }}>
  <P c="#fff" d={blob(-10, -5, 11, 6, 7, 3) + blob(11, -5, 11, 6, 7, 5)} />
  <P c="#FF9FC0" d="M-14 -87C-27 -66 -29 -34 -30 -9Q-15 -3 0 -8Q15 -3 30 -9C29 -34 27 -66 14 -87Z" /><P d="M0 -76V-8M-16 -34q-3 12 -4 20M16 -34q3 12 4 20" /><P c={C.lilac} d="M-24 -52Q0 -44 24 -52V-45Q0 -37 -24 -45Z" />
  <Limb d="M-14 -76Q-34 -66 -28 -92" w={11} c="#FF9FC0" /><circle cx="-28" cy="-97" r="4.500" fill={C.skin} /><Limb d="M15 -76Q34 -62 38 -76" w={11} c="#FF9FC0" /><circle cx="39" cy="-81" r="4.500" fill={C.skin} />
  <P c="#fff" d={blob(0, -83, 16, 7, 9, 6)} /><Mini who="honoria" look={4} /></At>;
export const Lionel = ({ x, y, s }) => <At {...{ x, y, s }}>
  <Limb d="M-7 -44L-8 -6" w={13} c={C.wood} /><Limb d="M7 -44L8 -6" w={13} c={C.wood} /><P c={C.coral} d="M-2 0H-20Q-20 -9 -10 -9H-2ZM2 0H20Q20 -9 10 -9H2Z" />
  <P c={C.leaf4} d="M-15 -87C-20 -70 -19 -50 -18 -34Q0 -29 18 -34C19 -50 20 -70 15 -87Z" /><P c="#fff" d="M-6 -88L0 -66L6 -88Z" /><P c={C.coral} d="M0 -80l-7 -4v8ZM0 -80l7 -4v8Z" /><P d="M0 -66V-32" /><Dot x={4} y={-56} r={1.4} /><Dot x={4} y={-46} r={1.4} />
  <Limb d="M-14 -77Q-26 -60 -14 -52" w={11} c={C.leaf4} /><circle cx="-10" cy="-51" r="4.500" fill={C.skin} />
  <Limb d="M15 -77Q30 -70 30 -84" w={11} c={C.leaf4} /><circle cx="30" cy="-89" r="4.500" fill={C.skin} /><circle cx="36" cy="-102" r="8" fill="#D9F1FF" /><P d="M33 -94l-3 6" strokeWidth="3.500" />
  <Mini who="lionel" look={6} /></At>;
export const Albert = ({ x, y, s }) => <At {...{ x, y, s }}>
  <Limb d="M-6 -44L-7 -6" w={12} c="#5F7FC8" /><Limb d="M6 -44L7 -6" w={12} c="#5F7FC8" /><P c="#5A3E36" d="M-1 0H-18Q-18 -8 -9 -8H-1ZM1 0H18Q18 -8 9 -8H1Z" />
  <P c="#8FB4FF" d="M-14 -86C-18 -68 -17 -50 -16 -38Q0 -33 16 -38C17 -50 18 -68 14 -86Z" /><P d="M0 -80V-36" />{[-72, -60, -48].map(q => <g key={q}><circle cx="-6" cy={q} r="2" fill={C.butter} strokeWidth="1.200" /><circle cx="6" cy={q} r="2" fill={C.butter} strokeWidth="1.200" /></g>)}
  <Limb d="M-14 -77Q-24 -62 -14 -56" w={10} c="#8FB4FF" /><Limb d="M14 -77Q24 -62 14 -56" w={10} c="#8FB4FF" /><circle cx="-8" cy="-55" r="4.500" fill={C.skin} /><circle cx="8" cy="-55" r="4.500" fill={C.skin} /><P c="#fff" d="M-12 -52h24l-3 16h-7l-2 -8l-3 8h-6Z" />
  <P c="#5F7FC8" d="M-10 -89Q0 -82 10 -89V-82Q0 -75 -10 -82Z" /><Mini who="albert" look={-5} /></At>;
/* Seated, facing right; origin is the floor beneath the chair. */
export const Hugo = ({ x, y, s }) => <At {...{ x, y, s }}>
  <P c={C.coral} d="M-26 -92Q-32 -60 -26 -38H10V-28H-28Q-38 -60 -34 -94Z" /><P d="M-24 -28L-28 0M6 -28L10 0" strokeWidth="4" />
  <Limb d="M-4 -46L24 -46L26 -8" w={14} c="#3F4360" /><Limb d="M-4 -42L14 -40L34 -18" w={13} c="#4A4E6B" /><P c="#2B2D45" d="M19 0H42Q41 -8 31 -8H19ZM30 -12L42 -24L47 -14L36 -6Z" />
  <P c="#3F4360" d="M-13 -87C-20 -72 -19 -56 -16 -40Q-2 -36 13 -41C16 -58 17 -72 12 -87Z" /><P c="#fff" d="M-3 -88L6 -62L11 -87Z" /><P c="#fff" d="M4 -83l-6 -3v7ZM4 -83l7 -3v7Z" />
  <Limb d="M4 -77Q14 -58 30 -66" w={10} c="#3F4360" /><circle cx="35" cy="-69" r="4.500" fill={C.skin} />
  <Mini who="hugo" look={7} /></At>;
/* Railway staff, who have nothing to hide. */
export const Guard = ({ x, y, s }) => <At {...{ x, y, s }}>
  <P c="#5A3E36" d="M-1 0H-18Q-18 -8 -9 -8H-1ZM2 0H20Q20 -8 10 -8H2Z" /><P c="#4A5A8C" d="M-15 -86C-28 -60 -26 -30 -22 -8Q0 -2 22 -8C26 -30 28 -60 15 -86Z" /><P d="M0 -84V-6" /><Dot x={6} y={-60} c={C.butter} r={2.4} /><Dot x={6} y={-44} c={C.butter} r={2.4} /><P d="M-14 -70Q0 -40 18 -52" stroke={C.butter} />
  <Limb d="M17 -74Q34 -66 36 -50" w={10} c="#4A5A8C" /><circle cx="36" cy="-45" r="4.500" fill={C.skin} /><P d="M30 -36q6 -12 12 0" /><P c={C.butter} d="M29 -36H43V-14H29Z" /><P c={C.stone} d="M27 -14H45V-9H27ZM29 -36L32 -41H40L43 -36Z" />
  <circle cx="0" cy="-100" r="16" fill={C.skin} /><Dot x={-6} y={-101} r={1.8} /><Dot x={7} y={-101} r={1.800} /><P c="#fff" d={blob(0, -89, 14, 9, 8, 4)} /><P d="M-3 -93q4 3 7 0" /><P c="#4A5A8C" d="M-17 -106L-19 -120H19L17 -106Q0 -111 -17 -106Z" /><P c="#2B2D45" d="M-17 -106Q0 -112 18 -106Q8 -101 -4 -103Z" /></At>;
export const Driver = ({ x, y, s }) => <At {...{ x, y, s }}>
  <P c="#5F7FC8" d="M-15 -86C-20 -50 -18 -30 -18 0H18C18 -30 20 -50 15 -86Z" /><P c="#8FB4FF" d="M-10 -66H10V-40H-10Z" /><Limb d="M-14 -74Q-32 -66 -38 -58" w={10} c="#5F7FC8" /><Limb d="M13 -74Q0 -52 -20 -54" w={10} c="#5F7FC8" />
  <P d="M4 -48L-46 -60" strokeWidth="5" /><P c={C.stone} d="M-46 -68L-74 -70L-78 -56L-48 -52Z" /><P c={C.wood} d="M-76 -70Q-62 -84 -50 -70Z" /><P d="M-68 -88q-4 -5 0 -9M-60 -90q-4 -5 0 -9" />
  <circle cx="-40" cy="-58" r="4.500" fill={C.skin} /><circle cx="-18" cy="-54" r="4.500" fill={C.skin} />
  <circle cx="0" cy="-100" r="16" fill={C.skin} /><Dot x={-9} y={-101} r={1.8} /><Dot x={2} y={-101} r={1.8} /><P d="M-8 -93q5 4 10 0" /><P c="#3F4360" d="M-17 -106C-16 -122 14 -124 17 -106ZM-17 -106L-26 -104" /></At>;
