import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const [before, after] = process.argv.slice(2);
if (!before || !after) throw Error('Supply a previous capture cycle and a later capture cycle.');
const root = path.resolve(process.env.AUDIT_OUTPUT || 'reports/section-visual-audit');
const read = cycle => fs.readFile(path.join(root, cycle, 'inventory.json'), 'utf8').then(JSON.parse);
const [older, newer] = await Promise.all([read(before), read(after)]);
const previous = new Map(older.map(row => [row.name + '/' + row.size, row]));
const differences = [];
const missing = [];
let total = 0;
function images(row) {
  return [
    ...row.sections.flatMap(section => section.files.map(file => ({ file, name: section.name, type: file.includes('-part-') ? 'slice' : 'section' }))),
    ...row.states.map(({name, file}) => ({name, file, type:'state'})),
    ...(row.full ? [{ name:'full-page', file:row.full, type:'page' }] : [])
  ];
}
for (const row of newer) {
  const key = row.name + '/' + row.size;
  const old = previous.get(key);
  const oldFiles = new Set(old ? images(old).map(item => item.file) : []);
  for (const item of images(row)) {
    const file = path.join(key, item.file);
    if (!oldFiles.delete(item.file)) { missing.push({ file, absentFrom:before }); continue; }
    total++;
    const [left,right] = await Promise.all([before,after].map(cycle => fs.readFile(path.join(root,cycle,file))));
    if (left.equals(right)) continue;
    const [a,b] = await Promise.all([left,right].map(buffer=>sharp(buffer).metadata()));
    const sampleHeight = Math.min(1600, Math.max(1, Math.round(256*b.height/b.width)));
    const [x,y] = await Promise.all([left,right].map(buffer =>
      sharp(buffer).resize(256,sampleHeight,{fit:'fill'}).removeAlpha().raw().toBuffer()));
    let changed = 0;
    for(let i=0;i<x.length;i+=3) {
      if(Math.max(Math.abs(x[i]-y[i]),Math.abs(x[i+1]-y[i+1]),Math.abs(x[i+2]-y[i+2])) > 28) changed++;
    }
    differences.push({file,type:item.type,oldSize:[a.width,a.height],newSize:[b.width,b.height],changedPercent:+(300*changed/x.length).toFixed(3)});
  }
  for (const file of oldFiles) missing.push({ file:path.join(key,file), absentFrom:after });
  previous.delete(key);
}
for (const key of previous.keys()) missing.push({routeViewport:key,absentFrom:after});
const report = { before, after, compared:total, byteIdentical:total-differences.length, differences, missing };
await fs.writeFile(path.join(root,after,'comparison-with-'+before+'.json'), JSON.stringify(report,null,2)+'\n');
console.log({ compared:total, byteIdentical:report.byteIdentical, changed:differences.length, unpaired:missing.length });
