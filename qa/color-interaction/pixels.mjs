export function readRuns(sections) {
  const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const rows = [];
  const dialog=document.querySelector('dialog[open]');
  const overlays=Array.from(document.querySelectorAll('.mobile-menu[open] > nav,.safari-menu[open] .safari-options,.trip-nav,.leaflet-popup')).filter(el=>el.checkVisibility());
  function covered(el,rect){
    return overlays.filter(other=>!other.contains(el)).map(other=>other.getBoundingClientRect())
      .filter(r=>r.right>rect.left && r.left<rect.right && r.bottom>rect.top && r.top<rect.bottom)
      .map(r=>[r.left,r.top,r.right,r.bottom]);
  }
  let node, ordinal = 0;
  while ((node = walker.nextNode())) {
    const text = node.textContent.trim().replace(/\s+/g,' ');
    const el = node.parentElement;
    if (!text || !el || (dialog && !dialog.contains(el)) || el.closest('script,style,option,noscript,input,textarea,.sr-only,[hidden],[aria-hidden=true]') || !el.checkVisibility({checkVisibilityCSS:true,checkOpacity:true})) continue;
    const rect = el.getBoundingClientRect();
    const key = ++ordinal;
    if (!rect.width || !rect.height || rect.bottom<0 || rect.top>innerHeight) continue;
    const range=document.createRange(); range.selectNodeContents(node);
    const boxes=[];
    for(const r of range.getClientRects()) {
      const x=Math.max(0,r.x), y=Math.max(0,r.y), right=Math.min(innerWidth,r.right), bottom=Math.min(innerHeight,r.bottom);
      if(right-x<2 || bottom-y<2)continue;
      const hit=document.elementsFromPoint((x+right)/2,(y+bottom)/2);
      const top=hit.find(e=>getComputedStyle(e).pointerEvents!=='none');
      if(top && !(el.contains(top)||top.contains(el)))continue;
      boxes.push([Math.ceil(x),Math.ceil(y),Math.floor(right),Math.floor(bottom)]);
    }
    if(!boxes.length) continue;
    let opacity=1;
    for(let a=el;a;a=a.parentElement)opacity*=Number(getComputedStyle(a).opacity);
    const s=getComputedStyle(el);
    const section=sections.slice().reverse().find(item=>el.closest(item.selector))?.name || 'shared';
    const parent=el.closest('[data-node-id]');
    rows.push({key,text,id:parent?.getAttribute('data-node-id')||'',section,tag:el.tagName,color:s.color,opacity,size:parseFloat(s.fontSize)*(el.currentCSSZoom || 1),weight:Number(s.fontWeight),covered:covered(el,rect),boxes});
  }
  // Native select values paint separately from the hidden option DOM nodes.
  for(const [i,el] of Array.from(document.querySelectorAll('select')).entries()){
    const r=el.getBoundingClientRect(),s=getComputedStyle(el);
    if((dialog&&!dialog.contains(el))||!r.width||r.top<0||r.bottom>innerHeight)continue;
    rows.push({key:100000+i,text:el.selectedOptions[0]?.text||'',id:'',section:'filters / sort',tag:'SELECT',color:s.color,opacity:1,size:parseFloat(s.fontSize),weight:Number(s.fontWeight),covered:covered(el,r),boxes:[[Math.max(0,Math.ceil(r.left)),Math.ceil(r.top),Math.min(innerWidth,Math.floor(r.right)-12),Math.floor(r.bottom)]]});
  }
  if(dialog) for(const [i,el] of Array.from(dialog.querySelectorAll('input,textarea')).entries()){
    const placeholder=!el.value && el.placeholder;
    if(!el.checkVisibility()||(!el.value&&!placeholder))continue;
    const r=el.getBoundingClientRect(),s=getComputedStyle(el,placeholder?'::placeholder':null);
    const left=Math.max(0,Math.ceil(r.left+8)),right=Math.min(innerWidth,Math.floor(r.right-8));
    const top=Math.max(0,Math.ceil(r.top+6)),bottom=Math.min(innerHeight,Math.floor(r.bottom-6));
    if(right<=left||bottom<=top)continue;
    rows.push({key:200000+i,text:el.value||placeholder,id:'',section:'inquiry form',tag:el.tagName,color:s.color,opacity:Number(s.opacity),size:parseFloat(s.fontSize),weight:Number(s.fontWeight),boxes:[[left,top,right,bottom]]});
  }
  return rows;
}
const linear = Array.from({length:256},(_,v)=>v/255<=.04045?v/255/12.92:((v/255+.055)/1.055)**2.4);
const lum = ([r,g,b])=>.2126*linear[r]+.7152*linear[g]+.0722*linear[b];
export function measure(row, before, background, width, channels) {
  const color = row.color.match(/[\d.]+/g)?.map(Number);
  if(!color || color.length<3)return;
  const alpha=(color[3]??1)*row.opacity;
  for(const [x0,y0,x1,y1] of row.boxes)for(let y=y0;y<y1;y+=2)for(let x=x0;x<x1;x+=2){
    if(row.covered?.some(([l,t,r,b])=>x>=l&&x<r&&y>=t&&y<b))continue;
    const k=(y*width+x)*channels;
    const b=[background[k],background[k+1],background[k+2]];
    if(Math.max(...b.map((v,i)=>Math.abs(v-before[k+i])))<5)continue;
    const fg=b.map((v,i)=>Math.round(alpha*color[i]+(1-alpha)*v));
    // Exclude differences unrelated to the foreground, e.g. a tile finishing its load.
    if(!fg.some((v,i)=>(v-b[i])*(before[k+i]-b[i])>0))continue;
    const l=lum(b),f=lum(fg),ratio=(Math.max(l,f)+.05)/(Math.min(l,f)+.05);
    if(row.ratio==null||ratio<row.ratio){row.ratio=ratio;row.bg=b;}
    row.samples++;
  }
}
