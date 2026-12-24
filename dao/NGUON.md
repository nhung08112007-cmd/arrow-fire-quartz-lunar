# Nguồn dữ liệu của Đảo Gọi Tên

`words1.js`, `words2.js` được ghép từ các nguồn mở sau (đã chọn lọc, rút gọn). Hai tệp này chia sẻ theo CC BY-SA 4.0.

- Danh sách từ và pinyin: `hsk3.1-syllabus` (MIT)
- Nghĩa Việt HSK 5–9: CVDICT của Phong Phan, https://github.com/ph0ngp/CVDICT (CC BY-SA 4.0), dịch từ CC-CEDICT, https://cc-cedict.org (CC BY-SA 4.0); và `@langle/zh-vi` (CC BY-SA 4.0). Đã rút gọn, lọc và sửa tay hơn 2.000 từ
- Bản dịch tiếng Việt của câu ví dụ, câu tự đặt, nghĩa thứ hai của 104 chữ đa âm/đa nghĩa: biên soạn riêng cho app này
- Câu ví dụ HSK 5–9: `hsk-sentences-audio`, https://github.com/no7z/hsk-sentences-audio (CC BY-SA 4.0)
- Âm Hán Việt: `hanviet-pinyin-words` của ph0ngp (MIT); đổi chữ giản/phồn: `opencc-js` (MIT)
- Tên biểu tượng: Unicode CLDR (Unicode License)
- Nghĩa Việt, ví dụ HSK 1–4, mẹo nhớ, tình huống: biên soạn riêng cho app này

## Dữ liệu soạn trong app (`tools/dao/data/`)

- `sent.txt`: `câu|bản dịch|các từ dùng câu đó` · `own.txt`: `từ|câu|bản dịch|nghĩa (nếu sửa)`
- `homo.txt`: `chữ|pinyin|nghĩa|câu|bản dịch|âm Hán Việt (nếu cần)`: mục thứ hai của cùng một chữ, theo thứ tự trong danh sách HSK
- `mean.txt`: nghĩa sửa tay, ưu tiên hơn `langle.txt` (nghĩa lấy từ Langle) · `emo.txt`: `hình từ từ…` · `hv.txt`: `chữ âm`
