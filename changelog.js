/* LEY DAY'S: nhật ký cập nhật, Friday đọc khi có bản mới. Mỗi bản mới chỉ cần thêm một mục vào đầu danh sách.
   demo: calendars, eye, now, views, theme, weather, miu, note, health, remind, brand, import, weekdays, resize, deadline, khung, friday
   action (nút Thử ngay): add, calendars, eye, month, theme, weather, miu, health, health-nhac, import, week, khung */
window.LEY_CHANGELOG = [
  {
    version: '1.3',
    date: '2026-12-07',
    intro: 'Khởi động hoàn tất. Xin chào {ten}, tôi là Friday, trợ lý mới của LEY DAY\'S. Bản 1.3 có 5 thay đổi, tôi sẽ báo cáo lần lượt.',
    slides: [
      {
        title: 'Friday thay thế Miu', demo: 'friday', action: 'miu',
        say: 'Tôi là Friday, robot trợ lý. Nhiệm vụ: theo dõi lịch, nhắc việc đúng giờ, báo cáo ngắn gọn và đề xuất khi cần.',
        steps: ['Friday xuất hiện ở góc dưới màn hình khi có thông báo.', 'Chạm vào Friday để hiện nút tạm tắt 2 giờ.', '⋯ → Friday và cài đặt: tần suất, cách xưng hô, câu nhắc.']
      },
      {
        title: 'Kính gradient và phông Manrope', demo: 'glass', action: 'theme',
        say: 'Giao diện mới: kiểu kính gradient, 6 bộ màu, tự chỉnh 3 màu và độ trong. Phông chữ chính: Manrope.',
        steps: ['⋯ → Giao diện → Kiểu giao diện: chọn Kính gradient.', 'Chọn bộ màu có sẵn, hoặc bấm vào 3 vòng màu để tự chọn.', 'Phông chữ: Manrope hoặc Be Vietnam Pro. Chỉnh riêng độ đậm chữ chính (Bold) và chữ phụ (Regular).']
      },
      {
        title: 'Khung giờ', demo: 'khung', action: 'khung',
        say: 'Khung giờ là một khoảng thời gian chứa nhiều việc nhỏ. Đã tạo sẵn khung "Đi làm" T2 – T6 cho {ten}.',
        steps: ['Bấm "+ Thêm việc" trên khung để ghi việc cần làm, vd Chỉnh sửa hình.', 'Tick từng việc khi xong. Xong hết thì Friday đề xuất đánh dấu cả khung.', 'Bật "Lặp lại ở mọi buổi" cho việc ngày nào cũng làm, vd Check email.', 'Tạo khung mới: bấm +, tick ô "Khung giờ". Lịch họp nằm trong khung sẽ không bị báo trùng giờ.']
      },
      {
        title: 'Kéo để đổi giờ', demo: 'resize', action: 'week',
        say: 'Ở chế độ Tuần và Buổi, kéo vạch ở mép trên hoặc mép dưới của khung lịch để đổi giờ. Mỗi bước 15 phút.',
        steps: ['Mép dưới: kéo dài hoặc rút ngắn.', 'Mép trên: đổi giờ bắt đầu.', 'Lịch lặp lại chỉ đổi buổi đó. Bấm "Áp cả chuỗi" để đổi tất cả.']
      },
      {
        title: 'Deadline gọn gàng', demo: 'deadline', action: 'import',
        say: 'Phát hiện file lịch học gồm nhiều deadline 23:55 trùng giờ. Đã xử lý: deadline được nhập thành việc cần làm có hạn chót.',
        steps: ['Nhập lại file lịch học để cập nhật các mục cũ. Không tạo trùng.', 'Thẻ hiện "hạn hôm nay 23:55". Friday nhắc khi gần hạn.', 'Chế độ Tuần: từ 3 lịch trùng giờ trở lên được gộp thành một khối.']
      }
    ],
    outro: 'Báo cáo kết thúc. Friday sẵn sàng hỗ trợ {ten}.'
  },
  {
    version: '1.2',
    date: '2026-12-06',
    intro: 'Cập nhật 1.2: thêm kiểu lặp T2 – T6.',
    slides: [
      {
        title: 'Lặp T2 – T6', demo: 'weekdays', action: 'add',
        say: 'Lịch đi làm, đi học chỉ lặp ngày thường. Chọn "T2 – T6" ở mục Lặp lại.',
        steps: ['Bấm + hoặc mở một lịch có sẵn → Sửa cả chuỗi.', 'Ở mục Lặp lại, chọn "T2 – T6".', 'Cần thứ khác (vd T2, T4, T6): chọn Hàng tuần rồi chọn các thứ.']
      }
    ],
    outro: 'Đã cập nhật xong.'
  },
  {
    version: '1.1',
    date: '2026-12-06',
    intro: 'Cập nhật 1.1: nhập file lịch .ics.',
    slides: [
      {
        title: 'Nhập file lịch .ics', demo: 'import', action: 'import',
        say: 'Hỗ trợ file .ics từ Google Calendar, lịch iPhone, Outlook. Friday đọc và xếp vào lịch.',
        steps: ['⋯ → Nhập file lịch .ics, chọn file.', 'Xem trước, chọn đưa vào lịch mới hay lịch có sẵn.', 'Lịch lặp, ngày bỏ, múi giờ được giữ đúng.', 'Nhập lại file cũ: cập nhật, không tạo trùng.']
      }
    ],
    outro: 'Muốn gỡ cả đợt nhập: xóa lịch đó trong ⋯ → Các lịch.'
  },
  {
    version: '1.0',
    date: '2026-12-03',
    intro: 'LEY DAY\'S 1.0. Danh sách chức năng cơ bản như sau.',
    slides: [
      {
        title: 'Tạo lịch và sự kiện', demo: 'calendars', action: 'add',
        say: 'Bấm + để thêm sự kiện hoặc việc cần làm. Có sẵn 4 lịch: Công việc, Tập luyện, Học, Cá nhân.',
        steps: ['Bấm +, chọn lịch, giờ, kiểu lặp.', '⋯ → Các lịch: đổi tên, màu, tạo lịch mới, xếp ưu tiên.', 'Xóa sự kiện lặp: chọn chỉ buổi này, các buổi sau, hoặc cả chuỗi.']
      },
      {
        title: 'Ghi chú có ảnh và hạn', demo: 'note', action: 'add',
        say: 'Ghi chú gắn vào lịch, thêm được ảnh và hạn chót. Thẻ có ghi chú hiện icon 📝.',
        steps: ['Viết ghi chú khi tạo lịch, hoặc mở một buổi có sẵn.', 'Chạm "+ Ảnh" để thêm tối đa 4 ảnh.', 'Đặt hạn: Friday nhắc khi gần tới hạn.']
      },
      {
        title: 'Nút mắt: giờ trống', demo: 'eye', action: 'eye',
        say: 'Bấm con mắt để xem các khoảng thời gian còn trống trong ngày.',
        steps: ['Nút con mắt nằm trên nút +.', 'Chạm "Thêm" để xếp lịch vào khoảng trống, giờ điền sẵn.']
      },
      {
        title: 'Nhiều cách xem lịch', demo: 'views', action: 'month',
        say: 'Xem theo buổi, ngày, tuần, tháng hoặc năm. Vạch đỏ là thời điểm hiện tại.',
        steps: ['Chọn chế độ xem ở hàng nút dưới tiêu đề.', 'Ở Tháng và Năm, chạm một ngày hoặc tháng để mở chi tiết.']
      },
      {
        title: 'Giao diện và thời tiết', demo: 'theme', action: 'theme',
        say: 'Giao diện lá xanh theo logo chữ L. Friday quét dữ liệu thời tiết mỗi sáng.',
        steps: ['⋯ → Giao diện: sáng tối, chủ đề màu, hình nền, viền thẻ.', 'Ô thời tiết ở đầu chế độ Ngày. Mặc định TP.HCM.']
      },
      {
        title: 'Sổ sức khoẻ và lời nhắc', demo: 'health', action: 'health',
        say: 'Mục riêng cho sức khoẻ: nhật ký, lời nhắc uống nước, chạy bộ, giãn cơ.',
        steps: ['Bấm nút trái tim cạnh nút ⋯.', 'Lời nhắc → Thêm lời nhắc, chọn giờ và các ngày.', 'Muốn điện thoại reo cả khi đóng app: tải file .ics lời nhắc.']
      },
      {
        title: 'Sao lưu', demo: 'miu', action: 'miu',
        say: 'Dữ liệu chỉ lưu trên thiết bị này. Đề xuất: sao lưu mỗi tuần.',
        steps: ['⋯ → Sao lưu dữ liệu.', '⋯ → Friday và cài đặt: tên gọi, tần suất, câu nhắc.']
      }
    ],
    outro: 'Hướng dẫn kết thúc. Bấm + để tạo lịch đầu tiên.'
  }
];
