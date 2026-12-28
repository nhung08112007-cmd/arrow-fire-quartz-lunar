/* node build.mjs — writes the playable page to ../../briarwood */
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.resolve(here, '../../briarwood');
fs.rmSync(path.join(out, 'fonts'), { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });

await build({ entryPoints: [path.join(here, 'src/main.jsx')], bundle: true, minify: true, target: 'es2020', jsx: 'automatic', charset: 'utf8', outfile: path.join(out, 'app.js'), define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'none' });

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
fs.writeFileSync(path.join(out, 'index.html'), fs.readFileSync(path.join(here, 'src/index.html'), 'utf8').replaceAll('__V__', v));
console.log('built', v, ['app.js', 'style.css'].map(f => f + ' ' + Math.round(fs.statSync(path.join(out, f)).size / 1024) + 'K').join(', '));
