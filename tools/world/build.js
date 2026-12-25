/* Bờ biển 11 vùng cho bản đồ Thư viện → js/world-data.js
   Nguồn: Natural Earth 1:50m (dữ liệu công cộng) qua gói npm world-atlas.
   Chạy: npm i world-atlas@2 topojson-client@3 topojson-simplify@3 ở một thư mục tạm,
   rồi NODE_PATH=<thư mục tạm>/node_modules node tools/world/build.js */
const path = require('path'), fs = require('fs'), dir = process.env.NODE_PATH;
const T = require('topojson-client'), TS = require('topojson-simplify'), topo = JSON.parse(fs.readFileSync(path.join(dir, 'world-atlas/countries-50m.json')));
const W = 1600;
const SETS = {
  'bac-my': 'United States of America|Canada|Greenland|Bermuda|St. Pierre and Miquelon',
  'my-latinh': 'Mexico|Guatemala|Belize|Honduras|El Salvador|Nicaragua|Costa Rica|Panama|Cuba|Jamaica|Haiti|Dominican Rep.|Puerto Rico|Bahamas|Trinidad and Tobago|Colombia|Venezuela|Guyana|Suriname|Brazil|Ecuador|Peru|Bolivia|Paraguay|Chile|Argentina|Uruguay|Falkland Is.|Aruba|Curaçao|Barbados|Dominica|Saint Lucia|Grenada|St. Vin. and Gren.|Antigua and Barb.|St. Kitts and Nevis|Montserrat|Anguilla|St-Martin|Sint Maarten|St-Barthélemy|U.S. Virgin Is.|British Virgin Is.|Cayman Is.|Turks and Caicos Is.|S. Geo. and the Is.',
  'bac-au': 'Norway|Sweden|Denmark|Finland|Iceland|Faeroe Is.|Åland',
  'tay-au': 'United Kingdom|Ireland|France|Spain|Portugal|Germany|Italy|Netherlands|Belgium|Luxembourg|Switzerland|Austria|Greece|Malta|Andorra|Monaco|Liechtenstein|San Marino|Vatican|Isle of Man|Jersey|Guernsey',
  'dong-au': 'Poland|Czechia|Slovakia|Hungary|Romania|Bulgaria|Ukraine|Belarus|Moldova|Russia|Estonia|Latvia|Lithuania|Slovenia|Croatia|Bosnia and Herz.|Serbia|Montenegro|Kosovo|Macedonia|North Macedonia|Albania|Georgia|Armenia|Azerbaijan|Kazakhstan|Uzbekistan|Turkmenistan|Kyrgyzstan|Tajikistan',
  'trung-dong': 'Turkey|Cyprus|N. Cyprus|Syria|Lebanon|Israel|Palestine|Jordan|Iraq|Iran|Saudi Arabia|Yemen|Oman|United Arab Emirates|Qatar|Bahrain|Kuwait',
  'nam-a': 'India|Pakistan|Bangladesh|Nepal|Bhutan|Sri Lanka|Maldives|Afghanistan|Siachen Glacier',
  'dong-a': 'China|Hong Kong|Macao|Taiwan|Mongolia|Japan|North Korea|South Korea',
  'dong-nam-a': 'Vietnam|Laos|Cambodia|Thailand|Myanmar|Malaysia|Singapore|Brunei|Indonesia|Timor-Leste|Philippines',
  'dai-duong': 'Australia|New Zealand|Papua New Guinea|Fiji|Solomon Is.|Vanuatu|New Caledonia|Samoa|Tonga|Kiribati|Palau|Micronesia|Marshall Is.|Nauru|American Samoa|Guam|N. Mariana Is.|Cook Is.|Niue|Fr. Polynesia|Wallis and Futuna Is.|Pitcairn Is.|Norfolk Island|Ashmore and Cartier Is.|Tuvalu',
};
const SKIP = 'Antarctica|Fr. S. Antarctic Lands|Heard I. and McDonald Is.|Br. Indian Ocean Ter.|Indian Ocean Ter.|Saint Helena'.split('|');
const of = {}; for (const k in SETS) SETS[k].split('|').forEach(n => of[n] = k);

{
  /* phép chiếu Miller, cắt ở kinh tuyến 169°T để Chukotka không bị xẻ đôi */
  const R = Math.PI / 180, my = d => 1.25 * Math.log(Math.tan(Math.PI / 4 + .4 * d * R)), K = W / 2 / Math.PI, top = my(79);
  const pr = ([x, y]) => [(x - 11) * R * K + W / 2, (top - my(y)) * K];
  const groups = {};
  const g = topo.objects.countries.geometries.filter(x => { const n = x.properties.name; if (SKIP.includes(n)) return false; if (!of[n]) of[n] = 'chau-phi'; (groups[of[n]] = groups[of[n]] || []).push(n); return true; });
  console.log('Châu Phi:', groups['chau-phi'].join(', '));
  const st = TS.simplify(TS.presimplify(topo), .22);          // độ vuông
  const pts = ring => { const far = ring.some(c => c[0] < -169) && ring.every(c => c[0] < -165); const both = ring.some(c => c[0] > 100) && ring.some(c => c[0] < -160); return ring.map(([x, y]) => pr([far || (both && x < -160) ? x + 360 : x, y])).filter((c, i, a) => !i || Math.hypot(c[0] - a[i - 1][0], c[1] - a[i - 1][1]) > .8); };
  const area = r => Math.abs(r.reduce((s, c, i) => { const n = r[(i + 1) % r.length]; return s + c[0] * n[1] - n[0] * c[1]; }, 0) / 2);
  /* bo góc: đi qua trung điểm mỗi đoạn, đỉnh làm điểm kéo */
  const smooth = r => { r = r.slice(0, -1); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], f = c => c.map(v => v.toFixed(1)).join(' '), n = r.length; return 'M' + f(m(r[n - 1], r[0])) + r.map((c, i) => `Q${f(c)} ${f(m(c, r[(i + 1) % n]))}`).join('') + 'Z'; };
  const out = {};
  for (const k of [...Object.keys(SETS), 'chau-phi']) {
    const m = T.mergeArcs(st, g.filter(x => of[x.properties.name] === k)), geo = T.feature(st, m).geometry;
    const polys = [];
    geo.coordinates.forEach(poly => { const c = poly[0][0]; const t = k === 'tay-au' && c[0] < -30 ? 'my-latinh' : k; (out[t] = out[t] || []).push(...poly.map((r, i) => [pts(r), i])); });
  }
  const res = {}; let n = 0;
  for (const k in out) { res[k] = out[k].filter(([r, hole]) => r.length > 3 && area(r) > (hole ? 40 : 7)).map(([r]) => { n += r.length; return smooth(r); }).join(''); }
  const src = `/* Tạo bởi tools/world/build.js từ Natural Earth 1:50m (dữ liệu công cộng). Khung ${W}×740. */\nconst WORLD = ${JSON.stringify(res)};\n`;
  fs.writeFileSync(path.join(__dirname, '../../js/world-data.js'), src); console.log(n, 'điểm', src.length, 'byte', 'y(-56)=', pr([0, -56])[1].toFixed(0));
}
