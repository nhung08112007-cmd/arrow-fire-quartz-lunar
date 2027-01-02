/* Modal shell, casebook, custom map, accusation, debrief. */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import META from '@case/meta.js';
import { ACCUSE, CLUES, CODA, CULPRIT, EPILOGUE, QUIZ, RANKS, SUSPECTS, UI, WRONG } from '@case/case.js';
import { BY_ID, WORDS } from '@case/words.js';
import { DEDUCE, FRESH, GRID, METHOD, count, facts, nudge, readiness, score, useEsc, useGame } from '../store.jsx';
import { Closeup } from '@case/closeups.jsx';
import { Portrait } from '@case/people.jsx';
import { Vista } from '@case/estate.jsx';
import { Icon } from '../art/icons.jsx';
import { Badge, Rich, Say } from './Rich.jsx';

export function Modal({ title, close, children, wide, tint = 'bg-peri' }) {
  const ref = useRef(); useEsc(close); useEffect(() => { ref.current.focus(); }, []);
  return <div className="fade fixed inset-0 z-50 grid place-items-center bg-ink/40 p-3 pt-[calc(12px+var(--st))]" onPointerDown={e => e.target === e.currentTarget && close()}>
    <section ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className={`card pop flex max-h-full w-full flex-col overflow-hidden !bg-cream !outline-none ${wide ? 'max-w-5xl' : 'max-w-2xl'}`}>
      <header className={`flex shrink-0 items-center justify-between gap-3 border-b-2 border-ink px-5 py-3 ${tint}`}><h2 className="font-title text-2xl font-extrabold leading-tight">{title}</h2><button className="round" onClick={close} aria-label="Close"><Icon n="x" /></button></header>
      <div className="flex-1 overflow-y-auto p-5 pb-[calc(20px+var(--sb))]">{children}</div></section></div>;
}

/* Hard cases: choose the two things that, taken together, prove the answer. */
function Proof({ d, n }) {
  const { s, patch, mark } = useGame(), [pick, setPick] = useState([]), [out, setOut] = useState(null), known = facts(s), done = s.facts[d.fact];
  const have = [...CLUES.filter(c => s.clues[c.id]).map(c => ({ id: c.id, t: c.name })), ...known.filter(f => f.id !== d.fact).map(f => ({ id: f.id, t: f.short || f.text, time: f.time }))];
  const flip = id => { setOut(null); setPick(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id].slice(-2)); };
  const prove = () => { const k = pick.filter(x => d.a.includes(x)).length; if (k === 2) { mark('facts', d.fact); return; } patch(o => ({ strikes: o.strikes + 1 })); setOut(k ? 'One of these belongs in the argument. The other is only standing near it.' : 'Both may be true. Together, they do not prove an answer to this question.'); };
  return <section data-proof={d.id} className={`rounded-2xl border-2 border-ink p-4 ${done ? 'bg-g3' : 'bg-white'}`}><p className="text-sm font-bold">{done ? 'Proved' : `Question ${n}`}</p><h3 className="font-title text-xl font-extrabold leading-tight">{d.q}</h3>
    {done ? <><p className="mt-2 text-[17px]"><Rich>{d.so}</Rich></p><p className="mt-2 rounded-xl bg-white/70 px-3 py-2"><b>The method.</b> <Rich>{d.why}</Rich></p></>
      : <><p className="mt-1">Choose two things that prove the answer when you put them side by side.</p><div className="mt-3 flex flex-wrap gap-2">{have.map(h => <button key={h.id} data-ev={h.id} aria-pressed={pick.includes(h.id)} onClick={() => flip(h.id)} className={`rounded-xl border-2 border-ink px-3 py-2 text-left text-[15px] leading-snug ${pick.includes(h.id) ? 'bg-butter shadow-hard' : 'bg-white hover:bg-peri'}`}>{h.time && <b>{h.time} </b>}{h.t}</button>)}</div>
        <button data-prove className="pill mt-4 bg-coral" disabled={pick.length < 2} onClick={prove}><Icon n="scales" />Draw the conclusion</button>{out && <p className="mt-3 rounded-xl border-2 border-ink bg-cream px-4 py-3" role="status">{out}</p>}</>}</section>;
}
const MARKS = ['', 'no', 'yes'];
function Reasoning() {
  const { s, patch } = useGame(), open = DEDUCE.filter(d => !d.after || s.facts[d.after]);
  return <div data-reasoning className="grid grid-cols-[minmax(0,1fr)] gap-5">{open.map(d => <Proof key={d.id} d={d} n={DEDUCE.indexOf(d) + 1} />)}{open.length < DEDUCE.length && <p>Another question will follow from one of these answers.</p>}
    {GRID && <section><h3 className="font-title text-xl font-extrabold">{GRID.title}</h3><p className="mt-1">{GRID.help}</p><div className="mt-3 overflow-x-auto"><table className="w-full border-separate border-spacing-1 text-left text-[15px]"><thead><tr><td />{GRID.cols.map(c => <th key={c} className="px-1 align-bottom text-[14px] leading-tight sm:px-2">{c}</th>)}</tr></thead>
      <tbody>{SUSPECTS.map(p => <tr key={p.id}><th className="pr-2 leading-tight">{p.name}</th>{GRID.cols.map((c, i) => { const k = p.id + i, v = s.grid?.[k] || 0; return <td key={c}><button data-cell={k} aria-label={`${p.name}, ${c}: ${MARKS[v] || 'not marked'}`} onClick={() => patch(o => ({ grid: { ...o.grid, [k]: (v + 1) % 3 } }))} className={`grid h-11 w-full place-items-center rounded-lg border-2 border-ink ${['bg-white', 'bg-coral', 'bg-g1'][v]}`}>{v > 0 && <Icon n={v === 1 ? 'x' : 'check'} s={18} />}</button></td>; })}</tr>)}</tbody></table></div></section>}</div>;
}

export function Casebook({ close, openClue }) {
  const { s, patch } = useGame(), [tab, setTab] = useState('ev'), [hint, setHint] = useState(null), fs = facts(s), pins = WORDS.filter(w => s.pinned[w.id]);
  return <Modal title="Casebook" close={close} wide tint="bg-butter">
    <div className="flex flex-wrap gap-2" role="tablist">{[['ev', `Exhibits ${count(s.clues)}/${CLUES.length}`], ['tl', `Timeline ${fs.length}`], ...(DEDUCE.length ? [['why', `Reasoning ${readiness(s).proved}/${DEDUCE.length}`]] : []), ['wd', `Pinned words ${pins.length}`]].map(([k, n]) => <button key={k} data-tab={k} role="tab" aria-selected={tab === k} className={`tab ${tab === k ? 'bg-ink text-white' : 'bg-white'}`} onClick={() => setTab(k)}>{n}</button>)}</div>
    <div className="mt-5">
      {tab === 'ev' && (count(s.clues) ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{CLUES.filter(c => s.clues[c.id]).map(c => <button key={c.id} className="card overflow-hidden text-left hover:!bg-peri" onClick={() => openClue(c.id)}><Closeup id={c.id} /><span className="block border-t-2 border-ink p-3"><b className="block leading-tight">{c.name}</b><span className="mt-1 block text-[15px]">{c.note}</span></span></button>)}</div> : <p>{UI.bare}</p>)}
      {tab === 'tl' && (fs.length ? <ol className="grid gap-2">{fs.map(f => <li key={f.id} className={`grid grid-cols-[64px_1fr] items-baseline gap-3 rounded-xl border-2 border-ink px-4 py-3 bg-white`}><b className="font-title text-lg font-extrabold">{f.time}</b><span>{f.text} <span className="text-[#4B4B4B]">({f.by})</span></span></li>)}</ol> : <p>Nothing has been established. People tend to be exact about time only when they are asked exactly.</p>)}
      {tab === 'why' && <Reasoning />}
      {tab === 'wd' && (pins.length ? <ul className="grid gap-2">{pins.map(w => <li key={w.id} className="flex items-start gap-3 rounded-xl border-2 border-ink bg-white px-4 py-3"><div className="flex-1"><b>{w.w}</b> {w.ipa} <Badge l={w.lvl} /><p>{w.def}</p></div><Say small text={w.w} /></li>)}</ul> : <p>Tap any dotted word in the case, then choose “Pin to Lexicon”.</p>)}
    </div>
    <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-ink pt-4"><button data-nudge className="pill" onClick={() => { setHint(nudge(s)); patch(o => ({ nudges: o.nudges + 1 })); }}><Icon n="bulb" />Ask for a nudge</button><p className="min-w-[220px] flex-1" role="status">{hint || 'A nudge costs a little of your final rank.'}</p></div>
  </Modal>;
}

export function MapTools({ close, custom, upload, restore, arrange }) {
  const [err, setErr] = useState('');
  const take = async f => { if (!f) return; if (!/^image\/(png|jpeg|webp)$/.test(f.type)) { setErr('Please choose a PNG, JPG or WebP picture.'); return; } await upload(f); };
  return <Modal title="Custom map" close={close}>
    <p>Lay your own Wimmelbild over the scene. A landscape picture in 3:2 fits best (1800 × 1200 or larger); anything else is cropped to fit. It stays in this browser.</p>
    <label className="mt-4 grid cursor-pointer place-items-center gap-2 rounded-2xl border-2 border-dashed border-ink bg-white p-8 text-center hover:bg-peri" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); take(e.dataTransfer.files[0]); }}><Icon n="image" s={34} /><b>Choose a picture, or drop one here</b><input id="mapfile" type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={e => take(e.target.files[0])} /></label>
    {err && <p className="mt-3 font-bold text-[#B3203F]" role="alert">{err}</p>}
    {custom && <div className="mt-5 flex flex-wrap gap-3"><button className="pill bg-butter" onClick={arrange}><Icon n="move" />Move the markers</button><button className="pill" onClick={restore}>Restore the drawn map</button></div>}
  </Modal>;
}

export function Accuse({ close, solve }) {
  const { s, patch } = useGame(), rd = readiness(s), [a, setA] = useState({}), [res, setRes] = useState(null), ref = useRef();
  if (!rd.ok) return <Modal title={UI.early} close={close} tint="bg-coral">
    <p className="text-lg"><Rich>An accusation built on [conjecture] would be laughed out of the room. Before you ring for everybody:</Rich></p>
    <ul className="mt-4 grid gap-2">{[[rd.clues >= 5, `Collect at least five exhibits (you have ${rd.clues})`], [rd.met === 4, `Speak to all four members of the household (you have met ${rd.met})`], ...(DEDUCE.length ? [[rd.proved === DEDUCE.length, `Prove your reasoning in the casebook (${rd.proved} of ${DEDUCE.length})`]] : [])].map(([ok, t]) => <li key={t} className="flex items-center gap-3 rounded-xl border-2 border-ink bg-white px-4 py-3"><span className={`grid h-7 w-7 place-items-center rounded-full border-2 border-ink ${ok ? 'bg-g1' : 'bg-white'}`}>{ok && <Icon n="check" s={16} />}</span>{t}</li>)}</ul></Modal>;
  const go = () => { const n = ACCUSE.filter(q => a[q.id] === q.a).length; if (n === ACCUSE.length) solve(); else { patch(o => ({ wrong: o.wrong + 1 })); setRes(WRONG[n]); setTimeout(() => ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30); } };
  return <Modal title={UI.summons} close={close} wide tint="bg-coral">
    <p className="text-lg">{UI.scene}{!Object.keys(s.breaks).length && ' You have not yet broken anybody’s testimony, which is brave.'}</p>
    {ACCUSE.map(q => <fieldset key={q.id} className="mt-6"><legend className="font-title text-xl font-extrabold">{q.q}</legend>
      <div className={`mt-3 grid gap-3 ${q.id === 'who' ? 'grid-cols-2 sm:grid-cols-4' : 'sm:grid-cols-2'}`}>{q.opts.map(([k, t]) => <button key={k} data-pick={k} aria-pressed={a[q.id] === k} onClick={() => { setA({ ...a, [q.id]: k }); setRes(null); }} className={`overflow-hidden rounded-xl border-2 border-ink text-left ${a[q.id] === k ? 'bg-butter shadow-hard' : 'bg-white hover:bg-peri'}`}>{q.id === 'who' && <Portrait who={k} title="" className="block w-full border-b-2 border-ink" />}<span className="block px-4 py-3">{t}</span></button>)}</div></fieldset>)}
    <button data-accuse className="pill mt-6 w-full bg-coral text-lg" disabled={count(a) < ACCUSE.length} onClick={go}><Icon n="scales" />Make the accusation</button>
    <p ref={ref} className={res ? 'mt-4 rounded-xl border-2 border-ink bg-white px-4 py-3' : ''} role="status">{res}</p>
  </Modal>;
}

const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
function Quiz() {
  const { s, mark } = useGame();
  /* words looked up or not yet mastered come first */
  const deal = () => mix(QUIZ).sort((x, y) => (s.looked[y.a] ? 2 : 0) + (s.learned[y.a] ? 0 : 1) - (s.looked[x.a] ? 2 : 0) - (s.learned[x.a] ? 0 : 1)).slice(0, 5).map(q => ({ ...q, o: mix(q.o) }));
  const [qs, setQs] = useState(deal), [i, setI] = useState(0), [pick, setPick] = useState(null), [ok, setOk] = useState([]);
  const q = qs[i];
  if (!q) { const miss = qs.filter((_, j) => !ok[j]); const n = 5 - miss.length; return <div className="card p-6" data-quizdone><h3 className="font-title text-3xl font-extrabold">{n} out of 5</h3><p className="mt-2">{n === 5 ? 'Every word came home with you.' : 'These are worth another evening:'}</p>{miss.map(m => <p key={m.a} className="mt-3"><b>{BY_ID[m.a].w}</b> {BY_ID[m.a].ipa}. {BY_ID[m.a].def}</p>)}<button className="pill mt-5 bg-butter" onClick={() => { setQs(deal()); setI(0); setPick(null); setOk([]); }}>Five more questions</button></div>; }
  const parts = q.s.split('___');
  return <div className="card p-6"><p className="font-bold">Question {i + 1} of 5</p><p className="mt-2 text-xl leading-relaxed">{parts[0]}<b className={`inline-block min-w-[110px] border-b-2 border-ink text-center ${pick ? pick === q.a ? 'bg-g3' : 'bg-coral' : ''}`}>{pick ? BY_ID[q.a].w : '\u00a0'}</b>{parts[1]}</p>
    <div className="mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">{q.o.map(o => <button key={o} data-opt={o} data-right={o === q.a || undefined} disabled={!!pick} className={`pill ${pick ? o === q.a ? '!bg-g2 !text-ink' : o === pick ? '!bg-coral !text-ink' : '' : ''}`} onClick={() => { setPick(o); setOk([...ok, o === q.a]); if (o === q.a) mark('learned', o); }}>{BY_ID[o].w}</button>)}</div>
    {pick && <div className="mt-5" role="status"><p><b>{pick === q.a ? 'Quite right.' : `Not quite: “${BY_ID[q.a].w}”.`}</b> {q.why}</p><button data-next className="pill mt-4 bg-butter" onClick={() => { setPick(null); setI(i + 1); }}>{i < 4 ? 'Next question' : 'See the result'}<Icon n="arrow" /></button></div>}</div>;
}

export function Debrief() {
  const { s, patch } = useGame(), n = score(s), r = RANKS.find(x => n >= x[0]);
  const again = () => patch({ ...FRESH, learned: s.learned, pinned: s.pinned, looked: s.looked, spots: s.spots, stage: 'lexicon' });
  useEffect(() => { scrollTo(0, 0); }, []);
  const stats = useMemo(() => [[count(s.clues) + '/' + CLUES.length, 'exhibits found'], [count(s.breaks) + '/' + SUSPECTS.reduce((a, p) => a + p.breaks.length, 0), 'claims broken'], [s.strikes + s.wrong, 'false steps'], [count(s.learned) + '/' + WORDS.length, 'words mastered']], [s]);
  return <main className="min-h-dvh bg-g1">
    <header className="bg-sky"><div className="mx-auto grid max-w-5xl items-end gap-6 px-5 pt-[calc(28px+var(--st))] md:grid-cols-[1fr_auto]"><div><p className="font-bold">{META.title}, closed</p><h1 className="mt-1 font-title text-[clamp(36px,6vw,60px)] font-extrabold leading-[1.02]">{CODA}</h1><p className="mt-4 text-lg">Your rank: <b>{r[1]}</b>. {r[2]}</p></div>
      <div className="flex gap-3">{SUSPECTS.map(p => <Portrait key={p.id} who={p.id} mood={p.id === CULPRIT ? 'cold' : 'calm'} title={p.name} className="w-[72px] rounded-xl border-2 border-ink shadow-hard" />)}</div></div><Vista /></header>
    <div className="border-t-2 border-ink bg-cream py-8"><div className="mx-auto max-w-5xl px-5">
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">{stats.map(([v, k]) => <div key={k} className="card flex flex-col-reverse px-4 py-3"><dt>{k}</dt><dd className="font-title text-3xl font-extrabold">{v}</dd></div>)}</dl>
      <article className="mt-8 max-w-[66ch] space-y-4 text-[18px] leading-relaxed">{EPILOGUE.map((t, i) => <p key={i}><Rich>{t}</Rich></p>)}</article></div></div>
    {METHOD && <div className="border-t-2 border-ink bg-white py-8" data-method><div className="mx-auto max-w-5xl px-5"><h2 className="font-title text-3xl font-extrabold">{METHOD.title}</h2><p className="mt-1 max-w-[66ch] text-lg">{METHOD.intro}</p><ol className="mt-5 grid gap-4 md:grid-cols-2">{METHOD.steps.map(m => <li key={m.name} className="card p-5"><h3 className="font-title text-xl font-extrabold">{m.name}</h3><p className="mt-2">{m.rule}</p><p className="mt-2"><b>In this case.</b> {m.here}</p><p className="mt-3 rounded-xl bg-butter px-3 py-2"><b>Practise it.</b> {m.try}</p></li>)}</ol></div></div>}
    <div className="border-t-2 border-ink bg-peri py-8"><div className="mx-auto max-w-5xl px-5"><h2 className="font-title text-3xl font-extrabold">Five words, in context</h2><p className="mb-5 mt-1">The quiz favours the words you had to look up.</p><Quiz /></div></div>
    <div className="border-t-2 border-ink bg-butter py-7"><div className="mx-auto flex max-w-5xl flex-wrap gap-3 px-5"><button className="pill" onClick={() => patch({ stage: 'estate' })}><Icon n="back" />{UI.again}</button><button className="pill" onClick={again}>Start the case afresh</button><a className="pill bg-coral" href="../index.html">Back to all cases</a></div></div>
  </main>;
}
