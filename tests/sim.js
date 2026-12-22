const fs=require('fs'),source=fs.readFileSync(__dirname+'/../site/zombie_defense.html','utf8').split('// ENGINE BEGIN')[1].split('// ENGINE END')[0]
new Function('fs',source+'\n;('+run.toString()+')()')(fs)
function run(){
 const N=Number(process.argv[2]||100),dt=Number(process.argv[3]||1/30)
 const results=[]
 const rngFor=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function score(a){return ([1,1,1.12,.96,1.12,1.23,1,1.04][a.a[1]]+[.12,.09,.1,.13,0,.1,.08,.12][a.a[0]]+[.3,.25,.1,.4,.19,.52,.2,.09][a.a[2]])*1.7**(a.rank-1)}
 for(let r=0;r<N;r++){
  const mode=r%4,s=fresh(),rng=rngFor(1234+Math.floor((r+Number(process.argv[5]||0))/4)*23451),shop=rngFor(321+r+Number(process.argv[5]||0)),log=[],ex=[]
  let first=[],opps=0,available=0
  for(let w=1;w<=30;w++){
   function arrange(){
    const list=s.slots.filter(Boolean)
    if(!mode){
     for(let i=list.length-1;i>0;i--){let k=Math.floor(shop()*(i+1));[list[i],list[k]]=[list[k],list[i]]}
    }else list.sort((a,b)=>score(b)-score(a))
    s.slots.fill(null)
    for(const a of list){
     const back=[2,5].includes(a.a[1])
     const order=mode?(back?[7,6,8,5,9,2,1,3,0,4]:[2,1,3,0,4,7,6,8,5,9]):s.open
     const i=order.find(i=>unlocked(s,i)&&!s.slots[i])??room(s)
     s.slots[i]=a
    }
   }
   for(let n=0;n<50;n++){
    const tr=triples(s),count=s.slots.filter(Boolean).length
    if(tr.length)opps++;available++
    if(tr.length&&(mode===2||count>=s.open.length+2||(!mode&&shop()<.5))){
     const ids=mode?tr.sort((a,b)=>Math.max(...b.map(j=>score(s.slots[j])))-Math.max(...a.map(j=>score(s.slots[j]))))[0]:tr[0]
     if(mode)ids.sort((i,j)=>score(s.slots[j])-score(s.slots[i]))
     merge(s,ids);continue
    }
    if(count>=s.open.length&&price(s)&&(mode===3||mode===1&&count>=s.open.length+1||mode===2&&count>=s.open.length+3||!mode&&shop()<.45)){
     if(s.gold>=price(s)){
      expand(s,[0,4,7,6,8,5,9].find(i=>!unlocked(s,i)));ex.push(w);continue
     }
     if(room(s)!=null)break
    }
    if(s.gold<100)break
    if(room(s)==null){
     arrange()
     if(price(s)&&s.gold>=price(s)) {expand(s,[0,4,7,6,8,5,9].find(i=>!unlocked(s,i)));ex.push(w);continue}
     sell(s,15)
    }
    const loc=roll(s,rng);if(w===1&&loc!=null)first.push(s.slots[loc].a)
   }
   arrange()
   let cash=s.gold
   start(s)
   for(let i=0;s.phase==='battle';i++){
    if(i>3000)throw Error('timeout')
    tick(s,dt,rng)
   }
   log.push([s.hp,s.gold-cash,s.rolls,s.open.length,s.merges])
   if(!s.hp)break
  }
  results.push({mode,log,first,ex,opps,available})
 }
 for(let mode=0;mode<4;mode++){
  const a=results.filter(v=>v.mode===mode)
  console.log(mode,a.length,[1,5,10,15,20,25,30].map(k=>a.filter(v=>v.log[k-1]?.[0]>0).length),a[0]?.log.at(-1))
 }
 fs.writeFileSync(process.argv[4]||'results.json',JSON.stringify(results))
}
