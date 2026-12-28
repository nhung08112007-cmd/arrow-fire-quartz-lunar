import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import META from '@case/meta.js';
import { CLUES, FACTS, MASTER, SUSPECTS } from '@case/case.js';

const KEY = 'briarwood-' + META.id;
export const FRESH = { stage: 'lexicon', arrived: false, learned: {}, pinned: {}, looked: {}, clues: {}, facts: {}, breaks: {}, asked: {}, met: {}, strikes: 0, nudges: 0, wrong: 0, sparkle: true, solved: false, spots: {} };
const load = () => { try { return { ...FRESH, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return FRESH; } };

const Ctx = createContext(null);
export const useGame = () => useContext(Ctx);
export function GameProvider({ children }) {
  const [s, set] = useState(load);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode: play on without saving */ } }, [s]);
  const patch = useCallback(p => set(o => ({ ...o, ...(typeof p === 'function' ? p(o) : p) })), []);
  const mark = useCallback((bag, ...ids) => set(o => ({ ...o, [bag]: { ...o[bag], ...Object.fromEntries(ids.filter(Boolean).map(i => [i, true])) } })), []);
  const flip = useCallback((bag, id) => set(o => { const b = { ...o[bag] }; if (b[id]) delete b[id]; else b[id] = true; return { ...o, [bag]: b }; }), []);
  const v = useMemo(() => ({ s, patch, mark, flip }), [s, patch, mark, flip]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

export const count = o => Object.keys(o).length;
export const readiness = s => ({ clues: count(s.clues), met: SUSPECTS.filter(x => s.met[x.id]).length, ok: count(s.clues) >= 5 && SUSPECTS.every(x => s.met[x.id]) });
export const facts = s => Object.keys(FACTS).filter(k => s.facts[k]).map(k => ({ id: k, ...FACTS[k] })).sort((a, b) => a.t - b.t);
export function score(s) { return Math.max(0, 100 - s.strikes * 4 - s.wrong * 12 - s.nudges * 4 - (s.breaks[MASTER] ? 0 : 15) - CLUES.filter(c => !s.clues[c.id]).length * 3); }

/* The gentlest useful push. It names a place or a person, never a conclusion. */
export function nudge(s) {
  const ready = 'You have everything you need. Call them into the parlour.';
  if (s.breaks[MASTER] && readiness(s).ok) return ready;
  const left = CLUES.filter(c => !s.clues[c.id]);
  if (left.length > 2) return `There is more to see. Try ${left[0].where}, and look for ${left[0].hint}.`;
  const unmet = SUSPECTS.find(x => !s.met[x.id]);
  if (unmet) return `You have not yet spoken to ${unmet.name}.`;
  if (!s.facts.paperweight) return 'Something on the study desk is broken. Somebody who visited that desk tonight would know when it broke, if you asked them closely.';
  if (!s.facts.cuff) return 'The landing has an excellent view of the passage door. Its occupant may need encouraging, not flattering.';
  if (left.length) return `One corner remains unsearched: ${left[0].where}. Look for ${left[0].hint}.`;
  const soft = SUSPECTS.find(x => x.breaks.some(b => !s.breaks[b.id]));
  if (soft) return `Read ${soft.name}’s testimony again beside your timeline. One sentence will not sit still.`;
  return ready;
}

/* A custom map image can be several megabytes, so it lives in IndexedDB. */
const db = () => new Promise((ok, no) => { const r = indexedDB.open(META.id === 'vol01' ? 'briarwood' : 'briarwood-' + META.id, 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
export async function kv(op, val) {
  try { const d = await db(); return await new Promise((ok, no) => { const o = d.transaction('kv', op === 'get' ? 'readonly' : 'readwrite').objectStore('kv'); const r = op === 'get' ? o.get('map') : op === 'del' ? o.delete('map') : o.put(val, 'map'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); } catch { return undefined; }
}

/* Escape closes only the topmost layer. */
const layers = [];
addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented && layers.length) { e.preventDefault(); layers[layers.length - 1].current(); } });
export function useEsc(fn) {
  const ref = useRef(fn); ref.current = fn;
  useEffect(() => { layers.push(ref); return () => { layers.splice(layers.indexOf(ref), 1); }; }, []);
}
