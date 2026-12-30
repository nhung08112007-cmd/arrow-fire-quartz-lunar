/* Pettigrew's Auction Rooms, off St James's, on a wet October afternoon: the 1800 × 1200 map. No lettering anywhere in this file, by design.
   Clock room over packing room on the left, the tall saleroom in the middle, the store over the front office on the right, the street below. */
import React, { memo } from 'react';
import { INK, C, P, Limb, Dot, Pot, Cloud, Star, blob, rng, range } from '../../art/kit.jsx';
import { Critter, Cat, Owl } from '../../art/critters.jsx';
import { Octavia, Barnaby, Ambrose, Fabian } from './people.jsx';

const N = { sky: '#D3F0E4', far: '#A9D9CB', near: '#8BC6B8', brick: '#F3A58E', trim: '#FFF3D9', road: '#9A96B4', pave: '#DEDDE8', green: '#3F9A6B' };
const COL = [C.coral, C.leaf4, C.butter, C.lilac, C.brook, C.wine, C.leaf, '#FF9FC0'], FALL = ['#F5A63C', '#F07F4F', '#FFD056', '#D9603F'];
const Win = ({ x, y, w = 34, h = 56, c = '#BFE6F5' }) => <><rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} fill="#fff" /><rect x={x} y={y} width={w} height={h} fill={c} /><P d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} /></>;
const Crate = ({ x, y, w, h, c = C.wood }) => <><P c={c} d={`M${x} ${y}V${y - h}H${x + w}V${y}Z`} /><P d={`M${x} ${y - h + 9}H${x + w}M${x} ${y - 9}H${x + w}M${x + 4} ${y - 10}L${x + w - 4} ${y - h + 10}`} strokeWidth="1.500" /></>;
const Dial = ({ x, y, r, a = 0, c = '#fff' }) => <><circle cx={x} cy={y} r={r} fill={c} /><P d={`M${x} ${y}L${x + Math.cos(a) * r * .62} ${y + Math.sin(a) * r * .62}M${x} ${y}L${x + Math.cos(a * 1.7 + 1) * r * .42} ${y + Math.sin(a * 1.7 + 1) * r * .42}`} /></>;
const Vase = ({ x, y, s = 1, c, band }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}><P c={c} d="M-9 0C-26 -14 -22 -38 -8 -46V-56H8V-46C22 -38 26 -14 9 0Z" /><P d="M-11 -56H11" strokeWidth="4" />{band && <P d="M-18 -26q6 -6 12 0t12 0t12 0" stroke={band} strokeWidth="3" />}</g>;
/* a silver bird on a stand; tin ones look the same from here */
export const Bird = ({ x, y, s = 1, c = '#E4E6F2' }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}><P c={C.butter} d="M-20 0Q-20 -10 0 -10T20 0Z" /><P d="M0 -10V-22" strokeWidth="4" /><P c={c} d="M-34 -34L-14 -42C-8 -60 8 -64 16 -62C32 -62 36 -46 30 -36C24 -22 4 -18 -8 -24C-14 -28 -18 -30 -34 -34Z" /><P c="#B9BEDC" d="M-14 -40Q2 -48 12 -38Q4 -26 -8 -28Z" /><P c={C.amber} d="M31 -54l12 3l-12 5Z" /><Dot x={22} y={-51} r={2.500} /><P c={C.butter} d="M-6 -50q-12 -6 -8 -12q6 -4 8 4q4 -8 9 -3q2 7 -9 11Z" /></g>;
const Sitter = ({ x, y, i }) => { const c = COL[(i * 3) % 8], h = ['#8A5A4A', '#C9C6DA', '#3B2B33', C.amber, '#D9603F'][i % 5], hat = i % 3; return <g transform={`translate(${x} ${y})`}><P d="M-17 0V-54M-17 -26H16M16 -26V0M-17 -52Q-22 -52 -20 -30" strokeWidth="4" stroke="#8A5A4A" /><P c={c} d="M-15 -26C-17 -52 -8 -58 0 -58C10 -58 15 -48 14 -26Z" /><P c="#5E5A72" d="M-2 -30H20V-4H10V-18H-2Z" /><P d="M8 -1H26" strokeWidth="5" /><circle cx="2" cy="-71" r="13" fill={C.skin} /><P c={h} d="M-12 -62C-18 -88 10 -92 14 -79Q4 -80 -2 -74Q-2 -64 -12 -62Z" />{hat === 0 && <P c={COL[(i + 4) % 8]} d="M-16 -79Q2 -86 19 -80Q16 -98 2 -98T-16 -79Z" />}{hat === 1 && <P c="#4A4E6B" d="M-18 -80H20M-11 -80C-11 -98 14 -98 14 -80Z" />}<Dot x={8} y={-71} r={1.700} /><P d="M8 -65q3 1 5 -1" />{i % 4 === 1 && <><Limb d="M2 -50Q16 -52 16 -72" w={6} c={c} /><P c="#fff" d="M8 -88h16v14h-16Z" /></>}</g>; };

function Sky() {
  const r = rng(4);
  return <g>
    <rect x="-20" y="-20" width="1840" height="1100" fill={N.sky} stroke="none" />
    <g className="drift slow">{[[170, 110, 1.300, 3, '#fff'], [460, 70, 1, 6, '#D9D9E3'], [1130, 90, 1.200, 8, '#D9D9E3'], [1520, 120, 1.400, 4, '#fff']].map(([x, y, s, k, c]) => <P key={x} c={c} d={blob(x, y, 76 * s, 24 * s, 12, k)} />)}</g>
    {range(34, i => { const x = 20 + r() * 1760, y = 150 + r() * 330; return x > 130 && x < 1680 && y > 230 ? null : <g key={i} transform={`translate(${x} ${y})`}><path className="rain" style={{ animationDelay: -r() * 2 + 's' }} d="M0 0c-1 5 -6 8 -5 13c1 5 8 5 9 0c1 -5 -3 -8 -4 -13Z" fill={C.brook} strokeWidth="1.500" /></g>; })}
    <P c={N.far} d="M-20 900V430H30V400H70V430H130V500H1660V420H1700V380H1716V420H1760V450H1820V900Z" /><P c={N.near} d="M-20 900V560H40V530H60V560H140V640H1650V540H1690V510H1712V540H1820V900Z" />
    {[[-4, 590], [40, 590], [84, 590], [-4, 650], [40, 650], [84, 650], [40, 710], [1690, 580], [1740, 580], [1690, 640], [1740, 640], [1740, 700], [20, 456], [70, 456], [1736, 480]].map(([x, y], i) => <P key={i} c={i % 3 ? C.butter : '#6FB0A2'} d={`M${x} ${y}h22v30h-22Z`} />)}
  </g>;
}
function Shell() {
  return <g>
    <P c="#8FB4FF" d="M126 428L158 344H540L560 428Z" /><P c="#8FB4FF" d="M1240 428L1262 344H1642L1674 428Z" /><P d={[[150, 545], [1258, 1650]].map(([a, b]) => [404, 374].map(y => { let d = `M${a + 6} ${y}`; for (let x = a + 6; x < b - 30; x += 20) d += 'q10 9 20 0'; return d; }).join('')).join('')} strokeWidth="1.500" />
    {[[190, 330], [470, 330], [1300, 330], [1580, 330]].map(([x, y]) => <P key={x} c={N.brick} d={`M${x} ${y + 30}V${y - 34}h46V${y + 30}ZM${x - 5} ${y - 34}h56v-10h-56ZM${x + 6} ${y - 44}v-14h12v14M${x + 28} ${y - 44}v-14h12v14`} />)}<P c="#fff" d={blob(208, 250, 15, 9, 7, 3) + blob(232, 234, 19, 11, 8, 5)} />
    <P c={N.brick} d="M140 886V428H560V886ZM1240 886V428H1660V886Z" /><P c={N.trim} d="M126 424H566V440H126ZM1234 424H1674V440H1234Z" />
    {/* the saleroom rises above its neighbours, with a skylight that leaks */}
    <P c={N.brick} d="M548 886V300H1252V886Z" /><P c={N.trim} d="M530 304L900 176L1270 304Z" /><P c="#BFE6F5" d="M610 292L900 192L1190 292Z" /><P d="M690 284l44 -30M850 272l36 -44M940 268l40 -36M1046 282l24 -18" stroke="#fff" strokeWidth="5" /><P d="M900 192V292M800 226V292M1000 226V292M700 260V292M1100 260V292" strokeWidth="4" /><P c={N.trim} d="M524 300H1276V318H524Z" />
    <circle cx="900" cy="150" r="13" fill={C.butter} /><P d="M900 162V178M900 137V96" strokeWidth="4" /><P c={C.coral} d="M900 96H960L946 111L960 126H900Z" />
    <Cat x={360} y={344} s={0.8} /><Critter x={1420} y={344}><P c="#B9B4D8" d="M-16 -4C-12 -16 -4 -16 2 -16C2 -28 16 -28 15 -17C15 -4 6 2 -4 0Z" /><P c={C.amber} d="M15 -21l7 2l-7 3Z" /><Dot x={9} y={-20} r={1.500} /></Critter><Critter x={1462} y={344} flip><P c="#B9B4D8" d="M-16 -4C-12 -16 -4 -16 2 -16C2 -28 16 -28 15 -17C15 -4 6 2 -4 0Z" /><P c={C.amber} d="M15 -21l7 2l-7 3Z" /><Dot x={9} y={-20} r={1.500} /></Critter>
  </g>;
}
function ClockRoom() {
  return <g>
    <rect x="152" y="452" width="396" height="188" fill="#FFF0AE" />
    <Dial x={186} y={486} r={20} a={1} /><Dial x={234} y={476} r={14} a={3} c={C.brook} /><Dial x={330} y={484} r={22} a={5} /><Dial x={380} y={472} r={13} a={2} c="#FFC4D6" /><Dial x={424} y={496} r={18} a={4} c={C.leaf3} /><Dial x={196} y={536} r={15} a={2.500} c={C.coral} />
    <P c={C.wood2} d="M160 640V572H198V640Z" /><P c={C.wood} d="M164 572V556Q179 542 194 556V572Z" /><P c="#fff" d="M168 582H190V626H168Z" /><P d="M179 582V608" /><circle cx="179" cy="612" r="5" fill={C.butter} />
    <P c={C.wood2} d="M466 512V478L488 456L510 478V512Z" /><circle cx="488" cy="490" r="12" fill="#fff" /><P d="M488 490v-7M488 490h6M478 512v18M498 512v26" /><P c={C.wood} d="M474 530h8v10h-8ZM494 538h8v10h-8Z" /><P c={C.wine} d="M482 466h12v8h-12Z" />
    <P c={C.wood} d="M330 594H532V604H330Z" /><P c={C.wood2} d="M340 604V640H350V604ZM512 604V640H522V604Z" /><P c="#fff" d="M382 594L388 572L418 569L416 594Z" /><P d="M392 577h20M391 583h16M390 588h12" strokeWidth="1.500" /><P c={C.leaf4} d="M416 594V574H440V594Z" /><P d="M416 580H440" /><P c={C.amber} d={blob(424, 570, 7, 6, 7, 3) + blob(434, 570, 6, 5, 6, 5)} strokeWidth="1.500" />
    <P d="M508 594V562L486 548" strokeWidth="4" /><P c={C.butter} d="M470 556L484 538L500 550L486 566Z" /><P c={C.stone} d="M456 594v-14h14v14M350 594l4 -16h10l4 16Z" /><P d="M362 578V566" strokeWidth="3" /><P c={C.wood2} d="M438 640V618h34v22M438 618h34" /><Ambrose x={262} y={640} s={1.080} />
  </g>;
}
function Packing() {
  return <g>
    <rect x="152" y="652" width="396" height="218" fill="#FFE4C4" /><P c={C.wood2} d="M164 774H324V783H164Z" /><P d="M174 783v14l14 -14M314 783v14l-14 -14" />
    {/* the empty box */}
    <P c={C.wine} d="M204 774V750H264V774Z" /><P c="#E58AA0" d="M208 750L214 726H254L260 750Z" /><P c="#fff" d="M226 756l22 -7l4 12l-22 7Z" /><P d="M231 758l14 -4" strokeWidth="1.500" /><circle cx="234" cy="768" r="3" fill={C.butter} /><Vase x={186} y={774} s={0.62} c={C.leaf3} /><Vase x={292} y={774} s={0.7} c={C.lilac} band="#fff" />
    <Win x={184} y={676} w={40} h={32} /><P c="#fff" d="M392 684H444V760H392Z" /><P d="M400 698h36M400 712h36M400 726h36M400 740h24" stroke={C.wine} strokeWidth="4" />
    <Crate x={160} y={870} w={74} h={58} /><Crate x={240} y={870} w={56} h={42} c="#F3CFA6" /><Crate x={458} y={870} w={80} h={76} /><Crate x={470} y={794} w={56} h={44} c="#F3CFA6" /><P c={C.leaf4} d="M306 870L314 826H352L360 870Z" /><P d="M314 826q-6 -14 6 -20M326 826q0 -16 8 -20M340 826q4 -16 14 -18" stroke={C.amber} strokeWidth="4" />
    <P c={C.butter} d={blob(414, 868, 44, 11, 13, 4)} /><P d="M380 864l16 6M396 858l14 10M436 860l-14 9M446 868l-16 2" stroke={C.amber} /><P c="#FF9FC0" d={blob(420, 856, 11, 10, 8, 3)} /><P d="M416 855q4 -5 8 0M417 860h6" strokeWidth="1.500" />
    <P d="M250 828q10 -14 20 0" /><P c={C.wood} d="M268 828V806H288V828Z" /><Critter x={350} y={870} s={0.8}><P d="M-12 -2q-10 2 -12 -6" /><P c="#D9D9E3" d="M-12 0C-14 -12 -2 -16 6 -13C6 -21 15 -21 14 -13Q20 -8 24 -3Q14 2 -12 0Z" /><Dot x={15} y={-8} r={1.400} /></Critter>
  </g>;
}
const Pic = ({ x, y, w, h, c, k }) => <g transform={`translate(${x} ${y})`}><rect width={w} height={h} fill={C.butter} /><rect x="6" y="6" width={w - 12} height={h - 12} fill={c} />
  {k === 'ship' && <><P c={C.brook} d={`M6 ${h * .66}q9 -6 18 0t18 0t18 0t18 0V${h - 6}H6Z`} transform={`scale(${(w - 12) / 72} 1) translate(${6 / ((w - 12) / 72) - 6} 0)`} /><P c={C.wood2} d={`M${w * .28} ${h * .62}H${w * .72}l-6 12H${w * .34}Z`} /><P c="#fff" d={`M${w * .5} ${h * .58}V${h * .22}L${w * .7} ${h * .58}ZM${w * .47} ${h * .58}V${h * .3}L${w * .32} ${h * .58}Z`} /></>}
  {k === 'face' && <><P c={C.wine} d={`M${w * .2} ${h - 6}Q${w * .22} ${h * .62} ${w * .5} ${h * .62}T${w * .8} ${h - 6}Z`} /><circle cx={w * .5} cy={h * .42} r={w * .17} fill={C.skin} /><P c="#8A5A4A" d={`M${w * .3} ${h * .44}Q${w * .26} ${h * .18} ${w * .5} ${h * .2}T${w * .7} ${h * .44}Q${w * .5} ${h * .28} ${w * .3} ${h * .44}Z`} /></>}
  {k === 'cow' && <><P c={C.g2} d={`M6 ${h * .6}Q${w * .5} ${h * .5} ${w - 6} ${h * .62}V${h - 6}H6Z`} /><P c="#fff" d={`M${w * .3} ${h * .78}V${h * .46}H${w * .66}L${w * .72} ${h * .36}H${w * .84}V${h * .52}H${w * .68}V${h * .78}h-5v-10H${w * .38}v10Z`} /><P c="#8A5A4A" d={blob(w * .46, h * .55, 8, 6, 6, 3)} /></>}
  {k === 'pear' && <><P c={C.wood} d={`M6 ${h * .7}H${w - 6}V${h - 6}H6Z`} /><P c={C.leaf} d={`M${w * .34} ${h * .74}q-10 -18 2 -26q4 -10 8 0q12 10 2 26Z`} /><circle cx={w * .66} cy={h * .66} r="9" fill={C.coral} /></>}</g>;
function Saleroom() {
  return <g>
    <rect x="566" y="330" width="668" height="540" fill="#D9C8F5" /><P c="#EADFFB" d="M566 330H1234V356H566Z" /><P d={range(23, i => `M${580 + i * 29} 362V640`).join('')} stroke="#CDB8F0" strokeWidth="8" /><P c={C.wood} d="M566 640H1234V652H566Z" /><rect x="566" y="652" width="668" height="218" fill="#F3CFA6" /><P d={range(17, i => `M${600 + i * 39} 652V800`).join('')} strokeWidth="1.200" />
    <Pic x={584} y={384} w={96} h={72} c={N.sky} k="ship" /><Pic x={592} y={478} w={64} h={84} c={C.leaf3} k="face" /><Pic x={690} y={476} w={104} h={76} c="#CDEBFF" k="cow" /><Pic x={704} y={384} w={56} h={72} c="#FFDCE6" k="face" /><Pic x={1010} y={384} w={76} h={64} c="#FFF0AE" k="pear" /><Pic x={1108} y={380} w={104} h={80} c="#FFE1D6" k="ship" /><Pic x={1010} y={470} w={62} h={82} c={C.brook} k="face" /><Pic x={1092} y={482} w={116} h={78} c={N.sky} k="cow" /><Pic x={588} y={576} w={78} h={56} c="#FFF0AE" k="pear" />
    {/* the most faithful customer */}
    <P d="M900 330V398" strokeWidth="4" /><P c={C.butter} d="M892 398h16l6 18h-28Z" /><P d="M900 416Q860 470 820 440M900 416Q940 470 980 440M900 420Q880 474 856 462M900 420Q920 474 944 462" stroke={INK} strokeWidth="6" /><P d="M900 416Q860 470 820 440M900 416Q940 470 980 440M900 420Q880 474 856 462M900 420Q920 474 944 462" stroke={C.butter} strokeWidth="3" />{[[820, 440], [856, 462], [944, 462], [980, 440]].map(([x, y]) => <g key={x}><P c="#fff" d={`M${x - 4} ${y}v-18h8v18Z`} /><P c={C.amber} d={`M${x} ${y - 32}q7 8 0 13q-7 -5 0 -13Z`} />{[8, 20, 31].map(k => <circle key={k} cx={x} cy={y + k} r="3.500" fill="#D9F1FF" strokeWidth="1.200" />)}</g>)}{range(9, i => <circle key={i} cx={860 + i * 10} cy={476 + Math.sin(i / 8 * Math.PI) * 18} r="4" fill="#D9F1FF" strokeWidth="1.200" />)}
    {/* a leak, and a silver bucket */}
    {[380, 480, 580].map((y, i) => <g key={y} transform={`translate(1206 ${y + 60})`}><path className="rain" style={{ animationDelay: -i * .5 + 's' }} d="M0 0c-1 5 -6 8 -5 13c1 5 8 5 9 0c1 -5 -3 -8 -4 -13Z" fill={C.brook} strokeWidth="1.500" /></g>)}
    {/* platform, rostrum, plinth */}
    <P c={C.wood2} d="M930 870V800H1234V870Z" /><P c={C.wine} d="M922 792H1234V804H922Z" /><P d="M960 804V870M1040 804V870M1120 804V870" strokeWidth="1.500" /><P c="#fff" d="M960 792L964 754H1004L1008 792Z" /><P c={N.trim} d="M954 744H1014V756H954Z" /><Bird x={984} y={744} s={0.92} c="#EDEBDD" />
    <Octavia x={1072} y={794} s={1.060} /><P c={C.wood} d="M1122 794L1130 722H1212L1220 794Z" /><P c={C.wood2} d="M1116 712H1226V724H1116Z" /><P c={C.butter} d="M1171 738L1186 758L1171 778L1156 758Z" /><P c="#fff" d="M1142 710Q1156 700 1168 709Q1180 700 1196 710V716Q1180 708 1168 715Q1156 708 1142 716Z" /><P d="M1148 709h12M1174 708h14" strokeWidth="1.200" /><P c={C.stone} d="M1194 870L1190 836H1228L1224 870Z" />
    {/* the public, sheltering */}
    <Sitter x={596} y={826} i={1} /><Sitter x={644} y={826} i={5} /><Sitter x={692} y={826} i={8} /><Sitter x={738} y={826} i={4} /><Sitter x={590} y={870} i={3} /><Sitter x={640} y={870} i={7} /><Sitter x={690} y={870} i={10} /><Sitter x={736} y={870} i={2} />
    <P d="M762 870V816M762 844H796M796 844V870M762 818Q757 818 759 838" strokeWidth="4" stroke="#8A5A4A" /><P c={C.wine} d="M760 840H798V847H760Z" /><P c="#fff" d="M766 840L768 814L790 811L789 837Z" /><P c={C.butter} d="M772 820l12 -1l-1 9l-11 1Z" strokeWidth="1.500" /><P d="M772 833h11" strokeWidth="1.500" /><Fabian x={888} y={870} s={1.050} /><Owl x={828} y={870} s={0.75} />
  </g>;
}
function Store() {
  return <g>
    <rect x="1252" y="452" width="396" height="188" fill="#CDEBFF" /><P c={C.wood2} d="M1428 520H1640V528H1428Z" /><P d="M1440 528v12l12 -12M1628 528v12l-12 -12" />{[[1450, C.coral, .8], [1484, C.butter, .6], [1560, C.leaf4, .9], [1600, '#FF9FC0', .7]].map(([x, c, s], i) => <Vase key={x} x={x} y={520} s={s} c={c} band={i % 2 ? '' : '#fff'} />)}<P c={C.wine} d="M1508 520q0 -26 14 -26t14 26Z" /><circle cx="1522" cy="488" r="8" fill={C.skin} />
    {/* Lot 140 */}
    <P c={C.wood} d="M1462 640V612H1540V640Z" /><P c={C.wood2} d="M1454 604H1548V613H1454Z" /><g transform="translate(1500 604) rotate(5)"><P c="#8FB4FF" d="M-12 0C-34 -16 -28 -42 -10 -50L-14 -62H10V-50C28 -44 34 -14 12 0Z" /><P d="M-24 -36L-10 -24L-14 -10M-10 -24L6 -32L2 -48M6 -32L24 -20M-6 0L2 -14L-2 -20" stroke="#fff" /><P d="M26 -44q16 2 10 18" strokeWidth="5" /></g><P c={C.butter} d="M1552 640v-16h18v16M1555 624v-6h12v6" /><P c="#fff" d={blob(1560, 640, 14, 4, 7, 3)} strokeWidth="1.500" />
    {/* a walrus, sold */}
    <P c="#A79BC4" d="M1586 640C1578 588 1600 566 1622 566C1646 566 1650 590 1648 640Z" /><Dot x={1610} y={588} /><Dot x={1632} y={588} /><P c="#C9BEE0" d={blob(1621, 602, 17, 10, 8, 3)} /><P c="#fff" d="M1610 610l-2 20l8 -18M1632 610l2 20l-8 -18" /><P d="M1616 596h9" strokeWidth="4" />
    <P c={C.leaf2} d="M1262 640V584H1310V640Z" /><P c={C.leaf} d="M1258 584H1314V572H1258Z" /><P d="M1262 612H1310" /><circle cx="1286" cy="598" r="3" fill={C.butter} /><circle cx="1286" cy="626" r="3" fill={C.butter} /><P c="#fff" d="M1262 470H1308V528H1262Z" /><P c={C.brook} d="M1267 475H1303V523H1267Z" /><P d="M1274 516l18 -30" stroke="#fff" strokeWidth="4" /><P d="M1286 572V552" /><P c={C.coral} d="M1272 552q14 -26 28 0Z" /><Barnaby x={1364} y={640} s={1.060} />
  </g>;
}
function Office() {
  return <g>
    <rect x="1252" y="652" width="396" height="218" fill="#D7F0C2" /><Win x={1530} y={680} w={40} h={52} /><P c={C.wood} d="M1268 664H1400V748H1268Z" />{range(12, i => <P key={i} c={['#fff', C.butter, '#FFC4D6', C.brook][i % 4]} d={`M${1276 + i % 4 * 30} ${672 + Math.floor(i / 4) * 24}h22v16h-22Z`} strokeWidth="1.500" />)}
    <P c={C.wood2} d="M1268 806H1428V870H1268Z" /><P c={C.wood} d="M1260 796H1436V808H1260Z" /><P d="M1308 808V870M1348 808V870M1388 808V870" strokeWidth="1.500" /><P c="#fff" d="M1318 796L1324 780L1356 778L1354 796Z" /><P d="M1328 785h22M1327 790h16" strokeWidth="1.500" /><P c={C.butter} d="M1282 796q0 -12 10 -12t10 12ZM1289 784q3 -5 6 0" />
    {/* the clerk */}
    <P c={C.wine} d="M1370 796C1370 768 1378 760 1392 760S1414 768 1414 796Z" /><P c="#fff" d="M1385 761L1392 772L1399 761Z" /><circle cx="1392" cy="746" r="14" fill={C.skin} /><P c="#3B2B33" d="M1377 748C1374 722 1410 722 1407 748Q1400 736 1390 738Q1380 738 1377 748Z" /><Dot x={1387} y={747} r={1.700} /><Dot x={1398} y={747} r={1.700} /><P d="M1390 754h5" /><P d="M1404 790l14 -24" stroke={C.butter} strokeWidth="4" />
    {/* unloved lots */}
    <P c={C.wood2} d="M1448 836H1526V846H1448Z" /><P d="M1456 846V870M1518 846V870" strokeWidth="4" /><P c={C.leaf4} d="M1454 822q16 -14 38 -4l14 -8v20l-14 -6q-18 10 -38 -2Z" /><Dot x={1464} y={820} r={1.700} /><P d="M1456 825h8M1480 836v-10" />
    <P c="#5E5A72" d="M1538 870L1530 834Q1548 824 1580 838L1588 830L1584 870Z" /><P d="M1534 836Q1552 806 1576 836" strokeWidth="4" /><P c={INK} d={blob(1548, 836, 9, 6, 6, 3) + blob(1564, 838, 8, 6, 6, 5)} /><P d="M1552 854l14 -4" stroke="#8C88A6" strokeWidth="3" /><P c={C.brook} d="M1596 870V842H1640V870Z" /><P d="M1590 842H1646" strokeWidth="6" stroke="#fff" /><P d="M1590 839H1646M1590 846H1646M1600 870v6M1636 870v6" /><P d="M1598 836q0 -14 10 -12" strokeWidth="4" /><P c={C.coral} d="M1604 790h32v34h-32Z" /><P d="M1604 802h32M1612 790v-8h16v8" />
  </g>;
}
function Walls() {
  const l = 'M146 440V877M554 318V877M1246 318V877M1654 440V877M140 646H560M1240 646H1660M140 877H1660M554 324H1246M146 446H554M1246 446H1654';
  return <g><path d={l} stroke={INK} strokeWidth="14" strokeLinecap="butt" /><path d={l} stroke={N.trim} strokeWidth="10" strokeLinecap="butt" /></g>;
}
const Plane = ({ x, y, s = 1, k }) => <g><P c={C.bark} d={`M${x - 10 * s} ${y}Q${x - 4 * s} ${y - 80 * s} ${x - 9 * s} ${y - 130 * s}H${x + 9 * s}Q${x + 5 * s} ${y - 80 * s} ${x + 11 * s} ${y}Z`} /><P c={FALL[(k + 1) % 4]} d={blob(x + 30 * s, y - 150 * s, 40 * s, 36 * s, 11, k + 5)} /><P c={FALL[k % 4]} d={blob(x - 14 * s, y - 170 * s, 54 * s, 48 * s, 13, k)} /><P d={range(8, i => `M${x - 46 * s + i * 11 * s} ${y - (150 + i % 3 * 18) * s}q3.500 4.500 7 0`).join('')} /></g>;
const Walker = ({ x, y, s = 1, c, hat, flip, brolly, dog }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeWidth={2 / s}><Limb d="M-3 -30L-10 -4M4 -30L13 -5" w={9} c="#4A4E6B" /><P d="M-17 0H-6M9 -1H21" strokeWidth="5" /><P c={c} d="M-14 -24C-14 -52 -8 -62 0 -62S14 -52 15 -24Z" /><circle cx="1" cy="-74" r="13" fill={C.skin} /><P c={hat} d="M-14 -78H17M-11 -78C-11 -96 13 -96 13 -78Z" /><Dot x={6} y={-73} r={1.700} /><P d="M7 -67q3 1 5 -1" />{brolly && <><P d="M12 -46V-112" strokeWidth="3" /><P c={brolly} d="M-26 -102C-20 -136 44 -136 50 -102q-9 -8 -19 0q-9 -8 -19 0q-9 -8 -19 0q-9 -8 -19 0Z" /></>}<Limb d="M0 -54Q10 -44 13 -42" w={8} c={c} />{dog && <><P d="M14 -42Q34 -30 50 -28" /><g transform="translate(64 0)"><P c="#fff" d="M-18 -20q-8 -4 -6 -12M-16 0V-20H8V0H2V-9H-10V0Z" /><P c="#fff" d="M4 -16V-36H18Q28 -34 28 -27H18V-14Z" /><P c={C.wood2} d="M5 -36Q-3 -32 0 -20Q8 -22 10 -34Z" /><Dot x={17} y={-30} r={1.500} /><Dot x={27} y={-29} r={2} /></g></>}</g>;
function Street() {
  const r = rng(12);
  return <g>
    <P c={N.pave} d="M-20 884H1820V1000H-20Z" /><P d={'M-20 940H1820' + range(28, i => `M${i * 70 - 20} 884v56M${i * 70 + 14} 940v60`).join('')} strokeWidth="1.300" /><P c={N.road} d="M-20 1000H1820V1220H-20Z" /><P c="#C6C4D4" d="M-20 1000H1820V1012H-20Z" /><P d="M-20 1106H1820" stroke="#fff" strokeWidth="5" strokeDasharray="44 34" />
    {range(5, i => <P key={i} c="#B7B3CE" d={blob([240, 700, 1080, 1480, 1700][i], [1160, 1050, 1176, 1060, 1168][i], 70, 13, 11, i + 2)} strokeWidth="1.500" />)}
    {/* front steps and the red carpet */}
    <P c={N.trim} d="M820 884H980V898H820ZM806 898H994V912H806Z" /><P c={C.wine} d="M850 884H950L968 996H832Z" /><P d="M842 884H842M858 884L842 996M942 884L958 996" stroke={C.butter} strokeWidth="3" />{[800, 1000].map(x => <g key={x}><Pot x={x} y={926} s={1.200} /><P c={C.leaf2} d={blob(x, 878, 22, 24, 10, x)} /></g>)}
    <Plane x={52} y={960} s={1.350} k={2} /><Plane x={1748} y={960} s={1.350} k={5} />
    {/* pillar box, lamp posts */}
    <P c={C.coral} d="M246 960V894Q246 880 266 880T286 894V960Z" /><P c={C.coral} d="M240 890Q242 872 266 872T292 890Z" /><P d="M254 904H278" strokeWidth="5" /><P d="M242 960H290" strokeWidth="5" />
    {[560, 1240].map(x => <g key={x}><P d={`M${x} 986V850`} strokeWidth="7" /><P c="#5E5A72" d={`M${x - 9} 986l3 -18h12l3 18Z`} /><P c={C.butter} d={`M${x - 12} 846l3 -28h18l3 28Z`} /><P c="#5E5A72" d={`M${x - 13} 818L${x} 804L${x + 13} 818Z`} /></g>)}
    {/* hot chestnuts */}
    <g transform="translate(410 972)"><P c="#5E5A72" d="M-30 0V-40H30V0Z" /><P c={C.amber} d="M-18 -8V-28H18V-8Z" /><P c={C.wood2} d="M-36 -40H36V-48H-36Z" />{range(5, i => <circle key={i} cx={-24 + i * 12} cy="-53" r="6" fill="#8A4A32" />)}<P d="M-12 -66q-5 -6 0 -12M8 -66q-5 -6 0 -12" /><circle cx="-22" cy="0" r="9" fill={C.wood} /><circle cx="22" cy="0" r="9" fill={C.wood} /></g><Walker x={350} y={974} s={0.95} c={C.leaf2} hat="#8A5A4A" />
    <Walker x={180} y={984} c={C.lilac} hat={C.wine} brolly={C.butter} flip /><Walker x={660} y={974} s={0.95} c={C.coral} hat="#4A4E6B" brolly="#8FB4FF" /><Walker x={1100} y={980} c={C.butter} hat={C.leaf2} dog /><Walker x={1400} y={978} s={0.95} c="#FF9FC0" hat={C.lilac} brolly={C.leaf4} flip /><Walker x={1580} y={986} c="#8FB4FF" hat="#4A4E6B" />
    {/* the firm's own van */}
    <g transform="translate(1360 1118)"><P c={N.green} d="M-130 0V-104H50V0Z" /><P c={C.leaf} d="M50 0V-74H92Q104 -72 108 -46L134 -40V0Z" /><P c="#D9F1FF" d="M60 -42V-64H86Q94 -62 97 -42Z" /><P c={C.butter} d="M-116 -90H36V-14H-116Z" /><P c={C.wood2} d="M-74 -62L-26 -74L-20 -54L-68 -42Z" /><P d="M-42 -52L-24 -22" stroke={INK} strokeWidth="8" /><P d="M-42 -52L-24 -22" stroke={C.wood} strokeWidth="4" /><P c={C.butter} d="M126 -34h12v12h-12Z" />{[-84, 90].map(x => <g key={x}><circle cx={x} cy="0" r="21" fill="#5E5A72" /><circle cx={x} cy="0" r="10" fill="#fff" /></g>)}</g>
    {/* the rag-and-bone cart */}
    <g transform="translate(560 1170)"><P c="#C98F74" d="M-150 0V-40H-138V0ZM-96 0V-40H-84V0ZM-134 0V-36H-124V0ZM-110 0V-36H-100V0Z" /><P c="#C98F74" d="M-156 -36Q-160 -72 -130 -72H-96Q-76 -72 -78 -36Q-116 -26 -156 -36Z" /><P c="#C98F74" d="M-150 -62L-176 -104L-200 -96Q-210 -108 -196 -114L-172 -128Q-156 -128 -130 -72Z" /><P c="#5A4036" d="M-172 -128Q-146 -126 -128 -76Q-146 -84 -156 -106ZM-78 -66q16 6 12 38q-12 -8 -14 -30Z" /><Dot x={-182} y={-112} r={2.500} /><P d="M-178 -96Q-60 -90 6 -66M-120 -44H20" strokeWidth="3" /><P c={C.leaf4} d="M0 -14L-8 -48H150L142 -14Z" /><P c={C.wood2} d="M24 -48V-84H60V-48ZM70 -48l6 -40h30l6 40Z" /><P c={C.lilac} d={blob(128, -56, 20, 14, 8, 3)} /><Dial x={42} y={-66} r={12} a={1} /><circle cx="70" cy="-14" r="26" fill={C.wood} /><P d="M70 -40V12M44 -14H96M52 -32L88 4M88 -32L52 4" /><circle cx="70" cy="-14" r="6" fill={C.butter} /><P c={C.wine} d="M-4 -48V-84Q8 -92 20 -84V-48Z" /><circle cx="8" cy="-98" r="12" fill={C.skin} /><P c="#5E5A72" d="M-8 -102Q8 -120 22 -102Z" /><Dot x={2} y={-97} r={1.600} /></g>
    {range(46, i => { const x = r() * 1800, y = 892 + r() * 300; return x > 800 && x < 1000 && y < 1000 ? null : <P key={i} c={FALL[i % 4]} d={`M${x} ${y}q6 -9 12 0q-6 9 -12 0Z`} transform={`rotate(${r() * 180} ${x} ${y})`} strokeWidth="1.500" />; })}
  </g>;
}
export const Estate = memo(function Estate() {
  return <svg className="estate" viewBox="0 0 1800 1200" width="1800" height="1200" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><Sky /><Shell /><ClockRoom /><Packing /><Saleroom /><Store /><Office /><Walls /><Street /></g></svg>;
});

/* The street, for the study and verdict screens. */
export const Vista = memo(function Vista() {
  const B = [[-10, 96, 110, '#D7F0C2'], [100, 110, 90, '#FFDCE6'], [224, 100, 120, '#FFF0AE'], [338, 116, 96, C.peri], [900, 110, 98, C.peri], [1024, 100, 122, '#FFDCE6'], [1138, 116, 92, '#D7F0C2'], [1268, 140, 116, '#FFF0AE']];
  return <svg viewBox="0 0 1400 260" className="vista" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {B.map(([x, w, h, c], i) => <g key={x}><P c={c} d={`M${x} 222V${222 - h}H${x + w}V222Z`} /><P c={i % 2 ? '#8FB4FF' : C.coral} d={`M${x - 5} ${222 - h}L${x + 10} ${202 - h}H${x + w - 10}L${x + w + 5} ${222 - h}Z`} />{range(3, j => range(2, k => <P key={j + '' + k} c={(i + j + k) % 3 ? C.butter : '#fff'} d={`M${x + 12 + j * (w - 40) / 2} ${236 - h + k * 36}h16v22h-16Z`} />))}</g>)}
    <g transform="translate(676 222)"><P c={N.brick} d="M-200 0V-86H200V0Z" /><P c="#8FB4FF" d="M-210 -86L-192 -110H-100V-86ZM210 -86L192 -110H100V-86Z" /><P c={N.brick} d="M-104 0V-116H104V0Z" /><P c={N.trim} d="M-118 -114L0 -160L118 -114Z" /><P c={N.sky} d="M-70 -120L0 -148L70 -120Z" /><P d="M0 -148V-120" />{[-180, -140, 124, 164].map(x => <P key={x} c={C.butter} d={`M${x} -68h20v30h-20Z`} />)}{[-80, -44, 24, 60].map(x => <P key={x} c="#fff" d={`M${x} -96h20v32h-20Z`} />)}<P c={N.trim} d="M-34 0V-56Q0 -76 34 -56V0Z" /><P c={C.wine} d="M-24 0V-50Q0 -64 24 -50V0ZM0 -57V0" /></g>
    <P c={N.pave} d="M-10 222H1410V270H-10Z" /><P d={range(24, i => `M${i * 62} 222l-9 40`).join('')} strokeWidth="1.500" /><Plane x={440} y={236} s={0.62} k={2} /><Plane x={912} y={236} s={0.62} k={5} /><Plane x={210} y={236} s={0.56} k={3} /><Plane x={1130} y={236} s={0.56} k={4} />
    <Walker x={330} y={248} s={0.6} c={C.lilac} hat={C.wine} brolly={C.butter} /><Walker x={560} y={250} s={0.6} c={C.leaf4} hat="#4A4E6B" /><Walker x={800} y={250} s={0.6} c={C.butter} hat={C.leaf2} dog /><Walker x={1040} y={248} s={0.6} c={C.coral} hat="#4A4E6B" brolly="#8FB4FF" flip /><Cat x={720} y={252} s={0.7} />{range(16, i => <P key={i} c={FALL[i % 4]} d={`M${60 + i * 84} ${236 + i % 3 * 8}q5 -7 10 0q-5 7 -10 0Z`} strokeWidth="1.500" />)}
  </g></svg>;
});
/* The bird itself, for the opening screen. */
export const StormPiece = memo(function StormPiece({ className }) {
  return <svg viewBox="1110 10 620 350" className={className} style={{ overflow: 'visible' }} aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">
    <P d="M1420 330V262" strokeWidth="9" /><P c={C.butter} d="M1340 344Q1340 312 1420 312T1500 344Z" /><P c={C.leaf2} d="M1420 276q34 -26 52 -4q-20 24 -52 4ZM1420 290q-34 -22 -52 0q22 20 52 0Z" />
    <P c="#E4E6F2" d="M1262 196L1350 176C1362 104 1430 78 1474 92C1534 90 1558 146 1536 186C1514 252 1430 272 1374 244C1346 230 1318 214 1262 196ZM1262 196L1246 172L1346 178" /><P c="#C3C8E4" d="M1350 178Q1424 142 1466 184Q1436 244 1368 226Z" /><P d="M1384 188q14 10 26 0M1410 194q14 10 26 0M1392 208q14 10 26 0" /><P c="#F4F5FB" d="M1500 206Q1530 200 1536 184Q1520 240 1470 252Q1496 230 1500 206Z" />
    <P c={C.amber} d="M1541 126L1586 116L1546 142ZM1546 144L1580 158L1538 156Z" /><Dot x={1506} y={130} r={7} /><Dot x={1509} y={127} r={2} c="#fff" /><ellipse cx="1490" cy="156" rx="12" ry="8" fill="#FFC4D6" stroke="none" />
    <P d="M1372 152L1354 122" strokeWidth="8" /><P c={C.butter} d="M1352 124Q1312 116 1322 92Q1342 78 1356 106Q1354 74 1380 76Q1396 96 1352 124Z" />
    {[[1620, 96, C.coral], [1660, 158, C.lilac], [1700, 84, C.butter]].map(([x, y, c], i) => <g key={x} className="bob" style={{ animationDelay: -i * .4 + 's' }}><P d={`M${x + 11} ${y}V${y - 44}q16 4 16 20`} strokeWidth="4" /><ellipse cx={x} cy={y} rx="13" ry="10" fill={c} transform={`rotate(-16 ${x} ${y})`} /></g>)}
    {[[1200, 90], [1240, 260], [1600, 250], [1290, 60]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><g className="twinkle" style={{ animationDelay: -i * .5 + 's' }}><Star r={i % 2 ? 14 : 20} c="#fff" /></g></g>)}
  </g></svg>;
});
