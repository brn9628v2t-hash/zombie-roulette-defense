const fs=require('fs')
const files=process.argv.slice(2)
const runs=(files.length?files:['results.json']).flatMap(f=>JSON.parse(fs.readFileSync(f,'utf8')))
const avg=(a,get)=>a.length?(a.reduce((n,v)=>n+Number(get(v)),0)/a.length).toFixed(2):'—'
const win=a=>a.log.at(-1)[0]>0
const modes=['무작위','균형 성장','합성 우선','확장 우선']
let text=''
function table(header,rows){
 text+='\n| '+header.join(' | ')+' |\n|'+header.map(()=>'---').join('|')+'|\n'
 for(const r of rows)text+='| '+r.join(' | ')+' |\n'
 text+='\n'
}
function percent(list,f){return avg(list,r=>100*Number(f(r)))+'%'}
const groups=modes.map((_,i)=>runs.filter(v=>v.mode===i))
table(['전략','수','30 진입','승리','승률','평균 룰렛','평균 합성','종료 시 칸','합성 가능 비율'],groups.map((a,i)=>[
 modes[i],a.length,a.filter(v=>v.log.length===30).length,a.filter(win).length,percent(a,win),
 ...[2,4,3].map(k=>avg(a,v=>v.log.at(-1)[k])),percent(a,r=>r.opps/r.available)
]))
text+='### 칸별 평균 개방 웨이브 (해당 칸을 연 판 기준)\n'
table(['전략',4,5,6,7,8,9,10],groups.map((a,i)=>[modes[i],...Array.from({length:7},(_,k)=>avg(a.filter(v=>v.ex[k]),v=>v.ex[k]))]))
text+='### 웨이브 성과\n\n전략 열은 시작 판 대비 해당 웨이브까지 누적 클리어율이다. 나머지 열은 해당 웨이브 진입 판 전체가 기준이다. 골드는 해당 웨이브 처치와 완료 보상 합계이며, 패배한 판의 부분 수입도 포함한다. 룰렛과 합성은 누적 평균이다.\n'
table(['웨이브',...modes,'진입 수','진입 후 성공률','획득 G','룰렛','합성'],Array.from({length:30},(_,k)=>{
 const alive=v=>v.log[k]?.[0]>0,a=runs.filter(v=>v.log[k])
 return [k+1,...groups.map(g=>percent(g,alive)),a.length,percent(a,alive),...[1,2,4].map(i=>avg(a,v=>v.log[k][i]))]
}))
text+='### 초기 세 번의 추첨과 결과\n\n첫 세 번 중 각 요소가 한 번 이상 나온 판을 집계했다. 그룹은 서로 겹치며 인과관계를 뜻하지 않는다.\n'
for(const [k,labels] of ['화염 냉기 번개 독 대지 암흑 빛 바람','권총 기관총 저격총 산탄총 대포 박격포 방사기 석궁','강타 속사 관통 폭발 도탄 분열 치명 확산'].entries()){
 table(['요소','판','5 종료 HP','최종 승률'],labels.split(' ').map((label,i)=>{
  const a=runs.filter(v=>v.first.some(b=>b[k]===i))
  return [label,a.length,avg(a,v=>v.log[4]?.[0]||0),percent(a,win)]
 }))
}
fs.writeFileSync('REPORT.md',text)
