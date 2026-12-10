import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = process.argv[2] || '/tmp/stills';
import fs from 'fs';
fs.mkdirSync(OUT, { recursive: true });

const SHOTS = [
  ['hero',1],['hero',4.5],
  ['blindaje',2],['blindaje',8],['blindaje',14],['blindaje',18],['blindaje',25],
  ['liquidez',2],['liquidez',6],['liquidez',12],['liquidez',17],
  ['paola',2],['paola',6],['paola',10],['paola',15],['paola',20],['paola',25],
  ['andres',6],['andres',20],['camilo',6],['camilo',20],
];

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args:['--no-sandbox','--headless=new'] });
const page = await browser.newPage({ viewport:{ width:1080, height:1920 }, deviceScaleFactor:1 });
await page.goto('file://' + path.join(__dirname, 'stage.html'));
await page.waitForFunction('window.__ready===true');
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
for (const [v,t] of SHOTS){
  await page.evaluate(([v,t]) => window.renderFrame(v,t), [v,t]);
  await page.waitForTimeout(60);
  await page.screenshot({ path: path.join(OUT, `${v}_${String(t).replace('.','_')}.png`) });
}
await browser.close();
console.log('stills done ->', OUT);
