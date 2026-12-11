import { test, expect, type Page, type Locator } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pages, tripPath } from '../app/site';
import { itineraries } from '../content/itineraries';

test.use({trace:'off'});

const output = process.env.COLOR_OUTPUT || 'reports/color-interaction-audit/evidence/actions';
const sizes = [[320,568],[375,812],[430,932],[768,1024],[1024,1366],[1366,768],[1440,900],[1920,1080]];
const paths = pages.map(p => p.path);
const slug = (url: string) => url === '/' ? 'home' : url === tripPath ? 'itinerary' : url.slice(1);
type Method = 'touch' | 'keyboard' | 'mouse';
async function activate(control: Locator, method: Method) {
  if (method === 'keyboard') { await control.focus(); await control.press('Enter',{noWaitAfter:true}); }
  else if (method === 'touch') await control.tap();
  else await control.click({noWaitAfter:true});
}
async function scanLinks(page: Page) {
  return page.evaluate(() => {
    const opened = Array.from(document.querySelectorAll('details:not([open])'));
    opened.forEach(el => el.setAttribute('open',''));
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href]')).filter(a =>
      a.checkVisibility({checkVisibilityCSS:true}) && a.getClientRects().length && !a.closest('.leaflet-container, dialog'));
    const inventory = links.map(a => {
      const same = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href]')).filter(link => link.getAttribute('href') === a.getAttribute('href'));
      return { occurrence: same.indexOf(a), label: a.getAttribute('aria-label') || a.textContent?.trim().replace(/\s+/g,' ') || a.title,
        href: a.getAttribute('href')!, section: a.closest('header,footer,section')?.getAttribute('data-name') || a.closest('header,footer,section')?.tagName || 'Hero' };
    });
    opened.forEach(el => el.removeAttribute('open'));
    return inventory;
  });
}
for (const method of ['mouse','touch','keyboard'] as const) {
  test.describe(method+' link activation', () => {
    test.use({ hasTouch:method==='touch', reducedMotion:'reduce', viewport:method==='touch'?{width:375,height:812}:{width:1440,height:900} });
    for (const route of paths) test(slug(route)+' reaches each link destination',async({page})=>{
      test.setTimeout(600_000);
      page.setDefaultTimeout(12_000);
      page.setDefaultNavigationTimeout(30_000);
      const origin=new URL(test.info().project.use.baseURL!).origin;
      const start=origin+route;
      await page.goto(start);
      await expect(page.locator('.site-header')).toHaveAttribute('data-ready','true',{timeout:20_000});
      const inventory=(await scanLinks(page)).map(item=>({...item,catalogPage:1}));
      if(route==='/safaris'){
        const seen=new Set(inventory.map(item=>item.href));
        const pagination=page.getByRole('button',{name:/^Page [0-9]+$/});
        const total=await pagination.count();
        for(let n=2;n<=total;n++){
          await activate(page.getByRole('button',{name:'Page '+n,exact:true}),method);
          const hrefs=new Set(await page.locator('.catalog-grid a').evaluateAll(nodes=>nodes.map(el=>el.getAttribute('href'))));
          for(const item of await scanLinks(page))if(hrefs.has(item.href)&&!seen.has(item.href)){
            inventory.push({...item,catalogPage:n});seen.add(item.href);
          }
        }
        await activate(page.getByRole('button',{name:'Page 1',exact:true}),method);
      }
      const results: (typeof inventory[number] & {method: Method; result: string; error: string})[]=[];
      for (const item of inventory) {
        let error='';
        try {
          if(page.url()!==start || results.at(-1)?.error){
            await page.goto('about:blank');
            await page.goto(start,{waitUntil:'domcontentloaded'});
          }
          await expect(page.locator('.site-header')).toHaveAttribute('data-ready','true',{timeout:20_000});
          if(item.catalogPage>1)await activate(page.getByRole('button',{name:'Page '+item.catalogPage,exact:true}),method);
          const a=page.locator('a[href='+JSON.stringify(item.href)+']').nth(item.occurrence);
          await expect(a).toHaveAttribute('href', item.href,{timeout:4000});
          await a.evaluate(el=>{
            document.querySelectorAll<HTMLDetailsElement>('.site-header details[open]').forEach(d=>{if(!d.contains(el))d.open=false});
            for(let p=el.parentElement;p;p=p.parentElement)if(p instanceof HTMLDetailsElement)p.open=true;
            el.scrollIntoView({behavior:'instant',block:'center',inline:'nearest'});
          });
          if(await a.evaluate(el=>el.matches('.skip-link')))await a.focus();
          const target=new URL(item.href,start);
          if(item.label.includes('Big experiences in a single day'))expect(target.searchParams.get('type')).toBe('Day trips');
          if(item.label==='Southern Circuit')expect(target.searchParams.get('type')).toBe('Southern Circuit');
          const handoff=target.origin!==origin || !['https:','http:'].includes(target.protocol);
          if(handoff){
            // Observe the actual activation without opening a mail client or placing a call.
            await a.evaluate(el=>{el.removeAttribute('data-handed-off');el.addEventListener('click',e=>{e.preventDefault();el.setAttribute('data-handed-off',el.getAttribute('href')!)},{once:true})});
            await activate(a,method);
            await expect(a).toHaveAttribute('data-handed-off',item.href);
          } else {
            await activate(a,method);
            await expect(page).toHaveURL(target.href,{timeout:20_000});
            if(target.hash) {
              const landing=page.locator('[id='+JSON.stringify(decodeURIComponent(target.hash.slice(1)))+']');
              if(target.hash==='#inquiry')await expect(page.locator('.inquiry-dialog')).toBeVisible();
              else await expect(landing).toHaveCount(1);
            } else await expect(page.locator('main h1').first()).toBeVisible();
          }
        } catch(e) {error=String(e).replace(/\x1b\[[0-9;]*m/g,'').slice(0,2500); console.error(slug(route),method,item.label.slice(0,36),item.href,error.slice(0,100));}
        results.push({...item,method,result:error?'fail':'pass',error});
      }
      await fs.mkdir(output,{recursive:true});
      await fs.writeFile(path.join(output,slug(route)+'-'+method+'.json'),JSON.stringify(results));
      expect(results.filter(r=>r.error)).toEqual([]);
    });
  });
}

for(const [width,height] of sizes) test('color, focus, touch targets and disclosures at '+width, async({browser,baseURL})=>{
  test.setTimeout(120_000);
  const ctx=await browser.newContext({baseURL,viewport:{width,height},hasTouch:width<=1024,reducedMotion:'reduce'});
  const page=await ctx.newPage(),method:Method=width<=1024?'touch':'keyboard';
  const dir=path.join(output,'states',String(width));
  await fs.mkdir(dir,{recursive:true});
  try{
    for(const url of paths){
      await page.goto(url); await expect(page.locator('.site-header')).toHaveAttribute('data-ready','true',{timeout:20_000});
      const mobile = width < 1200;
      const nav = page.getByRole('navigation', { name: mobile ? 'Mobile navigation' : 'Main navigation' });
      const go = nav.getByRole('link', { name: mobile ? 'Safaris' : 'All safaris', exact: true });
      const item = mobile ? page.locator('.mobile-menu > summary') : nav.locator('summary');
      await page.keyboard.press('Tab'); await item.focus();
      await expect(item).toBeFocused();
      expect(await item.evaluate(e=>getComputedStyle(e).outlineStyle)).toBe('solid');
      if(url==='/') await page.screenshot({path:path.join(dir,'focus.jpg')});
      await activate(item,method);
      await expect(go).toBeVisible();
      await expect(go).toHaveAttribute('href', '/safaris');
      await expect(nav.getByRole('link', { name: 'Kilimanjaro', exact: true })).toHaveAttribute('href', '/climbing');
      await expect(nav.locator('details')).toHaveCount(mobile ? 0 : 1);
      expect((await go.boundingBox())!.height).toBeGreaterThanOrEqual(24);
      if (mobile && url === '/') await page.screenshot({path:path.join(dir,'menu-open.jpg')});
      await page.keyboard.press('Escape');
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const cta=page.locator('.site-plan').first(); if(await cta.isVisible()){
        await expect(cta).toHaveCSS('color','rgb(255, 255, 255)');
        await expect(cta).toHaveCSS('background-color','rgb(254, 142, 1)');
      }
      for (const accent of await page.locator('[data-name="Heading/Script title"] [style*="--accent-heading"]:visible').all()) {
        await expect(accent).toHaveCSS('color', 'rgb(254, 142, 1)');
      }
      if (url === '/') {
        await expect(page.locator('#experiences h2 span').getByText('experience', { exact: true })).toHaveCSS('color', 'rgb(254, 142, 1)');
        await expect(page.locator('#popular h2 span').getByText('safaris', { exact: true })).toHaveCSS('color', 'rgb(254, 142, 1)');
      }
      const labels = page.locator('.stage :is([class~="bg-[#fe8e01]"], [data-name="Best for"]) > p:visible');
      for (const label of await labels.all()) {
        await expect(label).toHaveCSS('color', 'rgb(255, 255, 255)');
      }
    }
    await page.goto('/safaris');
    await activate(page.getByRole('button',{name:'Great Migration',exact:true}),method);
    const migrationTrips = itineraries.filter(trip =>
      trip.category === 'Great Migration' || trip.alsoListedUnder?.some(category => category === 'Great Migration'));
    await expect(page.getByRole('status')).toHaveText(`Showing ${migrationTrips.length} itineraries`);
    await page.goto(tripPath);
    const day=page.locator('#trip-day-2');await activate(day.locator('summary'),method);
    await expect(day).toHaveAttribute('open','');
    await day.screenshot({path:path.join(dir,'day-open.jpg')});
    await activate(day.locator('summary'),method);await expect(day).not.toHaveAttribute('open','');
    await page.goto('/#inquiry'); const form=page.locator('.inquiry-dialog');
    await activate(form.getByRole('button',{name:'Send inquiry'}),method);
    await expect(form.getByLabel('Your name')).toBeFocused();
    await expect(form.locator('input[name=name]:invalid')).toHaveCount(1);
    await page.screenshot({path:path.join(dir,'invalid.jpg')});
    await page.keyboard.press('Escape');await expect(form).not.toBeVisible();
    await page.emulateMedia({ contrast: 'more' });
    const cta=page.locator('.site-plan').first();
    if(await cta.isVisible()) {
      await expect(cta).toHaveCSS('background-color','rgb(175, 80, 0)');
      await expect(cta).toHaveCSS('color','rgb(255, 255, 255)');
    }
  }finally{await ctx.close();}
});

test('inquiry preserves a retry key for the same message and changes it for edited details',async ({page})=>{
  const keys:string[]=[];
  await page.route('**/api/inquiry',async route=>{
    keys.push(route.request().headers()['idempotency-key']);
    await route.fulfill({status:503,json:{message:'Retry the inquiry'}});
  });
  await page.goto('/#inquiry');
  const form=page.locator('.inquiry-dialog');
  await form.getByLabel('Your name').fill('Audit visitor');
  await form.getByLabel('Email').fill('qa@example.com');
  await form.getByLabel('Tell us about your trip').fill('A controlled inquiry for a test.');
  for(let attempt=0;attempt<3;attempt++){
    if(attempt===2)await form.getByLabel('Tell us about your trip').fill('A changed, controlled itinerary inquiry.');
    await form.getByRole('button',{name:'Send inquiry'}).click();
    await expect.poll(()=>keys.length).toBe(attempt+1);
    await expect(form.locator('form')).toHaveAttribute('aria-busy','false');
  }
  expect(keys[0]).toMatch(/^[0-9a-f-]{36}$/);expect(keys[1]).toBe(keys[0]);expect(keys[2]).not.toBe(keys[0]);
});

test('horizontal touch swipes advance and return in the itinerary gallery',async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,viewport:{width:375,height:812},hasTouch:true,reducedMotion:'reduce'});
  try{
    const page=await context.newPage();await page.goto(tripPath);
    await page.locator('#overview .photo-trigger').first().tap();
    const gallery=page.locator('dialog.lightbox[open]');
    const count=gallery.locator('[aria-live]'),original=await count.textContent();
    const box=(await gallery.locator('img').boundingBox())!;
    const session=await context.newCDPSession(page);
    async function swipe(from:number,to:number){
      const y=box.y+box.height/2;
      await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:from,y}]});
      await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:to,y}]});
      await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    }
    await swipe(box.x+box.width*.75,box.x+box.width*.25);await expect(count).not.toHaveText(original!);
    await swipe(box.x+box.width*.25,box.x+box.width*.75);await expect(count).toHaveText(original!);
  }finally{await context.close();}
});

test('map day links use brand colors and honor increased contrast in both map views',async({page})=>{
  await page.goto(tripPath);
  const map=page.locator('.route-map');
  await map.scrollIntoViewIfNeeded();
  for(const expanded of [false,true]){
    if(expanded)await map.getByRole('button',{name:'Expand map'}).click();
    const canvas=expanded?page.getByRole('region',{name:'Expanded safari route map'}):map.getByRole('region',{name:'Interactive safari route map'});
    await canvas.getByRole('button',{name:/^\d+\. Northern Serengeti,/}).click();
    const day=page.getByRole('link',{name:expanded?'View itinerary day 3':'View day 3',exact:true});
    await expect(day).toHaveCSS('color','rgb(255, 255, 255)');
    await expect(day).toHaveCSS('background-color','rgb(254, 142, 1)');
    await page.emulateMedia({ contrast: 'more' });
    const ratio=await day.evaluate(el=>{
      const luminance=(css:string)=>{
        const [r,g,b]=css.match(/[\d.]+/g)!.map(n=>Number(n)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
        return .2126*r+.7152*g+.0722*b;
      };
      const s=getComputedStyle(el),a=luminance(s.color),b=luminance(s.backgroundColor);
      return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    });
    expect(ratio).toBeGreaterThanOrEqual(4.5);
    await page.emulateMedia({ contrast: 'no-preference' });
  }
});

test('Zanzibar photo blend and trip link fit on mobile and tablet', async ({ page }) => {
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 1024 });
    await page.goto('/zanzibar');
    const section = page.locator('[data-name="Section/Safari + beach"]');
    const photos = section.locator('[data-name="Photo blend"]');
    await expect(photos.locator('img')).toHaveCount(2);
    const banner = (await photos.boundingBox())!;
    const trip = section.getByRole('link', { name: 'View the trip' });
    await expect(trip).toHaveAttribute('href', '/safaris/12-days-northern-tanzania-safari-and-zanzibar');
    const button = (await trip.boundingBox())!;
    expect(button.x).toBeGreaterThan(banner.x);
    expect(button.x + button.width).toBeLessThan(banner.x + banner.width);
    expect(button.y + button.height).toBeLessThan(banner.y + banner.height);
  }
});
