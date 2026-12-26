// Browser smoke tests for the NASAB case, career timeline and résumé links.
const {chromium} = require('playwright');
const {spawn} = require('node:child_process');
const {strict: assert} = require('node:assert');
const port=8767;const url=`http://127.0.0.1:${port}/`;
const server=spawn('python',['-m','http.server',String(port),'--bind','127.0.0.1','--directory','_site'],{stdio:'ignore'});
(async()=>{let browser;try{
 await new Promise((r)=>setTimeout(r,350));
 browser=await chromium.launch({...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}),headless:true,args:['--no-sandbox']});
 let combinations=0;const errors=[];
 for(const width of [320,390,768,1440])for(const lang of ['ar','en'])for(const theme of ['dark','light']){
 const context=await browser.newContext({viewport:{width,height:844},reducedMotion:'reduce'});const page=await context.newPage();
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('response',r=>{if(r.url().startsWith(url)&&r.status()>=400)errors.push(r.status()+' '+r.url())});
 await page.goto(url); await page.waitForSelector('.ridge .stops button');
 if(await page.locator('html').getAttribute('lang')!==lang)await page.locator('#languageSwitch').click();
 if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('#themeToggle').click();
 await page.locator('#nasab-feature').scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>document.querySelector('.nasab-art img').naturalWidth>0);
 assert.equal(await page.locator('html').getAttribute('dir'),lang==='ar'?'rtl':'ltr');
 assert.equal(await page.locator('.nasab-feature').count(),1);
 assert.ok((await page.locator('.nasab-feature').innerText()).includes('89.25%'));
 assert.equal(await page.locator('.hero-ctas a[href="resume.html"]').count(),1);
 assert.equal(await page.locator('.ridge .stops button').count(),6);
 await page.locator('.ridge .stops button').nth(3).click();
 assert.match(await page.locator('#journeyDetail [aria-hidden="false"]').innerText(),/KAUST Academy/);
 const over=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert.ok(over<=1,`home overflow ${width} ${lang} ${theme}: ${over}`);
 if(width===390 && theme==='dark' && lang==='ar') await page.locator('.nasab-feature').screenshot({path:'qa-new-home-390.png',animations:'disabled'});
 await page.locator('.nasab-primary').click();await page.waitForURL('**/nasab.html');
 assert.equal(await page.locator('html').getAttribute('lang'),lang);
 const article=page.locator(`article[data-lang="${lang}"]`);assert.ok(await article.isVisible());
 assert.equal(await page.locator(`article[data-lang="${lang==='ar'?'en':'ar'}"]`).isVisible(),false);
 assert.ok((await article.innerText()).includes('89.25%'));
 const demo=article.locator('[data-demo]');await demo.locator('input[value="A"]').check();await demo.locator('[data-reveal]').click();assert.match(await demo.locator('[role=status]').innerText(),/A/);
 await demo.locator('[data-scenario]').selectOption('absent');await demo.locator('input[value="abstain"]').check();await demo.locator('[data-reveal]').click();assert.match(await demo.locator('[role=status]').innerText(),/الامتناع|Abstention/);
 const over2=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert.ok(over2<=1,`case overflow ${width} ${lang} ${theme}: ${over2}`);
 if(width===1440&&lang==='en'&&theme==='dark') {await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:'qa-new-case-1440.png',animations:'disabled'});}
 if(width===390&&lang==='ar'&&theme==='dark') {await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:'qa-new-case-390.png',animations:'disabled'});}
 await page.locator(`[data-ui-lang="${lang==='ar'?'en':'ar'}"]`).click();assert.equal(await page.locator('html').getAttribute('lang'),lang==='ar'?'en':'ar');
 await page.locator('footer a[href="resume.html"]').click();await page.waitForURL('**/resume.html');assert.equal(await page.locator('a[href*="1shKveC7HUJUqtl-fExUeS0xfwuJFsO8i"]').count(),1);
 await context.close();combinations++;
 }
 const noJS=await browser.newContext({javaScriptEnabled:false, viewport:{width:390,height:844}});const page=await noJS.newPage();await page.goto(url);assert.ok(await page.locator('.nasab-primary').isVisible());await page.locator('.nasab-primary').click();assert.ok(await page.locator('article[data-lang="ar"]').isVisible());assert.ok(await page.locator('article[data-lang="en"]').isVisible());assert.ok(await page.locator('article[data-lang="ar"] .demo-placeholder').isVisible());await noJS.close();
 assert.deepEqual(errors,[]);console.log(JSON.stringify({browser:'Chromium',combinations,noJavaScript:'passed',metric:'passed',demo:'both cases passed',timeline:'passed',resume:'passed',errors},null,2));
 }finally{await browser?.close();server.kill()}})().catch(e=>{console.error(e);process.exitCode=1});
