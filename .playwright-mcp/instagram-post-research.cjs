const {chromium}=require('C:/Users/secre/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright');
const fs=require('fs');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true}); const p=await b.newPage({viewport:{width:1200,height:1000}});
 const profile=JSON.parse(fs.readFileSync('D:/koptum/.playwright-mcp/tuamuda-instagram-observations.json','utf8'));
 const results=[];
 for(const [i,link] of profile.links.filter(x=>/\/p\//.test(x.url)).slice(0,3).entries()){
 await p.goto(link.url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(3500);
 const data={url:p.url(),text:await p.locator('body').innerText(),meta:await p.locator('meta[property="og:description"]').getAttribute('content').catch(()=>null),images:await p.locator('img').evaluateAll(es=>es.map(e=>({alt:e.alt,src:e.src})))};results.push(data); console.log('POST',JSON.stringify(data));
 }
 const refs=[profile.images[0],...profile.images.filter(x=>x.alt.startsWith('Photo by')).slice(0,3)];
 for(const [i,img] of refs.entries()){
 await p.goto(img.src,{waitUntil:'load'});
 await p.locator('img').screenshot({path:`D:/koptum/.playwright-mcp/tuamuda-brand-${i}.png`});
 const colors=await p.evaluate(()=>{const img=document.querySelector('img');const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const ctx=c.getContext('2d');ctx.drawImage(img,0,0);const d=ctx.getImageData(0,0,c.width,c.height).data;const h={};for(let k=0;k<d.length;k+=4){const key=[d[k],d[k+1],d[k+2]].map(v=>Math.round(v/8)*8).join(',');h[key]=(h[key]||0)+1;}return Object.entries(h).sort((a,b)=>b[1]-a[1]).slice(0,12)}); console.log('COLORS',i,JSON.stringify(colors));
 }
 fs.writeFileSync('D:/koptum/.playwright-mcp/tuamuda-post-observations.json',JSON.stringify(results,null,2));await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
