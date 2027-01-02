/* Castle Drumnaldie. Heads are drawn once (about 100 units tall, centred on 0,0) and shared by map figures and portraits. */
import React from 'react';
import { INK, C, P, Limb, Dot, blob, range } from '../../art/kit.jsx';

const HAIR = { hamish: '#7A4B36', astrid: '#FFE9A6', ignatius: '#2E2633', ishbel: '#3B3550' };
const SKIN = { hamish: '#F9CDB8', astrid: '#F3C9A5', ignatius: '#8A583F', ishbel: '#FFE9E0' };
const TARTAN = '#3F9A6B', RED = '#C4475C', NAVY = '#4A5A9A', MUST = '#E9B44C';
const FACE = {
  hamish: 'M-44 -12C-46 -52 46 -52 44 -12C48 26 30 48 0 48C-30 48 -48 26 -44 -12Z',
  astrid: 'M-40 -14C-42 -48 42 -48 40 -14C42 14 30 42 12 52Q0 58 -12 52C-30 42 -42 14 -40 -14Z',
  ignatius: 'M-37 -14C-39 -50 39 -50 37 -14C39 20 22 54 0 54C-22 54 -39 20 -37 -14Z',
  ishbel: 'M-37 -12C-38 -46 38 -46 37 -12C38 16 20 54 0 56C-20 54 -38 16 -37 -12Z',
};
function Back({ who }) {
  const h = HAIR[who];
  if (who === 'hamish') return <P c={h} d={blob(0, 22, 60, 48, 15, 4) + blob(0, -14, 50, 40, 12, 6)} />;
  if (who === 'astrid') return <><P c={h} d={blob(0, -18, 47, 42, 12, 5)} />{[-1, 1].map(k => <P key={k} c={h} d={range(4, i => blob(47 * k, 10 + i * 17, 10, 11, 6, i + 2)).join('')} />)}</>;
  if (who === 'ignatius') return <P c={h} d={blob(0, -34, 42, 34, 13, 7)} />;
  return <P c={h} d="M-42 8C-56 -40 -34 -58 -8 -62C-22 -84 26 -92 26 -64C50 -54 54 -32 42 8Z" />;
}
function Front({ who, sw }) {
  const h = HAIR[who], fine = sw * .75;
  if (who === 'hamish') return <><P c={h} d="M-47 2C-52 -40 -30 -50 0 -50S52 -40 47 2Q38 -8 36 -24Q0 -14 -36 -24Q-38 -8 -47 2Z" /><P c={NAVY} d="M-46 -30C-58 -62 -24 -80 12 -72C44 -74 62 -52 46 -32Q0 -46 -46 -30Z" /><P c={RED} d="M-46 -30Q0 -46 46 -32V-22Q0 -36 -46 -20Z" /><circle cx="8" cy="-77" r="8" fill={RED} /></>;
  if (who === 'astrid') return <><P c={h} d="M-43 -2C-48 -40 -26 -50 0 -48S48 -40 43 -2Q34 -24 0 -36Q-34 -24 -43 -2Z" /><P c={h} d={range(7, i => blob(-36 + i * 12, -44 - Math.sin(i / 6 * Math.PI) * 13, 9, 8, 6, i + 1)).join('')} strokeWidth={fine} /></>;
  if (who === 'ignatius') return <><P c={h} d="M-38 -16C-40 -40 -24 -44 0 -44S40 -40 38 -16Q32 -30 24 -32H-24Q-32 -30 -38 -16Z" /><P d="M-20 -52q5 5 10 0M2 -58q5 5 10 0M-8 -42q5 5 10 0M18 -46q5 5 10 0" strokeWidth={fine} /></>;
  return <><P c={h} d="M-41 0C-48 -42 -26 -54 -2 -52C30 -54 48 -38 41 0Q38 -26 12 -40Q-18 -34 -41 0Z" /><P c="#F4F1FA" d="M4 -52Q24 -50 36 -20Q40 -10 41 0Q50 -34 30 -48Q18 -54 4 -52Z" /><P d="M-6 -62Q6 -74 20 -66M-30 -30Q-20 -44 -4 -46" stroke="#7D76A0" strokeWidth={fine} />{[-1, 1].map(k => <circle key={k} cx={39 * k} cy="18" r="6" fill="#fff" />)}</>;
}
export function Head({ who, mood = 'calm', sw = 3, look = 0 }) {
  const shock = mood === 'shock', cold = mood === 'cold', ex = 16, ey = 3;
  return <g strokeWidth={sw}>
    <Back who={who} />{who === 'ignatius' && [-1, 1].map(k => <circle key={k} cx={39 * k} cy="6" r="8" fill={SKIN[who]} />)}
    <P c={SKIN[who]} d={FACE[who]} /><Front who={who} sw={sw} />
    <g transform={`translate(${look} 0)`}>
      {[-1, 1].map(k => <ellipse key={k} cx={26 * k} cy="18" rx="8" ry="5" fill={who === 'ignatius' ? '#B8654E' : who === 'hamish' ? '#EE8273' : '#FFB3A4'} stroke="none" />)}
      {shock ? [-1, 1].map(k => <g key={k}><circle cx={ex * k} cy={ey - 1} r="9.500" fill="#fff" /><Dot x={ex * k} y={ey - 1} r={3} /></g>)
        : who === 'ignatius' ? <P d="M-25 2Q-16 8 -8 4M8 4Q16 8 25 2M-24 -2L-9 1M9 1L24 -2" strokeWidth={sw} />
        : <><Dot x={-ex} y={ey} r={4.800} /><Dot x={ex} y={ey} r={4.800} /></>}
      {who === 'ishbel' && !shock && <P d="M-25 2Q-18 -8 -8 -3M8 -3Q18 -8 25 2" strokeWidth={sw} />}
      {who === 'hamish' ? <P c={HAIR.hamish} d={shock ? 'M-30 -16Q-18 -28 -6 -18Q-18 -12 -30 -16ZM30 -16Q18 -28 6 -18Q18 -12 30 -16Z' : 'M-30 -9Q-18 -22 -6 -12Q-18 -6 -30 -9ZM30 -9Q18 -22 6 -12Q18 -6 30 -9Z'} strokeWidth={sw * .8} />
        : <P stroke={who === 'astrid' ? '#B98A3E' : INK} d={shock ? 'M-26 -17Q-17 -25 -9 -18M9 -18Q17 -25 26 -17' : cold ? 'M-26 -10Q-17 -18 -8 -16M8 -16Q17 -18 26 -10' : who === 'astrid' ? 'M-27 -13L-8 -10M8 -10L27 -13' : who === 'ignatius' ? 'M-27 -10L-9 -15M9 -15L27 -10' : 'M-27 -14Q-18 -24 -8 -17M8 -17Q18 -24 27 -14'} strokeWidth={sw * (who === 'astrid' ? 1.400 : 1)} />}
      {who === 'hamish' ? <P c="#F2A08F" d="M-7 12a7 6 0 1 0 14 0Q4 2 0 2T-7 12Z" /> : <P d="M-2 8Q-6 18 2 18" />}
      {who === 'hamish' && <P c={HAIR.hamish} d={'M0 22C-10 14 -22 18 -44 8C-54 34 -44 62 -24 68Q-12 82 0 74Q12 82 24 68C44 62 54 34 44 8C22 18 10 14 0 22Z'} />}{who === 'hamish' && <P d="M-28 44q4 10 -2 16M-12 50q4 10 0 18M10 50q-2 10 2 18M28 44q-4 10 2 16" strokeWidth={sw * .7} />}
      {shock ? <ellipse cx="0" cy={who === 'hamish' ? 35 : 37} rx="6" ry="7" fill="#8E3B4A" />
        : who === 'hamish' ? <P c="#C9616B" d="M-10 31Q0 27 10 31Q0 40 -10 31Z" strokeWidth={sw * .8} />
        : who === 'ishbel' ? <P c="#C2465C" d={cold ? 'M-10 36Q-4 31 0 33Q4 31 10 36Q0 42 -10 36Z' : 'M-12 31Q-4 28 0 31Q4 28 12 31Q0 44 -12 31Z'} strokeWidth={sw * .7} />
        : <P d={who === 'astrid' ? 'M-8 34H8' : 'M-9 34Q-2 30 2 34T10 33'} />}
    </g>
    {shock && <P c={C.brook} d="M62 -18c-2 8 -9 12 -7 19c2 6 11 6 13 0c1 -7 -4 -11 -6 -19Z" />}
  </g>;
}
const TINT = { hamish: '#FFDCE6', astrid: '#CDEBFF', ignatius: '#FFF0AE', ishbel: '#D7F0C2' };
const Flake = ({ x, y, r = 11 }) => <P stroke="#fff" d={range(3, i => { const a = i * Math.PI / 3, c = Math.cos(a) * r, s = Math.sin(a) * r; return `M${x - c} ${y - s}L${x + c} ${y + s}`; }).join('')} strokeWidth="4" />;
const Reindeer = ({ x, y }) => <P c="#fff" d={`M${x - 8} ${y}v-9h10l3 -7h6v6l-5 2v8h-3v-5h-7v5Z`} strokeWidth="1.400" />;
export function Portrait({ who, mood = 'calm', className = '', title }) {
  return <svg viewBox="-90 -100 180 200" className={className} role="img" aria-label={title || who}>
    <rect x="-90" y="-100" width="180" height="200" fill={TINT[who]} />
    <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {who === 'hamish' && <><P d="M-94 -40H94M-70 -100V100M70 -100V100" stroke="#F8A9BC" strokeWidth="12" /><P d="M-94 10H94" stroke="#F8A9BC" strokeWidth="5" /></>}
      {who === 'astrid' && <><P c="#4A5A9A" d="M-84 -86H-56V0H-84ZM56 -86H84V0H56Z" /><Flake x={-70} y={-62} r={8} /><Flake x={-70} y={-26} r={8} /><Flake x={70} y={-62} r={8} /><Flake x={70} y={-26} r={8} /></>}
      {who === 'ignatius' && [[-90, -74], [-90, -20], [52, -74], [52, -20]].map(([x, y], i) => <g key={i}>{range(4, j => <P key={j} c={[C.coral, C.leaf4, C.lilac, C.brook][(i + j) % 4]} d={`M${x + j * 10} ${y + 40}v-${28 + (i + j) % 3 * 4}h10v${28 + (i + j) % 3 * 4}Z`} strokeWidth="2" />)}<P d={`M${x - 4} ${y + 40}h48`} strokeWidth="5" /></g>)}
      {who === 'ishbel' && <><P c="#fff" d="M-96 30V-2H-54V30Z" /><P c={INK} d="M-88 -2h6v18h-6ZM-74 -2h6v18h-6Z" strokeWidth="1" /><P c="#fff" d="M66 20v-44h10v44Z" /><P c={C.amber} d="M71 -44q10 12 0 18q-10 -6 0 -18Z" /><P c={C.butter} d="M58 20H84V28H58Z" /></>}
      {who === 'hamish' && <><P c={NAVY} d="M-84 110C-82 74 -54 62 -24 58L24 58C54 62 82 74 84 110Z" /><P c="#fff" d="M-20 60L0 100L20 60Z" /><P c={TARTAN} d="M84 78L26 110H84Z" /><P d="M40 104L84 88M62 92V110" stroke={RED} /></>}
      {who === 'astrid' && <><P c={RED} d="M-66 110C-64 78 -46 66 -20 60L20 60C46 66 64 78 66 110Z" /><P c="#fff" d="M-20 54Q0 64 20 54V68Q0 78 -20 68Z" /><P d="M-56 80Q0 84 56 80" stroke="#fff" strokeWidth="3" />{[-36, 0, 36].map(x => <g key={x} transform={`translate(${x} 97) scale(.95)`}><Reindeer x={0} y={0} /></g>)}</>}
      {who === 'ignatius' && <><P c={MUST} d="M-60 110C-58 78 -42 68 -16 62L16 62C42 68 58 78 60 110Z" /><P c="#fff" d="M-16 60L0 90L16 60Z" /><P c={C.lilac} d="M0 72L-20 62V82ZM0 72L20 62V82Z" /><circle cx="0" cy="72" r="5" fill={C.lilac} /><P c="#fff" d="M28 92h18v18h-18Z" /><P d="M33 92l2 -12M41 92l-1 -14" strokeWidth="4" stroke={C.coral} /></>}
      {who === 'ishbel' && <><P c="#3E3A58" d="M-60 110C-60 80 -46 74 -34 70L34 70C46 74 60 80 60 110Z" /><P c={SKIN.ishbel} d="M-12 48V62L-34 72Q0 100 34 72L12 62V48Z" /><P c={TARTAN} d="M-46 74L-26 66L50 110H10Z" /><P d="M-34 78L34 112M-38 88L-18 72M-14 102L8 86" stroke={RED} /><circle cx="-34" cy="76" r="8" fill={C.butter} />{range(7, i => <circle key={i} cx={-15 + i * 5} cy={61 + Math.sin(i / 6 * Math.PI) * 5} r="3.500" fill="#fff" strokeWidth="1.500" />)}</>}
      <Head who={who} mood={mood} sw={3} />
    </g></svg>;
}

/* Map figures. Origin is between the feet; about 126 units tall. */
const At = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>{children}</g>;
const Mini = ({ who, y = -103, look = 0, r = 0, k = .33 }) => <g transform={`translate(0 ${y}) rotate(${r}) scale(${k})`}><Head who={who} look={look} sw={6} /></g>;
const Hand = ({ x, y, c = C.skin }) => <circle cx={x} cy={y} r="4.500" fill={c} />;
const Shoes = ({ c }) => <P c={c} d="M-1 0H-20Q-19 -9 -10 -9H-1ZM1 0H20Q19 -9 10 -9H1Z" />;

export const Hamish = p => <At {...p}><P c="#FFF8E8" d="M-16 -34H-5L-6 -7H-14ZM5 -34H16L14 -7H6Z" /><P d="M-16 -28H-5M5 -28H16" stroke={RED} strokeWidth="4" /><P c="#5E5A72" d="M-2 0H-27Q-25 -11 -14 -11H-2ZM2 0H27Q25 -11 14 -11H2Z" />
  <P c={TARTAN} d="M-20 -62L-27 -30H27L20 -62Z" /><P d="M-25 -42H25M-10 -62L-13 -30M10 -62L13 -30" stroke={RED} strokeWidth="2.500" /><P d="M0 -62V-30" stroke={C.butter} strokeWidth="1.500" /><P c={NAVY} d="M-20 -96C-29 -76 -27 -64 -23 -56Q0 -50 23 -56C27 -64 29 -76 20 -96Z" /><P c="#fff" d="M-7 -96L0 -74L7 -96Z" /><P c="#fff" d="M-7 -54h14v10q-7 8 -14 0Z" />
  <Limb d="M-20 -86Q-42 -70 -34 -50" w={12} c={NAVY} /><Hand x={-33} y={-45} c={SKIN.hamish} /><Limb d="M20 -86Q42 -70 34 -50" w={12} c={NAVY} /><Hand x={33} y={-45} c={SKIN.hamish} /><Mini who="hamish" y={-116} look={-4} k={.36} /></At>;
export const Astrid = p => <At {...p}><Limb d="M-7 -44L-8 -6" w={12} c="#5E5A72" /><Limb d="M7 -44L8 -6" w={12} c="#5E5A72" /><Shoes c="#8A5A4A" /><P c={RED} d="M-16 -87C-20 -66 -20 -50 -19 -36Q0 -30 19 -36C20 -50 20 -66 16 -87Z" /><P d="M-18 -70Q0 -64 18 -70M-19 -44Q0 -38 19 -44" stroke="#fff" strokeWidth="3" /><P d="M-12 -52l4 -5l4 5l4 -5l4 5l4 -5l4 5" stroke="#fff" strokeWidth="2.500" />
  <Limb d="M-15 -78Q-34 -70 -24 -56" w={10} c={RED} /><Limb d="M15 -78Q34 -66 22 -56" w={10} c={RED} /><P c={C.leaf4} d="M4 -66h20v16h-20Z" /><Hand x={22} y={-54} c={SKIN.astrid} /><Hand x={-22} y={-54} c={SKIN.astrid} /><P d="M-20 -56l14 -8" stroke={C.butter} strokeWidth="3" /><Mini who="astrid" look={3} /></At>;
export const Ignatius = p => <At {...p}><Limb d="M-6 -44L-9 -6" w={11} c="#8C88A6" /><Limb d="M6 -44L10 -6" w={11} c="#8C88A6" /><Shoes c="#5A3E36" /><P c={MUST} d="M-14 -87C-18 -66 -19 -50 -17 -36Q0 -30 17 -36C19 -50 18 -66 14 -87Z" /><P c="#fff" d="M-7 -88L0 -66L7 -88Z" /><P d="M0 -66V-33" /><P c={C.lilac} d="M0 -83l-8 -4v8ZM0 -83l8 -4v8Z" />
  <Limb d="M-14 -78Q-34 -80 -42 -72" w={9} c={MUST} /><Hand x={-46} y={-71} c={SKIN.ignatius} /><Limb d="M14 -78Q30 -84 42 -80" w={9} c={MUST} /><Hand x={46} y={-79} c={SKIN.ignatius} /><Mini who="ignatius" y={-106} look={-3} r={-5} /></At>;
export const Ishbel = p => <At {...p}><P c="#3E3A58" d="M-12 -86C-15 -66 -16 -50 -18 -36Q-28 -12 -32 0H32Q28 -12 18 -36C16 -50 15 -66 12 -86Z" /><P d="M-10 -34Q-14 -14 -16 -3M8 -34Q12 -14 14 -3" stroke="#7D76A0" /><P c={SKIN.ishbel} d="M-5 -90L-10 -85Q0 -72 10 -85L5 -90Z" /><P c={TARTAN} d="M-13 -85L-4 -88L19 -44L9 -36Z" /><P d="M-8 -84L13 -42" stroke={RED} strokeWidth="2.500" /><circle cx="-9" cy="-83" r="3.500" fill={C.butter} />
  <Limb d="M-12 -78Q-30 -64 -18 -52" w={8} c={SKIN.ishbel} /><Hand x={-15} y={-50} c={SKIN.ishbel} /><Limb d="M12 -78Q32 -74 38 -92" w={8} c={SKIN.ishbel} /><Hand x={39} y={-96} c={SKIN.ishbel} /><P c="#D9F1FF" d="M34 -102h11l-2 -14h-7Z" /><Mini who="ishbel" y={-106} look={-4} /></At>;
