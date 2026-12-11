import { chromium } from 'playwright';
import path from 'path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args:['--no-sandbox','--headless=new']});
const p=await b.newPage({viewport:{width:1200,height:630},deviceScaleFactor:2});
await p.goto('file://'+path.join(dir,'og.html'));
await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({path:path.resolve(dir,'..','public','og-blindaje.png')});
await b.close(); console.log('og-blindaje.png written');
