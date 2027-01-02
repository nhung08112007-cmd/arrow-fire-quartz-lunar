/* =========================================================
   GAMES — mục Game trong khu Ngoại ngữ. Thêm game mới: thêm một thẻ vào cards().
   Kotoba mở trong khung (js/kotoba.js); dao/, thu/ và witness/ là trang riêng tràn màn, có nút quay về.
   Tiến độ mỗi game nằm ở localStorage riêng của game đó.
   ========================================================= */
const Games = {
  read(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (_) { return {}; } },
  /* bìa là cảnh trong game (img/games/, ghép bằng tools/covers/build.js); màu bảng tên theo từng game ở css .gc-… */
  card(o) {
    return `<a class="game-card gc-${o.id}" href="${o.href}">
      <img src="img/games/${o.id}.png" alt="" width="960" height="552">
      <span class="gc-body"><span class="gc-top"><b>${o.name}</b><em>${o.lang}</em></span>
      <span class="cc-stats">${o.stats.map(s => `<span>${s}</span>`).join('')}${o.dueText ? `<span class="${o.due ? 'hot' : ''}">⏰ ${o.dueText}</span>` : ''}</span>
      <span class="cc-bar"><i style="width:${o.pct}%"></i></span></span>
    </a>`;
  },
  /* Thư Chậm: phá án, HSK 3 */
  thu() {
    const CASES = 20, WORDS = 218, S = this.read('thu-cham-v1'), DAYS = [1, 3, 7], fin = S.fin || {}, n = Object.keys(S.w || {}).length;
    const due = Object.values(fin).filter(r => r.mail < DAYS.length && Date.now() >= r.end + DAYS[r.mail] * DAY).length;
    return this.card({ id: 'thu', href: 'thu/index.html', lang: 'Tiếng Trung', name: 'Thư Chậm · Thám tử bưu cục', stats: [`🔎 ${Object.keys(fin).length}/${CASES} vụ`, `🃏 ${n}/${WORDS} từ HSK 3`], due, dueText: `${due} thư ôn`, pct: n / WORDS * 100 });
  },
  /* Đảo Gọi Tên: sinh tồn, HSK 1–9 */
  dao() {
    const total = 11000, w = Object.values(this.read('dao-goi-ten-v1').words || {}).filter(x => x.lv > 0), n = w.length, due = w.filter(x => x.lv > 1 && x.due < Date.now()).length;
    return this.card({ id: 'dao', href: 'dao/index.html', lang: 'Tiếng Trung', name: 'Đảo Gọi Tên', stats: ['🎮 HSK 1–9', `🃏 ${n}/${total} từ`], due, dueText: `${due} đến hạn`, pct: n / total * 100 });
  },
  /* Phòng phá án tiếng Anh: một thẻ cho mọi vụ, nhiều bối cảnh. Thêm vụ thì thêm [mã, số từ] vào CASES */
  witness() {
    const CASES = [['codicil', 26], ['sleeper', 26], ['curtain', 26], ['lastentry', 26], ['riddle', 26], ['nightingale', 26], ['marrow', 26], ['footprints', 26]], S = CASES.map(v => this.read('witness-' + v[0])), total = CASES.reduce((a, v) => a + v[1], 0), n = S.reduce((a, s) => a + Object.keys(s.learned || {}).length, 0);
    return this.card({ id: 'witness', href: 'witness/index.html', lang: 'Tiếng Anh', name: 'Unreliable Witnesses · Phòng phá án', stats: [`🔎 ${S.filter(s => s.solved).length}/${CASES.length} vụ`, `🃏 ${n}/${total} từ B2–C2`], pct: n / total * 100 });
  },
  section() { return `<section class="lang-sec" id="games"><h2>🎮 Game</h2><div class="game-grid">${this.witness()}${this.thu()}${this.dao()}${Kotoba.card()}</div></section>`; }
};
