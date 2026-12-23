// Ghép mã nguồn trong src/ thành một tệp index.html chạy độc lập. Dùng: node build.js
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/src/'+f,'utf8'),b=f=>fs.readFileSync(__dirname+'/src/fonts/'+f).toString('base64');
const VI='U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB',LA='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215';
const face=(n,w,f,u)=>`@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b(f)}) format("woff2");unicode-range:${u}}`;
const fonts=[[400,'400'],[600,'600']].flatMap(([w,x])=>[face('Be Vietnam Pro',w,`be-vietnam-pro-latin-${x}-normal.woff2`,LA),face('Be Vietnam Pro',w,`be-vietnam-pro-vietnamese-${x}-normal.woff2`,VI)]).concat(face('Lexend','100 900','lexend-latin-wght-normal.woff2',LA),face('Lexend','100 900','lexend-vietnamese-wght-normal.woff2',VI)).join('\n');
const js=['art','c1','c2','c3','exam','engine','props','phim0','phim1','phim2','phim3','kho1','labs1','labs2','labs3','kho2'].map(f=>r(f+'.js'));
const eng=js.splice(5,1)[0],cut=eng.lastIndexOf('(async () => {'); // phần khởi động đặt sau cùng
const code=[r('tieng.js'),eng.slice(0,cut),...js,'const KHOCSS='+JSON.stringify(r('kho.css'))+';',eng.slice(cut)].join('\n');
fs.writeFileSync(__dirname+'/index.html',`<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><title>Ôn thi Đánh giá giáo dục</title>
<meta name="claude:search" content="Phim hoạt hình tương tác ôn thi trắc nghiệm học phần Đánh giá trong giáo dục, theo trọn 3 chương giáo trình. 46 cảnh có nhân vật, thuyết minh, bẫy thi và câu hỏi: quy trình 8 bước, triết lí Earl, Thông tư 27 và 22, 5 phương pháp, 7 công cụ, Công văn 7991, kế hoạch đánh giá, kèm phòng thi.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
${fonts}
${r('film.css')}</style></head><body>
${r('body.html')}
<script>
${code}
</script></body></html>`);
console.log('index.html',(fs.statSync(__dirname+'/index.html').size/1024|0)+' KB');
