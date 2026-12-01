import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import {captureStates} from '../section-audit/states.mjs';
import {readRuns, measure} from './pixels.mjs';
const routes=JSON.parse(await fs.readFile('qa/section-audit/sections.json'));
const browser=await chromium.launch(),base=process.env.PREVIEW_URL || 'http://localhost:3001';
const pages=process.argv[2]?.split(',')||['home','safaris','itinerary','reviews'];
const jobs=[375,1440].flatMap(width=>pages.map(name=>({width,name})));
async function run({width,name}) {
  const dir=path.join('reports/color-interaction-audit/evidence/states',name,String(width));
  await fs.mkdir(dir,{recursive:true});
  const page=await browser.newPage({viewport:{width,height:width===375?812:900},hasTouch:width===375,reducedMotion:'reduce'});
  const row={name,size:width,states:[],errors:[]};
  page.setDefaultTimeout(45_000);
  const samples=[];
  try {
    await page.goto(base+routes[name].route);
    await page.locator('.site-header[data-ready=true]').waitFor();
    async function getPaints(state) {
      const data=await page.evaluate(readRuns,routes[name].sections);
      const full=await page.screenshot();
      const mask=await page.addStyleTag({content:'*{ -webkit-text-fill-color:transparent!important;text-shadow:none!important }'});
      const bg=await page.screenshot();
      await mask.evaluate(el=>el.remove());
      const [normal,back]=await Promise.all([full,bg].map(buf=>sharp(buf).removeAlpha().raw().toBuffer()));
      for(const r of data){r.samples=0;measure(r,normal,back,width,3);delete r.boxes;delete r.covered;}
      samples.push({state,rows:data});
    }
    if(name==='home'&&width===1440){
      const plan=page.locator('.site-header .site-plan');
      await plan.hover();await page.mouse.down();
      try {await page.screenshot({path:path.join(dir,'state-plan-pressed.jpg')});await getPaints('plan-pressed');}
      finally {await page.mouse.move(0,0);await page.mouse.up();}
      row.states.push({name:'plan-pressed',file:'state-plan-pressed.jpg'});
    }
    await captureStates(page,row,dir,getPaints);
    await fs.writeFile(path.join(dir,'states.json'),JSON.stringify({row,samples}));
    console.log(name,width,row.states.length,row.errors);
  }finally{await page.close();}
}
try{await Promise.all(Array.from({length:2},async()=>{while(jobs.length)await run(jobs.shift());}));}finally{await browser.close();}
