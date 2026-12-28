/* The night sleeper, held on a viaduct: the 1800 × 1200 map. No lettering anywhere in this file, by design.
   Seen from the land: the engine points left (north), the far windows look at the sea. The dining car's far blinds are down. */
import React, { memo } from 'react';
import { INK, C, P, Limb, Dot, Cone, Broad, Bush, Tuft, Stone, Cloud, blob, scallops, rng, range } from '../../art/kit.jsx';
import { Critter, Sheep, Bunny, Owl, Duck, Cat, Hedgehog, Squirrel, Fish } from '../../art/critters.jsx';
import { Honoria, Lionel, Albert, Hugo, Guard, Driver } from './people.jsx';

const N = { sky: '#B4C9FA', sea: '#7FA0E6', sea2: '#93B1EE', snow: '#FFFFFF', snow2: '#EAF1FF', snow3: '#DCE7FD', glass: '#6F8ED6', pine: '#4FA57F', ice: '#CDEBFF' };
const Snow = ({ x1, x2, y, h = 12, seed = 1, drop = 6 }) => { /* a drift lying along a flat edge */
  const n = Math.max(3, Math.round((x2 - x1) / 34)), r = rng(seed), w = (x2 - x1) / n;
  const top = range(n + 1, i => [x1 + i * w, y - (i === 0 || i === n ? 0 : h * (0.55 + r() * 0.45))]);
  return <P c={N.snow} d={scallops(top, false, 0.8) + range(n, i => { const x = x2 - (i + 1) * w; return `Q${x + w / 2} ${y + drop * (r() * 1.6)} ${x} ${y}`; }).join('') + 'Z'} />;
};
const Icicles = ({ x, y, n = 6, w = 11, seed = 1 }) => { const r = rng(seed); return <P c={N.ice} d={range(n, i => `M${x + i * w} ${y}l${w / 2} ${8 + r() * 14}l${w / 2} ${-8}`).join('')} strokeWidth="1.500" />; };
const FLAKES = (() => { const r = rng(77); return range(120, () => ({ x: r() * 1800, y: -20 + r() * 440, r: 2.4 + r() * 3.4, d: r() * 9 })); })();
const LOW = (() => { const r = rng(31); return range(60, () => ({ x: r() * 1800, y: 850 + r() * 320, r: 2.4 + r() * 2.6, d: r() * 9 })); })();
const Flakes = ({ list }) => <g>{list.map((f, i) => <circle key={i} className="snow" style={{ animationDelay: -f.d + 's' }} cx={f.x} cy={f.y} r={f.r} fill="#fff" strokeWidth="1.300" />)}</g>;
const Fir = ({ x, y, s = 1, c = N.pine }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}><P c={C.bark2} d="M-5 -14H5V0H-5Z" />
  {[[0, 34, 40], [-26, 28, 34], [-50, 21, 30]].map(([dy, w, h], i) => <g key={i}><P c={c} d={`M0 ${dy - 12 - h}L${w} ${dy - 12}Q${w / 2} ${dy - 5} 0 ${dy - 12}Q${-w / 2} ${dy - 5} ${-w} ${dy - 12}Z`} /><P c={N.snow} d={`M0 ${dy - 12 - h}L${w * .56} ${dy - 12 - h * .44}q-6 6 -10 0q-5 7 -${w * .28} 1q-5 7 -${w * .28} -1q-5 6 -${w * .56 - 10} 0Z`} /></g>)}</g>;

function Sky() {
  return <g>
    <rect x="-20" y="-20" width="1840" height="720" fill={N.sky} stroke="none" />
    <g className="drift"><Cloud x={240} y={120} s={1.500} seed={3} /><Cloud x={840} y={84} s={1.700} seed={8} /></g><g className="drift slow"><Cloud x={540} y={208} s={1.200} seed={12} /><Cloud x={1210} y={190} s={1.300} seed={11} /><Cloud x={1560} y={90} s={1.800} seed={5} /></g>
    {/* geese who set off late */}
    {[[1010, 268], [1040, 256], [1070, 246], [1100, 256], [1130, 268]].map(([x, y]) => <P key={x} d={`M${x - 11} ${y - 5}q7 -5 11 4q4 -9 11 -4`} />)}
    <P c={N.sea} d="M-20 392H1820V760H-20Z" /><P d="M-20 392H1820" />
    {[[60, 420], [220, 440], [420, 414], [610, 426], [900, 412], [1080, 424], [1300, 418], [1460, 432], [1700, 416]].map(([x, y]) => <P key={x} d={`M${x} ${y}q8 -7 16 0t16 0t16 0`} stroke="#fff" />)}
    {/* lighthouse on its rock, and a small steamer */}
    <P c={N.snow2} d="M600 420Q612 388 640 386H690Q722 392 730 422Q664 432 600 420Z" /><P c="#fff" d="M650 388L656 306H680L686 388Z" /><P c={C.coral} d="M652.500 354L654.500 330H681.500L683.500 354Z" /><P c={C.butter} d="M657 306V288H679V306Z" /><P c={C.coral} d="M652 288Q668 270 684 288Z" /><P d="M644 294l-26 -7M644 303l-26 5M692 294l26 -7M692 303l26 5" stroke={C.butter} strokeWidth="4" />
    <g transform="translate(1400 398)"><P c="#5F7FC8" d="M-54 0L-46 18H42L56 -4H20V0Z" /><P c="#fff" d="M-36 0V-16H26V0Z" />{[-26, -10, 6].map(x => <circle key={x} cx={x + 2} cy="-8" r="3.500" fill={C.butter} />)}<P c={C.coral} d="M-8 -16V-42H8V-16Z" /><P c="#fff" d={blob(-10, -56, 14, 8, 7, 4) + blob(-34, -68, 18, 9, 8, 6)} /></g>
    {/* a seal, minding its own business */}
    <P c={C.stone} d="M1196 424C1192 400 1214 392 1222 408C1226 416 1228 420 1230 424Z" /><Dot x={1204} y={408} r={1.6} /><Dot x={1214} y={408} r={1.6} /><P d="M1206 414q3 3 6 0M1182 426q30 6 60 0" />
  </g>;
}

const House = ({ x, y, s = 1, c = C.cream, r = C.coral }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}><P c={c} d="M-34 0V-36H34V0Z" /><P c={r} d="M-42 -34L-26 -66H26L42 -34Z" /><P c={N.snow} d="M-34 -50L-26 -66H26L34 -50q-6 8 -12 0q-6 8 -12 0q-6 8 -12 0q-6 8 -12 0q-6 8 -12 0q-4 5 -8 0Z" /><P c={C.wood2} d="M12 -66v-16h11v16" /><P c={C.butter} d="M-25 -26h13v13h-13ZM12 -26h13v13H12Z" /><P c={C.wood2} d="M-6 0V-20Q0 -28 6 -20V0Z" /><P c="#fff" d={blob(20, -94, 9, 6, 6, 3) + blob(30, -108, 12, 7, 7, 4)} /></g>;
const Snowman = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}><circle cx="0" cy="-16" r="18" fill="#fff" /><circle cx="0" cy="-44" r="13" fill="#fff" /><Dot x={-5} y={-47} /><Dot x={4} y={-47} /><P c={C.amber} d="M0 -43l14 3l-14 2Z" /><P c={C.coral} d="M-12 -35Q0 -28 12 -35L13 -29Q0 -22 -13 -29ZM8 -28l7 14l-7 2l-4 -13Z" /><P c="#4A5A8C" d="M-15 -54H15M-9 -55V-68H9V-55Z" /><P d="M-17 -22L-32 -32M17 -22L32 -30M-28 -30l-1 -6" /><Dot x={0} y={-18} /><Dot x={0} y={-9} /></g>;
const Fox = p => <Critter {...p}><P c={C.coral} d="M-12 -4C-34 2 -42 -12 -34 -22C-28 -14 -20 -16 -10 -12Z" /><P c="#fff" d="M-34 -22C-42 -14 -40 -4 -30 -3Q-34 -12 -28 -16Z" /><P c={C.coral} d="M-14 0V-14C-10 -22 8 -22 14 -20V0H8L6 -8H-6L-8 0Z" /><P c={C.coral} d="M8 -18L6 -36L14 -30H20L28 -36L27 -20L18 -10Z" /><P c="#fff" d="M10 -18L18 -10L26 -18L18 -20Z" /><Dot x={13} y={-23} r={1.6} /><Dot x={22} y={-23} r={1.6} /><Dot x={18} y={-11} r={2.2} /></Critter>;
const Swan = p => <Critter {...p}><P c="#fff" d="M-20 -4C-26 -18 -8 -22 6 -12C4 -26 2 -40 12 -42C22 -42 22 -32 16 -30C12 -24 18 -10 12 -2C4 6 -14 6 -20 -4Z" /><P c={C.amber} d="M19 -38l9 4l-10 3Z" /><Dot x={14} y={-36} r={1.5} /><P d="M-12 -10q6 6 14 2" /></Critter>;
const Skater = ({ x, y, c, c2, flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -.8 : .8} .8)`} strokeWidth="2.500"><Limb d="M-2 -26L-6 -4M4 -26L20 -14" w={9} c={c2} line={2.5} /><P d="M-14 0H4M18 -5L30 -14" strokeWidth="3" /><P c={c} d="M-12 -28L-6 -54H8L14 -28Q0 -22 -12 -28Z" /><Limb d="M-6 -48L-24 -40M8 -48L26 -54" w={7} c={c} line={2.5} /><circle cx="2" cy="-66" r="12" fill={C.skin} /><P c={c2} d="M-11 -68C-10 -84 14 -84 15 -68Z" /><circle cx="2" cy="-82" r="4" fill="#fff" /><Dot x={4} y={-65} r={1.6} /><Dot x={11} y={-65} r={1.6} /><P d="M5 -59q3 2 5 0" /></g>;

function Valley() {
  return <g>
    <P c={N.snow3} d="M-20 760H1820V1220H-20Z" />
    <P c={N.snow2} d="M-20 900C120 850 260 860 400 910C560 860 700 870 840 920C1000 870 1200 850 1360 900C1500 850 1700 850 1820 890V1220H-20Z" />
    {/* the river, going out to sea without them */}
    <P c={N.sea2} d="M930 830C960 900 860 940 760 980C620 1040 660 1100 520 1220H1120C1080 1130 1180 1070 1130 990C1100 940 1060 900 1080 830Z" />
    {[[860, 1010], [760, 1080], [960, 1100], [1010, 960], [700, 1160], [980, 1180]].map(([x, y]) => <P key={x + y} d={`M${x} ${y}q9 -7 18 0t18 0t18 0`} stroke="#fff" />)}
    {[[900, 1060, 40, 13, 3], [820, 1140, 52, 15, 5], [1020, 1020, 34, 10, 7], [1040, 1150, 40, 12, 9], [990, 900, 26, 8, 2]].map(([x, y, a, b, k]) => <P key={x} c={N.ice} d={blob(x, y, a, b, 8, k, 1.4)} />)}
    <Swan x={890} y={1062} s={1} /><Swan x={924} y={1070} s={0.7} flip /><Duck x={1040} y={1148} s={0.9} /><Duck x={806} y={1138} s={0.9} flip /><Duck x={842} y={1142} s={0.6} flip /><Fish x={730} y={1112} s={0.8} c={C.butter} /><Fish x={1064} y={1090} s={0.8} flip />
    {/* the village on the near bank */}
    <House x={120} y={960} s={1.050} /><House x={222} y={974} s={0.9} c="#FFDCE6" r="#8FB4FF" /><House x={330} y={966} s={1.100} c="#FFF0AE" r={C.leaf4} /><House x={452} y={984} s={0.85} c={C.peri} />
    <P c={C.cream} d="M556 976V928H610V976ZM544 976V892H562V976Z" /><P c={C.leaf4} d="M540 892L553 852L566 892Z" /><P c={C.coral} d="M556 928L566 908H602L612 928Z" /><P c={C.butter} d="M572 952q5 -9 10 0v10h-10ZM592 952q5 -9 10 0v10h-10Z" /><P d="M553 852v-12M548 846h10M549 906h8" />
    <House x={1310} y={962} s={1} c="#E6D8FF" r={C.leaf4} /><House x={1424} y={978} s={0.9} /><House x={1700} y={972} s={1.100} c="#D7F0C2" />
    <P c={N.snow} d="M-20 990C160 960 380 990 560 996C640 1000 640 1060 560 1220H-20ZM1820 990C1640 960 1400 990 1240 1000C1170 1020 1120 1110 1150 1220H1820Z" />
    <P d="M70 1010C200 1060 330 1050 470 1024M1290 1012C1400 1050 1560 1060 1740 1010" stroke="#C3D2F4" strokeWidth="5" strokeDasharray="2 14" />
    {/* the pond, which is open for business */}
    <P c={N.ice} d={blob(290, 1130, 150, 46, 14, 21, 0.9)} /><P d="M200 1120q40 18 90 4M300 1150q40 -14 70 -2M230 1146q20 6 40 0" stroke="#8FB4E8" /><Skater x={240} y={1136} c={C.coral} c2="#5F7FC8" /><Skater x={336} y={1130} c={C.butter} c2={C.leaf2} flip /><Hedgehog x={290} y={1160} s={0.8} />
    <Fir x={40} y={1080} s={1.400} /><Fir x={90} y={1130} s={1} c={C.leaf2} /><Fir x={506} y={1120} s={1.300} c={C.leaf2} /><Fir x={452} y={1080} s={0.8} /><Fir x={30} y={1200} s={1.200} c={C.leaf4} /><Fir x={1230} y={1090} s={1.300} /><Fir x={1290} y={1130} s={0.9} c={C.leaf4} /><Fir x={1560} y={1010} s={0.9} c={C.leaf2} /><Fir x={1612} y={1030} s={1.200} /><Fir x={1770} y={1120} s={1.500} c={C.leaf2} /><Fir x={1710} y={1190} s={1.200} />
    <Snowman x={156} y={1070} s={0.95} /><Snowman x={1380} y={1090} s={1.150} /><Snowman x={1424} y={1096} s={0.7} /><Bunny x={1470} y={1140} /><Bunny x={1504} y={1148} s={0.7} flip /><Fox x={1600} y={1130} s={1.100} flip /><Sheep x={1530} y={1080} s={0.9} /><Sheep x={1484} y={1064} s={0.75} flip /><Sheep x={400} y={1052} s={0.8} /><Squirrel x={1660} y={1096} s={0.9} />
    {/* fox prints, unlike a passenger's */}
    {range(9, i => <g key={i}><Dot x={1330 + i * 27} y={1172 + (i % 2) * 9} r={3} c="#A9BDEB" /><Dot x={1324 + i * 27} y={1166 + (i % 2) * 9} r={1.700} c="#A9BDEB" /><Dot x={1335 + i * 27} y={1165 + (i % 2) * 9} r={1.700} c="#A9BDEB" /></g>)}
    {[[60, 1160], [420, 1180], [1200, 1180], [1350, 1140], [1560, 1190], [1650, 1160]].map(([x, y]) => <Tuft key={x} x={x} y={y} />)}
  </g>;
}

function Viaduct() {
  const A = [-120, 180, 480, 780, 1080, 1380, 1680];
  return <g>
    <P c={C.stone} fillRule="evenodd" d={`M-20 800H1820V1010H-20Z` + A.map(x => `M${x + 34} 1010V950C${x + 34} 850 ${x + 266} 850 ${x + 266} 950V1010Z`).join('')} stroke="none" />
    {A.map(x => <g key={x}><P d={`M${x + 34} 1010V950C${x + 34} 850 ${x + 266} 850 ${x + 266} 950V1010`} /><P d={`M${x + 24} 950C${x + 24} 836 ${x + 276} 836 ${x + 276} 950`} strokeWidth="1.500" /><P c={C.stone} d={`M${x - 34} 1010L${x - 40} 1026H${x + 40}L${x + 34} 1010Z`} /><Snow x1={x - 40} x2={x + 40} y={1012} h={9} seed={x + 500} /><P d={`M${x - 34} 960h26M${x} 976h30M${x - 20} 992h24M${x - 26} 926h20M${x + 4} 940h24`} strokeWidth="1.500" /></g>)}
    <P c="#C9CBDB" d="M-20 806H1820V830H-20Z" /><P d={range(46, i => `M${i * 40 + 10} 806v24`).join('')} strokeWidth="1.500" />
    <P d="M-20 790H1820" strokeWidth="5" /><P d={range(75, i => `M${i * 24 + 6} 793v8`).join('')} strokeWidth="5" stroke="#8A6A58" />
    <Snow x1={-20} x2={1820} y={812} h={14} seed={4} drop={8} /><Icicles x={60} y={831} n={8} seed={2} /><Icicles x={690} y={831} n={10} seed={3} /><Icicles x={1240} y={831} n={7} seed={6} /><Icicles x={1610} y={831} n={9} seed={8} />
  </g>;
}

const FLOOR = 736;
const Wheels = ({ xs, r = 23 }) => <>{xs.map(x => <g key={x}><circle cx={x} cy={789 - r} r={r} fill="#5E5A72" /><circle cx={x} cy={789 - r} r={r * .62} fill="#8C88A6" /><circle cx={x} cy={789 - r} r={r * .22} fill={C.butter} /></g>)}</>;
/* A carriage in section: shell, wall, dado and floor; the furniture goes in as children. */
const Car = ({ x, w, c, wall, dado, id, lamps = [], children }) => <g>
  <P c="#5E5A72" d={`M${x + 8} 742H${x + w - 8}V758H${x + 8}Z`} /><P c="#8C88A6" d={`M${x + w / 2 - 34} 756h68v16h-68Z`} /><Wheels xs={w < 300 ? [x + 50, x + w - 50] : [x + 40, x + 92, x + w - 92, x + w - 40]} />
  <P c={c} d={`M${x} 480H${x + w}V748H${x}Z`} /><rect x={x + 11} y="486" width={w - 22} height={FLOOR - 486} fill={wall} /><rect x={x + 11} y="652" width={w - 22} height={FLOOR - 652} fill={dado} />
  <P d={range(Math.floor((w - 30) / 24), i => `M${x + 24 + i * 24} 662V${FLOOR - 8}`).join('')} strokeWidth="1.200" opacity=".35" /><P d={`M${x + 11} 656H${x + w - 11}`} strokeWidth="1.500" />
  {children}
  <P c={C.cream} d={`M${x - 8} 486V478Q${x} 440 ${x + 46} 436H${x + w - 46}Q${x + w} 440 ${x + w + 8} 478V486Z`} /><P d={`M${x - 2} 470H${x + w + 2}`} strokeWidth="1.500" />
  {range(Math.round(w / 110), i => { const q = x + 60 + i * (w - 120) / Math.max(1, Math.round(w / 110) - 1); return <P key={i} c={C.stone} d={`M${q - 10} 436v-14h20v14Z`} />; })}
  <Snow x1={x + 4} x2={x + w - 4} y={441} h={20} seed={id} drop={9} />
  {lamps.map(q => <g key={q}><P d={`M${q} 486v12`} /><P c={C.butter} d={`M${q - 15} 514Q${q - 13} 498 ${q} 498T${q + 15} 514Z`} /><P d={`M${q - 5} 518h10`} /></g>)}
</g>;
/* A seaward window: a little night, and some of the snow. */
const Win = ({ x, y = 536, w = 70, h = 82, seed = 1, frost, children }) => { const r = rng(seed); return <g>
  <rect x={x} y={y} width={w} height={h} rx="8" fill={C.wood2} /><rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx="4" fill={N.glass} />
  <P d={`M${x + 6} ${y + h * .66}H${x + w - 6}`} stroke="#A9BDEB" strokeWidth="1.500" />{range(7, i => <Dot key={i} x={x + 13 + r() * (w - 26)} y={y + 13 + r() * (h - 28)} r={1.6 + r()} c="#fff" />)}
  {frost && <P c={N.snow2} fillRule="evenodd" d={`M${x + 6} ${y + 6}H${x + w - 6}V${y + h - 6}H${x + 6}Z` + blob(x + w / 2, y + h / 2, 17, 17, 12, 3, 1.5)} strokeWidth="1.500" />}
  <P c="#fff" d={`M${x + 7} ${y + h - 7}q8 -9 16 -5q8 -5 ${w - 46} 0q10 -5 16 5Z`} strokeWidth="1.500" />{children}</g>; };
const Curtains = ({ x, w = 70, c }) => <><P c={c} d={`M${x - 6} 556H${x + 14}Q${x + 14} 610 ${x - 2} 648H${x - 8}ZM${x + w + 6} 556H${x + w - 14}Q${x + w - 14} 610 ${x + w + 2} 648H${x + w + 8}Z`} /><P d={`M${x - 12} 556H${x + w + 12}`} strokeWidth="4" /></>;
const Case = ({ x, y, w, h, c, b }) => <g><P c={c} d={`M${x} ${y - h}H${x + w}V${y}H${x}Z`} /><P d={`M${x + w / 2 - 8} ${y - h}q8 -9 16 0`} /><P c={b || C.butter} d={`M${x + 7} ${y - h}h5V${y}h-5ZM${x + w - 12} ${y - h}h5V${y}h-5Z`} strokeWidth="1.500" /></g>;
const Rack = ({ x, w }) => <g><P d={`M${x} 542H${x + w}M${x + 6} 542l-4 -14M${x + w - 6} 542l4 -14`} strokeWidth="3.500" /><P d={range(Math.floor(w / 9), i => `M${x + 4 + i * 9} 542l5 7l5 -7`).join('')} strokeWidth="1.200" /></g>;
const Partition = ({ x }) => <P c={C.wood2} d={`M${x} 486h9V${FLOOR}h-9Z`} />;

function Engine() {
  return <g>
    <P c="#fff" d={blob(150, 382, 38, 26, 10, 3) + blob(206, 330, 52, 32, 12, 5) + blob(290, 286, 64, 36, 13, 7)} />
    <P c="#5E5A72" d="M30 742H440V760H30Z" /><P c="#5E5A72" d="M54 758H70V782H48Z" /><P c={C.coral} d="M34 736H62V758H34Z" />
    {/* boiler */}
    <P c={C.leaf2} d="M100 742V568H262V742Z" /><P c="#5E5A72" d="M58 742V590Q58 566 82 566H106V742Z" /><P c="#8C88A6" d="M58 592Q42 594 42 628T58 664Z" /><P d="M42 628H34M36 620v16" strokeWidth="3.500" /><P d="M122 568V742M170 568V742M218 568V742" stroke={C.butter} strokeWidth="6" /><P d="M119 568V742M125 568V742M167 568V742M173 568V742M215 568V742M221 568V742" strokeWidth="1.500" />
    <P c="#5E5A72" d="M92 568L98 514H88V500H130V514H120L126 568Z" /><P c={C.butter} d="M148 568Q150 540 164 540T180 568Z" /><P c={C.coral} d="M198 568V552H222V568Z" /><P d="M204 552v-8h12v8M106 676H262" />
    <Snow x1={128} x2={260} y={570} h={9} seed={12} /><Snow x1={86} x2={132} y={502} h={8} seed={14} />
    {/* lamp irons and buffer beam */}
    <P c={C.butter} d="M38 714h16v22H38Z" /><P d="M41 714q5 -10 10 0" /><P c={C.stone} d="M16 742H34V750H16ZM10 734H17V758H10Z" />
    {/* cab, open to the visitor */}
    <P c={C.leaf2} d="M262 742V524H384V742Z" /><rect x="274" y="540" width="100" height="196" fill={C.cream} /><rect x="286" y="554" width="52" height="46" rx="6" fill={N.glass} /><Dot x={300} y={570} r={2.500} c="#fff" /><Dot x={318} y={584} r={2} c="#fff" /><Dot x={326} y={566} r={2} c="#fff" />
    <P c="#5E5A72" d="M274 616H296V736H274Z" /><P c={C.amber} d="M276 664Q296 660 296 684T276 706Z" /><P c={C.butter} d="M276 674Q288 674 287 685T276 698Z" /><circle cx="306" cy="622" r="8" fill="#fff" /><P d="M306 622l3 -4M296 644h14M296 654h10" />
    <P c={C.coral} d="M250 526Q256 500 280 498H396V526Z" /><Snow x1={262} x2={392} y={501} h={14} seed={15} />
    <Driver x={348} y={736} s={1.180} />
    {/* driving wheels */}
    {[134, 200, 266].map(x => <g key={x}><circle cx={x} cy="759" r="30" fill={C.coral} /><circle cx={x} cy="759" r="22" fill={C.cream} /><P d={range(6, i => { const a = i * Math.PI / 3; return `M${x} 759L${x + Math.cos(a) * 22} ${759 + Math.sin(a) * 22}`; }).join('')} strokeWidth="3" /><circle cx={x} cy="759" r="6" fill={C.butter} /></g>)}<P c={C.stone} d="M92 762H270V771H92Z" /><P c={C.leaf2} d="M66 736H112V768H66Z" /><Wheels xs={[330, 376, 420]} r={17} />
    {/* tender */}
    <P c={C.leaf2} d="M392 742V604H446V742Z" /><P c="#4A4E6B" d={blob(419, 598, 26, 13, 9, 5)} /><Snow x1={398} x2={440} y={592} h={8} seed={20} /><P d="M392 700H446" stroke={C.butter} strokeWidth="5" />
  </g>;
}

const Bellows = ({ x, w }) => <g><P c="#5E5A72" d={`M${x} 500H${x + w}V742H${x}Z`} /><P d={range(Math.floor(w / 8), i => `M${x + 6 + i * 8} 500V742`).join('')} stroke="#8C88A6" /><P d={`M${x - 6} 766H${x + w + 6}`} strokeWidth="6" /></g>;

function Dining() {
  return <Car x={460} w={344} c="#F3A6A0" wall="#FFF0D0" dado={C.wood} id={31} lamps={[540, 632, 724]}>
    {/* every seaward blind is down, and iced to its sill */}
    {[484, 566, 648, 730].map((x, i) => <g key={x}><rect x={x} y="534" width="60" height="86" rx="6" fill={C.wood2} /><P c="#C9B6EC" d={`M${x + 6} 540H${x + 54}V608H${x + 6}Z`} /><P d={`M${x + 6} 556H${x + 54}M${x + 6} 573H${x + 54}M${x + 6} 590H${x + 54}`} strokeWidth="1.200" /><P d={`M${x + 30} 608v8`} /><Snow x1={x + 5} x2={x + 55} y={615} h={8} seed={i + 40} drop={3} /></g>)}
    {/* stove and cups */}
    <g transform="translate(494 736)"><P c="#5E5A72" d="M-15 0V-58H15V0ZM-6 -58V-116H6V-58" /><P c={C.amber} d="M-9 -44H9V-24H-9Z" /><P d="M-3 -44v20M3 -44v20" /><P c={C.coral} d="M-10 -58q-4 -16 10 -16t10 16Z" /><P d="M10 -68l8 -5" /></g>
    <Hugo x={572} y={736} s={1.200} />
    {/* the table laid for one, on the landward side */}
    <P d="M660 736V678M644 736H676" strokeWidth="7" /><P c="#fff" d="M612 664H708L712 700q-9 8 -18 0q-8 9 -17 0q-9 9 -17 0q-9 9 -17 0q-8 9 -17 0q-9 8 -18 0Z" /><ellipse cx="660" cy="664" rx="48" ry="8" fill="#fff" />
    <P c={C.peri} d="M636 648H654Q654 662 645 662T636 648ZM654 651q8 1 0 8" /><P c={C.stone} d="M664 658h26l-4 6h-18Z" /><P d="M668 657l8 -5M674 657l9 -3M680 657l6 -6" stroke={INK} strokeWidth="5" /><P d="M668 657l8 -5M674 657l9 -3M680 657l6 -6" stroke={C.butter} strokeWidth="2.500" /><P c={C.coral} d="M698 660v-14h5v14Z" /><P c="#FF9FC0" d={blob(700, 641, 7, 6, 5, 3)} strokeWidth="1.500" />
    {/* waste-paper basket */}
    <P c={C.wood} d="M728 700H768L762 736H734Z" /><P d="M730 710H766M732 722H764M740 700l3 36M756 700l-3 36" strokeWidth="1.500" /><P c="#FFE9B8" d="M733 700l5 -14l10 4l3 -6l6 7l7 -3v12Z" />
  </Car>;
}
function Sleeper() {
  return <Car x={846} w={626} c="#8FB4FF" wall="#EDE4FF" dado={C.wood} id={52} lamps={[1012, 1206, 1392]}>
    {/* somebody with a cough, in the Captain's berth */}
    <rect x="857" y="486" width="68" height="250" fill="#D7F0C2" stroke="none" /><Win x={862} y={530} w={56} h={62} seed={3} /><P c={C.wood} d="M857 700H925V736H857Z" /><P c="#fff" d="M860 700V684Q870 676 880 684V700Z" /><circle cx="876" cy="680" r="11" fill={C.skin} /><P d="M871 680q3 2 5 0M880 681q3 2 5 0" /><P c="#fff" d={blob(874, 669, 13, 7, 7, 3)} /><P c={C.coral} d="M880 700Q884 680 902 684T925 690V712H872Q872 702 880 700Z" /><P d="M896 684V712M912 687V712" stroke="#fff" strokeWidth="3" /><P d="M890 676q6 -2 8 -7M892 683q8 1 12 -3M888 669q3 -3 2 -8" strokeWidth="1.500" />
    <Partition x={925} />
    {/* Compartment Three */}
    <rect x="934" y="486" width="166" height="165" fill="#D9F1FF" stroke="none" /><Rack x={944} w={146} /><Case x={950} y={540} w={44} h={26} c={C.leaf4} /><Stone x={1012} y={540} s={0.8} /><Stone x={1034} y={540} s={1} c={C.coral} /><Stone x={1056} y={540} s={0.7} c={C.lilac} /><P c={C.wood2} d="M1068 540v-22h5v22M1060 524h20v-7h-20Z" />
    <Win x={972} y={560} w={78} h={78} seed={5} />
    <P c={C.wood2} d="M936 706H976V736H936ZM936 660H944V706H936Z" /><P c={C.leaf4} d="M936 694H978V708H936Z" />
    <P c={C.wood} d="M1046 662H1100V670H1046Z" /><P d="M1092 670L1062 700" strokeWidth="4" /><P c="#fff" d="M1054 660l3 -12q8 -4 15 0q7 -4 15 0l3 12Z" /><P d="M1072 648v12M1060 653h7M1077 653h7" strokeWidth="1.500" /><P d="M1086 646l8 -12" stroke={INK} strokeWidth="5" /><P d="M1086 646l8 -12" stroke={C.butter} strokeWidth="2.500" />
    <Lionel x={1012} y={736} s={1.200} /><P c={C.coral} d="M1068 736V712H1084V736ZM1084 716q8 4 0 12" /><P d="M1072 706q-3 -4 0 -7M1080 706q-3 -4 0 -7" />
    <Partition x={1100} />
    {/* Compartment Four */}
    <rect x="1109" y="486" width="204" height="165" fill="#FFDCE6" stroke="none" /><Rack x={1116} w={190} /><P c="#FF9FC0" d="M1120 540V512H1162V540Z" /><P c={C.lilac} d="M1116 514V504H1166V514Z" /><P d="M1141 504V540" stroke="#fff" strokeWidth="4" /><P d="M1141 504q-12 -12 -10 0h20q2 -12 -10 0" /><Case x={1176} y={540} w={56} h={30} c={C.coral} /><Case x={1184} y={510} w={36} h={18} c={C.leaf4} /><Case x={1244} y={540} w={50} h={24} c={C.lilac} />
    <Win x={1128} y={560} w={70} h={76} seed={9} /><Curtains x={1128} c="#FF9FC0" />
    {/* the berth, abruptly vacated */}
    <P c={C.wood2} d="M1111 716H1176V736H1111Z" /><P c="#fff" d="M1112 716V700Q1140 692 1176 702V716Z" /><P c="#fff" d="M1112 702q2 -20 20 -16q12 4 10 16Z" /><P c={C.lilac} d="M1140 704Q1160 690 1178 704L1174 730q-6 5 -11 0q-6 5 -11 0q-6 4 -10 -2Z" />
    {/* the little shelf */}
    <P c={C.wood} d="M1250 664H1313V672H1250Z" /><P d="M1258 672l10 12M1306 672l-10 12" /><P c="#5F7FC8" d="M1262 664V650H1296V664Z" /><P c="#B2455E" d="M1262 650L1267 630H1301L1296 650Z" /><P c="#C9D6FF" d="M1268 646l2 -11h25l-2 11Z" /><P c="#5F7FC8" d="M1264 652q8 -6 16 -3t16 1" strokeWidth="1.500" /><P c={C.leaf} d="M1302 664v-14h3v-6h5v6h2v14Z" />
    <Honoria x={1212} y={736} s={1.180} />
    <Partition x={1313} />
    {/* the vestibule: stool, hook, frost, a view */}
    <rect x="1322" y="486" width="139" height="165" fill={C.cream} stroke="none" /><P c={C.wood2} d="M1328 552h32v9h-32Z" /><P d="M1344 561v7" strokeWidth="4" /><circle cx="1344" cy="575" r="6" stroke={INK} strokeWidth="6" /><circle cx="1344" cy="575" r="6" stroke={C.butter} strokeWidth="3" /><P d="M1344 581v18M1344 597h7M1344 591h5" strokeWidth="3" />
    <Win x={1386} y={534} w={68} h={84} seed={12} frost /><P c={C.wood} d="M1380 616H1460V624H1380Z" /><P d="M1418 612l13 -3" stroke={INK} strokeWidth="6" /><P d="M1418 612l8 -2" stroke="#fff" strokeWidth="3" /><P d="M1427 610l4 -1" stroke={C.butter} strokeWidth="3.500" /><Dot x={1408} y={613} r={2} c="#8C88A6" /><Dot x={1413} y={614} r={1.500} c="#8C88A6" />
    <P c={C.coral} d="M1398 692H1436V700H1398Z" /><P d="M1404 700l-5 36M1430 700l5 36M1402 718h30" strokeWidth="3.500" /><P c={C.butter} d="M1408 692v-14h14v14ZM1422 681q7 3 0 8" />
    <Albert x={1356} y={736} s={1.200} />
  </Car>;
}
const Sack = ({ x, y, s = 1, c = C.wood }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}><P c={c} d="M-24 0C-32 -20 -22 -38 -9 -46L-13 -58Q0 -52 13 -58L9 -46C22 -38 32 -20 24 0Q0 5 -24 0Z" /><P d="M-10 -46Q0 -41 10 -46" stroke={C.coral} strokeWidth="4" /><P d="M-12 -28q4 10 2 20M10 -30q-2 8 1 16" strokeWidth="1.500" /></g>;
function Van() {
  return <Car x={1516} w={268} c="#A97C5B" wall="#E3F3D3" dado={C.wood2} id={73} lamps={[1650]}>
    <Win x={1536} y={536} w={58} h={66} seed={15} /><Rack x={1626} w={140} /><Case x={1632} y={540} w={50} h={28} c="#8FB4FF" /><P c={C.leaf} d="M1700 540V516H1756V540Z" /><P d="M1710 516V540M1722 516V540M1734 516V540M1746 516V540" strokeWidth="1.500" />
    {/* a hen travelling on official business */}
    <P c="#fff" d="M1716 540q-4 -16 10 -14q4 -10 10 -6q6 6 1 20Z" /><P c={C.coral} d="M1728 521q4 -6 8 0Z" /><Dot x={1733} y={526} r={1.400} />
    {/* bicycle */}
    <circle cx="1700" cy="620" r="25" /><circle cx="1748" cy="620" r="19" /><P d="M1700 620L1716 590H1740L1748 620M1716 590L1726 620L1740 590M1712 584h10M1738 590l-2 -10l10 -2" stroke={C.coral} strokeWidth="4" />
    <Guard x={1562} y={736} s={1.150} />
    <Sack x={1722} y={690} s={0.9} c={C.cream} /><Sack x={1704} y={736} s={1.050} /><Sack x={1750} y={736} s={1.100} c="#F0D2A8" />
    {/* the tail of a stowaway */}
    <g className="critter"><P c="#E9B98A" d="M1680 730C1672 720 1666 706 1672 694C1680 694 1684 706 1688 716Z" /></g>
    <ellipse cx="1650" cy="730" rx="22" ry="6" fill="#8FB4FF" /><ellipse cx="1650" cy="728" rx="15" ry="3.500" fill="#fff" strokeWidth="1.500" /><P c={C.coral} d="M1614 734q-2 -10 9 -9q12 1 16 9Z" /><P d="M1617 727l3 3l3 -3l3 3" strokeWidth="1.500" />
  </Car>;
}

function Track() {
  return <g><Snow x1={-20} x2={1820} y={800} h={9} seed={9} drop={5} /><Owl x={1590} y={428} s={0.8} /><Cat x={742} y={424} s={0.75} />
    {/* two gulls on the dining car, discussing the menu */}
    {[[600, 424, 1], [626, 424, -1]].map(([x, y, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${k} 1)`}><P c="#fff" d="M-12 -4C-16 -8 -6 -14 2 -14C2 -24 14 -24 13 -14C12 -4 6 0 -2 0Z" /><P c={C.butter} d="M13 -17l7 2l-7 2Z" /><Dot x={8} y={-17} r={1.400} /><P c={C.stone} d="M-14 -5q8 -8 14 -4q-4 5 -14 4Z" /></g>)}</g>;
}

export const Estate = memo(function Estate() {
  return <svg className="estate" viewBox="0 0 1800 1200" width="1800" height="1200" aria-hidden="true">
    <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <Sky /><Flakes list={FLAKES} /><Valley /><Viaduct /><Bellows x={806} w={38} /><Bellows x={1474} w={40} /><Dining /><Sleeper /><Van /><Engine /><Track /><Flakes list={LOW} />
    </g></svg>;
});

/* The train from a polite distance, for the study and verdict screens. */
export const Vista = memo(function Vista() {
  const cars = [['#F3A6A0', 640], ['#8FB4FF', 772], ['#A97C5B', 904]];
  return <svg viewBox="0 0 1400 260" className="vista" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <P c={N.snow3} d="M-10 170C160 70 330 90 470 160C640 100 860 100 980 160C1120 80 1300 80 1410 150V270H-10Z" />
    {[80, 240, 400, 560, 720, 880, 1040, 1200, 1360].map(x => <P key={x} c={C.stone} d={`M${x - 80} 150H${x + 80}V240H${x + 64}V210C${x + 64} 168 ${x - 64} 168 ${x - 64} 210V240H${x - 80}Z`} />)}<Snow x1={-10} x2={1410} y={152} h={8} seed={3} />
    <g><P c={C.leaf2} d="M500 140V104H586V140Z" /><P c={C.coral} d="M580 140V88H626V140Z" /><P c={C.butter} d="M590 98h24v18h-24Z" /><P c="#5E5A72" d="M508 104V82H524V104ZM492 146l8 -10h30v10Z" /><P c="#fff" d={blob(534, 70, 16, 9, 8, 3) + blob(566, 62, 22, 11, 9, 5)} />{[514, 546, 578, 610].map(x => <circle key={x} cx={x} cy="140" r="9" fill="#5E5A72" />)}
      {cars.map(([c, x]) => <g key={x}><P c={c} d={`M${x} 140V96H${x + 122}V140Z`} /><P c={C.cream} d={`M${x - 4} 96Q${x} 84 ${x + 14} 84H${x + 108}Q${x + 122} 84 ${x + 126} 96Z`} />{range(4, i => <rect key={i} x={x + 9 + i * 28} y="103" width="18" height="17" rx="3" fill={x === 640 ? '#C9B6EC' : C.butter} />)}{[20, 100].map(q => <circle key={q} cx={x + q} cy="141" r="8" fill="#5E5A72" />)}<Snow x1={x + 2} x2={x + 120} y={87} h={7} seed={x} drop={3} /></g>)}</g>
    <P c={N.snow2} d="M-10 226C240 180 460 214 700 220S1180 190 1410 220V270H-10Z" />
    <Fir x={70} y={236} s={0.9} /><Fir x={130} y={244} s={0.7} c={C.leaf2} /><Fir x={1290} y={236} s={1} c={C.leaf2} /><Fir x={1350} y={246} s={0.7} /><Fir x={340} y={240} s={0.6} /><House x={1130} y={236} s={0.8} /><House x={1200} y={242} s={0.65} c="#FFF0AE" r="#8FB4FF" /><Snowman x={240} y={246} s={0.8} /><Bunny x={470} y={250} s={0.8} /><Fox x={760} y={252} s={0.8} /><Sheep x={960} y={248} s={0.8} />
    <P c={N.snow} d="M-10 252Q340 240 700 254T1410 248V270H-10Z" />
  </g></svg>;
});

/* A sleepy cloud, for the opening screen. */
export const StormPiece = memo(function StormPiece({ className }) {
  const fl = range(34, i => ({ x: 1204 + (i % 9) * 52 + (i * 31) % 37, y: 176 + Math.floor(i / 9) * 46 + (i * 17) % 29, r: 4 + i % 4, d: i * 0.7 }));
  return <svg viewBox="1110 10 620 350" className={className} style={{ overflow: 'visible' }} aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round"><Flakes list={fl} />
    <P c="#fff" d={scallops([[1200, 150], [1192, 118], [1222, 88], [1262, 84], [1290, 50], [1346, 34], [1396, 46], [1440, 24], [1500, 30], [1532, 62], [1586, 62], [1622, 90], [1650, 118], [1640, 150]], false, 0.6) + 'Q1420 166 1200 150Z'} />
    <P d="M1398 98q8 7 16 0M1438 98q8 7 16 0M1420 114q6 5 12 0" /><ellipse cx="1390" cy="110" rx="9" ry="5" fill="#FFB9A8" stroke="none" /><ellipse cx="1462" cy="110" rx="9" ry="5" fill="#FFB9A8" stroke="none" /><P d="M1250 118q14 -16 30 -6M1560 112q12 -12 28 -2" /></g></svg>;
});
