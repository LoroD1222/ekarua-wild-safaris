import path from 'node:path';
import { captureRegion } from './region.mjs';
import { expect } from '@playwright/test';

export async function captureStates(page,row,dir,onState) {
  const mobile=page.viewportSize().width<600;
  const button=(name)=>page.getByRole('button',{name,exact:true});
  const snap=async(name,locator)=>{
    await page.evaluate(async()=>{
      await document.fonts.ready;
      const images=[...document.images].filter(i=>i.getBoundingClientRect().width);
      images.forEach(i=>{i.loading='eager';});
      await Promise.all(images.map(i=>i.decode().catch(()=>{})));
      await new Promise(requestAnimationFrame);
    });
    if(onState)await onState(name);
    const file='state-'+name+'-'+row.size+'.jpg';
    if(locator) {
      const box=await locator.evaluate(el=>{
        const r=el.getBoundingClientRect();
        return {start:Math.floor(r.top+scrollY),end:Math.ceil(r.bottom+scrollY),left:Math.max(0,Math.floor(r.left)),right:Math.min(innerWidth,Math.ceil(r.right))};
      });
      await captureRegion(page,dir,file.slice(0,-4),box,{parts:false});
    } else await page.screenshot({path:path.join(dir,file),type:'jpeg',quality:90,animations:'disabled'});
    row.states.push({name,file});
  };
  const run=async(label,task)=>{
    try {await task();}catch(e){row.errors.push('State '+label+': '+e.message);}
  };
  const top=()=>page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
  if(row.name==='home') {
    await run('navigation',async()=>{
      await top();await snap('nav-closed');
      const toggle=page.locator(mobile?'.mobile-menu > summary':'.desktop-nav .safari-menu > summary');
      await page.keyboard.press('Tab');await toggle.focus();await snap('nav-keyboard-focus');
      if(mobile){await toggle.click();await snap('mobile-menu-open');}
      const nav=page.locator(mobile?'.mobile-menu':'.desktop-nav');
      const submenu=nav.locator('.safari-menu > summary');
      await submenu.click();await snap('safaris-dropdown-open');
      await page.keyboard.press('Escape');
      const mountains=nav.locator('.mountain-menu > summary');
      await mountains.click();await expect(mountains.locator('..')).toHaveAttribute('open','');
      await snap('kilimanjaro-dropdown-open');
      await page.keyboard.press('Escape');if(mobile)await page.keyboard.press('Escape');
      if(!mobile){await page.locator('.site-header .site-plan').hover();await snap('plan-hover');}
    });
    for(const id of ['experiences','popular'])await run(id,async()=>{
      const section=page.locator('#'+id);
      const viewport=section.locator('.carousel-viewport');
      const next=section.getByRole('button',{name:'Next slide'});
      if(await next.isDisabled()){
        await expect.poll(()=>viewport.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2);
        await snap(id+'-all-visible',viewport);return;
      }
      await next.click();
      await expect.poll(()=>viewport.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
      await snap(id+'-next',viewport);
    });
    await run('FAQ',async()=>{
      const details=page.locator('.faq-item').first();
      await details.locator('summary').click();await expect(details).not.toHaveAttribute('open','');await snap('faq-closed',details);
      await details.locator('summary').click();await expect(details).toHaveAttribute('open','');await snap('faq-open',details);
    });
    await run('inquiry',async()=>{
      await page.goto(new URL('/#inquiry',page.url()).href);
      const dialog=page.locator('.inquiry-dialog');
      await expect(dialog).toBeVisible();await snap('inquiry-empty');
      await button('Send inquiry').click();
      await expect(dialog.locator('input:invalid').first()).toBeFocused();await snap('inquiry-validation');
      await dialog.getByLabel('Your name').fill('Audit Visitor');
      await dialog.getByLabel('Email').fill('audit@example.com');
      await dialog.getByLabel('Tell us about your trip').fill('A private safari for two people.');
      await snap('inquiry-filled');
      row.mockingInquiry=true;
      let pending;
      await page.route('**/api/inquiry',route=>{pending=route;});
      await button('Send inquiry').click();await expect(button('Sending…')).toBeDisabled();await snap('inquiry-loading');
      await expect.poll(()=>Boolean(pending)).toBe(true);
      await pending.fulfill({status:503,json:{message:'Service unavailable'}});await expect(dialog.getByRole('status')).toHaveText('Service unavailable');await snap('inquiry-error');
      pending=undefined;await button('Send inquiry').click();
      await expect.poll(()=>Boolean(pending)).toBe(true);await pending.fulfill({json:{message:'Your inquiry was sent.'}});
      await expect(dialog.getByRole('status')).toHaveText('Your inquiry was sent.');await snap('inquiry-success');
    });
  }
  if(row.name==='safaris')await run('filters',async()=>{
    await button('Great Migration').click();await expect(page.getByRole('status')).toHaveText('Showing 6 itineraries');
    await snap('migration-filter',page.locator('section:has(> form)'));
    await button('Day trips').click();
    await page.getByLabel('Duration', {exact:true}).selectOption('8+ days');
    await button('Search').click();await expect(page.getByRole('status')).toHaveText('Showing 0 itineraries');
    await snap('empty-filter',page.locator('section:has(> form)'));
  });
  if(row.name==='reviews')await run('review-tab',async()=>{
    await page.locator('.photo-trigger').first().click();
    await expect(page.locator('dialog.lightbox[open]')).toBeVisible();await snap('guest-photo');
    await page.keyboard.press('Escape');
    await button('Honeymoon').click();await expect(page.locator('.catalog-grid > div')).toHaveCount(1);
    await snap('honeymoon-reviews',page.locator('section:has(> .review-filters)'));
  });
  if(row.name==='itinerary'){
    await run('gallery',async()=>{
      await page.locator('#overview .photo-trigger').first().click();
      const dialog=page.locator('dialog.lightbox[open]');await expect(dialog).toBeVisible();await snap('gallery-open');
      await dialog.getByRole('button',{name:'Next photo'}).click();await snap('gallery-next');
      await page.keyboard.press('Escape');
    });
    await run('map',async()=>{
      const map=page.locator('.route-map');
      await map.scrollIntoViewIfNeeded();
      await map.locator('.route-map-canvas[data-ready=true]').first().waitFor();
      await map.getByRole('button',{name:/3\. Northern Serengeti/}).click();
      const popup=map.locator('.leaflet-popup');
      await expect(popup).toBeVisible();
      // Leaflet pans a popup into view using JavaScript, independently of CSS reduced motion.
      await popup.evaluate(element=>new Promise((resolve,reject)=>{
        const deadline=performance.now()+5000;
        let last='',steady=0;
        function sample() {
          if(!element.isConnected||performance.now()>deadline) {reject(Error('Map popup did not settle'));return;}
          const {x,y}=element.getBoundingClientRect();
          const position=x+','+y;
          steady=position===last?steady+1:0;
          last=position;
          if(steady>=8) resolve(); else requestAnimationFrame(sample);
        }
        requestAnimationFrame(sample);
      }));
      await snap('selected-stop',map);
      await button('Expand map').click();
      try {
        await page.waitForFunction(()=>{
          const canvas=document.querySelector('dialog[open] .route-map-canvas');
          if(!canvas) return false;
          const box=canvas.getBoundingClientRect();
          const tiles=[...canvas.querySelectorAll('.leaflet-tile')].filter(tile=>{
            const r=tile.getBoundingClientRect();
            return r.right>box.left && r.left<box.right && r.bottom>box.top && r.top<box.bottom;
          });
          return tiles.length>0 && tiles.every(image=>image.complete&&image.naturalWidth);
        },undefined,{timeout:60_000});
        await snap('expanded-map');
      } finally {await page.keyboard.press('Escape');}
    });
    await run('day controls',async()=>{
      await button('Expand all days').click();
      await expect(page.locator('.trip-day[open]')).toHaveCount(7);
      for(const day of [1,2,3,4,5,6,7]) {
        const item=page.locator('#trip-day-'+day);
        await item.evaluate(e=>window.scrollTo({top:e.getBoundingClientRect().top+scrollY-170,behavior:'instant'}));
        await snap('day-'+day+'-open',item);
      }
      await button('Collapse all days').click();await expect(page.locator('.trip-day[open]')).toHaveCount(0);
      await snap('days-collapsed',page.locator('#trip-timeline'));
      await page.locator('.trip-nav a[href="#included"]').click();
      await expect(page).toHaveURL(/#included$/);await expect(page.locator('.trip-nav a[href="#included"]')).toHaveAttribute('aria-current','location');
      await snap('sticky-nav-included');
    });
  }
}
