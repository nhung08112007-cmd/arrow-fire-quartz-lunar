/* node covers.mjs — case covers (briarwood/<case>/cover.png) and the card in the app (img/games/briarwood.png), cut from the real maps. */
import { build } from 'esbuild'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url'; import fs from 'node:fs';
import { CASES } from './src/cases/index.js';
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../..');
const { chromium } = createRequire('/')('playwright'), b = await chromium.launch();
const font = fs.readFileSync(path.join(repo, 'briarwood/fonts/grandstander-latin-800-normal.woff2')).toString('base64');
for (const c of CASES) {
  const js = (await build({ stdin: { contents: `import{createRoot}from'react-dom/client';import{Estate}from'./src/cases/${c.id}/estate.jsx';createRoot(document.getElementById('m')).render(<Estate/>)`, resolveDir: here, loader: 'jsx' }, bundle: true, write: false, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' } })).outputFiles[0].text;
  const p = await b.newPage({ viewport: { width: 960, height: 552 }, reducedMotion: 'reduce' });
  await p.setContent(`<style>@font-face{font-family:G;src:url(data:font/woff2;base64,${font})}body{margin:0;overflow:hidden;background:#9BD9FF}#m{transform-origin:0 0;transform:scale(.78) translate(-292px,-180px)}#t{position:absolute;left:228px;top:20px;padding:16px 26px 8px;font:800 50px/1 G;color:#1E1E1E;background:#FFE066;border:4px solid #1E1E1E;border-radius:22px;box-shadow:6px 6px 0 #1E1E1E;transform:rotate(-3deg)}</style><div id="m"></div>`);
  await p.addScriptTag({ content: js }); await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(repo, 'briarwood', c.id, 'cover.png') });
  if (c === CASES[0]) { await p.evaluate(async () => { document.body.insertAdjacentHTML('beforeend', '<div id="t">Briarwood Folio</div>'); await document.fonts.load('50px G'); }); await p.screenshot({ path: path.join(repo, 'img/games/briarwood.png') }); }
}
await b.close();
