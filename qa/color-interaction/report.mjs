import fs from 'node:fs/promises';
import path from 'node:path';
import { reference, matches, threshold } from './reference.mjs';

const reports='reports/color-interaction-audit', evidence=reports+'/evidence';
const read=async name=>JSON.parse(await fs.readFile(name,'utf8'));
const datasets=async dir=>Promise.all((await fs.readdir(dir)).filter(name=>name.endsWith('.json')).sort().map(name=>read(path.join(dir,name))));
const [baseline,final,expanded,actions]=await Promise.all(['baseline','final','expanded','actions'].map(name=>datasets(evidence+'/'+name)));
const states=await Promise.all((await fs.readdir(evidence+'/states')).flatMap(page=>[375,1440].map(width=>read(evidence+'/states/'+page+'/'+width+'/states.json'))));
const itemKey=(page,r)=>JSON.stringify([page,r.section,r.id,r.text]);
const skipped=r=>!r.samples || r.ratio==null;
const below=r=>!skipped(r)&&r.ratio<threshold(r);
const hex=rgb=>rgb?'#'+rgb.map(c=>c.toString(16).padStart(2,'0')).join(''):'';
const tally=rows=>({total:rows.length,measured:rows.filter(r=>!skipped(r)).length,low:rows.filter(below).length,unmeasured:rows.filter(skipped).length});
const carouselStates=await datasets(evidence+'/carousels').catch(()=>[]);
const statesObservations=[
  ...states.map(({row,samples})=>({name:row.name,width:row.size,samples})),
  ...carouselStates
].flatMap(({name,width,samples})=>samples.map(s=>({name,width,state:s.state,rows:s.rows})));
const baselineByViewport=new Map();
for(const page of baseline)for(const r of page.rows)baselineByViewport.set(itemKey(page.name,r)+'|'+page.width,r);
const output=[];
const comparisons=new Map();
const baselineLow=new Map(), finalLow=new Map(), finalMeasured=new Set(), corrected=new Set();
for(const run of baseline){
  for(const r of run.rows){
    const figma=reference(run.name,r),key=itemKey(run.name,r);
    if(figma.paint && !matches(r,figma.paint))comparisons.set(key,figma.paint);
    if(below(r))baselineLow.set(key,true);
  }
}
for(const run of [...final,...expanded,...statesObservations]) {
  for(const r of run.rows){
    const key=itemKey(run.name,r);
    const source=reference(run.name,r);
    const baselineRow=baselineByViewport.get(key+'|'+run.width);
    if(!skipped(r))finalMeasured.add(key);
    if(below(r)){
      const first=finalLow.get(key);
      if(!first||r.ratio<first.ratio)finalLow.set(key,{page:run.name,width:run.width,state:run.state||'default / expanded',...r});
    }
    const different=baselineRow && (baselineRow.color!==r.color || baselineRow.opacity!==r.opacity);
    const status=skipped(r)?'NO PIXEL SAMPLE':below(r)?'BELOW AA':'PASS';
    const notes=[];
    if(different)notes.push('Foreground or opacity corrected');
    if(baselineRow && below(baselineRow) && status==='PASS' && !different)notes.push('Background or overlay corrected');
    if(source.paint&&!matches(r,source.paint))notes.push('Design fill differs');
    if(!source.paint)notes.push('Runtime text or ambiguous mapping');
    output.push([run.name,run.width,run.state||(expanded.includes(run)?'expanded disclosures':'default'),r.section,r.id,r.text,source.paint||'',source.basis,r.color,r.opacity,hex(r.bg),r.ratio??'',threshold(r),status,notes.join(' / ') || '—']);
  }
}
for(const key of baselineLow.keys())if(finalMeasured.has(key)&&!finalLow.has(key))corrected.add(key);
const table=head=>head.join('\t')+'\n';
const quote=value=>String(value).replace(/[\r\n\t]+/g,' ');
await fs.writeFile(reports+'/text-color-observations.tsv',table(['Page','Viewport','State','Section','Figma node','Text','Figma paint','Mapping','Computed text CSS','Ancestor opacity','Background','Contrast','AA minimum','Result','Correction'])+output.map(r=>r.map(quote).join('\t')).join('\n')+'\n');
const methods=['mouse','touch','keyboard'];
const popupActions=(await datasets(evidence+'/map-actions').catch(()=>[])).flat();
await fs.writeFile(reports+'/map-popup-activations.tsv',table(['Map view','Input','Stop','Day','Result'])+
  popupActions.map(r=>[r.expanded?'Expanded':'Inline',r.method,r.stop,r.day,r.result].map(quote).join('\t')).join('\n')+'\n');
const byPage=Object.fromEntries(final.map(run=>[run.name,[]]));
for(const name of Object.keys(byPage)){
  byPage[name]=await Promise.all(methods.map(async method=>{
    const records=await read(evidence+'/actions/'+name+'-'+method+'.json');
    return {method,total:records.length,passed:records.filter(r=>r.result==='pass').length};
  }));
}
const controlsDirectory='reports/final-production-audit/functional';
const controlFiles=(await fs.readdir(controlsDirectory)).filter(name=>/^(desktop|mobile|keyboard)-_.*\.json$/.test(name));
const controls=await Promise.all(controlFiles.map(async file=>{
  const [device,...parts]=file.slice(0,-5).split('-');
  const route=parts.join('-').replaceAll('_','/')||'/';
  return (await read(path.join(controlsDirectory,file))).map(row=>({...row,device,route}));
}));
const controlRows=controls.flat().filter(r=>r.type!=='link');
await fs.writeFile(reports+'/control-observations.tsv',table(['Page','Input','Type','Label','Expected','Observed','Result'])+
  controlRows.map(r=>[r.route,r.device,r.type,r.name,r.expected,r.actual,r.result].map(quote).join('\t')).join('\n')+'\n');

const controlCounts=controls.reduce((counts,rows)=>{
  for(const row of rows.filter(r=>r.type!=='link'))counts[row.type]=(counts[row.type]||0)+1;
  return counts;
},{});
const links=actions.flat();
const linkInstances=new Set();
const navFiles=Object.entries(byPage).flatMap(([page,runs])=>runs.map(({method})=>[page,method]));
const actionOutput=[];
for(const [page,method] of navFiles){
  const rows=await read(evidence+'/actions/'+page+'-'+method+'.json');
  for(const r of rows){
    linkInstances.add(JSON.stringify([page,r.section,r.label,r.href,r.occurrence,r.catalogPage]));
    const observed=r.error||(r.href.startsWith('http')||/^(tel|mailto):/.test(r.href)?'Correct browser handoff':'Reached the expected URL and page target');
    actionOutput.push([page,r.section,r.label,r.href,r.catalogPage||1,method,r.result,observed]);
  }
}
await fs.writeFile(reports+'/link-activations.tsv',table(['Page','Section','Label','Target','Catalog page','Input','Result','Observed action'])+actionOutput.map(r=>r.map(quote).join('\t')).join('\n')+'\n');
const summary={
  pages:Object.fromEntries(Object.keys(byPage).map(name=>[name,{...tally(final.filter(p=>p.name===name).flatMap(p=>p.rows)),links:byPage[name]}])),
  viewports:final.map(run=>({page:run.name,width:run.width,height:run.height,sections:run.doc.sections?.length,overflow:run.doc.w>run.width,issues:run.problems,...tally(run.rows)})),
  distinctMeasured:finalMeasured.size,
  captures:final.length,default:tally(final.flatMap(p=>p.rows)),expanded:tally(expanded.flatMap(p=>p.rows)),states:tally(statesObservations.flatMap(s=>s.rows)),
  stateCaptures:states.reduce((n,s)=>n+s.row.states.length,0),
  stateErrors:states.flatMap(s=>s.row.errors.map(error=>({page:s.row.name,width:s.row.size,error}))),
  baselineMismatchKeys:comparisons.size,baselineLowKeys:baselineLow.size,correctedBaselineKeys:corrected.size,
  baselineLowWithoutFinalSample:[...baselineLow.keys()].filter(k=>!finalMeasured.has(k)).map(k=>JSON.parse(k)),
  finalLow:[...finalLow.values()],matchedObservations:output.filter(r=>r[6]).length,
  exactMatches:output.filter(r=>r[6]&&!r[14].includes('Design fill differs')).length,
  popupLinkActivations:popupActions.length,
  linkInstances:linkInstances.size,linkIdentified:links.length,linkPassed:links.filter(r=>r.result==='pass').length,
  linkNonHttp:links.filter(r=>/^(mailto|tel):/.test(r.href)).length,
  controlCounts,
};
await fs.writeFile(reports+'/audit-summary.json',JSON.stringify(summary,null,2));
console.log(JSON.stringify(summary,null,2));
