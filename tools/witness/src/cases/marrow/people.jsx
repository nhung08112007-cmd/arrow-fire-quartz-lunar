/* Little Wickering. Heads are drawn once (about 100 units tall, centred on 0,0) and shared by map figures and portraits. */
import React from 'react';
import { INK, C, P, Limb, Dot, blob, range } from '../../art/kit.jsx';

const HAIR = { hyacinth: '#9C7B8C', mortimer: '#F4F1EA', leela: '#2F2A3D', hackett: '#E3A04C' };
const SKIN = { hyacinth: '#FFE6D8', mortimer: '#F9B59E', leela: '#BE7E58', hackett: '#FFDCC2' };
const PINK = '#FF9FC0', TWEED = '#A88B5E', STRAW = '#F8DC8C';
const FACE = {
  hyacinth: 'M-35 -14C-36 -48 36 -48 35 -14C36 20 18 56 0 56C-18 56 -36 20 -35 -14Z',
  mortimer: 'M-46 -12C-48 -52 48 -52 46 -12C50 26 30 50 0 50C-30 50 -50 26 -46 -12Z',
  leela: 'M-41 -10C-43 -46 43 -46 41 -10C43 22 21 50 0 50C-21 50 -43 22 -41 -10Z',
  hackett: 'M-36 -16C-38 -50 38 -50 36 -16C38 16 32 40 20 54Q0 62 -20 54C-32 40 -38 16 -36 -16Z',
};
function Back({ who }) {
  const h = HAIR[who];
  if (who === 'hyacinth') return <P c={h} d={blob(0, -8, 44, 44, 12, 4)} />;
  if (who === 'mortimer') return <P c={h} d={blob(-46, 2, 12, 18, 7, 3) + blob(46, 2, 12, 18, 7, 5)} />;
  if (who === 'leela') return <P c={h} d="M-46 22C-60 -52 -28 -64 0 -64S60 -52 46 22Q40 36 28 32H-28Q-40 36 -46 22ZM26 30q26 -8 28 12q-10 18 -30 6Z" />;
  return <P c={h} d="M-41 2C-46 -46 -24 -58 0 -58S46 -46 41 2Z" />;
}
function Front({ who, sw }) {
  const h = HAIR[who], fine = sw * .75;
  if (who === 'hyacinth') return <><P c={h} d="M-38 4C-46 -34 -28 -50 0 -50S46 -34 38 4Q32 -22 18 -28Q0 -20 -18 -28Q-32 -22 -38 4Z" /><P c={STRAW} d="M-66 -34Q0 -52 66 -34Q58 -24 0 -32Q-58 -24 -66 -34Z" /><P c={STRAW} d="M-32 -40C-34 -74 34 -74 32 -40Q0 -46 -32 -40Z" /><P c={C.leaf2} d="M-33 -43Q0 -50 33 -43V-52Q0 -60 -33 -52Z" /><P d="M20 -54Q28 -74 36 -70M24 -52Q40 -62 44 -56" strokeWidth={fine} /><circle cx="18" cy="-52" r="7" fill={C.coral} /><circle cx="31" cy="-50" r="7" fill={C.coral} /></>;
  if (who === 'mortimer') return <><P c="#FFF8E8" d="M-62 -28Q0 -46 62 -28Q56 -16 0 -24Q-56 -16 -62 -28Z" /><P c="#FFF8E8" d="M-38 -32C-40 -66 -14 -66 0 -58C14 -66 40 -66 38 -32Q0 -40 -38 -32Z" /><P c={C.wine} d="M-39 -32Q0 -42 39 -32V-42Q0 -52 -39 -42Z" /></>;
  if (who === 'leela') return <><P c={h} d="M-43 6C-50 -44 -22 -56 2 -54C30 -56 50 -40 43 6Q40 -20 6 -40Q-30 -28 -43 6Z" /><P d="M6 -40Q2 -50 4 -58" stroke="#6B6480" strokeWidth={fine} /></>;
  return <><P c={h} d="M-38 -6C-42 -32 -30 -36 -18 -34Q0 -24 24 -34Q40 -32 38 -6Q32 -18 28 -24Q0 -14 -26 -24Q-32 -18 -38 -6Z" /><P c={STRAW} d="M-58 -34H58V-44H-58Z" /><P c={STRAW} d="M-34 -44V-70H34V-44Z" /><P c="#5F7FD0" d="M-34 -44V-56H34V-44Z" /></>;
}
export function Head({ who, mood = 'calm', sw = 3, look = 0 }) {
  const shock = mood === 'shock', cold = mood === 'cold', ex = 16, ey = who === 'mortimer' ? 0 : 3, ear = who === 'hackett' || who === 'mortimer';
  return <g strokeWidth={sw}>
    <Back who={who} />{ear && [-1, 1].map(k => <circle key={k} cx={(who === 'hackett' ? 38 : 47) * k} cy="4" r="9" fill={SKIN[who]} />)}
    <P c={SKIN[who]} d={FACE[who]} /><Front who={who} sw={sw} />
    <g transform={`translate(${look} 0)`}>
      {[-1, 1].map(k => <ellipse key={k} cx={(who === 'mortimer' ? 31 : 25) * k} cy="18" rx="8" ry="5" fill={who === 'leela' ? '#E08A6C' : who === 'mortimer' ? '#EE8273' : '#FFB3A4'} stroke="none" />)}
      {shock ? [-1, 1].map(k => <g key={k}><circle cx={ex * k} cy={ey - 1} r="9.500" fill="#fff" /><Dot x={ex * k} y={ey - 1} r={3} /></g>)
        : who === 'leela' ? [-1, 1].map(k => <g key={k}><circle cx={ex * k} cy={ey} r="8" fill="#fff" strokeWidth={Math.min(sw, 4)} /><Dot x={ex * k} y={ey + 3} r={4} /><P c="#A5694A" strokeWidth={Math.min(sw, 4)} d={`M${ex * k - 9} ${ey + 1}Q${ex * k} ${ey - 15} ${ex * k + 9} ${ey + 1}Z`} />{sw < 5 && <P d={`M${ex * k - 7} ${ey + 12}q7 4 14 0`} strokeWidth={sw * .7} />}</g>)
        : <><Dot x={-ex} y={ey} r={4.800} /><Dot x={ex} y={ey} r={4.800} /></>}
      {who === 'hyacinth' && <><P d="M-27 3a11 11 0 0 0 22 0ZM5 3a11 11 0 0 0 22 0ZM-5 3H5" /></>}
      {who === 'hackett' && [[-27, 9], [-22, 15], [-30, 17], [27, 9], [22, 15], [30, 17]].map(([x, y]) => <Dot key={x} x={x} y={y} r={1.800} c="#C97B4A" />)}
      {who === 'mortimer' ? <P c={HAIR.mortimer} d={shock ? 'M-32 -14Q-20 -28 -7 -17Q-20 -12 -32 -14ZM32 -14Q20 -28 7 -17Q20 -12 32 -14Z' : 'M-32 -8Q-20 -22 -6 -8Q-20 -8 -32 -8ZM32 -8Q20 -22 6 -8Q20 -8 32 -8Z'} strokeWidth={sw * .8} />
        : <P d={shock ? 'M-26 -17Q-17 -25 -9 -18M9 -18Q17 -25 26 -17' : cold ? 'M-26 -10L-9 -12M9 -12L26 -10' : who === 'leela' ? 'M-28 -16Q-18 -19 -8 -15M8 -15Q18 -19 28 -16' : who === 'hackett' ? 'M-26 -11Q-17 -19 -9 -12M9 -12Q17 -19 26 -11' : 'M-26 -14L-9 -10M9 -10L26 -14'} />}
      {who === 'mortimer' ? <circle cx="0" cy="12" r="8" fill="#EE8273" /> : who === 'hyacinth' ? <P c={SKIN.hyacinth} d="M-3 6Q-10 24 2 22" /> : <P d="M-2 9Q-5 17 2 17" />}
      {who === 'mortimer' && <P c={HAIR.mortimer} d={'M0 20C-12 12 -34 14 -56 6C-58 28 -40 46 -14 38Q-4 36 0 30Q4 36 14 38C40 46 58 28 56 6C34 14 12 12 0 20Z'} />}
      {shock ? <ellipse cx="0" cy={who === 'mortimer' ? 42 : 36} rx="6" ry="7" fill="#8E3B4A" />
        : who === 'hackett' && !cold ? <><P c="#fff" d="M-20 25Q0 31 20 25Q18 46 0 46Q-18 46 -20 25Z" /><P d="M-18 35Q0 40 18 35M-7 28V45M7 28V45" strokeWidth={sw * .55} /></>
        : who === 'mortimer' ? <P d="M-6 42Q0 40 6 42" /> : <P d={cold ? 'M-8 37Q0 32 8 37' : who === 'hyacinth' ? 'M-7 36H7' : 'M-8 32Q0 36 7 31'} />}
    </g>
    {shock && <P c={C.brook} d="M58 -18c-2 8 -9 12 -7 19c2 6 11 6 13 0c1 -7 -4 -11 -6 -19Z" />}
  </g>;
}
const TINT = { hyacinth: '#FFDCE6', mortimer: '#D7F0C2', leela: '#CDEBFF', hackett: '#FFF0AE' };
const Flag = ({ x, y, c }) => <P c={c} d={`M${x} ${y}h22l-11 24Z`} />;
export function Portrait({ who, mood = 'calm', className = '', title }) {
  return <svg viewBox="-90 -100 180 200" className={className} role="img" aria-label={title || who}>
    <rect x="-90" y="-100" width="180" height="200" fill={TINT[who]} />
    <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <P d="M-94 -92Q0 -74 94 -92" />{[[-82, -90, C.coral], [-50, -85, '#fff'], [28, -85, C.butter], [60, -90, C.leaf3]].map(([x, y, c]) => <Flag key={x} x={x} y={y} c={c} />)}
      {who === 'hyacinth' && <><P c={C.leaf} d="M-98 40C-92 4 -74 0 -62 10V60H-98ZM98 30C92 -6 78 -8 64 4V60H98Z" /><circle cx="-76" cy="2" r="11" fill={C.butter} /><circle cx="80" cy="-8" r="12" fill={C.lilac} /><circle cx="-76" cy="2" r="4" fill={C.amber} /><circle cx="80" cy="-8" r="4" fill={C.butter} /></>}
      {who === 'mortimer' && <><P c={C.leaf2} d="M-96 52C-100 30 -74 26 -66 40L-66 66H-96Z" /><P c={C.coral} d="M68 40l10 -44h8l10 44Z" /><P c={C.leaf} d="M80 -4q-8 -18 2 -22q12 6 2 22Z" /></>}
      {who === 'leela' && <><P c="#fff" d="M-98 60V12H-64V60Z" /><P c={C.coral} d="M-85 22h8v10h10v8h-10v10h-8v-10h-10v-8h10Z" /><P c={C.lilac} d="M62 56C60 20 70 12 98 12V56Z" /><P d="M62 56H98M70 56v10" /></>}
      {who === 'hackett' && <><P c="#fff" d="M-98 52H-60V60H-98ZM62 52H98V60H62Z" /><P c={C.wood} d="M-92 52q0 -18 14 -18t14 18Z" /><P c={C.brook} d="M70 52V34H92V52ZM92 38q10 0 8 10h-8" /></>}
      {who === 'hyacinth' && <><P c="#B9A2E8" d="M-58 110C-56 78 -40 70 -16 64L16 64C40 70 56 78 58 110Z" /><P c="#fff" d="M-18 60Q0 74 18 60L26 80Q0 92 -26 80Z" /><circle cx="0" cy="76" r="7" fill={C.leaf} /><Dot x={-34} y={92} r={3} c="#fff" /><Dot x={34} y={92} r={3} c="#fff" /><Dot x={-44} y={104} r={3} c="#fff" /><Dot x={44} y={104} r={3} c="#fff" /></>}
      {who === 'mortimer' && <><P c={TWEED} d="M-80 110C-78 74 -52 62 -22 58L22 58C52 62 78 74 80 110Z" /><P d="M-60 76L-40 110M-40 68L-16 110M60 76L40 110M40 68L16 110" stroke="#8A6E45" strokeWidth="2.500" /><P c="#fff" d="M-18 58L0 96L18 58Z" /><P c={C.wine} d="M-7 62H7L10 110H-10Z" /><P d="M-8 74L8 68M-9 88L9 82" stroke={C.butter} strokeWidth="4" /><circle cx="46" cy="92" r="9" fill={C.butter} /><P c={C.coral} d="M41 84v-12h10v12Z" /></>}
      {who === 'leela' && <><P c="#fff" d="M-66 110C-64 78 -46 66 -18 60L18 60C46 66 64 78 66 110Z" /><P c={PINK} d="M-18 58L0 92L18 58Q0 66 -18 58Z" /><P d="M-22 62Q-32 98 -8 104M22 62Q34 84 20 96" stroke="#5E5A72" strokeWidth="5" /><circle cx="19" cy="100" r="8" fill={C.stone} /></>}
      {who === 'hackett' && <><P c="#fff" d="M-66 110C-64 76 -46 66 -18 62L18 62C46 66 64 76 66 110Z" /><P d="M-52 78V110M-36 70V110M36 70V110M52 78V110" stroke={C.coral} strokeWidth="7" /><P c="#FFF8E8" d="M-16 60L0 104L16 60Z" /><P c="#5F7FD0" d="M0 72L-26 60V86ZM0 72L26 60V86Z" /><circle cx="0" cy="73" r="6" fill="#5F7FD0" />{[-18, 18].map(x => <g key={x} transform={`translate(${x} 73)`}><P c="#fff" d="M0 -6L2 -2L6 0L2 2L0 6L-2 2L-6 0L-2 -2Z" strokeWidth="1.200" /></g>)}</>}
      <Head who={who} mood={mood} sw={3} />
    </g></svg>;
}

/* Map figures. Origin is between the feet; about 126 units tall. */
const At = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>{children}</g>;
const Mini = ({ who, y = -103, look = 0, r = 0 }) => <g transform={`translate(0 ${y}) rotate(${r}) scale(.33)`}><Head who={who} look={look} sw={6} /></g>;
const Hand = ({ x, y, c = C.skin }) => <circle cx={x} cy={y} r="4.500" fill={c} />;
const Shoes = ({ c }) => <P c={c} d="M-1 0H-20Q-19 -9 -10 -9H-1ZM1 0H20Q19 -9 10 -9H1Z" />;

export const Hyacinth = p => <At {...p}><Shoes c="#5E5A72" /><P c="#B9A2E8" d="M-13 -87C-15 -62 -18 -34 -24 -7Q0 1 24 -7C18 -34 15 -62 13 -87Z" />{[[-8, -40], [6, -46], [-14, -22], [0, -26], [13, -18], [-3, -62]].map(([x, y]) => <Dot key={x} x={x} y={y} r={2} c="#fff" />)}<P c="#fff" d="M-11 -87Q0 -78 11 -87L14 -74Q0 -68 -14 -74Z" />
  <Limb d="M-13 -76Q-28 -62 -22 -46" w={9} c="#B9A2E8" /><Hand x={-22} y={-42} c={SKIN.hyacinth} /><P c={C.leaf3} d="M-34 -40h16v16h-16ZM-18 -36l12 -6M-34 -36q-10 2 -6 12h6" /><Limb d="M13 -76Q32 -66 26 -84" w={9} c="#B9A2E8" /><Hand x={25} y={-88} c={SKIN.hyacinth} /><P c="#fff" d="M20 -94q8 -8 14 0l-4 12h-8Z" /><Mini who="hyacinth" y={-106} look={5} /></At>;
export const Mortimer = p => <At {...p}><Limb d="M-9 -40L-10 -6" w={14} c="#E8D6B0" /><Limb d="M9 -40L10 -6" w={14} c="#E8D6B0" /><Shoes c="#8A5A4A" /><P c={TWEED} d="M-16 -87C-32 -66 -31 -46 -26 -30Q0 -22 26 -30C31 -46 32 -66 16 -87Z" /><P d="M-22 -72L-12 -28M22 -72L12 -28M-28 -50H28" stroke="#8A6E45" strokeWidth="1.500" /><P c="#fff" d="M-7 -88L0 -68L7 -88Z" /><P c={C.wine} d="M-3 -86H3L4 -66H-4Z" /><P d="M0 -66V-26" /><circle cx="13" cy="-66" r="3.500" fill={C.butter} />
  <Limb d="M-17 -76Q-40 -64 -30 -46" w={11} c={TWEED} /><Hand x={-28} y={-42} c={SKIN.mortimer} /><Limb d="M17 -76Q38 -64 36 -44" w={11} c={TWEED} /><Hand x={36} y={-40} c={SKIN.mortimer} /><P d="M36 -44L40 0" strokeWidth="4" /><Mini who="mortimer" look={-5} /></At>;
export const Leela = p => <At {...p}><Limb d="M-6 -24L-7 -6" w={9} c={SKIN.leela} /><Limb d="M6 -24L7 -6" w={9} c={SKIN.leela} /><Shoes c="#8A5A4A" /><P c={PINK} d="M-15 -40L-18 -18Q0 -12 18 -18L15 -40Z" /><P c="#fff" d="M-14 -87C-18 -64 -19 -44 -20 -24L-3 -26V-80H3V-26L20 -24C19 -44 18 -64 14 -87Z" /><P c={PINK} d="M-4 -87L0 -76L4 -87L4 -28H-4Z" /><P d="M-7 -86Q-10 -64 0 -62M7 -86Q10 -72 8 -64" stroke="#5E5A72" strokeWidth="2.500" /><circle cx="8" cy="-61" r="3.500" fill={C.stone} />
  <Limb d="M-14 -76Q-28 -60 -24 -44" w={9} c="#fff" /><Hand x={-24} y={-40} c={SKIN.leela} /><P c="#FFF9EA" d="M-36 -48l20 4l-4 20l-20 -4Z" /><Limb d="M14 -76Q28 -76 34 -92" w={9} c="#fff" /><Hand x={35} y={-96} c={SKIN.leela} /><Mini who="leela" look={2} r={8} /></At>;
export const Hackett = p => <At {...p}><Limb d="M-6 -44L-9 -6" w={12} c="#FFF8E8" /><Limb d="M6 -44L10 -6" w={12} c="#FFF8E8" /><P c="#fff" d="M-3 0H-24Q-22 -9 -12 -9H-3ZM4 0H25Q23 -9 13 -9H4Z" /><P c="#fff" d="M-15 -88C-20 -66 -20 -50 -19 -34Q0 -28 19 -34C20 -50 20 -66 15 -88Z" /><P d="M-12 -84V-33M-5 -70V-31M5 -70V-31M12 -84V-33" stroke={C.coral} strokeWidth="3" /><P c="#FFF8E8" d="M-6 -89L0 -70L6 -89Z" /><P c="#5F7FD0" d="M0 -84l-9 -5v10ZM0 -84l9 -5v10Z" /><P d="M0 -70V-31" />
  <Limb d="M-15 -78Q-40 -74 -36 -98" w={10} c="#fff" /><Hand x={-35} y={-103} c={SKIN.hackett} /><Limb d="M15 -78Q32 -64 18 -52" w={10} c="#fff" /><Hand x={15} y={-51} c={SKIN.hackett} /><Mini who="hackett" y={-108} look={-3} r={-4} /></At>;
