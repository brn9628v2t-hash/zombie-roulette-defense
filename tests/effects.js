const fs=require('fs'),assert=require('node:assert/strict')
const source=fs.readFileSync(__dirname+'/../site/zombie_defense.html','utf8').split('// ENGINE BEGIN')[1].split('// ENGINE END')[0]
new Function('assert',source+'\n;('+test.toString()+')()')(assert)
function test(){
 const zero=()=>0
 // Force all chance checks to succeed. Compare raw and enhanced attacks on aligned targets.
 function probe(e,g,t){
  const s=fresh(),o=mount(2),b=stats(weapon(e,g,t))
  const first=spawn(s,0,200,324)
  for(let i=1;i<=6;i++)spawn(s,0,200,324-14*i)
  for(const z of s.z)z.hp=z.max=1e5
  impact(s,{o,id:first.id,b},zero)
  return [s.z.reduce((d,z)=>d+z.max-z.hp,0),b.rate,b.range]
 }
 let count=0
 for(let e=0;e<8;e++)for(let g=0;g<8;g++){
  const base=probe(e,g,-1)
  for(let t=0;t<8;t++){
   const out=probe(e,g,t)
   assert.ok(out.some((v,i)=>v>base[i]),JSON.stringify({e,g,t,base,out}))
   count++
  }
 }
 for(let e=0;e<8;e++){
  const s=fresh(),a=spawn(s,0,200,100),b=spawn(s,0,240,100),boss=spawn(s,7,20,50)
  const q=stats(weapon(e,0,0))
  start(s);s.remaining=0
  hit(s,a,q,1,zero)
  switch(e){
   case 0:assert.equal(a.burn[0].d,.2);break
   case 1:hit(s,a,q,1,zero);hit(s,a,q,1,zero);assert.equal(a.stop,1);break
   case 2:assert.equal(b.hp,b.max-.5);break
   case 3:a.hp=0;tick(s,CFG.step);assert.equal(b.toxin.length,1);break
   case 4:assert.equal(a.stop,.5);assert.ok(a.y<100);break
   case 5:damage(a,10);assert.equal(a.hp,a.max-13);break
   case 6:a.hp=2;boss.hp=10;hit(s,a,q,1,zero);hit(s,boss,q,1,zero);assert.equal(a.hp,0);assert.equal(boss.hp,8.875);break
   case 7:assert.ok(b.x<240);break
  }
 }
 const s=fresh()
 start(s);s.remaining=0;spawn(s,5,60,60).hp=0;tick(s,CFG.step)
 assert.deepEqual(s.z.map(z=>z.type),[8,8])
 for(const z of s.z)z.hp=0
 tick(s,CFG.step);assert.equal(s.phase,'rest');assert.equal(s.gold,358)
 for(let k=0;k<302;k++)tick(s,CFG.step)
 assert.equal(s.wave,2);assert.equal(s.phase,'battle')
 console.log(count,'trait vs neutral checks and 8 elemental cases, split and auto-start OK')
}
