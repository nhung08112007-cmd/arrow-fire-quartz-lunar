/* The Marchmont Theatre, cut open like a doll's house: the 1800 × 1200 map. No lettering anywhere in this file, by design.
   Left to right: front of house, auditorium, stage, backstage. The pass door is at the far side of the stage house. */
import React, { memo } from 'react';
import { INK, C, P, Limb, Dot, Pot, Cloud, Cone, Bush, Daisy, Star, blob, scallops, rng, range } from '../../art/kit.jsx';
import { Critter, Cat, Owl, Moth } from '../../art/critters.jsx';
import { Cordelia, Kit, Mabel, Aubrey, Peregrine, Doorman } from './people.jsx';

const N = { sky: '#CFC4F7', far: '#B7A8EE', near: '#9F92DE', road: '#8C88A6', pave: '#D9D9E3', red: '#C9566B', red2: '#E57B86', wall: '#FFE9C9' };
const Win = ({ x, y, w = 22, h = 28, c = C.butter }) => <><rect x={x} y={y} width={w} height={h} fill={c} /><P d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} strokeWidth="1.500" /></>;
const Pigeon = p => <Critter {...p}><P c="#B9B4D8" d="M-16 -4C-12 -16 -4 -16 2 -16C2 -28 16 -28 15 -17C15 -4 6 2 -4 0Z" /><P c="#8C88A6" d="M-20 -6Q-8 -16 2 -8Q-6 0 -20 -6Z" /><P c={C.amber} d="M15 -21l7 2l-7 3Z" /><Dot x={9} y={-20} r={1.500} /><P d="M-3 0v5M3 0v5" /></Critter>;
const Mouse = p => <Critter {...p}><P d="M-12 -2q-10 2 -12 -6" /><P c="#D9D9E3" d="M-12 0C-14 -12 -2 -16 6 -13C6 -21 15 -21 14 -13Q20 -8 24 -3Q14 2 -12 0Z" /><Dot x={15} y={-8} r={1.400} /><Dot x={24} y={-3} r={1.900} c="#FF9FC0" /></Critter>;
const Dog = p => <Critter {...p}><P c="#fff" d="M-22 -26q-8 -6 -6 -14M-20 0V-26H10V0H3V-11H-12V0Z" /><P c="#fff" d="M4 -22V-44H22Q34 -42 34 -33H22V-20Z" /><P c={C.wood2} d="M6 -44Q-4 -40 0 -24Q10 -26 12 -42ZM-14 -26h14v9q-8 6 -14 0Z" /><Dot x={21} y={-37} r={1.700} /><Dot x={33} y={-35} r={2.200} /></Critter>;

function Sky() {
  return <g>
    <rect x="-20" y="-20" width="1840" height="1100" fill={N.sky} stroke="none" />
    <P c={C.butter} d="M112 70A44 44 0 1 0 160 134A50 50 0 0 1 112 70Z" />
    {[[60, 210], [300, 60], [470, 120], [640, 50], [1290, 70], [1460, 120], [1640, 60], [1740, 190], [220, 180]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><g className="twinkle" style={{ animationDelay: i * -.6 + 's' }}><Star r={7 + i % 3 * 2} c="#fff" /></g></g>)}
    <g className="drift"><Cloud x={360} y={150} s={1.100} seed={3} /><Cloud x={1600} y={130} s={1.200} seed={8} /></g>
    {/* roofs of the West End, with a dome and a column */}
    <P c={N.far} d="M-20 560H40V500H90V470H130V500H190V560H1560V520H1600V480H1650V440H1662V480H1710V540H1820V1000H-20Z" /><P c={N.far} d="M1716 540V470Q1716 420 1758 414V390V414Q1800 420 1800 470V540Z" /><P d="M1758 390v-12M1716 474h84" />
    <P c={N.near} d="M-20 660H30V610H60V590H84V610H150V650H210V1000H-20ZM1580 690V630H1620V600H1650V630H1700V670H1750V620H1820V1010H1580Z" />
    {[[10, 690], [54, 640], [100, 640], [160, 680], [10, 760], [54, 720], [104, 730], [1600, 660], [1650, 660], [1600, 740], [1660, 730], [1716, 720], [1770, 650], [1770, 740], [54, 800], [110, 810], [1720, 800]].map(([x, y], i) => <Win key={i} x={x} y={y} c={i % 3 ? C.butter : '#7F77C8'} />)}
    <P c={C.coral} d="M50 590v-16h14v16M1626 600v-18h14v18" /><P c="#fff" d={blob(66, 552, 13, 8, 7, 3) + blob(84, 532, 17, 10, 8, 5) + blob(1642, 562, 13, 8, 7, 4) + blob(1660, 542, 16, 9, 8, 6)} />
    <Cat x={196} y={650} s={0.7} /><Owl x={1690} y={634} s={0.7} />
  </g>;
}

/* a member of the audience, seen from the side and slightly behind */
const HATS = ['#F28C5A', '#4A4E6B', '#FFD56B', '#7A5442', '#EFE9F7', '#C98A5E'], COATS = [C.lilac, C.leaf4, C.coral, C.butter, '#8FB4FF', '#FF9FC0'];
const Sitter = ({ x, y, i, back }) => <g transform={`translate(${x} ${y})`}><P c={N.red} d="M-20 24V-10Q-20 -18 -13 -18V24Z" /><P c={COATS[i % 6]} d="M-12 24C-14 2 -8 -6 0 -6C10 -6 14 4 13 24Z" /><circle cx="2" cy="-17" r="12" fill={C.skin} />
  <P c={HATS[(i * 5 + 1) % 6]} d="M-11 -11C-16 -34 10 -36 13 -24Q4 -24 -1 -20Q-2 -10 -11 -11Z" />{i % 4 === 1 && <P c={COATS[(i + 2) % 6]} d="M-13 -24Q0 -32 15 -26L12 -40H-9Z" />}{i % 5 === 2 && <circle cx="-9" cy="-29" r="6" fill={HATS[(i * 5 + 1) % 6]} />}<Dot x={7} y={-17} r={1.600} />{i % 3 ? <P d="M8 -11q3 1 5 -1" /> : <circle cx="10" cy="-10" r="2" fill="#8E3B4A" />}{!back && i % 4 === 0 && <><Limb d="M2 4Q10 6 16 -10" w={6} c={COATS[i % 6]} /><P c={C.butter} d="M12 -20h9v6h-9Z" /></>}</g>;
const Lamp = ({ x, y }) => <g transform={`translate(${x} ${y})`}><P d="M0 0V-10M-9 -10H9" /><P c={C.butter} d="M-9 -10Q-13 -26 0 -28T9 -10Z" /></g>;
const Swag = ({ x, y, w, n, c = N.red, h = 30 }) => <P c={c} d={`M${x} ${y}H${x + w}` + range(n, i => { const q = w / n, a = x + w - i * q; return `Q${a - q / 2} ${y + h * 1.7} ${a - q} ${y + (i === n - 1 ? 0 : 6)}`; }).join('') + 'Z'} />;

function Shell() {
  return <g>
    {/* roofs first: the front, the dome, the tall fly tower, backstage */}
    <P c="#8FB4FF" d="M226 430L262 372H420L440 430Z" /><P c={C.leaf4} d="M450 404C450 290 530 240 610 236C690 240 770 290 770 404Z" /><P c={N.wall} d="M440 404H782V430H440Z" /><P d={range(8, i => `M${466 + i * 41} 411v13`).join('')} /><P d="M530 404C530 310 566 262 610 236C654 262 690 310 690 404" /><P c={C.butter} d="M596 236V214H624V236ZM602 214Q610 192 618 214Z" /><P d="M610 200V170" /><P c={C.coral} d="M610 170H650L640 180L650 190H610Z" />
    <P c={N.wall} d="M800 1010V176H1184V1010Z" /><P c={C.coral} d="M786 178L810 138H1174L1198 178Z" /><P d="M812 160q10 9 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" strokeWidth="1.500" /><P c="#EE8168" d="M850 138v-30h26v30M1110 138v-24h22v24" />
    <P c={C.coral} d="M1176 252L1200 206H1556L1582 252Z" /><P d="M1200 232q10 9 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" strokeWidth="1.500" /><P c="#EE8168" d="M1490 206v-34h26v34" /><P c="#fff" d={blob(1508, 152, 14, 8, 7, 4) + blob(1526, 132, 18, 10, 8, 6)} />
    <P c={N.wall} d="M238 1010V430H800V1010Z" /><P c={N.wall} d="M1184 1010V250H1568V1010Z" />
    <Pigeon x={300} y={372} /><Pigeon x={336} y={372} s={0.9} flip /><Pigeon x={960} y={136} /><Pigeon x={1000} y={136} s={0.9} flip /><Pigeon x={1036} y={136} s={0.8} /><Cat x={1330} y={206} s={0.8} />
  </g>;
}

function Front() {
  return <g>
    {/* the circle bar */}
    <rect x="250" y="442" width="182" height="198" fill="#FFDCE6" /><P d="M250 470H432" strokeWidth="1.200" /><P c={C.wood2} d="M262 566H392V640H262Z" /><P c={C.wood} d="M254 554H400V568H254Z" /><P d="M284 578v52M316 578v52M348 578v52" strokeWidth="1.500" />
    <P c={C.wood2} d="M262 500H392V507H262Z" />{range(6, i => <P key={i} c={[C.leaf2, C.leaf2, C.coral, C.leaf2, C.butter, C.leaf2][i]} d={`M${268 + i * 21} 500V478Q${268 + i * 21} 472 ${272 + i * 21} 470V460H${278 + i * 21}V470Q${282 + i * 21} 472 ${282 + i * 21} 478V500Z`} />)}
    {[288, 306].map(x => <P key={x} c="#fff" d={`M${x - 6} 534H${x + 6}Q${x + 6} 545 ${x} 545T${x - 6} 534M${x} 545V554M${x - 5} 554H${x + 5}`} />)}<P c="#FF9FC0" d={blob(372, 534, 14, 10, 7, 3)} /><P c={C.peri} d="M362 554L366 540H378L382 554Z" /><Lamp x={344} y={554} />
    <P c={C.wood2} d="M408 640V590h18v50" /><P c={C.coral} d="M402 582h28v9h-28Z" />
    {/* foyer, with a grand staircase and a box office */}
    <rect x="250" y="652" width="182" height="208" fill={C.peri} /><Swag x={250} y={654} w={182} n={4} h={16} /><P c={N.red2} d="M432 860H300V838H326V816H352V794H378V772H404V750H432Z" /><P d="M300 838V790M326 816V768M352 794V746M378 772V724M404 750V702" /><P d="M296 790L432 676" stroke={INK} strokeWidth="9" /><P d="M296 790L432 676" stroke={C.butter} strokeWidth="5" /><Pot x={276} y={860} s={1.100} /><P c={C.leaf} d={blob(276, 812, 24, 26, 10, 4)} />
    <circle cx="296" cy="716" r="17" fill="#fff" /><P d="M296 716V704M296 716l8 5" />
    {/* cloakroom */}
    <rect x="250" y="872" width="182" height="132" fill="#D7F0C2" /><P d="M256 888H426" strokeWidth="4" />{range(7, i => <P key={i} c={COATS[(i * 2 + 1) % 6]} d={`M${266 + i * 23} 888l-9 14v50h18v-50Z`} />)}<P c={C.wood} d="M250 962H432V972H250Z" /><P c={C.wood2} d="M256 972H426V1004H256Z" />{[[284, '#4A4E6B'], [326, C.coral], [368, C.lilac]].map(([x, c]) => <P key={x} c={c} d={`M${x - 16} 962H${x + 16}M${x - 10} 962V944Q${x} 938 ${x + 10} 944V962Z`} />)}<P d="M402 1000l10 -56q4 -10 9 -2" strokeWidth="4" />
  </g>;
}
function House() {
  return <g>
    {/* auditorium: painted ceiling, chandelier, circle, stalls */}
    <rect x="442" y="442" width="356" height="562" fill="#F7C6CC" /><P c="#FBE3B8" d="M442 442H798V470Q620 510 442 470Z" />{range(7, i => <g key={i} transform={`translate(${472 + i * 49} ${460 + Math.sin(i / 6 * Math.PI) * 14})`}><Star r={6} c="#fff" /></g>)}
    <P d="M660 442V506" /><P c={C.butter} d="M618 516Q660 556 702 516Q660 504 618 516Z" />{range(5, i => <g key={i}><P c="#fff" d={`M${622 + i * 19} 514v-12`} strokeWidth="5" /><P d={`M${622 + i * 19} 514v-11`} stroke="#fff" strokeWidth="3" /><Dot x={622 + i * 19} y={498} r={3.500} c={C.amber} /></g>)}{range(7, i => <circle key={i} cx={630 + i * 10} cy={534 + Math.sin(i / 6 * Math.PI) * 10} r="3.200" fill="#D9F1FF" strokeWidth="1.200" />)}
    {/* a box, with somebody's aunts */}
    <P c={N.red} d="M716 520H790V628H716Z" /><P c="#8E3B4A" d="M726 536H782V610H726Z" /><Sitter x={742} y={590} i={13} back /><Sitter x={768} y={590} i={4} back /><Swag x={716} y={520} w={74} n={2} h={14} c={C.butter} /><P c={C.butter} d="M708 604H798V636Q752 652 708 636Z" /><P d="M722 616q10 10 20 0t20 0t20 0" strokeWidth="1.500" />
    {/* the circle; standing room at the back */}
    <P c={N.red2} d="M442 640H566V664H598V688H640V712H442Z" /><P c={C.butter} d="M634 664H648V722H634Z" /><P d="M442 712H640" /><P c="#FBE3B8" d="M442 712H648V724Q540 742 442 728Z" />
    <P d="M556 640V592M556 596H574" strokeWidth="5" /><Sitter x={590} y={640} i={2} /><Sitter x={620} y={664} i={5} />
    <P c="#5E5A72" d="M450 640V520Q450 508 462 508H478V640Z" /><circle cx="471" cy="580" r="3" fill={C.butter} /><Lamp x={464} y={502} />
    <Aubrey x={516} y={640} s={1.100} />
    {/* stalls */}
    <P c={N.red2} d="M442 836H520V848H600V860H700V872H798V1004H442Z" />{[[466, 812, 7], [506, 812, 8], [548, 824, 9], [588, 824, 1], [630, 836, 3], [672, 836, 10], [714, 848, 12]].map(([x, y, i]) => <Sitter key={x} x={x} y={y} i={i} />)}
    {/* orchestra pit */}
    <P c="#5E5A72" d="M738 872H798V1004H738Z" /><P c={C.wood} d="M768 930C750 932 750 954 760 960C746 968 748 996 768 996S790 968 776 960C786 954 786 932 768 930Z" /><P d="M768 986V888M762 888H774M762 900h12M758 968l-24 -26" />
    {/* below the stalls: the theatre's boiler, which is temperamental */}
    <rect x="450" y="898" width="276" height="106" fill="#C9BDEB" /><P c={C.coral} d="M480 996V934Q520 906 560 934V996Z" /><circle cx="520" cy="958" r="17" fill="#5E5A72" /><P c={C.amber} d="M510 966q0 -10 8 -18q2 6 6 8q6 6 4 12Z" /><P d="M520 920V898M560 946H620V898M620 960H690V898" stroke={INK} strokeWidth="10" /><P d="M520 919V899M559 946H620V899M621 960H690V899" stroke={C.stone} strokeWidth="6" /><circle cx="588" cy="946" r="9" fill="#fff" /><P d="M588 946l4 -5M640 940q-5 -5 0 -10t0 -10" /><Mouse x={660} y={1002} s={1.100} /><P c="#8C88A6" d={blob(700, 996, 18, 9, 7, 4)} />
    {[[474, 930], [566, 912]].map(([x, y]) => <P key={x} d={`M${x} ${y}q-5 -5 0 -9`} />)}
  </g>;
}
function Stage() {
  return <g>
    <rect x="812" y="190" width="360" height="290" fill="#E3DDFB" />
    {/* fly tower: everything that is not wanted just now */}
    <P c={C.wood2} d="M812 214H1172V224H812ZM812 318H1172V326H812Z" /><P d={[836, 880, 930, 1010, 1080, 1130, 1156].map(x => `M${x} 224V318`).join('') + [850, 900, 976, 1052, 1100, 1146].map(x => `M${x} 326V${x % 3 ? 376 : 360}`).join('')} strokeWidth="1.500" />
    <P c={C.leaf} d={blob(880, 282, 38, 24, 10, 3)} /><P c={C.bark} d="M874 304h12v14h-12Z" /><P c={C.butter} d="M1000 240A28 28 0 1 0 1030 286A32 32 0 0 1 1000 240Z" /><P c="#fff" d={blob(1106, 272, 42, 17, 10, 6)} /><P d="M1094 270q4 4 8 0M1110 270q4 4 8 0M1100 279q5 4 9 0" />
    <P c="#8FB4FF" d="M826 366H926V402H826Z" /><P d="M832 384q8 -8 16 0t16 0t16 0t16 0t16 0" stroke="#fff" /><P c={C.stone} d="M952 372L1000 368L1006 430L948 434Z" /><P d="M960 382l36 40M994 378l-32 48" strokeWidth="1.500" /><P c={C.amber} d="M1044 366H1062L1048 392H1064L1034 436L1042 402H1028Z" /><P c={C.coral} d="M1096 362H1152L1144 398H1104Z" /><P d="M1112 398v8M1136 398v8" /><Moth x={940} y={350} s={0.8} />
    <P c={C.wood} d="M812 444H1172V452H812Z" /><P d={range(18, i => `M${822 + i * 20} 444v-22`).join('') + 'M812 422H1172'} strokeWidth="1.500" />
    {/* the set: a drawing room with a view of a painted street */}
    <rect x="812" y="480" width="360" height="380" fill="#BFE3D2" /><P d={range(13, i => `M${826 + i * 28} 520V790`).join('')} stroke="#A4D3BF" strokeWidth="6" /><P c={C.cream} d="M812 790H1172V860H812Z" /><P d="M812 796H1172" />
    <P c={C.wood} d="M930 548H1054V716H930Z" /><rect x="940" y="558" width="104" height="148" fill="#5F6FBF" /><P c="#4A5A9C" d="M940 706V650H964V626H984V660H1012V636H1044V706Z" /><P d="M1006 706V612M998 612h16" strokeWidth="4" /><P c={C.butter} d="M996 610L999 590H1013L1016 610Z" /><circle cx="966" cy="586" r="10" fill={C.butter} /><P d="M992 558V706M940 632H1044" /><P c={C.coral} d="M918 540H948Q950 640 922 728H910ZM1066 540H1036Q1034 640 1062 728H1074Z" /><P d="M902 540H1082" strokeWidth="6" />
    <P c={C.wood2} d="M848 716H898V792H848Z" /><P c={C.cream} d="M856 640H890V716H856Z" /><circle cx="873" cy="666" r="13" fill="#fff" /><P d="M873 666v-8M873 666l5 3M873 690v18" /><P c={C.wood2} d="M852 640L873 616L894 640Z" /><P c="#FBE3B8" d="M1096 582H1144V644H1096Z" /><circle cx="1120" cy="606" r="10" fill={C.skin} /><P c={C.wine} d="M1104 642Q1106 618 1120 618T1136 642Z" />
    <P c={C.lilac} d="M1070 822Q1060 770 1082 766H1146Q1168 770 1158 822Z" /><P c="#DCC6FF" d="M1078 822V800H1150V822Z" /><P d="M1080 822v14M1148 822v14" strokeWidth="5" />
    <P c={C.wood2} d="M812 836H1172V872H812Z" /><P d={range(9, i => `M${832 + i * 42} 836l${(i - 4) * 5} 36`).join('')} strokeWidth="1.500" /><P c={C.wine} d="M862 844L894 838H1080L1110 852L1070 860H880Z" />
    <P d="M914 838V790M902 838h24" strokeWidth="5" /><ellipse cx="914" cy="788" rx="34" ry="7" fill={C.wood} /><P c="#fff" d="M900 784Q894 764 914 762T928 784ZM928 770q12 -6 10 6M900 772q-10 -2 -10 8M908 762q6 -8 12 0" />
    {/* what is left of the bottle */}
    <P c={C.leaf2} d="M960 846L966 826L980 822L984 844ZM990 850L998 834L1012 838L1008 852ZM1018 846l6 -8l8 6l-6 6ZM946 852l4 -8l8 4l-4 6Z" /><P c={C.leaf2} d="M1028 832L1052 818L1058 826L1034 842Z" /><P c={C.butter} d="M967 836l12 -3l2 9l-13 2Z" strokeWidth="1.500" />{[[976, 806], [1002, 816], [1040, 804]].map(([x, y]) => <P key={x} d={`M${x} ${y - 6}V${y + 6}M${x - 6} ${y}H${x + 6}`} stroke="#fff" />)}
    {/* house curtain and proscenium */}
    <P c={N.red} d="M812 480H866Q868 640 834 720Q838 800 830 862H812Z" /><P d="M826 480Q828 640 818 716M846 480Q846 620 824 716" /><P c={C.butter} d="M812 712H838V724H812Z" /><Swag x={812} y={480} w={360} n={6} h={26} /><P c={C.butter} d="M798 470H1186V484H798Z" /><P c={C.butter} d="M796 484H814V862H796Z" /><P d="M805 494V852" strokeWidth="1.500" /><P c="#fff" d="M794 452q14 9 28 0q3 25 -14 32q-17 -7 -14 -32Z" /><P d="M802 464l4 2M814 464l-4 2M802 472q6 6 12 0" />
    {range(6, i => <P key={i} c={C.butter} d={`M${822 + i * 14} 872q1 -9 6 -9t6 9Z`} strokeWidth="1.500" />)}
    {/* under the stage: the trap, some ghosts, an old dragon */}
    <rect x="812" y="872" width="360" height="132" fill="#8F88C9" /><P c={C.wood} d="M936 884H1020V894H936Z" /><P d="M950 894V1004M1006 894V1004M950 1004L1006 940M950 940L1006 1004" strokeWidth="4" stroke="#5A4036" /><circle cx="1040" cy="960" r="20" fill={C.wood2} /><P d="M1040 940v40M1020 960h40M1026 946l28 28M1054 946l-28 28" />
    <P c="#fff" d="M836 1000Q832 912 862 910T888 1000l-9 -7l-8 7l-9 -7l-9 7l-8 -7Z" /><Dot x={855} y={934} r={3} /><Dot x={869} y={934} r={3} /><ellipse cx="862" cy="946" rx="3" ry="4" fill={INK} stroke="none" /><P c={C.skin} d="M850 1000h8v5h-8M868 1000h8v5h-8" />
    <P c={C.leaf} d="M1084 1000C1078 960 1092 944 1112 944C1112 920 1150 914 1164 934V962Q1150 974 1136 966V1000Z" /><P c={C.butter} d="M1112 944l-7 -12l14 3l2 -13l11 9l7 -11l6 11" /><circle cx="1140" cy="940" r="5" fill="#fff" /><Dot x={1141} y={940} /><P d="M1142 958H1164M1092 972q10 4 18 0M1092 986q10 4 18 0" /><P c="#fff" d="M1146 958l3 5l3 -5M1154 958l3 5l3 -5" strokeWidth="1.500" />
    <Mouse x={910} y={1002} />
  </g>;
}
const Bulbs = ({ x, y, w, h }) => <>{[[0, 0], [.5, 0], [1, 0], [0, .5], [1, .5]].map(([a, b], i) => <circle key={i} cx={x + a * w} cy={y + b * h} r="4.500" fill={C.butter} strokeWidth="1.500" />)}</>;
function Backstage() {
  return <g>
    {/* the wardrobe, under the roof */}
    <rect x="1196" y="262" width="360" height="178" fill="#FFF0AE" /><P d="M1202 286H1262M1336 286H1550" strokeWidth="4" />{range(3, i => <P key={i} c={[C.lilac, C.leaf4, '#FF9FC0'][i]} d={`M${1212 + i * 19} 286l-10 14l-4 74h26l-3 -74Z`} />)}{range(5, i => <P key={i} c={['#8FB4FF', C.coral, C.leaf, C.wine, C.cream][i]} d={`M${1382 + i * 34} 286l-15 14l-5 ${70 + i % 2 * 18}h36l-5 -${70 + i % 2 * 18}Z`} />)}<P d="M1450 312v40M1446 320h8M1446 332h8" />
    <P c={C.wood} d="M1352 402H1430V410H1352Z" /><P d="M1360 410V440M1422 410V440" strokeWidth="4" /><P c="#5E5A72" d="M1364 402V384H1376V376H1412V384H1420V402H1404V390H1382V402Z" /><circle cx="1418" cy="380" r="6" fill={C.butter} /><P c={C.lilac} d="M1384 402H1430L1442 424Q1420 432 1402 418Z" />
    <P d="M1478 440V420" strokeWidth="4" /><P c={C.cream} d="M1462 420C1468 400 1462 390 1464 376Q1478 366 1492 376C1494 390 1488 400 1494 420Z" /><circle cx="1478" cy="364" r="6" fill={C.wood2} /><P c="#fff" d="M1510 440V396q0 -8 8 -8h22q8 0 8 8v44Z" /><P d="M1510 408H1548M1510 424H1548" />{[[1520, 400, C.coral], [1534, 416, C.brook], [1520, 432, C.leaf]].map(([x, y, c]) => <circle key={y} cx={x} cy={y} r="4" fill={c} />)}<P c={C.coral} d="M1206 440q6 -22 24 -22t24 22Z" /><P d="M1216 430q14 -8 28 0" />
    <Mouse x={1356} y={440} s={0.9} /><Kit x={1290} y={440} s={1.180} />
    {/* dressing room one */}
    <rect x="1196" y="452" width="176" height="188" fill="#D9F1FF" /><P c="#fff" d="M1202 478H1244V566H1202Z" /><Bulbs x={1202} y={478} w={42} h={88} /><P c="#FFF3DC" d="M1207 512L1232 509L1234 540L1210 543Z" /><P d="M1213 519l14 -2M1213 526l15 -2M1214 533l10 -1" stroke="#7A5BD0" strokeWidth="1.500" /><P c={C.wood} d="M1198 578H1254V586H1198Z" /><P d="M1246 586V640M1206 586V640" strokeWidth="4" /><P c="#FF9FC0" d="M1210 578v-9h10v9" /><P c={C.butter} d="M1226 578v-12h7v12" /><P c={C.wine} d="M1316 474H1356V524H1316Z" /><P c="#fff" d="M1324 484q12 6 24 0q2 22 -12 28q-14 -6 -12 -28Z" /><P d="M1330 494h4M1339 494h4M1331 501q5 5 10 0" />
    <Peregrine x={1304} y={640} s={0.780} /><P c="#8FB4FF" d="M1262 640l4 -16h20l4 16Z" /><P c="#fff" d="M1268 624l4 -8h9l4 8Z" />
    {/* dressing room two */}
    <rect x="1382" y="452" width="174" height="188" fill="#FFDCE6" /><P c="#fff" d="M1474 474H1530V544H1474Z" /><Bulbs x={1474} y={474} w={56} h={70} /><P d="M1482 536l20 -30M1494 540l14 -22" stroke="#C9D6FF" strokeWidth="3" /><P c={C.leaf} d="M1396 520V482M1408 520V476M1420 520V486" /><P c={C.coral} d={blob(1396, 478, 9, 9, 6, 3) + blob(1409, 470, 10, 10, 6, 5) + blob(1421, 482, 9, 9, 6, 7)} /><P c={C.peri} d="M1394 504H1422L1418 528H1398Z" /><P c={C.wood2} d="M1386 528H1432V535H1386Z" />
    <P c="#8FB4FF" d="M1478 560H1552V640H1478Z" /><P c={C.butter} d="M1490 560h8v80h-8ZM1532 560h8v80h-8Z" /><P d="M1478 588H1552" /><P c={C.butter} d="M1509 582h12v12h-12Z" /><P d="M1515 594l4 8" /><P c="#fff" d="M1506 602L1528 600L1530 620L1508 622Z" /><P d="M1510 608l14 -1M1511 614l10 -1" strokeWidth="1.500" /><P c={C.lilac} d="M1486 560v-14h22v14ZM1484 546h26v-6h-26Z" /><Cordelia x={1430} y={640} s={1.120} />
    <P c={C.wood2} d="M1372 452h10v188h-10Z" />
    {/* the wings */}
    <rect x="1196" y="652" width="360" height="208" fill="#E6D8FF" /><P d="M1204 652V740M1214 652V740M1536 652V742M1546 652V742" stroke={C.wood2} strokeWidth="3" /><P c={C.wood} d="M1198 700h22v8h-22ZM1530 690h22v8h-22Z" /><P c={C.stone} d="M1420 662L1488 660L1492 726L1416 730Z" /><P d="M1428 652V662M1480 652V660M1432 672l48 46M1480 670l-46 50" strokeWidth="1.500" /><P c={C.coral} d="M1360 672h26v10h-26Z" /><circle cx="1373" cy="694" r="9" fill={C.butter} /><P d="M1373 652V672M1366 702l-8 10M1380 702l8 10M1373 704v12" />
    <P c={C.wood} d="M1278 780L1330 772V782L1278 790Z" /><P d="M1286 788V860M1322 782V860" strokeWidth="4" /><P c="#fff" d="M1282 778L1302 762L1306 776ZM1306 776L1302 762L1328 760L1326 772Z" /><P d="M1290 775l10 -8M1310 768l14 -2" strokeWidth="1.500" /><P d="M1308 773l16 -6" stroke={C.wine} strokeWidth="2.500" /><Lamp x={1336} y={776} />
    <P c={C.wood} d="M1290 860L1286 838H1334L1330 860Z" /><P d="M1288 846H1332M1298 838v22M1310 838v22M1322 838v22" strokeWidth="1.500" /><P c="#8FB4FF" d="M1296 838V824H1314V838Z" /><circle cx="1322" cy="832" r="8" fill={C.coral} /><P d="M1316 829q6 4 12 0M1328 830l12 -12" />
    <P c={N.red} d="M1360 826H1402L1396 860H1366Z" /><ellipse cx="1381" cy="826" rx="21" ry="5" fill="#FBE3B8" /><P d="M1360 826Q1381 796 1402 826" /><P c={C.leaf3} d="M1376 826L1388 794L1395 797L1386 827Z" />{range(4, i => <Dot key={i} x={1398 + i * 12} y={857 - i % 2 * 5} r={2.400} c="#B98A6B" />)}
    <P c="#fff" d="M1408 786H1534V796H1408Z" /><P d="M1418 796V860M1524 796V860" strokeWidth="5" /><P c={C.cream} d="M1420 786C1412 766 1444 762 1440 780V786Z" /><Dot x={1426} y={776} r={2.500} /><Dot x={1434} y={776} r={2.500} /><P c="#8FB4FF" d="M1448 780q12 -10 22 0l8 -6v12l-8 -6q-10 9 -22 0Z" /><Dot x={1454} y={779} r={1.400} /><P d="M1486 786V770M1490 788" stroke="none" /><P c="#7A5BD0" d={blob(1500, 786, 7, 3.500, 6, 3)} strokeWidth="1.500" /><P c={C.butter} d="M1512 786V770H1530V786ZM1530 774q7 4 0 8" />
    <P c={C.wood2} d="M1428 838H1514V846H1428Z" /><P c={C.leaf4} d="M1436 838v-12h16v12" /><circle cx="1484" cy="830" r="8" fill={C.butter} />
    <Mabel x={1236} y={860} s={1.120} />
    {/* stage door */}
    <rect x="1196" y="872" width="360" height="132" fill="#D6E5FF" /><P c={C.wood} d="M1204 902H1268V966H1204Z" /><P d="M1220 902v64M1236 902v64M1252 902v64M1204 918h64M1204 934h64M1204 950h64" /><P c="#fff" d="M1223 934l2 -14l10 1v13ZM1207 950v-9h11v9ZM1255 918v-10h9v10ZM1239 966v-11h11v11Z" strokeWidth="1.500" /><P c={C.lilac} d="M1226 924h8" strokeWidth="2" />
    <P c={C.wood2} d="M1282 960H1360V1004H1282Z" /><P c={C.wood} d="M1276 952H1366V962H1276Z" /><P c="#5E5A72" d="M1290 952v-8h6v-14h12v14h6v8Z" /><P d="M1288 930h28" strokeWidth="6" /><Doorman x={1394} y={1004} s={0.94} /><P c={C.leaf2} d="M1456 1004V894H1518V1004Z" /><P c="#D9F1FF" d="M1466 904H1508V938H1466Z" /><P d="M1487 904V938" /><circle cx="1508" cy="960" r="3.500" fill={C.butter} /><Dog x={1440} y={1004} s={0.7} flip /><P c={C.butter} d="M1530 900Q1528 886 1540 884T1550 900Z" /><P d="M1540 900v6" />
  </g>;
}
function Walls() {
  const line = 'M244 430V1010M437 430V1010M805 862V1010M1178 176V1010M1190 640V646M1562 250V1010M244 646H437M244 866H437M1178 446H1562M1178 646H1562M1178 866H1562M238 1007H1568';
  return <g><path d={line} stroke={INK} strokeWidth="13" strokeLinecap="butt" /><path d={line} stroke={C.coral} strokeWidth="9" strokeLinecap="butt" /><P c="#fff" d="M432 560H444V640H432ZM1172 752H1184V860H1172Z" strokeWidth="1.500" /><P c={C.leaf2} d="M1160 752H1176V860H1160Z" /><circle cx="1165" cy="808" r="2.500" fill={C.butter} /></g>;
}

const Walker = ({ x, y, s = 1, c, hat, flip, brolly }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeWidth={2 / s}><Limb d="M-3 -30L-10 -4M4 -30L13 -5" w={9} c="#4A4E6B" /><P d="M-17 0H-6M9 -1H21" strokeWidth="5" /><P c={c} d="M-14 -24C-14 -52 -8 -62 0 -62S14 -52 15 -24Z" /><circle cx="1" cy="-74" r="13" fill={C.skin} /><P c={hat} d="M-14 -78H17M-11 -78C-11 -96 13 -96 13 -78Z" /><Dot x={6} y={-73} r={1.700} /><P d="M7 -67q3 1 5 -1" />{brolly && <><P d="M12 -46V-112" strokeWidth="3" /><P c={brolly} d="M-26 -102C-20 -136 44 -136 50 -102q-9 -8 -19 0q-9 -8 -19 0q-9 -8 -19 0q-9 -8 -19 0Z" /></>}<Limb d="M0 -54Q10 -44 13 -42" w={8} c={c} /></g>;
const Tyre = ({ x, y, r = 19 }) => <><circle cx={x} cy={y} r={r} fill="#5E5A72" /><circle cx={x} cy={y} r={r * .5} fill="#fff" /></>;
const Post = ({ x }) => <g transform={`translate(${x} 1040)`}><P d="M0 0V-128" strokeWidth="7" /><P c="#5E5A72" d="M-9 0L-6 -18H6L9 0Z" /><P c={C.butter} d="M-12 -132L-9 -160H9L12 -132Z" /><P c="#5E5A72" d="M-13 -160L0 -174L13 -160Z" /></g>;
function Street() {
  return <g>
    <P c={N.pave} d="M-20 1010H1820V1060H-20Z" /><P d={range(30, i => `M${i * 64 - 10} 1010l-10 50`).join('')} strokeWidth="1.500" /><P c={N.road} d="M-20 1060H1820V1220H-20Z" /><P d="M-20 1066H1820" strokeWidth="1.500" /><P d="M-20 1140H1820" stroke="#fff" strokeWidth="5" strokeDasharray="44 34" />
    {/* the canopy over the front steps */}
    <P c={C.stone} d="M196 1010H250V1000H196ZM180 1022H260V1010H180Z" /><P c={N.red} d="M150 872H246V900H150Z" /><Swag x={150} y={900} w={96} n={4} h={9} c={C.butter} />{range(6, i => <circle key={i} cx={160 + i * 15} cy="886" r="4.500" fill={C.butter} strokeWidth="1.500" />)}<P d="M156 908V1010" strokeWidth="4" /><P c="#5E5A72" d="M206 1000V926Q222 910 238 926V1000Z" /><P d="M222 918V1000" />
    <Post x={100} /><Post x={1610} />
    {/* red bus */}
    <g transform="translate(480 1150)"><P c={C.coral} d="M-150 0V-104Q-150 -118 -136 -118H136Q150 -118 150 -104V0Z" /><P c={C.cream} d="M-150 -62H150V-50H-150Z" />{range(7, i => <g key={i}><rect x={-138 + i * 40} y="-106" width="32" height="32" rx="4" fill="#FFF0AE" /><rect x={-138 + i * 40} y="-44" width="32" height="26" rx="4" fill={i === 6 ? '#D9F1FF' : '#FFF0AE'} /></g>)}{[0, 2, 3, 5].map(i => <g key={i}><circle cx={-122 + i * 40} cy="-84" r="9" fill={C.skin} /><P c={HATS[i]} d={`M${-132 + i * 40} -86q10 -16 20 0Z`} /></g>)}<P c={C.butter} d="M140 -14h14v10h-14Z" /><Tyre x={-94} y={0} /><Tyre x={94} y={0} /></g>
    {/* taxi */}
    <g transform="translate(1160 1172)"><P c="#4A4E6B" d="M-84 0V-30L-52 -36L-40 -76H36Q46 -76 50 -36L82 -30V0Z" /><P c="#D9F1FF" d="M-38 -38L-30 -66H-2V-38ZM6 -38V-66H32L38 -38Z" /><P c={C.butter} d="M-14 -76v-10h22v10ZM-90 -24h12v10h-12Z" /><P d="M2 -36V-4M-24 -26h12" /><Tyre x={-48} y={0} r={17} /><Tyre x={50} y={0} r={17} /></g>
    {/* people who would like to know what has happened */}
    <Walker x={44} y={1050} c={C.leaf4} hat={C.wine} brolly={C.butter} /><Walker x={300} y={1054} s={0.52} c={C.lilac} hat="#4A4E6B" flip /><Walker x={680} y={1056} s={0.5} c="#FF9FC0" hat={C.leaf2} brolly="#8FB4FF" flip /><Walker x={900} y={1054} s={0.52} c={C.butter} hat="#5F7FC8" /><Walker x={1340} y={1054} s={0.52} c={C.coral} hat={C.butter} flip /><Walker x={1670} y={1050} c="#8FB4FF" hat={C.wood2} brolly={C.coral} flip /><Dog x={932} y={1054} s={0.6} />
    {/* flower stall */}
    <g transform="translate(1740 1046)"><P c={C.wood} d="M-34 -30H44V-20H-34Z" /><P d="M-28 -20V0M38 -20V0" strokeWidth="4" />{[[-22, C.coral], [-4, C.butter], [14, C.lilac], [32, '#FF9FC0']].map(([x, c], i) => <g key={x}><P c={C.leaf} d={`M${x - 6} -44L${x} -30L${x + 6} -44Z`} /><P c={c} d={blob(x, -50, 11, 10, 7, i + 2)} /></g>)}</g>
    <Pigeon x={840} y={1040} s={0.8} /><Pigeon x={806} y={1050} s={0.9} flip /><Pigeon x={1480} y={1046} s={0.9} /><Pigeon x={1516} y={1050} s={0.8} flip /><Pigeon x={1560} y={1044} s={0.8} /><Cat x={1420} y={1050} s={0.7} />
    <P c="#A9A4C4" d="M800 1186Q860 1170 930 1184T850 1204ZM1420 1140Q1470 1126 1540 1138T1470 1156Z" />
    {/* a cyclist with a baker's tray */}
    <g transform="translate(1560 1184)"><circle cx="-26" cy="-16" r="17" fill="none" strokeWidth="3" /><circle cx="30" cy="-16" r="17" fill="none" strokeWidth="3" /><P d="M-26 -16L-8 -42H20L30 -16M-8 -42L4 -16L20 -42" stroke={C.coral} strokeWidth="4" /><Limb d="M-6 -50L8 -32L4 -14" w={9} c="#5F7FC8" /><P c={C.leaf4} d="M-14 -48L-6 -80H8L8 -48Z" /><Limb d="M2 -74Q14 -56 24 -54" w={7} c={C.leaf4} /><circle cx="4" cy="-92" r="12" fill={C.skin} /><Dot x={9} y={-92} r={1.600} /><P c={C.wood} d="M-26 -108H36V-103H-26Z" /><P c={C.butter} d={blob(-10, -114, 10, 6, 7, 2) + blob(8, -114, 10, 6, 7, 4) + blob(25, -114, 9, 6, 7, 6)} /></g>
  </g>;
}
export const Estate = memo(function Estate() {
  return <svg className="estate" viewBox="0 0 1800 1200" width="1800" height="1200" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><Sky /><Shell /><Front /><House /><Stage /><Backstage /><Walls /><Street /></g></svg>;
});

/* The street outside, for the study and verdict screens. */
export const Vista = memo(function Vista() {
  const B = [[-10, 90, 120, '#B7A8EE'], [104, 120, 96, C.peri], [214, 96, 128, '#FFDCE6'], [324, 126, 100, '#B7A8EE'], [446, 90, 116, '#FFF0AE'], [832, 100, 112, C.peri], [940, 122, 92, '#FFDCE6'], [1072, 96, 130, '#B7A8EE'], [1176, 116, 104, '#D7F0C2'], [1300, 110, 122, C.lilac]];
  return <svg viewBox="0 0 1400 260" className="vista" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {B.map(([x, w, h, c], i) => <g key={x}><P c={c} d={`M${x} 226V${226 - h}H${x + w}V226Z`} /><P c={i % 2 ? C.coral : '#8FB4FF'} d={`M${x - 5} ${226 - h}L${x + 10} ${206 - h}H${x + w - 10}L${x + w + 5} ${226 - h}Z`} />{range(3, j => range(2, k => <Win key={j + '' + k} x={x + 12 + j * (w - 40) / 2} y={240 - h + k * 40} w={16} h={22} c={(i + j + k) % 3 ? C.butter : '#7F77C8'} />))}</g>)}
    {/* the theatre */}
    <g transform="translate(684 226)"><P c={N.wall} d="M-136 0V-112H136V0Z" /><P c={C.leaf4} d="M-70 -126C-70 -172 70 -172 70 -126Z" /><P c={C.butter} d="M-5 -160V-176H5V-160Z" /><P c={C.coral} d="M-148 -112H148V-128H-148Z" />{[-120, -84, 72, 108].map(x => <P key={x} c={C.cream} d={`M${x} 0V-100h14V0Z`} />)}{[-44, -8, 28].map(x => <P key={x} c={C.butter} d={`M${x} -66V-90q8 -10 16 0v24Z`} />)}<P c={N.red} d="M-66 -40H66V-56H-66Z" />{range(9, i => <circle key={i} cx={-56 + i * 14} cy="-48" r="4" fill={C.butter} strokeWidth="1.500" />)}{[-48, -14, 20].map(x => <P key={x} c="#5E5A72" d={`M${x} 0V-34h28V0ZM${x + 14} 0v-34`} />)}<P c="#fff" d="M-14 -126q14 7 28 0q2 20 -14 27q-16 -7 -14 -27Z" /><P d="M-6 -116h3M4 -116h3M-6 -109q6 5 12 0" /></g>
    <P c={N.pave} d="M-10 226H1410V270H-10Z" /><P d={range(24, i => `M${i * 62} 226l-9 40`).join('')} strokeWidth="1.500" />
    <Walker x={120} y={250} s={0.62} c={C.leaf4} hat={C.wine} brolly={C.butter} /><Walker x={410} y={248} s={0.62} c={C.lilac} hat="#4A4E6B" /><Dog x={452} y={250} s={0.7} /><Walker x={900} y={250} s={0.62} c="#FF9FC0" hat={C.leaf2} brolly="#8FB4FF" flip /><Walker x={1160} y={248} s={0.62} c={C.butter} hat="#5F7FC8" flip /><Pigeon x={560} y={250} s={0.8} /><Pigeon x={590} y={254} s={0.7} flip /><Cat x={1290} y={250} s={0.7} />
  </g></svg>;
});
/* A moon on strings, for the opening screen. */
export const StormPiece = memo(function StormPiece({ className }) {
  return <svg viewBox="1110 10 620 350" className={className} style={{ overflow: 'visible' }} aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">
    <P d="M1380 -60V70M1450 -60V70M1190 -60V190M1260 -60V180M1570 -60V170M1650 -60V180" strokeWidth="1.800" /><P c={C.wood2} d="M1160 -4H1690V8H1160Z" />
    <circle cx="1415" cy="150" r="84" fill={C.butter} /><P d="M1378 140q10 9 20 0M1430 140q10 9 20 0M1400 172q15 13 30 0" /><ellipse cx="1370" cy="162" rx="11" ry="7" fill="#FFB9A8" stroke="none" /><ellipse cx="1460" cy="162" rx="11" ry="7" fill="#FFB9A8" stroke="none" /><P d="M1356 102q8 -10 18 -8M1470 196q-8 10 -18 12" />
    <P c="#fff" d={blob(1226, 214, 82, 30, 12, 3) + blob(1610, 206, 80, 28, 12, 6)} />{[[1300, 70], [1540, 66], [1330, 262], [1500, 268], [1180, 120], [1680, 120]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><g className="twinkle" style={{ animationDelay: -i * .5 + 's' }}><Star r={i % 2 ? 15 : 20} c="#fff" /></g></g>)}
  </g></svg>;
});
