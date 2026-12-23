// Kiểm tra dữ liệu: đủ 4 đáp án, độ dài cân bằng, đáp án đúng không "lộ" vì dài nhất.
const fs=require('fs');const A=new Function(['c1','c2','c3','exam'].map(f=>fs.readFileSync(__dirname+'/src/'+f+'.js','utf8')).join('\n')+';return [...C1,...C2,...C3,{id:"cases",quiz:CASES.map(c=>c.slice(2))}]')();
const n=s=>s.length;let rank=[0,0,0,0],tot=0,bad=[],amb=0;const ids=new Set();
for(const s of A){if(ids.has(s.id))console.log('trùng id',s.id);ids.add(s.id);
 const txt=JSON.stringify(s);if((txt.match(/\[\[/g)||[]).length<(txt.match(/\]\]/g)||[]).length-2000)amb++;
 for(const q of s.quiz){tot++;if(q.length!==6||new Set(q.slice(1,5)).size!==4)console.log('SAI CẤU TRÚC',s.id,q[0]);
  const L=q.slice(1,5).map(n),mx=Math.max(...L.slice(1)),avg=(L[1]+L[2]+L[3])/3;
  const longer=L.slice(1).filter(x=>x>L[0]).length;rank[longer]++;
  if(L[0]>mx+4||L[0]>avg*1.3+3||L[0]<avg*.6-2)bad.push([s.id,L.join('/'),q[1]]);}}
console.log('cảnh',A.length,'câu',tot,'| số nhiễu dài hơn đáp án đúng (0..3):',rank);bad.forEach(b=>console.log(' lệch:',...b));
