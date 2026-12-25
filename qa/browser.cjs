const { chromium } = require('playwright');
const { createServer } = require('node:http');
const { readFileSync, mkdirSync } = require('node:fs');
const { resolve, extname, sep } = require('node:path');
const assert = require('node:assert/strict');
const root=resolve(__dirname,'../dist');
const server=createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname.replace(/^\/scrum-guide\//,'/');
  const file=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(root+sep)) return res.writeHead(403).end();
  try{res.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml'}[extname(file)]||'application/octet-stream')}).end(readFileSync(file));}
  catch{res.writeHead(404).end();}
});
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const origin=`http://127.0.0.1:${server.address().port}`;
  const browser=await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_CHANNEL?{channel:process.env.PLAYWRIGHT_CHROMIUM_CHANNEL}:{});
  try{
    mkdirSync('qa-artifacts',{recursive:true});
    for(const [width,height] of [[320,568],[390,844],[667,375],[768,800],[1280,844]]){
      const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
      await context.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort());
      const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(origin+'/scrum-guide/');
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').textContent(),'メインコンテンツへスキップ');
      await page.keyboard.press('Enter');
      assert.equal(new URL(page.url()).hash,'#main-content');
      if(width<768){
        const menu=page.getByRole('button',{name:'メニューを開く'});
        await menu.focus();await page.keyboard.press('Enter');
        await page.getByRole('button',{name:'メニューを閉じる'}).waitFor();
        const panel=page.locator('#mobile-navigation');
        await page.waitForFunction(()=>document.querySelector('#mobile-navigation')?.clientHeight>0);
        const metrics=await panel.evaluate(el=>({height:el.clientHeight,scrollHeight:el.scrollHeight,overflow:getComputedStyle(el).overflowY,bottom:el.getBoundingClientRect().bottom,viewport:innerHeight}));
        assert.ok(metrics.bottom<=metrics.viewport+1,`Menu exceeds viewport ${width}x${height}: ${JSON.stringify(metrics)}`);
        assert.ok(metrics.scrollHeight<=metrics.height+1 || ['auto','scroll'].includes(metrics.overflow),`Menu clips items ${width}x${height}: ${JSON.stringify(metrics)}`);
        const links=panel.getByRole('link');
        assert.equal(await links.count(),9);
        // Verify the keyboard can reach all links, including the clipped tail.
        for(const expected of ['概要','用語集','役割','流れ','実践','チェック','注意点','実例','企業']){
          await page.keyboard.press('Tab');
          assert.equal(await page.locator(':focus').textContent(),expected);
        }
        const last=panel.getByRole('link',{name:'企業',exact:true});
        assert.ok(await last.evaluate(el=>{const a=el.getBoundingClientRect(), b=el.closest('#mobile-navigation').getBoundingClientRect();return a.top>=b.top-1&&a.bottom<=b.bottom+1&&a.bottom<=innerHeight+1;}));
        await page.keyboard.press('Enter');
        assert.equal(new URL(page.url()).hash,'#companies');
        await page.getByRole('button',{name:'メニューを開く'}).waitFor();
        // Re-open and use a real pointer click on the final item after scrolling.
        await menu.click();
        await page.getByRole('button',{name:'メニューを閉じる'}).waitFor();
        await panel.evaluate(el=>{el.scrollTop=0});
        if(await panel.evaluate(el=>el.scrollHeight>el.clientHeight+1)) {
          const box=await panel.boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.wheel(0,900);
          await page.waitForFunction(()=>document.querySelector("#mobile-navigation")?.scrollTop>0);
        }
        await last.click();
        assert.equal(new URL(page.url()).hash,'#companies');
        await page.getByRole('button',{name:'メニューを開く'}).waitFor();
        assert.equal(await menu.getAttribute('aria-expanded'),'false');
        await menu.focus();await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').evaluate(el=>!!el.closest('#mobile-navigation')),false);
      }
      await page.evaluate(()=>window.scrollTo(0,0));
      await page.screenshot({path:`qa-artifacts/hero-${width}.png`});
      const section=page.locator('#companies');await section.scrollIntoViewIfNeeded();
      const all=section.getByRole('button',{name:'すべて',exact:true});
      const jp=section.getByRole('button',{name:'日本企業',exact:true});
      assert.equal(await all.getAttribute('aria-pressed'),'true');
      const total=await section.locator('article').count();
      assert.equal(total,6);
      await jp.focus();await page.keyboard.press('Space');
      await page.waitForFunction(()=>document.querySelector('#companies button[aria-pressed="true"]')?.textContent==='日本企業');
      assert.equal(await all.getAttribute('aria-pressed'),'false');
      assert.ok((await section.locator('article').count())>0);
      assert.ok((await section.locator('article').count())<total);
      await all.focus();await page.keyboard.press('Enter');
      await page.waitForFunction(()=>document.querySelector('#companies button[aria-pressed="true"]')?.textContent==='すべて');
      assert.equal(await section.locator('article').count(),total);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,JSON.stringify(await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('body *')].map(el=>({tag:el.tagName,cls:el.className?.baseVal??el.className,r:el.getBoundingClientRect().right,l:el.getBoundingClientRect().left})).filter(x=>x.r>innerWidth+1||x.l< -1).slice(0,20),boxes:[...document.querySelectorAll('body,body *')].filter(el=>el.scrollWidth>el.clientWidth+1&&el.clientWidth>0).map(el=>({tag:el.tagName,cls:el.className?.baseVal??el.className,sw:el.scrollWidth,cw:el.clientWidth,overflow:getComputedStyle(el).overflowX})).slice(0,30)}))));
      await page.waitForTimeout(800);
      await page.screenshot({path:`qa-artifacts/companies-${width}.png`});
      assert.deepEqual(errors,[]);await context.close();
      console.log(`PASS ${width}x${height}`);
    }
    console.log('PASS: mobile/desktop layout, all nine menu links, keyboard skip/filter, aria-pressed and result counts; no runtime errors. Company claims require source inspection.');
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
