const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
 try{
  for(const [width,height] of [[320,568],[390,844],[430,932],[1366,850]]){
   const p=await b.newPage({viewport:{width,height},isMobile:width<600,hasTouch:width<600})
   const errs=[];p.on('pageerror',e=>errs.push(e.message))
   await p.goto('http://127.0.0.1:3000/ui-preview.html')
   const v=await p.evaluate(()=>({arena:document.querySelector('#arena').getBoundingClientRect().height,main:document.querySelector('main').getBoundingClientRect().height,scroll:document.querySelector('main').scrollHeight-document.querySelector('main').clientHeight,bottom:document.querySelector('footer').getBoundingClientRect().bottom,reels:getComputedStyle(document.querySelector('#reels')).display}))
   console.log(width,height,v)
   assert.ok(v.arena/v.main>.7)
   assert.ok(v.scroll<2&&v.bottom<=height)
   assert.equal(v.reels,'none')
   if(width===390){
    await p.evaluate(()=>{s.wave=7;s.gold=425;s.slots[1]=weapon(0,7,2);s.slots[2]=weapon(1,6,7);s.slots[3]=weapon(2,4,3);s.open=[0,1,2,3,4,7];s.slots[0]=weapon(3,1,1);s.slots[7]=weapon(5,2,6);s.phase='battle';s.remaining=9;spawn(s,0,80,80);spawn(s,1,216,53);spawn(s,2,340,92);spawn(s,3,145,168);spawn(s,4,275,215);spawn(s,6,207,138);paused=true;refresh()})
    await p.screenshot({path:'ui-preview/draft-mobile.png'})
    await p.evaluate(()=>{paused=false;s.phase='ready';s.z=[];s.slots.fill(null);s.open=[1,2,3];s.gold=300;refresh()})
    await p.click('#roll');await p.waitForTimeout(150)
    assert.equal(await p.locator('main.reels-open').count(),1)
    await p.screenshot({path:'ui-preview/draft-roulette.png'})
    await p.waitForTimeout(1800)
    assert.equal(await p.locator('#board .filled').count(),1)
    await p.click('#start')
    await p.waitForFunction('s.phase==="battle"')
   }
   assert.deepEqual(errs,[])
   await p.close()
  }
  console.log('Preview layout and core controls OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
