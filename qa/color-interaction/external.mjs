import fs from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
const root='reports/color-interaction-audit/evidence';
const files=(await fs.readdir(root+'/actions')).filter(f=>f.endsWith('.json'));
const lists=await Promise.all(files.map(async f=>JSON.parse(await fs.readFile(root+'/actions/'+f))));
const links=[...new Set(lists.flat().map(x=>x.href).filter(h=>/^https?:/.test(h)))];
const results=[];
await Promise.all(links.map(async url=>{
  try{
    const {stdout}=await promisify(execFile)('curl',['-sS','-I','-L','--max-time','35','-o','/dev/null','-w','%{http_code}\n%{url_effective}',url]);
    const [status,landed]=stdout.split('\n');results.push({url,status:Number(status),landed});
  }catch(e){results.push({url,status:0,error:e.stderr?.trim()||e.message});}
}));
await fs.writeFile(root+'/external.json',JSON.stringify(results.sort((a,b)=>a.url.localeCompare(b.url)),null,2));
console.log(results.map(r=>[r.status,r.url]));
