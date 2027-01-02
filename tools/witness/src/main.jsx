import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GameProvider, count, kv, readiness, useGame } from './store.jsx';
import META from '@case/meta.js';
import { CLUE, CLUES, INTRO, SUSPECT, SUSPECTS, UI } from '@case/case.js';
import { Icon } from './art/icons.jsx';
import { Portrait } from '@case/people.jsx';
import { World } from './ui/World.jsx';
import { CluePanel, SuspectPanel } from './ui/Panels.jsx';
import { Accuse, Casebook, Debrief, MapTools } from './ui/Books.jsx';
import { Modal } from './ui/Modal.jsx';
import { GuideButton } from './ui/Guide.jsx';
import { Lexicon } from './ui/Lexicon.jsx';
import { Rich, WordProvider } from './ui/Rich.jsx';

function Burst({ who }) {
  return <div className="burst" role="alert"><svg className="rays" viewBox="-100 -100 200 200" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <path key={i} d="M0 0L-9 -110L9 -110Z" fill="#F8A387" transform={`rotate(${i * 20})`} />)}</svg>
    <div className="shake relative grid justify-items-center gap-6 px-4"><Portrait who={who} mood="shock" title="" className="w-[min(46vw,230px)] rounded-3xl border-[3px] border-ink shadow-hard" /><p className="stamp rounded-2xl border-[4px] border-ink bg-white px-5 pb-2 pt-4 font-title text-[clamp(34px,9.5vw,92px)] font-extrabold leading-none text-[#B3203F]" style={{ boxShadow: '6px 6px 0 #1E1E1E' }}>CONTRADICTION!</p></div></div>;
}

function EstateStage() {
  const { s, patch, mark } = useGame();
  const world = useRef(), [panel, setPanel] = useState(null), [modal, setModal] = useState(s.arrived ? null : 'arrive'), [image, setImage] = useState(null), [arranging, setArr] = useState(false), [boomer, setBoom] = useState(null);
  const pad = () => innerWidth >= 820 ? { r: 480, t: 60 } : { b: innerHeight * .66, t: 60 };
  useEffect(() => { let u; kv('get').then(b => { if (b) setImage(u = URL.createObjectURL(b)); }); return () => u && URL.revokeObjectURL(u); }, []);
  const spot = o => (image && s.spots[o.id]) || o.at;
  const openClue = useCallback(id => { mark('clues', id); mark('facts', CLUE[id].fact); setModal(null); setPanel({ k: 'clue', id }); world.current.fly(...spot(CLUE[id]), innerWidth < 820 ? CLUE[id].focus * .8 : CLUE[id].focus, pad()); }, [image, s.spots]);
  const openSuspect = useCallback(id => { setModal(null); setPanel({ k: 'who', id }); world.current.fly(...spot(SUSPECT[id]), innerWidth < 820 ? 1.5 : 1.9, pad()); }, [image, s.spots]);
  const boom = (who, then) => { setBoom(who); setTimeout(() => { setBoom(null); then(); }, 1900); };
  const upload = async f => { setImage(URL.createObjectURL(f)); await kv('put', f); setModal(null); setArr(true); patch({ spots: {} }); };
  const close = () => { setPanel(null); world.current.settle(); }, ready = readiness(s).ok;
  const HB = ({ n, label, on, tint = 'bg-white', id, children }) => <button data-hud={id} className={`pill px-2.5 sm:px-3 ${tint}`} onClick={on} aria-label={label} title={label}><Icon n={n} /><span className="hidden lg:inline">{children || label}</span></button>;
  return <>
    <World ref={world} image={image} arranging={arranging} onClue={openClue} onSuspect={openSuspect} />
    <nav className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start justify-between gap-1.5 px-2 pt-[calc(12px+var(--st))] sm:px-3 [&>*]:pointer-events-auto">
      <a data-hud="shelf" href="../index.html" className="pill bg-butter px-2.5 sm:px-3" aria-label="Back to all cases" title="Back to all cases"><Icon n="back" /><span className="hidden font-title text-lg font-extrabold leading-none md:inline">{META.series}</span><span className="hidden font-normal xl:inline">Vol. {META.no}</span></a>
      <div className="flex gap-1.5 sm:gap-2">
        <HB id="lexicon" n="book" label="Pre-case lexicon" on={() => setModal('lexicon')} tint="bg-peri">Lexicon</HB>
        <button data-hud="casebook" className="pill bg-butter px-2.5 sm:px-3" onClick={() => setModal('casebook')} aria-label={`Casebook, ${count(s.clues)} of ${CLUES.length} exhibits`} title="Casebook"><Icon n="case" /><span className="hidden lg:inline">Casebook</span><span>{count(s.clues)}/{CLUES.length}</span></button>
        <button data-hud="sparkle" className={`pill px-2.5 sm:px-3 ${s.sparkle ? 'bg-g3' : ''}`} aria-pressed={s.sparkle} onClick={() => patch({ sparkle: !s.sparkle })} aria-label="Sparkles" title="Show or hide sparkles"><Icon n="spark" /><span className="hidden lg:inline">Sparkles</span></button>
        <HB id="map" n="image" label="Custom map" on={() => setModal('map')} />
        <button data-hud="accuse" aria-label="Accuse" className={`pill px-2.5 sm:px-3 ${ready ? 'bg-coral' : ''}`} onClick={() => setModal('accuse')}><Icon n="scales" /><span className="hidden sm:inline">Accuse</span></button>
        {s.solved && <HB id="debrief" n="arrow" label="Debrief" on={() => patch({ stage: 'debrief' })} tint="bg-g2" />}
      </div></nav>
    <div className={`fixed left-3 z-20 flex-col gap-2 ${panel ? 'hidden min-[820px]:flex' : 'flex'} bottom-[calc(12px+var(--sb))]`}><GuideButton round className="bg-g2" /><button className="round" onClick={() => world.current.zoom(1.4)} aria-label="Zoom in"><Icon n="plus" /></button><button className="round" onClick={() => world.current.zoom(1 / 1.4)} aria-label="Zoom out"><Icon n="minus" /></button><button className="round" onClick={() => world.current.home()} aria-label={UI.whole}><Icon n="fit" /></button></div>
    {!arranging && <div className={`fixed bottom-[calc(12px+var(--sb))] right-3 z-20 gap-2 rounded-[22px] border-2 border-ink bg-white p-2 shadow-hard ${panel ? 'hidden' : 'flex'}`} aria-label="Suspects">{SUSPECTS.map(p => <button key={p.id} data-dock={p.id} onClick={() => openSuspect(p.id)} aria-label={`Go to ${p.name}`} title={p.name} className="group relative"><Portrait who={p.id} title="" className="w-[58px] rounded-xl border-2 border-ink transition-transform group-hover:-translate-y-1 sm:w-[68px]" />{s.met[p.id] && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-ink bg-g1"><Icon n="check" s={11} /></span>}</button>)}</div>}
    {panel?.k === 'clue' && <CluePanel key={panel.id} id={panel.id} close={close} />}
    {panel?.k === 'who' && <SuspectPanel key={panel.id} id={panel.id} close={close} boom={boom} />}
    {arranging && <div className="card fixed bottom-[calc(12px+var(--sb))] left-1/2 z-30 flex w-[min(540px,calc(100vw-90px))] -translate-x-1/2 flex-wrap items-center justify-between gap-3 p-4"><p className="min-w-[180px] flex-1">Drag each star onto a hiding place, and each arrow onto a suspect.</p><button className="pill bg-g2" onClick={() => setArr(false)}><Icon n="check" />Done</button></div>}
    {modal === 'arrive' && <Modal title={UI.arrive} close={() => { patch({ arrived: true }); setModal(null); }} tint="bg-sky">
      <p className="text-lg leading-relaxed"><Rich>{INTRO}</Rich></p>
      <ul className="mt-5 grid gap-3 border-t-2 border-ink pt-4 sm:grid-cols-3"><li><b className="block">Explore</b>Drag, scroll or pinch. Look closely at anything that seems out of place.</li><li><b className="block">Question</b>The same question, put three ways, earns three different answers.</li><li><b className="block">Contradict</b>Set a sentence against an exhibit, and see which of them breaks.</li></ul>
      <GuideButton className="mt-5 bg-g2" />
      <button data-begin className="pill mt-6 w-full bg-coral text-lg" onClick={() => { patch({ arrived: true }); setModal(null); }}><Icon n="lens" />Begin the inquiry</button></Modal>}
    {modal === 'lexicon' && <Modal title="Pre-case lexicon" close={() => setModal(null)} wide><Lexicon inGame /></Modal>}
    {modal === 'casebook' && <Casebook close={() => setModal(null)} openClue={openClue} />}
    {modal === 'map' && <MapTools close={() => setModal(null)} custom={!!image} upload={upload} restore={() => { kv('del'); setImage(null); setArr(false); setModal(null); }} arrange={() => { setPanel(null); setArr(true); setModal(null); }} />}
    {modal === 'accuse' && <Accuse close={() => setModal(null)} solve={() => patch({ solved: true, stage: 'debrief' })} />}
    {boomer && <Burst who={boomer} />}
  </>;
}

function App() {
  const { s } = useGame();
  return s.stage === 'debrief' && s.solved ? <Debrief /> : s.stage === 'estate' ? <EstateStage /> : <Lexicon />;
}
createRoot(document.getElementById('root')).render(<GameProvider><WordProvider><App /></WordProvider></GameProvider>);
