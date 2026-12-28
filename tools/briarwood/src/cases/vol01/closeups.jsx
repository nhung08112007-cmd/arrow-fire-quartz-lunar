/* Close-up drawings for the seven exhibits, viewBox 0 0 320 190. */
import React from 'react';
import { INK, C, P, Dot, Stone, Drop, blob, range } from '../../art/kit.jsx';

const ART = {
  glass: <>
    <rect width="320" height="190" fill="#CFE6D2" stroke="none" /><P c={C.wood} d="M-5 128H325V195H-5ZM-5 150H325" />
    <P c="#fff" d="M52 40H76V66Q104 82 100 140H28Q24 82 52 66Z" /><P c={C.wine} d="M29 106Q64 98 99 106Q101 124 100 140H28Q27 124 29 106Z" /><circle cx="64" cy="28" r="12" fill={C.peri} /><P d="M42 92q-5 14 -4 30" stroke="#fff" strokeWidth="4" />
    <P c="#fff" d="M150 36H210Q212 88 184 96V142Q206 144 208 152H152Q154 144 176 142V96Q148 88 150 36Z" /><P c={C.wine} d="M150 62Q180 56 210 62Q208 90 180 93Q152 90 150 62Z" /><P d="M158 44q-1 16 2 26" stroke="#fff" strokeWidth="4" />
    <P d="M166 24q-8 -8 0 -14M182 22q-8 -10 0 -18M198 24q-8 -8 0 -14" stroke="#6F9A5B" />
    <P c={C.stone} d="M226 158Q270 170 314 158V168Q270 180 226 168Z" /><P c={C.butter} d="M238 152a11 11 0 1 0 22 0a11 11 0 1 0 -22 0M260 148h40v8h-6v7h-7v-7h-5v5h-6v-5h-16ZM245 152a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /></>,
  blotter: <>
    <rect width="320" height="190" fill={C.wood} stroke="none" /><P d="M0 30H320M0 92H320M0 156H320M60 0V30M210 30V92M40 92V156" strokeWidth="1.500" />
    <rect x="46" y="10" width="228" height="172" rx="6" fill={C.leaf2} /><P c="#1F7D4E" d="M46 40V10H78ZM274 150V182H242Z" />
    <P c="#fff" d="M92 16H230V178H92Z" /><P d="M108 100h104M108 112h96M108 124h104M108 136h70M108 148h40" strokeWidth="1.600" opacity=".55" />
    <circle cx="204" cy="152" r="17" stroke={C.wine} strokeWidth="4" /><P d="M190 162a17 17 0 0 0 10 7" stroke="#D88A9A" strokeWidth="2" />
    <P c={C.amber} d="M112 60C110 14 196 14 194 60C194 84 112 84 112 60Z" /><P c="#FFD08A" d="M124 46Q130 28 150 26Q136 36 132 52Z" stroke="none" /><P d="M116 68Q153 86 190 68" /><P d="M160 25L150 40L162 48L148 60L156 68L150 80M162 48L176 54M150 40L138 42" strokeWidth="2.600" />
    <P c="#fff" d="M262 40C284 30 300 50 296 78Q272 74 262 40Z" /><P d="M262 40L290 72M284 64L270 122" /></>,
  monkshood: <>
    <rect width="320" height="190" fill="#D9F1FF" stroke="none" /><P d="M60 0V130M250 0V130M0 60H320" stroke="#fff" strokeWidth="8" /><P c="#fff" d="M-5 130H325V195H-5Z" /><P d="M0 160H320M40 130l-14 65M110 130l-6 65M180 130l4 65M250 130l14 65" />
    <P d="M150 116C148 80 152 50 146 24M176 116C184 90 186 74 184 44M112 112Q92 96 88 62" stroke="#2F8F5A" strokeWidth="6" /><P c="#E4FFA8" d="M82 64l2 -12l5 6l4 -9l3 13Z" /><Drop x={76} y={34} s={0.7} />
    {[[146, 20], [138, 38], [156, 42], [142, 60], [158, 68], [184, 38], [176, 56], [194, 60], [182, 78]].map(([x, y], i) => <P key={i} c={i % 2 ? '#8C6FE0' : '#7A5BD0'} d={`M${x - 11} ${y + 9}C${x - 13} ${y - 16} ${x + 13} ${y - 18} ${x + 11} ${y + 9}Q${x} ${y} ${x - 11} ${y + 9}Z`} />)}
    <P c={C.leaf2} d="M152 112C120 108 108 96 108 84C130 84 146 94 152 112C160 90 186 86 208 88C204 102 184 112 152 112Z" />
    <P c={C.coral} d="M108 110H206V126H198L188 170H126L116 126H108ZM116 126H198" />
    <P c="#5A4032" d={blob(224, 168, 44, 11, 12, 3)} /><P c="#5A4032" d="M196 146q8 -8 16 0q-6 8 -16 0ZM274 150q6 -6 12 0q-5 6 -12 0ZM90 178q6 -6 12 0q-6 5 -12 0Z" /><Dot x={210} y={166} r={2} c="#fff" /><Dot x={236} y={170} r={2} c="#fff" />
    <P d="M252 140Q276 128 296 134" stroke="#2F8F5A" strokeWidth="5" /><P c="#7A5BD0" d="M290 142C284 124 306 118 308 136Q298 134 290 142Z" /></>,
  letters: <>
    <rect width="320" height="190" fill="#7D83A6" stroke="none" /><P d="M0 20H320M0 172H320" /><Dot x={20} y={10} r={4} c="#fff" /><Dot x={300} y={10} r={4} c="#fff" />
    <P c="#3F4360" d="M46 168V62Q160 -6 274 62V168Z" /><P c={C.coral} d="M96 160Q84 116 110 98Q112 114 124 118Q124 82 152 66Q148 94 168 104Q178 92 176 78Q206 104 200 134Q212 130 214 118Q230 140 220 160Z" /><P c={C.butter} d="M126 160Q120 134 142 122Q146 136 160 132Q176 138 184 160Z" />
    <P c="#EDEDF2" d={blob(160, 160, 104, 13, 20, 6)} />
    <g transform="rotate(-9 190 130)"><P c="#FFF3DC" d="M150 158V96L160 100L168 92L176 101L188 94L196 103L210 97L222 105L232 100V158Z" /><P d="M150 96L160 100L168 92L176 101L188 94L196 103L210 97L222 105L232 100" stroke="#5A4032" strokeWidth="5" /><P d="M160 118q6 -8 10 0t10 0t10 0t10 -1M160 132q5 -7 9 0t10 0t9 0M160 146q5 -7 9 0t10 0" stroke="#7A5BD0" /><P c="#FF9FC0" d="M206 124h20v24h-20Z" strokeDasharray="3 2" /><P c="#fff" d="M216 141q-8 -6 -4 -10q3 -2 4 1q1 -3 4 -1q4 4 -4 10Z" /></g></>,
  specks: <>
    <rect width="320" height="190" fill={C.wood} stroke="none" /><P d="M0 38H320M0 86H320M0 134H320M80 0V38M240 38V86M120 86V134M210 134V190M40 134V190" /><P d="M20 58q30 -6 60 0M150 20q30 6 60 0M170 112q30 -6 60 0M70 166q30 6 60 0" strokeWidth="1.300" opacity=".5" />
    <g transform="translate(-8 0)"><P c="#5A4032" d={blob(76, 128, 19, 13, 8, 4)} /><P c="#5A4032" d={blob(150, 84, 15, 11, 7, 7)} /><P c="#5A4032" d={blob(222, 46, 12, 9, 7, 2)} /></g>
    <P d="M56 122q6 -5 12 -3M134 80q4 -4 9 -3M208 42q3 -3 7 -2" stroke="#C9A08C" /><P c={C.brook} d="M84 142q12 4 20 -2q-6 10 -20 2Z" />
    <circle cx="150" cy="86" r="50" stroke={INK} strokeWidth="10" /><circle cx="150" cy="86" r="50" stroke={C.butter} strokeWidth="6" /><P d="M116 66q8 -16 24 -20" stroke="#fff" strokeWidth="5" /><P d="M188 122L244 176" strokeWidth="20" /><P d="M188 122L244 176" stroke={C.coral} strokeWidth="15" /></>,
  clipping: <>
    <rect width="320" height="190" fill="#5F7FC8" stroke="none" /><P c="#3F4360" d="M20 -5H300V130L292 160H28L20 130Z" /><P c="#5E6A9A" d="M34 0H286V34H34Z" /><P d="M34 12H286" /><g transform="rotate(4 160 100)"><P c="#2B2D45" d="M50 40H250V170H50Z" /></g>
    <g transform="rotate(-4 160 110)"><P c="#F4E3BE" d="M82 34H240V182L226 178L212 184L196 178L182 184L166 178L150 184L134 178L118 184L100 178L82 183Z" /><P d="M161 34V178M82 104H240" stroke="#D2B987" /><P d="M96 48H226M106 58H216" strokeWidth="5" /><P d="M96 74H152M96 84H152M96 94H146M96 116H152M96 126H152M96 136H150M96 146H152M96 156H140M172 134H228M172 144H228M172 154H226M172 164H216" strokeWidth="1.500" opacity=".7" /><rect x="172" y="70" width="54" height="56" fill="#E9D3A4" /><circle cx="199" cy="92" r="11" fill="#F8EBD0" /><P d="M180 126Q182 106 199 106T218 126" /><P c="#8C7A66" d="M187 90Q190 76 200 78Q212 78 211 90Q200 82 187 90Z" /><Dot x={195} y={93} r={1.400} /><Dot x={203} y={93} r={1.400} /></g></>,
  bridge: <>
    <rect width="320" height="190" fill={C.sky} stroke="none" /><P c={C.g2} d="M-5 84Q60 50 130 78T325 66V200H-5Z" /><P c={C.brook} d="M-5 128Q80 112 160 126T325 122V200H-5Z" />
    {[[30, 14], [84, 34], [140, 8], [196, 30], [250, 12], [296, 40], [160, 50], [60, 56]].map(([x, y], i) => <Drop key={i} x={x} y={y} s={1.200} />)}
    <P c={C.stone} d="M-5 166V72H70L78 88L94 84L88 102L106 110L90 120Q66 132 62 172Z" /><P c={C.stone} d="M325 166V72H250L244 90L230 84L232 104L214 112L230 122Q254 134 258 172Z" /><P d="M0 96H88M0 120H86M0 144H66M30 72V96M58 96V120M26 120V144M320 96H236M320 120H234M320 144H252M288 72V96M262 96V120M292 120V144" />
    <P d="M112 142q10 -8 20 0t20 0t20 0M96 166q10 -8 20 0t20 0M170 174q10 -8 20 0t20 0" stroke="#fff" strokeWidth="3" /><Stone x={146} y={150} s={1.500} /><Stone x={184} y={138} s={1.100} /><Stone x={196} y={166} s={1.300} /><P c={C.wood} d="M112 176l50 -14l3 10l-50 14Z" /></>,
};

export const Closeup = ({ id }) => <svg viewBox="0 0 320 190" className="block w-full" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">{ART[id]}</g></svg>;
