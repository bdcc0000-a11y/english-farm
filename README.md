# English Farm — Nông Trại Tiếng Anh Lớp 6

Tài liệu nghiên cứu phục vụ học Tiếng Anh lớp 6.

## Nội dung

- Game học tập một file HTML duy nhất: `index.html`
- Chủ đề: Global Success, Học kỳ 1, Unit 1–6
- 36 câu mẫu (mỗi Unit 6 câu, câu cuối là ⭐ Câu nói khó — câu dài và khó nhất Unit)
- Chế độ: Nghe & Chọn, Nghe & Xếp từ, Nói & Chấm điểm
- Thuần học tập: không có yếu tố chiến đấu — đi hết 6 bước là hoàn thành chặng, sao tính theo độ chính xác trung bình của chặng (≥85% = 3 ⭐, ≥60% = 2 ⭐, còn lại 1 ⭐)
- Phần phụ: bản đồ 6 chặng, nhiệm vụ, huy hiệu, thư viện 36 câu, nông trại thư giãn, 📕 Sổ câu sai
- Tiến trình lưu tự động trên trình duyệt của người học (local)

## Cách mở

Mở trực tiếp `index.html` trên trình duyệt, hoặc bật GitHub Pages cho repo này rồi mở link Pages.

Chế độ Nói cần Chrome/Edge và micro.

## Ghi chú kỹ thuật

- File hiện tại: khoảng 2.080 dòng, khoảng 1 MB, không cần build, không cần cài thêm thư viện.
- Âm thanh: đủ 36/36 file tại `assets/audio/`, **cả 36 file dùng chung một cặp giọng** — nữ Aria, nam Helio (giọng Mỹ, TTS, tốc độ 85 cho học sinh lớp 6 nghe chậm rõ), tạo lại toàn bộ ngày 2026-12-08. (Trước đó g01–g18 tách từ bản English Quest, 18 file còn lại tạo bổ sung bằng cùng cặp giọng này.)
- Phiên bản trong file: English Farm v5 (08/12/2026), kèm các lớp giao diện tới v17 cho điện thoại.

## Thay đổi (2026-12-08): gỡ toàn bộ hệ thống chiến đấu

- Đã gỡ: arena đối đầu, thanh HP hai bên, tim/HP và Combo ở đầu thẻ bài, Nộ + nút Super, Túi đồ (Bình máu / Khiên phép), quái và hiệu ứng đánh nhau, màn thua khi hết HP.
- Câu cuối mỗi chặng đổi khung thành ⭐ Câu nói khó (giữ nguyên câu và độ khó). Nhiệm vụ và huy hiệu từng đo tiêu chí chiến đấu đã đổi sang tiêu chí học tập tương đương (hoàn thành câu nói khó, chuỗi đúng liên tiếp, độ chính xác 100%…), giữ nguyên số lượng và thưởng xu/XP.
- Tiến trình cũ vẫn nạp bình thường — các field chiến đấu còn sót trong save cũ được bỏ qua, không cần chơi lại từ đầu.

## Tính năng bổ sung (2026-12-08)

- **📕 Sổ câu sai + ôn tập:** câu trả lời dưới 70% tự ghi vào sổ (kèm số lần sai, ngày sai gần nhất). Bấm “Ôn các câu sai” để luyện riêng các câu trong sổ ngay trong sân tập; ôn đúng là câu đó ra khỏi sổ, hoặc đúng 2 lần liên tiếp ở chế độ thường cũng tính là đã thuộc. Panel cho biết số câu cần ôn hôm nay (sai từ hôm trước).
- **📤/📥 Xuất — nhập tiến trình:** ở cuối trang, xuất tiến trình thành một mã (sao chép hoặc tải file `english-farm-progress.txt`), đổi máy thì nhập lại mã để khôi phục. Mã sai sẽ bị từ chối, không ghi đè tiến trình hiện tại.
- **📴 Chơi offline (PWA):** có `manifest.webmanifest` + `sw.js` — mở trang một lần khi có mạng, các file nghe đã nghe sẽ được lưu cache để lần sau mất mạng vẫn học được; có thể cài game lên màn hình chính như một app.

## Trạng thái

Đã chạy thật trên GitHub Pages: https://bdcc0000-a11y.github.io/english-farm/ — repo public tại https://github.com/bdcc0000-a11y/english-farm (branch `main`). Kiểm tra 2026-12-08: trang trả 200, cả 36 file nghe đều trả 200 `audio/mp3`.
