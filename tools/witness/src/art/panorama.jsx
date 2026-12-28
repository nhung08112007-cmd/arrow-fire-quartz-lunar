/* The case room's own picture: many places, one night. */
import React, { memo } from 'react';
import { INK, C, P, Cone, Broad, Bush, Daisy, Tuft, Cloud, Dot, blob, range } from './kit.jsx';

const Manor = () => <g transform="translate(180 232)">
  <P c={C.cream} d="M-110 0V-76H110V0Z" /><P c={C.coral} d="M-126 -74L-92 -118H92L126 -74Z" /><P d="M-108 -90q8 8 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0M-96 -104q8 8 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0" strokeWidth="1.500" /><P c="#EE8168" d="M-66 -118v-24h20v24M46 -118v-24h20v24" />
  {[-92, -56, 34, 70].map(x => <g key={x}><rect x={x} y="-58" width="22" height="28" fill={C.butter} /><P d={`M${x + 11} -58v28M${x} -44h22`} strokeWidth="1.500" /></g>)}<P c={C.wood2} d="M-14 0V-36Q0 -52 14 -36V0Z" /><Dot x={8} y={-18} /></g>;
const Wheel = ({ x, r = 11 }) => <g><circle cx={x} cy={-r} r={r} fill="#5E5A72" /><circle cx={x} cy={-r} r={r * .4} fill={C.butter} /></g>;
const Train = () => <g transform="translate(400 232)">
  <P c={C.stone} d="M-30 0H440V8H-30Z" /><P d={range(23, i => `M${-22 + i * 20} 8v7`).join('')} />
  {[0, 142].map((x, k) => <g key={x} transform={`translate(${x} 0)`}><P c={k ? C.lilac : '#8FB4FF'} d="M0 -12V-64H132V-12Z" /><P c={C.cream} d="M-4 -64Q0 -76 12 -76H120Q132 -76 136 -64Z" />{[10, 40, 70, 100].map((a, i) => <g key={a}><rect x={a} y="-54" width="22" height="22" rx="3" fill={C.butter} />{(i + k) % 3 === 0 && <><P c="#4A4E6B" d={`M${a + 4} -32q0 -10 7 -10t7 10Z`} /><circle cx={a + 11} cy="-45" r="4.500" fill={C.skin} strokeWidth="1.500" /></>}</g>)}<P d="M0 -24H132" /><Wheel x={26} /><Wheel x={106} /><P d="M132 -16h10" strokeWidth="4" /></g>)}
  <g transform="translate(284 0)"><P c={C.coral} d="M0 -12V-78H44V-12Z" /><P c={C.cream} d="M-6 -78H50V-86H-6Z" /><rect x="10" y="-68" width="24" height="22" fill={C.butter} /><P c={C.leaf2} d="M44 -14V-54H104Q114 -54 114 -34T104 -14Z" /><P d="M62 -54V-14M84 -54V-14" /><P c="#5E5A72" d="M86 -54V-74H82V-82H104V-74H100V-54Z" /><P c={C.butter} d="M60 -54q8 -14 16 0Z" /><P c={C.coral} d="M108 -14H126L134 0H108Z" /><circle cx="114" cy="-46" r="6" fill={C.butter} /><Wheel x={20} r={13} /><Wheel x={58} r={13} /><Wheel x={92} r={9} /><P d="M20 -13H58" strokeWidth="4" /></g>
  <P c="#fff" d={blob(384, -108, 22, 14, 9, 3) + blob(346, -134, 30, 17, 10, 5) + blob(292, -156, 36, 18, 11, 7)} /></g>;
const Theatre = () => <g transform="translate(950 236)">
  <P c={C.butter} d="M-84 0V-116H84V0Z" /><P c={C.coral} d="M-94 -116H94V-128H-94Z" /><P c={C.cream} d="M-76 -128L0 -176L76 -128Z" /><P c="#fff" d="M-20 -158q10 6 20 0q2 18 -10 22q-12 -4 -10 -22Z" transform="translate(10 6)" /><P d="M-5 -146l3 2M5 -146l-3 2M-4 -138q4 4 8 0" strokeWidth="1.500" />
  {[-70, -36, 24, 58].map(x => <P key={x} c={C.cream} d={`M${x} 0V-100h12V0ZM${x - 4} -100h20v-8h-20Z`} />)}<P c="#C9566B" d="M-20 0V-84H20V0Z" /><P c="#E57B86" d="M-20 -84Q-18 -34 -20 -2Q-4 -30 0 -84ZM20 -84Q18 -34 20 -2Q4 -30 0 -84Z" /><P c={C.peri} d="M-30 -84H30V-96H-30Z" />{range(5, i => <circle key={i} cx={-22 + i * 11} cy="-90" r="2.500" fill={C.butter} strokeWidth="1.200" />)}<P c={C.stone} d="M-94 0H94V8H-94Z" />
  {[-50, 44].map(x => <P key={x} c="#fff" d={`M${x - 2} -76h18v28h-18Z`} />)}<P d="M-46 -66h10M-46 -58h10M48 -66h10M48 -58h10" strokeWidth="1.500" /></g>;
const Coast = () => <g>
  <P c={C.brook} d="M1090 232Q1150 214 1210 226T1330 222T1420 226V330H1070Z" /><P d="M1130 256q8 -6 16 0t16 0M1330 270q8 -6 16 0t16 0M1240 284q8 -6 16 0t16 0" stroke="#fff" />
  <g transform="translate(1330 232)"><P c="#5F7FC8" d="M-54 0L-46 20H42L56 -4H20V0Z" /><P c="#fff" d="M-36 0V-18H26V0Z" />{[-26, -10, 6].map(x => <circle key={x} cx={x + 2} cy="-9" r="3.500" fill={C.butter} />)}<P c={C.coral} d="M-16 -18V-42H-2V-18ZM4 -18V-42H18V-18Z" /><P c="#fff" d={blob(-26, -56, 14, 8, 7, 4) + blob(-52, -68, 18, 9, 8, 6)} /></g>
  <P c={C.stone} d="M1140 240Q1150 206 1172 204H1222Q1244 210 1250 240Q1196 252 1140 240Z" /><P c="#fff" d="M1180 204L1186 96H1210L1216 204Z" /><P c={C.coral} d="M1181.500 178L1183.200 150H1212.800L1214.500 178ZM1184.800 124L1186 104H1210L1211.200 124Z" /><P c={C.butter} d="M1187 92V72H1209V92Z" /><P c={C.coral} d="M1182 72Q1198 52 1214 72Z" /><P c={C.stone} d="M1180 92H1216V98H1180Z" /><P d="M1172 78l-34 -10M1172 88l-34 6M1224 78l34 -10M1224 88l34 6" stroke={C.butter} strokeWidth="4" /></g>;

export const Panorama = memo(function Panorama({ viewBox = '0 0 1400 300', ...o }) {
  return <svg viewBox={viewBox} preserveAspectRatio="xMidYMax slice" aria-hidden="true" {...o}><g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {[[430, 20, 7], [610, -30, 9], [820, 24, 6], [1080, 50, 8], [1290, 20, 7], [380, -120, 6], [1240, -130, 8], [60, 60, 7]].map(([x, y, r]) => <path key={x} transform={`translate(${x} ${y})`} d={`M0 ${-r}Q1 -1 ${r} 0Q1 1 0 ${r}Q-1 1 ${-r} 0Q-1 -1 0 ${-r}Z`} fill="#fff" strokeWidth="1.500" />)}
    <Cloud x={1080} y={6} s={0.9} seed={4} /><Cloud x={420} y={-50} s={0.8} seed={9} />
    <P c={C.g3} d="M-10 190C120 90 300 110 430 180C600 110 780 120 900 180C980 150 1060 160 1150 232L1100 310H-10Z" />
    <Coast /><P c={C.g2} d="M-10 226C300 206 700 236 1060 232Q1120 236 1150 262Q1110 290 1130 312H-10Z" />
    <Cone x={26} y={236} s={0.9} seed={3} c={C.leaf2} /><Cone x={334} y={236} s={0.8} seed={5} /><Broad x={846} y={238} s={0.72} seed={7} c={C.leaf4} /><Cone x={1078} y={244} s={0.8} seed={8} c={C.leaf2} />
    <Manor /><Theatre /><P c={C.g1} d="M-10 250C300 232 820 248 1060 250Q1100 262 1086 312H-10Z" /><g transform="translate(0 22)"><Train /></g>
    <Bush x={90} y={272} w={80} h={22} seed={3} /><Bush x={980} y={278} w={100} h={22} seed={5} c={C.leaf} />
    {[[200, 284], [330, 290], [880, 288], [1040, 290], [30, 292]].map(([x, y]) => <Daisy key={x} x={x} y={y} s={0.75} />)}{[[260, 286], [930, 292], [140, 294]].map(([x, y]) => <Tuft key={x} x={x} y={y} />)}
  </g></svg>;
});
