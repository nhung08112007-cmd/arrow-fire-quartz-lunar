# Phim hoạt hình ôn thi: Đánh giá trong giáo dục
Mở `index.html` là chạy (một tệp, không cần mạng). 46 cảnh, 3 chương, có giọng đọc của trình duyệt, phụ đề, bẫy thi, trắc nghiệm.

- Kịch bản phim: `src/phim0.js` (hàm viết cảnh), `phim1.js`, `phim2.js`, `phim3.js`. Mốc thời gian 2.35 nghĩa là câu thứ 3, đi được 35%.
- Trình chiếu: `src/engine.js`; nhân vật và bối cảnh: `art.js`; bảng, sơ đồ, đạo cụ: `props.js`; giao diện: `body.html`, `film.css`.
- Nội dung giáo trình và câu hỏi: `src/c1.js`, `c2.js`, `c3.js`, `exam.js`.
- "Tự tay thử" và Phòng thi: `src/labs*.js`, `kho1.js`, `kho2.js`, `kho.css`.

Sau khi sửa: `node build.js` rồi `node check.js`.
Phông Be Vietnam Pro và Lexend theo giấy phép SIL OFL 1.1.
