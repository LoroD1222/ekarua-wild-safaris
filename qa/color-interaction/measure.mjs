// Measure the pixels behind the glyphs. Two lossless screenshots at the same scroll
// position preserve photographic backgrounds, gradients and translucent panels.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { readRuns, measure } from './pixels.mjs';
import { chromium } from '@playwright/test';

const manifest = JSON.parse(await fs.readFile(new URL('../section-audit/sections.json', import.meta.url)));
export const sizes = [[320,568],[375,812],[430,932],[768,1024],[1024,1366],[1366,768],[1440,900],[1920,1080]];
const cycle = process.argv[2] || 'final';
const output = path.resolve('reports/color-interaction-audit/evidence',cycle);
const base = process.env.PREVIEW_URL || 'http://localhost:3001';
const wanted = (arg, value) => !arg || arg === 'all' || arg.split(',').includes(String(value));
const jobs = Object.entries(manifest).filter(([key])=>wanted(process.argv[4],key)).flatMap(([name, route]) =>
  sizes.filter(([w])=>wanted(process.argv[3],w)).map(([width,height])=>({name,...route,width,height})));
const browser = await chromium.launch();
await fs.mkdir(output,{recursive:true});

async function scan({name,route,sections,width,height}) {
  const file=name+'-'+width;
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce',hasTouch:width<=1024});
  page.setDefaultTimeout(60_000);
  const problems=[];
  page.on('pageerror',e=>problems.push(String(e)));
  page.on('console',m=>{if(m.type()==='error')problems.push(m.text())});
  page.on('requestfailed',r=>{if(r.failure()?.errorText!=='net::ERR_ABORTED')problems.push(r.url()+' '+r.failure()?.errorText)});
  page.on('response',r=>{if(r.status()>=400)problems.push(r.status()+' '+r.url())});
  try{
    await page.goto(base+route,{waitUntil:'domcontentloaded'});
    await page.locator('.site-header[data-ready=true]').waitFor();
    await page.evaluate(async()=>{for(const im of document.images)im.loading='eager';await Promise.all([document.fonts.ready,...Array.from(document.images,im=>im.decode().catch(()=>{}))]);});
    if(name==='itinerary'){
      await page.locator('.route-map').scrollIntoViewIfNeeded();
      await page.locator('.route-map-canvas[data-ready=true]').first().waitFor();
      await page.evaluate(()=>Promise.all(Array.from(document.querySelectorAll('.leaflet-tile'),im=>im.decode().catch(()=>{}))));
    }
    await page.addStyleTag({content:'html[data-audit-mask] *, html[data-audit-mask] *::before, html[data-audit-mask] *::after { -webkit-text-fill-color: transparent !important; text-shadow: none !important }'});
    if(cycle==='expanded')await page.evaluate(()=>document.querySelectorAll('details.trip-day, details.faq-item').forEach(d=>{d.open=true;}));
    const doc=await page.evaluate(sections=>({
      h:document.documentElement.scrollHeight,w:document.documentElement.scrollWidth,
      sections:sections.flatMap(({name,selector})=>{
        const el=document.querySelector(selector); if(!el)return [];
        const r=el.getBoundingClientRect();
        return [{name,y:Math.round(r.top+scrollY),height:Math.round(r.height),x:Math.round(r.left),width:Math.round(r.width)}];
      })
    }),sections);
    const all=new Map(), parts=[];
    const bounds=cycle==='expanded' ? await page.evaluate(()=>Array.from(document.querySelectorAll('details.trip-day, details.faq-item'),el=>{
      const r=el.getBoundingClientRect();return [r.top+scrollY,r.bottom+scrollY];
    })) : [[0,doc.h]];
    for(let offset=0,covered=0;covered<doc.h;offset+=Math.max(1,height-185)){
      if(cycle==='expanded' && !bounds.some(([top,bottom])=>offset+height>top && offset<bottom)){
        if(offset>=doc.h)break;
        continue;
      }
      const scroll=await page.evaluate(async y=>{scrollTo({top:y,behavior:'instant'});await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);return Math.round(scrollY)},offset);
      const rows=await page.evaluate(readRuns,sections);
      const visible=await page.screenshot({animations:'disabled',type:'png'});
      await page.evaluate(()=>document.documentElement.setAttribute('data-audit-mask',''));
      const hidden=await page.screenshot({animations:'disabled',type:'png'});
      await page.evaluate(()=>document.documentElement.removeAttribute('data-audit-mask'));
      const [normal,back]=await Promise.all([sharp(visible).removeAlpha().raw().toBuffer(),sharp(hidden).removeAlpha().raw().toBuffer()]);
      for(const r of rows){
        const key=[r.key,r.text,r.id].join('|');
        const measured=all.get(key)||{...r,boxes:undefined,samples:0};
        r.samples=0;measure(r,normal,back,width,3);
        if(r.ratio!=null&&(measured.ratio==null||r.ratio<measured.ratio)){measured.ratio=r.ratio;measured.bg=r.bg;}
        measured.samples+=r.samples;all.set(key,measured);
      }
      const end=Math.min(doc.h,scroll+height);
      if(end<=covered)throw Error('Scroll did not advance at '+covered);
      if(cycle==='final')parts.push({top:covered,left:0,input:await sharp(visible).extract({top:covered-scroll,left:0,width,height:end-covered}).png().toBuffer()});
      covered=end;
    }
    if(parts.length)await sharp({create:{width,height:doc.h,channels:3,background:'white'}}).composite(parts).jpeg({quality:82}).toFile(path.join(output,file+'.jpg'));
    const rows=[...all.values()].map(r=>({...r,ratio:r.ratio==null?null:Number(r.ratio.toFixed(4))}));
    await fs.writeFile(path.join(output,file+'.json'),JSON.stringify({name,width,height,doc,problems:[...new Set(problems)],rows}));
    console.log(file,rows.length,rows.filter(r=>r.ratio!==null&&r.ratio<(r.size>=24||(r.weight>=700&&r.size>=18.66)?3:4.5)).length,'below threshold');
  }finally{await page.close()}
}
try{await Promise.all(Array.from({length:3},async()=>{while(jobs.length){
    const job=jobs.shift();
    if(process.env.RESUME==='1' && await fs.stat(path.join(output,job.name+'-'+job.width+'.json')).catch(()=>null))continue;
    await scan(job);
  }}));}finally{await browser.close()}
if(process.env.CHECK_CONTRAST==='1'){
  let failures=0;
  const {threshold}=await import('./reference.mjs');
  for(const [name] of Object.entries(manifest))for(const [width] of sizes){
    if(!wanted(process.argv[4],name)||!wanted(process.argv[3],width))continue;
    const {rows}=JSON.parse(await fs.readFile(path.join(output,name+'-'+width+'.json')));
    for(const row of rows.filter(row=>row.ratio!==null&&row.ratio<threshold(row))){
      console.error(name,width,row.section,row.text,row.ratio+' < '+threshold(row));
      failures++;
    }
  }
  if(failures)process.exitCode=1;
}
