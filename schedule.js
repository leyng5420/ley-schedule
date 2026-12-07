// LEY DAY'S: lịch gốc
// File này chỉ được nạp ở lần mở app đầu tiên. Sau đó thêm, sửa, xóa lịch ngay trong app bằng nút +.
// Nếu sửa file này trên GitHub sau khi đã dùng app: ⋯ → Nạp lại lịch gốc.
//
// Giờ viết dạng "HH:MM", ngày viết dạng "YYYY-MM-DD". Thứ viết: T2, T3, T4, T5, T6, T7, CN
// mau: mã màu. Mỗi dòng lịch có thể thêm mau riêng để đổi sắc.

window.SCHEDULE = {
  // Ngày bắt đầu áp dụng lịch hàng tuần
  batDau: '2026-12-07',

  // Các lịch (nhóm). uuTien: số càng nhỏ càng quan trọng (được giữ lại khi trùng giờ).
  // Đổi tên, đổi màu, thêm lịch mới được ngay trong app: ⋯ → Các lịch.
  lich: [
    { id: 'viec',   ten: 'Công việc', uuTien: 1, mau: '#DA95AA' },
    { id: 'tap',    ten: 'Tập luyện', uuTien: 2, mau: '#A2AD61' },
    { id: 'hoc',    ten: 'Học',       uuTien: 3, mau: '#E3E38D' },
    { id: 'canhan', ten: 'Cá nhân',   uuTien: 4, mau: '#E9C9D4' }
  ],

  // Lịch lặp lại hàng tuần. Đang để trống.
  // Ví dụ:
  // { lich: 'tap', ten: 'Gym', thu: ['T2', 'T4', 'T6'], tu: '06:00', den: '07:00' },
  // Tùy chọn thêm: denNgay (ngày kết thúc), tuNgay (ngày bắt đầu riêng),
  // moi: 2 (2 tuần một lần), tuyChon: true (không tính vào giờ kế hoạch)
  hangTuan: [
    // khung: true = khung giờ, bên trong chứa các việc nhỏ. viec: các việc lặp lại ở mọi buổi.
    { lich: 'viec', ten: 'Đi làm', thu: ['T2', 'T3', 'T4', 'T5', 'T6'], tu: '09:00', den: '17:30', khung: true, viec: [] }
  ],

  // Lịch theo ngày cụ thể. Đang để trống.
  // Ví dụ:
  // { lich: 'viec', ten: 'Chụp hình event', tu: '14:00', den: '17:00', ngay: ['2026-12-12', '2026-12-19'] },
  motLan: [
  ]
};
