/* Pettigrew's. Heads are drawn once (about 100 units tall, centred on 0,0) and shared by map figures and portraits. */
import React from 'react';
import { INK, C, P, Limb, Dot, blob, range } from '../../art/kit.jsx';

const HAIR = { octavia: '#E4E0F0', barnaby: '#D9763F', ambrose: '#6B6480', fabian: '#B5653A' };
const SKIN = { octavia: '#A8694C', barnaby: C.skin, ambrose: '#F6D2B0', fabian: C.skin };
const MUST = '#F2BE55', BAIZE = '#3F9A6B', BLUE = '#6E8BD0';
const FACE = {
  octavia: 'M-40 -12C-42 -46 42 -46 40 -12C42 22 22 51 0 51C-22 51 -42 22 -40 -12Z',
  barnaby: 'M-40 -16C-42 -54 42 -54 40 -16C42 20 32 52 12 54H-12C-32 52 -42 20 -40 -16Z',
  ambrose: 'M-42 -10C-44 -45 44 -45 42 -10C44 20 22 49 0 49C-22 49 -44 20 -42 -10Z',
  fabian: 'M-50 -4C-52 -42 52 -42 50 -4C56 32 32 50 0 50C-32 50 -56 32 -50 -4Z',
};
function Back({ who }) {
  const h = HAIR[who];
  if (who === 'octavia') return <P c={h} d={blob(0, -14, 50, 46, 13, 4)} />;
  if (who === 'barnaby') return <P c={h} d={blob(-38, -2, 11, 18, 7, 3) + blob(38, -2, 11, 18, 7, 5)} />;
  if (who === 'ambrose') return <P c={h} d={blob(-38, -18, 24, 28, 9, 3) + blob(38, -18, 24, 28, 9, 6) + blob(0, -38, 34, 22, 10, 4)} />;
  return <P c={h} d={blob(0, -18, 54, 36, 14, 7)} />;
}
function Front({ who, sw }) {
  const h = HAIR[who], fine = sw * 0.75;
  if (who === 'octavia') return <><P c={h} d="M-46 6C-56 -40 -30 -62 4 -60C40 -60 56 -36 46 6Q36 -4 36 -18Q26 -14 20 -26Q10 -14 0 -28Q-10 -16 -20 -30Q-26 -14 -37 -16Q-36 -2 -46 6Z" /><P d="M-20 -30Q-10 -46 8 -48M0 -28Q12 -42 28 -42" strokeWidth={fine} />{[-1, 1].map(k => <g key={k}><circle cx={43 * k} cy="16" r="5" fill={C.butter} /><circle cx={43 * k} cy="30" r="9" fill={C.butter} /></g>)}</>;
  if (who === 'barnaby') return <><P c={h} d="M-41 -18C-42 -50 -20 -58 0 -58S42 -50 41 -18Q34 -30 30 -40Q0 -30 -30 -40Q-34 -30 -41 -18Z" /><P d="M-14 -56V-37M4 -58V-36M20 -54V-38" strokeWidth={fine} /></>;
  if (who === 'ambrose') return <><P c={h} d="M-44 -8Q-50 -40 -20 -44Q0 -34 20 -44Q50 -40 44 -8Q36 -16 34 -28Q0 -20 -34 -28Q-36 -16 -44 -8Z" /><P d="M-44 -26Q0 -40 44 -26" strokeWidth={sw * 1.6} /></>;
  return <><P c={h} d="M-52 14C-58 -30 -46 -52 -14 -50Q0 -60 14 -50C46 -52 58 -30 52 14Q44 22 40 10Q38 -8 34 -22Q22 -18 14 -30Q0 -18 -14 -30Q-22 -18 -34 -22Q-38 -8 -40 10Q-44 22 -52 14Z" /></>;
}
export function Head({ who, mood = 'calm', sw = 3, look = 0 }) {
  const shock = mood === 'shock', cold = mood === 'cold', ex = 17, ey = 4, ear = who === 'barnaby' || who === 'ambrose';
  return <g strokeWidth={sw}>
    <Back who={who} />{ear && [-1, 1].map(k => <circle key={k} cx={42 * k} cy="6" r="8" fill={SKIN[who]} />)}
    <P c={SKIN[who]} d={FACE[who]} /><Front who={who} sw={sw} />
    <g transform={`translate(${look} 0)`}>
      {[-1, 1].map(k => <ellipse key={k} cx={(who === 'fabian' ? 31 : 27) * k} cy="19" rx={who === 'fabian' ? 11 : 8} ry={who === 'fabian' ? 8 : 5} fill={who === 'octavia' ? '#D27F63' : who === 'fabian' ? '#FF9FA0' : '#FFB9A8'} stroke="none" />)}
      {shock ? [-1, 1].map(k => <g key={k}><circle cx={ex * k} cy={ey - 1} r="10" fill="#fff" /><Dot x={ex * k} y={ey - 1} r={3} /></g>)
        : who === 'fabian' && !cold ? <P d="M-26 5Q-17 -6 -8 5M8 5Q17 -6 26 5" strokeWidth={sw * 1.2} />
        : <><Dot x={-ex} y={ey} r={4.8} /><Dot x={ex} y={ey} r={4.8} /></>}
      {who === 'octavia' && !shock && <><P c={C.leaf3} d="M-28 -1Q-18 -12 -8 -1ZM8 -1Q18 -12 28 -1Z" strokeWidth={sw * 0.8} /></>}
      {who === 'ambrose' && <><circle cx={-ex} cy={ey} r="13" /><P d="M-4 3Q0 -1 4 3" /><circle cx={ex} cy={ey} r="15" strokeWidth={sw * 1.8} /><circle cx={ex} cy={ey} r="10" /><P d="M30 -4L43 -22" strokeWidth={sw * 1.3} /></>}
      {who === 'barnaby' ? <P c={HAIR.barnaby} d={shock ? 'M-30 -18Q-18 -30 -7 -20Q-18 -16 -30 -18ZM30 -18Q18 -30 7 -20Q18 -16 30 -18Z' : 'M-30 -10Q-20 -24 -7 -14Q-18 -10 -30 -10ZM30 -10Q20 -24 7 -14Q18 -10 30 -10Z'} strokeWidth={sw * 0.8} />
        : <P d={shock ? 'M-27 -18Q-18 -26 -9 -19M9 -19Q18 -26 27 -18' : cold ? 'M-28 -14L-10 -12M10 -12L28 -14' : who === 'octavia' ? 'M-30 -14Q-20 -26 -8 -18M8 -18Q20 -26 30 -14' : who === 'fabian' ? 'M-28 -12Q-18 -21 -8 -14M8 -14Q18 -21 28 -12' : 'M-28 -17Q-18 -20 -9 -14M9 -14Q18 -20 28 -17'} />}
      {who === 'barnaby' ? <P c="#FFC9B8" d="M-6 12a6.500 6 0 1 0 12 0" /> : who === 'fabian' ? <circle cx="0" cy="14" r="7" fill="#FFC0B0" /> : <P d="M-2 9Q-5 17 2 17" />}
      {who === 'barnaby' && <P c={HAIR.barnaby} d="M0 24C-10 16 -30 22 -34 44C-24 36 -10 40 0 34C10 40 24 36 34 44C30 22 10 16 0 24Z" />}
      {shock ? <ellipse cx="0" cy={who === 'barnaby' ? 44 : 35} rx="6" ry="7" fill="#8E3B4A" />
        : who === 'octavia' ? <P c="#C2465C" d="M-11 31Q-4 26 0 29Q4 26 11 31Q0 42 -11 31Z" strokeWidth={sw * 0.7} />
        : who === 'fabian' && !cold ? <P c="#8E3B4A" d="M-15 26Q0 31 15 26Q12 42 0 42Q-12 42 -15 26Z" strokeWidth={sw * 0.8} />
        : <P d={who === 'barnaby' ? 'M-6 45Q0 43 6 45' : cold ? 'M-8 34Q2 36 10 32' : 'M-7 33Q0 37 7 33'} />}
    </g>
    {shock && <P c={C.brook} d="M58 -26c-2 8 -9 12 -7 19c2 6 11 6 13 0c1 -7 -4 -11 -6 -19Z" />}
  </g>;
}
const TINT = { octavia: '#D7F0C2', barnaby: '#CDEBFF', ambrose: '#FFF0AE', fabian: '#FFDCE6' };
const Dial = ({ x, y, r, a = 0 }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#fff" /><P d={`M0 0L${Math.cos(a) * r * .6} ${Math.sin(a) * r * .6}M0 0L${Math.cos(a + 2) * r * .42} ${Math.sin(a + 2) * r * .42}`} /></g>;
export function Portrait({ who, mood = 'calm', className = '', title }) {
  return <svg viewBox="-90 -100 180 200" className={className} role="img" aria-label={title || who}>
    <rect x="-90" y="-100" width="180" height="200" fill={TINT[who]} />
    <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {who === 'octavia' && [[-84, C.brook], [54, '#FFC4D6']].map(([x, c], i) => <g key={x}><P c={C.butter} d={`M${x - 6} -84h42v52h-42Z`} /><P c={c} d={`M${x} -78h30v40h-30Z`} /><P c={i ? C.leaf : C.coral} d={i ? `M${x + 4} -38q11 -26 22 0Z` : `M${x} -48l12 -14l18 24h-30Z`} /></g>)}
      {who === 'barnaby' && <><P c={C.wood} d="M-94 -30h44v60h-44ZM52 -48h44v78h-44Z" /><P d="M-94 -30L-50 30M-50 -30L-94 30M52 -48L96 30" strokeWidth="2" /><P c={BLUE} d="M-82 -30q-6 -20 6 -26v-10h12v10q12 6 6 26Z" /></>}
      {who === 'ambrose' && <><Dial x={-70} y={-62} r={17} a={1} /><Dial x={72} y={-68} r={14} a={3} /><Dial x={-76} y={-14} r={11} a={4} /><Dial x={74} y={-22} r={17} a={5.4} /></>}
      {who === 'fabian' && <><P c="#fff" d="M-94 -20h34v50h-34ZM60 -20h34v50h-34Z" /><P d="M-94 -20V-60Q-70 -80 -58 -56V30M94 -20V-60Q70 -80 58 -56V30" strokeWidth="5" stroke={C.wood2} /></>}
      {who === 'octavia' && <><P c={BAIZE} d="M-64 110C-62 78 -44 66 -20 62L20 62C44 66 62 78 64 110Z" /><P c={SKIN.octavia} d="M-11 46V60L-30 66L0 100L30 66L11 60V46Z" /><P c={BAIZE} d="M-34 64L0 104L-20 110H-50ZM34 64L0 104L20 110H50Z" />{range(7, i => <circle key={i} cx={-21 + i * 7} cy={66 + Math.sin(i / 6 * Math.PI) * 14} r="5" fill={C.coral} strokeWidth="2" />)}</>}
      {who === 'barnaby' && <><P c="#fff" d="M-74 110C-72 76 -48 64 -18 60L18 60C48 64 72 76 74 110Z" /><P c={BAIZE} d="M-36 110V78H36V110ZM-36 78L-26 62M36 78L26 62" /><P d="M-26 62L-36 78M26 62L36 78" strokeWidth="6" stroke={BAIZE} /><P c={C.wine} d="M0 66L-18 58V76ZM0 66L18 58V76Z" /><circle cx="0" cy="67" r="5" fill={C.wine} /></>}
      {who === 'ambrose' && <><P c={BLUE} d="M-64 110C-62 78 -44 66 -18 60L18 60C44 66 62 78 64 110Z" /><P c="#fff" d="M-16 56L0 78L16 56Z" /><P c={C.wood2} d="M-34 110V82H34V110ZM-34 82L-24 62H-14L-22 82ZM34 82L24 62H14L22 82Z" /><P d="M-14 92V108M0 90V108M12 94V108" strokeWidth="4" stroke={C.butter} /></>}
      {who === 'fabian' && <><P c={MUST} d="M-84 110C-84 72 -54 62 -22 58L22 58C54 62 84 72 84 110Z" /><P d="M-60 74V110M-40 66V110M40 66V110M60 74V110M-78 88H-22M22 88H78M-80 102H-14M14 102H80" stroke="#D99A2E" strokeWidth="2.500" /><P c="#fff" d="M-20 56L0 104L20 56Z" /><P c={MUST} d="M-22 58L-36 78L-4 110H-30M22 58L36 78L4 110H30" /><P c={BAIZE} d="M0 66L-22 56V78ZM0 66L22 56V78Z" /><circle cx="0" cy="67" r="6" fill={BAIZE} /><P d="M44 100L50 74" stroke={INK} strokeWidth="7" /><P d="M44 100L50 74" stroke={C.leaf} strokeWidth="3.500" /><P c={C.leaf} d="M46 90q12 -8 14 2q-6 6 -14 -2Z" strokeWidth="2" /></>}
      <Head who={who} mood={mood} sw={3} />
    </g></svg>;
}

/* Map figures. Origin is between the feet; about 126 units tall. */
const At = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>{children}</g>;
const Mini = ({ who, y = -103, look = 0, r = 0 }) => <g transform={`translate(0 ${y}) rotate(${r}) scale(.33)`}><Head who={who} look={look} sw={6} /></g>;
const Hand = ({ x, y, c = C.skin }) => <circle cx={x} cy={y} r="4.500" fill={c} />;
const Shoes = ({ c }) => <P c={c} d="M-1 0H-20Q-19 -9 -10 -9H-1ZM1 0H20Q19 -9 10 -9H1Z" />;

export const Octavia = p => <At {...p}>
  <P c={BAIZE} d="M-13 -87C-17 -64 -20 -34 -26 -6Q0 2 26 -6C20 -34 17 -64 13 -87Z" /><P d="M-6 -40L-11 -6M7 -40L12 -6" /><P c={SKIN.octavia} d="M-7 -88L0 -70L7 -88Z" /><P c={C.butter} d="M-16 -56H16V-50H-17Z" />
  <Limb d="M-13 -76Q-30 -62 -20 -48" w={10} c={BAIZE} /><Hand x={-17} y={-45} c={SKIN.octavia} /><Limb d="M13 -76Q34 -72 32 -94" w={10} c={BAIZE} /><P d="M32 -96L38 -122" stroke={INK} strokeWidth="5" /><P d="M32 -96L38 -122" stroke={C.wood} strokeWidth="2" /><P c={C.wood2} d="M26 -130L52 -124L49 -112L23 -118Z" /><Hand x={32} y={-98} c={SKIN.octavia} /><Mini who="octavia" look={-4} r={-4} /></At>;
export const Barnaby = p => <At {...p}>
  <Limb d="M-7 -44L-8 -6" w={13} c="#5E5A72" /><Limb d="M7 -44L8 -6" w={13} c="#5E5A72" /><Shoes c="#2B2D45" /><P c="#fff" d="M-17 -90C-22 -68 -22 -50 -20 -38Q0 -32 20 -38C22 -50 22 -68 17 -90Z" /><P c={BAIZE} d="M-13 -70H13V-52L18 -14Q0 -8 -18 -14L-13 -52Z" /><P d="M-13 -70L-10 -89M13 -70L10 -89M-14 -50H14" /><P c={C.wine} d="M0 -86l-8 -4v8ZM0 -86l8 -4v8Z" />
  <Limb d="M-16 -80Q-32 -66 -8 -58" w={11} c="#fff" /><Limb d="M16 -80Q32 -66 8 -58" w={11} c="#fff" /><P c="#fff" d={blob(-3, -57, 7, 6, 6, 3) + blob(5, -57, 7, 6, 6, 5)} /><P d="M-2 -51q1 6 -1 9M4 -51v7" stroke={C.butter} strokeWidth="2.500" /><Mini who="barnaby" look={4} y={-108} /></At>;
export const Ambrose = p => <At {...p}>
  <Limb d="M-6 -42L-7 -6" w={12} c="#8C88A6" /><Limb d="M6 -42L7 -6" w={12} c="#8C88A6" /><Shoes c="#5A3E36" /><P c={BLUE} d="M-14 -86C-19 -66 -19 -48 -18 -36Q0 -30 18 -36C19 -48 19 -66 14 -86Z" /><P c={C.wood2} d="M-10 -68H10V-52L15 -20Q0 -15 -15 -20L-10 -52Z" /><P d="M-10 -68L-9 -86M10 -68L9 -86" /><P d="M-5 -56v8M0 -58v10M5 -56v8" stroke={C.butter} strokeWidth="2.500" />
  <Limb d="M-14 -76Q-28 -62 -16 -52" w={10} c={BLUE} /><Hand x={-13} y={-50} c={SKIN.ambrose} /><Limb d="M14 -76Q30 -70 36 -76" w={10} c={BLUE} /><Hand x={40} y={-78} c={SKIN.ambrose} /><circle cx="44" cy="-86" r="7" fill={C.butter} /><circle cx="44" cy="-86" r="2.500" fill="#fff" /><Mini who="ambrose" look={5} r={4} /></At>;
export const Fabian = p => <At {...p}>
  <Limb d="M-9 -38L-10 -6" w={14} c={MUST} /><Limb d="M9 -38L10 -6" w={14} c={MUST} /><P c="#8A5A4A" d="M-3 0H-23Q-22 -9 -12 -9H-3ZM3 0H23Q22 -9 12 -9H3Z" />
  <P c={MUST} d="M-16 -87C-34 -66 -34 -44 -28 -28Q0 -20 28 -28C34 -44 34 -66 16 -87Z" /><P d="M-20 -78V-27M20 -78V-27M-30 -62H30M-31 -46H31" stroke="#D99A2E" strokeWidth="1.500" /><P c="#fff" d="M-8 -88L0 -62L8 -88Z" /><P d="M0 -62V-24" /><P c={BAIZE} d="M0 -84l-10 -5v10ZM0 -84l10 -5v10Z" /><circle cx="6" cy="-50" r="2" fill={C.wood2} strokeWidth="1.200" /><circle cx="6" cy="-38" r="2" fill={C.wood2} strokeWidth="1.200" /><P d="M15 -64L18 -76" stroke={C.leaf2} strokeWidth="3.500" />
  <Limb d="M-18 -76Q-42 -66 -40 -50" w={12} c={MUST} /><Hand x={-40} y={-45} /><Limb d="M18 -76Q42 -62 26 -52" w={12} c={MUST} /><Hand x={22} y={-51} /><Mini who="fabian" look={-3} r={-3} /></At>;
