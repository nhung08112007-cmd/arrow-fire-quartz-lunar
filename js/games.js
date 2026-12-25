/* =========================================================
   GAMES — mục Game trong khu Ngoại ngữ. Thêm game mới: thêm một thẻ vào cards().
   Kotoba mở trong khung (js/kotoba.js); dao/ và thu/ là trang riêng tràn màn, có nút quay về.
   Tiến độ mỗi game nằm ở localStorage riêng của game đó.
   ========================================================= */
const Games = {
  read(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (_) { return {}; } },
  card(o) {
    return `<a class="course-card" href="${o.href}" style="--cc:${o.color}">
      <span class="cc-flag">${Art.badge(o.flag)}</span><h3>${o.name}</h3>
      <div class="cc-stats">${o.stats.map(s => `<span>${s}</span>`).join('')}<span class="${o.due ? 'hot' : ''}">⏰ ${o.dueText}</span></div>
      <div class="cc-bar"><i style="width:${o.pct}%"></i></div>
      <span class="cc-cre">${Art.creature(o.cre, { size: 104, mood: 'joy' })}</span>
    </a>`;
  },
  /* Thư Chậm: phá án, HSK 3 */
  thu() {
    const CASES = 7, WORDS = 84, S = this.read('thu-cham-v1'), DAYS = [1, 3, 7], fin = S.fin || {}, n = Object.keys(S.w || {}).length;
    const due = Object.values(fin).filter(r => r.mail < DAYS.length && Date.now() >= r.end + DAYS[r.mail] * DAY).length;
    return this.card({ href: 'thu/index.html', color: '#ffd1dc', flag: '🇨🇳', name: 'Thư Chậm · Thám tử bưu cục', stats: [`🔎 ${Object.keys(fin).length}/${CASES} vụ`, `🃏 ${n}/${WORDS} từ HSK 3`], due, dueText: `${due} thư ôn`, pct: n / WORDS * 100, cre: 'booky' });
  },
  /* Đảo Gọi Tên: sinh tồn, HSK 1–9 */
  dao() {
    const total = 11000, w = Object.values(this.read('dao-goi-ten-v1').words || {}).filter(x => x.lv > 0), n = w.length, due = w.filter(x => x.lv > 1 && x.due < Date.now()).length;
    return this.card({ href: 'dao/index.html', color: '#cdb9f7', flag: '🇨🇳', name: 'Đảo Gọi Tên', stats: ['🎮 HSK 1–9', `🃏 ${n}/${total} từ`], due, dueText: `${due} đến hạn`, pct: n / total * 100, cre: 'ghost' });
  },
  section() { return `<section class="lang-sec" id="games"><h2>🎮 Game</h2><div class="course-grid">${this.thu()}${this.dao()}${Kotoba.card()}</div></section>`; }
};
