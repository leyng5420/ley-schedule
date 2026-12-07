/* LEY DAY'S 1.3: gói lịch thêm sẵn cho Ley (7/12/2026). Chạy một lần, chỉ THÊM, không xóa gì đang có.
   Gồm: khung Đi làm T2–T6, Tự học buổi tối T2–T6, Popping tối T6, deadline học kỳ 2611 (PTSP, QTMK)
   và việc cần làm cụ thể trong từng buổi tự học để kịp deadline. */
(function () {
  'use strict';
  const B = window.Bino = window.Bino || {};
  const GOI = 'ley-hk2611-v1';
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const slug = s => B.u.slug(s || '');

  // Deadline lấy từ file Lich_hoc_HK2611_PTSP_QTMK.ics: [uid, tên, ngày hạn, giờ hạn, mô tả]
  const DL = [
    [
    "elolms-2611-0-BADM2331@ley",
    "BADM2331 (KT Chương 1 - gia hạn)",
    "2026-12-07",
    "23:55",
    "Môn: Phát triển sản phẩm mới - 2611\nHạn nộp: 23:55 ngày 7/12/2026\nHạn chính thức 30/11 đã qua. Làm trong thời gian gia hạn bị trừ 20% điểm.\nLink: https://elolms.ou.edu.vn/mod/quiz/view.php?id=578713"
    ],
    [
    "elolms-2611-1-BADM2331@ley",
    "BADM2331 (KT Chương 2)",
    "2026-12-07",
    "23:55",
    "Môn: Phát triển sản phẩm mới - 2611\nHạn nộp: 23:55 ngày 7/12/2026\nGia hạn đến 14/12 (trừ 20%).\nLink: https://elolms.ou.edu.vn/mod/quiz/view.php?id=578765"
    ],
    [
    "elolms-2611-2-BADM2331@ley",
    "BADM2331 (Thảo luận Chủ đề 1)",
    "2026-12-13",
    "23:55",
    "Môn: Phát triển sản phẩm mới - 2611\nHạn nộp: 23:55 ngày 13/12/2026\nDiễn đàn Thảo luận nội dung. Bài đăng sau hạn không được tính.\nLink: https://elolms.ou.edu.vn/mod/forum/view.php?id=578654"
    ],
    [
    "elolms-2611-3-BADM2331@ley",
    "BADM2331 (KT Chương 3)",
    "2026-12-21",
    "23:55",
    "Môn: Phát triển sản phẩm mới - 2611\nHạn nộp: 23:55 ngày 21/12/2026\nGia hạn đến 28/12 (trừ 20%).\nLink: https://elolms.ou.edu.vn/mod/quiz/view.php?id=578828"
    ],
    [
    "elolms-2611-4-BADM2331@ley",
    "BADM2331 (KT Chương 4)",
    "2026-12-28",
    "23:55",
    "Môn: Phát triển sản phẩm mới - 2611\nHạn nộp: 23:55 ngày 28/12/2026\nGia hạn đến 4/1 (trừ 20%).\nLink: https://elolms.ou.edu.vn/course/view.php?id=4467"
    ],
    [
    "elolms-2611-5-BADM2331@ley",
    "BADM2331 (Thảo luận Chủ đề 2)",
    "2027-01-03",
    "23:55",
    "Môn: Phát triển sản phẩm mới - 2611\nHạn nộp: 23:55 ngày 3/1/2027\nDiễn đàn Thảo luận nội dung. Bài đăng sau hạn không được tính.\nLink: https://elolms.ou.edu.vn/course/view.php?id=4467"
    ],
    [
    "elolms-2611-6-BADM2331@ley",
    "BADM2331 (KT Chương 5)",
    "2027-01-04",
    "23:55",
    "Môn: Phát triển sản phẩm mới - 2611\nHạn nộp: 23:55 ngày 4/1/2027\nGia hạn đến 11/1 (trừ 20%).\nLink: https://elolms.ou.edu.vn/course/view.php?id=4467"
    ],
    [
    "elolms-2611-7-BADM2331@ley",
    "BADM2331 (Thảo luận Chủ đề 3)",
    "2027-01-17",
    "23:55",
    "Môn: Phát triển sản phẩm mới - 2611\nHạn nộp: 23:55 ngày 17/1/2027\nDiễn đàn Thảo luận nội dung. Bài đăng sau hạn không được tính.\nLink: https://elolms.ou.edu.vn/course/view.php?id=4467"
    ],
    [
    "elolms-2611-8-BADM2331@ley",
    "BADM2331 (KT Chương 6)",
    "2027-01-18",
    "23:55",
    "Môn: Phát triển sản phẩm mới - 2611\nHạn nộp: 23:55 ngày 18/1/2027\nGia hạn đến 15/2 (trừ 20%).\nLink: https://elolms.ou.edu.vn/course/view.php?id=4467"
    ],
    [
    "elolms-2611-9-BADM2331@ley",
    "BADM2331 (Nộp Đề án môn học (điểm cuối kỳ))",
    "2027-02-15",
    "23:55",
    "Môn: Phát triển sản phẩm mới - 2611\nHạn nộp: 23:55 ngày 15/2/2027\nDự án nhóm. KHÔNG GIA HẠN.\nLink: https://elolms.ou.edu.vn/mod/assign/view.php?id=578990"
    ],
    [
    "elolms-2611-10-MARK03032@ley",
    "MARK03032 (KT Chương 1 - gia hạn)",
    "2026-12-07",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 7/12/2026\nHạn chính thức 30/11 đã qua. Làm trong thời gian gia hạn bị trừ 20% điểm.\nLink: https://elolms.ou.edu.vn/mod/quiz/view.php?id=585918"
    ],
    [
    "elolms-2611-11-MARK03032@ley",
    "MARK03032 (KT Chương 2)",
    "2026-12-07",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 7/12/2026\nGia hạn đến 14/12.\nLink: https://elolms.ou.edu.vn/mod/quiz/view.php?id=585984"
    ],
    [
    "elolms-2611-12-MARK03032@ley",
    "MARK03032 (Thảo luận Chủ đề 1)",
    "2026-12-13",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 13/12/2026\nDiễn đàn Thảo luận nội dung.\nLink: https://elolms.ou.edu.vn/mod/forum/view.php?id=585817"
    ],
    [
    "elolms-2611-13-MARK03032@ley",
    "MARK03032 (KT Chương 3)",
    "2026-12-14",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 14/12/2026\nGia hạn đến 21/12.\nLink: https://elolms.ou.edu.vn/mod/quiz/view.php?id=586046"
    ],
    [
    "elolms-2611-14-MARK03032@ley",
    "MARK03032 (KT Chương 4)",
    "2026-12-21",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 21/12/2026\nGia hạn đến 28/12.\nLink: https://elolms.ou.edu.vn/mod/quiz/view.php?id=586142"
    ],
    [
    "elolms-2611-15-MARK03032@ley",
    "MARK03032 (KT Chương 5)",
    "2026-12-28",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 28/12/2026\nGia hạn đến 4/1.\nLink: https://elolms.ou.edu.vn/course/view.php?id=4512"
    ],
    [
    "elolms-2611-16-MARK03032@ley",
    "MARK03032 (Thảo luận Chủ đề 2)",
    "2027-01-03",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 3/1/2027\nDiễn đàn Thảo luận nội dung.\nLink: https://elolms.ou.edu.vn/course/view.php?id=4512"
    ],
    [
    "elolms-2611-17-MARK03032@ley",
    "MARK03032 (KT Chương 6)",
    "2027-01-04",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 4/1/2027\nGia hạn đến 11/1.\nLink: https://elolms.ou.edu.vn/course/view.php?id=4512"
    ],
    [
    "elolms-2611-18-MARK03032@ley",
    "MARK03032 (KT Chương 7)",
    "2027-01-11",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 11/1/2027\nGia hạn đến 18/1.\nLink: https://elolms.ou.edu.vn/course/view.php?id=4512"
    ],
    [
    "elolms-2611-19-MARK03032@ley",
    "MARK03032 (KT Chương 8)",
    "2027-01-18",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 18/1/2027\nGia hạn đến 15/2.\nLink: https://elolms.ou.edu.vn/course/view.php?id=4512"
    ],
    [
    "elolms-2611-20-MARK03032@ley",
    "MARK03032 (Thảo luận Chủ đề 3)",
    "2027-01-24",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 24/1/2027\nDiễn đàn Thảo luận nội dung.\nLink: https://elolms.ou.edu.vn/course/view.php?id=4512"
    ],
    [
    "elolms-2611-21-MARK03032@ley",
    "MARK03032 (KT Chương 9)",
    "2027-02-15",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 15/2/2027\nGia hạn đến 22/2.\nLink: https://elolms.ou.edu.vn/course/view.php?id=4512"
    ],
    [
    "elolms-2611-22-MARK03032@ley",
    "MARK03032 (Báo cáo kế hoạch marketing - bài tập nhóm)",
    "2027-02-15",
    "23:55",
    "Môn: Quản trị Marketing - 2611\nHạn nộp: 23:55 ngày 15/2/2027\nBài tập nhóm (Kế hoạch marketing), xem hướng dẫn GV đăng trong mục Thông báo.\nLink: https://elolms.ou.edu.vn/course/view.php?id=4512"
    ]
    ];

  // Việc cần làm trong từng buổi Tự học, xếp trước hạn để không dồn vào phút cuối
  const VIEC = {
    "2026-12-07": [
    "PTSP · KT Chương 1 gia hạn (hạn 23:55 hôm nay)",
    "PTSP · KT Chương 2 (hạn 23:55 hôm nay)",
    "QTMK · KT Chương 1 gia hạn (hạn 23:55 hôm nay)",
    "QTMK · KT Chương 2 (hạn 23:55 hôm nay)"
    ],
    "2026-12-08": [
    "QTMK · Đọc chương 3 (KT hạn T2 14/12)"
    ],
    "2026-12-09": [
    "PTSP · Viết bài Thảo luận Chủ đề 1 (hạn CN 13/12)"
    ],
    "2026-12-10": [
    "QTMK · Viết bài Thảo luận Chủ đề 1 (hạn CN 13/12)"
    ],
    "2026-12-11": [
    "QTMK · Làm KT Chương 3 (hạn T2 14/12)",
    "Kiểm tra 2 bài thảo luận đã đăng"
    ],
    "2026-12-14": [
    "PTSP · Đọc chương 3 (KT hạn T2 21/12)"
    ],
    "2026-12-15": [
    "QTMK · Đọc chương 4 (KT hạn T2 21/12)"
    ],
    "2026-12-16": [
    "PTSP · Làm KT Chương 3 (hạn T2 21/12)"
    ],
    "2026-12-17": [
    "QTMK · Làm KT Chương 4 (hạn T2 21/12)"
    ],
    "2026-12-18": [
    "Đề án PTSP + Kế hoạch marketing: liên hệ nhóm, chia việc"
    ],
    "2026-12-21": [
    "PTSP · Đọc chương 4 (KT hạn T2 28/12)"
    ],
    "2026-12-22": [
    "QTMK · Đọc chương 5 (KT hạn T2 28/12)"
    ],
    "2026-12-23": [
    "PTSP · Làm KT Chương 4 (hạn T2 28/12)"
    ],
    "2026-12-24": [
    "QTMK · Làm KT Chương 5 (hạn T2 28/12)"
    ],
    "2026-12-28": [
    "PTSP · Viết bài Thảo luận Chủ đề 2 (hạn CN 3/1)"
    ],
    "2026-12-29": [
    "PTSP · Đọc chương 5 + làm KT Chương 5 (hạn T2 4/1)"
    ],
    "2026-12-30": [
    "QTMK · Viết bài Thảo luận Chủ đề 2 (hạn CN 3/1)"
    ],
    "2026-12-31": [
    "QTMK · Đọc chương 6 + làm KT Chương 6 (hạn T2 4/1)"
    ],
    "2027-01-04": [
    "QTMK · Đọc chương 7 (KT hạn T2 11/1)"
    ],
    "2027-01-06": [
    "QTMK · Làm KT Chương 7 (hạn T2 11/1)"
    ],
    "2027-01-08": [
    "Đề án PTSP: lập dàn ý phần của mình"
    ],
    "2027-01-11": [
    "PTSP · Viết bài Thảo luận Chủ đề 3 (hạn CN 17/1)"
    ],
    "2027-01-12": [
    "PTSP · Đọc chương 6 (KT hạn T2 18/1)"
    ],
    "2027-01-13": [
    "PTSP · Làm KT Chương 6 (hạn T2 18/1)"
    ],
    "2027-01-14": [
    "QTMK · Đọc chương 8 + làm KT Chương 8 (hạn T2 18/1)"
    ],
    "2027-01-18": [
    "QTMK · Viết bài Thảo luận Chủ đề 3 (hạn CN 24/1)"
    ],
    "2027-01-20": [
    "Đề án PTSP: viết phần của mình"
    ],
    "2027-01-22": [
    "Kế hoạch marketing (nhóm): viết phần của mình"
    ],
    "2027-01-25": [
    "Đề án PTSP: hoàn thiện phần của mình"
    ],
    "2027-01-27": [
    "Kế hoạch marketing: hoàn thiện phần của mình"
    ],
    "2027-01-29": [
    "QTMK · Đọc chương 9 (KT hạn 15/2)"
    ],
    "2027-02-01": [
    "Đề án PTSP: ghép bài, rà soát với nhóm (KHÔNG gia hạn)"
    ],
    "2027-02-02": [
    "QTMK · Làm KT Chương 9 (hạn 15/2)"
    ],
    "2027-02-03": [
    "Kế hoạch marketing: ghép bài, rà soát với nhóm"
    ],
    "2027-02-04": [
    "Nộp sớm Đề án PTSP + Kế hoạch marketing trước Tết"
    ]
    };

  const KHUNG = [
    { id: 'tu-hoc-sau', ten: 'Tự học', days: [1, 3], tu: '20:00', den: '21:30' },   // T2, T4: tỉnh táo nhất, làm bài khó, viết thảo luận
    { id: 'tu-hoc-nhe', ten: 'Tự học', days: [2, 4], tu: '20:00', den: '21:00' },   // T3, T5: sau buổi tập, đọc và ôn nhẹ
    { id: 'tu-hoc-t6', ten: 'Tự học', days: [5], tu: '18:30', den: '19:30', mau: ['Rà soát deadline tuần tới trên ELOLMS'] }  // T6: học sớm để tối đi popping
  ];
  const sidFor = ds => { const d = B.u.parseDate(ds).getDay(); return d === 5 ? 'tu-hoc-t6' : (d === 2 || d === 4) ? 'tu-hoc-nhe' : 'tu-hoc-sau'; };

  function ensureCal(S, id, ten, mau) {
    if (!S.data.calendars.some(c => c.id === id)) S.data.calendars.push({ id, ten, mau, fill: 'color', mau2: null, imageId: null });
  }
  function apply() {
    const S = B.state;
    if (!S || (S.settings.goiLich || []).includes(GOI)) return false;
    ensureCal(S, 'viec', 'Công việc', '#DA95AA');
    ensureCal(S, 'tap', 'Tập luyện', '#A2AD61');
    ensureCal(S, 'hoc', 'Học', '#E3E38D');
    // Học ưu tiên hơn Tập luyện: tối T6 có lịch học thì Popping bị đánh dấu trùng giờ
    const cs = S.data.calendars, ih = cs.findIndex(c => c.id === 'hoc'), it = cs.findIndex(c => c.id === 'tap');
    if (ih > it && it >= 0) { const [h] = cs.splice(ih, 1); cs.splice(it, 0, h); }
    const series = S.data.series;
    // Khung Đi làm T2–T6 09:00–17:30
    const dl = series.find(sr => sr.kind !== 'task' && slug(sr.ten) === 'di-lam');
    if (dl) Object.assign(dl, { tu: '09:00', den: '17:30', repeat: { type: 'weekly', days: [1, 2, 3, 4, 5] }, khung: true });
    else series.push({ id: 'di-lam', kind: 'event', ten: 'Đi làm', lich: 'viec', date: '2026-12-07', tu: '09:00', den: '17:30',
      repeat: { type: 'weekly', days: [1, 2, 3, 4, 5] }, until: null, tuyChon: false, quanTrong: false, mau: null, khung: true, viecMau: [] });
    // Tự học buổi tối, đến hết học kỳ
    KHUNG.forEach(k => {
      if (series.some(sr => sr.id === k.id)) return;
      series.push({ id: k.id, kind: 'event', ten: k.ten, lich: 'hoc', date: '2026-12-07', tu: k.tu, den: k.den,
        repeat: { type: 'weekly', days: k.days }, until: '2027-03-31', tuyChon: false, quanTrong: false, mau: null,
        khung: true, viecMau: (k.mau || []).map((t, i) => ({ id: 'm' + i + '-' + k.id, ten: t })) });
    });
    // Popping tối T6
    if (!series.some(sr => sr.id === 'popping' || slug(sr.ten) === 'popping'))
      series.push({ id: 'popping', kind: 'event', ten: 'Popping', lich: 'tap', date: '2026-12-11', tu: '20:00', den: '22:00',
        repeat: { type: 'weekly', days: [5] }, until: null, tuyChon: false, quanTrong: false, mau: null });
    // Deadline: cùng mã với file .ics nên nhập lại file sẽ cập nhật, không tạo trùng
    DL.forEach(([uid, ten, ds, gio, moTa]) => {
      const id = 'ics-' + hash(uid);
      let sr = series.find(x => x.id === id || x.icsUid === uid);
      if (!sr) { sr = { id, lich: 'hoc', tuyChon: false, quanTrong: false, mau: null, until: null }; series.push(sr); }
      Object.assign(sr, { kind: 'task', ten: sr.ten || ten, date: ds, tu: null, den: null, repeat: { type: 'none' }, icsUid: uid });
      const k = sr.id + '@' + ds, L = Object.assign({}, S.log[k]);
      L.han = ds; L.hanGio = gio; delete L.doiGio; delete L.dai;
      if (!L.ghiChu && moTa) L.ghiChu = moTa;
      S.log[k] = L;
    });
    // Việc trong từng buổi Tự học
    Object.entries(VIEC).forEach(([ds, list]) => {
      const k = sidFor(ds) + '@' + ds, L = Object.assign({}, S.log[k]);
      const have = new Set((L.viec || []).map(v => v.ten));
      L.viec = (L.viec || []).concat(list.filter(t => !have.has(t)).map((t, i) => ({ id: 'g' + ds.replace(/-/g, '') + i, ten: t })));
      S.log[k] = L;
    });
    S.settings.goiLich = (S.settings.goiLich || []).concat(GOI);
    B.saveData(); B.saveLog(); B.saveSettings(); B.refreshCal();
    return true;
  }
  B.goi = { apply, ID: GOI };
})();
