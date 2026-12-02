import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { captureRegion } from './region.mjs';
import { captureStates } from './states.mjs';

const manifest = JSON.parse(await fs.readFile(new URL('./sections.json', import.meta.url)));
const viewports = ['320x568','375x812','430x932','768x1024','1024x1366','1366x768','1440x900','1920x1080'];
const [cycle = 'current', pages = 'all', sizes = 'all'] = process.argv.slice(2);
const selected = (arg, options) => {
  const values = arg === 'all' ? options : arg.split(',');
  if (values.some(v => !options.includes(v))) throw Error('Unknown selection ' + arg);
  return values;
};
const output = path.resolve(process.env.AUDIT_OUTPUT || 'reports/section-visual-audit', cycle);
const base = process.env.PREVIEW_URL || 'http://localhost:3001';
const jobs = selected(pages,Object.keys(manifest)).flatMap(name => selected(sizes,viewports).map(size => ({name,size})));
const workers = Math.max(1, Number(process.env.AUDIT_WORKERS) || 4);
const reuseViewports = process.env.AUDIT_REUSE_VIEWPORTS === '1';
const results = [];
const browser = await chromium.launch();

async function cropFromViewports(raster, dir, stem, {start,end,left,right}, height) {
  const files = [];
  const crop = async (file, top, bottom) => {
    await sharp(raster.data,{raw:raster.info}).extract({left,top,width:right-left,height:bottom-top})
      .jpeg({quality:90}).toFile(path.join(dir,file));
    files.push(file);
  };
  await crop(stem+'.jpg',start,end);
  if(end-start>height*1.2) {
    for(let top=start, part=1; top<end; top+=height-64, part++) {
      const bottom=Math.min(top+height,end);
      await crop(stem+'-part-'+part+'.jpg',top,bottom);
      if(bottom===end) break;
    }
  }
  return files;
}

async function inspect({name,size}) {
  const {route,sections} = manifest[name];
  const [width,height] = size.split('x').map(Number);
  const dir = path.join(output,name,size);
  await fs.mkdir(dir,{recursive:true});
  const page = await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'});
  page.setDefaultTimeout(8000);
  const row = {name,route,size,sections:[],states:[],errors:[],console:[],issues:[]};
  row.expectedConsole=[];
  page.on('pageerror', e => row.console.push(e.message));
  page.on('console', msg => {if(msg.type()!=='error') return;
    if(row.mockingInquiry && new URL(msg.location().url || base).pathname==='/api/inquiry' && msg.text().includes('503')) row.expectedConsole.push(msg.text());
    else row.console.push(msg.text());});
  const criticalResource = request => ['image','font','script','stylesheet','media'].includes(request.resourceType());
  page.on('response', r => {if(r.status()>=400 && criticalResource(r.request())) row.console.push(r.status()+' '+r.url());});
  page.on('requestfailed', request => {
    const error = request.failure()?.errorText;
    if(criticalResource(request) && error !== 'net::ERR_ABORTED' && !page.isClosed()) row.console.push(error+' '+request.url());
  });
  try {
    const response = await page.goto(base+route,{waitUntil:'domcontentloaded'});
    if(response.status()!==200) throw Error('Page returned '+response.status());
    await page.locator('.site-header[data-ready=true]').waitFor();
    if(name==='zanzibar' && await page.locator('[data-name="Island stories"]').count()) row.designVersion='island-stories';
    if (await page.locator('.site-logo[aria-label="Ekarua Wild Safaris home"]').count() !== 1) throw Error('Unexpected application at '+base);
    await page.evaluate(async () => {
      const frame = () => new Promise(requestAnimationFrame);
      for(let y=0;y<document.documentElement.scrollHeight;y+=innerHeight*.85) {
        scrollTo({top:y,behavior:'instant'}); await frame();
      }
      scrollTo({top:0,behavior:'instant'});
      for(const img of document.images) img.loading='eager';
      await Promise.all([document.fonts.ready,...Array.from(document.images, im=>im.decode().catch(()=>{}))]);
      await frame();await frame();
    });
    if(name==='itinerary') {
      await page.locator('.route-map').scrollIntoViewIfNeeded();
      await page.locator('.route-map-canvas[data-ready=true]').first().waitFor();
      await page.waitForFunction(()=>{
        const tiles=[...document.querySelectorAll('.route-map .leaflet-tile')];
        return tiles.length && tiles.every(t=>t.complete&&t.naturalWidth);
      },undefined,{timeout:30_000});
      await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    }
    const info = await page.evaluate(selectors=>{
      const doc=document.documentElement;
      const found=selectors.map(selector=>document.querySelector(selector)).filter(Boolean);
      const visible=e=>e.getBoundingClientRect().width>0 && e.checkVisibility({checkVisibilityCSS:true});
      const boxes=Object.fromEntries(selectors.map(selector=>{
        const matches=document.querySelectorAll(selector);
        if(matches.length!==1) return [selector,{error:matches.length+' matches'}];
        const el=matches[0],r=el.getBoundingClientRect();
        return [selector,{x:Math.floor(r.left),y:Math.floor(r.top+scrollY),w:Math.ceil(r.right)-Math.floor(r.left),h:Math.ceil(r.bottom+scrollY)-Math.floor(r.top+scrollY),controls:[...el.querySelectorAll('a,button,input,summary,select,textarea')].filter(visible).length}];
      }));
      const uncovered=[...document.querySelectorAll('section, header, footer, [data-name="Hero"], nav.trip-nav')].filter(e=>visible(e)&&!found.includes(e)).map(e=>e.dataset.name||e.id||e.className);
      const issues=[];
      const account=(el,reason)=>issues.push({section:selectors.filter(s=>el.closest(s)).at(-1),reason,node:el.closest('[data-node-id]')?.dataset.nodeId,text:el.textContent.trim().slice(0,70)});
      for(const el of document.querySelectorAll('h1,h2,h3,p,summary,button,select,a')) {
        if(!visible(el)||el.closest('.carousel-viewport,dialog:not([open]),.leaflet-pane,.sr-only'))continue;
        const r=el.getBoundingClientRect();
        if(r.right>innerWidth+3||r.left< -3)account(el,'outside viewport');
        if(el.matches('h1,h2,h3,p')&&el.textContent.trim().length>14&&r.width<40&&r.height>80)account(el,'collapsed text');
        if(el.scrollWidth>el.clientWidth+4&&['clip','hidden'].includes(getComputedStyle(el).overflowX))account(el,'content clipped horizontally');
      }
      return {height:doc.scrollHeight,width:doc.scrollWidth,boxes,uncovered,issues,missing:[...document.querySelectorAll('[data-missing-asset]')].length,broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.currentSrc||i.src)};
    },sections.map(s=>s.selector));
    Object.assign(row,{height:info.height,width:info.width,issues:info.issues,broken:info.broken,uncovered:info.uncovered});
    if(info.missing||info.uncovered.length||info.broken.length||info.width>width)row.errors.push('Coverage, image or overflow check failed. See inventory.');
    await captureRegion(page,dir,'full-page-'+size,{start:0,end:info.height,left:0,right:width},{parts:false});
    row.full='full-page-'+size+'.jpg';
    const raster=reuseViewports ? await sharp(path.join(dir,row.full)).raw().toBuffer({resolveWithObject:true}) : undefined;
    if(raster) row.captureMode='section crops from painted viewport tiles';
    for(const section of sections) {
      const b=info.boxes[section.selector];
      const entry={name:section.name,selector:section.selector,node:section.node,...b,files:[]};
      row.sections.push(entry);
      try {
        if(b.error||!b.w||!b.h) throw Error(b.error||'No rendered area');
        const start=Math.max(0,b.y-12),end=Math.min(info.height,b.y+b.h+12);
        const left=Math.max(0,b.x-12),right=Math.min(width,b.x+b.w+12);
        const stem=name+'-'+section.name+'-'+size;
        if(name==='itinerary' && section.name==='plan-this-trip' && width>=921) {
          // Capture the card itself, since its sticky ancestor moves while the viewport scrolls.
          const file=stem+'.jpg';
          await page.locator(section.selector).screenshot({path:path.join(dir,file),quality:90,animations:'disabled'});
          entry.files=[file];
        } else if(raster) {
          entry.files=await cropFromViewports(raster,dir,stem,{start,end,left,right},height);
        } else {
          entry.files=await captureRegion(page,dir,stem,{start,end,left,right});
        }
      } catch(e) {entry.error=e.message;row.errors.push(section.name+': '+e.message);}
    }
    if([375,1440].includes(width))await captureStates(page,row,dir);
  } catch(e) {row.errors.push(e.message);}
  finally {
    await page.close();
    await fs.writeFile(path.join(dir,'inventory.json'),JSON.stringify(row,null,2));
    results.push(row);
    console.log(name,size,row.sections.length,'sections',row.states.length,'states',row.errors.length,'failures',row.issues.length,'geometry flags');
  }
}
try {
  await Promise.all(Array.from({length:Math.min(workers,jobs.length)},async()=>{while(jobs.length)await inspect(jobs.shift());}));
} finally {
  await browser.close();
  await fs.mkdir(output,{recursive:true});
  // A targeted retry replaces just its own route/viewport inventory in an existing cycle.
  if(pages!=='all'||sizes!=='all') {
    const measured=new Set(results.map(row=>row.name+'/'+row.size));
    for(const name of Object.keys(manifest))for(const size of viewports) {
      if(measured.has(name+'/'+size)) continue;
      try {results.push(JSON.parse(await fs.readFile(path.join(output,name,size,'inventory.json'),'utf8')));}
      catch(error) {if(error.code!=='ENOENT') throw error;}
    }
  }
  await fs.writeFile(path.join(output,'inventory.json'),JSON.stringify(results,null,2));
  const lines=['# Section capture inventory','','| Page | Viewport | Captured sections | Interactive states | Geometry flags | Errors |','|---|---|---:|---:|---:|---|'];
  for(const r of results.sort((a,b)=>a.name.localeCompare(b.name)||parseInt(a.size)-parseInt(b.size))) {
    lines.push('| '+[r.name,r.size,`[${r.sections.filter(s=>s.files.length).length}/${manifest[r.name].sections.length}](${r.name}/${r.size}/inventory.json)`,r.states.length,r.issues.length,[...r.errors,...r.console].join(' · ')||'0'].join(' | ')+' |');
  }
  await fs.writeFile(path.join(output,'inventory.md'),lines.join('\n')+'\n');
}
if(pages==='all' && sizes==='all') await import('./review.mjs');
if(results.some(r=>r.errors.length||r.issues.length||r.console.length))process.exitCode=1;
