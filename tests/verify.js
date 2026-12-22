// Run the exact combat code embedded in the HTML.
const fs=require('fs'),assert=require('node:assert/strict')
const source=fs.readFileSync(__dirname+'/../site/zombie_defense.html','utf8').split('// ENGINE BEGIN')[1].split('// ENGINE END')[0]
new Function('assert','fs',source+'\n;('+verify.toString()+')()')(assert,fs)
function verify(){
 const results=[]
 for(let e=0;e<8;e++)for(let g=0;g<8;g++)for(let t=0;t<8;t++){
  const a=weapon(e,g,t),s=fresh(),b=stats(a),ids=[2,4,10]
  let q=[e,g,t].map(x=>(x+.5)/8)
  assert.equal(roll(s,()=>q.shift()),2);assert.deepEqual(s.slots[2],a)
  for(let rank=1;rank<CFG.grade;rank++){
   s.slots[4]=structuredClone(s.slots[2]);s.slots[10]=structuredClone(s.slots[2])
   const before=stats(s.slots[2]),w=preview(s,ids)
   assert.equal(w.rank,rank+1);assert.deepEqual(w.lv,[rank,rank,rank])
   assert.ok(Math.abs(stats(w).d/before.d-1.5)<1e-5||t===0&&stats(w).d>1.5*before.d)
   assert.ok(stats(w).rate>before.rate)
   assert.ok(merge(s,ids));assert.deepEqual(s.slots[2],w)
  }
  assert.equal(s.gold,200)
  s.slots[2]=a
  // Dense target test at 100 world units. Keep all targets alive to measure damage.
  start(s);s.remaining=0
  for(let i=0;i<12;i++){
   const z=spawn(s,0,200+((i%3)-1)*31,320-Math.floor(i/3)*34)
   z.max=z.hp=1e6;z.v=0
  }
  let count=0,seed=42,peak=0
  for(let i=0;i<900;i++){
   tick(s,CFG.step,()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),()=>count++)
   peak=Math.max(peak,s.shots.length)
   for(const z of s.z)assert.ok(Number.isFinite(z.hp)&&z.burn.length<=3&&z.toxin.length<=3)
  }
  const dps=s.z.reduce((p,z)=>p+z.max-z.hp,0)/30
  assert.ok(dps>0&&count<30000&&peak<32)
  results.push({e,g,t,dps,peak})
 }
 for(const k of ['e','g','t'])console.log(k,Array.from({length:8},(_,j)=>Math.round(results.filter(a=>a[k]===j).reduce((p,a)=>p+a.dps,0)/64)))
 for(let mask=0;mask<8;mask++){
  const s=fresh(),a=s.slots[1]=weapon(0,0,0),b=s.slots[2]=weapon(0,0,0),c=s.slots[10]=weapon(0,0,0)
  a.rank=b.rank=c.rank=2;a.lv=[1,0,0];b.lv=[1,1,1]
  const expected=a.lv.slice()
  for(let i=0;i<3;i++)if(mask&(1<<i))expected[i]++;else c.a[i]=1
  assert.equal(merge(s,[1,1,10]),false);assert.equal(merge(s,[1,2,10]),!!mask)
  assert.deepEqual(s.slots[1].lv,expected)
 }
 for(const type of [6,7])for(const e of [1,4]){
  const s=fresh();start(s);s.remaining=0
  const a=spawn(s,type,200,30);a.hp=a.max=1e7
  const b=stats({...weapon(e,1,1),lv:[4,4,4]})
  let moved=0
  for(let j=0;j<2100&&s.phase==='battle';j++){
   hit(s,a,b,1,()=>0);tick(s,CFG.step)
   if(a.stop<=0)moved++
  }
  console.log({type,e,moved,y:a.y});assert.ok(moved>120&&a.y>=CFG.line,'permanent CC')
 }
 for(let r=1;r<=CFG.grade;r++)assert.ok(resale({rank:r})<CFG.roll*3**(r-1))
 const s=fresh();s.gold=10000
 for(const i of [9,8,7,6,5,4,0]){
  const p=price(s),m=s.gold;assert.ok(expand(s,i));assert.equal(s.gold,m-p);assert.equal(expand(s,i),false)
 }
 for(let i=0;i<16;i++)assert.notEqual(roll(s),undefined)
 const m=s.gold;assert.equal(roll(s),undefined);assert.equal(s.gold,m)
 assert.equal(waves.filter(a=>a.boss).length,6)
 console.log('combos',results.length,'max live shots',Math.max(...results.map(a=>a.peak)),'OK')
 fs.writeFileSync('combos.json',JSON.stringify(results))
}
