const {chromium}=require('C:/Users/secre/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 for(const [name,width,height] of [['desktop',1440,1000],['mobile',390,844],['small-mobile',320,740]]){
  const page=await browser.newPage({viewport:{width,height}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://localhost:3001/',{waitUntil:'networkidle'});await page.locator('.preloader').waitFor({state:'detached',timeout:60000});
  const photos=page.locator('#cerita img');assert.equal(await photos.count(),7);
  for(const img of await photos.all()){
   await img.scrollIntoViewIfNeeded();await img.evaluate(e=>e.decode());
   assert(await img.evaluate(e=>e.complete&&e.naturalWidth>0));
   const ratio=await img.evaluate(e=>({natural:e.naturalWidth/e.naturalHeight,display:e.clientWidth/e.clientHeight}));assert(Math.abs(ratio.natural-ratio.display)<.01);
  }
  await page.locator('#cerita').scrollIntoViewIfNeeded();await page.waitForTimeout(1000);
  if(name!=='small-mobile'){
   await page.locator('#cerita').screenshot({path:`D:/koptum/.playwright-mcp/photos-${name}-section.png`});
   await page.locator('.documentary-feature').screenshot({path:`D:/koptum/.playwright-mcp/photos-${name}-feature.png`});
  }
  await page.getByRole('button',{name:'Buka menu'}).click();await page.waitForTimeout(1000);
  await page.locator('#main-menu').getByRole('link',{name:'Cerita KopTum',exact:true}).click();await page.waitForTimeout(1600);
  assert.equal(await page.getByRole('button',{name:'Buka menu'}).getAttribute('aria-expanded'),'false');
  const bounds=await page.locator('#cerita').boundingBox();assert(Math.abs(bounds.y-88)<20,JSON.stringify(bounds));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth),false);
  assert.deepEqual(errors,[]);console.log(JSON.stringify({name,width,photos:7,uncropped:true,navigation:true,overflow:false,errors}));await page.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
