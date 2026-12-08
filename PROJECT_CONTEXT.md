# PROJECT_CONTEXT — English Farm

Cập nhật: 2026-12-08. Nguồn duy nhất: repo local + kiểm tra trực tiếp trang đã chạy.

## 1. Overview
- English Farm — Nông Trại Tiếng Anh Lớp 6. Tài liệu nghiên cứu phục vụ học Tiếng Anh lớp 6.
- Global Success, học kỳ 1, Unit 1–6. 36 câu mẫu, mỗi Unit 6 câu, câu cuối mỗi Unit là Boss.
- Chế độ: Nghe & Chọn, Nghe & Xếp từ, Nói & Chấm điểm.
- Phụ: bản đồ 6 chặng, nhiệm vụ, huy hiệu, thư viện 36 câu, nông trại thư giãn.
- Tiến trình lưu tự động trên trình duyệt của người học (local).

## 2. Engine / phiên bản
- Không engine, không build. Một file HTML duy nhất, vanilla JS + CSS nội tuyến.
- Phiên bản trong file: English Farm v5 (08/12/2026), các lớp giao diện tới v17 cho điện thoại.
- Chế độ Nói cần Chrome/Edge và micro.

## 3. Ngôn ngữ
- HTML/CSS/JavaScript. Không thư viện ngoài, không dependency cài thêm.

## 4. Kiến trúc
- `index.html` (~2.306 dòng, ~1 MB): dữ liệu + giao diện + logic trong một file.
- Mảng `DATA`: 36 câu, mỗi câu có `id`, `topic`, `audio`, `voice`, `en`, `vi`, `vocab`, `focus`.
- Âm thanh: file MP3 rời tại `assets/audio/gXX.mp3`, trang tham chiếu đúng 36/36 đường dẫn (đã kiểm tra bằng script, 2026-12-08).
- `<audio id="player">` phát file nghe của câu đang học.

## 5. Cấu trúc thư mục
- `index.html` — toàn bộ game.
- `assets/audio/` — 36 file MP3: g01–g20, g28, g29, g37, g38, g46, g47, g55, g56, g64, g65, g73–g78.
- `README.md`, `.gitignore`, `PROJECT_CONTEXT.md` (file này).

## 6. Hệ thống đã hoàn thành
- 2026-12-08: repo `english-farm` tạo trên GitHub, branch `main`, chuyển public, bật GitHub Pages (main, thư mục gốc). Trang chạy: https://bdcc0000-a11y.github.io/english-farm/
- Âm thanh đủ 36/36:
  - g01–g18: tách từ file English Quest (âm thanh nhúng base64), khớp 18/18 câu đầu. Commit `2d078d7`.
  - g19, g20, g28, g29, g37, g38, g46, g47, g55, g56, g64, g65, g73–g78: tạo bằng TTS giọng Mỹ nữ Aria / nam Helio, tốc độ 85, cho học sinh lớp 6 nghe chậm rõ. Commit `267ad76`.
- Kiểm tra 2026-12-08 ~10:55 (+07:00): trang trả 200; cả 36 file MP3 trên Pages đều trả 200 `audio/mp3`; hash MD5 36 file đều khác nhau, không trùng lặp.

## 7. Class / module quan trọng
- Không có class/module tách riêng — logic nằm trong `index.html` (mảng `DATA`, `#player`, các hàm xử lý chế độ chơi). Muốn sửa một chế độ thì sửa đúng đoạn liên quan, không quét lại toàn bộ file.

## 8. Dependency / API
- Không dependency. GitHub Pages chỉ phục vụ file tĩnh.
- Tài khoản GitHub: `bdcc0000-a11y`. Máy đã đăng nhập `gh` (kiểm tra 2026-12-08).

## 9. Quy ước
- Token tối thiểu, chất lượng tối đa: chỉ đọc/sửa file liên quan, ưu tiên diff/patch, kiểm chứng trước khi báo cáo.
- Sau mỗi milestone, cập nhật file này (chỉ phần thay đổi).
- Trong chat với TINA, tránh một danh sách từ TINA đã dặn ngày 2026-12-08 (ghi trong MEMORY.md, không lặp lại ở đây).

## 10. Known bugs
- Chưa ghi nhận lỗi sau kiểm tra 2026-12-08. Chế độ Nói phụ thuộc trình duyệt + micro (ghi chú trong README).

## 11. Current milestone
- Milestone "đủ 36/36 âm thanh + chạy thật trên Pages": HOÀN THÀNH 2026-12-08.
- Việc còn dở: `PROJECT_CONTEXT.md` mới tạo local (file này) và README sửa mục Trạng thái cho đúng thực tế — chưa push lên repo.

## 12. Next tasks
- [ ] Push `PROJECT_CONTEXT.md` + README đã sửa lên `main` (chờ TINA đồng ý).
- [ ] TINA / bé nghe thử các câu Boss g73–g78 trên trang thật, báo lại câu nào nghe chưa rõ để chỉnh.
- [ ] Chưa có task tiếp theo — chờ TINA giao (ví dụ: thêm Unit mới, sửa chế độ Nói, thêm câu).
