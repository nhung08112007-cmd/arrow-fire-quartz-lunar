// Ghép mã nguồn trong src/ thành một tệp index.html chạy độc lập. Dùng: node build.js
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/src/'+f,'utf8'),b=f=>fs.readFileSync(__dirname+'/src/fonts/'+f).toString('base64');
const VI='U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB',LA='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215';
const face=(n,w,f,u)=>`@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b(f)}) format("woff2");unicode-range:${u}}`;
const fonts=[[400,'400'],[600,'600']].flatMap(([w,x])=>[face('Be Vietnam Pro',w,`be-vietnam-pro-latin-${x}-normal.woff2`,LA),face('Be Vietnam Pro',w,`be-vietnam-pro-vietnamese-${x}-normal.woff2`,VI)]).concat(face('Lexend','100 900','lexend-latin-wght-normal.woff2',LA),face('Lexend','100 900','lexend-vietnamese-wght-normal.woff2',VI)).join('\n');
fs.writeFileSync(__dirname+'/index.html',`<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><title>Ôn thi Đánh giá giáo dục</title>
<meta name="claude:search" content="Ứng dụng hoạt hình tương tác ôn thi trắc nghiệm học phần Đánh giá trong giáo dục, theo 3 chương giáo trình. Gồm 25 cảnh: quy trình 8 bước, triết lí Earl, Thông tư 27 và 22, 5 phương pháp, 7 công cụ, Công văn 7991, kế hoạch đánh giá. Có chế độ ẩn từ khoá, bẫy trắc nghiệm và phòng thi.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
${fonts}
${r('style.css')}</style></head><body>
<header class="top"><button class="tb menu" id="mn" aria-label="Mục lục" aria-expanded="false"></button><a class="brand" href="#home">Đánh giá <i>trong giáo dục</i></a><div class="prog"><div class="bar" role="presentation"><i id="pb" style="transform:scaleX(0)"></i></div><b id="pt" aria-label="Tiến độ học">0%</b></div><button class="tb" id="cz" aria-pressed="false" aria-label="Ẩn từ khoá"></button><a class="tb" id="xt" href="#phong-thi" aria-label="Phòng thi"></a><button class="tb" id="th"></button></header>
<div class="wrap"><nav class="toc" aria-label="Mục lục"></nav><button class="shade" aria-label="Đóng mục lục"></button><main></main></div>
<script>
${['c1.js','c2.js','c3.js','exam.js','labs1.js','labs2.js','labs3.js','app.js'].map(r).join('\n')}
</script></body></html>`);
console.log('index.html',(fs.statSync(__dirname+'/index.html').size/1024|0)+' KB');
