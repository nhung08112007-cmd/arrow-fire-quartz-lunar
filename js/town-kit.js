/* =========================================================
   PHỐ TCHI — đồ vẽ dùng chung cho Quán Tỉnh Rượu, Thẻ văn nhân, Ga tàu, Lễ khai trương, Báo Chủ nhật, Vườn chữ.
   Thêm vào FK: hộp, chữ tay, khung tranh cỡ bất kỳ (TK.scene), nhân vật có ánh nhìn say (TK.dizzy).
   Mỗi cảnh có bản ngang và bản dọc: TK.tall() cho biết đang cần bản nào.
   ========================================================= */
const TK = (() => {
  const { K, st, p, c, e, at, many } = FK;
  const box = (x, y, w, h, f, r = 6, sw = 3, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${sw ? st(sw) : ''} ${x2}/>`;
  const hand = (x, y, s, t, f = K, r = 0, a = 'middle') => `<text x="${x}" y="${y}" font-family="Patrick Hand,Itim,sans-serif" font-size="${s}" fill="${f}" text-anchor="${a}" ${r ? `transform="rotate(${r} ${x} ${y})"` : ''}>${t}</text>`;
  const bold = (x, y, s, t, f = K, a = 'middle', x2 = '') => `<text x="${x}" y="${y}" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${s}" fill="${f}" text-anchor="${a}" ${x2}>${t}</text>`;
  const kana = (x, y, s, t, f = K, x2 = '') => `<text x="${x}" y="${y}" font-family="Hachi Maru Pop,Noto Sans CJK JP,Noto Sans CJK SC,sans-serif" font-size="${s}" fill="${f}" text-anchor="middle" ${x2}>${t}</text>`;
  /* chữ dọc kiểu Nhật */
  const tate = (x, y, s, t, f = K) => [...t].map((ch, i) => kana(x, y + i * s * 1.08, s, ch, f)).join('');
  let n = 0;
  /* cảnh { w, h, sky:[[vị trí, màu]…], back, front, over } → svg; front đi qua nét sáp */
  function scene(s) {
    const id = 'tk' + (++n), W = s.w || 1600, H = s.h || 640;
    const glow = `<radialGradient id="n-glow"><stop offset="0" stop-color="#fff2b8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffdf9a" stop-opacity=".35"/><stop offset="1" stop-color="#ffdf9a" stop-opacity="0"/></radialGradient><filter id="n-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>`;
    return `<svg class="${s.cls || 'tk-svg'}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="${s.fit || 'xMidYMid slice'}" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round" ${s.label ? `role="img" aria-label="${esc(s.label)}"` : 'aria-hidden="true"'}><defs>${glow}
      <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1">${(s.sky || [[0, '#ffffff'], [1, '#ffffff']]).map(([o, k]) => `<stop offset="${o}" stop-color="${k}"/>`).join('')}</linearGradient>
      <filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${s.rough || 2.8}" xChannelSelector="R" yChannelSelector="G" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .92  0 0 0 -5 2.45" result="s"/><feComponentTransfer in="s" result="s2"><feFuncA type="linear" slope=".3"/></feComponentTransfer><feComposite in="s2" in2="d" operator="in" result="g"/><feMerge><feMergeNode in="d"/><feMergeNode in="g"/></feMerge></filter></defs>
      <rect width="${W}" height="${H}" fill="url(#${id}s)"/>${s.back || ''}<g filter="url(#${id})">${Cozy.soft(s.front || '')}</g>${s.over || ''}</svg>`;
  }
  /* mắt xoáy và má đỏ, đặt chồng lên nhân vật đang say (khung 100×100; y là hàng mắt) */
  const EYE = { mascot: 54, note: 62, booky: 57, cloud: 58, tomato: 60, ghost: 50, pencil: 56, star: 56, fish: 56, prof: 48, egg: 59 };
  const NAMES = ['mascot', 'note', 'booky', 'cloud', 'tomato', 'ghost', 'star', 'fish', 'prof'];
  const HUE = ['#ff8fc8', '#7ec8ff', '#8fd16a', '#ffad4d', '#b9a2ff', '#ff7d7d', '#5cc9b8', '#ffd23f', '#f7a8d8'];
  const pick = (id, a) => a[hashStr(String(id)) % a.length];
  const tall = () => innerWidth <= 720;
  /* xếp lại cảnh khi màn đổi giữa ngang và dọc; trả về hàm dọn */
  const onFlip = fn => { let was = tall(); const h = () => { if (tall() !== was) { was = tall(); fn(); } }; addEventListener('resize', h); return () => removeEventListener('resize', h); };
  return { ...FK, box, hand, bold, kana, tate, scene, EYE, NAMES, HUE, pick, tall, onFlip };
})();
