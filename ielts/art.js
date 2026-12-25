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
  jar: `<rect x="86" y="172" width="68" height="56" rx="12" ${F('#fffdf8')}/><rect x="82" y="162" width="76" height="14" rx="6" ${F('#F5D0D5')}/><g font-family="'Baloo 2',sans-serif" font-weight="600" font-size="20" fill="${INK}"><text x="95" y="199" transform="rotate(-12 100 194)">a</text><text x="118" y="196">w</text><text x="101" y="220">z</text><text x="125" y="219" transform="rotate(14 130 214)">k</text></g>`,
  sandwich: `<path ${F('#E8A87C')} d="M70 226 h100 v-9 h-100Z"/><path ${F('#F5D0D5')} d="M68 217 h104 v-9 h-104Z"/><path ${F('#C4D1BC')} d="M64 207 q8 9 16 0 q8 9 16 0 q8 9 16 0 q8 9 16 0 q8 9 16 0 q8 9 16 0 q8 9 16 0 l-6 -8 h-100Z"/><path ${F('#FBE18F')} d="M66 199 h108 l-14 9 l-16 -9Z"/><path ${F('#F3C98F')} d="M68 198 C66 172 174 172 172 198Z"/><path ${L} stroke-width="2.2" d="M100 186 l4 2 M122 182 l4 2 M142 188 l4 1"/>`
};
const PAWS = {
  chef: [[62, 200], [188, 178]], book: [[58, 210], [182, 210]], phones: [[80, 206], [160, 206]],
  pencil: [[74, 206], [184, 176]], tea: [[82, 206], [158, 206]], jar: [[82, 208], [158, 208]], sandwich: [[62, 214], [178, 214]]
};
/* cat({prop, hat, fur, wear, patch, eyes}) */
function catG({ prop = '', hat = false, fur = 'toast', wear = '#FBE18F', pat = 'dots', patch = '', eyes = 'dot', neck = '' } = {}) {
  const paws = (PAWS[prop] || [[84, 206], [156, 206]]).map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="14" ${F(fur === 'milk' ? '#fffdf8' : fur === 'cocoa' ? '#E4C6A4' : '#FCEBBE')}/>`).join('');
  const e = eyes === 'dot' ? `<circle cx="82" cy="116" r="5" fill="${INK}"/><circle cx="158" cy="116" r="5" fill="${INK}"/>`
    : `<path ${L} d="M73 117 q9 -9 18 0 M149 117 q9 -9 18 0"/>`;
  const ear = fur === 'cocoa' ? '#A67C5B' : fur === 'milk' ? '#fffdf8' : '#E8A87C';
  return `<path ${F(ear)} d="M190 222 C226 226 236 196 222 180 C216 174 208 180 212 188 C218 202 204 208 186 204Z"/>
  <path ${F(wear)} d="M52 232 C40 176 70 152 120 152 C170 152 200 176 188 232Z"/><path fill="url(#${pat})" d="M54 230 C44 178 72 154 120 154 C168 154 196 178 186 230Z"/>
  ${NECKS[neck] || ''}<path ${F(ear)} d="M36 80 C28 46 36 26 48 28 C62 32 76 42 86 54Z"/><path ${F(patch || ear)} d="M204 80 C212 46 204 26 192 28 C178 32 164 42 154 54Z"/>
  <path fill="#F5D0D5" d="M46 66 C42 50 44 40 49 41 C56 43 62 48 68 54Z M194 66 C198 50 196 40 191 41 C184 43 178 48 172 54Z"/>
  <path ${F(`url(#${fur})`)} d="M120 44 C188 40 226 78 224 116 C222 156 178 172 120 172 C62 172 18 156 16 116 C14 78 52 40 120 44Z"/>
  ${patch ? `<path fill="${patch}" d="M146 46 C190 50 220 76 222 106 C204 112 192 100 186 88 C172 92 146 72 146 46Z"/>` : ''}
  <ellipse cx="54" cy="134" rx="15" ry="9" fill="#EFA9A6" opacity=".6"/><ellipse cx="186" cy="134" rx="15" ry="9" fill="#EFA9A6" opacity=".6"/>
  ${e}<ellipse cx="120" cy="121" rx="6" ry="4" fill="#C9705B"/><path ${L} d="M104 127 q1 11 9 10 q7 0 7 -10 q0 10 7 10 q8 1 9 -10"/>
  <path ${L} stroke-width="2" d="M30 118 L4 113 M30 128 L5 131 M210 118 L236 113 M210 128 L235 131"/>
  ${hat ? HATS[hat === true ? 'chef' : hat] || '' : ''}${PROPS[prop] || ''}${paws}`;
}
const cat = (o = {}) => `<svg class="cat" viewBox="${o.hat && o.hat !== 'none' ? '-4 -38 248 274' : '-4 8 248 228'}" aria-hidden="true"><g filter="url(#crayon)">${catG(o)}</g></svg>`;

/* cảnh bìa: Bơ nấu súp chữ cái */
const jar = (x, c, h = 62) => `<rect x="${x}" y="${142 - h}" width="50" height="${h}" rx="10" ${F('#fffdf8')}/><path fill="${c}" d="M${x + 3} ${142 - h * .62} h44 v${h * .62 - 9} q0 6 -6 6 h-32 q-6 0 -6 -6Z"/><rect x="${x - 3}" y="${134 - h}" width="56" height="13" rx="5" ${F('#E8A87C')}/>`;
const letter = (x, y, s, r, c, t) => `<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" font-family="'Baloo 2',sans-serif" font-weight="600" font-size="${s}" fill="${c}" stroke="${INK}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const heroArt = (w = {}) => `<svg viewBox="0 0 680 560" role="img" aria-label="A round cat in a chef hat stirs a pot of alphabet soup">
 <g filter="url(#crayon)">
  <path ${F('#A67C5B')} d="M400 142 h262 v13 h-262Z"/>${jar(420, '#C4D1BC')}${jar(486, '#F5D0D5', 74)}${jar(552, '#FBE18F', 54)}
  <path ${F('#E8A87C')} d="M618 142 q-7 -30 16 -32 q22 2 16 32Z"/><path ${L} d="M634 110 q-14 -26 -2 -34 M634 110 q8 -24 22 -22"/>
  <g transform="translate(14 92) scale(1.62)">${catG({ hat: w.hat || 'chef', neck: w.neck, wear: '#C4D1BC' })}</g>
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
 <g filter="url(#crayon)"><path ${F('#fffdf8')} d="M560 456 H664 C664 506 644 526 612 526 C580 526 560 506 560 456Z"/><ellipse cx="612" cy="457" rx="51" ry="11" ${F('#F5B95F', 2.4)}/><circle cx="596" cy="457" r="4" fill="#E8785F"/><circle cx="620" cy="460" r="4" fill="#C4D1BC"/><path ${L} d="M596 490 h.1 M628 490 h.1" stroke-width="7"/><path ${L} stroke-width="2.4" d="M607 495 q2.5 4 5 0 q2.5 4 5 0"/></g>
</svg>`;

/* 12 nhãn dán sưu tầm */
const face = (x, y, w = 11) => `<circle cx="${x - w}" cy="${y}" r="2.4" fill="${INK}"/><circle cx="${x + w}" cy="${y}" r="2.4" fill="${INK}"/><path ${L} stroke-width="2" d="M${x - 4} ${y + 4} q2 4 4 0 q2 4 4 0"/>`;
const STICKERS = [
  ['Butter bun', `<path ${F('#F3C98F')} d="M14 58 C10 24 90 24 86 58 C86 78 14 78 14 58Z"/><path ${F('#FBE18F')} d="M40 34 h22 l4 12 h-24Z"/>${face(50, 58)}`],
  ['Sleepy cup', `<path ${F('#C4D1BC')} d="M20 34 H72 C74 72 62 82 46 82 C30 82 18 72 20 34Z"/><path ${L} d="M73 44 c18 -2 16 22 -4 22"/><ellipse cx="46" cy="35" rx="25" ry="6" ${F('#B98352', 2)}/>${face(45, 58)}`],
  ['Strawberry', `<path ${F('#E8785F')} d="M50 86 C24 76 14 48 26 36 C36 28 64 28 74 36 C86 48 76 76 50 86Z"/><path ${F('#C4D1BC')} d="M50 36 L32 38 L38 26 L30 18 L46 22 L52 12 L58 22 L72 20 L62 28 L68 38Z"/>${face(50, 58)}`],
  ['Rice ball', `<path ${F('#fffdf8')} d="M50 16 C64 16 88 60 86 72 C84 84 16 84 14 72 C12 60 36 16 50 16Z"/><path ${F('#5C6B55')} d="M36 64 h28 v18 h-28Z"/>${face(50, 50)}`],
  ['Sunny egg', `<path ${F('#fffdf8')} d="M20 40 C22 16 52 26 62 18 C84 12 92 40 82 54 C88 78 60 88 46 78 C24 90 6 62 20 40Z"/><circle cx="50" cy="50" r="19" ${F('#FBCB5C')}/>${face(50, 50, 8)}`],
  ['Little fish', `<path ${F('#A9C4C6')} d="M12 50 C24 24 56 26 68 46 L88 32 L86 70 L68 56 C54 78 24 76 12 50Z"/><circle cx="28" cy="46" r="2.6" fill="${INK}"/><path ${L} stroke-width="2.2" d="M42 38 q8 12 0 24 M54 42 q5 8 0 16"/>`],
  ['Tea cake', `<path ${F('#F5D0D5')} d="M14 50 C14 40 86 40 86 50 V78 C86 86 14 86 14 78Z"/><path ${F('#fffdf8')} d="M14 50 C14 34 86 34 86 50 q-6 14 -14 2 q-8 14 -16 2 q-8 14 -16 1 q-8 12 -14 -2 q-7 9 -12 -3Z"/><circle cx="50" cy="28" r="9" ${F('#E8785F')}/>${face(50, 70)}`],
  ['Sage sprout', `<path ${F('#C4D1BC')} d="M50 50 C22 52 14 30 16 18 C38 16 50 28 50 50 C52 28 66 20 86 22 C84 42 72 52 50 50Z"/><path ${F('#E8A87C')} d="M28 58 H72 L66 86 H34Z"/>${face(50, 70)}`],
  ['Pencil pal', `<g transform="rotate(35 50 50)"><path ${F('#FBE18F')} d="M36 20 h28 v44 l-14 24 l-14 -24Z"/><path ${F('#F5D0D5')} d="M36 20 v-8 q14 -10 28 0 v8Z"/><path fill="${INK}" d="M46 80 h8 l-4 8Z"/>${face(50, 42, 7)}</g>`],
  ['Moon bun', `<path ${F('#FBE18F')} d="M62 12 C30 10 10 36 18 62 C28 90 66 92 82 70 C54 76 38 44 62 12Z"/>${face(34, 58, 7)}`],
  ['Bơ the cat', `<path ${F('#E8A87C')} d="M18 42 L18 16 L38 28Z M82 42 L82 16 L62 28Z"/><path ${F('url(#toast)')} d="M50 24 C80 24 92 42 90 58 C88 78 70 84 50 84 C30 84 12 78 10 58 C8 42 20 24 50 24Z"/>${face(50, 58, 17)}`],
  ['Warm mitten', `<path ${F('#E9B4BC')} d="M30 66 V34 C30 10 68 10 68 34 V44 C74 32 92 38 84 52 L70 66Z"/><path ${F('#fffdf8')} d="M26 66 h48 v18 h-48Z"/>${face(49, 44, 8)}`]
];
const sticker = i => `<svg viewBox="0 0 100 100" aria-hidden="true"><g filter="url(#diecut)">${STICKERS[i % 12][1]}</g></svg>`;

/* ---------- đồ cho góc bếp của Bơ ---------- */
/* mũ: toạ độ theo đầu mèo trong catG */
const HATS = {
  none: '', chef: HAT,
  beret: `<path ${F('#D9826B')} d="M66 58 C58 24 104 8 144 18 C182 28 186 52 172 60 C140 46 100 46 66 58Z"/><path ${L} d="M122 15 q2 -10 8 -12"/>`,
  berry: `<path ${F('#E8785F')} d="M66 62 C70 18 98 -6 120 -8 C142 -6 170 18 174 62 C140 48 100 48 66 62Z"/><path ${F('#C4D1BC')} d="M120 -6 L98 6 L104 -10 L88 -18 L108 -20 L118 -34 L126 -20 L150 -20 L136 -10 L144 6Z"/><g fill="#FFF3D3"><circle cx="96" cy="32" r="3"/><circle cx="122" cy="20" r="3"/><circle cx="146" cy="34" r="3"/><circle cx="110" cy="42" r="3"/></g>`,
  flowers: `<path ${L} stroke="#7F9272" stroke-width="7" d="M56 62 C84 34 156 34 184 62"/>${[[60, 58, '#F5D0D5'], [90, 42, '#FBE18F'], [121, 36, '#fffdf8'], [152, 43, '#F5D0D5'], [181, 59, '#FBE18F']].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(r => `<circle cx="0" cy="-8" r="7" transform="rotate(${r})" ${F(c, 2)}/>`).join('')}<circle r="5" ${F('#E8A87C', 2)}/></g>`).join('')}`,
  night: `<path ${F('#A9B9C9')} d="M62 62 C64 14 128 -14 190 14 C206 24 210 40 206 54 C190 34 176 36 170 58 C136 44 100 46 62 62Z"/><path fill="#fffdf8" opacity=".7" d="M92 26 q6 6 0 12 q-6 -6 0 -12Z M130 14 q6 6 0 12 q-6 -6 0 -12Z M160 26 q6 6 0 12 q-6 -6 0 -12Z"/><circle cx="207" cy="60" r="11" ${F('#fffdf8')}/><path ${F('#fffdf8')} d="M56 66 q0 -14 14 -15 q50 -16 100 0 q12 3 10 14 q-4 8 -14 3 q-46 -14 -94 1 q-12 6 -16 -3Z"/>`
};
const NECKS = {
  none: '',
  scarf: `<path ${F('#D9826B')} d="M70 164 C96 182 144 182 170 164 L176 178 C146 198 94 198 64 178Z"/><path ${F('#D9826B')} d="M142 184 l20 -5 l8 34 l-20 4Z"/><path ${L} stroke="#FFF3D3" d="M92 175 l-3 14 M118 179 v14 M147 196 l18 -4"/>`,
  bow: `<path ${F('#E9B4BC')} d="M120 182 C104 164 90 168 90 182 C90 196 104 200 120 182 C136 200 150 196 150 182 C150 168 136 164 120 182Z"/><circle cx="120" cy="182" r="6" ${F('#F5D0D5')}/>`,
  bell: `<path ${L} stroke="#D9826B" stroke-width="7" d="M78 168 C100 182 140 182 162 168"/><circle cx="120" cy="186" r="11" ${F('#FBCB5C')}/><path ${L} stroke-width="2.2" d="M111 184 h18 M120 189 v5"/>`
};
/* đồ trong phòng: vẽ sẵn đúng chỗ trong khung 900×560 */
const ROOM = {
  rug: `<ellipse cx="450" cy="500" rx="290" ry="46" ${F('#F5D0D5')}/><ellipse cx="450" cy="500" rx="245" ry="35" fill="none" stroke="#fffdf8" stroke-width="7" stroke-dasharray="3 16" stroke-linecap="round"/>`,
  bunting: `<path ${L} d="M0 28 Q225 96 450 40 T900 30"/>${[[60, 45, '#F5D0D5'], [150, 63, '#C4D1BC'], [240, 67, '#FBE18F'], [330, 59, '#E8A87C'], [420, 46, '#F5D0D5'], [510, 31, '#C4D1BC'], [600, 20, '#FBE18F'], [690, 13, '#E8A87C'], [780, 15, '#F5D0D5'], [860, 23, '#C4D1BC']].map(([x, y, c]) => `<path ${F(c)} d="M${x - 24} ${y} L${x + 24} ${y + 1} L${x} ${y + 44}Z"/>`).join('')}`,
  plant: `<path ${F('#C4D1BC')} d="M92 402 C40 382 26 316 44 290 C82 306 100 360 96 402 C92 340 112 284 146 270 C164 308 140 372 100 402Z"/><path ${F('#AFC0A5')} d="M94 402 C72 350 78 268 96 244 C118 274 118 356 98 402Z"/><path ${F('#E8A87C')} d="M52 400 H140 L128 488 H64Z"/><path ${F('#D9926A')} d="M46 394 h100 v18 h-100Z"/>`,
  lamp: `<path ${L} stroke-width="6" d="M806 260 V486"/><path ${F('#A67C5B')} d="M770 488 q36 -18 72 0Z"/><path fill="#FFF3C4" opacity=".6" d="M752 262 L690 460 H920 L860 262Z"/><path ${F('#FBE18F')} d="M774 186 H838 L866 264 H746Z"/>`,
  books: `<path ${F('#A67C5B')} d="M590 236 h200 v13 h-200Z"/>${[[600, 66, 22, '#E8A87C'], [624, 80, 18, '#C4D1BC'], [644, 60, 26, '#F5D0D5'], [672, 74, 20, '#FBE18F'], [694, 84, 22, '#A9B9C9']].map(([x, h, w, c]) => `<rect x="${x}" y="${236 - h}" width="${w}" height="${h}" rx="4" ${F(c)}/><path ${L} stroke-width="2" d="M${x + 5} ${250 - h} h${w - 10}"/>`).join('')}<g transform="translate(726 176) scale(.6)">${STICKERS[3][1]}</g>`,
  tea: `<ellipse cx="700" cy="440" rx="92" ry="20" ${F('#C98F68')}/><path ${L} stroke-width="6" d="M640 452 L628 520 M760 452 L772 520"/><path ${F('#C4D1BC')} d="M664 398 C664 370 736 370 736 398 C738 428 724 436 700 436 C676 436 662 428 664 398Z"/><path ${L} d="M736 392 q24 -2 24 -20 M664 392 c-24 -8 -24 26 4 24"/><path ${F('#C4D1BC')} d="M682 380 q18 -14 36 0Z"/><circle cx="700" cy="370" r="4.5" ${F('#E8A87C')}/>${face(700, 408, 10)}`,
  cake: `<g transform="translate(160 372) scale(1.35)">${STICKERS[6][1]}</g>`,
  frame: `<path ${F('#A67C5B')} d="M600 88 h120 v104 h-120Z"/><path ${F('#FFF3D3')} d="M612 100 h96 v80 h-96Z"/><g transform="translate(624 100) scale(.72)">${STICKERS[10][1]}</g>`,
  lights: `<path ${L} stroke-width="2.5" d="M0 90 Q150 150 300 100 T600 100 T900 90"/>${[40, 110, 180, 250, 330, 410, 490, 560, 640, 720, 800, 870].map((x, i) => `<circle cx="${x}" cy="${[110, 122, 125, 118, 104, 102, 116, 118, 100, 84, 78, 86][i] + 12}" r="19" fill="#FFF3C4" opacity=".55"/><circle cx="${x}" cy="${[110, 122, 125, 118, 104, 102, 116, 118, 100, 84, 78, 86][i] + 12}" r="8" ${F('#FBCB5C', 2)}/>`).join('')}`,
  fish: `<path ${F('#DCE8E8')} d="M204 262 C172 300 192 352 246 352 C300 352 320 300 288 262Z"/><path fill="#A9C4C6" d="M194 292 H298 C304 324 284 349 246 349 C208 349 188 324 194 292Z"/><g transform="translate(216 288) scale(.55)">${STICKERS[5][1]}</g><path ${L} d="M204 262 h84"/><path ${F('#A67C5B')} d="M176 352 h140 v13 h-140Z"/>`,
  radio: `<path ${F('#E9B4BC')} d="M796 408 h84 q8 0 8 8 v52 q0 8 -8 8 h-84 q-8 0 -8 -8 v-52 q0 -8 8 -8Z"/><circle cx="820" cy="444" r="18" ${F('#fffdf8')}/><path ${L} stroke-width="2.2" d="M850 428 h26 M850 440 h26 M812 408 L856 378"/><circle cx="858" cy="458" r="5" ${F('#FBE18F', 2)}/>`,
  chick: `<path ${F('#FBE18F')} d="M288 520 C276 478 300 454 326 454 C354 454 376 480 364 520 C350 532 302 532 288 520Z"/><path ${F('#E8A87C', 2.2)} d="M318 484 h16 l-8 10Z"/><circle cx="308" cy="480" r="3.5" fill="${INK}"/><circle cx="344" cy="480" r="3.5" fill="${INK}"/><path ${L} d="M322 454 q-6 -12 2 -16 M330 454 q0 -10 8 -12 M284 502 q-10 2 -12 12 M368 502 q10 2 12 12"/>`
};
const SHOP = [
  ['hat', 'none', 'No hat', 0], ['hat', 'chef', 'Chef hat', 0], ['hat', 'beret', 'Rosy beret', 40], ['hat', 'night', 'Sleepy nightcap', 50], ['hat', 'flowers', 'Flower crown', 60], ['hat', 'berry', 'Strawberry hat', 80],
  ['neck', 'none', 'Nothing', 0], ['neck', 'bow', 'Blush bow', 30], ['neck', 'scarf', 'Warm scarf', 40], ['neck', 'bell', 'Little bell', 40],
  ['room', 'rug', 'Blush rug', 30], ['room', 'plant', 'Leafy friend', 40], ['room', 'bunting', 'Party bunting', 40], ['room', 'frame', 'Portrait of Bơ', 50], ['room', 'cake', 'Tea cake', 50], ['room', 'lamp', 'Butter lamp', 60], ['room', 'books', 'Book shelf', 70], ['room', 'radio', 'Tiny radio', 70], ['room', 'tea', 'Tea table', 80], ['room', 'lights', 'Fairy lights', 90], ['room', 'fish', 'Fish bowl', 100], ['room', 'chick', 'Chick helper', 120]
];
/* trời ngoài cửa sổ theo giờ thật */
const skyOf = h => h >= 5 && h < 10 ? ['#FCE3C0', '#F5D0D5', 'sun'] : h >= 10 && h < 17 ? ['#CFE0E2', '#EEF3E6', 'sun'] : h >= 17 && h < 20 ? ['#F0B79A', '#F5D0D5', 'sun'] : ['#6F7796', '#A79DB8', 'moon'];
const roomArt = (own, wear, h = new Date().getHours()) => { const [a, b, o] = skyOf(h), has = k => own.includes('room:' + k) && !(wear.off || []).includes(k) ? ROOM[k] : ''; const night = o === 'moon';
  return `<svg viewBox="0 0 900 560" role="img" aria-label="Bơ the cat in a cosy kitchen corner"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
  <rect width="900" height="560" fill="${night ? '#E3C3B0' : '#F6D9B8'}"/><g filter="url(#crayon)"><path fill="#fffdf8" opacity=".28" d="${[...Array(12)].map((_, i) => `M${i * 80} 0h38v420h-38Z`).join('')}"/><rect x="-10" y="420" width="920" height="150" fill="#C98F68"/><path ${L} d="M-10 420 H910 M-10 474 H910 M160 420 v54 M520 420 v54 M330 474 v90 M700 474 v90"/>
   <rect x="330" y="96" width="240" height="196" rx="18" ${F('#fffdf8')}/><rect x="344" y="110" width="212" height="168" rx="10" fill="url(#sky)" stroke="${INK}" stroke-width="3"/>
   ${o === 'sun' ? `<circle cx="${h < 12 ? 392 : 512}" cy="160" r="22" ${F('#FBE18F')}/>` : `<path ${F('#FBE18F')} d="M510 136 c-22 -4 -36 16 -28 34 c8 16 32 18 42 2 c-18 2 -26 -20 -14 -36Z"/><g fill="#FFF3D3"><circle cx="380" cy="140" r="3"/><circle cx="420" cy="170" r="3"/><circle cx="450" cy="132" r="3"/><circle cx="384" cy="196" r="3"/></g>`}
   <path ${F(night ? '#7F8C7B' : '#C4D1BC')} d="M345 277 V238 q50 -30 104 0 q50 -26 106 -4 V277Z"/><path ${L} d="M450 110 V278 M344 194 H556"/><path ${F('#F5D0D5')} d="M322 86 h256 q0 26 -22 26 q-20 0 -21 -20 q-2 20 -22 20 q-20 0 -21 -20 q-2 20 -21 20 q-20 0 -21 -20 q-2 20 -21 20 q-20 0 -21 -20 q-2 20 -21 20 q-20 0 -21 -20 q-2 20 -22 20 q-20 0 -21 -26Z"/></g>
  <g filter="url(#crayon)">${['bunting', 'lights', 'frame', 'books', 'fish', 'lamp', 'plant', 'cake', 'tea', 'radio', 'rug'].map(k => k === 'books' && has('frame') && has('books') ? `<g transform="translate(-6 128)">${has(k)}</g>` : k === 'cake' && has('fish') ? `<g transform="translate(10 14)">${has(k)}</g>` : has(k)).join('')}</g>
  <g class="bo"><g filter="url(#crayon)" transform="translate(300 254) scale(1.2)">${catG({ hat: wear.hat || 'chef', neck: wear.neck, wear: '#C4D1BC', eyes: night ? 'shut' : 'dot' })}</g></g>
  <g filter="url(#crayon)">${has('chick')}</g></svg>`; };
const coin = `<svg class="coin" viewBox="0 0 44 44" aria-hidden="true"><g filter="url(#crayon)"><path ${F('#FBE18F')} d="M8 18 L30 8 L38 15 L38 29 L16 38 L8 31Z"/><path ${L} d="M8 18 L16 24 L38 15 M16 24 V38"/></g></svg>`;
const kettle = `<svg viewBox="0 0 100 100" aria-hidden="true"><path ${F('#D9826B')} d="M22 50 C22 26 74 26 74 50 L80 80 H16Z"/><path ${L} stroke-width="4" d="M28 36 C30 8 68 8 70 36"/><path ${F('#D9826B')} d="M74 56 L92 42 L94 50 L78 72Z"/><path ${F('#fffdf8')} d="M38 31 q10 -8 20 0Z"/>${face(47, 60, 10)}</svg>`;
