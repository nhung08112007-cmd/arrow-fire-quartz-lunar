/* The company. Heads are drawn once (about 100 units tall, centred on 0,0) and shared by map figures and portraits. */
import React from 'react';
import { INK, C, P, Limb, Dot, blob, range } from '../../art/kit.jsx';

const HAIR = { cordelia: '#D9603F', kit: '#FFD56B', mabel: '#5A4036', aubrey: '#8A5A7A', peregrine: '#E8E8F0' };
function Back({ who }) {
  const h = HAIR[who];
  if (who === 'cordelia') return <P c={h} d={blob(0, -14, 57, 46, 13, 4)} />;
  if (who === 'kit') return <P c={h} d={blob(0, -14, 51, 40, 13, 7)} />;
  if (who === 'mabel') return <P c={h} d="M-46 -22C-58 6 -56 30 -48 34Q-38 38 -32 26H32Q38 38 48 34C56 30 58 6 46 -22Z" />;
  if (who === 'aubrey') return <P c={h} d="M-46 -24C-60 4 -56 40 -40 44Q-30 44 -26 30H26Q30 44 40 44C56 40 60 4 46 -24Z" />;
  return <P c={h} d={blob(-46, 2, 13, 19, 7, 3) + blob(46, 2, 13, 19, 7, 5)} />;
}
function Front({ who, sw }) {
  const h = HAIR[who], fine = sw * 0.75;
  if (who === 'cordelia') return <>
    <P c={h} d="M-47 6C-58 -36 -34 -62 2 -60C38 -62 58 -36 47 6Q38 0 42 -12Q30 -12 28 -24Q14 -18 6 -30Q-6 -18 -16 -28Q-22 -14 -36 -16Q-34 0 -47 6Z" /><P d="M-38 -30Q-26 -42 -14 -36T12 -42T38 -30M-28 -48Q-14 -56 0 -50T26 -50" strokeWidth={fine} />
    <P c={C.butter} d="M-34 -46Q0 -64 34 -46L36 -62L22 -58L14 -76L2 -62L0 -84L-2 -62L-14 -76L-22 -58L-36 -62Z" /><circle cx="0" cy="-62" r="4.500" fill={C.brook} /><circle cx="-43" cy="24" r="5" fill={C.brook} /><circle cx="43" cy="24" r="5" fill={C.brook} /></>;
  if (who === 'kit') return <><P c={h} d="M-45 -4C-50 -34 -36 -54 -12 -56L-8 -68L4 -57L18 -64L20 -53C44 -48 50 -28 45 -4Q38 -10 36 -22Q28 -16 24 -28Q12 -16 2 -30Q-6 -16 -18 -27Q-24 -14 -36 -20Q-38 -10 -45 -4Z" /></>;
  if (who === 'mabel') return <><P c={h} d="M-47 10C-54 -40 -30 -58 0 -58C30 -58 54 -40 47 10Q40 -2 40 -18H-40Q-40 -2 -47 10Z" /><P d="M-22 -50Q-28 -34 -26 -20M-4 -54Q-8 -36 -6 -20M16 -53Q16 -36 16 -20" strokeWidth={fine} /><P d="M34 -26L62 -44" stroke={INK} strokeWidth={sw * 3.2} /><P d="M34 -26L60 -43" stroke={C.butter} strokeWidth={sw * 1.7} /></>;
  if (who === 'aubrey') return <><P c={h} d="M-47 8C-56 -40 -34 -62 0 -60C38 -60 56 -40 47 8Q38 -4 38 -18Q14 -22 2 -44Q-10 -20 -38 -14Q-38 -2 -47 8Z" /><P d="M2 -44Q14 -52 26 -46M2 -44Q-14 -52 -28 -40" strokeWidth={fine} /></>;
  return <><P c={h} d="M-44 -6C-50 -36 -34 -40 -34 -26ZM44 -6C50 -36 34 -40 34 -26Z" /><P c="#8FB4FF" d="M-34 -30C-42 -58 -22 -76 4 -72C32 -70 42 -52 34 -30Q0 -44 -34 -30Z" /><P d="M-22 -40Q0 -50 24 -42" strokeWidth={fine} /><P c={C.coral} d="M-6 -72h14v-9h-14Z" /></>;
}
export function Head({ who, mood = 'calm', sw = 3, look = 0 }) {
  const shock = mood === 'shock', cold = mood === 'cold', ex = 17, ey = 4;
  return <g strokeWidth={sw}>
    <Back who={who} /><circle cx="-43" cy="6" r="8" fill={C.skin} /><circle cx="43" cy="6" r="8" fill={C.skin} />
    <P c={C.skin} d={who === 'aubrey' ? 'M-42 -10C-44 -46 44 -46 42 -10C44 24 20 52 0 52C-20 52 -44 24 -42 -10Z' : 'M-43 -10C-45 -44 45 -44 43 -10C46 26 28 47 0 47C-28 47 -46 26 -43 -10Z'} />
    <Front who={who} sw={sw} />
    <g transform={`translate(${look} 0)`}>
      {who !== 'aubrey' && [-1, 1].map(k => <ellipse key={k} cx={27 * k} cy="19" rx="8" ry="5" fill="#FFB9A8" stroke="none" />)}
      {shock ? [-1, 1].map(k => <g key={k}><circle cx={ex * k} cy={ey - 1} r="10" fill="#fff" /><Dot x={ex * k} y={ey - 1} r={3} /></g>)
        : who === 'peregrine' ? <P d="M-25 5q8 7 16 0M9 5q8 7 16 0" />
        : who === 'aubrey' ? <><Dot x={-ex} y={ey + 1} r={4.4} /><Dot x={ex} y={ey + 1} r={4.4} /><P d="M-28 -1Q-18 -5 -8 0M8 0Q18 -5 28 -1" /></>
        : <><Dot x={-ex} y={ey} r={4.8} /><Dot x={ex} y={ey} r={4.8} /></>}
      {who === 'cordelia' && !shock && <><P c="#C9D6FF" d="M-28 -2Q-18 -13 -8 -2ZM8 -2Q18 -13 28 -2Z" /><P d="M-28 -2l-6 -5M28 -2l6 -5" /></>}
      {who === 'aubrey' && <><circle cx={ex} cy={ey} r="13" /><P d="M29 9Q38 30 34 58" strokeWidth={sw * 0.7} /></>}
      <P d={shock ? 'M-27 -17Q-18 -25 -9 -18M9 -18Q18 -25 27 -17' : cold ? 'M-28 -13L-10 -10M10 -10L28 -13' : who === 'cordelia' ? 'M-30 -14Q-20 -26 -8 -17M8 -17Q20 -26 30 -14' : who === 'aubrey' ? 'M-28 -11Q-18 -15 -9 -11M9 -15Q20 -25 29 -14' : who === 'kit' ? 'M-26 -12Q-19 -17 -10 -16M10 -16Q19 -17 26 -12' : 'M-26 -10Q-18 -15 -10 -12M10 -12Q18 -15 26 -10'} />
      <P d="M-2 9Q-5 17 2 17" />
      {who === 'aubrey' && <><P c={HAIR.aubrey} d="M-6 42Q0 36 6 42L0 60Z" /><P d="M-12 25Q-4 20 0 24Q4 20 12 25" strokeWidth={sw * 1.3} /></>}
      {who === 'peregrine' && <P c={HAIR.peregrine} d="M0 23C-8 17 -20 20 -27 29C-16 33 -6 32 0 28C6 32 16 33 27 29C20 20 8 17 0 23Z" />}
      {who === 'kit' && [[-31, 13], [-24, 11], [24, 11], [31, 13]].map(([x, y]) => <Dot key={x} x={x} y={y} r={1.6} c="#C9693F" />)}
      {shock ? <ellipse cx="0" cy="33" rx="6" ry="8" fill="#8E3B4A" />
        : who === 'cordelia' ? <P c="#C2465C" d="M-10 30Q-4 25 0 28Q4 25 10 30Q0 40 -10 30Z" strokeWidth={sw * 0.7} />
        : <P d={cold ? 'M-8 33Q2 35 10 31' : who === 'kit' ? 'M-9 31Q0 35 9 30' : who === 'mabel' ? 'M-8 31Q0 35 8 31' : who === 'aubrey' ? 'M-7 31Q4 35 11 28' : 'M-7 36Q0 41 7 36'} />}
    </g>
    {shock && <P c={C.brook} d="M54 -26c-2 8 -9 12 -7 19c2 6 11 6 13 0c1 -7 -4 -11 -6 -19Z" />}
  </g>;
}
const Violets = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}><P c={C.leaf} d="M-10 4L0 16L10 4Z" />{[[-6, 0], [6, 0], [0, -7]].map(([a, b], i) => <P key={i} c="#8C6FE0" d={blob(a, b, 6, 6, 5, i + 2)} />)}</g>;
const TINT = { cordelia: '#FFDCE6', kit: '#FFF0AE', mabel: '#D7F0C2', aubrey: '#E6D8FF' };
export function Portrait({ who, mood = 'calm', className = '', title }) {
  return <svg viewBox="-90 -100 180 200" className={className} role="img" aria-label={title || who}>
    <rect x="-90" y="-100" width="180" height="200" fill={TINT[who]} />
    <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {who === 'cordelia' && <><P c="#fff" d="M-78 -90H78V70H-78Z" />{range(5, i => [-1, 1].map(k => <circle key={i + '' + k} cx={78 * k} cy={-74 + i * 32} r="7" fill={C.butter} />))}</>}
      {who === 'kit' && <><P d="M-90 -82H90" strokeWidth="5" /><P c={C.leaf4} d="M-84 -78L-66 -72L-60 0H-90V-70Z" /><P c={C.coral} d="M58 -76L84 -78L94 -60V10H54Z" /><P d="M-70 -72l4 -10M72 -76v-6" /></>}
      {who === 'mabel' && <><P d="M-72 -100V80M-58 -100V80M64 -100V80" strokeWidth="4" stroke={C.wood2} /><P c={C.wood} d="M54 -30h20v12h-20Z" /><P c={C.coral} d="M-78 -46h26v10h-26Z" /></>}
      {who === 'aubrey' && <><P c={C.wine} d="M-90 -100H-60Q-54 -20 -70 40H-90ZM90 -100H60Q54 -20 70 40H90Z" /><P d="M-78 -100Q-72 -30 -82 38M78 -100Q72 -30 82 38" /></>}
      {who === 'cordelia' && <><P c={C.leaf2} d="M-60 110C-62 80 -46 70 -32 66L32 66C46 70 62 80 60 110Z" /><P c={C.skin} d="M-13 42V58Q-26 62 -36 66Q0 96 36 66Q26 62 13 58V42Z" /><P c="#fff" d={blob(-46, 82, 20, 15, 9, 3) + blob(46, 82, 20, 15, 9, 5)} />{range(7, i => <circle key={i} cx={-18 + i * 6} cy={60 + Math.sin(i / 6 * Math.PI) * 11} r="4" fill="#fff" strokeWidth="2" />)}</>}
      {who === 'kit' && <><P c={C.coral} d="M-78 110C-78 72 -50 64 -20 60L20 60C50 64 78 72 78 110Z" /><P c={C.skin} d="M-11 42V60H11V42Z" /><P c="#fff" d={blob(0, 64, 30, 11, 11, 4)} />{[-1, 1].map(k => <P key={k} c={C.butter} d={`M${k * 74} 78l${-k * 26} -8l${-k * 4} 12l${k * 26} 9Z`} />)}<Dot x={0} y={86} r={4} c={C.butter} /></>}
      {who === 'mabel' && <><P c="#fff" d="M-64 110C-64 78 -42 66 -18 60L18 60C42 66 64 78 64 110Z" /><P c={C.skin} d="M-11 42V58L0 68L11 58V42Z" /><P c="#8FB4FF" d="M-34 110V84H34V110ZM-34 84L-38 64H-26L-22 84ZM34 84L38 64H26L22 84Z" /><P c={C.butter} d="M-46 70Q0 96 46 70L48 78Q0 106 -48 78Z" /><P d="M-20 82v7M-8 86v7M6 86v7M18 82v7" strokeWidth="2" /></>}
      {who === 'aubrey' && <><P c="#7A5BD0" d="M-72 110C-70 74 -44 64 -18 58L18 58C44 64 70 74 72 110Z" /><P c="#fff" d="M-18 56L0 100L18 56Z" /><P c={C.skin} d="M-12 44V58L0 66L12 58V44Z" /><P c={C.butter} d="M-24 60Q0 80 24 60L20 78Q0 92 -20 78Z" /><P c={C.butter} d="M-4 82L-16 104L-2 100ZM4 82L16 104L2 100Z" /><Violets x={48} y={86} s={1.200} /></>}
      <Head who={who} mood={mood} sw={3} />
    </g></svg>;
}

/* Map figures. Origin is between the feet; about 126 units tall. */
const At = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>{children}</g>;
const Mini = ({ who, y = -103, look = 0, r = 0 }) => <g transform={`translate(0 ${y}) rotate(${r}) scale(.33)`}><Head who={who} look={look} sw={6} /></g>;
const Hand = ({ x, y, c = C.skin }) => <circle cx={x} cy={y} r="4.500" fill={c} />;

export const Cordelia = p => <At {...p}>
  <P c={C.leaf2} d="M-12 -86C-18 -60 -18 -40 -26 -4Q-14 2 0 -3Q24 4 52 0C34 -10 22 -40 12 -86Z" /><P d="M-4 -50Q-8 -22 -12 -6M6 -50Q12 -22 24 -5" />
  <Limb d="M-13 -78Q-30 -74 -20 -98" w={9} c={C.skin} /><Hand x={-18} y={-101} /><Limb d="M12 -78Q32 -74 44 -92" w={9} c={C.skin} /><Hand x={46} y={-95} /><P c="#fff" d="M42 -98l14 -8l2 18l-8 6Z" />
  <P c="#fff" d={blob(-14, -79, 9, 7, 7, 3) + blob(14, -79, 9, 7, 7, 5)} /><Mini who="cordelia" look={-4} r={-5} /></At>;
export const Kit = p => <At {...p}>
  <Limb d="M-6 -40L-8 -6" w={12} c="#fff" /><Limb d="M6 -40L8 -6" w={12} c="#fff" /><P c="#5A3E36" d="M-1 0H-20Q-19 -9 -10 -9V-18H-2ZM1 0H20Q19 -9 10 -9V-18H2Z" />
  <P c={C.coral} d="M-17 -87C-26 -62 -26 -44 -28 -28Q0 -20 28 -28C26 -44 26 -62 17 -87Z" /><P d="M0 -82V-25" /><P c={C.butter} d="M-26 -52H26V-45H-27Z" />{[-74, -63].map(q => <g key={q}><circle cx="-6" cy={q} r="2" fill={C.butter} strokeWidth="1.200" /><circle cx="6" cy={q} r="2" fill={C.butter} strokeWidth="1.200" /></g>)}
  <Limb d="M-18 -76Q-34 -58 -22 -40" w={13} c={C.coral} /><Hand x={-20} y={-35} /><Limb d="M18 -76Q36 -62 22 -52" w={13} c={C.coral} /><Hand x={17} y={-51} />
  <P c={C.butter} d="M-27 -80h14v6h-16ZM27 -80h-14v6h16Z" /><P c="#fff" d={blob(0, -85, 14, 6, 9, 4)} /><Mini who="kit" look={3} /></At>;
export const Mabel = p => <At {...p}>
  <Limb d="M-7 -46L-8 -6" w={14} c="#8FB4FF" /><Limb d="M7 -46L8 -6" w={14} c="#8FB4FF" /><P c="#5A3E36" d="M-1 0H-19Q-19 -8 -9 -8H-1ZM1 0H19Q19 -8 9 -8H1Z" />
  <P c="#fff" d="M-14 -86C-18 -70 -17 -54 -16 -44H16C17 -54 18 -70 14 -86Z" /><P c="#8FB4FF" d="M-11 -68H11V-54H17V-36Q0 -32 -17 -36V-54H-11ZM-11 -68L-12 -86M11 -68L12 -86" /><P c="#6E95E6" d="M-6 -62H6V-52H-6Z" />
  <Limb d="M-14 -77Q-26 -62 -16 -54" w={10} c="#fff" /><Hand x={-12} y={-53} /><Limb d="M14 -77Q26 -62 16 -54" w={10} c="#fff" /><Hand x={12} y={-53} /><P c={C.coral} d="M-14 -58H14V-46H-14Z" /><P d="M-14 -52H14" /><P d="M-12 -84Q0 -68 12 -84" stroke={C.butter} strokeWidth="4" /><Mini who="mabel" look={4} /></At>;
export const Aubrey = p => <At {...p}>
  <Limb d="M-5 -44L-10 -6" w={12} c="#4A4E6B" /><Limb d="M5 -44L16 -6" w={12} c="#4A4E6B" /><P c="#2B2D45" d="M-4 0H-24Q-22 -8 -12 -8H-4ZM8 0H28Q27 -8 18 -8H8Z" />
  <P c="#7A5BD0" d="M-15 -87C-22 -64 -20 -44 -22 -28Q0 -22 22 -28C20 -44 21 -64 15 -87Z" /><P d="M2 -66V-26" /><P c="#fff" d="M-6 -88L2 -66L8 -88Z" /><P c={C.butter} d="M-8 -86Q0 -76 10 -86L8 -78L0 -72L-6 -78Z" />
  <Limb d="M-14 -77Q-32 -62 -20 -48" w={11} c="#7A5BD0" /><Hand x={-15} y={-46} c="#A98CF0" /><Limb d="M15 -77Q26 -58 44 -64" w={11} c="#7A5BD0" /><Hand x={50} y={-65} /><Violets x={-9} y={-68} s={0.6} /><Mini who="aubrey" look={6} r={4} /></At>;
/* Sir Peregrine on his sofa: origin is the floor under its middle. */
export const Peregrine = p => <At {...p}>
  <P c="#FF9FC0" d="M-74 -30Q-92 -62 -62 -76Q-44 -80 -44 -48H68Q80 -48 78 -14H-74Z" /><P d="M-68 -14V0M72 -14V0" strokeWidth="5" /><P d="M-44 -48Q-46 -34 -58 -30" />
  <P c={C.butter} d="M-46 -52Q-20 -72 14 -62L62 -54V-34H-40Z" /><P d="M-18 -64Q-14 -48 -20 -36M18 -61V-36" /><P c={C.coral} d="M56 -58q14 -8 18 4q2 14 -8 20h-10Z" /><Limb d="M-22 -56Q-6 -34 14 -46" w={10} c={C.butter} /><Hand x={19} y={-48} />
  <g transform="translate(-48 -76) rotate(-24) scale(.34)"><Head who="peregrine" sw={6} /></g></At>;
export const Doorman = p => <At {...p}>
  <P c="#5A3E36" d="M-1 0H-18Q-18 -8 -9 -8H-1ZM2 0H20Q20 -8 10 -8H2Z" /><P c={C.wine} d="M-15 -86C-28 -60 -26 -30 -22 -8Q0 -2 22 -8C26 -30 28 -60 15 -86Z" /><P d="M0 -84V-6" />{[-70, -56, -42].map(q => <g key={q}><Dot x={-6} y={q} c={C.butter} r={2.4} /><Dot x={6} y={q} c={C.butter} r={2.4} /></g>)}
  <Limb d="M-16 -74Q-30 -58 -20 -48" w={10} c={C.wine} /><Hand x={-16} y={-46} /><Limb d="M16 -74Q34 -62 26 -52" w={10} c={C.wine} /><P c="#fff" d="M14 -58h20v12h-20ZM34 -55q7 3 0 7" /><P d="M20 -62q-3 -4 0 -8M27 -62q-3 -4 0 -8" />
  <circle cx="0" cy="-100" r="16" fill={C.skin} /><Dot x={-6} y={-101} r={1.8} /><Dot x={7} y={-101} r={1.8} /><P c="#8C88A6" d="M0 -95q-7 -4 -12 3q7 2 12 -1q5 3 12 1q-5 -7 -12 -3Z" /><P c={C.wine} d="M-17 -106L-18 -124H18L17 -106Q0 -112 -17 -106Z" /><P c={C.butter} d="M-17 -107Q0 -113 17 -107V-112Q0 -118 -17 -112Z" /></At>;
