# PROJECT_CONTEXT — English Farm

Cập nhật: 2026-12-08. Nguồn duy nhất: repo local + kiểm tra trực tiếp trang đã chạy.

## 1. Overview
- English Farm — Nông Trại Tiếng Anh Lớp 6. Tài liệu nghiên cứu phục vụ học Tiếng Anh lớp 6.
- Global Success, học kỳ 1, Unit 1–6. 36 câu mẫu, mỗi Unit 6 câu, câu cuối mỗi Unit là ⭐ Câu nói khó.
- Thuần học tập (từ 2026-12-08): không còn hệ thống chiến đấu. Đi hết 6 bước là hoàn thành chặng; sao tính theo độ chính xác trung bình của chặng (≥85% = 3 sao, ≥60% = 2 sao, còn lại 1 sao).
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
- `index.html` (~2.080 dòng, ~1 MB): dữ liệu + giao diện + logic trong một file.
- Mảng `DATA`: 36 câu, mỗi câu có `id`, `topic`, `audio`, `voice`, `en`, `vi`, `vocab`, `focus`.
- Âm thanh: file MP3 rời tại `assets/audio/gXX.mp3`, trang tham chiếu đúng 36/36 đường dẫn (đã kiểm tra bằng script, 2026-12-08).
- `<audio id="player">` phát file nghe của câu đang học.
- Chấm điểm tập trung tại `scoreQuestion(pct)` (đúng khi pct ≥ 70; XP phẳng 20/10/4 theo đúng/một nửa/sai, không còn nhân hệ số nào). Sổ câu sai móc tại đây qua `trackWrong(correct)`: biến toàn cục `W` (id -> {n, last, ok}), lưu trong save qua khóa `wrong`. Phiên ôn `startReview()` tái dùng flow sân tập tự do (state.queue + state.review=true).
- Độ chính xác chặng: `G.mPct` cộng pct từng câu trong `scoreQuestion` khi đang ở chặng; `renderMissionComplete` tính avg = mPct/mAnswered để xếp sao. Nhiệm vụ câu khó đếm qua `Q.hard` (đạt ≥70% ở bước cuối chặng), lưu qua khóa `qHard`. Save cũ có field chiến đấu thừa (bag/kills/qKills/bestCombo...) được bỏ qua khi nạp.
- Tiến trình: `SAVE_KEY = "englishQuestLop6SaveV1"` (localStorage). Xuất/nhập = base64 của JSON save, có kiểm tra hợp lệ (parse + có khóa `xp`) trước khi ghi.
- Offline: `sw.js` (precache core, cache-first cho MP3, network-first cho HTML) + `manifest.webmanifest` + `icon.svg`, đăng ký bằng đường dẫn tương đối `sw.js`.

## 5. Cấu trúc thư mục
- `index.html` — toàn bộ game.
- `assets/audio/` — 36 file MP3: g01–g20, g28, g29, g37, g38, g46, g47, g55, g56, g64, g65, g73–g78.
- `sw.js`, `manifest.webmanifest`, `icon.svg` — lớp PWA/offline.
- `README.md`, `.gitignore`, `PROJECT_CONTEXT.md` (file này).

## 6. Hệ thống đã hoàn thành
- 2026-12-08: repo `english-farm` tạo trên GitHub, branch `main`, chuyển public, bật GitHub Pages (main, thư mục gốc). Trang chạy: https://bdcc0000-a11y.github.io/english-farm/
- Âm thanh đủ 36/36:
  - g01–g18: tách từ file English Quest (âm thanh nhúng base64), khớp 18/18 câu đầu. Commit `2d078d7`.
  - g19, g20, g28, g29, g37, g38, g46, g47, g55, g56, g64, g65, g73–g78: tạo bằng TTS giọng Mỹ nữ Aria / nam Helio, tốc độ 85, cho học sinh lớp 6 nghe chậm rõ. Commit `267ad76`.
- Kiểm tra 2026-12-08 ~10:55 (+07:00): trang trả 200; cả 36 file MP3 trên Pages đều trả 200 `audio/mp3`; hash MD5 36 file đều khác nhau, không trùng lặp.
- 2026-12-08 — 3 nâng cấp (user duyệt cả 3, làm theo thứ tự):
  1. Đồng bộ giọng: tạo lại cả 36 MP3 bằng đúng 1 cặp giọng Aria (nữ) / Helio (nam), speed 85. ffprobe: 36/36 hợp lệ, duration 2,03–5,42 giây. Commit `d280227`.
  2. 📕 Sổ câu sai + ôn tập: tab/panel mới, hook tại `scoreQuestion`, phiên ôn tái dùng flow sân tập. JS qua `node --check`, trang local 200. Commit `ad45998`.
  3. Giữ tiến trình + offline: xuất/nhập mã tiến trình ở footer (mã sai bị từ chối, không ghi đè), PWA `sw.js`/`manifest.webmanifest`/`icon.svg`. Commit bước 3 cùng ngày.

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
- 2026-12-08 — tiếng nhỏ dần về các câu 4–6 trong chặng (user báo): đã xử lý 3 lớp. (1) Chuẩn hoá âm lượng cả 36 MP3 về cùng một mức (loudnorm −16 LUFS / đỉnh −1 dB; riêng 5 file câu ngắn thưa tiếng g06/g12/g16/g18/g47 nén crest factor bằng acompressor 2 tầng + limiter): mean_volume toàn bộ 36 file giờ nằm trong −17,6…−15,9 dB (trước đó g16 chỉ −24,6 dB). (2) Đường phát: ghim `navigator.audioSession.type = "playback"` (iOS 17+) + resume AudioContext ở mọi trạng thái khác `running` (kể cả `interrupted`) ngay khi micro đóng, compressor đổi vai thành limiter chặn đỉnh (ngưỡng −18 → −6 dB) để thang bù gain sau câu Nói không bị nén ngược, nút Bỏ qua ở bài Nói cũng tăng bù gain như khi chấm. (3) `sw.js` đổi cache sang `ef-core-v2`/`ef-audio-v2` để máy người học bỏ MP3 cũ đã cache-first. Cần user nghe thử lại thực tế trên máy của mình để xác nhận hết hẳn.
- 2026-12-08 — nút “Bấm để nói” bấm không được (user báo): kiểm tra trên trang thật cho thấy nút vẫn nhận bấm nhưng SpeechRecognition trả lỗi `not-allowed` ngay, không hộp thoại xin quyền nào hiện (máy đã từng từ chối micro hoặc mở trong ứng dụng chat thì trình duyệt nhớ và chặn im lặng). Đã sửa: bấm nói giờ xin quyền qua `getUserMedia` trước để buộc hộp thoại cho phép hiện; nếu micro vẫn bị chặn/khởi động lỗi (`not-allowed`/`service-not-allowed`/`audio-capture`) thì tự mở khối dự phòng `#speakFallback` (Tự chấm + Xếp từ, cùng khối với nhánh không hỗ trợ micro) để học sinh luyện tiếp và qua câu được, không kẹt. Đã kiểm chứng bằng test jsdom 13/13 đạt (micro bị chặn → dự phòng hiện + tự chấm qua câu được; micro được phép → recognition chạy thật; nhánh không hỗ trợ giữ nguyên).
- 2026-12-08 — HỒI QUY từ bản sửa tiếng `f77f72d`: micro không hỏi quyền nữa (user báo, trước đó hỏi bình thường). Nguyên nhân: `forcePlaybackSession()` ghim `navigator.audioSession.type = "playback"` ở mọi cú chạm — mà chế độ `playback` trên iOS không cho thu âm, nên micro bị chặn ngay ở tầng phiên, trước cả hộp thoại xin quyền; bản `cb51b51` xin quyền qua getUserMedia vẫn vướng đúng chốt này. Đã sửa: thêm `forceRecordSession()` chuyển phiên sang `play-and-record` ngay trước khi xin micro (trong handler nút Nói và trong `startRec`), cờ `_micActive` chặn việc ghim lại `playback` khi micro đang thu, micro đóng/lỗi thì `ensurePlayRoute()` trả phiên về `playback` để tiếng câu sau vẫn to. Test jsdom 16/16 đạt, gồm assert thứ tự phiên: lúc xin micro phải là `play-and-record`, thu xong trả về `playback`.
- 2026-12-08 — tiếng lúc to lúc nhỏ không đều + tải tiếng ổn định + tải sẵn bài sau (user đề xuất): (1) Bỏ hẳn thang gain leo 1.8→2.5→4.0→5.0 sau mỗi câu Nói (chính thang này làm tiếng to dần/không đều trên máy không bị bóp tiếng) — `playBoost` cố định 1.25 ở mọi câu. (2) Tiếng tải qua CDN riêng jsDelivr ghim commit `f77f72d` (`AUDIO_CDN` trong `loadBuffer`/`fetchAudioAB`, CORS *, hash khớp file local), CDN lỗi tự lùi về file trên Pages. (3) `prefetchMissionAudio()` xếp hàng tải sẵn cả 6 file của chặng kế tiếp sau 6 file chặng hiện tại. Test jsdom 21/21 đạt.
- Chế độ Nói phụ thuộc trình duyệt + micro (ghi chú trong README).

## 11. Current milestone
- Milestone "đủ 36/36 âm thanh + chạy thật trên Pages": HOÀN THÀNH 2026-12-08.
- Milestone "3 nâng cấp: đồng bộ giọng + Sổ câu sai + tiến trình/offline": HOÀN THÀNH 2026-12-08 (commits `d280227`, `ad45998` và commit bước 3).
- Milestone "gỡ toàn bộ hệ thống chiến đấu": HOÀN THÀNH 2026-12-08 — gỡ arena/HP/Nộ/Túi đồ/quái/hiệu ứng đánh + màn thua theo HP; sao đổi sang độ chính xác (≥85/≥60); quest q_kills→q_hard, q_combo→q_streak (theo bestStreak); huy hiệu slay→steps100, combo3→streak5, bossslayer→hardline, boss→tetfinal, perfect đổi tiêu chí avg 100% (giữ nguyên 8 huy hiệu, 4 nhiệm vụ). Kiểm chứng: node --check OK, test headless jsdom chạy trọn 1 chặng (27 assert PASS, gồm nạp save cũ có field combat, sổ câu sai vào/ra đúng), grep text hiển thị sạch các chuỗi chiến đấu.

- 2026-12-08: màn “Chặng hoàn thành” có thêm nút 🌻 Ra nông trại (theo yêu cầu user, tạo hứng thú sau mỗi bài): nút hiện số hạt giống đang có, bấm vào mở thẳng tab Nông trại + cuộn xuống + renderFarm. Commit `2038ec1`, test jsdom 27/27.

- 2026-12-08: gọn bản đồ chặng trên phone theo ảnh user gạch đỏ: bỏ đoạn chữ giới thiệu dưới tiêu đề “Chọn chặng”, bỏ dòng trạng thái dài trong thẻ chặng (`.sreward`: “ĐÃ CHINH PHỤC • 6 câu • 6 bước… • xu & sao”), nút chặng chưa xong đổi “Vào chặng N” → “▶ Học bài”, chặng đã xong “Chơi lại săn sao” → “🔁 Học lại” (nút chơi lại ở màn hoàn thành cũng rút thành “🔁 Học lại”).

- 2026-12-08: thanh nghe rút gọn còn 1 hàng theo ảnh user gạch đỏ: bỏ sóng âm, bỏ khối thông tin giọng đọc/trình độ + dòng hướng dẫn + dòng đếm lần nghe; nút nghe lại chỉ còn icon 🔁 to tròn ngang nút phát; phone không xuống hàng nữa.

- 2026-12-08: sửa tiếp lỗi "câu 5–6 nhỏ xíu" (user báo lại): đo lại cả 36 file — mean_volume đều −16,1…−17,6 dB, file câu 5–6 KHÔNG hề nhỏ hơn câu 1–4 → lỗi nằm ở đường phát sau micro, không phải file. Thêm `resetAudioOutput()`: mỗi khi micro đóng (rec.onend/onerror) thì đóng hẳn AudioContext cũ (context đã chạy qua phiên thu bị iOS bóp nhỏ đầu ra, resume() không cứu được) và dựng context mới dưới phiên "playback"; cache buffer giữ nguyên. Test riêng test-audio.js 9/9 + bộ chính 19/19.

- 2026-12-08: user báo lần 3 vẫn nhỏ → ĐỔI KÊNH PHÁT: tiếng mẫu chuyển hẳn từ WebAudio sang thẻ `<audio>` (kênh media của máy, không bị bóp sau khi micro mở — mọi bản sửa trước đều phát qua WebAudio nên không dứt điểm được). Nguồn CDN trước, lỗi tự lùi về file tại chỗ (player "error" listener); tốc độ 0.5/0.75/1× qua playbackRate; tải sẵn đổi sang chỉ tải file vào cache (fetchAudioAB + `_warmed`), không giải mã trước. WebAudio không còn nằm trên đường phát (loadBuffer/playBufferNow không còn caller). resetAudioOutput giữ lại (ghim phiên phát vẫn hữu ích cho thẻ audio).

- 2026-12-08: user báo lần 4 vẫn nhỏ → NGỪNG sửa mò: thêm mục "🔊 Kiểm tra âm thanh" trong Phụ huynh (phát câu 1 g01 + câu 6 g73 qua đúng đường tiếng bài học, kèm dòng thông tin máy: userAgent + audioSession + nhãn "Bản A5" ở footer) để lấy dữ kiện thật từ máy của user trước khi sửa tiếp. Giả thuyết chưa loại trừ: tai nghe Bluetooth kẹt chế độ thoại sau khi micro mở, hoặc trình duyệt trong ứng dụng chat.

- 2026-12-08: user test tại mục Kiểm tra: câu 1 và câu 6 TO BẰNG NHAU → file + kênh phát đều tốt, lỗi chỉ xảy ra trong luồng bài Nói. Tìm ra cốt lõi: code KHÔNG hề gọi `rec.stop()` sau `onresult` — trên nhiều máy phiên nhận diện không tự kết thúc, micro cứ mở, máy giữ chế độ thoại và bóp nhỏ mọi tiếng sau đó; mọi bản sửa trông chờ `onend` đều vô ích vì onend không tới. Sửa: `_activeRec` + `killActiveRec()` — stop() ngay tại onresult, và `bindPlayer` (mọi câu hỏi mới) diệt phiên nghe còn sót + resetAudioOutput. Nhãn bản nâng A6. Test audio 14/14 + chính 28/28. ✅ User xác nhận đã ổn 2026-12-08 — vụ tiếng nhỏ câu sau chính thức đóng.

- 2026-12-08: thêm Bước 7 🧠 Ôn ngữ pháp (user duyệt): mỗi chặng +3 câu trắc nghiệm nhanh đúng điểm ngữ pháp của unit (GRAMMAR u1–u6, có giải thích tiếng Việt), điểm/sao tính chung (mAnswered thành 9). Kiến trúc: STEP_INFO thêm mode "grammar", buildPlan gắn entry item=null + cờ `hard` chuyển về bước 6 (q_hard không tính theo vị trí cuối nữa), advance/nextBtnHTML xử lý tiểu bước gIdx, renderGrammar dùng lại popup nhận xét 3 giây. Nhãn bản A7. Test 37/37 + 14/14. ⚠️ Bài học: KHÔNG dùng `sed -i` sửa index.html (một lần sed đã làm file mất 1.314 dòng, phải khôi phục từ git) — chỉ dùng edit tool.

- 2026-12-08: tăng thời gian chờ thu hoạch nông trại theo yêu cầu user (mốc thấp nhất 1 giờ): corn 1 giờ (10 xu) • tomato/sunflower 2 giờ (12 xu) • pumpkin/pineapple 4 giờ (15 xu) • grapes 8 giờ (18 xu). Thêm `fmtDur()` hiển thị giờ/phút ở nút chọn hạt, đếm ngược, lời mascot và dòng giới thiệu farm. Cây đang trồng dở giữ nguyên mốc readyAt cũ. Nhãn bản A8.

- 2026-12-08: thêm Bước 8 💬 Trò chuyện với cô Echo (user duyệt bản kịch bản, không AI ngoài): 3 lượt hỏi/đáp mỗi chặng theo chủ đề unit (CHAT u1–u6). Cô hỏi bằng speechSynthesis (giọng máy của trình duyệt, 🔊 nghe lại được), bé đáp bằng micro — wireChatMic dùng đúng khuôn micro đã ổn định (getUserMedia trước, stop ngay khi có kết quả, _activeRec, hỏng thì tự chấm + câu mẫu). Chấm theo từ khoá (chatPct: đủ need = 100, thiếu 1 = 60, có 1 = 40, không có = 10); hội thoại hiện dạng bong bóng chat (chatLog), điểm tính chung (mAnswered thành 12). Nhãn bản A9. Test 51/51 + 14/14.

- 2026-12-08: (1) Xếp từ: chạm vào 1 từ ĐÃ xếp → chỉ từ đó quay về kho (trả đúng thẻ qua tile.k), các từ khác giữ nguyên; nút Xếp lại từ đầu vẫn còn; có dòng hướng dẫn dưới ô đáp án. (2) Tiếng bước 8 đổi từ giọng máy trình duyệt sang MP3 giọng Aria chuẩn như 36 câu mẫu: tạo 18 file g115–g132 (edge-tts Aria, rate −15%, loudnorm −16 LUFS + cân mean −16,2…−18,4 dB), CHAT entry thêm field audio, playEchoQuestion phát qua thẻ <audio> (TTS chỉ còn là dự phòng khi thiếu file). Ghim CDN chuyển f77f72d → ec0a2f6 (commit chứa đủ 54 file). Lưu ý kỹ thuật: edge-tts trong VM phải đi qua proxy egress + vá nhẹ aiohttp ở venv /tmp/ttsenv (nới kiểm tra header Connection của WS handshake) và trỏ certifi về /run/hatch/egress-tls/ca-bundle.pem. Nhãn bản A10.

- 2026-12-09: sửa nhãn footer Bản A11 → A12 cho khớp bản game thật (commit sau 80c8191; nhãn A12 vốn chỉ có ở dòng chẩn đoán trong Phụ huynh, footer vẫn ghi A11 nên dễ tưởng deploy chưa lên; test-exam 18/18 + test-all DONE sau sửa).
- 2026-12-09: thêm Màn 13 🏆 Đề thi tổng — Lớp 6 theo yêu cầu user (Bản A12): KHÔNG làm 2 đề riêng và KHÔNG ghi nhãn học kỳ — chỉ 1 màn cuối là đề thi tổng của cả năm lớp 6, mở sau khi xong Chặng 12. Cấu trúc 27 câu được chấm: 2 câu Nghe & Chọn (DATA id 86, 101) + 1 câu Xếp từ (id 96) + 24 câu trắc nghiệm 4 lựa chọn trong `EXAM_SECTIONS` (4 phần × 6 câu: Phát âm & Từ vựng • Ngữ pháp tổng hợp • Đọc hiểu — đoạn văn Da Lat ~110 từ hiện trên từng câu • Viết — tìm lỗi/viết lại/chọn câu đúng). Kiến trúc: mode mới "exam" (renderExam dùng lại khuôn renderGrammar, advance/nextBtnHTML xử lý tiểu bước theo G.gIdx như grammar), buildPlan rẽ nhánh khi topic==="exam", màn hoàn thành hiện điểm thang 10 (avg/10, mốc ĐẠT 5,0) + nút "🔁 Thi lại"; huy hiệu world vẫn tính theo 12 Unit học (slice 0,12), không tính màn thi. sw CORE lên ef-core-v3. Test: bộ mới test-exam.js 18/18 (gồm chạy trọn đề 27/27 đúng → 10,0 ĐẠT) + bộ cũ test-all.js 26/26 sau khi cập nhật 2 assert mốc (13 màn, nhãn A12).

- 2026-12-08: DỰNG TRỌN GÓI Unit 7–12 theo duyệt của user (Bản A11): +36 câu DATA (ids 69–104, g79–g114), +GRAMMAR u7–u12, +CHAT u7–u12 (g133–g150), MISSIONS 12 chặng, UNITS 7–12 inGame:true kèm điểm ngữ pháp thật. 54 file tiếng mới tạo bằng edge-tts (nữ Aria; nam dùng Guy — catalog edge-tts hiện tại không còn giọng Helio; rate −15%, loudnorm −16 LUFS + cân mean ≈ −16,8 dB; pipeline cần proxy egress + vá aiohttp/certifi như ghi ở A10, venv nay ở ~/workspace/tts-work). Sửa các mốc cứng theo 6 Unit cũ: huy hiệu world thành "Ngôi sao lớp 6 — 12 Unit", tetfinal gắn đúng Chặng 6 (missionIdx===5, không còn "chặng cuối"), đếm câu đổi sang DATA.length, chữ 36→72 câu / 18→36 sao. Ghim CDN chuyển sang b9777f2 (đủ 108 file). Bộ test jsdom nay lưu bền ở ~/workspace/eftest (26 assert, gồm toàn vẹn dữ liệu 12 unit + chạy thử chặng 7 từ ngữ pháp tới hết đối thoại).

## 12. Next tasks
- [x] Học kỳ 2: Unit 7–12 — ĐÃ XONG ở Bản A11 (commit 3a433e0): đủ 36 câu + ngữ pháp + đối thoại + 54 file tiếng, 12 chặng mở đủ.
- [ ] Nghe thử thực tế trên điện thoại: kiểm tra Sổ câu sai, xuất/nhập tiến trình và chế độ offline sau khi Pages cập nhật.
