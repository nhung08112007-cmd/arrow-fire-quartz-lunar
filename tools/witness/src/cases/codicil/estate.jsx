/* Briarwood Hall: the 1800 × 1200 map. No lettering anywhere in this file, by design. */
import React, { memo } from 'react';
import { INK, C, P, Limb, Dot, Cone, Broad, Bush, Fern, Tuft, Daisy, Allium, Shroom, Stone, Pot, Cloud, Drop, blob, scallops, rng, range } from '../../art/kit.jsx';
import { Eleanor, Croft, Arthur, Clara, Alistair, Constable } from './people.jsx';

const Critter = ({ x, y, s = 1, flip, children }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeWidth={2 / s}><g className="critter">{children}</g></g>;

const Sheep = p => <Critter {...p}><P d="M-9 -4V4M-3 -4V5M6 -4V5M11 -4V4" /><P c="#fff" d={blob(0, -13, 19, 12, 10, 5)} /><P c="#6B5E70" d="M14 -22C22 -26 30 -20 28 -13C26 -6 17 -8 14 -14Z" /><P c="#6B5E70" d="M15 -21l-6 -1l5 5" /><Dot x={22} y={-17} r={1.500} c="#fff" /></Critter>;
const Bunny = p => <Critter {...p}><P c="#fff" d="M-7 -34C-14 -56 -4 -58 -3 -36M3 -36C4 -58 14 -54 7 -34" /><P c="#fff" d="M-12 0C-18 -14 -12 -20 -10 -22C-16 -40 14 -40 11 -22C16 -16 18 -10 13 0Z" /><circle cx="-14" cy="-6" r="5" fill="#fff" /><Dot x={-4} y={-27} r={1.700} /><Dot x={6} y={-27} r={1.700} /><P d="M-1 -22l2 1.500l2 -1.500M-3 -8q4 -3 6 2M-6 0q4 -5 8 0" /><ellipse cx="-8" cy="-22" rx="3" ry="2" fill="#FFB9A8" stroke="none" /><ellipse cx="9" cy="-22" rx="3" ry="2" fill="#FFB9A8" stroke="none" /></Critter>;
const Owl = p => <Critter {...p}><P c={C.wood2} d="M-15 -34L-13 -46L-5 -40H5L13 -46L15 -34C22 -10 12 0 0 0C-12 0 -22 -10 -15 -34Z" /><P c={C.cream} d="M-9 -20Q0 -26 9 -20C12 -6 6 -3 0 -3C-6 -3 -12 -6 -9 -20Z" /><circle cx="-7" cy="-31" r="7" fill="#fff" /><circle cx="7" cy="-31" r="7" fill="#fff" /><Dot x={-6} y={-31} r={2.600} /><Dot x={6} y={-31} r={2.600} /><P c={C.butter} d="M-2.500 -27H2.500L0 -22Z" /><P d="M-5 -14l2 2l2 -2M1 -14l2 2l2 -2M-2 -9l2 2l2 -2M-16 -22q-3 8 1 15M16 -22q3 8 -1 15M-5 0v4M-2 0v4M3 0v4M6 0v4" /></Critter>;
const Squirrel = p => <Critter {...p}><P c={C.coral} d="M-8 0C-30 2 -34 -24 -20 -32C-10 -36 -6 -26 -14 -22C-18 -16 -10 -12 -6 -8Z" /><P c={C.coral} d="M-8 0C-12 -14 -2 -20 2 -20C-2 -32 16 -34 18 -24C20 -18 14 -16 11 -16C14 -8 12 -2 8 0Z" /><P c={C.coral} d="M3 -28l1 -7l5 5" /><Dot x={11} y={-24} r={1.600} /><P c={C.wood2} d="M14 -14c6 0 7 8 1 9c-5 0 -6 -8 -1 -9Z" /><P d="M6 -12l7 2" /></Critter>;
const Duck = p => <Critter {...p}><P c="#fff" d="M-18 -8C-14 2 14 4 16 -8C14 -14 8 -12 6 -14C8 -30 -10 -30 -8 -14C-10 -10 -16 -12 -18 -8Z" transform="scale(-1 1)" /><P c={C.butter} d="M9 -21l8 1l-8 4Z" /><Dot x={4} y={-21} r={1.500} /><P d="M-9 -6q5 4 9 0" /></Critter>;
const Hedgehog = p => <Critter {...p}><P c="#B98A6B" d={scallops([[-17, 0], [-19, -7], [-14, -14], [-6, -18], [3, -16], [9, -9], [10, 0]], false) + 'Z'} /><P c={C.skin} d="M8 -10C14 -10 18 -5 22 -3C20 1 12 0 9 0Z" /><Dot x={14} y={-5} r={1.400} /><Dot x={22} y={-3} r={1.800} /><P d="M-10 -10l2 3M-3 -12l2 3M-9 -4l2 2M0 -5l2 2M-10 0v3M5 0v3" /></Critter>;
const Cat = p => <Critter {...p}><P c="#5E5A72" d="M12 -2C26 0 28 -14 22 -20C19 -23 16 -19 19 -16C21 -10 16 -8 11 -8Z" /><P c="#5E5A72" d="M-12 0C-14 -14 -10 -20 -8 -22C-14 -28 -13 -34 -12 -42L-5 -37H4L11 -42C13 -34 13 -28 8 -22C14 -14 14 -6 13 0Z" /><Dot x={-5} y={-30} r={2.200} c={C.butter} /><Dot x={5} y={-30} r={2.200} c={C.butter} /><P d="M-1 -26l1 1l1 -1M-4 0V-8M4 0V-8" /></Critter>;
const Fish = ({ x, y, s = 1, flip, c = C.coral }) => <Critter {...{ x, y, s, flip }}><P c={c} d="M-15 0C-8 -10 8 -9 13 -1L22 -7L20 8L13 1C6 9 -8 9 -15 0Z" /><Dot x={-8} y={-1} r={1.500} /><P d="M-2 -4q3 4 0 8" /></Critter>;
const Moth = ({ x, y, s = 1, c = C.butter }) => <Critter {...{ x, y, s }}><P c={c} d="M0 0C-6 -14 -18 -12 -15 -3C-18 6 -8 10 0 2C8 10 18 6 15 -3C18 -12 6 -14 0 0Z" /><P d="M0 -3V5M0 -3l-4 -7M0 -3l4 -7" /></Critter>;
const Frog = p => <Critter {...p}><P c={C.leaf} d="M-15 0C-20 -10 -10 -14 -9 -16C-12 -24 -2 -24 0 -19C2 -24 12 -24 9 -16C10 -14 20 -10 15 0Z" /><Dot x={-6} y={-18} r={1.600} /><Dot x={6} y={-18} r={1.600} /><P d="M-5 -11q5 4 10 0" /></Critter>;

/* ---------- sky & hills ---------- */
const DROPS = (() => { const r = rng(21); return range(46, i => ({ x: 1232 + r() * 400, y: 168 + r() * 190, d: r() * 1.4, s: 0.8 + r() * 0.5 })); })();
function Sky() {
  return <g>
    <rect x="-20" y="-20" width="1840" height="720" fill={C.sky} stroke="none" />
    <P c={C.butter} d="M182 58C138 64 112 104 124 146C136 188 182 206 220 188C178 178 154 138 162 104C166 84 172 68 182 58Z" />
    <Dot x={142} y={128} r={2.600} /><P d="M137 144q6 5 12 1" />
    {[[70, 70, 9], [276, 60, 7], [330, 150, 10], [58, 196, 6], [250, 128, 5], [400, 70, 6], [690, 52, 8], [860, 96, 6], [1700, 60, 8], [1758, 150, 6]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y})`}><path className="twinkle" style={{ animationDelay: i * -0.7 + 's' }} d={`M0 ${-r}Q${r * .2} ${-r * .2} ${r} 0Q${r * .2} ${r * .2} 0 ${r}Q${-r * .2} ${r * .2} ${-r} 0Q${-r * .2} ${-r * .2} 0 ${-r}Z`} fill="#fff" /></g>)}
    <g className="drift"><Cloud x={300} y={236} s={0.9} seed={3} /><Cloud x={560} y={88} s={0.7} seed={8} /></g>
    <g className="drift slow"><Cloud x={1010} y={70} s={0.8} seed={11} /><Cloud x={1730} y={236} s={0.7} seed={5} /></g>
  </g>;
}
const Storm = () => <g>
  {DROPS.map((d, i) => <g key={i} className="rain" style={{ animationDelay: -d.d + 's' }}><Drop x={d.x} y={d.y} s={d.s} /></g>)}
  <P c="#fff" d={scallops([[1200, 150], [1192, 118], [1222, 88], [1262, 84], [1290, 50], [1346, 34], [1396, 46], [1440, 24], [1500, 30], [1532, 62], [1586, 62], [1622, 90], [1650, 118], [1640, 150]], false, 0.6) + 'Q1420 166 1200 150Z'} />
  <P d="M1250 118q14 -16 30 -6M1352 76q18 -18 38 -4M1470 70q18 -14 34 2M1560 112q12 -12 28 -2M1400 122q14 -12 28 0" />
  <Dot x={1408} y={98} r={3.200} /><Dot x={1442} y={98} r={3.200} /><P d="M1398 86l14 5M1452 86l-14 5M1418 112q7 -6 14 0" />
</g>;

const Wall = ({ d }) => <><path d={d} stroke={INK} strokeWidth="13" fill="none" /><path d={d} stroke={C.stone} strokeWidth="9" fill="none" /><path d={d} stroke={INK} strokeWidth="1.500" strokeDasharray="1 13" fill="none" /></>;

function Hills() {
  return <g>
    <P c={C.g3} d="M-20 420C120 280 260 270 420 380C520 300 700 300 820 420C980 330 1120 330 1240 420C1360 270 1560 230 1820 360V760H-20Z" />
    {/* church and village far off */}
    <P c={C.cream} d="M236 318V292H276V318ZM222 318V264H238V318Z" /><P c={C.coral} d="M232 292L240 280H274L282 292Z" /><P c={C.leaf4} d="M218 264L230 232L242 264Z" /><P d="M230 232V222M226 226H234M254 318v-10q4 -6 8 0v10M230 276v8" />
    <Cone x={196} y={322} s={0.42} c={C.leaf2} /><Cone x={300} y={318} s={0.36} seed={2} /><Cone x={318} y={324} s={0.45} c={C.leaf4} seed={3} />
    <P c={C.g2} d="M-20 520C60 400 210 370 340 480C480 420 640 440 700 520C1000 420 1300 480 1400 500C1500 380 1660 340 1820 440V900H-20Z" />
    <Wall d="M-10 566C70 500 160 470 262 480" /><Wall d="M1650 402C1700 440 1770 452 1812 450" />
    <Sheep x={92} y={466} s={0.9} /><Sheep x={148} y={440} s={0.75} flip /><Sheep x={214} y={452} s={0.8} /><Sheep x={1690} y={640} s={0.8} flip /><Sheep x={1738} y={654} s={0.7} />
    {[[1450, 474, .55, 0], [1500, 440, .62, 1], [1562, 404, .55, 2], [1486, 520, .7, 3], [1622, 372, .5, 4], [1700, 350, .5, 5], [1790, 560, .8, 6], [1716, 560, .8, 7]].map(([x, y, s, i]) => <Cone key={i} x={x} y={y} s={s} seed={i + 4} c={[C.leaf, C.leaf2, C.leaf4][i % 3]} />)}
    {/* telephone poles, one of them down */}
    <P c={C.wood2} d="M1466 610L1470 500H1476L1476 610ZM1454 512H1492V518H1454Z" /><P c={C.wood2} d="M1752 640L1716 548L1722 545L1759 637ZM1702 566L1736 550L1739 556L1705 572Z" />
    <P d="M1490 512C1540 560 1560 520 1548 588q-2 12 6 16M1704 568C1684 600 1700 612 1686 640q-3 7 5 9" />
    <P d="M1558 590l8 -4M1558 598l9 2M1680 634l-8 -4" stroke="#E08A1E" />
    <P c={C.g1} d="M-20 720C120 640 260 640 380 700H1440C1540 610 1700 600 1820 660V1220H-20Z" />
    <P c={C.g2} d="M-20 930C160 860 380 940 640 930S1160 900 1420 960S1700 980 1820 930V1220H-20Z" />
    <P c={C.g3} d="M-20 1090C200 1010 420 1090 700 1080S1200 1090 1420 1110S1700 1090 1820 1060V1220H-20Z" />
  </g>;
}

const BROOK = 'M1880 372C1700 410 1540 520 1576 620C1606 710 1652 780 1604 890C1560 990 1410 1010 1290 1050C1190 1084 1130 1140 1126 1260';
const POND = blob(596, 1122, 150, 52, 12, 6, 0.55), POND2 = blob(596, 1124, 134, 42, 12, 6, 0.55);
function Water() {
  const s = (w, c) => <path d={BROOK} fill="none" stroke={c} strokeWidth={w} />;
  return <g>
    {s(112, INK)}{s(108, C.cream)}{s(82, INK)}{s(78, C.brook)}
    <P c={C.cream} d={POND} /><P c={C.brook} d={POND2} />
    <path className="flow" d={BROOK} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="22 60" />
    <path className="flow" d={BROOK} transform="translate(-16 10)" fill="none" strokeWidth="1.800" strokeDasharray="16 94" />
    <path className="flow" d={BROOK} transform="translate(18 -8)" fill="none" strokeWidth="1.800" strokeDasharray="12 120" />
    <Fish x={1592} y={690} s={0.9} /><Fish x={1470} y={998} s={1} c={C.butter} flip /><Fish x={1330} y={1040} s={0.9} /><Fish x={1140} y={1150} s={1} c={C.lilac} />
    <Fish x={560} y={1142} s={0.9} c={C.butter} /><Duck x={640} y={1112} /><Duck x={672} y={1130} s={0.7} /><Duck x={698} y={1122} s={0.6} />
    <P c={C.leaf} d="M500 1122q14 -10 28 0q-14 10 -28 0ZM514 1122l10 -4" /><P c={C.leaf} d="M538 1104q12 -8 24 0q-12 8 -24 0Z" /><P c={C.coral} d="M544 1101q-2 -9 6 -12q8 3 6 12Z" /><Frog x={512} y={1120} s={0.7} />
    <Stone x={1560} y={640} s={0.8} /><Stone x={1636} y={760} s={0.9} /><Stone x={1400} y={1024} s={0.9} /><Stone x={1180} y={1104} />
  </g>;
}
function Bridge() {
  return <g>
    {/* the path, either side */}
    <P c={C.cream} d="M612 880C640 930 900 950 1160 918S1440 880 1534 894L1536 918C1440 908 1290 930 1160 946S640 980 566 880Z" /><P c={C.cream} d="M1676 894Q1740 884 1812 900V926Q1740 908 1676 918Z" />
    <P d="M700 926l10 2M820 938l12 0M960 934l10 -1M1090 922l12 -2M1240 908l12 -2M1370 902l12 0M1740 902l10 0" />
    <P c={C.stone} d="M1518 936V872Q1518 864 1526 864L1562 862L1566 872L1576 870L1572 882L1584 886L1574 892Q1556 900 1552 936Z" />
    <P c={C.stone} d="M1692 936V872Q1692 864 1684 864L1652 862L1646 874L1638 870L1640 884L1630 890L1642 896Q1656 904 1658 936Z" />
    <P d="M1518 882H1566M1520 900H1554M1536 864V882M1554 882V892M1534 900V916M1518 916H1552M1692 882H1644M1690 900H1656M1674 864V882M1658 882V898M1676 900V916M1692 916H1657" />
    <Stone x={1592} y={926} s={1.100} /><Stone x={1622} y={914} s={0.8} /><Stone x={1612} y={944} s={0.9} /><Stone x={1578} y={956} s={0.7} />
    <P c={C.wood} d="M1574 978l34 -12l3 7l-34 12ZM1552 996l22 4l-1 7l-22 -4Z" /><P d="M1584 900q8 -5 14 0t14 0M1600 960q7 -5 13 0t13 0" />
    <Constable x={1748} y={904} />
    <g transform="translate(1748 904)"><P c={C.butter} d="M-51 -92h12v14h-12ZM-49 -92q4 -8 8 0" /><path className="twinkle" d="M-58 -88l-8 -3M-58 -80l-8 3M-45 -102v-8" /></g>
    <g transform="translate(1786 908)"><circle cx="-10" cy="-14" r="13" fill={C.cream} /><circle cx="26" cy="-14" r="13" fill={C.cream} /><P d="M-10 -14L2 -36H20L26 -14M2 -36L8 -14L20 -36M-10 -14H8M-3 -42H6M20 -36l-2 -8h8" /></g>
  </g>;
}

/* ---------- the house ---------- */
const boards = (x0, x1, y0, y1, seed) => { const r = rng(seed); let d = `M${x0} ${(y0 + y1) / 2}H${x1}`; for (let x = x0 + 26; x < x1; x += 34 + r() * 26) d += `M${x} ${y0}l-4 ${(y1 - y0) / 2}M${x + 18} ${(y0 + y1) / 2}l-4 ${(y1 - y0) / 2}`; return d; };
const Room = ({ x, y, w, h, wall, floor = C.wood, dado, motif, seed = 1, fh = 40 }) => {
  const top = y + h - fh;
  return <g>
    <rect x={x} y={y} width={w} height={h} fill={wall} />
    {motif && <g opacity=".55">{range(Math.floor((h - fh - 20) / 34), j => range(Math.floor(w / 38), i => <g key={i + '-' + j} transform={`translate(${x + 20 + i * 38 + (j % 2) * 19} ${y + 20 + j * 34})`}>{motif}</g>))}</g>}
    {dado && <><rect x={x} y={top - 46} width={w} height="46" fill={dado} /><P d={`M${x} ${top - 40}H${x + w}` + range(Math.floor(w / 36), i => `M${x + 12 + i * 36} ${top - 32}h22v24h-22Z`).join('')} strokeWidth="1.500" /></>}
    <rect x={x} y={top} width={w} height={fh} fill={floor} /><P d={boards(x, x + w, top, y + h, seed)} strokeWidth="1.500" />
  </g>;
};
const Frame = ({ x, y, w, h, c = C.butter, bg = C.peri, children }) => <g><rect x={x} y={y} width={w} height={h} rx="3" fill={c} /><rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} fill={bg} />{children}</g>;
const Window = ({ x, y, w, h }) => <g>
  <P c={C.cream} d={`M${x - 6} ${y + h + 6}V${y + 16}Q${x + w / 2} ${y - 24} ${x + w + 6} ${y + 16}V${y + h + 6}Z`} />
  <P c="#6FB6EA" d={`M${x} ${y + h}V${y + 18}Q${x + w / 2} ${y - 14} ${x + w} ${y + 18}V${y + h}Z`} />
  <P d={`M${x + w / 2} ${y + 2}V${y + h}M${x} ${y + h / 2}H${x + w}`} /><P d={`M${x + 8} ${y + 26}l-3 9M${x + w - 9} ${y + 22}l-3 9M${x + 12} ${y + h - 22}l-3 9M${x + w - 12} ${y + h - 18}l-3 9`} stroke="#fff" />
  <P c={C.white} d={`M${x - 12} ${y + h + 6}h${w + 24}v7h${-w - 24}Z`} /></g>;
const Curtain = ({ x, y, w, h, c }) => <g>
  <P c={c} d={`M${x - 14} ${y}H${x + 10}Q${x + 10} ${y + h * .5} ${x - 6} ${y + h * .6}Q${x} ${y + h} ${x - 2} ${y + h}H${x - 14}Z`} /><P c={c} d={`M${x + w + 14} ${y}H${x + w - 10}Q${x + w - 10} ${y + h * .5} ${x + w + 6} ${y + h * .6}Q${x + w} ${y + h} ${x + w + 2} ${y + h}H${x + w + 14}Z`} />
  <P c={C.butter} d={`M${x - 20} ${y - 5}h${w + 40}v6h${-w - 40}Z`} /></g>;
const BOOK = [C.coral, C.butter, C.leaf, '#8FB4FF', C.lilac, C.cream, C.leaf4, '#E57B86'];
const Books = ({ x, y, w, seed, h = 26 }) => { const r = rng(seed), out = []; let i = 0; while (w > 6) { const bw = Math.min(w, 5 + r() * 6), bh = h * (0.68 + r() * 0.3), lean = r() > .9 ? 6 : 0; out.push(<rect key={i++} x={x} y={y - bh} width={bw} height={bh} rx="1" fill={BOOK[Math.floor(r() * 8)]} strokeWidth="1.500" transform={lean ? `rotate(${-lean} ${x} ${y})` : undefined} />); x += bw; w -= bw; } return <>{out}</>; };
const Lamp = ({ x, y, c = C.butter }) => <g><P c={c} d={`M${x - 9} ${y - 38}h18l7 17h-32Z`} /><P d={`M${x} ${y - 21}V${y - 4}`} /><P c={C.wood2} d={`M${x - 9} ${y}q9 -9 18 0Z`} /></g>;

function Study() {
  return <g>
    <Room x={770} y={350} w={354} h={250} wall="#CFE6D2" dado={C.wood2} floor={C.wood} seed={3} motif={<P d="M0 5V-3M-4 1Q-4 -4 0 -3Q4 -4 4 1" stroke="#5FA57A" strokeWidth="1.500" />} />
    {/* door to the landing */}
    <P c={C.wood2} d="M774 560V424Q793 412 812 424V560Z" /><P d="M780 548V494h26v54ZM780 484V432Q793 424 806 432V484Z" /><circle cx="779" cy="499" r="3" fill={C.butter} />
    {/* bookcase */}
    <rect x="822" y="372" width="82" height="188" fill={C.wood2} />{[0, 1, 2, 3, 4].map(i => <g key={i}><rect x="828" y={378 + i * 36} width="70" height="31" fill="#8A5A42" /><Books x={829} y={409 + i * 36} w={i === 2 ? 40 : 66} seed={i + 2} /></g>)}<P c={C.peri} d="M876 480q0 -14 8 -14t8 14Z" />
    {/* the judge in oils */}
    <Frame x={930} y={366} w={62} h={74} bg="#E8B9A5"><P c="#C9566B" d="M937 434Q938 414 961 412Q984 414 985 434Z" /><circle cx="961" cy="398" r="12" fill={C.skin} /><P c="#fff" d={blob(961, 388, 14, 6, 7, 2) + blob(948, 404, 4.500, 9, 5, 2) + blob(974, 404, 4.500, 9, 5, 3)} strokeWidth="1.500" /><Dot x={957} y={398} r={1.400} /><Dot x={965} y={398} r={1.400} /><P d="M953 393l6 2M969 393l-6 2M957 406h8" strokeWidth="1.500" /></Frame>
    <Curtain x={1034} y={382} w={48} h={104} c="#C9566B" /><Window x={1034} y={384} w={48} h={88} />
    <P c={C.coral} d="M850 592Q990 574 1116 592L1112 598H854Z" />
    {/* chair, judge, desk */}
    <P c={C.wood2} d="M952 560V462Q956 440 1000 440Q1044 440 1048 462V560Z" /><P c="#7DBB92" d="M960 552V468Q964 450 1000 450Q1036 450 1040 468V552Z" /><Dot x={984} y={468} /><Dot x={1016} y={468} /><Dot x={1000} y={480} />
    <Alistair x={1000} y={502} s={0.86} />
    <P c={C.wood} d="M892 490H962Q966 506 1000 508Q1034 506 1040 490H1098L1112 520H878Z" />
    <P c={C.wood2} d="M878 520H1112V530H1106V592H1064V552H930V592H884V530H878Z" /><P d="M888 536h36v20h-36ZM888 562h36v20h-36ZM1070 536h32v20h-32ZM1070 562h32v20h-32ZM902 546h8M902 572h8M1082 546h8M1082 572h8" />
    {/* blotter, sheet, paperweight */}
    <P c={C.leaf2} d="M910 494H956L962 516H904Z" /><P c="#fff" d="M918 496H950L955 513H914Z" /><P d="M922 500h24M921 504h26" strokeWidth="1" opacity=".6" /><ellipse cx="947" cy="509" rx="5" ry="2.200" stroke={C.wine} strokeWidth="1.600" />
    <P c={C.amber} d="M922 505C920 490 942 490 940 505Q931 510 922 505Z" /><P d="M933 494l-3 4l4 3l-3 5" strokeWidth="1.500" />
    <P c={C.butter} d="M888 505q6 -5 12 0v5h-12Z" /><P d="M894 504l7 -20" /><P c="#fff" d="M901 484q8 -10 5 -14q-8 3 -8 14Z" />
    {/* glass and decanter */}
    <P c="#fff" d="M1054 484H1070Q1070 498 1063.500 500V508H1068V511H1056V508H1060.500V500Q1054 498 1054 484Z" /><P c={C.wine} d="M1055 490H1069Q1068 498 1062 499Q1056 498 1055 490Z" />
    <P c="#fff" d="M1084 480H1092V488Q1102 494 1100 511H1076Q1074 494 1084 488Z" /><P c={C.wine} d="M1077 500H1099.500V511H1076Q1075.500 505 1077 500Z" /><circle cx="1088" cy="475" r="4.500" fill={C.peri} />
  </g>;
}
function Hall() {
  const st = 10, sx = 408, sy = 850; let d = `M590 600`; range(st, i => { d += `V${600 + (i + 1) * 25}H${590 - (i + 1) * 18}`; }); d = `M590 600V850H${sx + 2}` + range(st, i => `V${sy - (i + 1) * 25}H${sx + 2 + (i + 1) * 18}`).join('') + 'Z';
  return <g>
    <Room x={390} y={350} w={362} h={500} wall={C.cream} dado="#F3D9B8" floor={C.white} seed={8} motif={<P d="M0 -4L4 0L0 4L-4 0Z" stroke="#E3BD8A" strokeWidth="1.500" />} />
    <P d={range(9, i => `M${392 + i * 42} 830l-8 20`).join('')} />{range(9, i => <P key={i} c={i % 2 ? C.peri : '#fff'} d={`M${410 + i * 38} 810h38l-10 20h-38Z`} />)}
    <Window x={424} y={396} w={58} h={118} /><Curtain x={424} y={390} w={58} h={136} c={C.lilac} />
    <Frame x={520} y={420} w={42} h={52} bg={C.leaf3}><P c={C.sky} d="M525 425h32v18h-32Z" /><P c={C.g1} d="M525 446q14 -12 32 0v21h-32Z" /></Frame>
    <Frame x={462} y={562} w={36} h={46} bg={C.lilac}><P c="#fff" d="M467 603q2 -14 13 -14t13 14Z" /><circle cx="480" cy="581" r="7" fill={C.skin} /></Frame>
    {/* chandelier */}
    <P d="M632 350V388" /><P c={C.butter} d="M596 400Q632 424 668 400L664 412Q632 432 600 412Z" /><P c={C.butter} d="M626 388h12v18h-12Z" />{[600, 616, 648, 664].map(x => <g key={x}><rect x={x - 3} y="388" width="6" height="14" fill="#fff" /><path className="twinkle" d={`M${x} 374q6 8 0 13q-6 -5 0 -13Z`} fill={C.butter} /></g>)}
    {/* landing window seat and study door reveal */}
    <P c={C.lilac} d="M700 600v-24h44v24Z" /><P d="M700 584h44" /><P c="#fff" d="M706 576l3 -22h16l3 22Z" /><P d="M711 570q4 -10 8 -4t5 -4" />
    <Frame x={696} y={434} w={42} h={56} bg={C.peri}><P c="#C9566B" d="M701 485q2 -18 16 -18t16 18Z" /><circle cx="717" cy="456" r="8" fill={C.skin} /><P c="#fff" d="M709 453q8 -12 16 0q-8 -4 -16 0Z" /></Frame>
    {/* stairs */}
    <P c={C.wood} d={d} /><P d={range(5, i => `M${444 + i * 30} 850V${812 - i * 42}`).join('')} strokeWidth="1.500" />
    <P d={range(st, i => `M${sx + 2 + i * 18} ${sy - (i + 1) * 25}h18`).join('')} stroke={C.coral} strokeWidth="7" /><P d={range(st, i => `M${sx + 2 + i * 18} ${sy - (i + 1) * 25 - 3}h18`).join('')} strokeWidth="1.600" />
    <P d={range(st, i => `M${sx + 11 + i * 18} ${sy - 28 - i * 25}V${sy - 78 - i * 25}`).join('')} />
    <Limb d="M414 776L590 534" w={9} c={C.wood2} /><P c={C.wood2} d="M404 824V772h12v52Z" /><circle cx="410" cy="766" r="7" fill={C.butter} />
    {/* landing */}
    <Arthur x={664} y={600} />
    <rect x="590" y="600" width="162" height="18" fill={C.wood} />
    <P c="#fff" d={range(9, i => `M${598 + i * 17} 600V558q3.500 -5 7 0V600Z`).join('')} strokeWidth="1.600" /><rect x="588" y="549" width="164" height="9" rx="4" fill={C.wood2} />
    <P c="#fff" d="M642 549l-12 18l22 6l10 -22Z" opacity="0" />
    {/* under the landing: passage door, clock, doctor, tray */}
    <P c={C.wood2} d="M600 812V650H636V812Z" /><circle cx="618" cy="672" r="13" fill="#fff" /><P d="M618 672V664M618 672l5 3M606 694h24v54h-24ZM618 694v30M606 764h24v36h-24Z" /><circle cx="618" cy="730" r="6" fill={C.butter} /><P c={C.wood2} d="M596 650Q618 628 640 650Z" /><P c={C.wood2} d="M596 812h44v12h-44Z" />
    <P c={C.butter} d="M690 712a19 23 0 1 0 38 0a19 23 0 1 0 -38 0" /><ellipse cx="709" cy="712" rx="14" ry="18" fill="#E4F4FF" /><P d="M702 706l8 -8M704 716l12 -12" stroke="#fff" />
    <P c={C.wood} d="M690 778H748V788H690ZM696 788V838M742 788V838M696 806H742" /><P c={C.stone} d="M700 776q18 5 36 0v3h-36Z" />
    <P c={C.butter} d="M706 773a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M714 772h14v5h-3v-2h-11Z" strokeWidth="1.500" />
    <Croft x={662} y={842} s={0.98} />
    <Cat x={566} y={846} s={0.9} />
    <P c={C.stone} d="M394 846V806H408V846Z" transform="translate(4 -2)" /><P d="M402 806l-3 -26q5 -6 7 0M409 806l2 -20" />
  </g>;
}
function Parlour() {
  return <g>
    <Room x={770} y={618} w={232} h={232} wall="#EBDFFF" dado="#fff" seed={5} motif={<P d="M-3 0q3 -6 6 0q-3 5 -6 0M0 3v4" stroke="#A98BDB" strokeWidth="1.500" />} />
    <Window x={926} y={650} w={44} h={62} /><Curtain x={926} y={646} w={44} h={76} c={C.coral} />
    {/* shelves in perfect order */}
    <rect x="782" y="640" width="108" height="8" fill={C.wood} /><rect x="782" y="684" width="108" height="8" fill={C.wood} />{range(6, i => <g key={i}><rect x={784 + i * 17.500} y="614" width="15" height="26" fill={i % 2 ? '#fff' : C.peri} transform="translate(0 0)" /><P d={`M${788 + i * 17.500} 622h7M${788 + i * 17.500} 632h7`} strokeWidth="1.500" /><rect x={784 + i * 17.500} y="660" width="15" height="24" fill={i % 2 ? C.leaf3 : '#fff'} /><P d={`M${788 + i * 17.500} 668h7`} strokeWidth="1.500" /></g>)}
    <rect x="762" y="600" width="248" height="18" fill={C.cream} stroke="none" />
    {/* filing cabinet */}
    <rect x="778" y="736" width="44" height="84" fill={C.leaf4} /><P d="M778 764h44M778 792h44M794 750h12M794 778h12M794 806h12" /><Pot x={800} y={736} s={0.7} c="#fff" /><Fern x={800} y={722} s={0.7} n={5} />
    {/* typewriter case, open on the floor */}
    <P c="#5F7FC8" d="M776 826H838L842 846H772Z" /><P c="#7C9BE0" d="M778 826L784 802H834L836 826Z" /><P c="#3F4360" d="M786 822H826L828 836H784Z" /><P c="#F4E3BE" d="M806 832l18 -4l4 10l-19 3Z" /><P d="M811 834l10 -2M813 837l8 -2" strokeWidth="1.200" /><P d="M802 846q6 5 12 0" />
    <Clara x={880} y={842} />
    {/* desk and typewriter */}
    <P c={C.wood} d="M912 776H996V785H912Z" /><P c={C.wood2} d="M962 785H992V838H962ZM917 785V838M923 785V838" /><P d="M968 794h18v14h-18ZM968 814h18v14h-18Z" />
    <P c="#5E6A9A" d="M918 776V764Q920 754 930 752H952Q958 754 958 764V776Z" /><P c="#fff" d="M930 752V732H950V752Z" /><P d="M926 768h2M932 768h2M938 768h2M944 768h2M950 768h2M929 762h2M935 762h2M941 762h2M947 762h2M934 738h12M934 743h9M924 752H962" />
    <Lamp x={980} y={776} c={C.leaf} />
  </g>;
}
function Corridor() {
  return <g>
    <Room x={1018} y={618} w={106} h={232} wall="#FFEFC9" dado={C.coral} seed={9} />
    <P c={C.wood} d="M1030 668H1112V676H1030Z" /><P d="M1044 676v6q0 4 4 4M1072 676v6q0 4 4 4M1098 676v6q0 4 4 4" />
    <P c={C.leaf} d="M1036 688Q1048 678 1060 688L1064 752H1032Z" /><P d="M1048 684V752M1041 712h4" /><P c={C.lilac} d="M1066 690q10 -10 20 0l2 34h-24Z" /><P c={C.butter} d="M1090 694q12 -16 24 0q4 4 8 4h-40q6 0 8 -4Z" />
    <P c="#4A5A8C" d="M1090 794h12v24q8 0 10 8h-22ZM1104 790h11v24q7 0 8 8h-19Z" />
    <P d="M1072 618v14" /><P c={C.butter} d="M1066 634q6 -8 12 0l5 14h-22Z" /><P d="M1068 648q4 6 8 0" />
    {[[1040, 838], [1062, 832], [1084, 840]].map(([x, y], i) => <P key={i} c="#5A4032" d={`M${x - 5} ${y}q1 -6 6 -5q6 1 5 5q-5 3 -11 0Z`} strokeWidth="1.500" />)}
  </g>;
}
function Conservatory() {
  const roof = 'M1140 566C1146 480 1220 440 1290 436C1360 440 1438 480 1444 566Z';
  return <g>
    <P c="#D9F1FF" d={roof} /><rect x="1140" y="566" width="304" height="284" fill="#D9F1FF" />
    <rect x="1140" y="806" width="304" height="44" fill="#fff" />{range(16, i => <P key={i} c={i % 2 ? C.leaf3 : '#fff'} d={`M${1140 + i * 19} ${i % 2 ? 806 : 828}h19v22h-19Z`} strokeWidth="1.200" />)}
    <P d="M1140 828H1444M1200 566V806M1260 566V806M1320 566V806M1380 566V806M1140 646H1444M1140 726H1444M1200 566Q1208 492 1290 436M1260 566Q1262 490 1290 436M1320 566Q1318 490 1290 436M1380 566Q1372 492 1290 436M1158 508Q1290 480 1422 508" stroke="#fff" strokeWidth="6" />
    <P d="M1140 566H1444M1200 566V806M1260 566V806M1320 566V806M1380 566V806M1140 646H1444M1140 726H1444M1200 566Q1208 492 1290 436M1260 566Q1262 490 1290 436M1320 566Q1318 490 1290 436M1380 566Q1372 492 1290 436M1158 508Q1290 480 1422 508" strokeWidth="1.500" />
    <P d="M1158 590l-12 18M1236 600l-14 22M1406 660l-12 18M1300 520l-12 18" stroke="#fff" strokeWidth="4" />
    {/* hanging baskets */}
    {[[1232, 600, 3], [1350, 590, 6]].map(([x, y, s]) => <g key={x}><P d={`M${x} ${y - 34}L${x - 20} ${y}M${x} ${y - 34}L${x + 20} ${y}`} /><P c={C.wood2} d={`M${x - 22} ${y}h44q-4 20 -22 20t-22 -20Z`} /><P c={C.leaf} d={blob(x, y - 2, 28, 10, 10, s)} /><P d={`M${x - 22} ${y + 4}q-8 16 -4 30M${x + 22} ${y + 4}q8 12 4 26M${x + 8} ${y + 8}q4 14 0 26`} stroke="#2F8F5A" strokeWidth="4" /></g>)}
    {/* palm */}
    <P c={C.wood2} d="M1224 806Q1228 730 1222 690L1232 688Q1240 740 1236 806Z" /><P d="M1226 720h9M1227 744h10M1227 768h10" />{[-150, -118, -90, -62, -30].map((a, i) => <path key={a} transform={`translate(1227 690) rotate(${a})`} d="M0 0Q22 -16 54 2Q28 8 0 0ZM6 0H40" fill={i % 2 ? C.leaf : C.leaf2} />)}<Pot x={1230} y={826} s={1.100} c={C.butter} />
    {/* stove */}
    <P c="#6E7391" d="M1184 740V480h14V740Z" /><P d="M1184 560h14M1184 640h14" /><P c="#7D83A6" d="M1160 752Q1190 728 1220 752V764H1160ZM1164 764H1216V826H1164ZM1168 826l-6 14M1212 826l6 14" /><P c="#3F4360" d="M1174 772H1206V802H1174Z" /><path className="flick" d="M1180 802q-2 -12 5 -16q0 6 4 7q2 -8 6 -9q-1 6 4 9q3 5 0 9Z" fill={C.amber} /><P c={C.cream} d="M1186 802l3 -11l13 3l-2 8Z" strokeWidth="1.500" /><P c="#7D83A6" d="M1206 770l18 -6v36l-18 4Z" /><P c={C.stone} d="M1172 812h36v7h-36Z" /><P c="#EDEDF2" d={blob(1190, 822, 20, 4, 8, 3)} strokeWidth="1.500" />
    {/* side door, ajar */}
    <P c={C.g1} d="M1428 684H1444V850H1428Z" /><P c="#D9F1FF" d="M1428 690L1410 698V842L1428 850Z" /><P d="M1428 736L1410 742M1428 786L1410 790" /><circle cx="1414" cy="772" r="2.500" fill={C.butter} />
    {/* bench of orchids, and the pot behind */}
    <P c="#B98A6B" d="M1386 806h26l-3 22h-20Z" transform="translate(0 -20)" />
    <g strokeWidth="1.800"><P d="M1396 786V736M1404 786Q1408 760 1406 726M1390 786Q1386 772 1388 762" stroke="#2F8F5A" strokeWidth="3" /><P d="M1384 762l3 -4l3 3l4 -4" stroke="#E4FFA8" strokeWidth="3" />{[[1396, 734], [1392, 746], [1400, 752], [1406, 722], [1402, 734], [1411, 740], [1403, 762]].map(([x, y], i) => <P key={i} c="#7A5BD0" d={`M${x - 5} ${y + 4}C${x - 6} ${y - 8} ${x + 6} ${y - 9} ${x + 5} ${y + 4}Q${x} ${y} ${x - 5} ${y + 4}Z`} />)}<P c={C.leaf2} d="M1398 784q-14 -2 -16 -12q12 0 16 12q4 -12 16 -10q-4 10 -16 10Z" /></g>
    <P c="#5A4032" d="M1384 824q4 -8 14 -7q12 -4 18 3q8 1 7 6q-20 6 -39 -2ZM1374 830q4 -4 8 0q-4 4 -8 0ZM1426 834q4 -4 7 0q-4 3 -7 0Z" /><P c={C.leaf} d="M1412 838q8 -8 18 -4" />
    <P c={C.wood} d="M1326 792H1378V800H1326ZM1332 800V836M1372 800V836" />
    {[[1340, '#FF9FC0'], [1364, '#fff']].map(([x, c]) => <g key={x}><Pot x={x} y={792} s={0.75} c="#fff" /><P d={`M${x} 776Q${x + 2} 744 ${x - 8} 728`} stroke="#2F8F5A" />{[[x - 8, 728], [x - 1, 740], [x + 3, 754]].map(([a, b], i) => <g key={i}><P c={c} d={blob(a, b, 7, 6, 5, i + 2)} strokeWidth="1.600" /><Dot x={a} y={b} r={1.800} c={C.butter} /></g>)}<P c={C.leaf} d={`M${x} 776q-12 -2 -14 -10q12 -2 14 10q2 -10 13 -10q0 8 -13 10Z`} /></g>)}
    <Eleanor x={1284} y={842} s={1.020} />
    <Critter x={1346} y={846} s={0.8}><P c={C.leaf} d="M14 -6C24 -18 32 -8 24 -2H14" /><P c={C.wood2} d="M-18 0C-18 -22 16 -22 18 0Z" /><P d="M-8 -14l4 14M6 -15l-3 15M-15 -7H15M-12 0v4M10 0v4" /><Dot x={23} y={-9} r={1.300} /></Critter>
    {/* frame */}
    <P d="M1140 850V566C1146 480 1220 440 1290 436C1360 440 1438 480 1444 566V850" stroke={INK} strokeWidth="9" /><P d="M1140 850V566C1146 480 1220 440 1290 436C1360 440 1438 480 1444 566V850" stroke="#fff" strokeWidth="5" />
    <P c={C.coral} d="M1284 436V420M1290 412m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0" />
  </g>;
}
function Roof() {
  const rows = []; const y0 = 222, y1 = 336, n = 6, h = (y1 - y0) / n;
  for (let j = 0; j < n; j++) {
    const k = (j + 1) / n, xa = 450 - 104 * k, xb = 1062 + 104 * k, y = y0 + (j + 1) * h, c = Math.round((xb - xa) / 26); let d = '';
    for (let i = 0; i < c; i++) { const x = xa + (xb - xa) * i / c, w = (xb - xa) / c; d += `M${x} ${y - h * 0.55}q${w / 2} ${h * 0.95} ${w} 0`; }
    rows.push(<P key={j} d={d} strokeWidth="1.600" />);
  }
  const Dormer = ({ x }) => <g><P c={C.cream} d={`M${x - 30} 316V262L${x} 238L${x + 30} 262V316Z`} /><P c={C.butter} d={`M${x - 15} 308V276Q${x} 262 ${x + 15} 276V308Z`} /><P d={`M${x} 269V308M${x - 15} 290H${x + 15}`} /><P c="#EE8168" d={`M${x - 40} 266L${x} 230L${x + 40} 266L${x + 33} 272L${x} 244L${x - 33} 272Z`} /></g>;
  const Chimney = ({ x, y }) => <g><P c="#EE8168" d={`M${x} ${y + 74}V${y + 12}H${x + 40}V${y + 74}Z`} /><P d={`M${x} ${y + 30}h40M${x} ${y + 46}h40M${x + 14} ${y + 12}v18M${x + 26} ${y + 30}v16M${x + 10} ${y + 46}v14`} strokeWidth="1.500" /><P c={C.cream} d={`M${x - 5} ${y + 4}h50v9h-50Z`} /><P c={C.butter} d={`M${x + 4} ${y + 4}l2 -16h8l2 16ZM${x + 23} ${y + 4}l2 -16h8l2 16Z`} />
    {[0, 1, 2].map(i => <g key={i} className="smoke" style={{ animationDelay: i * -1.6 + 's' }}><P c="#fff" d={blob(x + 12, y - 24, 11, 8, 7, i + 2)} /></g>)}</g>;
  return <g>
    <Chimney x={540} y={164} /><Chimney x={972} y={164} />
    <P c={C.coral} d="M450 218H1062Q1070 218 1076 226L1166 330Q1170 340 1158 340H354Q342 340 346 330L436 226Q442 218 450 218Z" />{rows}
    <P c="#EE8168" d="M440 212h632q6 0 6 6t-6 6h-632q-6 0 -6 -6t6 -6Z" />
    <Dormer x={560} /><Dormer x={756} /><Dormer x={952} />
    <P d="M756 212V150M740 170H772" /><P c={C.butter} d="M736 146q14 -14 26 -6l12 -8l-2 12q6 6 -4 8l-8 0l-8 -2l-10 4Z" /><circle cx="756" cy="206" r="5" fill={C.butter} />
  </g>;
}
function House() {
  return <g>
    <rect x="372" y="336" width="770" height="528" fill={C.cream} />
    <Hall /><Parlour /><Study /><Corridor />
    {/* walls and floors between rooms */}
    <P c={C.cream} d="M752 350H770V600H1124V618H770V850H752V618H752Z" stroke="none" /><rect x="1002" y="618" width="16" height="96" fill={C.cream} /><P d="M752 350V600M770 350V600H1124M770 618V850M752 618V850M770 618H1002M1018 618H1124" />
    <rect x="1002" y="714" width="16" height="136" fill="#FFEFC9" stroke="none" /><rect x="1002" y="810" width="16" height="40" fill={C.wood} stroke="none" /><P d="M1002 714H1018M1000 850H1020" /><P d="M1124 618V694M1140 694V640" />
    <P c={C.cream} d="M1124 350H1142V694H1124Z" /><rect x="1124" y="694" width="18" height="116" fill="#FFEFC9" stroke="none" /><rect x="1124" y="810" width="18" height="40" fill={C.wood} stroke="none" /><P d="M1124 694h18" />
    <P c={C.cream} d="M372 336H390V850H372Z" /><P c={C.cream} d="M372 336H1142V350H372Z" />
    <P c={C.stone} d="M360 850H1456V870H360Z" /><P d={range(27, i => `M${392 + i * 40} 850v20`).join('')} strokeWidth="1.500" />
    <P c={C.stone} d="M536 870h120v12H536ZM524 882h144v12H524Z" />
    <Conservatory />
    <Roof />
    {/* ivy */}
    <P c={C.leaf} d={blob(372, 640, 15, 60, 14, 4) + blob(366, 780, 20, 70, 16, 6) + blob(378, 540, 9, 40, 10, 8)} /><P d="M366 610q5 5 9 0M364 660q5 5 9 0M360 740q5 5 9 0M364 790q5 5 9 0M358 820q5 5 9 0M374 530q4 4 7 0" />
  </g>;
}

/* ---------- garden ---------- */
function Garden() {
  return <g>
    <Cone x={318} y={792} s={1.350} c={C.leaf2} seed={12} /><Broad x={48} y={760} s={1.050} seed={9} c={C.leaf4} c2={C.leaf} /><Cone x={246} y={742} s={1} seed={14} />
    <Cone x={1488} y={790} s={1.050} c={C.leaf} seed={17} /><Broad x={1776} y={730} s={0.95} seed={20} c={C.leaf} c2={C.leaf4} />
    {/* washing line, forgotten in the rain */}
    <P d="M104 802V704M224 800V706M104 710Q164 730 224 712" /><P c="#fff" d="M118 715L146 720L144 766L116 760Z" /><P c={C.coral} d="M156 721l8 0l3 6l6 0l3 -6l8 -1l8 12l-9 6l-2 -4v28l-20 1v-29l-3 5l-9 -6Z" /><P c={C.butter} d="M198 716h8v20l8 8l-6 6l-10 -10Z" />
    {/* the doctor's motor car */}
    <g transform="translate(150 890)"><P c="#fff" d="M-62 -40H-30L-18 -70H26L34 -40Z" /><P d="M4 -70V-40" /><P c="#EE8168" d="M-24 -76H34Q42 -76 40 -68H-28Q-30 -76 -24 -76Z" /><P c={C.coral} d="M-84 -14V-34Q-84 -44 -72 -44H-34V-40H62V-14Z" /><P c="#C9566B" d="M-96 -12Q-88 -34 -66 -34T-38 -12H22Q30 -34 50 -34T78 -12Z" /><circle cx="-66" cy="-12" r="17" fill="#5E5A72" /><circle cx="50" cy="-12" r="17" fill="#5E5A72" /><circle cx="-66" cy="-12" r="8" fill={C.butter} /><circle cx="50" cy="-12" r="8" fill={C.butter} /><circle cx="-88" cy="-40" r="7" fill={C.butter} /><P d="M-78 -28h16M-78 -34h16M12 -32h8M62 -30h10" /></g>
    <Bush x={352} y={872} w={92} h={34} c={C.leaf2} seed={5} /><Bush x={470} y={876} w={96} h={24} c={C.leaf} seed={6} /><Bush x={730} y={876} w={110} h={24} c={C.leaf3} seed={7} /><Bush x={880} y={878} w={120} h={26} c={C.leaf} seed={8} /><Bush x={1040} y={876} w={110} h={22} c={C.leaf2} seed={9} />
    {[420, 500, 700, 760, 850, 920, 1010, 1080].map((x, i) => <g key={x}><P c={['#FF9FC0', C.butter, '#fff', C.lilac][i % 4]} d={blob(x, 860 + (i % 3) * 5, 7, 6, 5, i + 1)} strokeWidth="1.600" /><Dot x={x} y={860 + (i % 3) * 5} r={1.800} c={C.amber} /></g>)}
    {/* kitchen garden */}
    <P c="#A97C5B" d="M1180 1000L1200 960H1370L1392 1000Z" transform="translate(-330 24)" />{range(3, j => range(6, i => <g key={i + '' + j} transform={`translate(${876 + i * 28 - j * 5} ${998 + j * 12})`}><P c={j === 1 ? C.leaf4 : C.leaf} d={blob(0, 0, 9, 6, 7, i + j)} strokeWidth="1.500" /><P d="M-3 0q3 3 6 0" strokeWidth="1.300" /></g>))}
    <g transform="translate(1078 1022)"><P d="M0 0V-70M-26 -52H26" stroke={INK} strokeWidth="8" /><P d="M0 0V-70M-26 -52H26" stroke={C.wood2} strokeWidth="4" /><P c="#8FB4FF" d="M-26 -58H26V-46H13V-16H-13V-46H-26Z" /><circle cx="0" cy="-70" r="12" fill={C.cream} /><Dot x={-4} y={-71} /><Dot x={4} y={-71} /><P d="M-5 -65l3 2l3 -2l3 2" strokeWidth="1.500" /><P c={C.butter} d="M-20 -78H20L10 -84L6 -96H-6L-10 -84Z" /></g>
    {/* front trees and animals */}
    <Broad x={372} y={1052} s={1.250} seed={31} c={C.leaf} c2={C.leaf2} /><Cone x={800} y={1176} s={1.300} seed={33} c={C.leaf2} /><Cone x={884} y={1192} s={0.95} seed={35} c={C.leaf} />
    <Bunny x={478} y={1044} s={1.100} /><Bunny x={516} y={1052} s={0.7} flip /><Squirrel x={430} y={1066} s={1} /><Hedgehog x={966} y={1130} s={1.100} />
    <Cone x={1246} y={1002} s={0.8} seed={37} c={C.leaf4} />
    <Bush x={1330} y={1160} w={130} h={50} c={C.leaf} seed={12} /><Bush x={1420} y={1172} w={110} h={38} c={C.leaf2} seed={13} /><Broad x={1590} y={1190} s={1.200} seed={41} c={C.leaf2} c2={C.leaf} /><Cone x={1722} y={1130} s={1.300} seed={43} c={C.leaf} /><Cone x={1790} y={1110} s={0.8} seed={45} c={C.leaf4} /><Cone x={1500} y={1120} s={0.8} seed={47} c={C.leaf4} />
    {/* old tree with the owl */}
    <P c={C.leaf4} d={blob(66, 1008, 96, 58, 14, 51) + blob(270, 1004, 76, 48, 12, 52)} /><P c={C.leaf2} d={blob(168, 958, 98, 48, 15, 53)} />
    <P c={C.bark} d="M118 1220C132 1160 134 1130 112 1090L58 1056L64 1046L118 1068L124 1006L138 1006L148 1070C160 1044 196 1040 230 1036L232 1046C200 1054 186 1070 180 1100C174 1140 184 1180 204 1220Z" /><P d="M140 1120q-6 24 0 44M160 1090q-4 20 2 34M156 1160q4 18 -2 34" />
    <P c={C.leaf3} d={blob(236, 1020, 52, 22, 10, 56)} /><P d="M60 990q5 5 9 0M100 1016q5 5 9 0M150 944q5 5 9 0M196 964q5 5 9 0M230 1016q5 5 9 0M262 1024q5 5 9 0M300 990q5 5 9 0M36 1022q5 5 9 0" />
    <Owl x={92} y={1066} s={0.95} />
    <Bush x={24} y={1206} w={110} h={46} c={C.leaf} seed={17} /><Fern x={258} y={1192} s={1.200} />
    <Shroom x={308} y={1152} s={1.100} /><Shroom x={336} y={1160} s={0.8} /><Shroom x={1494} y={1182} s={1} /><Shroom x={1522} y={1188} s={0.7} c={C.butter} />
    <Fern x={1688} y={800} s={0.7} /><Fern x={740} y={1138} s={0.8} c={C.leaf} /><Fern x={1220} y={1186} s={1.100} c={C.leaf} /><Fern x={1180} y={1000} s={0.7} />
    {[[420, 1152, 1], [452, 1172, .8], [762, 1010, .9], [1010, 1094, 1], [1060, 1168, 1], [1290, 962, .9], [1390, 950, .8], [1690, 1010, 1], [1652, 1120, .9], [1786, 1186, 1], [284, 930, .9], [30, 900, .8], [700, 1000, .7]].map(([x, y, s], i) => <Daisy key={i} x={x} y={y} s={s} />)}
    {[[380, 1180, 1], [820, 984, .8], [1000, 1180, 1], [1470, 940, .9], [1800, 1010, 1], [1390, 1190, .9], [224, 928, .8]].map(([x, y, s], i) => <Allium key={i} x={x} y={y} s={s} c={i % 2 ? '#FF9FC0' : C.lilac} />)}
    {[[30, 850], [300, 1000], [560, 1010], [660, 1050], [742, 1072], [930, 1070], [1180, 1044], [1290, 1112], [1420, 1080], [1690, 1060], [1660, 960], [1520, 836], [1720, 700], [440, 960], [240, 610], [320, 560], [130, 640], [180, 668], [718, 1186], [1130, 976], [1450, 700], [1700, 760], [1120, 1040], [420, 1100]].map(([x, y], i) => <Tuft key={i} x={x} y={y} s={0.9 + (i % 3) * 0.15} />)}
    <Moth x={540} y={980} /><Moth x={1350} y={930} s={0.8} c="#fff" /><Moth x={1000} y={1040} s={0.8} c={C.lilac} /><Moth x={300} y={840} s={0.8} c="#fff" />
    {/* rain barrel */}
    <g transform="translate(1468 850)"><P c={C.wood} d="M-14 -36Q0 -42 14 -36Q19 -18 14 0Q0 5 -14 0Q-19 -18 -14 -36Z" /><P d="M-16 -26Q0 -20 16 -26M-16 -10Q0 -4 16 -10" /><ellipse cx="0" cy="-36" rx="14" ry="4" fill={C.brook} /></g>
  </g>;
}

export const Estate = memo(function Estate() {
  return <svg className="estate" viewBox="0 0 1800 1200" width="1800" height="1200" aria-hidden="true">
    <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <Sky /><Hills /><Water /><House /><Bridge /><Garden /><Storm />
    </g>
  </svg>;
});

/* A slice of countryside for the study and verdict screens. */
export const Vista = memo(function Vista() {
  return <svg viewBox="0 0 1400 260" className="vista" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <P c={C.g3} d="M-10 190C160 80 330 90 470 180C640 90 860 90 980 180C1120 90 1300 90 1410 160V270H-10Z" />
      <P c={C.g2} d="M-10 220C240 150 460 200 700 210S1180 160 1410 210V270H-10Z" />
      {/* the house, from a polite distance */}
      <g transform="translate(1040 208)"><P c={C.cream} d="M-90 0V-60H90V0Z" /><P c={C.coral} d="M-104 -58L-74 -96H74L104 -58Z" /><P c={C.coral} d="M-50 -96v-18h16v18M36 -96v-18h16v18" /><P c={C.butter} d="M-72 -46h20v22h-20ZM-36 -46h20v22h-20ZM16 -46h20v22h-20ZM52 -46h20v22h-20Z" /><P c={C.wood2} d="M-9 0v-28q9 -10 18 0V0Z" /><P c="#D9F1FF" d="M90 0V-34Q112 -64 136 -34V0ZM106 0V-50M121 0V-50" /></g>
      <Cone x={900} y={222} s={0.9} seed={3} c={C.leaf2} /><Cone x={1220} y={214} s={0.8} seed={5} /><Broad x={1310} y={236} s={0.9} seed={7} /><Cone x={60} y={226} s={1} seed={8} /><Broad x={160} y={238} s={0.8} seed={2} c={C.leaf4} /><Cone x={620} y={226} s={0.7} seed={11} c={C.leaf2} />
      <P c={C.g1} d="M-10 244C300 214 700 250 1410 232V270H-10Z" />
      <Sheep x={420} y={236} /><Sheep x={480} y={240} s={0.8} flip /><Bunny x={760} y={246} s={0.8} /><Daisy x={330} y={248} s={0.8} /><Daisy x={700} y={250} s={0.7} /><Allium x={560} y={250} s={0.8} /><Daisy x={1130} y={250} s={0.8} /><Shroom x={840} y={248} s={0.8} />
    </g></svg>;
});

/* The same storm, for the opening screen. */
export const StormPiece = memo(function StormPiece({ className }) {
  return <svg viewBox="1110 10 620 350" className={className} style={{ overflow: "visible" }} aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round"><Storm /></g></svg>;
});
