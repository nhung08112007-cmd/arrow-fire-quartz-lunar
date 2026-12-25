# Nguồn dữ liệu của Trường Gấu Trúc

- Tranh, sticker, bài mẫu, ngữ pháp, bài đọc, câu hỏi: tự vẽ và tự soạn cho app này, không chép từ giáo trình.
- Phần văn hoá (lễ tết, thành ngữ, câu đố, bài đọc): điển tích và tục lệ dân gian, lời kể tự viết. Bảng âm lịch đã đối chiếu với thư viện lunar-javascript (MIT), thư viện này không đi kèm app.
- Bộ thủ, cấu tạo chữ (`hanzi.js`): rút gọn từ `dictionary.txt` của Make Me a Hanzi, https://github.com/skishore/makemeahanzi (LGPL 3 trở lên, xem `licenses/LGPL.txt`).
- Nét chữ (`strokes.js`): rút gọn đường giữa nét từ `graphics.txt` của Make Me a Hanzi, vốn dựa trên phông Arphic PL KaitiM GB và UKai (Arphic Public License, xem `licenses/ARPHICPL.TXT`). Đã sửa ngày 25/12/2026: đổi về lưới 100 × 100, bớt điểm, chỉ giữ chữ trong HSK 3.0. Tệp này vẫn theo Arphic Public License.
- Pinyin tự động: `pinyin-pro` 3.29.5 (MIT, xem `licenses/pinyin-pro-MIT.txt`).
- Danh sách từ HSK 1 đến 9 nạp thêm: dùng chung `js/data/hsk3.js`, `js/data/hsk59.js` của app chính; nguồn và giấy phép (CC BY-SA 4.0) ghi ở `dao/NGUON.md`.
- Phông chữ: LXGW WenKai, ZCOOL XiaoWei, Mali, Nunito, Patrick Hand, Quicksand, Noto Serif SC (đều SIL OFL 1.1), tải từ Google Fonts và jsDelivr.
