/* Castle Drumnaldie on New Year's Eve: the 1800 × 1200 map. No lettering anywhere in this file, by design.
   Castle on the left, cut open; the courtyard with its one line of prints; the tower on the right; the lane in front.
   Between the castle and the tower nothing may mark the snow except that line: no animals, no people, no extra shadows. */
import React, { memo } from 'react';
import { INK, C, P, Limb, Dot, Star, Cloud, Pot, blob, rng, range } from '../../art/kit.jsx';
import { Critter, Cat, Owl, Bunny } from '../../art/critters.jsx';
import { Hamish, Astrid, Ignatius, Ishbel } from './people.jsx';

const N = { sky: '#8C93CF', far: '#B4BCE8', mid: '#CBD3F3', snow: '#F7FAFF', shade: '#DCE6FA', wall: '#B9B2D6', wall2: '#A59CC8', roof: '#6E7AB8', gold: '#FFE08A' };
const COL = [C.coral, C.leaf4, C.butter, C.lilac, C.brook, C.wine, C.leaf, '#FF9FC0'];
const Pine = ({ x, y, s = 1, c = '#4F9C86' }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}><P c={C.wood2} d="M-6 0V-18H6V0Z" />{[0, 1, 2].map(i => <g key={i}><P c={c} d={`M${-40 + i * 9} ${-16 - i * 30}Q0 ${-4 - i * 30} ${40 - i * 9} ${-16 - i * 30}L0 ${-70 - i * 28}Z`} /><P c="#fff" d={`M0 ${-70 - i * 28}L${-17 + i * 3} ${-45 - i * 29}Q${-8 + i} ${-50 - i * 29} -2 ${-42 - i * 29}Q6 ${-52 - i * 29} ${17 - i * 3} ${-45 - i * 29}Z`} /></g>)}</g>;
/* one boot print, toes to the right */
export const Boot = ({ x, y, r = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeWidth={1.600 / s}><P c="#A9BBE6" d="M-14 -4Q-14 -6 -8 -6L-5 -4L2 -6Q15 -8 15 0T2 6L-5 4L-8 6Q-14 6 -14 4Z" /><P c="#7F95CF" d="M4 -5Q14 -6 14 0T4 5Z" stroke="none" /></g>;
const Win = ({ x, y, w = 30, h = 46, c = N.gold }) => <P c={c} d={`M${x} ${y}V${y - h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y}ZM${x + w / 2} ${y}V${y - h}M${x} ${y - h * .45}H${x + w}`} />;
const Battle = ({ x1, x2, y, c }) => { const n = Math.round((x2 - x1) / 34), w = (x2 - x1) / n; return <><P c={c} d={`M${x1} ${y + 22}V${y}` + range(n, i => `H${x1 + i * w + w * .55}V${y + 11}H${x1 + (i + 1) * w}${i < n - 1 ? `V${y}` : ''}`).join('') + `V${y + 22}Z`} />{range(n, i => <P key={i} c="#fff" d={`M${x1 + i * w - 2} ${y + 1}q${w * .28} -13 ${w * .6} 0Z`} />)}</>; };
const Guest = ({ x, y, s = 1, c, skirt, hair = '#8A5A4A', flip, hat }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeWidth={2 / s}>{skirt ? <P c={c} d="M-11 -56C-12 -40 -20 -14 -23 -2H23C20 -14 12 -40 11 -56Z" /> : <><Limb d="M-5 -32L-6 -4M5 -32L7 -4" w={9} c="#3E3A58" /><P c={c} d="M-14 -28C-14 -54 -8 -62 0 -62S14 -54 14 -28Z" /></>}<circle cx="0" cy="-73" r="13" fill={C.skin} /><P c={hair} d="M-14 -68C-18 -92 16 -94 14 -76Q2 -80 -5 -74Q-5 -66 -14 -68Z" />{hat && <P c={hat} d="M-12 -82L2 -108L13 -83Z" />}<Dot x={6} y={-72} r={1.700} /><P d="M6 -65q3 2 5 -1" /><Limb d="M2 -52Q12 -44 20 -50" w={7} c={skirt ? C.skin : c} /></g>;

function Sky() {
  const r = rng(9);
  return <g><rect x="-20" y="-20" width="1840" height="760" fill={N.sky} stroke="none" />
    {/* northern lights, in flat bands */}
    {[['#9FD8C8', 0], ['#B9E8CF', 34], ['#F3C6E0', 66]].map(([c, d]) => <path key={c} d={`M-20 ${230 + d}C200 ${80 + d} 380 ${280 + d} 640 ${150 + d}S1120 ${60 + d} 1360 ${190 + d}S1680 ${150 + d} 1820 ${90 + d}V${128 + d}C1680 ${188 + d} 1560 ${240 + d} 1360 ${228 + d}S900 ${120 + d} 640 ${190 + d}S200 ${126 + d} -20 ${272 + d}Z`} fill={c} stroke="none" opacity=".75" />)}
    {range(46, i => { const x = r() * 1800, y = r() * 330; return <g key={i} transform={`translate(${x} ${y})`}><g className={i % 3 ? '' : 'twinkle'} style={{ animationDelay: -r() * 3 + 's' }}>{i % 4 ? <Dot x={0} y={0} r={2.200} c="#fff" /> : <Star r={9} c="#FFF6CF" />}</g></g>; })}
    <circle cx="1230" cy="130" r="46" fill="#FFF3C4" /><P d="M1214 116q8 -8 16 0M1236 146q8 -8 16 0M1206 142q5 -5 10 0" stroke="#E6D08E" />
    <P c={N.far} d="M-20 640V380L120 270L230 350L360 240L520 380L760 300L980 400L1180 280L1330 380L1500 250L1660 350L1820 270V720H-20Z" /><P c="#fff" d="M120 270L76 305L104 300L122 316L140 298L170 306ZM360 240L306 284L340 280L360 300L384 280L412 286ZM1180 280L1132 312L1160 308L1182 324L1200 306L1228 316ZM1500 250L1448 292L1480 288L1502 308L1524 286L1552 282Z" />
    <P c={N.mid} d="M-20 720V560Q200 470 500 540T1100 540T1500 520T1820 540V900H-20Z" />{[[1230, 640, .8], [1290, 628, 1], [1352, 640, .75], [1690, 640, .9], [1750, 630, 1.100], [30, 650, 1], [1668, 660, .6]].map(([x, y, s]) => <Pine key={x} x={x} y={y} s={s} />)}
    <g transform="translate(1410 676) scale(.62)"><P c="#C98F74" d="M-26 0V-34H-20V0ZM20 0V-34H26V0ZM-12 0V-30H-7V0ZM10 0V-30H15V0Z" /><P c="#C98F74" d="M-32 -28Q-34 -54 -10 -54H18Q34 -52 32 -28Q0 -20 -32 -28Z" /><P c="#C98F74" d="M-24 -48L-36 -82L-54 -80Q-64 -90 -50 -96L-34 -98Q-20 -88 -8 -52Z" /><P d="M-36 -98Q-42 -118 -34 -130M-40 -114L-52 -124M-30 -98Q-22 -112 -24 -126M-25 -112L-12 -122" strokeWidth="4" /><Dot x={-44} y={-90} r={2} /><P c="#fff" d="M28 -50q12 -4 8 12Z" /></g>
  </g>;
}
function Ground() { return <g><P c={N.snow} d="M-20 1220V680Q40 660 90 690V880H1190Q1180 720 1260 690T1480 700T1820 680V1220Z" /></g>; }
function Shell() {
  return <g>
    <P c={N.wall} d="M70 872V420H1180V872Z" /><P c={N.wall2} d="M70 872V330H-4V872Z" /><Battle x1={-14} x2={80} y={312} c={N.wall2} />
    {/* turrets */}
    {[[150, 250, 64], [1096, 220, 74]].map(([x, t, w]) => <g key={x}><P c={N.wall2} d={`M${x - w} 424V${t + 70}H${x + w}V424Z`} /><P c={N.roof} d={`M${x - w - 14} ${t + 74}L${x} ${t - 70}L${x + w + 14} ${t + 74}Z`} /><P c="#fff" d={`M${x} ${t - 70}L${x - w * .62} ${t + 18}Q${x - w * .4} ${t + 4} ${x - w * .2} ${t + 20}Q${x} ${t + 2} ${x + w * .22} ${t + 18}Q${x + w * .4} ${t + 4} ${x + w * .62} ${t + 18}Z`} /><Win x={x - 15} y={t + 134} /><P d={`M${x} ${t - 70}v-22`} strokeWidth="3" /></g>)}
    <P c={TAR} d="M1096 128h42l-10 10l10 10h-42Z" />
    <P c={N.wall} d="M230 424V360H1010V424Z" /><Battle x1={222} x2={1018} y={344} c={N.wall} />{[300, 420, 540, 660, 780, 900].map(x => <Win key={x} x={x} y={414} w={24} h={36} />)}
    <P c="#fff" d="M60 424Q80 404 120 414T230 412T400 414T620 412T820 414T1010 412T1190 424V436H60Z" />
    <P d="M20 420h20M24 520h22M10 620h20M30 700h22M14 790h20" strokeWidth="1.500" />
    <Cat x={480} y={346} s={.8} /><Owl x={700} y={346} s={.7} />
  </g>;
}
const TAR = '#3F9A6B';
function Gallery() {
  return <g><rect x="92" y="448" width="350" height="176" fill="#FFDCE6" /><P c={C.wood2} d="M92 584H442V592H92ZM92 560H442V566H92Z" opacity="0" />
    {/* the piper's ancestors, and the pipes with a nest in them */}
    {[[262, C.leaf3]].map(([x, c], i) => <g key={x} transform={`translate(${x - 22} 462)`}><P c={C.butter} d="M0 0H44V56H0Z" /><P c={c} d="M5 5H39V51H5Z" /><P c={TAR} d="M10 51Q12 36 22 36T34 51Z" /><circle cx="22" cy="26" r="9" fill={C.skin} /><P c={i ? '#C9C6DA' : '#8A4A32'} d="M13 26Q12 42 22 42T31 26Q22 34 13 26Z" /></g>)}
    <g transform="translate(74 0)"><P d="M330 458v10" /><P c={C.wine} d="M314 470Q346 458 350 482Q340 498 316 490Q306 480 314 470Z" /><P d="M316 472L302 454M326 468L320 448M338 468L338 448M348 486l12 12" strokeWidth="5" /><P c={C.butter} d="M318 466q14 -10 26 0q-12 8 -26 0Z" /></g>
    {/* gramophone behind its curtain */}
    <P c={C.wood2} d="M126 624V588H218V624Z" /><P c={C.wood} d="M134 588V572H210V588Z" /><P c={INK} d="M150 572q22 -8 44 0Z" /><circle cx="172" cy="569" r="3" fill={C.coral} /><P d="M196 570Q206 560 196 546" strokeWidth="5" /><P c={C.butter} d="M198 552L176 536Q170 504 204 500Q236 506 232 536Z" /><ellipse cx="204" cy="518" rx="29" ry="18" fill={C.amber} /><circle cx="204" cy="520" r="6" fill={C.wood2} />
    <P c="#B2455E" d="M96 452H170Q150 500 158 560Q140 540 128 624H96Z" /><P d="M116 452Q112 540 108 620M138 452Q130 520 130 580" stroke="#7F2C42" /><P d="M92 454H240" strokeWidth="5" />
    <Hamish x={338} y={624} s={1.080} /><Pot x={418} y={624} s={1.100} /><P c={C.leaf2} d={blob(418, 582, 17, 20, 9, 3)} />
  </g>;
}
function Study() {
  return <g><rect x="454" y="448" width="306" height="176" fill="#D7F0C2" />
    <P c={C.wood2} d="M470 624V470H534V624Z" />{[500, 532, 564, 596].map((y, k) => <g key={y}><P d={`M474 ${y}H530`} />{range(6, i => <P key={i} c={COL[(i + k * 3) % 8]} d={`M${476 + i * 9} ${y}v-${20 + (i + k) % 3 * 3}h8v${20 + (i + k) % 3 * 3}Z`} strokeWidth="1.300" />)}</g>)}
    <P c={C.butter} d="M610 462H680V516H610Z" /><P c={N.mid} d="M616 468H674V510H616Z" /><P c={N.wall2} d="M630 510v-22h8v-8h14v8h8v22Z" /><P c="#fff" d="M616 510q28 -8 58 0Z" />
    <P c={C.wood2} d="M556 588H696V624H686V604H566V624H556Z" /><P c={C.wood} d="M548 578H704V590H548Z" /><P c={C.wood} d="M640 590h42v16h-46Z" /><P d="M660 606l10 14" stroke={C.stone} strokeWidth="5" /><P c="#fff" d="M590 578L594 568H634L630 578Z" /><circle cx="603" cy="566" r="8" fill="#D9F1FF" /><circle cx="621" cy="566" r="8" fill="#D9F1FF" /><P d="M611 565q1 -2 2 0M629 563l8 -6" strokeWidth="3" />
    <P d="M664 578v-22" strokeWidth="4" /><P c={C.leaf} d="M648 558q16 -24 32 0Z" /><P c={C.wine} d="M716 624V560Q716 546 734 546T752 560V624Z" /><P d="M716 592H752" />
  </g>;
}
function Library() {
  return <g><rect x="772" y="448" width="386" height="176" fill="#FFF0AE" />
    <P c={C.wood2} d="M780 624V462H838V624ZM918 556V462H966V556Z" />{[492, 524, 556, 588, 620].map((y, k) => range(k < 3 ? 2 : 1, j => { const x = j ? 920 : 783, n = j ? 5 : 6; return <g key={y + '' + j}><P d={`M${x} ${y}h${n * 9}`} />{range(n, i => <P key={i} c={COL[(i * 3 + k + j) % 8]} d={`M${x + i * 9} ${y}v-${18 + (i + k) % 3 * 3}h8.500v${18 + (i + k) % 3 * 3}Z`} strokeWidth="1.300" />)}</g>; }))}
    {/* window, star, sill, notebook */}
    <P c="#fff" d="M1066 468H1146V572H1066Z" /><P c={N.sky} d="M1073 475H1139V565H1073Z" /><P c={N.snow} d="M1073 565V546Q1106 536 1139 548V565Z" /><P d="M1106 475V565M1073 520H1139" stroke="#fff" strokeWidth="5" /><g transform="translate(1122 496)"><Star r={9} c="#FFF6CF" /></g><P c={C.wood} d="M1058 572H1154V582H1058Z" /><P c={C.leaf4} d="M1082 570L1092 548L1126 552L1120 572Z" /><P c="#fff" d="M1094 552L1121 555L1116 568L1088 566Z" /><P d="M1097 557l18 2M1095 562l16 2" strokeWidth="1.300" /><P d="M1128 570l10 -18" stroke={C.coral} strokeWidth="4" />
    {/* the bear */}
    <P c="#A8795A" d={blob(806, 606, 1, 1, 5, 1)} opacity="0" /><Ignatius x={868} y={624} s={1.060} /><Astrid x={1010} y={624} s={1.060} />
    <P c={C.coral} d="M1066 624V604H1148V624ZM1076 604V590H1138V604Z" />
  </g>;
}
function Kitchen() {
  return <g><rect x="92" y="648" width="302" height="212" fill="#FFE1C4" /><P c={C.wood2} d="M104 860V736H170V860Z" /><P d="M126 736V860M148 736V860M104 770H170M104 830H170" strokeWidth="1.500" /><circle cx="160" cy="802" r="4" fill={C.butter} />
    <P c={C.wood} d="M180 860V818H224V860M180 818L176 776M224 818" /><P c={C.wood} d="M176 812H228V820H176Z" /><P d="M180 820V860M224 820V860M178 812V764M178 780H178" strokeWidth="4" />
    <P c="#5E5A72" d="M286 860V744H386V860Z" /><P c={C.amber} d="M300 844V792Q336 772 372 792V844Z" /><P c={C.butter} d="M320 844q-4 -24 16 -36q20 14 16 36Z" /><P c="#8C88A6" d="M278 734H392V746H278Z" /><P c={C.coral} d="M300 734V712H336V734ZM296 712H340" /><P c={C.stone} d="M350 734v-14h26v14M376 722l12 -6" /><P d="M310 704q-5 -6 0 -12M324 704q-5 -6 0 -12" />
    <P d="M196 680H276" strokeWidth="4" />{[[206, C.coral], [232, C.leaf4], [258, C.butter]].map(([x, c]) => <g key={x}><P d={`M${x} 680v8`} /><circle cx={x} cy="700" r="12" fill={c} /></g>)}
    <g transform="translate(258 860)"><P c="#B9A2E8" d="M-16 -56C-20 -36 -25 -14 -26 0H26C25 -14 20 -36 16 -56Z" /><P c="#fff" d="M-12 -44H12L17 -8Q0 -2 -17 -8Z" /><circle cx="0" cy="-70" r="15" fill={C.skin} /><P c="#fff" d={blob(0, -86, 17, 10, 8, 3)} /><Dot x={-5} y={-70} r={1.700} /><Dot x={6} y={-70} r={1.700} /><P d="M-4 -62q4 3 8 0" /><Limb d="M12 -48Q24 -40 20 -30" w={8} c="#B9A2E8" /><Limb d="M-12 -48Q-24 -40 -16 -30" w={8} c="#B9A2E8" /><P c="#fff" d="M-26 -28H30V-23H-26Z" /><P c="#5A3E36" d="M-16 -28q2 -18 18 -18t18 18Z" /></g>
  </g>;
}
function Ballroom() {
  return <g><rect x="406" y="648" width="520" height="212" fill="#E4DAFB" /><P c={C.wood} d="M406 836H926V860H406Z" /><P d={range(13, i => `M${420 + i * 42} 836l-8 24`).join('')} strokeWidth="1.300" />
    <P d={'M406 660Q450 690 494 660T582 660T670 660T758 660T846 660T926 660'} stroke={C.leaf2} strokeWidth="9" />{range(7, i => <circle key={i} cx={450 + i * 74} cy={674 - i % 2 * 8} r="6" fill={COL[i]} />)}
    {[[452, 764], [890, 764]].map(([x]) => <Win key={x} x={x - 18} y={772} w={36} h={72} c={N.sky} />)}
    {/* the piano */}
    <P c="#4A4566" d="M512 860V764H666V860Z" /><P c="#6B6490" d="M502 754H676V768H502Z" /><P c="#6B6490" d="M522 776H656V792H522Z" /><P c="#fff" d="M504 800H674V814H504Z" /><P d={range(20, i => `M${512 + i * 8} 800V814`).join('')} strokeWidth="1.200" /><P d={range(13, i => `M${516 + i * 12} 800v7`).join('')} strokeWidth="4" strokeLinecap="butt" /><P c="#4A4566" d="M498 814H680V824H498Z" />
    <P c="#fff" d="M536 752Q556 738 576 750Q596 738 616 752V722Q596 710 576 722Q556 710 536 722Z" /><P d="M576 722V750M546 728h20M546 735h18M586 728h20M586 735h16" strokeWidth="1.300" /><Dot x={556} y={741} /><Dot x={598} y={742} /><P c={C.butter} d="M640 754v-8h16v8Z" /><P c="#fff" d="M645 746v-18h6v18Z" /><P c={C.amber} d="M648 712q7 8 0 13q-7 -5 0 -13Z" /><P c={C.wine} d="M592 860V846H644V860M588 838H648V847H588Z" />
    <Guest x={440} y={858} c={C.coral} skirt hair={C.amber} hat={C.butter} /><Guest x={486} y={858} c="#4A5A9A" flip /><Ishbel x={756} y={860} s={1.080} /><Guest x={826} y={858} c={C.leaf4} hat={C.coral} hair="#C9C6DA" flip /><Guest x={868} y={858} c="#FF9FC0" skirt hat={C.brook} hair="#3B2B33" flip /><Guest x={908} y={858} c={C.wine} hat={C.butter} hair="#3B2B33" flip />
  </g>;
}
function Hall() {
  return <g><rect x="938" y="648" width="220" height="212" fill="#CDEBFF" /><P c={C.wine} d="M946 848H1150V860H946Z" />
    <P c={C.wood} d="M1016 680H1108V694H1016Z" /><P d="M1030 694v8M1062 694v8M1094 694v8" strokeWidth="4" /><P d="M1062 702v14" /><circle cx="1062" cy="720" r="6" fill={C.butter} /><P d="M1062 726v19" stroke={C.amber} strokeWidth="4" /><P c={C.amber} d="M1063 736h8v8h-8Z" strokeWidth="1" /><P c={TAR} d="M1024 704q-12 30 -6 56h22q4 -28 -8 -56Z" />
    <g transform="translate(974 700)"><P c={C.wood} d="M-16 26Q-20 -12 0 -16T16 26Q0 38 -16 26Z" /><P c="#A8795A" d="M-9 8Q-14 -18 0 -18T9 8Q6 24 0 24T-9 8Z" /><P d="M-6 -16Q-26 -28 -24 -46M-18 -32L-30 -36M6 -16Q26 -28 24 -46M18 -32L30 -36" strokeWidth="4" /><Dot x={-4} y={0} /><Dot x={4} y={0} /><circle cx="0" cy="17" r="4" fill={C.coral} /></g>
    {/* the boots */}
    <P c={C.brook} d={blob(1078, 856, 46, 4, 9, 4)} strokeWidth="1.500" />{[1052, 1084].map(x => <g key={x}><P c="#8A5A4A" d={`M${x - 11} 846V808H${x + 9}V832Q${x + 24} 832 ${x + 24} 848H${x - 11}Z`} /><P d={`M${x - 12} 849H${x + 25}`} strokeWidth="4" /><P c="#fff" d={`M${x - 8} 808l3 -10l6 5l7 -4v9Z`} /></g>)}
    <P c={C.wood2} d="M954 846V792H1016V846M948 784H1022V793H948Z" /><P c={C.coral} d="M972 784V766H998V784Z" /><P d="M979 766l-4 -16M986 766v-20M992 766l5 -15" stroke={C.leaf2} strokeWidth="3" />{[975, 986, 997].map((x, i) => <circle key={x} cx={x} cy={748 - i % 2 * 5} r="6" fill={i % 2 ? '#fff' : C.coral} />)}
    <P c={C.wood2} d="M1124 860V726Q1124 706 1158 704V860Z" /><circle cx="1132" cy="792" r="4" fill={C.butter} />
  </g>;
}
function Walls() { const l = 'M84 440V872M448 448V632M766 448V632M400 640V866M932 640V866M1166 440V872M84 636H1166M76 868H1176M84 440H1166'; return <g><path d={l} stroke={INK} strokeWidth="14" strokeLinecap="butt" /><path d={l} stroke="#FFF8E8" strokeWidth="10" strokeLinecap="butt" /></g>; }
function Tower() {
  return <g><P c={N.wall2} d="M1454 884V400H1636V884Q1545 896 1454 884Z" /><Battle x1={1438} x2={1652} y={372} c={N.wall2} /><P c={N.roof} d="M1462 374L1545 236L1628 374Z" /><P c="#fff" d="M1545 236L1498 314Q1510 302 1522 316Q1534 300 1546 316Q1560 300 1572 316Q1582 304 1592 314Z" /><P d="M1545 236v-26" strokeWidth="3" /><P c={C.butter} d="M1533 210h24l-12 -12Z" />
    <Win x={1530} y={500} c="#5D66A6" /><P d="M1476 440h22M1590 470h24M1480 560h20M1598 580h20M1478 860h18M1600 850h20" strokeWidth="1.500" />
    <P c="#FFE9C9" d="M1482 804V640Q1545 590 1608 640V804Z" /><P c={C.wood2} d="M1482 804H1608V816H1482Z" /><P c="#fff" d="M1514 804L1520 742H1570L1576 804Z" /><P c={C.wine} d="M1508 742Q1502 722 1520 724Q1545 734 1570 724Q1588 722 1582 742Z" /><circle cx="1510" cy="728" r="3.500" fill={C.butter} /><circle cx="1580" cy="728" r="3.500" fill={C.butter} /><P d="M1545 612v28" /><P c={C.butter} d="M1535 656l10 -16l10 16Z" /><circle cx="1545" cy="660" r="4" fill="#fff" />
    {/* the door, broken down */}
    <P c="#3E3A58" d="M1454 884V828Q1454 820 1462 820H1490V888Z" /><P c={C.wood2} d="M1462 886L1444 826L1456 822L1478 886Z" /><Critter x={1620} y={372}><P c="#6B6480" d="M-14 0C-18 -18 -8 -24 2 -22C8 -30 18 -26 16 -16L26 -12L14 -10C12 0 0 4 -14 0Z" /><Dot x={10} y={-20} r={1.500} c="#fff" /></Critter>
  </g>;
}
function Court() {
  /* eleven short steps, and not quite straight */
  return <g><P d="M1190 980Q1320 968 1440 984M1700 940Q1750 932 1796 940" stroke={N.shade} strokeWidth="5" />{range(12, i => <Boot key={i} x={1200 + i * 21.500} y={914 + (i % 2 ? 11 : -5) + Math.sin(i * .9) * 6} r={Math.sin(i * 1.700) * 9} s={.86} />)}</g>;
}
function Front() {
  const r = rng(31);
  return <g>
    <P c={N.shade} d="M-20 888Q60 872 84 882H1176Q1010 906 700 896T-20 912Z" stroke="none" />
    {range(16, i => { const x = 20 + r() * 1040, y = 924 + r() * 110; return <P key={i} d={`M${x} ${y}q14 -7 28 0`} stroke={N.shade} strokeWidth="4" />; })}
    {/* kitchen garden: the angel, and the way to it from the back door */}
    <P d="M130 896Q150 940 226 956" stroke="#BECBEE" strokeWidth="15" strokeDasharray="2 20" /><g transform="translate(330 972) rotate(-8) scale(.86)"><P c="#C3D1F2" d="M-16 -22Q-76 -62 -92 -14Q-84 34 -18 16L-44 74Q0 92 44 74L18 16Q84 34 92 -14Q76 -62 16 -22Z" /><circle cx="0" cy="-38" r="21" fill="#C3D1F2" /><P d="M-18 -28Q-34 -10 -28 18M18 -28Q34 -10 28 18" stroke="#8FA3DA" strokeWidth="6" /><P d="M-74 -22Q-60 -4 -30 2M74 -22Q60 -4 30 2M-22 62Q0 70 22 62" stroke="#8FA3DA" /></g>
    {/* snowman, built before the storm */}
    <g transform="translate(560 1030)"><circle cx="0" cy="-26" r="38" fill="#fff" /><circle cx="0" cy="-82" r="28" fill="#fff" /><P c={C.coral} d="M4 -84l28 6l-28 4Z" /><Dot x={-8} y={-90} r={3} /><Dot x={10} y={-90} r={3} /><P d="M-6 -70q8 6 16 0" /><P c={TAR} d="M-26 -62Q0 -50 26 -62V-52Q0 -40 -26 -52ZM14 -54l8 30h-12l-6 -28Z" /><P d="M-34 -40l-30 -18M-52 -51l-2 -12M34 -40l28 -22" strokeWidth="4" /><P c="#3E3A58" d="M-26 -104H26V-110H-26ZM-17 -110V-136H17V-110Z" /><P c="#fff" d="M-17 -136q17 -14 34 0Z" /></g>
    <Pine x={690} y={1040} s={1.100} /><Pine x={770} y={1052} s={.8} c="#67B09A" /><Pine x={40} y={1060} s={1.300} /><Pine x={930} y={1044} s={.9} /><Bunny x={850} y={1044} s={.8} />
    {/* garden wall and the lane */}
    <P c={N.wall2} d="M-20 1086V1054H1060V1086ZM1560 1086V1054H1820V1086Z" /><P c="#fff" d={'M-20 1054' + range(18, i => `q30 -16 60 0`).join('') + 'V1060H-20ZM1560 1054' + range(5, () => 'q26 -16 52 0').join('') + 'V1060H1560Z'} /><P d={range(16, i => `M${20 + i * 66} 1062v10M${52 + i * 66} 1074v10`).join('')} strokeWidth="1.500" />{[1060, 1560].map(x => <g key={x}><P c={N.wall} d={`M${x - 18} 1092V1020H${x + 18}V1092Z`} /><P c="#fff" d={`M${x - 24} 1020q24 -24 48 0Z`} /></g>)}
    <P c="#E6EDFC" d="M-20 1092H1820V1220H-20Z" /><P d="M-20 1124Q500 1112 900 1126T1820 1120M-20 1184Q600 1172 1000 1186T1820 1178" stroke="#BECBEE" strokeWidth="5" />
    {/* first-footers with lanterns, pony and sledge */}
    <g transform="translate(300 1170)"><P d="M-150 0H40Q60 0 60 -16M-130 0V-24M10 0V-24" strokeWidth="5" /><P c={C.coral} d="M-150 -24H30L44 -52Q30 -58 24 -44H-150Z" /><P c={C.wood} d="M-136 -44h40v-32h-40ZM-88 -44v-22h30v22Z" /><P c={TAR} d="M-46 -44C-46 -78 -38 -84 -28 -84S-10 -78 -10 -44Z" /><circle cx="-28" cy="-97" r="13" fill={C.skin} /><P c={C.wine} d="M-43 -100Q-28 -126 -13 -100Z" /><Dot x={-22} y={-96} r={1.700} /><P d="M-16 -64Q80 -70 130 -62M44 -24H110" strokeWidth="2.500" /><P c="#D9B48F" d="M104 0V-36H114V0ZM122 0V-34H131V0ZM164 0V-36H174V0ZM182 0V-34H191V0Z" /><P c="#D9B48F" d="M98 -30Q94 -66 124 -66H170Q196 -66 194 -30Q146 -18 98 -30Z" /><P c="#D9B48F" d="M172 -60L190 -96L212 -94Q226 -96 222 -84L208 -76L196 -50Z" /><P c="#FFF1D6" d="M190 -98Q176 -96 166 -66Q178 -66 190 -80ZM98 -58q-18 6 -14 36q12 -8 16 -24Z" /><Dot x={207} y={-88} r={2.200} /><P c={C.wine} d="M120 -66H166V-40H120Z" /></g>
    {[[1120, C.coral, 1], [1180, '#4A5A9A', 1.100], [1240, C.leaf2, .8], [1650, C.lilac, 1]].map(([x, c, s], i) => <g key={x}><Guest x={x} y={1168} s={s} c={c} hair={['#8A5A4A', '#3B2B33', C.amber, '#C9C6DA'][i]} hat={[C.butter, C.wine, '#fff', TAR][i]} flip={i === 3} /><P d={`M${x + (i === 3 ? -20 : 20) * s} ${1168 - 50 * s}v6`} /><P c={C.butter} d={`M${x + (i === 3 ? -28 : 12) * s} ${1168 - 43 * s}h${16 * s}v${18 * s}h${-16 * s}Z`} /></g>)}
    <g transform="translate(1740 1172)"><P c="#fff" d="M-18 -20q-8 -4 -6 -12M-16 0V-20H8V0H2V-9H-10V0Z" /><P c="#fff" d="M4 -16V-36H18Q28 -34 28 -27H18V-14Z" /><P c={C.wood2} d="M5 -36Q-3 -32 0 -20Q8 -22 10 -34Z" /><Dot x={17} y={-30} r={1.500} /><Dot x={27} y={-29} r={2} /></g>
  </g>;
}
export const Estate = memo(function Estate() {
  return <svg className="estate" viewBox="0 0 1800 1200" width="1800" height="1200" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><Sky /><Ground /><Shell /><Gallery /><Study /><Library /><Kitchen /><Ballroom /><Hall /><Walls /><Front /><Tower /><Court /></g></svg>;
});

/* The castle from the lane, for the study and verdict screens. */
export const Vista = memo(function Vista() {
  return <svg viewBox="0 0 1400 260" className="vista" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <P c={N.far} d="M-10 270V150L90 90L190 150L300 100L430 160L1010 150L1110 92L1220 150L1310 96L1410 140V270Z" /><P c="#fff" d="M90 90L62 107L82 105L92 114L104 104L118 106ZM1110 92L1080 110L1102 107L1112 117L1124 106L1136 108Z" />
    {[[40, 214, .7], [110, 218, .9], [250, 216, .8], [330, 220, .6], [1030, 220, .6], [1120, 216, .9], [1270, 218, .8], [1350, 214, .7]].map(([x, y, s]) => <Pine key={x} x={x} y={y} s={s} />)}
    <P c={N.wall} d="M500 222V130H800V222Z" /><Battle x1={494} x2={806} y={118} c={N.wall} />{[[500, 84], [800, 76]].map(([x, t]) => <g key={x}><P c={N.wall2} d={`M${x - 26} 222V${t + 36}H${x + 26}V222Z`} /><P c={N.roof} d={`M${x - 33} ${t + 38}L${x} ${t - 14}L${x + 33} ${t + 38}Z`} /><P c="#fff" d={`M${x} ${t - 14}l-17 26q8 -6 12 1q5 -8 10 0q5 -7 12 -1Z`} /><Win x={x - 8} y={t + 72} w={16} h={25} /></g>)}{[540, 585, 690, 735].map(x => <Win key={x} x={x} y={176} w={22} h={32} />)}<P c={C.wood2} d="M632 222V190Q650 174 668 190V222Z" />
    <P c={N.wall2} d="M912 222V110H970V222Z" /><Battle x1={906} x2={976} y={98} c={N.wall2} /><P c={N.roof} d="M914 98L941 60L968 98Z" /><P c="#3E3A58" d="M932 222V200Q941 192 950 200V222Z" />
    <P c={N.snow} d="M-10 224Q300 212 700 220T1410 218V270H-10Z" />{range(9, i => <Boot key={i} x={830 + i * 11} y={232 + i % 2 * 5} s={.36} />)}<P d="M60 246Q200 238 330 246M1060 244Q1200 236 1330 246" stroke={N.shade} strokeWidth="4" />
    <g transform="translate(420 246) scale(.5)"><circle cx="0" cy="-26" r="36" fill="#fff" strokeWidth="4" /><circle cx="0" cy="-80" r="26" fill="#fff" strokeWidth="4" /><P c={C.coral} d="M4 -82l26 6l-26 4Z" strokeWidth="3" /><Dot x={-6} y={-88} r={3} /><Dot x={10} y={-88} r={3} /><P c="#3E3A58" d="M-24 -102H24V-108H-24ZM-16 -108V-132H16V-108Z" strokeWidth="4" /></g>
  </g></svg>;
});
/* The quaich, for the opening screen. */
export const StormPiece = memo(function StormPiece({ className }) {
  return <svg viewBox="1110 10 620 350" className={className} style={{ overflow: 'visible' }} aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">
    <P c={C.wine} d="M1244 334C1214 290 1252 272 1300 284H1540C1590 272 1626 290 1598 334Z" /><circle cx="1238" cy="290" r="9" fill={C.butter} /><circle cx="1604" cy="290" r="9" fill={C.butter} />
    <P c="#C9CEE8" d="M1310 142L1216 126Q1196 128 1200 148Q1204 164 1226 168L1318 188ZM1530 142L1624 126Q1644 128 1640 148Q1636 164 1614 168L1522 188Z" /><P d="M1226 142l60 12M1614 142l-60 12" stroke="#8F97C4" strokeWidth="4" />
    <P c="#E6E9F6" d="M1302 128H1538C1540 214 1490 256 1420 256S1300 214 1302 128Z" /><ellipse cx="1420" cy="128" rx="118" ry="24" fill="#AEB6DC" /><P d="M1312 176Q1420 212 1528 176" stroke="#8F97C4" strokeWidth="4" />{range(7, i => <circle key={i} cx={1342 + i * 26} cy={200 + Math.sin(i / 6 * Math.PI) * 10} r="6" fill={i % 2 ? TAR : C.coral} />)}<P c="#C9CEE8" d="M1384 254H1456L1470 288H1370Z" /><P d="M1326 150Q1330 196 1356 222" stroke="#fff" strokeWidth="7" />
    {range(6, i => <Boot key={i} x={1180 + i * 92} y={[60, 84, 50, 78, 46, 70][i]} r={-4} s={1.700} />)}
    {[[1176, 220], [1670, 220], [1566, 42]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><g className="twinkle" style={{ animationDelay: -i * .5 + 's' }}><Star r={i % 2 ? 15 : 20} c="#fff" /></g></g>)}
  </g></svg>;
});
