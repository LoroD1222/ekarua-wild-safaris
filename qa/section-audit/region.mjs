import path from 'node:path';
import sharp from 'sharp';

// Capture only pixels that have actually been painted in the browser viewport.
// Offscreen composited layers can be blank in a single oversized Chromium clip.
export async function captureRegion(page,dir,stem,{start,end,left,right},{parts=true}={}) {
  const overlays=[],files=[];
  const {height}=page.viewportSize();
  let cursor=start,covered=start;
  while(covered<end) {
    const scroll=await page.evaluate(async target=>{
      const nav=document.querySelector('.trip-nav');
      const inset=nav&&getComputedStyle(nav).position==='sticky'?Math.ceil(nav.getBoundingClientRect().height)+18:0;
      scrollTo({top:Math.max(0,target-inset-18),behavior:'instant'});
      await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);
      return Math.round(scrollY);
    },cursor);
    const bottom=Math.min(scroll+height,end);
    if(cursor<scroll||bottom<=covered)throw Error('Unable to cover region at '+cursor);
    const frame=await page.screenshot({animations:'disabled',type:'png',timeout:45_000});
    const clip={left,top:cursor-scroll,width:right-left,height:bottom-cursor};
    const sample=await sharp(frame).extract(clip).png().toBuffer();
    const trim=covered-cursor;
    const unique=trim?await sharp(sample).extract({left:0,top:trim,width:right-left,height:bottom-covered}).png().toBuffer():sample;
    overlays.push({input:unique,left:0,top:covered-start});
    if(parts&&end-start>height*1.2) {
      const file=stem+'-part-'+overlays.length+'.jpg';
      await sharp(sample).jpeg({quality:90}).toFile(path.join(dir,file));files.push(file);
    }
    covered=bottom;
    cursor=bottom-64;
  }
  const file=stem+'.jpg';
  await sharp({create:{width:right-left,height:end-start,channels:3,background:'white'}})
    .composite(overlays).jpeg({quality:90}).toFile(path.join(dir,file));
  return [file,...files];
}
