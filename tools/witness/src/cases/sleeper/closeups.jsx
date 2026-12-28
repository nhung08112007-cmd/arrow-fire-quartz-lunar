/* Close-up drawings for the eight exhibits, viewBox 0 0 320 190. */
import React from 'react';
import { INK, C, P, Dot, Stone, blob, range, scallops } from '../../art/kit.jsx';

const flakes = (l, r = 4) => l.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r - i % 2} fill="#fff" strokeWidth="1.500" />);
const Butt = ({ x, y, a = 0, l = 34 }) => <g transform={`translate(${x} ${y}) rotate(${a})`}><P c="#fff" d={`M0 -7H${l}V7H0q-5 -3 0 -7t0 -7Z`} /><P c={C.butter} d={`M${l} -7h20v14h-20Z`} /><P d={`M${l + 5} -7v14`} strokeWidth="1.500" /><P c="#8C88A6" d={blob(-3, 0, 6, 7, 6, 3)} strokeWidth="1.500" /></g>;
const ART = {
  jewelcase: <>
    <rect width="320" height="190" fill="#FFDCE6" stroke="none" /><P c={C.wood} d="M-5 150H325V195H-5Z" />
    <P c={C.wine} d="M66 92L84 14H236L254 92Z" /><P c="#C9D6FF" d="M80 86L94 24H226L240 86Z" /><P c={C.wine} d="M58 96H262V160H58Z" /><P c="#5F7FC8" d={blob(160, 98, 92, 15, 17, 3)} /><ellipse cx="160" cy="97" rx="26" ry="8" fill="#3E5AA8" /><P d="M160 118v18" strokeWidth="3" /><circle cx="160" cy="130" r="9" fill={C.butter} /><P d="M160 128v6" strokeWidth="3" />
    <P c={C.leaf} d="M274 158V104H282V88H298V104H306V158Z" /><P c="#fff" d="M274 118H306V142H274Z" /><P d="M280 126h20M280 134h14" /><circle cx="32" cy="154" r="9" stroke={INK} strokeWidth="9" /><circle cx="32" cy="154" r="9" stroke={C.butter} strokeWidth="5" /><P d="M41 154h32M66 154v9M58 154v7" strokeWidth="4" /></>,
  receipt: <>
    <rect width="320" height="190" fill={C.lilac} stroke="none" /><ellipse cx="160" cy="112" rx="146" ry="92" fill="#FF9FC0" /><ellipse cx="160" cy="112" rx="126" ry="76" fill="#fff" /><P c={C.peri} d={blob(82, 140, 40, 30, 10, 3)} /><P c="#C9A8FF" d="M214 150Q250 90 270 116Q262 160 214 150ZM228 140Q246 118 262 122" />
    <g transform="rotate(-6 160 90)"><P c="#FFF3DC" d="M98 12H226V170l-10 -7l-11 7l-11 -7l-11 7l-10 -7l-11 7l-11 -7l-11 7l-10 -7l-10 7Z" /><P c={C.wine} d="M162 26l12 8v12l-12 10l-12 -10V34Z" /><P d="M150 34l12 8l12 -8M162 42v14" strokeWidth="1.500" /><P d="M114 72h60M114 86h50M114 100h64M114 114h40M196 72h16M196 86h16M196 100h16" strokeWidth="2" /><P d="M114 130H212" strokeWidth="1.500" /><P c="#7F9BE0" d="M122 144l7 -7h12l7 7l-13 13Z" /><P d="M122 144h26M160 146h50" strokeWidth="1.500" /><P d="M98 92H226" stroke="#E2CDA2" /></g></>,
  notebook: <>
    <rect width="320" height="190" fill={C.wood} stroke="none" /><P d="M0 40H320M0 150H320" strokeWidth="1.500" /><P c={C.leaf4} d="M30 20H290V178H30Z" /><P c="#fff" d="M38 26Q100 14 160 30Q220 14 282 26V168Q220 156 160 172Q100 156 38 168Z" /><P d="M160 30V172" />
    <P c="#F0D2A8" d="M58 62Q96 46 140 58V100Q96 92 58 104ZM58 76Q96 62 140 72M58 90Q96 78 140 86" strokeWidth="1.800" /><P d="M58 122h76M58 134h60M58 146h70" strokeWidth="1.500" />
    <P c="#C9D6FF" d="M190 62L206 44H242L258 62L224 104Z" /><P d="M190 62H258M206 44L212 62L224 104L236 62L242 44M212 62L224 44L236 62" strokeWidth="1.800" /><P d="M182 62V106M178 62h8M178 106h8M190 34H258M190 30v8M258 30v8" strokeWidth="1.500" />{[[206, 122, 5], [220, 128, 3.5], [232, 120, 4.5], [244, 128, 3]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} strokeWidth="1.800" />)}<P d="M196 142h58M198 148h54M197 154h56" strokeWidth="2" /><g transform="rotate(38 280 120)"><P c={C.butter} d="M232 114h70v12h-70Z" /><P c={C.skin} d="M232 114l-16 6l16 6Z" /></g></>,
  table: <>
    <rect width="320" height="190" fill="#FFF0D0" stroke="none" />{[14, 118, 222].map(x => <g key={x}><rect x={x} y="-6" width="84" height="76" fill={C.wood2} /><P c="#C9B6EC" d={`M${x + 7} -6h70v62h-70Z`} /><P d={`M${x + 7} 12h70M${x + 7} 30h70M${x + 42} 56v8`} strokeWidth="1.500" /><P c="#fff" d={blob(x + 42, 62, 36, 7, 9, x + 3)} /></g>)}
    <P c="#fff" d="M-5 104Q160 88 325 104V195H-5Z" /><P d="M20 126h40M250 120h50" strokeWidth="1.500" opacity=".4" />
    <ellipse cx="96" cy="156" rx="50" ry="14" fill={C.peri} /><P c={C.peri} d="M58 104H134Q134 152 96 152T58 104ZM133 112q26 2 -6 26" /><ellipse cx="96" cy="105" rx="38" ry="10" fill="#8A6A58" /><P d="M76 104q8 -5 16 0t16 0" stroke="#D9BFA8" />
    <P c={C.stone} d="M176 130H296L282 164H190Z" /><ellipse cx="236" cy="130" rx="60" ry="13" fill="#EDEDF2" /><Butt x={196} y={128} a={-12} l={26} /><Butt x={222} y={136} a={8} l={24} /><Butt x={238} y={122} a={-4} l={22} /></>,
  telegram: <>
    <rect width="320" height="190" fill={C.wood} stroke="none" /><P d={range(9, i => `M${i * 42 - 20} 0L${i * 42 + 40} 190M${i * 42 + 40} 0L${i * 42 - 20} 190`).join('')} strokeWidth="1.500" opacity=".5" />
    {[['M40 26L148 18L156 40L148 56L154 84L46 92Z', -5], ['M166 22L282 30L276 98L170 86L176 62L168 44Z', 4], ['M40 104L152 98L146 122L154 140L148 172L48 176Z', 3], ['M170 100L280 110L274 178L166 168L174 146L164 128Z', -4]].map(([d, a], i) => <g key={i} transform={`rotate(${a} 160 95)`}><P c="#FFE9B8" d={d} /></g>)}
    <P d="M62 44h64M60 60h70M60 74h52M192 46h66M190 62h70M194 76h40M62 122h66M62 138h58M66 154h52M192 126h60M190 142h64M188 156h40" strokeWidth="4" stroke="#6B5E70" /><circle cx="250" cy="150" r="15" stroke={C.wine} strokeWidth="3" /></>,
  cigarette: <>
    <rect width="320" height="190" fill="#7F9BE0" stroke="none" /><P d="M0 88H320" stroke="#A9BDEB" /><P c="#EAF1FF" fillRule="evenodd" d={'M-5 -5H325V136H-5Z' + blob(160, 64, 54, 48, 16, 5, 1.6)} /><P c="#5F7FC8" d={blob(160, 64, 54, 48, 16, 5, 1.6)} fillOpacity=".5" />{flakes([[140, 40], [176, 52], [150, 78], [186, 84], [164, 98]])}
    <P d="M40 30l12 12M52 30l-12 12M46 26v20M36 36h20M264 40l14 14M278 40l-14 14M271 34v26M258 47h26M76 100l10 10M86 100l-10 10M81 96v18" stroke="#A9BDEB" /><P d="M188 108q4 10 0 22M176 112q2 6 0 12" stroke="#A9BDEB" />
    <P c={C.wood2} d="M-5 134H325V195H-5Z" /><P d="M-5 146H325" /><Butt x={122} y={160} a={-7} l={50} /><P c="#8C88A6" d={blob(98, 168, 15, 6, 8, 5)} /><Dot x={82} y={160} r={2.500} c="#6B5E70" /><P d="M112 146q-8 -10 0 -18t0 -18" stroke="#fff" /></>,
  saucer: <>
    <rect width="320" height="190" fill={C.wood2} stroke="none" /><P d="M0 60H320M0 120H320M90 0V60M220 60V120M130 120V190" strokeWidth="1.500" /><P c={C.wood} d="M-10 130C-30 60 0 10 50 -10H110C140 40 126 110 104 134Z" /><P c="#F0D2A8" d="M210 -10H330V110C290 124 240 114 218 92C200 60 200 20 210 -10Z" /><P d="M40 30q10 40 0 74M270 20q-8 30 4 60" strokeWidth="1.500" />
    <P c="#E9B98A" d="M114 104C108 56 204 56 198 104C194 122 118 122 114 104Z" /><P c="#C98A5E" d="M112 100C94 104 90 74 112 66Q124 72 118 96Z" /><P c="#C98A5E" d="M200 100C216 102 218 78 200 74Q190 80 194 96Z" /><Dot x={140} y={90} r={4} /><Dot x={172} y={90} r={4} /><P c={INK} d="M150 99h12l-6 7Z" /><P d="M148 111q8 6 16 0" />
    <ellipse cx="150" cy="156" rx="76" ry="20" fill="#8FB4FF" /><ellipse cx="150" cy="150" rx="54" ry="11" fill="#fff" /><P d="M132 134q-5 -7 0 -13M168 134q-5 -7 0 -13" stroke="#fff" />
    <P c={C.coral} d="M236 176C226 146 250 134 274 142C300 150 316 160 314 176Z" /><P c={C.wine} d="M242 160Q250 144 270 150Q264 166 242 160Z" /><P c={C.wood2} d={scallops([[284, 148], [292, 156], [302, 156], [308, 164], [318, 168], [318, 146], [296, 140]], true, 0.6)} strokeWidth="1.800" /></>,
  snow: <>
    <rect width="320" height="190" fill="#B4C9FA" stroke="none" /><P c="#7FA0E6" d="M-5 62H325V120H-5Z" /><P d="M40 78q8 -6 16 0t16 0M220 84q8 -6 16 0t16 0M130 74q8 -6 16 0t16 0" stroke="#fff" />{flakes([[30, 20], [80, 44], [128, 16], [180, 40], [232, 14], [284, 36], [56, 96], [206, 60], [296, 78]], 5)}
    <P c={C.stone} d="M-5 118H325V195H-5Z" /><P d="M-5 160H325M40 128V160M120 128V160M200 128V160M280 128V160M80 160V195M160 160V195M240 160V195" strokeWidth="1.800" /><P c="#fff" d={scallops(range(9, i => [-10 + i * 43, 108 - (i % 3) * 5]), false, 0.85) + 'V126Q290 142 250 128T170 132T90 126T-10 132Z'} /><P d="M40 98q8 -4 16 0M150 94q8 -4 16 0M250 100q8 -4 16 0" stroke="#C3D2F4" />
    {/* one robin, no footprints */}
    <P c={C.bark2} d="M196 66C190 44 222 38 228 56C242 60 240 82 222 86C206 90 196 82 196 66Z" /><P c={C.coral} d="M198 62C202 54 214 60 214 72C212 84 200 82 197 70Z" /><P c={C.butter} d="M197 56l-9 3l9 3Z" /><Dot x={206} y={54} r={2.200} /><P d="M232 72l16 8M214 87v8M221 86v9" /></>,
};
export const Closeup = ({ id }) => <svg viewBox="0 0 320 190" className="block w-full" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">{ART[id]}</g></svg>;
