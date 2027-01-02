/* The dialog shell. It knows nothing of any case, so the shelf can use it too. */
import React, { useEffect, useRef } from 'react';
import { Icon } from '../art/icons.jsx';

/* Escape closes only the topmost layer. */
const layers = [];
addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented && layers.length) { e.preventDefault(); layers[layers.length - 1].current(); } });
export function useEsc(fn) {
  const ref = useRef(fn); ref.current = fn;
  useEffect(() => { layers.push(ref); return () => { layers.splice(layers.indexOf(ref), 1); }; }, []);
}
export function Modal({ title, close, children, wide, tint = 'bg-peri', closeLabel = 'Close', lang }) {
  const ref = useRef(); useEsc(close); useEffect(() => { ref.current.focus(); }, []);
  return <div lang={lang} className="fade fixed inset-0 z-50 grid place-items-center bg-ink/40 p-3 pt-[calc(12px+var(--st))]" onPointerDown={e => e.target === e.currentTarget && close()}>
    <section ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className={`card pop flex max-h-full w-full flex-col overflow-hidden !bg-cream !outline-none ${wide ? 'max-w-5xl' : 'max-w-2xl'}`}>
      <header className={`flex shrink-0 items-center justify-between gap-3 border-b-2 border-ink px-5 py-3 ${tint}`}><h2 className="font-title text-2xl font-extrabold leading-tight">{title}</h2><button className="round shrink-0" onClick={close} aria-label={closeLabel}><Icon n="x" /></button></header>
      <div className="flex-1 overflow-y-auto p-5 pb-[calc(20px+var(--sb))]">{children}</div></section></div>;
}
