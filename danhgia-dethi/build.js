// Ghép src/ thành index.html. Dùng: node build.js
const fs=require('fs'),vm=require('vm'),r=f=>fs.readFileSync(__dirname+'/src/'+f,'utf8'),G=__dirname+'/../danhgia/src/',b=f=>fs.readFileSync(G+'fonts/'+f).toString('base64');
const x={};vm.createContext(x);const MUC={};for(const c of [1,2,3]){vm.runInContext(fs.readFileSync(G+`c${c}.js`,'utf8'),x);vm.runInContext('C'+c,x).forEach(s=>MUC[s.id]={ch:c,num:s.num,pg:s.pg,ten:s.title})}
const VI='U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB',LA='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215';
const face=(n,w,f,u)=>`@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b(f)}) format("woff2");unicode-range:${u}}`;
const fonts=[400,600].flatMap(w=>[face('Be Vietnam Pro',w,`be-vietnam-pro-latin-${w}-normal.woff2`,LA),face('Be Vietnam Pro',w,`be-vietnam-pro-vietnamese-${w}-normal.woff2`,VI)]).concat(face('Lexend','100 900','lexend-latin-wght-normal.woff2',LA),face('Lexend','100 900','lexend-vietnamese-wght-normal.woff2',VI)).join('\n');
const js=['minhhoa','tong1','tong2','tong3','chuong1','chuong2','chuong3','dungsai','bosung','app'].map(f=>r(f+'.js')).join('\n');
fs.writeFileSync(__dirname+'/index.html',`<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><title>Thi thử Đánh giá giáo dục</title>
<meta name="claude:search" content="Trang thi thử trắc nghiệm học phần Đánh giá trong giáo dục theo đề cương ôn tập: 34 câu nhiều lựa chọn, 4 câu Đúng/Sai, 50 lệnh, 60 phút, ôn theo từng mục đề cương. Có đề minh hoạ, ba đề tổng, đề trộn, sáu đề theo chương, phiếu tô đáp án màu hồng, chấm điểm, giải thích và ôn câu sai.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
${fonts}
${r('style.css')}</style></head><body>
${r('body.html')}
<script>
const MUC=${JSON.stringify(MUC)};
${js}
</script></body></html>`);
console.log('index.html',(fs.statSync(__dirname+'/index.html').size/1024|0)+' KB');
