/* St Hild's College, Oxford, on a March night: the 1800 × 1200 map. No lettering anywhere in this file, by design.
   Library and lodge on the left, clock tower in the middle, rooms and Hall on the right, the garden wall beyond, the river in front. */
import React, { memo } from 'react';
import { INK, C, P, Limb, Dot, Pot, Cloud, Cone, Broad, Bush, Tuft, Star, blob, rng, range } from '../../art/kit.jsx';
import { Critter, Cat, Owl, Duck, Hedgehog, Fish } from '../../art/critters.jsx';
import { Vivian, Prudence, Dilys, Lionel, Mini4 } from './people.jsx';

const N = { sky: '#CBD8FF', far: '#AFC0F5', near: '#97A9E8', stone: '#FFEBC4', stone2: '#F2D49B', river: '#8FCBEF', river2: '#74B8E6' }, Cook = Mini4.Cook;
const COL = [C.coral, C.leaf4, C.butter, C.lilac, C.brook, C.wine, C.leaf, '#FF9FC0', '#fff'];
const Win = ({ x, y, w = 40, h = 62, c = C.butter }) => <><P c="#fff" d={`M${x - 5} ${y + h + 5}V${y + 14}Q${x - 5} ${y - 6} ${x + w / 2} ${y - 12}Q${x + w + 5} ${y - 6} ${x + w + 5} ${y + 14}V${y + h + 5}Z`} /><P c={c} d={`M${x} ${y + h}V${y + 14}Q${x} ${y} ${x + w / 2} ${y - 5}Q${x + w} ${y} ${x + w} ${y + 14}V${y + h}Z`} /><P d={`M${x + w / 2} ${y - 4}V${y + h}M${x} ${y + h * .5}h${w}`} /></>;
const Night = p => <Win c="#8DA2EA" {...p} />;
const Lamp = ({ x, y, c = C.butter }) => <g transform={`translate(${x} ${y})`}><P d="M0 0V-14M-8 0H8" strokeWidth="3" /><P c={c} d="M-13 -14L-7 -30H7L13 -14Z" /></g>;
const Tortoise = ({ c = C.leaf2, asleep, ...p }) => <Critter {...p}><P c={C.g3} d="M-18 0v-9h9v9ZM8 0v-9h9v9ZM18 -12Q22 -28 34 -26Q42 -22 38 -14Q30 -8 18 -6Z" /><P c={c} d="M-26 -7C-26 -36 24 -36 24 -7Z" /><P d="M-10 -7l4 -12h12l4 12M-6 -19l-6 -7M6 -19l6 -7" />{asleep ? <P d="M30 -20q3 3 6 0" /> : <Dot x={33} y={-20} r={1.700} />}<P d="M34 -14q3 0 4 -2" /></Critter>;
/* one shelf of books from x0 to x1 standing on y */
const Shelf = ({ x0, x1, y, h, seed }) => { const r = rng(seed), out = []; let x = x0 + 2, i = 0; while (x < x1 - 8) { const w = 7 + r() * 6, k = h * (.62 + r() * .3); if (r() > .06) out.push(<P key={i} c={COL[Math.floor(r() * 9)]} d={`M${x} ${y}v${-k}h${w}V${y}Z`} strokeWidth="1.500" />); x += w; i++; } return <>{out}</>; };
const Bike = ({ x, y, s = 1, c = C.coral, flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeWidth={2 / s}><circle cx="-32" cy="-20" r="20" strokeWidth="3" /><circle cx="32" cy="-20" r="20" strokeWidth="3" /><P d="M-32 -20L-14 -50H22L32 -20M-14 -50L0 -20L22 -50M0 -20H-32M22 -50L18 -62H8M-14 -50L-17 -58" stroke={INK} strokeWidth="6" /><P d="M-32 -20L-14 -50H22L32 -20M-14 -50L0 -20L22 -50M0 -20H-32" stroke={c} strokeWidth="3" /><P c="#5E5A72" d="M-28 -58h20q3 6 -6 6h-8Z" /><P c={C.wood} d="M24 -64h22l-4 18H28Z" /><P d="M26 -58h18M27 -52h16" strokeWidth="1.200" /></g>;

function Sky() {
  return <g>
    <rect x="-20" y="-20" width="1840" height="1100" fill={N.sky} stroke="none" />
    <circle cx="1470" cy="150" r="66" fill="#FFF6CF" /><P d="M1444 132q9 8 18 0M1482 132q9 8 18 0M1460 160q13 12 26 0" /><ellipse cx="1436" cy="150" rx="8" ry="5" fill="#FFC9B8" stroke="none" /><ellipse cx="1508" cy="150" rx="8" ry="5" fill="#FFC9B8" stroke="none" />
    {[[70, 90], [190, 200], [330, 80], [480, 170], [560, 60], [980, 80], [1120, 180], [1270, 70], [1640, 90], [1740, 240], [60, 330], [1330, 250]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><g className="twinkle" style={{ animationDelay: i * -.5 + 's' }}><Star r={7 + i % 3 * 3} c="#fff" /></g></g>)}
    <g className="drift slow"><Cloud x={250} y={140} s={1.200} seed={3} /><Cloud x={1160} y={120} s={1.100} seed={6} /></g>
    {/* dreaming spires, dreaming */}
    <P c={N.far} d="M-20 900V470H20L34 400L48 470H90V520H120L140 430L160 330L180 430L200 520H1560V500H1590L1606 420L1622 500H1650V440Q1650 396 1696 390V366V390Q1742 396 1742 440V500H1780L1794 430L1810 500V900Z" /><P d="M1650 440H1742M1696 366v-14M160 330v-14M34 400v-10M1606 420v-10M1666 440v60M1696 440v60M1726 440v60" />
    <P c={N.near} d="M-20 900V600H30V570L44 540L58 570V600H130V640H1500V620H1560V590H1580L1592 560L1604 590V620H1700V580H1760V620H1820V900Z" />
    {[[-4, 624], [76, 624], [1530, 650], [1624, 646], [1664, 646], [1716, 606], [1716, 660], [1776, 650]].map(([x, y], i) => <P key={i} c={i % 3 ? C.butter : '#7F8FD8'} d={`M${x} ${y + 24}v-18q9 -12 18 0v18Z`} />)}
    <Broad x={70} y={880} s={1.900} c={C.leaf4} c2={C.leaf3} seed={3} /><Cone x={1772} y={820} s={1.500} c={C.leaf4} seed={5} />
  </g>;
}
const Parapet = ({ x0, x1, y }) => { const n = Math.round((x1 - x0) / 34), w = (x1 - x0) / n; return <P c={N.stone2} d={`M${x0} ${y}` + range(n, () => `v-18h${w / 2}v18h${w / 2}`).join('') + `V${y + 16}H${x0}Z`} />; };
function Shell() {
  return <g>
    <P c="#8FB4FF" d="M118 424L156 346H630L664 424Z" /><P d="M150 402q10 9 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0M170 374q10 9 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" strokeWidth="1.500" />
    <P c={C.coral} d="M884 424L916 346H1386L1424 424Z" /><P d="M916 402q10 9 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0M936 374q10 9 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" strokeWidth="1.500" />
    {[[230, 330], [540, 330], [990, 330], [1290, 330]].map(([x, y]) => <P key={x} c={N.stone2} d={`M${x} ${y + 30}V${y - 34}h44V${y + 30}ZM${x - 5} ${y - 34}h54v-10h-54Z`} />)}<P c="#fff" d={blob(1022, 262, 15, 9, 7, 3) + blob(1048, 244, 20, 11, 8, 5)} />
    <P c={N.stone} d="M128 884V424H652V884ZM888 884V424H1412V884Z" /><Parapet x0={120} x1={660} y={428} /><Parapet x0={880} x1={1420} y={428} />
    {/* tower */}
    <P c={N.stone} d="M654 884V150H886V884Z" /><P c={N.stone2} d="M642 152V130H898V152Z" /><Parapet x0={646} x1={894} y={126} />{[656, 884].map(x => <P key={x} c={N.stone2} d={`M${x - 12} 112V70L${x} 34L${x + 12} 70V112Z`} />)}<P c="#8FB4FF" d="M700 108L770 24L840 108Z" /><circle cx="770" cy="20" r="9" fill={C.butter} />
    <circle cx="770" cy="222" r="62" fill={C.butter} /><circle cx="770" cy="222" r="51" fill="#fff" />{range(12, i => { const a = i / 6 * Math.PI, k = i % 3 ? 43 : 39; return <P key={i} d={`M${770 + Math.cos(a) * k} ${222 + Math.sin(a) * k}L${770 + Math.cos(a) * 47} ${222 + Math.sin(a) * 47}`} strokeWidth={i % 3 ? 2 : 4} />; })}<P d="M770 222L742 214M770 222L734 236" strokeWidth="5" /><circle cx="770" cy="222" r="5" fill={INK} /><Owl x={858} y={108} s={0.8} /><P c={N.stone2} d="M654 296H886V308H654Z" />
    <P c={C.leaf} d={blob(140, 846, 26, 40, 9, 3) + blob(132, 780, 20, 38, 9, 5) + blob(138, 716, 16, 32, 8, 7)} /><P c={C.leaf2} d={blob(1404, 850, 22, 36, 9, 4) + blob(1410, 790, 18, 34, 9, 6)} /><Cat x={450} y={346} s={0.8} />
  </g>;
}
function Library() {
  return <g>
    <rect x="142" y="446" width="498" height="194" fill="#FFF0D2" /><P c="#E8D3F7" d="M142 446H640V468Q390 494 142 468Z" />{range(9, i => <g key={i} transform={`translate(${176 + i * 54} ${460 + Math.sin(i / 8 * Math.PI) * 7})`}><Star r={6} /></g>)}
    {/* bookcases */}
    <P c={C.wood2} d="M150 500H214V640H150ZM300 500H364V640H300ZM470 484H632V640H470Z" />{[[156, 208, 3], [306, 358, 13]].map(([a, b, s]) => [536, 572, 608, 638].map((y, i) => <g key={a + '' + i}><rect x={a} y={y - 32} width={b - a} height="32" fill="#8A5A4A" /><Shelf x0={a} x1={b} y={y} h={30} seed={s + i} /></g>))}
    {[[476, 626, 23]].map(([a, b, s]) => [522, 560, 598, 636].map((y, i) => <g key={i}><rect x={a} y={y - 34} width={b - a} height="34" fill="#8A5A4A" /><Shelf x0={a} x1={i === 1 ? 526 : b} y={y} h={32} seed={s + i} />{i === 1 && <Shelf x0={570} x1={b} y={y} h={32} seed={40} />}</g>))}
    <g transform="rotate(-5 548 560)"><P c="#C9A8FF" d="M534 559V530H560V559Z" /><P c="#fff" d="M560 559V530L566 531V558Z" /><P d="M539 530V559M555 530V559" /></g>
    <P d="M452 640L486 482M468 640L502 482M455 624h16M459 604h16M463 584h16M468 564h16M472 544h16M476 524h16M481 504h16" stroke={INK} strokeWidth="5" /><P d="M452 640L486 482M468 640L502 482M455 624h16M459 604h16M463 584h16M468 564h16M472 544h16M476 524h16M481 504h16" stroke={C.wood} strokeWidth="2.500" />
    {/* the case */}
    <P c={C.wood2} d="M222 640L228 606H280L286 640Z" /><P c={C.wine} d="M224 606L230 584H278L284 606Z" /><P c="#fff" d="M240 602L243 588H265L268 602Z" stroke="none" opacity=".55" /><P d="M220 606V566H288V606ZM220 566L228 558H280L288 566" /><P d="M228 596l14 -24M238 600l10 -18" stroke="#fff" /><circle cx="254" cy="614" r="3.500" fill={C.butter} /><P d="M254 617v8" />
    {/* the reading desk */}
    <P c={C.wood} d="M370 594H446V603H370Z" /><P d="M378 603V640M438 603V640" strokeWidth="5" /><P c="#fff" d="M380 588Q392 580 402 588Q412 580 424 588V595Q412 589 402 595Q392 589 380 595Z" /><P d="M385 589q6 -3 12 0" strokeWidth="1.200" /><P d="M414 586l10 -12" stroke={C.butter} strokeWidth="3" /><Lamp x={436} y={594} c={C.leaf2} /><P c={C.wood2} d="M388 640V622h26v18M388 622V608" />
    <circle cx="414" cy="530" r="24" fill={C.brook} /><P c={C.leaf} d="M398 520q8 -12 18 -8q2 10 -6 12q-4 8 -12 -4ZM418 534q10 -6 16 0q-4 14 -12 14Z" /><P d="M394 510Q376 540 402 556M414 556v8M402 564h24" strokeWidth="3" />
  </g>;
}
function Lodge() {
  return <g>
    <rect x="142" y="652" width="248" height="218" fill="#CFE4DA" /><P c={C.wood} d="M280 672H376V734H280Z" />{range(10, i => { const x = 290 + i % 5 * 10, y = 684 + Math.floor(i / 5) * 24; return <g key={i}><circle cx={x} cy={y} r="3.500" fill={C.butter} strokeWidth="1.500" /><P d={`M${x} ${y + 3}v9h3`} strokeWidth="1.500" /></g>; })}<P c="#FFF9EA" d="M338 696L360 694L362 726L340 728Z" /><P d="M343 703h13M343 710h10M344 717h13" strokeWidth="1.500" /><circle cx="350" cy="695" r="2.500" fill={C.coral} />
    <P c={C.wood2} d="M280 812H384V870H280Z" /><P c={C.wood} d="M272 804H388V814H272Z" /><P d="M314 814V870M350 814V870" /><P c="#fff" d="M304 804L310 794L340 792L342 804Z" /><P d="M314 798h9M328 797h8M314 801h20" strokeWidth="1.200" /><P c={C.butter} d="M354 804q0 -12 10 -12t10 12ZM361 792q3 -5 6 0" /><P c={C.brook} d="M288 804v-11h11v11M299 796q5 2 0 5" />
    <Night x={160} y={690} w={36} h={54} /><P c={C.coral} d="M150 870V842h20v28" /><P d="M154 846l-3 -26M160 844V814M166 846l4 -24" strokeWidth="3" /><P d="M160 814q8 -10 10 2" /><circle cx="248" cy="704" r="15" fill="#fff" /><P d="M248 704H236M248 704L241 701" /><Prudence x={212} y={870} s={1.080} />
    {/* kitchens */}
    <rect x="402" y="652" width="238" height="218" fill="#FFE4C4" />{[[420, C.amber, 9], [448, C.coral, 12], [480, C.stone, 10], [510, C.amber, 13]].map(([x, c, r]) => <g key={x}><P d={`M${x} 652V680`} /><P c={c} d={`M${x - r} 680h${r * 2}v${r}q-${r} ${r} -${r * 2} 0Z`} /></g>)}<P c={C.wood2} d="M548 704H632V711H548Z" />{range(4, i => <P key={i} c={COL[i + 1]} d={`M${554 + i * 19} 704v-17h14v17ZM${552 + i * 19} 687h18v-5h-18Z`} />)}
    <P c="#5E5A72" d="M412 870V798H490V870Z" /><P c={C.amber} d="M424 824H462V850H424Z" /><P c={C.butter} d="M434 848q-3 -9 6 -16q9 8 4 16Z" /><P c={C.stone} d="M424 798V776H462V798ZM462 782h12" /><P d="M432 768q-5 -6 0 -12M448 768q-5 -6 0 -12" /><Cook x={520} y={870} s={0.940} />
    <P c={C.wood} d="M556 820H638V829H556Z" /><P d="M564 829V870M630 829V870" strokeWidth="5" /><P c="#FF9FC0" d="M572 820Q570 796 584 796Q590 786 598 796Q612 796 610 820Z" /><P d="M580 800V818M591 794V818M602 800V818" strokeWidth="1.500" /><P c={C.leaf} d={blob(624, 814, 9, 7, 7, 3)} />
  </g>;
}
const Cog = ({ x, y, r, n, c }) => <><P c={c} d={range(n * 2, i => { const a = i / n * Math.PI, b = (i + 1) / n * Math.PI, k = i % 2 ? r : r + 6; return `${i ? 'L' : 'M'}${x + Math.cos(a) * k} ${y + Math.sin(a) * k}L${x + Math.cos(b) * k} ${y + Math.sin(b) * k}`; }).join('') + 'Z'} /><circle cx={x} cy={y} r={r * .55} fill={N.stone} /><circle cx={x} cy={y} r="4" fill={INK} /><P d={`M${x - r * .5} ${y}h${r}M${x} ${y - r * .5}v${r}`} /></>;
function Tower() {
  return <g>
    <rect x="666" y="312" width="208" height="178" fill="#E6D8FF" /><P d="M770 312V352" strokeWidth="5" /><Cog x={786} y={382} r={32} n={12} c={C.amber} /><Cog x={842} y={404} r={18} n={8} c={C.coral} /><Cog x={738} y={360} r={16} n={8} c={C.leaf4} /><P d="M786 414V462" strokeWidth="4" /><circle cx="786" cy="468" r="13" fill={C.butter} /><P c={C.wood2} d="M826 490V448H866V490Z" /><P d="M826 462H866M846 430V448" />
    <P d="M708 402L724 392L740 402" /><P c={C.wood2} d="M700 404H748V462H700Z" /><P c="#5E5A72" d="M705 409H743V457H705Z" /><P d="M711 418h24M711 427h18M711 436h25M711 445h14" stroke="#fff" strokeWidth="2.500" />
    {/* ringing chamber */}
    <rect x="666" y="502" width="208" height="148" fill="#D7F0C2" /><P c={C.leaf2} d="M740 542C742 516 756 510 770 510S798 516 800 542L812 554H728Z" /><circle cx="770" cy="559" r="6" fill={C.butter} />{[[700, C.coral], [724, C.brook], [816, C.lilac], [840, C.coral]].map(([x, c]) => <g key={x}><P d={`M${x} 502V${x % 3 ? 612 : 602}`} strokeWidth="3" /><P c={c} d={`M${x - 5} 576h10v24h-10Z`} /></g>)}<P c={C.wood2} d="M674 650V628H728V650M812 650V628H866V650" /><P c={C.wood} d="M670 621H732V629H670ZM808 621H870V629H808Z" /><Cat x={770} y={650} s={0.8} />
    {/* the archway */}
    <P c={N.stone2} d="M666 662H874V872H666Z" /><P c={N.near} d="M690 872V760Q692 696 770 684Q848 696 850 760V872Z" /><P c={C.g1} d="M690 872V846Q770 828 850 846V872Z" /><g transform="translate(740 740)"><Star r={8} c="#fff" /></g><g transform="translate(806 762)"><Star r={6} c="#fff" /></g><Cone x={812} y={856} s={0.7} c={C.leaf4} seed={3} /><P d="M700 872V752M718 872V728M736 872V710M700 800H736M700 846H736" strokeWidth="4" /><P c={C.butter} d="M762 692h16l-3 22h-10Z" /><P d="M770 684V692" />
  </g>;
}
function Rooms() {
  return <g>
    {/* Dr. Ashby's rooms */}
    <rect x="900" y="446" width="244" height="194" fill="#FFDCE6" /><Night x={918} y={486} w={36} h={56} /><P c={C.leaf4} d="M908 470H932Q930 530 912 566H904ZM966 470H944Q946 530 962 566H972Z" /><P d="M902 470H976" strokeWidth="4" /><P c={C.wood} d="M1012 484H1130V492H1012Z" /><Shelf x0={1014} x1={1072} y={484} h={26} seed={5} />{range(6, i => <P key={i} c="#C9A8FF" d={`M${1078 + i * 8.500} 484v-25h8.500v25Z`} strokeWidth="1.500" />)}
    <P c={C.wood2} d="M1066 596H1136V640H1066Z" /><P c={C.wood} d="M1074 596V548Q1100 526 1126 548V596Z" /><circle cx="1100" cy="560" r="15" fill={C.cream} /><P d="M1090 554v12M1097 551v18M1104 551v18M1111 554v12" strokeWidth="1.500" /><circle cx="1088" cy="586" r="3.500" fill={C.butter} /><circle cx="1112" cy="586" r="3.500" fill={C.butter} />
    <P c={C.coral} d="M1016 640V612Q1010 582 1030 580H1048Q1062 582 1058 612V640Z" /><P c="#FBC1AE" d="M1012 622V606Q1022 602 1024 614H1050V628H1018Z" />{[[904, 618, C.wood], [904, 596, C.wood2]].map(([x, y, c]) => <P key={y} c={c} d={`M${x} ${y}h34v22h-34ZM${x} ${y + 7}h34`} />)}<P c="#C9A8FF" d="M908 596v-6h26v6ZM906 590v-6h26v6Z" /><Vivian x={980} y={640} s={1.080} />
    <P c={N.stone2} d="M1144 446H1158V640H1144Z" />
    {/* the guest room */}
    <rect x="1158" y="446" width="242" height="194" fill="#D9F1FF" /><P d={range(9, i => `M${1172 + i * 27} 446V640`).join('')} stroke="#C2E3F7" strokeWidth="6" /><Night x={1178} y={486} w={34} h={56} /><P c="#fff" d="M1278 476H1322V514H1278Z" /><P c={C.leaf} d={blob(1300, 494, 13, 10, 7, 3)} /><P c={C.wood} d="M1290 594H1392V603H1290Z" /><P d="M1298 603V640M1384 603V640" strokeWidth="5" /><P c="#fff" d="M1312 594L1318 580L1346 579L1343 594Z" /><P d="M1321 585h18M1319 589h14" strokeWidth="1.200" />
    <P c="#5E5A72" d="M1356 594V586H1386V594Z" /><P d="M1370 586V556L1358 542" strokeWidth="4" /><P c="#8C6FE0" d="M1340 552L1350 530L1372 540L1362 560Z" /><P d="M1342 562l-6 10M1350 566l-3 11M1335 556l-9 6" stroke="#8C6FE0" /><P c={C.lilac} d="M1298 594v-10h3v-5h6v5h3v10Z" /><P c={C.wood2} d="M1160 640V612H1200V640ZM1172 612v-6h16v6" /><Lionel x={1236} y={640} s={1.060} />
    <P c={C.butter} d="M1262 640q-2 -24 14 -24h10q12 0 12 24Z" />
  </g>;
}
const Diner = ({ x, y, c, h, gown, look = 1 }) => <g transform={`translate(${x} ${y})`}><P c={gown || c} d="M-19 34C-19 6 -12 0 0 0S19 6 19 34Z" /><P c={c} d="M-7 1L0 12L7 1Z" /><circle cx="0" cy="-13" r="13" fill={C.skin} /><P c={h} d="M-14 -10C-18 -34 18 -34 14 -10Q10 -20 2 -20Q-10 -20 -14 -10Z" /><Dot x={-3 + look * 2} y={-12} r={1.600} /><Dot x={5 + look * 2} y={-12} r={1.600} /><P d={`M${look * 2} -6q2 2 4 0`} /></g>;
function Hall() {
  return <g>
    <rect x="900" y="652" width="500" height="218" fill="#FFF0AE" /><P c={C.wood} d="M900 652H1400V676Q1300 690 1276 724Q1250 690 1150 684Q1050 690 1024 724Q1000 690 900 676Z" />{range(17, i => <P key={i} d={`M${914 + i * 29} 780V870`} strokeWidth="1.500" />)}<P c={C.wood} d="M900 772H1400V780H900Z" />
    {[[926, '#8E6FB8'], [1062, C.wine], [1322, C.leaf2]].map(([x, c], i) => <g key={x}><P c={C.butter} d={`M${x} 700H${x + 48}V762H${x}Z`} /><P c="#C6D4F7" d={`M${x + 6} 706H${x + 42}V756H${x + 6}Z`} /><P c={c} d={`M${x + 9} 756Q${x + 10} 736 ${x + 24} 736T${x + 39} 756Z`} /><circle cx={x + 24} cy="726" r="9" fill={C.skin} /><P c={['#C9C6DA', '#8A5A4A', C.amber][i]} d={`M${x + 14} 728q-1 -14 10 -14t10 14q-10 -10 -20 0Z`} /></g>)}
    <P c="#8DA2EA" d="M1164 768V712Q1166 694 1196 688Q1226 694 1228 712V768Z" /><P c={C.coral} d="M1164 768V730H1196V768Z" /><P c={C.butter} d="M1196 768V730H1228V768Z" /><P c={C.leaf} d="M1180 720L1196 700L1212 720L1196 740Z" /><P d="M1196 690V768M1164 730H1228" />
    <Diner x={960} y={800} c={C.brook} h="#8A5A4A" /><Diner x={1024} y={798} c={C.coral} h="#5A4036" gown="#4A4870" look={-1} /><Diner x={1130} y={798} c="#fff" h="#C9C6DA" gown="#8E3B4A" /><Diner x={1208} y={800} c={C.butter} h={C.amber} look={-1} /><Diner x={1286} y={798} c={C.leaf} h="#3B2B33" gown="#4A4870" /><Diner x={1352} y={800} c={C.lilac} h="#D9603F" look={-1} />
    <P c="#fff" d="M916 830H1384V852H916Z" /><P d="M916 844q9 8 18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0" strokeWidth="1.500" /><P d="M940 852V870M1360 852V870" strokeWidth="6" />
    {[992, 1168, 1320].map(x => <g key={x}><P c="#fff" d={`M${x - 3} 830v-16h6v16`} /><Dot x={x} y={808} r={3.500} c={C.amber} /></g>)}{[[950, C.coral], [1074, C.leaf], [1244, C.butter]].map(([x, c]) => <P key={x} c={c} d={`M${x - 15} 830q2 -14 15 -14t15 14Z`} />)}<P c="#8FB4FF" d="M1100 826q12 -9 22 0l8 -6v12l-8 -5q-10 8 -22 -1Z" /><P d="M1360 830v-14h12v14" />
  </g>;
}
function Walls() {
  const l = 'M135 430V877M646 430V877M396 646V877M660 308V877M880 308V877M894 430V877M1406 430V877M129 646H652M129 877H1412M888 646H1412M660 496H880M660 656H880';
  return <g><path d={l} stroke={INK} strokeWidth="14" strokeLinecap="butt" /><path d={l} stroke={N.stone2} strokeWidth="10" strokeLinecap="butt" /></g>;
}
function Garden() {
  const r = rng(9);
  return <g>
    <P c={C.g2} d="M-20 874H1820V1040H-20Z" /><P c={C.g3} d="M-20 884H1820V900H-20Z" stroke="none" /><P c={N.stone} d="M700 884H840L880 1040H660Z" /><P d="M694 910H848M684 950H856M672 996H868M770 884V910M740 910V950M806 910V950M770 950V996M730 996V1040M812 996V1040" strokeWidth="1.500" />
    {/* the garden wall, with spikes and one stocking */}
    <P c={C.coral} d="M1424 780H1820V884H1424Z" /><P d={[806, 832, 858].map(y => `M1424 ${y}H1820`).join('') + range(8, i => `M${1450 + i * 52} 780v26M${1476 + i * 52} 806v26M${1450 + i * 52} 832v26M${1476 + i * 52} 858v26`).join('')} strokeWidth="1.500" /><P c={N.stone2} d="M1416 768H1820V782H1416Z" /><P d={range(15, i => `M${1436 + i * 26} 768v-18M${1431 + i * 26} 757l5 -9l5 9`).join('')} strokeWidth="3" />
    <P c="#8C88A6" d="M1656 742H1674V770Q1674 778 1682 780L1696 784Q1700 794 1688 795H1668Q1656 794 1656 780Z" /><P d="M1656 749h18" stroke="#fff" /><P c={C.leaf2} d={blob(1770, 780, 40, 24, 11, 4)} />
    <Bike x={1494} y={888} s={1.050} c={C.brook} /><Dilys x={1572} y={884} s={1.080} />
    <P c={C.wood} d="M1690 852H1790V860H1690ZM1696 860V888M1784 860V888M1690 836H1790V844H1690ZM1696 836V860M1784 836V860" strokeWidth="2.500" /><Hedgehog x={1730} y={908} s={0.9} />
    {/* the Spring Stakes, now over */}
    <P c={C.g1} d="M180 922H610Q640 926 640 956T610 990H180Q150 988 150 956T180 922Z" /><P d="M170 945H622M170 967H622" stroke="#fff" strokeWidth="3" strokeDasharray="14 10" /><P d="M566 926V988" stroke="#fff" strokeWidth="6" /><P d="M566 922V872M566 990V940" strokeWidth="3" /><P c="#fff" d="M566 872H606V896H566Z" /><P c={INK} d="M566 872h10v8h-10ZM586 872h10v8h-10ZM576 880h10v8h-10ZM596 880h10v8h-10ZM566 888h10v8h-10ZM586 888h10v8h-10Z" stroke="none" />
    <Tortoise x={606} y={948} s={0.85} c={C.coral} /><Tortoise x={470} y={970} s={0.85} c={C.leaf2} /><Tortoise x={214} y={992} s={0.85} c={C.lilac} flip asleep /><P c={C.leaf} d={blob(662, 962, 13, 10, 8, 3)} /><P d="M656 958q6 6 12 0" />
    {/* daffodils and crocuses */}
    {[[60, 960], [100, 990], [130, 940], [930, 940], [964, 960], [1000, 936], [1036, 962], [1300, 940], [1334, 966], [1640, 966], [1700, 984]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><P d="M0 0V-22" /><P c={C.leaf} d="M0 0Q-10 -8 -8 -20Q0 -12 0 0Q10 -8 8 -20Q0 -12 0 0Z" /><P c={C.butter} d={blob(0, -28, 9, 9, 6, 3)} /><circle cx="0" cy="-28" r="3.500" fill={C.amber} strokeWidth="1.500" /></g>)}{[[1080, 976], [1100, 966], [1120, 980], [1420, 960], [1444, 974], [1770, 960]].map(([x, y]) => <P key={x} c={C.lilac} d={`M${x - 6} ${y - 12}l3 4l3 -7l3 7l3 -4q3 12 -6 14q-9 -2 -6 -14ZM${x} ${y + 2}v9`} />)}
    {range(26, i => { const x = r() * 1780 + 10, y = 926 + r() * 84; return x > 140 && x < 890 ? null : <Tuft key={i} x={x} y={y} s={0.9} />; })}
    {/* magnolia */}
    <P d="M1220 1000Q1216 960 1222 930M1220 962Q1196 940 1190 922M1221 950Q1244 936 1252 916" stroke={C.bark2} strokeWidth="7" />{[[1186, 914], [1206, 926], [1222, 916], [1244, 926], [1258, 908], [1200, 900], [1236, 902]].map(([x, y]) => <P key={x} c="#FFD0E0" d={`M${x} ${y + 8}q-11 -5 -7 -18l7 6l7 -6q4 13 -7 18Z`} />)}
    <Bush x={24} y={904} w={90} h={36} c={C.leaf2} seed={3} /><Bush x={1460} y={1010} w={90} h={34} c={C.leaf} seed={6} />
  </g>;
}
const wave = (y, off) => `M${-off} ${y}` + range(24, () => 'q22 -11 44 -3t44 3').join('');
const Punt = ({ x, y, c, children }) => <g transform={`translate(${x} ${y})`}><g className="bob">{children}<P c={c} d="M-116 -20L-100 6H100L118 -20Z" /><P d="M-108 -10H110" /></g></g>;
function River() {
  return <g>
    <P c={C.wood} d="M-20 1030H1820V1050H-20Z" /><P d={range(38, i => `M${i * 48} 1030v20`).join('')} strokeWidth="1.500" /><rect x="-20" y="1050" width="1840" height="60" fill={N.river} stroke="none" /><P c={N.river} d={wave(1070, 20) + 'V1240H-20Z'} />
    {/* late punts */}
    <Punt x={420} y={1124} c={C.leaf2}><P c={C.butter} d="M-70 -20V-44Q-54 -52 -46 -44V-20Z" /><Diner x={-22} y={-42} c={C.coral} h="#5A4036" /><Diner x={36} y={-42} c={C.lilac} h={C.amber} look={-1} /><P c={C.wood} d="M58 -20v-14h24v14" /></Punt>
    <Punt x={1240} y={1138} c={C.coral}><P d="M-84 20L-104 -150" stroke={INK} strokeWidth="6" /><P d="M-84 18L-104 -148" stroke={C.wood} strokeWidth="3" /><Limb d="M-72 -56L-76 -22M-60 -56L-56 -22" w={9} c="#fff" /><P c="#fff" d="M-82 -54V-90Q-66 -100 -50 -90V-54Z" /><P c={C.butter} d="M-82 -76H-50V-68H-82Z" /><Limb d="M-78 -88L-94 -78" w={7} c="#fff" /><circle cx="-66" cy="-108" r="13" fill={C.skin} /><P c={C.butter} d="M-88 -112H-44V-117H-54V-126H-78V-117H-88Z" /><Dot x={-60} y={-106} r={1.600} /><P d="M-62 -101h5" /><Diner x={30} y={-42} c={C.brook} h="#3B2B33" look={-1} /><Lamp x={74} y={-20} /></Punt>
    <P c={N.river2} d={wave(1140, 60) + 'V1240H-60Z'} /><P d={range(13, i => `M${40 + i * 144} ${1094 + i % 3 * 8}q11 -8 22 0t22 0M${10 + i * 150} ${1168 + i % 2 * 12}q11 -8 22 0t22 0`).join('')} stroke="#fff" strokeWidth="3.500" />
    <Duck x={730} y={1106} /><Duck x={784} y={1112} s={0.8} /><Duck x={822} y={1112} s={0.6} /><Duck x={850} y={1112} s={0.6} /><P d="M700 1112q11 -8 22 0t22 0t22 0t22 0t22 0t22 0t22 0" stroke="#fff" strokeWidth="3.500" />
    <g transform="translate(1600 1120)"><P c="#fff" d="M-44 -8C-40 18 34 18 42 -8C30 -24 14 -14 4 -26C-10 -40 -36 -30 -44 -8Z" /><P c="#fff" d="M26 -10C48 -28 16 -58 34 -74C44 -82 58 -76 58 -64L48 -62C42 -44 62 -24 42 -6Z" /><P c={C.amber} d="M57 -70l16 6l-16 4Z" /><Dot x={50} y={-69} /><P d="M-30 -10Q-10 -22 10 -8" /></g>
    <Fish x={180} y={1174} s={1.200} /><Fish x={980} y={1178} s={1.200} c={C.butter} flip /><P c={C.leaf} d={range(6, i => `M${1720 + i * 14} 1200Q${1712 + i * 16} 1140 ${1716 + i * 17} ${1090 + i % 3 * 18}Q${1726 + i * 15} 1150 ${1730 + i * 14} 1200Z`).join('')} />{[1716, 1767].map(x => <P key={x} c={C.wood2} d={`M${x - 5} 1112v-28q5 -7 10 0v28Z`} />)}
  </g>;
}
export const Estate = memo(function Estate() {
  return <svg className="estate" viewBox="0 0 1800 1200" width="1800" height="1200" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><Sky /><Shell /><Library /><Lodge /><Tower /><Rooms /><Hall /><Walls /><Garden /><River /></g></svg>;
});

/* The river and the college, for the study and verdict screens. */
export const Vista = memo(function Vista() {
  const spire = (x, h, w = 26) => `M${x} 196V${196 - h * .55}L${x + w / 2} ${196 - h}L${x + w} ${196 - h * .55}V196Z`;
  return <svg viewBox="0 0 1400 260" className="vista" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <P c="#B9C8F8" d={spire(60, 90) + spire(170, 112, 34) + spire(300, 84) + spire(410, 98) + spire(1000, 92) + spire(1180, 116, 34) + spire(1320, 86)} /><P c="#B9C8F8" d="M1050 196V130Q1050 96 1090 92T1130 130V196ZM-10 196V150H60V196ZM196 196V146H300V196ZM324 196V156H410V196ZM1210 196V150H1320V196Z" />
    <P c={C.g2} d="M-10 190Q340 176 700 186T1410 188V226H-10Z" />
    <P c={N.stone} d="M520 196V124H900V196Z" /><P c="#8FB4FF" d="M508 124L530 98H662V124ZM912 124L890 98H738V124Z" />{[540, 574, 608, 782, 816, 850].map(x => <P key={x} c={C.butter} d={`M${x} 166v-22q10 -12 20 0v22Z`} />)}<P c={N.stone} d="M656 196V58H744V196Z" /><P c={N.stone2} d="M650 60v-12h12v6h12v-6h12v6h12v-6h12v6h12v-6h12v6h12v-6h12v12Z" /><circle cx="700" cy="92" r="20" fill="#fff" /><P d="M700 92l-9 -3M700 92l-12 5M700 75v3M700 106v3M683 92h3M714 92h3" /><P c="#5E5A72" d="M680 196V158Q700 134 720 158V196Z" />
    <Cone x={470} y={200} s={0.8} c={C.leaf4} seed={3} /><Cone x={948} y={200} s={0.8} c={C.leaf} seed={5} /><Bush x={250} y={202} w={80} h={26} c={C.leaf} seed={2} /><Bush x={1260} y={204} w={90} h={28} c={C.leaf2} seed={4} /><Tortoise x={810} y={208} s={0.6} c={C.coral} /><Tortoise x={600} y={210} s={0.6} />
    <P c={N.river} d={'M-20 226' + range(17, () => 'q22 -9 44 -2t44 2').join('') + 'V280H-20Z'} /><P d={range(11, i => `M${40 + i * 128} ${242 + i % 2 * 7}q10 -7 20 0t20 0`).join('')} stroke="#fff" strokeWidth="3.500" />
    <g transform="translate(330 238) scale(.62)" strokeWidth="3"><P d="M-84 20L-104 -130" stroke={C.wood} strokeWidth="5" /><Diner x={-20} y={-42} c={C.brook} h="#3B2B33" /><Diner x={40} y={-42} c={C.coral} h={C.amber} look={-1} /><P c={C.leaf2} d="M-116 -20L-100 6H100L118 -20Z" /></g><Duck x={1080} y={240} s={0.8} /><Duck x={1112} y={242} s={0.5} /><Duck x={1132} y={242} s={0.5} />
  </g></svg>;
});
/* A learned moon, for the opening screen. */
export const StormPiece = memo(function StormPiece({ className }) {
  return <svg viewBox="1110 10 620 350" className={className} style={{ overflow: 'visible' }} aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="1430" cy="180" r="96" fill="#FFF6CF" /><circle cx="1398" cy="178" r="20" /><circle cx="1462" cy="178" r="20" /><P d="M1418 176q12 -8 24 0" /><Dot x={1400} y={180} r={4} /><Dot x={1464} y={180} r={4} /><P d="M1412 222q18 14 36 0" /><ellipse cx="1376" cy="210" rx="11" ry="7" fill="#FFC9B8" stroke="none" /><ellipse cx="1484" cy="210" rx="11" ry="7" fill="#FFC9B8" stroke="none" />
    <g transform="rotate(-6 1430 96)"><P c="#4A4870" d="M1372 92V122Q1430 146 1488 122V92Z" /><P c="#5F5C8C" d="M1316 84L1430 46L1544 84L1430 122Z" /><P d="M1430 84L1524 96V134" stroke={C.amber} strokeWidth="4" /><P c={C.butter} d="M1517 132h14l3 26h-20Z" /></g>
    <Cloud x={1256} y={236} s={1.200} seed={3} /><Cloud x={1616} y={252} s={1.200} seed={6} />{[[1230, 90], [1300, 160], [1610, 80], [1670, 170], [1560, 200], [1180, 180]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><g className="twinkle" style={{ animationDelay: -i * .5 + 's' }}><Star r={i % 2 ? 13 : 19} c="#fff" /></g></g>)}
  </g></svg>;
});
