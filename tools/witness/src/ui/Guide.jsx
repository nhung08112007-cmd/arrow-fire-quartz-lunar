/* Sổ tay cách chơi: one handbook for every case, in Vietnamese. It must never mention a real case's people, exhibits or solution.
   The practice below uses a story of its own (a cat and a fish). Keep the numbers in step with score() and readiness() in store.jsx. */
import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { INK, C, P, Dot, Star } from '../art/kit.jsx';
import { Icon } from '../art/icons.jsx';
import { Modal } from './Modal.jsx';

const Art = ({ bg, children }) => <svg viewBox="0 0 160 110" className="block w-full rounded-xl border-2 border-ink" aria-hidden="true"><rect width="160" height="110" fill={bg} /><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">{children}</g></svg>;
const Say = ({ x, y, c, w = 62, flip }) => <><P c={c} d={`M${x + 8} ${y}H${x + w - 8}q8 0 8 8v8q0 8 -8 8H${flip ? x + w - 16 : x + 26}l${flip ? 8 : -10} 11l${flip ? -20 : 0} -11H${x + 8}q-8 0 -8 -8v-8q0 -8 8 -8Z`} /><P d={`M${x + 12} ${y + 9}h${w - 26}M${x + 12} ${y + 16}h${w - 38}`} strokeWidth="2" /></>;
const Glass = ({ x, y, r = 20, children }) => <><P d={`M${x + r * .7} ${y + r * .7}l${r} ${r}`} strokeWidth="9" /><P d={`M${x + r * .8} ${y + r * .8}l${r * .8} ${r * .8}`} stroke={C.amber} strokeWidth="4" /><circle cx={x} cy={y} r={r} fill="#fff" />{children}</>;
const ART = {
  words: <Art bg="#D6E5FF"><P c={C.coral} d="M22 28Q52 14 80 28Q108 14 138 28V92Q108 78 80 92Q52 78 22 92Z" /><P c="#fff" d="M28 24Q54 12 80 26V86Q54 72 28 84ZM132 24Q106 12 80 26V86Q106 72 132 84Z" /><P d="M38 36q16 -6 32 0M38 48q16 -6 32 0M38 60q16 -6 24 -2M92 36q16 -6 30 0M92 60q16 -6 30 0" strokeWidth="2" /><P d="M92 48q16 -6 30 0" stroke={C.butter} strokeWidth="9" strokeLinecap="butt" /></Art>,
  search: <Art bg="#BDE985"><P c="#fff" d="M18 96V46L48 22L78 46V96Z" /><P c={C.coral} d="M10 50L48 16L86 50Z" /><P c={C.wood} d="M38 96V66H58V96Z" /><g transform="translate(106 50)"><Glass x={0} y={0} r={25}><Star r={17} c={C.butter} /></Glass></g></Art>,
  ask: <Art bg="#FFF0AE"><Say x={12} y={10} c="#D6E5FF" /><Say x={84} y={30} c={C.butter} flip /><Say x={22} y={60} c={C.coral} w={74} /></Art>,
  cross: <Art bg="#FFDCE6"><P c="#fff" d="M14 28H70L62 46L76 60L66 82H14Z" /><P c="#fff" d="M84 28H146V82H80L90 60L76 46Z" /><P d="M26 42h26M26 56h34M26 70h24M98 42h34M102 56h28M98 70h20" strokeWidth="2" /><P c={C.butter} d="M84 6L58 54H76L68 104L104 46H84L98 6Z" /></Art>,
  book: <Art bg="#CDEBFF"><P c={C.butter} d="M30 12H130V98H30Z" /><P c="#fff" d="M42 22H120V88H42Z" /><P d="M56 32V78" />{[36, 54, 72].map((y, i) => <g key={y}><circle cx="56" cy={y} r="5.500" fill={[C.coral, C.leaf4, C.lilac][i]} /><P d={`M70 ${y}h${[38, 28, 34][i]}`} /></g>)}</Art>,
  accuse: <Art bg="#E4DAFB"><P d="M80 18V88M54 92H106" strokeWidth="6" /><P d="M34 30H126" strokeWidth="5" /><circle cx="80" cy="20" r="7" fill={C.butter} /><P d="M34 30L18 66M34 30L50 66M126 30L110 58M126 30L142 58" strokeWidth="2" /><P c={C.coral} d="M14 66H54Q50 82 34 82T14 66Z" /><P c={C.leaf4} d="M106 58H146Q142 74 126 74T106 58Z" /></Art>,
};
const STEPS = [
  ['words', 'Học từ', <>Mỗi vụ có 26 từ. Đọc qua trước khi vào, vì nghi phạm sẽ dùng chính những từ này để nói dối. Bấm <b>Hiện nghĩa Việt</b> nếu cần.</>],
  ['search', 'Khám xét', <>Kéo và phóng to bản đồ, bấm vào các ngôi sao để tìm hiện vật. Có vật mở ra câu hỏi mới cho nghi phạm.</>],
  ['ask', 'Hỏi chuyện', <>Một câu hỏi có ba cách nói: lễ phép (<b>Deferential</b>), gợi mở (<b>Probing</b>) và hỏi thẳng (<b>Blunt</b>). Thử cả ba, không mất điểm.</>],
  ['cross', 'Đối chất', <>Mở <b>Cross-examine</b>. Chọn một câu khai, chọn thứ chứng minh câu đó sai, rồi bấm <b>Present evidence!</b></>],
  ['book', 'Xem lại sổ', <><b>Casebook</b> giữ mọi hiện vật và dòng thời gian. Bí thì đọc lại dòng thời gian trước, rồi mới bấm <b>Ask for a nudge</b>.</>],
  ['accuse', 'Buộc tội', <>Cần ít nhất 5 hiện vật và đã gặp đủ 4 người. Mở <b>Accuse</b>, chọn ai, bằng cách nào và vì sao. Xong có 5 câu ôn từ.</>],
];
const Play = () => <><ol className="grid gap-4 sm:grid-cols-2">{STEPS.map(([id, t, d], i) => <li key={id} className="grid grid-cols-[104px_minmax(0,1fr)] items-start gap-3">{ART[id]}<div><h3 className="font-title text-xl font-extrabold leading-tight">{i + 1}. {t}</h3><p className="mt-1">{d}</p></div></li>)}</ol>
  <p className="mt-5 rounded-xl border-2 border-ink bg-butter px-4 py-3"><b>Nên nhớ.</b> Ai cũng có điều muốn giấu. Nói dối chưa chắc đã là thủ phạm.</p>
  <h3 className="mt-5 font-title text-xl font-extrabold">Cách tính điểm</h3><p className="mt-1">Bạn bắt đầu với 100 điểm. Hỏi chuyện, xem nghĩa từ và chơi lâu đều không bị trừ.</p>
  <ul className="mt-2 grid gap-1">{[['Buộc tội sai một lần', 12], ['Đối chất hoặc suy luận sai một lần', 4], ['Xin một gợi ý', 4], ['Bỏ sót một hiện vật', 3], ['Chưa bẻ được lời khai then chốt', 15]].map(([t, n]) => <li key={t} className="flex justify-between gap-4 border-b-2 border-dotted border-ink/40 py-1"><span>{t}</span><b className="shrink-0">trừ {n}</b></li>)}</ul></>;

/* The practice. Only one pair works; every other pair says why it does not. */
const LINES = [['The sofa is very comfortable.', 'Cái ghế dài rất êm.'], ['I never went into the kitchen.', 'Tôi chưa hề vào bếp.'], ['I do not even like fish.', 'Tôi còn chẳng thích cá.']];
const THINGS = [
  ['Cái đĩa trống', 'Trên bàn bếp. Lúc trưa còn một con cá.', <Art key="a" bg="#CDEBFF"><ellipse cx="80" cy="62" rx="56" ry="24" fill="#fff" /><ellipse cx="80" cy="60" rx="36" ry="13" fill="#D6E5FF" /><P c="#fff" d="M62 60h30l10 -7v14l-10 -7M68 54v12M76 54v12M84 54v12" strokeWidth="2" /></Art>],
  ['Dấu chân bột mì', 'Dấu chân mèo trên sàn bếp. Nhà chỉ có một con mèo.', <Art key="b" bg="#E8B98A">{[[34, 76], [66, 44], [98, 74], [130, 40]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y} rx="10" ry="8" fill="#fff" />{[-10, 0, 10].map((d, i) => <circle key={d} cx={x + d} cy={y - (i === 1 ? 16 : 12)} r="4" fill="#fff" />)}</g>)}</Art>],
  ['Cái gối ấm', 'Trên ghế dài. Có lông trắng.', <Art key="c" bg="#FFDCE6"><P c={C.coral} d="M30 30Q80 42 130 30Q118 58 130 86Q80 76 30 86Q42 58 30 30Z" /><P d="M70 54q6 4 4 10M90 52q-6 6 -2 12M56 62q6 0 8 6" stroke="#fff" /></Art>],
];
const reply = (l, t) => l === 1 && t === 1 ? null : t === 0 ? 'Đĩa trống chỉ cho biết con cá đã biến mất. Nó chưa nói gì về con mèo.' : t === 2 ? 'Cái gối cho thấy con mèo có nằm trên ghế. Nó chẳng làm câu khai nào sai cả.' : l === 2 ? 'Gần đúng! Dấu chân cho biết con mèo đã đi đâu, không cho biết nó thích ăn gì.' : 'Dấu chân ở trong bếp. Nó không cãi lại chuyện cái ghế êm hay không.';
const Cat = ({ shock }) => <svg viewBox="0 0 120 110" className="w-24 shrink-0 sm:w-28" aria-hidden="true"><g fill="none" stroke={INK} strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round"><P c="#fff" d="M20 112Q18 84 60 82T100 112Z" /><P c="#fff" d="M22 54L20 14L44 30Q60 24 76 30L100 14L98 54Q100 88 60 88T22 54Z" /><P c={C.coral} d="M27 24L28 38L38 32ZM93 24L92 38L82 32Z" strokeWidth="1.500" />{shock ? <><circle cx="42" cy="52" r="9" fill="#fff" /><circle cx="78" cy="52" r="9" fill="#fff" /><Dot x={42} y={52} r={3} /><Dot x={78} y={52} r={3} /><ellipse cx="60" cy="74" rx="5" ry="6" fill="#8E3B4A" /></> : <><P d="M34 52q8 -7 16 0M70 52q8 -7 16 0" /><P d="M52 70q4 5 8 0q4 5 8 0" /></>}<P c={C.coral} d="M55 62h10l-5 5Z" strokeWidth="1.500" /><P d="M24 62l-16 -4M24 68l-16 3M96 62l16 -4M96 68l16 3" strokeWidth="1.800" /></g></svg>;
function Practice() {
  const [l, setL] = useState(null), [t, setT] = useState(null), [out, setOut] = useState(null), won = out === true;
  const pick = f => v => { f(v); setOut(null); }, on = b => b ? 'bg-butter shadow-hard' : 'bg-white hover:bg-peri';
  return <><div className="flex items-center gap-4"><Cat shock={won} /><div><h3 className="font-title text-xl font-extrabold leading-tight">Vụ con cá biến mất</h3><p className="mt-1">Con cá trên bàn bếp không còn nữa. Đây là lời khai của mèo Bông. Tập ở đây không tính điểm.</p></div></div>
    <p className="mt-4 font-bold">1. Câu nào sai?</p><div className="mt-2 grid gap-2">{LINES.map(([en, vi], i) => <button key={i} data-pl={i} aria-pressed={l === i} onClick={() => pick(setL)(i)} className={`rounded-xl border-2 border-ink px-4 py-2 text-left ${on(l === i)}`}><span lang="en" className={`block text-[17px] ${won && i === 1 ? 'line-through decoration-[#B3203F] decoration-2' : ''}`}>{en}</span><span className="text-[#4B4B4B]">{vi}</span></button>)}</div>
    <p className="mt-4 font-bold">2. Vật nào chứng minh điều đó?</p><div className="mt-2 grid gap-2 sm:grid-cols-3">{THINGS.map(([n, d, art], i) => <button key={n} data-pt={i} aria-pressed={t === i} onClick={() => pick(setT)(i)} className={`grid grid-cols-[88px_minmax(0,1fr)] items-start gap-3 rounded-xl border-2 border-ink p-2 text-left ${on(t === i)}`}>{art}<span><b className="block leading-tight">{n}</b><span className="text-[15px]">{d}</span></span></button>)}</div>
    <button data-pgo className="pill mt-4 w-full bg-coral text-lg" disabled={l === null || t === null} onClick={() => setOut(reply(l, t) ?? true)}><Icon n="bolt" fill="#FFE066" />Đưa chứng cứ</button>
    <div role="status">{out && (won ? <div className="mt-4 rounded-xl border-2 border-ink bg-g3 px-4 py-3"><p><b>Mâu thuẫn!</b> Có dấu chân trong bếp, nên câu “I never went into the kitchen” là nói dối.</p><p className="mt-2"><b>Nhưng khoan.</b> Bạn mới chứng minh được mèo Bông đã vào bếp, chưa chứng minh được nó ăn con cá. Giữ hai điều đó tách ra là bạn đã nghĩ như thám tử rồi.</p></div> : <p className="mt-4 rounded-xl border-2 border-ink bg-white px-4 py-3">{out}</p>)}</div></>;
}
const KEYS = [['book', 'Lexicon', 'Mở lại 26 từ của vụ.'], ['case', 'Casebook', 'Hiện vật, dòng thời gian, từ đã ghim và gợi ý.'], ['spark', 'Sparkles', 'Bật hoặc tắt ngôi sao chỉ chỗ. Tắt đi nếu muốn tự tìm, khó hơn nhiều.'], ['image', 'Custom map', 'Thay bản đồ bằng ảnh của bạn. Không cần dùng để phá án.'], ['scales', 'Accuse', 'Buộc tội. Nút đổi sang màu cam khi bạn đã đủ điều kiện.'], ['plus', 'Phóng to, thu nhỏ', 'Hoặc chụm hai ngón tay, lăn chuột. Nút bốn góc đưa về toàn cảnh.'], ['speak', 'Loa', 'Nghe câu đó đọc bằng giọng Anh.'], ['back', 'Quay về kệ', 'Về danh sách các vụ. Tiến độ được lưu trên trình duyệt này.']];
const Keys = () => <><ul className="grid gap-3 sm:grid-cols-2">{KEYS.map(([n, t, d]) => <li key={n} className="flex items-start gap-3"><span className="round pointer-events-none shrink-0"><Icon n={n} /></span><span><b className="block">{t}</b>{d}</span></li>)}</ul>
  <p className="mt-5 rounded-xl border-2 border-ink bg-peri px-4 py-3"><b>Gặp từ lạ?</b> Từ nào có <span className="word pointer-events-none">gạch chấm đỏ</span> thì bấm vào là hiện nghĩa, có cả nghĩa Việt. Bấm <b>Pin to Lexicon</b> để ghim lại học sau.</p></>;
const Hard = () => <><p>Vụ có nhãn <b className="inline-block rounded-full border-2 border-ink bg-coral px-3 text-sm leading-6">Hard</b> trên kệ bắt bạn phải chứng minh, không chỉ đoán trúng. Nên chơi vài vụ thường trước.</p>
  <ul className="mt-4 grid gap-3">{[['Trang Reasoning', 'Nằm trong Casebook. Mỗi câu hỏi cần đúng hai thứ, ghép lại mới ra kết luận. Trả lời hết mới được buộc tội.'], ['Bảng loại trừ', 'Bấm một lần là dấu chéo, hai lần là dấu tích. Đây là ghi chú của bạn, game không chấm và không báo sai.'], ['Đối chất bằng sự kiện', 'Ngoài hiện vật, bạn được dùng cả những sự kiện đã ghi trong dòng thời gian.'], ['Không ai mách nước', 'Chọn sai, game không cho biết bạn đã gần đúng hay chưa.']].map(([t, d]) => <li key={t} className="rounded-xl border-2 border-ink bg-white px-4 py-3"><b className="block">{t}</b>{d}</li>)}</ul>
  <h3 className="mt-5 font-title text-xl font-extrabold">Khi bí, tự hỏi</h3><ul className="mt-1 list-disc space-y-1 pl-5"><li>Điều này mình nhìn thấy, hay mình đoán ra?</li><li>Mọi người đang cùng tin điều gì mà chưa ai kiểm tra?</li><li>Câu chuyện nào bị nhảy cóc một khoảng thời gian?</li><li>Nếu mình sai, thứ gì sẽ cho thấy điều đó?</li></ul></>;

const TABS = [['play', 'Cách chơi', Play], ['try', 'Tập đối chất', Practice], ['keys', 'Các nút', Keys], ['hard', 'Vụ khó', Hard]];
function Guide({ close }) {
  const [tab, setTab] = useState('play'), Page = TABS.find(t => t[0] === tab)[2];
  return <Modal title="Sổ tay cách chơi" close={close} tint="bg-g2" wide closeLabel="Đóng sổ tay" lang="vi"><div data-guide><div className="mb-5 flex flex-wrap gap-2" role="tablist">{TABS.map(([id, t]) => <button key={id} role="tab" data-gt={id} aria-selected={tab === id} className={`tab ${tab === id ? 'bg-ink text-white' : 'bg-white'}`} onClick={() => setTab(id)}>{t}</button>)}</div><Page /></div></Modal>;
}
/* The button that opens the handbook. It hangs from <body>, so nothing around the button can clip it. */
export function GuideButton({ round, className = '' }) {
  const [open, setOpen] = useState(false);
  return <><button data-guide-open lang="vi" className={`${round ? 'round' : 'pill'} ${className}`} onClick={() => setOpen(true)} aria-label="Sổ tay cách chơi" title="Sổ tay cách chơi"><Icon n="help" />{!round && 'Cách chơi'}</button>{open && createPortal(<Guide close={() => setOpen(false)} />, document.body)}</>;
}
