# Phim hoạt hình ôn thi: Đánh giá trong giáo dục
Mở `index.html` là chạy, không cần mạng. Giữ thư mục `audio/` cạnh tệp này để có giọng thu sẵn; thiếu thì phim dùng giọng của máy. 46 cảnh, 3 chương, phụ đề, bẫy thi, trắc nghiệm.

- Kịch bản phim: `src/phim0.js` (hàm viết cảnh), `phim1.js`, `phim2.js`, `phim3.js`. Mốc thời gian 2.35 nghĩa là câu thứ 3, đi được 35%.
- Trình chiếu: `src/engine.js`; nhân vật và bối cảnh: `art.js`; bảng, sơ đồ, đạo cụ: `props.js`; giao diện: `body.html`, `film.css`.
- Nội dung giáo trình và câu hỏi: `src/c1.js`, `c2.js`, `c3.js`, `exam.js`.
- "Tự tay thử" và Phòng thi: `src/labs*.js`, `kho1.js`, `kho2.js`, `kho.css`.
- Giọng đọc: `audio/<chương>-<cảnh>.mp3` tạo bằng Supertonic 3 (sherpa-onnx); `tieng.py` ghép các câu WAV và sinh mốc `src/tieng.js`. Sửa lời thuyết minh thì phải thu lại câu đó.

Sau khi sửa: `node build.js` rồi `node check.js`.
Phông Be Vietnam Pro và Lexend theo giấy phép SIL OFL 1.1.
