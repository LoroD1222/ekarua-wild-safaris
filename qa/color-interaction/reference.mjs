import fs from 'node:fs';
const layers=fs.readFileSync(new URL('./figma-layers.ndjson',import.meta.url),'utf8').trim().split('\n').map(line=>JSON.parse(line));
const byId = new Map(layers.map(n=>[n.id,n]));
const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[–—]/g,'-').replace(/\s+/g,' ').trim();
const byText=new Map();
for(const layer of layers)for(const [text,paint] of layer.segments){
  const key=layer.page+'|'+norm(text);
  if(!byText.has(key))byText.set(key,new Set());
  byText.get(key).add(paint);
}
export function reference(page,row){
  const layer=byId.get(row.id);
  const t=norm(row.text);
  if(layer){
    const segments=layer.segments.filter(([s])=>norm(s)===t || (t.length>3 && norm(s).includes(t)));
    const colors=new Set(segments.map(s=>s[1]));
    if(colors.size===1)return {paint:[...colors][0],basis:'node '+layer.id};
  }
  const options=byText.get(page+'|'+t);
  if(options?.size===1)return {paint:[...options][0],basis:'unique fill for matching design text'};
  return {paint:null,basis:'runtime text or ambiguous design layer'};
}
export function rgba(paint){
  if(!paint || !/^#[a-f0-9]{6}(@[\d.]+)?$/.test(paint))return null;
  return [...paint.slice(1,7).match(/../g).map(x=>parseInt(x,16)),Number(paint.split('@')[1]||1)];
}
export function matches(row,paint){
  const a=rgba(paint),b=row.color.match(/[\d.]+/g)?.map(Number);
  return a&&b&&a.slice(0,3).every((v,i)=>v===b[i])&&Math.abs(a[3]-(b[3]??1)*row.opacity)<.003;
}
export const threshold=r=>r.size>=24||(r.weight>=700&&r.size>=18.666)?3:4.5;
