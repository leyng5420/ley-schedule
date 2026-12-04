/* LEY DAY'S 1.0: logo chữ L (cùng phong cách chữ B của BINO) */
(function () {
  'use strict';
  const B = window.Bino = window.Bino || {};
  const PATH = 'M36 2.5C41 1 45.5 5.5 44 13C41.5 27 37.5 45 38.5 60C39.2 70 44 75.5 53 74.5C64 73.2 74 67 84 63.5C91 61.2 94.5 66 90.5 72.5C82 85 62 96 38 98C24 99 11 97.5 4 94.5C-1 92.3 1 88.2 8 86C15 83.8 18.5 79 19.5 70C21 52 25.5 26 30.5 8.5C31.6 5 33.3 3.2 36 2.5Z';
  let n = 0;
  // fill: 'grad' (gradient theo chế độ sáng tối) hoặc một màu cụ thể
  function mark(cls, fill) {
    const id = 'bmg' + (++n);
    const grad = !fill || fill === 'grad';
    return '<svg class="' + (cls || 'bmark') + '" viewBox="-1 -1 94 102" aria-hidden="true" focusable="false">' +
      (grad ? '<defs><linearGradient id="' + id + '" x1="0" y1="1" x2="1" y2=".15">' +
        '<stop offset="0" style="stop-color:var(--mk1)"/><stop offset=".55" style="stop-color:var(--mk2)"/><stop offset="1" style="stop-color:var(--mk3)"/></linearGradient></defs>' : '') +
      '<path d="' + PATH + '" fill="' + (grad ? 'url(#' + id + ')' : fill) + '"/></svg>';
  }
  B.brand = { NAME: "LEY DAY'S", PATH, mark };
  const slot = document.getElementById('brandMark');
  if (slot) slot.innerHTML = mark('bmark');
})();
