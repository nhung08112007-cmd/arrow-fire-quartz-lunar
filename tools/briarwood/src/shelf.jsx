/* briarwood/index.html: every case is a volume on this shelf. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { CASES } from './cases/index.js';
import { Icon } from './art/icons.jsx';
import { StormPiece, Vista } from './cases/vol01/estate.jsx';

const read = id => { try { return JSON.parse(localStorage.getItem('briarwood-' + id)) || {}; } catch { return {}; } };
const n = o => Object.keys(o || {}).length;
const vols = CASES.map(c => { const s = read(c.id); return { ...c, found: n(s.clues), known: n(s.learned), solved: !!s.solved, open: !!s.arrived || n(s.learned) > 0 }; });

const Bar = ({ v, max, c }) => <span className="block h-3.5 overflow-hidden rounded-full border-2 border-ink bg-white"><span className={`block h-full ${c}`} style={{ width: v / max * 100 + '%' }} /></span>;
function Volume({ v }) {
  return <a href={`${v.id}/index.html`} data-vol={v.id} className="card group grid overflow-hidden transition-transform hover:-translate-y-1 md:grid-cols-[1.15fr_1fr]">
    <span className="relative block border-b-2 border-ink md:border-b-0 md:border-r-2"><img src={`${v.id}/cover.png`} alt="" width="960" height="552" className="block h-full w-full object-cover" />
      {v.solved && <b className="absolute right-4 top-4 -rotate-6 rounded-lg border-[3px] border-[#B3203F] bg-white px-3 pt-1 font-title text-xl font-extrabold text-[#B3203F]">Case closed</b>}</span>
    <span className="flex flex-col p-5">
      <span className="font-bold">Vol. {v.no}</span><b className="font-title text-3xl font-extrabold leading-tight">{v.title}</b><span className="mt-1">{v.place}</span>
      <span className="mt-3">{v.blurb}</span>
      <span className="mt-5 grid grid-cols-2 gap-4 text-[15px]"><span><Bar v={v.known} max={v.words} c="bg-g1" /><span className="mt-1 block">{v.known}/{v.words} words, {v.level}</span></span><span><Bar v={v.found} max={v.exhibits} c="bg-butter" /><span className="mt-1 block">{v.found}/{v.exhibits} exhibits</span></span></span>
      <span className="pill mt-5 self-start bg-coral">{v.solved ? 'Reopen the file' : v.open ? 'Carry on' : 'Open the file'}<Icon n="arrow" /></span>
    </span></a>;
}
function Shelf() {
  const known = vols.reduce((a, v) => a + v.known, 0), closed = vols.filter(v => v.solved).length;
  return <main className="min-h-dvh bg-cream">
    <header className="relative overflow-hidden border-b-2 border-ink bg-sky"><StormPiece className="absolute right-[3vw] top-4 hidden w-[38vw] max-w-[500px] md:block" />
      <div className="relative mx-auto max-w-6xl px-5 pt-[calc(16px+var(--st))]"><a className="pill" href="../index.html#/ngoai-ngu"><Icon n="back" /><span lang="vi">Ngoại ngữ</span></a>
        <h1 className="mt-5 font-title text-[clamp(38px,7vw,64px)] font-extrabold leading-[1.02]">Briarwood Folio</h1>
        <p className="mt-3 max-w-[44ch] text-lg">Country-house mysteries in B2–C2 British English. Learn the words, then catch somebody using them to lie.</p></div><Vista /></header>
    <section className="mx-auto max-w-6xl px-5 py-8"><div className="mb-5 flex flex-wrap items-baseline justify-between gap-2"><h2 className="font-title text-3xl font-extrabold">The case files</h2><p>{closed} of {vols.length} closed, {known} words mastered</p></div>
      <div className="grid gap-6">{vols.map(v => <Volume key={v.id} v={v} />)}
        <p className="rounded-2xl border-2 border-dashed border-ink px-5 py-6 text-center">Vol. {String(vols.length + 1).padStart(2, '0')} is still at the typist’s.</p></div></section>
  </main>;
}
addEventListener('pageshow', e => e.persisted && location.reload());   // coming back from a case: fresh progress
createRoot(document.getElementById('root')).render(<Shelf />);
