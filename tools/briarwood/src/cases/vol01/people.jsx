/* The household. Heads are drawn once (about 100 units tall, centred on 0,0) and shared by map figures and portraits. */
import React from 'react';
import { INK, C, P, Limb, Dot, blob, range } from '../../art/kit.jsx';

const HAIR = { eleanor: '#D9CFEA', croft: '#4A4E6B', arthur: '#F28C5A', clara: '#7A5442', alistair: '#FFFFFF' };

function Back({ who }) {
  const h = HAIR[who];
  if (who === 'eleanor') return <P c={h} d="M-44 -30C-64 -8 -62 26 -52 42Q-46 52 -36 46L36 46Q46 52 52 42C62 26 64 -8 44 -30Z" />;
  if (who === 'clara') return <><P c={h} d="M-21 -50C-27 -84 27 -84 21 -50Z" /><P d="M-10 -66Q0 -74 10 -65" /><P c={h} d="M-46 -20C-54 8 -50 24 -42 30L42 30C50 24 54 8 46 -20Z" /></>;
  if (who === 'arthur') return <P c={h} d={blob(0, -8, 54, 44, 13, 4)} />;
  return null;
}
function Front({ who, sw }) {
  const h = HAIR[who];
  if (who === 'eleanor') return <>
    <P c={h} d="M-46 0C-54 -40 -30 -60 2 -58C36 -58 54 -36 46 4C40 -2 38 -12 32 -20C22 -28 4 -24 -12 -36C-20 -24 -36 -18 -46 0Z" />
    <P d="M-34 -22Q-26 -38 -12 -36M8 -48Q28 -46 36 -28" />
    <P c={C.coral} d="M-50 -20C-30 -44 24 -52 49 -24L48 -13C24 -40 -26 -34 -50 -9Z" />
    <P c={C.butter} d="M36 -34C38 -58 56 -78 66 -82C70 -62 60 -44 44 -30Z" /><P d="M42 -36Q54 -52 62 -72" />
    <circle cx="38" cy="-31" r="6" fill={C.peri} /></>;
  if (who === 'croft') return <>
    <P c={h} d="M-47 2C-56 -40 -34 -60 0 -58C38 -60 56 -38 47 2Q42 -4 40 -18Q26 -22 14 -34Q-10 -20 -39 -20Q-42 -6 -47 2Z" />
    <P d="M14 -34Q18 -46 12 -56M-30 -34Q-14 -36 0 -46" stroke="#fff" strokeWidth={sw * 0.7} /></>;
  if (who === 'arthur') return <>
    <P c={h} d={blob(-26, -28, 20, 13, 7, 8) + blob(8, -32, 24, 12, 8, 6)} />
    <P c="#8FB4FF" d="M-50 -34C-60 -64 -14 -78 22 -70C56 -62 62 -40 44 -32C20 -44 -22 -44 -50 -34Z" /><P d="M4 -72q2 -9 8 -11" /></>;
  if (who === 'clara') return <><P c={h} d="M-46 6C-54 -40 -28 -58 0 -58C28 -58 54 -40 46 6C42 -14 28 -30 0 -42C-28 -30 -42 -14 -46 6Z" /><P d="M0 -42V-56" /></>;
  return null;
}

export function Head({ who, mood = 'calm', sw = 3, look = 0 }) {
  const shock = mood === 'shock', cold = mood === 'cold';
  const ex = 17, ey = 4;
  return <g strokeWidth={sw}>
    <Back who={who} />
    <circle cx="-43" cy="6" r="8" fill={C.skin} /><circle cx="43" cy="6" r="8" fill={C.skin} />
    <P c={C.skin} d="M-43 -10C-45 -44 45 -44 43 -10C46 26 28 47 0 47C-28 47 -46 26 -43 -10Z" />
    <Front who={who} sw={sw} />
    <g transform={`translate(${look} 0)`}>
      {who !== 'croft' && <><ellipse cx="-27" cy="19" rx="7" ry="4.500" fill="#FFB9A8" stroke="none" /><ellipse cx="27" cy="19" rx="7" ry="4.500" fill="#FFB9A8" stroke="none" /></>}
      {shock ? <><circle cx={-ex} cy={ey - 1} r="10" fill="#fff" /><circle cx={ex} cy={ey - 1} r="10" fill="#fff" /><Dot x={-ex} y={ey - 1} r={3} /><Dot x={ex} y={ey - 1} r={3} /></>
        : <><Dot x={-ex} y={ey} r={4.8} /><Dot x={ex} y={ey} r={4.8} /></>}
      {who === 'eleanor' && !shock && <P d={`M${-ex - 9} ${ey - 5}Q${-ex} ${ey - 11} ${-ex + 7} ${ey - 5}M${ex - 7} ${ey - 5}Q${ex} ${ey - 11} ${ex + 9} ${ey - 5}`} />}
      {cold && <P d={`M${-ex - 8} ${ey - 5}H${-ex + 8}M${ex - 8} ${ey - 5}H${ex + 8}`} />}
      {who === 'clara' && <P d="M-28 4a11 11 0 1 0 22 0a11 11 0 1 0 -22 0M6 4a11 11 0 1 0 22 0a11 11 0 1 0 -22 0M-6 3Q0 -1 6 3" />}
      {who === 'croft' && <P d="M5 4a12 12 0 1 0 24 0a12 12 0 1 0 -24 0M28 9Q36 26 34 44" />}
      {/* brows */}
      <P d={shock ? 'M-27 -17Q-18 -25 -9 -18M9 -18Q18 -25 27 -17' : who === 'croft' ? 'M-28 -11Q-18 -20 -8 -13M8 -15Q20 -24 30 -13' : who === 'arthur' ? 'M-26 -10Q-18 -17 -10 -12M10 -12Q18 -17 26 -10' : 'M-25 -11L-11 -13M11 -13L25 -11'} />
      <P d="M-2 9Q-5 17 2 17" />
      {who === 'croft' && <P c={HAIR.croft} d="M0 22C-8 16 -20 20 -28 30C-16 32 -6 32 0 27C6 32 16 32 28 30C20 20 8 16 0 22Z" />}
      {shock ? <ellipse cx="0" cy={who === 'croft' ? 38 : 33} rx="6" ry={who === 'croft' ? 5 : 8} fill="#8E3B4A" />
        : <P d={cold ? 'M-9 32Q2 35 11 29' : who === 'arthur' ? 'M-14 27Q0 42 14 27' : who === 'croft' ? 'M-8 37Q0 42 8 37' : who === 'eleanor' ? 'M-8 32Q0 36 8 32' : 'M-7 32H7'} {...(who === 'eleanor' ? { stroke: '#C2465C' } : {})} />}
      {who === 'arthur' && <g><Dot x={-31} y={13} r={1.6} c="#C9693F" /><Dot x={-24} y={11} r={1.6} c="#C9693F" /><Dot x={24} y={11} r={1.6} c="#C9693F" /><Dot x={31} y={13} r={1.6} c="#C9693F" /></g>}
    </g>
    {shock && <P c={C.brook} d="M52 -26c-2 8 -9 12 -7 19c2 6 11 6 13 0c1 -7 -4 -11 -6 -19Z" />}
  </g>;
}

const TINT = { eleanor: '#E6D8FF', croft: '#D6E5FF', arthur: '#FFF0AE', clara: '#D7F0C2' };
export function Portrait({ who, mood = 'calm', className = '', title }) {
  return <svg viewBox="-90 -100 180 200" className={className} role="img" aria-label={title || who}>
    <rect x="-90" y="-100" width="180" height="200" fill={TINT[who]} />
    <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {who === 'eleanor' && <><P c={C.leaf3} d={blob(-72, 40, 34, 40, 9, 3)} /><P c="#fff" d={blob(68, -46, 15, 14, 5, 2)} /><Dot x={68} y={-46} r={4} c={C.coral} /><P d="M70 -30Q76 10 70 60" /></>}
      {who === 'croft' && <P d="M-90 -60H-58V60M58 60V-60H90M-90 -76H90" opacity=".35" />}
      {who === 'arthur' && <><P c={C.sky} d="M-90 -74H-56V30H-90ZM56 -74H90V30H56Z" /><P d="M-78 -50l-4 12M-66 -20l-4 12M-80 0l-4 12M70 -54l-4 12M82 -24l-4 12M68 0l-4 12" /></>}
      {who === 'clara' && <><P c="#fff" d="M-90 -40H-54V-6H-90ZM54 -40H90V-6H54Z" /><P d="M-78 -28h12M66 -28h12M-90 8H-54M54 8H90" /></>}
      {/* neck and shoulders */}
      {who === 'eleanor' && <><P c={C.lilac} d="M-66 110C-66 74 -40 64 -18 60L18 60C40 64 66 74 66 110Z" /><P c={C.skin} d="M-12 40V62Q0 76 12 62V40Z" /><P c={C.butter} d="M-66 110C-68 78 -46 66 -24 60Q-26 88 -34 110ZM66 110C68 78 46 66 24 60Q26 88 34 110Z" />{range(7, i => <circle key={i} cx={-18 + i * 6} cy={66 + Math.sin(i / 6 * Math.PI) * 13} r="4" fill="#fff" strokeWidth="2" />)}</>}
      {who === 'croft' && <><P c="#7C9BE0" d="M-74 110C-72 74 -44 64 -18 58L18 58C44 64 72 74 74 110Z" /><P c="#fff" d="M-18 56L0 100L18 56Z" /><P c={C.skin} d="M-12 40V56L0 66L12 56V40Z" /><P c={C.coral} d="M-6 68L6 68L4 78L8 110H-8L-4 78Z" /><P d="M-18 58L-30 80L-14 84L0 110L14 84L30 80L18 58" /></>}
      {who === 'arthur' && <><P c={C.butter} d="M-70 110C-70 76 -44 66 -18 60L18 60C44 66 70 76 70 110Z" /><P c={C.coral} d="M-26 52Q0 72 26 52L30 68Q0 88 -30 68ZM8 74L16 110H-2L-4 78Z" /><P d="M8 104v6M2 104v6M-52 92l6 6M48 90l-6 8" /></>}
      {who === 'clara' && <><P c="#fff" d="M-64 110C-64 78 -42 66 -18 60L18 60C42 66 64 78 64 110Z" /><P c={C.skin} d="M-11 40V58H11V40Z" /><P c="#fff" d="M-20 56L0 72L-16 82L-28 64ZM20 56L0 72L16 82L28 64Z" /><P c={C.leaf2} d="M-6 72L0 70L6 72L3 82L8 98L0 94L-8 98L-3 82Z" /></>}
      <Head who={who} mood={mood} sw={3} />
    </g>
  </svg>;
}

/* Map figures. Origin is between the feet; about 126 units tall. */
const At = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>{children}</g>;
const Mini = ({ who, y = -103, look = 0, r = 0, mood }) => <g transform={`translate(0 ${y}) rotate(${r}) scale(.33)`}><Head who={who} look={look} mood={mood} sw={6} /></g>;

export function Eleanor({ x, y, s }) {
  return <At {...{ x, y, s }}>
    <P c={C.coral} d="M-13 0Q-14 -7 -4 -6V0ZM13 0Q14 -7 4 -6V0Z" />
    <P c={C.lilac} d="M-12 -86C-17 -60 -20 -30 -23 -7Q-12 -2 -8 -6Q0 -1 8 -6Q14 -2 23 -7C20 -30 17 -60 12 -86Z" /><P d="M-8 -40Q-10 -20 -12 -10M6 -44Q9 -24 10 -10" />
    <Limb d="M12 -78Q26 -66 33 -56" w={9} c={C.butter} /><circle cx="36" cy="-53" r="4.500" fill={C.skin} />
    <P c={C.leaf4} d="M34 -58h20v20h-20ZM54 -44l16 -14l3 4l-19 20M38 -58q6 -14 13 0" /><P d="M70 -60l6 4" />
    <P c={C.butter} d="M-13 -86C-24 -74 -24 -58 -20 -46L-6 -56L0 -80L7 -56L18 -46C23 -58 24 -74 13 -86Q0 -78 -13 -86Z" />
    <Mini who="eleanor" look={6} /></At>;
}
export function Croft({ x, y, s }) {
  return <At {...{ x, y, s }}>
    <Limb d="M-7 -46L-8 -6" w={13} c="#5F7FC8" /><Limb d="M7 -46L8 -6" w={13} c="#5F7FC8" />
    <P c="#5A3E36" d="M-2 0H-20Q-20 -8 -10 -8H-2ZM2 0H20Q20 -8 10 -8H2Z" />
    <Limb d="M-15 -78Q-25 -62 -24 -44" w={11} c="#7C9BE0" /><circle cx="-24" cy="-38" r="4.500" fill={C.skin} />
    <P c={C.wood2} d="M-40 -34H-10V-12H-40ZM-31 -34q6 -10 12 0M-40 -26H-10" /><P c="#fff" d="M-29 -29h8v7h-8Z" /><P d="M-25 -27.500v4M-27 -25.500h4" stroke="#D9505E" />
    <P c="#7C9BE0" d="M-16 -87C-20 -70 -18 -52 -17 -36Q0 -31 17 -36C18 -52 20 -70 16 -87Z" />
    <P c="#fff" d="M-6 -88L0 -62L6 -88Z" /><P c={C.coral} d="M-2 -82h4l1 14l-3 4l-3 -4Z" /><P d="M0 -62V-34" /><Dot x={4} y={-54} r={1.4} /><Dot x={4} y={-46} r={1.4} />
    <Limb d="M15 -78Q30 -72 34 -84" w={11} c="#7C9BE0" /><circle cx="35" cy="-89" r="4.500" fill={C.skin} />
    <Mini who="croft" look={-3} /></At>;
}
export function Arthur({ x, y, s }) {
  return <At {...{ x, y, s }}>
    <Limb d="M-6 -44L-8 -6" w={13} c={C.coral} /><Limb d="M7 -44L9 -6" w={13} c={C.coral} />
    <P c="#5A3E36" d="M-2 0H-19Q-19 -8 -10 -8H-2ZM3 0H21Q21 -8 11 -8H3Z" />
    <P c={C.butter} d="M-15 -86C-21 -68 -18 -52 -17 -38Q0 -33 17 -38C18 -52 21 -68 15 -86Z" /><P d="M-15 -44Q0 -39 15 -44" />
    <P c="#fff" d="M-38 -74L-10 -80L-6 -52L-34 -46Z" /><P d="M-32 -60q6 -12 9 -2t10 -6M-30 -53l14 -3" />
    <Limb d="M-14 -76Q-22 -58 -18 -50" w={10} c={C.butter} /><circle cx="-16" cy="-48" r="4.500" fill={C.skin} />
    <Limb d="M15 -76Q24 -56 4 -58" w={10} c={C.butter} /><circle cx="-1" cy="-60" r="4.500" fill={C.skin} /><P d="M-3 -62l-9 -6" />
    <P c={C.lilac} d="M-10 -89Q0 -82 10 -89L12 -82Q0 -74 -12 -82ZM6 -80L12 -58L4 -56L0 -78Z" />
    <Mini who="arthur" look={-7} /></At>;
}
/* Seated, facing right; origin is the floor beneath the chair. */
export function Clara({ x, y, s }) {
  return <At {...{ x, y, s }}>
    <P c={C.wood} d="M-24 -44H8V-37H-24ZM-24 -88H-17V-44H-24ZM-22 -37V0M6 -37V0" />
    <Limb d="M-6 -50L20 -48L22 -8" w={13} c="#FFE3D3" />
    <P c={C.leaf2} d="M-17 -56C-18 -40 -10 -38 0 -39H27Q32 -40 30 -24H16Q14 -26 12 -36" /><P c={C.leaf2} d="M-17 -58C-20 -40 -12 -37 0 -38H14V-24H31C33 -44 26 -55 14 -56Z" />
    <P c="#5A3E36" d="M15 0H36Q36 -8 26 -8H15Z" />
    <P c="#fff" d="M-13 -87C-19 -74 -18 -62 -16 -52Q-2 -48 13 -53C15 -64 16 -76 11 -87Z" />
    <Limb d="M6 -78Q14 -58 34 -62" w={10} c="#FFFFFF" /><P c="#fff" d="M30 -69L38 -69L39 -56L31 -55Z" /><Dot x={34} y={-59} r={0.9} /><Dot x={36.500} y={-62} r={0.8} /><circle cx="43" cy="-63" r="4.300" fill={C.skin} />
    <P c={C.leaf2} d="M-1 -86l4 6l-3 8l-3 -8Z" />
    <Mini who="clara" look={8} /></At>;
}
/* Lord Alistair, face down on his folded arms. Origin is the desk top under his chin. */
export function Alistair({ x, y, s }) {
  return <At {...{ x, y, s }}>
    <P c="#C9566B" d="M-46 6C-46 -34 -22 -52 4 -52C34 -52 50 -30 50 6Z" /><P c="#F8C9A0" d="M-20 -46Q4 -34 28 -46L24 -30Q4 -20 -16 -30Z" />
    <Limb d="M-40 -8Q-34 8 4 4" w={14} c="#C9566B" /><Limb d="M44 -8Q38 9 10 6" w={14} c="#C9566B" />
    <g transform="translate(2 -14) rotate(-14)"><P c={C.skin} d="M-18 0C-19 -20 19 -20 18 0C18 16 -18 16 -18 0Z" />
      <P c="#fff" d={blob(0, -13, 20, 9, 9, 7)} /><P c="#fff" d={blob(19, -1, 5, 8, 5, 3) + blob(-19, -1, 5, 8, 5, 4)} />
      <P d="M-11 2q3 3 6 0M4 2q3 3 6 0M-3 9h6" /></g></At>;
}
export function Constable({ x, y, s }) {
  return <At {...{ x, y, s }}>
    <Limb d="M-6 -40L-7 -6" w={12} c="#4A5A8C" /><Limb d="M7 -40L8 -6" w={12} c="#4A5A8C" />
    <P c="#5A3E36" d="M-1 0H-18Q-18 -8 -9 -8H-1ZM2 0H20Q20 -8 10 -8H2Z" />
    <P c="#6E82BC" d="M-13 -86C-26 -66 -28 -46 -26 -30Q0 -22 26 -30C28 -46 26 -66 13 -86Z" /><P d="M0 -84V-27" /><circle cx="0" cy="-76" r="2.500" fill={C.butter} />
    <Limb d="M-18 -64Q-38 -70 -42 -88" w={10} c="#6E82BC" /><circle cx="-43" cy="-94" r="4.500" fill={C.skin} />
    <circle cx="0" cy="-100" r="15" fill={C.skin} /><Dot x={-7} y={-99} r={1.700} /><Dot x={5} y={-99} r={1.700} /><P c={C.wood2} d="M-1 -93q-6 -4 -10 2q6 2 10 0q4 2 10 0q-4 -6 -10 -2Z" />
    <P c="#4A5A8C" d="M-18 -106C-16 -134 14 -134 17 -106Q0 -112 -18 -106Z" /><circle cx="0" cy="-116" r="4" fill={C.butter} /><circle cx="0" cy="-129" r="2.500" fill={C.butter} />
  </At>;
}
