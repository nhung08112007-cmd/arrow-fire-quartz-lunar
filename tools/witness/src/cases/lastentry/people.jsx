/* The people on the Rock. Heads are drawn once (about 100 units tall, centred on 0,0) and shared by map figures and portraits. */
import React from 'react';
import { INK, C, P, Limb, Dot, blob, range } from '../../art/kit.jsx';

const HAIR = { morwenna: '#3E3A5C', enoch: '#D9D9E3', philippa: '#B5653A', basil: '#FFD56B' };
const NAVY = '#4F6DB8', PINK = '#FF9FC0';
const FACE = {
  morwenna: 'M-42 -10C-44 -45 44 -45 42 -10C45 24 26 48 0 48C-26 48 -45 24 -42 -10Z',
  enoch: 'M-46 -10C-48 -44 48 -44 46 -10C50 28 30 46 0 46C-30 46 -50 28 -46 -10Z',
  philippa: 'M-41 -10C-43 -44 43 -44 41 -10C43 22 24 50 0 50C-24 50 -43 22 -41 -10Z',
  basil: 'M-41 -12C-43 -46 43 -46 41 -12C44 18 34 50 14 53H-14C-34 50 -44 18 -41 -12Z',
};
function Back({ who }) {
  const h = HAIR[who];
  if (who === 'morwenna') return <P c={h} d={blob(0, -14, 52, 46, 12, 4)} />;
  if (who === 'enoch') return <P c={h} d={blob(-44, 4, 14, 20, 7, 3) + blob(44, 4, 14, 20, 7, 5)} />;
  if (who === 'philippa') return <P c={h} d={blob(-38, 8, 20, 24, 8, 3) + blob(38, 8, 20, 24, 8, 6)} />;
  return <P c={h} d="M-45 -26C-50 -8 -48 4 -44 10H44C48 4 50 -8 45 -26Z" />;
}
function Front({ who, sw }) {
  const h = HAIR[who], fine = sw * 0.75;
  if (who === 'morwenna') return <><P c={h} d="M-46 4C-54 -42 -30 -60 2 -59C36 -60 54 -40 46 4Q38 -6 36 -20Q8 -20 -10 -42Q-16 -18 -38 -16Q-38 -4 -46 4Z" /><P d="M-10 -42Q-4 -52 10 -54M4 -34Q18 -42 34 -36" strokeWidth={fine} /></>;
  if (who === 'enoch') return <><P c={NAVY} d="M-48 -24C-52 -66 -28 -78 0 -78C28 -78 52 -66 48 -24Z" /><P c="#6E8BD0" d="M-52 -20Q0 -34 52 -20V-38Q0 -52 -52 -38Z" /><P d="M-34 -42v15M-17 -46v16M0 -47v16M17 -46v16M34 -42v15" strokeWidth={fine} /></>;
  if (who === 'philippa') return <><P c={h} d="M-44 0Q-46 -26 -30 -32Q-6 -20 10 -32Q30 -28 44 -30Q46 -12 44 0Q34 -8 32 -20Q0 -8 -34 -20Q-36 -8 -44 0Z" /><P c={C.leaf} d="M-48 -26C-54 -76 -24 -82 0 -82C26 -82 54 -74 48 -26Q0 -44 -48 -26Z" /><P c={C.butter} d="M-49 -34Q0 -54 49 -34L48 -24Q0 -43 -48 -24Z" /><P c="#fff" d="M34 -38Q40 -72 62 -80Q64 -54 42 -34Z" /><P d="M38 -38Q48 -58 60 -76" strokeWidth={fine} /></>;
  return <><P c={h} d="M-45 -8C-54 -44 -32 -62 4 -62C40 -62 54 -38 45 -8Q38 -14 37 -26Q4 -26 -22 -44Q-26 -24 -37 -20Q-38 -12 -45 -8Z" /><P d="M-22 -44Q0 -54 26 -48M-8 -36Q14 -40 34 -34" strokeWidth={fine} /></>;
}
export function Head({ who, mood = 'calm', sw = 3, look = 0 }) {
  const shock = mood === 'shock', cold = mood === 'cold', ex = 17, ey = 3;
  return <g strokeWidth={sw}>
    <Back who={who} />{who !== 'philippa' && [-1, 1].map(k => <circle key={k} cx={43 * k} cy="6" r="8" fill={C.skin} />)}
    <P c={C.skin} d={FACE[who]} />
    {who === 'enoch' && <P c={HAIR.enoch} d={blob(0, 42, 45, 27, 13, 4)} />}
    <Front who={who} sw={sw} />
    <g transform={`translate(${look} 0)`}>
      {[-1, 1].map(k => <ellipse key={k} cx={28 * k} cy="16" rx="8" ry="5" fill={who === 'enoch' ? '#FF9A8A' : '#FFB9A8'} stroke="none" />)}
      {shock ? [-1, 1].map(k => <g key={k}><circle cx={ex * k} cy={ey - 1} r="10" fill="#fff" /><Dot x={ex * k} y={ey - 1} r={3} /></g>)
        : who === 'morwenna' ? <><Dot x={-ex} y={ey + 1} r={4.6} /><Dot x={ex} y={ey + 1} r={4.6} /><P d="M-27 -2Q-17 -8 -8 -1M8 -1Q17 -8 27 -2M-23 12q6 3 12 0M11 12q6 3 12 0" strokeWidth={sw * 0.8} /></>
        : <><Dot x={-ex} y={ey} r={4.8} /><Dot x={ex} y={ey} r={4.8} /></>}
      {who === 'enoch' ? <P c={HAIR.enoch} d={shock ? 'M-32 -18Q-20 -30 -8 -18Q-18 -12 -32 -18ZM32 -18Q20 -30 8 -18Q18 -12 32 -18Z' : 'M-32 -8Q-24 -22 -6 -8Q-18 -6 -32 -8ZM32 -8Q24 -22 6 -8Q18 -6 32 -8Z'} strokeWidth={sw * 0.8} />
        : <P d={shock ? 'M-27 -17Q-18 -25 -9 -18M9 -18Q18 -25 27 -17' : cold ? 'M-28 -13L-10 -10M10 -10L28 -13' : who === 'basil' ? 'M-28 -12Q-18 -20 -9 -14M9 -14Q18 -20 28 -12' : who === 'philippa' ? 'M-27 -12Q-18 -20 -9 -15M9 -15Q18 -20 27 -12' : 'M-27 -12Q-18 -15 -10 -12M10 -12Q18 -15 27 -12'} />}
      {who === 'enoch' ? <P c="#FFA99A" d={blob(0, 12, 9, 8, 7, 3)} /> : <P d="M-2 9Q-5 17 2 17" />}
      {who === 'enoch' && <P c={HAIR.enoch} d="M0 24C-8 18 -22 20 -29 30C-18 35 -7 33 0 29C7 33 18 35 29 30C22 20 8 18 0 24Z" />}
      {who === 'basil' && <P d="M-14 25Q-6 20 0 24Q6 20 14 25" stroke="#B07A2E" strokeWidth={sw * 1.5} />}
      {who === 'philippa' && [[-31, 11], [-24, 9], [24, 9], [31, 11]].map(([x, y]) => <Dot key={x} x={x} y={y} r={1.6} c="#C9693F" />)}
      {shock ? <ellipse cx="0" cy={who === 'enoch' ? 41 : 34} rx="6" ry="7.500" fill="#8E3B4A" />
        : who === 'philippa' ? <P c="#fff" d="M-13 28Q0 32 13 28Q10 41 0 41Q-10 41 -13 28Z" strokeWidth={sw * 0.8} />
        : <P d={who === 'enoch' ? 'M-8 42Q0 37 8 42' : cold ? 'M-8 34Q2 36 10 32' : who === 'basil' ? 'M-12 32Q0 41 13 31' : 'M-8 32Q0 34 8 32'} />}
    </g>
    {shock && <P c={C.brook} d="M56 -26c-2 8 -9 12 -7 19c2 6 11 6 13 0c1 -7 -4 -11 -6 -19Z" />}
  </g>;
}
const Plait = ({ d = 0 }) => <g>{range(4, i => <P key={i} c={HAIR.morwenna} d={`M${36 + i} ${22 + i * 17}q12 -4 14 6q0 14 -9 15q-12 -4 -12 -12q1 -7 7 -9Z`} />)}<P c={C.coral} d="M34 88h15l3 9h-20Z" /></g>;
const TINT = { morwenna: '#FFF0AE', enoch: '#CDEBFF', philippa: '#D7F0C2', basil: '#FFDCE6' };
export function Portrait({ who, mood = 'calm', className = '', title }) {
  return <svg viewBox="-90 -100 180 200" className={className} role="img" aria-label={title || who}>
    <rect x="-90" y="-100" width="180" height="200" fill={TINT[who]} />
    <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {who === 'morwenna' && <><P c="#D9F1FF" d="M-78 -86H78V44H-78Z" /><P d="M-78 -26H78M-40 -86V44M40 -86V44" /><P c="#7FC4EE" d="M-78 14q13 -9 26 0t26 0t26 0t26 0t26 0t26 0V44H-78Z" /></>}
      {who === 'enoch' && <><P c="#7FC4EE" d="M-90 -8q15 -10 30 0t30 0t30 0t30 0t30 0t30 0V100H-90Z" /><P d="M68 -100V40" strokeWidth="7" stroke={C.wood2} /><P c="#fff" d="M-78 -62Q-68 -76 -58 -62Q-48 -76 -38 -62Q-50 -66 -58 -56Q-66 -66 -78 -62Z" /></>}
      {who === 'philippa' && <><P c="#fff" d="M-84 -82h32v42h-32ZM54 -74h30v40h-30Z" /><P c={C.brook} d="M-78 -54Q-68 -72 -58 -56Z" /><P c={C.butter} d="M60 -48Q70 -66 78 -50Z" /><P d="M-68 -54v8M69 -48v8" /></>}
      {who === 'basil' && <>{range(6, i => <P key={i} c="#FFC4D6" d={`M${-86 + i * 32} -100h14V100h-14Z`} stroke="none" />)}<P c="#fff" d="M52 -84H84V-34H52Z" /><P c="#7FC4EE" d="M56 -54H80V-38H56Z" /><P c={C.coral} d="M62 -54l7 -18l7 18Z" /></>}
      {who === 'morwenna' && <><P c={NAVY} d="M-72 110C-70 76 -46 66 -20 60L20 60C46 66 70 76 72 110Z" /><P c={C.skin} d="M-11 42V58H11V42Z" /><P c="#6E8BD0" d="M-20 54H20V68Q0 74 -20 68Z" /><P d="M-54 84l8 8l8 -8l8 8l8 -8l8 8l8 -8l8 8l8 -8l8 8l8 -8" strokeWidth="2" /><g transform="translate(4 -6)"><Plait /></g></>}
      {who === 'enoch' && <><P c={C.coral} d="M-80 110C-80 74 -52 62 -22 58L22 58C52 62 80 74 80 110Z" /><P d="M-46 74V104M46 74V104M-24 92v10M24 92v10" strokeWidth="2.500" /></>}
      {who === 'philippa' && <><P c={C.leaf3} d="M-66 110C-64 78 -44 66 -18 60L18 60C44 66 64 78 66 110Z" /><P c="#fff" d="M-18 56L0 84L18 56Z" /><P c={C.skin} d="M-11 44V56L0 66L11 56V44Z" /><P d="M-22 62Q-20 82 -13 86M22 62Q20 82 13 86" strokeWidth="4" /><P c="#5E5A72" d="M-24 84h20v18h-20ZM4 84h20v18h-20ZM-4 88h8v7h-8Z" /></>}
      {who === 'basil' && <><P c={NAVY} d="M-74 110C-72 74 -46 64 -18 58L18 58C46 64 72 74 74 110Z" /><P c="#fff" d="M-20 56L0 104L20 56Z" /><P c={C.skin} d="M-12 46V58L0 66L12 58V46Z" /><P c={C.coral} d="M-18 58Q0 74 18 58L12 80Q0 90 -12 80Z" />{[[-6, 68], [5, 70], [0, 78]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="#fff" stroke="none" />)}<P d="M-20 58L-34 78L-8 104M20 58L34 78L8 104" /><P c={C.butter} d="M38 84h18v10q-9 9 -18 0Z" />{[90].map(q => <circle key={q} cx="-24" cy={q} r="4" fill={C.butter} />)}</>}
      <Head who={who} mood={mood} sw={3} />
    </g></svg>;
}

/* Map figures. Origin is between the feet; about 126 units tall. */
const At = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>{children}</g>;
const Mini = ({ who, y = -103, look = 0, r = 0, children }) => <g transform={`translate(0 ${y}) rotate(${r}) scale(.33)`}><Head who={who} look={look} sw={6} />{children}</g>;
const Hand = ({ x, y, c = C.skin }) => <circle cx={x} cy={y} r="4.500" fill={c} />;
const Shoes = ({ c }) => <P c={c} d="M-1 0H-20Q-19 -9 -10 -9H-1ZM1 0H20Q19 -9 10 -9H1Z" />;

export const Morwenna = p => <At {...p}>
  <Shoes c="#5E5A72" /><P c={C.butter} d="M-15 -60C-20 -40 -25 -20 -26 -8Q0 -2 26 -8C25 -20 20 -40 15 -60Z" /><P d="M-6 -40L-9 -8M8 -40L11 -8" />
  <P c={NAVY} d="M-14 -87C-18 -70 -18 -56 -17 -46Q0 -41 17 -46C18 -56 18 -70 14 -87Z" /><P d="M-14 -60l5 5l5 -5l5 5l5 -5l5 5" strokeWidth="1.500" />
  <Limb d="M-14 -77Q-30 -66 -26 -48" w={10} c={NAVY} /><Hand x={-26} y={-44} /><Limb d="M14 -77Q30 -70 42 -76" w={10} c={NAVY} /><Hand x={47} y={-77} /><P c="#fff" d={blob(50, -80, 9, 7, 6, 4)} />
  <Mini who="morwenna" look={5}><Plait /></Mini></At>;
/* Enoch sits on a bollard, mending a net. Origin is the ground beneath him. */
export const Enoch = p => <At {...p}>
  <P c="#5E5A72" d="M-22 0V-26Q-28 -34 -18 -36H18Q28 -34 22 -26V0Z" />
  <Limb d="M-6 -40Q14 -46 18 -8" w={15} c={C.butter} /><Limb d="M6 -40Q32 -44 36 -8" w={15} c={C.butter} /><P c={C.leaf2} d="M10 0V-16H26V-9Q36 -8 36 0ZM30 0V-16H46V-9Q56 -8 56 0Z" />
  <P c={C.coral} d="M-19 -86C-27 -64 -26 -44 -22 -34Q0 -28 22 -34C26 -44 27 -64 19 -86Z" />
  <P c="#fff" d="M2 -50Q30 -58 52 -46L62 -4Q48 4 34 -2Q24 -20 4 -28Z" /><P d="M12 -52L48 -2M26 -53L60 -14M42 -50L58 -30M4 -40L30 -8M52 -46L16 -24M56 -28L28 -10M60 -14L38 0" strokeWidth="1.200" />
  <Limb d="M-18 -74Q-32 -54 4 -48" w={12} c={C.coral} /><Hand x={8} y={-48} /><Limb d="M18 -74Q36 -60 28 -50" w={12} c={C.coral} /><Hand x={26} y={-46} /><P d="M22 -44l12 -12" strokeWidth="3" /><Mini who="enoch" look={4} y={-106} /></At>;
export const Philippa = p => <At {...p}>
  <Limb d="M-6 -34L-7 -6" w={9} c="#fff" /><Limb d="M6 -34L7 -6" w={9} c="#fff" /><Shoes c="#8A5A4A" /><P c={C.leaf3} d="M-14 -87C-19 -64 -21 -44 -24 -24Q0 -18 24 -24C21 -44 19 -64 14 -87Z" /><P d="M-21 -44H21M0 -44V-21" /><P c="#fff" d="M-9 -87L0 -74L9 -87Z" />
  <Limb d="M-13 -77Q-32 -74 -24 -96" w={9} c={C.leaf3} /><Hand x={-22} y={-99} /><P d="M-24 -110L-19 -92" stroke={C.butter} strokeWidth="4" /><Limb d="M13 -77Q28 -62 16 -54" w={9} c={C.leaf3} /><Hand x={12} y={-54} /><P c="#fff" d="M-6 -62h20v16h-20Z" /><P d="M-2 -57h11M-2 -52h8" strokeWidth="1.200" /><Mini who="philippa" look={-4} r={3} /></At>;
export const Basil = p => <At {...p}>
  <Limb d="M-6 -44L-8 -6" w={13} c="#fff" /><Limb d="M6 -44L9 -6" w={13} c="#fff" /><Shoes c="#fff" />
  <Limb d="M15 -77Q32 -62 20 -48" w={11} c={NAVY} /><P c={NAVY} d="M-15 -87C-20 -66 -20 -48 -20 -34Q0 -28 20 -34C20 -48 20 -66 15 -87Z" /><P c="#fff" d="M-8 -88L0 -60L8 -88Z" /><P c={C.coral} d="M-8 -87Q0 -80 8 -87L4 -76H-4Z" /><P d="M0 -60V-32" /><P c={C.butter} d="M7 -66h7v5q-4 4 -7 0Z" /><circle cx="-5" cy="-50" r="2" fill={C.butter} strokeWidth="1.200" /><circle cx="-5" cy="-42" r="2" fill={C.butter} strokeWidth="1.200" />
  <Limb d="M-14 -77Q-30 -74 -36 -92" w={10} c={NAVY} /><Hand x={-37} y={-97} /><Mini who="basil" look={-3} r={-3} /></At>;
