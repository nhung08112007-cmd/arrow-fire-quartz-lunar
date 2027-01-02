/* node artifact.mjs <folder> — the whole case room as one page to publish as an artifact: every case, no links out to the app.
   Cases open inside the page (#<case id>), because the viewer's frame is not made for moving between pages. Run build.mjs and covers.mjs first. */
import { build } from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { CASES, SETTINGS } from './src/cases/index.js';
const here = path.dirname(fileURLToPath(import.meta.url)), made = path.resolve(here, '../../witness'), out = path.resolve(process.argv[2]);
if (CASES.some(c => SETTINGS.some(s => s.id === c.id))) throw Error('a case and a setting share an id');
fs.mkdirSync(out, { recursive: true });
/* each bundle hands its root to the page, so that the page can close it before it opens the next */
const roots = { name: 'roots', setup(b) { b.onResolve({ filter: /^react-dom\/client$/ }, a => a.namespace === 'roots' ? { path: path.join(here, 'node_modules/react-dom/client.js') } : { path: 'roots', namespace: 'roots' });
  b.onLoad({ filter: /.*/, namespace: 'roots' }, () => ({ contents: "import { createRoot as make } from 'react-dom/client'; export const createRoot = el => window.openRoot = make(el);", resolveDir: here })); } };
const common = { bundle: true, minify: true, target: 'es2020', jsx: 'automatic', charset: 'utf8', define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'none', logOverride: { 'import-is-undefined': 'silent' }, plugins: [roots] };
await Promise.all([build({ ...common, entryPoints: [path.join(here, 'src/shelf.jsx')], outfile: path.join(out, 'shelf.js') }),
  ...CASES.map(c => build({ ...common, entryPoints: [path.join(here, 'src/main.jsx')], alias: { '@case': path.join(here, 'src/cases', c.id) }, outfile: path.join(out, c.id, 'app.js') }))]);
for (const c of CASES) fs.copyFileSync(path.join(made, c.id, 'cover.png'), path.join(out, c.id, 'cover.png'));
fs.copyFileSync(path.join(made, 'style.css'), path.join(out, 'style.css')); fs.cpSync(path.join(made, 'fonts'), path.join(out, 'fonts'), { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Unreliable Witnesses</title>
<meta name="claude:search" content="Unreliable Witnesses: a shelf of ${CASES.length} playable murder-mystery and detective games that teach B2–C2 British English. Study the words of a case, search a zoomable cutaway map, question suspects, break their stories with evidence, accuse the culprit and take a recall quiz. Flat, colourful line drawings.">
<meta name="theme-color" content="#9BD9FF">
<link rel="stylesheet" href="style.css">
<style>a[href*="#/ngoai-ngu"]{display:none}</style>
</head>
<body>
<div id="root"></div>
<script>
{
  const CASES = ${JSON.stringify(Object.fromEntries(CASES.map(c => [c.id, c.title])))};
  /* where the browser refuses storage, remember progress until the page is closed */
  try { localStorage.setItem('witness-try', '1'); localStorage.removeItem('witness-try'); }
  catch { const m = {}; try { Object.defineProperty(window, 'localStorage', { value: { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; } } }); } catch {} }
  const wanted = () => { const h = location.hash.slice(1); return Object.hasOwn(CASES, h) ? h : ''; };
  let now = null;
  const show = id => {
    if (id === now) return;
    now = id;
    window.openRoot?.unmount(); window.openRoot = null;
    document.getElementById('root').replaceWith(Object.assign(document.createElement('div'), { id: 'root' }));
    document.title = id ? CASES[id] : 'Unreliable Witnesses';
    scrollTo(0, 0);
    document.getElementById('bundle')?.remove();
    document.body.append(Object.assign(document.createElement('script'), { id: 'bundle', src: id ? id + '/app.js' : 'shelf.js' }));
  };
  addEventListener('hashchange', () => show(wanted()));
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]'), m = a && a.getAttribute('href').match(/^(?:(\\w+)|\\.\\.)\\/index\\.html$/);
    if (!m || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const id = m[1] || ''; show(id); location.hash = id;
  }, true);
  show(wanted());
}
</script>
</body>
</html>
`);
console.log('artifact', out);
