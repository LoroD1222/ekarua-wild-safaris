import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from '@playwright/test';
import { readRuns, measure } from './pixels.mjs';

const sizes=[[320,568],[375,812],[430,932],[768,1024],[1024,1366],[1366,768],[1440,900],[1920,1080]];
const output='reports/color-interaction-audit/evidence/carousels';
const routes=JSON.parse(await fs.readFile('qa/section-audit/sections.json','utf8'));
await fs.mkdir(output,{recursive:true});
const browser=await chromium.launch();

async function inspect([width,height]) {
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',hasTouch:width<=1024});
  const samples=[];
  try{
    await page.goto(process.env.PREVIEW_URL||'http://localhost:3001');
    await page.locator('.site-header[data-ready=true]').waitFor();
    const style=await page.addStyleTag({content:'html[data-audit-mask] * { -webkit-text-fill-color: transparent !important; text-shadow: none !important }'});
    for(const id of ['experiences','popular']){
      const viewport=page.locator('#'+id+' .carousel-viewport');
      const cards=viewport.locator('a:visible');
      for(const [index,card] of (await cards.all()).entries()){
        await card.evaluate(async el=>{
          el.scrollIntoView({block:'center',inline:'center',behavior:'instant'});
          const panel=el.closest('.carousel-viewport');
          const title=panel?.closest('section')?.querySelector('h2');
          if(title && el.getBoundingClientRect().top<0)title.scrollIntoView({block:'start',behavior:'instant'});
          await Promise.all([...el.querySelectorAll('img')].map(im=>{im.loading='eager';return im.decode().catch(()=>{});}));
          await document.fonts.ready;
          await new Promise(requestAnimationFrame);
        });
        const rows=(await page.evaluate(readRuns,routes.home.sections)).filter(row=>id==='experiences'?row.section==='experiences':row.section==='featured-trips');
        const active=await page.screenshot({animations:'disabled'});
        await page.evaluate(()=>document.documentElement.setAttribute('data-audit-mask',''));
        const muted=await page.screenshot({animations:'disabled'});
        await page.evaluate(()=>document.documentElement.removeAttribute('data-audit-mask'));
        const [fg,bg]=await Promise.all([active,muted].map(i=>sharp(i).removeAlpha().raw().toBuffer()));
        for(const row of rows){row.samples=0;measure(row,fg,bg,width,3);delete row.boxes;delete row.covered;}
        samples.push({state:id+' card '+(index+1),rows});
      }
    }
    await style.evaluate(el=>el.remove());
    await fs.writeFile(path.join(output,width+'.json'),JSON.stringify({name:'home',width,samples}));
    console.log(width,samples.length);
  }finally{await page.close();}
}
try{await Promise.all(Array.from({length:2},async()=>{while(sizes.length)await inspect(sizes.shift());}));}finally{await browser.close();}
