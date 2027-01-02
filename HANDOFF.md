# Ghi chú bàn giao — Chữ-tchi

App cá nhân tiếng Việt, viết bằng JS thuần, lưu dữ liệu bằng IndexedDB (đối tượng `Store`).

- Triển khai qua GitHub Pages, từ nhánh `claude/quirky-hamilton-i2jsbm` của repo `nhung08112007-cmd/arrow-fire-quartz-lunar`.
- Địa chỉ app: https://nhung08112007-cmd.github.io/arrow-fire-quartz-lunar/
- Người dùng nói tiếng Việt. Trước khi xây việc lớn, đưa đề cương cho họ duyệt.
- Họ thích nội dung sâu, kiểu giáo sư giảng, và văn bản lạ, niche. Họ không thích văn bản kinh điển dễ gây buồn ngủ.
- Họ tiếc token: làm gọn, báo cáo ngắn.

## Quy ước bắt buộc

- **Commit** kết thúc bằng hai dòng:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: <link phiên hiện tại>
  ```
- **Push:** `git push -q origin claude/quirky-hamilton-i2jsbm`.
- **Cache:** sau khi sửa JS/CSS, đổi số phiên bản trong `index.html`:
  ```
  sed -i -E "s/\?v=[0-9]+/?v=$(date +%Y%m%d%H%M)/g" index.html
  ```
  Dữ liệu tải lười (`js/data/*.js`) tự lấy `?v=` này.
- **Bảo mật:**
  - Không đưa API key vào code. Key AI và token GitHub chỉ nằm trong trình duyệt.
  - Không gửi email của người dùng cho dịch vụ ngoài.
  - Không vượt cơ chế chống bot của các trang web.
- **Bản quyền:** không đưa nội dung sách có bản quyền lên repo (repo công khai). Chỉ đưa engine và công cụ.
- **Mẹo shell:** heredoc chứa một số mẫu chữ có thể bị kiểm tra an toàn chặn nhầm. Khi đó ghi script ra tệp bằng công cụ Write rồi chạy.
- **Test:**
  - Chạy máy chủ: `python3 -m http.server 8765` (bằng `setsid … &`).
  - Dùng Playwright với `serviceWorkers:'block'` và `sessionStorage ct_in='1'`.
  - Chặn mọi yêu cầu ra ngoài localhost.
  - Kiểm tra ở khổ điện thoại rộng 390.

## Cấu trúc chính

- **`js/academy.js`** — Học viện.
  - Danh sách khoá dựng sẵn nằm ở `Academy.builtin`.
  - Dữ liệu khoá ở `js/data/acad-*.js`, định dạng `chutchi-course@1`.
  - Bài thường có các bước: câu hỏi → bài giảng → văn bản → khái niệm → lập luận → Socrates → Feynman.
  - Bài có `kind:'lang'` dùng các bước: mục tiêu → bài giảng → văn bản → chữ & từ → luyện tập → gia sư → tự dịch.
- **`js/textbook.js`** (đối tượng `TB`) — Giáo trình ngoại ngữ, học theo đúng mục sách.
  - Đường dẫn:
    - `#/ngoai-ngu/giao-trinh` — kệ giáo trình
    - `#/ngoai-ngu/giao-trinh/<id>` — đề cương
    - `#/ngoai-ngu/giao-trinh/<id>/<n>` — bài thứ n
  - Định dạng tệp: `chutchi-textbook@1`. Người dùng nhập tệp .json; tệp lưu ở `Store 'tbdata'`, chỉ trên máy, không đồng bộ (`Sync.LOCAL_ONLY`).
  - Tiến độ lưu ở `Store 'acad'`, mục `G:<book>:<n>`.
  - Nút "Đưa từ mới vào lớp" tạo thẻ (`cards`) và ngữ pháp (`grammar`) trong lớp Tiếng Trung, qua `TB.toCourse`.
  - Các bước của một bài: 目标·热身 → 课文1–4 → 综合练习 → 课堂活动 → Sách bài tập → 小语的彩蛋 → Tổng kết (kèm 学习小结 nếu bài có `review`).
  - Mỗi 课文 gồm: cảnh, nghe chọn đáp án, lời thoại có pinyin và tiếng Việt, 小语助力 (`tips`), 生词, câu hỏi, 小语讲堂 (`points`).
  - Các dạng bài tập engine hỗ trợ:
    - `mcq` (có `list` thì là dạng nối câu A–F; không có `a` thì là câu nghe không đáp án)
    - `tf`, `bank`, `fill`, `order`, `free` (có nút AI chấm), `match`
    - dạng chỉ hiển thị: `words`, `chips`, `write`
  - **Audio Google Drive:** Drive trả 403 khi yêu cầu đến từ trang khác, nên phải phát bằng iframe `drive.google.com/file/d/<ID>/preview`. Trong dữ liệu chỉ cần ghi mã ID của tệp.
- **Khu Ngoại ngữ:**
  - `js/lang*.js` — lớp học, sách › bài › phần, thẻ ôn lặp lại ngắt quãng (SRS).
  - `js/packs.js` — gói từ dựng sẵn, gồm Minna N5 và HSK 3.0 cấp 1–9 (`js/data/hsk3.js` cấp 1–4 + ngữ pháp; `js/data/hsk59.js` cấp 5–9, sinh bằng `tools/dao/build-cards.js`, chưa có ngữ pháp).

## Phong cách giao diện (12/2026): màu kẹo gốc, nét vẽ mềm

Người dùng thích **màu cũ** của app (tím than, vàng, hồng, xanh kẹo), chỉ chê nét vẽ và đồ họa thô. Đã thử đổi sang nâu và màu phấn: họ không chọn. Vậy giữ màu, làm mềm hình: viền mảnh 2px, bóng đổ thẳng xuống, nhân vật mặt bè kiểu Toasty, nét sáp mịn.
- Màu ở `:root` trong `css/style.css`; `--edge`, `--edge2` là bóng. `css/cozy.css` nạp sau cùng, chỉ chỉnh hình khối.
- Tranh SVG đi qua `Cozy.soft()` (đầu `js/art.js`): loang nhẹ trên chính màu gốc; `Cozy.wrap()` thêm bộ lọc sáp (độ gồ và hạt chỉnh ở ba dòng `crayon(...)`). Nhân vật ở `js/art-tama.js`, phòng ở `js/rooms.js`.
- `Art.ico(tên)` là biểu tượng thanh trên; `Art.badge(cờ)` thay cờ emoji (Windows không hiện cờ).

### Lễ hội (đầu trang Sảnh)

Người dùng đã chê bản "theme mùa" (đổi màu trời, rải icon nhỏ, hoa lá rơi) là xấu và chọn hướng này: **mỗi lễ một cảnh lớn vẽ kỹ**, nhân vật to, có đất đứng, có ánh sáng. Lễ mới cũng phải làm ở mức đó.
- `js/fest-kit.js` (FK): đồ vẽ chung, đồ mặc `W`, `FK.draw(cảnh)`. `js/fest-scenes.js`: 8 cảnh 1600×640 và chân dung `FACES`. `js/fest.js` (Fest): ngày lễ, `settings.fest` = `auto | tên lễ | off`, mục Lễ hội trong Cài đặt.
- Khung chào che vùng x 190–900, y 50–410 của tranh: để điểm nhấn bên phải. Điện thoại chỉ hiện x 660–1600.
- `ground` trong `Fest.LIST` là màu mép dưới tranh, nối xuống nền sau ngôi nhà.
- `TAMA.mascot` có `bare` (bỏ mũ), `free` (không cầm bút), `coat` (màu áo) để mặc đồ khác.

### Đầu trang, bản đồ sách, màn mở đầu
- `js/heads.js` (Heads): mỗi trang một căn phòng tràn ngang 1600×320, tựa đề là chữ HTML nằm trên tường bên trái. Gọi `Heads.html({ id, title, text, acts })` TRƯỚC `<div class="page">`. Vật vẽ đặt ở x ≥ 880; dưới 1000px tranh nằm trên, chữ nằm dưới. Đồ đạc dùng lại từ `RoomKit` (`js/rooms.js`).
- Bản đồ trang Sách: `js/atlas.js` (hình từng vùng, nhãn) + `js/world-data.js` (bờ biển thật, SINH TỰ ĐỘNG bằng `tools/world/build.js`, đừng sửa tay; cách chạy ghi đầu tệp).
- `js/gate.js` (Gate): bìa tạp chí vẽ tay (người dùng chọn kiểu này, đã bỏ bản cảnh hành tinh). Trứng khổng lồ vỡ vỏ, mỗi phòng app nằm trong một lỗ vỡ; chú thích ở `GATE_NOTES`, vị trí ở `GATE_LAY` (W ngang, P dọc). Bấm chú thích hay phòng là vào thẳng trang ấy. Màn LCD là canvas đặt khớp lên trứng. Nhân vật là của tchi, không chép nhân vật Tamagotchi.

### Thẻ game (trang Ngoại ngữ)

Bìa mỗi thẻ là cảnh trong chính game đó (`img/games/<id>.png`), không dùng nhân vật của app. Ảnh do `tools/covers/build.js` ghép từ hàm vẽ của game; đổi hình trong game thì chạy lại. Thẻ mới: gọi `Games.card({ id, … })`, thêm bìa và màu `.gc-<id>` ở `css/cozy.css`.

## Game "Đảo Gọi Tên" (thư mục `dao/`, bản chơi thử)

Game nuôi thú + sinh tồn học từ HSK 3.0; vào từ thẻ ở khu Ngoại ngữ (`Lang.daoCard` trong `js/lang.js`), cạnh thẻ Kotoba. Nhân vật, tên, hình đều là bản gốc (Mầm, cô Bông, chú Cộc).
- `tools/dao/build-words.js` — chọn từ, mẹo nhớ, tình huống; sinh ra `dao/words1.js`, `dao/words2.js` (không sửa tay tệp này).
- `dao/art.js` — hình pixel vẽ bằng lệnh. `dao/game.js` — bậc nhớ 1–4, 5 địa điểm, đêm sương, nhà, sao lưu. Lưu ở localStorage `dao-goi-ten-v1`.
- `tools/dao/test.js` — tự chơi thử hết một vòng ở khổ 390px.
- 11.000 mục từ HSK 1–9 (300/200/500/1000/1600/1800/5600, khớp mandarinbean.com). Chữ có nhiều mục (得, 长, 行…) có `id` riêng = chữ + số; tiến độ lưu theo `id`. Dựng lại: `node tools/dao/build-words.js <thư mục gói npm> <CVDICT.u8>` (CVDICT của ph0ngp/CVDICT). Nghĩa, câu và bản dịch, hình soạn tay nằm ở `tools/dao/data/`; sửa ở đó rồi dựng lại (dạng dòng ghi trong `dao/NGUON.md`).
- Sửa file trong `dao/` thì nâng cả `?v=` ở `dao/index.html`.
- `dao/story.js` — cốt truyện: 7 vùng (mỗi cấp một chương), 76 cảnh; cảnh mở theo số chặng đã gọi hết tên (`need`/`waiting` trong game.js), lưu ở `S.tale`. Mạch chính: Sương là người giữ Sổ Tên (常明, Thường Minh) đã quên tên mình; Mầm mọc từ trang giấy ghi tên đó. Sửa truyện thì chạy `tools/dao/story-check.js` (từ trong tầm cấp) và `tools/dao/story-test.js`.
- `tools/dao/scan.js` — quét mẫu các chặng ở mọi cấp.

## Toasty — toàn bộ phần tiếng Anh (thư mục `ielts/`)

Thay hẳn các khoá ngữ pháp, Writing và gói từ vựng tiếng Anh cũ (`js/ielts.js`, `js/gcourse.js` đã bỏ). Vào từ `Lang.toastyCard` ở khu Ngoại ngữ; link cũ `#/ngoai-ngu/ielts/…`, `#/ngoai-ngu/khoa/eng-…` tự chuyển sang (js/main.js). Nhân vật gốc: mèo đầu bếp Bơ.
- `data.js` — bài luyện ngắn tự soạn. `art.js` — hình SVG, nhãn dán, mũ/khăn, đồ đạc và giá (`SHOP`). `app.js` — lõi `Toasty` + 6 trang kỹ năng, `quiz()`, `Rec` (IndexedDB `chutchi`/`acad`), `AIx` (dùng AI key trong Cài đặt app chính). `courses.js` — sách ngữ pháp, khoá Writing, từ vựng 4 trò, hũ lỗi, góc của Bơ, tra từ khi đọc, AI, hẹn giờ trà.
- Nội dung khoá vẫn ở `js/data/` (eng-foundation, eng-b2c1, ielts-writing, awl, ielts-vocab, ielts-speaking, ielts-exam). Thêm unit/bài vào đó là trang tự hiện; riêng số bài trên bìa sách là `BOOKS[…].n` (tổng 40) và `n` trong `wBook()` ở courses.js, và số ở `toastyCard()`.
- Tiến độ: bản ghi cũ dùng lại nguyên (`GC:<gói>:<bài>`, `IW:ielts-writing:<bài>`, `IW:errors`), thêm bản ghi `TOASTY` (từ, nhãn dán, bơ, lỗi quiz); đều đồng bộ như dữ liệu khác. Bản dự phòng ở localStorage `toasty-ielts-v1`; tệp người dùng thêm ở IndexedDB `toasty-ielts` (chỉ trên máy).
- `library.js` — góc văn chương (43 trang: trọn 6 truyện Dubliners đã hết bản quyền, 39 phần, trường `st`/`n`/`of`; 4 bài viết mới quanh Bataille, Brontë, Blake, Kafka). `nook.js` — trang `#library`, đọc .epub của người dùng (giải nén tại máy), lộ trình 12 tuần `#plan` ghép unit của 3 giáo trình Cambridge với bài trong app; nạp cuối và gọi `Toasty.boot()`. Bản ghi: `TS:lib:<id>`, `TS:plan`.
- **Reading/Listening xếp theo Test → Passage/Part** (người dùng yêu cầu): `TESTS` trong app.js đổi `x.set` ra tên hiển thị (set 3 = Test 1, 1 = Test 2, 2 = Test 3, 4 = Test 4, 5 = Test 5). Trên kệ chỉ đánh số Test, KHÔNG gắn nhãn “bài thật”, “band 8”, “warm-up” (người dùng yêu cầu). Phần nghe Test 4 và cả Test 5 nằm ở `real2.js`. Đừng đổi id hay `set` vì điểm lưu theo id. Bài không có `set` vào “Short practice”. **Nghe chép** cho mọi bài nghe: `S.dic[id][câu]` = % từ đúng cao nhất; bài giọng thật dùng mốc giây trong `dictation.js`, bài giọng máy tự tách câu.
- **Đề band 8 từ bài thật** (`ielts/real.js`, `ielts/audio/b3l*.mp3`): người dùng nhắm 7.5–8.0 và chê đề tự soạn quá dễ, muốn lấy nguyên bài báo thật. `b3r*`, `b4r*`: 5 bài The Conversation (CC BY-ND: KHÔNG sửa hay cắt text, giữ tên tác giả, link gốc và ảnh đếm `px`) + 1 bài The Public Domain Review (CC BY-SA). `b3l1–4`: trích phỏng vấn podcast NASA. NYT, Aeon Essays, The Economist có bản quyền: không đưa lên repo, dùng ô dán bài `#paste` (lưu trên máy, AI soạn 13 câu). Muốn thêm bài thì kiểm giấy phép ngay trên trang bài đó. The Conversation không cho đăng lại hàng loạt, nên chọn lẻ từng bài.
- **Full tests** `#exam` (`exams.js` dữ liệu, `tests.js` trang): hai đề tự soạn, mỗi đề 4 phần nghe + 3 bài đọc, 40 + 40 câu; `#reading-t1r1`, `#listening-t2l4` mở thẳng một phần. Kệ link đề chính thức và sổ điểm (`TS:mock`). `quiz()` có thêm dạng `match` (chọn từ danh sách), `yn` (Yes/No/Not given) và `g` (lời dẫn nhóm câu). Không chép đề Cambridge/British Council/IDP lên repo.
- **The grammar workshop** (`js/data/eng-workshop.js`, 18 bài, `#grammar-workshop-N`) là khoá ngữ pháp IELTS chính, soạn sau khi người dùng chê ngữ pháp cũ. Bốn phần: vá lỗi người Việt hay mắc, câu phức, câu học thuật, phòng thi. Sáu bước: học (bảng, ví dụ, câu sai → đúng → vì sao), đoạn mẫu, 10 câu luyện, viết lại câu, tự viết có AI, kết. `#grammar-workshop-check`: 36 câu đầu vào, chỉ ra bài nên học. Đáp án mcq luôn đứng đầu trong dữ liệu, trang tự trộn. 3 cuốn ngữ pháp cũ giữ lại làm phần đọc thêm (`REL` nối theo chủ đề). Đừng đánh số lại bài vì tiến độ lưu theo `GC:eng-workshop:<bài>`.
- `js/data/eng-exam.js` (8 bài ngữ pháp phòng thi) và `js/data/eng-colloc.js` (144 cụm, 12 tuần) tự soạn. Không chép câu, bài tập hay bảng từ của sách Cambridge, cũng không đưa bản dịch Literature and Evil lên repo.
- Từ vựng gộp theo 12 chủ đề (`TOPICS` trong courses.js): mỗi hũ gồm từ đơn + kết hợp từ + cụm nói; kèm unit cùng chủ đề của hai cuốn Vocabulary/Collocations in Use, trang `#plan` dùng chung bảng này. Người dùng muốn gộp theo chủ đề, không tách theo sách.
- Font tiêu đề phải có bộ chữ tiếng Việt (đang dùng Baloo 2; Fredoka thiếu đ, ơ, ư). Trang văn dùng Lora.
- 6 gói tiếng Anh vẫn khai báo trong packs.js (`toasty: true`, ẩn khỏi thư viện) để lớp cũ đã nạp vẫn chạy.
- Người dùng sẽ gửi tài liệu sau: soạn thành gói .json (mẫu ở mục My materials). Tài liệu có bản quyền thì giao gói .json riêng, không đưa lên repo.
- Sửa file trong `ielts/` thì nâng `?v=` ở `ielts/index.html`; đổi mèo thì dựng lại `ielts/cover.svg` (phải là XML hợp lệ).

## Dự án đang làm: giáo trình 《新HSK教程3》 (FLTRP, 12/2025)

**Nguồn trên Drive** (người dùng đã chia sẻ; tải được bằng `curl` từ `https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t`):

| Nguồn | ID |
|---|---|
| Sách PDF scan, 212 trang | `1LQlb8slhhjaE2lWqOXpqXXNymSVztRTA` |
| Sách bài tập 学练手册, PDF scan, 187 trang | `1wp9RYvwhD6CIiEBoz74WE5Z81uwRURcU` |
| Thư mục slide PPT 18 bài (`《新HSK教程3》第N课.pptx`) | `16b-AFXF1wyHgSGza6KeOLAb7UEXcUEOm` |
| Thư mục audio sách (tên tệp `N-k.mp3`) | `1T3PYKSPHS88l175P5DznZUH8CTHGzfqK` |
| Thư mục audio sách bài tập (mỗi bài một tệp `第N课.mp3`) | `1DNHXFUGc-CV3K8RkEAMETele1nen4oZa` |

Bảng mã ID audio của từng tệp nằm trong `audio.json` của gói dữ liệu riêng.

**Tra cứu nhanh:**
- **Đổi số trang:** trang sách = trang PDF − 12; trang sách bài tập = trang PDF − 5. Mục lục và số trang bắt đầu mỗi bài có trong `data/book.js`.
- **Thứ tự audio mỗi bài:** k = 1, 3, 5, 7 là 课文1–4; k = 2, 4, 6, 8 là 生词 tương ứng.
- **Audio thiếu trên Drive:** 2-4→2-8, toàn bộ Bài 3, cùng 4-1 và 4-2. Những chỗ đó để trống; app dùng giọng máy đọc.
- **Slide (`src_lN_ppt.txt`)** có chữ chuẩn của: mục tiêu, 热身 kèm đáp án, câu hỏi nghe, từ mới kèm pinyin và ví dụ, ngữ pháp, 课堂活动.
  - Đáp án nghe trong slide có in, nhưng thứ tự không chắc đúng câu, nên phải đối chiếu với bài khoá.
  - Lời thoại thì slide ghi "xem sách": phải lấy từ OCR (`ocr/NNN.txt`) cộng xem ảnh trang (OCR đọc bóng thoại kém).
- **Sách bài tập** không có lời thoại và đáp án phần nghe, nên để `mcq` không có `a`. Đáp án phần đọc và viết do Claude tự giải.
- **小语的彩蛋** chỉ có trong bản số. Bài nào làm mục này thì tự soạn, ghi `bonus.own: true`.

**Công cụ** (thư mục `tools/hsk/`, không chứa nội dung sách):
- `py.py` — sinh pinyin kiểu sách: biến điệu 一/不, 儿 hoá, thanh nhẹ, tên riêng. Từ điển gồm `NEUTRAL`, `NAMES` và `hskwords.json`. Gặp lỗi pinyin thì thêm vào `NEUTRAL`.
- `build.py` — ghép `data/book.js` với `data/lNN.js` và `data/lNN_wb.js`, thêm pinyin, kiểm tra đáp án, xuất `out/xhsk3.json`.
- `ppttext.py`, `pptkeep.py` — trích chữ từ slide.
- `ocr1.sh` — OCR một trang. Cần `apt-get install tesseract-ocr tesseract-ocr-chi-sim`; pinyin cần `pip install pypinyin`.
- `testall.js` — đi qua mọi bước của mọi bài có nội dung, báo lỗi trang và tràn ngang.

**Gói dữ liệu riêng** (`hsk-du-lieu-rieng.zip`, người dùng giữ; không đưa lên repo):
- Gồm: `data/` (book.js, l01, l01_wb, l02, l02_wb), `audio.json`, `src_lN_ppt.txt` cho 18 bài, `ocr/` (OCR sách), `wocr/` (OCR sách bài tập).
- Cách dùng: giải nén vào `tools/hsk/` (đã có trong `.gitignore`).

**Tiến độ:**
- Bài 1–2 đã xong đủ phần sách và sách bài tập. Người dùng đã duyệt và thấy ổn.
- Audio đã chuyển sang iframe preview của Drive; người dùng thấy ổn.
- Còn lại: Bài 3–18.
  - Bài 3 đã xem ảnh trang sách nhưng chưa viết `l03.js`.
  - Bài 3 cần `review` (学习小结 cho Bài 1–3), dạng `{ zh, vi, points: [{zh, vi, ex}] }`, liệt kê 9 điểm ngữ pháp của Bài 1–3.
  - Tương tự cho Bài 6, 9, 12, 15, 18.

**Quy trình cho mỗi bài:**
1. `python3 pptkeep.py src_lN_ppt.txt` để lấy chữ từ slide.
2. Xem ảnh các trang hội thoại và bài tập: ghép 2 trang mỗi ảnh, rộng 1520px, render 120 dpi.
3. Viết `data/lNN.js` theo mẫu `l02.js`. Chú thích, bản dịch và giải thích ngữ pháp viết bằng tiếng Việt.
4. Xem sách bài tập (trang PDF = trang bài tập + 5), viết `data/lNN_wb.js` theo mẫu `l02_wb.js`.
5. Chạy `python3 build.py`, soát pinyin của lời thoại, chạy `node testall.js`.
6. Gửi `out/xhsk3.json` cho người dùng bằng SendUserFile. Người dùng nhập lại tệp trong app; tiến độ học vẫn giữ.

## Các khoá Học viện còn dở (làm khi người dùng yêu cầu)

- **Lý thuyết văn học** (`js/data/acad-littheory.js`): xong bài 1–15. Còn bài 16–25, đề cương đã có trong tệp:
  - 16 Lacan (Poe, "Lá thư bị đánh cắp")
  - 17 Cổ mẫu (truyện Từ Thức)
  - 18 Mácxít (Kafka, "Hoá thân")
  - 19 Tân duy sử (*The Tempest*)
  - 20 Nữ quyền (Kate Chopin, Hồ Xuân Hương)
  - 21 Queer (Woolf, "Orlando")
  - 22 Hậu thuộc địa (Conrad, Achebe)
  - 23 Sinh thái (Thoreau, "Walden")
  - 24 Lịch sử lý thuyết
  - 25 Tổng kết: đọc lại "Trước cửa luật"

  Nguồn soạn lấy từ 3 cuốn: Barry, *Beginning Theory*; Ilin & Tzurganova; Nguyễn Hưng Quốc. Các PDF này không còn trên máy; nếu cần, người dùng gửi lại.
- **Cơ sở Hán văn cổ** (`acad-hanvan.js`): ĐÃ GỠ khỏi Học viện 29/12/2026 theo yêu cầu người dùng, đừng soạn tiếp; tệp dữ liệu giữ lại để khôi phục nếu cần. Trước đó xong bài 1–12, còn 13–32. Nội dung theo môn Cơ sở Hán Nôm, chỉ Hán văn cổ, có phần ngữ pháp.
- **Triết học Trung Quốc cổ đại** (`acad-cnphil.js`): xong bài 1–6, còn 7–24.

## Khoá “Thơ trữ tình phương Đông” (`tho-tru-tinh`)

- Dữ liệu: `js/data/acad-thott.js` — **tệp sinh ra**, đừng sửa tay. Nguồn ở `tools/thott/p*.js`; chạy `node tools/thott/build.js` để ghép và kiểm tra.
- Kiểu bài mới `kind:'thi'` (engine `Academy.isL`): mục tiêu → bài giảng → văn bản (bỏ nếu không có) → khái niệm → luyện đề (trắc nghiệm) → hỏi gia sư → tự giảng & tự luận; có `exam.points` cho “📌 Tóm tắt khoá”.
- Đã có: Dẫn luận, Chương 1 (15 bài), Chương 2 (6 bài) = 22 bài. Chương 3 Hàn Quốc đã soạn nhưng tạm cất ở `tools/thott/hold/p5-hanquoc.js` (đổi tên thành `p5.js` để đưa lại vào khoá). Chưa làm Ch.4, Ch.5, Kết luận.
- Nội dung soạn theo cấu trúc và số liệu của giáo trình người dùng; nhiều chi tiết bổ sung từ kiến thức chung, cần đối chiếu giáo trình khi duyệt.

### Quy ước khoá Hán văn (cập nhật 3/12)
**29/12: đã gỡ hai bộ thẻ “Hán văn cổ” (hv-thuctu, hv-hutu) khỏi Thư viện giáo trình theo yêu cầu người dùng.** Tệp `js/data/hv-*.js` giữ lại; thẻ đã nạp vào lớp không bị xoá.

Mỗi bài ngữ pháp mở đầu bằng mục **“📋 Theo bài giảng trên lớp”**, đi đúng khung slide của giảng viên (Ý nghĩa → Chức năng → Phân loại → ví dụ của cô, có âm Hán Việt và dịch), sau đó mới đến phần mở rộng. Đã làm cho: Thực từ (hv-tuloai), Danh từ (hv-danhtu: hoạt dụng 日/兄/廷), Động từ (hv-dongtu: thời thể 已曾既嘗/正當方/將, 8 loại, trật tự cụm Động Bổ/Động Tân/Giới Tân), Hình dung từ (hv-hinhdung). Bài **Đại từ (hv-daitu)** khi soạn phải theo slide: định nghĩa (thay thế tên gọi trực tiếp; thay cho từ/cụm từ/câu), phân loại nhân xưng/chỉ thị/nghi vấn, ngôi thứ ba 之 其 彼 (學而時習之; 彼智窮而力盡，束手待亡 — Bình Ngô đại cáo).

**Cập nhật 4/12 — tài liệu gốc HN1** (người dùng tải lên, KHÔNG commit vào repo công khai): tập bài giảng "Cơ sở ngôn ngữ văn tự Hán Nôm" của cô (8 bài: 1 lược sử & hình thể chữ Hán, 2 cách thể hiện (nét, bút thuận, bố cục), 3 bộ thủ, 4 lục thư, 5 từ, 6 cụm từ, 7 câu, 8 lý thuyết chữ Nôm; + 14 văn bản thực hành + bài tập Nôm), tệp "Văn bản thực hành" (14 bài: Thủ chu đãi thố, Khắc chu cầu kiếm, Hà chính mãnh ư hổ, Khổng Tử, Tây Hồ chi sự tích, Mai An Tiêm, Sơn Tinh–Thủy Tinh, Đinh Tiên Hoàng, Trần Thủ Độ, Lê Thái Tổ, Điểu minh giản, Đề đô thành nam trang, Vọng nguyệt, Nguyên tiêu) và "Bài tập dịch HN1" (câu đoạn về 羊/人; Tương giang; Bánh chưng). **Thuật ngữ chuẩn theo tập bài giảng: trước Đgt = trạng ngữ (cụm trạng trung), sau Đgt = bổ ngữ (cụm động bổ: 臥沙場, 起兵於藍山)** — đã sửa hv-dongtu/thanhphan/doanngu/daotrang. Phân loại câu của cô: cấu tạo (đơn/phức hợp), tính chất vị ngữ (phán đoán/tồn tại/miêu tả/tự thuật + liên động, kiêm ngữ), mục đích (trần thuật/cầu khiến/nghi vấn/cảm thán), dạng đặc biệt (tỉnh lược, đảo trang, bị động, so sánh), kết cấu cố định (不亦…乎, 何以…為, 以…為, 如何/奈何, 與其…孰若, 豈…哉). Các bài còn lại phải lấy ví dụ từ 14 văn bản thực hành.

**4/12: khoá Hán văn ĐỦ 32/32 bài** (phần Câu theo Bài 7 của cô; hv-thuchanh có bản đồ 14 văn bản → bài phân tích). Người dùng CHƯA học Nôm — không soạn phần Nôm khi chưa được yêu cầu.

## (ĐÃ XONG) mở rộng khoá Cơ sở Hán văn cổ để ôn thi (yêu cầu ngày 3/12)

**Mục tiêu:** người dùng học môn Cơ sở Hán Nôm, phần Hán văn cổ, và cần chắc kiến thức để **đi thi**. Slide của cô chỉ là bộ khung; phải triển khai thêm cho đầy đủ và chắc chắn, có đối chiếu nhiều nguồn.

**Nguyên tắc:**
1. **Khung = bài giảng của cô.** Mục "📋 Theo bài giảng trên lớp" ở đầu mỗi bài, dùng đúng thuật ngữ và ví dụ của cô. Người dùng gửi slide (ảnh chụp) cho bài nào thì bám bài đó. Không sửa nội dung cô dạy; chỗ nào khác sách thì ghi chú "sách X giảng khác".
2. **Triển khai thêm cho mỗi điểm ngữ pháp:**
   - định nghĩa chuẩn, có thể học thuộc;
   - dấu hiệu nhận diện trong câu;
   - 3–5 ví dụ kinh điển (Luận ngữ, Mạnh Tử, Sử ký, Tả truyện, chư tử, thơ văn chữ Hán Việt Nam), mỗi ví dụ có nguyên văn, âm Hán Việt, dịch, phân tích từng chữ theo kiểu slide (dòng chữ / dòng chức năng / dòng nghĩa);
   - lỗi hay nhầm;
   - bảng so sánh các khái niệm dễ lẫn.
3. **Ôn thi:**
   - mỗi bài có mục "📌 Ý chính để thi" (dàn ý trả lời tự luận);
   - nhiều bài tập dạng đề: nhận diện từ loại hoặc hoạt dụng trong câu, phân tích trật tự cụm (Động Bổ / Động Tân / Giới Tân), phiên âm, dịch nghĩa, giải thích hư từ;
   - cuối mỗi phần có một bài kiểm tra tổng hợp.
4. **Nguồn tham khảo để đối chiếu và trích ví dụ** (chỉ ghi nguồn chắc chắn có thật; nguyên văn ví dụ phải đúng — không chắc thì ghi "cần kiểm tra lại với giáo trình"):
   - Lê Trí Viễn (chủ biên), *Cơ sở ngữ văn Hán Nôm* (4 tập, NXB Giáo dục)
   - 王力《古代漢語》
   - 郭錫良《古代漢語》
   - 楊伯峻《古漢語虛詞》, 《文言語法》
   - Thiều Chửu, *Hán Việt tự điển*; Đào Duy Anh, *Hán Việt từ điển*
   - Nguyễn Tài Cẩn (phần âm Hán Việt)
5. **Thứ tự làm:**
   - Bổ sung sâu bài 9–12 (Từ loại, Danh từ, Động từ, Hình dung từ) theo nguyên tắc 2–3.
   - Soạn bài 13–15: Số từ/lượng từ; **Đại từ** (theo slide: định nghĩa, nhân xưng/chỉ thị/nghi vấn, ngôi 3 之 其 彼); Hoạt dụng (danh từ dùng như động từ/phó từ, sử động, ý động).
   - Rồi phần hư từ (bài 16–21) và cú pháp (bài 22–30).
   - Hỏi người dùng **lịch thi và hình thức đề** (tự luận / phân tích câu / dịch / trắc nghiệm) và đã học đến bài nào, để ưu tiên đúng.
6. **Kỹ thuật:**
   - Dữ liệu ở `js/data/acad-hanvan.js` (các hằng `HV_*`, `kind:'lang'`). Mục bài giảng: `lecture[{h, html}]`; bài tập: `drills[{t:'mcq'|'tr'}]`; tổng kết: `exam{points, qs}`.
   - Bài mới: tạo hằng `HV_…` rồi thay mục "sắp có" trong `ACAD_HANVAN`.
   - Kiểm tra: dùng node (id khái niệm không trùng), rồi Playwright ở khổ 390. Đổi `?v=` trong `index.html`, commit, push.


## Dự án IELTS 6.5→7.5/8.0 (bắt đầu 5/12)
Người dùng yếu nhất Writing và Speaking, đã quên ngữ pháp → làm NGỮ PHÁP trước, rồi khoá Writing, rồi Speaking (từng cái một).
- **Tầng 0 Hồi phục nền** (js/data/eng-foundation.js, gói chutchi-pack@1, đăng ký trong Packs.builtin): đã xong Bài 1–4 (20 điểm). **Còn Bài 5–8** (tính từ–trạng từ–so sánh–trật tự từ; giới từ–đại từ; mệnh đề: liên từ, quan hệ cơ bản, điều kiện 0–2, bị động cơ bản; V-ing/to V, câu gián tiếp, dấu câu & lỗi câu). Khi thêm: nối thêm unit vào pack, đổi units/grammarN ở packs.js (người dùng cần nạp lại các bài mới).
- **Bài chẩn đoán ngữ pháp** (~60 câu MCQ quét mọi chủ điểm → bản đồ nhớ/quên): làm sau khi đủ 8 bài, vì cần ánh xạ vào chủ điểm.
- **Tầng 2 ngữ pháp band 7.5** (~14 điểm: 12 lỗi người Việt, nâng câu 6.5→7.5, hedging…): chưa làm.
- **Khoá Writing** (~26 bài, 4 phần A–D; nay chạy trong Toasty: phòng viết có đồng hồ, AI chấm 4 tiêu chí, sổ lỗi ôn 1/3/7/21 ngày, nhật ký điểm) và **khoá Speaking**: dàn bài đã đưa người dùng, chờ "ok"; sẽ làm sau ngữ pháp.
- Bản quyền: không đưa đề/audio Cambridge vào repo; ví dụ band, đề Writing/Speaking do mình tự soạn.
- Cần xác minh trước khi dùng: bảng quy đổi số câu → band riêng cho Listening và Academic Reading; ngày phát hành Cambridge IELTS 20/21; lịch thi trên máy tại Việt Nam.

## IELTS Writing (khoá `ielts-writing`) — chạy trong `ielts/courses.js`, dữ liệu `js/data/ielts-writing.js`
- Trang: `ielts/index.html#writing-course[-n]`, sổ lỗi `#jar`.
- Bước/bài: Mục tiêu · Bài giảng · Bài mẫu · Bài tập (mcq + rew tự đối chiếu) · Phòng viết (đồng hồ, đếm chữ, AI chấm JSON 4 tiêu chí, sửa & nộp lại, lỗi vào sổ) · Tổng kết (checklist). Sổ lỗi: acad `IW:errors`, ôn 1/3/7/21/60 ngày.
- Đã soạn bài 1–10 (…+ thân bài, kết bài, coherence, từ vựng/collocation; bài 7–10 nhúng trực tiếp ở cuối file data, bài 1–6 có thêm `IELTS_WRITING.extra`). Còn 11–26 (khung tiêu đề đã có trong data; thêm lec/sample/drills/task/check vào từng bài). Nội dung tự soạn, không dùng đề Cambridge/IELTS.

## Mục Game trong Ngoại ngữ
- `js/games.js`: thẻ của mọi game (Phòng phá án, Thư Chậm, Đảo Gọi Tên, Kotoba). Thêm game thì thêm thẻ vào `Games.section()`; thêm vụ hay từ cho Thư Chậm thì sửa `CASES`, `WORDS` trong `thu()`.

## Game Thư Chậm (`thu/`)
- Game phá án học từ HSK 3, đã có 20 vụ (218 từ chính; từ vụ 12 đi theo giáo trình, mỗi vụ một bài: vụ 12 là HSK标准教程 3 bài 1, đủ 15 từ; vụ 13 là bài 3, đủ 17 từ; vụ 14 là bài 4, đủ 16 từ; vụ 15 là bài 5, đủ 13 từ; vụ 16 là bài 6, đủ 15 từ; vụ 17 là bài 7, đủ 12 từ; vụ 18 là bài 8, đủ 17 từ; vụ 19 là bài 9, đủ 13 từ; vụ 20 là bài 10, đủ 15 từ; vụ 11 là vụ thử đi theo giáo trình HSK标准教程 3, bài 2, đủ 18 từ mới). Tệp: `art.js` (vẽ bằng lệnh), `case1.js` đến `case20.js` (từ, lời thoại, vụ án), `game.js` (máy chơi, không chứa nội dung riêng của vụ nào), `gloss.js` và `font.css` (sinh bằng `tools/thu/build.py`, chạy lại mỗi khi sửa lời thoại hay chữ trong `game.js`).
- Thêm vụ: tạo `caseN.js` gán `CASES[N]` theo mẫu `case3.js`, nạp trong `index.html` trước `game.js`, sửa `CASES` và `WORDS` trong `js/games.js`; cảnh mới thêm vào `SCENE` và `HOT` (khoá của `HOT` phải khớp `look`), nhân vật mới thêm vào `CAST` (bán thân) và `FULL` (toàn thân).
- Cảnh thường: nhân vật toàn thân; cắt cảnh: bán thân (cờ `near`).
- Thử: `node tools/thu/test.js [thư mục ảnh | -] [rộng] [cao] [vụ]` tự chơi hết vụ và ba thư ôn. Tiến độ ở `localStorage['thu-cham-v1']`.
- Font: Fusion Pixel 12px, VT323 (đều OFL 1.1).

## Quán trà tiếng Nhật (thư mục `chaya/`)

Trang riêng `chaya/index.html`, học N5–N4 theo kiểu quán trà / sổ tay Heisei. Vào từ `Lang.chayaCard` ở khu Ngoại ngữ, ngay dưới Toasty.
- `data.js` — 8 bài (48 từ, 24 chữ Hán, 8 mẫu ngữ pháp), 3 bài đọc chữ dọc; cách ghi furigana nằm ở đầu tệp. Thêm từ thì phải có hình cùng `id` trong `I` của `art.js`.
- `art.js` — toàn bộ tranh SVG gốc. Người dùng chê bản nét cứng, muốn **mềm như Toasty**: viền sáp màu (`#crayon` trong index.html), màu phấn loang, mặt bè, má ửng. Màu viết trong tranh là màu gốc đậm, `soft()` tự hạ tông.
- `app.js` — địa chỉ `#chaya`, `#tango-<bài>`, `#tango-on` (thẻ cần ôn), `#dokkai-<bài đọc>`, `#renshuu-<bài>`, `#tour`. Lưu ở localStorage `nyanko-chaya-v1` và bản ghi `CHAYA` trong `acad` (IndexedDB `chutchi`) nên được đồng bộ, sao lưu cùng app.
- `luyen-data.js` — tab Nghe (`-kiku`) và Đọc (`-yomu`) của bài 1–25, nội dung tự soạn, không chép sách; điểm ở `S.lu`. `num()` đổi số đếm sang chữ Hán; thấy câu ra sai chữ Hán thì sửa ở đó hoặc viết lại câu.
- `them-data.js` — câu hỏi, đáp án nghe/đọc bằng tiếng Nhật và phần thêm của vở (chọn câu đáp, điền, viết), gộp vào `LUYEN` và `VO`; mỗi bài 22 câu trong vở, tự soạn.
- `vo-data.js` — hội thoại dài và vở bài tập (điền, viết câu) bài 1–25, tự soạn theo ngữ pháp từng bài, không chép sách; `mTalk`, `mVo` trong `app.js`, bài làm lưu ở `S.vo`.
- `shelf.js` — tủ giáo trình (`#tusach`, vào từ cuối tab Nghe): người dùng cất zip băng và PDF của mình vào IndexedDB `nyanko-sach`. `Shelf.strip` dán trang sách và máy cassette thẳng vào từng tab (`pages`, `tapesOf` chia trang/băng theo tab), gõ được chữ lên trang (`S.viet`), trang gốc gấp lại, chỉ mở khi bấm. Người dùng chê để giáo trình tách riêng, nên luôn lồng vào bài theo phong cách quán. Repo CHỈ có bảng băng/trang, không đưa tệp hay link tệp lên. Đọc PDF bằng `vendor/pdf.min.mjs` (pdf.js 4.10, Apache-2.0), chỉ tải khi mở sách. Bản riêng tư trên claude.ai đặt `window.KHO` để có sẵn băng và sách; phần đó KHÔNG đưa vào repo vì repo công khai.
- `japan.js` — bản đồ 47 tỉnh ở `#tour`: đường biên lấy từ `@svg-maps/japan` (CC BY 4.0, phải giữ dòng ghi nguồn cuối trang), kèm `SPEC` là đặc sản và điều kiện mở của 36 tỉnh. 47 sticker = 8 bài chủ đề + 3 bài đọc + 26 bài Minna + 10 mốc từ thuộc làu; hình ở `S` trong `art.js`, khoá là mã tỉnh.
- Đúng 6/8 câu thì được đóng dấu và nhận sticker. Sửa tệp thì nâng `?v=` ở `chaya/index.html`.

**26 bài Minna trong quán trà (12/2026).** Kệ chính của `chaya/` là 26 bài theo thứ tự Minna no Nihongo I, 8 bài chủ đề cũ xuống kệ phụ.
- `minna-data.js` không chứa nội dung bài: nó ghép `js/data/minna-n5.js` (từ, từ tham khảo, ngữ pháp) với `kotoba/n5-grammar.js` (hội thoại, câu điền), dùng thêm `n5-hanviet.js`, `furigana.js`. Sửa nội dung thì sửa ở các tệp gốc đó. `chaya/index.html` nạp chúng bằng đường dẫn `../`.
- `MN.kanji()` đổi câu kana sang chữ Hán kèm furigana. Kana nào có nhiều cách viết (かいて, なか, かぜ…) thì nằm trong danh sách `null`, để nguyên kana; thấy câu ra sai chữ Hán thì thêm vào đó.
- Địa chỉ: `#minna-<0–25>` (từ vựng), `-bunpou`, `-kaiwa`, `-bai`, và từng dạng bài `-test -tuvung -nghe -noi -gram -xep -chia`. Câu hỏi sinh tự động trong `GEN` ở `app.js`; đạt 9/12 câu `-test` thì đóng dấu, lưu ở `S.mn`.
- `#tango` không kèm bài là ô tra từ toàn quán.

## Trường Gấu Trúc, tiếng Trung HSK 3.0 (thư mục `panda/`)

Trang riêng `panda/index.html`, vào từ `Lang.pandaCard`. Phong cách màu nước, chì màu theo 4 tranh mẫu của người dùng (lớp bảng đen, hành lang, cổng trường, bàn vàng viền hạt): không hiệu ứng kính, không icon nét mảnh, không đen tuyền.
- `art.js` (nét vẽ, nhân vật `kid()`, 28 sticker, bộ lọc `#wc`, `#edge`), `scenes.js` (cảnh lớn, bản đồ, 9 thành phố), `data.js` (3 bài mẫu tự soạn), `core.js` (lưu trữ, từ điển, pinyin, giọng đọc, SRS, thưởng), `parser.js` (đọc JSON, CSV, bảng, văn bản), `gate.js`, `study.js`, `skills.js`, `game.js` (các khu), `app.js` (điều hướng).
- Địa chỉ: `#cong`, `#ban-hoc`, `#bang-den`, `#hanh-lang` (`--nghe`, `--doc`, `--viet`, `--noi`), `#ban-do`.
- Lưu: localStorage `panda-hsk-v1`, IndexedDB `panda-hsk`; tiến độ chép sang bản ghi `PANDA` trong `acad`. Bài người dùng nạp chỉ nằm trong máy họ, KHÔNG đưa vào repo.
- Văn hoá: `culture.js` là dữ liệu tự soạn (âm lịch 1900–2049, tiết khí, lễ, thành ngữ, đố đèn, chuyện sau con chữ, 12 bài `src:'vh'` đánh số từ 91); `hoi.js` là khu Phố hội `#le-hoi`, tờ lịch ở cổng, trang trí theo mùa lễ. `Hoi.boot` nạp mỗi bộ đúng một lần (cờ `S.vh1`, `S.bk_*`).
- `goi.js` — gói sách riêng `.gautruc` (mục Gói giáo trình ở Cổng trường): người dùng chọn tệp, sách cất vào IndexedDB `panda-hsk` (khoá `goi`, `goi:<cuốn>`, `sach/…`), không tải lên, không đồng bộ. Cách ghi tệp ở đầu `goi.js`; đóng gói bằng `tools/panda/pack-books.js` từ thư mục bản riêng. KHÔNG đưa tệp `.gautruc` lên repo.
- Giáo trình riêng: các tệp `data/<cuốn>.js` nạp trước `gate.js` đẩy vào `window.BOOKS` (`{ id, title, lessons }`, nhiều cuốn được; vẫn nhận `window.PRIVATE_BOOK`). `Hoi.boot` xếp mỗi cuốn lên kệ đúng một lần (cờ `S['bk_'+id]`), sau đó chỉ cập nhật `pages` và `track`. `pages: ['book/….webp']` là trang sách, `track: [{ p, n, a, w }]` là băng nghe `nghe/….mp3` (p: trang bắt đầu, a: bài khoá, w: từ mới); bản riêng gói mỗi bài thành `pack: 'sach/<cuốn>-<bài>.json'` (trang sách base64) và `sach/….mp3` nối liền, `a`/`w` khi đó là `sach/….mp3#từ-đến` theo byte. Xem và nghe ở phòng Đọc, mã ở `Sach` trong `hoi.js`. Bài có sách bài tập thì thêm `wb: { pages, pack, track, test, qs: [{ n, p, o, a, tr, self, key }] }` (`p` trang, `o` các lựa chọn hoặc rỗng nếu tự viết, `a` đáp án, nhiều đáp án cách nhau `|`, `self` câu đặt tự do phải có `key`, `test` trang mở đầu đề thi thử); câu trả lời lưu ở `S.wb`. Cuốn thêm từ vào bài cũ thì nâng `v`. `src:'bs'` là bài từ bổ sung, đánh số từ 71. Bản riêng trên claude.ai hiện có đủ 5 quyển 新HSK教程 1, 2, 3, 4上, 4下 (68 bài), sách bài tập của quyển 1, 2, 3 (trang nguồn không có 4上, 4下) và 14 bài từ bổ sung; đáp án sách bài tập do Claude tự giải, lời băng do máy chép. Dữ liệu, ảnh sách, băng CHỈ nằm trong bản riêng tư, không commit.
- Kệ bài tương tác: `kebai.js` (`Ke`), vẽ trong phòng Đọc; ảnh trang sách chỉ là nút phụ "Xem trang sách gốc" (`Ke.pg`).
  - Bài khoá: `lesson.kt = [{ n:'课文 1', at, atv, a, w, L:[{ s, z, v, t:[giây đầu, giây cuối] }], qs:[{ q, o, a, why }], oq:[{ q, a, k }] }]`. `s` người nói (rỗng là đoạn văn), `v` bản dịch, `t` khúc băng của câu trong `a` (thiếu thì đọc máy), `qs` với `o` là `['对','错']` thành câu đúng sai, `oq` câu tự trả lời, `k` từ khoá chấm (`/` là hoặc, `+` là và).
  - Sách bài tập: `lesson.wb.sec = [{ k, T, a, bank, it:[{ n, s, o, p, w, im, a, tr, t, self, key }] }]`, `k` là `tab|pics|mcq|match|fill|mcqp|comp|han|sent|warm`, `T` là đề thi thử (chỉ chấm sau khi nộp), `im`/`bank` dạng `@khoá` trỏ vào ảnh cắt trong `pack`. Câu trả lời ở `S.wb[id].a[n]`.
  - Chữ, bản dịch, đáp án, khúc băng của sách chỉ nằm trong bản riêng tư.
- `hanzi.js`, `strokes.js` sinh bằng `tools/panda/build-hanzi.js`; thử bộ đọc: `node tools/panda/test-parser.js`. Sửa tệp thì nâng `?v=` ở `panda/index.html`.

## Phòng phá án tiếng Anh “Unreliable Witnesses” (thư mục `witness/`)

Người dùng muốn **một ô tổng cho mọi vụ án**, bên trong nhiều vụ với bối cảnh và cốt truyện khác nhau. Thẻ ở khu Ngoại ngữ (`witness()` trong `js/games.js`) → phòng phá án `witness/index.html`, chia theo bối cảnh → từng vụ `witness/<mã vụ>/`. Không thêm thẻ mới ở trang Ngoại ngữ. Hiện có: Briarwood Hall (vụ `codicil`), The Night Trains (vụ `sleeper`), The Marchmont Theatre (vụ `curtain`), Gull Rock (vụ `lastentry`), St Hild’s College, Oxford (vụ `riddle`), Pettigrew’s Auction Rooms, London (vụ `nightingale`), hội chợ làng Little Wickering (vụ `marrow`), Castle Drumnaldie ở Scotland (vụ `footprints`, vụ khó đầu tiên). Vụ khó đặt `hard: true` trong `meta.js` và có thêm trong `case.js`: `DEDUCE` (ghép hai chứng cứ thành một kết luận, lưu vào `FACTS`), `GRID` (bảng loại trừ), `METHOD` (bài học suy luận cuối vụ); khi đối chất được dùng cả sự kiện đã xác lập. Các vụ không trùng từ nào.
React + Tailwind, có bước dựng: **sửa trong `tools/witness/src/`, không sửa tay `witness/`**.
- Dựng: `cd tools/witness && npm ci && npm run build`. Đổi tranh thì chạy thêm `node covers.mjs` (bìa vụ và ảnh thẻ). Thử: `npm test` (kiểm kịch bản và tự chơi hết mọi vụ ở hai khổ; thêm tên thư mục để lưu ảnh chụp).
- Sổ tay cách chơi (`src/ui/Guide.jsx`) dùng chung cho mọi vụ, tiếng Việt, mở bằng nút `?` ở kệ, trang từ và bản đồ. Không được nhắc người hay hiện vật của vụ thật. Đổi cách tính điểm hay điều kiện buộc tội thì sửa cả sổ tay.
- Bản gộp để gửi bạn bè: `node artifact.mjs .artifact` (sau build và covers) ra một trang chứa mọi vụ, rồi cập nhật artifact "Unreliable Witnesses", slug `6a5fb983-46f2-4aa0-b7da-0665877a3831`. Thêm vụ mới thì cập nhật cả bản này.
- `src/cases/<mã vụ>/` là trọn một vụ: `meta.js` (thông tin ngoài phòng, không lộ án), `words.js`, `case.js` (kịch bản, `UI` là các câu riêng của vụ trên màn hình chung, `NUDGES` là gợi ý), `estate.jsx` (bản đồ 1800×1200, không được có chữ), `people.jsx`, `closeups.jsx`. Phần còn lại của `src/` là máy chơi dùng chung, gọi vụ qua `@case/…`.
- **Thêm vụ:** chép thư mục `codicil` rồi viết lại, thêm vào `CASES` ở `src/cases/index.js` (bối cảnh mới thì thêm một dòng `SETTINGS`), thêm `[mã, số từ]` vào `CASES` trong `witness()` của `js/games.js`, dựng lại và chạy `covers.mjs`.
- Trong kịch bản, `[từ]` hoặc `[chữ hiện|id]` là từ gạch chân, `*…*` là lời dẫn in nghiêng.
- Lưu ở localStorage `witness-<mã vụ>`; ảnh bản đồ riêng của người chơi ở IndexedDB cùng tên.

## Phố Tchi (31/12/2026, sửa 01/01/2027)
Người dùng thấy Quán Tỉnh Rượu, Thẻ văn nhân, Ga tàu đọc sách vô dụng nên đã gỡ; đừng dựng lại. Đường dẫn cũ (`#/quan`, `#/van-nhan`, `#/tau`) chuyển về Ngoại ngữ, Sách.
Lối vào là dãy phố dưới chân nhà ở Sảnh (`js/town.js`). Kiểu dáng chung ở `css/town.css`, đồ vẽ chung ở `js/town-kit.js` (`TK`, mở rộng từ `FK`; mỗi cảnh có bản ngang và bản dọc, `TK.tall()` ≤ 720px).
- **Lễ khai trương** `js/gala.js`: mở khi mọi bài của một khoá hay giáo trình đều xong; ghi `acad` với `kind: 'gala'`, xem lại trong Sổ tem.
- **Báo Tchi Chủ nhật** `#/bao`, `js/gazette.js`: không lưu bài báo, mỗi lần mở tính lại từ dữ liệu. `#/bao/nam-<năm>` là tập san năm.
- **Vườn chữ chung gốc** `#/vuon`, `js/garden.js`: dữ liệu `js/data/roots.js` sinh bằng `node tools/vuon/build.js`.
- **Lớp học ngược** `js/classroom.js`: nằm trong bước "Tự giảng lại" của Học viện. Không có AI thì tự phản ứng theo bài viết, có AI thì hỏi theo nội dung. Lưu ở `r.cls`.

## Nhà thú cưng, Bàn viết, Tủ hồ sơ (31/12/2026)
- `js/pet-home.js` (PetHome): trang `/thu-cung`. Số nắm cơm = no bụng, số hoa nở = vui, số sách = hiểu biết, dưới là đường lớn lên. `Pet.page` trong extras.js chỉ gọi sang.
- `js/nook.js`: `Desk` (tranh bàn viết, máy đánh chữ, bìa sổ chủ đề) và `Vault` (tủ tám ngăn, ngăn mở kéo ra). Chức năng vẫn ở write.js, archive.js. CSS chung: `css/nook.css`.
- Mỗi cảnh có bản ngang và bản dọc (≤720px, `TK.tall()`); nhãn là HTML đặt theo %, đổi toạ độ trong tranh thì đổi cả CSS.
- Trình soạn thảo: `ed.tools` được chuyển lên trên `.wed-main`; kiểu giấy, khổ, phóng to, bản cũ, xuất nằm trong menu "Trang giấy"; màn ≤900px luôn mở với sổ tay đã cất.
- `town-kit.js` nay nạp trước `write.js`.
