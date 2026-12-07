/* LEY DAY'S 1.3: Friday, robot trợ lý (mã vẫn dùng tên miu cho gọn) */
(function () {
  'use strict';
  const B = window.Bino;

  // Friday: robot trợ lý (đặt tên biến cũ để các phần khác dùng chung)
  const SVG = '<svg class="miu-svg fri" viewBox="0 0 120 130" aria-hidden="true">' +
    '<line x1="60" y1="12" x2="60" y2="27" stroke="#9AA889" stroke-width="3" stroke-linecap="round"/>' +
    '<circle class="fri-led" cx="60" cy="10" r="5.5" fill="#DCE07E"/>' +
    '<rect x="12" y="45" width="11" height="24" rx="4" fill="#AEB99A"/><rect x="97" y="45" width="11" height="24" rx="4" fill="#AEB99A"/>' +
    '<rect x="20" y="26" width="80" height="60" rx="20" fill="#E7EADC"/>' +
    '<rect x="28" y="37" width="64" height="36" rx="13" fill="#132018"/>' +
    '<g class="miu-eyes"><rect x="38" y="47" width="14" height="11" rx="5.5" fill="#DCE07E"/><rect x="68" y="47" width="14" height="11" rx="5.5" fill="#DCE07E"/></g>' +
    '<rect x="51" y="64" width="18" height="3" rx="1.5" fill="#8FC06A"/>' +
    '<rect x="51" y="86" width="18" height="7" fill="#AEB99A"/>' +
    '<rect x="17" y="96" width="11" height="25" rx="5.5" fill="#AEB99A"/><rect x="92" y="96" width="11" height="25" rx="5.5" fill="#AEB99A"/>' +
    '<rect x="27" y="92" width="66" height="36" rx="14" fill="#E7EADC"/>' +
    '<circle cx="60" cy="109" r="8" fill="#2B6634"/><circle class="fri-core" cx="60" cy="109" r="3.6" fill="#DCE07E"/>' +
    '<circle cx="38" cy="102" r="2" fill="#AEB99A"/><circle cx="82" cy="102" r="2" fill="#AEB99A"/>' +
    '<text x="60" y="124" text-anchor="middle" font-size="6.5" font-weight="700" letter-spacing="1.2" fill="#6E7A5C" font-family="system-ui, sans-serif">FRIDAY</text></svg>';

  const BYE = ['Đã rõ. Friday chuyển sang chế độ im lặng trong 2 giờ.', 'Đã ghi nhận. Tạm ngắt thông báo 120 phút.', 'Chế độ yên tĩnh: bật. Friday vẫn theo dõi lịch ở chế độ nền.'];
  const FREQ = { tat: null, it: { gap: 90, max: 2 }, vua: { gap: 45, max: 4 }, nhieu: { gap: 20, max: 8 } };
  const FREQ_LABEL = { tat: 'Tắt', it: 'Ít', vua: 'Vừa', nhieu: 'Nhiều' };

  const fill = t => String(t).replace(/\{ten\}/g, B.state.settings.ten || 'Ley');
  const $ = id => document.getElementById(id);
  let hideTimer = null, phase = 'hidden', kind = 'chat';

  function ms() {
    const st = B.state.settings.miuState;
    const today = B.u.ymd(new Date());
    if (st.day !== today) { st.day = today; st.count = 0; st.said = []; }
    return st;
  }

  // Chọn câu theo tình huống: lịch dày, gần giờ gym, giờ ăn, trời mưa, buổi tối
  function pickLine() {
    const lines = B.state.settings.miu.lines.filter(l => l && l.trim());
    if (!lines.length) return null;
    const ctx = B.miuContext ? B.miuContext() : {};
    const st = ms();
    const h = new Date().getHours() + new Date().getMinutes() / 60;
    const has = (l, re) => re.test(l.toLowerCase());
    const want = [];
    if (ctx.rain) want.push(/mưa|mang theo ô|mang ô/);
    if (ctx.busyHours >= 7) want.push(/nap|ngủ|nghỉ/);
    if (ctx.gymSoon) want.push(/gym|tập/);
    if ((h >= 11.5 && h < 13) || (h >= 18 && h < 19.5)) want.push(/ăn|bữa/);
    if (h >= 19 && h < 22) want.push(/mẹ|gọi/);
    if (h >= 6 && h < 10) want.push(/cây|tưới/);
    const fresh = lines.filter(l => !st.said.includes(l));
    const pool = fresh.length ? fresh : lines;
    for (const re of want) {
      const m = pool.filter(l => has(l, re));
      if (m.length) return m[Math.floor(Math.random() * m.length)];
    }
    const neutral = pool.filter(l => !has(l, /mưa|nap|ngủ trưa/) || (ctx.rain && has(l, /mưa/)));
    const list = neutral.length ? neutral : pool;
    return list[Math.floor(Math.random() * list.length)];
  }

  // opts: { actions: [{ label, fn, primary }], ms, kind: 'remind' }
  function show(text, opts) {
    const box = $('miu');
    if (!box || !text) return false;
    opts = opts || {};
    clearTimeout(hideTimer);
    $('miuText').textContent = fill(text);
    $('miuShoo').hidden = true;
    const acts = $('miuActs');
    acts.innerHTML = '';
    (opts.actions || []).forEach(a => {
      const b = document.createElement('button');
      b.textContent = a.label;
      if (a.primary) b.className = 'primary';
      b.onclick = ev => { ev.stopPropagation(); hide(); if (a.fn) a.fn(); };
      acts.appendChild(b);
    });
    acts.hidden = !(opts.actions && opts.actions.length);
    kind = opts.kind || 'chat';
    box.classList.toggle('remind', kind === 'remind');
    box.hidden = false;
    box.classList.remove('run');
    requestAnimationFrame(() => box.classList.add('up'));
    phase = 'up';
    hideTimer = setTimeout(hide, opts.ms || 12000);
    return true;
  }

  function hide() {
    const box = $('miu');
    if (!box) return;
    clearTimeout(hideTimer);
    box.classList.remove('up');
    phase = 'hidden';
    setTimeout(() => { if (phase === 'hidden') box.hidden = true; }, 500);
  }

  function ask() {
    if (phase !== 'up') return;
    if (kind === 'remind') { hide(); return; }
    clearTimeout(hideTimer);
    $('miuShoo').hidden = false;
    $('miuShoo').focus();
    phase = 'ask';
    hideTimer = setTimeout(hide, 10000);
  }

  function shoo() {
    clearTimeout(hideTimer);
    $('miuText').textContent = BYE[Math.floor(Math.random() * BYE.length)];
    $('miuShoo').hidden = true;
    phase = 'leaving';
    const st = ms();
    st.shooUntil = Date.now() + 2 * 3600 * 1000;
    B.saveSettings();
    setTimeout(() => {
      const box = $('miu');
      box.classList.add('run');
      setTimeout(() => { box.classList.remove('up', 'run'); box.hidden = true; phase = 'hidden'; }, 650);
    }, 1000);
  }

  // Gọi định kỳ: chỉ hiện khi đủ điều kiện
  function maybeShow(force) {
    const s = B.state.settings;
    const f = FREQ[s.miu.freq];
    if (!force && !f) return false;
    if (phase !== 'hidden') return false;
    if (B.isBusyUI && B.isBusyUI()) return false;
    const now = new Date(), h = now.getHours();
    const st = ms();
    if (!force) {
      if (h >= 23 || h < 7) return false;
      if (st.shooUntil > Date.now()) return false;
      if (st.count >= f.max) return false;
      if (Date.now() - st.last < f.gap * 60000) return false;
    }
    const line = pickLine();
    if (!line) return false;
    if (!show(line)) return false;
    st.count++; st.last = Date.now(); st.said.push(line);
    B.saveSettings();
    return true;
  }

  function bind() {
    const cat = $('miuCat');
    if (!cat) return;
    cat.innerHTML = SVG;
    cat.addEventListener('click', () => { if (phase === 'up') ask(); else if (phase === 'ask') hide(); });
    $('miuShoo').addEventListener('click', shoo);
  }

  B.miu = { SVG, FREQ_LABEL, bind, show, hide, maybeShow, fill, isOpen: () => phase !== 'hidden', phase: () => phase, kind: () => kind };
})();
