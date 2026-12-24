/* Hình minh hoạ gốc, vẽ bằng SVG. Nhân vật chính: Bơ, mèo đầu bếp. */
const INK = '#4A3728';
const L = `fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
const F = (c, w = 3) => `fill="${c}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

const HAT = `<g><path ${F('#fffdf8')} d="M92 58 C88 44 88 36 86 30 C62 30 58 2 82 0 C88 -20 120 -22 128 -6 C146 -20 172 -6 164 14 C172 30 158 36 150 34 C149 42 149 48 150 56 C130 64 108 64 92 58Z"/>
  <path ${L} d="M106 50 L105 36 M120 52 L120 36 M134 51 L135 37 M100 6 q3 8 9 9 M140 8 q-2 7 -8 9"/></g>`;

const PROPS = {
  chef: `<g transform="rotate(14 190 178)"><path ${F('#A67C5B')} d="M186 120 l9 0 l1 60 l-11 0Z"/><path ${F('#E8A87C')} d="M176 104 c0 -20 30 -20 30 0 c0 14 -6 22 -15 22 c-9 0 -15 -8 -15 -22Z"/></g>`,
  book: `<path ${F('#fffdf8')} d="M120 192 C100 180 76 180 56 186 L58 226 C78 220 102 220 120 230 C138 220 162 220 182 226 L184 186 C164 180 140 180 120 192Z"/><path ${L} stroke-width="2.4" d="M120 192 V229 M72 196 q18 -4 34 3 M72 207 q18 -4 34 3 M134 199 q16 -7 34 -3 M134 210 q16 -7 34 -3"/>`,
  phones: `<path ${L} stroke-width="8" d="M24 112 C18 14 222 14 216 112"/><path fill="none" stroke="#C4D1BC" stroke-width="3" d="M24 112 C18 14 222 14 216 112"/><rect x="6" y="94" width="28" height="46" rx="13" ${F('#C4D1BC')}/><rect x="206" y="94" width="28" height="46" rx="13" ${F('#C4D1BC')}/>`,
  pencil: `<g transform="rotate(28 180 176)"><path ${F('#FBE18F')} d="M171 116 h20 v80 l-10 20 l-10 -20Z"/><path ${F('#F5D0D5')} d="M171 116 v-9 q10 -9 20 0 v9Z"/><path ${F('#fffdf8', 2.4)} d="M171 196 h20 l-10 20Z"/><path fill="${INK}" d="M178 209 h6 l-3 8Z"/></g>`,
  tea: `<path d="M106 176 q-8 -10 0 -18 q8 -8 0 -16 M130 176 q-8 -10 0 -18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/><path ${F('#C4D1BC')} d="M84 180 H152 C152 214 142 226 118 226 C94 226 84 214 84 180Z"/><path ${L} d="M152 190 c20 -4 20 22 -4 22"/><ellipse cx="118" cy="181" rx="33" ry="6" ${F('#B98352', 2.4)}/>`,
  jar: `<rect x="86" y="172" width="68" height="56" rx="12" ${F('#fffdf8')}/><rect x="82" y="162" width="76" height="14" rx="6" ${F('#F5D0D5')}/><g font-family="Fredoka,sans-serif" font-weight="600" font-size="20" fill="${INK}"><text x="95" y="199" transform="rotate(-12 100 194)">a</text><text x="118" y="196">w</text><text x="101" y="220">z</text><text x="125" y="219" transform="rotate(14 130 214)">k</text></g>`,
  sandwich: `<path ${F('#E8A87C')} d="M70 226 h100 v-9 h-100Z"/><path ${F('#F5D0D5')} d="M68 217 h104 v-9 h-104Z"/><path ${F('#C4D1BC')} d="M64 207 q8 9 16 0 q8 9 16 0 q8 9 16 0 q8 9 16 0 q8 9 16 0 q8 9 16 0 q8 9 16 0 l-6 -8 h-100Z"/><path ${F('#FBE18F')} d="M66 199 h108 l-14 9 l-16 -9Z"/><path ${F('#F3C98F')} d="M68 198 C66 172 174 172 172 198Z"/><path ${L} stroke-width="2.2" d="M100 186 l4 2 M122 182 l4 2 M142 188 l4 1"/>`
};
const PAWS = {
  chef: [[62, 200], [188, 178]], book: [[58, 210], [182, 210]], phones: [[80, 206], [160, 206]],
  pencil: [[74, 206], [184, 176]], tea: [[82, 206], [158, 206]], jar: [[82, 208], [158, 208]], sandwich: [[62, 214], [178, 214]]
};
/* cat({prop, hat, fur, wear, patch, eyes}) */
function catG({ prop = '', hat = false, fur = 'toast', wear = '#FBE18F', pat = 'dots', patch = '', eyes = 'dot' } = {}) {
  const paws = (PAWS[prop] || [[84, 206], [156, 206]]).map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="14" ${F(fur === 'milk' ? '#fffdf8' : fur === 'cocoa' ? '#E4C6A4' : '#FCEBBE')}/>`).join('');
  const e = eyes === 'dot' ? `<circle cx="82" cy="116" r="5" fill="${INK}"/><circle cx="158" cy="116" r="5" fill="${INK}"/>`
    : `<path ${L} d="M73 117 q9 -9 18 0 M149 117 q9 -9 18 0"/>`;
  const ear = fur === 'cocoa' ? '#A67C5B' : fur === 'milk' ? '#fffdf8' : '#E8A87C';
  return `<path ${F(ear)} d="M190 222 C226 226 236 196 222 180 C216 174 208 180 212 188 C218 202 204 208 186 204Z"/>
  <path ${F(wear)} d="M52 232 C40 176 70 152 120 152 C170 152 200 176 188 232Z"/><path fill="url(#${pat})" d="M54 230 C44 178 72 154 120 154 C168 154 196 178 186 230Z"/>
  <path ${F(ear)} d="M36 80 C28 46 36 26 48 28 C62 32 76 42 86 54Z"/><path ${F(patch || ear)} d="M204 80 C212 46 204 26 192 28 C178 32 164 42 154 54Z"/>
  <path fill="#F5D0D5" d="M46 66 C42 50 44 40 49 41 C56 43 62 48 68 54Z M194 66 C198 50 196 40 191 41 C184 43 178 48 172 54Z"/>
  <path ${F(`url(#${fur})`)} d="M120 44 C188 40 226 78 224 116 C222 156 178 172 120 172 C62 172 18 156 16 116 C14 78 52 40 120 44Z"/>
  ${patch ? `<path fill="${patch}" d="M146 46 C190 50 220 76 222 106 C204 112 192 100 186 88 C172 92 146 72 146 46Z"/>` : ''}
  <ellipse cx="54" cy="134" rx="15" ry="9" fill="#EFA9A6" opacity=".6"/><ellipse cx="186" cy="134" rx="15" ry="9" fill="#EFA9A6" opacity=".6"/>
  ${e}<ellipse cx="120" cy="121" rx="6" ry="4" fill="#C9705B"/><path ${L} d="M104 127 q1 11 9 10 q7 0 7 -10 q0 10 7 10 q8 1 9 -10"/>
  <path ${L} stroke-width="2" d="M30 118 L4 113 M30 128 L5 131 M210 118 L236 113 M210 128 L235 131"/>
  ${hat ? HAT : ''}${PROPS[prop] || ''}${paws}`;
}
const cat = (o = {}) => `<svg class="cat" viewBox="${o.hat ? '-4 -26 248 262' : '-4 8 248 228'}" aria-hidden="true"><g filter="url(#crayon)">${catG(o)}</g></svg>`;

/* cảnh bìa: Bơ nấu súp chữ cái */
const jar = (x, c, h = 62) => `<rect x="${x}" y="${142 - h}" width="50" height="${h}" rx="10" ${F('#fffdf8')}/><path fill="${c}" d="M${x + 3} ${142 - h * .62} h44 v${h * .62 - 9} q0 6 -6 6 h-32 q-6 0 -6 -6Z"/><rect x="${x - 3}" y="${134 - h}" width="56" height="13" rx="5" ${F('#E8A87C')}/>`;
const letter = (x, y, s, r, c, t) => `<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" font-family="Fredoka,sans-serif" font-weight="600" font-size="${s}" fill="${c}" stroke="${INK}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const heroArt = () => `<svg viewBox="0 0 680 560" role="img" aria-label="A round cat in a chef hat stirs a pot of alphabet soup">
 <g filter="url(#crayon)">
  <path ${F('#A67C5B')} d="M400 142 h262 v13 h-262Z"/>${jar(420, '#C4D1BC')}${jar(486, '#F5D0D5', 74)}${jar(552, '#FBE18F', 54)}
  <path ${F('#E8A87C')} d="M618 142 q-7 -30 16 -32 q22 2 16 32Z"/><path ${L} d="M634 110 q-14 -26 -2 -34 M634 110 q8 -24 22 -22"/>
  <g transform="translate(14 92) scale(1.62)">${catG({ hat: true, wear: '#C4D1BC' })}</g>
 </g>
 <g filter="url(#crayon)">
  <rect x="-2400" y="452" width="5200" height="400" fill="#C98F68"/><path ${L} d="M-2400 452 H2800"/>
  <path fill="url(#gingham)" stroke="${INK}" stroke-width="3" d="M196 470 L600 470 L664 566 L132 566Z"/>
  <path d="M352 306 C318 262 392 236 362 180 C344 140 380 112 372 78 C420 120 402 156 424 190 C452 236 408 262 440 306Z" fill="url(#steam)"/>
  <path ${F('#A67C5B')} d="M296 330 L262 238 q-3 -11 7 -13 q9 -1 12 9 L322 328Z"/><ellipse cx="282" cy="292" rx="29" ry="25" transform="rotate(-18 282 292)" ${F('#FCEBBE')}/>
  <path ${F('#D9826B')} d="M262 340 H536 C540 452 520 512 480 520 H318 C278 512 258 452 262 340Z"/>
  <path fill="#B9644F" opacity=".45" d="M470 344 H533 C536 450 518 508 480 517 H430 C462 490 474 430 470 344Z"/>
  <path fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6" d="M284 372 C284 416 290 444 300 468"/>
  <path ${F('#D9826B')} d="M262 366 C222 356 222 410 264 402 M536 366 C576 356 576 410 534 402"/>
  <ellipse cx="399" cy="340" rx="141" ry="32" ${F('#F2E3C9')}/><ellipse cx="399" cy="343" rx="122" ry="23" ${F('#F5B95F', 2.4)}/>
  <ellipse cx="330" cy="342" rx="12" ry="6" fill="#C4D1BC"/><ellipse cx="462" cy="348" rx="13" ry="6" fill="#E8785F"/><ellipse cx="400" cy="354" rx="11" ry="5" fill="#C4D1BC"/><ellipse cx="428" cy="334" rx="9" ry="4" fill="#fff3d3"/>
 </g>
 <g class="soup">${letter(352, 322, 46, -14, '#FBE18F', 'I')}${letter(394, 282, 46, 12, '#F5D0D5', 'E')}${letter(362, 226, 44, -10, '#C4D1BC', 'L')}${letter(398, 172, 42, 10, '#FBE18F', 'T')}${letter(374, 116, 40, -8, '#F5D0D5', 'S')}</g>
 <g filter="url(#crayon)"><path ${F('#fffdf8')} d="M560 456 H664 C664 506 644 526 612 526 C580 526 560 506 560 456Z"/><ellipse cx="612" cy="457" rx="51" ry="11" ${F('#F5B95F', 2.4)}/><circle cx="596" cy="457" r="4" fill="#E8785F"/><circle cx="620" cy="460" r="4" fill="#C4D1BC"/><path ${L} d="M596 490 h.1 M628 490 h.1" stroke-width="7"/><path ${L} stroke-width="2.4" d="M607 495 q2.500 4 5 0 q2.500 4 5 0"/></g>
</svg>`;

/* 12 nhãn dán sưu tầm */
const face = (x, y, w = 11) => `<circle cx="${x - w}" cy="${y}" r="2.4" fill="${INK}"/><circle cx="${x + w}" cy="${y}" r="2.4" fill="${INK}"/><path ${L} stroke-width="2" d="M${x - 4} ${y + 4} q2 4 4 0 q2 4 4 0"/>`;
const STICKERS = [
  ['Butter bun', `<path ${F('#F3C98F')} d="M14 58 C10 24 90 24 86 58 C86 78 14 78 14 58Z"/><path ${F('#FBE18F')} d="M40 34 h22 l4 12 h-24Z"/>${face(50, 58)}`],
  ['Sleepy cup', `<path ${F('#C4D1BC')} d="M20 34 H72 C74 72 62 82 46 82 C30 82 18 72 20 34Z"/><path ${L} d="M73 44 c18 -2 16 22 -4 22"/><ellipse cx="46" cy="35" rx="25" ry="6" ${F('#B98352', 2)}/>${face(45, 58)}`],
  ['Strawberry', `<path ${F('#E8785F')} d="M50 86 C24 76 14 48 26 36 C36 28 64 28 74 36 C86 48 76 76 50 86Z"/><path ${F('#C4D1BC')} d="M50 36 L32 38 L38 26 L30 18 L46 22 L52 12 L58 22 L72 20 L62 28 L68 38Z"/>${face(50, 58)}`],
  ['Rice ball', `<path ${F('#fffdf8')} d="M50 16 C64 16 88 60 86 72 C84 84 16 84 14 72 C12 60 36 16 50 16Z"/><path ${F('#5C6B55')} d="M36 64 h28 v18 h-28Z"/>${face(50, 50)}`],
  ['Sunny egg', `<path ${F('#fffdf8')} d="M20 40 C22 16 52 26 62 18 C84 12 92 40 82 54 C88 78 60 88 46 78 C24 90 6 62 20 40Z"/><circle cx="50" cy="50" r="19" ${F('#FBCB5C')}/>${face(50, 50, 8)}`],
  ['Little fish', `<path ${F('#A9C4C6')} d="M12 50 C24 24 56 26 68 46 L88 32 L86 70 L68 56 C54 78 24 76 12 50Z"/><circle cx="28" cy="46" r="2.600" fill="${INK}"/><path ${L} stroke-width="2.200" d="M42 38 q8 12 0 24 M54 42 q5 8 0 16"/>`],
  ['Tea cake', `<path ${F('#F5D0D5')} d="M14 50 C14 40 86 40 86 50 V78 C86 86 14 86 14 78Z"/><path ${F('#fffdf8')} d="M14 50 C14 34 86 34 86 50 q-6 14 -14 2 q-8 14 -16 2 q-8 14 -16 1 q-8 12 -14 -2 q-7 9 -12 -3Z"/><circle cx="50" cy="28" r="9" ${F('#E8785F')}/>${face(50, 70)}`],
  ['Sage sprout', `<path ${F('#C4D1BC')} d="M50 50 C22 52 14 30 16 18 C38 16 50 28 50 50 C52 28 66 20 86 22 C84 42 72 52 50 50Z"/><path ${F('#E8A87C')} d="M28 58 H72 L66 86 H34Z"/>${face(50, 70)}`],
  ['Pencil pal', `<g transform="rotate(35 50 50)"><path ${F('#FBE18F')} d="M36 20 h28 v44 l-14 24 l-14 -24Z"/><path ${F('#F5D0D5')} d="M36 20 v-8 q14 -10 28 0 v8Z"/><path fill="${INK}" d="M46 80 h8 l-4 8Z"/>${face(50, 42, 7)}</g>`],
  ['Moon bun', `<path ${F('#FBE18F')} d="M62 12 C30 10 10 36 18 62 C28 90 66 92 82 70 C54 76 38 44 62 12Z"/>${face(34, 58, 7)}`],
  ['Bơ the cat', `<path ${F('#E8A87C')} d="M18 42 L18 16 L38 28Z M82 42 L82 16 L62 28Z"/><path ${F('url(#toast)')} d="M50 24 C80 24 92 42 90 58 C88 78 70 84 50 84 C30 84 12 78 10 58 C8 42 20 24 50 24Z"/>${face(50, 58, 17)}`],
  ['Warm mitten', `<path ${F('#E9B4BC')} d="M30 66 V34 C30 10 68 10 68 34 V44 C74 32 92 38 84 52 L70 66Z"/><path ${F('#fffdf8')} d="M26 66 h48 v18 h-48Z"/>${face(49, 44, 8)}`]
];
const sticker = i => `<svg viewBox="0 0 100 100" aria-hidden="true"><g filter="url(#diecut)">${STICKERS[i % 12][1]}</g></svg>`;
