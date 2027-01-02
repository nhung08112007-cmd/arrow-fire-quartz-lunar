/* The clue card and the interview panel. */
import React, { useEffect, useRef, useState } from 'react';
import { CLUE, CLUES, FACTS, REG, SUSPECT, UI } from '@case/case.js';
import { HARD, facts, useGame, useEsc } from '../store.jsx';
import { Closeup } from '@case/closeups.jsx';
import { Portrait } from '@case/people.jsx';
import { Icon } from '../art/icons.jsx';
import { Rich, Say } from './Rich.jsx';

export function CluePanel({ id, close }) {
  const c = CLUE[id]; useEsc(close);
  return <aside className="sheet" role="dialog" aria-label={c.name} key={id}>
    <div className="relative shrink-0 border-b-2 border-ink"><Closeup id={id} /><button className="round absolute right-3 top-3" onClick={close} aria-label="Close"><Icon n="x" /></button></div>
    <div className="body flex-1 overflow-y-auto p-5"><p>{c.where}</p><h2 className="font-title text-2xl font-extrabold leading-tight">{c.name}</h2>
      <p className="mt-3 text-[17px]"><Rich>{c.text}</Rich></p>
      <p className="mt-4 rounded-xl border-2 border-ink bg-butter px-4 py-3">{c.note}</p>
      <div className="mt-3 flex items-center gap-2"><Say small text={c.text} label="Hear this description" /><span>Filed in your casebook.</span></div></div>
  </aside>;
}

const Fact = ({ id }) => <div className="mt-2 flex gap-2 rounded-xl border-2 border-ink bg-g3 px-3 py-2 pop"><Icon n="case" /><p><b>{/\d/.test(FACTS[id].time) ? FACTS[id].time + ' ' + UI.half + ' ' : ''}</b>{FACTS[id].text}</p></div>;
const Bubble = ({ children, me }) => <div className={`rounded-2xl border-2 border-ink px-4 py-3 text-[17px] ${me ? 'ml-8 rounded-br-md bg-peri' : 'mr-2 rounded-bl-md bg-white'}`}>{children}</div>;

function Question({ p }) {
  const { s, mark } = useGame(), topics = p.topics.filter(t => !t.need || s.clues[t.need]), shut = p.topics.length - topics.length;
  const [tid, setT] = useState(topics[0].id), [last, setLast] = useState(null), t = topics.find(x => x.id === tid) || topics[0], end = useRef();
  const ask = r => { const a = t[r]; mark('asked', `${p.id}.${t.id}.${r}`); mark('facts', a.fact, a.also); setLast(r); };
  useEffect(() => { if (last) end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [last, tid]);
  const a = last && t[last];
  return <>
    <div className="flex flex-wrap gap-2">{topics.map(x => { const n = ['def', 'prob', 'blunt'].filter(r => s.asked[`${p.id}.${x.id}.${r}`]).length; return <button key={x.id} data-topic={x.id} aria-pressed={x.id === t.id} className={`tab px-3 text-sm ${x.id === t.id ? 'bg-ink text-white' : 'bg-white'}`} onClick={() => { setT(x.id); setLast(null); }}>{x.label}{n ? <span className="font-normal"> {n}/3</span> : ''}</button>; })}</div>
    {shut > 0 && <p className="mt-2 text-sm">There is more to ask, once you have found something to ask about.</p>}
    {a && <div className="mt-4 grid gap-2" ref={end}><Bubble me>{a.q}</Bubble><Bubble><Rich>{a.a}</Rich><div className="-mb-2 -ml-3"><Say small text={a.a.replace(/\*[^*]+[.!?]\*/g, '').replace(/\*/g, '')} label="Hear the reply" /></div></Bubble>{[a.fact, a.also].filter(Boolean).map(f => <Fact key={f} id={f} />)}</div>}
    <p className="mt-5 font-bold">{a ? 'Or put it another way:' : 'How will you put it?'}</p>
    <div className="mt-2 grid gap-2">{['def', 'prob', 'blunt'].filter(r => r !== last).map(r => <button key={r} data-ask={r} onClick={() => ask(r)} className="flex items-start gap-3 rounded-xl border-2 border-ink bg-white p-3 text-left shadow-hard hover:bg-cream active:translate-x-0.5 active:translate-y-0.5 active:shadow-press">
      <span className="mt-0.5 w-[96px] shrink-0 rounded-full border-2 border-ink text-center text-sm font-bold leading-6" style={{ background: REG[r].tint }}>{REG[r].name}</span><span>{t[r].q}{s.asked[`${p.id}.${t.id}.${r}`] && <Icon n="check" s={16} />}</span></button>)}</div>
    {a && <div className="mt-4 rounded-xl bg-peri/70 px-4 py-3"><b>On register.</b> {t.note}</div>}
  </>;
}

function Cross({ p, setMood, boom }) {
  const { s, patch, mark } = useGame(), [line, setLine] = useState(null), [clue, setClue] = useState(null), [out, setOut] = useState(null), res = useRef();
  const have = CLUES.filter(c => s.clues[c.id]), broken = i => p.breaks.find(b => b.s === i && s.breaks[b.id]);
  useEffect(() => { if (out) res.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [out]);
  const present = () => {
    const b = p.breaks.find(x => x.s === line);
    if (b && s.breaks[b.id]) { setOut({ t: 'That sentence is already in pieces. Leave it some dignity.' }); return; }
    if (b && b.clues.includes(clue)) {
      if (b.needs && ![].concat(b.needs).every(f => s.facts[f])) { setOut({ t: b.hint, hint: true }); return; }
      setMood('shock'); setOut(null);
      boom(p.id, () => { mark('breaks', b.id); mark('facts', ...b.facts); setOut({ b }); setLine(null); setClue(null); if (b.master) setMood('cold'); });
      return;
    }
    patch(o => ({ strikes: o.strikes + 1 })); setMood('calm');
    const near = p.breaks.some(x => !s.breaks[x.id] && x.clues.includes(clue));
    setOut({ t: p.miss, sub: HARD ? 'In this case, nobody will tell you whether you were close.' : b ? 'The sentence may well be soft, but this is not the thing to press it with.' : near ? 'The exhibit matters here. It simply does not touch that sentence.' : 'Neither the sentence nor the exhibit gives an inch.' });
  };
  return <>
    <p>Not everything here will survive the evidence. Choose the sentence, then {HARD ? 'the exhibit or the established fact' : 'the exhibit'} that breaks it.</p>
    <div className="mt-3 grid gap-2" role="radiogroup" aria-label="Testimony">{p.testimony.map((t, i) => { const b = broken(i), on = line === i; return <div key={i} data-line={i} role="radio" aria-checked={on} tabIndex={0} onClick={() => setLine(i)} onKeyDown={e => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setLine(i); } }} className={`relative cursor-pointer rounded-xl border-2 border-ink px-4 py-3 text-[17px] ${on ? 'bg-butter shadow-hard' : b ? 'bg-[#EDEDF2]' : 'bg-white hover:bg-peri'}`}>
      <span className={b ? 'line-through decoration-[#B3203F] decoration-2' : ''}><Rich>{t}</Rich></span>{b && <b className="ml-2 inline-block -rotate-3 rounded border-2 border-[#B3203F] px-2 text-sm text-[#B3203F]">Broken</b>}</div>; })}</div>
    <p className="mt-4 font-bold">Exhibits</p>
    {have.length ? <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">{have.map(c => <button key={c.id} data-exhibit={c.id} aria-pressed={clue === c.id} onClick={() => setClue(c.id)} className={`overflow-hidden rounded-xl border-2 border-ink text-left ${clue === c.id ? 'bg-butter shadow-hard' : 'bg-white hover:bg-peri'}`}><Closeup id={c.id} /><span className="block border-t-2 border-ink px-2 py-1 text-[13px] leading-tight">{c.name}</span></button>)}</div>
      : <p className="mt-1">Your pockets are empty. {UI.search}</p>}
    {HARD && facts(s).length > 0 && <><p className="mt-4 font-bold">Established facts</p><div className="mt-2 grid gap-2">{facts(s).map(f => <button key={f.id} data-exhibit={f.id} aria-pressed={clue === f.id} onClick={() => setClue(f.id)} className={`rounded-xl border-2 border-ink px-3 py-2 text-left text-[15px] leading-snug ${clue === f.id ? 'bg-butter shadow-hard' : 'bg-white hover:bg-peri'}`}><b>{f.time} </b>{f.short || f.text}</button>)}</div></>}
    <button data-present className="pill mt-4 w-full bg-coral text-lg" disabled={line === null || !clue} onClick={present}><Icon n="bolt" fill="#FFE066" />Present evidence!</button>
    <div ref={res} className="mt-4" role="status">{out && (out.b ? <div className="grid gap-2"><Bubble><Rich>{out.b.react}</Rich></Bubble><p className="px-1"><Rich>{out.b.after}</Rich></p>{out.b.facts.map(f => <Fact key={f} id={f} />)}</div>
      : <div className={`rounded-xl border-2 border-ink px-4 py-3 ${out.hint ? 'bg-butter' : 'bg-white'}`}><Rich>{out.t}</Rich>{out.sub && <p className="mt-2 text-[#4B4B4B]">{out.sub}</p>}</div>)}</div>
  </>;
}

export function SuspectPanel({ id, close, boom }) {
  const p = SUSPECT[id], { s, mark } = useGame(), [mode, setMode] = useState('q'), [mood, setMood] = useState('calm');
  useEsc(close); useEffect(() => { mark('met', id); }, [id]);
  const left = p.breaks.filter(b => !s.breaks[b.id]).length;
  return <aside className="sheet" role="dialog" aria-label={p.name}>
    <header className="flex shrink-0 items-center gap-3 border-b-2 border-ink p-3" style={{ background: p.tint }}>
      <Portrait who={id} mood={mood} title={p.name} className="h-24 w-[86px] shrink-0 rounded-xl border-2 border-ink" />
      <div className="min-w-0 flex-1"><h2 className="font-title text-xl font-extrabold leading-tight">{p.name}</h2><p>{p.role}</p>{left === 0 && <p className="text-sm">There is no more to break here.</p>}</div>
      <button className="round self-start" onClick={close} aria-label="Close"><Icon n="x" /></button></header>
    <div className="grid shrink-0 grid-cols-2 border-b-2 border-ink bg-white" role="tablist">{[['q', 'Question'], ['x', 'Cross-examine']].map(([m, n]) => <button key={m} data-mode={m} role="tab" aria-selected={mode === m} onClick={() => setMode(m)} className={`min-h-[44px] font-bold ${mode === m ? 'bg-coral' : 'hover:bg-peri'} ${m === 'q' ? 'border-r-2 border-ink' : ''}`}>{n}</button>)}</div>
    <div className="body flex-1 overflow-y-auto p-4">{mode === 'q' && <p className="mb-4"><Rich>{p.intro}</Rich></p>}{mode === 'q' ? <Question p={p} /> : <Cross p={p} setMood={setMood} boom={boom} />}</div>
  </aside>;
}
