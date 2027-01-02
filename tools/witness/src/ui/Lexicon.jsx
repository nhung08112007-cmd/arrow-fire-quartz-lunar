import React, { useMemo, useState } from 'react';
import META from '@case/meta.js';
import { UI } from '@case/case.js';
import { GROUPS, WORDS } from '@case/words.js';
import { useGame, count } from '../store.jsx';
import { Icon, Flag } from '../art/icons.jsx';
import { StormPiece, Vista } from '@case/estate.jsx';
import { GuideButton } from './Guide.jsx';
import { Badge, Say } from './Rich.jsx';

const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function WordCard({ w }) {
  const { s, flip } = useGame(), [vi, setVi] = useState(false), done = !!s.learned[w.id];
  return <article className={`card flex flex-col p-4 ${done ? '!bg-[#EFFBE0]' : ''}`} data-word={w.id}>
    <div className="flex items-start gap-3">
      <div className="min-w-0 flex-1"><h3 className="font-title text-2xl font-extrabold leading-tight">{w.w}</h3><p className="mt-1">{w.ipa}</p></div>
      <Say text={w.w} />
    </div>
    <p className="mt-1 flex items-center gap-2"><Badge l={w.lvl} /><i>{w.pos}</i>{s.pinned[w.id] && <span className="inline-flex items-center gap-1 text-sm"><Icon n="pin" s={15} fill="#F8A387" />pinned</span>}</p>
    <p className="mt-3">{w.def}</p>
    <p className="mt-2 font-bold">{w.col}</p>
    <p className="mt-1 text-[#4B4B4B]">“{w.ex}”</p>
    {vi && <p className="mt-3 rounded-lg bg-butter/60 px-3 py-1" lang="vi">{w.vi}</p>}
    <div className="mt-auto flex flex-wrap gap-2 pt-4">
      <button className="pill px-3 text-sm" aria-pressed={vi} onClick={() => setVi(!vi)}><Flag />{vi ? 'Ẩn nghĩa Việt' : 'Hiện nghĩa Việt'}</button>
      <button className={`pill px-3 text-sm ${done ? 'bg-g2' : ''}`} aria-pressed={done} onClick={() => flip('learned', w.id)}><Icon n="check" s={16} />{done ? 'Learned' : 'Mark learned'}</button>
    </div>
  </article>;
}

function Flash({ close }) {
  const { s, mark } = useGame();
  const deal = () => { const fresh = shuffle(WORDS.filter(w => !s.learned[w.id])), four = [...fresh, ...shuffle(WORDS.filter(w => s.learned[w.id]))].slice(0, 4); return { four, words: shuffle(four) }; };
  const [d, setD] = useState(deal), [pick, setPick] = useState(null), [got, setGot] = useState({}), [bad, setBad] = useState(null);
  const over = count(got) === 4;
  const tryWord = w => { if (!pick || got[w.id]) return; if (w.id === pick) { setGot(g => ({ ...g, [w.id]: true })); setPick(null); setBad(null); } else setBad(w.id); };
  return <section className="card p-5" aria-label="Quick flashcheck">
    <div className="flex items-start justify-between gap-3"><div><h2 className="font-title text-2xl font-extrabold">Four-word flashcheck</h2><p>{over ? 'All four, cleanly matched.' : pick ? 'Now choose the word it describes.' : 'Choose a meaning, then its word.'}</p></div><button className="round shrink-0" onClick={close} aria-label="Close flashcheck"><Icon n="x" /></button></div>
    <div className="mt-4 grid gap-3 md:grid-cols-[3fr_1.4fr]">
      <div className="grid content-start gap-2">{d.four.map(w => <button key={w.id} data-meaning={w.id} disabled={got[w.id]} onClick={() => { setPick(w.id); setBad(null); }} className={`rounded-xl border-2 border-ink px-4 py-2 text-left ${got[w.id] ? 'bg-g3' : pick === w.id ? 'bg-butter shadow-hard' : 'bg-white hover:bg-peri'}`}>{w.def}{got[w.id] && <b> — {w.w}</b>}</button>)}</div>
      <div className="grid content-start gap-2">{d.words.map(w => <button key={w.id} data-answer={w.id} disabled={got[w.id]} onClick={() => tryWord(w)} className={`pill ${got[w.id] ? '!bg-g3 !text-ink' : bad === w.id ? 'bg-coral' : ''}`}>{w.w}</button>)}
        <p className="min-h-6 text-center text-sm" role="status">{bad ? 'Not that one. Read the meaning once more.' : ''}</p></div>
    </div>
    {over && <div className="mt-2 flex flex-wrap gap-3"><button className="pill bg-g2" onClick={() => { mark('learned', ...d.four.map(w => w.id)); close(); }}><Icon n="check" />Mark all four learned</button><button className="pill" onClick={() => { setD(deal()); setGot({}); }}>Deal four more</button></div>}
  </section>;
}

/* `inGame` renders the same lexicon inside a modal, over the map. */
export function Lexicon({ inGame }) {
  const { s, patch } = useGame(), [g, setG] = useState(GROUPS[0].id), [flash, setFlash] = useState(false);
  const pins = WORDS.filter(w => s.pinned[w.id]), list = g === 'pins' ? pins : WORDS.filter(w => w.g === g), n = count(s.learned);
  const Bar = () => <div className="flex min-w-[150px] flex-1 items-center gap-3 sm:max-w-sm"><div className="h-4 flex-1 overflow-hidden rounded-full border-2 border-ink bg-white"><div className="h-full border-ink bg-g1 transition-all" style={{ width: n / WORDS.length * 100 + '%', borderRightWidth: n ? 2 : 0 }} /></div><b data-progress>{n}/{WORDS.length} mastered</b></div>;
  const deck = <>
    <div className="flex flex-wrap items-center gap-2" role="tablist">{GROUPS.map(x => <button key={x.id} role="tab" aria-selected={g === x.id} className={`tab ${g === x.id ? 'shadow-hard' : ''}`} style={{ background: g === x.id ? x.tint : '#fff' }} onClick={() => setG(x.id)}>{x.name} <span className="font-normal">{WORDS.filter(w => w.g === x.id && s.learned[w.id]).length}/{WORDS.filter(w => w.g === x.id).length}</span></button>)}
      {pins.length > 0 && <button role="tab" aria-selected={g === 'pins'} className={`tab ${g === 'pins' ? 'bg-coral shadow-hard' : 'bg-white'}`} onClick={() => setG('pins')}>Pinned <span className="font-normal">{pins.length}</span></button>}</div>
    {flash && <div className="mt-5"><Flash close={() => setFlash(false)} /></div>}
    <div className="mt-5 grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr))]">{list.map(w => <WordCard key={w.id} w={w} />)}</div>
  </>;
  if (inGame) return <><div className="mb-4 flex flex-wrap items-center gap-3"><Bar /><button className="pill bg-butter" onClick={() => setFlash(true)}><Icon n="bolt" />Flashcheck</button></div>{deck}</>;
  return <main className="min-h-dvh bg-g1">
    <header className="relative overflow-hidden bg-sky">
      <StormPiece className="absolute right-[3vw] top-6 hidden w-[42vw] max-w-[600px] md:block" />
      <div className="relative mx-auto max-w-6xl px-5 pt-[calc(16px+var(--st))]">
        <div className="mb-4 flex flex-wrap gap-2"><a className="pill px-3" href="../index.html"><Icon n="back" />All cases</a><GuideButton className="bg-g2 px-3" /></div><p className="font-bold">{META.series}, Vol. {META.no}</p>
        <h1 className="mt-1 max-w-[14ch] font-title text-[clamp(38px,7vw,68px)] font-extrabold leading-[1.02]">{META.title}</h1>
        <p className="mt-4 max-w-[46ch] text-lg">Pre-case lexicon briefing. Meet these {WORDS.length} words now, and you will know them when a suspect uses one to avoid your question.</p>
        <div className="mt-5 flex flex-wrap gap-3"><button className="pill bg-coral px-6 text-lg" onClick={() => patch({ stage: 'estate' })}><Icon n="lens" />{s.arrived ? UI.back : UI.enter}<Icon n="arrow" /></button><button className="pill" onClick={() => { setFlash(true); setTimeout(() => document.getElementById('deck').scrollIntoView({ behavior: 'smooth' }), 30); }}><Icon n="bolt" />Four-word flashcheck</button></div>
      </div>
      <div className="relative"><Vista /></div>
    </header>
    <div id="deck" className="border-t-2 border-ink bg-cream pb-28 pt-7"><div className="mx-auto max-w-6xl px-5">{deck}</div></div>
    <div className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-ink bg-white pb-[var(--sb)]"><div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3"><Bar /><button className="pill bg-coral" onClick={() => patch({ stage: 'estate' })} aria-label={UI.enter} data-enter><Icon n="lens" /><span className="hidden sm:inline">{UI.enter}</span><span className="sm:hidden">Enter</span></button></div></div>
  </main>;
}
