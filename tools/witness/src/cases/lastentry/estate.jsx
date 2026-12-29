/* Gull Rock: a cut-away lighthouse and cottage on a small island, 1800 × 1200. No lettering anywhere in this file, by design.
   Left is west and open sea; right is east, the quay and the mainland. Everything loose blows from left to right. */
import React, { memo } from 'react';
import { INK, C, P, Limb, Dot, Pot, Cloud, Bush, Daisy, Tuft, Stone, Fern, blob, scallops, rng, range } from '../../art/kit.jsx';
import { Critter, Cat, Bunny, Fish, Duck } from '../../art/critters.jsx';
import { Morwenna, Enoch, Philippa, Basil } from './people.jsx';

const N = { sky: '#FFE1D6', sea1: '#A9DDF5', sea2: '#7FC4EE', sea3: '#5DAEE2', rock: '#B9B4D8', rock2: '#A29CC8', wall: '#FFF8E8', red: '#F07F6C' };
const Gull = ({ x, y, s = 1, flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeWidth={2 / s}><P c="#fff" d="M-6 2Q-28 -26 -52 -16Q-34 -12 -22 6ZM6 2Q24 -28 50 -22Q32 -14 22 6Z" /><P c="#fff" d="M-26 6Q-10 -8 14 -4Q26 -10 32 0Q26 12 6 12Q-10 14 -26 6Z" /><P c={C.amber} d="M31 -2l11 4l-11 3Z" /><Dot x={25} y={-1} r={1.700} /></g>;
const Perched = p => <Critter {...p}><P d="M-3 0v-6M4 0v-6" stroke={C.amber} strokeWidth="2.500" /><P c="#fff" d="M-24 -10C-10 -26 0 -26 4 -26C4 -40 20 -40 20 -28C20 -10 10 -4 0 -5C-10 -5 -18 -7 -24 -10Z" /><P c={C.stone} d="M-24 -11Q-8 -22 6 -16Q-4 -8 -24 -11Z" /><P c={C.amber} d="M20 -32l10 3l-10 3Z" /><Dot x={13} y={-31} r={1.600} /></Critter>;
const Puffin = p => <Critter {...p}><P d="M-4 0v-4M4 0v-4" stroke={C.amber} strokeWidth="4" /><P c="#4A4E6B" d="M-13 -5C-17 -28 -10 -42 1 -42C13 -42 16 -26 12 -5Z" /><P c="#fff" d="M-1 -4C-7 -16 -5 -25 2 -36Q13 -34 13 -24Q14 -10 10 -4Z" /><P c={C.amber} d="M12 -36Q24 -36 25 -28L12 -27Z" /><P d="M17 -36v8" stroke={C.coral} strokeWidth="2.500" /><Dot x={6} y={-32} r={1.700} /></Critter>;
const Seal = p => <Critter {...p}><P c="#8C88A6" d="M-24 6C-22 -30 -12 -40 4 -40C22 -40 28 -20 28 6Z" /><Dot x={-2} y={-24} r={2.500} /><Dot x={15} y={-24} r={2.500} /><P c="#5E5A72" d="M3 -18h8l-4 5Z" /><P d="M7 -13q-4 5 -8 2M7 -13q4 5 8 2M-6 -14l-10 -2M-6 -11l-10 2M20 -14l10 -2M20 -11l10 2" strokeWidth="1.500" /></Critter>;
const Pig = p => <Critter {...p}><P c="#FF9FC0" d="M-22 0V-14H-12V0ZM10 0V-14H20V0Z" /><P c="#FFBDD2" d={blob(-2, -26, 32, 20, 12, 3)} /><P d="M-34 -28q-10 -2 -8 -10q6 -4 6 4" /><P c="#FFBDD2" d="M18 -44l-4 -14l14 7h8l12 -7l-2 15C54 -20 44 -12 32 -12S10 -24 18 -44Z" /><ellipse cx="34" cy="-24" rx="10" ry="7" fill="#FF9FC0" /><Dot x={31} y={-24} r={1.700} /><Dot x={38} y={-24} r={1.700} /><Dot x={25} y={-36} r={2} /><Dot x={42} y={-36} r={2} /></Critter>;
const Lamp = ({ x, y }) => <g transform={`translate(${x} ${y})`}><P c={C.wood2} d="M-8 0L-5 -8H5L8 0Z" /><P c={C.butter} d="M-6 -8Q-11 -20 -4 -28H4Q11 -20 6 -8Z" /><P d="M0 -12v-7" stroke={C.amber} strokeWidth="3" /></g>;
const Win = ({ x, y, w = 40, h = 52 }) => <><rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} fill="#fff" /><rect x={x} y={y} width={w} height={h} fill={N.sky} /><P c={N.sea2} d={`M${x} ${y + h * .62}q${w / 8} -5 ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4} 0V${y + h}H${x}Z`} strokeWidth="1.500" /><P d={`M${x + w / 2} ${y}v${h}M${x} ${y + h * .4}h${w}`} /></>;
const wave = (y, off, L = 90) => `M${-off} ${y}` + range(23, () => `q${L / 4} -15 ${L / 2} -4t${L / 2} 4`).join('');

function Sky() {
  return <g>
    <rect x="-20" y="-20" width="1840" height="780" fill={N.sky} stroke="none" />
    <circle cx="1650" cy="610" r="64" fill={C.butter} /><P d={range(9, i => { const a = Math.PI + i / 8 * Math.PI; return `M${1650 + Math.cos(a) * 80} ${610 + Math.sin(a) * 80}L${1650 + Math.cos(a) * 100} ${610 + Math.sin(a) * 100}`; }).join('')} stroke={C.amber} strokeWidth="4" />
    <g className="drift slow">{[[170, 150, 1.300, 3, '#D9D9E3'], [420, 90, 1, 6, '#fff'], [1080, 120, 1.200, 8, '#fff'], [1420, 200, 1.400, 4, '#fff']].map(([x, y, s, k, c]) => <P key={x} c={c} d={blob(x, y, 76 * s, 24 * s, 12, k)} />)}</g>
    {/* the last of the gale, going home over Cornwall */}
    <P d="M60 260H250Q286 260 286 236T262 214T240 232M120 290H380M40 400H200Q230 400 230 380T210 362M980 250H1180Q1212 250 1212 228T1190 208M1240 360H1420Q1448 360 1448 340T1428 322M1090 330H1200M300 500H440" stroke="#fff" strokeWidth="5" />
    <Gull x={240} y={330} s={0.9} /><Gull x={420} y={230} /><Gull x={1000} y={400} s={0.8} /><Gull x={1320} y={280} /><Gull x={1540} y={400} s={0.8} />
    {/* the mainland */}
    <P c={C.g2} d="M1500 720C1530 664 1600 650 1660 654C1720 640 1780 650 1830 640V760H1500Z" /><P c={C.g1} d="M1640 720Q1700 676 1830 684V760H1640Z" />
    <P c={C.wood} d="M1500 720C1506 706 1512 696 1520 688L1540 700L1560 694L1580 704L1600 698L1640 714V740H1500Z" />
    {[[1690, 700, C.coral], [1724, 694, '#8FB4FF'], [1764, 706, C.leaf4]].map(([x, y, c]) => <g key={x}><rect x={x} y={y - 18} width="26" height="18" fill="#fff" /><P c={c} d={`M${x - 4} ${y - 18}L${x + 13} ${y - 32}L${x + 30} ${y - 18}Z`} /><rect x={x + 9} y={y - 12} width="8" height="12" fill={C.wood2} strokeWidth="1.500" /></g>)}<P c={C.stone} d="M1612 662V622H1634V662ZM1634 662V644H1664V662Z" /><P c="#8C88A6" d="M1608 622L1623 602L1638 622Z" />
  </g>;
}
function Sea() {
  return <g>
    <P c={N.sea1} d={wave(716, 20) + 'V1240H-20Z'} />
    {/* a sail that has had enough, and a steamer that has not */}
    <g transform="translate(150 716)"><P c="#4A4E6B" d="M-54 0L-46 -20H52L62 0Z" /><P c="#fff" d="M-24 -20V-38H26V-20Z" /><P c={C.coral} d="M-6 -38V-60H12V-38Z" /><P c="#fff" d={blob(22, -74, 14, 9, 7, 3) + blob(46, -84, 18, 11, 8, 5)} />{[-14, 2, 18].map(x => <circle key={x} cx={x} cy="-29" r="3.500" fill={C.brook} />)}</g>
    <P c={N.sea2} d={wave(790, 60) + 'V1240H-60Z'} />
    <P d={[[60, 830], [230, 860], [120, 910], [1740, 780], [1500, 770]].map(([x, y]) => `M${x} ${y}q12 -9 24 0t24 0`).join('')} stroke="#fff" strokeWidth="4" />
    {/* the causeway, which is not available */}
    {range(5, i => <g key={i}><P c={C.wood2} d={`M${1716 + i * 24} ${812 - i * 17}v-34h9v34Z`} /><P d={`M${1708 + i * 24} ${814 - i * 17}q12 -7 26 0`} stroke="#fff" strokeWidth="4" /></g>)}
  </g>;
}
const rock = [[322, 1010], [300, 966], [330, 930], [352, 890], [410, 866], [1530, 866], [1560, 896], [1768, 896], [1776, 960], [1740, 1010], [1690, 1060], [1560, 1078], [1380, 1064], [1200, 1092], [1000, 1074], [820, 1096], [640, 1072], [470, 1084], [370, 1056]];
function Island() {
  const r = rng(7);
  return <g>
    <P c={N.rock} d={'M' + rock.map(p => p.join(' ')).join('L') + 'Z'} strokeLinejoin="round" />
    <P c={N.rock2} d="M340 1040L372 996L430 1010L470 984L540 1012L560 1072L470 1084L370 1056ZM880 1088L910 1030L980 1040L1020 1012L1090 1050L1080 1082L1000 1074ZM1290 1078L1330 1030L1400 1042L1450 1016L1510 1070L1380 1064Z" />
    <P d="M350 940l26 16l30 -8M600 1040l22 -20l34 8M760 1070l10 -30M1130 1040l24 18M1560 1040l30 -18M1650 1050l20 -30M1590 950l30 10" />
    <P c={C.g2} d="M346 900C356 868 384 860 410 860H1532C1548 866 1556 880 1560 896C1540 930 1500 940 1460 968Q1400 990 1340 976Q1240 1004 1140 984Q1000 1012 880 984Q820 996 790 984V930H650V984Q560 1002 480 976Q400 976 346 900Z" />
    <P c={C.g3} d="M370 896Q430 878 520 882H1480Q1440 908 1330 902Q1100 922 900 902Q700 916 560 906Q440 916 370 896Z" strokeWidth="1.500" />
    {range(26, i => { const x = 400 + r() * 1080, y = 918 + r() * 46; return x > 630 && x < 810 || x > 1090 && x < 1390 ? null : <Tuft key={i} x={x} y={y} s={0.9} />; })}
    {/* the quay */}
    <P c={C.stone} d="M1548 896H1774V912H1548Z" /><P c="#C6C4D4" d="M1556 912H1766V1000H1556Z" /><P d="M1556 940H1766M1556 970H1766M1600 912V940M1660 912V940M1720 912V940M1630 940V970M1690 940V970M1600 970V1000M1660 970V1000M1720 970V1000" strokeWidth="1.500" /><P d="M1732 896V1000M1750 896V1000M1732 920H1750M1732 942H1750M1732 964H1750M1732 986H1750" strokeWidth="4" />
    <P c={C.wood} d="M1566 896V862H1604V896ZM1566 879H1604M1579 862V896M1592 862V896" /><P c="#8FB4FF" d="M1572 862q13 -16 26 0Z" />
    {/* an iron door in the rock, for barrels */}
    <P c={N.rock2} d="M654 930H786V1014H654Z" stroke="none" /><P c={C.stone} d="M668 1014V962Q668 926 720 926T772 962V1014Z" /><P c="#5E5A72" d="M680 1014V964Q680 938 720 938T760 964V1014Z" /><P d="M680 966H760M680 996H760" stroke="#8C88A6" strokeWidth="5" />{[688, 706, 734, 752].map(x => <g key={x}><Dot x={x} y={966} c={C.stone} r={2} /><Dot x={x} y={996} c={C.stone} r={2} /></g>)}<P c={C.butter} d="M712 976H752V986H712Z" /><P c={C.wood} d="M800 1014q-7 -20 0 -40h28q7 20 0 40Z" /><P d="M797 984h34M797 1004h34" strokeWidth="3" /><P c={C.stone} d="M650 1014H850V1026H650Z" />
    <Puffin x={432} y={1000} s={0.9} /><Puffin x={472} y={986} /><Puffin x={888} y={1034} s={0.9} flip /><Perched x={1040} y={1020} s={0.9} /><Seal x={590} y={1064} s={0.8} /><Seal x={1244} y={1062} s={0.9} />
  </g>;
}

const hw = y => 112 + (y - 300) * 0.112;
const slab = (y0, y1) => `M${720 - hw(y0)} ${y0}H${720 + hw(y0)}L${720 + hw(y1)} ${y1}H${720 - hw(y1)}Z`;
function Tower() {
  return <g>
    {/* the four rooms */}
    <P c="#CDEBFF" d={slab(320, 490)} /><P c="#FFDCE6" d={slab(500, 680)} /><P c="#FFF0AE" d={slab(690, 870)} />
    {/* lantern */}
    <P c="#E4F6FF" d="M622 300V172H818V300Z" /><P c={N.sky} d="M622 172H818V210H622Z" stroke="none" /><P d="M622 172V300M671 172V300M769 172V300M818 172V300M622 172H818" strokeWidth="4" /><P d="M622 236H818" />
    <P c={C.stone} d="M690 300L698 268H742L750 300Z" /><P c={C.butter} d="M684 268Q672 222 700 196H740Q768 222 756 268Z" /><P d="M680 232H760M684 214H756M684 250H756M702 196Q694 232 702 268M738 196Q746 232 738 268" /><P c={C.amber} d="M720 254q-11 -10 0 -28q11 18 0 28Z" />
    <P c={C.wood} d="M784 272H816V280H784ZM790 280L786 300M810 280L814 300" /><P c={C.butter} d="M790 272q-6 -8 2 -10l12 -1l8 -5l2 4l-7 4l9 0v4l-9 1l6 2l-2 3Z" /><P d="M794 268q5 -3 8 1" strokeWidth="4" />
    <P c={N.red} d="M612 172Q622 116 706 108H734Q818 116 828 172Z" /><P d="M664 172Q672 126 708 108M776 172Q768 126 732 108" /><circle cx="720" cy="102" r="10" fill={C.butter} />
    <P d="M720 92L729 66" strokeWidth="4" /><g transform="rotate(16 726 74)"><P d="M694 78H760" strokeWidth="4" /><P c={C.amber} d="M690 78l12 -7v14Z" /><P c={C.coral} d="M702 58L696 50L704 50L702 42L710 46L714 38L718 46Q728 50 726 58Q738 62 744 44Q762 44 756 60Q748 76 730 76H718Q706 74 706 62L696 60Z" /><Dot x={711} y={53} r={1.800} /></g>
    {/* gallery rail */}
    <P c="#fff" d="M588 300H852V318H588Z" /><P d={'M594 300V262M846 300V262M588 262H622M818 262H852M588 280H622M818 280H852M608 300V262M832 300V262'} strokeWidth="3" /><P c="#fff" d="M606 318L618 334H822L834 318Z" /><Perched x={604} y={262} s={0.8} flip />
    {/* watch room */}
    <Win x={706} y={354} w={46} h={52} /><P c={C.wood2} d="M764 440H846V450H764Z" /><P d="M772 450V490M838 450V490" strokeWidth="5" /><P c="#fff" d="M778 432Q794 424 806 432Q820 424 836 432V442Q820 436 806 442Q794 436 778 442Z" /><P d="M784 435q8 -3 16 0M812 435q8 -3 16 0" strokeWidth="1.500" /><P d="M806 424l14 -16" stroke={C.wine} strokeWidth="3" /><Lamp x={842} y={440} />
    <circle cx="788" cy="372" r="18" fill="#fff" /><P d="M788 372V361M788 372l8 5" /><P c={C.butter} d="M616 358h26v36h-26Z" /><circle cx="629" cy="376" r="9" fill="#fff" /><P d="M629 376l5 -5" />
    <P d="M736 478H764" stroke={C.wood2} strokeWidth="6" /><P d="M740 478V490M760 478V490" strokeWidth="3" /><P d="M604 452H652M604 452V490" stroke={C.amber} strokeWidth="6" /><P c={C.coral} d="M612 490l4 -22h18l4 22Z" />
    <Morwenna x={684} y={490} s={1.080} />
    {/* keeper's bedroom */}
    <P d="M618 640V664M676 640V664" strokeWidth="4" /><P c="#fff" d="M616 562H680V636H616Z" /><P c={N.sky} d="M622 568H674V616H622Z" /><P c={N.sea2} d="M622 602H674V616H622Z" /><P c={C.stone} d="M640 606H674V616H640Z" /><P d="M648 568V616" /><P c={C.wood} d="M606 648H692V657H606Z" />
    <P c="#fff" d="M622 648L628 632H670L676 648Z" /><P d="M626 637H672M624 643H674M638 632l-3 16M649 632v16M660 632l3 16" strokeWidth="1.200" />{[[634, C.wine], [644, '#fff'], [656, C.wine], [666, '#fff']].map(([x, c]) => <P key={x} c={c} d={`M${x - 4} 637v-7a4 4 0 1 1 8 0v7Z`} strokeWidth="1.500" />)}<P c={C.butter} d="M678 648V630H692V648ZM681 630q4 -9 8 0" />
    <P c={C.wood2} d="M716 680V618H726V640H846V680H838V664H726V680Z" /><P c="#8FB4FF" d="M726 640Q760 626 786 632L846 636V660H726Z" /><P c="#fff" d="M728 626q22 -8 30 6l-4 12h-26Z" /><P d="M770 634V660M800 636V660M826 636V660M762 647H846" strokeWidth="1.500" /><P c="#fff" d="M774 548H826V588H774Z" /><P c={N.sea2} d="M780 570h40v12h-40Z" /><P c={C.coral} d="M792 570l8 -14l8 14Z" /><P c={C.leaf2} d="M692 680v-16q0 -4 5 -4h5v12h8v8Z" /><P c={C.leaf2} d="M678 680v-16q0 -4 5 -4h5v12h8v8Z" />
    {/* kitchen, with a stove that is doing its best */}
    <P c="#5E5A72" d="M580 870V800H662V870Z" /><P c={C.amber} d="M592 826H630V852H592Z" /><P d="M602 850q-4 -10 4 -18q3 8 8 9q5 5 1 9" stroke={C.wine} /><circle cx="648" cy="818" r="4" fill={C.butter} /><circle cx="648" cy="834" r="4" fill={C.butter} /><P c="#5E5A72" d="M590 800V692H606V800Z" /><P c={C.coral} d="M622 800q-6 -26 16 -26t16 26ZM654 790l12 -10M630 774q8 -12 16 0" /><g><P d="M668 772q-5 -6 0 -12t0 -12" className="smoke" /></g>
    <P c={C.wood2} d="M762 786H850V794H762Z" /><P c={C.leaf4} d="M770 786V764H790V786ZM768 764H792V757H768Z" /><P c="#fff" d="M790 779l22 -13l7 10l-20 12Z" /><P d="M798 779l12 -7" strokeWidth="1.500" /><P c={C.butter} d="M824 786v-18h18v18M822 768h22v-6h-22Z" />
    <P c={C.wood} d="M694 826H812V836H694Z" /><P d="M704 836V870M802 836V870" strokeWidth="5" />{[[712, '#fff'], [736, C.lilac], [762, '#fff'], [786, C.brook]].map(([x, c]) => <P key={x} c={c} d={`M${x - 7} 826V812H${x + 7}V826ZM${x + 7} 815q7 4 0 8`} />)}<P d="M700 700V712M724 700V716M748 700V710" /><P c={C.amber} d="M692 712h16v14q-8 8 -16 0Z" /><P c={C.stone} d="M716 716h16v18q-8 8 -16 0Z" /><P c={C.coral} d="M740 710h16v12q-8 8 -16 0Z" /><Cat x={834} y={870} s={0.8} />
    {/* walls: white and red by turns */}
    {[-1, 1].map(k => <g key={k}>{[[318, 410], [410, 500], [500, 595], [595, 690], [690, 780], [780, 872]].map(([a, b], i) => <P key={a} c={i % 2 ? '#fff' : N.red} d={`M${720 + k * hw(a)} ${a}h${k * 13}L${720 + k * (hw(b) + 13)} ${b}h${-k * 13}Z`} />)}</g>)}
    {[[490, 500], [680, 690]].map(([a]) => <P key={a} c="#fff" d={`M${720 - hw(a)} ${a}H${720 + hw(a)}V${a + 11}H${720 - hw(a)}Z`} />)}<P c={C.stone} d="M560 870H880V884H560Z" />
  </g>;
}
function Cottage() {
  return <g>
    <P c={C.coral} d="M914 540L962 462H1390L1438 540Z" /><P d="M944 514q10 9 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0M972 488q10 9 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" strokeWidth="1.500" />
    <P c="#EE8168" d="M1000 476V424H1040V476ZM994 424H1046V414H994Z" /><P c="#EE8168" d="M1330 476V432H1366V476Z" /><P c="#fff" d={blob(1058, 398, 15, 9, 7, 3) + blob(1088, 386, 20, 11, 8, 5) + blob(1126, 378, 24, 12, 9, 6)} /><P c="#fff" d={blob(1384, 420, 14, 8, 7, 4) + blob(1412, 410, 18, 10, 8, 6)} /><Perched x={1180} y={462} s={0.9} /><Perched x={1226} y={462} s={0.8} flip />
    <P c={N.wall} d="M930 872V540H1422V872Z" />
    {/* guest room */}
    <rect x="942" y="550" width="250" height="150" fill="#D7F0C2" /><P d={range(9, i => `M${958 + i * 28} 550V700`).join('')} stroke="#C2E3A8" strokeWidth="5" /><Win x={972} y={572} w={40} h={52} /><P c={C.wood2} d="M948 700V640H956V662H1020V700H1012V684H956V700Z" /><P c={C.lilac} d="M956 662Q980 648 1020 660V682H956Z" /><P c="#fff" d="M956 648h20v13h-20Z" />
    <P c={C.wood2} d="M1088 700V668H1134V700Z" /><P c={C.butter} d="M1096 668V656H1126V668" /><P d="M1088 680H1134" /><P c="#fff" d="M1094 560H1134V592H1094Z" /><P c={C.coral} d="M1102 588l12 -20l12 20Z" />
    <P c={C.leaf4} d="M1146 700L1142 664H1182L1178 700Z" /><P d="M1156 664V634q0 -9 -9 -7" strokeWidth="4" /><P c="#8FB4FF" d="M1160 664L1170 624L1182 627L1174 664Z" /><P d="M1172 632l6 2M1170 640l6 2" stroke="#fff" /><Basil x={1056} y={700} s={1.120} />
    {/* bird room */}
    <rect x="1202" y="550" width="210" height="150" fill="#CDEBFF" />{[[1214, C.butter], [1246, C.coral]].map(([x, c]) => <g key={x}><rect x={x} y="562" width="26" height="32" fill="#fff" /><P c={c} d={`M${x + 5} 582q8 -14 16 0Z`} /><P d={`M${x + 13} 582v6`} /></g>)}<Win x={1364} y={572} w={36} h={50} />
    <P c={C.wood} d="M1212 652H1298V661H1212Z" /><P d="M1220 661V700M1290 661V690" strokeWidth="5" /><P c={C.leaf} d="M1280 690h22v10h-22Z" /><P c="#fff" d="M1240 628L1244 602H1270L1268 628Z" /><P d="M1249 609h14M1248 616h14" strokeWidth="1.500" /><P c="#5E5A72" d="M1230 652L1236 626H1274L1282 652Z" /><P d="M1240 636H1272M1238 644H1276" stroke="#fff" strokeDasharray="2 5" /><P d="M1230 626H1282" strokeWidth="6" /><P c={C.butter} d="M1388 700V668H1406V700Z" /><Philippa x={1336} y={700} s={1.080} />
    {/* parlour and larder */}
    <rect x="942" y="712" width="250" height="158" fill="#FFE4C4" /><P c={C.stone} d="M1010 870V776H1104V870Z" /><P c="#5E5A72" d="M1028 870V800Q1057 784 1086 800V870Z" /><P c={C.amber} d="M1040 866q-6 -26 12 -40q2 12 12 14q12 12 4 26Z" /><P c={C.butter} d="M1052 866q-4 -12 5 -20q8 8 5 20Z" /><P c={C.wood2} d="M1000 766H1114V777H1000Z" /><P c="#fff" d="M1014 766v-12h14v12M1086 766v-18h14v18" /><P c={N.sea2} d="M1036 752q0 -12 14 -12h12q14 0 14 12v10h-40Z" /><P c="#fff" d="M1050 760v-12l10 12Z" />
    <P c={C.leaf2} d="M1132 870V826Q1126 798 1146 796H1172Q1186 800 1182 826V870Z" /><P c={C.leaf} d="M1126 852V834Q1138 828 1142 844H1174V858H1134Z" /><P c={C.wood2} d="M952 870V828H992V870Z" /><P c={C.leaf} d={blob(972, 798, 20, 20, 9, 4)} /><Pot x={972} y={828} s={0.7} />
    <rect x="1202" y="712" width="210" height="158" fill="#E6D8FF" />{[752, 796].map(y => <P key={y} c={C.wood2} d={`M1212 ${y}H1330V${y + 8}H1212Z`} />)}{range(5, i => <P key={i} c={[C.coral, C.butter, C.leaf, '#fff', C.brook][i]} d={`M${1218 + i * 22} 752v-18h16v18Z`} />)}{range(4, i => <P key={i} c={[C.leaf4, '#FF9FC0', C.butter, C.lilac][i]} d={`M${1218 + i * 27} 796v-22q9 -8 18 0v22Z`} />)}<P c={C.wood} d="M1216 870q-8 -26 0 -50h44q8 24 0 50Z" /><P d="M1212 834h52M1212 858h52" strokeWidth="4" /><P c={C.stone} d="M1276 870V838H1318V870Z" /><P c={C.brook} d="M1280 838Q1297 826 1314 838Z" /><P d="M1348 720V744M1374 720V750" /><P c={C.wood2} d="M1340 744h17l-3 34h-11Z" /><P c="#FF9FC0" d="M1364 750h20q3 26 -10 32q-13 -6 -10 -32Z" /><P c={C.leaf2} d="M1360 870V796H1404V870Z" /><circle cx="1369" cy="834" r="3" fill={C.butter} />
    <P d="M930 706H1422M1197 540V872" stroke={INK} strokeWidth="13" strokeLinecap="butt" /><P d="M931 706H1421M1197 541V871" stroke={N.wall} strokeWidth="9" strokeLinecap="butt" /><P c="none" d="M930 872V540H1422V872" /><P c={C.stone} d="M922 868H1430V882H922Z" />
  </g>;
}
function Garden() {
  return <g>
    {/* washing on the west side, blowing east */}
    <g transform="translate(-24 0)"><P d="M392 876V770M552 876V770M392 776Q470 794 552 776" strokeWidth="4" /><P c="#fff" d="M408 780H446L470 820Q440 832 424 820Z" /><P c={C.coral} d="M458 784H492L520 818Q500 836 476 822Z" /><P c="#8FB4FF" d="M506 783H520L544 836H534L522 812L520 838H510Z" /></g><Gull x={330} y={640} s={0.9} />
    <P c={C.wood2} d="M890 870V826H900V870ZM878 836h34v8h-34Z" />
    <Bush x={430} y={878} w={70} h={34} c={C.leaf} seed={3} /><Bush x={890} y={884} w={48} h={24} c={C.leaf} seed={5} />
    {/* the tennis court */}
    <P c={C.wood} d="M1120 962Q1110 924 1134 916H1346Q1370 924 1358 962Q1240 984 1120 962Z" /><P c={C.wood2} d="M1132 926V888H1188V926ZM1126 890L1160 868L1194 890Z" /><P c="#5E5A72" d="M1148 926V904Q1160 894 1172 904V926Z" /><Pig x={1256} y={954} s={0.95} /><P c={C.stone} d="M1306 954l5 -13h34l5 13Z" /><P c={C.g1} d={blob(1328, 940, 14, 6, 7, 3)} />
    <P d={range(11, i => `M${1106 + i * 27} 982V956`).join('') + 'M1100 964H1384M1100 974H1384'} strokeWidth="4" /><P d={range(11, i => `M${1106 + i * 27} 982V956`).join('') + 'M1100 964H1384M1100 974H1384'} stroke={C.wood} strokeWidth="1.500" />
    {/* gorse, on the landward side */}
    <Bush x={1470} y={890} w={74} h={50} c={C.leaf2} seed={4} /><Bush x={1524} y={892} w={66} h={40} c={C.leaf} seed={7} />{[[1448, 868], [1462, 856], [1478, 872], [1488, 884], [1514, 874], [1530, 882], [1540, 866], [1458, 882]].map(([x, y]) => <P key={x} c={C.butter} d={blob(x, y, 5.500, 5, 5, x)} strokeWidth="1.500" />)}
    <g transform="translate(1500 852) rotate(18)"><P c="#4A4E6B" d="M-18 4C-22 -30 22 -30 18 4Z" /><P c={C.coral} d="M-18 4V-4H18V4Z" /><P c="#4A4E6B" d="M-27 -3Q-22 4 0 4T27 -3Q30 11 0 12T-27 -3Z" /></g><g transform="translate(1530 838)"><P c={C.wood2} d="M-9 0C-9 -12 6 -14 9 -5L16 -3L9 0Q0 6 -9 0ZM-8 -4L-16 -12" /><Dot x={5} y={-5} r={1.300} /></g>
    {[[500, 930], [540, 950], [610, 924], [930, 940], [990, 960], [1050, 936], [1420, 940]].map(([x, y], i) => <Daisy key={x} x={x} y={y} s={0.7} c={i % 2 ? '#FF9FC0' : '#fff'} />)}<Bunny x={950} y={920} s={0.6} /><Fern x={880} y={968} s={0.6} />
    <Enoch x={1626} y={896} s={1.040} />
  </g>;
}
function Front() {
  return <g>
    {/* the only boat, still tied up */}
    <P d="M1754 902Q1740 960 1700 1010" stroke={C.wood2} strokeWidth="4" />
    <g className="bob"><g transform="translate(1640 1050)"><P d="M-6 -20V-116" strokeWidth="6" /><P c={C.cream} d="M-2 -112Q16 -76 6 -34L-2 -30Z" /><P c={C.leaf2} d="M-94 -28Q-4 -12 96 -34Q84 22 46 26H-52Q-88 20 -94 -28Z" /><P c={C.butter} d="M-94 -28Q-4 -12 96 -34L93 -22Q-4 0 -92 -16Z" /></g></g>
    <P c={N.sea2} d={wave(1072, 30) + 'V1240H-30Z'} /><P c={N.sea3} d={wave(1130, 75) + 'V1240H-75Z'} />
    <P d={range(12, i => `M${60 + i * 152} ${1096 + i % 3 * 8}q12 -9 24 0t24 0M${20 + i * 160} ${1164 + i % 2 * 12}q12 -9 24 0t24 0`).join('')} stroke="#fff" strokeWidth="4" />
    <Fish x={300} y={1160} s={1.300} /><Fish x={1010} y={1176} s={1.200} c={C.butter} flip /><Fish x={1420} y={1150} s={1.300} c={C.lilac} /><Seal x={160} y={1096} s={1} /><P c={N.sea2} d="M120 1104q20 -10 40 0t40 0v14h-80Z" stroke="none" />
    <g transform="translate(700 1150)"><P c={C.leaf2} d="M-26 -4L-12 -48H12L26 -4Z" /><P c="#fff" d="M-20 -22L-16 -36H16L20 -22Z" /><P c={C.butter} d="M-7 -48V-60H7V-48Z" /></g><P c={N.sea3} d="M660 1144h76v14h-76Z" stroke="none" /><P d="M656 1144q11 -9 22 0t22 0t22 0t22 0" stroke="#fff" strokeWidth="4" />
  </g>;
}
export const Estate = memo(function Estate() {
  return <svg className="estate" viewBox="0 0 1800 1200" width="1800" height="1200" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><Sky /><Sea /><Island /><Garden /><Cottage /><Tower /><Front /></g></svg>;
});

/* The Rock from the sea, for the study and verdict screens. */
export const Vista = memo(function Vista() {
  return <svg viewBox="0 0 1400 260" className="vista" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <P c={N.sea1} d={'M-20 190' + range(16, () => 'q24 -12 48 -3t48 3').join('') + 'V280H-20Z'} />
    <P c={C.g2} d="M1010 192C1060 150 1120 156 1180 140C1260 130 1340 138 1420 120V194Z" />{[[1130, 160, C.coral], [1166, 154, '#8FB4FF'], [1230, 150, C.leaf4], [1300, 146, C.coral]].map(([x, y, c]) => <g key={x}><rect x={x} y={y - 18} width="26" height="18" fill="#fff" /><P c={c} d={`M${x - 4} ${y - 18}L${x + 13} ${y - 32}L${x + 30} ${y - 18}Z`} /></g>)}
    <P c={N.rock} d="M470 222L500 176H930L976 222Z" /><P c={C.g2} d="M492 186Q500 170 530 170H900Q932 172 938 186Q860 200 720 192Q580 204 492 186Z" />
    {/* cottage */}
    <P c={N.wall} d="M690 180V128H860V180Z" /><P c={C.coral} d="M678 128L700 96H850L872 128Z" /><P c="#EE8168" d="M720 100V76H738V100ZM810 100V80H826V100Z" /><P c="#fff" d={blob(748, 64, 9, 6, 7, 3) + blob(766, 56, 12, 7, 8, 5)} />{[706, 742, 816].map(x => <g key={x}><rect x={x} y="140" width="20" height="22" fill={C.butter} /><P d={`M${x + 10} 140v22M${x} 151h20`} strokeWidth="1.500" /></g>)}<P c={C.leaf2} d="M780 180V144H802V180Z" />
    {/* lighthouse */}
    <g transform="translate(895 182) scale(.62) translate(-610 -182)" strokeWidth="3.2">
    {[[46, 92], [92, 136], [136, 182]].map(([a, b], i) => { const w = y => 20 + (y - 46) * .09; return <P key={a} c={i % 2 ? N.red : '#fff'} d={`M${610 - w(a)} ${a}H${610 + w(a)}L${610 + w(b)} ${b}H${610 - w(b)}Z`} />; })}<P c={C.stone} d="M584 46h52v-6h-52Z" /><P c={C.butter} d="M594 40V16H626V40Z" /><P d="M610 16V40" /><P c={N.red} d="M590 16Q594 0 610 -2Q626 0 630 16Z" /><rect x="604" y="106" width="12" height="16" fill="#FFF0AE" /><P c={C.leaf2} d="M602 182V160q8 -8 16 0v22Z" />
    </g>
    <P d="M520 176V142M560 176V142M520 145Q540 152 560 145" strokeWidth="3" /><P c="#fff" d="M526 146h14l8 18h-14Z" /><Pig x={620} y={184} s={0.6} />
    <g transform="translate(250 200)"><P d="M0 -10V-72" strokeWidth="4" /><P c="#fff" d="M4 -70Q44 -44 30 -16H4Z" /><P c={C.coral} d="M-4 -62V-16H-30Z" /><P c={C.leaf2} d="M-44 -12H46Q38 14 24 14H-24Q-40 12 -44 -12Z" /></g>
    <P c={N.sea2} d={'M-60 216' + range(16, () => 'q24 -12 48 -3t48 3').join('') + 'V280H-60Z'} /><P d={range(10, i => `M${50 + i * 142} ${236 + i % 2 * 8}q10 -7 20 0t20 0`).join('')} stroke="#fff" strokeWidth="4" /><Seal x={1080} y={226} s={0.8} />
    <Gull x={390} y={80} s={0.7} /><Gull x={980} y={70} s={0.8} /><Gull x={120} y={110} s={0.7} />
  </g></svg>;
});
/* What is left of the gale, for the opening screen. */
export const StormPiece = memo(function StormPiece({ className }) {
  return <svg viewBox="1110 10 620 350" className={className} style={{ overflow: 'visible' }} aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">
    <P c="#fff" d={blob(1260, 130, 122, 82, 14, 4)} /><P d="M1246 112q10 -8 20 0M1300 112q10 -8 20 0M1240 92q12 -10 24 -6M1300 86q12 -4 24 6" /><ellipse cx="1240" cy="136" rx="13" ry="8" fill="#FFB9A8" stroke="none" /><ellipse cx="1326" cy="136" rx="13" ry="8" fill="#FFB9A8" stroke="none" /><ellipse cx="1290" cy="142" rx="9" ry="11" fill="#8E3B4A" />
    <P d="M1400 120H1520Q1560 120 1560 92T1532 66T1508 88M1404 150H1640Q1690 150 1690 184T1658 216T1632 194M1390 182H1500M1376 212H1540Q1574 212 1574 240T1548 266" stroke="#fff" strokeWidth="8" />
    <g transform="translate(1620 78) rotate(24)"><P c="#4A4E6B" d="M-32 6C-36 -44 36 -44 32 6Z" /><P c={C.coral} d="M-33 8V-8H33V8Z" /><P c="#4A4E6B" d="M-52 6Q0 -8 52 6Q0 28 -52 6Z" /></g><Gull x={1460} y={296} s={1.400} /><Gull x={1650} y={286} s={1.100} /><Gull x={1240} y={280} s={1} />
  </g></svg>;
});
