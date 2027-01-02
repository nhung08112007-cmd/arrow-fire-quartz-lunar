/* The green at Little Wickering on the day of the show: the 1800 × 1200 map. No lettering anywhere in this file, by design.
   Great tent on the left, village hall behind, tea tent in the middle, baby tent on the right, pond and crowd in front.
   The marrow is on the map: fourth pram from the left, in a bonnet. */
import React, { memo } from 'react';
import { INK, C, P, Limb, Dot, Pot, Cloud, Star, Broad, Bush, Tuft, Daisy, Stone, blob, rng, range } from '../../art/kit.jsx';
import { Critter, Cat, Duck, Bunny, Hedgehog, Moth } from '../../art/critters.jsx';
import { Hyacinth, Mortimer, Leela, Hackett } from './people.jsx';

const G = { sky: '#FFE9B8', far: '#CDE8A8', mid: '#B2DD84', near: '#9AD06A', front: '#8AC65C', path: '#F6E3B4', roof: '#F0A35E' };
const COL = [C.coral, C.brook, C.butter, C.lilac, C.leaf4, C.wine, '#FF9FC0', '#fff'];
export const Marrow = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeWidth={2 / s}><P c={C.leaf2} d="M-60 0C-64 -30 -30 -36 0 -35S62 -32 62 -4C62 20 32 26 0 26S-58 22 -60 0Z" /><P c={C.leaf3} d="M-58 -6Q0 -22 61 -8Q62 -2 60 4Q0 -10 -59 4ZM-52 16Q0 4 54 15Q44 23 26 25Q0 18 -28 25Q-44 23 -52 16Z" strokeWidth={1.300 / s} /><P c={C.leaf} d="M58 -12L76 -20L80 -8L62 2Z" /></g>;
function Bunting({ x1, x2, y, sag = 26, n = 9, k = 0 }) { const at = t => [x1 + (x2 - x1) * t, y + 4 * sag * t * (1 - t)]; return <g><P d={`M${x1} ${y}Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} />{range(n, i => { const [a, b] = at((i + .2) / n), [c, d] = at((i + .8) / n); return <P key={i} c={COL[(i + k) % 8]} d={`M${a} ${b}L${c} ${d}L${(a + c) / 2} ${(b + d) / 2 + 24}Z`} strokeWidth="1.500" />; })}</g>; }
const Person = ({ x, y, s = 1, c, hat, flip, skirt, hold, hair = '#8A5A4A' }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeWidth={2 / s}>{skirt ? <><P d="M-6 -2h-8M7 -2h9" strokeWidth="5" /><P c={skirt} d="M-10 -38L-17 -5H18L12 -38Z" /></> : <><Limb d="M-4 -32L-8 -4M4 -32L10 -4" w={9} c="#5E5A72" /><P d="M-16 0H-6M7 0H18" strokeWidth="5" /></>}<P c={c} d="M-14 -28C-14 -54 -8 -62 0 -62S14 -54 14 -28Z" /><circle cx="1" cy="-75" r="13" fill={C.skin} /><P c={hair} d="M-13 -68C-16 -92 16 -94 14 -79Q4 -82 -4 -76Q-4 -68 -13 -68Z" />{hat && <><P c={hat} d="M-20 -82Q0 -90 22 -82Q20 -76 0 -80Q-18 -76 -20 -82Z" /><P c={hat} d="M-11 -84C-11 -98 13 -98 13 -84Q0 -88 -11 -84Z" /></>}<Dot x={6} y={-74} r={1.700} /><P d="M7 -67q3 1 5 -1" /><Limb d={hold === 'up' ? 'M6 -54Q20 -56 22 -78' : 'M2 -54Q12 -44 18 -44'} w={7} c={c} />{hold === 'cup' && <P c="#fff" d="M17 -54h12v10h-12ZM29 -52q6 2 0 6" />}{hold === 'ice' && <><P c={C.wood} d="M18 -46l4 14l5 -14Z" /><circle cx="22" cy="-50" r="6" fill="#FFC4D6" /></>}{hold === 'balloon' && <><P d="M20 -46V-120" /><ellipse cx="20" cy="-138" rx="14" ry="18" fill={C.coral} /></>}</g>;
const Pram = ({ x, y, s = 1, c, flip, baby, big }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeWidth={2 / s}>{big ? <><Marrow x={2} y={-45} s={.62} r={-8} /><P c="#fff" d={blob(-25, -48, 21, 21, 10, 3)} /><P c={C.leaf2} d="M-33 -50Q-22 -62 -10 -50Q-14 -34 -24 -34T-33 -50Z" /><P c="#FF9FC0" d="M-26 -28l-10 -6v12ZM-26 -28l10 -6v12Z" strokeWidth="1.500" /></> : baby && <><circle cx="10" cy="-46" r="11" fill={C.skin} /><P c="#fff" d="M-2 -44C-4 -62 24 -64 22 -46Q14 -56 6 -52Q2 -50 -2 -44Z" /><Dot x={9} y={-45} r={1.500} /><Dot x={16} y={-45} r={1.500} /><P d="M10 -40q3 2 5 0" /></>}<P c={c} d="M-36 -40H36C36 -18 22 -12 0 -12S-36 -18 -36 -40Z" />{!big && <P c={c} d="M-36 -40C-38 -66 -18 -76 0 -74L-4 -40Z" />}<P d="M36 -40Q48 -44 50 -56M-20 -14L-22 -4M20 -14L22 -4" strokeWidth="3" /><circle cx="-22" cy="-4" r="10" fill="#fff" /><circle cx="22" cy="-4" r="10" fill="#fff" /><Dot x={-22} y={-4} r={2.500} /><Dot x={22} y={-4} r={2.500} />{!big && <P d="M-36 -40L-6 -56M-26 -62L-5 -48" strokeWidth="1.400" />}</g>;
const Rose = ({ x, y, c, r = 9 }) => <><circle cx={x} cy={y} r={r} fill={c} /><P d={`M${x - r * .5} ${y}q${r * .5} ${-r * .8} ${r} 0q${-r * .5} ${r * .7} ${-r * .7} ${r * .1}`} strokeWidth="1.400" /></>;
const Vase = ({ x, y, c, f, k = 1 }) => <><P c={C.leaf2} d={blob(x, y - 42, 21, 15, 9, k)} />{[[-14, -46], [2, -56], [14, -44], [-1, -42]].map(([a, b], i) => <Rose key={i} x={x + a} y={y + b} c={i % 2 ? '#fff' : f} r={8} />)}<P c={c} d={`M${x - 10} ${y - 30}H${x + 10}L${x + 7} ${y}H${x - 7}Z`} /></>;

function Far() {
  const r = rng(7), house = (x, y, w, h, c, k) => <g key={x}><P c={c} d={`M${x} ${y}V${y - h}H${x + w}V${y}Z`} /><P c={k % 2 ? G.roof : '#E8C274'} d={`M${x - 10} ${y - h + 4}L${x + 12} ${y - h - 40}H${x + w - 12}L${x + w + 10} ${y - h + 4}Z`} /><P c={C.coral} d={`M${x + w - 34} ${y - h - 36}v-26h16v28`} /><P c="#BFE6F5" d={`M${x + 12} ${y - h + 14}h18v20h-18ZM${x + w - 30} ${y - h + 14}h18v20h-18Z`} /><P c={C.wood2} d={`M${x + w / 2 - 9} ${y}v-32h18v32Z`} /><P c="#FF9FC0" d={blob(x + w / 2 + 18, y - 24, 9, 16, 7, k)} /></g>;
  return <g>
    <rect x="-20" y="-20" width="1840" height="600" fill={G.sky} stroke="none" /><circle cx="1560" cy="130" r="52" fill={C.butter} /><P d={range(12, i => { const a = i * Math.PI / 6; return `M${1560 + Math.cos(a) * 66} ${130 + Math.sin(a) * 66}L${1560 + Math.cos(a) * 84} ${130 + Math.sin(a) * 84}`; }).join('')} strokeWidth="4" stroke={C.amber} />
    <g className="drift slow"><Cloud x={220} y={110} s={1.200} /><Cloud x={800} y={80} s={1} seed={5} /><Cloud x={1250} y={120} s={1.200} seed={8} /></g>
    <P c={G.far} d="M-20 480V330Q160 230 380 300T820 290T1240 280T1560 300T1820 260V600H-20Z" /><P d="M60 330Q160 300 240 360M300 290Q280 340 340 380M1420 300Q1480 330 1460 380M1620 290Q1680 330 1760 320" stroke="#A8CF7E" strokeWidth="6" />
    {range(13, i => <P key={i} c={i % 2 ? C.leaf3 : C.leaf} d={blob([90, 128, 380, 800, 840, 980, 1020, 1400, 1440, 1480, 1660, 1700, 1760][i], [318, 312, 306, 300, 304, 290, 292, 300, 296, 302, 296, 288, 290][i], 24, 20, 8, i + 2)} />)}
    {/* church */}
    <P c="#E9E4F0" d="M560 430V300H720V430Z" /><P c="#B9AFD0" d="M550 304L574 258H706L730 304Z" /><P c="#E9E4F0" d="M500 430V200H572V430Z" /><P c="#B9AFD0" d="M494 204L536 96L578 204Z" /><circle cx="536" cy="240" r="16" fill="#fff" /><P d="M536 240L526.500 234.500M536 240L542.500 239.500M536 96V78M529 85H543" strokeWidth="2.500" /><P c="#BFE6F5" d="M526 300V280Q536 266 546 280V300ZM592 370V340Q604 324 616 340V370ZM640 370V340Q652 324 664 340V370ZM684 370V340Q696 324 708 340V370Z" />
    <P c={G.mid} d="M-20 620V400Q300 370 700 400T1400 390T1820 380V700H-20Z" />
    {house(30, 426, 92, 48, '#FFF8E8', 1)}{house(150, 430, 86, 46, '#FFDCE6', 2)}{house(268, 428, 96, 50, '#FFF8E8', 3)}{house(390, 430, 80, 44, '#CDEBFF', 4)}{house(830, 424, 90, 48, '#FFDCE6', 5)}{house(950, 424, 84, 46, '#FFF8E8', 6)}{house(1560, 420, 96, 50, '#FFF8E8', 7)}{house(1690, 418, 92, 48, '#FFDCE6', 8)}
    {range(18, i => <Bush key={i} x={20 + i * 104} y={446} w={86 + r() * 26} h={20} c={i % 2 ? C.leaf2 : C.leaf} seed={i + 2} />)}
  </g>;
}
function Hall() {
  return <g>
    <P c={G.near} d="M-20 1220V470Q500 440 900 462T1820 440V1220Z" />
    <P c={G.path} d="M1196 566C1120 580 1040 600 1020 640C990 700 900 700 880 760H940C960 740 1060 720 1084 660C1096 620 1180 606 1270 566Z" />
    <P c="#F3A58E" d="M1110 566V380H1470V566Z" /><P c="#8FB4FF" d="M1088 386L1140 292H1440L1492 386Z" /><P c="#fff" d="M1268 292V262H1312V292ZM1260 264L1290 236L1320 264Z" /><circle cx="1290" cy="276" r="7" fill={C.butter} /><P d="M1290 236V214" /><P c={C.coral} d="M1290 214h26l-8 8l8 8h-26Z" />
    <P c="#FFF0AE" d="M1180 556V408H1400V556Z" /><P c="#BFE6F5" d="M1128 424H1160V480H1128ZM1420 424H1452V480H1420Z" /><P d="M1144 424V480M1128 452H1160M1436 424V480M1420 452H1452" /><P c={C.wine} d="M1180 408H1400V422Q1386 434 1372 422Q1358 434 1344 422Q1330 434 1316 422Q1302 434 1290 422Q1276 434 1262 422Q1248 434 1234 422Q1220 434 1206 422Q1192 434 1180 422Z" />
    {[[1220, C.leaf4, '#C9C6DA'], [1354, C.lilac, '#8A5A4A']].map(([x, c, h]) => <g key={x}><P c={c} d={`M${x - 15} 530C${x - 15} 498 ${x - 8} 492 ${x} 492S${x + 15} 498 ${x + 15} 530Z`} /><circle cx={x} cy="480" r="12" fill={C.skin} /><P c={h} d={`M${x - 13} 482C${x - 14} 460 ${x + 14} 460 ${x + 13} 482Q${x} 468 ${x - 13} 482Z`} /><Dot x={x - 4} y={481} r={1.500} /><Dot x={x + 4} y={481} r={1.500} /></g>)}
    <P c={C.leaf2} d="M1196 524H1384V556H1196Z" /><P c={C.wood} d="M1190 516H1390V526H1190Z" /><P c="#fff" d="M1262 512Q1276 500 1289 508Q1302 500 1318 512V518Q1302 508 1289 515Q1276 508 1262 518Z" /><P d="M1268 509h12M1297 508h12" strokeWidth="1.300" /><P c={C.butter} d="M1334 516v-12h12v12M1236 516q0 -10 8 -10t8 10" />
    <P c="#fff" d="M1168 556H1412V568H1168Z" /><Pot x={1150} y={570} /><Bush x={1150} y={550} w={40} h={24} seed={3} /><Pot x={1432} y={570} /><Bush x={1432} y={550} w={40} h={24} seed={5} />
    {/* the note, where it fell */}
    <P c="#fff" d="M1128 582L1164 574L1170 598L1134 606Z" /><P d="M1136 588l22 -5M1138 596l16 -4" strokeWidth="1.400" />
  </g>;
}
const Stripes = ({ x1, x2, y1, a, b, y2, n, c, d }) => <>{range(n, i => { const t = i / n, u = (i + 1) / n; return <P key={i} c={i % 2 ? c : d} d={`M${a + (b - a) * t} ${y1}L${a + (b - a) * u} ${y1}L${x1 + (x2 - x1) * u} ${y2}L${x1 + (x2 - x1) * t} ${y2}Z`} strokeWidth="1.500" />; })}</>;
const Hem = ({ x1, x2, y, n, c, d, h = 20 }) => <>{range(n, i => { const w = (x2 - x1) / n, x = x1 + i * w; return <P key={i} c={i % 2 ? c : d} d={`M${x} ${y}H${x + w}V${y + h * .5}Q${x + w / 2} ${y + h * 1.400} ${x} ${y + h * .5}Z`} />; })}</>;
function GreatTent() {
  return <g>
    <P c="#FFF3D2" d="M96 786V548H796V786Z" /><P c="#E9DDB0" d="M96 548H796V566H96Z" stroke="none" /><P c={G.mid} d="M96 752H796V796H96Z" stroke="none" />
    <P d="M260 548V752M632 548V752" stroke="#E9DDB0" strokeWidth="6" />
    <Stripes x1={66} x2={826} a={250} b={640} y1={462} y2={548} n={14} c="#fff" d={C.leaf4} /><P d="M250 462H640" strokeWidth="3" />{[250, 445, 640].map((x, i) => <g key={x}><P d={`M${x} 462V414`} strokeWidth="4" /><P c={[C.butter, C.coral, C.butter][i]} d={`M${x} 414H${x + 36}L${x + 26} 424L${x + 36} 434H${x}Z`} /></g>)}<Hem x1={66} x2={826} y={548} n={20} c="#fff" d={C.leaf4} />
    {/* the long table */}
    <P c="#fff" d="M344 764V676H636V764Z" /><P c="#fff" d={'M334 668H646V684' + range(12, i => `Q${633 - i * 26} 698 ${620 - i * 26} 684`).join('') + 'Z'} /><P d="M400 700V762M460 700V762M520 700V762M580 700V762" stroke="#D9D9E3" />
    <P c={C.wine} d="M418 668C410 652 424 646 438 652Q470 668 502 652C516 646 530 652 522 668Z" /><circle cx="417" cy="656" r="4" fill={C.butter} /><circle cx="523" cy="656" r="4" fill={C.butter} /><P c={C.wood} d="M520 676L552 768H564L534 676Z" /><P d="M566 780Q640 790 820 782M574 790Q650 800 830 792" stroke="#6FA84A" strokeWidth="3" />
    <P c={C.coral} d="M352 668l7 -22h6l7 22ZM374 668l7 -22h6l7 22Z" /><P c={C.leaf} d="M358 648q-6 -14 4 -16q10 4 4 16ZM380 648q-6 -14 4 -16q10 4 4 16Z" />{[[552, 660], [570, 660], [561, 646]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="9" fill="#F2D2A0" /><P d={`M${x} ${y - 9}v-7M${x - 4} ${y - 5}q-3 5 0 10`} strokeWidth="1.300" /></g>)}<P c={C.leaf} d={blob(610, 654, 19, 14, 9, 4)} /><P d="M598 656q12 -14 24 0M610 644v20" strokeWidth="1.400" />
    {/* the tape, under the cloth */}
    <P d="M592 758Q612 738 626 754T654 760" strokeWidth="8" /><P d="M592 758Q612 738 626 754T654 760" stroke={C.butter} strokeWidth="5" /><circle cx="588" cy="756" r="11" fill={C.wood2} /><circle cx="588" cy="756" r="4" fill={C.butter} />
    {/* the Colonel's entry, with a doily */}
    <P c={C.wood} d="M716 764L722 692H788L792 764Z" /><P c="#fff" d={blob(756, 692, 42, 8, 15, 3)} /><Marrow x={752} y={676} s={.56} />
    {/* flowers, pots, stout */}
    <P c={C.wood2} d="M106 694H244V704H106ZM114 704V764H124V704ZM226 704V764H236V704Z" /><Vase x={130} y={694} c={C.brook} f={C.coral} k={2} /><Vase x={176} y={694} c={C.butter} f={C.lilac} k={4} /><Vase x={220} y={694} c={C.coral} f="#FF9FC0" k={6} />
    {[164, 178, 192].map(x => <P key={x} c="#8A5A32" d={`M${x - 6} 776V750Q${x - 6} 744 ${x - 2.500} 742V732H${x + 2.500}V742Q${x + 6} 744 ${x + 6} 750V776Z`} />)}<P c="#FFF0AE" d="M159 754h10v10h-10ZM187 754h10v10h-10Z" strokeWidth="1.400" /><Pot x={142} y={784} s={1.200} /><Pot x={216} y={784} s={1.200} /><P c={C.leaf} d={blob(142, 750, 16, 11, 8, 3)} /><P c={C.leaf2} d={blob(216, 748, 16, 13, 8, 6)} /><Rose x={212} y={746} c={C.butter} r={7} />
    <Hyacinth x={290} y={752} s={1.080} /><Mortimer x={682} y={752} s={1.080} />
    <P c="#fff" d="M84 556Q78 660 62 792H104Q112 680 106 560ZM786 560Q780 680 788 792H830Q814 660 808 556Z" /><P c={C.leaf4} d="M70 690Q90 682 109 692V706Q90 696 68 706ZM783 692Q802 682 822 690L824 706Q804 696 783 706Z" /><P d="M66 552L10 800M826 552L862 740" /><P d="M4 800h12M856 742h12" strokeWidth="5" />
    <Critter x={470} y={630}><P c="#fff" d="M0 0q-8 -12 -12 -4q0 6 12 4q8 -12 12 -4q0 6 -12 4" /><P c={C.butter} d="M-8 2q8 -6 16 0q-8 8 -16 0Z" /><P d="M-2 -1v6M3 -1v6" /></Critter>
  </g>;
}
function TeaTent() {
  return <g>
    <P c="#FFF8E8" d="M884 916V720H1180V916Z" /><P c={G.mid} d="M884 890H1180V926H884Z" stroke="none" /><Stripes x1={862} x2={1202} a={1000} b={1064} y1={622} y2={720} n={10} c={C.butter} d={C.coral} /><P d="M1032 622V594" strokeWidth="4" /><P c={C.brook} d="M1032 594h30l-9 9l9 9h-30Z" /><P d="M1000 622H1064" strokeWidth="4" /><Hem x1={862} x2={1202} y={720} n={11} c={C.butter} d={C.coral} h={18} />
    <P c={C.brook} d="M1030 900V838H1170V900Z" /><P c="#fff" d={'M1020 830H1180V842' + range(8, i => `Q${1170 - i * 20} 854 ${1160 - i * 20} 842`).join('') + 'Z'} />
    <P c="#8FB4FF" d="M1122 830C1108 826 1108 800 1124 796H1146C1162 800 1162 826 1148 830ZM1160 806q14 -2 16 -12M1110 804q-12 2 -8 16q4 6 10 4" /><P c="#8FB4FF" d="M1124 796q11 -12 22 0Z" /><circle cx="1135" cy="786" r="3.500" fill={C.butter} /><ellipse cx="1092" cy="828" rx="19" ry="5" fill="#fff" /><P c={C.leaf3} d="M1096 832L1116 826L1118 834L1100 838Z" /><P c="#fff" d="M1081 824L1078 808H1104L1101 824ZM1104 811q8 1 4 8h-5" /><P c={C.wood} d="M1036 830q0 -14 15 -14t15 14Z" /><Dot x={1046} y={822} r={1.500} /><Dot x={1056} y={822} r={1.500} /><P d="M1146 782q-5 -6 0 -12M1158 782q-5 -6 0 -12" />
    <P c="#fff" d="M1040 742H1160V750H1040Z" />{[1054, 1078, 1102, 1126].map((x, i) => <P key={x} c={COL[i]} d={`M${x} 764v-12h16v12q-8 6 -16 0Z`} />)}
    <Hackett x={962} y={900} s={1.080} /><P c="#fff" d="M878 728Q874 820 862 924H898Q904 830 900 730ZM1164 730Q1162 830 1168 924H1204Q1192 820 1186 728Z" /><P c={C.coral} d="M867 826Q884 820 901 828V842Q884 834 866 842ZM1164 828Q1182 820 1198 826L1200 842Q1182 834 1164 842Z" />
  </g>;
}
function BabyTent() {
  return <g>
    <P c="#FFEDF3" d="M1280 918V700H1760V918Z" /><P c={G.mid} d="M1280 890H1760V928H1280Z" stroke="none" /><Stripes x1={1252} x2={1788} a={1430} b={1610} y1={604} y2={700} n={14} c="#fff" d="#FFB3CB" /><P d="M1430 604H1610" strokeWidth="3" /><P d="M1520 604V572" strokeWidth="4" /><P c={C.butter} d="M1520 572h34l-10 9l10 9h-34Z" /><Hem x1={1252} x2={1788} y={700} n={16} c="#fff" d="#FFB3CB" h={18} />
    <P d="M1400 720V752M1620 720V748M1690 720V752" strokeWidth="1.500" />{[[1400, C.butter], [1620, C.brook], [1690, C.leaf3]].map(([x, c]) => <g key={x} transform={`translate(${x} 764)`}><Star r={15} c={c} /></g>)}
    <P d="M1292 704V922" strokeWidth="11" /><P d="M1292 704V922" stroke={C.wood} strokeWidth="7" /><P c="#FF7FAB" d={blob(1293, 826, 10, 8, 7, 3)} />
    <P c={C.lilac} d="M1452 898V842H1534V898Z" /><P c="#fff" d={'M1444 836H1542V846' + range(5, i => `Q${1532 - i * 19.600} 858 ${1522 - i * 19.600} 846`).join('') + 'Z'} /><P c="#fff" d="M1474 832L1486 800L1518 808L1508 834Z" /><P d="M1490 808l20 5M1487 815l18 5M1484 822l12 3" strokeWidth="1.400" /><P c={C.butter} d="M1524 836v-16h10v16M1520 820h18" /><P c={C.coral} d="M1454 836v-14h14v14Z" />
    <Leela x={1560} y={900} s={1.080} />
    <Pram x={1340} y={918} s={.86} c={C.brook} baby /><Pram x={1420} y={922} s={.86} c={C.leaf3} baby /><Pram x={1632} y={914} s={.86} c={C.coral} baby flip /><Pram x={1714} y={920} s={.94} c={C.lilac} big />
    <P d="M1254 706L1222 920M1786 706L1808 900" /><P d="M1216 922h12" strokeWidth="5" />
  </g>;
}
function Green() {
  const r = rng(21);
  return <g>
    <P c={G.front} d="M-20 960Q300 930 700 964T1300 950T1820 964V1220H-20Z" /><P c={G.path} d="M984 918Q960 1020 830 1080T760 1220H900Q900 1140 990 1080T1084 918Z" />
    {range(40, i => { const x = r() * 1780 + 10, y = 1000 + r() * 190; return (x > 70 && x < 560) || (x > 740 && x < 1010) || (x > 1060 && x < 1300 && y < 1120) ? null : i % 3 ? <Tuft key={i} x={x} y={y} /> : <Daisy key={i} x={x} y={y} s={.55} c={i % 2 ? '#fff' : '#FFC4D6'} />; })}
    {/* pond */}
    <P c={G.near} d={blob(310, 1092, 232, 86, 22, 4)} /><P c={C.brook} d="M110 1092C110 1040 220 1030 320 1032S520 1046 514 1096S400 1152 300 1152S110 1140 110 1092Z" /><P d="M170 1080q12 -7 24 0t24 0M390 1120q12 -7 24 0t24 0M260 1060q10 -6 20 0t20 0M210 1126q10 -6 20 0" stroke="#fff" /><Duck x={250} y={1094} /><Duck x={310} y={1112} s={.62} /><Duck x={346} y={1108} s={.62} /><Duck x={380} y={1104} s={.62} /><P c={C.leaf3} d="M426 1072a20 9 0 1 0 20 8l-18 -2Z" /><Rose x={446} y={1068} c="#FFC4D6" r={8} />{[120, 134, 498, 510].map((x, i) => <g key={x}><P d={`M${x} 1116V${1046 + i * 5}`} stroke={C.leaf2} strokeWidth="4" /><P c={C.wood2} d={`M${x - 4} ${1056 + i * 5}V${1036 + i * 5}Q${x} ${1030 + i * 5} ${x + 4} ${1036 + i * 5}V${1056 + i * 5}Z`} /></g>)}
    {/* band */}
    <g transform="translate(640 1030)"><P c="#F3A58E" d="M-76 0H76V20H-76Z" /><P c="#fff" d="M-84 -8H84V2H-84Z" /><P d="M-72 -8V-118M72 -8V-118" strokeWidth="6" /><P c="#8FB4FF" d="M-92 -114Q-30 -130 0 -172Q30 -130 92 -114Z" /><P c="#fff" d={'M-92 -114H92V-106' + range(8, i => `Q${80.500 - i * 23} -94 ${69 - i * 23} -106`).join('') + 'Z'} /><circle cx="0" cy="-176" r="6" fill={C.butter} />
      {[-44, 0, 44].map((x, i) => <g key={x} transform={`translate(${x} -8)`}><P c={C.wine} d="M-15 0C-15 -32 -9 -40 0 -40S15 -32 15 0Z" /><P d="M0 -36V-4" stroke={C.butter} strokeWidth="3" /><circle cx="0" cy="-53" r="12" fill={[C.skin, '#A8694C', C.skin][i]} /><P c={C.wine} d="M-13 -58H15M-12 -58V-68H12V-58Z" /><Dot x={-4} y={-52} r={1.500} /><Dot x={4} y={-52} r={1.500} />{i === 0 && <P c={C.butter} d="M-4 -46L-26 -40V-30L-30 -28V-50L-26 -46L-4 -50Z" />}{i === 1 && <><P c={C.butter} d="M-12 -10Q-18 -34 4 -30V-12Q0 -4 -12 -10ZM4 -30L10 -62H-2" /><P c={C.butter} d="M-10 -66L24 -78L22 -56Z" /></>}{i === 2 && <><circle cx="2" cy="-16" r="17" fill="#fff" /><circle cx="2" cy="-16" r="11" fill="#FFF8E8" /><P d="M22 -30l-10 8" strokeWidth="4" /></>}</g>)}</g>
    {/* coconut shy */}
    <g transform="translate(1180 1090)"><P c="#FFF0AE" d="M-92 -20V-110H92V-20Z" /><P d="M-92 -110V6M92 -110V6" strokeWidth="6" /><Hem x1={-100} x2={100} y={-118} n={10} c="#fff" d={C.brook} h={18} />{[-56, 0, 56].map((x, i) => <g key={x}><P c={i % 2 ? '#fff' : C.coral} d={`M${x - 5} 4V-44H${x + 5}V4Z`} /><P c={C.butter} d={`M${x - 12} -44H${x + 12}L${x + 8} -36H${x - 8}Z`} />{i !== 1 && <><circle cx={x} cy="-58" r="14" fill="#A8694C" /><Dot x={x - 4} y={-61} /><Dot x={x + 4} y={-61} /><Dot x={x} y={-54} /></>}</g>)}<circle cx="18" cy="8" r="13" fill="#A8694C" /><Dot x={15} y={6} /><Dot x={23} y={6} /><Dot x={19} y={13} /></g><Person x={1010} y={1120} c={C.leaf4} hold="up" /><circle cx="1060" cy="1020" r="6" fill={C.coral} />
    {/* deckchairs, goat, crowd */}
    <g transform="translate(1560 1110)"><P d="M-40 0L30 -66M40 0L-34 -50M-40 0H-26M26 0H40" strokeWidth="5" stroke={C.wood2} /><P c={C.coral} d="M-34 -50Q-4 -8 30 -66L42 -60Q4 14 -24 -46Z" /><P d="M-26 -44Q0 -10 36 -62" stroke="#fff" strokeWidth="3" /></g>
    <g transform="translate(1690 1122)"><P d="M-22 0V-24M-10 0V-24M14 0V-24M24 0V-24" strokeWidth="6" /><P c="#fff" d="M-30 -20C-32 -46 -14 -46 0 -45S32 -48 32 -20Q0 -12 -30 -20Z" /><P c="#fff" d="M-26 -34L-34 -62Q-60 -60 -62 -50Q-50 -42 -38 -46L-34 -24Z" /><P d="M-40 -62Q-38 -78 -28 -78M-34 -60Q-28 -72 -20 -70" strokeWidth="4" /><P c="#fff" d="M-56 -46q-2 12 2 16q4 -6 4 -14" /><Dot x={-46} y={-54} /><P c={C.butter} d="M-74 -52l14 2l-3 10l-14 -2Z" /><P d="M32 -38q12 -6 10 -14M-28 -30Q0 30 60 10" /><P d="M60 16V-6" strokeWidth="5" /></g>
    <Person x={70} y={1010} c={C.lilac} skirt={C.butter} hat={C.coral} hold="ice" /><Person x={130} y={1016} s={.72} c={C.coral} hold="balloon" /><Person x={456} y={994} c="#8FB4FF" hat="#F8DC8C" hold="cup" flip /><Person x={400} y={996} c={C.wine} skirt={C.wine} hat={C.leaf3} /><Person x={800} y={1010} c={C.coral} skirt="#fff" hat={C.butter} hold="cup" flip /><Person x={1400} y={1036} c="#FF9FC0" skirt={C.lilac} hat="#fff" hold="ice" /><Person x={1466} y={1036} c={C.leaf2} hat="#F8DC8C" flip /><Person x={900} y={1180} s={1.100} c={C.butter} skirt={C.leaf4} hat={C.wine} /><Person x={962} y={1184} s={.76} c="#8FB4FF" hold="balloon" /><Person x={630} y={1180} s={1.100} c={C.leaf} hat="#F8DC8C" hold="cup" />
    <Broad x={30} y={960} s={1.200} seed={3} /><Broad x={1290} y={1180} s={.7} c={C.leaf2} seed={5} />
    <Bunny x={1380} y={1160} s={.8} /><Hedgehog x={1110} y={1178} /><Cat x={560} y={1140} s={.9} /><Stone x={90} y={1160} s={1.300} /><Stone x={530} y={1160} /><Moth x={740} y={930} /><Moth x={1230} y={960} c="#fff" />
    <Bunting x1={826} x2={1032} y={554} sag={16} n={7} /><Bunting x1={1064} x2={1430} y={608} sag={24} n={11} k={3} />
  </g>;
}
export const Estate = memo(function Estate() {
  return <svg className="estate" viewBox="0 0 1800 1200" width="1800" height="1200" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><Far /><Hall /><GreatTent /><TeaTent /><BabyTent /><Green /></g></svg>;
});

/* The green from the lane, for the study and verdict screens. */
const Little = ({ x, w, h, c, n }) => <g><P c="#FFF8E8" d={`M${x + 10} 222V${222 - h * .5}H${x + w - 10}V222Z`} /><P c={G.mid} d={`M${x + w / 2 - 18} 222Q${x + w / 2 - 14} ${222 - h * .4} ${x + w / 2} ${222 - h * .45}Q${x + w / 2 + 14} ${222 - h * .4} ${x + w / 2 + 18} 222Z`} /><Stripes x1={x} x2={x + w} a={x + w * .4} b={x + w * .6} y1={222 - h} y2={222 - h * .5} n={n} c="#fff" d={c} /><Hem x1={x} x2={x + w} y={222 - h * .5} n={n} c="#fff" d={c} h={11} /><P d={`M${x + w / 2} ${222 - h}v-16`} strokeWidth="3" /><P c={C.butter} d={`M${x + w / 2} ${206 - h}h20l-6 6l6 6h-20Z`} /></g>;
export const Vista = memo(function Vista() {
  return <svg viewBox="0 0 1400 260" className="vista" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <P c={G.far} d="M-10 270V160Q160 110 360 150T760 146T1120 140T1410 150V270Z" />{[[60, 150], [90, 144], [1060, 142], [1260, 146], [1290, 142]].map(([x, y], i) => <P key={x} c={i % 2 ? C.leaf : C.leaf3} d={blob(x, y, 19, 16, 8, i + 2)} />)}
    <g transform="translate(140 222)"><P c="#E9E4F0" d="M0 0V-96H32V0ZM32 0V-54H104V0Z" /><P c="#B9AFD0" d="M-4 -94L16 -148L36 -94ZM28 -52L40 -74H98L110 -52Z" /><P c="#BFE6F5" d="M46 -18v-14q6 -8 12 0v14ZM76 -18v-14q6 -8 12 0v14Z" /><circle cx="16" cy="-76" r="8" fill="#fff" /><P d="M16 -76v-5M16 -76h4" /></g>
    {[[300, '#FFF8E8'], [1180, '#FFDCE6'], [1290, '#FFF8E8']].map(([x, c]) => <g key={x}><P c={c} d={`M${x} 222V182H${x + 74}V222Z`} /><P c={G.roof} d={`M${x - 8} 184L${x + 10} 154H${x + 64}L${x + 82} 184Z`} /><P c="#BFE6F5" d={`M${x + 10} 192h14v14h-14ZM${x + 50} 192h14v14h-14Z`} /><P c={C.wood2} d={`M${x + 31} 222v-22h12v22Z`} /></g>)}
    <P c={G.near} d="M-10 222Q400 212 760 220T1410 216V270H-10Z" /><Little x={420} w={290} h={120} c={C.leaf4} n={12} /><Little x={760} w={150} h={96} c={C.coral} n={8} /><Little x={950} w={200} h={104} c="#FFB3CB" n={10} />
    <Person x={380} y={240} s={.6} c={C.lilac} skirt={C.butter} hat={C.coral} hold="ice" /><Person x={732} y={244} s={.6} c="#8FB4FF" hat="#F8DC8C" hold="cup" /><Person x={926} y={244} s={.6} c={C.wine} skirt={C.wine} hat={C.leaf3} flip /><Person x={1170} y={246} s={.6} c={C.leaf2} hat="#F8DC8C" /><Person x={274} y={246} s={.46} c={C.coral} hold="balloon" /><Cat x={650} y={250} s={.6} /><Duck x={100} y={250} s={.7} /><Duck x={70} y={252} s={.45} />
    {range(20, i => i % 2 ? <Tuft key={i} x={30 + i * 72} y={252} s={.8} /> : <circle key={i} cx={30 + i * 72} cy={250} r="4.500" fill={i % 4 ? '#fff' : '#FFC4D6'} strokeWidth="1.500" />)}
  </g></svg>;
});
/* Goliath in his glory, for the opening screen. */
export const StormPiece = memo(function StormPiece({ className }) {
  return <svg viewBox="1110 10 620 350" className={className} style={{ overflow: 'visible' }} aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">
    <P c={C.wine} d="M1236 332C1210 290 1244 276 1290 286H1560C1610 276 1640 292 1614 332Z" /><circle cx="1230" cy="292" r="9" fill={C.butter} /><circle cx="1622" cy="292" r="9" fill={C.butter} />
    <P c={C.leaf2} d="M1222 200C1214 124 1310 104 1420 104S1630 116 1632 194C1632 268 1530 294 1420 294S1228 282 1222 200Z" /><P c={C.leaf3} d="M1226 176Q1420 110 1630 174Q1634 192 1631 208Q1420 144 1223 212Q1221 194 1226 176ZM1234 244Q1420 190 1620 240Q1604 262 1574 274Q1420 226 1282 276Q1250 266 1234 244ZM1290 124Q1420 92 1566 122Q1584 130 1598 140Q1420 104 1260 142Q1274 130 1290 124Z" strokeWidth="2" /><P c={C.leaf} d="M1624 166L1676 138Q1694 146 1690 170L1632 200Z" /><P c={C.leaf} d="M1664 142Q1650 84 1700 76Q1740 96 1720 140Q1700 156 1676 142ZM1672 140L1702 98" />
    <Dot x={1322} y={186} r={6} /><Dot x={1372} y={186} r={6} /><P d="M1334 206Q1347 218 1360 206" /><ellipse cx="1306" cy="206" rx="11" ry="7" fill="#FFB3A4" stroke="none" /><ellipse cx="1390" cy="206" rx="11" ry="7" fill="#FFB3A4" stroke="none" />
    <P c={C.coral} d="M1508 232L1494 300L1514 288L1526 306L1538 232Z" /><P c={C.coral} d={blob(1522, 214, 38, 36, 14, 3)} /><circle cx="1522" cy="214" r="21" fill="#fff" /><g transform="translate(1522 214)"><Star r={15} /></g>
    {[[1180, 130], [1246, 66], [1560, 60], [1430, 50]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><g className="twinkle" style={{ animationDelay: -i * .5 + 's' }}><Star r={i % 2 ? 14 : 20} c="#fff" /></g></g>)}
  </g></svg>;
});
