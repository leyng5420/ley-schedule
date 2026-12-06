/* LEY DAY'S: nhật ký cập nhật. Mỗi bản mới chỉ cần thêm một mục vào đầu danh sách.
   demo: calendars, eye, now, views, theme, weather, miu, note, health, remind, brand
   action (nút Thử ngay): add, calendars, eye, month, theme, weather, miu, health, health-nhac */
window.LEY_CHANGELOG = [
  {
    version: '1.2',
    date: '2026-12-06',
    intro: '{ten} ơi, giờ lịch đi làm lặp T2 – T6 chỉ cần một chạm thôi.',
    slides: [
      {
        title: 'Lặp T2 – T6', demo: 'weekdays', action: 'add',
        say: 'Lịch đi làm, đi học chỉ lặp ngày thường, cuối tuần để nghỉ. Chọn "T2 – T6" là xong.',
        steps: ['Bấm + hoặc mở một lịch có sẵn → Sửa cả chuỗi.', 'Ở mục Lặp lại, chọn "T2 – T6".', 'Muốn thứ khác (vd T2, T4, T6) thì chọn Hàng tuần rồi bấm các thứ cần lặp.']
      }
    ],
    outro: 'Cuối tuần thì nghỉ ngơi nha {ten}.'
  },
  {
    version: '1.1',
    date: '2026-12-06',
    intro: '{ten} ơi, bản 1.1 nè! Giờ có thể nhập cả file lịch vào app, khỏi gõ lại từng sự kiện.',
    slides: [
      {
        title: 'Nhập file lịch .ics', demo: 'import', action: 'import',
        say: 'Có file .ics từ Google Calendar, lịch iPhone, Outlook hay ai đó gửi? Đưa Miu, Miu xếp vào lịch cho.',
        steps: ['Vào ⋯ → Nhập file lịch .ics, chọn file.', 'Xem trước số sự kiện, chọn đưa vào lịch mới hay lịch có sẵn.', 'Lịch lặp lại vẫn lặp, ngày bị bỏ vẫn bỏ, giờ tự đổi về giờ Việt Nam.', 'Nhập lại file cũ thì Miu cập nhật, không tạo trùng.']
      }
    ],
    outro: 'Muốn gỡ cả đợt nhập thì xóa lịch đó trong ⋯ → Các lịch là xong nha {ten}.'
  },
  {
    version: '1.0',
    date: '2026-12-03',
    intro: 'Chào {ten}! Miu là quân sư thư ký của {ten} nè. Lịch đang trống trơn, Miu dẫn {ten} đi một vòng rồi mình bắt đầu xếp lịch nha.',
    slides: [
      {
        title: 'Tạo lịch và sự kiện', demo: 'calendars', action: 'add',
        say: 'Bấm nút + là thêm được sự kiện hoặc việc cần làm. Có sẵn 4 lịch: Công việc, Tập luyện, Học, Cá nhân.',
        steps: ['Bấm nút + , chọn lịch, giờ, có lặp lại hay không.', 'Vào ⋯ → Các lịch để đổi tên, đổi màu, tạo lịch mới, xếp thứ tự ưu tiên.', 'Xóa sự kiện lặp: chọn chỉ buổi này, các buổi sau, hoặc cả chuỗi.']
      },
      {
        title: 'Ghi chú có ảnh và hạn', demo: 'note', action: 'add',
        say: 'Ghi chú gắn thẳng vào lịch, thêm được ảnh và hạn chót. Thẻ nào có ghi chú sẽ có icon 📝 và dòng xem trước.',
        steps: ['Viết ghi chú ngay khi tạo lịch, hoặc mở một buổi có sẵn ra để thêm.', 'Chạm ô "+ Ảnh" để chụp hoặc chọn tối đa 4 ảnh.', 'Đặt hạn nếu cần, Miu sẽ nhắc khi gần tới hạn.']
      },
      {
        title: 'Nút mắt: xem giờ trống', demo: 'eye', action: 'eye',
        say: 'Muốn biết hôm nay còn trống lúc nào thì bấm con mắt.',
        steps: ['Nút hình con mắt nằm ngay trên nút +.', 'Khung trống có viền nét đứt và số giờ trống.', 'Chạm "Thêm" để xếp lịch vào khung đó, giờ đã điền sẵn.']
      },
      {
        title: 'Nhiều cách xem lịch', demo: 'views', action: 'month',
        say: 'Nhìn gần hay nhìn xa đều được: theo buổi, ngày, tuần, tháng, hay cả năm. Vạch đỏ là giờ hiện tại.',
        steps: ['Chọn chế độ xem ở hàng nút dưới tiêu đề.', 'Ở Tháng và Năm, chạm vào một ngày hoặc một tháng để mở chi tiết.']
      },
      {
        title: 'Giao diện và thời tiết', demo: 'theme', action: 'theme',
        say: 'Màu lá xanh theo logo chữ L. Thích màu khác thì đổi, sáng nào Miu cũng xem trời giùm {ten}.',
        steps: ['⋯ → Giao diện: sáng, tối, chủ đề màu, hình nền, viền thẻ.', 'Ô thời tiết nằm đầu chế độ xem ngày. Bấm "Dùng vị trí của tôi" để xem đúng chỗ, không thì Miu lấy TP.HCM.']
      },
      {
        title: 'Sổ sức khoẻ và lời nhắc', demo: 'health', action: 'health',
        say: 'Có chỗ riêng cho sức khoẻ: nhật ký mỗi ngày, lời nhắc uống nước, chạy bộ, giãn cơ, gì cũng được.',
        steps: ['Bấm nút trái tim cạnh nút ⋯ ở góc trên.', 'Lời nhắc → Thêm lời nhắc, chọn giờ và các ngày.', 'Muốn iPhone reo cả khi đóng app, bấm "Tải lời nhắc .ics".']
      },
      {
        title: 'Miu và sao lưu', demo: 'miu', action: 'miu',
        say: 'Miu thỉnh thoảng nhảy ra nhắc {ten} vài chuyện. Phiền quá thì đuổi, nhưng Miu dỗi đó nha.',
        steps: ['⋯ → Miu và cài đặt: tên gọi, tần suất, câu nhắc, câu chúc.', 'Dữ liệu chỉ nằm trên máy này. Nhớ ⋯ → Sao lưu dữ liệu mỗi tuần.']
      }
    ],
    outro: 'Xong rồi đó! Giờ bấm + và xếp lịch đầu tiên đi {ten}. Quên gì thì vào ⋯ → Có gì mới, Miu giảng lại.'
  }
];
