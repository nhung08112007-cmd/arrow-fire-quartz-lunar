# Thi thử Đánh giá trong giáo dục

Trang thi thử theo đề cương ôn tập của lớp (34 câu nhiều lựa chọn, 4 câu Đúng/Sai = 50 lệnh, 60 phút; mỗi lệnh 0,2 điểm là quy đổi của trang). Mở `index.html` là chạy, không cần mạng.

- `src/minhhoa.js`: đề minh hoạ của trường, giữ nguyên văn; các chỗ đáp án gốc tự mâu thuẫn (câu 4, 12, 24, 29, 34, 38) có ghi chú kèm theo.
- `src/tong1-3.js`: ba đề tổng soạn mới, cùng thứ tự khung. `src/chuong1-3.js`: hai đề mỗi chương. `src/dungsai.js`: câu Đúng/Sai.
- Trong các tệp soạn mới, phương án đầu tiên luôn là đáp án; trang tự xáo khi làm bài.
- `src/app.js`, `src/style.css`, `src/body.html`: giao diện. Tên mục, số trang và phông chữ lấy từ `../danhgia/src`.

Sau khi sửa: `node build.js`.

`src/bosung.js`: câu về quy trình đánh giá (mục 10 đề cương) cho các đề tổng.
