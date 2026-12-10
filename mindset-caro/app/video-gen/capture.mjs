import { chromium } from 'playwright';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';
import os from 'os';

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const FPS = 30;
const CHROME = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
const OUT = process.argv[3] || path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });

// targets: id -> {dur, w, h, out, posterT, posterOut, posterW, posterH}
const MEDIA = path.resolve(__dirname, '..', 'public', 'media');
const JOBS = {
  blindaje:{dur:30,w:1080,h:1920,out:`${MEDIA}/videos/blindaje.mp4`,posterT:3.6,poster:`${MEDIA}/videos/blindaje-poster.webp`,pw:540,ph:960},
  liquidez:{dur:20,w:1080,h:1920,out:`${MEDIA}/videos/liquidez.mp4`,posterT:2.6,poster:`${MEDIA}/videos/liquidez-poster.webp`,pw:540,ph:960},
  paola:{dur:28,w:1080,h:1920,out:`${MEDIA}/casos/paola.mp4`,posterT:3.2,poster:`${MEDIA}/casos/paola-poster.webp`,pw:540,ph:960},
  andres:{dur:28,w:1080,h:1920,out:`${MEDIA}/casos/andres.mp4`,posterT:3.2,poster:`${MEDIA}/casos/andres-poster.webp`,pw:540,ph:960},
  camilo:{dur:28,w:1080,h:1920,out:`${MEDIA}/casos/camilo.mp4`,posterT:3.2,poster:`${MEDIA}/casos/camilo-poster.webp`,pw:540,ph:960},
  hero:{dur:9,w:1280,h:720,out:`${MEDIA}/hero-loop.mp4`,posterT:0.9,poster:`${MEDIA}/frames/escudo.webp`,pw:1600,ph:900},
};

const want = (process.argv[2]||'all').split(',');
const ids = want[0]==='all' ? Object.keys(JOBS) : want;

function sh(cmd,args){return new Promise((res,rej)=>{const p=spawn(cmd,args,{stdio:['ignore','inherit','inherit']});p.on('close',c=>c===0?res():rej(new Error(cmd+' exit '+c)));});}

const browser = await chromium.launch({ executablePath: CHROME, args:['--no-sandbox','--headless=new','--force-color-profile=srgb'] });

for (const id of ids){
  const J = JOBS[id];
  const page = await browser.newPage({ viewport:{ width:J.w, height:J.h }, deviceScaleFactor:1 });
  await page.goto('file://' + path.join(__dirname,'stage.html'));
  await page.waitForFunction('window.__ready===true');
  await page.evaluate(([w,h])=>window.resizeStage(w,h),[J.w,J.h]);
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(300);

  const nFrames = Math.round(J.dur*FPS);
  const ff = spawn('ffmpeg',['-y','-f','image2pipe','-c:v','png','-framerate',String(FPS),'-i','-',
    '-c:v','libx264','-pix_fmt','yuv420p','-profile:v','high','-preset','medium','-crf','20',
    '-g','60','-movflags','+faststart','-r',String(FPS),J.out],{stdio:['pipe','inherit','inherit']});
  const ffDone = new Promise((res,rej)=>{ff.on('close',c=>c===0?res():rej(new Error('ffmpeg '+c)));});

  const t0=Date.now();
  for (let i=0;i<nFrames;i++){
    const t=i/FPS;
    await page.evaluate(([v,t])=>window.renderFrame(v,t),[id,t]);
    const buf = await page.screenshot({ type:'png' });
    if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
  }
  ff.stdin.end();
  await ffDone;

  // poster
  await page.evaluate(([v,t])=>window.renderFrame(v,t),[id,J.posterT]);
  const pbuf = await page.screenshot({ type:'png' });
  const ptmp = path.join(os.tmpdir(), `poster_${id}.png`);
  fs.writeFileSync(ptmp, pbuf);
  await sh('ffmpeg',['-y','-i',ptmp,'-vf',`scale=${J.pw}:${J.ph}`,'-q:v','82',J.poster]);
  fs.unlinkSync(ptmp);

  await page.close();
  console.log(`[${id}] ${nFrames} frames in ${((Date.now()-t0)/1000).toFixed(0)}s -> ${path.basename(J.out)} + poster`);
}
await browser.close();
console.log('ALL DONE:', ids.join(', '));
