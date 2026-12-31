/* Sinh js/data/roots.js cho Vườn chữ: chữ Hán có mặt ở cả từ HSK (cấp 1–6) lẫn từ Minna N5.
   Chạy: node tools/vuon/build.js */
const fs = require('fs'), rd = f => fs.readFileSync('js/data/' + f, 'utf8');
const H = eval(rd('hsk3.js') + ';HSK3_PACK').units, H5 = eval(rd('hsk59.js') + ';HSK59_UNITS'), M = eval(rd('minna-n5.js') + ';MINNA_N5').lessons;
const isH = c => /[\u4e00-\u9fff]/.test(c);
/* chữ Nhật giản thể ↔ chữ Trung giản thể khác hình */
const J2C = Object.fromEntries('書书 話话 語语 読读 車车 電电 東东 見见 長长 時时 間间 門门 開开 閉闭 飲饮 飯饭 館馆 駅驿 銀银 紙纸 絵绘 終终 続续 練练 習习 調调 買买 売卖 員员 質质 貸贷 頭头 顔颜 風风 飛飞 馬马 魚鱼 鳥鸟 黒黑 齢龄 歯齿 楽乐 薬药 気气 円圆 図图 国国 園园 医医 広广 庭庭 弁辩 強强 帰归 遅迟 運运 動动 働动 転转 軽轻 週周 達达 遠远 選选 連连 結结 節节 約约 紅红 細细 経经 済济 漢汉 学学 覚觉 写写 会会 伝传 個个 備备 優优 億亿 児儿 両两 円圆 写写 処处 分分 別别 労劳 務务 勝胜 歓欢 歩步 残残 毎每 氷冰 決决 況况 涼凉 温温 満满 漁渔 点点 無无 熱热 営营 牀床 状状 現现 産产 画画 発发 県县 着着 礼礼 種种 積积 窓窗 競竞 筆笔 簡简 糸丝 緑绿 線线 罰罚 義义 聞闻 職职 聴听 肉肉 脳脑 興兴 荘庄 葉叶 蔵藏 術术 衛卫 複复 親亲 観观 計计 記记 訪访 設设 許许 試试 詞词 認认 説说 課课 談谈 論论 謝谢 識识 議议 護护 豊丰 財财 貧贫 貴贵 費费 賀贺 資资 賞赏 贈赠 辞辞 農农 辺边 進进 過过 違违 郵邮 鉄铁 録录 鐘钟 閣阁 関关 陽阳 階阶 際际 険险 雑杂 難难 雲云 静静 順顺 題题 願愿 類类 食食 飾饰 髪发 鮮鲜 麦麦 黄黄 図图 対对 専专 将将 島岛 師师 幾几 庫库 張张 従从 悪恶 応应 戦战 戻戾 払拂 抜拔 挙举 換换 撃击 数数 昼昼 暁晓 暦历 術术 機机 権权 橋桥 檢检 検检 様样 歳岁 歴历 殺杀 楼楼 極极 標标 樹树 沢泽 浅浅 湯汤 準准 滅灭 災灾 煙烟 燈灯 灯灯 牛牛 独独 獣兽 環环 異异 痩瘦 皿皿 盗盗 監监 総总 絶绝 給给 統统 綺绮 缶罐 羅罗 聖圣 芸艺 華华 薄薄 虫虫 裏里 製制 規规 視视 覧览 触触 証证 評评 詳详 誌志 語语 誤误 誰谁 請请 諸诸 講讲 貨货 販贩 買买 賛赞 賢贤 贅赘 趣趣 跡迹 踊踊 輪轮 輸输 辛辛 適适 遊游 還还 郷乡 醤酱 針针 銭钱 録录 鏡镜 鍵键 閲阅 闇暗 防防 陸陆 隣邻 隻只 離离 電电 霊灵 靴靴 頂顶 頃顷 項项 預预 頼赖 額额 顕显 飼饲 餅饼 駐驻 騒骚 験验 驚惊 鳴鸣 塩盐 麺面 体体 声声 売卖 変变 売卖 覚觉 焼烧 渇渴 予预 価价 倹俭 写写 冊册 剣剑 単单 厳严 参参 呉吴 喫吃 嘆叹 団团 圏圈 堅坚 塁垒 壊坏 夢梦 奥奥 妻妻 婦妇 媽妈 宝宝 実实 審审 寧宁 専专 導导 届届 層层 岡冈 峠峠 帯带 幹干 廃废 弾弹 彫雕 復复 徴征 徳德 悩恼 慣惯 憶忆 懐怀 担担 拡扩 掃扫 採采 揚扬 損损 携携 敵敌 斉齐 旧旧 昇升 映映 晩晚 暖暖 東东 棄弃 棟栋 業业 構构 横横 橋桥 欧欧 欲欲 歓欢 泳泳 浄净 涙泪 渡渡 測测 港港 湿湿 満满 濃浓 瀬濑 為为 爺爷 牧牧 犬犬 猫猫 率率 球球 甘甘 畑畑 畳叠 療疗 皮皮 眠眠 確确 磁磁 祝祝 税税 穏稳 筋筋 箱箱 築筑 粧妆 純纯 紹绍 組组 締缔 編编 縁缘 縄绳 織织 署署 肺肺 腕腕 臓脏 舎舍 舞舞'.split(' ').map(x => [...x]));
const toC = c => J2C[c] || c, HV = {}, zh = {}, ja = {};
const add = (hv, w) => { const h = [...w].filter(isH), s = (hv || '').toLowerCase().split(/[·;,/(]/)[0].trim().split(/\s+/); if (h.length === s.length) h.forEach((c, i) => { (HV[c] = HV[c] || {})[s[i]] = (HV[c][s[i]] || 0) + (h.length === 1 ? 3 : 1); }); };
[...H, ...H5].forEach((u, lv) => u.cards.forEach(k => { const m = (k.usage || '').match(/Hán Việt:\s*([^·;(]+)/); if (m) add(m[1], k.word); if (lv < 6) [...new Set([...k.word].filter(isH))].forEach(c => (zh[c] = zh[c] || []).push([k.word, k.ipa, k.meaning, lv + 1])); }));
M.forEach(L => L.rows.forEach(r => { const w = (r[1] || '').replace(/[［\[（(].*?[］\]）)]/g, '').replace(/[～~]/g, ''); if (!w || w.length > 7) return; [...new Set([...w].filter(isH))].forEach(c => { const k = toC(c); (ja[k] = ja[k] || []).push([w, r[0].replace(/[［\[（(].*?[］\]）)]/g, ''), r[3], L.n, c]); }); }));
const short = s => String(s).split(/[;；]/)[0].trim(), out = [];
for (const c of Object.keys(ja)) {
  if (!zh[c]) continue; const hv = { 冷: 'lãnh', 吃: 'ngật' }[c] || Object.entries(HV[c] || {}).sort((a, b) => b[1] - a[1])[0]?.[0]; if (!hv) continue;
  const pick = (a, n) => { const s = new Set(); return a.filter(x => !s.has(x[0]) && s.add(x[0])).sort((x, y) => (x[3] - y[3]) || (x[0].length - y[0].length)).slice(0, n); };
  const j = pick(ja[c], 5); out.push([c, j[0][4] !== c ? j[0][4] : '', hv, pick(zh[c], 5).map(x => [x[0], x[1], short(x[2]), x[3]]), j.map(x => [x[0], x[1], short(x[2]), x[3]])]);
}
out.sort((a, b) => (b[3].length + b[4].length) - (a[3].length + a[4].length) || a[4][0][3] - b[4][0][3]);
fs.writeFileSync('js/data/roots.js', '/* SINH TỰ ĐỘNG bằng tools/vuon/build.js, đừng sửa tay. [chữ, dạng Nhật nếu khác, âm Hán Việt, từ Trung[chữ, pinyin, nghĩa, cấp HSK], từ Nhật[chữ, kana, nghĩa, bài Minna]] */\nconst ROOTS = ' + JSON.stringify(out) + ';\n');
console.log(out.length, 'gốc'); console.log(out.slice(0, 260).map(x => x[0] + x[1] + ':' + x[2]).join(' ')); console.log(JSON.stringify(out[0])); console.log('không khớp:', Object.keys(ja).filter(c => !zh[c]).join(''));
