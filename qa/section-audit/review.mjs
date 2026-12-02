import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root=path.resolve(process.env.AUDIT_OUTPUT||'reports/section-visual-audit');
const cycle=process.argv[2]||'current';
const base=path.join(root,cycle);
const manifest=JSON.parse(await fs.readFile(new URL('./sections.json',import.meta.url)));
const liveReferenceDir=path.resolve(process.env.FIGMA_LIVE_REFERENCES||'reports/section-visual-audit/references');
const liveFrames=JSON.parse(await fs.readFile(path.join(liveReferenceDir,'frame-bounds.json')));
const sizes=process.argv[3]?.split(',')??['320x568','375x812','430x932','768x1024','1024x1366','1366x768','1440x900','1920x1080'];
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const text=(str,w,h,sz=13)=>Buffer.from(`<svg width="${w}" height="${h}"><text x="3" y="${sz+3}" font-size="${sz}" fill="#262118" font-family="sans-serif">${escape(str)}</text></svg>`);
const canvas=(w,h)=>sharp({create:{width:w,height:h,channels:3,background:'#f1f0ec'}});
async function writeMatrix(rows,columns,file,cw=165,ch=250) {
  const inputs=[];
  for(let i=0;i<columns.length;i++)inputs.push({input:text(columns[i],cw,21),left:i*cw,top:0});
  for(let i=0;i<rows.length;i++){
    const top=24+i*(ch+24);
    inputs.push({input:text(rows[i].name,cw*columns.length,22),left:0,top});
    for(const [j,img] of rows[i].files.entries()){
      if(!img)continue;
      const thumb=await sharp(img).resize(cw-3,ch,{fit:'contain',background:'#dddbd4'}).jpeg().toBuffer();
      inputs.push({input:thumb,left:j*cw,top:top+22});
    }
  }
  await canvas(columns.length*cw,24+rows.length*(ch+24)).composite(inputs).jpeg({quality:90}).toFile(file);
}
async function cropReference(file, bounds, target) {
  const {width,height}=await sharp(file).metadata();
  const [x,y,w,h]=bounds;
  const left=Math.max(0,Math.floor(x)-12),top=Math.max(0,Math.floor(y)-12);
  await sharp(file).extract({left,top,width:Math.min(width,Math.ceil(x+w)+12)-left,height:Math.min(height,Math.ceil(y+h)+12)-top}).jpeg({quality:92}).toFile(target);
}
let html='<h1>Section screenshot audit</h1><p>Compare each browser capture with the original design and the December 1 Figma export. Open the numbered links to inspect overlapping viewport slices at full resolution. Each section identifies its 1440 px overlay reference.</p>';
html+='<nav aria-label="Audited pages">'+Object.keys(manifest).map(name=>'<a href="#page-'+name+'">'+name+'</a>').join(' · ')+'</nav>';
let total=0,full=0,states=0,parts=0,failures=0,geometryFlags=0;
const diagnostics=[];
for(const [name,m] of Object.entries(manifest)){
  const files=[];
  for(const size of sizes) {
    try {files.push(JSON.parse(await fs.readFile(path.join(base,name,size,'inventory.json'))));}
    catch {files.push(null);}
  }
  const refDir=path.join(base,'figma',name);
  const sheets=path.join(base,'sheets');
  await fs.mkdir(refDir,{recursive:true});await fs.mkdir(sheets,{recursive:true});
  const refPath=path.resolve(process.env.FIGMA_REFERENCES||'reports/final-production-audit/references',name+'.png');
  const liveFrame=liveFrames.find(frame=>frame.name===name);
  let rows=[];
  const pageSheets=[];
  html+=`<h2 id="page-${name}">${name} <small>${m.route}</small></h2><div class="table-scroll"><table><tr><th>Section and Figma node</th>${sizes.map(s=>'<th>'+s+'</th>').join('')}</tr>`;
  for(const sec of m.sections){
    const refFile=path.join(refDir,sec.name+'.jpg');
    const liveFile=path.join(refDir,sec.name+'-live.jpg');
    const liveBounds=liveFrame?.sizes[sec.node];
    if(sec.reference)await cropReference(refPath,sec.reference,refFile);
    if(liveBounds)await cropReference(path.join(liveReferenceDir,name+'.png'),liveBounds,liveFile);
    const useLive=liveBounds&&name==='zanzibar'&&sec.name==='highlights'&&files.some(row=>row?.designVersion==='island-stories');
    const comparisonRef=useLive?liveFile:sec.reference?refFile:null;
    const approval=useLive?'Live':'Original';
    const imgs=[sec.reference?refFile:null,liveBounds?liveFile:null];
    const link='figma/'+name+'/'+sec.name;
    const references=[sec.reference&&`<a href="${link}.jpg">Original design</a>`,liveBounds&&`<a href="${link}-live.jpg">Live design</a>`].filter(Boolean);
    html+=`<tr id="${name}-${sec.name}"><th>${sec.name}<br><small>${sec.node||'Browser capture'}</small><br>${references.join(' · ')}${comparisonRef?`<br><a href="${link}-overlay.jpg">${approval} overlay</a> · <a href="${link}-diff.png">Difference</a>`:''}</th>`;
    for(const [i,r] of files.entries()){
      const entry=r?.sections.find(s=>s.name===sec.name);
      const folder=name+'/'+sizes[i]+'/';
      if(!entry?.files.length) {imgs.push(null);html+='<td class="flag">Missing</td>';failures++;continue;}
      total++;parts+=entry.files.length-1;
      const actual=path.join(base,folder,entry.files[0]);
      imgs.push(actual);
      const flagged=r.issues.filter(i=>i.section===entry.selector);
      html+=`<td class="${flagged.length?'flag':''}"><a href="${folder+entry.files[0]}">Full section</a><br>y ${entry.y} · ${entry.w}×${entry.h}<br>${entry.controls} controls<br>${entry.files.slice(1).map((f,n)=>'<a href="'+folder+f+'">'+(n+1)+'</a>').join(' ')}${flagged.map(f=>'<br>'+escape(f.reason)).join('')}</td>`;
      if(sizes[i]==='1440x900'&&comparisonRef){
        // Register the section at its own origin. Preserve native proportions and compare common pixels.
        const a=await sharp(actual).metadata(),b=await sharp(comparisonRef).metadata();
        const width=Math.min(a.width,b.width),height=Math.min(a.height,b.height);
        const crop={left:0,top:0,width,height};
        const get=f=>sharp(f).extract(crop).removeAlpha().raw().toBuffer();
        const observed=await get(actual),design=await get(comparisonRef);
        const diff=Buffer.alloc(observed.length),overlay=Buffer.alloc(observed.length);
        let changed=0;
        for(let p=0;p<diff.length;p+=3){
          const delta=Math.max(...[0,1,2].map(c=>Math.abs(observed[p+c]-design[p+c])));
          if(delta>32)changed++;
          for(let c=0;c<3;c++){diff[p+c]=delta>32?(c===0?205:45):245;overlay[p+c]=(observed[p+c]+design[p+c])/2;}
        }
        const raw={width,height,channels:3};
        await sharp(diff,{raw}).resize({width:Math.min(720,width)}).png().toFile(path.join(refDir,sec.name+'-diff.png'));
        await sharp(overlay,{raw}).resize({width:Math.min(720,width)}).jpeg().toFile(path.join(refDir,sec.name+'-overlay.jpg'));
        diagnostics.push({page:name,section:sec.name,node:sec.node,comparisonTarget:approval,originalBounds:sec.reference,liveBounds,source:b.height,browser:a.height,changedFraction:+(changed/(width*height)).toFixed(3)});
      }
    }
    html+='</tr>';rows.push({name:name+' / '+sec.name,files:imgs});
    if(rows.length===4||sec===m.sections.at(-1)){
      const sheet=name+'-'+String(m.sections.indexOf(sec)+1).padStart(2,'0')+'.jpg';
      await writeMatrix(rows,['Figma original','Figma live',...sizes],path.join(sheets,sheet));
      pageSheets.push({file:sheet,caption:rows.map(row=>row.name.split(' / ')[1]).join(' · ')});
      rows=[];
    }
  }
  html+='</table></div><details><summary>View side-by-side design and viewport screenshots</summary>';
  for(const sheet of pageSheets)html+='<figure><figcaption>'+escape(sheet.caption)+'</figcaption><a href="sheets/'+sheet.file+'"><img loading="lazy" alt="'+escape(sheet.caption)+' at the audited widths" src="sheets/'+sheet.file+'"></a></figure>';
  html+='</details><details><summary>Full pages, interactive states and diagnostics</summary>';
  let stateRows=[];
  for(const [i,r] of files.entries()) {
    if(!r){continue;}
    const f=name+'/'+sizes[i]+'/';
    if(r.full){full++;html+='<p>'+sizes[i]+' <a href="'+f+r.full+'">Full page</a> ';}
    html+='<a href="'+f+'inventory.json">Measurements</a> '+r.states.map(s=>'<a href="'+f+s.file+'">'+s.name+'</a>').join(' · ')+'</p>';
    failures+=r.errors.length+r.console.length;
    geometryFlags+=r.issues.length;
    states+=r.states.length;
    for(const state of r.states){
      let group=stateRows.find(v=>v.name===state.name);
      if(!group){group={name:state.name,files:[null,null]};stateRows.push(group);}
      group.files[sizes[i]==='375x812'?0:1]=path.join(base,f,state.file);
    }
  }
  for(let i=0;i<stateRows.length;i+=4)await writeMatrix(stateRows.slice(i,i+4),['375x812','1440x900'],path.join(sheets,name+'-states-'+i+'.jpg'),340,250);
  html+='</details>';
}
await fs.writeFile(path.join(base,'section-comparisons.json'),JSON.stringify(diagnostics,null,2));
const stats={sections:total,overlappingParts:parts,fullPages:full,interactive:states,failures,geometryFlags};
await fs.writeFile(path.join(base,'coverage.json'),JSON.stringify(stats,null,2));
await fs.writeFile(path.join(base,'index.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ekarua section audit</title><style>body{font:15px/1.45 system-ui;margin:clamp(12px,3vw,48px);color:#2a1d13}.table-scroll{overflow-x:auto}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:7px;vertical-align:top}th{text-align:left}small{font-weight:normal}.flag{background:#ffe9b2}h2{margin-top:3em}a{color:#794611}details{margin:1em 0}summary{cursor:pointer;font-weight:650}figure{margin:1rem 0}figure img{width:100%;max-width:1650px;height:auto}figcaption{margin-bottom:.4rem}</style><main>'+html+'</main></html>');
console.log(stats);
