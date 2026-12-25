import {test,expect} from '@playwright/test';
const routes=['','research/','research/vertebrae-segmentation/','grants/','publications/','publications/anatomical-order/','teaching/','teaching/python-for-data-science/','blog/','blog/one-bellman-update/','cv/'];
for (const width of [360,1440]) test('direct routes, themes and links at '+width,async({page,request,baseURL})=>{
 await page.setViewportSize({width,height:900});
 await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
 const links=new Set<string>(),errors:string[]=[];
 page.on('pageerror',err=>errors.push(err.message));
 for(const path of routes){
  expect((await page.goto(path||'./'))?.status()).toBe(200);
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('#theme-toggle')).toBeVisible();
  for(const theme of ['dark','light']){
   await page.locator('#theme-toggle').focus();await page.keyboard.press('Enter');
   await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  }
  for(const href of await page.locator('a[href]').evaluateAll(as=>as.map(a=>(a as HTMLAnchorElement).href)))if(href.startsWith(baseURL!))links.add(href);
 }
 for(const href of links){
  const response=await request.get(href);expect(response.status(),href).toBe(200);
  const id=new URL(href).hash.slice(1);if(id)expect(await response.text(),href).toContain('id="'+id+'"');
 }
 expect(errors).toEqual([]);
});
test('filters, persistence and award attribution',async({page})=>{
 await page.goto('publications/');await page.getByLabel('Year',{exact:true}).selectOption('2024');
 await page.locator('[name=selected]').selectOption('1');await page.locator('[name=sort]').selectOption('oldest');await page.locator('[name=q]').fill('wearable');
 await expect(page.locator('main .paper-row:visible')).toHaveCount(1);
 await page.reload();await expect(page.locator('main .paper-row:visible')).toHaveCount(1);
 await page.getByRole('button',{name:'Reset'}).click();await expect(page.locator('main .paper-row:visible')).toHaveCount(2);
 await expect(page.locator('#paper-anatomical-order')).toContainText('Example paper recognition');
 await expect(page.locator('#paper-wearable-signals')).not.toContainText('Example paper recognition');
});
test('paper titles and Cite navigate to the paper and its citation',async({page})=>{
 await page.goto('publications/');
 const row=page.locator('#paper-anatomical-order');
 await row.getByRole('heading').getByRole('link').click();
 await expect(page).toHaveURL(/publications\/anatomical-order\/$/);
 await expect(page.getByRole('heading',{name:'Abstract'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Keywords'})).toBeVisible();
 await page.goBack();
 await row.getByRole('link',{name:'Cite'}).click();
 await expect(page).toHaveURL(/anatomical-order\/#cite$/);
 await expect(page.locator('#cite')).toBeInViewport();
});
test('keyboard video and blocked embed fallback',async({page})=>{
 let attempts=0;await page.route(/youtube/,route=>{attempts++;return route.abort()});
 await page.goto('teaching/python-for-data-science/');expect(attempts).toBe(0);
 await expect(page.locator('iframe')).toHaveCount(0);
 await page.getByRole('button',{name:'Load video'}).focus();await page.keyboard.press('Enter');
 await expect(page.locator('iframe')).toHaveAttribute('title',/.+/);await expect.poll(()=>attempts).toBe(1);
 await expect(page.getByRole('link',{name:'Watch on YouTube'})).toBeVisible();
});
test('static content without JavaScript',async({browser,baseURL})=>{
 const ctx=await browser.newContext({javaScriptEnabled:false,baseURL});const page=await ctx.newPage();
 await page.goto('blog/one-bellman-update/');await expect(page.locator('.katex').first()).toBeVisible();
 await page.goto('publications/');await expect(page.getByRole('link',{name:'2025',exact:true})).toBeVisible();
 await page.goto('teaching/python-for-data-science/');await expect(page.getByText('Watch on YouTube')).toBeVisible();
 await ctx.close();
});
test('mobile menu, stored and blocked preferences, print CV',async({page})=>{
 await page.setViewportSize({width:360,height:800});await page.emulateMedia({colorScheme:'light'});
 await page.goto('./');await page.locator('.menu-control').focus();await page.keyboard.press('Enter');
 await expect(page.locator('#main-nav')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('.menu-control')).toBeFocused();
 await page.locator('#theme-toggle').click();await page.goto('cv/');await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 await page.emulateMedia({media:'print'});await expect(page.locator('header')).toBeHidden();await expect(page.locator('main h1')).toBeVisible();
 for(const format of ['A4','Letter'] as const)expect((await page.pdf({format})).length).toBeGreaterThan(3000);
 await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}}));await page.emulateMedia({media:'screen'});await page.reload();await page.locator('#theme-toggle').click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
});

test('homepage contacts and under-review manuscripts',async({page})=>{
 await page.goto('./');
 const contacts=page.getByRole('navigation',{name:'Contact and profiles'});
 await expect(contacts.getByRole('link',{name:'Email'})).toHaveAttribute('href','mailto:ukesh.thapa@acem.edu.np');
 await expect(contacts.getByRole('link',{name:'Google Scholar'})).toHaveAttribute('href','https://scholar.google.com/citations?user=hipEgA0AAAAJ&hl=en');
 await expect(contacts.getByRole('link',{name:'LinkedIn'})).toHaveAttribute('href','https://www.linkedin.com/in/ukesh-t-6037b51b0/');
 await page.goto('publications/#under-review');
 await expect(page.locator('#under-review')).toContainText('Manuscript cleared for listing');
 await expect(page.locator('main')).not.toContainText('Unlisted manuscript fixture');
 await expect(page.locator('main')).toContainText('2 publications');
});
test('reflow at double text size and device theme changes',async({page})=>{
 await page.setViewportSize({width:720,height:900});
 await page.emulateMedia({colorScheme:'light'});
 await page.goto('./');
 await expect(page.locator('#theme-toggle')).toHaveAttribute('aria-pressed','false');
 await page.emulateMedia({colorScheme:'dark'});
 await expect(page.locator('#theme-toggle')).toHaveAttribute('aria-pressed','true');
 for(const path of routes){
   await page.goto(path||'./');
   await page.addStyleTag({content:'html { zoom: 200%; }'});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path).toBe(true);
 }
});

test('Research lists projects and CV downloads the PDF', async ({page}) => {
  await page.goto('research/');
  await expect(page.locator('main')).not.toContainText(/research grants/i);
  const downloading = page.waitForEvent('download');
  await page.getByRole('navigation', {name:'Main navigation'}).getByRole('link', {name:'CV', exact:true}).click();
  expect((await downloading).suggestedFilename()).toBe('Ukesh-Thapa-CV.pdf');
  await expect(page).toHaveURL(/\/research\/$/);
});
