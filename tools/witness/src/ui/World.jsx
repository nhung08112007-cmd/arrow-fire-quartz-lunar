/* The pan-and-zoom map. The camera lives in a ref and writes the transform directly, so dragging never re-renders React. */
import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { Estate } from '@case/estate.jsx';
import { Star, INK, C } from '../art/kit.jsx';
import { CLUES, SUSPECTS, UI } from '@case/case.js';
import { useGame } from '../store.jsx';

const W = 1800, H = 1200, MAX = 4;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export const World = forwardRef(function World({ image, arranging, onClue, onSuspect }, ref) {
  const { s, patch } = useGame();
  const box = useRef(), layer = useRef(), cam = useRef({ x: 0, y: 0, k: 1 }), raf = useRef(0), ptr = useRef(new Map()), moved = useRef(false), pin = useRef(null);
  const min = () => Math.max(box.current.clientWidth / W, box.current.clientHeight / H);
  const put = (x, y, k, pad = 0) => {
    const { clientWidth: w, clientHeight: h } = box.current; k = clamp(k, min(), MAX);
    cam.current = { k, x: clamp(x, w - W * k - (pad.r || 0), 0), y: clamp(y, h - H * k - (pad.b || 0), 0) };
    layer.current.style.transform = `translate(${cam.current.x}px,${cam.current.y}px) scale(${k})`;
  };
  const zoomAt = (px, py, f) => { const c = cam.current, k = clamp(c.k * f, min(), MAX), q = k / c.k; put(px - (px - c.x) * q, py - (py - c.y) * q, k); };
  const fly = (wx, wy, k, pad = {}) => {
    cancelAnimationFrame(raf.current);
    const { clientWidth: w, clientHeight: h } = box.current; k = clamp(k, min(), MAX);
    const a = { ...cam.current }, cx = (w - (pad.r || 0)) / 2, cy = ((pad.t || 0) + h - (pad.b || 0)) / 2;
    const bx = clamp(cx - wx * k, w - W * k - (pad.r || 0), 0), by = clamp(cy - wy * k, h - H * k - (pad.b || 0), 0);
    const T = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 850, t0 = performance.now();
    /* interpolate the world point under the centre, so the path stays smooth while the zoom changes */
    const p0 = [(cx - a.x) / a.k, (cy - a.y) / a.k], p1 = [(cx - bx) / k, (cy - by) / k];
    const step = t => { const u = clamp((t - t0) / T, 0, 1), e = u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2, kk = a.k * (k / a.k) ** e; put(cx - (p0[0] + (p1[0] - p0[0]) * e) * kk, cy - (p0[1] + (p1[1] - p0[1]) * e) * kk, kk, pad); if (u < 1) raf.current = requestAnimationFrame(step); };
    raf.current = requestAnimationFrame(step);
  };
  const home = () => fly(...UI.focus, 0);
  useImperativeHandle(ref, () => ({ fly, home, settle: () => { const c = cam.current, b = box.current; fly((b.clientWidth / 2 - c.x) / c.k, (b.clientHeight / 2 - c.y) / c.k, c.k); }, zoom: f => { cancelAnimationFrame(raf.current); zoomAt(box.current.clientWidth / 2, box.current.clientHeight / 2, f); } }));

  useEffect(() => {
    const el = box.current, k = min(); put(el.clientWidth / 2 - UI.focus[0] * k, el.clientHeight / 2 - UI.focus[1] * k, k);
    const wheel = e => { e.preventDefault(); cancelAnimationFrame(raf.current); zoomAt(e.clientX, e.clientY, Math.exp(-clamp(e.deltaY, -120, 120) * (e.ctrlKey ? .01 : .0018))); };
    const fit = () => put(cam.current.x, cam.current.y, cam.current.k);
    el.addEventListener('wheel', wheel, { passive: false }); addEventListener('resize', fit);
    return () => { el.removeEventListener('wheel', wheel); removeEventListener('resize', fit); cancelAnimationFrame(raf.current); };
  }, []);

  const down = e => {
    if (e.button) return;
    cancelAnimationFrame(raf.current); moved.current = false;
    pin.current = arranging ? e.target.closest('[data-pin]')?.dataset.pin || null : null;
    ptr.current.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY });
    if (ptr.current.size > 1) moved.current = true;
  };
  const move = e => {
    const p = ptr.current.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (!moved.current && Math.hypot(e.clientX - p.sx, e.clientY - p.sy) < 7) return;
    if (!moved.current) { moved.current = true; box.current.setPointerCapture(e.pointerId); box.current.classList.add('held'); }
    if (pin.current) { const c = cam.current, id = pin.current; patch(o => ({ spots: { ...o.spots, [id]: [Math.round(clamp((e.clientX - c.x) / c.k, 20, W - 20)), Math.round(clamp((e.clientY - c.y) / c.k, 20, H - 20))] } })); }
    else if (ptr.current.size === 2) {
      const o = [...ptr.current.entries()].find(([i]) => i !== e.pointerId)[1];
      const d0 = Math.hypot(p.x - o.x, p.y - o.y), d1 = Math.hypot(e.clientX - o.x, e.clientY - o.y);
      const c = cam.current; put(c.x + dx / 2, c.y + dy / 2, c.k); zoomAt((e.clientX + o.x) / 2, (e.clientY + o.y) / 2, d1 / (d0 || 1));
    } else { const c = cam.current; put(c.x + dx, c.y + dy, c.k); }
    p.x = e.clientX; p.y = e.clientY;
  };
  const up = e => { ptr.current.delete(e.pointerId); if (!ptr.current.size) { pin.current = null; box.current.classList.remove('held'); setTimeout(() => { moved.current = false; }); } };
  const keys = e => {
    const c = cam.current, d = 70, m = { ArrowLeft: [d, 0], ArrowRight: [-d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] }[e.key];
    if (m) { e.preventDefault(); put(c.x + m[0], c.y + m[1], c.k); } else if (e.key === '+' || e.key === '=') zoomAt(innerWidth / 2, innerHeight / 2, 1.25); else if (e.key === '-') zoomAt(innerWidth / 2, innerHeight / 2, .8);
  };
  const click = fn => e => { if ((!e.detail || !moved.current) && !arranging) fn(); }; // detail 0: keyboard
  const at = o => { const [x, y] = (image && s.spots[o.id]) || o.at; return { left: x, top: y }; };
  const show = s.sparkle || arranging;

  return <div ref={box} className="world" style={{ background: UI.sky }} tabIndex={0} role="application" aria-label="The map. Drag to move, scroll or pinch to zoom." onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={keys}>
    <div ref={layer} className="layer">
      {image ? <img src={image} alt="Your own map" draggable="false" className="h-full w-full object-cover" /> : <Estate />}
      {SUSPECTS.map(p => <button key={p.id} data-pin={p.id} data-suspect={p.id} className="spot who" style={{ ...at(p), width: 84, height: 128 }} aria-label={`Speak to ${p.name}`} onClick={click(() => onSuspect(p.id))}>
        {(show && !s.met[p.id] || image) && <svg width="84" height="128" viewBox="-42 -64 84 128"><g className="bob"><path d="M-8 -92h16v10h7l-15 14l-15 -14h7Z" fill={C.coral} stroke={INK} strokeWidth="2" strokeLinejoin="round" /></g></svg>}
      </button>)}
      {CLUES.map((c, i) => <button key={c.id} data-pin={c.id} data-clue={c.id} className="spot" style={{ ...at(c), width: 54, height: 54 }} aria-label={s.clues[c.id] ? `Look again: ${c.name}` : `Look at ${c.hint}`} onClick={click(() => onClue(c.id))}>
        {show && <svg width="54" height="54" viewBox="-27 -27 54 54"><g className="glint" transform="translate(12 -14)">{s.clues[c.id]
          ? <g><circle r="7" fill={C.g1} stroke={INK} strokeWidth="2" /><path d="M-3 0l2.200 2.400l4 -4.800" fill="none" stroke={INK} strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" /></g>
          : <g className="glint-in" style={{ animationDelay: i * -.5 + 's' }} stroke={INK} strokeWidth="1.800" strokeLinejoin="round"><Star r={13} /></g>}</g></svg>}
      </button>)}
    </div>
  </div>;
});
