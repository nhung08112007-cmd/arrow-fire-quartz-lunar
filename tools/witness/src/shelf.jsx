/* witness/index.html, the case room: one section per setting, any number of cases in each. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { CASES, SETTINGS } from './cases/index.js';
import { Icon } from './art/icons.jsx';
import { GuideButton } from './ui/Guide.jsx';
import { Panorama } from './art/panorama.jsx';

const read = id => { try { return JSON.parse(localStorage.getItem('witness-' + id)) || {}; } catch { return {}; } };
const n = o => Object.keys(o || {}).length;
const vols = CASES.map(c => { const s = read(c.id); return { ...c, found: n(s.clues), known: n(s.learned), solved: !!s.solved, open: !!s.arrived || n(s.learned) > 0 }; });

const Bar = ({ v, max, c }) => <span className="block h-3.5 overflow-hidden rounded-full border-2 border-ink bg-white"><span className={`block h-full ${c}`} style={{ width: v / max * 100 + '%' }} /></span>;
function Volume({ v, wide }) {
  return <a href={`${v.id}/index.html`} data-vol={v.id} className={`card group grid overflow-hidden transition-transform hover:-translate-y-1 ${wide ? 'md:grid-cols-[1.15fr_1fr]' : ''}`}>
    <span className={`relative block border-b-2 border-ink ${wide ? 'md:border-b-0 md:border-r-2' : ''}`}><img src={`${v.id}/cover.png`} alt="" width="960" height="552" className="block h-full w-full object-cover" />
      {v.solved && <b className="absolute right-4 top-4 -rotate-6 rounded-lg border-[3px] border-[#B3203F] bg-white px-3 pt-1 font-title text-xl font-extrabold text-[#B3203F]">Case closed</b>}</span>
    <span className="flex flex-col p-5">
      <span className="font-bold">{v.series}, Vol. {v.no}</span><b className="font-title text-3xl font-extrabold leading-tight">{v.title}</b><span className="mt-1">{v.date}{v.hard && <b className="ml-2 inline-block rounded-full border-2 border-ink bg-coral px-3 text-sm leading-6">Hard: prove your reasoning</b>}</span>
      <span className="mt-3">{v.blurb}</span>
      <span className="mt-5 grid grid-cols-2 gap-4 text-[15px]"><span><Bar v={v.known} max={v.words} c="bg-g1" /><span className="mt-1 block">{v.known}/{v.words} words, {v.level}</span></span><span><Bar v={v.found} max={v.exhibits} c="bg-butter" /><span className="mt-1 block">{v.found}/{v.exhibits} exhibits</span></span></span>
      <span className="pill mt-5 self-start bg-coral">{v.solved ? 'Reopen the file' : v.open ? 'Carry on' : 'Open the file'}<Icon n="arrow" /></span>
    </span></a>;
}
function Shelf() {
  const known = vols.reduce((a, v) => a + v.known, 0), closed = vols.filter(v => v.solved).length;
  const places = SETTINGS.map(p => ({ ...p, vols: vols.filter(v => v.setting === p.id) })).filter(p => p.vols.length);
  return <main className="min-h-dvh bg-cream">
    <header className="relative overflow-hidden border-b-2 border-ink bg-sky">
      <div className="mx-auto max-w-6xl px-5 pt-[calc(16px+var(--st))]"><div className="flex flex-wrap gap-2"><a className="pill" href="../index.html#/ngoai-ngu"><Icon n="back" /><span lang="vi">Ngoại ngữ</span></a><GuideButton className="bg-g2" /></div>
        <h1 className="mt-5 font-title text-[clamp(38px,7vw,64px)] font-extrabold leading-[1.02]">Unreliable Witnesses</h1>
        <p className="mt-3 max-w-[60ch] text-lg">Mysteries in B2–C2 British English. Learn the words, then catch somebody using them to lie.</p></div>
      <Panorama className="mt-2 block w-full" style={{ minHeight: 170, aspectRatio: '1400 / 300' }} /></header>
    <div className="mx-auto max-w-6xl px-5 py-8"><p className="font-bold">{closed} of {vols.length} {vols.length === 1 ? 'case' : 'cases'} closed, {known} words mastered</p>
      {places.length > 1 && <nav className="mt-3 flex flex-wrap gap-2" aria-label="Settings">{places.map(p => <a key={p.id} className="pill" href={'#' + p.id}>{p.name} <span className="font-normal">{p.vols.length}</span></a>)}</nav>}
      {places.map(p => <section key={p.id} id={p.id} data-setting={p.id} className="mt-7"><h2 className="font-title text-3xl font-extrabold">{p.name}</h2><p className="mb-4">{p.about}</p>
        <div className={`grid gap-6 ${p.vols.length > 1 ? 'lg:grid-cols-2' : ''}`}>{p.vols.map(v => <Volume key={v.id} v={v} wide={p.vols.length === 1} />)}</div></section>)}
      <p className="mt-8 rounded-2xl border-2 border-dashed border-ink px-5 py-6 text-center">More cases, in other places, are still under seal.</p></div>
  </main>;
}
addEventListener('pageshow', e => e.persisted && location.reload());   // coming back from a case: fresh progress
createRoot(document.getElementById('root')).render(<Shelf />);
