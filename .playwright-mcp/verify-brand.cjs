const {chromium}=require('C:/Users/secre/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 for(const [name,width,height] of [['desktop',1440,900],['mobile',390,844]]){
  const page=await browser.newPage({viewport:{width,height}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://localhost:3001/',{waitUntil:'networkidle'});
  await page.locator('.preloader').waitFor({state:'detached',timeout:60000});
  await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(1200);
  assert.match(await page.title(),/Kopi Lintas Generasi/);
  const text=await page.locator('body').innerText();
  assert.doesNotMatch(text,/Jakarta|2022|Happy Customers|Cups Served|hello@koptum|812 3456/);
  assert.match(text,/Bukittinggi–Pasaman/);assert.match(text,/07.20–12.40/);
  const brokenAnchors=await page.locator('a[href^="#"]').evaluateAll(as=>as.filter(a=>a.hash&&!document.getElementById(a.hash.slice(1))).map(a=>a.hash));assert.deepEqual(brokenAnchors,[]);
  await page.screenshot({path:`D:/koptum/.playwright-mcp/brand-${name}-hero.png`});
  await page.getByRole('button',{name:'Buka menu'}).click();await page.waitForTimeout(1000);
  await page.screenshot({path:`D:/koptum/.playwright-mcp/brand-${name}-menu.png`});
  await page.locator('#main-menu').getByRole('link',{name:'Pilihan rasa',exact:true}).click();await page.waitForTimeout(1800);
  assert.equal(await page.getByRole('button',{name:'Buka menu'}).getAttribute('aria-expanded'),'false');
  for(const id of ['about','bento','cta']){await page.locator(`#${id}`).scrollIntoViewIfNeeded();await page.waitForTimeout(1300);await page.screenshot({path:`D:/koptum/.playwright-mcp/brand-${name}-${id}.png`});}
  await page.locator('footer').scrollIntoViewIfNeeded();await page.waitForTimeout(700);
  await page.screenshot({path:`D:/koptum/.playwright-mcp/brand-${name}-footer.png`});
  const images=await page.locator('img').evaluateAll(es=>es.map(e=>({src:e.currentSrc,ok:e.complete&&e.naturalWidth>0})));assert(images.every(i=>i.ok),JSON.stringify(images));
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);assert.equal(overflow,false);
  assert.deepEqual(errors,[]);console.log(JSON.stringify({name,width,title:await page.title(),images:images.length,overflow,errors}));await page.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
