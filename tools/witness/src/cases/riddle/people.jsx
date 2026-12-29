/* The college. Heads are drawn once (about 100 units tall, centred on 0,0) and shared by map figures and portraits. */
import React from 'react';
import { INK, C, P, Limb, Dot, blob, range } from '../../art/kit.jsx';

const HAIR = { vivian: '#F3D9A0', prudence: '#C9C6DA', dilys: '#3B2B33', lionel: '#F4F2FA' };
const SKIN = { vivian: C.skin, prudence: C.skin, dilys: '#B9795A', lionel: C.skin };
const GOWN = '#4A4870', NAVY = '#5F7FC8';
const FACE = {
  vivian: 'M-39 -12C-41 -46 41 -46 39 -12C41 20 20 52 0 52C-20 52 -41 20 -39 -12Z',
  prudence: 'M-47 -8C-49 -42 49 -42 47 -8C51 28 30 46 0 46C-30 46 -51 28 -47 -8Z',
  dilys: 'M-42 -10C-44 -45 44 -45 42 -10C45 25 25 48 0 48C-25 48 -45 25 -42 -10Z',
  lionel: 'M-37 -18C-39 -62 39 -62 37 -18C40 22 22 56 0 56C-22 56 -40 22 -37 -18Z',
};
function Back({ who }) {
  const h = HAIR[who];
  if (who === 'vivian') return <><circle cx="4" cy="-66" r="19" fill={h} /><P d="M-6 -70q10 -10 20 0M-6 -60q10 8 20 0" /><P c={h} d={blob(0, -16, 47, 44, 12, 4)} /></>;
  if (who === 'prudence') return <P c={h} d={blob(-42, 2, 17, 22, 8, 3) + blob(42, 2, 17, 22, 8, 5)} />;
  if (who === 'dilys') return <><P c={h} d={blob(-44, -34, 26, 25, 10, 3) + blob(44, -34, 26, 25, 10, 6)} /><P c={h} d={blob(0, -18, 48, 42, 13, 4)} /></>;
  return <P c={h} d={blob(-38, 0, 13, 20, 7, 3) + blob(38, 0, 13, 20, 7, 5)} />;
}
function Front({ who, sw }) {
  const h = HAIR[who], fine = sw * 0.75;
  if (who === 'vivian') return <><P c={h} d="M-43 4C-50 -40 -30 -58 0 -58C30 -58 50 -40 43 4Q35 -6 34 -20Q22 -24 10 -42Q-8 -20 -34 -18Q-36 -6 -43 4Z" /><P d="M10 -42Q18 -50 28 -48M10 -42Q-6 -52 -24 -44" strokeWidth={fine} /><P d="M-20 -72L26 -58" stroke={INK} strokeWidth={sw * 2.6} /><P d="M-19 -72L25 -58" stroke={C.coral} strokeWidth={sw * 1.3} /></>;
  if (who === 'prudence') return <><P c={h} d={blob(0, -24, 46, 16, 11, 5)} /><P c="#4A4E6B" d="M-42 -32C-44 -82 44 -82 42 -32Z" /><P c={C.butter} d="M-43 -32V-44Q0 -54 43 -44V-32Q0 -42 -43 -32Z" /><P c="#4A4E6B" d="M-60 -36Q-52 -26 0 -34T60 -36Q58 -20 0 -24T-60 -36Z" /></>;
  if (who === 'dilys') return <><P c={h} d={'M-44 -4' + 'Q-54 -40 -28 -52Q0 -66 28 -52Q54 -40 44 -4Q36 -10 34 -20Q22 -18 14 -30Q2 -16 -12 -28Q-22 -16 -34 -20Q-36 -10 -44 -4Z'} /><P c={C.coral} d="M-58 -20l10 -8l6 12l-10 6ZM58 -20l-10 -8l-6 12l10 6Z" /></>;
  return <><P d="M-20 -46Q0 -54 20 -46M-14 -38Q0 -43 14 -38" strokeWidth={fine} /></>;
}
export function Head({ who, mood = 'calm', sw = 3, look = 0 }) {
  const shock = mood === 'shock', cold = mood === 'cold', ex = 17, ey = 4, fair = who !== 'dilys';
  return <g strokeWidth={sw}>
    <Back who={who} />{who !== 'dilys' && [-1, 1].map(k => <circle key={k} cx={(who === 'lionel' ? 39 : 42) * k} cy="6" r="8" fill={SKIN[who]} />)}
    <P c={SKIN[who]} d={FACE[who]} /><Front who={who} sw={sw} />
    {who === 'vivian' && [-1, 1].map(k => <P key={k} c={C.brook} d={`M${43 * k} 14l5 9l-5 9l-5 -9Z`} />)}
    <g transform={`translate(${look} 0)`}>
      {[-1, 1].map(k => <ellipse key={k} cx={(who === 'vivian' ? 25 : 28) * k} cy="21" rx="8" ry="5" fill={fair ? '#FFB9A8' : '#E08A6E'} stroke="none" />)}
      {shock ? [-1, 1].map(k => <g key={k}><circle cx={ex * k} cy={ey - 1} r="10" fill="#fff" /><Dot x={ex * k} y={ey - 1} r={3} /></g>)
        : who === 'lionel' ? <><Dot x={-ex} y={ey + 1} r={4} /><Dot x={ex} y={ey + 1} r={4} /></> : <><Dot x={-ex} y={ey} r={4.8} /><Dot x={ex} y={ey} r={4.8} /></>}
      {who === 'vivian' && <><circle cx={-ex} cy={ey} r="13" /><circle cx={ex} cy={ey} r="13" /><P d="M-4 2Q0 -2 4 2M-30 2l-9 -4M30 2l9 -4" /></>}
      {who === 'lionel' && <><ellipse cx={-ex} cy={ey + 1} rx="12" ry="10" /><ellipse cx={ex} cy={ey + 1} rx="12" ry="10" /><P d="M-5 2Q0 -4 5 2" /><P c={HAIR.lionel} d="M-34 -10Q-26 -26 -8 -14Q-18 -10 -34 -10ZM34 -10Q26 -26 8 -14Q18 -10 34 -10Z" strokeWidth={sw * 0.8} /></>}
      {who !== 'lionel' && <P d={shock ? 'M-27 -18Q-18 -26 -9 -19M9 -19Q18 -26 27 -18' : cold ? 'M-28 -14L-10 -12M10 -12L28 -14' : who === 'prudence' ? 'M-28 -12Q-18 -18 -10 -12M10 -12Q18 -18 28 -12' : who === 'dilys' ? 'M-27 -13Q-18 -21 -10 -15M10 -15Q18 -21 27 -13' : 'M-28 -15Q-18 -21 -9 -16M9 -16Q18 -21 28 -15'} />}
      {who === 'prudence' ? <P c="#FFC9B8" d="M-6 14a6.500 6 0 1 0 12 0" /> : who === 'lionel' ? <P d="M-1 8Q-9 24 3 24" /> : <P d="M-2 10Q-5 18 2 18" />}
      {who === 'dilys' && [[-30, 14], [-23, 12], [23, 12], [30, 14]].map(([x, y]) => <Dot key={x} x={x} y={y} r={1.5} c="#7E4A36" />)}
      {shock ? <ellipse cx="0" cy={who === 'lionel' ? 40 : 35} rx="6" ry="7.500" fill="#8E3B4A" />
        : who === 'dilys' && !cold ? <P c="#fff" d="M-13 28Q0 32 13 28Q10 41 0 41Q-10 41 -13 28Z" strokeWidth={sw * 0.8} />
        : who === 'vivian' ? <P c="#D9607A" d={cold ? 'M-8 34Q0 30 8 34Q0 38 -8 34Z' : 'M-9 32Q-4 28 0 30Q4 28 9 32Q0 40 -9 32Z'} strokeWidth={sw * 0.7} />
        : <P d={cold ? 'M-8 34Q2 36 10 32' : who === 'lionel' ? 'M-9 39Q0 36 9 39' : 'M-10 31Q0 38 10 31'} />}
    </g>
    {shock && <P c={C.brook} d="M56 -26c-2 8 -9 12 -7 19c2 6 11 6 13 0c1 -7 -4 -11 -6 -19Z" />}
  </g>;
}
const TINT = { vivian: '#E6D8FF', prudence: '#D6E5FF', dilys: '#FFF0AE', lionel: '#D7F0C2' };
const Books = ({ x, y, n, seed = 0 }) => range(n, i => <P key={i} c={[C.coral, C.leaf4, C.butter, C.lilac, C.brook][(i + seed) % 5]} d={`M${x + i * 11} ${y}v${-26 - (i * 7 + seed) % 3 * 5}h10V${y}Z`} />);
export function Portrait({ who, mood = 'calm', className = '', title }) {
  return <svg viewBox="-90 -100 180 200" className={className} role="img" aria-label={title || who}>
    <rect x="-90" y="-100" width="180" height="200" fill={TINT[who]} />
    <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {who === 'vivian' && <><Books x={-90} y={-46} n={4} /><Books x={50} y={-46} n={4} seed={2} /><P c={C.wood2} d="M-94 -46h52v8h-52ZM46 -46h52v8h-52Z" /></>}
      {who === 'prudence' && <><P c={C.wood} d="M-84 -78h30v64h-30ZM56 -78h30v64h-30Z" />{[[-77, -66], [-63, -66], [-77, -38], [-63, -38], [63, -66], [77, -66], [63, -38], [77, -38]].map(([x, y]) => <g key={x + '' + y}><circle cx={x} cy={y} r="4.500" fill={C.butter} strokeWidth="2" /><P d={`M${x} ${y + 4}v11h4`} strokeWidth="2" /></g>)}</>}
      {who === 'dilys' && <><P c="#E9B98A" d="M-94 -40H94V100H-94Z" /><P d="M-94 -10H94M-94 22H94M-70 -40V-10M70 -40V-10M-84 -10V22M84 -10V22M-70 22V60M70 22V60" /><P d="M-80 -40V-58M-60 -40V-58M62 -40V-58M82 -40V-58" strokeWidth="4" /></>}
      {who === 'lionel' && <>{[[-72, C.lilac], [-54, C.coral], [58, C.brook], [76, C.leaf2]].map(([x, c]) => <P key={x} c={c} d={`M${x - 8} -44v-14h4v-7h8v7h4v14Z`} />)}<P c={C.wood2} d="M-94 -44h52v8h-52ZM46 -44h52v8h-52Z" /></>}
      {who === 'vivian' && <><P c={C.lilac} d="M-62 110C-60 78 -42 66 -18 60L18 60C42 66 60 78 62 110Z" /><P c={C.skin} d="M-10 46V60L0 74L10 60V46Z" /><P c={GOWN} d="M-78 110C-76 76 -52 66 -26 62Q-34 84 -32 110ZM78 110C76 76 52 66 26 62Q34 84 32 110Z" />{range(6, i => <circle key={i} cx={-15 + i * 6} cy={66 + Math.sin(i / 5 * Math.PI) * 13} r="3.500" fill="#fff" strokeWidth="1.800" />)}</>}
      {who === 'prudence' && <><P c="#4A4E6B" d="M-76 110C-74 74 -48 62 -20 58L20 58C48 62 74 74 76 110Z" /><P c="#fff" d="M-18 56L0 86L18 56Z" /><P c={C.coral} d="M-5 62H5L7 88L0 96L-7 88Z" /><P d="M-20 58L-32 78L0 106L32 78L20 58" /><Dot x={0} y={106} /><circle cx="44" cy="90" r="8" /><P d="M44 98v10M40 96l-6 10" /></>}
      {who === 'dilys' && <><P c={C.leaf2} d="M-70 110C-68 76 -46 66 -18 62L18 62C46 66 68 76 70 110Z" /><P c={SKIN.dilys} d="M-11 44V60H11V44Z" /><P c={C.butter} d="M-34 58Q0 84 34 58L38 74Q0 102 -38 74Z" /><P c={C.butter} d="M16 78L36 72L44 110H22Z" /><P d="M-20 66l-5 15M-6 71l-2 17M8 71l2 17M22 66l5 15M21 90l19 -5M24 102l19 -5" stroke={C.wine} strokeWidth="6" /></>}
      {who === 'lionel' && <><P c="#4F8A63" d="M-66 110C-64 78 -42 66 -18 62L18 62C42 66 64 78 66 110Z" /><P c="#fff" d="M-18 60L0 104L18 60Z" /><P c={C.leaf} d="M-20 62L0 108L-28 84ZM20 62L0 108L28 84Z" /><P c={C.wine} d="M-4 68L-20 60V78ZM4 68L20 60V78Z" /><circle cx="0" cy="69" r="5" fill={C.wine} /></>}
      <Head who={who} mood={mood} sw={3} />
    </g></svg>;
}

/* Map figures. Origin is between the feet; about 126 units tall. */
const At = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>{children}</g>;
const Mini = ({ who, y = -103, look = 0, r = 0 }) => <g transform={`translate(0 ${y}) rotate(${r}) scale(.33)`}><Head who={who} look={look} sw={6} /></g>;
const Hand = ({ x, y, c = C.skin }) => <circle cx={x} cy={y} r="4.500" fill={c} />;
const Shoes = ({ c }) => <P c={c} d="M-1 0H-20Q-19 -9 -10 -9H-1ZM1 0H20Q19 -9 10 -9H1Z" />;

export const Vivian = p => <At {...p}>
  <P c={GOWN} d="M-15 -86C-30 -58 -34 -30 -36 -8Q0 2 36 -8C34 -30 30 -58 15 -86Z" /><Limb d="M-6 -24L-7 -6" w={8} c={C.skin} /><Limb d="M6 -24L7 -6" w={8} c={C.skin} /><Shoes c={C.wine} />
  <P c={C.lilac} d="M-12 -87C-15 -64 -18 -40 -20 -18Q0 -12 20 -18C18 -40 15 -64 12 -87Z" /><P c={GOWN} d="M-14 -87C-26 -60 -30 -34 -32 -10L-18 -8Q-18 -50 -8 -87ZM14 -87C26 -60 30 -34 32 -10L18 -8Q18 -50 8 -87Z" />
  <Limb d="M-14 -76Q-30 -62 -14 -54" w={10} c={GOWN} /><Limb d="M14 -76Q30 -62 14 -54" w={10} c={GOWN} /><P c="#C9A8FF" d="M-11 -68H13V-42H-11Z" /><P d="M-6 -68V-42" /><Hand x={-11} y={-52} /><Hand x={13} y={-50} /><Mini who="vivian" look={4} /></At>;
export const Prudence = p => <At {...p}>
  <Shoes c="#2B2D45" /><P c="#4A4E6B" d="M-18 -87C-27 -62 -28 -34 -27 -8Q0 -2 27 -8C28 -34 27 -62 18 -87Z" /><P c="#fff" d="M-8 -88L0 -74L8 -88Z" /><P c={C.coral} d="M-3 -84H3L4 -72L0 -68L-4 -72Z" /><P d="M0 -66V-5" />{[-58, -44, -30].map(q => <circle key={q} cx="6" cy={q} r="2.500" fill={C.butter} strokeWidth="1.200" />)}
  <Limb d="M-17 -76Q-34 -62 -24 -48" w={12} c="#4A4E6B" /><Hand x={-21} y={-45} /><Limb d="M17 -76Q34 -66 34 -54" w={12} c="#4A4E6B" /><Hand x={34} y={-49} /><circle cx="36" cy="-38" r="7" /><P d="M36 -31v13h4M32 -32l-6 12M41 -33l7 10" strokeWidth="2.500" /><P c={C.leaf} d={blob(-31, -62, 6, 4, 6, 3)} strokeWidth="1.500" /><Mini who="prudence" look={3} y={-104} /></At>;
export const Dilys = p => <At {...p}>
  <Limb d="M-6 -34L-7 -6" w={9} c="#8C88A6" /><Limb d="M6 -34L7 -6" w={9} c={SKIN.dilys} /><Shoes c="#8A5A4A" /><P c={NAVY} d="M-15 -52C-19 -44 -22 -36 -23 -26Q0 -20 23 -26C22 -36 19 -44 15 -52Z" /><P d="M-8 -48L-11 -24M0 -48V-23M8 -48L11 -24" strokeWidth="1.500" />
  <P c={C.leaf2} d="M-14 -87C-18 -72 -18 -58 -17 -48Q0 -43 17 -48C18 -58 18 -72 14 -87Z" /><Limb d="M-14 -77Q-34 -72 -38 -60" w={10} c={C.leaf2} /><Hand x={-41} y={-57} c={SKIN.dilys} /><Limb d="M14 -77Q32 -78 24 -98" w={10} c={C.leaf2} /><Hand x={22} y={-101} c={SKIN.dilys} />
  <P c={C.butter} d="M-13 -87Q0 -76 13 -87L14 -80Q0 -68 -14 -80Z" /><P c={C.butter} d="M-10 -78L-2 -76L-4 -46H-14Z" /><P d="M-11 -70l8 1M-12 -62l8 1M-13 -54l8 1M-5 -80l-1 6M5 -80l1 6" stroke={C.wine} strokeWidth="3" /><Mini who="dilys" look={-4} r={-3} /></At>;
export const Lionel = p => <At {...p}>
  <Limb d="M-6 -44L-7 -6" w={12} c="#5E5A72" /><Limb d="M6 -44L7 -6" w={12} c="#5E5A72" /><Shoes c="#2B2D45" /><P c="#4F8A63" d="M-13 -92C-18 -68 -19 -50 -19 -36Q0 -30 19 -36C19 -50 18 -68 13 -92Z" /><P c="#fff" d="M-7 -92L0 -66L7 -92Z" /><P c={C.wine} d="M0 -86l-9 -4v9ZM0 -86l9 -4v9Z" /><P d="M0 -66V-34" /><P c={C.leaf} d="M-19 -56H19V-49H-19Z" />
  <Limb d="M-13 -82Q-30 -66 -16 -58" w={10} c="#4F8A63" /><Hand x={-12} y={-57} /><Limb d="M13 -82Q28 -66 22 -56" w={10} c="#4F8A63" /><Hand x={20} y={-53} /><P d="M-12 -60Q-6 -70 -2 -64" stroke={C.butter} strokeWidth="1.500" /><circle cx="-12" cy="-64" r="6.500" fill="#fff" /><P d="M-12 -64v-4M-12 -64l3 1" strokeWidth="1.500" /><Mini who="lionel" look={-3} y={-111} r={-4} /></At>;
export const Mini4 = { Cook: p => <At {...p}><Shoes c="#5E5A72" /><P c="#fff" d="M-17 -86C-26 -60 -26 -34 -25 -8Q0 -2 25 -8C26 -34 26 -60 17 -86Z" /><P c={C.coral} d="M-17 -86Q-24 -66 -25 -50H-13L-10 -86ZM17 -86Q24 -66 25 -50H13L10 -86Z" /><Limb d="M-16 -74Q-30 -60 -22 -48" w={11} c={C.coral} /><Hand x={-19} y={-46} /><Limb d="M16 -74Q34 -70 38 -84" w={11} c={C.coral} /><Hand x={39} y={-88} /><P d="M40 -90V-112" strokeWidth="4" /><ellipse cx="41" cy="-117" rx="6" ry="8" fill={C.wood} /><circle cx="0" cy="-100" r="17" fill={C.skin} /><Dot x={-5} y={-101} /><Dot x={8} y={-101} /><P d="M-3 -93q5 4 10 0" /><P c="#fff" d={blob(0, -120, 19, 12, 8, 3)} /></At> };
