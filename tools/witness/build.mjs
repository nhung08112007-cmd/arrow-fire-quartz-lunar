/* node build.mjs — writes the playable page to ../../witness */
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.resolve(here, '../../witness');
fs.rmSync(path.join(out, 'fonts'), { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });

const { CASES } = await import('./src/cases/index.js');
const common = { bundle: true, minify: true, target: 'es2020', jsx: 'automatic', charset: 'utf8', define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'none', logOverride: { 'import-is-undefined': 'silent' } };
/* the shelf, then one page per case: the engine is the same, '@case' points at that case's folder */
await Promise.all([
  build({ ...common, entryPoints: [path.join(here, 'src/shelf.jsx')], outfile: path.join(out, 'shelf.js') }),
  ...CASES.map(c => build({ ...common, entryPoints: [path.join(here, 'src/main.jsx')], alias: { '@case': path.join(here, 'src/cases', c.id) }, outfile: path.join(out, c.id, 'app.js') })),
]);

let faces = '';
for (const [f, weights] of [['andika', ['400', '700', '400-italic']], ['grandstander', ['800']]])
  for (const sub of ['latin', 'latin-ext', 'vietnamese']) for (const w of weights) {
    const dir = path.join(here, 'node_modules/@fontsource', f), all = fs.readFileSync(path.join(dir, `${w}.css`), 'utf8');
    const block = all.match(/\/\*.*?\*\/\s*@font-face\s*{[^}]*}/gs).find(b => b.includes(`/${f}-${sub}-${w.split('-')[0]}-`));
    if (!block) continue;
    const file = block.match(/files\/([^)]+\.woff2)/)[1];
    fs.copyFileSync(path.join(dir, 'files', file), path.join(out, 'fonts', file));
    faces += block.replace(/src:[^;]+;/, `src:url(fonts/${file}) format('woff2');`).replace(/\/\*.*?\*\/\s*/, '').replace(/\s+/g, ' ') + '\n';
  }
const tmp = path.join(here, '.tw.css');
execFileSync(path.join(here, 'node_modules/.bin/tailwindcss'), ['-c', 'tailwind.config.cjs', '-i', 'src/style.css', '-o', tmp, '--minify'], { cwd: here, stdio: ['ignore', 'ignore', 'pipe'] });
fs.writeFileSync(path.join(out, 'style.css'), faces + fs.readFileSync(tmp, 'utf8')); fs.unlinkSync(tmp);
const v = new Date().toISOString().replace(/\D/g, '').slice(0, 12);
const page = fs.readFileSync(path.join(here, 'src/index.html'), 'utf8').replaceAll('__V__', v);
const fill = (o) => Object.entries(o).reduce((h, [k, x]) => h.replaceAll(`__${k}__`, x), page);
fs.writeFileSync(path.join(out, 'index.html'), fill({ TITLE: 'Unreliable Witnesses', UP: '', JS: 'shelf.js', ABOUT: 'Unreliable Witnesses: a case room of playable murder mysteries in different settings that teach B2–C2 British English. Choose a case file to begin or carry on.' }));
for (const c of CASES) fs.writeFileSync(path.join(out, c.id, 'index.html'), fill({ TITLE: `${c.title} · ${c.series}`, UP: '../', JS: 'app.js', ABOUT: `${c.series}, Vol. ${c.no}: ${c.title}. A playable murder mystery that teaches ${c.words} ${c.level} British English words: study them, search a zoomable cutaway map, question suspects, present evidence, accuse the culprit and take a recall quiz.` }));
console.log('built', v, CASES.length, 'case(s)');
