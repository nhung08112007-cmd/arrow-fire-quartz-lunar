/* node tools/thu/reach.js <vụ>: mô phỏng, từ nào nhặt được, hỏi được (không cần trình duyệt) */
const fs=require('fs'),n=process.argv[2];let s='';for(let i=1;i<=n;i++)s+=fs.readFileSync(`thu/case${i}.js`,'utf8').replace("'use strict';",'')+'\n';
const C=new Function(s+`;return CASES[${n}]`)(),G=new Function(fs.readFileSync('thu/gloss.js','utf8')+';return GLOSS')();
const seg=t=>{const o=[];for(const q of t.match(/[\u4e00-\u9fff]+/g)||[]){let i=0;while(i<q.length){let k=6;while(k>1&&!G[q.slice(i,i+k)])k--;const z=q.slice(i,i+k),m=/[一二两三四五六七八九十百几这那哪每半]$/.test(q.slice(0,i));if(!(z==='把'&&!m||z==='只'&&m))o.push(z);i+=k}}return o};
const got=new Set,F=new Set,log=[];const take=(t,w)=>seg(t).forEach(x=>{if(C.words.includes(x)&&!got.has(x)){got.add(x);log.push(x+'←'+w)}});
C.intro.concat(C.letter,C.go).forEach(l=>take(l[1],'thư'));const pl=Object.keys(C.place).filter(k=>C[k].hi&&C.place[k]);
let ch=1;const open=[C.first];while(ch){ch=0;for(const k of open){if(!F.has('hi'+k)){F.add('hi'+k);ch=1;C[k].hi.forEach(l=>take(l[1],k+' chào'));for(const [q,v] of Object.entries(C[k].look))v.t.forEach(l=>take(l[1],k+' '+q))}for(const w of [...got]){const f=C.place[k][2]+w;if(F.has(f)||!C[k].ask[w])continue;F.add(f);ch=1;C[k].ask[w][2].forEach(l=>take(l[1],f));if(f===C.unlock)pl.forEach(x=>open.includes(x)||open.push(x))}}}
console.log('thiếu:',C.words.filter(w=>!got.has(w)).join()||'không','|',log.join(' '))
