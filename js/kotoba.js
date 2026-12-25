/* =========================================================
   KOTOBA — game tiếng Nhật N5 (thư mục kotoba/), mở trong khu Ngoại ngữ
   Game chạy trong khung riêng, tiến độ ở localStorage 'kotoba_machi_v1'
   ========================================================= */
const Kotoba = {
  TOTAL: 1176,
  stats() {
    try {
      const s = JSON.parse(localStorage.getItem('kotoba_machi_v1')) || {}, w = Object.values(s.words || {});
      return { n: w.length, due: w.filter(x => x.due <= Date.now()).length };
    } catch (_) { return { n: 0, due: 0 }; }
  },
  card() {
    const s = this.stats();
    return `<a class="course-card" href="#/ngoai-ngu/kotoba" style="--cc:#ffb3f0">
      <span class="cc-flag">${Art.badge('🇯🇵')}</span><h3>言葉の町 · Thị trấn ngôn từ</h3>
      <div class="cc-stats"><span>🎮 25 ga</span><span>🃏 ${s.n}/${this.TOTAL} từ</span><span class="${s.due ? 'hot' : ''}">⏰ ${s.due} đến hạn</span></div>
      <div class="cc-bar"><i style="width:${s.n / this.TOTAL * 100}%"></i></div>
      <span class="cc-cre">${Art.creature('star', { size: 104, mood: 'joy' })}</span>
    </a>`;
  },
  page(view) {
    view.classList.add('full');
    view.innerHTML = `<div class="kt-page"><div class="kt-bar"><a class="btn sm" href="#/ngoai-ngu">← Ngoại ngữ</a><b>言葉の町 · Thị trấn ngôn từ</b></div>
      <iframe class="kt-frame" src="kotoba/index.html" title="Game tiếng Nhật N5" allow="autoplay; clipboard-write"></iframe></div>`;
    const fit = () => { const f = $('.kt-frame', view); if (!f) return removeEventListener('resize', fit); f.style.height = Math.max(480, innerHeight - f.getBoundingClientRect().top - scrollY - 8) + 'px'; };
    addEventListener('resize', fit); requestAnimationFrame(fit);
  }
};
