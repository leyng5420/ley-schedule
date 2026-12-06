# LEY DAY'S 1.2

Lịch cá nhân của Ley, có Miu làm quân sư thư ký. Cùng bộ máy và giao diện với BINO DAY'S 1.1, logo chữ L, ưu tiên dùng trên điện thoại.

Bản này là app riêng: dữ liệu, ảnh, cài đặt và bộ nhớ đệm không dùng chung với BINO, kể cả khi hai app cùng chạy trên leyng5420.github.io.

## Các file

| File | Vai trò |
|---|---|
| `index.html` | Khung trang |
| `style.css` | Giao diện, chế độ sáng tối |
| `brand.js` | Logo chữ L dạng vector, dùng ở đầu trang, màn chào, Có gì mới |
| `core.js` | Dữ liệu và bộ máy lịch |
| `app.js` | Các chế độ xem, bảng chi tiết, thêm sửa xóa |
| `theme.js` | Chủ đề màu, hình nền, viền thẻ |
| `weather.js` | Thời tiết hôm nay (Open-Meteo, không cần API key) |
| `miu.js` | Nhân vật Miu |
| `health.js` | Sức khoẻ: nhật ký hằng ngày, lời nhắc, file .ics lời nhắc |
| `import.js` | Nhập file lịch .ics (Google Calendar, lịch iPhone, Outlook) |
| `remind.js` | Miu nhắc lịch sắp tới, lời nhắc và ghi chú đến hạn khi app đang mở |
| `changelog.js` | Nội dung "Có gì mới" Miu giới thiệu mỗi bản |
| `schedule.js` | Lịch gốc (đang trống), chỉ dùng để nạp lần đầu |
| `sw.js`, `manifest.webmanifest`, các file ảnh `icon` | Cài lên màn hình chính, dùng khi mất mạng |

## Dữ liệu

Lịch đang trống, chỉ có sẵn 4 nhóm: Công việc, Tập luyện, Học, Cá nhân. Thêm lịch bằng nút + trong app, đổi tên nhóm ở ⋯ → Các lịch.

Có lịch sẵn ở Google Calendar hay app khác: xuất ra file .ics rồi vào ⋯ → Nhập file lịch .ics. Nhập lại cùng file thì app cập nhật chứ không tạo trùng.

Muốn nạp sẵn lịch cố định bằng file thì sửa `schedule.js` (có ví dụ trong file), rồi vào ⋯ → Nạp lại lịch gốc.

Mọi dữ liệu lưu trên từng thiết bị. Nhớ sao lưu mỗi tuần: ⋯ → Sao lưu dữ liệu.

## Ra bản mới

Thêm một mục vào đầu danh sách trong `changelog.js`, đổi `B.VERSION` trong `core.js` và tên `CACHE` trong `sw.js` (giữ tiền tố `ley-schedule`).
