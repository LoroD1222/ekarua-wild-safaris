import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const root='reports/color-interaction-audit';
const dir=path.join(root,'comparison');
await fs.mkdir(dir,{recursive:true});
const routes=JSON.parse(await fs.readFile('qa/section-audit/sections.json'));
const bounds=JSON.parse(await fs.readFile('reports/section-visual-audit/references/frame-bounds.json'));
const widths=[320,375,430,768,1024,1366,1440,1920];
const cell=144, rowH=122;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
function label(text,width,height){
  return Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"><text x="4" y="14" font-family="sans-serif" font-size="12" fill="#2a1d13">'+esc(text)+'</text></svg>');
}
const html=[];
for(const [name,route] of Object.entries(routes)){
  const ref='../section-visual-audit/references/'+name+'.png';
  const refFile=path.join(root,ref);
  const meta=await sharp(refFile).metadata(),frame=bounds.find(b=>b.name===name);
  const actual=await Promise.all(widths.map(async w=>JSON.parse(await fs.readFile(root+'/evidence/final/'+name+'-'+w+'.json'))));
  const composites=[...['Figma',...widths].map((t,i)=>({input:label(t,cell,18),left:i*cell,top:0}))];
  for(const [index,section] of route.sections.entries()){
    const top=20+index*rowH;
    composites.push({input:label(section.name,9*cell,18),left:0,top});
    for(let i=0;i<9;i++){
      const a=i?actual[i-1]:null;
      const rect=a?.doc.sections.find(s=>s.name===section.name);
      const [x,y,w,h]=i?rect?[rect.x,rect.y,rect.width,rect.height]:[0,0,0,0]:frame.sizes[section.node]||section.reference||[0,0,0,0];
      if(!(h>0 && w>0))continue;
      const scale=i?1:meta.height/frame.frameHeight;
      const f=i?root+'/evidence/final/'+name+'-'+a.width+'.jpg':refFile;
      const maxW=i?a.width:meta.width,maxH=i?a.doc.h:meta.height;
      const left=Math.max(0,Math.floor(x*scale)),t=Math.max(0,Math.floor(y*scale));
      const width=Math.min(Math.round(w*scale),maxW-left),height=Math.min(Math.round(h*scale),Math.round(width*.72),maxH-t);
      if(width<1||height<1)continue;
      const image=await sharp(f).extract({left,top:t,width,height}).resize({width:cell-4,height:98,fit:'contain',position:'top',background:'#ffffff'}).jpeg().toBuffer();
      composites.push({input:image,left:i*cell+2,top:top+18});
    }
  }
  await sharp({create:{width:9*cell,height:20+rowH*route.sections.length,channels:3,background:'#ffffff'}}).composite(composites).jpeg({quality:86}).toFile(dir+'/'+name+'.jpg');
  html.push('<section><h2>'+name+'</h2><p><a href="../'+ref+'">Original Figma</a> · '+widths.map(w=>'<a href="../evidence/final/'+name+'-'+w+'.jpg">'+w+' px</a>').join(' · ')+'</p><a href="'+name+'.jpg"><img loading="lazy" alt="Section comparison for '+name+'" src="'+name+'.jpg"></a></section>');
}
await fs.writeFile(dir+'/index.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ekarua visual comparison</title><style>body{font:16px system-ui;margin:2rem auto;max-width:1350px;padding:0 1rem;color:#2a1d13}img{max-width:100%}a{line-height:2;color:#824000}h2{text-transform:capitalize}</style><h1>Figma and production by section</h1><p>The first column shows the Figma frame. The next eight show production at each viewport. Select a width to inspect the complete page.</p>'+html.join('')+'</html>');
