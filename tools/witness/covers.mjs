/* node covers.mjs — case covers (witness/<case>/cover.png) and the card in the app (img/games/witness.png). */
import { build } from 'esbuild'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url'; import fs from 'node:fs';
import { CASES } from './src/cases/index.js';
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../..');
const { chromium } = createRequire('/')('playwright'), b = await chromium.launch();
const font = fs.readFileSync(path.join(repo, 'witness/fonts/grandstander-latin-800-normal.woff2')).toString('base64');
async function shoot(code, css, extra, out) {
  const js = (await build({ stdin: { contents: `import{createRoot}from'react-dom/client';${code}`, resolveDir: here, loader: 'jsx' }, bundle: true, write: false, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' } })).outputFiles[0].text;
  const p = await b.newPage({ viewport: { width: 960, height: 552 }, reducedMotion: 'reduce' });
  await p.setContent(`<style>@font-face{font-family:G;src:url(data:font/woff2;base64,${font})}body{margin:0;overflow:hidden;background:#9BD9FF}${css}</style><div id="m"></div>${extra}`);
  await p.addScriptTag({ content: js }); await p.evaluate(() => document.fonts.load('50px G')); await p.waitForTimeout(400); await p.screenshot({ path: path.join(repo, out) });
}
await Promise.all([
  ...CASES.map(c => shoot(`import{Estate}from'./src/cases/${c.id}/estate.jsx';createRoot(document.getElementById('m')).render(<Estate/>)`, `#m{transform-origin:0 0;transform:scale(.78) translate(-292px,-180px)}`, '', `witness/${c.id}/cover.png`)),
  shoot(`import{Panorama}from'./src/art/panorama.jsx';createRoot(document.getElementById('m')).render(<Panorama viewBox="470 -148 780 448" width="960" height="552"/>)`, `#t{position:absolute;left:0;right:0;top:34px;margin:auto;width:max-content;padding:18px 34px 8px;text-align:center;font:800 66px/1 G;color:#1E1E1E;background:#FFE066;border:4px solid #1E1E1E;border-radius:26px;box-shadow:6px 6px 0 #1E1E1E;transform:rotate(-3deg)}`, '<div id="t">Unreliable<br>Witnesses</div>', 'img/games/witness.png'),
]);
await b.close();
