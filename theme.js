/* LEY DAY'S 1.3: chủ đề màu, kiểu kính gradient, phông chữ, hình nền, chế độ sáng tối */
(function () {
  'use strict';
  const B = window.Bino;

  // a1, a2: màu nhấn sáng (dùng làm nền nút); a1d, a2d: bản đậm (dùng làm chữ trên nền sáng)
  const THEMES = {
    // Theo logo LEY DAY'S: xanh rêu đậm, xanh lá non, vàng bơ, có hạt nhiễu
    binoday:  { ten: 'Lá xanh', a1: '#DCE07E', a2: '#8FC06A', a1d: '#4E5A12', a2d: '#2B6634', grain: true,
      pal: ['#E4E68A', '#8FC06A', '#C9D46A', '#B9D7A0', '#6FA05A', '#F0EFC4', '#DA95AA', '#A8DCC8'],
      dark: { bg: '#0E1810', surface: '#16231A', surface2: '#203224', line: '#2E4431', ink: '#F1F3E6', muted: '#A4B19B' },
      light: { bg: '#F2F1EB', surface: '#FFFEF8', surface2: '#E9ECDB', line: '#DADFC8', ink: '#18281B', muted: '#5C6A56' },
      bgs: {
        dark: 'radial-gradient(120% 55% at 100% 0%, rgba(201,212,106,.20), transparent 62%), radial-gradient(90% 50% at 0% 100%, rgba(52,112,58,.40), transparent 66%), linear-gradient(180deg,#0E1810 0%,#132017 100%)',
        light: 'radial-gradient(120% 55% at 100% 0%, rgba(228,230,138,.55), transparent 62%), radial-gradient(90% 50% at 0% 100%, rgba(111,160,90,.22), transparent 66%), linear-gradient(180deg,#F3F2EC 0%,#ECEEDD 100%)'
      } },
    matcha:   { ten: 'Matcha dâu', a1: '#D8DD80', a2: '#DA95AA', a1d: '#5E6420', a2d: '#A33A65', pal: ['#E3E38D', '#DA95AA', '#A2AD61', '#E9C9D4', '#D1739B', '#F1E8C1', '#C596A6', '#E0E5A2'] },
    bien:     { ten: 'Biển', a1: '#8FD3E8', a2: '#7FA8F0', a1d: '#1D6A82', a2d: '#2E55A8', pal: ['#8FD3E8', '#7FA8F0', '#A7E3D0', '#C9DCF2', '#5D93D6', '#E3F1F7', '#7BB7D6', '#B5C8F2'] },
    hoanghon: { ten: 'Hoàng hôn', a1: '#F6B26B', a2: '#EC7F9A', a1d: '#8C4A10', a2d: '#A02E4D', grad: true, pal: ['#F6B26B', '#EC7F9A', '#F6C98A', '#F2B5A7', '#D9667F', '#FBE3C4', '#E39A7E', '#F0D08A'] },
    oaihuong: { ten: 'Oải hương', a1: '#C9B8EA', a2: '#E8B0CF', a1d: '#55408C', a2d: '#913767', pal: ['#C9B8EA', '#E8B0CF', '#B3C3F0', '#DCD0F2', '#A68BD8', '#F1E9F8', '#D7A6C9', '#BFB1E0'] },
    bacha:    { ten: 'Bạc hà', a1: '#A8DCC8', a2: '#F2C6B4', a1d: '#2A6E59', a2d: '#934D33', pal: ['#A8DCC8', '#F2C6B4', '#C9E8B5', '#D6EEE6', '#7CC3AA', '#FBEADF', '#9CCFC0', '#E8D6A8'] },
    caphe:    { ten: 'Cà phê', a1: '#E0C3A5', a2: '#CF9A78', a1d: '#6E4A2E', a2d: '#86492A', pal: ['#E0C3A5', '#CF9A78', '#D9C8A0', '#EADCCB', '#B98563', '#F3E9DC', '#C4A484', '#D8B48C'] },
    donsac:   { ten: 'Đơn sắc', a1: '#E6E6E6', a2: '#B5B5B5', a1d: '#333333', a2d: '#555555', pal: ['#E6E6E6', '#BDBDBD', '#9E9E9E', '#D6D6D6', '#848484', '#F2F2F2', '#ADADAD', '#CFCFCF'] },
    keongot:  { ten: 'Kẹo ngọt', a1: '#B8E1FF', a2: '#FFC2D4', a1d: '#24619A', a2d: '#A33557', grad: true, pal: ['#B8E1FF', '#FFC2D4', '#C8F2C2', '#FFE7A8', '#D9C4FF', '#FFD9C2', '#A8F0E4', '#F7C6F0'] }
  };

  // Hình nền gradient: mỗi loại có bản cho chế độ tối và sáng để chữ luôn đọc được
  const BGS = {
    theme:   { ten: 'Mặc định', dark: ['#141315', '#2C2B2D'], light: ['#FAF7F5', '#EFE9EC'] },
    dau:     { ten: 'Đêm dâu', dark: ['#161214', '#4A2C3A'], light: ['#FFF6F9', '#F5DCE6'] },
    rung:    { ten: 'Rừng matcha', dark: ['#121512', '#33402A'], light: ['#F7F9EE', '#E3E9C6'] },
    bien:    { ten: 'Biển đêm', dark: ['#0E131C', '#1E3552'], light: ['#F2F8FC', '#D8E8F5'] },
    chieu:   { ten: 'Chiều tà', dark: ['#1A1213', '#4C2C22'], light: ['#FFF5EE', '#FADBC8'] },
    tim:     { ten: 'Oải hương', dark: ['#15121C', '#352A4D'], light: ['#F8F4FD', '#E6DCF6'] },
    chi:     { ten: 'Than chì', dark: ['#101010', '#2C2C2C'], light: ['#FBFBFB', '#E8E8E8'] }
  };

  // Kiểu kính gradient (glassmorphism): 3 màu cho nền và màu nhấn
  const GLASS = {
    troi:  { ten: 'Bầu trời', c: ['#38BDF8', '#6366F1', '#C084FC'] },
    la:    { ten: 'Lá xanh', c: ['#DCE07E', '#5FB36B', '#2B8A5A'] },
    dao:   { ten: 'Hồng đào', c: ['#FDA4AF', '#F472B6', '#FBBF24'] },
    bien:  { ten: 'Biển', c: ['#22D3EE', '#3B82F6', '#2DD4BF'] },
    chieu: { ten: 'Hoàng hôn', c: ['#FDBA74', '#F43F5E', '#8B5CF6'] },
    tim:   { ten: 'Oải hương', c: ['#A5B4FC', '#A855F7', '#F0ABFC'] }
  };
  // Phông chữ: Manrope (file manrope.ttf trong repo) hoặc Be Vietnam Pro (Google Fonts)
  const FONTS = {
    manrope: { ten: 'Manrope', css: "'Manrope', 'Be Vietnam Pro', system-ui, -apple-system, 'Segoe UI', sans-serif" },
    bevn: { ten: 'Be Vietnam Pro', css: "'Be Vietnam Pro', system-ui, -apple-system, 'Segoe UI', sans-serif" }
  };
  const W_HEAD = { 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold' };
  const W_BODY = { 300: 'Light', 400: 'Regular', 500: 'Medium' };

  const rgbOf = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const hexOf = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
  const mix = (a, b, t) => { const x = rgbOf(a), y = rgbOf(b); return hexOf(x.map((v, i) => v + (y[i] - v) * t)); };
  const rgba = (h, a) => 'rgba(' + rgbOf(h).join(',') + ',' + a + ')';
  function glassBg(c, dark) {
    return [
      'radial-gradient(46% 30% at 10% 12%, ' + rgba(c[0], dark ? .50 : .70) + ', transparent 72%)',
      'radial-gradient(40% 28% at 94% 30%, ' + rgba(c[2], dark ? .45 : .60) + ', transparent 72%)',
      'radial-gradient(55% 36% at 72% 90%, ' + rgba(c[1], dark ? .50 : .55) + ', transparent 72%)',
      'radial-gradient(36% 26% at 18% 70%, ' + rgba(c[2], dark ? .30 : .38) + ', transparent 72%)',
      'linear-gradient(118deg, transparent 36%, ' + rgba(c[0], dark ? .16 : .22) + ' 47%, ' + rgba(c[1], dark ? .24 : .30) + ' 53%, transparent 66%)',
      dark ? 'linear-gradient(180deg, #0D0F23 0%, #15183A 100%)' : 'linear-gradient(180deg, #F2F4FD 0%, #E5E8F8 100%)'
    ].join(',');
  }

  const BORDERS = { none: 'Không viền', thin: 'Viền mảnh', bold: 'Viền đậm', dashed: 'Nét đứt' };
  const MODES = { light: 'Sáng', dark: 'Tối', auto: 'Tự động' };

  // Bảng màu đầy đủ để chọn màu cho lịch
  const PALETTE = ['#E3E38D', '#D8DD80', '#A2AD61', '#E9C9D4', '#DA95AA', '#D1739B', '#C596A6', '#BD5D5E', '#F1E8C1',
    '#F6B26B', '#EC7F9A', '#8FD3E8', '#7FA8F0', '#A8DCC8', '#C9B8EA', '#E0C3A5', '#B5B5B5', '#FFE7A8'];

  // Bảng màu mở rộng (Ley gửi ngày 7/12/2026), xếp theo nhóm, sáng đến tối
  const MORE = [
    { ten: "Hồng", mau: ['#FFC0CB', '#FFB6C1', '#FFAEE5', '#D8BFD8', '#DDA0DD', '#EE82EE', '#FF69B4', '#DB7093', '#DA70D6', '#FF1493', '#FF00FF', '#C71585', '#8B008B', '#800080'] },
    { ten: "Tím", mau: ['#9370DB', '#BA55D3', '#8A2BE2', '#9932CC', '#9400D3', '#4B0082'] },
    { ten: "Xanh dương", mau: ['#E6E6FA', '#87CEFA', '#87CEEB', '#7B68EE', '#6495ED', '#6A5ACD', '#4169E1', '#1E90FF', '#778899', '#708090', '#0000FF', '#00BFFF', '#4682B4', '#0000CD', '#483D8B', '#00008B', '#191970', '#000080'] },
    { ten: "Xanh ngọc", mau: ['#E0FFFF', '#AFEEEE', '#B0E0E6', '#ADD8E6', '#7FFFD4', '#66CDAA', '#40E0D0', '#40D1CC', '#5F9EA0', '#00FFFF', '#00FA9A', '#20B2AA', '#00CED1', '#008B8B', '#008080', '#2F4F4F'] },
    { ten: "Xanh lá", mau: ['#98FB98', '#90EE90', '#ADFF2F', '#00FF7F', '#32CD32', '#9ACD32', '#00FF00', '#7FFF00', '#7CFC00', '#3CB371', '#6BBE23', '#2E8B57', '#00B000', '#228B22', '#556B2F', '#006400'] },
    { ten: "Vàng, kem", mau: ['#FFFACD', '#FFF2BF', '#FBFFB2', '#EEE8AA', '#F0E68C', '#BDB768', '#FFFF00', '#FFD700', '#DAA520', '#BF8C0F', '#B8860B', '#808000'] },
    { ten: "Cam, nâu", mau: ['#FAF0E6', '#FAEBD7', '#FFEBCD', '#FFE4C4', '#FFDAB9', '#FFE4B5', '#FFDEAD', '#F5DEB3', '#FFA07A', '#DEB887', '#E9967A', '#D2B48C', '#F4A460', '#FF7F50', '#CD853F', '#FFA500', '#FF8C00', '#FF4500', '#D2691E', '#A0522D', '#884513'] },
    { ten: "Đỏ", mau: ['#FFE8E8', '#FFE4E1', '#F08080', '#FA8072', '#BC8F8F', '#FF6347', '#CD5C5C', '#FF0000', '#DC143C', '#B22222', '#A52A2A', '#8B0000', '#800000'] },
    { ten: "Trắng, xám, đen", mau: ['#FFFFFF', '#F5FFFA', '#FFF0F5', '#FFF5EE', '#F5F5F5', '#DCDCDC', '#D3D3D3', '#C0C0C0', '#A9A9A9', '#808080', '#696969', '#000000'] }
  ];
  const MORE_SET = new Set([].concat(...MORE.map(g => g.mau)));
  // Khối "Thêm màu" xổ xuống, dùng chung cho màu lịch và màu riêng từng mục
  function moreHtml(act, sel, quick) {
    const cur = String(sel || '').toUpperCase();
    const inQuick = (quick || []).some(q => String(q).toUpperCase() === cur);
    const open = !!cur && MORE_SET.has(cur) && !inQuick;
    return '<details class="morecol"' + (open ? ' open' : '') + '><summary>Thêm màu (' + MORE_SET.size + ' màu)' +
      (cur && !inQuick ? '<span class="mcur"><i style="background:' + cur + '"></i>' + cur + '</span>' : '') + '</summary>' +
      MORE.map(g => '<div class="mgroup"><span class="mglab">' + g.ten + '</span><div class="swatches">' + g.mau.map(p =>
        '<button type="button" class="sw" data-act="' + act + '" data-v="' + p + '" aria-pressed="' + (cur === p) + '" aria-label="Màu ' + p + '" title="' + p + '" style="--c:' + p + '"></button>').join('') +
        '</div></div>').join('') + '</details>';
  }

  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : { matches: true };
  const resolvedMode = s => (s.mode === 'auto' ? (mq.matches ? 'dark' : 'light') : (s.mode === 'light' ? 'light' : 'dark'));

  function apply() {
    const s = B.state.settings;
    const t = THEMES[s.theme] || THEMES.binoday;
    const mode = resolvedMode(s);
    const root = document.documentElement;
    root.dataset.mode = mode;
    root.dataset.border = BORDERS[s.border] ? s.border : 'none';
    const set = (k, v) => root.style.setProperty(k, v);
    set('--a1', t.a1); set('--a2', t.a2); set('--a1d', t.a1d); set('--a2d', t.a2d);
    set('--acc1', mode === 'dark' ? t.a1 : t.a1d);
    set('--acc2', mode === 'dark' ? t.a2 : t.a2d);
    set('--acc-inv', mode === 'dark' ? t.a1d : t.a1);
    set('--r-card', Math.max(4, Math.min(28, +s.radius || 18)) + 'px');
    // Màu nền và bề mặt riêng của chủ đề (nếu có), không thì dùng mặc định trong style.css
    const sf = t[mode];
    [['--bg', 'bg'], ['--surface', 'surface'], ['--surface-2', 'surface2'], ['--line', 'line'], ['--ink', 'ink'], ['--muted', 'muted']].forEach(([k, f]) => {
      if (sf && sf[f]) set(k, sf[f]); else root.style.removeProperty(k);
    });
    if (t.grain) root.dataset.grain = '1'; else delete root.dataset.grain;

    const layer = document.getElementById('bgLayer');
    const img = s.bg === 'image' ? B.images['bg'] : null;
    if (layer) {
      if (img) {
        const scrim = mode === 'dark' ? 'rgba(14,13,15,.62)' : 'rgba(250,247,245,.68)';
        layer.style.backgroundImage = 'linear-gradient(' + scrim + ',' + scrim + '),url("' + img + '")';
      } else {
        const g = (BGS[s.bg] || BGS.theme)[mode];
        layer.style.backgroundImage = s.bg === 'theme' && t.bgs ? t.bgs[mode] : 'linear-gradient(180deg,' + g[0] + ' 0%,' + g[1] + ' 100%)';
      }
    }
    const g0 = s.bg === 'theme' && sf ? sf.bg : (BGS[s.bg] || BGS.theme)[mode][0];
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', g0);

    // Phông chữ: chữ chính (tiêu đề, tên lịch) dùng --w-head, chữ phụ dùng --w-body
    const fnt = FONTS[s.font] || FONTS.manrope;
    set('--font', fnt.css); set('--display', fnt.css);
    set('--w-head', String(W_HEAD[s.wHead] ? +s.wHead : 700));
    set('--w-body', String(W_BODY[s.wBody] ? +s.wBody : 400));

    // Kiểu kính gradient: đè lên màu nền, bề mặt và màu nhấn của chủ đề
    root.style.removeProperty('--card-ink');
    if (s.layout !== 'glass') { delete root.dataset.layout; delete root.dataset.gcard; return; }
    const g = s.glass || {};
    const c = [g.c1, g.c2, g.c3].map((v, i) => B.u.isHex(v) ? v.toUpperCase() : GLASS.troi.c[i]);
    const dark = mode === 'dark';
    const al = Math.max(.2, Math.min(.85, (+g.a || 55) / 100));
    root.dataset.layout = 'glass';
    root.dataset.gcard = g.the === 'dac' ? 'dac' : 'kinh';
    delete root.dataset.grain;
    set('--g1', c[0]); set('--g2', c[1]); set('--g3', c[2]);
    set('--bg', dark ? '#101330' : '#EEF1FB');
    set('--surface', dark ? 'rgba(255,255,255,' + (al * .18).toFixed(3) + ')' : 'rgba(255,255,255,' + al + ')');
    set('--surface-2', dark ? 'rgba(255,255,255,' + (al * .26).toFixed(3) + ')' : 'rgba(255,255,255,' + Math.min(.92, al + .18).toFixed(2) + ')');
    set('--line', dark ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.78)');
    set('--ink', dark ? '#EEF0FF' : '#1C2045');
    set('--muted', dark ? '#A8AED3' : '#5A6088');
    set('--a1', c[0]); set('--a2', c[1]);
    set('--a1d', mix(c[1], '#000000', .35)); set('--a2d', mix(c[1], '#000000', .15));
    set('--acc1', dark ? mix(c[0], '#FFFFFF', .2) : mix(c[1], '#000000', .25));
    set('--acc2', dark ? mix(c[1], '#FFFFFF', .3) : mix(c[1], '#000000', .35));
    set('--acc-inv', dark ? mix(c[1], '#000000', .4) : mix(c[0], '#FFFFFF', .2));
    set('--card-ink', B.u.inkFor(mix(c[0], c[1], .5)));
    if (layer && !img) layer.style.backgroundImage = glassBg(c, dark);
    if (meta) meta.setAttribute('content', dark ? '#101330' : '#EEF1FB');
  }

  if (mq.addEventListener) mq.addEventListener('change', () => { if (B.state && B.state.settings.mode === 'auto') { apply(); if (B.onThemeChange) B.onThemeChange(); } });

  // Cách tô thẻ theo lịch: màu đơn, gradient hoặc ảnh
  function fillVars(cal, mau) {
    const ci = B.u.inkFor(mau);
    if (cal && cal.fill === 'gradient') {
      const m2 = B.u.isHex(cal.mau2) ? cal.mau2 : (THEMES[B.state.settings.theme] || THEMES.binoday).a1;
      return '--c:' + mau + ';--ci:' + ci + ';--fill:linear-gradient(135deg,' + mau + ' 0%,' + m2 + ' 100%)';
    }
    if (cal && cal.fill === 'image' && cal.imageId && B.images[cal.imageId]) {
      return '--c:' + mau + ';--ci:#FFF8FB;--fill:linear-gradient(rgba(20,16,20,.5),rgba(20,16,20,.5)),url(&quot;' + B.images[cal.imageId] + '&quot;) center/cover';
    }
    return '--c:' + mau + ';--ci:' + ci;
  }

  B.theme = { THEMES, BGS, BORDERS, MODES, PALETTE, MORE, moreHtml, GLASS, FONTS, W_HEAD, W_BODY, mix, apply, fillVars, resolvedMode };
})();
