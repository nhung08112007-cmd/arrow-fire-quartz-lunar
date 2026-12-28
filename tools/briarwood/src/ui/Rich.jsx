/* Running text with clickable lexicon words, and the compact dictionary card they open. */
import React, { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { WORDS, BY_ID } from '../data/words.js';
import { useGame } from '../store.jsx';
import { say, canSpeak } from '../speech.js';
import { Icon, Flag } from '../art/icons.jsx';

const LVL = { B2: 'bg-[#0F766E]', C1: 'bg-[#A65300]', C2: 'bg-[#B3203F]' };
export const Badge = ({ l }) => <span className={`${LVL[l]} rounded-full border-2 border-ink px-2 text-sm font-bold leading-5 text-white`}>{l}</span>;
export const Say = ({ text, label, small }) => canSpeak && <button type="button" className={small ? 'inline-grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-butter' : 'round shrink-0 bg-peri'} onClick={e => { e.stopPropagation(); say(text); }} aria-label={label || `Hear “${text}”`} title="Listen (British English)"><Icon n="speak" /></button>;

const Ctx = createContext(() => {});
const find = t => BY_ID[t] || WORDS.find(w => w.w === t);

export function Rich({ children, t = children }) {
  const open = useContext(Ctx);
  const words = (str, k) => str.split(/(\[[^\]]+\])/).map((x, i) => {
    if (x[0] !== '[') return x;
    const [show, id] = x.slice(1, -1).split('|'), w = find(id || show);
    if (!w) return show;
    const go = e => { e.stopPropagation(); e.preventDefault(); open(w.id, e.currentTarget.getBoundingClientRect()); };
    return <span key={k + i} role="button" tabIndex={0} className="word" onClick={go} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && go(e)}>{show}</span>;
  });
  return <>{t.split(/(\*[^*]+\*)/).map((x, i) => x[0] === '*' ? <em key={i}>{words(x.slice(1, -1), i + '-')}</em> : <React.Fragment key={i}>{words(x, i + '-')}</React.Fragment>)}</>;
}

export function WordProvider({ children }) {
  const [at, setAt] = useState(null);
  const { mark } = useGame();
  return <Ctx.Provider value={(id, r) => { setAt({ id, r }); mark('looked', id); }}>{children}{at && <Pop key={at.id} {...at} close={() => setAt(null)} />}</Ctx.Provider>;
}
function Pop({ id, r, close }) {
  const w = BY_ID[id], ref = useRef(), [pos, setPos] = useState({ left: 0, top: -999 }), [vi, setVi] = useState(false);
  const { s, flip } = useGame();
  useLayoutEffect(() => {
    const b = ref.current.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    const below = r.bottom + 10 + b.height < H - 8;
    setPos({ left: Math.max(10, Math.min(W - b.width - 14, r.left + r.width / 2 - b.width / 2)), top: below ? r.bottom + 10 : Math.max(10, r.top - b.height - 10) });
  }, [vi]);
  useEffect(() => {
    const out = e => { if (!ref.current?.contains(e.target)) close(); }, esc = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    addEventListener('pointerdown', out, true); addEventListener('keydown', esc, true); ref.current.focus({ preventScroll: true });
    return () => { removeEventListener('pointerdown', out, true); removeEventListener('keydown', esc, true); };
  }, []);
  return <div ref={ref} tabIndex={-1} role="dialog" aria-label={w.w} className="card pop fixed z-[80] w-[min(330px,calc(100vw-24px))] p-4 !outline-none" style={pos}>
    <div className="flex items-start gap-2"><div className="flex-1"><p className="font-title text-xl font-extrabold leading-tight">{w.w}</p><p className="text-sm">{w.ipa} · <i>{w.pos}</i></p></div><Badge l={w.lvl} /><Say text={w.w} small /></div>
    <p className="mt-1">{w.def}</p>
    {vi && <p className="mt-2 rounded-lg bg-butter/60 px-3 py-1" lang="vi">{w.vi}</p>}
    <div className="mt-3 flex flex-wrap gap-2">
      <button className={`pill px-3 text-sm ${s.pinned[id] ? 'bg-butter' : ''}`} onClick={() => flip('pinned', id)}><Icon n="pin" s={16} fill={s.pinned[id] ? '#F8A387' : 'none'} />{s.pinned[id] ? 'Pinned' : 'Pin to Lexicon'}</button>
      <button className="pill px-3 text-sm" aria-pressed={vi} onClick={() => setVi(!vi)}><Flag />{vi ? 'Ẩn nghĩa' : 'Nghĩa Việt'}</button>
    </div></div>;
}
