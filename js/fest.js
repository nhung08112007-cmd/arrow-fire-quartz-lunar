/* =========================================================
   LỄ HỘI — ngày nào hiện cảnh nào, và bảng chọn trong Cài đặt.
   settings.fest = auto (theo ngày) | tên lễ | off
   Dương lịch: from–to dạng tháng*100+ngày. Âm lịch: days là ngày lễ theo lịch Việt Nam từng năm, hiện trước/sau mấy ngày.
   Sau 2035 thì tính bằng Intl (lịch Trung Quốc, có năm lệch một ngày, ví dụ Tết 2027).
   ========================================================= */
const Fest = (() => {
  const LIST = {
    nammoi: { name: 'Năm mới', when: '27/12 – 5/1', hi: 'Năm mới rực rỡ', from: 1227, to: 105, ground: '#f6f0ff' },
    tet: { name: 'Tết Nguyên Đán', when: 'từ 14 ngày trước Tết đến mùng 10', hi: 'Tết ấm áp', lunar: [1, 1], days: '2026-02-17 2027-02-06 2028-01-26 2029-02-13 2030-02-02 2031-01-23 2032-02-11 2033-01-31 2034-02-19 2035-02-08', before: 14, after: 9, ground: '#ffeccb' },
    hanami: { name: 'Hanami', when: '20/3 – 15/4', hi: 'Mùa anh đào dịu dàng', from: 320, to: 415, ground: '#c9efa8' },
    thieunhi: { name: 'Tết Thiếu nhi', when: '25/5 – 3/6', hi: 'Hôm nay làm trẻ con nhé', from: 525, to: 603, ground: '#b9ec96' },
    tanabata: { name: 'Thất Tịch', when: '1/7 – 10/7', hi: 'Ước một điều đi', from: 701, to: 710, ground: '#94cda6' },
    trungthu: { name: 'Trung Thu', when: 'từ mùng 1 đến 17 tháng 8 âm', hi: 'Trung Thu tròn đầy', lunar: [8, 15], days: '2026-09-25 2027-09-15 2028-10-03 2029-09-22 2030-09-12 2031-10-01 2032-09-19 2033-09-08 2034-09-27 2035-09-16', before: 14, after: 2, ground: '#ffd9ae' },
    halloween: { name: 'Halloween', when: '18/10 – 1/11', hi: 'Bánh kẹo hay bị ghẹo', from: 1018, to: 1101, ground: '#dcb8e8' },
    noel: { name: 'Giáng Sinh', when: '10/12 – 26/12', hi: 'Giáng Sinh an lành', from: 1210, to: 1226, ground: '#ffffff' },
  };
  const lunar = d => { try { const o = {}; new Intl.DateTimeFormat('en-u-ca-chinese', { month: 'numeric', day: 'numeric' }).formatToParts(d).forEach(x => o[x.type] = x.value); return /^\d+$/.test(o.month) ? [+o.month, +o.day] : [0, 0]; } catch (_) { return [0, 0]; } };
  function today(now = new Date()) {
    const md = (now.getMonth() + 1) * 100 + now.getDate();
    for (const k in LIST) {
      const f = LIST[k];
      if (f.lunar) {
        const day = f.days.split(' ').find(d => d.startsWith(now.getFullYear()));
        if (day) { const n = Math.round((new Date(day + 'T12:00') - new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12)) / 864e5); if (n <= f.before && n >= -f.after) return k; }
        else for (let i = -f.after; i <= f.before; i++) { const [m, d] = lunar(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, 12)); if (m === f.lunar[0] && d === f.lunar[1]) return k; }
      } else if (f.from <= f.to ? md >= f.from && md <= f.to : md >= f.from || md <= f.to) return k;
    }
    return '';
  }
  const pick = () => { const s = Store.settings().fest; return s === 'off' || LIST[s] ? s : 'auto'; };
  const cur = () => { const p = pick(); return p === 'auto' ? today() : p === 'off' ? '' : p; };
  const get = () => LIST[cur()] || null;
  /* tranh cho Sảnh; lỗi vẽ thì Sảnh vẫn hiện như thường */
  function scene() { const k = cur(); if (!k) return ''; try { return `<div class="fest" data-fest="${k}">${FK.draw(FestScenes[k]())}</div>`; } catch (e) { console.warn('Cảnh lễ lỗi', e); return ''; } }

  const face = k => { const [o, x] = FestScenes.FACES[k](); return `<svg class="art" viewBox="-6 -20 112 118" width="84" height="88" stroke-linejoin="round" stroke-linecap="round">${Cozy.wrap(Cozy.soft(TAMA.mascot(o) + x))}</svg>`; };
  function options() {
    const p = pick(), t = today();
    const b = (v, ic, n, s) => `<button class="fs-opt ${p === v ? 'on' : ''}" data-v="${v}" aria-pressed="${p === v}"><span>${ic}</span><b>${n}</b><small>${s}</small></button>`;
    return b('auto', Art.creature('star', { size: 78, mood: 'joy' }), 'Theo ngày', t ? `đang là ${LIST[t].name}` : 'hôm nay không có lễ') + Object.keys(LIST).map(k => b(k, face(k), LIST[k].name, LIST[k].when)).join('') + b('off', Art.creature('mascot', { size: 78, mood: 'sleep' }), 'Tắt', 'Sảnh ngày thường');
  }
  const section = () => `<section class="set-sec"><h2>🏮 Lễ hội</h2><p class="muted">Tới gần ngày lễ, đầu trang Sảnh đổi thành một cảnh lớn của lễ đó. Bạn cũng có thể chọn sẵn một lễ để hiện quanh năm.</p><div class="fs-opts" id="fsOpts">${options()}</div></section>`;
  function bind(box) {
    box.onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; const S = Store.settings(), v = b.dataset.v; S.fest = v; Store.save('settings');
      $$('.fs-opt', box).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      toast(v === 'off' ? 'Đã tắt cảnh lễ hội' : v === 'auto' ? 'Cảnh lễ sẽ hiện theo ngày' : `Sảnh đã đổi sang ${LIST[v].name}`); };
  }
  return { LIST, today, cur, get, scene, section, bind };
})();
